// Hosts compose/page.html off-screen and lets it draw every frame into ffmpeg.
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = '1';
app.setPath('userData', path.join(process.env.OUT, 'compose-profile'));
app.commandLine.appendSwitch('force-device-scale-factor', '1');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.whenReady().then(() => {
  const w = new BrowserWindow({
    show: false,
    width: 800,
    height: 450,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      backgroundThrottling: false,
      webSecurity: false,
    },
  });
  w.webContents.on('console-message', (e) => console.log(e.message));
  w.webContents.on('render-process-gone', (_, d) => (console.log('gone', d.reason), app.exit(1)));
  ipcMain.on('done', (_, code) => app.exit(code));
  w.loadFile(path.join(__dirname, 'page.html'));
});
