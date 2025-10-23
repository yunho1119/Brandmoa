import * as FileSystem from 'expo-file-system/legacy';
import { API_CONFIG, validateApiKey } from '../config/apiConfig';

export class GoogleVisionService {
  private apiKey: string = API_CONFIG.GOOGLE_VISION_API_KEY;
  private baseUrl: string = API_CONFIG.GOOGLE_VISION_API_URL;

  async extractTextFromImage(imageUri: string): Promise<string> {
    try {
      console.log('🔍 Google Vision API OCR 시작');
      console.log('📸 이미지:', imageUri.substring(Math.max(0, imageUri.length - 50)));
      
      // API 키 설정 확인
      if (!API_CONFIG.isConfigured()) {
        console.error('❌ API 키가 설정되지 않았습니다!');
        console.error('📝 lib/config/apiConfig.ts에서 GOOGLE_VISION_API_KEY를 설정하세요.');
        console.error('💡 API 키 형식: AIza로 시작하는 39자 문자열');
        throw new Error('Google Vision API 키가 설정되지 않음');
      }
      
      // API 키 유효성 검증
      if (!validateApiKey(this.apiKey)) {
        console.error('❌ 잘못된 API 키 형식:', this.apiKey.substring(0, 10) + '...');
        console.error('💡 올바른 형식: AIza로 시작하는 39자 문자열');
        throw new Error('Google Vision API 키 형식이 올바르지 않음');
      }
      
      console.log('🔑 API 키 검증 완료');
      
      // 이미지를 Base64로 변환
      console.log('🔄 이미지를 Base64로 변환 중...');
      const base64Image = await this.convertImageToBase64(imageUri);
      console.log('✅ Base64 변환 완료, 길이:', base64Image.length);
      
      // Google Vision API 호출
      console.log('📡 Google Vision API 호출 중...');
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              image: {
                content: base64Image,
              },
              features: [
                {
                  type: 'DOCUMENT_TEXT_DETECTION', // 더 정확한 OCR
                  maxResults: 1,
                },
                {
                  type: 'LOGO_DETECTION', // 브랜드 로고 감지
                  maxResults: 5,
                },
                {
                  type: 'LABEL_DETECTION', // 제품 라벨 감지
                  maxResults: 10,
                },
              ],
            },
          ],
        }),
      });

      console.log('📡 API 응답 상태:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API 오류:', response.status);
        console.error('❌ 오류 내용:', errorText);
        
        // 401 에러인 경우 (인증 실패)
        if (response.status === 401) {
          console.error('❌ 인증 실패: API 키가 올바르지 않습니다.');
          console.error('📝 API 키 확인: lib/config/apiConfig.ts');
          throw new Error('Vision API 인증 실패: API 키를 확인하세요.');
        }
        
        // 403 에러인 경우 (권한 없음)
        if (response.status === 403) {
          console.error('❌ 권한 없음: Vision API가 활성화되지 않았습니다.');
          console.error('📝 https://console.cloud.google.com/apis/library/vision.googleapis.com 에서 활성화하세요.');
          throw new Error('Vision API 권한 없음: API를 활성화하세요.');
        }
        
        throw new Error(`Vision API 오류 (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      console.log('📝 API 응답 받음');
      
      // 텍스트 추출
      let extractedText = '';
      let detectedItems = { text: false, logos: 0, labels: 0 };
      
      if (data.responses && data.responses[0]) {
        const response = data.responses[0];
        
        // 1. 텍스트 감지 결과
        if (response.fullTextAnnotation) {
          extractedText = response.fullTextAnnotation.text;
          detectedItems.text = true;
          console.log('✅ DOCUMENT_TEXT_DETECTION 성공');
          console.log('   텍스트:', extractedText.substring(0, 80) + (extractedText.length > 80 ? '...' : ''));
        } else if (response.textAnnotations && response.textAnnotations.length > 0) {
          extractedText = response.textAnnotations[0].description;
          detectedItems.text = true;
          console.log('✅ TEXT_DETECTION 성공');
          console.log('   텍스트:', extractedText.substring(0, 80) + (extractedText.length > 80 ? '...' : ''));
        } else {
          console.log('⚠️ 텍스트 감지 실패 (이미지에 텍스트가 없음)');
        }
        
        // 2. 로고 감지 결과
        if (response.logoAnnotations && response.logoAnnotations.length > 0) {
          const logos = response.logoAnnotations.map((logo: any) => logo.description);
          detectedItems.logos = logos.length;
          console.log('✅ LOGO_DETECTION 성공 - 감지된 로고:', logos.join(', '));
          extractedText += `\n\n[로고: ${logos.join(', ')}]`;
        } else {
          console.log('⚠️ 로고 감지 실패 (이미지에 브랜드 로고가 없거나 인식 불가)');
        }
        
        // 3. 라벨 감지 결과
        if (response.labelAnnotations && response.labelAnnotations.length > 0) {
          const labels = response.labelAnnotations.map((label: any) => label.description);
          detectedItems.labels = labels.length;
          console.log('✅ LABEL_DETECTION 성공 - 감지된 라벨 (상위 5개):', labels.slice(0, 5).join(', '));
          
          const labelsWithScore = response.labelAnnotations
            .map((label: any) => `${label.description} (${(label.score * 100).toFixed(1)}%)`)
            .join(', ');
          extractedText += `\n\n[라벨: ${labelsWithScore}]`;
        } else {
          console.log('⚠️ 라벨 감지 실패');
        }
        
        // 전체 감지 결과 요약
        console.log('📊 Vision API 감지 요약:', `텍스트=${detectedItems.text ? '✓' : '✗'}, 로고=${detectedItems.logos}개, 라벨=${detectedItems.labels}개`);
      }
      
      if (extractedText && extractedText.trim().length > 0) {
        console.log('✅ 실제 텍스트 추출 성공!');
        return extractedText;
      }
      
      console.log('⚠️ Vision API가 아무것도 감지하지 못함 (빈 이미지 또는 인식 불가)');
      return ''; // 빈 문자열 반환 (라벨만 있을 수도 있음)
      
    } catch (error: any) {
      console.error('❌ Google Vision API 오류:', error);
      console.error('❌ 오류 메시지:', error.message);
      
      // 네트워크 오류 등의 경우
      if (error.message?.includes('fetch') || error.message?.includes('Network')) {
        throw new Error('네트워크 오류: 인터넷 연결을 확인하세요.');
      }
      
      // 기타 오류는 그대로 throw
      throw error;
    }
  }

  async detectLabels(imageUri: string): Promise<string[]> {
    try {
      const base64Image = await this.convertImageToBase64(imageUri);
      
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              image: {
                content: base64Image,
              },
              features: [
                {
                  type: 'LABEL_DETECTION',
                  maxResults: 10,
                },
              ],
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API 요청 실패: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.responses && data.responses[0] && data.responses[0].labelAnnotations) {
        return data.responses[0].labelAnnotations.map((label: any) => label.description);
      }
      
      return [];
    } catch (error) {
      console.error('라벨 감지 오류:', error);
      throw error;
    }
  }

  private async convertImageToBase64(imageUri: string): Promise<string> {
    try {
      const base64 = await FileSystem.readAsStringAsync(imageUri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      return base64;
    } catch (error) {
      console.error('이미지 Base64 변환 오류:', error);
      throw error;
    }
  }

}

export default GoogleVisionService;
