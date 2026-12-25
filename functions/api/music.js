function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ error: "Music database is not configured." }, 503);
  }

  const keyword = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  let query = `
    SELECT s.title, s.video_id AS videoId, s.url,
      COALESCE(GROUP_CONCAT(k.keyword, char(31)), '') AS keywordList
    FROM songs AS s
    LEFT JOIN song_keywords AS k ON k.song_id = s.id
  `;
  const bindings = [];

  if (keyword) {
    query += `
      WHERE instr(lower(s.title), lower(?)) > 0
        OR EXISTS (
          SELECT 1 FROM song_keywords AS match_keyword
          WHERE match_keyword.song_id = s.id
            AND instr(lower(match_keyword.keyword), lower(?)) > 0
        )
    `;
    bindings.push(keyword, keyword);
  }

  query += " GROUP BY s.id ORDER BY s.id";

  try {
    const result = await env.DB.prepare(query).bind(...bindings).all();
    const songs = result.results.map(({ keywordList, ...song }) => ({
      ...song,
      keywords: keywordList ? keywordList.split(String.fromCharCode(31)) : [],
    }));
    return jsonResponse(songs);
  } catch (error) {
    console.error("Failed to load music from D1", error);
    return jsonResponse({ error: "Unable to load music." }, 500);
  }
}
