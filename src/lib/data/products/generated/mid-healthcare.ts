// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const midHealthcare: CourseDetail = {
  "slug": "mid-healthcare",
  "title": "헬스케어 트레이너",
  "subtitle": "체력 측정 데이터를 읽고 운동 처방을 설계하며 웨어러블 기기로 검증하는 헬스케어 트레이너 2차시 진로 프로그램",
  "heroImageSrc": "/images/products/mid-healthcare/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "몸의 데이터를 읽는 트레이너",
  "heroSubcopy": "헬스케어 트레이너가 학교를 찾아가 체력 측정과 웨어러블 심박 데이터 해석법을 가르치고, 팀 운동 처방 프로그램을 설계해 발표까지 함께합니다.",
  "heroChips": [
    "중학교 1~3학년",
    "학교 방문형",
    "웨어러블 데이터 실습"
  ],
  "heroProofStats": [
    {
      "label": "운영 학교",
      "value": "300+"
    },
    {
      "label": "참여 학생",
      "value": "20,000+"
    },
    {
      "label": "평균 만족도",
      "value": "4.8 / 5.0"
    }
  ],
  "heroTheme": "cinematic-dark",
  "tags": [
    "진로직업체험",
    "헬스케어 트레이너",
    "운동 처방",
    "서비스",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 헬스케어 트레이너 강사진",
    "role": "생활스포츠지도사 & 디지털 헬스케어 코칭 강사진",
    "avatarSrc": "",
    "bio": "같은 운동도 심박수를 보면 누구에게는 약이고 누구에게는 무리입니다.",
    "career": [
      "헬스케어 트레이너 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "같은 운동도 심박수를 보면 누구에게는 약이고 누구에게는 무리입니다.",
    "interview": [
      {
        "question": "운동을 잘 못하는 학생도 괜찮나요?",
        "answer": "측정과 처방 설계가 중심이라 운동 능력과 무관하게 참여할 수 있습니다. 시범 동작은 저강도로 구성하며, 팀 안에서 분석가나 프레젠터 역할로 기여할 수 있어요. 건강 특이사항은 사전에 확인합니다."
      },
      {
        "question": "고교학점제와 어떻게 연결되나요?",
        "answer": "체력 프로필 카드와 팀 처방 발표 자료를 학생이 가져갑니다. 체육·보건 계열 선택과목 동기나 데이터 분석 경험으로 진로 포트폴리오에 활용할 수 있습니다."
      }
    ]
  },
  "meta": {
    "level": "중학생 (진로탐색형)",
    "totalLessons": 2,
    "totalDuration": "90분",
    "language": "한국어",
    "hasResources": true
  },
  "price": {
    "original": 0,
    "discounted": 0,
    "currency": "원"
  },
  "programHighlights": [
    {
      "label": "운영 차시",
      "value": "2차시 (90분)",
      "icon": "book"
    },
    {
      "label": "운영 방식",
      "value": "학교 방문형",
      "icon": "school"
    },
    {
      "label": "재료비",
      "value": "재료비 없음",
      "icon": "clock"
    },
    {
      "label": "수업 형태",
      "value": "팀 프로젝트 · 발표",
      "icon": "users"
    }
  ],
  "targetAudience": [
    {
      "grade": "중학교 1~3학년",
      "description": "운동 생리와 데이터 해석을 익히고 헬스케어 산업의 트레이너·코칭 직무를 체험합니다",
      "tags": [
        "운동 생리",
        "데이터 해석",
        "건강 코칭"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "운동 생리·데이터 해석 이해",
      "description": "심박수와 체력 측정값의 의미를 이해하고 목표 심박 구간을 계산합니다",
      "iconType": "scale"
    },
    {
      "title": "고객 맞춤 처방 설계 경험",
      "description": "데이터 분석부터 검증까지 팀으로 설계한 과정을 자기소개서의 문제 해결 사례로 정리합니다",
      "iconType": "sparkle"
    },
    {
      "title": "헬스케어 산업 진로 탐색",
      "description": "퍼스널 트레이너, 재활 트레이너, 디지털 헬스 서비스 기획자 등 경로를 비교합니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 헬스케어 산업과 몸의 데이터",
      "learningPoint": "심박수·근력·유연성 측정값이 의미하는 운동 생리를 이해하고 스포츠·헬스케어 산업의 직무 경로를 진로 포트폴리오에 기록합니다",
      "carouselImages": [
        "/images/products/mid-healthcare/curriculum-1-1.webp",
        "/images/products/mid-healthcare/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "웨어러블 착용 후 안정 시 심박수 측정과 최대 심박수 계산",
          "duration": "10분"
        },
        {
          "id": "l-1-2",
          "title": "헬스케어 산업 지도 그리기: 체육학과·생활스포츠지도사·재활 트레이너·디지털 헬스 기업 경로",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "체력 측정 스테이션 순환: 악력·유연성·제자리 점프·1분 스텝 후 심박 회복",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "내 체력 프로필 카드 작성",
          "duration": "5분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 운동 처방 프로젝트: 고객 맞춤 프로그램 설계",
      "learningPoint": "4~5인 조가 분석가·처방 설계자·시범 코치·프레젠터 역할을 나눠 가상 고객의 운동 프로그램을 설계하고 발표·평가받습니다",
      "carouselImages": [
        "/images/products/mid-healthcare/curriculum-2-1.webp",
        "/images/products/mid-healthcare/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "역할 배정과 고객 케이스 카드 배부: 분석가·처방 설계·시범 코치·프레젠터",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "고객 데이터 분석 후 목표 심박 구간 기준 주 3회 운동 처방 설계",
          "duration": "15분"
        },
        {
          "id": "l-2-3",
          "title": "처방 동작 시범과 웨어러블로 팀원 심박 반응 검증",
          "duration": "15분"
        },
        {
          "id": "l-2-4",
          "title": "팀 처방 프로그램 발표와 안전성·효과성 평가",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "트레이너는 감이 아니라 데이터로 코칭합니다",
      "description": "심박수, 근력, 유연성, 회복 속도. 헬스케어 트레이너는 이 숫자를 읽고 사람마다 다른 운동을 처방합니다. 이 수업은 웨어러블로 자기 몸의 데이터를 측정하고 헬스케어 산업의 직무 흐름을 배우는 데서 시작해요.",
      "imageSrc": "/images/products/mid-healthcare/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "체력을 측정하고, 팀 처방을 설계합니다",
      "description": "체력 측정 스테이션을 돌며 자기 프로필 카드를 만듭니다. 2차시에는 팀별로 가상 고객 케이스를 받아 목표 심박 구간 기준의 운동 처방을 설계하고, 시범 동작 중 웨어러블로 실제 심박 반응을 검증해요.",
      "imageSrc": "/images/products/mid-healthcare/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "운동하는 사람에서 운동을 설계하는 사람으로",
      "description": "체험 후 학생들은 운동을 강도와 목적으로 설명합니다. 체력 프로필 카드와 팀 처방 발표 자료는 진로 포트폴리오의 데이터 기반 문제 해결 사례가 됩니다.",
      "imageSrc": "/images/products/mid-healthcare/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "체육관 또는 책상을 밀어 활동 공간을 확보한 교실 필요. 웨어러블 기기는 드림플렉스가 준비",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 헬스케어 트레이너 강사진이 웨어러블 심박계·악력계·측정 키트를 준비해 방문합니다.",
      "학급 단위(20~30명) 4~5인 조 편성이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
      "재료비 없음(VAT 별도 강사비만 산정), 활동 공간 확보와 학생 건강 특이사항(심장·호흡기)을 사전 확인합니다."
    ],
    "learningPolicy": [
      "모든 실습 재료와 도구는 개인별 또는 모둠별로 제공됩니다.",
      "안전 수칙 안내 후 활동을 시작하며, 강사가 상시 지도합니다.",
      "학생 개별 결과물은 수업 종료 후 가져갈 수 있습니다."
    ],
    "deviceLimit": [
      "운영에 필요한 장비와 재료는 드림플렉스가 준비해 방문합니다."
    ],
    "intellectualProperty": [
      "학생 창작물의 저작권은 학생 본인에게 귀속됩니다."
    ],
    "coachingInfo": [
      "수업 후 진로 포트폴리오에 활용할 수 있는 활동 기록지를 제공합니다."
    ]
  },
  "reviews": [
    {
      "id": "rev-1",
      "rating": 5,
      "title": "제 심박수가 1분 만에 얼마나 회복되는지 봤어요",
      "content": "스텝 하고 나서 심박이 떨어지는 속도로 체력을 본다는 게 신기했어요. 프로필 카드에 제 숫자가 다 적혀 있어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 2학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "처방 설계자 역할이 진짜 트레이너 같았어요",
      "content": "고객 카드 보고 목표 심박 구간 계산해서 주 3회 프로그램 짰는데, 시범 때 팀원 심박이 딱 그 구간에 들어와서 소름 돋았어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 3학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default midHealthcare;
