function doPost(e) {
  // 這裡請改成你的試算表 ID，或使用 openByUrl() 也可以。
  const SPREADSHEET_ID = "填入你的試算表ID";
  const SHEET_NAME = "工作表1"; // 如果你試算表的工作表不是這個名稱，請修改。

  try {
    const jsonString = e.postData && e.postData.contents ? e.postData.contents : "";
    const data = JSON.parse(jsonString);

    const timestamp = new Date();
    const row = [
      timestamp,
      data.beanName || "",
      data.countryInput || "",
      data.flavorDescription || "",
      data.brewTemp || "",
      data.rating || "",
    ];

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "資料已寫入試算表",
    }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.message,
    }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ok",
    message: "GAS Web App 已啟用",
  }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");
}
