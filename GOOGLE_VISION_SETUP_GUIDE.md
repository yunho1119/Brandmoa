# Google Vision API 실제 연동 가이드

## 🚨 중요: 현재 상태
- **현재 시뮬레이션 모드로 작동 중입니다**
- 실제 제품 인식을 위해서는 아래 단계를 따라 Google Vision API를 설정해야 합니다

## 📋 필수 단계

### 1. Google Cloud Platform (GCP) 프로젝트 설정

#### 1-1. GCP 계정 생성 및 프로젝트 만들기
1. [Google Cloud Console](https://console.cloud.google.com) 접속
2. 새 프로젝트 생성 (우측 상단 프로젝트 선택 → "새 프로젝트")
3. 프로젝트 이름: `brandmoa-vision` (또는 원하는 이름)
4. **결제 계정 연결** (필수)
   - 무료 크레딧 $300 제공 (신규 가입 시)
   - 월 1,000건까지 무료 (TEXT_DETECTION)

#### 1-2. Cloud Vision API 활성화
1. 좌측 메뉴 → "API 및 서비스" → "라이브러리"
2. "Cloud Vision API" 검색
3. "사용 설정" 클릭

#### 1-3. API 키 생성
1. 좌측 메뉴 → "API 및 서비스" → "사용자 인증 정보"
2. 상단 "+ 사용자 인증 정보 만들기" → "API 키" 선택
3. API 키가 생성됩니다 (형식: `AIzaSy...`)
4. **(중요)** API 키 제한 설정:
   - "API 키 제한"에서 "API 제한사항" 선택
   - "Cloud Vision API"만 선택하여 보안 강화

### 2. BrandMoa 앱에 API 키 적용

#### 2-1. .env 파일에 API 키 추가
```bash
# 프로젝트 루트의 .env 파일 열기
GOOGLE_VISION_API_KEY=AIzaSy여기에_실제_API_키_붙여넣기
```

#### 2-2. 앱 재시작
```bash
# 터미널에서 실행
npx expo start --clear
```

### 3. API 키 형식 확인

#### ✅ 올바른 Google Vision API 키 형식:
```
AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
```
- 항상 `AIza`로 시작
- 39자 길이
- 영문 대소문자, 숫자, 일부 특수문자 포함

#### ❌ 잘못된 키 형식 (현재 제공된 키):
```
AQ.Ab8RN6L7498QiQd4aE-tOVGQQ2qAeFGy4PmAaZk1XQ0JLJlI3g
```
- 이것은 Google Vision API 키가 **아닙니다**
- 다른 서비스의 API 키로 보입니다

### 4. 비용 관리

#### 무료 할당량:
- **TEXT_DETECTION**: 월 1,000건 무료
- **DOCUMENT_TEXT_DETECTION**: 월 1,000건 무료
- **LABEL_DETECTION**: 월 1,000건 무료
- **LOGO_DETECTION**: 월 1,000건 무료

#### 추가 비용:
- 1,001건 이상: 1,000건당 $1.50

#### 비용 절감 팁:
1. 이미지를 800px로 리사이즈 (이미 구현됨)
2. JPEG 압축 (이미 구현됨)
3. 캐싱 구현 (동일 이미지 재분석 방지)

### 5. 대안: 서비스 계정 키 사용 (더 안전)

#### API 키 대신 서비스 계정 사용 (권장):
1. "사용자 인증 정보" → "서비스 계정" 생성
2. 서비스 계정에 "Cloud Vision API 사용자" 역할 부여
3. 키 생성 (JSON 파일 다운로드)
4. JSON 파일을 프로젝트의 안전한 위치에 저장
5. 코드에서 서비스 계정 키 사용

**주의:** 모바일 앱에서는 서비스 계정 키를 직접 사용하지 말고, **백엔드 서버를 통해 호출**하는 것이 보안상 안전합니다.

### 6. 백엔드 서버를 통한 안전한 구현 (권장)

#### 왜 백엔드가 필요한가?
- API 키를 앱에 직접 포함하면 **디컴파일로 키 노출 위험**
- 백엔드에서 API 호출 → 앱은 백엔드만 호출
- 비용 관리 및 사용량 제한 가능

#### 간단한 Node.js 백엔드 예제:
```javascript
// server.js (Node.js + Express)
const express = require('express');
const vision = require('@google-cloud/vision');

const app = express();
const client = new vision.ImageAnnotatorClient({
  keyFilename: './service-account-key.json'
});

app.post('/api/analyze-image', async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    
    const [result] = await client.textDetection({
      image: { content: imageBase64 }
    });
    
    res.json({ text: result.fullTextAnnotation?.text || '' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

## 🎯 실제 사용 시나리오

### 시나리오 1: 빠른 테스트 (API 키 직접 사용)
1. Google Cloud에서 API 키 발급
2. `.env` 파일에 추가
3. 앱에서 바로 테스트

**장점:** 빠름  
**단점:** 보안 취약

### 시나리오 2: 프로덕션 배포 (백엔드 사용)
1. 백엔드 서버 구축 (Node.js/Firebase Functions 등)
2. 서비스 계정 키를 백엔드에 저장
3. 앱은 백엔드 API만 호출

**장점:** 안전, 비용 관리 가능  
**단점:** 백엔드 구축 필요

## 🔍 테스트 방법

### API 키가 올바르게 설정되었는지 확인:
```bash
# 터미널에서 실행
curl -X POST \
  "https://vision.googleapis.com/v1/images:annotate?key=YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "requests": [
      {
        "image": {
          "source": {
            "imageUri": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Cuckoo_Logo.svg/1200px-Cuckoo_Logo.svg.png"
          }
        },
        "features": [{ "type": "TEXT_DETECTION" }]
      }
    ]
  }'
```

응답이 정상적으로 오면 API 키가 작동하는 것입니다.

## 📞 도움이 필요하시면

1. Google Cloud 공식 문서: https://cloud.google.com/vision/docs
2. 가격 정보: https://cloud.google.com/vision/pricing
3. API 키 생성 가이드: https://cloud.google.com/docs/authentication/api-keys

---

**다음 단계:**
1. 위 가이드를 따라 **실제 Google Vision API 키**를 발급받으세요
2. `.env` 파일에 API 키를 추가하세요
3. 앱을 재시작하세요
4. 카메라로 제품을 촬영하여 **실제 OCR**이 작동하는지 확인하세요

**현재 상태를 다시 강조합니다:**
- 제공하신 키(`AQ.Ab8RN6L7498QiQd4aE-tOVGQQ2qAeFGy4PmAaZk1XQ0JLJlI3g`)는 Google Vision API 키가 아닙니다
- 실제로 작동하려면 `AIza...` 형식의 올바른 API 키가 필요합니다
- API 키를 발급받기 전까지는 시뮬레이션 모드로 작동합니다

















