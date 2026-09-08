// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const midRobot: CourseDetail = {
  "slug": "mid-robot",
  "title": "로봇 공학자",
  "subtitle": "Mbot을 조립·프로그래밍하고 팀 스마트 로봇 챌린지로 미션을 해결하는 2차시 진로 프로그램",
  "heroImageSrc": "/images/products/mid-robot/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "조립하고 코딩하면 움직인다",
  "heroSubcopy": "센서·모터·코드가 결합되는 로봇 공학의 구조를 배우고, 팀이 조립한 Mbot으로 미션 챌린지에 도전합니다.",
  "heroChips": [
    "중학교 1~3학년",
    "학교 방문형",
    "로봇 조립·코딩"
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
    "로봇공학",
    "과학/기술",
    "코딩",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 로봇 공학자 강사진",
    "role": "로봇 제어 엔지니어 출신 강사 & 드림플렉스 교육 설계팀",
    "avatarSrc": "",
    "bio": "로봇이 처음 선을 따라 달리는 순간, 학생들은 자기 코드가 세상을 움직였다는 걸 알게 됩니다.",
    "career": [
      "로봇 공학자 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "로봇이 처음 선을 따라 달리는 순간, 학생들은 자기 코드가 세상을 움직였다는 걸 알게 됩니다.",
    "interview": [
      {
        "question": "조립이 어렵거나 시간이 부족하지 않나요?",
        "answer": "Mbot은 나사 몇 개와 커넥터로 20분 안에 조립되도록 설계된 교육용 로봇입니다. 팀 안에서 기구 담당과 코딩 담당이 병행 작업하도록 구성해 시간 안에 첫 주행까지 마칩니다."
      },
      {
        "question": "코딩 경험이 없는 학생도 미션을 해결할 수 있나요?",
        "answer": "블록 코딩으로 센서 값과 모터 동작을 조립하듯 연결합니다. 기본 코드 틀을 제공하고 팀이 수치를 바꿔 튜닝하는 방식이라 코딩이 처음인 학생도 미션을 완주합니다."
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
      "description": "하드웨어와 소프트웨어가 만나는 로봇 공학의 문제 해결 과정을 경험하며 공학 분야를 탐색합니다",
      "tags": [
        "로봇공학",
        "센서제어",
        "협업설계"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "로봇 구조 이해",
      "description": "센서·제어기·구동부의 연결과 판단 흐름을 조립으로 확인합니다",
      "iconType": "scale"
    },
    {
      "title": "조립·제어 코딩 역량",
      "description": "로봇을 직접 조립하고 센서 기반 미션 코드를 작성해 튜닝합니다",
      "iconType": "sparkle"
    },
    {
      "title": "로봇 공학 진로 설계",
      "description": "기구·제어·SW 직무를 비교하고 고교학점제 물리·정보 과목 선택과 자기소개서 프로젝트 경험에 연결합니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 로봇의 구조와 산업: 부품에서 직업까지",
      "learningPoint": "센서·제어기·구동부로 이루어진 로봇의 구조와 로봇 산업의 직무·학과 경로를 이해하고 진로 포트폴리오용 조립 기록을 남깁니다",
      "carouselImages": [
        "/images/products/mid-robot/curriculum-1-1.webp",
        "/images/products/mid-robot/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "로봇은 어떻게 '생각'할까? 센서 입력과 모터 출력 원리",
          "duration": "10분"
        },
        {
          "id": "l-1-2",
          "title": "로봇 산업 지도: 기구 설계·제어 엔지니어·로봇 SW 개발자와 관련 학과·자격",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "Mbot 조립: 섀시·모터·센서 연결",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "첫 구동 테스트와 조립 점검표 작성",
          "duration": "5분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 스마트 로봇 챌린지: 미션 코딩과 발표",
      "learningPoint": "4~5인 팀이 라인 트레이싱·장애물 회피 미션을 코딩으로 해결하고 전략을 발표하며 하드웨어와 소프트웨어의 조화를 체득합니다",
      "carouselImages": [
        "/images/products/mid-robot/curriculum-2-1.webp",
        "/images/products/mid-robot/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "역할 분담: 기구 담당·코딩 담당·테스트 드라이버·전략 발표",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "미션 1: 라인 트레이싱 코드 작성과 튜닝",
          "duration": "15분"
        },
        {
          "id": "l-2-3",
          "title": "미션 2: 초음파 센서로 장애물 회피 주행",
          "duration": "15분"
        },
        {
          "id": "l-2-4",
          "title": "챌린지 결선과 '미래 로봇 마스터' 인증서 수여",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "로봇은 부품이 아니라 판단으로 움직입니다",
      "description": "센서가 읽은 값을 제어기가 판단해 모터를 움직이는 구조가 모든 로봇의 뼈대입니다. 학생들은 이 흐름을 배우고, 기구 설계부터 로봇 소프트웨어까지 로봇 산업의 직무를 살펴봅니다.",
      "imageSrc": "/images/products/mid-robot/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "손으로 조립하고 코드로 깨우는 Mbot",
      "description": "섀시와 모터, 센서를 직접 연결해 로봇을 세우고 블록 코딩으로 라인 트레이싱과 장애물 회피 미션에 도전합니다. 코드를 고쳐 다시 달리게 하는 반복이 곧 공학입니다.",
      "imageSrc": "/images/products/mid-robot/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "실패한 주행이 가르치는 엔지니어링",
      "description": "수업 후 학생들은 로봇이 멈췄을 때 '어디가 문제일까'를 기구와 코드 양쪽에서 찾습니다. 조립 점검표와 미션 코드, 인증서는 공학 진로 포트폴리오의 프로젝트 기록이 됩니다.",
      "imageSrc": "/images/products/mid-robot/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "학생용 스마트폰 또는 태블릿 PC 필요. 태블릿 이용 시 코딩 앱 설치 가능 여부 사전 확인 필요",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 전문 강사진이 Mbot 키트와 미션 코스를 준비해 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 팀당 로봇 1대로 2차시(90분) 연속 편성을 권장합니다.",
      "재료비 없음. 팀별 스마트폰 또는 태블릿 1대와 코딩 앱 설치 가능 여부를 사전에 확인해 주세요."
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
      "title": "우리 로봇이 장애물을 피했어요",
      "content": "초음파 센서 거리 값을 바꿔가며 테스트했는데 드디어 벽 앞에서 멈추고 돌았을 때 소리 질렀어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 1학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "미래 로봇 마스터 인증서 받았어요",
      "content": "코딩 담당을 맡아서 라인 트레이싱을 제일 빨리 성공했어요. 로봇공학과가 뭘 배우는지도 알게 됐어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 3학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default midRobot;
