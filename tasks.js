import {Store,logActivity} from "./storage.js";import {uid,today} from "./utilities.js";
export const Tasks={
 add(title,priority="normal",due=""){const t=title.trim();if(!t)throw new Error("Enter a task name.");const d=Store.get();d.tasks.unshift({id:uid(),title:t,priority,due,completed:false,createdAt:new Date().toISOString(),completedAt:null});Store.save(d);logActivity(`Added task: ${t}`,"task");return d.tasks[0]},
 toggle(id){Store.update(d=>{const t=d.tasks.find(x=>x.id===id);if(t){t.completed=!t.completed;t.completedAt=t.completed?new Date().toISOString():null}});logActivity("Updated task status","task")},
 remove(id){Store.update(d=>{d.tasks=d.tasks.filter(t=>t.id!==id)});logActivity("Deleted a task","task")},
 edit(id,title){Store.update(d=>{const t=d.tasks.find(x=>x.id===id);if(t)t.title=title.trim()})},
 all(){return Store.get().tasks},
 todayStats(){const all=this.all(),done=all.filter(t=>t.completed&&(t.completedAt||"").slice(0,10)===today());return {done:done.length,total:all.length}}
};
