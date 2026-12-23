/**
 * 도쿄 4인 가족 여행지도 플래너 - 구글 드라이브 실시간 동기화 + 구글지도 단축링크 해석 (Google Apps Script)
 */
function doGet(e) {
  if (e && e.parameter && e.parameter.resolveUrl) {
    try {
      var target = e.parameter.resolveUrl;
      var resp = UrlFetchApp.fetch(target, { followRedirects: false, muteHttpExceptions: true });
      var loc = resp.getHeaders()['Location'] || resp.getHeaders()['location'] || target;
      return ContentService.createTextOutput(JSON.stringify({ resolvedUrl: loc })).setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService.createTextOutput(JSON.stringify({ resolvedUrl: e.parameter.resolveUrl })).setMimeType(ContentService.MimeType.JSON);
    }
  }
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
