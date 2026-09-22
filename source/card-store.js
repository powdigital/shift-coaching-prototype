/* Dashboard layout is per-client. Imported files are held in a local IndexedDB database. */
(function(){
 const key='shift.cards.v1';let data={};try{data=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 function get(client){if(!data||typeof data!=='object'||Array.isArray(data))data={};if(!data[client]||!Array.isArray(data[client].order)||!Array.isArray(data[client].imports)||!Array.isArray(data[client].connections))data[client]={order:[...ShiftCardData.defaultIds],range:'30d',connections:[],imports:[]};if(!data[client].headlineVersion){data[client].order=['headline','vo2',...data[client].order.filter(id=>!['headline','vo2'].includes(id))];data[client].headlineVersion=1;save()}if(data[client].order[0]!=='headline'){data[client].order=['headline',...data[client].order.filter(id=>id!=='headline')];save()}return data[client];}
 function save(){for(const c of Object.values(data))if(Array.isArray(c?.order))c.order=['headline',...c.order.filter(id=>id!=='headline')];try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){return false}}
 function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('shift-coaching-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
 async function put(file,id,client){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('files','readwrite');t.objectStore('files').put({id,client,file,name:file.name});t.oncomplete=()=>{d.close();resolve()};t.onerror=()=>{d.close();reject(t.error)}})}
 async function read(id){const d=await db();return new Promise((resolve,reject)=>{const r=d.transaction('files').objectStore('files').get(id);r.onsuccess=()=>{d.close();resolve(r.result)};r.onerror=()=>reject(r.error)})}
 window.ShiftCardStore={get,save,put,read};
})();
