// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const midSmartfarm: CourseDetail = {
  "slug": "mid-smartfarm",
  "title": "스마트팜 개발자",
  "subtitle": "센서로 식물 환경을 측정하고 자동 급수 로직을 설계해 팀 스마트팜 시제품을 발표하는 농업기술 진로 2차시 프로그램",
  "heroImageSrc": "/images/products/mid-smartfarm/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "데이터가 식물을 키우는 농장",
  "heroSubcopy": "스마트팜 엔지니어가 센서 키트를 들고 학교로 찾아가 환경 측정, 자동화 로직 설계, 팀 시제품 발표까지 함께합니다.",
  "heroChips": [
    "중학교 1~3학년",
    "센서 키트 제공",
    "팀 시제품 발표"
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
    "스마트팜",
    "농업기술",
    "4차산업",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 스마트팜 개발자 강사진",
    "role": "스마트팜 엔지니어 & 드림플렉스 교육 설계팀",
    "avatarSrc": "",
    "bio": "식물은 말을 못 하지만 센서는 식물의 목소리를 숫자로 들려줍니다.",
    "career": [
      "스마트팜 개발자 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "식물은 말을 못 하지만 센서는 식물의 목소리를 숫자로 들려줍니다.",
    "interview": [
      {
        "question": "코딩을 못 해도 자동화 로직을 만들 수 있나요?",
        "answer": "'조건이 이러면 이렇게 한다'는 규칙을 카드로 조립하는 방식이라 코딩 지식이 없어도 됩니다. 로직의 구조를 이해하는 것이 목표이며, 실제 센서 키트는 강사가 세팅합니다."
      },
      {
        "question": "스마트팜 개발자는 어떤 공부를 하나요?",
        "answer": "농업생명공학, 컴퓨터공학, 전자공학 등 여러 학과에서 갈 수 있는 융합 직무임을 산업 지도로 안내합니다. 팀 설계도는 공학·농생명 계열 진로 포트폴리오의 탐구 활동으로 활용됩니다."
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
      "description": "센서와 자동화 로직을 다루며 농업과 IT가 결합된 신산업의 직무와 학과를 탐색합니다",
      "tags": [
        "농업기술",
        "센서·자동화",
        "문제해결"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "센서와 자동화 원리 이해",
      "description": "환경 측정과 조건 기반 자동 제어의 흐름을 실습으로 익힙니다",
      "iconType": "scale"
    },
    {
      "title": "문제 해결형 설계 경험",
      "description": "작물에 맞는 환경 조건과 급수 로직을 담은 시제품을 팀으로 완성합니다",
      "iconType": "sparkle"
    },
    {
      "title": "애그테크 진로 포트폴리오",
      "description": "농업기술 분야 직무·학과를 파악하고 설계도를 자기소개서 소재로 남깁니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 농업이 IT를 만나다: 산업 지도와 센서 측정",
      "learningPoint": "온도·습도·토양수분 센서로 식물 환경을 측정하고 스마트팜 개발자·농업 데이터 분석가·식물공장 운영자로 이어지는 진로 경로를 고교학점제 정보·생명과학 과목과 연결합니다",
      "carouselImages": [
        "/images/products/mid-smartfarm/curriculum-1-1.webp",
        "/images/products/mid-smartfarm/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "도심 식물공장과 자동화 온실: 스마트팜이 바꾼 농업 사례",
          "duration": "10분"
        },
        {
          "id": "l-1-2",
          "title": "스마트팜 개발자·농업 데이터 분석가·식물공장 운영자: 애그테크 산업 지도와 관련 학과",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "센서 키트 실습: 온도·습도·토양수분 측정과 기록",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "식물이 원하는 환경 조건표 작성",
          "duration": "5분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 스마트팜 시제품 설계 프로젝트",
      "learningPoint": "4~5인 팀이 작물 선정·센서 배치·자동 급수 로직·발표를 나누어 스마트팜 시제품을 설계하고 발표하며 진로 포트폴리오용 설계도를 남깁니다",
      "carouselImages": [
        "/images/products/mid-smartfarm/curriculum-2-1.webp",
        "/images/products/mid-smartfarm/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "팀 편성과 역할: 작물연구·센서·로직설계·발표 담당",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "작물 선정과 목표 환경 설정",
          "duration": "10분"
        },
        {
          "id": "l-2-3",
          "title": "'토양수분이 30% 아래면 급수' 자동화 로직 설계와 모형 제작",
          "duration": "20분"
        },
        {
          "id": "l-2-4",
          "title": "시제품 발표와 '가장 실현 가능한 농장' 투표",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "농부의 감이 데이터가 되는 시대",
      "description": "스마트팜은 센서가 측정한 데이터로 물과 빛을 자동 조절하는 농장입니다. 학생들은 도심 식물공장 사례로 애그테크 산업의 구조를 이해하고 관련 학과와 직무를 지도로 정리합니다.",
      "imageSrc": "/images/products/mid-smartfarm/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "측정하고, 조건을 세우고, 자동화하다",
      "description": "센서 키트로 온도·습도·토양수분을 직접 측정해 식물이 원하는 조건표를 만듭니다. 팀별로 작물을 정하고 '수분이 낮으면 급수'와 같은 자동화 로직을 설계해 모형 시제품으로 발표합니다.",
      "imageSrc": "/images/products/mid-smartfarm/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "농업이 진로 후보에 들어오는 순간",
      "description": "체험 후 학생들은 농업을 IT·데이터·생명과학이 만나는 산업으로 봅니다. 스마트팜 설계도와 조건표는 공학·농생명 계열 진로 포트폴리오와 자기소개서의 탐구 사례가 됩니다.",
      "imageSrc": "/images/products/mid-smartfarm/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "별도 기기 필요 없음. 센서 키트는 드림플렉스가 준비하며 일반 교실 또는 과학실에서 운영 가능합니다.",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 스마트팜 엔지니어 강사진이 센서 키트와 모형 재료를 갖고 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
      "재료비 없음. 센서 키트는 조별 1세트로 순환 사용하며 물 사용이 가능한 공간을 권장합니다."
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
      "title": "흙에 센서를 꽂으니까 숫자가 바로 바뀌었어요",
      "content": "물을 조금 부으니까 토양수분 값이 확 올라가서 신기했어요. 우리 팀은 딸기 농장을 설계했는데 실현 가능성 1등 받았어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 1학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "농업이 이렇게 첨단일 줄 몰랐어요",
      "content": "도심 건물에서 상추를 키우는 식물공장 영상을 보고 놀랐어요. 농업생명공학과라는 학과가 있다는 것도 처음 알았어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 2학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default midSmartfarm;
