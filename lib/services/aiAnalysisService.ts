import * as FileSystem from 'expo-file-system/legacy';
import GoogleVisionService from './googleVisionService';
import BrandRecognitionService from './brandRecognitionService';
import CategoryAnalysisService, { SpecialInfo } from './categoryAnalysisService';

// AI 분석 서비스 인터페이스
export interface ProductAnalysisResult {
  category: string;
  brand: string;
  productName: string;
  attributes: {
    color?: string[];
    style?: string[];
    material?: string;
  };
  confidence: number;
  extractedText: string;
  sentiment: {
    positive: number;
    negative: number;
    neutral: number;
  };
  // priceInfo 제거됨 (사용자 요청)
  reviewSummary: {
    overallRating: number;
    totalReviews: number;
    keyPoints: string[];
    summary: string;
  };
  brandAnalysis: {
    brandValue: number;
    marketPosition: string;
    targetAudience: string[];
    brandSentiment: number;
  };
  categorySpecifics?: SpecialInfo; // 카테고리별 전문 분석
}

// 실제 AI 서비스 연동 클래스
export class AIAnalysisService {
  private static instance: AIAnalysisService;
  private apiKey: string = 'YOUR_AI_API_KEY'; // 실제 API 키로 교체 필요
  private visionService: GoogleVisionService;
  private brandService: BrandRecognitionService;
  private categoryService: CategoryAnalysisService;

  public static getInstance(): AIAnalysisService {
    if (!AIAnalysisService.instance) {
      AIAnalysisService.instance = new AIAnalysisService();
    }
    return AIAnalysisService.instance;
  }

  private constructor() {
    this.visionService = new GoogleVisionService();
    this.brandService = new BrandRecognitionService();
    this.categoryService = CategoryAnalysisService.getInstance();
  }

  // 1. 제품 분류 및 속성 분석
  async analyzeProductCategory(imageUri: string): Promise<{
    category: string;
    attributes: any;
    confidence: number;
  }> {
    try {
      // 실제 구현에서는 Google Vision API, AWS Rekognition, 또는 자체 AI 모델 사용
      const base64Image = await this.convertImageToBase64(imageUri);
      
      // 시뮬레이션 - 실제로는 AI API 호출
      return await this.simulateCategoryAnalysis(base64Image);
    } catch (error) {
      console.error('제품 분류 분석 오류:', error);
      throw error;
    }
  }

  // 2. OCR 텍스트 추출 (Google Vision API만 사용)
  async extractTextFromImage(imageUri: string): Promise<string> {
    try {
      console.log('🔍 Google Vision API OCR 시작...');
      console.log('📸 이미지:', imageUri.substring(imageUri.length - 50));
      
      // Google Vision API 직접 호출 (TEXT, LOGO, LABEL 동시 감지)
      const extractedText = await this.visionService.extractTextFromImage(imageUri);
      
      if (extractedText && extractedText.trim().length > 0) {
        console.log('✅ Vision API 텍스트 추출 성공');
        console.log('📝 추출된 내용 (앞부분):', extractedText.substring(0, 150));
        
        // 로고/라벨 감지 확인
        const hasLogo = extractedText.includes('[로고:');
        const hasLabel = extractedText.includes('[라벨:');
        console.log('🏷️ 감지 항목:', { 텍스트: '✓', 로고: hasLogo ? '✓' : '✗', 라벨: hasLabel ? '✓' : '✗' });
        
        return extractedText;
      }
      
      // Vision API가 아무것도 감지하지 못함
      console.warn('⚠️ Vision API가 텍스트를 추출하지 못했습니다.');
      console.warn('💡 가능한 원인: 1) 이미지가 너무 흐림 2) 텍스트/로고가 없음 3) API 키 문제');
      
      // 빈 결과로도 계속 진행 (라벨만 있을 수 있음)
      return extractedText || '';
      
    } catch (error: any) {
      console.error('❌ Google Vision API 오류:', error);
      console.error('❌ 오류 메시지:', error.message);
      
      // API 키 문제인지 확인
      if (error.message?.includes('401') || error.message?.includes('403')) {
        console.error('🔑 API 키를 확인하세요: lib/config/apiConfig.ts');
      }
      
      throw new Error('Vision API 호출 실패: ' + error.message);
    }
  }

