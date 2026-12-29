const KEY='moran4pc-state-v1';
export const state={places:[],posts:[],events:[],stamps:{},visits:[],claims:{},pos:null};
try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch{}
export function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export const uid=()=>crypto.randomUUID();
let db;
function open(){return db||=new Promise((resolve,reject)=>{const r=indexedDB.open('moran4pc-media-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('media');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
export async function mediaPut(blob){const key=uid(),d=await open();return new Promise((ok,no)=>{const t=d.transaction('media','readwrite');t.objectStore('media').put(blob,key);t.oncomplete=()=>ok(key);t.onerror=()=>no(t.error);});}
export async function mediaGet(key){const d=await open();return new Promise((ok,no)=>{const r=d.transaction('media').objectStore('media').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
