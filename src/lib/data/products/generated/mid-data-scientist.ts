// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const midDataScientist: CourseDetail = {
  "slug": "mid-data-scientist",
  "title": "빅데이터 사이언티스트",
  "subtitle": "우리 반 설문 데이터를 직접 수집·정제·시각화하고 팀 인사이트 리포트를 발표하는 데이터 진로 2차시 프로그램",
  "heroImageSrc": "/images/products/mid-data-scientist/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "숫자 뒤에 숨은 이야기를 읽다",
  "heroSubcopy": "현직 데이터 분석가가 학교로 찾아가 설문 설계부터 차트 시각화, 팀 인사이트 발표까지 데이터 사이언스의 한 사이클을 함께 돕니다.",
  "heroChips": [
    "중학교 1~3학년",
    "태블릿 실습",
    "팀 리포트 발표"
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
    "빅데이터",
    "데이터분석",
    "4차산업",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 빅데이터 사이언티스트 강사진",
    "role": "현직 데이터 분석가 & 드림플렉스 교육 설계팀",
    "avatarSrc": "",
    "bio": "좋은 분석은 좋은 질문에서 시작합니다. 숫자는 그다음입니다.",
    "career": [
      "빅데이터 사이언티스트 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "좋은 분석은 좋은 질문에서 시작합니다. 숫자는 그다음입니다.",
    "interview": [
      {
        "question": "수학을 어려워하는 학생도 할 수 있나요?",
        "answer": "복잡한 수식 대신 스프레드시트의 정렬·필터·차트 기능으로 분석합니다. 중요한 것은 계산이 아니라 데이터에서 질문을 찾는 사고이며, 수학이 약한 학생이 오히려 좋은 질문을 던지는 경우가 많습니다."
      },
      {
        "question": "데이터 사이언티스트가 되려면 어떤 진로를 준비하나요?",
        "answer": "통계학·컴퓨터공학·산업공학 등 관련 학과와 ADsP 같은 자격, 데이터 분석가와 엔지니어의 차이를 산업 지도로 정리합니다. 팀 리포트는 진로 포트폴리오의 탐구 활동 사례로 활용됩니다."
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
      "description": "데이터를 질문으로 바꾸는 사고를 훈련하며 데이터 사이언스 분야의 직무와 학과를 탐색합니다",
      "tags": [
        "데이터분석",
        "시각화",
        "논리적사고"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "데이터 처리 흐름 이해",
      "description": "수집·정제·시각화·해석의 데이터 분석 사이클을 실습으로 익힙니다",
      "iconType": "scale"
    },
    {
      "title": "데이터 기반 설득력",
      "description": "질문을 정의하고 차트로 근거를 제시하는 리포트를 완성합니다",
      "iconType": "sparkle"
    },
    {
      "title": "데이터 산업 진로 포트폴리오",
      "description": "관련 학과·자격 경로를 파악하고 분석 결과물을 자기소개서 소재로 남깁니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 데이터는 어떻게 결정을 바꾸나: 산업 지도와 첫 분석",
      "learningPoint": "데이터 수집·정제·시각화의 흐름을 익히고 데이터 분석가·데이터 엔지니어·AI 연구원으로 이어지는 진로 경로를 고교학점제 정보·확률과통계 과목과 연결합니다",
      "carouselImages": [
        "/images/products/mid-data-scientist/curriculum-1-1.webp",
        "/images/products/mid-data-scientist/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "추천 알고리즘은 나를 어떻게 알까: 데이터로 움직이는 세상 사례",
          "duration": "10분"
        },
        {
          "id": "l-1-2",
          "title": "데이터 분석가·엔지니어·AI 연구원: 데이터 산업 지도와 관련 학과·자격(ADsP)",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "우리 반 설문 설계와 스프레드시트 입력·정제 실습",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "첫 차트 만들기: 막대와 원 그래프 중 무엇이 맞을까",
          "duration": "5분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 데이터 프로젝트: 인사이트 리포트 발표",
      "learningPoint": "4~5인 팀이 질문 정의·분석·시각화·발표를 나누어 설문 데이터에서 인사이트를 찾고 리포트를 발표하며 진로 포트폴리오용 분석 결과물을 남깁니다",
      "carouselImages": [
        "/images/products/mid-data-scientist/curriculum-2-1.webp",
        "/images/products/mid-data-scientist/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "팀 편성과 역할: 질문설계·분석·시각화·발표 담당",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "분석 질문 정하기: '우리 반은 왜 아침을 거를까'",
          "duration": "10분"
        },
        {
          "id": "l-2-3",
          "title": "교차 분석과 대시보드 시각화 제작",
          "duration": "20분"
        },
        {
          "id": "l-2-4",
          "title": "인사이트 리포트 발표와 '가장 설득력 있는 차트' 투표",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "데이터 사이언티스트는 질문을 만드는 사람입니다",
      "description": "숫자를 다루는 기술보다 어떤 질문을 던질지가 먼저입니다. 학생들은 추천 알고리즘과 같은 일상 사례로 데이터 산업의 구조를 이해하고 관련 학과와 자격을 지도로 정리합니다.",
      "imageSrc": "/images/products/mid-data-scientist/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "우리 반이 데이터가 되는 시간",
      "description": "직접 설계한 설문으로 우리 반 데이터를 모으고 스프레드시트에서 정제·시각화합니다. 팀별로 분석 질문을 정해 교차 분석하고 대시보드로 발표합니다.",
      "imageSrc": "/images/products/mid-data-scientist/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "차트 하나로 반을 설득한 경험",
      "description": "체험 후 학생들은 뉴스 속 그래프를 의심하고 읽는 눈을 갖습니다. 인사이트 리포트는 정보·수학 계열 진로 포트폴리오와 자기소개서의 탐구 사례가 됩니다.",
      "imageSrc": "/images/products/mid-data-scientist/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "학생 1인 또는 2인당 태블릿 PC 1대와 Wi-Fi 환경이 필요합니다. 구글 스프레드시트 접속이 가능해야 합니다.",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 현직 데이터 분석가 강사진이 실습 템플릿과 함께 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
      "재료비 없음. 태블릿 PC(2인 1대 이상)와 구글 스프레드시트 접속 가능한 Wi-Fi 환경을 사전 확인 부탁드립니다."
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
      "title": "우리 반 아침 결식이 수면 시간이랑 연결됐어요",
      "content": "설문 두 개를 교차해서 봤더니 늦게 자는 친구들이 아침을 거르더라고요. 차트로 보여주니까 반 애들이 다 놀랐어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 2학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "그래프도 거짓말할 수 있다는 걸 배웠어요",
      "content": "축을 조금만 바꿔도 차이가 커 보인다는 걸 직접 해보고 알았어요. 통계학과가 뭘 배우는지도 알게 됐어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 3학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default midDataScientist;
