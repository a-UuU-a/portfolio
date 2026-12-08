import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const source = await readFile(join(process.cwd(), "node_modules", "p5-blog", "lib", "p5.min.js"), "utf8");
  return new Response(source, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
}
