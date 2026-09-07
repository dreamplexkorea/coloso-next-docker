/**
 * 초안 JSON 객체 ↔ 엑셀 행(평면) 변환 규칙. build-draft-xlsx.mjs 와 generate-products.mjs 가 공유.
 * 복수값은 " | " 로 구분, 활동은 "제목 / 10분" 형식.
 */
const SEP = " | ";

export const COLUMNS = [
  ["slug", "slug"],
  ["레벨", "level"],
  ["시트코드", "sheetCode"],
  ["프로그램명", "title"],
  ["부제", "subtitle"],
  ["히어로_헤드라인", "heroHeadline"],
  ["히어로_서브카피", "heroSubcopy"],
  ["히어로_칩", "heroChips"],
  ["태그", "tags"],
  ["추천학년", "targetGrade"],
  ["추천대상_설명", "targetDescription"],
  ["추천대상_태그", "targetTags"],
  ["1차시_제목", "ch1.title"],
  ["1차시_학습포인트", "ch1.learningPoint"],
  ["1차시_활동1", "ch1.a1"],
  ["1차시_활동2", "ch1.a2"],
  ["1차시_활동3", "ch1.a3"],
  ["1차시_활동4", "ch1.a4"],
  ["2차시_제목", "ch2.title"],
  ["2차시_학습포인트", "ch2.learningPoint"],
  ["2차시_활동1", "ch2.a1"],
  ["2차시_활동2", "ch2.a2"],
  ["2차시_활동3", "ch2.a3"],
  ["2차시_활동4", "ch2.a4"],
  ["소개1_제목", "intro1.title"],
  ["소개1_설명", "intro1.description"],
  ["소개2_제목", "intro2.title"],
  ["소개2_설명", "intro2.description"],
  ["소개3_제목", "intro3.title"],
  ["소개3_설명", "intro3.description"],
  ["기대효과1", "out1"],
  ["기대효과2", "out2"],
  ["기대효과3", "out3"],
  ["요구사항", "requirements"],
  ["재료비", "materialFee"],
  ["운영안내", "operationGuide"],
  ["강사_역할", "instructorRole"],
  ["강사_한마디", "instructorQuote"],
  ["인터뷰1_질문", "iv1.q"],
  ["인터뷰1_답변", "iv1.a"],
  ["인터뷰2_질문", "iv2.q"],
  ["인터뷰2_답변", "iv2.a"],
  ["후기1_제목", "rv1.title"],
  ["후기1_내용", "rv1.content"],
  ["후기1_학년", "rv1.grade"],
  ["후기2_제목", "rv2.title"],
  ["후기2_내용", "rv2.content"],
  ["후기2_학년", "rv2.grade"],
  ["상태", "status"],
  ["메모", "memo"],
];

export const HEADERS = COLUMNS.map((c) => c[0]);
export const INTRO_SUBTITLES = ["CLASS INTRO", "EXPERIENCE", "TRANSFORMATION"];
export const OUTCOME_ICONS = ["scale", "sparkle", "briefcase"];

const act = (a) => (a ? `${a.title} / ${a.duration}` : "");

