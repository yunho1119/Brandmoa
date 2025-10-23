@echo off
echo 🚀 BrandMoa Expo 서버를 안정 모드로 시작합니다...
echo.
echo 📱 다음 주소에서 접속할 수 있습니다:
echo    - 로컬: http://localhost:8081
echo    - LAN: http://[YOUR_IP]:8081
echo.
echo 💡 팁: 
echo    - 모바일 기기와 같은 Wi-Fi에 연결하세요
echo    - Expo Go 앱에서 QR 코드를 스캔하세요
echo    - 연결이 끊어지면 'r' 키를 눌러 새로고침하세요
echo.
cd /d "%~dp0"
npm run start:stable
pause



































