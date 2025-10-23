// 브랜드 인식 및 제품 분류 서비스
export class BrandRecognitionService {
  private brandDatabase: { [key: string]: BrandInfo } = {
    // 🎽 패션/의류 브랜드 (대폭 확장)
    'nike': { name: '나이키', category: '스포츠', keywords: ['NIKE', '나이키', '운동화', '스포츠웨어', '신발', 'Air', 'Jordan', '조던'] },
    'adidas': { name: '아디다스', category: '스포츠', keywords: ['ADIDAS', '아디다스', '아디', '운동화', '스포츠웨어', '신발', 'Originals', 'Superstar'] },
    'puma': { name: '퓨마', category: '스포츠', keywords: ['PUMA', '퓨마', '운동화', '스포츠웨어', '신발'] },
    'newbalance': { name: '뉴발란스', category: '스포츠', keywords: ['New Balance', '뉴발란스', '뉴밸', '운동화', '신발', 'NB'] },
    'uniqlo': { name: '유니클로', category: '패션', keywords: ['UNIQLO', '유니클로', '기본템', '캐주얼', '의류', '티셔츠', '청바지'] },
    'zara': { name: '자라', category: '패션', keywords: ['ZARA', '자라', '패션', '의류', '트렌드', '옷'] },
    'hm': { name: 'H&M', category: '패션', keywords: ['H&M', 'HM', '에이치앤엠', '패션', '의류', '옷'] },
    'gap': { name: '갭', category: '패션', keywords: ['GAP', '갭', '캐주얼', '의류', '청바지', '티셔츠'] },
    'muji': { name: '무인양품', category: '패션', keywords: ['MUJI', '무인양품', '무지', '기본', '의류', '캐주얼'] },
    'spao': { name: '스파오', category: '패션', keywords: ['SPAO', '스파오', '캐주얼', '의류', '청바지'] },
    'tngt': { name: '탑텐', category: '패션', keywords: ['TOPTEN', '탑텐', '캐주얼', '의류', '기본템'] },
    'northface': { name: '노스페이스', category: '스포츠', keywords: ['The North Face', 'TNF', '노스페이스', '노페', '아웃도어', '패딩', '등산복'] },
    'kolon': { name: '코오롱', category: '스포츠', keywords: ['KOLON', '코오롱', '아웃도어', '등산복'] },
    'levi': { name: '리바이스', category: '패션', keywords: ['LEVI', "Levi's", '리바이스', '청바지', '데님', '진'] },
    'gucci': { name: '구찌', category: '럭셔리', keywords: ['GUCCI', '구찌', '명품', '럭셔리', '가방', '의류'] },
    'louisvuitton': { name: '루이비통', category: '럭셔리', keywords: ['Louis Vuitton', 'LV', '루이비통', '명품', '럭셔리', '가방'] },
    
    // 📱 테크/가전 브랜드
    'samsung': { name: '삼성', category: '가전', keywords: ['SAMSUNG', '삼성', 'Samsung', '갤럭시', 'Galaxy', '스마트폰', '가전', '전자제품', 'TV', '냉장고', '세탁기'] },
    'apple': { name: '애플', category: '테크', keywords: ['APPLE', 'Apple', '애플', '아이폰', 'iPhone', '맥북', 'MacBook', 'iPad', '아이패드', '전자제품'] },
    'lg': { name: 'LG', category: '가전', keywords: ['LG', '엘지', '가전', '전자제품', '화이트가전', '디오스', '트롬', 'DIOS', 'TROMM', '냉장고', '세탁기', 'TV', '에어컨'] },
    'cuckoo': { name: '쿠쿠', category: '가전', keywords: ['CUCKOO', '쿠쿠', 'cuckoo', '밥솥', '전기압력밥솥', '전자압력', '압력밥솥'] },
    'dyson': { name: '다이슨', category: '가전', keywords: ['DYSON', '다이슨', 'Dyson', '청소기', '헤어드라이기', '선풍기'] },
    'xiaomi': { name: '샤오미', category: '테크', keywords: ['XIAOMI', 'Xiaomi', '샤오미', '스마트폰', '전자제품'] },
    
    // ☕ 푸드/카페 브랜드
    'starbucks': { name: '스타벅스', category: '카페', keywords: ['STARBUCKS', 'Starbucks', '스타벅스', '스벅', '커피', '음료', '카페', '라떼'] },
    'ediya': { name: '이디야', category: '카페', keywords: ['EDIYA', '이디야', '커피', '카페', '음료'] },
    'twosome': { name: '투썸플레이스', category: '카페', keywords: ['TWOSOME', 'A TWOSOME', '투썸', '투썸플레이스', '카페', '커피', '케이크'] },
    'angelinus': { name: '엔제리너스', category: '카페', keywords: ['ANGELINUS', '엔제리너스', '카페', '커피'] },
    'mcdonalds': { name: '맥도날드', category: '패스트푸드', keywords: ['McDonald', "McDonald's", '맥도날드', '맥날', '햄버거', '패스트푸드', '음식'] },
    'kfc': { name: 'KFC', category: '패스트푸드', keywords: ['KFC', '케이에프씨', '치킨', '패스트푸드', '음식'] },
    'burgerking': { name: '버거킹', category: '패스트푸드', keywords: ['Burger King', '버거킹', '햄버거', '패스트푸드', 'Whopper', '와퍼'] },
    
    // 💄 뷰티 브랜드
    'chanel': { name: '샤넬', category: '뷰티', keywords: ['CHANEL', 'Chanel', '샤넬', '화장품', '향수', '럭셔리', '명품'] },
    'dior': { name: '디올', category: '뷰티', keywords: ['DIOR', 'Dior', '디올', '화장품', '향수', '럭셔리', '명품'] },
    'lancome': { name: '랑콤', category: '뷰티', keywords: ['LANCOME', 'Lancome', '랑콤', '화장품', '스킨케어'] },
    'estee': { name: '에스티로더', category: '뷰티', keywords: ['Estee Lauder', '에스티로더', '에스티', '화장품', '스킨케어'] },
    'innisfree': { name: '이니스프리', category: '뷰티', keywords: ['INNISFREE', 'innisfree', '이니스프리', '화장품', '스킨케어', '뷰티'] },
    'thefaceshop': { name: '더페이스샵', category: '뷰티', keywords: ['THE FACE SHOP', '더페이스샵', '페이스샵', '화장품', '스킨케어'] },
    'amorepacific': { name: '아모레퍼시픽', category: '뷰티', keywords: ['AMORE PACIFIC', '아모레퍼시픽', '아모레', '화장품', '스킨케어'] },
    'sulwhasoo': { name: '설화수', category: '뷰티', keywords: ['Sulwhasoo', '설화수', '화장품', '한방', '스킨케어'] },
    
    // 🚗 모빌리티
    'tesla': { name: '테슬라', category: '모빌리티', keywords: ['TESLA', 'Tesla', '테슬라', '전기차', '자동차', 'EV', 'Model'] },
    'hyundai': { name: '현대', category: '모빌리티', keywords: ['HYUNDAI', 'Hyundai', '현대', '현기차', '자동차', 'SUV', '승용차', '아이오닉', 'IONIQ'] },
    'kia': { name: '기아', category: '모빌리티', keywords: ['KIA', 'Kia', '기아', '자동차', 'SUV', '승용차', 'EV6', '스포티지'] },
    'genesis': { name: '제네시스', category: '모빌리티', keywords: ['GENESIS', 'Genesis', '제네시스', '제네', '현대', '럭셔리', '자동차', 'G80', 'GV80'] },
    
    // 🍫 과자/스낵 브랜드
    'orion': { name: '오리온', category: '식품', keywords: ['ORION', '오리온', '초코파이', '포카칩', '마켓오', '꼬북칩', '고래밥'] },
    'lotte': { name: '롯데', category: '식품', keywords: ['LOTTE', '롯데', '빼빼로', '칸초', '가나', '아몬드', '몽쉘', '제크'] },
    'haitai': { name: '해태', category: '식품', keywords: ['HAITAI', '해태', '허니버터칩', '맛동산', '오예스', '에이스', '자유시간'] },
    'nongshim': { name: '농심', category: '식품', keywords: ['NONGSHIM', '농심', '새우깡', '신라면', '짜파게티', '너구리', '바나나킥', '양파링'] },
    'crown': { name: '크라운', category: '식품', keywords: ['CROWN', '크라운', '쿠크다스', '버터와플', '참크래커', '초코하임'] },
    'binggrae': { name: '빙그레', category: '식품', keywords: ['BINGGRAE', '빙그레', '바나나맛우유', '투게더', '붕어싸만코', '메로나'] },
    'pringles': { name: '프링글스', category: '식품', keywords: ['Pringles', '프링글스', 'PRINGLES', '감자칩'] },
    'doritos': { name: '도리토스', category: '식품', keywords: ['Doritos', '도리토스', 'DORITOS', '나초'] },
    'lays': { name: '레이즈', category: '식품', keywords: ["Lay's", '레이즈', 'LAYS', '감자칩'] },
    'kitkat': { name: '킷캣', category: '식품', keywords: ['KitKat', 'Kit Kat', '킷캣', 'KITKAT', '초콜릿', '웨하스'] },
    'snickers': { name: '스니커즈', category: '식품', keywords: ['Snickers', '스니커즈', 'SNICKERS', '초콜릿'] },
    'mars': { name: '마즈', category: '식품', keywords: ['Mars', '마즈', 'MARS', '초콜릿'] },
    
    // 🥤 음료 브랜드
    'cocacola': { name: '코카콜라', category: '음료', keywords: ['Coca-Cola', 'Coca Cola', '코카콜라', '코카', 'Coke', '콜라'] },
    'pepsi': { name: '펩시', category: '음료', keywords: ['PEPSI', 'Pepsi', '펩시', '펩시콜라'] },
    'chilsung': { name: '칠성사이다', category: '음료', keywords: ['칠성', '칠성사이다', 'Chilsung', '사이다'] },
    'pocari': { name: '포카리스웨트', category: '음료', keywords: ['Pocari', '포카리', '포카리스웨트', 'POCARI SWEAT'] },
    'gatorade': { name: '게토레이', category: '음료', keywords: ['Gatorade', '게토레이', 'GATORADE', '스포츠음료'] },
    'redbull': { name: '레드불', category: '음료', keywords: ['Red Bull', 'RedBull', '레드불', 'REDBULL', '에너지드링크'] },
    'monster': { name: '몬스터', category: '음료', keywords: ['Monster', '몬스터', 'MONSTER', '에너지드링크'] },
    
    // 🍜 라면/인스턴트 브랜드
    'ottogi': { name: '오뚜기', category: '식품', keywords: ['OTTOGI', '오뚜기', '진라면', '참깨라면', '케찹', '카레'] },
    'samyang': { name: '삼양', category: '식품', keywords: ['SAMYANG', '삼양', '삼양라면', '불닭볶음면', '짜장라면'] },
    'paldo': { name: '팔도', category: '식품', keywords: ['PALDO', '팔도', '비빔면', '팔도라면', '틈새라면'] },
    
    // 🍦 아이스크림/디저트
    'haagendazs': { name: '하겐다즈', category: '식품', keywords: ['Haagen-Dazs', 'Haagen Dazs', '하겐다즈', 'HAAGEN-DAZS', '아이스크림'] },
    'baskinrobbins': { name: '배스킨라빈스', category: '디저트', keywords: ['Baskin Robbins', '배스킨라빈스', '배라', '31', 'BR'] },
    
    // 🏪 편의점/유통 브랜드
    'gs25': { name: 'GS25', category: '유통', keywords: ['GS25', 'GS 25', '지에스25', '편의점'] },
    'cu': { name: 'CU', category: '유통', keywords: ['CU', '씨유', '편의점'] },
    'seven': { name: '세븐일레븐', category: '유통', keywords: ['7-Eleven', '7ELEVEN', '세븐일레븐', '세븐', '711'] },
    'emart': { name: '이마트', category: '유통', keywords: ['E-MART', 'EMART', '이마트', 'Emart'] },
    'homeplus': { name: '홈플러스', category: '유통', keywords: ['Homeplus', 'HOME PLUS', '홈플러스'] },
    'lottemart': { name: '롯데마트', category: '유통', keywords: ['LOTTE MART', 'Lotte Mart', '롯데마트'] },
  };

