console.log("✅ Preload script loaded");

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  generatePDF: (students, feeMonth) => ipcRenderer.send("generate-pdf", students, feeMonth)
});
