import {createTimeline,createNoise2D} from "./vendor/motion.js";
export const id="dread-entry";
export const styles={boss:"Éclipse écarlate",monster:"Brume spectrale",storm:"Orage",inferno:"Ascension infernale",void:"Faille du néant",frost:"Givre",titan:"Chute du titan",dawn:"Aube céleste"};
export const music={sky:"Terreur des cieux",dive:"En piqué",maw:"Gueule des abysses",king:"Roi des sommets"};
export const presets={
 "Le Veilleur":{mode:"monster",sound:"king",kind:"boss",motion:"float",fx:"sigil",accent:"#ffd17c",fire:"#146967",impact:2.2,zoom:100,power:65,seconds:10},
 "Traversée de l’orage":{mode:"storm",sound:"dive",motion:"dive",fx:"warp",accent:"#d5eeff",fire:"#27386a",impact:2.2,zoom:105,power:68,seconds:10},
 "Éveil des cendres":{mode:"inferno",sound:"maw",motion:"surge",fx:"haze",accent:"#ffbe76",fire:"#87231c",impact:2.2,zoom:112,power:82,seconds:10},
 "Couronne de glace":{mode:"frost",sound:"frost",motion:"slit",fx:"sigil",accent:"#ade4fe",fire:"#26487a",impact:0.8,zoom:98,power:50,seconds:7}
};
export const clamp=(n,min,max,fallback)=>n==null||n===""||!Number.isFinite(+n)?fallback:Math.min(max,Math.max(min,+n));
const color=(s,base)=>/^#[a-f0-9]{6}$/i.test(s)?s:base;
const string=(s,n)=>typeof s==="string"?s.slice(0,n):"";
const one=(m,k,def)=>Object.hasOwn(m,k)?k:def;
export function normalize(p={}){
 const mode=one(styles,p.mode,"boss");
 const sound=one({...music,...styles,auto:1,silent:1},p.sound,"auto");
 const audio=string(p.audio,1500).trim();
 const hunt=Object.hasOwn(music,sound)&&!audio;
 const seconds=clamp(p.seconds,hunt?10:3,60,10);
 return {kind:p.kind==="monster"||(!p.kind&&mode==="monster")?"monster":"boss",name:string(p.name,55),title:string(p.title,90),
  art:string(p.art,1500).trim(),mode,sound,audio,seconds,
  motion:one({native:1,float:1,slit:1,surge:1,dive:1,still:1},p.motion,"native"),
  fx:one({none:1,haze:1,sigil:1,warp:1},p.fx,"none"),
  custom:p.custom===true||p.custom==="on",accent:color(p.accent,"#ffce8a"),fire:color(p.fire,"#872337"),
  impact:clamp(p.impact,.2,seconds-1.5,hunt?2.2:.75),power:clamp(p.power,0,100,65),zoom:clamp(p.zoom,45,155,100),
  overlay:string(p.overlay,1500).trim(),layer:p.layer==="front"?"front":"back",
  opacity:clamp(p.opacity,0,100,75),offset:clamp(p.offset,0,seconds-.25,0)};
}
// Only the optional local demo registers user-selected files in this map.
export const localMedia=new Map();
export function route(file){
 if(localMedia.has(file))return localMedia.get(file);
 if(!file)return "";
 if(/^https?:\/\//i.test(file))return file;
 if(/^[a-z][\w+.-]*:|^[/\\]{2}|[\x00-\x1f\\]/i.test(file))return "";
 return file.startsWith("/")?file:foundry.utils.getRoute(file);
}
// A seeded field allows the GM to scrub backwards and players to see the same pattern.
function field(canvas,p,accent){
 const g=canvas.getContext("2d");
 if(!g)return ()=>{};
 let seed=71931;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const noise=createNoise2D(rand),tau=Math.PI*2;
 const pts=Array.from({length:Math.round(p.power*1.9)},()=>[rand()*tau,rand(),rand(),rand()]);
 const w=canvas.width=1280,h=canvas.height=720;
 return time=>{
  g.clearRect(0,0,w,h);
  const t=time/1000,beat=t-p.impact,shock=beat<0?0:Math.exp(-3*beat);
  g.save();g.translate(w*.5,h*.409);g.strokeStyle=g.fillStyle=accent;
  if(p.fx==="sigil"){
   g.save();g.rotate(t*.1);g.lineWidth=1.5;
   const unfold=Math.min(1,Math.max(0,(beat+1.6)/1.7));
   for(let j=0;j<4;j++){
    g.globalAlpha=[.42,.8,.48,.25][j]*unfold;
    g.beginPath();g.arc(0,0,[212,242,250,288][j]+shock*40,-Math.PI/2,tau*unfold-Math.PI/2);g.stroke();
   }
   for(let a=0;a<96;a++){
    g.rotate(tau/96);
    if(a/96>unfold)continue;
    g.globalAlpha=a%4?.45:.96;g.fillRect(-.8,250,1.6,a%4?6:14);
    if(a%8===0){
     g.beginPath();g.moveTo(0,261);g.lineTo(8,276);g.lineTo(0,300);g.lineTo(-8,276);g.closePath();g.stroke();
     g.fillRect(-2,274,4,6);
    }
   }
   g.restore();
  }
  if(p.fx==="haze"){
   g.globalCompositeOperation="lighter";
   for(let l=0;l<18;l++){
    g.globalAlpha=.025+p.power*.0004;
    g.beginPath();
    for(let x=-660;x<=660;x+=10){
     const y=noise(x/310+t*.21,l*.028+t*.12)*135+noise(x/170,l*.03-t*.24)*62+55+l*6;
     g.lineTo(x,y);
    }
    g.lineWidth=l*.35+1;g.stroke();
   }
  }
  for(const [a,b,c,d] of pts){
   const depth=(b+t*(.08+.24*c))%1;
   const r=p.fx==="warp"?60+depth**2*800+shock*120:180+500*b+shock*88;
   const angle=a+(p.fx==="warp"?0:t*(.025+c*.07));
   const x=Math.cos(angle)*r,y=p.fx==="haze"?320-depth*660:Math.sin(angle)*r;
   g.globalAlpha=(.2+d*.7)*Math.sin(depth*Math.PI);
   if(p.fx==="warp"){
    g.lineWidth=1+c;g.beginPath();g.moveTo(x,y);
    g.lineTo(x*(1.04+.1*c+shock*.22),y*(1.04+.1*c+shock*.22));g.stroke();
   }else{
    const size=1+d*3;g.fillRect(x+noise(a,t*.4)*28,y,size,size);
   }
  }
  g.restore();
 };
}
function effects(el,mode){
  if(mode==="storm"){
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 1000 600");
    svg.setAttribute("preserveAspectRatio","none");
    svg.innerHTML='<path d="M220 0l92 128-46 -5 88 121-40 -8 86 180 M312 128L205 185l36 2-100 111 M830 0L685 150l60 -16-120 145 50 -17-103 143 M745 134l68 99-9 -43 81 120" fill="none" stroke="white" stroke-width="4"/>';
    el.prepend(svg);
  }
  if(["inferno","frost","titan","dawn","void"].includes(mode)){
    const field=document.createElement("div");
    field.className="de-field";
    for(let i=0;i<64;i++){
      const spark=document.createElement("i");
      spark.style.cssText=`left:${Math.random()*100}%;--delay:${Math.random()*-4}s;--size:${.2+Math.random()*.65}cqmin;--x:${Math.random()*32-16}cqw;--angle:${i*137.5}deg`;
      field.append(spark);
    }
    el.prepend(field);
  }
}
function buildMotion(p,stage){
 const value={alpha:0,x:0,y:0,z:1,cut:0,turn:0,headline:0,sub:0};
 const timeline=createTimeline({autoplay:false});
 const portrait=stage.querySelector(".de-art"),copy=stage.querySelector(".de-caption");
 const hit=p.impact*1000,length=Math.min(1450,hit+230);
 const poses={float:[0,24,.91,0],slit:[0,0,1.16,0],dive:[-36,-66,.58,-14],surge:[0,0,1.65,0],still:[0,0,1,0],native:[0,0,1,0]};
 const [x,y,z,r]=poses[p.motion];
 timeline.add(value,{alpha:[0,1],x:[x,0],y:[y,0],z:[z,1],turn:[r,0],cut:[p.motion==="slit"?50:0,0],duration:length,ease:"out(3)"},Math.max(0,hit-length*.87));
 timeline.add(value,{headline:[0,1],duration:540,ease:"out(3)"},hit);
 timeline.add(value,{sub:[0,1],duration:550,ease:"out(2)"},hit+300);
 if(p.motion!=="native")portrait.style.animation="none";
 copy.querySelectorAll("*").forEach(e=>e.style.animation="none");
 const name=copy.querySelector("strong"),sub=copy.querySelector("em"),tag=copy.querySelector("small");
 return {timeline,paint(ms){
   timeline.seek(ms,true);
   if(p.motion!=="native"){
    const bob=p.motion==="float"?1.38*Math.sin(ms*.00185):0;
    portrait.style.transform="translate("+value.x+"%,"+(value.y+bob)+"%) rotate("+value.turn+"deg) scale("+value.z+")";
    portrait.style.clipPath="inset(0 "+value.cut+"%)";
    portrait.style.opacity=value.alpha;
   }
   name.style.opacity=tag.style.opacity=value.headline;
   name.style.transform="translateY("+((1-value.headline)*44)+"%)";
   sub.style.opacity=value.sub;
 }};
}
export function render(host,source,{silent=false,finish=()=>{},onFrame=()=>{},notice=()=>{}}={}){
 const p=normalize(source),duration=p.seconds*1000,stage=document.createElement("div");
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 stage.className="de-stage de-"+p.mode;
 stage.innerHTML='<div class="de-halo"></div><div class="de-art"></div><div class="de-caption"><small></small><strong></strong><em></em></div>';
 effects(stage,p.mode);
 if(p.custom){stage.style.setProperty("--gold",p.accent);stage.style.setProperty("--fire",p.fire)}
 stage.querySelector("small").textContent=p.kind==="boss"?"◆   Rencontre de boss   ◆":"◆   Apparition   ◆";
 const name=stage.querySelector("strong");name.textContent=p.name;
 if(p.name.length>24)name.style.fontSize=(p.name.length>38?4.25:5.5)+"cqmin";
 stage.querySelector("em").textContent=p.title;
 const art=stage.querySelector(".de-art");
 art.style.scale=p.zoom/100;
 const medias=[];
 let ended=false,playing=false,time=0,frame=0,origin=0;
 function visual(path,overlay){
  if(!path)return;
  const url=route(path);
  if(!url){notice("Chemin de média non pris en charge.");return}
  const video=/\.(webm|mp4|m4v)([?#]|$)/i.test(path);
  const item=document.createElement(video?"video":"img");
  item.onerror=()=>{if(!ended){item.remove();notice(overlay?"Calque introuvable.":"Illustration introuvable.")}};
  if(video){item.muted=true;item.preload="auto";item.loop=true;item.playsInline=true;medias.push({item,start:overlay?p.offset*1000:0,video})}
  if(overlay){
    item.className="de-extra";item.style.opacity=p.opacity/100;
    if(p.layer==="front")art.after(item);else art.before(item);
  }else art.append(item);
  if(video)item.addEventListener("loadedmetadata",()=>{if(!ended)sync(true)},{once:true});
  item.src=url;
 }
 visual(p.art,false);visual(p.overlay,true);
 const overlay=stage.querySelector(".de-extra");
 host.replaceChildren(stage);
 const motion=reduced?null:buildMotion(p,stage);
 const tracks=stage.getAnimations({subtree:true}).map(a=>{a.pause();return {anim:a,shift:a.effect.target===stage?0:Math.max(0,p.impact*1000-750)}});
 let paint;
 if(!reduced&&p.fx!=="none"&&p.power>0){
  const canvas=document.createElement("canvas");canvas.className="de-atmosphere";art.before(canvas);
  paint=field(canvas,p,getComputedStyle(stage).getPropertyValue("--gold").trim());
 }
 const volume=Number(game.settings.get(id,"volume"));
 if(!silent&&p.sound!=="silent"&&volume>0){
  const cue=p.sound==="auto"?p.mode:p.sound;
  const path=route(p.audio||"modules/dread-entry/sounds/"+cue+".wav");
  if(path){
   const item=new Audio(path);item.addEventListener("loadedmetadata",()=>{if(!ended&&time>100)sync(true)},{once:true});item.volume=Math.min(1,volume/100);
   medias.push({item,start:0,video:false});
  }
 }
 function sync(force){
  for(const m of medias){
   const {item,start,video}=m;
   const t=(time-start)/1000;
   if(force&&Number.isFinite(item.duration)&&item.duration>0){
    item.currentTime=t<0?0:(video?t%item.duration:Math.min(t,item.duration));
   }
   if(!playing||t<0||video&&reduced){if(!item.paused)item.pause();m.started=false;continue}
   if(!m.started){
    m.started=true;
    item.play().catch(err=>{if(!ended&&err.name!=="AbortError")notice(video?"Lecture vidéo indisponible.":"Lecture audio indisponible. Vérifie le chemin et les autorisations.")});
   }
  }
 }
 function seek(ms,force=true){
  time=Math.max(0,Math.min(duration,ms));
  if(force)origin=performance.now()-time;
  for(const {anim,shift} of tracks)anim.currentTime=Math.max(0,time-shift);
  motion?.paint(time);paint?.(time);
  if(overlay)overlay.hidden=time<p.offset*1000;
  stage.style.opacity=String(reduced?1:Math.min(1,(duration-time)/480));
  sync(force);onFrame(time,duration);
 }
 function tick(now){
  if(ended||!playing)return;
  seek(now-origin,false);
  if(time>=duration){pause();finish();return}
  frame=requestAnimationFrame(tick);
 }
 function pause(){playing=false;cancelAnimationFrame(frame);sync(false)}
 function play(){if(ended||playing)return;playing=true;seek(time>=duration-5?0:time);frame=requestAnimationFrame(tick)}
 function destroy(){
  ended=true;pause();motion?.timeline.cancel();
  tracks.forEach(t=>t.anim.cancel());
  for(const {item} of medias){item.removeAttribute("src");item.load()}
  stage.remove();
 }
 seek(0);
 return {play,pause,seek,destroy,duration,get playing(){return playing},get time(){return time}};
}
