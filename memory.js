import {Store,logActivity} from "./storage.js";import {uid} from "./utilities.js";
export const Memory={
 add(text,category="general"){const clean=text.trim();if(!clean)throw new Error("Memory cannot be empty.");const d=Store.get();const duplicate=d.memories.some(m=>m.text.toLowerCase()===clean.toLowerCase());if(duplicate)return null;d.memories.unshift({id:uid(),text:clean,category,createdAt:new Date().toISOString()});Store.save(d);logActivity("Saved a personal memory","memory");return d.memories[0]},
 remove(id){Store.update(d=>{d.memories=d.memories.filter(m=>m.id!==id)});logActivity("Deleted a personal memory","memory")},
 search(q=""){return Store.get().memories.filter(m=>`${m.text} ${m.category}`.toLowerCase().includes(q.toLowerCase()))},
 context(){const d=Store.get();const p=d.profile;return [p.name&&`Preferred name: ${p.name}`,p.occupation&&`Study/work: ${p.occupation}`,p.interests&&`Interests: ${p.interests}`,p.goals&&`Goals: ${p.goals}`,p.learning&&`Learning preference: ${p.learning}`,p.hours&&`Working hours: ${p.hours}`,...d.memories.slice(0,15).map(m=>m.text)].filter(Boolean)}
};
