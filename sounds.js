let ctx=null,ambientOsc=null,ambientGain=null;
export const Sound={
 enabled:true,volume:.35,
 init(){this.enabled=true},
 tone(freq=600,duration=.07,type="sine"){if(!this.enabled)return;try{ctx??=new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(this.volume*.12,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+duration)}catch(e){/* Audio is optional */}},
 click(){this.tone(520,.035)},success(){this.tone(660,.08);setTimeout(()=>this.tone(880,.1),80)},error(){this.tone(180,.16,"triangle")},message(){this.tone(740,.06)},startup(){this.tone(330,.12);setTimeout(()=>this.tone(495,.12),120);setTimeout(()=>this.tone(660,.18),250)},
 ambient(on){if(!on){if(ambientOsc){ambientOsc.stop();ambientOsc=null}return}try{ctx??=new(window.AudioContext||window.webkitAudioContext)();ambientOsc=ctx.createOscillator();ambientGain=ctx.createGain();ambientOsc.type="sine";ambientOsc.frequency.value=55;ambientGain.gain.value=this.volume*.008;ambientOsc.connect(ambientGain);ambientGain.connect(ctx.destination);ambientOsc.start()}catch(e){}}
};