  // 3. 브랜드명 및 상품명 인식 (실제 브랜드 인식 서비스 사용)
  async recognizeBrandAndProduct(imageUri: string, extractedText: string): Promise<{
    brand: string;
    productName: string;
    confidence: number;
  }> {
    try {
      console.log('🏷️ 실제 브랜드 인식 시작...');
      console.log('📝 추출된 텍스트 (전체):', extractedText.substring(0, 200));
      
      // 📌 브랜드 인식에는 텍스트와 로고만 사용 (라벨 제외)
      // 라벨은 카테고리 추론에만 사용
      const textForBrandRecognition = extractedText.split('[라벨:')[0].trim();
      console.log('📝 브랜드 인식용 텍스트 (라벨 제외):', textForBrandRecognition.substring(0, 150));
      
      // 실제 브랜드 인식 서비스 사용
      const recognizedBrand = this.brandService.recognizeBrand(textForBrandRecognition);
      
      if (recognizedBrand) {
        const productName = this.brandService.extractProductName(extractedText, recognizedBrand);
        console.log('✅ 브랜드 매칭 성공:', {
          brand: recognizedBrand.name,
          category: recognizedBrand.category,
          product: productName
        });
        return {
          brand: recognizedBrand.name,
          productName,
          confidence: 0.92, // 실제 인식 시 높은 신뢰도
        };
      } else {
        console.log('🌐 Vision API 결과로 브랜드 분석 (DB 미등록)');
        
        // 텍스트와 라벨 분리
        const textOnly = textForBrandRecognition; // 라벨 제외된 순수 텍스트
        
        // 🎯 1단계: 로고 감지 우선
        const logoMatch = extractedText.match(/\[로고: (.+?)\]/);
        if (logoMatch) {
          const logos = logoMatch[1].split(',').map(l => l.trim());
          const detectedLogo = logos[0];
          console.log('✅ Vision API 로고:', detectedLogo);
          
          return {
            brand: this.cleanBrandName(detectedLogo),
            productName: this.extractProductFromText(textOnly, detectedLogo),
            confidence: 0.90,
          };
        }
        
        // 🎯 2단계: 텍스트 똑똑하게 파싱 (가장 정확!)
        const lines = textOnly.split('\n').filter(line => line.trim().length > 1);
        console.log('📝 텍스트 줄:', lines.slice(0, 3).join(' / '));
        
        if (lines.length > 0) {
          // 2-1. 대문자 단어들 찾기
          const capitalWords = textOnly.match(/\b[A-Z][A-Za-z]*\b/g) || [];
          console.log('🔤 대문자 단어들:', capitalWords.slice(0, 5).join(', '));
          
          // 2-2. 줄별 분석: 브랜드는 보통 첫 1-2줄
          let brand = '';
          let product = '';
          
          if (lines.length === 1) {
            // 한 줄만 있으면 그게 브랜드
            brand = lines[0].trim();
            product = '제품';
          } else if (lines.length >= 2) {
            // 여러 줄: 첫 1-2줄이 브랜드, 나머지가 제품
            const firstLine = lines[0].trim();
            const secondLine = lines[1].trim();
            
            // 첫 줄이 짧으면 두 줄 합치기 (예: "wacky" + "WiLLY")
            if (firstLine.length <= 8 && secondLine.length <= 15) {
              brand = `${firstLine} ${secondLine}`;
              product = lines.length > 2 ? lines[2].trim() : '제품';
              console.log('📌 브랜드 (1+2줄):', brand);
            } else {
              // 첫 줄이 충분히 길면 그게 브랜드
              brand = firstLine;
              product = secondLine;
              console.log('📌 브랜드 (1줄):', brand, '/ 제품:', product);
            }
          }
          
          if (brand) {
            console.log('✅ 텍스트 파싱:', { brand, product });
            return {
              brand: this.cleanBrandName(brand),
              productName: product,
              confidence: 0.80,
            };
          }
        }
        
        // 🎯 3단계: 라벨에서 추출 (최후의 수단)
        const labelMatch = extractedText.match(/\[라벨: (.+?)\]/);
        if (labelMatch) {
          const labels = labelMatch[1].split(',').map(l => l.trim().split('(')[0].trim());
          console.log('⚠️ 텍스트 없음, 라벨 사용:', labels.slice(0, 3).join(', '));
          
          // 일반적인 라벨 제외
          const genericLabels = ['sleeve', 'textile', 'shirt', 'clothing', 'food', 'snack', 'product', 'package', 'bottle', 'logo', 'label'];
          const specificLabels = labels.filter(label => 
            !genericLabels.some(generic => label.toLowerCase().includes(generic)) &&
            label.length > 2
          );
          
          const brand = specificLabels.length > 0 ? specificLabels[0] : labels[0];
          const product = specificLabels.length > 1 ? specificLabels[1] : (labels.length > 1 ? labels[1] : '제품');
          
          return {
            brand,
            productName: product,
            confidence: 0.60,
          };
        }
        
        // 최종 폴백
        console.log('📝 폴백: 텍스트 전체를 브랜드로');
        return {
          brand: textOnly.split('\n')[0]?.trim() || '알 수 없는 브랜드',
          productName: '제품',
          confidence: 0.50,
        };
      }
    } catch (error) {
      console.error('❌ 브랜드 인식 오류:', error);
      // 오류 시에도 긍정적인 메시지
      console.log('🔄 기본 분석 모드로 전환');
      return {
        brand: '제품',
        productName: '일반 제품',
        confidence: 0.60,
      };
    }
  }
  
