const KEY="benarix_ai_v1";
const defaults={profile:{name:"",occupation:"",interests:"",goals:"",learning:"",hours:""},memories:[],tasks:[],habits:[],notes:[],focusSessions:[],activity:[],chat:[],settings:{sound:true,ambient:false,volume:35,voice:false,theme:"cyan"},notifications:[]};
function clone(v){return JSON.parse(JSON.stringify(v))}
export const Store={
 get(){try{const raw=localStorage.getItem(KEY);if(!raw)return clone(defaults);const parsed=JSON.parse(raw);return {...clone(defaults),...parsed,profile:{...defaults.profile,...parsed.profile},settings:{...defaults.settings,...parsed.settings}}}catch(e){console.error("Storage read failed",e);return clone(defaults)}},
 save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){console.error("Storage write failed",e);return false}},
 update(mutator){const data=this.get();mutator(data);this.save(data);return data},
 reset(){localStorage.removeItem(KEY);return this.get()},
 export(){return JSON.stringify({app:"BENARIX AI",version:1,exportedAt:new Date().toISOString(),data:this.get()},null,2)},
 import(text){const parsed=JSON.parse(text);const data=parsed.data??parsed;if(!data||typeof data!=="object"||!Array.isArray(data.tasks)||!Array.isArray(data.habits)||!Array.isArray(data.notes)||!Array.isArray(data.memories))throw new Error("This file does not look like a valid BENARIX AI backup.");const safe={...clone(defaults),...data,profile:{...defaults.profile,...(data.profile||{})},settings:{...defaults.settings,...(data.settings||{})}};this.save(safe);return safe}
};
export function logActivity(message,type="system"){Store.update(d=>{d.activity.unshift({id:crypto.randomUUID?.()||String(Date.now()),message,type,at:new Date().toISOString()});d.activity=d.activity.slice(0,60)})}
export function addNotification(message){Store.update(d=>{d.notifications.unshift({id:Date.now()+Math.random(),message,at:new Date().toISOString(),read:false});d.notifications=d.notifications.slice(0,30)})}