/** 초안 객체 → 헤더순 값 배열 */
export function draftToRow(d) {
  const ch = (i) => d.chapters?.[i] || {};
  const it = (i) => d.intro?.[i] || {};
  const ou = (i) => (d.outcomes?.[i] ? `${d.outcomes[i].title}${SEP}${d.outcomes[i].description}` : "");
  const iv = (i) => d.interview?.[i] || {};
  const rv = (i) => d.reviews?.[i] || {};
  const map = {
    slug: d.slug,
    level: d.level,
    sheetCode: d.sheetCode ?? "",
    title: d.title,
    subtitle: d.subtitle,
    heroHeadline: d.heroHeadline,
    heroSubcopy: d.heroSubcopy,
    heroChips: (d.heroChips || []).join(SEP),
    tags: (d.tags || []).join(SEP),
    targetGrade: d.targetGrade,
    targetDescription: d.targetDescription,
    targetTags: (d.targetTags || []).join(SEP),
    "ch1.title": ch(0).title,
    "ch1.learningPoint": ch(0).learningPoint,
    "ch1.a1": act(ch(0).activities?.[0]),
    "ch1.a2": act(ch(0).activities?.[1]),
    "ch1.a3": act(ch(0).activities?.[2]),
    "ch1.a4": act(ch(0).activities?.[3]),
    "ch2.title": ch(1).title,
    "ch2.learningPoint": ch(1).learningPoint,
    "ch2.a1": act(ch(1).activities?.[0]),
    "ch2.a2": act(ch(1).activities?.[1]),
    "ch2.a3": act(ch(1).activities?.[2]),
    "ch2.a4": act(ch(1).activities?.[3]),
    "intro1.title": it(0).title,
    "intro1.description": it(0).description,
    "intro2.title": it(1).title,
    "intro2.description": it(1).description,
    "intro3.title": it(2).title,
    "intro3.description": it(2).description,
    out1: ou(0),
    out2: ou(1),
    out3: ou(2),
    requirements: d.requirements,
    materialFee: d.materialFee,
    operationGuide: (d.operationGuide || []).join(SEP),
    instructorRole: d.instructorRole,
    instructorQuote: d.instructorQuote,
    "iv1.q": iv(0).question,
    "iv1.a": iv(0).answer,
    "iv2.q": iv(1).question,
    "iv2.a": iv(1).answer,
    "rv1.title": rv(0).title,
    "rv1.content": rv(0).content,
    "rv1.grade": rv(0).authorGrade,
    "rv2.title": rv(1).title,
    "rv2.content": rv(1).content,
    "rv2.grade": rv(1).authorGrade,
    status: d.status || "초안(AI)",
    memo: d.memo || "",
  };
  return COLUMNS.map(([, key]) => map[key] ?? "");
}

const split = (s) => String(s ?? "").split("|").map((x) => x.trim()).filter(Boolean);
const parseAct = (s) => {
  const str = String(s ?? "").trim();
  if (!str) return null;
  const m = str.match(/^(.*?)\s*\/\s*(\d+\s*분)\s*$/);
  return m ? { title: m[1].trim(), duration: m[2].replace(/\s/g, "") } : { title: str, duration: "15분" };
};

/** 엑셀 행(헤더→값 객체) → 초안 객체 */
export function rowToDraft(row) {
  const g = (key) => {
    const col = COLUMNS.find((c) => c[1] === key);
    const v = row[col[0]];
    return v == null ? "" : String(v).trim();
  };
  const chapter = (n) => ({
    title: g(`ch${n}.title`),
    learningPoint: g(`ch${n}.learningPoint`),
    activities: [1, 2, 3, 4].map((i) => parseAct(g(`ch${n}.a${i}`))).filter(Boolean),
  });
  const outcome = (n, i) => {
    const [title, ...rest] = split(g(`out${n}`));
    return title ? { title, description: rest.join(" "), iconType: OUTCOME_ICONS[i] } : null;
  };
  return {
    slug: g("slug"),
    level: g("level"),
    sheetCode: g("sheetCode") || null,
    title: g("title"),
    subtitle: g("subtitle"),
    heroHeadline: g("heroHeadline"),
    heroSubcopy: g("heroSubcopy"),
    heroChips: split(g("heroChips")),
    tags: split(g("tags")),
    targetGrade: g("targetGrade"),
    targetDescription: g("targetDescription"),
    targetTags: split(g("targetTags")),
    chapters: [chapter(1), chapter(2)],
    intro: [1, 2, 3].map((i) => ({ subtitle: INTRO_SUBTITLES[i - 1], title: g(`intro${i}.title`), description: g(`intro${i}.description`) })),
    outcomes: [1, 2, 3].map((n, i) => outcome(n, i)).filter(Boolean),
    requirements: g("requirements"),
    materialFee: g("materialFee"),
    operationGuide: split(g("operationGuide")),
    instructorRole: g("instructorRole"),
    instructorQuote: g("instructorQuote"),
    interview: [1, 2].map((i) => ({ question: g(`iv${i}.q`), answer: g(`iv${i}.a`) })).filter((x) => x.question),
    reviews: [1, 2].map((i) => ({ title: g(`rv${i}.title`), content: g(`rv${i}.content`), authorGrade: g(`rv${i}.grade`) })).filter((x) => x.title),
    status: g("status"),
    memo: g("memo"),
  };
}
