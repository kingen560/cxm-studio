import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
test('Update activates only after complete shell caching and preserves user storage',async()=>{
 const source=await readFile(new URL('../sw.js',import.meta.url),'utf8');const handlers={},events=[];
 const context={self:{addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>events.push('activate'),clients:{claim:async()=>events.push('claim')}},caches:{open:async()=>({addAll:async files=>{assert.ok(files.includes('./flashcards.js'));events.push('cached');}}),keys:async()=>['cxm-studio-shell-v3','unrelated-cache'],delete:async k=>events.push(k)}};
 vm.runInNewContext(source,context);let done;handlers.install({waitUntil:p=>done=p});await done;assert.deepEqual(events,['cached','activate']);handlers.activate({waitUntil:p=>done=p});await done;assert.ok(events.includes('cxm-studio-shell-v3'));assert.ok(!events.includes('unrelated-cache'));assert.ok(!source.includes('indexedDB.deleteDatabase'));
});
