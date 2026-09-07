/**
 * docs/curriculum-draft.xlsx + mapping.json + public/images/products/manifest.json
 *   → src/lib/data/products/generated/{slug}.ts, generated/index.ts, redirects.json
 *
 *   node scripts/curriculum/generate-products.mjs
 *   node scripts/curriculum/generate-products.mjs --from-json   # xlsx 대신 draft/*.json 사용
 */
import fs from "node:fs";
import path from "node:path";
import ExcelJS from "exceljs";
import { HEADERS, rowToDraft } from "./columns.mjs";
import { buildCourseDetail } from "./defaults.mjs";

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, "..", "..");
const XLSX = path.join(ROOT, "docs", "curriculum-draft.xlsx");
const GEN_DIR = path.join(ROOT, "src", "lib", "data", "products", "generated");
const mapping = JSON.parse(fs.readFileSync(path.join(HERE, "mapping.json"), "utf8"));
const manifestPath = path.join(ROOT, "public", "images", "products", "manifest.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
const FROM_JSON = process.argv.includes("--from-json");

async function loadDrafts() {
  if (FROM_JSON) {
    const out = [];
    for (const f of fs.readdirSync(path.join(HERE, "draft")).filter((x) => x.endsWith(".json")).sort()) {
      out.push(...JSON.parse(fs.readFileSync(path.join(HERE, "draft", f), "utf8")));
    }
    return out;
  }
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(XLSX);
  const out = [];
  for (const name of ["초등", "중등"]) {
    const ws = wb.getWorksheet(name);
    if (!ws) continue;
    const headers = ws.getRow(1).values.slice(1).map((v) => String(v ?? ""));
    if (headers.join() !== HEADERS.join()) console.warn(`⚠ '${name}' 시트 헤더가 규격과 다릅니다. 순서대로 읽습니다.`);
    ws.eachRow((row, n) => {
      if (n === 1) return;
      const obj = {};
      headers.forEach((h, i) => {
        const v = row.getCell(i + 1).value;
        obj[h] = v && typeof v === "object" && "richText" in v ? v.richText.map((t) => t.text).join("") : v;
      });
      if (obj.slug) out.push(rowToDraft(obj));
    });
  }
  return out;
}

const drafts = await loadDrafts();
const bySlug = new Map(drafts.map((d) => [d.slug, d]));

// Node 24(Windows)에서 fs.rmSync(recursive) 가 네이티브 크래시를 내는 경우가 있어 파일 단위로 정리
fs.mkdirSync(GEN_DIR, { recursive: true });
for (const f of fs.readdirSync(GEN_DIR)) fs.unlinkSync(path.join(GEN_DIR, f));

const warnings = [];
const generated = [];
const redirects = [];
for (const m of mapping) {
  const d = bySlug.get(m.slug);
  if (!d) {
    warnings.push(`초안 없음: ${m.slug}`);
    continue;
  }
  const photos = manifest[m.slug];
  if (!photos) warnings.push(`사진 없음: ${m.slug}`);
  const { detail, warns } = buildCourseDetail(d, m, photos);
  warnings.push(...warns.map((w) => `${m.slug}: ${w}`));
  const varName = m.slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, "_$1");
  const body = `// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.\nimport type { CourseDetail } from "@/lib/types";\n\nconst ${varName}: CourseDetail = ${JSON.stringify(detail, null, 2)};\n\nexport default ${varName};\n`;
  fs.writeFileSync(path.join(GEN_DIR, `${m.slug}.ts`), body);
  generated.push({ slug: m.slug, varName });
  for (const old of m.legacySlugs || []) redirects.push({ source: `/products/${old}`, destination: `/products/${m.slug}`, permanent: true });
}

const index = `// 자동 생성 파일 — generate-products.mjs\nimport type { CourseDetail } from "@/lib/types";\n${generated.map((g) => `import ${g.varName} from "./${g.slug}";`).join("\n")}\n\nexport const generatedProducts: CourseDetail[] = [\n${generated.map((g) => `  ${g.varName},`).join("\n")}\n];\n`;
fs.writeFileSync(path.join(GEN_DIR, "index.ts"), index);
fs.writeFileSync(path.join(HERE, "redirects.json"), JSON.stringify(redirects, null, 2));

console.log(`✓ ${generated.length}개 생성 → ${path.relative(ROOT, GEN_DIR)}`);
console.log(`✓ 리다이렉트 ${redirects.length}건 → scripts/curriculum/redirects.json`);
if (warnings.length) console.log(`⚠ 경고 ${warnings.length}건\n  ` + warnings.join("\n  "));
