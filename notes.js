import {Store,logActivity} from "./storage.js";import {uid} from "./utilities.js";
export const Notes={
 all(){return Store.get().notes},
 save(note){const d=Store.get();if(note.id){const i=d.notes.findIndex(n=>n.id===note.id);if(i>=0)d.notes[i]={...d.notes[i],...note,updatedAt:new Date().toISOString()}}else{note={...note,id:uid(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};d.notes.unshift(note);logActivity("Created a note","note")}Store.save(d);return note},
 remove(id){Store.update(d=>{d.notes=d.notes.filter(n=>n.id!==id)});logActivity("Deleted a note","note")},
 pin(id){Store.update(d=>{const n=d.notes.find(x=>x.id===id);if(n)n.pinned=!n.pinned})}
};
