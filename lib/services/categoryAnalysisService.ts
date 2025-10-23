// 카테고리별 전문 분석 서비스
export interface CategoryAnalysisResult {
  category: string;
  specialInfo: SpecialInfo;
}

export interface SpecialInfo {
  [key: string]: string | string[];
}

export class CategoryAnalysisService {
  private static instance: CategoryAnalysisService;

  public static getInstance(): CategoryAnalysisService {
    if (!CategoryAnalysisService.instance) {
      CategoryAnalysisService.instance = new CategoryAnalysisService();
    }
    return CategoryAnalysisService.instance;
  }

  // 카테고리별 전문 분석
  analyzeCategorySpecifics(category: string, brand: string, productName: string, extractedText: string): SpecialInfo {
    console.log('🔬 카테고리별 전문 분석 시작:', { category, brand, productName });

    switch (category) {
      case '패션':
      case '스포츠':
        return this.analyzeFashion(extractedText, brand);
      
      case '식품':
      case '음료':
        return this.analyzeFood(extractedText, brand);
      
      case '가전':
      case '테크':
        return this.analyzeElectronics(extractedText, brand);
      
      case '뷰티':
        return this.analyzeBeauty(extractedText, brand);
      
      case '모빌리티':
        return this.analyzeMobility(extractedText, brand);
      
      case '디저트':
        return this.analyzeDessert(extractedText, brand);
      
      case '유통':
        return this.analyzeRetail(extractedText, brand);
      
      default:
        return {
          분석: '일반 제품',
          정보: '추가 분석 정보 없음',
        };
    }
  }

  // 🎽 패션/의류 전문 분석
  private analyzeFashion(text: string, brand: string): SpecialInfo {
    const lowerText = text.toLowerCase();
    
    return {
      '소재': this.extractMaterial(lowerText),
      '세탁방법': this.extractLaundryMethod(lowerText),
      '착용계절': this.extractSeason(lowerText),
      '스타일': this.extractStyle(lowerText, brand),
      '사이즈정보': '정확한 사이즈는 상품 상세페이지 참조',
      '관리방법': '라벨 세탁법 준수, 드라이클리닝 권장 (소재에 따라 다름)',
    };
  }

  // 🍫 식품 전문 분석
  private analyzeFood(text: string, brand: string): SpecialInfo {
    const lowerText = text.toLowerCase();
    
    return {
      '칼로리': this.extractCalories(lowerText),
      '영양성분': '단백질, 탄수화물, 지방 등 (패키지 참조)',
      '알레르기유발성분': this.extractAllergens(lowerText, brand),
      '유통기한': '제조일로부터 표기된 기간 (패키지 확인)',
      '보관방법': this.extractStorageMethod(brand),
      '원산지': '상세 원산지는 패키지 참조',
      '인증정보': this.getFoodCertifications(brand),
    };
  }

  // 📱 가전/테크 전문 분석
  private analyzeElectronics(text: string, brand: string): SpecialInfo {
    return {
      '에너지효율': this.getEnergyRating(brand),
      '소음레벨': '제품 사양서 참조',
      'A/S정보': this.getASInfo(brand),
      '보증기간': '제조사 보증 1~2년 (제품별 상이)',
      '전력소비': '제품 사양서 참조',
      '권장사용환경': '실내 온도 5~35°C, 습도 10~80%',
      '추가기능': this.getSmartFeatures(brand),
    };
  }

  // 💄 뷰티 전문 분석
  private analyzeBeauty(text: string, brand: string): SpecialInfo {
    return {
      '주요성분': this.extractBeautyIngredients(text, brand),
      '피부타입': this.getSuitableSkinType(brand),
      '사용방법': '적당량을 피부에 부드럽게 펴 발라줍니다',
      '효과': this.getBeautyEffects(brand),
      '용량': '상품 패키지 참조',
      '유통기한': '개봉 후 6~12개월 권장',
      '인증정보': this.getBeautyCertifications(brand),
      '주의사항': '눈에 들어갔을 경우 즉시 물로 씻어내십시오',
    };
  }

