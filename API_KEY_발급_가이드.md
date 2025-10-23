# Google Vision API 키 발급 가이드 (간단 버전)

## 🚨 현재 상황

서비스 계정 키(JSON)를 발급받으셨는데, 이것은 React Native 앱에서 직접 사용하기 **매우 어렵습니다**.

**대신 간단한 API 키를 발급받으세요!**

---

## ✅ API 키 발급 단계 (5분 소요)

### 1단계: Google Cloud Console 접속
1. [Google Cloud Console](https://console.cloud.google.com) 접속
2. 좌측 상단에서 프로젝트 선택: **`brandmoa`** 선택

### 2단계: API 키 생성
1. 좌측 메뉴 → **"API 및 서비스"** → **"사용자 인증 정보"** 클릭
2. 상단 **"+ 사용자 인증 정보 만들기"** 클릭
3. **"API 키"** 선택 ← 이것을 선택하세요!
4. API 키가 생성됩니다 (예: `AIzaSyAbC...`)
5. **복사하여 저장**하세요!

### 3단계: API 키 보안 설정 (선택사항)
1. 생성된 API 키 옆 **"편집"** (연필 아이콘) 클릭
2. **"API 제한사항"** 선택
3. **"Cloud Vision API"**만 체크
4. **"저장"** 클릭

### 4단계: BrandMoa 앱에 적용
프로젝트의 `lib/config/apiConfig.ts` 파일을 열고:

```typescript
GOOGLE_VISION_API_KEY: 'AIzaSy여기에_복사한_API_키_붙여넣기',
```

### 5단계: 앱 재시작
```bash
npx expo start --clear
```

---

## 📊 API 키 vs 서비스 계정 비교

### API 키 (AIza...) - 권장 ✅
- ✅ 설정 간단 (5분)
- ✅ React Native에서 바로 사용 가능
- ✅ 별도 라이브러리 불필요
- ⚠️ 앱에 키 노출 가능 (제한 설정으로 완화)

### 서비스 계정 (JSON) - 복잡 ❌
- ❌ React Native에서 직접 사용 어려움
- ❌ 암호화 라이브러리 필요
- ❌ 복잡한 OAuth2 인증
- ✅ 보안성 높음 (백엔드 서버 필요)

---

## 🎯 권장 방법

### 개발/테스트 단계 (지금):
→ **API 키 사용** (간단하고 빠름)

### 실제 배포 단계 (나중):
→ 백엔드 서버 + 서비스 계정 (안전함)

---

## 📝 체크리스트

현재 프로젝트에 이미 서비스 계정이 있으므로:

- [ ] Google Cloud Console 접속
- [ ] `brandmoa` 프로젝트 선택
- [ ] "사용자 인증 정보" → "+ 사용자 인증 정보 만들기"
- [ ] **"API 키"** 선택 (서비스 계정 ❌)
- [ ] 생성된 API 키 복사 (AIza로 시작)
- [ ] `lib/config/apiConfig.ts`에 붙여넣기
- [ ] 앱 재시작 (`npx expo start --clear`)
- [ ] 카메라로 제품 촬영 테스트

---

## ❓ FAQ

**Q: 서비스 계정 키(JSON)는 버려야 하나요?**
A: 아니요! 나중에 백엔드 서버를 만들 때 사용하세요. 지금은 API 키를 추가로 발급받으세요.

**Q: API 키가 안전한가요?**
A: "API 제한사항"에서 Cloud Vision API만 선택하면 안전합니다. 추가로 "애플리케이션 제한사항"에서 특정 앱만 허용할 수 있습니다.

**Q: 비용이 얼마나 드나요?**
A: 월 1,000건까지 무료, 그 이후 1,000건당 $1.50입니다.

---

## 🚀 빠른 시작

지금 바로:
1. https://console.cloud.google.com/apis/credentials 접속
2. 프로젝트 `brandmoa` 선택
3. "+ 사용자 인증 정보 만들기" → "API 키"
4. 생성된 키 복사
5. `lib/config/apiConfig.ts`에 붙여넣기

**5분이면 완료됩니다!**

















