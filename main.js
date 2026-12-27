const { app, BrowserWindow } = require('electron');
const path = require('path');
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 1280, height: 720, autoHideMenuBar: true, backgroundColor: '#101215' });
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
  w.setFullScreen(true);
});
app.on('window-all-closed', () => app.quit());
