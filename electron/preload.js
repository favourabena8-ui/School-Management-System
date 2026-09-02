const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('localApp', {
  getConfig: () => ipcRenderer.invoke('local:get-config'),
  chooseBackupFolder: () => ipcRenderer.invoke('local:choose-backup-folder'),
  saveBackup: payload => ipcRenderer.invoke('local:save-backup', payload),
  openBackupFolder: () => ipcRenderer.invoke('local:open-backup-folder'),
  getDataLocation: () => ipcRenderer.invoke('local:get-data-location')
});
