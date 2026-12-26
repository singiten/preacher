// Google Apps Script to receive base64 image uploads and save to Drive
// 1. Go to https://script.google.com
// 2. Create a new project, paste this code.
// 3. Replace FOLDER_ID with your target Google Drive folder ID.
// 4. Deploy > New deployment > Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Copy the Web app URL (ends with /exec) into src/lib/driveUpload.js

const FOLDER_ID = "https://drive.google.com/drive/folders/1N9usCsUYlbHePTDV0E9wEcHzDC4oDpmL?usp=drive_link";

function doPost(e) {
  try {
    var params = e.parameter;
    var fileName = params.fileName || "upload_" + Date.now() + ".jpg";
    var mimeType = params.mimeType || "image/jpeg";
    var base64 = params.base64;
    var uploader = params.uploader || "Anonymous";

    if (!base64) {
      return ContentService.createTextOutput(JSON.stringify({ error: "No base64 data" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var folder = DriveApp.getFolderById(FOLDER_ID);
    var blob = Utilities.newBlob(
      Utilities.base64Decode(base64),
      mimeType,
      uploader + "_" + fileName
    );

    var file = folder.createFile(blob);

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        fileId: file.getId(),
        url: file.getUrl(),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}