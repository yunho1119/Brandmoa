// API 키 설정 파일
// ⚠️ 주의: 실제 배포 시에는 환경 변수나 안전한 백엔드 서버를 통해 관리하세요!

export const API_CONFIG = {
  // Google Vision API 키
  // TODO: 여기에 실제 Google Vision API 키를 입력하세요
  // API 키는 https://console.cloud.google.com/apis/credentials 에서 생성
  // 올바른 형식: AIzaSy...로 시작하는 39자 키
  GOOGLE_VISION_API_KEY: 'AIzaSyCV79eYIf7SkKvrQ_eBYbEL-F2ekC0Wo4o',
  
  // API 키가 설정되어 있는지 확인
  isConfigured: function() {
    return this.GOOGLE_VISION_API_KEY !== 'YOUR_GOOGLE_VISION_API_KEY_HERE' 
      && this.GOOGLE_VISION_API_KEY.startsWith('AIza');
  },
  
  // Google Vision API 엔드포인트
  GOOGLE_VISION_API_URL: 'https://vision.googleapis.com/v1/images:annotate',
};

// API 키 검증
export const validateApiKey = (apiKey: string): boolean => {
  // Google API 키는 항상 AIza로 시작하고 39자 길이
  return apiKey.startsWith('AIza') && apiKey.length === 39;
};

