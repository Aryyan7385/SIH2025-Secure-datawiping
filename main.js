const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process'); // Crucial for running native commands

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js') // We'll create this file next
    }
  });

  // Load your index.html file
  mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

// This is the bridge! Listen for a 'wipe-drive' event from your UI
ipcMain.handle('wipe-drive', async (event, driveLetter) => {
    // In a real app, you would call your powerful C++ or Rust .exe here
    console.log(`Received request to wipe drive: ${driveLetter}`);

    // --- THIS IS A SIMULATION ---
    // const command = `format ${driveLetter}: /FS:NTFS /Q /Y`; // DANGEROUS! Example only.
    // exec(command, (error, stdout, stderr) => { ... });

    // For now, we'll just simulate a success after 5 seconds
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ success: true, message: `Simulated wipe of ${driveLetter} complete.` });
        }, 5000);
    });
});