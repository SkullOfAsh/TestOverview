const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    title: 'My App Title',
    closeApp: () => ipcRenderer.send('close-me'),
    createFile: async (data) => {
        try {
            const result = await ipcRenderer.invoke('create-file', data);
            return result;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
});
