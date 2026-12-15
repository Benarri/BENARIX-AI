import {Store} from "./storage.js";import {commandNames} from "./commands.js";import {today} from "./utilities.js";
export function terminalExecute(raw,ctx){const input=raw.trim(),parts=input.toLowerCase().split(/\s+/),cmd=parts[0];if(!cmd)return {text:""};const data=Store.get();const map={
 help:()=>`AVAILABLE COMMANDS\\n${["help","about","profile","time","date","status","dashboard","habits","tasks","notes","memory","analytics","focus","calculator","briefing","history","clear","theme","sound on","sound off","export","logout"].map(x=>"  "+x).join("\\n")}\\n\\nThis is an application shell, not an operating-system terminal.`,
 about:()=>"BENARIX AI v1.0 — Personal Intelligence System. Built with HTML, CSS and vanilla JavaScript.",
 profile:()=>`NAME: ${data.profile.name||"NOT SET"}\\nROLE: ${data.profile.occupation||"NOT SET"}\\nGOALS: ${data.profile.goals||"NOT SET"}`,
 time:()=>new Date().toLocaleTimeString(),date:()=>new Date().toLocaleDateString(undefined,{dateStyle:"full"}),
 status:()=>`CORE: ONLINE\\nLOCAL STORAGE: ${typeof localStorage!=="undefined"?"AVAILABLE":"UNAVAILABLE"}\\nTASK RECORDS: ${data.tasks.length}\\nHABITS: ${data.habits.length}\\nMEMORIES: ${data.memories.length}\\nNETWORK AI: DISCONNECTED (EXPECTED OFFLINE MODE)\\nCPU / RAM: NOT EXPOSED BY BROWSER`,
 dashboard:()=>{ctx.navigate("dashboard");return "Dashboard opened."},
 habits:()=>{ctx.navigate("habits");return `${data.habits.length} habit record(s). Habit centre opened.`},
 tasks:()=>{ctx.navigate("tasks");return `${data.tasks.filter(t=>!t.completed).length} active task(s). Task centre opened.`},
 notes:()=>{ctx.navigate("notes");return "Notes workspace opened."},
 memory:()=>{ctx.navigate("memory");return `${data.memories.length} saved memory item(s). Memory centre opened.`},
 analytics:()=>{ctx.navigate("analytics");return "Analytics centre opened."},
 focus:()=>{ctx.navigate("focus");return "Focus mode opened. Start the timer when ready."},
 calculator:()=> "Use the assistant and type: calculate 15 * 8",
 briefing:()=>ctx.briefing().join("\\n"),
 history:()=>data.activity.slice(0,10).map(x=>x.message).join("\\n")||"No activity recorded.",
 clear:()=>{ctx.clear();return ""},
 "sound":()=>{const on=parts[1]==="on";ctx.sound(on);return `Interface sounds ${on?"enabled":"disabled"}.`},
 theme:()=>{const theme=parts[1];if(!["cyan","gold","green"].includes(theme))return "Usage: theme cyan | theme gold | theme green";ctx.theme(theme);return `Theme changed to ${theme}.`},
 export:()=>{ctx.export();return "A JSON backup download has been prepared."},
 logout:()=> "There is no account session to log out of. Your local data remains on this device."
 };if(!map[cmd])return {text:`Command not found: ${cmd}. Type “help” to list supported commands.`,error:true};return {text:map[cmd](),error:false}}
