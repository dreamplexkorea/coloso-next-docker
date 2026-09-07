/**
 * 원본 사진 폴더 → public/images/products/{slug}/*.webp 변환 + manifest.json 생성
 *
 * 사용법:
 *   node scripts/curriculum/convert-photos.mjs            # 변환 실행
 *   node scripts/curriculum/convert-photos.mjs --dry-run  # 배정 결과만 출력
 *   node scripts/curriculum/convert-photos.mjs --only mid-barista
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import heicConvert from "heic-convert";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const ELEM_DIR = path.join(ROOT, "26'초등학교 카탈로그 사진");
const MID_DIR = path.join(ROOT, "중학교 사진");
const OUT_DIR = path.join(ROOT, "public", "images", "products");
const MAPPING = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "mapping.json"), "utf8"));

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const ONLY = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;

const SIZES = {
  hero: { w: 1920, h: 1080 },
  card: { w: 640, h: 480 },
  intro: { w: 800, h: 500 }, // ClassIntro 박스가 16:10
  curriculum: { w: 800, h: 600 },
};
const QUALITY = 78;
const CURRICULUM_MAX_PER_CHAPTER = 4;
const CURRICULUM_MIN_PER_CHAPTER = 2;

const IMG_EXT = /\.(jpe?g|png|webp)$/i; // HEIC는 heic-convert 가 못 읽는 파일이 있어 제외

/** 폴더를 재귀 수집. 반환: [{abs, rel, sub}] (sub = 첫 하위폴더명 또는 "") */
function collect(dir) {
  const out = [];
  const walk = (d, sub) => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const abs = path.join(d, ent.name);
      if (ent.isDirectory()) walk(abs, sub || ent.name);
      else if (IMG_EXT.test(ent.name)) out.push({ abs, rel: path.relative(dir, abs), name: ent.name, sub });
    }
  };
  walk(dir, "");
  return out;
}

/** 우선순위 점수: 낮을수록 먼저 */
function rank(f) {
  const n = f.name;
  const num = (re) => {
    const m = n.match(re);
    return m ? parseInt(m[1], 10) : 99;
  };
  if (f.sub) return 500 + f.sub.charCodeAt(0) / 1000 + num(/(\d+)/) / 100; // 하위폴더는 뒤로
  if (/메인사진/.test(n)) return 0;
  if (/최종|확정/.test(n)) return 10 + num(/(?:최종|확정사진|확정)\s*(\d+)/);
  if (/^\d+\./.test(n)) return 20 + num(/^(\d+)\./);
  if (/예비/.test(n)) return 30 + num(/예비(\d+)/);
  if (/^KakaoTalk|^BEST|^Gemini|image/.test(n)) return 60 + num(/(\d+)\)/);
  return 40;
}

