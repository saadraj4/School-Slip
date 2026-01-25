import { app, BrowserWindow, ipcMain, dialog, shell } from "electron";
// import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";



const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const logoPath = path.join(
  __dirname,
  "assets",
  "logo.png"
);
const img = fs.readFileSync(logoPath);
const base64 = img.toString("base64");
const LOGO_BASE64 = `data:image/png;base64,${base64}`

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (app.isPackaged) {
    win.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
  } else {
    win.loadURL("http://localhost:5173");
  }
}

// Function to build pdf pages
function buildHTML(students, feeMonth) {

  let pages = "";

  for (let i = 0; i < students.length; i += 4) {
    const group = students.slice(i, i + 4);

    pages += `<div class="page">`;

    group.forEach(s => {
      // Calculate total
      const baseFee = Number(s.baseFee || 0);
      const chargesTotal = s.charges.reduce(
        (sum, c) => sum + Number(c.amount || 0),
        0
      );
      const total = baseFee + chargesTotal;

      pages += `
  <div class="voucher">
    <div class="voucher-content">
      <div class="school-name">
        Pakistan Higher Secondary School
      </div>

      <div class="address">
        Rasoolpur • 0333-5861600
      </div>

      <div class="logo">
        <img src="${LOGO_BASE64}" alt="LOGO"/>
      </div>

      <div class="voucher-title-container">
        <div class="voucher-title-line"></div>
        <div class="voucher-title">
          Fee Voucher - ${feeMonth}
        </div>
        <div class="voucher-title-line"></div>
      </div>

      <div class="student-row"><span><strong>Student:</strong> ${s.name}</span> <span><strong>Class:</strong> ${s.className}</span></div>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Basic Fee</td>
            <td>${baseFee}</td>
          </tr>

          ${s.charges.map(c => `
            <tr>
              <td>${c.title}</td>
              <td>${c.amount}</td>
            </tr>
          `).join("")}

          <tr class="total-row">
            <td>Total</td>
            <td>${total}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="footer">
      <div>Signature</div>
      <div>Stamp</div>
    </div>
  </div>
`;

    });

    // Fill remaining slots if less than 4 vouchers
    const remaining = 4 - group.length;
    for (let j = 0; j < remaining; j++) {
      pages += `<div class="voucher"></div>`;
    }

    pages += `</div>`;
  }

  const template = fs.readFileSync(
    new URL("./templates/voucher.html", import.meta.url),
    "utf-8"
  );
  return template.replace("{{PAGES}}", pages);
}


// Main ipc to generate PDF
ipcMain.on("generate-pdf", async (event, students, feeMonth) => {
  try {
    const win = BrowserWindow.fromWebContents(event.sender);

    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      title: "Save Fee Slips PDF",
      defaultPath: `Fee Slips ${feeMonth}.pdf`,
      filters: [{ name: "PDF Files", extensions: ["pdf"] }]
    });
    if (canceled || !filePath) {
      console.log("❌ User cancelled save dialog");
      return;
    }


    const html = buildHTML(students, feeMonth);
    const tempDir = app.getPath("temp");
    const tempHtmlPath = path.join(
      tempDir,
      `fee-slip-${Date.now()}.html`
    );
    fs.writeFileSync(tempHtmlPath, html, "utf-8");

    // Hidden window for PDF generation
    const pdfWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        sandbox: false
      }
    });
    await pdfWindow.loadFile(tempHtmlPath);

    const pdfBuffer = await pdfWindow.webContents.printToPDF({
      pageSize: "A4",
      printBackground: true
    });

    fs.writeFileSync(filePath, pdfBuffer);
    pdfWindow.close();
    fs.unlinkSync(tempHtmlPath);
    shell.openPath(filePath);
  }
  catch (err) {
    console.error("Failed to generate pdf", err)
  }
});


app.whenReady().then(createWindow);