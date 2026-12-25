const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function base64UrlBytes(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function decodeJsonSegment(segment) {
  return JSON.parse(new TextDecoder().decode(base64UrlBytes(segment)));
}

function isLocalDevelopmentRequest(request, env) {
  if (env.LOCAL_ADMIN_AUTH !== "true") return false;
  const hostname = new URL(request.url).hostname;
  return hostname === "127.0.0.1" || hostname === "localhost" || hostname === "::1";
}

async function verifyAccessJwt(request, env) {
  // Wrangler-only local override. It is enabled by .dev.vars and cannot match
  // a deployed site's hostname, so production still requires an Access JWT.
  if (isLocalDevelopmentRequest(request, env)) return true;

  const teamDomain = env.TEAM_DOMAIN;
  const expectedAudience = env.POLICY_AUD;
  if (!teamDomain || !expectedAudience) return false;

  let issuer;
  try {
    const configured = new URL(teamDomain);
    if (configured.protocol !== "https:" || configured.pathname !== "/" || configured.search || configured.hash) return false;
    issuer = configured.origin;
  } catch {
    return false;
  }

  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token || token.length > 16384) return false;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const header = decodeJsonSegment(encodedHeader);
    const claims = decodeJsonSegment(encodedPayload);
    if (header.alg !== "RS256" || typeof header.kid !== "string") return false;

    const jwksUrl = new URL("/cdn-cgi/access/certs", issuer);
    const keyResponse = await fetch(jwksUrl, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!keyResponse.ok) return false;
    const jwks = await keyResponse.json();
    const jwk = jwks.keys?.find((candidate) => candidate.kid === header.kid && candidate.kty === "RSA" && candidate.alg === "RS256");
    if (!jwk) return false;

    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const validSignature = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      base64UrlBytes(encodedSignature),
      new TextEncoder().encode(encodedHeader + "." + encodedPayload),
    );
    if (!validSignature) return false;

    const now = Math.floor(Date.now() / 1000);
    const audienceMatches = Array.isArray(claims.aud)
      ? claims.aud.includes(expectedAudience)
      : claims.aud === expectedAudience;
    return claims.iss === issuer
      && audienceMatches
      && Number.isFinite(claims.exp)
      && claims.exp > now
      && (claims.nbf === undefined || (Number.isFinite(claims.nbf) && claims.nbf <= now));
  } catch (error) {
    console.warn("Cloudflare Access JWT verification failed", error);
    return false;
  }
}

function validateSong(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { error: "入力内容を確認してください。" };
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const videoId = typeof input.videoId === "string" ? input.videoId.trim() : "";
  const url = typeof input.url === "string" ? input.url.trim() : "";
  if (!title || title.length > 200) return { error: "タイトルは1〜200文字で入力してください。" };
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) return { error: "YouTube動画IDの形式が正しくありません。" };
  if (url.length > 2048) return { error: "URLが長すぎます。" };
  try {
    const parsedUrl = new URL(url);
    if (!["https:", "http:"].includes(parsedUrl.protocol)) return { error: "URLはhttpまたはhttpsで指定してください。" };
  } catch {
    return { error: "有効なURLを入力してください。" };
  }
  if (!Array.isArray(input.keywords) || input.keywords.length > 100) return { error: "キーワードは100個以内で指定してください。" };
  const keywords = [...new Set(input.keywords.map((value) => (typeof value === "string" ? value.trim() : "")).filter(Boolean))];
  if (keywords.some((keyword) => keyword.length > 100)) return { error: "キーワードは100文字以内で入力してください。" };
  return { value: { title, videoId, url, keywords } };
}

async function readJson(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 32768) throw new Error("request-too-large");
  return request.json();
}

async function listSongs(DB) {
  const result = await DB.prepare(`
    SELECT s.id, s.title, s.video_id AS videoId, s.url,
      COALESCE(GROUP_CONCAT(k.keyword, char(31)), '') AS keywordList
    FROM songs AS s
    LEFT JOIN song_keywords AS k ON k.song_id = s.id
    GROUP BY s.id
    ORDER BY s.id
  `).all();
  return result.results.map(({ keywordList, ...song }) => ({
    ...song,
    keywords: keywordList ? keywordList.split(String.fromCharCode(31)) : [],
  }));
}

