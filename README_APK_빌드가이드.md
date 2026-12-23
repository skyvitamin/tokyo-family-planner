# 도쿄 4인 가족 여행지도 플래너 — Android APK 빌드 & 실시간 공유 가이드

이 폴더에는 스마트폰에 설치할 수 있는 **안드로이드 앱(Capacitor)** 프로젝트와 **구글 드라이브 기반 가족 실시간 동기화 서버 코드**가 모두 들어 있습니다.

---

## 1단계: Android `.apk` 파일 만들기 (2가지 방법 중 선택)

### 방법 A. Android Studio 설치 없이 GitHub에서 3분 만에 `.apk` 받기 (가장 쉬움!)
1. [GitHub](https://github.com)에 로그인하고 새 저장소(Repository, 예: `tokyo-family-planner`)를 만듭니다.
2. 이 압축을 푼 폴더 안의 파일들을 모두 업로드(Push)합니다. (`.github/workflows/build-apk.yml` 포함)
3. GitHub 저장소 상단의 **Actions** 탭을 열면 `Build Android APK`가 자동으로 실행됩니다. (약 2~3분 소요)
4. 완료된 작업 하단의 **Artifacts → `tokyo-family-planner-apk`**를 클릭하면 `app-debug.apk`가 다운로드됩니다.
5. 이 `.apk` 파일을 가족 카톡방에 올려 스마트폰에서 설치하면 완료! (설치 시 '출처를 알 수 없는 앱 허용' 한 번만 체크)

### 방법 B. 내 PC에서 직접 `.apk` 빌드하기 (Node.js + Android Studio 설치된 경우)
```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```
빌드가 끝나면 `android/app/build/outputs/apk/debug/app-debug.apk` 파일이 생성됩니다.

---

## 2단계: 가족 간 실시간 자동 동기화 연결하기 (구글 드라이브 활용 · 무료)

앱 설치 후 가족 모두 같은 일정을 실시간으로 보려면 2분만 투자해 구글 드라이브 웹앱을 배포해 주세요.

1. [구글 드라이브](https://drive.google.com) → **새로 만들기 → 더보기 → Google Apps Script** 클릭
2. 이 폴더 안의 `google_apps_script/Code.gs` 내용을 복사해 붙여넣고 저장
3. 우측 상단 **배포 → 새 배포 → 유형: 웹 앱** 선택
   - 다음 사용자 권한으로 실행: **나**
   - 액세스 권한이 있는 사용자: **모든 사용자**
4. 배포 완료 후 나오는 웹 앱 URL(`https://script.google.com/macros/s/.../exec`) 복사
5. 가족들 스마트폰에 설치한 **도쿄가족플래너 앱** 상단의 **[실시간 동기화 설정]** 버튼 클릭
   - 복사한 구글 드라이브 웹앱 URL 입력
   - 가족 방 코드(기본값: `PARK-TOKYO-2027`) 동일하게 입력
   - 각자 이름(`아빠`, `엄마`, `첫째(만12)`, `둘째(만8)`) 선택 후 **[연결 저장 및 실시간 시작]** 클릭!

이제 아빠·엄마·아이 폰 중 누구라도 장소를 추가·제외·순서 변경하면 구글 드라이브에 자동 저장되고, **4초 이내에 다른 가족 폰 화면에도 자동으로 반영**됩니다. (Firebase Realtime Database URL을 연결하는 방식도 앱 안에서 바로 지원합니다.)
