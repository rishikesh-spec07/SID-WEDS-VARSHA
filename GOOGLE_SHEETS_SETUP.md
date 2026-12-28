# Google Sheets RSVP Setup (Takes ~2 Minutes)

Every guest who submits the **Your reply** form will automatically appear as a new row in your Google Sheet (`Timestamp`, `Name`, `Guests`, `Events`, `Wish`), and their wish will also show up live on the **Warm Wishes** wall for everyone!

## Step 1: Create a Google Sheet
1. Go to https://sheets.new
2. Rename the sheet to **`Siddharth & Varsha RSVPs`**
3. Add these exact column headings in **Row 1**:
   - `A1`: `Timestamp`
   - `B1`: `Name`
   - `C1`: `Guests`
   - `D1`: `Events`
   - `E1`: `Wish`

## Step 2: Paste the Apps Script
1. In the sheet menu, click **Extensions → Apps Script**
2. Delete any code in `Code.gs` and paste this:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    data.name || "",
    data.guests || "",
    data.attending || "",
    data.wish || ""
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var rows = sheet.getDataRange().getValues();
  var wishes = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    if (rows[i][1]) {
      wishes.push({
        name: String(rows[i][1]),
        attending: String(rows[i][2]) + " • " + String(rows[i][3]),
        wish: String(rows[i][4] || "Best wishes!")
      });
    }
  }
  return ContentService
    .createTextOutput(JSON.stringify(wishes.slice(0, 30)))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Step 3: Deploy as Web App
1. Click **Deploy → New deployment**
2. Click the gear icon next to *Select type* → choose **Web app**
3. Set:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy** → authorize when prompted → copy the **Web app URL** (ends with `/exec`)

## Step 4: Connect It
Paste that `/exec` URL into `rsvp.googleSheetWebhookUrl` in [`config.js`](./config.js) (or send it to me and I will paste & push it for you!).
