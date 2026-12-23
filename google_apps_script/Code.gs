/**
 * 도쿄 4인 가족 여행지도 플래너 - 구글 드라이브 실시간 동기화 서버 (Google Apps Script)
 *
 * [2분 설정 방법]
 * 1. 구글 드라이브(drive.google.com) -> 새로 만들기 -> 더보기 -> Google Apps Script
 * 2. 아래 코드를 전체 복사해 붙여넣고 저장(Ctrl+S)
 * 3. 우측 상단 [배포] -> [새 배포] -> 유형: [웹 앱]
 *    - 다음 사용자 권한으로 실행: 나
 *    - 액세스 권한이 있는 사용자: 모든 사용자
 * 4. 배포 후 생성된 웹 앱 URL (https://script.google.com/macros/s/.../exec)을
 *    앱 상단 [실시간 동기화 설정]에 입력하면 가족 모두 실시간 공유됩니다!
 */
function doGet(e) {
  var room = (e && e.parameter && e.parameter.room) ? e.parameter.room : 'PARK-TOKYO-2027';
  var fileName = 'tokyo_planner_' + room + '.json';
  var files = DriveApp.getFilesByName(fileName);
  var out = files.hasNext() ? files.next().getBlob().getDataAsString() : '{}';
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var room = (e && e.parameter && e.parameter.room) ? e.parameter.room : 'PARK-TOKYO-2027';
  var fileName = 'tokyo_planner_' + room + '.json';
  var content = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
  var files = DriveApp.getFilesByName(fileName);
  if (files.hasNext()) {
    files.next().setContent(content);
  } else {
    DriveApp.createFile(fileName, content, MimeType.PLAIN_TEXT);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