  // 텍스트에서 브랜드 인식 (강화된 인식)
  recognizeBrand(text: string): BrandInfo | null {
    const lowerText = text.toLowerCase();
    
    console.log('🔍 브랜드 인식 시작');
    console.log('📝 입력 텍스트:', text.substring(0, 200));
    
    // 1단계: 특별한 경우 우선 처리
    const specialCases = [
      { keywords: ['쿠쿠', 'cuckoo', '밥솥'], key: 'cuckoo' },
      { keywords: ['lg', '디오스', '트롬', 'dios', 'tromm'], key: 'lg' },
      { keywords: ['삼성', 'samsung', 'galaxy', '갤럭시'], key: 'samsung' },
      { keywords: ['애플', 'apple', 'iphone', '아이폰', 'macbook', '맥북'], key: 'apple' },
      { keywords: ['나이키', 'nike', 'air max', 'jordan', '조던'], key: 'nike' },
      { keywords: ['아디다스', 'adidas', '아디'], key: 'adidas' },
      { keywords: ['스타벅스', 'starbucks', '스벅'], key: 'starbucks' },
    ];
    
    for (const specialCase of specialCases) {
      for (const keyword of specialCase.keywords) {
        if (lowerText.includes(keyword.toLowerCase())) {
          const brand = this.brandDatabase[specialCase.key];
          console.log('✅ 특별 매칭 성공:', brand.name, '(키워드:', keyword + ')');
          return brand;
        }
      }
    }
    
    // 2단계: 브랜드 키 직접 매칭
    for (const [key, brandInfo] of Object.entries(this.brandDatabase)) {
      if (lowerText.includes(key.toLowerCase())) {
        console.log('✅ 키 직접 매칭 성공:', brandInfo.name);
        return brandInfo;
      }
    }
    
    // 3단계: 브랜드명 직접 매칭
    for (const [key, brandInfo] of Object.entries(this.brandDatabase)) {
      if (lowerText.includes(brandInfo.name.toLowerCase())) {
        console.log('✅ 브랜드명 매칭 성공:', brandInfo.name);
        return brandInfo;
      }
    }
    
    // 4단계: 키워드 매칭 (단어 경계 고려, 가중치 기반)
    let bestMatch: { brand: BrandInfo; score: number } | null = null;
    
    for (const [key, brandInfo] of Object.entries(this.brandDatabase)) {
      let score = 0;
      let matchedKeywords: string[] = [];
      
      for (const keyword of brandInfo.keywords) {
        const lowerKeyword = keyword.toLowerCase();
        
        // 짧은 키워드 (1-3자)는 단어 경계를 고려한 정확한 매칭만 허용
        if (lowerKeyword.length <= 3) {
          // 정규식으로 단어 경계 확인 (공백, 시작/끝, 괄호, 쉼표 등)
          const escapeKeyword = lowerKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const wordBoundaryRegex = new RegExp(`(^|\\s|\\[|\\(|,|:)${escapeKeyword}($|\\s|\\]|\\)|,|%|\\.)`, 'i');
          
          if (wordBoundaryRegex.test(lowerText)) {
            score += 2; // 짧은 키워드 정확 매칭은 높은 가중치
            matchedKeywords.push(keyword);
            console.log(`   ✓ 단어 매칭: "${keyword}"`);
          }
        } else {
          // 긴 키워드 (4자 이상)는 부분 매칭 허용
          if (lowerText.includes(lowerKeyword)) {
            score++;
            matchedKeywords.push(keyword);
          }
        }
      }
      
      if (score > 0) {
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { brand: brandInfo, score };
          console.log('🎯 키워드 매칭:', brandInfo.name, '(점수:', score, ', 키워드:', matchedKeywords.join(', ') + ')');
        }
      }
    }
    
