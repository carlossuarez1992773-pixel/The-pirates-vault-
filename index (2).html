<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Pirate's Vault</title>
<style>
:root{--bg:#0d0b0a;--s:#171312;--l:#342925;--r:#7e2626;--g:#b59b62;--t:#e8e0d3;--m:#968b7f;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--t);font:15px system-ui,sans-serif;padding-bottom:76px}
h1,h2,h3{font-family:Georgia,serif;font-weight:500;margin:0 0 12px}h1{color:var(--g);font-size:19px}h3{font-size:16px}
header,main{max-width:900px;margin:auto;padding:14px}header{border-bottom:1px solid var(--l);display:flex;justify-content:space-between;align-items:center}
button,input,select,.btn{font:inherit;color:var(--t);background:var(--s);border:1px solid var(--l);border-radius:4px;padding:9px 11px;max-width:100%}
button,.btn{cursor:pointer;transition:border-color .2s}button:hover,.on{border-color:var(--g)}.p{background:var(--r)}
nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--s);border-top:1px solid var(--l);z-index:2}
nav button{flex:1;border:0;font-size:11px;padding:14px 2px}nav .on{color:var(--g);box-shadow:inset 0 2px var(--g)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px}
.card{border:1px solid var(--l);background:var(--s);border-radius:3px;cursor:pointer;overflow:hidden}.card div{padding:8px}
.cov{aspect-ratio:2/3;width:100%;object-fit:cover;display:grid;place-items:center;text-align:center;padding:8px;font-family:Georgia;color:var(--g);border-left:3px solid var(--r)}
small,.m{color:var(--m)}.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
.ch{border-top:1px solid var(--l);padding:8px 0}.ch b{flex:1;min-width:110px;font-weight:500;cursor:pointer}
details{border:1px solid var(--l);border-radius:4px;padding:10px;margin:10px 0}summary{cursor:pointer;color:var(--g);font-family:Georgia}
#rd{position:fixed;inset:0;background:#000;z-index:5;display:none;flex-direction:column}
#rd .row{margin:0;padding:6px;justify-content:center;background:var(--s)}
#pg{flex:1;overflow:auto;touch-action:pan-x pan-y pinch-zoom}#pg img{display:block;margin:0 auto 4px;min-height:200px}
#msg{position:fixed;bottom:80px;left:12px;right:12px;margin:auto;max-width:500px;background:var(--s);border:1px solid var(--g);padding:10px;border-radius:4px;display:none;z-index:9}
</style></head><body>
<header><h1>◆ The Pirate's Vault</h1><small id="mode"></small></header>
<main id="app">Abriendo la bóveda…</main>
<nav id="nav"></nav><div id="rd"><div class="row" id="bar"></div><div id="pg"></div></div><div id="msg"></div>
<script src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script>
const AUTH=new URLSearchParams(location.hash.slice(1)+'&'+location.search.slice(1));
const MAX=50*1048576,mb=n=>(n/1048576).toFixed(1)+' MB';
const $=s=>document.querySelector(s),uid=()=>crypto.randomUUID(),T=['mangas','volumes','chapters','progress'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const say=(t,keep)=>{const m=$('#msg');m.textContent=t;m.style.display='block';clearTimeout(say.t);if(!keep)say.t=setTimeout(()=>m.style.display='none',4500)};
const natural=(a,b)=>a.localeCompare(b,undefined,{numeric:true});
const by=(a,b)=>a.position-b.position||natural(a.label||a.name||'',b.label||b.name||'');

/* ---------- Datos: local (IndexedDB) o nube (Supabase) ---------- */
let idb,sb,user,D={mangas:[],volumes:[],chapters:[],progress:[]};
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const st=(t,m='readonly')=>idb.transaction(t,m).objectStore(t);
const local={
 all:t=>req(st(t).getAll()),
 put:async(t,rows)=>{for(const r of rows)await req(st(t,'readwrite').put(r))},
 del:(t,id)=>req(st(t,'readwrite').delete(id)),
 up:(p,blob)=>req(st('files','readwrite').put({id:p,blob})),
 get:async p=>(await req(st('files').get(p)))?.blob,
 rm:p=>local.del('files',p)
};
const ok=r=>{if(r.error)throw r.error;return r.data};
const bucket=()=>sb.storage.from('vault');
const cloud={
 all:async t=>{let out=[],i=0,d;do{d=ok(await sb.from(t).select('*').order('id').range(i,i+999));out.push(...d);i+=1000}while(d.length===1000);return out},
 put:async(t,rows)=>{if(rows.length)ok(await sb.from(t).upsert(rows,{defaultToNull:false}))},
 del:async(t,id)=>ok(await sb.from(t).delete().eq('id',id)),
 up:async(p,blob)=>ok(await bucket().upload(user.id+'/'+p,blob,{upsert:true})),
 get:async p=>ok(await bucket().download(user.id+'/'+p)),
 rm:async p=>ok(await bucket().remove([user.id+'/'+p]))
};
let db=local;
const bc=new BroadcastChannel('vault');
async function load(){const src=db,n={};for(const t of T)n[t]=await src.all(t);if(src!==db)return;D=n;render()}
async function save(t,...rows){await db.put(t,rows);bc.postMessage(1)}
const M=id=>D.mangas.find(x=>x.id===id),C=id=>D.chapters.find(x=>x.id===id);
const chs=mid=>D.chapters.filter(c=>c.manga_id===mid).sort(by);
const vols=mid=>D.volumes.filter(v=>v.manga_id===mid).sort(by);
const ordered=mid=>[...vols(mid).flatMap(v=>chs(mid).filter(c=>c.volume_id===v.id)),...chs(mid).filter(c=>!c.volume_id)];

/* ---------- Nombres y tomos ---------- */
function parse(name){
 let s=name.replace(/\.\w+$/,'').replace(/\[.*?\]|\(.*?\)/g,' ');
 const special=/extra|especial|special|omake|one.?shot|pr[oó]logo|prologue|side/i.test(s);
 let m=s.match(/(?:cap[ií]tulo|chapter|cap|chap|ch|episodio|ep|#|\bc)[\s._#-]*(\d+(?:[.,]\d+)?)/i);
 const t=s.replace(/(?:tomo|volumen|volume|vol|\bv|\bt)[\s._-]*\d+/ig,' ');
 if(!m&&!special)m=t.match(/(\d+(?:[.,]\d+)?)(?!.*\d)/);
 const number=m?parseFloat(m[1].replace(',','.')):null;
 const title=t.split(/cap[ií]tulo|chapter|\bcap\b|\bch\b|\bc?\d/i)[0].replace(/[_.-]+/g,' ').trim();
 return {number,special,title,label:number!=null?(special?'Especial ':'Capítulo ')+number:name.replace(/\.\w+$/,'')};
}
async function group(mid){
 const m=M(mid),n=m.per_volume||4,list=chs(mid).filter(c=>!c.manual),autos=vols(mid).filter(v=>v.auto),changed=[],nv=[];
 for(let i=0;i*n<list.length;i++){
  let v=autos[i];if(!v){v={id:uid(),manga_id:mid,name:'Tomo '+(i+1),position:i+1,auto:true,special:false};nv.push(v);D.volumes.push(v);autos.push(v)}
  list.slice(i*n,(i+1)*n).forEach(c=>{c.volume_id=v.id;changed.push(c)});
 }
 await save('volumes',...nv);await save('chapters',...changed);
 for(const v of autos)if(!D.chapters.some(c=>c.volume_id===v.id)){await db.del('volumes',v.id);if(v.cover_path)await db.rm(v.cover_path);D.volumes=D.volumes.filter(x=>x!==v)}
}

/* ---------- Importar ---------- */
async function kindOf(f){const h=new TextDecoder().decode(await f.slice(0,4).arrayBuffer());return h==='%PDF'?'pdf':h.startsWith('PK')?'cbz':h==='Rar!'?'cbr':null}
async function importFiles(files,title,volId){
 let cover=files.find(f=>/^(cover|portada)\.(jpe?g|png|webp)$/i.test(f.name));
 const books=files.filter(f=>f!==cover).sort((a,b)=>natural(a.name,b.name));
 title=title.trim()||parse(books[0]?.name||'').title||'Sin título';
 let m=D.mangas.find(x=>x.title.toLowerCase()===title.toLowerCase());
 if(!m){m={id:uid(),title,per_volume:4,cover_path:null,default_cover_path:null};await save('mangas',m);D.mangas.push(m)}
 if(cover){const p=m.id+'/cover-'+uid();await db.up(p,cover);m.default_cover_path=p;await save('mangas',m)}
 const bad=[],big=[];let n=0;
 for(const f of books){
  say(`Guardando ${++n}/${books.length}: ${f.name}`,true);
  try{
   const kind=await kindOf(f);if(!kind){bad.push(f.name+' (formato no reconocido)');continue}
   if(chs(m.id).some(c=>c.file_name===f.name)){bad.push(f.name+' (ya estaba)');continue}
   if(f.size>MAX){
    if(db===cloud){bad.push(`${f.name} (${mb(f.size)}: supera los 50 MB)`);continue}
    big.push(`${f.name} (${mb(f.size)})`);
   }
   const i=parse(f.name),id=uid(),path=`${m.id}/${id}.${kind}`;
   await db.up(path,f);
   const c={id,manga_id:m.id,volume_id:null,label:i.label,number:i.number,position:i.number??1e6+n,manual:i.special||i.number==null,file_path:path,file_name:f.name,kind,size:f.size,pages:null};
   const tm=f.name.match(/(?:tomo|volumen|volume|vol)[\s._-]*(\d+)/i);
   if(volId){c.volume_id=volId;c.manual=true}
   else if(tm&&i.number==null){
    const num=+tm[1],name='Tomo '+num;let v=vols(m.id).find(v=>v.name===name);
    if(!v){v={id:uid(),manga_id:m.id,name,position:num,auto:false,special:false};await save('volumes',v);D.volumes.push(v)}
    const rg=f.name.match(/#?(\d+)\s*-\s*#?(\d+)\s*\)/);
    c.volume_id=v.id;c.position=num;c.manual=true;c.label=rg?`Capítulos ${+rg[1]}-${+rg[2]}`:name+' completo';
   }
   await save('chapters',c);D.chapters.push(c);
  }catch(e){bad.push(f.name+' ('+e.message+')')}
 }
 await group(m.id);await autoCover(m);const notes=[bad.length&&'No importados: '+bad.join(', '),big.length&&'Guardados solo aquí; pasan de 50 MB y no podrán subirse a la nube: '+big.join(', ')].filter(Boolean);
 say(notes.join('. ')||'Importación completa',notes.length);
 location.hash=volId?'tomo='+volId:'manga='+m.id;render();
}

/* ---------- Portadas ---------- */
const urls={};
const dataURL=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=()=>no(f.error);f.readAsDataURL(b)});
const toBlob=u=>{const [h,d]=u.split(',');return new Blob([Uint8Array.from(atob(d),c=>c.charCodeAt(0))],{type:h.slice(5).split(';')[0]})};
const coverPath=m=>m.cover_path===''?null:m.cover_path||m.default_cover_path;
const coverTag=m=>coverPath(m)?`<img class="cov" data-cover="${esc(coverPath(m))}" alt="">`:`<div class="cov">${esc(m.title)}</div>`;
function paint(){document.querySelectorAll('[data-cover]').forEach(async i=>{try{const p=i.dataset.cover;urls[p]??=await dataURL(await db.get(p));i.src=urls[p]}catch{i.alt='Portada no disponible'}})}
async function setCover(m,blob){const old=m.cover_path,p=m.id+'/cover-'+uid();await db.up(p,blob);m.cover_path=p;await save('mangas',m);if(old)await db.rm(old);say('Portada guardada');render()}

/* ---------- Ventanas ---------- */
function modal(text,value){return new Promise(done=>{
 const d=document.createElement('dialog'),input=value!==undefined;
 d.style.cssText='background:var(--s);color:var(--t);border:1px solid var(--g);border-radius:6px;width:min(90vw,360px)';
 d.innerHTML=`<p>${esc(text)}</p>${input?`<input style="width:100%" value="${esc(value)}">`:''}<div class="row"><button type="button">${input?'Cancelar':'No'}</button><button type="button" class="p">${input?'Guardar':'Sí'}</button></div>`;
 document.body.append(d);const [no,si]=d.querySelectorAll('button');
 const end=r=>{d.close();d.remove();done(r)};
 no.onclick=()=>end(input?null:false);si.onclick=()=>end(input?d.querySelector('input').value.trim():true);
 d.oncancel=e=>{e.preventDefault();no.onclick()};d.showModal();
})}
const ask=(t,v='')=>modal(t,v),yes=t=>modal(t);
async function autoCover(m){
 if(m.default_cover_path)return;const c=ordered(m.id)[0];if(!c)return;
 try{const doc=await openDoc(c),p=m.id+'/cover-'+uid();await db.up(p,toBlob(await doc.get(0)));m.default_cover_path=p;await save('mangas',m)}
 catch(e){say('No se pudo crear la portada: '+e.message)}
}

/* ---------- Vistas ---------- */
let tab='Biblioteca';
const count=(m)=>`${vols(m.id).length} tomos, ${chs(m.id).length} capítulos`;
const cards=()=>D.mangas.length?`<div class="grid">${[...D.mangas].sort((a,b)=>natural(a.title,b.title)).map(m=>`<div class="card" data-a="open" data-id="${m.id}">${coverTag(m)}<div>${esc(m.title)}<br><small>${count(m)}</small></div></div>`).join('')}</div>`:'<p class="m">La bóveda está vacía. Abre Importar para guardar tu primer manga.</p>';
const chRow=(c,vs)=>`<div class="row ch"><b data-a="read" data-id="${c.id}">${esc(c.label)}</b><select data-move="${c.id}"><option value="">Sin asignar</option>${vs.map(v=>`<option value="${v.id}" ${v.id===c.volume_id?'selected':''}>${esc(v.name)}</option>`).join('')}</select><button data-a="up" data-id="${c.id}" aria-label="Subir">↑</button><button data-a="down" data-id="${c.id}" aria-label="Bajar">↓</button><button data-a="ren" data-id="${c.id}">Renombrar</button><button data-a="delc" data-id="${c.id}">Borrar</button></div>`;
let sel=null;
const vtag=v=>v.cover_path?`<img class="cov" data-cover="${esc(v.cover_path)}" alt="">`:`<div class="cov">${esc(v.name)}</div>`;
const vcard=(v,extra='')=>{const n=D.chapters.filter(c=>c.volume_id===v.id).length,on=sel?.has(v.id);
 return `<div class="card ${on?'on':''}" data-a="${sel?'pick':'vol'}" data-id="${v.id}">${vtag(v)}<div>${on?'✓ ':''}${esc(v.name)}<br><small>${extra}${n} capítulos</small></div></div>`};
function mangaView(m){
 const vs=vols(m.id),free=chs(m.id).filter(c=>!c.volume_id);
 return `<button data-a="back">Volver</button><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="width:100px;flex:none">${coverTag(m)}</div><div><h2>${esc(m.title)}</h2><small>${count(m)}</small></div></div>
 <details><summary>Opciones del manga</summary><div class="row"><label class="btn">Subir portada<input type="file" accept="image/*" data-up="${m.id}" hidden></label><button data-a="defc" data-id="${m.id}">Predeterminada</button><button data-a="nocov" data-id="${m.id}">Quitar portada</button></div>
 <div class="row">Capítulos por tomo <input type="number" min="1" value="${m.per_volume}" id="per" style="width:70px"><button data-a="regroup" data-id="${m.id}">Reagrupar</button></div>
 <div class="row"><button data-a="newv" data-id="${m.id}">Nuevo tomo</button><button data-a="title" data-id="${m.id}">Cambiar título</button><button data-a="delm" data-id="${m.id}">Borrar manga</button></div></details>
 <div class="row">${sel?`<button class="p" data-a="merge">Unir ${sel.size} tomos</button><button data-a="selmode">Cancelar</button><small>Toca los tomos que quieres juntar.</small>`:vs.length>1?'<button data-a="selmode">Unir tomos</button>':''}</div>
 <div class="grid">${vs.map(v=>vcard(v)).join('')}</div>
 ${free.length?`<details open><summary>Sin asignar (${free.length})</summary>${free.map(c=>chRow(c,vs)).join('')}</details>`:''}`;
}
function volView(v){
 const vs=vols(v.manga_id),l=chs(v.manga_id).filter(c=>c.volume_id===v.id);
 return `<button data-a="open" data-id="${v.manga_id}">Volver</button><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="width:130px;flex:none">${vtag(v)}</div><div><h2>${esc(v.name)}</h2><small>${esc(M(v.manga_id).title)}</small>
 <div class="row">${l[0]?`<button class="p" data-a="read" data-id="${l[0].id}">Leer</button>`:''}<label class="btn">Cambiar portada<input type="file" accept="image/*" data-vup="${v.id}" hidden></label><button data-a="vauto" data-id="${v.id}">Portada automática</button></div></div></div>
 <div class="row"><button data-a="vup" data-id="${v.id}">Mover antes</button><button data-a="vdown" data-id="${v.id}">Mover después</button><button data-a="vren" data-id="${v.id}">Renombrar</button><button data-a="vdel" data-id="${v.id}">Eliminar tomo</button></div>
 <div class="row"><label class="btn p">Añadir archivos<input type="file" multiple data-addv="${v.id}" hidden></label><select data-pull="${v.id}" style="width:100%"><option value="">Traer un capítulo que ya está guardado…</option>${ordered(v.manga_id).filter(c=>c.volume_id!==v.id).map(c=>`<option value="${c.id}">${esc(c.label)} (${esc(vs.find(x=>x.id===c.volume_id)?.name||'Sin asignar')})</option>`).join('')}</select></div>
 ${l.length?l.map(c=>chRow(c,vs)).join(''):'<p class="m">Este tomo está vacío.</p>'}`;
}
/* Portadas de tomo: primera página del primer capítulo, una por una */
let covering=false;const failed=new Set();
async function volumeCovers(){
 if(covering)return;covering=true;const src=db;
 try{for(const {id} of [...D.volumes]){
  const v=D.volumes.find(x=>x.id===id);if(!v||(v.cover_path&&!v.cover_src))continue;
  const c=chs(v.manga_id).find(c=>c.volume_id===id);if(!c||v.cover_src===c.id||failed.has(c.id))continue;
  try{const doc=await openDoc(c),img=await createImageBitmap(toBlob(await doc.get(0))),cv=document.createElement('canvas');
   cv.width=Math.min(400,img.width);cv.height=img.height*cv.width/img.width;cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
   if(src!==db)break;const path=v.manga_id+'/vol-'+uid();await db.up(path,toBlob(cv.toDataURL('image/jpeg',.85)));
   const now=D.volumes.find(x=>x.id===id);if(!now||(now.cover_path&&!now.cover_src)){await db.rm(path);continue}
   const old=now.cover_path;now.cover_path=path;now.cover_src=c.id;await save('volumes',now);if(old)await db.rm(old);render();
  }catch(e){failed.add(c.id);say('Portada de '+v.name+': '+e.message)}
 }}finally{covering=false}
}
/* Conexión a Supabase. Pega tu Publishable key entre las comillas (nunca la Secret key) */
const SB_URL='https://wtssczirpxjqmmnbftpa.supabase.co';
const SB_KEY='sb_publishable_Dx_EpC2s3pZjMJ6F87ppyw_P04V1tCF';
const APP_URL='https://carlossuarez1992773-pixel.github.io/The-pirates-vault-/';
const cfg=()=>{let s={};try{s=JSON.parse(localStorage.vaultCfg||'{}')}catch{}return SB_KEY?{url:SB_URL,key:SB_KEY}:{url:s.url||SB_URL,key:s.key||''}};
const views={
 Biblioteca:cards,
 Importar:()=>`<h2>Importar</h2><p class="m">PDF, CBZ y CBR. Puedes añadir una imagen llamada portada.jpg como predeterminada.</p><input id="ttl" list="tl" placeholder="Título del manga" style="width:100%"><datalist id="tl">${D.mangas.map(m=>`<option value="${esc(m.title)}">`).join('')}</datalist><div class="row"><input type="file" id="files" multiple></div><button class="p" data-a="import">Guardar en la bóveda</button>`,
 Tomos:()=>'<h2>Tomos</h2>'+(D.volumes.length?`<div class="grid">${D.mangas.map(m=>vols(m.id).map(v=>vcard(v,esc(m.title)+', ')).join('')).join('')}</div>`:'<p class="m">Aún no hay tomos. Se crean al importar.</p>'),
 Almacenamiento:()=>`<h2>Almacenamiento</h2><p>${D.mangas.length} mangas, ${D.chapters.length} capítulos, ${(D.chapters.reduce((s,c)=>s+(c.size||0),0)/1048576).toFixed(1)} MB en archivos.</p><p class="m">${user?'Guardado en Supabase.':'Guardado solo en este navegador. Si borras sus datos, se pierde.'}</p><div class="row"><button data-a="persist">Proteger datos locales</button>${user?'<button data-a="migrate">Subir biblioteca local a la nube</button>':''}</div>`,
 Configuración:()=>`<h2>Configuración</h2><p class="m">Datos de tu proyecto Supabase (Project Settings, API). Usa la clave anon o publishable, nunca service_role.</p><input id="url" placeholder="https://xxxx.supabase.co" value="${esc(cfg().url)}" style="width:100%"><div class="row"><input id="key" placeholder="Clave anon / publishable" value="${esc(cfg().key)}" style="width:100%"></div><button data-a="cfg">Guardar conexión</button>
 ${sb?(user?`<p>Sesión: ${esc(user.email)}</p><button data-a="out">Cerrar sesión</button>`:`<div class="row"><input id="em" type="email" placeholder="Correo"><input id="pw" type="password" placeholder="Contraseña"><button class="p" data-a="in">Entrar</button><button data-a="signup">Crear cuenta</button><button data-a="eye">Ver contraseña</button><button data-a="forgot">Olvidé mi contraseña</button></div>`):''}`
};
function render(){
 const h=location.hash.slice(1),v=h.startsWith('tomo=')&&D.volumes.find(x=>x.id===h.slice(5)),m=v?M(v.manga_id):h.startsWith('manga=')&&M(h.slice(6));
 $('#mode').textContent=user?'Nube':'Local';
 $('#nav').innerHTML=Object.keys(views).map(k=>`<button data-a="tab" data-id="${k}" class="${k===tab?'on':''}">${k}</button>`).join('');
 /* no redibujar mientras se escribe */
 if(/INPUT/.test(document.activeElement?.tagName)&&document.activeElement.type!=='file')return;
 if(!m&&tab==='Importar'&&$('#files'))return;
 $('#app').innerHTML=v?volView(v):m?mangaView(m):views[tab]();paint();volumeCovers();
}

/* ---------- Lector ---------- */
let R=null;
async function openDoc(c){
 const blob=await db.get(c.file_path),buf=await blob.arrayBuffer(),img=/\.(jpe?g|png|gif|webp|avif)$/i;
 if(c.kind==='pdf'){
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  const d=await pdfjsLib.getDocument({data:buf,isEvalSupported:false}).promise;
  return {n:d.numPages,get:async i=>{const p=await d.getPage(i+1),v=p.getViewport({scale:Math.min(2.5,1400/p.getViewport({scale:1}).width)}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;await p.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;return cv.toDataURL('image/jpeg',.9)}};
 }
 let names,read;
 if(c.kind==='cbz'){const z=await JSZip.loadAsync(buf);names=Object.keys(z.files);read=n=>z.files[n].async('blob')}
 else{
  const base='https://cdn.jsdelivr.net/npm/node-unrar-js@2.0.2';
  const {createExtractorFromData}=await import(base+'/+esm');
  const x=await createExtractorFromData({wasmBinary:await(await fetch(base+'/esm/js/unrar.wasm')).arrayBuffer(),data:buf});
  names=[...x.getFileList().fileHeaders].map(f=>f.name);
  read=async n=>new Blob([[...x.extract({files:[n]}).files][0].extraction]);
 }
 names=names.filter(n=>img.test(n)&&!n.includes('__MACOSX')).sort(natural);
 return {n:names.length,get:async i=>dataURL(new Blob([await read(names[i])],{type:'image/'+names[i].split('.').pop().toLowerCase().replace('jpg','jpeg')}))};
}
async function read(id){
 closeReader();const c=C(id);if(!c)return;
 const me=R={c,cache:[],zoom:100,i:0,vert:localStorage.vaultVert!=='0'};
 $('#rd').style.display='flex';$('#pg').textContent='Abriendo…';$('#bar').innerHTML='<button data-a="close">Cerrar</button>';
 try{me.doc=await openDoc(c);if(R!==me)return;if(!me.doc.n)throw Error('El archivo no tiene páginas');
  if(c.pages!==me.doc.n){c.pages=me.doc.n;await save('chapters',c)}
  me.i=Math.min(D.progress.find(p=>p.id===id)?.page||0,me.doc.n-1);draw();
 }catch(e){$('#pg').textContent='No se pudo abrir: '+e.message}
}
const page=(r,i)=>r.cache[i]??=r.doc.get(i);
let obs,pt;
function mark(i){const r=R;r.i=i;$('#num')&&($('#num').textContent=`${i+1}/${r.doc.n}`);clearTimeout(pt);pt=setTimeout(()=>{let p=D.progress.find(x=>x.id===r.c.id);if(!p){p={id:r.c.id};D.progress.push(p)}p.page=i;save('progress',p).catch(e=>say(e.message))},700)}
function draw(){
 const r=R,o=ordered(r.c.manga_id),k=o.findIndex(c=>c.id===r.c.id),v=D.volumes.find(v=>v.id===r.c.volume_id);
 const b=(a,t,off)=>`<button data-a="${a}" ${off?'disabled':''}>${t}</button>`;
 $('#bar').innerHTML=b('close','Cerrar')+`<select id="jump">${o.map(c=>`<option value="${c.id}" ${c.id===r.c.id?'selected':''}>${esc((D.volumes.find(x=>x.id===c.volume_id)?.name||'Sin tomo')+': '+c.label)}</option>`).join('')}</select>`+b('pc','Cap. anterior',k<1)+b('prev','‹')+'<span id="num"></span>'+b('next','›')+b('nc','Cap. siguiente',k===o.length-1)+b('vert',r.vert?'Por página':'Vertical')+b('zo','−')+b('zi','+')+b('full','Pantalla completa')+b('usec','Usar como portada');
 const g=$('#pg');obs?.disconnect();g.innerHTML='';
 const add=i=>{const im=new Image();im.dataset.i=i;im.style.width=r.zoom+'%';im.style.maxWidth=r.zoom>100?'none':'800px';g.append(im);return im};
 const fill=async im=>{im.src||(im.src=await page(r,+im.dataset.i))};
 if(!r.vert){fill(add(r.i));g.scrollTo(0,0)}
 else{
  obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&fill(e.target)),{root:g,rootMargin:'800px'});
  for(let i=0;i<r.doc.n;i++)obs.observe(add(i));
  g.children[r.i].scrollIntoView();
 }
 mark(r.i);
}
$('#pg').addEventListener('scroll',()=>{if(!R?.vert||!R.doc)return;const g=$('#pg'),mid=g.getBoundingClientRect().top+g.clientHeight/3;const el=[...g.children].find(e=>e.getBoundingClientRect().bottom>mid);if(el&&+el.dataset.i!==R.i)mark(+el.dataset.i)});
function closeReader(){obs?.disconnect();R=null;$('#rd').style.display='none'}
const go=d=>{const r=R;if(!r?.doc)return;const i=r.i+d;if(i<0||i>=r.doc.n)return chapter(d);r.i=i;r.vert?($('#pg').children[i].scrollIntoView(),mark(i)):draw()};
const chapter=d=>{const o=ordered(R.c.manga_id),c=o[o.findIndex(x=>x.id===R.c.id)+d];if(c)location.hash='read='+c.id};

/* ---------- Sesión ---------- */
let chain=Promise.resolve(),channel;
const apply=s=>chain=chain.then(()=>switchSession(s)).catch(fail);
async function switchSession(s){
 const next=s?.user||null;
 if((next?.id||null)===(user?.id||null)){user=next;return}
 user=next;db=user?cloud:local;
 D={mangas:[],volumes:[],chapters:[],progress:[]};sel=null;failed.clear();for(const k in urls)delete urls[k];
 closeReader();if(location.hash)location.hash='';
 if(channel){sb.removeChannel(channel);channel=null}
 if(user)channel=sb.channel('vault').on('postgres_changes',{event:'*',schema:'public'},refresh).subscribe();
 else $('#screen')?.remove();
 render();await load();
}
const authText=m=>/invalid login/i.test(m)?'Correo o contraseña incorrectos':/not confirmed/i.test(m)?'Confirma tu correo antes de entrar':/expired|invalid.*link|otp_expired/i.test(m)?'El enlace venció o ya se usó. Si ya confirmaste tu cuenta, inicia sesión':m;
function screen(title,text,label){
 $('#screen')?.remove();const d=document.createElement('div');d.id='screen';
 d.style.cssText='position:fixed;inset:0;z-index:8;background:var(--bg);display:grid;place-content:center;justify-items:center;text-align:center;padding:24px';
 d.innerHTML=`<h1>◆</h1><h2>${title}</h2><p class="m">${esc(text)}</p><button class="p" data-a="enter">${label}</button>`;
 document.body.append(d);
}
const welcome=()=>screen('SESIÓN INICIADA','Bienvenido a bordo, '+user.email,'IR A MI BIBLIOTECA');

/* ---------- Acciones ---------- */
async function swap(table,list,id,d){const i=list.findIndex(x=>x.id===id),a=list[i],b=list[i+d];if(!b)return;[a.position,b.position]=[b.position,a.position];if(a.position===b.position)a.position+=d/100;await save(table,a,b)}
async function removeChapter(c){await db.del('progress',c.id);await db.del('chapters',c.id);await db.rm(c.file_path)}
async function act(a,id){
 const c=C(id),m=M(id),v=D.volumes.find(x=>x.id===id);let t;
 if(a==='enter'){$('#screen')?.remove();tab='Biblioteca';if(location.hash)location.hash='';render();return load()}
 if(a==='tab'){tab=id;if(location.hash)location.hash='';return render()}
 if(a==='open'){location.hash='manga='+id;return}
 if(a==='back'){location.hash='';return}
 if(a==='vol'){location.hash='tomo='+id;return}
 if(a==='selmode'){sel=sel?null:new Set();return render()}
 if(a==='pick'){sel.has(id)?sel.delete(id):sel.add(id);return render()}
 if(a==='merge'){
  const l=D.volumes.filter(x=>sel.has(x.id)).sort(by);if(l.length<2)return say('Elige al menos dos tomos');
  const to=l[0],nums=l.map(x=>x.name.match(/\d+(-\d+)?/)?.[0]),def=nums.every(Boolean)?`Tomo ${nums[0].split('-')[0]}-${nums.at(-1).split('-').pop()}`:to.name;
  const name=await ask('Nombre del tomo unido',def);if(!name)return;
  const moved=ordered(to.manga_id).filter(c=>sel.has(c.volume_id));moved.forEach((c,i)=>{c.volume_id=to.id;c.manual=true;c.position=i+1});
  to.name=name;to.auto=false;await save('volumes',to);await save('chapters',...moved);
  for(const x of l.slice(1)){await db.del('volumes',x.id);if(x.cover_path)await db.rm(x.cover_path)}
  sel=null}
 if(a==='vauto'){v.cover_path=null;v.cover_src=null;failed.clear();await save('volumes',v)}
 if(a==='read'){location.hash='read='+id;return}
 if(a==='close'){location.hash=R.c.volume_id?'tomo='+R.c.volume_id:'manga='+R.c.manga_id;return}
 if(a==='prev')return go(-1);if(a==='next')return go(1);if(a==='pc')return chapter(-1);if(a==='nc')return chapter(1);
 if(a==='vert'){R.vert=!R.vert;localStorage.vaultVert=R.vert?'1':'0';return draw()}
 if(a==='zi'||a==='zo'){R.zoom=Math.max(50,Math.min(300,R.zoom+(a==='zi'?25:-25)));return draw()}
 if(a==='full')return document.fullscreenElement?document.exitFullscreen():$('#rd').requestFullscreen();
 if(a==='usec'){const u=await page(R,R.i);return setCover(M(R.c.manga_id),toBlob(u))}
 if(a==='import'){const f=[...$('#files').files];return f.length?importFiles(f,$('#ttl').value):say('Elige al menos un archivo')}
 if(a==='cfg'){localStorage.vaultCfg=JSON.stringify({url:$('#url').value.trim(),key:$('#key').value.trim()});return location.reload()}
 if(a==='in'||a==='signup'){const cr={email:$('#em').value.trim().toLowerCase(),password:$('#pw').value};if(!cr.email||!cr.password)return say('Escribe tu correo y tu contraseña');const r=await(a==='in'?sb.auth.signInWithPassword(cr):sb.auth.signUp({...cr,options:{emailRedirectTo:APP_URL}}));
  if(r.error)return say(authText(r.error.message),true);
  if(!r.data.session)return say('Revisa tu correo para confirmar la cuenta',true);
  $('#msg').style.display='none';await apply(r.data.session);if(user)welcome();return}
 if(a==='eye'){const i=$('#pw');i.type=i.type==='password'?'text':'password';return}
 if(a==='forgot'){const email=$('#em').value.trim();if(!email)return say('Escribe primero tu correo');ok(await sb.auth.resetPasswordForEmail(email,{redirectTo:APP_URL}));return say('Te enviamos un correo para cambiar la contraseña',true)}
 if(a==='out'){ok(await sb.auth.signOut());return apply(null)}
 if(a==='persist')return say(await navigator.storage.persist()?'Datos protegidos':'El navegador no concedió la protección');
 if(a==='migrate'){
  const skip=new Set((await local.all('chapters')).filter(x=>x.size>MAX).map(x=>x.id));
  for(const tb of T){const rows=await local.all(tb);for(const r of rows){if((tb==='chapters'||tb==='progress')&&skip.has(r.id))continue;for(const p of [r.file_path,r.cover_path,r.default_cover_path])if(p){say('Subiendo '+p,true);const b=await local.get(p);if(b)await cloud.up(p,b)}await cloud.put(tb,[r])}}
  say(skip.size?`Biblioteca subida. ${skip.size} capítulos de más de 50 MB quedaron solo en este dispositivo`:'Biblioteca subida',skip.size);return load()}
 if(a==='up'||a==='down'){await swap('chapters',chs(c.manga_id).filter(x=>x.volume_id===c.volume_id),id,a==='up'?-1:1)}
 if(a==='vup'||a==='vdown')await swap('volumes',vols(v.manga_id),id,a==='vup'?-1:1);
 if(a==='ren'&&(t=await ask('Nombre del capítulo',c.label))){c.label=t;await save('chapters',c)}
 if(a==='vren'&&(t=await ask('Nombre del tomo',v.name))){v.name=t;v.auto=false;await save('volumes',v)}
 if(a==='title'&&(t=await ask('Título',m.title))){m.title=t;await save('mangas',m)}
 if(a==='newv'&&(t=await ask('Nombre del tomo'))){const nid=uid();await save('volumes',{id:nid,manga_id:id,name:t,position:Math.max(0,...vols(id).map(x=>x.position))+1,auto:false,special:await yes('¿Es un tomo especial?')});location.hash='tomo='+nid}
 if(a==='regroup'){m.per_volume=Math.max(1,+$('#per').value||4);await save('mangas',m);await group(id)}
 if(a==='defc'){m.cover_path=null;await save('mangas',m);await autoCover(m)}
 if(a==='nocov'){m.cover_path='';await save('mangas',m)}
 if(a==='vdel'&&await yes('Los capítulos quedarán sin asignar. ¿Eliminar tomo?')){const l=D.chapters.filter(x=>x.volume_id===id);l.forEach(x=>{x.volume_id=null;x.manual=true});await save('chapters',...l);await db.del('volumes',id);if(v.cover_path)await db.rm(v.cover_path);location.hash='manga='+v.manga_id}
 if(a==='delc'&&await yes('¿Borrar este capítulo y su archivo?'))await removeChapter(c);
 if(a==='delm'&&await yes('¿Borrar el manga y todos sus archivos?')){
  for(const x of chs(id))await removeChapter(x);for(const x of vols(id)){await db.del('volumes',x.id);if(x.cover_path)await db.rm(x.cover_path)}
  for(const p of [m.cover_path,m.default_cover_path])if(p)await db.rm(p);await db.del('mangas',id);location.hash=''}
 bc.postMessage(1);await load();
}
const fail=e=>say('Error: '+e.message);
document.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(x){x.blur();act(x.dataset.a,x.dataset.id).catch(fail)}});
document.addEventListener('change',e=>{const x=e.target,d=x.dataset;
 if(x.id==='jump')location.hash='read='+x.value;
 if(d.up&&x.files[0])setCover(M(d.up),x.files[0]).catch(fail);
 if(d.vup&&x.files[0]){const v=D.volumes.find(y=>y.id===d.vup),old=v.cover_path,path=v.manga_id+'/vol-'+uid();db.up(path,x.files[0]).then(()=>{v.cover_path=path;v.cover_src=null;return save('volumes',v)}).then(()=>old&&db.rm(old)).then(load).catch(fail)}
 if(d.addv&&x.files.length){const v=D.volumes.find(y=>y.id===d.addv);importFiles([...x.files],M(v.manga_id).title,v.id).catch(fail)}
 if(d.pull&&x.value){const c=C(x.value);c.volume_id=d.pull;c.manual=true;x.blur();save('chapters',c).then(load).catch(fail)}
 if(d.move){const c=C(d.move);c.volume_id=x.value||null;c.manual=true;x.blur();save('chapters',c).then(load).catch(fail)}
});
document.addEventListener('keydown',e=>{if(R&&e.key==='ArrowRight')go(1);if(R&&e.key==='ArrowLeft')go(-1)});
function route(){const h=location.hash.slice(1);if(h.startsWith('read='))read(h.slice(5)).catch(fail);else{closeReader();sel=null;render();scrollTo(0,0)}}
addEventListener('hashchange',route);
let rt;const refresh=()=>{clearTimeout(rt);rt=setTimeout(()=>load().catch(fail),600)};
bc.onmessage=refresh;
document.addEventListener('visibilitychange',()=>{if(document.hidden||!idb)return;if(sb)sb.auth.getSession().then(r=>apply(r.data.session)).then(refresh).catch(fail);else refresh()});
$('#msg').onclick=()=>$('#msg').style.display='none';
(async()=>{
 const o=indexedDB.open('pirates-vault',1);o.onupgradeneeded=()=>[...T,'files'].forEach(t=>o.result.createObjectStore(t,{keyPath:'id'}));idb=await req(o);
 const {url,key}=cfg();
 const linkError=AUTH.get('error_description')||AUTH.get('error_code')||AUTH.get('error');
 try{
  if(url&&key){sb=supabase.createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'}});
   sb.auth.onAuthStateChange((ev,s)=>setTimeout(async()=>{
    await apply(s);
    if(ev==='PASSWORD_RECOVERY')try{const password=await ask('Escribe tu nueva contraseña (mínimo 6 caracteres)');if(!password)return;ok(await sb.auth.updateUser({password}));say('Contraseña cambiada')}catch(e){fail(e)}
   },0));
   const r=await sb.auth.getSession();if(r.error)say(authText(r.error.message),true);
   let s=r.data.session;
   if(s){const c=await sb.auth.getUser();if([401,403,404].includes(c.error?.status)){await sb.auth.signOut({scope:'local'});s=null;say('Tu sesión ya no es válida. Inicia sesión de nuevo',true)}}
   await apply(s);
  }
  if(!user)await load();
 }catch(e){fail(e);render()}
 if(linkError){location.hash='';say(authText(linkError),true)}
 else if(user&&AUTH.get('type')==='signup')screen('CUENTA CONFIRMADA','Tu correo quedó confirmado.','ENTRAR A LA BÓVEDA');
 route();
})();
</script></body></html>
