/*
 * 文件名: main.js
 * 功能描述: Electron 主进程入口，负责创建桌面窗口并加载前端应用。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 创建并展示桌面窗口。
 * @returns {Promise<void>} 无返回值。
 */
async function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1100,
    minHeight: 720,
    backgroundColor: '#111827',
    title: 'BookBridge Reader 书桥阅读器',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    await win.loadURL(devServerUrl);
    win.webContents.openDevTools({ mode: 'detach' });
    return;
  }

  const builtPath = path.join(__dirname, 'dist', 'index.html');
  await win.loadURL(pathToFileURL(builtPath).toString());
}

app.whenReady().then(async () => {
  await createWindow();
  app.on('activate', async () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      await createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});