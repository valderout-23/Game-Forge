const {app,BrowserWindow,Menu}=require('electron');
const path=require('path');
app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
function create(){
  const w=new BrowserWindow({width:1280,height:720,backgroundColor:'#0a1a2c',autoHideMenuBar:true,title:'Set Sail Survive',icon:path.join(__dirname,'build','icon.png'),webPreferences:{backgroundThrottling:false}});
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname,'set-sail-survive.html'));
  w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});
}
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
