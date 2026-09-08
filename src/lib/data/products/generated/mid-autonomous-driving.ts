// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const midAutonomousDriving: CourseDetail = {
  "slug": "mid-autonomous-driving",
  "title": "자율주행 전문가",
  "subtitle": "자율주행 산업의 센서·인지·판단 구조를 배우고, 오조봇으로 팀별 도심 주행 알고리즘을 설계·검증하는 2차시 진로 프로그램",
  "heroImageSrc": "/images/products/mid-autonomous-driving/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "센서가 보고 알고리즘이 결정한다",
  "heroSubcopy": "자율주행·로보틱스 교육 강사가 학교로 찾아가 센서 원리와 판단 알고리즘을 오조봇 주행 미션으로 체험하게 합니다.",
  "heroChips": [
    "중학교 1~3학년",
    "학교 방문형",
    "오조봇 미션"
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
    "자율주행 전문가",
    "4차산업",
    "모빌리티",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 자율주행 전문가 강사진",
    "role": "자율주행·로보틱스 교육 전문 강사 & 드림플렉스 교육 설계팀",
    "avatarSrc": "",
    "bio": "자율주행차가 멈추는 데는 이유가 있고, 그 이유를 코드로 찾는 것이 엔지니어의 일입니다.",
    "career": [
      "자율주행 전문가 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "자율주행차가 멈추는 데는 이유가 있고, 그 이유를 코드로 찾는 것이 엔지니어의 일입니다.",
    "interview": [
      {
        "question": "코딩을 배운 적이 없어도 괜찮나요?",
        "answer": "오조봇은 컬러 코드로 명령을 주기 때문에 텍스트 코딩 경험이 없어도 알고리즘 사고를 익힐 수 있습니다. 규칙을 설계하고 실패를 분석해 수정하는 과정 자체가 자율주행 SW 개발의 축소판입니다."
      },
      {
        "question": "초등 오조봇 수업과 무엇이 다른가요?",
        "answer": "초등은 색 선을 따라 움직이는 놀이 중심이고, 중등은 카메라·라이다 등 실제 센서 원리와 인지-판단-제어 구조를 배운 뒤 교차로·장애물이 있는 도심 미션을 팀으로 설계하고 디버깅합니다. 모빌리티 산업 진로 지도가 더해집니다."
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
      "description": "센서·인지·판단·제어로 이어지는 자율주행 원리를 이해하고 모빌리티 산업의 직무를 탐색합니다",
      "tags": [
        "자율주행",
        "알고리즘",
        "모빌리티산업"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "자율주행 구조 이해",
      "description": "센서의 종류와 인지-판단-제어 흐름을 설명하고 오조봇 코드에 적용할 수 있습니다",
      "iconType": "scale"
    },
    {
      "title": "팀 알고리즘 설계·검증",
      "description": "역할을 나눠 도심 주행 미션을 설계하고 디버깅으로 완주를 달성합니다",
      "iconType": "sparkle"
    },
    {
      "title": "모빌리티 진로 포트폴리오",
      "description": "도로 설계도와 디버깅 기록을 고교학점제 정보·물리 선택 및 자기소개서 탐구 사례로 정리합니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 자율주행차는 어떻게 세상을 보는가",
      "learningPoint": "카메라·라이다·레이더 센서와 인지-판단-제어 구조를 이해하고, 자율주행 SW 엔지니어·센서 개발자·모빌리티 기획자로 이어지는 진로 경로를 정보·물리 선택과목과 연결합니다",
      "carouselImages": [
        "/images/products/mid-autonomous-driving/curriculum-1-1.webp",
        "/images/products/mid-autonomous-driving/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "자율주행 레벨 0~5 퀴즈: 지금 도로 위의 차는 몇 레벨일까",
          "duration": "5분"
        },
        {
          "id": "l-1-2",
          "title": "카메라·라이다·레이더: 센서 원리와 인지-판단-제어 구조",
          "duration": "15분"
        },
        {
          "id": "l-1-3",
          "title": "센서 개발자에서 자율주행 SW 엔지니어·모빌리티 기획까지: 산업 지도와 학과·직무 경로",
          "duration": "10분"
        },
        {
          "id": "l-1-4",
          "title": "오조봇 광센서 원리와 컬러 코드 명령어 실습: 속도·회전·정지",
          "duration": "15분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 도심 주행 미션: 알고리즘 설계와 검증",
      "learningPoint": "4~5인 팀이 도로 설계·코드 설계·테스트·발표 역할을 나눠 장애물과 교차로가 있는 도심 맵에서 오조봇 주행 알고리즘을 설계하고 검증 결과를 발표합니다",
      "carouselImages": [
        "/images/products/mid-autonomous-driving/curriculum-2-1.webp",
        "/images/products/mid-autonomous-driving/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "팀 역할 분담(도로 설계·코드 설계·테스트 드라이버·발표)과 미션 맵 확인",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "도심 맵 설계: 교차로·장애물·목적지를 담은 도로와 컬러 코드 경로 그리기",
          "duration": "15분"
        },
        {
          "id": "l-2-3",
          "title": "주행 테스트와 디버깅: 실패 지점 분석 후 코드 수정 반복",
          "duration": "15분"
        },
        {
          "id": "l-2-4",
          "title": "팀 주행 시연과 알고리즘 발표·평가(완주·장애물 회피·설계 논리)",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "자율주행은 눈(센서)과 뇌(알고리즘)의 협업입니다",
      "description": "자율주행차는 카메라·라이다·레이더로 세상을 인지하고, 알고리즘으로 판단해, 제어 장치로 움직입니다. 자율주행 전문가는 이 인지-판단-제어 구조를 만드는 사람이며, 완성차·IT·로보틱스가 함께 뛰어드는 모빌리티 산업의 핵심입니다.",
      "imageSrc": "/images/products/mid-autonomous-driving/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "오조봇으로 도심 주행 알고리즘을 설계하고 검증합니다",
      "description": "광센서로 컬러 코드를 읽는 오조봇의 원리를 배운 뒤, 팀이 교차로와 장애물이 있는 도심 맵을 설계하고 주행 알고리즘을 컬러 코드로 짭니다. 테스트에서 실패한 지점을 분석해 수정하는 디버깅을 반복하며 완주에 도전합니다.",
      "imageSrc": "/images/products/mid-autonomous-driving/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "'안 돼, 거기가 아니야'에서 '왜 거기로 갔는지 안다'로",
      "description": "로봇이 엉뚱한 길로 가는 이유를 센서 입력과 코드 규칙으로 설명하게 됩니다. 팀 도로 설계도와 디버깅 기록은 정보·공학 계열 진로 포트폴리오의 탐구 자료가 됩니다.",
      "imageSrc": "/images/products/mid-autonomous-driving/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "별도 기기 필요 없음(오조봇·마커·맵은 강사 지참). 책상을 붙여 팀별 넓은 작업면을 만들 수 있는 교실 권장",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 자율주행·로보틱스 교육 강사진이 오조봇과 컬러 마커, 미션 맵을 갖고 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 4~5인 팀 편성으로 2차시(90분) 연속 수업을 권장합니다.",
      "재료비 없음. 팀별로 책상을 붙여 맵을 펼칠 수 있는 작업면이 필요하며 오조봇은 팀당 1대 이상 제공합니다."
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
      "title": "실패한 이유를 코드에서 찾았어요",
      "content": "교차로에서 오조봇이 계속 왼쪽으로 갔는데 테스트 담당인 제가 컬러 코드 순서가 틀린 걸 찾았어요. 디버깅이 뭔지 몸으로 알았어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 1학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "라이다가 뭔지 이제 설명할 수 있어요",
      "content": "자율주행차 뉴스 볼 때 센서 이름이 들려요. 우리 팀 도로 설계도를 포트폴리오에 넣었고 자율주행 SW 엔지니어가 목표가 됐어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 3학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default midAutonomousDriving;
