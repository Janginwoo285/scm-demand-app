# SCM 모바일 앱 — Capacitor 초기 준비
기존 main 및 Vercel 서버를 변경하지 않는 실험 브랜치입니다. 아직 출시 가능한 앱이 아닙니다.
Node.js 22 이상 및 Android Studio 설치 후 mobile 폴더에서:
```sh
npm install
npm run android
npm run sync
npx cap open android
```
macOS/Xcode에서는 npm run ios 후 npm run sync, npx cap open ios.
기존 HTML/CSS/JS는 www에 복사합니다. 상대 /api 요청과 HttpOnly 세션 쿠키는 앱의 로컬 origin에서 기존 Vercel 서버로 자동 연결되지 않습니다. 별도 인증/HTTPS API 설계, CORS 및 세션 검증이 필요합니다. 운영 서버 URL을 WebView server.url로 지정하지 않습니다. 앱 ID는 임시이며 스토어 등록 전에 확정해야 합니다. 실제 빌드 및 로그인 테스트는 미실시.
