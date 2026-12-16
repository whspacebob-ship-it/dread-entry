import {studio} from "./editor.js";
import {id,render,presets} from "./studio.js";
let player,screen;
function stop(){
 player?.destroy();screen?.remove();player=screen=null;
}
function receive(p){
 if(!p?.time||p.scene!==globalThis.canvas?.scene?.id||Math.abs(game.time.serverTime-p.time)>15000)return;
 if(p.end)return stop();
 if(!game.settings.get(id,"enabled"))return;
 stop();
 screen=document.createElement("div");screen.className="de-frame de-screen";document.body.append(screen);
 player=render(screen,p,{finish:stop,notice:s=>{if(game.user.isGM)ui.notifications.warn(s)}});
 player.play();
}
function broadcast(p){
 if(!game.user.isGM||!globalThis.canvas?.ready)throw Error("Scène non disponible.");
 return game.settings.set(id,"cue",{...p,time:game.time.serverTime,scene:canvas.scene.id});
}
function openPanel(source){
 if(!game.user.isGM||!globalThis.canvas?.ready)return;
 const selected=canvas.tokens.controlled;
 const t=source??(selected.length===1?selected[0].document:null);
 if(!t)return ui.notifications.warn("Sélectionne un token pour son entrée.");
 const check=()=>{if(!game.user.isGM||t.parent!==canvas.scene||!canvas.scene.tokens.has(t.id))throw Error("Token indisponible dans cette scène.")};
 const saved=t.getFlag(id,"preset");
 const initial=saved??{...presets["Le Veilleur"],name:t.name,title:"",art:t.actor?.img||t.texture.src,custom:true};
 studio({initial,save:p=>{check();return t.setFlag(id,"preset",p)},send:p=>{check();return broadcast(p)},stop:()=>broadcast({end:true})});
}
Hooks.once("init",()=>{
 game.settings.register(id,"cue",{scope:"world",config:false,type:Object,default:{},onChange:receive});
 game.settings.register(id,"enabled",{scope:"client",config:true,name:"Afficher les entrées de la scène",type:Boolean,default:true});
 game.settings.register(id,"volume",{scope:"client",config:true,name:"Volume des entrées",type:Number,range:{min:0,max:100,step:5},default:60});
 game.keybindings.register(id,"open",{name:"Préparer une entrée",restricted:true,editable:[{key:"KeyE",modifiers:["Shift"]}],onDown:()=>{openPanel();return true}});
 game.modules.get(id).api={open:()=>openPanel(),stop:()=>game.user.isGM&&broadcast({end:true})};
});
Hooks.on("renderTokenHUD",(hud,html)=>{
 const root=html?.querySelector?html:html?.[0];
 if(!game.user.isGM||!root||!hud.object?.document||root.querySelector(".de-token"))return;
 const target=hud.object.document;
 const b=document.createElement("button");
 b.type="button";b.className="control-icon de-token";b.dataset.tooltip="Dread Entry · Atelier";
 b.setAttribute("aria-label","Préparer une entrée");b.innerHTML='<i class="fa-solid fa-clapperboard"></i>';
 b.onclick=e=>{e.stopPropagation();e.preventDefault();openPanel(target)};
 root.querySelector(".col.left,.column.left,.col.right,.column.right")?.append(b);
});
Hooks.on("canvasTearDown",()=>{stop();document.querySelector("dialog.de-panel")?.close()});
window.addEventListener("keydown",e=>{
 if(player&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();stop()}
},true);
