const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(app.getPath('userData'), 'school-management');
const CONFIG_FILE = path.join(APP_DIR, 'local-config.json');
fs.mkdirSync(APP_DIR, { recursive: true });

function readConfig() {
  const defaults = {
    backupFolder: path.join(app.getPath('documents'), 'School Management System', 'Backups')
  };
  try {
    const cfg = { ...defaults, ...JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf8');
    fs.mkdirSync(cfg.backupFolder, { recursive: true });
    return cfg;
  } catch {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(defaults, null, 2), 'utf8');
    fs.mkdirSync(defaults.backupFolder, { recursive: true });
    return defaults;
  }
}
function writeConfig(c) { fs.writeFileSync(CONFIG_FILE, JSON.stringify(c, null, 2), 'utf8'); }

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 650,
    backgroundColor: '#f4f7fa',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });
  win.removeMenu();
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });
  win.loadFile(path.join(__dirname, '..', 'app', 'index.html'));
}

ipcMain.handle('local:get-config', () => readConfig());
ipcMain.handle('local:choose-backup-folder', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openDirectory', 'createDirectory'] });
  if (result.canceled || !result.filePaths[0]) return null;
  const c = readConfig();
  c.backupFolder = result.filePaths[0];
  writeConfig(c);
  return c;
});
ipcMain.handle('local:save-backup', async (_event, payload) => {
  const c = readConfig();
  fs.mkdirSync(c.backupFolder, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(c.backupFolder, `school-management-backup-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(payload, null, 2), 'utf8');
  return { file, size: fs.statSync(file).size };
});
ipcMain.handle('local:open-backup-folder', async () => {
  const c = readConfig();
  fs.mkdirSync(c.backupFolder, { recursive: true });
  await shell.openPath(c.backupFolder);
  return true;
});
ipcMain.handle('local:get-data-location', () => path.join(app.getPath('documents'), 'School Management System'));

app.whenReady().then(() => {
  readConfig();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
