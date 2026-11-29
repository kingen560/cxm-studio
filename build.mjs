import {mkdir,cp,rm,writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const dist=new URL('./dist/',root);
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const file of ['index.html','update.html','update.js','style.css','app.js','data.js','practice-bank.js','choice.js','choice-bank.js','engine.js','flashcards.js','storage.js','ai-adapter.js','sw.js','manifest.webmanifest','assets'])await cp(new URL(file,root),new URL(file,dist),{recursive:true});
await writeFile(new URL('.nojekyll',dist),'');
console.log('dist ready: app only. Course PDFs, personal progress, tests and documentation are excluded.');