  // 브랜드 이름 정제
  private cleanBrandName(brandName: string): string {
    // 괄호, 특수문자 제거
    return brandName.replace(/[()[\]{}]/g, '').trim();
  }
  
  // 텍스트에서 제품명 추출
  private extractProductFromText(text: string, brand: string): string {
    const lines = text.split('\n').filter(line => line.trim() && !line.includes('[로고:') && !line.includes('[라벨:'));
    
    // 브랜드명이 아닌 첫 번째 라인을 제품명으로
    for (const line of lines) {
      if (!line.toLowerCase().includes(brand.toLowerCase()) && line.length > 2) {
        return line.trim();
      }
    }
    
    return lines.length > 1 ? lines[1].trim() : '제품';
  }
  
  // Vision API 라벨로 카테고리 추론
  private inferCategoryFromLabels(text: string): string {
    const labelMatch = text.match(/\[라벨: (.+?)\]/);
    if (!labelMatch) return '일반';
    
    const labels = labelMatch[1].toLowerCase().split(',').map(l => l.trim());
    console.log('🏷️ 라벨 분석:', labels.slice(0, 5).join(', '));
    
    // 카테고리 매핑 규칙
    const categoryRules: { [key: string]: string[] } = {
      '식품': ['food', 'snack', 'candy', 'chocolate', 'cookie', 'biscuit', 'chip', 'ramen', 'noodle', '과자', '음식', '초콜릿', '사탕'],
      '음료': ['drink', 'beverage', 'coffee', 'juice', 'soda', 'water', 'tea', '음료', '커피', '주스', '콜라'],
      '패션': ['clothing', 'fashion', 'shirt', 'pants', 'dress', 'jacket', 'coat', '의류', '옷', '패션', '셔츠'],
      '스포츠': ['shoe', 'footwear', 'sneaker', 'sports', 'athletic', 'running', '신발', '운동화', '스포츠'],
      '가전': ['appliance', 'electronic', 'device', 'refrigerator', 'washer', 'tv', '가전', '전자', '냉장고', '세탁기'],
      '테크': ['phone', 'smartphone', 'tablet', 'computer', 'laptop', 'gadget', '스마트폰', '컴퓨터', '노트북'],
      '뷰티': ['cosmetic', 'beauty', 'makeup', 'skincare', 'perfume', '화장품', '뷰티', '스킨케어', '향수'],
      '디저트': ['dessert', 'ice cream', 'cake', 'sweet', '디저트', '아이스크림', '케이크'],
      '유통': ['store', 'market', 'shop', 'retail', 'convenience', '편의점', '마트', '상점'],
      '모빌리티': ['car', 'vehicle', 'automobile', 'motor', '자동차', '차량'],
    };
    
    // 라벨과 카테고리 매칭
    for (const [category, keywords] of Object.entries(categoryRules)) {
      for (const label of labels) {
        if (keywords.some(keyword => label.includes(keyword))) {
          console.log(`✅ 카테고리 매칭: ${category} (라벨: ${label})`);
          return category;
        }
      }
    }
    
    // 매칭 실패 시 기본 카테고리
    console.log('📦 기본 카테고리 사용: 일반');
    return '일반';
  }

