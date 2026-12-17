import {id,styles,music,presets,normalize,render,localMedia} from "./studio.js";
import {wireLibrary} from "./jb2a.js";
const options=(dict)=>Object.entries(dict).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
const range=(label,key,min,max,step=1)=>`<label class="de-slider"><span>${label}</span><output for="${key}"></output><input type="range" name="${key}" min="${min}" max="${max}" step="${step}"></label>`;
const field=(label,key,hint)=>`<label>${label}<span class="de-file"><input name="${key}" placeholder="${hint}" maxlength="1500"><button type="button" data-pick="${key}" aria-label="Choisir le fichier">…</button></span></label>`;
const num=(label,key,min,max)=>`<label>${label}<input type="number" step="0.05" name="${key}" min="${min}" max="${max}" required></label>`;
const fmt=ms=>(ms/1000).toFixed(2).replace(".",",")+" s";
function saveStyle(p){
 const {name,title,art,kind,...settings}=p;
 for(const k of ["overlay","audio"])if(localMedia.has(settings[k]))settings[k]="";
 const link=document.createElement("a");
 link.href=URL.createObjectURL(new Blob([JSON.stringify({dreadEntry:2,settings},null,2)],{type:"application/json"}));
 link.download="dread-entry-"+p.mode+"-"+p.fx+".json";
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500);
}
export function studio({initial,save,send,stop,saved=false,demo=false}){
 if(document.querySelector("dialog.de-panel"))return;
 const d=document.createElement("dialog");d.className="de-panel";
 d.setAttribute("aria-label","Dread Entry · Atelier");
 d.innerHTML=`<form>
 <header><div class="de-logo">✦</div><div><div class="de-brand">Dread Entry</div><small>ATELIER D’ANIMATION</small></div>
 <div class="de-right"><button type="button" data-export>Exporter le style</button><button type="button" data-import>Importer</button><input type="file" hidden accept=".json" data-file><button type="button" data-close aria-label="Fermer">×</button></div></header>
 <div class="de-work">
 <div class="de-monitor">
 <div class="de-indicator"><b>●　APERÇU PRIVÉ</b><span>${demo?"Démonstration locale":"Visible uniquement par le MJ"}</span></div>
 <div class="de-frame"></div>
 <div class="de-transport"><button type="button" data-play>▷ Lire</button><button type="button" data-start title="Retour au début" aria-label="Retour au début">↺</button><input type="range" data-pos min="0" step="1" aria-label="Position de lecture"><output data-time></output></div>
 <div class="de-cues"><button type="button" data-step="-1" title="Reculer de 1/30 s">− 1 image</button><button type="button" data-step="1" title="Avancer de 1/30 s">+ 1 image</button><button type="button" data-hit>◆ Placer le titre ici</button></div>
 <div class="de-notice" role="status"></div>
 <div class="de-label">COMPOSITIONS</div>
 <div class="de-presets">${Object.keys(presets).map((k,i)=>`<button type="button" data-preset="${i}" style="--swatch:${presets[k].fire};--glint:${presets[k].accent}"><i></i>${k}</button>`).join("")}</div>
 </div>
 <div class="de-inspector">
 <nav>${["Identité","Mouvement","Calques","Son"].map((n,i)=>`<button type="button" data-tab="${i}">${n}</button>`).join("")}</nav>
 <div class="de-pane">
 <label>Nom affiché<input name="name" autofocus required maxlength="55"></label>
 <label>Sous-titre<input name="title" maxlength="90" placeholder="Le gardien du seuil"></label>
 <div class="de-pair"><label>Rencontre<select name="kind"><option value="boss">Boss</option><option value="monster">Monstre</option></select></label>${num("Durée (s)","seconds",3,60)}</div>
 ${field("Portrait ou vidéo","art","Illustration du personnage")}
 <label>Décor animé<select name="mode">${options(styles)}</select></label>
 <label class="de-check"><input type="checkbox" name="custom">Palette personnalisée</label>
 <div class="de-pair"><label>Ambiance<input type="color" name="fire"></label><label>Ornements<input type="color" name="accent"></label></div>
 </div>
 <div class="de-pane" hidden>
 <label>Entrée du portrait<select name="motion">${options({native:"Mouvement du décor",float:"Lévitation",dive:"Plongée diagonale",surge:"Zoom depuis l’avant",slit:"Fente verticale",still:"Fondu doux"})}</select></label>
 ${range("Taille du portrait (%)","zoom",45,155)}
 ${num("Apparition du titre (s)","impact",.2,58.5)}
 <small>Place le curseur sur un accent musical, puis clique sur « Placer le titre ici ». Les pistes orchestrales ont un impact à 2,20 s.</small>
 <label>Effet additionnel<select name="fx">${options({none:"Aucun",haze:"Volutes et braises",warp:"Traînées stellaires",sigil:"Sceau céleste"})}</select></label>
 ${range("Densité (%)","power",0,100)}
 </div>
 <div class="de-pane" hidden>
 ${field("Effet vidéo ou image","overlay","effects/halo.webm")}
 <div data-library></div>
 <label>Disposition<select name="layer"><option value="back">Derrière le portrait</option><option value="front">Devant le portrait</option></select></label>
 ${range("Opacité (%)","opacity",0,100)}
 ${num("Début du calque (s)","offset",0,59.75)}
 <small>Choisis un WebM avec transparence pour entourer le portrait. Les vidéos bouclent sans leur piste son. Les fichiers doivent être accessibles aux joueurs.</small>
 </div>
 <div class="de-pane" hidden>
 <label>Bande-son<select name="sound"><option value="auto">Associer au décor</option><optgroup label="Orchestre · 10 secondes">${options(music)}</optgroup><optgroup label="Effets · 5 secondes">${options(styles)}</optgroup><option value="silent">Silence</option></select></label>
 ${field("Son prioritaire","audio","sounds/entree.ogg")}
 <small>Un chemin renseigné remplace la piste choisie sauf en mode Silence. Chaque joueur garde le contrôle de son volume. Les compositions orchestrales durent au moins 10 secondes.</small>
 </div>
 </div></div>
 <footer>${demo?'<small>Les styles exportés peuvent être importés dans Foundry.</small>':'<label class="de-check"><input type="checkbox" name="save" checked>Mémoriser sur ce token lors de la diffusion</label><small data-save-status role="status"></small>'}
 <div class="de-right">${demo?"":'<button type="button" data-stop>Arrêter la scène</button><button type="button" data-save>Enregistrer seul</button>'}
 <button type="submit" class="de-primary">${demo?"Voir en plein écran":"Diffuser à la scène"}</button></div></footer>
 </form>`;
 const f=d.firstElementChild,el=k=>f.elements.namedItem(k),get=k=>d.querySelector(k);
 const pos=get("[data-pos]"),play=get("[data-play]"),status=get(".de-notice");
 const saveStatus=get("[data-save-status]");
 if(saved&&saveStatus)saveStatus.textContent="Composition mémorisée chargée.";
 let view,delay,poster=true,saving=false;
 async function remember(preset){
  await save(preset);
  saveStatus.textContent="Entrée enregistrée sur ce token.";
 }
 const notice=s=>status.textContent=s;
 const read=()=>normalize(Object.fromEntries(new FormData(f)));
 function fill(p){
  for(const [k,v] of Object.entries(p)){
   const item=el(k);
   if(!item||item.tagName===undefined)continue;
   if(item.type==="checkbox")item.checked=!!v;else item.value=v;
  }
 }
 function time(ms,len){
  pos.max=len;pos.value=ms;
  get("[data-time]").textContent=fmt(ms)+" / "+fmt(len);
 }
 function refresh(at,auto=false){
  clearTimeout(delay);delay=null;
  const p=read();view?.destroy();
  notice("");
  if(Number(el("seconds").value)!==p.seconds)notice("Durée ajustée à la bande-son ou aux limites du module.");
  for(const k of ["seconds","impact","offset"])el(k).value=p[k];
  for(const k of ["zoom","power","opacity"])el(k).previousElementSibling.value=p[k]+" %";
  pos.style.setProperty("--cue",100*p.impact/p.seconds+"%");
  view=render(get(".de-frame"),p,{notice,onFrame:time,finish(){play.textContent="▷ Revoir"}});
  poster=true;
  view.seek(at??(p.impact+1.5)*1000);
  play.textContent="▷ Lire";
  if(auto)toggle();
 }
 function toggle(){
  if(view.playing){view.pause();play.textContent="▷ Lire"}
  else{if(poster)view.seek(0);poster=false;view.play();play.textContent="Ⅱ Pause"}
 }
 function move(ms){poster=false;if(view.playing)toggle();view.seek(ms)}
 function change(e){
  if(!e.target.name||e.target.name==="save")return;
  if(saveStatus)saveStatus.textContent="";
  if(e.target.type==="number"&&e.type==="input")return;
  if(["fire","accent"].includes(e.target.name))el("custom").checked=true;
  if(e.target.name==="sound"&&!el("audio").value){
    el("impact").value=Object.hasOwn(music,el("sound").value)?2.2:.75;
  }
  const text=e.target.type==="text";
  clearTimeout(delay);
  if(e.type==="change"){refresh(view.time);return}
  delay=setTimeout(()=>refresh(view.time),text?380:35);
 }
 f.addEventListener("invalid",e=>{const i=[...d.querySelectorAll(".de-pane")].indexOf(e.target.closest(".de-pane"));if(i>=0)get("[data-tab=\""+i+"\"]").click()},true);
 f.addEventListener("input",change);f.addEventListener("change",change);
 for(const tab of d.querySelectorAll("[data-tab]"))tab.onclick=()=>{
  d.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-pressed",b===tab));
  d.querySelectorAll(".de-pane").forEach((x,i)=>x.hidden=i!==Number(tab.dataset.tab));
 };
 get("[data-tab]").click();
 for(const b of d.querySelectorAll("[data-preset]"))b.onclick=()=>{
  fill({...Object.values(presets)[b.dataset.preset],custom:true,audio:""});
  refresh(0,true);
 };
 play.onclick=()=>{if(delay)refresh(view.time);toggle()};pos.oninput=()=>move(Number(pos.value));
 get("[data-start]").onclick=()=>move(0);
 get("[data-hit]").onclick=()=>{el("impact").value=Math.round(view.time/50)/20;refresh(view.time)};
 for(const b of d.querySelectorAll("[data-step]"))b.onclick=()=>move(view.time+Number(b.dataset.step)*1000/30);
 get("[data-close]").onclick=()=>d.close();
 get("[data-export]").onclick=()=>saveStyle(read());
 const file=get("[data-file]");
 get("[data-import]").onclick=()=>file.click();
 file.onchange=async()=>{
  try{
   const src=file.files[0];if(!src)return;
   if(src.size>16384)throw Error();
   const {dreadEntry,settings}=JSON.parse(await src.text());
   if(dreadEntry!==2||typeof settings?.mode!=="string"||!Object.hasOwn(styles,settings.mode))throw Error();
   const {name,title,kind,art,...look}=normalize(settings);
   for(const path of [look.audio,look.overlay]){
    if(path&&(/^[a-z][\w+.-]*:|^[/\\]{2}|[\\\x00-\x1f]/i.test(path)||path.split("/").includes("..")))throw Error();
   }
   fill(look);refresh();notice("Style importé. Vérifie les chemins des médias.");
  }catch{notice("Style invalide. Utilise un export Dread Entry avec des chemins Foundry locaux.")}
  file.value="";
 };
 for(const b of d.querySelectorAll("[data-pick]")){
  if(demo){
   const k=b.dataset.pick;
   const input=document.createElement("input");input.type="file";input.hidden=true;
   input.accept=k==="audio"?"audio/*":"image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm";
   b.title="Tester un fichier local";b.textContent="…";
   b.onclick=()=>input.click();
   input.onchange=()=>{
    const picked=input.files?.[0];if(!picked)return;
    const field=el(k),path="local/"+k+"/"+picked.name;
    if(localMedia.has(field.value)){URL.revokeObjectURL(localMedia.get(field.value));localMedia.delete(field.value)}
    localMedia.set(path,URL.createObjectURL(picked));field.value=path;refresh();
    notice("Test local. Les fichiers personnels ne sont pas inclus dans le style.");
   };
   continue;
  }
  b.onclick=()=>{
   const field=el(b.dataset.pick);
   const Picker=globalThis.foundry?.applications?.apps?.FilePicker?.implementation??globalThis.foundry?.applications?.apps?.FilePicker??globalThis.FilePicker;
   if(!Picker)return notice("Sélecteur indisponible. Colle le chemin du média.");
   const picker=new Picker({type:b.dataset.pick==="audio"?"audio":"imagevideo",current:field.value,callback:value=>{field.value=value;refresh()}});
   // A non-modal dialog allows the Foundry file picker to stay interactive.
   try{picker.render(true)}catch{notice("Sélecteur indisponible. Colle le chemin du média.")}
  };
 }
 if(!demo){
  get("[data-save]").onclick=async e=>{
   if(saving||!f.reportValidity())return;
   const b=e.currentTarget;b.disabled=true;saving=true;
   try{await remember(read())}
   catch(err){saveStatus.textContent=err.message}
   finally{b.disabled=false;saving=false}
  };
  get("[data-stop]").onclick=()=>stop().catch(err=>notice(err.message));
 }
 f.onsubmit=async e=>{
  e.preventDefault();if(saving||!f.reportValidity())return;
  const b=get("[type=submit]");b.disabled=true;saving=true;view.pause();
  try{
   const p=read();if(el("save")?.checked)await remember(p);
   await send(p);if(!demo)d.close();else play.textContent="▷ Lire";
  }catch(err){if(saveStatus)saveStatus.textContent=err.message;else notice(err.message)}finally{b.disabled=false;saving=false}
 };
 d.addEventListener("keydown",e=>{
  e.stopPropagation();
  if(e.key==="Enter"&&e.target.tagName==="INPUT")e.preventDefault();
  if(e.key==="Escape")d.close();
 });
 d.onclose=()=>{clearTimeout(delay);view?.destroy();if(demo){for(const url of localMedia.values())URL.revokeObjectURL(url);localMedia.clear()}d.remove()};
 fill(normalize(initial));wireLibrary(d);document.body.append(d);d.show();refresh();
 return d;
}
