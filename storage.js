export function createRepository(DB='cxm-studio-v1'){let db;
async function openDB(){return db ||= await new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{r.result.createObjectStore('state');r.result.createObjectStore('files');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function readState(){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction('state').objectStore('state').get('main');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function writeState(state){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite'),store=tx.objectStore('state');let conflict=false;const r=store.get('main');r.onsuccess=()=>{if(r.result&&r.result.revision!==state.revision){conflict=true;tx.abort();return;}store.put({...state,revision:state.revision+1},'main');};tx.oncomplete=()=>resolve(state.revision+1);tx.onabort=()=>reject(Error(conflict?'En annen fane har endret progresjonen. Eksporter det du har her, og last siden på nytt.':'Lagringen feilet. Eksporter progresjonen nå.'));tx.onerror=()=>reject(tx.error);});}
async function putFile(id,blob){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put(blob,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
async function getFile(id){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction('files').objectStore('files').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}

return {openDB,readState,writeState,putFile,getFile};
}
export const {openDB,readState,writeState,putFile,getFile}=createRepository();
