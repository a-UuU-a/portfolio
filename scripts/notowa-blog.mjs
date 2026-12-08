import { appendFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [action = "download", suppliedGeneration] = process.argv.slice(2);
const { NOTOWA_BLOG_ORIGIN: origin, NOTOWA_PORTFOLIO_FEED_TOKEN: token, GITHUB_ENV, GITHUB_OUTPUT, RUNNER_TEMP } = process.env;
const isGeneration = value => Number.isSafeInteger(value) && value >= 0;

if (!["download", "verify", "deployed"].includes(action)) throw new Error("Unknown Notowa Blog action");
if (action === "download" && !origin && !token) {
  console.log("Notowa Blog is disabled for this build.");
} else {
  if (!origin || !token) throw new Error("Set the Notowa Blog origin and feed token together");
  const base = new URL(origin);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname);
  if (base.username || base.password || (base.protocol !== "https:" && !(base.protocol === "http:" && loopback && !GITHUB_ENV))) {
    throw new Error("Use the HTTPS Notowa origin for deployment");
  }
  async function request(endpoint, body) {
    const response = await fetch(new URL("/api/portfolio/" + endpoint, base), {
      redirect: "error", signal: AbortSignal.timeout(30000), method: body ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body && JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`Notowa Blog ${endpoint} failed (${response.status})`);
    return response;
  }
  if (action === "download") {
    const feed = await (await request("feed")).json();
    if (!isGeneration(feed.generation) || !Array.isArray(feed.posts)) throw new Error("Invalid Notowa Blog feed");
    const file = process.env.NOTOWA_BLOG_FEED_FILE ?? join(RUNNER_TEMP ?? tmpdir(), "notowa-blog-feed.json");
    if (/[\r\n]/.test(file)) throw new Error("Invalid feed file path");
    await writeFile(file, JSON.stringify(feed), { mode: 0o600 });
    if (GITHUB_ENV) await appendFile(GITHUB_ENV, `NOTOWA_BLOG_FEED_FILE=${file}\n`);
    if (GITHUB_OUTPUT) await appendFile(GITHUB_OUTPUT, `generation=${feed.generation}\n`);
    console.log(`Downloaded Notowa Blog generation ${feed.generation} (${feed.posts.length} posts).`);
  } else {
    const generation = Number(suppliedGeneration);
    if (!/^\d+$/.test(suppliedGeneration ?? "") || !isGeneration(generation)) throw new Error("Invalid Notowa Blog generation");
    if (action === "verify") {
      const latest = await (await request("generation")).json();
      if (latest.generation !== generation) throw new Error("A newer Notowa Blog generation is waiting. Deploy the latest build.");
    } else await request("deployed", { generation });
  }
}