  // 4. 감성 분석
  async analyzeSentiment(text: string): Promise<{
    positive: number;
    negative: number;
    neutral: number;
  }> {
    try {
      // 실제 구현에서는 Google Natural Language API 또는 자체 감성 분석 모델 사용
      return await this.simulateSentimentAnalysis(text);
    } catch (error) {
      console.error('감성 분석 오류:', error);
      throw error;
    }
  }

  // 5. 가격 정보 분석
  async getPriceInfo(category: string, brand: string, productName: string): Promise<{
    expectedPrice: string;
    minPrice: string;
    maxPrice: string;
  }> {
    try {
      // 실제 구현에서는 가격 데이터베이스에서 조회
      return await this.simulatePriceInfo(category, brand, productName);
    } catch (error) {
      console.error('가격 정보 분석 오류:', error);
      throw error;
    }
  }

  // 6. 리뷰 요약 분석
  async getReviewSummary(category: string, brand: string, productName: string): Promise<{
    overallRating: number;
    totalReviews: number;
    keyPoints: string[];
    summary: string;
  }> {
    try {
      // 실제 구현에서는 리뷰 데이터베이스에서 조회
      return await this.simulateReviewSummary(category, brand, productName);
    } catch (error) {
      console.error('리뷰 요약 분석 오류:', error);
      throw error;
    }
  }

  // 7. 브랜드 감성 및 트렌드 분석
  async analyzeBrandTrends(brand: string): Promise<{
    brandValue: number;
    marketPosition: string;
    targetAudience: string[];
    brandSentiment: number;
  }> {
    try {
      // 실제 구현에서는 소셜미디어 API, 뉴스 API 등을 활용한 브랜드 분석
      return await this.simulateBrandAnalysis(brand);
    } catch (error) {
      console.error('브랜드 트렌드 분석 오류:', error);
      throw error;
    }
  }

