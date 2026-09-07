import Image from "next/image";
import Link from "next/link";
import type { CourseDetail } from "@/lib/types";
import { SchoolIcon, ClockIcon, BookOutlineIcon } from "@/components/icons";

interface ProductHeroProps {
  course: CourseDetail;
}

const DARK = "#121212";

/**
 * 상세페이지 히어로 — 콜로소 상세페이지(catalog-cover) 레이아웃
 * 1) 전폭 커버 사진(선명하게, 아래로 갈수록 검정으로 페이드)
 * 2) 그 위에 중앙 정렬 캡션: 브레드크럼 › 제목 › 강사 › 아이콘 3개 › 태그 칩 › CTA
 * 3) 아래에 "프로그램 상세 정보 | 견적" 2단 박스
 */
export function ProductHero({ course }: ProductHeroProps) {
  const { title, heroImageSrc, heroHeadline, heroSubcopy, heroChips, tags, meta, instructor, programHighlights, requiredTools } = course;

  const headline = heroHeadline ?? title;
  const subcopy = heroSubcopy ?? course.subtitle;
  const level = tags.includes("초등") ? "초등 진로체험" : "중등 진로체험";
  const category = tags[2] ?? "";
  const chips = (heroChips ?? tags).slice(0, 4);

  const find = (label: string) => programHighlights?.find((h) => h.label === label)?.value;
  const grade = find("대상 학년") ?? meta.level;
  const lessons = find("운영 차시") ?? `${meta.totalLessons}차시 (${meta.totalDuration})`;
  const method = find("운영 방식") ?? "학교 방문형";
  const fee = find("재료비") ?? "문의";

  const features = [
    { icon: <SchoolIcon width={20} height={20} />, label: grade },
    { icon: <ClockIcon width={20} height={20} />, label: lessons },
    { icon: <BookOutlineIcon width={20} height={20} />, label: method },
  ];

  const details: [string, string][] = [
    ["대상 학년", grade],
    ["운영 차시", lessons],
    ["운영 방식", method],
    ["수업 언어", meta.language],
    ["강사", instructor.role],
  ];
  if (requiredTools?.[0]) details.push(["학교 준비", requiredTools[0].description]);

  return (
    <div className="product-hero-container text-white" style={{ backgroundColor: DARK }}>
      {/* 1. 커버 사진 */}
      <section className="product-hero relative">
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[420px] lg:h-[560px]">
          {heroImageSrc && (
            <>
              {/* 흐린 배경: 사진 비율이 화면과 달라도 검은 띠 없이 채움 */}
              <Image src={heroImageSrc} alt="" fill aria-hidden className="z-0 scale-110 object-cover opacity-50 blur-2xl" sizes="100vw" />
              {/* 실제 사진: 잘라내지 않고 전체 표시 */}
              <div className="absolute inset-0 z-[1] mx-auto max-w-[1440px]">
                <Image src={heroImageSrc} alt={headline} fill priority className="object-contain" sizes="100vw" />
              </div>
            </>
          )}
          {/* 아래로 페이드 (콜로소 catalog-cover 스타일) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[70%]"
            style={{ background: `linear-gradient(to top, ${DARK} 0%, ${DARK} 25%, ${DARK}d9 50%, ${DARK}00 100%)` }}
          />
        </div>

        {/* 2. 캡션 */}
        <div className="relative z-10 mx-auto -mt-[120px] flex w-full max-w-[880px] flex-col items-center px-[16px] text-center sm:-mt-[160px] lg:-mt-[200px]">
          <p className="mb-[14px] flex items-center gap-[8px] text-[1.3rem] font-medium text-white/60">
            <span>{level}</span>
            <span aria-hidden>›</span>
            <span>{category || title}</span>
          </p>
          <h1 className="product-hero-title mb-[14px] text-[2.6rem] font-bold leading-[1.3] tracking-[-0.02em] sm:text-[3.4rem] lg:text-[4.0rem]">
            {headline}
          </h1>
          <p className="mb-[20px] max-w-[720px] text-[1.4rem] leading-[1.7] text-white/75 sm:text-[1.6rem]">{subcopy}</p>
          <p className="mb-[28px] text-[1.5rem] font-semibold">
            <span className="text-white/60">{title}</span> <span className="mx-[6px] text-white/30">|</span> {instructor.name}
          </p>

          <ul className="mb-[24px] flex items-start justify-center gap-[28px] sm:gap-[40px]">
            {features.map((f) => (
              <li key={f.label} className="flex w-[96px] flex-col items-center gap-[10px]">
                <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white/10 text-white">{f.icon}</span>
                <span className="text-[1.2rem] font-semibold leading-[1.3] text-white/85">{f.label}</span>
              </li>
            ))}
          </ul>

          <ul className="mb-[28px] flex flex-wrap justify-center gap-[6px]">
            {chips.map((c) => (
              <li key={c} className="rounded-[4px] bg-white/12 px-[10px] py-[5px] text-[1.2rem] font-semibold text-white/90">
                {c}
              </li>
            ))}
          </ul>

          <Link
            href="/ai-quote"
            className="inline-flex h-[48px] w-full max-w-[320px] items-center justify-center rounded-[6px] bg-[var(--color-primary,#2B6B9A)] text-[1.5rem] font-bold text-white transition-colors hover:bg-[var(--color-accent,#4AADE6)]"
          >
            AI 견적 요청하기
          </Link>
        </div>
      </section>

      {/* 3. 프로그램 상세 정보 | 견적 */}
      <div className="mx-auto mt-[56px] w-full max-w-[1120px] px-[16px] pb-[56px] sm:px-[24px] lg:px-[32px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[8px] border border-white/10 lg:grid-cols-2">
          <section className="border-b border-white/10 p-[28px] lg:border-b-0 lg:border-r">
            <h2 className="mb-[18px] text-[1.7rem] font-bold">프로그램 상세 정보</h2>
            <dl className="grid grid-cols-[96px_1fr] gap-y-[10px] text-[1.4rem]">
              {details.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-white/50">{k}</dt>
                  <dd className="text-white/90">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="flex flex-col justify-between p-[28px]">
            <div>
              <h2 className="mb-[18px] text-[1.7rem] font-bold">견적 안내</h2>
              <p className="text-[1.3rem] text-white/50">재료비</p>
              <p className="mb-[8px] text-[2.6rem] font-bold">
                {fee}
                {/원$/.test(fee) && <span className="ml-[4px] text-[1.4rem] font-medium text-white/60">/ 1인</span>}
              </p>
              <p className="text-[1.3rem] leading-[1.6] text-white/55">
                강사비·재료비·이동비를 합친 학급별 견적은 AI 견적으로 바로 확인할 수 있습니다. 학교 상황에 맞춰 차시·인원 조정이 가능합니다.
              </p>
            </div>
            <Link
              href="/ai-quote"
              className="mt-[20px] inline-flex h-[44px] items-center justify-center rounded-[6px] border border-white/25 text-[1.4rem] font-bold text-white transition-colors hover:bg-white/10"
            >
              학급 견적 바로 받기
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
