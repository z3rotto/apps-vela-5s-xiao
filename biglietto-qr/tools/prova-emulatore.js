// Uso: node tools/prova-emulatore.js [persistenza]. Inserisce dati finti con la tastiera e fotografa il QR.
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const {package:pkg,versionName}=require(path.join(root,'src/manifest.json'));
const out=path.join(root,'../docs/screenshots/biglietto');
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
    const hold=async()=>{for(let i=0;i<40;i++){g.sendMouse({x:240,y:240,buttons:1}); await sleep(50);} g.sendMouse({x:240,y:240,buttons:0}); await sleep(2500);};
    const sets=['abcdefghijklmnopqrstuvwxyz.@','0123456789+-_./:@&()#,;!?=%*',"àèéìòùçäöüñß'’.-"];
    let set=0;
    const fn=async i=>tap(118+60*i,390,500);            // 0 altro set, 1 Aa, 2 spazio, 3 canc, 4 OK
    const typeText=async text=>{ for(const ch of text){ if(ch===' '){await fn(2);continue;}
      const low=ch.toLowerCase(); const target=sets[set].includes(low)?set:sets.findIndex(s=>s.includes(low));
      while(set!==target){await fn(0); set=(set+1)%3;}
      const i=sets[set].indexOf(low); await tap(83+52*(i%7),144+60*Math.floor(i/7),350); } };
    // i dati restano anche reinstallando: prima si svuota il campo, poi si riapre
    const clear=async n=>{ await tap(240,95+72*n,1000); for(let k=0;k<62;k++) await tap(298,390,60); await fn(4); await sleep(600); };
    const field=async(n,text,start)=>{ await clear(n); await tap(240,95+72*n,1200); set=start; await typeText(text); await shot('tastiera-'+n+'.png'); await fn(4); await sleep(800); };
    if(again){ await shot('5-riavvio.png'); await hold(); await shot('6-tocco-lungo-sul-qr.png'); }
    else {
      await shot('1-vuoto.png');
      await hold(); await shot('2-modifica.png');
      await field(0,'nicolò prova',0);     // la prima lettera esce maiuscola da sola
      await field(1,'+390600000',1);
      await field(2,'prova@esempio.it',0);
      await clear(3); await shot('3-campi.png');
      await tap(240,397,3000); await shot('4-qr.png');
    }
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd(avd).catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
