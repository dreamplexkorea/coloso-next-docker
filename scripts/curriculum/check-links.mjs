/**
 * navigation.ts / courses.ts 의 /products/ 링크가 전부 등록된 slug(또는 리다이렉트)인지 검사.
 *   node scripts/curriculum/check-links.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

const slugs = new Set();
const genDir = path.join(ROOT, "src/lib/data/products/generated");
if (fs.existsSync(genDir)) for (const f of fs.readdirSync(genDir)) if (f !== "index.ts") slugs.add(f.replace(/\.ts$/, ""));
// 수작업 파일
const manual = read("src/lib/data/products/index.ts").match(/from "\.\/([a-z0-9-]+)"/g) || [];
for (const m of manual) slugs.add(m.match(/"\.\/([a-z0-9-]+)"/)[1]);

const redirects = fs.existsSync(path.join(import.meta.dirname, "redirects.json"))
  ? new Set(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "redirects.json"), "utf8")).map((r) => r.source.replace("/products/", "")))
  : new Set();

const targets = [
  ["src/lib/data/navigation.ts", /href:\s*"\/products\/([a-z0-9-]+)"/g],
  ["src/lib/data/courses.ts", /slug:\s*"([a-z0-9-]+)"/g],
];
let bad = 0;
for (const [file, re] of targets) {
  // 주석 처리(숨김)된 줄은 검사 대상에서 제외
  const src = read(file).split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
  for (const m of src.matchAll(re)) {
    const s = m[1];
    if (!slugs.has(s) && !redirects.has(s)) {
      console.log(`✗ ${file}: ${s}`);
      bad++;
    }
  }
}
console.log(bad ? `\n미해결 링크 ${bad}건` : "✓ 모든 /products/ 링크가 등록된 slug입니다.");
process.exit(bad ? 1 : 0);
