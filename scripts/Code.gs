const SHEET_NAME = "Responses";

function doGet(e) {
  const name = e.parameter.name || "";
  const email = e.parameter.email || "";
  const phone = e.parameter.phone || "";

  if (name && email && phone) {
    appendToSheet(name, email, phone);
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ success: false, error: "Missing required fields" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const name = e.parameter.name || "";
  const email = e.parameter.email || "";
  const phone = e.parameter.phone || "";

  if (name && email && phone) {
    appendToSheet(name, email, phone);
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ success: false, error: "Missing required fields" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function appendToSheet(name, email, phone) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headers = ["Timestamp", "Name", "Email", "Phone"];
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setValues([headers]);
    headerRange.setFontWeight("bold");
  }

  // Append new row with data
  const timestamp = new Date();
  sheet.appendRow([timestamp, name, email, phone]);
}