function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

function d1Error(error) {
  const message = String(error?.message || "");
  if (/UNIQUE constraint failed: songs\.video_id/i.test(message)) {
    return json({ error: "このYouTube動画IDはすでに登録されています。" }, 409);
  }
  console.error("Music admin D1 operation failed", error);
  return json({ error: "データベース処理に失敗しました。" }, 500);
}

export async function handleAdminApi(request, env) {
  if (!(await verifyAccessJwt(request, env))) {
    return json({ error: "Cloudflare Access authentication is required." }, 401);
  }
  if (!env.DB) return json({ error: "Music database is not configured." }, 503);

  const url = new URL(request.url);
  const basePath = "/api/admin/songs";
  const idPart = url.pathname === basePath ? "" : url.pathname.slice(basePath.length + 1);
  const id = idPart && /^\d+$/.test(idPart) ? Number(idPart) : null;
  if (idPart && (!id || !Number.isSafeInteger(id))) return json({ error: "楽曲IDが正しくありません。" }, 400);
  if (idPart && url.pathname !== basePath + "/" + idPart) return json({ error: "Not found." }, 404);

  try {
    if (request.method === "GET" && !idPart) return json(await listSongs(env.DB));

    if (request.method === "POST" && !idPart) {
      if (!isSameOrigin(request)) return json({ error: "同一オリジンからのリクエストが必要です。" }, 403);
      const checked = validateSong(await readJson(request));
      if (checked.error) return json({ error: checked.error }, 400);
      const song = checked.value;
      const statements = [env.DB.prepare("INSERT INTO songs (title, video_id, url) VALUES (?, ?, ?)").bind(song.title, song.videoId, song.url)];
      for (const keyword of song.keywords) {
        statements.push(env.DB.prepare("INSERT INTO song_keywords (song_id, keyword) SELECT id, ? FROM songs WHERE video_id = ?").bind(keyword, song.videoId));
      }
      const results = await env.DB.batch(statements);
      const newId = results[0]?.meta?.last_row_id;
      return json({ id: newId, ...song }, 201);
    }

    if (request.method === "PUT" && id) {
      if (!isSameOrigin(request)) return json({ error: "同一オリジンからのリクエストが必要です。" }, 403);
      const checked = validateSong(await readJson(request));
      if (checked.error) return json({ error: checked.error }, 400);
      const song = checked.value;
      const existing = await env.DB.prepare("SELECT id FROM songs WHERE id = ?").bind(id).first();
      if (!existing) return json({ error: "楽曲が見つかりません。" }, 404);
      const statements = [
        env.DB.prepare("UPDATE songs SET title = ?, video_id = ?, url = ?, updated_at = datetime('now') WHERE id = ?").bind(song.title, song.videoId, song.url, id),
        env.DB.prepare("DELETE FROM song_keywords WHERE song_id = ?").bind(id),
        ...song.keywords.map((keyword) => env.DB.prepare("INSERT INTO song_keywords (song_id, keyword) VALUES (?, ?)").bind(id, keyword)),
      ];
      const results = await env.DB.batch(statements);
      if (!results[0]?.meta?.changes) return json({ error: "楽曲が見つかりません。" }, 404);
      return json({ id, ...song });
    }

    if (request.method === "DELETE" && id) {
      if (!isSameOrigin(request)) return json({ error: "同一オリジンからのリクエストが必要です。" }, 403);
      const result = await env.DB.prepare("DELETE FROM songs WHERE id = ?").bind(id).run();
      if (!result.meta?.changes) return json({ error: "楽曲が見つかりません。" }, 404);
      return json({ success: true });
    }

    return json({ error: "Method not allowed." }, 405);
  } catch (error) {
    if (error?.message === "request-too-large") return json({ error: "送信データが大きすぎます。" }, 413);
    if (error instanceof SyntaxError) return json({ error: "JSON形式の入力を送信してください。" }, 400);
    return d1Error(error);
  }
}
