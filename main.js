const {app,BrowserWindow,Menu}=require('electron');
const path=require('path'),fs=require('fs');
const soft=process.argv.includes('--software')||process.env.SSS_SOFTWARE==='1';
app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('disable-gpu-sandbox');
app.commandLine.appendSwitch('ozone-platform','x11');
if(soft){app.disableHardwareAcceleration();app.commandLine.appendSwitch('use-gl','angle');app.commandLine.appendSwitch('use-angle','swiftshader');app.commandLine.appendSwitch('enable-unsafe-swiftshader')}
let logf=null;
function log(m){try{logf=logf||path.join(app.getPath('userData'),'log.txt');fs.appendFileSync(logf,new Date().toISOString()+' '+m+'\n')}catch(e){}}
function restartSoft(why){log('restart in software mode: '+why);if(soft)return;app.relaunch({args:process.argv.slice(1).concat('--software')});app.exit(0)}
function create(){
  const w=new BrowserWindow({width:1280,height:720,backgroundColor:'#0a1a2c',autoHideMenuBar:true,title:'Set Sail Survive',icon:path.join(__dirname,'build','icon.png'),webPreferences:{backgroundThrottling:false}});
  Menu.setApplicationMenu(null);
  const wc=w.webContents;
  wc.on('console-message',(e,l,m)=>{if(l>=2)log('console: '+m.slice(0,300))});
  wc.on('did-fail-load',(e,c,d)=>log('load fail '+c+' '+d));
  wc.on('render-process-gone',(e,d)=>restartSoft('renderer gone '+d.reason));
  wc.on('before-input-event',(e,i)=>{if(i.type!=='keyDown')return;if(i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}if(i.key==='F12'){wc.toggleDevTools();e.preventDefault()}});
  w.loadFile(path.join(__dirname,'set-sail-survive.html'));
  // if the game has not come up (e.g. WebGL failed on this GPU), retry with software rendering
  setTimeout(async()=>{try{const ok=await Promise.race([wc.executeJavaScript('window.__ready===true'),new Promise(r=>setTimeout(()=>r(false),5000))]);if(!ok)restartSoft('game not ready after 40s')}catch(e){restartSoft('probe failed '+e)}},40000);
}
app.on('child-process-gone',(e,d)=>{if(d.type==='GPU')restartSoft('GPU process '+d.reason)});
app.whenReady().then(()=>{log('start soft='+soft);create()});
app.on('window-all-closed',()=>app.quit());
