/**
 * draft/*.json + mapping.json → docs/curriculum-draft.xlsx
 * 시트: "초등", "중등"(동일 컬럼, 사장님 편집용), "매핑"(읽기 전용 참고)
 *
 *   node scripts/curriculum/build-draft-xlsx.mjs
 */
import fs from "node:fs";
import path from "node:path";
import ExcelJS from "exceljs";
import { HEADERS, draftToRow } from "./columns.mjs";

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, "..", "..");
const OUT = path.join(ROOT, "docs", "curriculum-draft.xlsx");
const mapping = JSON.parse(fs.readFileSync(path.join(HERE, "mapping.json"), "utf8"));
const manifestPath = path.join(ROOT, "public", "images", "products", "manifest.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

const drafts = [];
for (const f of fs.readdirSync(path.join(HERE, "draft")).filter((x) => x.endsWith(".json")).sort()) {
  drafts.push(...JSON.parse(fs.readFileSync(path.join(HERE, "draft", f), "utf8")));
}
const bySlug = new Map(drafts.map((d) => [d.slug, d]));
const missing = mapping.filter((m) => !bySlug.has(m.slug)).map((m) => m.slug);
if (missing.length) console.warn("⚠ 초안 없음:", missing.join(", "));

const wb = new ExcelJS.Workbook();
wb.creator = "DreamPlex";

function addSheet(name, rows) {
  const ws = wb.addWorksheet(name, { views: [{ state: "frozen", xSplit: 4, ySplit: 1 }] });
  ws.addRow(HEADERS);
  const head = ws.getRow(1);
  head.font = { bold: true, color: { argb: "FFFFFFFF" } };
  head.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E293B" } };
  head.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  head.height = 32;
  for (const r of rows) ws.addRow(draftToRow(r));
  HEADERS.forEach((h, i) => {
    const col = ws.getColumn(i + 1);
    const wide = /설명|답변|내용|서브카피|부제|운영안내|활동|학습포인트|요구사항|기대효과/.test(h);
    col.width = h === "slug" ? 24 : wide ? 48 : 20;
    col.alignment = { wrapText: true, vertical: "top" };
  });
  // slug/레벨/시트코드는 조인 키 — 회색 배경으로 표시
  for (let c = 1; c <= 3; c++) {
    ws.getColumn(c).eachCell({ includeEmpty: false }, (cell, rowNumber) => {
      if (rowNumber > 1) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } };
    });
  }
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: HEADERS.length } };
  return ws;
}

const order = (level) => mapping.filter((m) => m.level === level).map((m) => bySlug.get(m.slug)).filter(Boolean);
addSheet("초등", order("elem"));
addSheet("중등", order("mid"));

const mapWs = wb.addWorksheet("매핑(참고)");
mapWs.addRow(["slug", "레벨", "프로그램명", "시트코드", "초등 사진폴더", "중등 사진폴더", "원본 사진 수", "메뉴 카테고리", "옛 주소(리다이렉트)", "비고"]);
mapWs.getRow(1).font = { bold: true };
for (const m of mapping) {
  mapWs.addRow([m.slug, m.level, m.title, m.sheetCode ?? "", m.elemFolder ?? "", m.midFolder ?? "", manifest[m.slug]?.sourceCount ?? "", m.navCategory, (m.legacySlugs || []).join(", "), m.memo ?? ""]);
}
mapWs.columns.forEach((c) => (c.width = 26));

const guide = wb.addWorksheet("사용법");
[
  ["드림플렉스 진로체험 상세페이지 문구 초안"],
  [""],
  ["1. '초등'/'중등' 시트의 문구를 자유롭게 고치세요. slug·레벨·시트코드(회색) 3칸은 고치지 마세요."],
  ["2. 여러 값이 들어가는 칸(히어로_칩, 태그, 운영안내, 기대효과)은 세로줄(|)로 구분합니다."],
  ["3. 활동 칸은 '활동 제목 / 15분' 형식입니다. 1차시·2차시 각각 합계 45분을 권장합니다."],
  ["4. 검토가 끝난 행은 '상태' 칸을 '검수완료'로 바꿔 주세요."],
  ["5. 저장 후 개발자에게 전달하면 `node scripts/curriculum/generate-products.mjs` 로 홈페이지에 반영됩니다."],
].forEach((r) => guide.addRow(r));
guide.getColumn(1).width = 110;
guide.getRow(1).font = { bold: true, size: 14 };

fs.mkdirSync(path.dirname(OUT), { recursive: true });
await wb.xlsx.writeFile(OUT);
console.log(`✓ ${path.relative(ROOT, OUT)} — 초등 ${order("elem").length}행, 중등 ${order("mid").length}행`);
