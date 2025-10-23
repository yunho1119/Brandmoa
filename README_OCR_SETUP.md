# BrandMoa - 실제 OCR 설정 가이드

## 🚨 중요: 현재 상태

**현재 BrandMoa는 시뮬레이션 모드로 작동하고 있습니다.**

실제 제품 인식 기능을 사용하려면 아래 단계를 따라 Google Vision API를 설정해야 합니다.

---

## 📋 실제 OCR 설정 단계

### 1단계: Google Cloud Platform 설정

#### 1-1. Google Cloud Console 접속
1. [Google Cloud Console](https://console.cloud.google.com) 접속
2. Google 계정으로 로그인

#### 1-2. 새 프로젝트 생성
1. 우측 상단 프로젝트 선택 클릭
2. "새 프로젝트" 클릭
3. 프로젝트 이름 입력 (예: `brandmoa-vision`)
4. "만들기" 클릭

#### 1-3. 결제 계정 설정
⚠️ **필수 단계**: Google Cloud API는 결제 계정이 연결되어야 사용 가능합니다.

1. 좌측 메뉴 → "결제" 클릭
2. "결제 계정 연결" 클릭
3. 신용카드 정보 입력

**💰 비용 안내:**
- **신규 가입**: $300 무료 크레딧 제공 (90일간)
- **무료 할당량**: 월 1,000건까지 무료
- **추가 비용**: 1,001건 이상 시 1,000건당 $1.50

**🛡️ 비용 절감 팁:**
- 예산 알림 설정 (예: $10 초과 시 알림)
- 일일 할당량 제한 설정

#### 1-4. Cloud Vision API 활성화
1. 좌측 메뉴 → "API 및 서비스" → "라이브러리"
2. "Cloud Vision API" 검색
3. "Cloud Vision API" 클릭
4. "사용 설정" 클릭

#### 1-5. API 키 생성
1. 좌측 메뉴 → "API 및 서비스" → "사용자 인증 정보"
2. 상단 "+ 사용자 인증 정보 만들기" 클릭
3. "API 키" 선택
4. API 키가 생성됩니다 (복사하여 안전한 곳에 보관)

**올바른 API 키 형식:**
```
AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
```
- 항상 `AIza`로 시작
- 총 39자 길이

#### 1-6. API 키 보안 설정 (선택사항, 권장)
1. 생성된 API 키 옆 "편집" 클릭
2. "API 제한사항" 선택
3. "Cloud Vision API"만 체크
4. "저장" 클릭

---

### 2단계: BrandMoa 앱에 API 키 적용

#### 2-1. API 설정 파일 열기
프로젝트에서 다음 파일을 엽니다:
```
lib/config/apiConfig.ts
```

#### 2-2. API 키 입력
다음 부분을 찾아서 API 키를 입력합니다:

**수정 전:**
```typescript
GOOGLE_VISION_API_KEY: 'YOUR_GOOGLE_VISION_API_KEY_HERE',
```

**수정 후:**
```typescript
GOOGLE_VISION_API_KEY: 'AIzaSy여기에_실제_API_키_붙여넣기',
```

**예시:**
```typescript
GOOGLE_VISION_API_KEY: 'AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567',
```

#### 2-3. 파일 저장
`Ctrl + S` (Windows) 또는 `Cmd + S` (Mac)으로 저장

---

### 3단계: 앱 재시작 및 테스트

#### 3-1. 앱 재시작
터미널에서 다음 명령어 실행:
```bash
npx expo start --clear
```

#### 3-2. 카메라로 제품 촬영
1. 앱에서 카메라 기능 실행
2. 제품 촬영 (예: 쿠쿠 밥솥, LG 디오스)
3. 터미널 로그 확인

#### 3-3. 성공 확인
터미널에 다음과 같은 로그가 표시되면 성공:
```
✅ 설정됨
📡 Google Vision API 호출 중...
✅ DOCUMENT_TEXT_DETECTION 성공
```

#### 3-4. 실패 시 확인사항
시뮬레이션 모드로 계속 작동하면:

**로그 확인:**
```
❌ 미설정 (시뮬레이션 모드)
⚠️ 실제 OCR을 사용하려면 lib/config/apiConfig.ts에 올바른 Google Vision API 키를 설정하세요!
```

**체크리스트:**
- [ ] API 키가 `AIza`로 시작하는가?
- [ ] API 키 길이가 39자인가?
- [ ] `lib/config/apiConfig.ts` 파일을 저장했는가?
- [ ] 앱을 재시작(`--clear`)했는가?
- [ ] Cloud Vision API가 활성화되어 있는가?
- [ ] 결제 계정이 연결되어 있는가?

---

## 🔍 트러블슈팅

### 401 Unauthorized 에러
```
❌ 인증 실패: API 키가 올바르지 않습니다.
```

**해결책:**
- API 키를 다시 확인하세요
- Google Cloud Console에서 새 API 키를 생성하세요

### 403 Forbidden 에러
```
❌ 권한 없음: Vision API가 활성화되지 않았습니다.
```

**해결책:**
- [Google Cloud Console](https://console.cloud.google.com/apis/library/vision.googleapis.com)에서 Vision API를 활성화하세요

### 시뮬레이션 모드가 계속 사용됨
```
🎭 시뮬레이션 모드 사용 중...
```

**해결책:**
1. `lib/config/apiConfig.ts` 파일 확인
2. API 키가 올바른 형식인지 확인 (`AIza`로 시작)
3. 파일 저장 후 앱 재시작

### 비용 걱정
**무료 사용량:**
- 월 1,000건까지 무료
- 일 33건 정도 사용 가능

**예산 설정:**
1. Google Cloud Console → "결제" → "예산 및 알림"
2. "예산 만들기" 클릭
3. 월 $10로 설정 (약 7,600건)

---

## 📊 현재 제공 중인 API 키 정보

### 제공된 키 분석:
```
AQ.Ab8RN6L7498QiQd4aE-tOVGQQ2qAeFGy4PmAaZk1XQ0JLJlI3g
```

**분석 결과:**
- ❌ Google Vision API 키가 **아닙니다**
- `AQ.`로 시작 (Google은 `AIza`로 시작)
- 다른 서비스의 API 키로 추정됩니다

**조치 필요:**
위 가이드를 따라 올바른 Google Vision API 키를 새로 발급받으세요.

---

## 💡 대안: 시뮬레이션 모드 계속 사용

실제 API 키 없이도 앱을 테스트하고 싶다면:

### 현재 상태 유지
- API 키를 설정하지 않으면 자동으로 시뮬레이션 모드로 작동
- 랜덤 제품 정보 생성
- 비용 없음

### 시뮬레이션 모드의 한계
- ❌ 실제 제품 인식 불가
- ❌ 랜덤 결과만 제공
- ❌ 같은 제품을 촬영해도 다른 결과

---

## 📞 추가 도움

### Google Cloud 공식 문서
- [Cloud Vision API 문서](https://cloud.google.com/vision/docs)
- [가격 정보](https://cloud.google.com/vision/pricing)
- [빠른 시작 가이드](https://cloud.google.com/vision/docs/setup)

### BrandMoa 관련 파일
- API 설정: `lib/config/apiConfig.ts`
- Vision 서비스: `lib/services/googleVisionService.ts`
- AI 분석 서비스: `lib/services/aiAnalysisService.ts`

---

## ✅ 설정 완료 체크리스트

실제 OCR이 작동하려면 다음을 모두 완료해야 합니다:

- [ ] Google Cloud 프로젝트 생성
- [ ] 결제 계정 연결
- [ ] Cloud Vision API 활성화
- [ ] API 키 생성 (AIza로 시작하는 39자 키)
- [ ] `lib/config/apiConfig.ts`에 API 키 입력
- [ ] 파일 저장
- [ ] 앱 재시작 (`npx expo start --clear`)
- [ ] 카메라로 제품 촬영 테스트
- [ ] 터미널에서 "✅ 설정됨" 로그 확인
- [ ] 실제 제품 정보가 올바르게 인식되는지 확인

---

**마지막 안내:**

실제 OCR을 사용하지 않고 시뮬레이션 모드로만 테스트하려면 **아무 설정도 하지 않아도 됩니다**. 현재 상태 그대로 앱이 작동합니다.

실제 제품 인식 기능이 필요할 때 위 가이드를 따라 설정하시면 됩니다.

