  // 통합 분석 메서드
  async analyzeProduct(imageUri: string, brandInfo?: { name: string; category: string; keywords: string[] }): Promise<ProductAnalysisResult> {
    try {
      console.log('🔍 AI 제품 분석 시작...');
      console.log('📦 브랜드 정보:', brandInfo);
      
      // 1. OCR 텍스트 추출 (Google Vision API: TEXT, LOGO, LABEL 감지)
      const extractedText = await this.extractTextFromImage(imageUri);
      console.log('📝 텍스트 추출 완료:', extractedText.substring(0, 100));
      
      // 2. 브랜드명 및 상품명 인식
      const brandRecognition = await this.recognizeBrandAndProduct(imageUri, extractedText);
      console.log('🏷️ 브랜드 인식 완료:', {
        brand: brandRecognition.brand,
        product: brandRecognition.productName,
        confidence: brandRecognition.confidence
      });
      
      // 3. 브랜드로부터 카테고리 결정
      const recognizedBrandInfo = this.brandService.recognizeBrand(extractedText);
      let detectedCategory = recognizedBrandInfo?.category;
      
      // 브랜드 DB에 없으면 Vision API 라벨로 카테고리 추론
      if (!detectedCategory) {
        detectedCategory = this.inferCategoryFromLabels(extractedText);
        console.log('📦 Vision API 라벨로 카테고리 추론:', detectedCategory);
      } else {
        console.log('📦 브랜드로부터 카테고리 추출:', detectedCategory);
      }
      
      // 4. 브랜드 정보가 제공된 경우 우선 사용
      const finalCategory = brandInfo ? brandInfo.category : detectedCategory;
      const finalBrand = brandInfo ? brandInfo.name : brandRecognition.brand;
      const finalProductName = brandInfo ? this.generateBrandProductName(brandInfo.category, brandInfo.keywords) : brandRecognition.productName;
      
      console.log('✅ 최종 결정:', {
        category: finalCategory,
        brand: finalBrand,
        product: finalProductName
      });
      
      // 5. 감성 분석 (간소화)
      const sentiment = await this.analyzeSentiment(extractedText);
      console.log('💭 감성 분석 완료');
      
      // 6. 리뷰 요약 분석 (간소화)
      const reviewSummary = await this.getReviewSummary(
        finalCategory,
        finalBrand,
        finalProductName
      );
      console.log('📝 리뷰 요약 분석 완료');
      
      // 7. 브랜드 트렌드 분석 (간소화)
      const brandAnalysis = await this.analyzeBrandTrends(finalBrand);
      console.log('📈 브랜드 트렌드 분석 완료');
      
      // 8. 카테고리별 전문 분석
      const categorySpecifics = this.categoryService.analyzeCategorySpecifics(
        finalCategory,
        finalBrand,
        finalProductName,
        extractedText
      );
      console.log('🔬 카테고리별 전문 분석 완료');
      
      const result: ProductAnalysisResult = {
        category: finalCategory,
        brand: finalBrand,
        productName: finalProductName,
        attributes: {}, // 속성 분석 제거 (Vision API 라벨로 대체)
        confidence: brandRecognition.confidence,
        extractedText,
        sentiment,
        // priceInfo 제거
        reviewSummary,
        brandAnalysis,
        categorySpecifics, // 카테고리별 전문 분석
      };
      
      console.log('✅ AI 제품 분석 완료!', {
        category: result.category,
        brand: result.brand,
        product: result.productName,
        confidence: result.confidence,
        hasCategorySpecifics: !!result.categorySpecifics
      });
      
      return result;
      
    } catch (error) {
      console.error('❌ AI 제품 분석 실패:', error);
      throw error;
    }
  }

  // 브랜드별 제품명 생성
  private generateBrandProductName(category: string, keywords: string[]): string {
    const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];
    
