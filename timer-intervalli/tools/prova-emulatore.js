// Uso: node tools/prova-emulatore.js [persistenza]. "persistenza" riavvia l'emulatore senza reinstallare: il timer lasciato in corso deve riprendere al tempo giusto.
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const {package:pkg,versionName}=require(path.join(root,'src/manifest.json'));
const out=path.join(root,'../docs/screenshots/timer');
process.env.QEMU_AUDIO_DRV='none';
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
    const again=process.argv[2]==='persistenza';
    if(!again) await r.emulatorInstance.pushAndInstall(rpk,pkg);
    await sleep(3000);
    // startApp può dare 'Timeout' anche se l'app parte: fanno fede gli screenshot
    await r.emulatorInstance.startApp(pkg).catch(e=>console.log('startApp:',e));
    await sleep(8000);
    const g=r.getAgent(); await g.waitForReady(); fs.mkdirSync(out,{recursive:true});
    const shot=async n=>fs.writeFileSync(path.join(out,n),await g.getScreenshot());
    const tap=async(x,y,wait=800)=>{g.sendMouse({x,y,buttons:1}); await sleep(150); g.sendMouse({x,y,buttons:0}); await sleep(wait);};
    if(again){ await shot('8-riavvio.png'); await tap(320,384); await shot('8b-dopo-stop.png'); }
    else if(process.argv[2]==='ciclo'){
      // un ciclo intero senza pause
      await tap(342,74); await tap(240,384,1000); await sleep(33000); await shot('14-ciclo-fine.png');
      await tap(320,384,2000); await shot('15-ciclo-esci.png');
    } else {
      await shot('1-impostazioni.png');
      await tap(342,74); await shot('2-preset-prova.png');      // Prova: 10 s / 5 s / 2 cicli
      await tap(240,384,2000); await shot('3-lavoro.png');      // Avvia (con la scritta di fase)
      await tap(160,384,300); await shot('4-in-pausa.png');     // Pausa
      await sleep(4000); await shot('5-in-pausa-4s-dopo.png');
      await tap(160,384,9000); await shot('6-pausa-ciclo.png'); // Riprendi
      // la scritta di cambio fase resta 5 s
      await sleep(16000); await shot('7-fine.png');
      await tap(320,384); await shot('7b-dopo-esci.png');       // Esci
      await tap(240,384,2000); await tap(320,384); await shot('7c-dopo-stop.png');
      await tap(138,74); await tap(240,384,2000); await shot('7d-25min-avviato.png'); // resta in corso per il giro "persistenza"
    }
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd(avd).catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