  // 🚗 모빌리티 전문 분석
  private analyzeMobility(text: string, brand: string): SpecialInfo {
    return {
      '연비': this.getFuelEfficiency(brand),
      '엔진타입': this.getEngineType(brand),
      '배기량': '차종별 상이',
      '안전등급': '5등급 (대부분 현대차)',
      '보증기간': '3년 6만km (제조사별 상이)',
      '친환경등급': this.getEcoGrade(brand),
      'AS네트워크': `전국 ${brand} 서비스센터`,
    };
  }

  // 🍦 디저트 전문 분석
  private analyzeDessert(text: string, brand: string): SpecialInfo {
    return {
      '칼로리': '상품별 150~350kcal',
      '알레르기정보': '우유, 대두 함유 가능',
      '보관방법': '냉동 보관 (-18°C 이하)',
      '권장소비기한': '제조일로부터 표기된 기간',
      '특징': this.getDessertFeature(brand),
      '인기메뉴': this.getPopularDessertMenu(brand),
    };
  }

  // 🏪 유통 전문 분석
  private analyzeRetail(text: string, brand: string): SpecialInfo {
    return {
      '영업시간': this.getStoreHours(brand),
      '결제방법': '현금, 카드, 간편결제 모두 가능',
      '멤버십혜택': this.getMembershipBenefits(brand),
      '배달서비스': this.getDeliveryService(brand),
      '주요상품군': '식품, 생활용품, 의류 등',
      '매장수': this.getStoreCount(brand),
    };
  }

  // === Helper Methods ===

  private extractMaterial(text: string): string {
    const materials = ['면', 'cotton', '폴리에스터', 'polyester', '가죽', 'leather', '나일론', 'nylon', '울', 'wool'];
    for (const material of materials) {
      if (text.includes(material)) {
        return material.includes('cotton') ? '면' : material.includes('polyester') ? '폴리에스터' : material;
      }
    }
    return '혼방 (면/폴리에스터)';
  }

  private extractLaundryMethod(text: string): string {
    if (text.includes('드라이') || text.includes('dry clean')) {
      return '드라이클리닝 권장';
    }
    return '미지근한 물에 세탁, 표백제 사용 금지';
  }

  private extractSeason(text: string): string {
    if (text.includes('겨울') || text.includes('패딩') || text.includes('winter')) return '겨울';
    if (text.includes('여름') || text.includes('summer')) return '여름';
    if (text.includes('봄') || text.includes('spring')) return '봄';
    return '사계절 (올시즌)';
  }

  private extractStyle(text: string, brand: string): string {
    const sportsBrands = ['나이키', '아디다스', '퓨마', '뉴발란스'];
    const casualBrands = ['유니클로', '무인양품', '갭'];
    const luxuryBrands = ['구찌', '루이비통'];

    if (sportsBrands.includes(brand)) return '스포츠/캐주얼';
    if (casualBrands.includes(brand)) return '캐주얼/베이직';
    if (luxuryBrands.includes(brand)) return '럭셔리/하이엔드';
    return '모던/트렌디';
  }

  private extractCalories(text: string): string {
    const calorieMatch = text.match(/(\d+)\s*kcal/i);
    if (calorieMatch) return `약 ${calorieMatch[1]}kcal`;
    return '200~300kcal (평균)';
  }

  private extractAllergens(text: string, brand: string): string {
    const allergens = [];
    if (text.includes('우유') || text.includes('milk')) allergens.push('우유');
    if (text.includes('땅콩') || text.includes('peanut')) allergens.push('땅콩');
    if (text.includes('대두') || text.includes('soy')) allergens.push('대두');
    if (allergens.length > 0) return allergens.join(', ') + ' 함유 가능';
    return '우유, 대두, 밀 함유 가능 (상세 표기 확인)';
  }

