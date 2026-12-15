import {Store} from "./storage.js";import {toast} from "./utilities.js";
let recognition=null,active=false;
export const Voice={
 supported:!!(window.SpeechRecognition||window.webkitSpeechRecognition),
 init(onText,onState){const API=window.SpeechRecognition||window.webkitSpeechRecognition;if(!API)return null;recognition=new API();recognition.lang=navigator.language||"en-US";recognition.interimResults=false;recognition.maxAlternatives=1;recognition.onresult=e=>onText(e.results[0][0].transcript);recognition.onerror=e=>{active=false;onState(false);toast(`Voice input: ${e.error}`,"error")};recognition.onend=()=>{active=false;onState(false)};this.onState=onState;return recognition},
 start(){if(!recognition){toast("Speech recognition is not supported in this browser. Use text commands instead.","error");return}try{recognition.start();active=true;this.onState?.(true)}catch(e){toast("Voice input is already active or unavailable.","error")}},
 stop(){if(recognition&&active)recognition.stop();active=false;this.onState?.(false)},
 speak(text){const settings=Store.get().settings;if(!settings.voice||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=1;u.volume=.85;window.speechSynthesis.speak(u)},
 stopSpeaking(){if("speechSynthesis"in window)window.speechSynthesis.cancel()}
};
