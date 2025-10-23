# AI 분석 개선 가이드

## 📝 리뷰 요약을 실제 리뷰 기반으로 변경하는 방법

### 현재 상태
- 현재 리뷰 요약은 시뮬레이션 데이터를 사용하고 있습니다 (`lib/services/aiAnalysisService.ts`의 `simulateReviewSummary` 함수)
- 실제 제품의 리뷰가 아닌 일반적인 리뷰 요약을 생성합니다

### 실제 리뷰 기반으로 변경하는 방법

#### 옵션 1: 크롤링 API 사용 (권장)
```typescript
// lib/services/reviewCrawlerService.ts 생성
export class ReviewCrawlerService {
  async getProductReviews(brand: string, productName: string): Promise<Review[]> {
    // 1. 네이버 쇼핑 API 사용
    const naverReviews = await fetch(
      `https://openapi.naver.com/v1/search/shop.json?query=${encodeURIComponent(brand + ' ' + productName)}`,
      {
        headers: {
          'X-Naver-Client-Id': 'YOUR_CLIENT_ID',
          'X-Naver-Client-Secret': 'YOUR_CLIENT_SECRET',
        },
      }
    );

    // 2. 쿠팡 파트너스 API (쿠팡 제품인 경우)
    // 3. 11번가 API
    // 4. G마켓 API
    
    return reviews;
  }

  async summarizeReviews(reviews: Review[]): Promise<ReviewSummary> {
    // AI로 리뷰 요약 생성 (GPT-4, Claude 등)
    // 또는 간단한 통계 기반 요약
    return {
      overallRating: calculateAverage(reviews),
      totalReviews: reviews.length,
      keyPoints: extractKeyPoints(reviews),
      summary: generateSummary(reviews),
    };
  }
}
```

**필요한 API 키:**
- 네이버 검색 API: https://developers.naver.com/products/search/
- OpenAI API (요약용): https://platform.openai.com/
- Anthropic Claude API (대안): https://www.anthropic.com/

#### 옵션 2: 웹 스크래핑 (준 권장)
```typescript
// lib/services/reviewScraperService.ts
import * as cheerio from 'cheerio';

export class ReviewScraperService {
  async scrapeNaverReviews(productUrl: string): Promise<Review[]> {
    const response = await fetch(productUrl);
    const html = await response.text();
    const $ = cheerio.load(html);
    
    const reviews: Review[] = [];
    $('.review-item').each((i, elem) => {
      reviews.push({
        rating: $(elem).find('.rating').text(),
        content: $(elem).find('.content').text(),
        date: $(elem).find('.date').text(),
      });
    });
    
    return reviews;
  }
}
```

**장점:** API 키 불필요  
**단점:** 사이트 구조 변경 시 깨질 수 있음, 속도 느림

#### 옵션 3: 사용자 리뷰 DB 구축 (장기 솔루션)
```sql
-- schema.sql
CREATE TABLE user_reviews (
  id INTEGER PRIMARY KEY,
  brand TEXT,
  product_name TEXT,
  rating INTEGER,
  review_text TEXT,
  user_id INTEGER,
  created_at INTEGER
);
```

```typescript
// lib/services/userReviewService.ts
export class UserReviewService {
  async getAggregatedReviews(brand: string, productName: string) {
    const reviews = await db.getAllAsync(
      `SELECT * FROM user_reviews 
       WHERE brand = ? AND product_name = ? 
       ORDER BY created_at DESC LIMIT 100`,
      [brand, productName]
    );
    
    return this.summarize(reviews);
  }
}
```

### aiAnalysisService.ts 수정 방법

```typescript
// lib/services/aiAnalysisService.ts 수정
import { ReviewCrawlerService } from './reviewCrawlerService';

export class AIAnalysisService {
  private reviewCrawler = new ReviewCrawlerService();

