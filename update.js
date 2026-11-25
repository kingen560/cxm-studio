const message=document.querySelector('#update-message'),retry=document.querySelector('#retry-update'),open=document.querySelector('#open-updated');
async function update(){
 retry.hidden=true;open.hidden=true;message.textContent='Downloading the latest app files…';
 try{
  if(!('serviceWorker' in navigator))throw Error('This browser does not support offline updates. Open the app online in a supported browser.');
  const registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  await registration.update();
  // install caches the complete shell before activation. No user storage is touched.
  await Promise.race([new Promise((resolve,reject)=>{
   function watch(){const worker=registration.installing||registration.waiting||registration.active;if(!worker){reject(Error('No app update was found.'));return;}if(worker.state==='activated'){resolve();return;}worker.addEventListener('statechange',()=>{if(worker.state==='activated')resolve();if(worker.state==='redundant')reject(Error('The download did not finish. Please retry online.'));});}
   watch();
  }),new Promise((_,reject)=>setTimeout(()=>reject(Error('The update is taking too long. Please retry online.')),45000))]);
  message.textContent='The app files are ready. Open the English app below. Your progress has been preserved.';open.hidden=false;
 }catch(error){message.textContent=error.message;retry.hidden=false;}
}
retry.addEventListener('click',update);update();
