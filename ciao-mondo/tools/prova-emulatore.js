// Avvia l'AVD "s5", installa l'.rpk debug, fotografa, tocca il pulsante, fotografa. Uso: vedi docs/setup.md
const {execSync}=require('child_process');
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const {package:pkg,versionName}=require(path.join(root,'src/manifest.json'));
const out=path.join(root,'../docs/screenshots');
process.env.QEMU_AUDIO_DRV='none'; // l'emulatore non deve aprire il microfono vero del computer
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
process.env.PATH=path.join(root,'node_modules/@aiot-toolkit/emulator/node_modules/@miwt/adb/bin/linux')+':'+process.env.PATH;
(async()=>{
  const m=new VvdManager({sdkHome:path.join(os.homedir(),'.vela/sdk')});
  const rpk=path.join(root,'dist',fs.readdirSync(path.join(root,'dist')).find(f=>f.endsWith('.debug.'+versionName+'.rpk')));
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
    const tap=async y=>{g.sendMouse({x:240,y,buttons:1}); await sleep(150); g.sendMouse({x:240,y,buttons:0}); await sleep(3000);};
    await tap(209); await shot('2-dopo-tocco.png');
    await tap(299); await sleep(3000); await shot('3-sonda.png');
    for(const n of ['4-sonda-giu.png','5-sonda-giu.png','6-sonda-fondo.png']){
      // trascina verso l'alto per scorrere la lista
      for(let y=400;y>=100;y-=30){g.sendMouse({x:240,y,buttons:1}); await sleep(30);}
      await sleep(300); g.sendMouse({x:240,y:100,buttons:0}); await sleep(1500);
      await shot(n);
    }
    // sull'immagine senza miwear il gesto "indietro" non va: si riavvia l'app
    execSync('adb -s emulator-5554 shell am stop '+pkg); await sleep(2000);
    await r.emulatorInstance.startApp(pkg).catch(e=>console.log('startApp:',e)); await sleep(8000);
    await tap(379); await shot('7-audio.png');
    await tap(250); await sleep(5000); await shot('8-audio-registrato.png');
    await tap(350); await shot('9-audio-riascolto.png');
    await sleep(5000); await shot('10-audio-fine.png');
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd('s5').catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
