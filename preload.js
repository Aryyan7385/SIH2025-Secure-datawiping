const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  wipeDrive: (driveLetter) => ipcRenderer.invoke('wipe-drive', driveLetter)
});