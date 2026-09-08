// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const elemDrone: CourseDetail = {
  "slug": "elem-drone",
  "title": "드론 전문가",
  "subtitle": "드론이 뜨는 원리부터 드론 볼링·드론 양궁 미션까지, 하늘을 나는 스마트 기기를 직접 조종하는 2차시 진로 프로그램",
  "heroImageSrc": "/images/products/elem-drone/hero.webp",
  "heroEyebrow": "DREAMPLEX · 드림하이 초등관 진로체험",
  "heroHeadline": "와! 만점이다! 드론 미션 도전",
  "heroSubcopy": "국가공인 드론 조종사가 학교로 찾아가 미니 드론 조종법을 알려주고, 드론 볼링과 드론 양궁 미션을 함께 진행합니다.",
  "heroChips": [
    "초등 4학년 이상",
    "실내 비행 실습",
    "미션 챌린지"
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
    "드론",
    "4차산업",
    "초등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 드론 전문가 강사진",
    "role": "국가공인 드론 조종사 & 드림플렉스 항공교육팀",
    "avatarSrc": "",
    "bio": "드론 조종은 손재주가 아니라 경로를 계산하는 머리싸움이에요.",
    "career": [
      "드론 전문가 분야 현직 경력 보유",
      "초등학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "드론 조종은 손재주가 아니라 경로를 계산하는 머리싸움이에요.",
    "interview": [
      {
        "question": "교실에서 드론을 날려도 안전한가요?",
        "answer": "프로펠러 가드가 있는 100g 미만 미니 드론을 사용하고, 비행 전 안전 교육을 먼저 진행합니다. 강당이나 책상 없는 넓은 교실이면 충분히 안전하게 운영됩니다."
      },
      {
        "question": "조종이 처음인 아이도 미션을 할 수 있나요?",
        "answer": "교육용 드론은 자동으로 제자리에 멈추는 기능이 있어 몇 분이면 기본 조종이 됩니다. 드론 볼링과 드론 양궁은 난이도가 단계별이라 누구나 점수를 낼 수 있어요."
      }
    ]
  },
  "meta": {
    "level": "초등학생 (체험형)",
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
      "value": "개인 실습 · 작품 완성",
      "icon": "users"
    }
  ],
  "targetAudience": [
    {
      "grade": "초등학교 4~6학년",
      "description": "센서와 프로펠러로 움직이는 드론을 직접 조종하며 미래 기술을 몸으로 이해합니다",
      "tags": [
        "항공과학",
        "미래기술",
        "정밀조종"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "드론 비행 원리 이해",
      "description": "센서와 프로펠러가 만드는 비행의 원리를 실제 조종으로 확인합니다",
      "iconType": "scale"
    },
    {
      "title": "정밀 조종 능력",
      "description": "드론 볼링·드론 양궁 미션으로 경로 계산과 속도 조절 감각을 키웁니다",
      "iconType": "sparkle"
    },
    {
      "title": "드론 산업 진로 탐색",
      "description": "촬영·배송·농업 등 드론이 쓰이는 직업 세계를 알게 됩니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 하늘을 나는 스마트 기기, 드론",
      "learningPoint": "드론이 뜨는 원리와 활용 분야를 알고 기본 비행을 익힙니다",
      "carouselImages": [
        "/images/products/elem-drone/curriculum-1-1.webp",
        "/images/products/elem-drone/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "드론은 어디에 쓰일까? 촬영·배송·농업 드론 이야기",
          "duration": "5분"
        },
        {
          "id": "l-1-2",
          "title": "센서와 프로펠러: 드론이 공중에 멈춰 있는 비밀",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "안전 교육과 미니 드론 첫 이륙·착륙 연습",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "호버링·전진·회전 기본 조종 확인",
          "duration": "10분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 드론 볼링 & 드론 양궁 챌린지",
      "learningPoint": "비행 경로를 계산하고 속도를 조절하며 정밀 조종 능력을 키웁니다",
      "carouselImages": [
        "/images/products/elem-drone/curriculum-2-1.webp",
        "/images/products/elem-drone/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "미션 규칙 설명과 비행 경로 작전 세우기",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "드론 볼링: 드론으로 볼링핀 쓰러뜨리기",
          "duration": "15분"
        },
        {
          "id": "l-2-3",
          "title": "드론 양궁: 과녁 한가운데 정밀 착지 도전",
          "duration": "20분"
        },
        {
          "id": "l-2-4",
          "title": "점수 발표와 오늘의 베스트 파일럿 시상",
          "duration": "5분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "드론은 장난감이 아니라 센서 덩어리예요",
      "description": "드론은 자이로 센서와 프로펠러가 함께 일해야 공중에 떠 있을 수 있어요. 드론이 왜 뜨는지, 어디에 쓰이는지 알고 나면 조종 스틱을 잡는 손이 달라집니다.",
      "imageSrc": "/images/products/elem-drone/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "볼링핀을 쓰러뜨리고 과녁에 착지하기",
      "description": "미니 드론으로 이륙과 호버링을 익힌 뒤, 드론 볼링과 드론 양궁 두 가지 미션에 도전해요. 속도를 줄이고 경로를 계산해야 만점이 나옵니다.",
      "imageSrc": "/images/products/elem-drone/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "만점의 기쁨이 남기는 것",
      "description": "과녁 한가운데 드론을 내려놓은 순간, 아이들은 '조종은 계산'이라는 걸 알게 돼요. 하늘을 다루는 직업이 얼마나 다양한지 눈이 열립니다.",
      "imageSrc": "/images/products/elem-drone/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "강당 또는 책상이 없는 넓은 교실 필요(1순위 강당, 2순위 넓은 교실, 3순위 일반 교실). 드론 분실·허가 문제로 야외 비행은 하지 않습니다",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 초등학교 어디든 드론 조종사 강사진이 미니 드론과 미션 세트를 가지고 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
      "실내 비행이 원칙이라 강당 또는 책상 없는 넓은 교실 확보가 필요합니다. 별도 재료비는 없습니다."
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
      "수업 후 가정에서 이어서 해볼 수 있는 활동 안내지를 제공합니다."
    ]
  },
  "reviews": [
    {
      "id": "rev-1",
      "rating": 5,
      "title": "드론 양궁 과녁 한가운데 착지 성공!",
      "content": "속도를 천천히 줄이니까 딱 가운데 내려앉았어요. 친구들이 다 박수 쳐줬어요!",
      "authorName": "김*준 학생",
      "authorGrade": "초등학교 5학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "볼링핀이 드론으로 쓰러져요",
      "content": "드론으로 핀을 쓰러뜨리는 게 이렇게 어려운 줄 몰랐는데, 세 번째에 스트라이크 했어요.",
      "authorName": "이*서 학생",
      "authorGrade": "초등학교 4학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default elemDrone;
