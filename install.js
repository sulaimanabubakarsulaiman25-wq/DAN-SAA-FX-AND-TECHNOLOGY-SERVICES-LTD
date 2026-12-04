'use strict';
let installPrompt;
const install=document.getElementById('installApp'),note=document.getElementById('installNote');
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)install.hidden=true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
addEventListener('appinstalled',()=>{install.hidden=true;note.textContent='Dan Sa’a FX was added to your device.';});
install.onclick=async()=>{if(installPrompt){const p=installPrompt;installPrompt=null;try{await p.prompt();return;}catch{}}note.textContent='In Chrome, open the browser menu and choose “Install app” or “Add to Home screen” if available.';note.scrollIntoView({block:'nearest'});};
if('serviceWorker' in navigator && location.protocol==='https:')navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
