@echo off
echo 🌐 BrandMoa Expo 서버를 터널 모드로 시작합니다...
echo.
echo 📡 터널 모드는 인터넷을 통해 어디서든 접속 가능합니다
echo    (Wi-Fi가 다르거나 방화벽이 있어도 작동)
echo.
echo ⚠️  주의: 터널 모드는 약간 느릴 수 있습니다
echo.
cd /d "%~dp0"
npm run start:tunnel
pause



