function dedupe(files) {
  // 웹툰/웹툰 처럼 같은 파일명이 중첩되어 있으면 하나만
  const seen = new Set();
  return files.filter((f) => {
    const key = `${f.name}:${fs.statSync(f.abs).size}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** 사진 배정 */
function assign(files) {
  const sorted = dedupe(files).sort((a, b) => rank(a) - rank(b));
  if (sorted.length === 0) return null;
  const pick = (i) => sorted[i % sorted.length];
  const plan = {
    hero: pick(0),
    card: pick(0),
    intro: [pick(1), pick(2), pick(3)],
    curriculum: [[], []],
  };
  const rest = sorted.slice(4);
  const subs = [...new Set(rest.map((f) => f.sub).filter(Boolean))];
  if (subs.length >= 2) {
    // 하위폴더가 있으면 폴더 순서대로 챕터에 배분
    subs.forEach((s, i) => {
      const ch = i % 2;
      for (const f of rest.filter((x) => x.sub === s)) {
        if (plan.curriculum[ch].length < CURRICULUM_MAX_PER_CHAPTER) plan.curriculum[ch].push(f);
      }
    });
  } else {
    rest.forEach((f, i) => {
      const ch = i % 2;
      if (plan.curriculum[ch].length < CURRICULUM_MAX_PER_CHAPTER) plan.curriculum[ch].push(f);
    });
  }
  // 부족하면 intro/hero 재사용으로 최소 2장 보장
  for (let ch = 0; ch < 2; ch++) {
    let i = ch === 0 ? 1 : 2;
    while (plan.curriculum[ch].length < CURRICULUM_MIN_PER_CHAPTER) plan.curriculum[ch].push(pick(i++));
  }
  return { plan, total: sorted.length };
}

async function loadInput(abs) {
  if (/\.heic$/i.test(abs)) {
    const buf = await heicConvert({ buffer: fs.readFileSync(abs), format: "JPEG", quality: 0.95 });
    return sharp(Buffer.from(buf), { limitInputPixels: false });
  }
  return sharp(abs, { limitInputPixels: false });
}

/**
 * 잘라내지 않고 원본 전체를 담는다. 비율이 안 맞아 생기는 여백은
 * 같은 사진을 확대·블러 처리한 배경으로 채운다 (세로 사진도 위아래가 잘리지 않음).
 */
async function convert(src, dest, size) {
  const base = (await loadInput(src)).rotate();
  const rotated = await base.toBuffer();
  const [bg, fg] = await Promise.all([
    sharp(rotated, { limitInputPixels: false }).resize(size.w, size.h, { fit: "cover" }).blur(28).modulate({ brightness: 0.75 }).toBuffer(),
    sharp(rotated, { limitInputPixels: false }).resize(size.w, size.h, { fit: "inside", withoutEnlargement: false }).toBuffer(),
  ]);
  await sharp(bg).composite([{ input: fg, gravity: "centre" }]).webp({ quality: QUALITY }).toFile(dest);
  return fs.statSync(dest).size;
}

async function main() {
  const manifestFile = path.join(OUT_DIR, "manifest.json");
  // --only 로 일부만 변환할 때는 기존 manifest 에 병합
  const manifest = ONLY && fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
  const report = [];
  let totalBytes = 0;
  for (const row of MAPPING) {
    if (ONLY && row.slug !== ONLY) continue;
    const folder = row.level === "elem" ? path.join(ELEM_DIR, row.elemFolder) : path.join(MID_DIR, row.midFolder);
    if (!fs.existsSync(folder)) {
      report.push(`✗ ${row.slug}: 폴더 없음 (${folder})`);
      continue;
    }
    const files = collect(folder);
    const result = assign(files);
    if (!result) {
      report.push(`✗ ${row.slug}: 사진 0장`);
      continue;
    }
    const { plan, total } = result;
    const ov = row.photoOverride || {};
    const findByName = (n) => files.find((f) => f.name === n);
    if (ov.hero && findByName(ov.hero)) plan.hero = plan.card = findByName(ov.hero);

    const outDir = path.join(OUT_DIR, row.slug);
    const entry = { hero: `/images/products/${row.slug}/hero.webp`, card: `/images/products/${row.slug}/card.webp`, intro: [], curriculum: [[], []], sourceCount: total };
    const jobs = [
      ["hero.webp", plan.hero, SIZES.hero],
      ["card.webp", plan.card, SIZES.card],
    ];
    plan.intro.forEach((f, i) => {
      jobs.push([`intro-${i + 1}.webp`, f, SIZES.intro]);
      entry.intro.push(`/images/products/${row.slug}/intro-${i + 1}.webp`);
    });
    plan.curriculum.forEach((arr, ch) =>
      arr.forEach((f, i) => {
        jobs.push([`curriculum-${ch + 1}-${i + 1}.webp`, f, SIZES.curriculum]);
        entry.curriculum[ch].push(`/images/products/${row.slug}/curriculum-${ch + 1}-${i + 1}.webp`);
      })
    );
    manifest[row.slug] = entry;
    const warn = total < 4 ? ` ⚠ 원본 ${total}장(재사용)` : "";
    report.push(`✓ ${row.slug}: 원본 ${total}장 → ${jobs.length}파일${warn}  [hero=${plan.hero.rel}]`);
    if (DRY) continue;
    fs.mkdirSync(outDir, { recursive: true });
    for (const [name, f, size] of jobs) {
      try {
        totalBytes += await convert(f.abs, path.join(outDir, name), size);
      } catch (e) {
        report.push(`  ✗ ${row.slug}/${name} 변환 실패: ${f.rel} — ${e.message}`);
      }
    }
  }
  console.log(report.join("\n"));
  if (!DRY) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));
    console.log(`\n총 ${Object.keys(manifest).length}개 slug, ${(totalBytes / 1024 / 1024).toFixed(1)}MB → ${path.relative(ROOT, OUT_DIR)}/manifest.json`);
  } else {
    console.log(`\n(dry-run) ${Object.keys(manifest).length}개 slug 배정 완료`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
