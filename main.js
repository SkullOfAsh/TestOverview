const { app, BrowserWindow } = require('electron/main')
const path = require('node:path')
const { ipcMain } = require('electron');
const fs = require('fs').promises;

function createWindow () {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    frame: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  win.setMenuBarVisibility(false);
  win.maximize();
  win.loadFile('home.html');
  
}

ipcMain.handle('create-file', async (event, data) => {
    if (!data || !data.title || !data.content) {
        return { success: false, error: 'Invalid data' };
    }

    const filePath = path.join(__dirname, 'notes', `${data.title}.txt`);
    try {
        await fs.mkdir(path.join(__dirname, 'notes'), { recursive: true }); 
        await fs.writeFile(filePath, data.content, 'utf-8');
        return { success: true, filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
});


app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

ipcMain.on('close-me', () => {
    app.quit();
});