  async getReviewSummary(category: string, brand: string, productName: string) {
    try {
      // 실제 리뷰 가져오기 시도
      const realReviews = await this.reviewCrawler.getProductReviews(brand, productName);
      
      if (realReviews.length > 0) {
        return await this.reviewCrawler.summarizeReviews(realReviews);
      }
      
      // 실패 시 시뮬레이션 폴백
      return await this.simulateReviewSummary(category, brand, productName);
    } catch (error) {
      console.warn('실제 리뷰 로드 실패, 시뮬레이션 사용:', error);
      return await this.simulateReviewSummary(category, brand, productName);
    }
  }
}
```

---

## 🚀 AI 분석 기능 추가 아이디어

### 1. 제품 분석 개선 아이디어

#### A. 가격 비교 및 추천
```typescript
interface PriceComparison {
  currentPrice: string;
  historicalPrices: { date: string; price: number }[];
  lowestPrice: string;
  averagePrice: string;
  recommendedBuyTime: string; // "지금 구매하세요" | "조금 더 기다리세요"
}
```

**구현 방법:**
- 가격 비교 사이트 API 연동 (다나와, 에누리, 가격비교)
- 크롤링으로 가격 히스토리 수집

#### B. 대체 제품 추천
```typescript
interface AlternativeProducts {
  similarProducts: Array<{
    brand: string;
    productName: string;
    price: string;
    rating: number;
    reason: string; // "더 저렴해요" | "품질이 비슷해요"
  }>;
  upgrades: Array<{ /* 상위 등급 제품 */ }>;
  downgrades: Array<{ /* 가성비 제품 */ }>;
}
```

#### C. 사용자 맞춤 추천
```typescript
interface PersonalizedRecommendation {
  basedOnHistory: string[]; // 이전 촬영 기록 기반
  basedOnBudget: string[]; // 예산대 기반
  basedOnCategory: string[]; // 카테고리 선호도 기반
  trendingNow: string[]; // 현재 트렌드
}
```

### 2. 브랜드 분석 개선 아이디어

#### A. 브랜드 신뢰도 분석
```typescript
interface BrandTrustAnalysis {
  certifications: string[]; // "ISO 인증", "친환경 인증"
  controversies: string[]; // 최근 논란
  customerService: {
    rating: number;
    responseTime: string;
  };
  warranty: string; // 보증 기간
}
```

#### B. 브랜드 트렌드 분석
```typescript
interface BrandTrend {
  popularity: {
    trend: 'rising' | 'stable' | 'declining';
    searchVolume: number;
    socialMentions: number;
  };
  ageGroup: string[]; // "20대", "30대"
  location: string[]; // "서울", "부산"
}
```

#### C. 브랜드 비교
```typescript
interface BrandComparison {
  vs: string; // 비교 대상 브랜드
  strengths: string[];
  weaknesses: string[];
  priceComparison: string;
  qualityComparison: string;
}
```

### 3. 사용자 경험 개선 아이디어

#### A. AI 채팅봇
사용자가 제품에 대해 질문할 수 있는 채팅 인터페이스:
```typescript
"이 제품 내구성은 어때?"
→ AI: "리뷰 분석 결과 5년 이상 사용 가능하다는 평가가 많습니다."
```

#### B. 비교 모드
```typescript
// 두 제품을 나란히 비교
interface ComparisonMode {
  product1: ProductAnalysis;
  product2: ProductAnalysis;
  differences: {
    price: string;
    quality: string;
    features: string;
  };
}
```

#### C. AR 미리보기 (증강현실)

**AR (Augmented Reality)이란?**
- 실제 공간에 가상의 제품을 배치해서 미리 볼 수 있는 기술
- 스마트폰 카메라를 통해 실시간으로 제품을 시뮬레이션

**실제 사용 예시:**
1. **가구**: 내 방에 소파/침대를 가상으로 배치 (IKEA Place 앱)
2. **신발**: 내 발에 신발을 가상으로 착용 (나이키 앱)
3. **안경**: 얼굴에 안경을 가상 착용 (워비파커 앱)
4. **화장품**: 립스틱/아이섀도우 색상 시뮬레이션 (로레알 앱)
5. **자동차**: 내 주차장에 차를 가상 배치 (현대/BMW 앱)

**구현 방법:**
```typescript
// React Native AR 라이브러리 사용
import { ViroARSceneNavigator } from 'react-viro';

