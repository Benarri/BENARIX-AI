import {Store,logActivity} from "./storage.js";import {uid,today} from "./utilities.js";
const dates=(h)=>h.checkins||[];
export const Habits={
 add(name,frequency="daily",target=1){if(!name.trim())throw new Error("Enter a habit name.");const d=Store.get();d.habits.unshift({id:uid(),name:name.trim(),frequency,target:Number(target)||1,checkins:[],createdAt:new Date().toISOString()});Store.save(d);logActivity(`Created habit: ${name}`,"habit")},
 toggle(id){Store.update(d=>{const h=d.habits.find(x=>x.id===id);if(!h)return;const day=today();h.checkins??=[];h.checkins=h.checkins.includes(day)?h.checkins.filter(x=>x!==day):[...h.checkins,day]});logActivity("Recorded a habit check-in","habit")},
 remove(id){Store.update(d=>{d.habits=d.habits.filter(h=>h.id!==id)});logActivity("Deleted a habit","habit")},
 all(){return Store.get().habits},
 streak(h){let n=0,dt=new Date();while(true){const key=dt.toISOString().slice(0,10);if(dates(h).includes(key)){n++;dt.setDate(dt.getDate()-1)}else if(n===0){dt.setDate(dt.getDate()-1);const prev=dt.toISOString().slice(0,10);if(dates(h).includes(prev)){n++;dt.setDate(dt.getDate()-1);continue}break}else break}return n},
 stats(){const hs=this.all(),day=today(),done=hs.filter(h=>dates(h).includes(day)).length;let weekDone=0,weekPossible=0;hs.forEach(h=>{for(let i=0;i<7;i++){const dt=new Date();dt.setDate(dt.getDate()-i);weekPossible++;if(dates(h).includes(dt.toISOString().slice(0,10)))weekDone++}});return {done,total:hs.length,weekly:weekPossible?Math.round(weekDone/weekPossible*100):0,best:Math.max(0,...hs.map(h=>this.streak(h)))}}
};