    switch (category) {
      case '모빌리티':
        return `${randomKeyword} (자동차)`;
      case '스포츠':
        return `${randomKeyword} (운동화/의류)`;
      case '테크':
        return `${randomKeyword} (전자제품)`;
      case '푸드':
        return `${randomKeyword} (음식/음료)`;
      case '뷰티':
        return `${randomKeyword} (화장품)`;
      case '패션':
        return `${randomKeyword} (의류/액세서리)`;
      case '카페':
        return `${randomKeyword} (커피/음료)`;
      case '패스트푸드':
        return `${randomKeyword} (패스트푸드)`;
      default:
        return `${randomKeyword} (제품)`;
    }
  }

  // 이미지를 Base64로 변환
  private async convertImageToBase64(imageUri: string): Promise<string> {
    try {
      console.log('🔄 Base64 변환 시작:', imageUri);
      
      // Legacy API 사용
      const base64 = await FileSystem.readAsStringAsync(imageUri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      
      console.log('✅ Base64 변환 성공, 길이:', base64.length);
      return base64;
    } catch (error) {
      console.error('❌ 이미지 Base64 변환 오류:', error);
      throw error;
    }
  }

  // 시뮬레이션 메서드들 (실제 구현에서는 실제 AI API 호출)
  private async simulateCategoryAnalysis(base64Image: string): Promise<{
    category: string;
    attributes: any;
    confidence: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const categories = ['패션', '식음료', '가전', '뷰티', '스포츠', '도서', '자동차', '여행'];
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    const colorOptions = [
      ['빨강', '파랑'], ['검정', '흰색'], ['빨강', '검정'], ['파랑', '흰색'],
      ['노랑', '초록'], ['보라', '분홍'], ['주황', '갈색'], ['회색', '금색'],
      ['빨강', '노랑'], ['파랑', '초록'], ['검정', '금색'], ['흰색', '은색']
    ];
    
    const styleOptions = [
      ['캐주얼', '스포티'], ['모던', '클래식'], ['캐주얼', '모던'], ['스포티', '클래식'],
      ['빈티지', '미니멀'], ['럭셔리', '스트릿'], ['로맨틱', '보헤미안'], ['프리미엄', '유니크']
    ];
    
    const materialOptions = ['면', '폴리에스터', '가죽', '실크', '데님', '울', '린넨', '캐시미어', '나일론', '스웨이드'];
    
    const attributes = {
      color: colorOptions[Math.floor(Math.random() * colorOptions.length)],
      style: styleOptions[Math.floor(Math.random() * styleOptions.length)],
      material: materialOptions[Math.floor(Math.random() * materialOptions.length)],
    };
    
    return {
      category,
      attributes,
      confidence: 0.8 + Math.random() * 0.2,
    };
  }

  private async simulateOCR(base64Image: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const sampleTexts = [
      'Nike Air Max 270\n$120.00\nFree Shipping',
      'Starbucks Coffee\nGrande Latte\n$4.95',
      'Samsung Galaxy S24\n$999.99\nLatest Model',
      'Chanel No.5\n50ml\n$120.00',
    ];
    
    return sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
  }

  private async simulateBrandRecognition(text: string): Promise<{
    brand: string;
    productName: string;
    confidence: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const brands = ['나이키', '아디다스', '스타벅스', '삼성', 'LG', '샤넬', '디올', '구찌'];
    const products = ['운동화', '티셔츠', '커피', '스마트폰', '립스틱', '축구공', '소설책', '가방'];
    
    return {
      brand: brands[Math.floor(Math.random() * brands.length)],
      productName: products[Math.floor(Math.random() * products.length)],
      confidence: 0.75 + Math.random() * 0.25,
    };
  }

  private async simulateSentimentAnalysis(text: string): Promise<{
    positive: number;
    negative: number;
    neutral: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const positive = 0.6 + Math.random() * 0.3;
    const negative = Math.random() * 0.2;
    const neutral = 1 - positive - negative;
    
    return { positive, negative, neutral };
  }

  private async simulatePriceInfo(category: string, brand: string, productName: string): Promise<{
    expectedPrice: string;
    minPrice: string;
    maxPrice: string;
  }> {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    // 카테고리와 브랜드별 실제 가격대 설정
    const priceByCategory: { [key: string]: { expected: string; min: string; max: string } } = {
      // 스포츠
      '스포츠': { expected: '129,000원', min: '89,000원', max: '189,000원' },
      // 패션/의류
      '패션': { expected: '45,000원', min: '29,000원', max: '79,000원' },
      // 럭셔리
      '럭셔리': { expected: '2,890,000원', min: '1,500,000원', max: '5,000,000원' },
      // 테크/가전
      '테크': { expected: '1,290,000원', min: '890,000원', max: '1,890,000원' },
      '가전': { expected: '890,000원', min: '450,000원', max: '1,500,000원' },
      // 뷰티
      '뷰티': { expected: '45,000원', min: '25,000원', max: '89,000원' },
      // 카페/푸드
      '카페': { expected: '5,500원', min: '4,000원', max: '7,500원' },
      '패스트푸드': { expected: '6,500원', min: '4,500원', max: '9,500원' },
      // 모빌리티
      '모빌리티': { expected: '45,000,000원', min: '25,000,000원', max: '80,000,000원' },
      // 기본
      '일반': { expected: '50,000원', min: '30,000원', max: '80,000원' },
    };
    
    // 브랜드별 가격 조정 (프리미엄 브랜드)
    const premiumBrands = ['애플', '삼성', '나이키', '아디다스', '다이슨', '샤넬', '디올', '구찌', '루이비통', '테슬라', '제네시스'];
    const isPremium = premiumBrands.some(b => brand.includes(b));
    
    let priceRange = priceByCategory[category] || priceByCategory['일반'];
    
    // 프리미엄 브랜드면 가격 1.5배
    if (isPremium) {
      const multiplier = 1.5;
      priceRange = {
        expected: this.multiplyPrice(priceRange.expected, multiplier),
        min: this.multiplyPrice(priceRange.min, multiplier),
        max: this.multiplyPrice(priceRange.max, multiplier),
      };
    }
    
    console.log('💰 가격 정보 생성:', { category, brand, isPremium, priceRange });
    
    return priceRange;
  }
  
  // 가격 문자열 숫자 변환 및 곱셈 헬퍼
  private multiplyPrice(priceStr: string, multiplier: number): string {
    const numStr = priceStr.replace(/[^0-9]/g, '');
    const num = parseInt(numStr);
    const multiplied = Math.floor(num * multiplier);
    return multiplied.toLocaleString('ko-KR') + '원';
  }

  private async simulateReviewSummary(category: string, brand: string, productName: string): Promise<{
    overallRating: number;
    totalReviews: number;
    keyPoints: string[];
    summary: string;
  }> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const keyPoints = [
      '품질이 우수함',
      '디자인이 세련됨',
      '가격 대비 만족도 높음',
      '사용하기 편리함',
      '내구성이 좋음',
    ];
    
    const summaries = [
      '전반적으로 만족스러운 제품으로, 품질과 디자인 모두 우수합니다.',
      '가격 대비 뛰어난 성능을 보여주는 제품입니다.',
      '사용자들이 높이 평가하는 인기 제품입니다.',
      '브랜드의 품질을 잘 보여주는 대표 제품입니다.',
    ];
    
    return {
      overallRating: 4.2 + Math.random() * 0.6,
      totalReviews: Math.floor(Math.random() * 500) + 100,
      keyPoints: keyPoints.slice(0, Math.floor(Math.random() * 3) + 3),
      summary: summaries[Math.floor(Math.random() * summaries.length)],
    };
  }

  private async simulateBrandAnalysis(brand: string): Promise<{
    brandValue: number;
    marketPosition: string;
    targetAudience: string[];
    brandSentiment: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 900));
    
    const marketPositions = ['프리미엄', '대중적', '니치', '럭셔리'];
    const audiences = ['20-30대', '30-40대', '전 연령', '젊은 층'];
    
    return {
      brandValue: Math.random() * 100,
      marketPosition: marketPositions[Math.floor(Math.random() * marketPositions.length)],
      targetAudience: audiences.slice(0, Math.floor(Math.random() * 3) + 1),
      brandSentiment: 0.5 + Math.random() * 0.5,
    };
  }
}

export default AIAnalysisService;
