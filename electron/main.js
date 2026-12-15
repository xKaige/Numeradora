const {app,BrowserWindow,Menu}=require('electron');
Menu.setApplicationMenu(null);
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:1360,height:900,title:'Numerador',autoHideMenuBar:true,webPreferences:{contextIsolation:true}});
  w.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());
