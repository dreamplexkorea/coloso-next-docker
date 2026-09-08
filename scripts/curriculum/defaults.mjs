/**
 * 초안 객체 + 매핑 + 사진 manifest → CourseDetail 객체. 빈 값은 기본값으로 채우고 경고를 남긴다.
 */
const LEVEL_LABEL = { elem: "초등", mid: "중등" };
const LEVEL_EYEBROW = { elem: "DREAMPLEX · 드림하이 초등관 진로체험", mid: "DREAMPLEX · 중학교 진로직업체험" };
const LEVEL_META = { elem: "초등학생 (체험형)", mid: "중학생 (진로탐색형)" };

const PROOF_STATS = [
  { label: "운영 학교", value: "300+" },
  { label: "참여 학생", value: "20,000+" },
  { label: "평균 만족도", value: "4.8 / 5.0" },
];

const DEFAULT_NOTICE = (level) => ({
  learningPolicy: [
    "모든 실습 재료와 도구는 개인별 또는 모둠별로 제공됩니다.",
    "안전 수칙 안내 후 활동을 시작하며, 강사가 상시 지도합니다.",
    "학생 개별 결과물은 수업 종료 후 가져갈 수 있습니다.",
  ],
  deviceLimit: ["운영에 필요한 장비와 재료는 드림플렉스가 준비해 방문합니다."],
  intellectualProperty: ["학생 창작물의 저작권은 학생 본인에게 귀속됩니다."],
  coachingInfo:
    level === "mid"
      ? ["수업 후 진로 포트폴리오에 활용할 수 있는 활동 기록지를 제공합니다."]
      : ["수업 후 가정에서 이어서 해볼 수 있는 활동 안내지를 제공합니다."],
});

export function buildCourseDetail(d, m, photos) {
  const warns = [];
  const need = (v, name, fallback) => {
    if (v == null || v === "" || (Array.isArray(v) && v.length === 0)) {
      warns.push(`'${name}' 비어 있음 → 기본값`);
      return fallback;
    }
    return v;
  };
  const level = m.level;
  const lv = LEVEL_LABEL[level];
  const title = need(d.title, "프로그램명", m.title);
  const img = photos || { hero: "", card: "", intro: ["", "", ""], curriculum: [[], []] };

  const chapters = need(d.chapters, "챕터", []).slice(0, 2).map((c, i) => ({
    id: `ch-${i + 1}`,
    title: `${i + 1}차시. ${need(c.title, `${i + 1}차시 제목`, "수업")}`,
    learningPoint: c.learningPoint || "",
    carouselImages: img.curriculum[i] || [],
    lessons: (c.activities || []).map((a, j) => ({ id: `l-${i + 1}-${j + 1}`, title: a.title, duration: a.duration })),
  }));

  const targetGrade = need(d.targetGrade, "추천학년", level === "elem" ? "초등학교 전 학년" : "중학교 1~3학년");
  const fee = d.materialFee || "재료비 없음";

  const detail = {
    slug: m.slug,
    title,
    subtitle: need(d.subtitle, "부제", `${title} 진로체험 2차시 프로그램`),
    heroImageSrc: img.hero,
    heroEyebrow: LEVEL_EYEBROW[level],
    heroHeadline: need(d.heroHeadline, "히어로 헤드라인", title),
    heroSubcopy: d.heroSubcopy || d.subtitle || "",
    heroChips: need(d.heroChips, "히어로 칩", [targetGrade, "학교 방문형", "실습 중심"]),
    heroProofStats: PROOF_STATS,
    heroTheme: "cinematic-dark",
    tags: need(d.tags, "태그", ["진로직업체험", title, m.navCategory, lv]),
    status: "학교 출강 운영중",
    instructor: {
      name: `DREAMPLEX ${title.toUpperCase()} 강사진`,
      role: d.instructorRole || `${title} 현직 전문가 & 드림플렉스 교육 설계팀`,
      avatarSrc: "",
      bio: d.instructorQuote || `${title} 현장 경험을 가진 전문가가 학생 눈높이에 맞춰 수업을 진행합니다.`,
      career: [
        `${title} 분야 현직 경력 보유`,
        `${lv === "초등" ? "초등학생" : "중학생"} 대상 진로체험 수업 다수 운영`,
        "드림플렉스 강사 교육 과정 이수 및 안전교육 수료",
      ],
      quote: d.instructorQuote || "",
      interview: (d.interview || []).map((iv) => ({ question: iv.question, answer: iv.answer })),
    },
    meta: { level: LEVEL_META[level], totalLessons: 2, totalDuration: "90분", language: "한국어", hasResources: true },
    price: { original: 0, discounted: 0, currency: "원" },
    programHighlights: [
      { label: "운영 차시", value: "2차시 (90분)", icon: "book" },
      { label: "운영 방식", value: "학교 방문형", icon: "school" },
      { label: "재료비", value: fee, icon: "clock" },
      { label: "수업 형태", value: level === "mid" ? "팀 프로젝트 · 발표" : "개인 실습 · 작품 완성", icon: "users" },
    ],
    targetAudience: [
      {
        grade: targetGrade,
        description: d.targetDescription || "",
        tags: d.targetTags || [],
      },
    ],
    expectedOutcomes: (d.outcomes || []).map((o) => ({ title: o.title, description: o.description, iconType: o.iconType || "sparkle" })),
    curriculum: chapters,
    introSections: [0, 1, 2].map((i) => {
      const s = d.intro?.[i] || {};
      return { subtitle: s.subtitle || ["CLASS INTRO", "EXPERIENCE", "TRANSFORMATION"][i], title: s.title || "", description: s.description || "", imageSrc: img.intro[i] || "" };
    }),
    requiredTools: d.requirements ? [{ name: "학교 준비 사항", description: d.requirements, iconSrc: "" }] : [],
    notice: {
      operationGuide: need(d.operationGuide, "운영안내", [
        `전국 ${lv === "초등" ? "초등학교" : "중학교"} 어디든 전문 강사진이 재료와 함께 직접 방문합니다.`,
        "학급 단위 운영이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
        `재료비 ${fee}${d.requirements ? ` · ${d.requirements}` : ""}`,
      ]),
      ...DEFAULT_NOTICE(level),
    },
    reviews: (d.reviews || []).map((r, i) => ({
      id: `rev-${i + 1}`,
      rating: 5,
      title: r.title,
      content: r.content,
      authorName: ["김*준 학생", "이*서 학생", "박*우 학생"][i % 3],
      authorGrade: r.authorGrade || targetGrade,
      characterId: (i % 4) + 1,
    })),
    relatedCourses: [],
  };
  return { detail, warns };
}
