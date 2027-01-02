// Uso: node tools/prova-emulatore.js. Apre ogni pagina, preme Prova, fotografa, torna indietro; poi il riepilogo.
const os=require('os'),path=require('path'),fs=require('fs');
const root=path.join(__dirname,'..');
const {VvdManager}=require(path.join(root,'node_modules/@aiot-toolkit/emulator'));
const {package:pkg,versionName}=require(path.join(root,'src/manifest.json'));
const out=path.join(root,'../docs/screenshots/banco');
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
    await r.emulatorInstance.pushAndInstall(rpk,pkg);
    await sleep(3000);
    // startApp può dare 'Timeout' anche se l'app parte: fanno fede gli screenshot
    await r.emulatorInstance.startApp(pkg).catch(e=>console.log('startApp:',e));
    await sleep(8000);
    const g=r.getAgent(); await g.waitForReady(); fs.mkdirSync(out,{recursive:true});
    const shot=async n=>fs.writeFileSync(path.join(out,n),await g.getScreenshot());
    const tap=async(x,y,wait=800)=>{g.sendMouse({x,y,buttons:1}); await sleep(150); g.sendMouse({x,y,buttons:0}); await sleep(wait);};
    const names=["vibrazione","schermo","storage","file","qr","bussola","pressione","gps","rete","telefono","ble"];
    const at=i=>[i%2?320:160,83+64*Math.floor(i/2)];
    await shot('0-elenco.png');
    for(let i=0;i<names.length;i++){
      await tap(...at(i),2000);
      await tap(240,370,names[i]==='rete'?65000:['gps','ble','telefono','bussola'].includes(names[i])?13000:6000); // Prova
      await shot((i+1)+'-'+names[i]+'.png');
      if(names[i]==='vibrazione'){ await tap(180,304); await shot('1b-risposta-si.png'); }
      await tap(240,433,2000); // Indietro
    }
    await tap(...at(11),2000); await shot('12-riepilogo.png');
    for(let k=0;k<8;k++){ for(let y=400;y>=100;y-=30){g.sendMouse({x:240,y,buttons:1}); await sleep(30);} await sleep(300); g.sendMouse({x:240,y:100,buttons:0}); await sleep(1000); }
    await shot('13-riepilogo-fondo.png');
    console.log('SCREENSHOT OK');
  } finally { await m.stopVvd(avd).catch(e=>console.error(e)); }
  process.exit(0);
})().catch(e=>{console.error('FALLITO',e);process.exit(1)});