interface ARPreview {
  enabled: boolean;
  model3D: string; // 3D 모델 URL (.obj, .gltf)
  placement: 'wall' | 'floor' | 'desk';
  scale: number; // 크기 조절
}

// ARKit (iOS) / ARCore (Android) 사용
export function ARPreviewScreen({ product }: { product: Product }) {
  return (
    <ViroARSceneNavigator
      initialScene={{
        scene: () => (
          <ViroARScene>
            <Viro3DObject
              source={{ uri: product.model3D }}
              type="OBJ"
              scale={[0.1, 0.1, 0.1]}
            />
          </ViroARScene>
        ),
      }}
    />
  );
}
```

**필요한 것:**
- 3D 모델 파일 (.obj, .gltf, .fbx)
- AR 라이브러리: `react-viro` 또는 `expo-gl`
- 카메라 권한 + 동작/회전 센서

**장점:**
- 구매 전 미리 보고 실패 확률 감소
- 사용자 경험 향상 (와우 효과)
- 반품률 감소 (온라인 쇼핑)

**단점:**
- 구현 복잡도 높음
- 3D 모델 제작 필요 (비용)
- 디바이스 성능 요구 높음

**→ 현재는 선택적 고급 기능이므로, 나중에 추가 고려하시면 됩니다!**

### 4. 소셜 기능 아이디어

#### A. 다른 사용자 리뷰
```typescript
interface CommunityReviews {
  fromFriends: Review[]; // 친구들의 리뷰
  fromSimilarUsers: Review[]; // 비슷한 취향 사용자
  expertReviews: Review[]; // 전문가 리뷰
}
```

#### B. Q&A 기능
```typescript
interface ProductQA {
  questions: Array<{
    question: string;
    answer: string;
    askedBy: string;
    answeredBy: string;
  }>;
}
```

### 5. 실용적 기능 아이디어

#### A. 구매 링크 제공
```typescript
interface PurchaseLinks {
  online: Array<{
    store: string; // "쿠팡", "네이버쇼핑"
    url: string;
    price: string;
    shipping: string;
  }>;
  offline: Array<{
    store: string;
    address: string;
    distance: string;
  }>;
}
```

#### B. 할인/쿠폰 알림
```typescript
interface DiscountAlert {
  currentDiscounts: string[];
  expectedDiscounts: Array<{
    eventName: string; // "블랙프라이데이"
    expectedDate: string;
    expectedDiscount: string;
  }>;
}
```

#### C. 제품 수명 추적
```typescript
interface ProductLifecycle {
  purchaseDate: Date;
  expectedLifespan: string;
  maintenanceTips: string[];
  replacementRecommendation: Date;
}
```

---

## 🎯 우선순위 추천

### 단기 (1-2주)
1. **실제 리뷰 API 연동** - 네이버 쇼핑 API 사용
2. **가격 비교 기능** - 크롤링 또는 API
3. **대체 제품 추천** - 같은 카테고리 제품 추천

### 중기 (1-2개월)
4. **브랜드 트렌드 분석** - 소셜 미디어 데이터
5. **커뮤니티 리뷰** - 사용자 DB 구축
6. **구매 링크 제공** - 제휴 마케팅

### 장기 (3개월+)
7. **AI 채팅봇** - GPT-4 API 연동
8. **AR 미리보기** - ARKit/ARCore
9. **맞춤형 추천 엔진** - 머신러닝 모델

---

## 📚 참고 자료

### API 문서
- [네이버 쇼핑 API](https://developers.naver.com/docs/serviceapi/search/shopping/shopping.md)
- [OpenAI GPT-4](https://platform.openai.com/docs/guides/gpt)
- [Google Cloud Vision](https://cloud.google.com/vision/docs)

### 라이브러리
- `cheerio` - 웹 스크래핑
- `axios` - HTTP 요청
- `@react-native-community/async-storage` - 로컬 저장소
- `react-native-image-picker` - 이미지 선택

### 예제 코드
- [리뷰 크롤링 예제](https://github.com/example/review-crawler)
- [가격 비교 API 예제](https://github.com/example/price-comparison)