    if (bestMatch) {
      console.log('✅ 최종 선택:', bestMatch.brand.name, '(점수:', bestMatch.score + ')');
      return bestMatch.brand;
    }
    
    // 매칭 실패 시 긍정적인 메시지
    console.log('🌐 Vision API로 브랜드 분석 진행');
    return null;
  }

  // 제품명 추출
  extractProductName(text: string, brandInfo: BrandInfo): string {
    const lines = text.split('\n').filter(line => line.trim());
    
    console.log('🔍 제품명 추출 시작:', lines);
    
    // 브랜드명이 포함된 라인에서 제품명 추출
    for (const line of lines) {
      if (line.toLowerCase().includes(brandInfo.name.toLowerCase())) {
        // 브랜드명을 제거하고 나머지를 제품명으로 사용
        let productName = line.replace(new RegExp(brandInfo.name, 'gi'), '').trim();
        
        // 특수문자 제거
        productName = productName.replace(/[^\w\s가-힣]/g, ' ').trim();
        
        if (productName.length > 0) {
          console.log('✅ 제품명 추출 성공:', productName);
          return productName;
        }
      }
    }
    
    // 기본 제품명 생성
    const defaultName = this.generateDefaultProductName(brandInfo);
    console.log('📝 기본 제품명 생성:', defaultName);
    return defaultName;
  }

  private generateDefaultProductName(brandInfo: BrandInfo): string {
    const randomKeyword = brandInfo.keywords[Math.floor(Math.random() * brandInfo.keywords.length)];
    return `${brandInfo.name} ${randomKeyword}`;
  }

  // 경쟁 브랜드 추천
  getCompetitorBrands(brandName: string): string[] {
    const competitors: { [key: string]: string[] } = {
      // 스포츠
      '나이키': ['아디다스', '퓨마', '뉴발란스'],
      '아디다스': ['나이키', '퓨마', '뉴발란스'],
      '퓨마': ['나이키', '아디다스', '뉴발란스'],
      '뉴발란스': ['나이키', '아디다스', '퓨마'],
      '노스페이스': ['코오롱', '아디다스', '나이키'],
      
      // 패션
      '유니클로': ['자라', 'H&M', '갭', '무인양품'],
      '자라': ['유니클로', 'H&M', '갭'],
      'H&M': ['유니클로', '자라', '갭'],
      '갭': ['유니클로', '자라', 'H&M'],
      '리바이스': ['유니클로', '갭', '자라'],
      
      // 럭셔리
      '구찌': ['루이비통', '샤넬', '디올'],
      '루이비통': ['구찌', '샤넬', '디올'],
      
      // 테크/가전
      '삼성': ['LG', '애플', '샤오미'],
      'LG': ['삼성', '다이슨', '쿠쿠'],
      '애플': ['삼성', 'LG', '샤오미'],
      '쿠쿠': ['LG', '삼성', '다이슨'],
      '다이슨': ['LG', '삼성', '쿠쿠'],
      
      // 카페
      '스타벅스': ['이디야', '투썸플레이스', '엔제리너스'],
      '이디야': ['스타벅스', '투썸플레이스', '엔제리너스'],
      '투썸플레이스': ['스타벅스', '이디야', '엔제리너스'],
      
      // 패스트푸드
      '맥도날드': ['버거킹', 'KFC'],
      '버거킹': ['맥도날드', 'KFC'],
      'KFC': ['맥도날드', '버거킹'],
      
      // 뷰티
      '샤넬': ['디올', '랑콤', '에스티로더'],
      '디올': ['샤넬', '랑콤', '에스티로더'],
      '이니스프리': ['더페이스샵', '아모레퍼시픽'],
      
      // 모빌리티
      '현대': ['기아', '제네시스', '테슬라'],
      '기아': ['현대', '제네시스', '테슬라'],
      '테슬라': ['현대', '기아', '제네시스'],
      '제네시스': ['현대', '기아', '테슬라'],
    };
    
    return competitors[brandName] || [];
  }
  
  // 같은 카테고리의 다른 브랜드 추천
  getSameCategoryBrands(category: string, currentBrand: string): string[] {
    const brands = Object.values(this.brandDatabase)
      .filter(b => b.category === category && b.name !== currentBrand)
      .map(b => b.name)
      .slice(0, 5);
    
    return brands;
  }

  // 카테고리별 제품 속성 분석
  analyzeProductAttributes(category: string, text: string): ProductAttributes {
    const attributes: ProductAttributes = {
      colors: [],
      styles: [],
      materials: [],
    };

    // 색상 키워드
    const colorKeywords = ['빨강', '파랑', '검정', '흰색', '노랑', '초록', '보라', '분홍', '주황', '갈색', '회색', '금색', '은색', 'red', 'blue', 'black', 'white', 'yellow', 'green', 'purple', 'pink', 'orange', 'brown', 'gray', 'gold', 'silver'];
    
    // 스타일 키워드
    const styleKeywords = ['캐주얼', '모던', '클래식', '스포티', '빈티지', '미니멀', '럭셔리', '스트릿', '로맨틱', '보헤미안', 'casual', 'modern', 'classic', 'sporty', 'vintage', 'minimal', 'luxury', 'street', 'romantic', 'bohemian'];
    
    // 소재 키워드
    const materialKeywords = ['면', '폴리에스터', '가죽', '실크', '데님', '울', '린넨', '캐시미어', '나일론', '스웨이드', 'cotton', 'polyester', 'leather', 'silk', 'denim', 'wool', 'linen', 'cashmere', 'nylon', 'suede'];

    const lowerText = text.toLowerCase();

    // 색상 추출
    colorKeywords.forEach(color => {
      if (lowerText.includes(color.toLowerCase())) {
        attributes.colors.push(color);
      }
    });

    // 스타일 추출
    styleKeywords.forEach(style => {
      if (lowerText.includes(style.toLowerCase())) {
        attributes.styles.push(style);
      }
    });

    // 소재 추출
    materialKeywords.forEach(material => {
      if (lowerText.includes(material.toLowerCase())) {
        attributes.materials.push(material);
      }
    });

    return attributes;
  }
}

interface BrandInfo {
  name: string;
  category: string;
  keywords: string[];
}

interface ProductAttributes {
  colors: string[];
  styles: string[];
  materials: string[];
}

export default BrandRecognitionService;
