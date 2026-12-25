import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const origin = "http://127.0.0.1:8787";
const pageUrl = origin + "/music.html";
const wrangler = spawn(
  "npm",
  ["run", "dev"],
  { cwd: process.cwd(), stdio: "inherit" },
);

let opened = false;
let timedOut = false;
const timeout = setTimeout(() => {
  timedOut = true;
  if (!opened) {
    console.error("Wranglerが起動しませんでした。上のログを確認してください。");
    wrangler.kill("SIGTERM");
  }
}, 60_000);

wrangler.on("exit", (code) => {
  clearTimeout(timeout);
  if (!opened && !timedOut) process.exitCode = code ?? 1;
});

while (!opened && !timedOut && wrangler.exitCode === null) {
  try {
    const response = await fetch(pageUrl);
    if (response.ok) {
      opened = true;
      const browser = spawn("open", ["-a", "Google Chrome", pageUrl], {
        stdio: "inherit",
      });
      browser.on("error", () => {
        console.error("Chromeを自動起動できませんでした。次のURLをChromeで開いてください: " + pageUrl);
      });
      break;
    }
  } catch {
    // Wrangler is still starting; retry until it responds or times out.
  }
  await delay(500);
}
