import * as FileSystem from 'expo-file-system/legacy';

// 서비스 계정 JSON 키 정보
const SERVICE_ACCOUNT = {
  type: "service_account",
  project_id: "brandmoa",
  private_key_id: "b1693bbbed4e95cce66116bbe08ecc0147812d04",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC/76oGPqSiS8k1\ngJ9YPQPuWbz+mjX9CP3sWhZrslNM4DNpe+id/j09gmOn95c4WgGDH6GQaYwWiMiw\nJ3H7qWuxn4qVu2DmD6C5zOMV9XKcuvof0OZMm3YwPnU3y2cqCBhZfI9YUhRQWOSY\nAYoy7qYzn+aK2uQRB3Qgh+UnMcvaYtLlGP7CVix9cWkIfaCiSMDujC/eyGdJBOKU\nUUDYiE7GqDoIeI/3KYYkguMIJqNaAcXlrxLBii+i9R0ZXAhEDQyFSLGvLK+9yyTg\nYNiil6cf4ncSrQUgdfnO/QelzhkK46j0iEOnn/feYxouYm+keysWxl2uK+VWOpVe\nPU7TfEMnAgMBAAECggEAFX8WH9TsQ3ERe/iH4C4VPqC2Vh2XZluXdN0yHaW/RqDl\noS7LgsZyvWzZFHraaOlLug/U3IO1uOBg+bmxPmpfMWmY7+Qomhut+KFF3bO7vmoC\nkYWoBXRz7DtSjYkuaLq3X25f75hhxg3urEef3sxzuNxzyaFyYaXgD7SoqZceKbsu\nDd7/iY3SI0IyjF/6zWj5BiR6JgUm9PNM21+ldCbK5YUSREnry9bKw6qRPLZswVME\nhjk7aghKMnUsdVLbX0VQwPHcVojQVpKABN7Fb1oWaDnHoYQxv7uducH1liq7e02n\nMtNRnlfklMYlBFWglhY4ZUDygD8HeiHt+ongQXpHIQKBgQDk50DMod9zr/exp/Lq\nWe7lhE7AYinKEGkJ4MjXzQL+mnBj9+M8GkTPJBaWvCwG3EvIjA+x9x1+QZ9yOwpY\nURmrI2WQXTHMdJ6J4QFz/IGdE7t/8A1ZIxwv9x+hy6bIgcyPSqV8VO7ktgAiqaSQ\nhtnRUb0wRkMEcTtdhcczHqG6bQKBgQDWqCYh7KiJnFs9ft3jb2voj0wS56XVpi8+\nuqFaiwYdGfGH5FosLkbWuV3B7a6qutLxctACggeKXHlHusSeb6XzpifdFhcbq0o7\nCXWiYKCCyDRdAHMxpG+ARhaeoM3U2+tYtIpQZyWaUbnRn/5K93I/1tii+IcXiq9q\nMTHKZRr3YwKBgFww00VXcKKsXYs8xDYksHXZ+sm6/2+1ekiTMvDPTgRy+Q8aOHft\ncIco1rww316H/TGxT2TyzPsbvPcJ1lnJmBf4MqCZGERrN6r6Z1ZqfV1hJCQb75RV\n8rVSx3eniO26cUPI4auYnXqZ3qYXQwM+fJ20WQkHU1iHrkw1ZAwvqx1lAoGAMiLF\n/Uh0OOfvG5blJnjgwEmv3/6A6jzNbh5TD33HKMbldfLs6MLKQt66uk/UawYFvOUv\nFlbegf+FSC6kO8kh/p2BVA8TyJ+iT9WuxwVAmCtAp7QyM5cPf+te3x/500ymVGqe\nn5bn3npWJ1LyJvpSkfyRTsczblkzDV9+HKKuwLcCgYEAxsOdeLtJvNACjmGmReps\nhyf2VXI0B7oTlP65pLiGVXTokSVfzgxOkL5sbCT+IQa8YbY5nYobwLDBu+OVCpoI\ngKaggl4xllntJ4nGClv/9uRMnnJ4as5px88OAXsIB1hR+Wcv8c/z081G2Kwf4za3\nYfxfmlAUt2ilDIXfcY7tEZM=\n-----END PRIVATE KEY-----\n",
  client_email: "brandmoa119@brandmoa.iam.gserviceaccount.com",
  client_id: "105526605512603240333",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/brandmoa119%40brandmoa.iam.gserviceaccount.com",
  universe_domain: "googleapis.com"
};

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export class GoogleVisionServiceAccount {
  private baseUrl: string = 'https://vision.googleapis.com/v1/images:annotate';
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  // JWT 생성 (OAuth2 인증용)
  private async getAccessToken(): Promise<string> {
    try {
      // 토큰이 아직 유효하면 재사용
      if (this.accessToken && Date.now() < this.tokenExpiry) {
        console.log('✅ 기존 액세스 토큰 재사용');
        return this.accessToken;
      }

      console.log('🔑 새 액세스 토큰 발급 중...');

      // JWT 생성
      const now = Math.floor(Date.now() / 1000);
      const jwtHeader = {
        alg: 'RS256',
        typ: 'JWT',
      };

      const jwtClaim = {
        iss: SERVICE_ACCOUNT.client_email,
        scope: 'https://www.googleapis.com/auth/cloud-vision',
        aud: SERVICE_ACCOUNT.token_uri,
        exp: now + 3600,
        iat: now,
      };

      // Base64 URL 인코딩
      const base64UrlEncode = (obj: any): string => {
        const json = JSON.stringify(obj);
        const base64 = btoa(json);
        return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      };

      const headerEncoded = base64UrlEncode(jwtHeader);
      const claimEncoded = base64UrlEncode(jwtClaim);
      const unsignedToken = `${headerEncoded}.${claimEncoded}`;

      // ⚠️ 주의: React Native/Expo에서는 crypto 서명이 복잡합니다
      // 실제로는 백엔드 서버에서 처리하는 것이 권장됩니다
      // 여기서는 간단한 방법으로 Google OAuth2 토큰을 직접 요청합니다

      console.log('⚠️ 서비스 계정 인증은 백엔드 서버가 필요합니다');
      console.log('🔄 대신 간단한 API 키 방식을 권장합니다');
      
      throw new Error('서비스 계정 인증은 React Native에서 직접 사용할 수 없습니다. 백엔드 서버를 통해 호출하거나 API 키를 사용하세요.');

    } catch (error) {
      console.error('❌ 액세스 토큰 발급 실패:', error);
      throw error;
    }
  }

  async extractTextFromImage(imageUri: string): Promise<string> {
    try {
      console.log('🔍 Google Vision API (서비스 계정) OCR 시작:', imageUri);
      
      // 액세스 토큰 발급
      const accessToken = await this.getAccessToken();
      
      // 이미지를 Base64로 변환
      const base64Image = await this.convertImageToBase64(imageUri);
      console.log('✅ Base64 변환 완료, 길이:', base64Image.length);
      
      // Google Vision API 호출
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          requests: [
            {
              image: {
                content: base64Image,
              },
              features: [
                {
                  type: 'DOCUMENT_TEXT_DETECTION',
                  maxResults: 1,
                },
                {
                  type: 'LOGO_DETECTION',
                  maxResults: 5,
                },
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
        const errorText = await response.text();
        console.error('❌ API 오류:', response.status, errorText);
        throw new Error(`API 오류: ${response.status}`);
      }

      const data = await response.json();
      
      // 텍스트 추출
      let extractedText = '';
      
      if (data.responses && data.responses[0]) {
        const responseData = data.responses[0];
        
        if (responseData.fullTextAnnotation) {
          extractedText = responseData.fullTextAnnotation.text;
          console.log('✅ 텍스트 추출 성공');
        }
        
        if (responseData.logoAnnotations && responseData.logoAnnotations.length > 0) {
          const logos = responseData.logoAnnotations.map((logo: any) => logo.description).join(', ');
          console.log('🏷️ 감지된 로고:', logos);
          extractedText += `\n\n[로고: ${logos}]`;
        }
      }
      
      return extractedText;
    } catch (error) {
      console.error('❌ Google Vision API 오류:', error);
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

export default GoogleVisionServiceAccount;

















