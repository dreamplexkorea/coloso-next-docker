// 자동 생성 파일 — 직접 수정하지 말고 docs/curriculum-draft.xlsx 를 고친 뒤 generate-products.mjs 를 실행하세요.
import type { CourseDetail } from "@/lib/types";

const mid3dPenArtist: CourseDetail = {
  "slug": "mid-3d-pen-artist",
  "title": "3D펜 아티스트",
  "subtitle": "3D펜으로 입체 구조물을 설계하고 팀별 미래 도시 조형물을 완성하는 2차시 진로 프로그램",
  "heroImageSrc": "/images/products/mid-3d-pen-artist/hero.webp",
  "heroEyebrow": "DREAMPLEX · 중학교 진로직업체험",
  "heroHeadline": "펜 끝에서 세워지는 입체 도시",
  "heroSubcopy": "3D 프린팅 원리를 손으로 익히고, 팀이 설계한 도시 조형물을 3D펜으로 직접 세워 발표합니다.",
  "heroChips": [
    "중학교 1~3학년",
    "학교 방문형",
    "팀 설계 프로젝트"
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
    "3D펜",
    "과학/기술",
    "메이커",
    "중등"
  ],
  "status": "학교 출강 운영중",
  "instructor": {
    "name": "DREAMPLEX 3D펜 아티스트 강사진",
    "role": "3D 프린팅 메이커 교육 전문 강사 & 드림플렉스 교육 설계팀",
    "avatarSrc": "",
    "bio": "설계도 위의 선 하나가 공간에 서는 순간, 학생들은 엔지니어의 눈을 갖게 됩니다.",
    "career": [
      "3D펜 아티스트 분야 현직 경력 보유",
      "중학생 대상 진로체험 수업 다수 운영",
      "드림플렉스 강사 교육 과정 이수 및 안전교육 수료"
    ],
    "quote": "설계도 위의 선 하나가 공간에 서는 순간, 학생들은 엔지니어의 눈을 갖게 됩니다.",
    "interview": [
      {
        "question": "3D펜은 뜨겁지 않나요? 안전한가요?",
        "answer": "저온형 3D펜과 PCL 필라멘트를 사용해 펜 끝 온도가 낮아 화상 위험이 거의 없습니다. 수업 시작 전 안전 수칙을 함께 정하고, 강사가 조별로 순회하며 지도합니다."
      },
      {
        "question": "그림을 못 그려도 참여할 수 있나요?",
        "answer": "3D펜은 그림 실력보다 구조를 이해하는 힘이 중요합니다. 기둥 세우기, 선 잇기 같은 기본 훈련부터 시작하기 때문에 처음 잡아보는 학생도 45분 안에 자기 구조물을 세웁니다."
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
      "description": "적층 제조의 원리를 손끝으로 익히며 공학 설계와 제품 디자인 분야로 시야를 넓힙니다",
      "tags": [
        "적층제조",
        "공간설계",
        "메이커교육"
      ]
    }
  ],
  "expectedOutcomes": [
    {
      "title": "적층 제조 원리 이해",
      "description": "3D펜과 3D프린터가 공유하는 압출·냉각·적층 과정을 실습으로 체득합니다",
      "iconType": "scale"
    },
    {
      "title": "공간 설계 역량",
      "description": "설계도를 입체 구조물로 옮기며 구조·비율·안정성을 스스로 판단합니다",
      "iconType": "sparkle"
    },
    {
      "title": "공학·디자인 진로 탐색",
      "description": "제품 디자이너와 3D 모델러의 직무를 살펴보고 고교학점제 관련 과목 선택의 기준을 얻습니다",
      "iconType": "briefcase"
    }
  ],
  "curriculum": [
    {
      "id": "ch-1",
      "title": "1차시. 적층의 원리: 3D펜에서 3D프린터까지",
      "learningPoint": "3D펜의 압출·냉각 원리와 3D 프린팅 산업의 직무 흐름을 이해하고 진로 포트폴리오에 기록할 첫 설계도를 남깁니다",
      "carouselImages": [
        "/images/products/mid-3d-pen-artist/curriculum-1-1.webp",
        "/images/products/mid-3d-pen-artist/curriculum-1-2.webp"
      ],
      "lessons": [
        {
          "id": "l-1-1",
          "title": "필라멘트가 굳는 3초의 과학: 압출과 냉각 원리",
          "duration": "10분"
        },
        {
          "id": "l-1-2",
          "title": "제품 디자이너·3D 모델러·메이커: 적층 제조 산업 지도와 관련 학과 탐색",
          "duration": "10분"
        },
        {
          "id": "l-1-3",
          "title": "직선·곡선·기둥 세우기 기본 필기 훈련",
          "duration": "20분"
        },
        {
          "id": "l-1-4",
          "title": "우리 팀 도시 구역 배정과 설계도 스케치",
          "duration": "5분"
        }
      ]
    },
    {
      "id": "ch-2",
      "title": "2차시. 팀 프로젝트: 3D펜 미래 도시 건설",
      "learningPoint": "4~5인 팀이 구역별 조형물을 분담 제작해 하나의 도시로 합치고, 설계 의도를 발표하며 협업 역량을 키웁니다",
      "carouselImages": [
        "/images/products/mid-3d-pen-artist/curriculum-2-1.webp",
        "/images/products/mid-3d-pen-artist/curriculum-2-2.webp"
      ],
      "lessons": [
        {
          "id": "l-2-1",
          "title": "역할 분담: 구조 설계·제작·조립·발표 담당 정하기",
          "duration": "5분"
        },
        {
          "id": "l-2-2",
          "title": "구역별 건물·다리·조형물 제작",
          "duration": "20분"
        },
        {
          "id": "l-2-3",
          "title": "도시 합체와 보강 작업",
          "duration": "10분"
        },
        {
          "id": "l-2-4",
          "title": "팀별 도시 콘셉트 발표와 상호 평가",
          "duration": "10분"
        }
      ]
    }
  ],
  "introSections": [
    {
      "subtitle": "CLASS INTRO",
      "title": "평면 그림이 공간이 되는 경험",
      "description": "3D펜은 3D 프린터와 같은 원리로 녹은 필라멘트를 쌓아 올립니다. 학생들은 펜 하나로 적층 제조의 핵심을 손으로 이해하고, 설계도가 실물이 되는 과정을 처음부터 끝까지 겪습니다.",
      "imageSrc": "/images/products/mid-3d-pen-artist/intro-1.webp"
    },
    {
      "subtitle": "EXPERIENCE",
      "title": "팀이 설계하고 함께 세우는 도시",
      "description": "구역을 나눠 각자 건물과 구조물을 제작하고 마지막에 하나로 합칩니다. 무너지지 않는 기둥, 이어지는 다리를 만들며 구조의 힘을 몸으로 배웁니다.",
      "imageSrc": "/images/products/mid-3d-pen-artist/intro-2.webp"
    },
    {
      "subtitle": "TRANSFORMATION",
      "title": "만드는 사람의 눈으로 보는 세상",
      "description": "수업이 끝나면 건물과 제품이 어떻게 설계되는지 다른 눈으로 보게 됩니다. 완성한 도시 사진과 설계도는 진로 포트폴리오의 첫 페이지가 됩니다.",
      "imageSrc": "/images/products/mid-3d-pen-artist/intro-3.webp"
    }
  ],
  "requiredTools": [
    {
      "name": "학교 준비 사항",
      "description": "별도 기기 필요 없음. 일반 교실에서 운영 가능 (전원 콘센트 사용)",
      "iconSrc": ""
    }
  ],
  "notice": {
    "operationGuide": [
      "전국 중학교 어디든 전문 강사진이 3D펜과 필라멘트를 준비해 직접 방문합니다.",
      "학급 단위(20~30명) 운영이 기본이며 2차시(90분) 연속 편성을 권장합니다.",
      "재료비 없음. 3D펜 전원용 멀티탭이 필요하며 저온 필라멘트를 사용해 화상 위험이 없습니다."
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
      "title": "우리 팀 다리가 안 무너졌어요",
      "content": "기둥을 어떻게 세워야 튼튼한지 고민하면서 만드니까 진짜 건축가가 된 기분이었어요.",
      "authorName": "김*준 학생",
      "authorGrade": "중학교 1학년",
      "characterId": 1
    },
    {
      "id": "rev-2",
      "rating": 5,
      "title": "3D프린터랑 같은 원리라니",
      "content": "펜으로 쌓는 게 3D프린터랑 똑같다는 걸 알고 나서 제품 디자인 쪽 학과가 궁금해졌어요.",
      "authorName": "이*서 학생",
      "authorGrade": "중학교 3학년",
      "characterId": 2
    }
  ],
  "relatedCourses": []
};

export default mid3dPenArtist;