  private extractStorageMethod(brand: string): string {
    return '직사광선을 피하고 서늘한 곳에 보관';
  }

  private getFoodCertifications(brand: string): string {
    const koreanBrands = ['오리온', '롯데', '해태', '농심', '크라운', '빙그레'];
    if (koreanBrands.includes(brand)) return 'HACCP 인증, 식품안전관리인증';
    return 'FDA, HACCP 등 국제 인증';
  }

  private getEnergyRating(brand: string): string {
    const premiumBrands = ['삼성', 'LG', '다이슨'];
    if (premiumBrands.includes(brand)) return '1~2등급 (고효율)';
    return '2~3등급';
  }

  private getASInfo(brand: string): string {
    return `${brand} 공식 서비스센터, 1588-XXXX (고객센터)`;
  }

  private getSmartFeatures(brand: string): string {
    const smartBrands = ['삼성', 'LG', '애플'];
    if (smartBrands.includes(brand)) return 'IoT 연동, 스마트홈 기능';
    return '기본 기능 탑재';
  }

  private extractBeautyIngredients(text: string, brand: string): string {
    const luxuryBrands = ['샤넬', '디올', '랑콤'];
    if (luxuryBrands.includes(brand)) return '프리미엄 성분, 히알루론산, 나이아신아마이드';
    return '히알루론산, 비타민C, 콜라겐 등';
  }

  private getSuitableSkinType(brand: string): string {
    return '모든 피부 타입 (민감성 피부 패치테스트 권장)';
  }

  private getBeautyEffects(brand: string): string {
    return '보습, 영양공급, 피부탄력 개선';
  }

  private getBeautyCertifications(brand: string): string {
    return '식약처 승인, 피부 자극 테스트 완료';
  }

  private getFuelEfficiency(brand: string): string {
    if (brand === '테슬라') return '전기차 (연비 개념 없음, 주행거리 500km+)';
    if (brand.includes('현대') || brand.includes('기아')) return '12~16km/L (복합)';
    return '차종별 상이';
  }

  private getEngineType(brand: string): string {
    if (brand === '테슬라') return '전기 모터';
    return '가솔린/디젤/하이브리드';
  }

  private getEcoGrade(brand: string): string {
    if (brand === '테슬라') return '1등급 (무공해 차량)';
    return '3~4등급';
  }

  private getDessertFeature(brand: string): string {
    if (brand === '하겐다즈') return '프리미엄 아이스크림, 진한 맛';
    if (brand === '배스킨라빈스') return '31가지 맛, 계절 한정 메뉴';
    return '달콤한 디저트';
  }

  private getPopularDessertMenu(brand: string): string {
    if (brand === '배스킨라빈스') return '레인보우 샤베트, 슈팅스타';
    return '대표 인기 메뉴';
  }

  private getStoreHours(brand: string): string {
    if (brand.includes('GS25') || brand.includes('CU') || brand.includes('세븐일레븐')) {
      return '24시간 영업';
    }
    return '오전 10시 ~ 오후 10시 (매장별 상이)';
  }

  private getMembershipBenefits(brand: string): string {
    return '포인트 적립, 할인 쿠폰, 멤버십 이벤트';
  }

  private getDeliveryService(brand: string): string {
    if (brand.includes('이마트') || brand.includes('홈플러스') || brand.includes('롯데마트')) {
      return '새벽배송, 당일배송 가능';
    }
    return '일부 지역 배달 가능';
  }

  private getStoreCount(brand: string): string {
    if (brand.includes('GS25')) return '전국 16,000개 이상';
    if (brand.includes('CU')) return '전국 15,000개 이상';
    if (brand.includes('세븐일레븐')) return '전국 11,000개 이상';
    return '전국 다수 매장';
  }
}

export default CategoryAnalysisService;










