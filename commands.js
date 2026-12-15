import {Store} from "./storage.js";import {Tasks} from "./tasks.js";import {Memory} from "./memory.js";import {today} from "./utilities.js";
const registry=[
 {name:"help",keys:["help","commands","what can you do"],run:()=>"I can help with time, date, tasks, habits, notes, memory, focus mode, analytics, profile, status and daily briefing. Try: add a task to revise JavaScript, open my notes, or calculate 24 * 7."},
 {name:"time",keys:["time","what time"],run:()=>`The current time is ${new Date().toLocaleTimeString()}.`},
 {name:"date",keys:["date","today's date","what day"],run:()=>`Today is ${new Date().toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"})}.`},
 {name:"profile",keys:["profile","who am i"],run:()=>{const p=Store.get().profile;return `Profile\nName: ${p.name||"Not set"}\nStudy/work: ${p.occupation||"Not set"}\nInterests: ${p.interests||"Not set"}\nGoals: ${p.goals||"Not set"}`}},
 {name:"memory",keys:["memory","remember about me","what do you remember"],run:()=>{const m=Memory.context();return m.length?`Here is the context you've chosen to save:\n• ${m.join("\n• ")}`:"You haven't saved personal memories yet. You can tell me: Remember that I enjoy programming."}},
 {name:"tasks",keys:["tasks","show my tasks","list tasks"],run:()=>{const ts=Tasks.all();return ts.length?`Your tasks:\n${ts.slice(0,10).map(t=>`${t.completed?"[x]":"[ ]"} ${t.title}${t.due?` (due ${t.due})`:""}`).join("\n")}`:"You have no tasks yet."}},
 {name:"focus",keys:["focus","focus mode","start focus"],run:ctx=>{ctx.navigate("focus");return "Focus mode is open. Your default session is 25 minutes. Press Start Session when you're ready."}},
 {name:"notes",keys:["notes","open my notes","journal"],run:ctx=>{ctx.navigate("notes");return "Your notes and journal workspace is open."}},
 {name:"habits",keys:["habits","show my habits"],run:ctx=>{ctx.navigate("habits");const hs=Store.get().habits;return hs.length?`You're tracking ${hs.length} habit(s). Your habit centre is open.`:"No habits yet. Create one in the Habit Intelligence module."}},
 {name:"analytics",keys:["analytics","productivity","how productive"],run:ctx=>{ctx.navigate("analytics");return `Your analytics centre is open. Today's recorded productivity score is ${ctx.score()}/100.`}},
 {name:"dashboard",keys:["dashboard","home","overview"],run:ctx=>{ctx.navigate("dashboard");return "Returning to your command centre."}},
 {name:"status",keys:["status","system status"],run:()=>`BENARIX AI: ONLINE\nStorage: local browser storage\nTasks: ${Store.get().tasks.length}\nHabits: ${Store.get().habits.length}\nSaved memories: ${Store.get().memories.length}\nNetwork AI: not connected (offline mode).`},
 {name:"briefing",keys:["briefing","daily briefing","what should i do"],run:ctx=>ctx.briefing()},
 {name:"calculator",keys:["calculate","calculator"],run:ctx=>{ctx.navigate("assistant");return "I can calculate basic arithmetic. Try: calculate 24 * 7. Supported operators: +, -, *, /, parentheses."}},
 {name:"history",keys:["history","recent activity"],run:()=>{const a=Store.get().activity.slice(0,8);return a.length?a.map(x=>`• ${x.message}`).join("\n"):"No activity has been recorded yet."}}
];
function safeMath(expression){const tokens=expression.match(/\d+(?:\.\d+)?|[()+*/-]/g)||[];let i=0;function primary(){const t=tokens[i++];if(t==="("){const v=add();if(tokens[i++]!==")")throw Error();return v}if(t==="-")return -primary();if(t===undefined||!/^\d/.test(t))throw Error();return Number(t)}function mul(){let v=primary();while(tokens[i]==="*"||tokens[i]==="/"){const op=tokens[i++],n=primary();v=op==="*"?v*n:v/n}return v}function add(){let v=mul();while(tokens[i]==="+"||tokens[i]==="-"){const op=tokens[i++],n=mul();v=op==="+"?v+n:v-n}return v}const result=add();if(i!==tokens.length||!Number.isFinite(result))throw Error();return result}
export function processCommand(input,ctx){const q=input.trim().toLowerCase();if(!q)return {handled:true,text:"Tell me what you'd like to do."};
 const calc=q.match(/^(?:calculate\s+)?([\d\s.+*/()%\-]+)$/);if(calc&&/[+*/()%\-]/.test(calc[1])&&/\d/.test(calc[1])){try{const expr=calc[1];if(!/^[\d\s.+*/()%\-]+$/.test(expr))throw 0;const value=safeMath(expr);if(!Number.isFinite(value))throw 0;return {handled:true,text=`The result is ${value}.`}}catch{return {handled:true,text:"I couldn't evaluate that expression. Check the numbers and operators."}}}
 const remember=q.match(/^(?:please )?remember that (.+)$/i);if(remember){ctx.askMemory(remember[1]);return {handled:true,text:`Would you like me to save this memory: “${remember[1]}”? Confirm it in the memory panel or use the Save memory option.`}}
 const add=q.match(/^(?:add|create) (?:a )?task to (.+)$/i)||q.match(/^add task:?\s*(.+)$/i);if(add){Tasks.add(add[1]);ctx.refresh();return {handled:true,text:`Task added: ${add[1]}.`}}
 const matched=registry.find(c=>c.keys.some(k=>q===k||q.includes(k)));if(matched)return {handled:true,text:matched.run(ctx)};
 return {handled:false,text:""}
}
export const commandNames=()=>registry.map(c=>c.name);
