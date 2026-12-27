// Avvia l'AVD "s5", installa l'.rpk debug, fotografa, tocca il pulsante, fotografa. Uso: vedi docs/setup.md
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const pkg=require(path.join(root,'src/manifest.json')).package;
const out=path.join(root,'../docs/screenshots');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
process.env.PATH=path.join(root,'node_modules/@aiot-toolkit/emulator/node_modules/@miwt/adb/bin/linux')+':'+process.env.PATH;
(async()=>{
  const m=new VvdManager({sdkHome:path.join(os.homedir(),'.vela/sdk')});
  const rpk=path.join(root,'dist',fs.readdirSync(path.join(root,'dist')).find(f=>f.endsWith('.debug.1.0.0.rpk')));
  const r=await m.startVvd({vvdName:'s5',qtHideWindow:true,grpcPort:8554}); // niente serialPort: il toolkit 2.0.5 genera '-port' senza valore
  try{
    await sleep(8000);
    await r.emulatorInstance.pushAndInstall(rpk,pkg);
    await sleep(3000);
    // startApp può dare 'Timeout' anche se l'app parte: fanno fede gli screenshot
    await r.emulatorInstance.startApp(pkg).catch(e=>console.log('startApp:',e));
    await sleep(8000);
    const g=r.getAgent(); await g.waitForReady(); fs.mkdirSync(out,{recursive:true});
    const shot=async n=>fs.writeFileSync(path.join(out,n),await g.getScreenshot());
    await shot('1-avvio.png');
    g.sendMouse({x:240,y:290,buttons:1}); await sleep(150); g.sendMouse({x:240,y:290,buttons:0});
    await sleep(3000);
    await shot('2-dopo-tocco.png');
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd('s5').catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
