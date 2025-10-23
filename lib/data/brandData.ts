export interface BrandData {
  name: string;
  emoji: string;
  logoUrl: string;
  backgroundUrl: string;
  keywords: string[];
  category: string;
}

export const brandData: { [key: string]: BrandData } = {
  "Starbucks": {
    name: "스타벅스",
    emoji: "☕",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/09/Starbucks-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["아메리카노", "카페라떼", "카푸치노", "콜드브루", "자바칩", "돌체라떼", "텀블러", "머그컵", "원두", "사이렌오더", "프라푸치노", "블론드", "에스프레소", "마키아토", "모카", "할인쿠폰", "무료음료", "스타벅스카드", "리워드"],
    category: "카페"
  },
  "Nike": {
    name: "나이키",
    emoji: "👟",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["에어맥스", "에어포스", "조던", "러닝화", "트레이닝", "Dri-FIT", "테크팩", "스포츠웨어", "Swoosh", "운동화", "ACG", "줌에어", "플라이니트", "베이퍼맥스", "킬샷"],
    category: "스포츠"
  },
  "Adidas": {
    name: "아디다스",
    emoji: "👕",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["슈퍼스타", "스탠스미스", "울트라부스트", "NMD", "트레이닝복", "레깅스", "삼선", "운동복", "Yeezy", "가젤", "테렉스", "포럼", "부스트폼", "오즈위고", "삼바"],
    category: "스포츠"
  },
  "McDonalds": {
    name: "맥도날드",
    emoji: "🍔",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/McDonalds-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["빅맥", "상하이버거", "맥너겟", "후렌치후라이", "해피밀", "맥플러리", "쿼터파운더", "드라이브스루", "맥모닝", "더블치즈버거", "베이컨토마토디럭스", "필레오피쉬", "아이스크림콘", "맥카페"],
    category: "패스트푸드"
  },
  "Apple": {
    name: "애플",
    emoji: "📱",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Apple-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["아이폰", "아이패드", "맥북", "애플워치", "에어팟", "앱스토어", "iOS", "macOS", "실리콘", "프로", "에어", "미니", "사파리", "아이클라우드", "페이스아이디"],
    category: "테크"
  },
  "Chanel": {
    name: "샤넬",
    emoji: "💄",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Chanel-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["넘버5", "클래식플랩", "J12", "코코샤넬", "트위드자켓", "보이백", "가브리엘", "루쥬알뤼르", "르블랑", "블루드샤넬", "오뜨꾸뛰르", "레베쥬", "샹스", "깜봉"],
    category: "뷰티"
  },
  "BMW": {
    name: "BMW",
    emoji: "🚗",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/BMW-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["3시리즈", "5시리즈", "X5", "i8", "M3", "M5", "드라이빙", "럭셔리", "성능", "디자인", "인테리어", "엔진", "스포츠", "컨버터블", "SUV"],
    category: "모빌리티"
  },
  "Samsung": {
    name: "삼성",
    emoji: "📱",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Samsung-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["갤럭시", "S24", "노트", "버즈", "워치", "태블릿", "TV", "냉장고", "세탁기", "에어컨", "스마트폰", "이어폰", "태블릿", "노트북", "모니터"],
    category: "테크"
  },
  "Google": {
    name: "구글",
    emoji: "🔍",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png",
    backgroundUrl: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["픽셀", "안드로이드", "구글원", "크롬", "지메일", "맵스", "번역", "어시스턴트", "클라우드", "드라이브", "포토", "유튜브", "검색", "AI", "서비스"],
    category: "테크"
  },
  "Under Armour": {
    name: "언더아머",
    emoji: "👕",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Under-Armour-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["커리", "스테판", "헤이워드", "커리원", "커리투", "커리쓰리", "커리포", "커리파이브", "커리식스", "커리세븐", "커리에이트", "커리나인", "커리텐", "커리일레븐", "커리트웰브"],
    category: "스포츠"
  },
  "Tesla": {
    name: "테슬라",
    emoji: "🚗",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tesla_T_symbol.svg/512px-Tesla_T_symbol.svg.png",
    backgroundUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["모델S", "모델3", "모델X", "모델Y", "사이버트럭", "로드스터", "세미", "오토파일럿", "수퍼차저", "테슬라에너지", "파워월", "솔라패널", "배터리팩", "전기차", "자율주행"],
    category: "모빌리티"
  },
  "Hyundai": {
    name: "현대",
    emoji: "🚗",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Hyundai_Motor_Company_logo.svg/512px-Hyundai_Motor_Company_logo.svg.png",
    backgroundUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["아반떼", "소나타", "그랜저", "투싼", "싼타페", "팰리세이드", "코나", "아이오닉", "넥쏘", "제네시스", "G90", "G80", "G70", "GV80", "GV70"],
    category: "모빌리티"
  },
  "Sony": {
    name: "소니",
    emoji: "📱",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Sony-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["엑스페리아", "플레이스테이션", "PS5", "PS4", "WH-1000XM4", "WH-1000XM5", "WF-1000XM4", "WF-1000XM5", "알파", "A7", "A7R", "A7S", "A9", "A1"],
    category: "테크"
  },
  "ZARA": {
    name: "자라",
    emoji: "👗",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zara_Logo.svg/512px-Zara_Logo.svg.png",
    backgroundUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["트렌치코트", "블레이저", "데님", "스웨터", "셔츠", "드레스", "스커트", "바지", "신발", "가방", "액세서리", "향수", "화장품", "홈", "키즈"],
    category: "패션"
  },
  "UNIQLO": {
    name: "유니클로",
    emoji: "👕",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/UNIQLO_Logo.svg/512px-UNIQLO_Logo.svg.png",
    backgroundUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["히트텍", "에어리즘", "울트라라이트다운", "플리스", "데님", "UT", "스웨터", "셔츠", "바지", "내의", "양말", "가방", "액세서리", "홈웨어", "키즈"],
    category: "패션"
  },
  "Twosome": {
    name: "투썸플레이스",
    emoji: "☕",
    logoUrl: "https://logos-world.net/wp-content/uploads/2020/04/Twosome-Place-Logo.png",
    backgroundUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    keywords: ["아메리카노", "카페라떼", "카푸치노", "콜드브루", "프라푸치노", "티라미수", "치즈케이크", "마카롱", "샌드위치", "샐러드", "스무디", "에이드", "차", "디저트"],
    category: "카페"
  }
};

export const getBrandByKey = (key: string): BrandData | null => {
  return brandData[key] || null;
};

export const getBrandsByCategory = (category: string): BrandData[] => {
  return Object.values(brandData).filter(brand => brand.category === category);
};

export const getAllCategories = (): string[] => {
  const categories = new Set(Object.values(brandData).map(brand => brand.category));
  return Array.from(categories);
};
