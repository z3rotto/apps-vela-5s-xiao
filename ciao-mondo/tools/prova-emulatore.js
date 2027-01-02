// Uso: node tools/prova-emulatore.js [audio]. Avvia l'AVD "velaprova480", installa l'.rpk debug, fotografa, tocca il pulsante, fotografa. Uso: vedi docs/setup.md
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const {package:pkg,versionName}=require(path.join(root,'src/manifest.json'));
const out=path.join(root,'../docs/screenshots');
process.env.QEMU_AUDIO_DRV='none'; // l'emulatore non deve aprire il microfono vero del computer
// nome unico: se lo spegnimento fallisce il toolkit fa kill -9 su ogni processo che lo contiene nella riga di comando
const avd='velaprova480';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
process.env.PATH=path.join(root,'node_modules/@aiot-toolkit/emulator/node_modules/@miwt/adb/bin/linux')+':'+process.env.PATH;
(async()=>{
  const m=new VvdManager({sdkHome:path.join(os.homedir(),'.vela/sdk')});
  const rpk=path.join(root,'dist',fs.readdirSync(path.join(root,'dist')).find(f=>f.endsWith('.debug.'+versionName+'.rpk')));
  const r=await m.startVvd({vvdName:avd,qtHideWindow:true,grpcPort:8554}); // niente serialPort: il toolkit 2.0.5 genera '-port' senza valore
  try{
    await sleep(8000);
    await r.emulatorInstance.pushAndInstall(rpk,pkg);
    await sleep(3000);
    // startApp può dare 'Timeout' anche se l'app parte: fanno fede gli screenshot
    await r.emulatorInstance.startApp(pkg).catch(e=>console.log('startApp:',e));
    await sleep(8000);
    const g=r.getAgent(); await g.waitForReady(); fs.mkdirSync(out,{recursive:true});
    const shot=async n=>fs.writeFileSync(path.join(out,n),await g.getScreenshot());
    const tap=async y=>{g.sendMouse({x:240,y,buttons:1}); await sleep(150); g.sendMouse({x:240,y,buttons:0}); await sleep(3000);};
    // due giri separati: riavviare l'app a metà ha mandato l'emulatore in segfault
    if(process.argv[2]==='audio'){
      await tap(379); await shot('7-audio.png');
      await tap(250); await sleep(5000); await shot('8-audio-registrato.png');
      await tap(350); await shot('9-audio-riascolto.png');
      await sleep(5000); await shot('10-audio-fine.png');
    } else {
    await shot('1-avvio.png');
    await tap(209); await shot('2-dopo-tocco.png');
    await tap(299); await sleep(3000); await shot('3-sonda.png');
    for(const n of ['4-sonda-giu.png','5-sonda-giu.png','6-sonda-fondo.png']){
      // trascina verso l'alto per scorrere la lista
      for(let y=400;y>=100;y-=30){g.sendMouse({x:240,y,buttons:1}); await sleep(30);}
      await sleep(300); g.sendMouse({x:240,y:100,buttons:0}); await sleep(1500);
      await shot(n);
    }
    }
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd(avd).catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
