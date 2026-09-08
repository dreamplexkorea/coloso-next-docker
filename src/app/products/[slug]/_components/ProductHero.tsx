import Image from "next/image";
import type { CourseDetail } from "@/lib/types";
import { SchoolIcon, ClockIcon, BookOutlineIcon } from "@/components/icons";

interface ProductHeroProps {
  course: CourseDetail;
}

const DARK = "#0F1E2E";

/**
 * 상세페이지 히어로 — 콜로소 상세페이지(catalog-cover) 레이아웃, 견적 CTA 없음
 * 1) 전폭 커버 사진(잘라내지 않고 선명하게, 아래로 페이드)
 * 2) 중앙 정렬 캡션: 레벨 › 카테고리, 제목, 설명, 강사, 아이콘 3개, 태그 칩
 * 3) 원래 템플릿의 정보 스트립 4칸 + 신뢰지표
 */
export function ProductHero({ course }: ProductHeroProps) {
  const { title, heroImageSrc, heroHeadline, heroSubcopy, heroChips, heroProofStats, tags, meta, instructor, programHighlights } = course;

  const headline = heroHeadline ?? title;
  const subcopy = heroSubcopy ?? course.subtitle;
  const level = tags.includes("초등") ? "초등 진로체험" : "중등 진로체험";
  const category = tags[2] ?? "";
  // 칩에서 학년 표기는 제외
  const chips = (heroChips ?? tags).filter((c) => !/학년/.test(c)).slice(0, 4);

  const highlights = (programHighlights ?? []).filter((h) => h.label !== "대상 학년");
  const find = (label: string) => highlights.find((h) => h.label === label)?.value;
  const features = [
    { icon: <ClockIcon width={20} height={20} />, label: find("운영 차시") ?? `${meta.totalLessons}차시 (${meta.totalDuration})` },
    { icon: <SchoolIcon width={20} height={20} />, label: find("운영 방식") ?? "학교 방문형" },
    { icon: <BookOutlineIcon width={20} height={20} />, label: find("수업 형태") ?? "실습 중심" },
  ];

  return (
    <div className="product-hero-container text-white" style={{ backgroundColor: DARK }}>
      <section className="product-hero relative">
        {/* 1. 커버 사진 */}
        <div className="relative h-[280px] w-full overflow-hidden sm:h-[400px] lg:h-[540px]">
          {heroImageSrc && (
            <>
              <Image src={heroImageSrc} alt="" fill aria-hidden className="z-0 scale-110 object-cover opacity-50 blur-2xl" sizes="100vw" />
              <div className="absolute inset-0 z-[1] mx-auto max-w-[1440px]">
                <Image src={heroImageSrc} alt={headline} fill priority className="object-contain" sizes="100vw" />
              </div>
            </>
          )}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[70%]"
            style={{ background: `linear-gradient(to top, ${DARK} 0%, ${DARK} 22%, ${DARK}d9 50%, ${DARK}00 100%)` }}
          />
        </div>

        {/* 2. 중앙 캡션 */}
        <div className="relative z-10 mx-auto -mt-[110px] flex w-full max-w-[880px] flex-col items-center px-[16px] text-center sm:-mt-[150px] lg:-mt-[190px]">
          <p className="mb-[14px] flex items-center gap-[8px] text-[1.3rem] font-medium text-white/60">
            <span>{level}</span>
            <span aria-hidden>›</span>
            <span>{category || title}</span>
          </p>
          <h1 className="product-hero-title mb-[14px] text-[2.6rem] font-bold leading-[1.3] tracking-[-0.02em] sm:text-[3.4rem] lg:text-[4.0rem]">
            {headline}
          </h1>
          <p className="mb-[20px] max-w-[720px] text-[1.4rem] leading-[1.7] text-white/75 sm:text-[1.6rem]">{subcopy}</p>
          <p className="mb-[32px] text-[1.5rem] font-semibold">
            <span className="text-white/60">{title}</span>
            <span className="mx-[10px] text-white/30">|</span>
            {instructor.name}
          </p>

          <ul className="mb-[24px] flex items-start justify-center gap-[28px] sm:gap-[44px]">
            {features.map((f) => (
              <li key={f.label} className="flex w-[104px] flex-col items-center gap-[10px]">
                <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white/10 text-white">{f.icon}</span>
                <span className="text-[1.2rem] font-semibold leading-[1.3] text-white/85">{f.label}</span>
              </li>
            ))}
          </ul>

          {chips.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-[6px]">
              {chips.map((c) => (
                <li key={c} className="rounded-[4px] bg-white/12 px-[10px] py-[5px] text-[1.2rem] font-semibold text-white/90">
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 3. 원래 템플릿: 정보 스트립 + 신뢰지표 */}
      <div className="relative z-30 mx-auto mt-[48px] w-full max-w-[1120px] px-[16px] pb-[48px] sm:px-[24px] lg:px-[32px]">
        {highlights.length > 0 && (
          <div className="grid grid-cols-1 gap-0 overflow-hidden rounded-[16px] border border-white/10 bg-[#1A2A3A] shadow-2xl sm:grid-cols-4">
            {highlights.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col items-start gap-[4px] p-[24px] ${
                  idx < highlights.length - 1 ? "border-b border-white/5 sm:border-b-0 sm:border-r" : ""
                }`}
              >
                <span className="text-[1.1rem] font-bold uppercase tracking-[0.05em] text-[#4AADE6]">{item.label}</span>
                <span className="text-[1.8rem] font-extrabold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        )}

        {heroProofStats && heroProofStats.length > 0 && (
          <div className="mt-[24px] flex flex-wrap items-center justify-center gap-x-[40px] gap-y-[16px] rounded-[12px] bg-[#2B6B9A]/10 py-[16px]">
            {heroProofStats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-[8px]">
                <span className="text-[1.2rem] font-medium text-slate-400">{stat.label}</span>
                <span className="text-[2.0rem] font-black tracking-tight text-[#4AADE6]">{stat.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
