/* SauceLab app shell: Home, Library (songs, albums, playlists, imported audio, converter, trash), Notes, mini player */
(()=>{
const AUTH_URL=location.hash+location.search;
function boot(){
const S=window.SL;if(!S||window.__slApp)return;window.__slApp=1;
const $=id=>document.getElementById(id),esc=S.esc,now=()=>Date.now();
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){S.toast('Device storage is full. Delete old memos or songs to free space.',6000);return false}}};
const K={proj:'saucelab-projects',albums:'saucelab-albums',files:'saucelab-files',notes:'saucelab-notes',folders:'saucelab-note-folders',hist:'saucelab-history'};
const fmtDate=t=>t?new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'';
const ago=t=>{if(!t)return'';const s=(now()-t)/1000;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' hr ago';if(s<604800)return Math.floor(s/86400)+' days ago';return fmtDate(t)};
const fmtDur=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const fmtSize=b=>b>1e6?(b/1e6).toFixed(1)+' MB':Math.max(1,Math.round(b/1e3))+' KB';
const hue=s=>{let h=0;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))%360;return h};
const artOK=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const COVC={};function cover(t){if(COVC[t])return COVC[t];let s=0;for(const c of String(t))s=(s*131+c.charCodeAt(0))>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,h=hue(t),h2=(h+35+Math.floor(r()*80))%360,h3=(h+180+Math.floor(r()*60))%360;
 const b=(hh,sat,l)=>`<circle cx="${20+r()*160}" cy="${20+r()*160}" r="${55+r()*55}" fill="hsl(${hh} ${sat}% ${l}%)"/>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><filter id="f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0"/></filter></defs><rect width="200" height="200" fill="hsl(${h} 35% 9%)"/><g filter="url(#f)">${b(h,80,55)}${b(h2,85,50)}${b(h3,60,35)}${b(h,70,30)}</g><rect width="200" height="200" filter="url(#n)"/></svg>`;
 return COVC[t]="url('data:image/svg+xml,"+encodeURIComponent(svg).replace(/'/g,'%27')+"')"}
const artHTML=(o,cls='art')=>{const t=(o&&(o.title||o.name))||'?';return o&&artOK(o.art)?`<img class="${cls}" src="${o.art}" alt="">`:`<div class="${cls} gen cov" style="background-image:${cover(t)}" aria-hidden="true"></div>`};
const NI={profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 13.6c2.9.2 5 2.1 5 4.9"/>',share:'<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',right:'<path d="M9 6l6 6-6 6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-3.5 3.5-5 7-5s6 1.5 7 5"/><circle cx="17" cy="7" r="2.8"/><path d="M17 13c2.5 0 4.2 1.4 5 4"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',studio:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',lib:'<rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1" transform="rotate(-8 17.5 12)"/>',notes:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',down:'<path d="M12 5v14M19 12l-7 7-7-7"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 play:'<path d="M7 4.5v15l13-7.5z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',next:'<path d="M5 4l10 8-10 8zM19 5v14"/>',prev:'<path d="M19 4L9 12l10 8zM5 5v14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 18l-6-6 6-6"/>',
 conv:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',chev:'<path d="M6 9l6 6 6-6"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',fork:'<circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',album:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',dl:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>'};
const ic=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${NI[k]}</svg>`;

/* ---------- shell ---------- */
const views=document.createElement('div');views.id='views';views.innerHTML='<section class="view" id="v-home"></section><section class="view" id="v-library" hidden></section><section class="view" id="v-convert" hidden></section><section class="view" id="v-notes" hidden></section><section class="view" id="v-profile" hidden></section>';
document.body.insertBefore(views,document.body.firstChild);
const nav=document.createElement('nav');nav.id='nav';nav.setAttribute('aria-label','Main');
nav.innerHTML=`<div class="navlogo"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c5 7 10 12.5 10 18a10 10 0 0 1-20 0C6 14.5 11 9 16 2z" fill="var(--acc)"/><path d="M11 20v2M14 16v10M17 18v6M20 15v8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></div>`+[['home','Home'],['library','Library'],['+',''],['convert','Convert'],['notes','Notes'],['profile','Profile']].map(([k,l])=>k==='+'?`<button class="navplus" id="navPlus" aria-label="Create">${ic('plus')}</button>`:k==='convert'?`<a href="#convert" data-v="convert">${ic('conv')}<span>${l}</span></a>`:`<a href="#${k}" data-v="${k}">${ic(k==='library'?'lib':k)}<span>${l}</span></a>`).join('');
{const tb=document.createElement('button');tb.id='navTog';tb.type='button';tb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
 const set=hid=>{document.body.classList.toggle('navhide',hid);tb.title=hid?'Show sidebar':'Hide sidebar';tb.setAttribute('aria-label',tb.title);tb.setAttribute('aria-expanded',String(!hid));try{localStorage.setItem('saucelab-navhide',hid?'1':'0')}catch(e){}dispatchEvent(new Event('resize'))};
 tb.onclick=()=>set(!document.body.classList.contains('navhide'));document.body.appendChild(tb);let v=null;try{v=localStorage.getItem('saucelab-navhide')}catch(e){}set(v==='1')}
document.body.appendChild(nav);
const modal=document.createElement('div');modal.className='amodal';modal.hidden=true;modal.innerHTML='<div class="box" role="dialog" aria-modal="true"></div>';document.body.appendChild(modal);
const mini=document.createElement('div');mini.id='mini';mini.hidden=true;document.body.appendChild(mini);
const artIn=document.createElement('input');artIn.type='file';artIn.accept='image/*';artIn.hidden=true;document.body.appendChild(artIn);
const VIEWS=['home','studio','library','convert','notes','profile'];
function go(v,force){if(document.body.classList.contains('notesover')){document.body.classList.remove('notesover');const vn=$('v-notes');vn.querySelector('.nover-bar')?.remove();if(vn._home)vn._home.appendChild(vn)}if(!VIEWS.includes(v))v='home';if(!force&&document.body.dataset.view==='studio'&&v!=='studio'&&S.dirty){if(location.hash!=='#studio')history.replaceState(null,'','#studio');return guard(()=>go(v,true))}const wasStudio=document.body.dataset.view==='studio';if(v==='studio'&&!wasStudio){try{PL.a.pause();PL.on=false;renderMini()}catch(e){}try{VP.a.pause()}catch(e){}try{document.querySelectorAll('audio,video').forEach(m=>{if(m!==PL.a)m.pause()})}catch(e){}}if(v==='studio'&&!wasStudio&&S.showLoader){S.showLoader(S.project&&S.project.title);clearTimeout(window._ldT);window._ldT=setTimeout(()=>S.hideLoader(),1100)}if(v==='studio')setTimeout(()=>{if(CLOUD.on())COLLAB.join(S.getPid())},400);else if(wasStudio&&v!=='studio')COLLAB.leave();document.body.dataset.view=v;nav.querySelectorAll('a').forEach(a=>{a.classList.toggle('on',a.dataset.v===v);a.toggleAttribute('aria-current',a.dataset.v===v)});
 VIEWS.forEach(k=>{const el=$('v-'+k);if(el)el.hidden=k!==v});if(v==='home')renderHome();if(v==='library')renderLib();if(v==='convert')renderConv();if(v==='notes')renderNotes();if(v==='profile')renderProfile();if(v==='studio'){S.refresh();dispatchEvent(new Event('resize'));if(S.tab==='lyrics')renderStudioLyrics()}
 if(location.hash!=='#'+v)history.replaceState(null,'','#'+v);views.scrollTop=0}
addEventListener('hashchange',()=>go(location.hash.slice(1)));
nav.addEventListener('click',e=>{const a=e.target.closest('a[data-v]');if(!a)return;e.preventDefault();if(a.dataset.v==='library'){lib.tab='songs';lib.album=null;lib.proj=null;lib.filter='all'}go(a.dataset.v)});

/* ---------- modal helpers ---------- */
let modalClose=null;
function openModal(html,bind){const b=modal.firstChild;b.innerHTML=html;modal.hidden=false;bind&&bind(b);const f=b.querySelector('input,textarea,button');f&&f.focus();return b}
function closeModal(){modal.hidden=true;modal.firstChild.innerHTML='';if(modalClose){const c=modalClose;modalClose=null;c()}}
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-x]'))closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
function confirmBox(title,msg,ok='Delete',danger=true){return new Promise(res=>{let done=false;modalClose=()=>{if(!done)res(false)};openModal(`<h2>${esc(title)}</h2><p>${esc(msg)}</p><div class="row2"><button data-x>Cancel</button><button id="mOk" class="${danger?'danger':'cta'}">${esc(ok)}</button></div>`,b=>{b.querySelector('#mOk').onclick=()=>{done=true;modalClose=null;closeModal();res(true)}})})}
function pickArt(){return new Promise(res=>{artIn.value='';artIn.onchange=()=>{const f=artIn.files[0];if(!f)return res(null);const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const c=document.createElement('canvas'),z=320;c.width=c.height=z;const s=Math.min(img.width,img.height),x=c.getContext('2d');x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,z,z);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};img.onerror=()=>{S.toast('That image could not be opened.');res(null)};img.src=u};artIn.click()})}

function guard(next){if(!S.dirty)return next();const t=S.project.title||'Untitled song';
 openModal(`<h2>Save changes to “${esc(t)}”?</h2><p>You have changes that aren’t saved yet. If you leave without saving, they’ll be lost.</p><div class="row2"><button id="gDis" class="danger">Don’t save</button><span style="flex:1"></span><button data-x>Cancel</button><button class="cta" id="gSave">Save</button></div>`,b=>{
  b.querySelector('#gSave').onclick=()=>{S.save();closeModal();S.toast('Saved “'+t+'”');next()};b.querySelector('#gDis').onclick=()=>{S.revert();closeModal();next()}})}
function checkRecovery(){const w=S.workCopy();if(!w)return;const t=S.project.title||'Untitled song';
 openModal(`<h2>Recover unsaved changes?</h2><p>“${esc(t)}” has changes from last time that weren’t saved (maybe the page closed or the browser crashed).</p><div class="row2"><button id="rDis">Discard them</button><button class="cta" id="rRec">Recover</button></div>`,b=>{
  b.querySelector('#rRec').onclick=()=>{S.recoverWork();closeModal();S.toast('Recovered. Tap Save to keep them.')};b.querySelector('#rDis').onclick=()=>{S.discardWork();closeModal()}})}
addEventListener('sl-open',()=>setTimeout(checkRecovery,50));
function chooseSession(title,cb){openModal(`<h2>New song</h2><p>What are you making? You can switch later.</p><div class="igrid">
 <button class="ib" data-ns="artist" style="--c:var(--acc)"><span class="av">${ic('mic')}</span>Artist session<small>Import a beat and record your vocals over it</small></button>
 <button class="ib" data-ns="producer" style="--c:var(--acc2)"><span class="av">${ic('studio')}</span>Producer session<small>Make a beat with drums, 808s, synths and loops</small></button></div><div class="row2"><button data-x>Cancel</button></div>`,b=>b.onclick=e=>{const x=e.target.closest('[data-ns]');if(!x)return;closeModal();cb(x.dataset.ns)})}

function createMenu(){openModal(`<h2>Create</h2><div class="mlist2">
 <button data-c="artist">${ic('mic')}New artist session<small style="margin-left:auto;color:var(--dim)">Record over a beat</small></button>
 <button data-c="producer">${ic('studio')}New producer session<small style="margin-left:auto;color:var(--dim)">Make a beat</small></button>
 <button data-c="note">${ic('notes')}Write lyrics</button><button data-c="imp">${ic('upload')}Import your songs<small style="margin-left:auto;color:var(--dim)">MP3, WAV, M4A</small></button><button data-c="conv">${ic('conv')}Convert a video to MP3</button>
 <button data-c="album">${ic('album')}New album or playlist</button></div><div class="row2"><button data-x>Close</button></div>`,b=>b.onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;const k=c.dataset.c;closeModal();
 if(k==='artist'||k==='producer')newSong('Untitled song',k);else if(k==='note'){go('notes');const n=newNote({});openNote(n.id)}else if(k==='imp')importSongs();else if(k==='conv'){go('convert');return;lib.tab='convert';lib.album=null;go('library')}else editCollection(null,'album')})}
nav.addEventListener('click',e=>{if(e.target.closest('#navPlus'))createMenu();});
window.SLgo=v=>go(v);
{const lg=document.querySelector('header.top .logo');if(lg){const bb=document.createElement('button');bb.id='sBack';bb.setAttribute('aria-label','Back to home');bb.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';bb.onclick=()=>go('home');lg.before(bb)}}
const revs=id=>{try{return JSON.parse(localStorage.getItem('saucelab-revs:'+id)||'[]')}catch(err){return[]}};
window._slVer=id=>versions(id);window._PL=()=>PL;
const VP=window._VP={a:new Audio(),id:null,i:-1,url:null};VP.a.onended=VP.a.onpause=VP.a.onplay=()=>rerender();
async function verBlob(r){S.toast('Preparing this version…',0);const b=await S.bounceJSON(r.json);return b}
async function versionAct(id,i,kind){const rv=revs(id),r=rv[i];if(!r)return;
 if(kind==='play'){if(vOn(id,i)){PL.a.pause();return}const c=PL.q[PL.i];if(c&&c.t==='v'&&c.id===id&&c.i===i&&PL.on){PL.a.play();return}try{VP.a.pause()}catch(e){}await playQueue([{t:'p',id},...rv.map((_,j)=>({t:'v',id,i:j}))],i+1);return}
 if(kind==='menu'){openModal(`<div class="smh"><div><h2>Version ${rv.length-i}</h2><p>Saved ${fmtWhen(r.at)}</p></div></div>
  <div class="smgrp"><button data-v="play">${ic('play')}Play</button><button data-v="open">${ic('studio')}Open in Studio<small>Opens it as a new song, your current one stays as is</small></button><button data-v="restore">${ic('back')}Restore this version<small>Replaces the current one (you can switch back)</small></button></div>
  <div class="smgrp"><button data-v="mp3">${ic('dl')}Download MP3</button><button data-v="wav">${ic('dl')}Download WAV</button></div>`,b=>b.onclick=async ev=>{const x=ev.target.closest('[data-v]');if(!x)return;const k=x.dataset.v;closeModal();
   if(k==='play')return versionAct(id,i,'play');if(k==='restore')return versionAct(id,i,'restore');if(k==='open')return versionAct(id,i,'open');
   try{const b=await verBlob(r),nm=safeName((P.get(id)||{}).title||'Song')+' v'+(rv.length-i);if(k==='wav'){S.saveFile(nm+'.wav',S.toWav(b),'audio/wav');S.toast('Downloaded',1200)}else{const lame=await S.loadLame();S.toast('Encoding MP3…',0);await new Promise(z=>setTimeout(z,20));const mp=await S.toMp3(lame,b,256);S.saveFile(nm+'.mp3',mp.blob||mp,'audio/mpeg');S.toast('Downloaded',1200)}}catch(e){S.toast('Could not export this version')}});return}
 if(kind==='open'||kind==='copy'){VP.a.pause();const j=JSON.parse(r.json);j.title=(j.title||'Untitled song')+' (v'+(rv.length-i)+')';const nid=S.importProjectJSON(j);if(nid){S.toast(kind==='open'?'Opening version '+(rv.length-i):'Copied as a new song');if(kind==='open')openInStudio(nid);else rerender()}return}
  if(!await confirmBox('Restore this version?','Your current version moves into Version history, so you can switch back.','Restore',false))return;
 const doIt=()=>{const cur=localStorage.getItem(PJ(id));rv.splice(i,1);if(cur)rv.unshift({at:now(),json:cur});LS.set('saucelab-revs:'+id,rv.slice(0,10));localStorage.setItem(PJ(id),r.json);try{const j=JSON.parse(r.json);P.upd(id,y=>{y.title=j.title||y.title;y.updated=now();y.tracks=(j.tracks||[]).length})}catch(err){}
  if(id===S.pid)S.open(id);S.toast('Version restored');rerender()};if(id===S.pid)guard(doIt);else doIt()}
function versions(id){lib.proj=id;lib.album=null;go('library')}
const fmtWhen=t=>new Date(t).toLocaleString([],{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
function projectPage(e){const rv=revs(e.id),tn=j=>{try{return JSON.parse(j).tracks.length}catch(err){return 0}};
 return`<button class="linkb" data-backlib>${ic('back')} Library</button><div class="adet pdet" style="margin-top:10px">${artHTML(e)}<div><div class="kind">${e.type==='producer'?'Producer session':e.type==='artist'?'Artist session':'Song'} · ${e.status==='finished'?'Finished':'Draft'}</div><h1>${esc(e.title||'Untitled song')}</h1><p>${esc(e.desc||'')}${e.desc?'<br>':''}Created ${fmtDate(e.created)} · Private (only on this device)</p></div></div>
 <h3 class="vsec">Current version</h3><div class="vcur"><div class="vrow">${artHTML(e)}<div><b>${fmtWhen(e.updated||e.created)}</b><small>${e.tracks||0} tracks${e.bpm?' · '+e.bpm+' BPM':''}${S.pid===e.id&&S.dirty?' · unsaved changes in Studio':''}</small></div></div>
 <div class="btnrow"><button class="cta" data-pst>${ic('studio')}Open in Studio</button><button data-pplay>${ic('play')}Play</button><button data-pdl>${ic('dl')}MP3</button><button data-pmore aria-label="More options">${ic('more')}</button></div></div>
 <h3 class="vsec">Version history <small>${rv.length?rv.length+' saved':''}</small></h3>
 ${rv.length?`<div class="rows">${rv.map((r,i)=>`<div class="row1 vrow2"><span class="num">v${rv.length-i}</span><div><b>${fmtWhen(r.at)}</b><small>${tn(r.json)} tracks</small></div><div class="acts" style="gap:6px"><button data-pv="play" data-i="${i}" class="vplay${vOn(e.id,i)?' on':''}" aria-label="Play version ${rv.length-i}">${ic(vOn(e.id,i)?'pause':'play')}</button><button data-pv="menu" data-i="${i}" class="vmore" aria-label="More for version ${rv.length-i}">${ic('more')}</button></div></div>`).join('')}</div>`:`<div class="empty2"><b>No older versions yet</b>Each time you tap Save in the Studio, the version before it is kept here (the last 10).</div>`}`}

/* ---------- data: projects ---------- */
const P={all:()=>LS.get(K.proj,[]),save:v=>LS.set(K.proj,v),get:id=>P.all().find(p=>p.id===id),live:()=>P.all().filter(p=>!p.deleted),upd(id,f){const a=P.all(),e=a.find(p=>p.id===id);if(e){f(e);P.save(a)}return e}};
const PJ=id=>'saucelab-proj:'+id;
function purgeTrash(){const cut=now()-30*864e5,a=P.all(),keep=[];for(const p of a){if(p.deleted&&p.deleted<cut){try{localStorage.removeItem(PJ(p.id))}catch(e){}S.IDB.del('mix:'+p.id)}else keep.push(p)}if(keep.length!==a.length)P.save(keep)}
function renameProject(id,title){title=(title||'').trim().slice(0,60)||'Untitled song';if(id===S.pid){S.project.title=title;S.save();S.refresh()}else{try{const j=JSON.parse(localStorage.getItem(PJ(id)));j.title=title;localStorage.setItem(PJ(id),JSON.stringify(j))}catch(e){}P.upd(id,e=>e.title=title)}}
function duplicateProject(id){if(id===S.pid)S.save();const src=localStorage.getItem(PJ(id));if(!src)return S.toast('Could not copy that song');const e=P.get(id),nid=S.nid(),j=JSON.parse(src);j.title=(e.title||'Untitled song')+' (copy)';
 if(!LS.set(PJ(nid),j))return;const a=P.all();a.unshift({...e,id:nid,title:j.title,created:now(),updated:now(),opened:0,mixAt:0,fav:false,deleted:0});P.save(a);S.toast('Made a copy: '+j.title)}
async function deleteProject(id){const e=P.get(id);if(!e)return;if(!await confirmBox('Delete “'+(e.title||'Untitled song')+'”?','It moves to Trash in your Library. You can restore it for 30 days.'))return;
 P.upd(id,x=>x.deleted=now());if(id===S.pid){const o=P.live()[0];if(o)S.open(o.id);else S.create('Untitled song')}S.toast('Moved to Trash');rerender()}
function openInStudio(id){if(id===S.pid)return go('studio');guard(()=>{if(S.open(id))go('studio',true)})}
function newSong(title,type){const run=tp=>guard(()=>{const id=S.create(title||'Untitled song',{type:tp});if(id)go('studio',true)});if(type)run(type);else chooseSession(title,run);return true}

/* ---------- data: files, albums, history ---------- */
const F={all:()=>LS.get(K.files,[]),save:v=>LS.set(K.files,v),get:id=>F.all().find(f=>f.id===id)};
const A={all:()=>LS.get(K.albums,[]),save:v=>LS.set(K.albums,v),get:id=>A.all().find(a=>a.id===id),upd(id,f){const a=A.all(),e=a.find(x=>x.id===id);if(e){f(e);e.updated=now();A.save(a)}return e}};
const itemMeta=it=>{if(!it)return null;if(it.t==='v'){const p=P.get(it.id),rv=revs(it.id),r=rv[it.i];return p&&r?{title:(p.title||'Untitled song')+' · v'+(rv.length-it.i),sub:'Version saved '+fmtWhen(r.at),art:p.art}:null}if(it.t==='f'){const p=FD.posts.find(x=>x.id===it.id);return p&&p.title?{title:p.title,sub:p.author.name||'SauceLab',art:p.art,dur:p.dur}:null}if(it.t==='p'){const p=P.get(it.id);return p&&!p.deleted?{title:p.title||'Untitled song',sub:p.status==='finished'?'Your song':'Draft',art:p.art,dur:p.dur}:null}const f=F.get(it.id);return f?{title:f.name,sub:({beat:'Beat',song:'Song',sample:'Sample'})[f.kind]||'Imported audio',art:f.art,dur:f.dur}:null};

/* ---------- mixes (finished audio of a song) ---------- */
const mixing=new Set();
async function getMix(id,force){const e=P.get(id);if(!e)return null;let r=await S.IDB.get('mix:'+id);if(r&&r.blob&&!force&&r.at>=(e.updated||0))return r;
 if(mixing.has(id)){while(mixing.has(id))await new Promise(z=>setTimeout(z,200));return S.IDB.get('mix:'+id)}
 mixing.add(id);try{S.toast('Mixing “'+(e.title||'Untitled song')+'”…',0);const buf=await S.bounce(id),lame=await S.loadLame();S.toast('Encoding MP3…',0);await new Promise(z=>setTimeout(z,20));
  const blob=S.toMp3(lame,buf,256);r={blob,at:now(),dur:buf.duration};await S.IDB.set('mix:'+id,r);P.upd(id,x=>{x.mixAt=r.at;x.dur=r.dur});S.toast('Ready: '+(e.title||'Untitled song'));return r}
 catch(err){S.toast('Could not mix that song: '+(err&&err.message||'error'),5000);return null}finally{mixing.delete(id)}}

/* ---------- player ---------- */
const PL={q:[],i:-1,a:new Audio(),url:null,on:false};PL.a.preload='auto';
const VCACHE={};async function srcFor(it){if(it.t==='v'){const r=revs(it.id)[it.i];if(!r)return null;const key=it.id+':'+r.at;if(!VCACHE[key]){S.toast('Preparing this version…',0);const b=await S.bounceJSON(r.json);VCACHE[key]=new Blob([S.toWav(b)],{type:'audio/wav'});S.toast('',1)}return VCACHE[key]}if(it.t==='f'){const p=FD.posts.find(x=>x.id===it.id);if(!p)return null;if(p.remote)return p.audio?await (await fetch(p.audio)).blob():null;const r=await S.IDB.get('post:'+p.id);return r&&r.blob}if(it.t==='p'){const r=await getMix(it.id);return r&&r.blob}const r=await S.IDB.get('file:'+it.id);return r&&r.blob}
async function playQueue(q,i=0){PL.q=q.filter(itemMeta);if(!PL.q.length)return S.toast('Nothing to play yet');PL.i=Math.max(0,Math.min(i,PL.q.length-1));await playCur()}
async function playCur(){const it=PL.q[PL.i],m=itemMeta(it);if(!m)return;try{VP.a.pause()}catch(e){}S.pause();PL.on=true;renderMini();let blob=null;try{blob=await srcFor(it)}catch(e){}
 if(!blob){S.toast('Could not play '+m.title);return}if(PL.url)URL.revokeObjectURL(PL.url);PL.url=URL.createObjectURL(blob);PL.a.src=PL.url;try{await PL.a.play()}catch(e){}
 const h=LS.get(K.hist,[]).filter(x=>!(x.t===it.t&&x.id===it.id));h.unshift({t:it.t,id:it.id,at:now()});LS.set(K.hist,h.slice(0,40));
 if('mediaSession'in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:m.title,artist:'SauceLab',album:m.sub,artwork:artOK(m.art)?[{src:m.art,sizes:'320x320',type:'image/jpeg'}]:[]});
  navigator.mediaSession.setActionHandler('play',()=>PL.a.play());navigator.mediaSession.setActionHandler('pause',()=>PL.a.pause());navigator.mediaSession.setActionHandler('nexttrack',()=>step(1));navigator.mediaSession.setActionHandler('previoustrack',()=>step(-1))}catch(e){}}
 renderMini()}
function step(d){if(PL.i+d<0||PL.i+d>=PL.q.length){if(d<0){PL.a.currentTime=0}return}PL.i+=d;playCur()}
PL.a.onended=()=>{if(PL.i<PL.q.length-1)step(1);else renderMini()};PL.a.onplay=PL.a.onpause=()=>{renderMini();if(lib&&lib.proj&&document.body.dataset.view==='library')try{rerender()}catch(e){}};
const vOn=(id,i)=>{const c=PL.q[PL.i];return !!(PL.on&&c&&c.t==='v'&&c.id===id&&c.i===i&&!PL.a.paused)};
PL.a.ontimeupdate=()=>{const r=$('miniSeek');if(r&&!r.matches(':active')){r.max=PL.a.duration||0;r.value=PL.a.currentTime;$('miniT').textContent=fmtDur(PL.a.currentTime)+' / '+fmtDur(PL.a.duration)}};
function renderMini(){const m=itemMeta(PL.q[PL.i]);if(!PL.on||!m){mini.hidden=true;document.body.classList.remove('has-player');return}mini.hidden=false;document.body.classList.add('has-player');const p=!PL.a.paused;
 mini.innerHTML=`${artHTML(m)}<div><b>${esc(m.title)}</b><small>${esc(m.sub)}</small></div><div class="ctl"><button data-p="prev" aria-label="Previous">${ic('prev')}</button><button data-p="pp" class="pp" aria-label="${p?'Pause':'Play'}">${ic(p?'pause':'play')}</button><button data-p="next" aria-label="Next">${ic('next')}</button><button data-p="close" aria-label="Close player">${ic('x')}</button></div>
 <div class="bar"><span id="miniT">${fmtDur(PL.a.currentTime)} / ${fmtDur(PL.a.duration)}</span><input type="range" id="miniSeek" min="0" max="${PL.a.duration||0}" step="0.1" value="${PL.a.currentTime}" aria-label="Seek"></div>`}
mini.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;if(k==='pp')PL.a.paused?PL.a.play():PL.a.pause();else if(k==='next')step(1);else if(k==='prev')PL.a.currentTime>3?PL.a.currentTime=0:step(-1);else{PL.a.pause();PL.on=false;renderMini()}});
mini.addEventListener('input',e=>{if(e.target.id==='miniSeek')PL.a.currentTime=+e.target.value});
['bPlay','bRec'].forEach(id=>{const b=$(id);b&&b.addEventListener('click',()=>{if(!PL.a.paused)PL.a.pause()},true)});

/* ---------- song menu ---------- */
function songMenu(id,fromPage){const e=P.get(id);if(!e)return;const fin=e.status==='finished';
 openModal(`<div class="smh">${artHTML(e)}<div><h2>${esc(e.title||'Untitled song')}</h2><p>${fin?'Finished':'Draft'} · edited ${ago(e.updated)}</p></div></div>
 ${fromPage?'':`<div class="smtop"><button class="cta" data-a="open">${ic('studio')}Open in Studio</button><button data-a="play">${ic('play')}Play</button></div>`}
 <div class="smgrp"><button data-a="details">${ic('notes')}Edit details<small>Name, artwork, description, lyrics</small></button><button data-a="add">${ic('album')}Add to album or playlist</button><button data-a="status">${ic('star')}${fin?'Move back to Drafts':'Mark as finished'}</button></div>
 <div class="smgrp"><button data-a="clip">${ic('share')}Share a clip<small>30-second video for TikTok, Reels or Shorts</small></button><button data-a="save">${ic('dl')}Download<small>MP3 or project file</small></button><button data-a="dup">${ic('plus')}Duplicate</button>${fromPage?'':`<button data-a="ver">${ic('list')}Versions<small>Older saves you can go back to</small></button>`}</div>
 <div class="smgrp"><button data-a="del" class="red">${ic('trash')}Delete</button></div>`,b=>b.onclick=async ev=>{const a=ev.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;closeModal();
  if(k==='open')openInStudio(id);else if(k==='play')playQueue([{t:'p',id}]);else if(k==='details')songDetails(id);else if(k==='status'){P.upd(id,x=>x.status=fin?'draft':'finished');S.toast(fin?'Moved to Drafts':'Marked as finished');rerender()}
  else if(k==='add')addToCollection([{t:'p',id}]);else if(k==='ver')versions(id);else if(k==='dup'){duplicateProject(id);rerender()}else if(k==='save')saveChoice(id);else if(k==='clip')clipMaker(id);else if(k==='del')deleteProject(id)})}
function coverOf(e){if(e&&e.art&&artOK(e.art))return e.art;const c=cover((e&&(e.title||e.name))||'?');const m=c.match(/url\('(.*)'\)/);return m?m[1].replace(/%27/g,"'"):''}
async function clipMaker(id){const e=P.get(id);if(!e)return;S.toast('Getting your song ready…',0);let buf;try{buf=await S.bounce(id)}catch(err){S.toast('Could not load this song');return}S.toast('',1);
 const D=buf.duration,L=Math.min(30,D);let st=Math.max(0,Math.min(D-L,D*.3));
 openModal(`<h2>Share a clip</h2><p>Pick the best ${Math.round(L)} seconds. SauceLab makes a vertical video with your cover and a moving waveform.</p>
 <div class="clipw"><canvas id="clipPrev" width="270" height="480"></canvas><div class="clipc"><label class="f"><span>Starts at <b id="clipSt"></b></span><input type="range" id="clipR" min="0" max="${Math.max(0,D-L).toFixed(1)}" step="0.5" value="${st.toFixed(1)}"></label>
 <button id="clipHear">${ic('play')}Hear this part</button><label class="f"><span>Caption</span><input type="text" id="clipCap" maxlength="40" value="${esc((e.title||'Untitled song'))}"></label><p class="dim" id="clipStat">The video records in real time, so it takes about ${Math.round(L)} seconds.</p></div></div>
 <div class="row2"><button data-x>Cancel</button><span class="sp"></span><button class="cta" id="clipGo">${ic('share')}Make video</button></div>`,box=>{
  const cv=box.querySelector('#clipPrev'),fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');let au=null;
  const img=new Image();const cs=coverOf(e);if(cs)img.src=cs;
  const drawFrame=(x,W,H,lv,cap,t)=>{x.fillStyle='#0b0b0e';x.fillRect(0,0,W,H);if(img.complete&&img.naturalWidth){x.save();x.filter='blur('+Math.round(W/12)+'px) brightness(.55)';x.drawImage(img,-W*.25,-H*.05,W*1.5,H*1.1);x.restore();const s=W*.72;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=W/12;x.beginPath();x.roundRect((W-s)/2,H*.2,s,s,W/30);x.clip();x.drawImage(img,(W-s)/2,H*.2,s,s);x.restore()}
   x.fillStyle='#fff';x.textAlign='center';x.font='700 '+Math.round(W/14)+'px Geist,Manrope,sans-serif';x.fillText(cap,W/2,H*.2+W*.72+W*.15);x.font='500 '+Math.round(W/26)+'px Geist,Manrope,sans-serif';x.fillStyle='rgba(255,255,255,.7)';x.fillText('made on SauceLab',W/2,H*.2+W*.72+W*.23);
   const n=32,bw=W*.7/n,y0=H*.86;for(let i=0;i<n;i++){const v=lv?lv[i]:.15+.1*Math.sin(i*.7+t*3);const bh=Math.max(4,v*H*.12);x.fillStyle='rgba(255,255,255,'+(.55+.45*v)+')';x.beginPath();x.roundRect(W*.15+i*bw+bw*.2,y0-bh/2,bw*.6,bh,bw*.3);x.fill()}};
  const upd=()=>{st=+box.querySelector('#clipR').value;box.querySelector('#clipSt').textContent=fmt(st)+' – '+fmt(st+L);drawFrame(cv.getContext('2d'),270,480,null,box.querySelector('#clipCap').value,0)};
  img.onload=upd;box.querySelector('#clipR').oninput=upd;box.querySelector('#clipCap').oninput=upd;upd();
  box.querySelector('#clipHear').onclick=()=>{const c=S.ensureAC();if(au){try{au.stop()}catch(err){}au=null;return}au=c.createBufferSource();au.buffer=buf;au.connect(c.destination);au.start(0,st,Math.min(8,L));au.onended=()=>au=null};
  box.querySelector('#clipGo').onclick=async()=>{const go=box.querySelector('#clipGo');go.disabled=true;if(au){try{au.stop()}catch(err){}}
   const W=720,H=1280,can=document.createElement('canvas');can.width=W;can.height=H;const x=can.getContext('2d'),c=S.ensureAC(),src=c.createBufferSource(),an=c.createAnalyser(),dst=c.createMediaStreamDestination();src.buffer=buf;an.fftSize=128;src.connect(an);an.connect(dst);
   const vs=can.captureStream(30),ms=new MediaStream([...vs.getVideoTracks(),...dst.stream.getAudioTracks()]),types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1.42E01E,opus','video/mp4;codecs=avc1,opus','video/mp4','video/webm;codecs=vp9,opus','video/webm'],mt=types.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
   if(!mt){S.toast('This browser can’t make videos. Try Chrome or Safari.');go.disabled=false;return}
   const rec=new MediaRecorder(ms,{mimeType:mt,videoBitsPerSecond:3e6}),chunks=[];rec.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);const cap=box.querySelector('#clipCap').value,fd=new Uint8Array(an.frequencyBinCount),stat=box.querySelector('#clipStat');
   let raf,t0;const loop=()=>{an.getByteFrequencyData(fd);const lv=[];for(let i=0;i<32;i++)lv.push(fd[Math.floor(i*fd.length/40)]/255);const el=c.currentTime-t0;drawFrame(x,W,H,lv,cap,el);stat.textContent='Recording… '+Math.max(0,Math.ceil(L-el))+' s left';raf=setTimeout(loop,33)};
   rec.start(500);t0=c.currentTime;src.start(0,st,L);loop();
   let done=false;const fin=()=>{if(done)return;done=true;setTimeout(()=>{clearTimeout(raf);try{src.stop()}catch(err){}if(rec.state!=='inactive')rec.stop()},250)};src.onended=fin;setTimeout(fin,(L+.3)*1000);
   rec.onstop=async()=>{const ext=mt.includes('mp4')?'mp4':'webm',blob=new Blob(chunks,{type:mt.split(';')[0]}),nm=(safeName(e.title||'SauceLab clip')||'clip')+'.'+ext,file=new File([blob],nm,{type:blob.type});closeModal();
    try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:e.title||'SauceLab clip'});return}}catch(err){}
    S.saveFile(nm,blob,blob.type);S.toast(ext==='webm'?'Video saved. TikTok and Instagram take it as is on most phones.':'Video saved',2600)}}})}
function saveChoice(id){const e=P.get(id);openModal(`<h2>Download</h2><p>${esc(e.title||'Untitled song')}</p><div class="smgrp"><button data-k="mp3">${ic('dl')}MP3 audio<small>To listen anywhere or share</small></button><button data-k="pf">${ic('dl')}SauceLab project file<small>To open and keep working on another device</small></button></div><div class="row2"><button data-x>Cancel</button></div>`,b=>b.onclick=async ev=>{const a=ev.target.closest('[data-k]');if(!a)return;closeModal();
  if(a.dataset.k==='pf'){const j=localStorage.getItem(PJ(id));if(j)S.saveFile(safeName(e.title)+'.saucelab.json',j,'application/json');S.toast('Recordings stay on this device. Export MP3 to share the audio.',5000)}else{const r=await getMix(id);if(r)S.saveFile(safeName(e.title)+'.mp3',r.blob,'audio/mpeg')}})}
const safeName=s=>String(s||'my-song').replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'my-song';
function songDetails(id){const e=P.get(id);let art=e.art;const linked=notes().filter(n=>n.project===id);
 openModal(`<h2>Song details</h2><div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:start;margin-top:10px"><div id="dArt">${artHTML({...e,art})}</div><div><button id="dPick">${ic('upload')}Choose artwork</button>${art?' <button id="dRm">Remove</button>':''}<p style="margin-top:8px;font-size:12px">Created ${fmtDate(e.created)}${e.dur?' · '+fmtDur(e.dur):''}</p></div></div>
 <label class="fl">Title<input type="text" id="dT" value="${esc(e.title||'')}" maxlength="60"></label><label class="fl">Description<textarea id="dD" maxlength="500" placeholder="What’s this song about?">${esc(e.desc||'')}</textarea></label>
 <p>Lyrics: ${linked.map(n=>`<button class="linkb" data-n="${n.id}">${esc(n.title||'Untitled note')}</button>`).join(' ')} <button class="linkb" id="dLyr">+ Write lyrics</button></p>
 <div class="row2"><button data-x>Cancel</button><button class="cta" id="dSave">Save</button></div>`,b=>{
  b.querySelector('#dPick').onclick=async()=>{const u=await pickArt();if(u){art=u;b.querySelector('#dArt').innerHTML=artHTML({...e,art})}};const rm=b.querySelector('#dRm');if(rm)rm.onclick=()=>{art='';b.querySelector('#dArt').innerHTML=artHTML({...e,art:''})};
  b.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{closeModal();go('notes');openNote(x.dataset.n)});b.querySelector('#dLyr').onclick=()=>{closeModal();const n=newNote({title:e.title||'Untitled song',project:id});go('notes');openNote(n.id)};
  b.querySelector('#dSave').onclick=()=>{renameProject(id,b.querySelector('#dT').value);P.upd(id,x=>{x.desc=b.querySelector('#dD').value.slice(0,500);x.art=art||''});closeModal();rerender();renderMini();S.toast('Saved')}})}
function addToCollection(items){const all=A.all();
 openModal(`<h2>Add to…</h2><div class="mlist2">${all.map(a=>`<button data-al="${a.id}">${ic(a.type==='album'?'album':'list')}${esc(a.name)} <small style="margin-left:auto;color:var(--dim)">${a.items.length} songs</small></button>`).join('')||'<p>No albums or playlists yet.</p>'}
 <button data-new="album">${ic('plus')}New album</button><button data-new="playlist">${ic('plus')}New playlist</button></div><div class="row2"><button data-x>Close</button></div>`,b=>b.onclick=e=>{const al=e.target.closest('[data-al]'),nw=e.target.closest('[data-new]');
  if(al){let added=0;A.upd(al.dataset.al,x=>{for(const it of items)if(!x.items.some(y=>y.t===it.t&&y.id===it.id)){x.items.push(it);added++}});closeModal();S.toast(added?'Added to '+A.get(al.dataset.al).name:'Already there');rerender()}
  if(nw){closeModal();editCollection(null,nw.dataset.new,items)}})}
function editCollection(id,type,items){const e=id?A.get(id):{name:'',desc:'',art:'',type,items:items||[]};let art=e.art;
 openModal(`<h2>${id?'Edit':'New'} ${e.type}</h2><div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:center;margin-top:10px"><div id="cArt">${artHTML({name:e.name||'?',art})}</div><div><button id="cPick">${ic('upload')}Choose artwork</button></div></div>
 <label class="fl">Name<input type="text" id="cN" value="${esc(e.name)}" maxlength="60" placeholder="${e.type==='album'?'Chapter One':'Late night vibes'}"></label><label class="fl">Description<textarea id="cD" maxlength="500">${esc(e.desc||'')}</textarea></label>
 <div class="row2">${id?'<button id="cDel" class="danger">Delete</button><span style="flex:1"></span>':''}<button data-x>Cancel</button><button class="cta" id="cSave">${id?'Save':'Create'}</button></div>`,b=>{
  b.querySelector('#cPick').onclick=async()=>{const u=await pickArt();if(u){art=u;b.querySelector('#cArt').innerHTML=artHTML({name:b.querySelector('#cN').value||'?',art})}};
  const d=b.querySelector('#cDel');if(d)d.onclick=async()=>{closeModal();if(await confirmBox('Delete “'+e.name+'”?','Only the '+e.type+' is deleted. The songs in it stay in your Library.')){A.save(A.all().filter(x=>x.id!==id));lib.album=null;rerender();S.toast('Deleted')}};
  b.querySelector('#cSave').onclick=()=>{const name=b.querySelector('#cN').value.trim().slice(0,60);if(!name)return S.toast('Give it a name');
   if(id)A.upd(id,x=>{x.name=name;x.desc=b.querySelector('#cD').value.slice(0,500);x.art=art||''});else{const a=A.all(),nid=S.nid();a.unshift({id:nid,type:e.type,name,desc:b.querySelector('#cD').value.slice(0,500),art:art||'',items:e.items,fav:false,created:now(),updated:now()});A.save(a);lib.tab=e.type==='album'?'albums':'playlists';lib.album=nid}
   closeModal();if(document.body.dataset.view!=='library')go('library');else rerender();S.toast(id?'Saved':'Created '+name)}})}

/* ---------- home ---------- */
function rerender(){const v=document.body.dataset.view;if(v==='profile')renderProfile();if(v==='home')renderHome();else if(v==='library')renderLib();else if(v==='notes')renderNotesList()}
function songCard(p){return`<div class="pc" data-open="${p.id}" role="button" tabindex="0">${artHTML(p)}${p.status==='finished'?'<span class="badge">Finished</span>':p.type?`<span class="badge">${p.type==='artist'?'Artist':'Producer'}</span>`:''}<button class="more" data-menu="${p.id}" aria-label="More options">${ic('more')}</button><b>${esc(p.title||'Untitled song')}</b><small>${ago(p.updated)}</small></div>`}
function colCard(a){return`<div class="pc" data-col="${a.id}" role="button" tabindex="0">${artHTML(a)}<b>${esc(a.name)}</b><small>${a.type==='album'?'Album':'Playlist'} · ${a.items.length} songs</small></div>`}
const LINES=['What are we cooking today?','What kind of beat are we cooking up?','Pick up where you left off.','Got a hook stuck in your head? Get it down.','Who’s getting a feature today?','Time to make a hit.','Lay a verse down while it’s fresh.','What are we making today?','New day, new record.','Let’s finish that song.'];
const HOMELINE=LINES[Math.floor(Math.random()*LINES.length)];
/* ---------- profile ---------- */
const ME_KEY='saucelab-profile';const ME={get(){try{return JSON.parse(localStorage.getItem(ME_KEY))||{}}catch(e){return{}}},set(o){try{localStorage.setItem(ME_KEY,JSON.stringify(o));return true}catch(e){S.toast('Couldn’t save: storage is full');return false}}};
const LB_KEY='saucelab-labels';const LB={all(){try{return JSON.parse(localStorage.getItem(LB_KEY))||[]}catch(e){return[]}},save(a){try{localStorage.setItem(LB_KEY,JSON.stringify(a));return true}catch(e){S.toast('Couldn’t save: storage is full');return false}}};
const ROLES=['Artist','Producer','Songwriter','Engineer','DJ'],LTYPES=['Label','Band','Group','Duo'];let ptab='songs';
const avatarHTML=(me,cls='pav')=>me.photo?`<img class="${cls}" src="${me.photo}" alt="">`:`<div class="${cls} gen" style="background-image:${cover((me.name||'You')+'·me')}" aria-hidden="true"></div>`;
function pickImage(size,aspect,cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;const img=new Image();img.src=URL.createObjectURL(f);try{await img.decode()}catch(e){return S.toast('That image couldn’t be opened')}
 const W=size,H=Math.round(size/aspect),c=document.createElement('canvas');c.width=W;c.height=H;const r=Math.max(W/img.width,H/img.height),w=img.width*r,h=img.height*r;c.getContext('2d').drawImage(img,(W-w)/2,(H-h)/2,w,h);cb(c.toDataURL('image/jpeg',.84))};i.click()}
/* ===== Accounts (Supabase email + password) ===== */
const SB_URL='https://wexjsysubwbpfpgiceyn.supabase.co',SB_KEY='sb_publishable_6XiaD3QTJ4j8BQlak-QawQ_nsXr4Q_g';/* fill in: Supabase Project URL and anon/publishable key */
const SITE='https://saucelab-i95s.netlify.app/';
const AUTH={client:null,user:null,ready:false,async init(){if(!SB_URL||!SB_KEY){this.ready=true;return}
 try{const m=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');const safeStore={getItem:k=>{try{return localStorage.getItem(k)}catch(e){return null}},removeItem:k=>{try{localStorage.removeItem(k)}catch(e){}},setItem:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){/* storage full: trim old song versions, then retry so the sign-in is kept */try{for(let i=0;i<localStorage.length;i++){const kk=localStorage.key(i);if(kk&&kk.startsWith('saucelab-revs:')){const r=JSON.parse(localStorage.getItem(kk)||'[]');localStorage.setItem(kk,JSON.stringify(r.slice(0,2)))}}localStorage.setItem(k,v)}catch(e2){console.warn('session not saved',e2)}}}};
   this.client=m.createClient(SB_URL,SB_KEY,{auth:{detectSessionInUrl:false,persistSession:true,autoRefreshToken:true,storage:safeStore,storageKey:'saucelab-auth'}});
   try{const old=Object.keys(localStorage).find(k=>/^sb-.*-auth-token$/.test(k));if(old&&!localStorage.getItem('saucelab-auth')){localStorage.setItem('saucelab-auth',localStorage.getItem(old))}}catch(e){}
  const P=new URLSearchParams((AUTH_URL.split('#')[1]||'').replace(/^[^=]*?(access_token|error)/,'$1'));
  if(P.get('access_token')&&P.get('refresh_token')){const r=await this.client.auth.setSession({access_token:P.get('access_token'),refresh_token:P.get('refresh_token')});if(!r.error)setTimeout(()=>welcomeIn(P.get('type')),400)}
  else if(P.get('error_description'))setTimeout(()=>authProblem(P.get('error_description').replace(/\+/g,' ')),400);
  const {data}=await this.client.auth.getSession();this.user=data.session?data.session.user:null;
  this.client.auth.onAuthStateChange((_e,s)=>{const was=this.user;this.user=s?s.user:null;if(this.user)syncProfile(true);if(this.user&&!was){setTimeout(async()=>{await CLOUD.pull();const pj=localStorage.getItem('saucelab-pending-join');if(pj){localStorage.removeItem('saucelab-pending-join');history.replaceState(null,'','?join='+pj+location.hash);joinFromLink()}else joinFromLink();if(document.body.dataset.view==='studio')COLLAB.join(S.getPid())},300)}if(!this.user){COLLAB.leave()}COLLAB.pill();const v=document.body.dataset.view;if(v==='profile')renderProfile();if(v==='home')renderHome()});
  if(this.user)syncProfile(true)}catch(e){console.warn('auth',e)}this.ready=true;if(document.body.dataset.view==='profile')renderProfile()}};
AUTH.init();
function welcomeIn(type){openModal(`<div class="au au-done"><div class="au-badge">${ic('check')}</div><h2>${type==='recovery'?'Choose a new password':'You’re in!'}</h2><p>${type==='recovery'?'Set a new password for your account.':'Your email is confirmed and you’re signed in to SauceLab.'}</p>${type==='recovery'?`<label class="au-f"><span>New password</span><input type="password" id="auNP" minlength="8" autocomplete="new-password"></label><p class="auerr" id="auErr"></p><button class="cta authgo" id="auNPgo">Save password</button>`:`<button class="cta authgo" id="auSetup">Set up your profile</button><button class="au-link" data-x>Maybe later</button>`}</div>`,b=>{
 const s=b.querySelector('#auSetup');if(s)s.onclick=()=>{closeModal();go('profile');editProfile()};
 const n=b.querySelector('#auNPgo');if(n)n.onclick=async()=>{const pw=$('auNP').value;if(pw.length<8){$('auErr').textContent='At least 8 characters.';return}const r=await AUTH.client.auth.updateUser({password:pw});if(r.error){$('auErr').textContent=r.error.message;return}closeModal();S.toast('Password updated')}})}
function authProblem(msg){openModal(`<div class="au au-done"><div class="au-badge warn">!</div><h2>That link didn’t work</h2><p>${esc(/expired|invalid/i.test(msg)?'The link expired or was already used. If you already confirmed, just sign in.':msg)}</p><button class="cta authgo" data-auth="in">Sign in</button><button class="au-link" data-auth="up">Create account</button></div>`)}
function authCard(){if(!SB_URL||AUTH.user)return'';if(!AUTH.ready)return`<div class="acard"><small class="dim">Checking your account…</small></div>`;
 return`<div class="acard2"><div class="acard2-t"><b>Join SauceLab</b><small>Save your profile, post to the feed and use your account on any device. Free forever.</small></div><div class="acard2-b"><button class="cta" data-auth="up">Create account</button><button data-auth="in">Sign in</button></div></div>`}
const AUTH_LOGO=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c5 7 10 12.5 10 18a10 10 0 0 1-20 0C6 14.5 11 9 16 2z" fill="var(--acc)"/><path d="M11 20v2M14 16v10M17 18v6M20 15v8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
function authSheet(mode,email){const up=mode==='up',fg=mode==='forgot',ck=mode==='check';email=email||'';
 if(ck)return openModal(`<div class="au au-done"><div class="au-badge mail">${ic('chat')}</div><h2>Check your email</h2><p>We sent a confirmation link to <b>${esc(email)}</b>. Tap <b>Confirm email address</b> in that email and SauceLab opens signed in.</p>
  <ol class="au-steps"><li>Open the email from Supabase Auth (check spam too)</li><li>Tap Confirm email address</li><li>You’re in. If it opens in another browser, just sign in here.</li></ol>
  <button class="cta authgo" data-am="in">I confirmed it, sign me in</button><button class="au-link" id="auRes">Resend the email</button><p class="auerr" id="auErr"></p></div>`,b=>{b.querySelectorAll('[data-am]').forEach(x=>x.onclick=()=>{closeModal();authSheet('in',email)});
  b.querySelector('#auRes').onclick=async e=>{e.target.disabled=true;const r=await AUTH.client.auth.resend({type:'signup',email,options:{emailRedirectTo:SITE}});$('auErr').textContent=r.error?r.error.message:'Sent again. It can take a minute.';$('auErr').classList.toggle('ok',!r.error)}});
 openModal(`<div class="au"><div class="au-hero"><span class="au-logo">${AUTH_LOGO}</span><h2>${fg?'Reset your password':up?'Create your account':'Welcome back'}</h2><p>${fg?'We’ll email you a link to choose a new one.':up?'Make music, post it and keep it on every device. Free, no ads.':'Sign in to pick up where you left off.'}</p></div>
 ${fg?'':`<div class="au-tabs" role="tablist"><button role="tab" data-am="in" class="${up?'':'on'}">Sign in</button><button role="tab" data-am="up" class="${up?'on':''}">Create account</button></div>`}
 <label class="au-f"><span>Email</span><input type="email" id="auE" autocomplete="email" placeholder="you@email.com" value="${esc(email)}" required></label>
 ${fg?'':`<label class="au-f"><span>Password</span><div class="au-pw"><input type="password" id="auP" autocomplete="${up?'new-password':'current-password'}" minlength="8" placeholder="${up?'At least 8 characters':'Your password'}" required><button type="button" class="au-eye" id="auEye">Show</button></div></label>${up?'<div class="au-str"><i id="auStr"></i></div>':''}`}
 <p class="auerr" id="auErr" role="alert"></p>
 <button class="cta authgo" id="auGo">${fg?'Send reset link':up?'Create account':'Sign in'}</button>
 <div class="au-alt">${fg?'<button data-am="in">Back to sign in</button>':up?'':'<button data-am="forgot">Forgot password?</button>'}</div></div>`,b=>{
  b.querySelectorAll('[data-am]').forEach(x=>x.onclick=()=>{const e=$('auE').value.trim();closeModal();authSheet(x.dataset.am,e)});
  const eye=$('auEye');if(eye)eye.onclick=()=>{const p=$('auP');p.type=p.type==='password'?'text':'password';eye.textContent=p.type==='password'?'Show':'Hide'};
  const st=$('auStr');if(st)$('auP').oninput=e=>{const v=e.target.value,s=(v.length>=8)+(v.length>=12)+/[0-9]/.test(v)+/[^A-Za-z0-9]/.test(v)+/[A-Z]/.test(v);st.style.width=Math.min(100,s*20)+'%';st.style.background=s<2?'#ff5a5a':s<4?'#ffc93c':'#38d39f'};
  const go2=async()=>{const e=$('auE').value.trim(),pw=$('auP')?$('auP').value:'',err=$('auErr');err.textContent='';if(!/^\S+@\S+\.\S+$/.test(e)){err.textContent='Enter a valid email.';return}if(!fg&&pw.length<8){err.textContent='Password needs at least 8 characters.';return}
   const c=AUTH.client;if(!c){err.textContent='Accounts are still loading. Try again in a second.';return}const btn=$('auGo'),lbl=btn.textContent;btn.disabled=true;btn.textContent='One sec…';
   try{let r;if(fg)r=await c.auth.resetPasswordForEmail(e,{redirectTo:SITE});else if(up)r=await c.auth.signUp({email:e,password:pw,options:{emailRedirectTo:SITE}});else r=await c.auth.signInWithPassword({email:e,password:pw});
    if(r.error)throw r.error;closeModal();
    if(fg)S.toast('Check your email for a reset link.',5000);else if(up&&!r.data.session)authSheet('check',e);else{S.toast(up?'Account created. You’re signed in.':'Signed in',3000);if(up){go('profile');editProfile()}else renderProfile()}}
   catch(x){const m=x.message||'';err.textContent=/confirm/i.test(m)?'Confirm your email first. Check your inbox for the link.':/invalid login/i.test(m)?'Wrong email or password.':/registered|exists/i.test(m)?'That email already has an account. Sign in instead.':/rate|limit|seconds/i.test(m)?'Too many tries. Wait a minute and try again.':m||'Something went wrong. Try again.';btn.disabled=false;btn.textContent=lbl}};
  $('auGo').onclick=go2;b.querySelectorAll('input').forEach(i=>i.onkeydown=ev=>{if(ev.key==='Enter')go2()});setTimeout(()=>(email&&$('auP')?$('auP'):$('auE')).focus(),30)})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-auth]');if(!b)return;closeModal();const k=b.dataset.auth;if(k==='out'){if(AUTH.client)await AUTH.client.auth.signOut();AUTH.user=null;renderProfile();S.toast('Signed out')}else authSheet(k)});
const ACCS=[['#ff5a36','Sauce'],['#ff3b5c','Cherry'],['#ff4fa3','Pink'],['#a855f7','Purple'],['#5b7cff','Blue'],['#16b8d4','Teal'],['#22c55e','Green'],['#f5b416','Gold']];
const MOODS={dark:['Studio dark',{}],black:['Pure black',{'--bg':'#000000','--panel':'#0b0b0d','--panel2':'#141417','--raise':'#141417','--card':'#0b0b0d','--chip':'#141417'}],midnight:['Midnight',{'--bg':'#080c18','--panel':'#0f1528','--panel2':'#18203a','--raise':'#18203a','--card':'#0f1528','--chip':'#18203a'}],plum:['Spectra',{'--bg':'#13081a','--panel':'#1c0e25','--panel2':'#2a1535','--raise':'#2a1535','--card':'#1c0e25','--chip':'#2a1535'}],forest:['Forest',{'--bg':'#07110c','--panel':'#0d1a13','--panel2':'#14261c','--raise':'#14261c','--card':'#0d1a13','--chip':'#14261c'}]};
const SLtheme=window.SLtheme={get(){let t={};try{t=JSON.parse(localStorage.getItem('saucelab-theme')||'{}')}catch(e){}if(!t.acc){t.acc=LS.get('saucelab-acc','')||localStorage.getItem('saucelab-accent')||'#ff5a36'}return t},
 set(k,v){const t=SLtheme.get();t[k]=v;try{localStorage.setItem('saucelab-theme',JSON.stringify(t));if(k==='acc'){localStorage.setItem('saucelab-accent',v);LS.set('saucelab-acc',v)}}catch(e){}SLtheme.apply()},
 apply(){const t=SLtheme.get(),R=document.documentElement.style;R.setProperty('--acc',t.acc);Object.values(MOODS).forEach(([,v])=>Object.keys(v).forEach(k=>R.removeProperty(k)));const m=MOODS[t.mood]||MOODS.dark;Object.entries(m[1]).forEach(([k,v])=>R.setProperty(k,v));document.body&&(document.body.dataset.mood=t.mood||'dark');const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=m[1]['--bg']||'#0d0c10';try{window.dispatchEvent(new Event('sl-theme'))}catch(e){}}};
function applyAcc(){SLtheme.apply()}applyAcc();
function settings(page){const me=ME.get(),u=AUTH.user,row=(k,i,l,sub='')=>`<button class="st-row" data-st="${k}"><i>${ic(i)}</i><span><b>${l}</b>${sub?`<small>${sub}</small>`:''}</span>${ic('right')}</button>`,back=`<button class="cmp-x st-back" data-st="main">${ic('back')}</button>`;let h='';
 if(!page||page==='main')h=`<div class="cmp-top"><button data-x class="cmp-x">Close</button><b>Settings</b><span></span></div><div class="st-body">
  <button class="st-me" data-st="profile">${avatarHTML(me,'st-av')}<span><b>${esc(me.name||'Your name')}</b><small>${me.handle?'@'+esc(me.handle):'Set a username'}${u?' · '+esc(u.email):''}</small></span>${ic('right')}</button>
  ${u?'':`<div class="acard2 st-in"><div class="acard2-t"><b>You’re not signed in</b><small>Sign in to save your account and post to the feed.</small></div><div class="acard2-b"><button class="cta" data-auth="up">Create account</button><button data-auth="in">Sign in</button></div></div>`}
  <div class="st-grp">${u?row('account','user','Account',esc(u.email))+row('password','lock','Change password'):''}${row('liked','heart','Liked posts')}</div>
  <div class="st-grp">${row('appearance','star','Appearance','Accent color')}${row('storage','dl','Storage & cache')}</div>
  <div class="st-grp">${row('help','chat','Help & FAQ')}${row('about','file','About SauceLab')}</div>
  ${u?`<button class="st-out" data-auth="out">Sign out</button>`:''}<p class="st-ver">SauceLab · free forever, no ads</p></div>`;
 else if(page==='account')h=`<div class="cmp-top">${back}<b>Account</b><span></span></div><div class="st-body"><div class="st-grp st-info"><div><small>Email</small><b>${esc(u.email)}</b></div><div><small>Member since</small><b>${fmtDate(Date.parse(u.created_at))}</b></div></div>
  <h3 class="pe2-h">Change email</h3><div class="st-grp st-pad"><input type="email" id="stEm" placeholder="New email"><button class="cta" id="stEmGo">Send confirmation</button><p class="auerr" id="stErr"></p></div></div>`;
 else if(page==='password')h=`<div class="cmp-top">${back}<b>Change password</b><span></span></div><div class="st-body"><div class="st-grp st-pad"><label class="pe2-f"><span>New password</span><input type="password" id="stPw" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"></label><label class="pe2-f"><span>Confirm</span><input type="password" id="stPw2" autocomplete="new-password"></label><button class="cta" id="stPwGo">Update password</button><p class="auerr" id="stErr"></p></div></div>`;
 else if(page==='liked'){const lp=FD.posts.filter(p=>p.liked);h=`<div class="cmp-top">${back}<b>Liked posts</b><span></span></div><div class="st-body">${lp.length?`<div class="st-grp">${lp.map(p=>`<button class="cmp-row" data-stp="${p.id}">${p.title?artHTML(p,'cmp-ra'):fav(p.author,'cmp-ra')}<span><b>${esc(p.title||p.text.slice(0,40)||'Post')}</b><small>${esc(p.author.name||'')} · ${ago(p.created)}</small></span>${ic('right')}</button>`).join('')}</div>`:'<div class="fempty"><b>No liked posts yet</b><span>Tap ♥ on posts in the feed and they show up here.</span></div>'}</div>`}
 else if(page==='appearance'){const T=SLtheme.get(),cur=T.acc,custom=!ACCS.some(([c])=>c===cur);h=`<div class="cmp-top">${back}<b>Appearance</b><span></span></div><div class="st-body"><h3 class="pe2-h">Accent color</h3><div class="st-accs">${ACCS.map(([c,l])=>`<button data-acc="${c}" class="${cur===c?'on':''}" style="--c:${c}"><i></i><span>${l}</span></button>`).join('')}<label class="st-cust${custom?' on':''}" style="--c:${cur}"><input type="color" id="stCol" value="${cur}" aria-label="Pick any color"><i></i><span>Custom</span></label></div>
 <h3 class="pe2-h">Background</h3><div class="st-moods">${Object.entries(MOODS).map(([k,[n,v]])=>`<button data-mood="${k}" class="${(T.mood||'dark')===k?'on':''}" style="--mb:${v['--bg']||'#0b0b0e'};--mp:${v['--panel']||'#131317'}"><span class="mprev"><i></i><i></i><i></i></span><b>${n}</b></button>`).join('')}</div><p class="dim" style="font-size:13px">Changes the whole app and the studio on this device.</p></div>`}
 else if(page==='storage')h=`<div class="cmp-top">${back}<b>Storage & cache</b><span></span></div><div class="st-body"><div class="st-grp st-info"><div><small>Used on this device</small><b id="stUse">Checking…</b></div></div><button class="st-row" data-st="cache"><i>${ic('trash')}</i><span><b>Clear app cache</b><small>Frees space and loads the newest version. Your songs, notes and settings stay.</small></span></button></div>`;
 else if(page==='help')h=`<div class="cmp-top">${back}<b>Help & FAQ</b><span></span></div><div class="st-body st-faq">${[['Where are my songs saved?','On this device, in your browser. Export a song or project file to keep a copy anywhere.'],['Why didn’t my confirm email sign me in?','If the link opens in a different browser than the one you signed up in, just come back to SauceLab and sign in. Your email is still confirmed.'],['Can I use plugins I bought (VST/AU)?','Not inside a web app. You can import samples, MIDI, reverb spaces and SauceLab preset packs.'],['How do I get the app on my phone?','In Safari tap Share › Add to Home Screen. SauceLab opens like an app with its own icon.'],['Is SauceLab really free?','Yes. No ads, no subscriptions.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
 else if(page==='about')h=`<div class="cmp-top">${back}<b>About</b><span></span></div><div class="st-body" style="text-align:center"><span class="au-logo big">${AUTH_LOGO}</span><h2 style="margin:8px 0 4px">SauceLab</h2><p class="dim">A free music studio in your browser. Record, make beats, mix, master and share.</p></div>`;
 if(document.querySelector('.amodal:not([hidden]) .stw'))modal.firstChild.innerHTML=`<div class="stw">${h}</div>`;else openModal(`<div class="stw">${h}</div>`);
 const B=modal.firstChild;B.querySelectorAll('[data-st]').forEach(x=>x.onclick=async()=>{const k=x.dataset.st;if(k==='profile'){closeModal();go('profile');return editProfile()}
  if(k==='cache'){try{for(const n of await caches.keys())await caches.delete(n);const rs=await navigator.serviceWorker?.getRegistrations();for(const r of rs||[])await r.update()}catch(e){}S.toast('Cache cleared. Reloading…');setTimeout(()=>location.reload(),900);return}
  if(k==='liked'&&!FD.posts.length)FD.posts=await FEED.list();settings(k)});
 B.querySelectorAll('[data-acc]').forEach(x=>x.onclick=()=>{SLtheme.set('acc',x.dataset.acc);settings('appearance')});B.querySelectorAll('[data-mood]').forEach(x=>x.onclick=()=>{SLtheme.set('mood',x.dataset.mood);settings('appearance')});const cc=B.querySelector('#stCol');if(cc){cc.oninput=()=>{SLtheme.set('acc',cc.value);cc.parentElement.style.setProperty('--c',cc.value)};cc.onchange=()=>settings('appearance')}
 B.querySelectorAll('[data-stp]').forEach(x=>x.onclick=()=>{closeModal();trackPage(x.dataset.stp)});
 if(page==='storage')navigator.storage?.estimate?.().then(e=>{$('stUse').textContent=fmtSize(e.usage||0)});
 const eg=$('stEmGo');if(eg)eg.onclick=async()=>{const v=$('stEm').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){$('stErr').textContent='Enter a valid email.';return}const r=await AUTH.client.auth.updateUser({email:v},{emailRedirectTo:SITE});$('stErr').textContent=r.error?r.error.message:'Check both inboxes to confirm the change.';$('stErr').classList.toggle('ok',!r.error)};
 const pg=$('stPwGo');if(pg)pg.onclick=async()=>{const a=$('stPw').value,b2=$('stPw2').value;if(a.length<8){$('stErr').textContent='At least 8 characters.';return}if(a!==b2){$('stErr').textContent='Passwords don’t match.';return}const r=await AUTH.client.auth.updateUser({password:a});if(r.error){$('stErr').textContent=r.error.message;return}S.toast('Password updated');settings('main')}}
function renderProfile(){const el=$('v-profile'),me=ME.get(),ps=P.all().filter(p=>!p.deleted),albums=A.all(),labels=LB.all(),name=me.name||'Your name';
 const tabs=[['songs','Songs'],['albums','Albums'],['labels','Labels']];let body='';
 if(ptab==='songs')body=ps.length?`<div class="prows">${ps.slice().sort((a,b)=>(b.updated||0)-(a.updated||0)).map(p=>`<button class="prow" data-pp="${p.id}">${artHTML(p,'pra')}<span><b>${esc(p.title||'Untitled song')}</b><small>${p.type==='producer'?'Producer':'Artist'} session · ${p.tracks||0} tracks</small></span>${ic('right')}</button>`).join('')}</div>`:`<div class="pempty">No songs yet. Tap <b>+</b> to start one.</div>`;
 else if(ptab==='albums')body=albums.length?`<div class="cards2">${albums.map(a=>`<button class="pc" data-palb="${a.id}">${artHTML(a)}<b>${esc(a.name||a.title||'Untitled')}</b><small>${(a.items||[]).length} songs</small></button>`).join('')}</div>`:`<div class="pempty">No albums yet. Make one in Library › Albums.</div>`;
 else body=`${labels.map(l=>`<button class="lbcard" data-lb="${l.id}"><span class="lblogo" style="background-image:${l.logo?`url('${l.logo}')`:cover(l.name+'label')}"></span><span class="lbtxt"><small>${esc(l.type)}</small><b>${esc(l.name)}</b><em>${l.members.length} member${l.members.length>1?'s':''} · ${l.catalog.length} release${l.catalog.length===1?'':'s'}</em></span>${ic('right')}</button>`).join('')}
  <button class="lbnew" data-lbnew><span>${ic('plus')}</span><span><b>Start a label, band or group</b><small>You’re the leader. Put your songs and albums under one name.</small></span></button>`;
 el.innerHTML=`<div class="ptop"><h1>Profile</h1><span class="sp"></span><button class="lic" data-pset aria-label="Settings">${ic('gear')}</button></div>`+authCard()+`<div class="pbanner" style="background-image:${me.banner?`url('${me.banner}')`:cover(name+'banner')}"><button class="pban-edit" data-pban>${ic('cam')}<span>Edit banner</span></button></div>
 <div class="phead"><div class="pav-wrap">${avatarHTML(me)}<button class="pav-cam" data-pphoto aria-label="Change profile picture">${ic('cam')}</button></div>
  <div class="pid"><h1>${esc(name)}</h1><div class="phandle">${me.nick?`“${esc(me.nick)}” · `:''}${me.handle?'@'+esc(me.handle):'Add a username'}</div></div></div>
 <div class="pbtns"><button data-pedit>Edit profile</button><button data-pshare>${ic('share')}Share</button></div>
 ${me.location?`<div class="ploc">${esc(me.location)}</div>`:''}${[...(me.talents||me.roles||[])].length?`<div class="proles">${(me.talents||me.roles).map(r=>`<span>${esc(r)}</span>`).join('')}</div>`:''}${(me.genres||[]).length?`<div class="proles gen">${me.genres.map(r=>`<span>${esc(r)}</span>`).join('')}</div>`:''}${Object.keys(me.links||{}).length?`<div class="plinks">${LINKS.filter(([k])=>me.links[k]).map(([k,l])=>`<a href="${esc(/^https?:/.test(me.links[k])?me.links[k]:'https://'+me.links[k])}" target="_blank" rel="noopener">${l}</a>`).join('')}</div>`:''}
 ${me.bio?`<p class="pbio">${esc(me.bio)}</p>`:`<button class="pbio-add" data-pedit>+ Add a bio</button>`}
 <div class="pstats two"><div><b>${ps.length}</b><span>Songs</span></div><div><b>${albums.length}</b><span>Albums</span></div></div>
 <div class="ptabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${ptab===k}" class="${ptab===k?'on':''}" data-ptab="${k}">${l}</button>`).join('')}</div>
 <div class="pbody">${body}</div>`}
const TALENTS=['Vocalist','Rapper','Producer','Songwriter','DJ / Beatmaker','Engineer','Guitarist','Keyboardist','Drummer','Bass player'],LINKS=[['instagram','Instagram','instagram.com/'],['tiktok','TikTok','tiktok.com/@'],['youtube','YouTube','youtube.com/@'],['spotify','Spotify','open.spotify.com/artist/'],['soundcloud','SoundCloud','soundcloud.com/'],['website','Website','yoursite.com']];
function editProfile(){const me=ME.get();let photo=me.photo||'',banner=me.banner||'';const tal=new Set([...(me.roles||[]),...(me.talents||[])].map(x=>x==='Artist'?'Vocalist':x==='DJ'?'DJ / Beatmaker':x)),gen=new Set(me.genres||[]),L=me.links||{};
 openModal(`<div class="pe2"><div class="cmp-top"><button data-x class="cmp-x">Cancel</button><b>Edit profile</b><button class="cmp-go" id="peSave">Save</button></div><div class="pe2-body">
 <div class="pe2-ban" id="peBan" style="background-image:${banner?`url('${banner}')`:cover((me.name||'You')+'banner')}"><button id="peBanPick" class="pe2-cam">${ic('cam')}Change banner</button>${banner?`<button id="peBanDel" class="pe2-cam">${ic('trash')}</button>`:''}</div>
 <div class="pe2-av"><div id="pePrev">${avatarHTML({...me,photo})}</div><button id="pePick" class="pe2-avcam" aria-label="Change profile picture">${ic('cam')}</button>${photo?'<button id="peDel" class="au-link">Remove photo</button>':''}</div>
 <div class="pe2-grp"><label class="pe2-f"><span>Name</span><input id="peName" maxlength="40" value="${esc(me.name||'')}" placeholder="Your artist or producer name"></label>
 <label class="pe2-f"><span>Username</span><div class="pe2-at"><i>@</i><input id="peHandle" maxlength="24" value="${esc(me.handle||'')}" placeholder="username" autocapitalize="off" autocorrect="off"></div><small id="peHMsg"></small></label>
 <label class="pe2-f"><span>Nickname</span><input id="peNick" maxlength="30" value="${esc(me.nick||'')}" placeholder="What people call you"></label>
 <label class="pe2-f"><span>Location</span><input id="peLoc" maxlength="40" value="${esc(me.location||'')}" placeholder="City, state"></label></div>
 <div class="pe2-grp"><label class="pe2-f"><span>About <em id="peBioC">${(me.bio||'').length}/250</em></span><textarea id="peBio" maxlength="250" rows="3" placeholder="What do you make? Who are you inspired by?">${esc(me.bio||'')}</textarea></label></div>
 <h3 class="pe2-h">Talents</h3><div class="pe2-chips" id="peTal">${TALENTS.map(t=>`<button type="button" data-ch="${t}" class="${tal.has(t)?'on':''}">${t}</button>`).join('')}</div>
 <h3 class="pe2-h">Favorite genres</h3><div class="pe2-chips" id="peGen">${FGEN.map(t=>`<button type="button" data-ch="${t}" class="${gen.has(t)?'on':''}">${t}</button>`).join('')}</div>
 <h3 class="pe2-h">Links</h3><div class="pe2-grp">${LINKS.map(([k,l,ph])=>`<label class="pe2-f pe2-ln"><span>${l}</span><input data-lk="${k}" maxlength="120" value="${esc(L[k]||'')}" placeholder="${ph}" autocapitalize="off" inputmode="url"></label>`).join('')}</div>
 <p class="auerr" id="peErr"></p></div></div>`,b=>{
 b.querySelectorAll('.pe2-chips [data-ch]').forEach(x=>x.onclick=()=>x.classList.toggle('on'));
 $('peBio').oninput=e=>{$('peBioC').textContent=e.target.value.length+'/250'};
 const hm=$('peHandle');hm.oninput=e=>{e.target.value=e.target.value.toLowerCase().replace(/[^a-z0-9._]/g,'');$('peHMsg').textContent=''};
 hm.onblur=async()=>{const h=hm.value.trim();if(!h||!AUTH.client||h===me.handle)return;const{data}=await AUTH.client.from('profiles').select('id').eq('handle',h).limit(1);const taken=data&&data.length&&(!AUTH.user||data[0].id!==AUTH.user.id);$('peHMsg').textContent=taken?'That username is taken':'Available';$('peHMsg').className=taken?'bad':'ok'};
 $('pePick').onclick=()=>pickImage(256,1,d=>{photo=d;$('pePrev').innerHTML=avatarHTML({photo})});
 $('peBanPick').onclick=()=>pickImage(900,3,d=>{banner=d;$('peBan').style.backgroundImage=`url('${d}')`});
 const del=b.querySelector('#peDel');if(del)del.onclick=()=>{photo='';$('pePrev').innerHTML=avatarHTML({name:$('peName').value});del.remove()};
 const bd=b.querySelector('#peBanDel');if(bd)bd.onclick=()=>{banner='';$('peBan').style.backgroundImage=cover(($('peName').value||'You')+'banner');bd.remove()};
 $('peSave').onclick=async()=>{if($('peHMsg').classList.contains('bad')){$('peErr').textContent='Pick another username.';return}
  const links={};b.querySelectorAll('[data-lk]').forEach(i=>{if(i.value.trim())links[i.dataset.lk]=i.value.trim()});
  const n={...me,name:$('peName').value.trim(),nick:$('peNick').value.trim(),handle:hm.value.trim(),location:$('peLoc').value.trim(),bio:$('peBio').value.trim(),talents:[...b.querySelectorAll('#peTal .on')].map(x=>x.dataset.ch),genres:[...b.querySelectorAll('#peGen .on')].map(x=>x.dataset.ch),links,photo,banner};delete n.roles;
  if(!ME.set(n))return;const r=await syncProfile();if(r&&r.error&&/duplicate|unique/i.test(r.error.message)){$('peErr').textContent='That username is taken. Pick another one.';return}closeModal();renderProfile();S.toast('Profile saved')}})}
function editLabel(id){const all=LB.all(),me=ME.get(),l=all.find(x=>x.id===id)||{id:S.nid(),name:'',type:'Label',logo:'',bio:'',members:[{name:me.name||'You',role:'Leader',me:true}],catalog:[],created:now()};let logo=l.logo;
 openModal(`<h2>${id?'Edit':'Start a'} ${id?esc(l.type):'label or group'}</h2>
 <div class="pe-photo"><span class="lblogo big" id="lbPrev" style="background-image:${logo?`url('${logo}')`:cover((l.name||'label')+'label')}"></span><button id="lbPick">${ic('cam')}Logo</button></div>
 <label class="pe-f"><span>Name</span><input id="lbName" maxlength="40" value="${esc(l.name)}" placeholder="e.g. Sauce Gang Records"></label>
 <div class="pe-f"><span>Type</span><div class="pe-roles">${LTYPES.map(t=>`<button type="button" data-lt="${t}" class="${l.type===t?'on':''}">${t}</button>`).join('')}</div></div>
 <label class="pe-f"><span>About</span><textarea id="lbBio" maxlength="200" rows="2" placeholder="What’s it about?">${esc(l.bio||'')}</textarea></label>
 <div class="row2">${id?'<button id="lbDel" class="red">Delete</button>':''}<span class="sp"></span><button data-x>Cancel</button><button class="cta" id="lbSave">${id?'Save':'Create'}</button></div>`,b=>{
 b.querySelectorAll('[data-lt]').forEach(x=>x.onclick=()=>{b.querySelectorAll('[data-lt]').forEach(y=>y.classList.toggle('on',y===x))});
 b.querySelector('#lbPick').onclick=()=>pickImage(300,1,d=>{logo=d;b.querySelector('#lbPrev').style.backgroundImage=`url('${d}')`});
 b.querySelector('#lbSave').onclick=()=>{const n=b.querySelector('#lbName').value.trim();if(!n)return S.toast('Give it a name');l.name=n;l.type=b.querySelector('[data-lt].on')?.dataset.lt||'Label';l.bio=b.querySelector('#lbBio').value.trim();l.logo=logo;if(!id)all.unshift(l);if(LB.save(all)){closeModal();if(id)openLabel(l.id);else{ptab='labels';renderProfile();openLabel(l.id)}}};
 const d=b.querySelector('#lbDel');if(d)d.onclick=async()=>{if(!await confirmBox('Delete '+l.name+'?','Your songs stay in your Library. Only this '+l.type.toLowerCase()+' page is removed.','Delete',true))return;LB.save(all.filter(x=>x.id!==id));renderProfile()}})}
function openLabel(id){const all=LB.all(),l=all.find(x=>x.id===id);if(!l)return;const items=l.catalog.map(c=>c.t==='p'?P.get(c.id):A.get(c.id)).filter(Boolean);
 openModal(`<div class="lbpage"><div class="lbhero"><span class="lblogo big" style="background-image:${l.logo?`url('${l.logo}')`:cover(l.name+'label')}"></span><div><small>${esc(l.type)}</small><h2>${esc(l.name)}</h2>${l.bio?`<p>${esc(l.bio)}</p>`:''}</div></div>
 <h3 class="plsec">Members<small>${l.members.length}</small></h3><div class="prows">${l.members.map(m=>`<div class="prow static">${m.me?avatarHTML(ME.get(),'pra round'):`<span class="pra round" style="background-image:${cover(m.name)}"></span>`}<span><b>${esc(m.me?(ME.get().name||'You'):m.name)}</b><small>${esc(m.role)}</small></span>${m.role==='Leader'?'<span class="lead">Leader</span>':''}</div>`).join('')}</div>
 <div class="lbinv">${ic('lock')}<span>Inviting members needs online SauceLab accounts, so your friends can accept from their own phones. That part isn’t switched on yet.</span></div>
 <h3 class="plsec">Releases<small>${items.length}</small></h3>${items.length?`<div class="prows">${items.map((it,i)=>`<div class="prow static">${artHTML(it,'pra')}<span><b>${esc(it.title||it.name||'Untitled')}</b><small>${l.catalog[i].t==='p'?'Song':'Album'}</small></span><button class="sm" data-lbrm="${i}">Remove</button></div>`).join('')}</div>`:'<div class="pempty">Add your songs or albums to release them under this name.</div>'}
 <div class="row2"><button id="lbEdit">Edit</button><span class="sp"></span><button data-x>Close</button><button class="cta" id="lbAdd">${ic('plus')}Add release</button></div></div>`,b=>{
 b.querySelector('#lbEdit').onclick=()=>{closeModal();editLabel(id)};
 b.querySelectorAll('[data-lbrm]').forEach(x=>x.onclick=()=>{l.catalog.splice(+x.dataset.lbrm,1);LB.save(all);openLabel(id);renderProfile()});
 b.querySelector('#lbAdd').onclick=()=>{const ps=P.all().filter(p=>!p.deleted),as=A.all(),has=c=>l.catalog.some(x=>x.t===c.t&&x.id===c.id);
  openModal(`<h2>Add a release</h2><div class="prows">${[...as.map(a=>({t:'a',o:a})),...ps.map(p=>({t:'p',o:p}))].map(c=>`<button class="prow" data-lbpick="${c.t}:${c.o.id}"${has({t:c.t,id:c.o.id})?' disabled':''}>${artHTML(c.o,'pra')}<span><b>${esc(c.o.title||c.o.name||'Untitled')}</b><small>${c.t==='p'?'Song':'Album'}${has({t:c.t,id:c.o.id})?' · already added':''}</small></span></button>`).join('')||'<div class="pempty">Make a song first.</div>'}</div><div class="row2"><span class="sp"></span><button data-x>Cancel</button></div>`,bb=>bb.querySelectorAll('[data-lbpick]').forEach(x=>x.onclick=()=>{const[t,i]=x.dataset.lbpick.split(':');l.catalog.push({t,id:i});LB.save(all);openLabel(id);renderProfile()}))}})}
document.addEventListener('click',e=>{if(document.body.dataset.view!=='profile')return;const t=e.target;
 const tb=t.closest('[data-ptab]');if(tb){ptab=tb.dataset.ptab;return renderProfile()}
 if(t.closest('[data-pedit]'))return editProfile();
 if(t.closest('[data-pset]'))return settings();
 if(t.closest('[data-pphoto]'))return pickImage(256,1,d=>{const me=ME.get();me.photo=d;if(ME.set(me))renderProfile()});
 if(t.closest('[data-pban]'))return pickImage(900,3,d=>{const me=ME.get();me.banner=d;if(ME.set(me))renderProfile()});
 if(t.closest('[data-lbnew]'))return editLabel(null);
 const lb=t.closest('[data-lb]');if(lb)return openLabel(lb.dataset.lb);
 if(t.closest('[data-pshare]')){const me=ME.get(),txt=`${me.name||'My music'}${me.handle?' (@'+me.handle+')':''} on SauceLab`;if(navigator.share)navigator.share({title:'SauceLab',text:txt}).catch(()=>{});else{navigator.clipboard?.writeText(txt);S.toast('Copied')}return}
 const pp=t.closest('[data-pp]');if(pp){lib.proj=pp.dataset.pp;lib.album=null;return go('library')}
 const pa=t.closest('[data-palb]');if(pa){lib.album=pa.dataset.palb;lib.proj=null;lib.tab='albums';return go('library')}});
/* ===== Feed home (BandLab-style) ===== */
const FTABS={foryou:'For You',following:'Following'},FGEN=['Hip Hop','Trap','R&B','Pop','Drill','Rock','Lo-fi','Electronic','Afrobeats','Gospel','Country','Other'];
const FD={tab:(t=>t==='following'?t:'foryou')(LS.get('saucelab-feedtab','foryou')),posts:[],busy:false};
const FL_KEY='saucelab-posts',FOL_KEY='saucelab-follows',LIKE_KEY='saucelab-likes';
const FEED={
 on(){return!!AUTH.client},
 local(){try{return JSON.parse(localStorage.getItem(FL_KEY))||[]}catch(e){return[]}},
 saveLocal(a){try{localStorage.setItem(FL_KEY,JSON.stringify(a));return true}catch(e){S.toast('Storage is full');return false}},
 async list(){if(this.on()){try{const{data,error}=await AUTH.client.from('posts').select('*,profiles!posts_user_id_fkey(name,handle,photo),likes(user_id),comments(count)').order('created_at',{ascending:false}).limit(80);if(error)throw error;
   return data.map(r=>({id:r.id,uid:r.user_id,remote:true,author:r.profiles||{},text:r.text||'',title:r.title||'',genre:r.genre||'',dur:r.dur||0,art:r.cover||'',audio:r.audio_path?AUTH.client.storage.from('tracks').getPublicUrl(r.audio_path).data.publicUrl:null,path:r.audio_path,project:r.project,created:Date.parse(r.created_at),likes:(r.likes||[]).length,liked:!!(AUTH.user&&(r.likes||[]).some(l=>l.user_id===AUTH.user.id)),ncom:(r.comments&&r.comments[0]&&r.comments[0].count)||0}))}catch(e){console.warn('feed',e);FD.err=e.message||'error'}}
  const lk=LS.get(LIKE_KEY,{});return this.local().map(p=>({...p,liked:!!lk[p.id],ncom:(p.comments||[]).length}))},
 async create(o){if(this.on()){if(!AUTH.user)throw new Error('Sign in to post');await syncProfile();let path=null;if(o.blob){path=AUTH.user.id+'/'+S.nid()+'.'+o.ext;const up=await AUTH.client.storage.from('tracks').upload(path,o.blob,{contentType:o.blob.type});if(up.error)throw up.error}
   const{error}=await AUTH.client.from('posts').insert({text:o.text,title:o.title,genre:o.genre,dur:o.dur,cover:o.art||null,audio_path:path,project:o.project||null});if(error)throw error;return}
  const id=S.nid();if(o.blob&&!await S.IDB.set('post:'+id,{blob:o.blob,ext:o.ext}))throw new Error('Storage is full');const me=ME.get(),a=this.local();
  a.unshift({id,uid:'me',author:{name:me.name||'You',handle:me.handle||'',photo:me.photo||''},text:o.text,title:o.title,genre:o.genre,dur:o.dur,art:o.art,project:o.project||null,created:now(),likes:0,comments:[]});this.saveLocal(a)},
 async like(p){if(p.remote){if(!AUTH.user)throw new Error('Sign in to like posts');if(p.liked)await AUTH.client.from('likes').delete().match({post_id:p.id,user_id:AUTH.user.id});else await AUTH.client.from('likes').insert({post_id:p.id});}
  else{const lk=LS.get(LIKE_KEY,{}),a=this.local(),q=a.find(x=>x.id===p.id);if(!q)return;if(lk[p.id]){delete lk[p.id];q.likes=Math.max(0,q.likes-1)}else{lk[p.id]=1;q.likes++}LS.set(LIKE_KEY,lk);this.saveLocal(a)}
  p.liked=!p.liked;p.likes+=p.liked?1:-1},
 async comments(p){if(p.remote){const{data}=await AUTH.client.from('comments').select('*,profiles!comments_user_id_fkey(name,handle,photo)').eq('post_id',p.id).order('created_at');return(data||[]).map(c=>({text:c.text,at:Date.parse(c.created_at),author:c.profiles||{}}))}return(this.local().find(x=>x.id===p.id)||{}).comments||[]},
 async comment(p,text){if(p.remote){if(!AUTH.user)throw new Error('Sign in to comment');const{error}=await AUTH.client.from('comments').insert({post_id:p.id,text});if(error)throw error}
  else{const a=this.local(),q=a.find(x=>x.id===p.id);if(!q)return;const me=ME.get();q.comments=q.comments||[];q.comments.push({text,at:now(),author:{name:me.name||'You',handle:me.handle||'',photo:me.photo||''}});this.saveLocal(a)}p.ncom=(p.ncom||0)+1},
 async del(p){if(p.remote){await AUTH.client.from('posts').delete().eq('id',p.id);if(p.path)await AUTH.client.storage.from('tracks').remove([p.path])}else{this.saveLocal(this.local().filter(x=>x.id!==p.id));try{S.IDB.del&&S.IDB.del('post:'+p.id)}catch(e){}}}};
const mine=p=>p.uid==='me'||(AUTH.user&&p.uid===AUTH.user.id);
const fpost=id=>FD.posts.find(x=>x.id===id);
const fav=(a,cls='fav')=>a&&a.photo?`<img class="${cls}" src="${esc(a.photo)}" alt="">`:`<span class="${cls}" style="background-image:${cover((a&&a.name||'?')+'·me')}" aria-hidden="true"></span>`;
const ftags=t=>esc(t).replace(/(^|\s)(#[\p{L}\p{N}_]+)/gu,'$1<b class="ftag">$2</b>').replace(/\n/g,'<br>');
function renderHome(){const el=$('v-home');
 el.innerHTML=`<div class="fhead"><div class="fsel"><button class="ftab" id="fTab" aria-haspopup="true">${FTABS[FD.tab]}${ic('chev')}</button><div class="fmenu" id="fMenu" hidden>${Object.entries(FTABS).map(([k,l])=>`<button data-ftab="${k}" class="${k===FD.tab?'on':''}">${l}</button>`).join('')}</div></div><span class="sp"></span><button class="fnewb" data-fnew>${ic('pen')}<span>New post</span></button></div><div id="fBody"></div><button class="ffab" data-fnew aria-label="New post">${ic('pen')}</button>`;
 if(FD.tab==='studio')return studioHome($('fBody'));$('fBody').insertAdjacentHTML('beforebegin',homeStart());$('fBody').innerHTML='<div class="fskel"><i></i><i></i><i></i></div>';loadFeed()}
function importStemsPick(){const inp=document.createElement('input');inp.type='file';inp.multiple=true;inp.accept='audio/*,.wav,.mp3,.m4a,.aac,.flac,.ogg,.opus,.aif,.aiff';
 inp.onchange=()=>{if(!inp.files.length)return;guard(async()=>{const bar=document.createElement('div');bar.className='impbar';bar.innerHTML='<b>Importing…</b><span></span><i><em></em></i>';document.body.appendChild(bar);
  try{const id=await window.SL.importStems(inp.files,(p,n)=>{bar.querySelector('span').textContent=n||'';bar.querySelector('em').style.width=Math.round(p*100)+'%'});if(id)go('studio',true)}finally{bar.remove()}})};inp.click()}
function homeStart(){const ps=P.live().sort((a,b)=>(b.opened||b.updated||0)-(a.opened||a.updated||0)),last=ps[0];
 const QA=[['rec','mic','Record vocals','Over a beat','#ff5a36'],['beat','studio','Make a beat','Drums, 808 & keys','#a78bfa'],['note','notes','New note','Lyrics & ideas','#38d39f'],['stems','up','Import song','Stems, beats & vocals','#5cc8ff']];
 return`<div class="hstart">${last?`<button class="hjump" data-open="${last.id}">${artHTML(last,'hja')}<span><small>Jump back in</small><b>${esc(last.title||'Untitled song')}</b><em>${last.tracks||0} tracks · edited ${ago(last.updated)}</em></span><i class="hplay">${ic('play')}</i></button>`:''}<div class="hqa">${QA.map(([k,i,t,d,c])=>`<button data-q="${k}" style="--qc:${c}"><span class="hqi">${ic(i)}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div></div>`}
function jumpBack(){const ps=P.live().sort((a,b)=>(b.opened||b.updated||0)-(a.opened||a.updated||0)),last=ps[0];if(!last)return'';
 return`<div class="fjump">${artHTML(last)}<div><small>Jump back in</small><b>${esc(last.title||'Untitled song')}</b></div><button class="cta" data-open="${last.id}">${ic('studio')}Open</button></div>`}
async function loadFeed(){FD.err=null;let ps=await FEED.list();FD.posts=ps;const b=$('fBody');if(!b||document.body.dataset.view!=='home'||FD.tab==='studio')return;
 const fol=LS.get(FOL_KEY,[]);if(FD.tab==='following')ps=ps.filter(p=>mine(p)||fol.includes(p.uid));
 const top=FD.posts.filter(p=>p.title).sort((a,b)=>b.likes-a.likes||b.created-a.created).slice(0,10);
 b.innerHTML=(FD.tab==='foryou'&&top.length>=3?`<div class="fsec">Trending tracks</div><div class="ftrend">${top.map(p=>`<button class="ftr" data-fplay="${p.id}">${artHTML(p,'ftra')}<b>${esc(p.title)}</b><small>${esc(p.author.name||'')}</small></button>`).join('')}</div>`:'')+
  (ps.length?ps.map(postCard).join(''):FD.tab==='following'?`<div class="fempty"><b>No one here yet</b><span>Follow people from For You and their posts show up here.</span></div>`:`<div class="fempty"><span class="femi">${ic('pen')}</span><b>The feed is brand new</b><span>Be the first to post a track, a snippet or what you’re working on.</span><button class="cta" data-fnew>New post</button></div>`)+
  (!FEED.on()?`<p class="fnote">${ic('lock')}Posts are saved on this device for now. Once SauceLab accounts are switched on, everyone’s posts show up here.</p>`:'')}
function postCard(p){const fol=LS.get(FOL_KEY,[]).includes(p.uid),cur=PL.q[PL.i],pl=PL.on&&cur&&cur.t==='f'&&cur.id===p.id&&!PL.a.paused;
 return`<article class="fpost" data-post="${p.id}"><header>${fav(p.author)}<div class="fwho"><b>${esc(p.author.name||'SauceLab user')}</b><small>${p.author.handle?'@'+esc(p.author.handle)+' · ':''}${ago(p.created)}</small></div>${mine(p)?'':`<button class="ffol${fol?' on':''}" data-ffol="${p.uid}">${fol?'Following':'Follow'}</button>`}<button class="fmore" data-fmore="${p.id}" aria-label="More">${ic('more')}</button></header>
 ${p.text?`<p class="ftext">${ftags(p.text)}</p>`:''}
 ${p.title?`<div class="ftrack"><button class="fcov" data-fplay="${p.id}" aria-label="${pl?'Pause':'Play'} ${esc(p.title)}">${artHTML(p,'fcova')}<span class="fpl">${ic(pl?'pause':'play')}</span></button><button class="fti" data-fopen="${p.id}"><b>${esc(p.title)}</b><small>${esc(p.author.name||'')}</small><small>${fmtDur(p.dur||0)}</small>${p.genre?`<span class="fgen">${esc(p.genre)}</span>`:''}</button></div>`:''}
 ${p.project?`<div class="ffork"><span>${ic('fork')}Beat and instruments included</span><button data-ffork="${p.id}">Fork</button></div>`:''}
 <footer><button data-flike="${p.id}" class="${p.liked?'on':''}" aria-pressed="${!!p.liked}">${ic('heart')}<span>${p.likes||0}</span></button><button data-fopen="${p.id}">${ic('chat')}<span>${p.ncom||0}</span></button><button data-fshare="${p.id}" aria-label="Share">${ic('share')}</button></footer></article>`}
function studioHome(el){const ps=P.live().sort((a,b)=>(b.opened||b.updated||0)-(a.opened||a.updated||0)),last=ps[0],h=new Date().getHours(),hi=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
 const ns=notes().sort((a,b)=>b.updated-a.updated).slice(0,4),cols=A.all().slice(0,8),hist=LS.get(K.hist,[]).filter(x=>itemMeta(x)).slice(0,6);
 el.innerHTML=`<div class="hero2"><h1>${hi}.</h1><p>${HOMELINE}</p></div>
 ${last?`<div class="sec"><h2>Jump back in</h2></div><div class="cont">${artHTML(last)}<div><b>${esc(last.title||'Untitled song')}</b><small>${last.tracks||0} tracks · ${last.bpm||''} BPM · edited ${ago(last.updated)}</small></div><button class="cta" data-open="${last.id}">${ic('studio')}Open</button></div>`:''}
 <div class="sec"><h2>${last?'Other songs':'Recent songs'}</h2><button class="linkb" data-goto="library">See all</button></div>${ps.length>1?`<div class="hscroll">${ps.slice(1,11).map(songCard).join('')}</div>`:ps.length?`<p class="dim" style="margin:0">Your other songs show up here.</p>`:`<div class="empty2"><b>No songs yet</b>Start one and it shows up here.<br><button class="cta" data-q="new">New song</button></div>`}
 ${ns.length?`<div class="sec"><h2>Recent notes</h2><button class="linkb" data-goto="notes">All notes</button></div><div class="rows">${ns.map(n=>`<button class="row1" data-note="${n.id}"><div class="art gen" style="--h:${hue(n.title)};width:48px;height:48px;font-size:18px">${ic('notes')}</div><div><b>${esc(n.title||'Untitled note')}</b><small>${esc(noteSnippet(n))}</small></div><small>${ago(n.updated)}</small></button>`).join('')}</div>`:''}
 <div class="sec"><h2>Albums & playlists</h2>${cols.length?'<button class="linkb" data-newcol="album">+ New album</button>':''}</div>${cols.length?`<div class="hscroll">${cols.map(colCard).join('')}</div>`:`<div class="empty2"><b>Make your first album</b>Group finished songs into albums like “Chapter One”, or make playlists.<br><button data-newcol="album">New album</button></div>`}
 ${hist.length?`<div class="sec"><h2>Recently played</h2></div><div class="rows">${hist.map((x,i)=>{const m=itemMeta(x);return`<button class="row1" data-hist="${i}">${artHTML(m)}<div><b>${esc(m.title)}</b><small>${esc(m.sub)}</small></div><span>${ic('play')}</span></button>`}).join('')}</div>`:''}`}
function feedClick(e){const t=e.target,X=s=>t.closest(s);
 if(X('#fTab')){$('fMenu').hidden=!$('fMenu').hidden;return true}
 const ft=X('[data-ftab]');if(ft){FD.tab=ft.dataset.ftab;LS.set('saucelab-feedtab',FD.tab);renderHome();return true}
 if(X('[data-fnew]')){newPost();return true}
 const pl=X('[data-fplay]');if(pl){const id=pl.dataset.fplay,cur=PL.q[PL.i];if(PL.on&&cur&&cur.t==='f'&&cur.id===id){PL.a.paused?PL.a.play():PL.a.pause();setTimeout(refreshFeedPlay,50)}else{const q=FD.posts.filter(p=>p.title).map(p=>({t:'f',id:p.id}));playQueue(q,q.findIndex(x=>x.id===id)).then(refreshFeedPlay)}return true}
 const op=X('[data-fopen]');if(op){trackPage(op.dataset.fopen);return true}
 const lk=X('[data-flike]');if(lk){const p=fpost(lk.dataset.flike);if(p)FEED.like(p).then(()=>{lk.classList.toggle('on',p.liked);lk.querySelector('span').textContent=p.likes;lk.setAttribute('aria-pressed',p.liked)}).catch(x=>x.message.includes('Sign in')?authSheet('in'):S.toast(x.message));return true}
 const fo=X('[data-ffol]');if(fo){const u=fo.dataset.ffol,a=LS.get(FOL_KEY,[]),on=a.includes(u);LS.set(FOL_KEY,on?a.filter(x=>x!==u):[...a,u]);document.querySelectorAll(`[data-ffol="${u}"]`).forEach(b=>{b.classList.toggle('on',!on);b.textContent=on?'Follow':'Following'});return true}
 const sh=X('[data-fshare]');if(sh){const p=fpost(sh.dataset.fshare);if(!p)return true;const txt=(p.title?`“${p.title}” by ${p.author.name||'someone'}`:`${p.author.name||'Someone'} posted`)+' on SauceLab',url=location.origin+location.pathname;if(navigator.share)navigator.share({title:'SauceLab',text:txt,url}).catch(()=>{});else{navigator.clipboard?.writeText(txt+' '+url);S.toast('Link copied')}return true}
 const fk=X('[data-ffork]');if(fk){forkPost(fpost(fk.dataset.ffork));return true}
 const mo=X('[data-fmore]');if(mo){const p=fpost(mo.dataset.fmore);if(!p)return true;openModal(`<h2>${esc(p.title||'Post')}</h2><div class="sheetlist">${p.title?`<button data-pm="open">${ic('play')}View track</button>`:''}<button data-pm="share">${ic('share')}Share</button>${mine(p)?`<button data-pm="del" class="red">${ic('trash')}Delete post</button>`:`<button data-pm="rep" class="red">Report</button>`}</div><div class="row2"><span class="sp"></span><button data-x>Close</button></div>`,b=>b.querySelectorAll('[data-pm]').forEach(x=>x.onclick=async()=>{const k=x.dataset.pm;closeModal();
  if(k==='open')trackPage(p.id);else if(k==='share')document.querySelector(`[data-fshare="${p.id}"]`)?.click();else if(k==='del'){if(await confirmBox('Delete this post?','It’s removed from the feed. Your song stays in your Library.','Delete',true)){await FEED.del(p);loadFeed();S.toast('Post deleted')}}else S.toast('Thanks. We’ll take a look.')}));return true}
 if(!X('.fsel')&&$('fMenu'))$('fMenu').hidden=true;return false}
function refreshFeedPlay(){document.querySelectorAll('.fpost').forEach(a=>{const id=a.dataset.post,cur=PL.q[PL.i],pl=PL.on&&cur&&cur.t==='f'&&cur.id===id&&!PL.a.paused,s=a.querySelector('.fpl');if(s)s.innerHTML=ic(pl?'pause':'play')})}
PL.a.addEventListener('play',refreshFeedPlay);PL.a.addEventListener('pause',refreshFeedPlay);
function forkPost(p){if(!p||!p.project)return;const j=JSON.parse(JSON.stringify(p.project));j.title=(p.title||'Song')+' (fork)';const id=S.importProjectJSON(j);if(id){S.toast('Forked! Opening your copy…');openInStudio(id)}else S.toast('Couldn’t open this project')}
async function trackPage(id){const p=fpost(id);if(!p)return;let cs=[];try{cs=await FEED.comments(p)}catch(e){}
 openModal(`<div class="ftp"><div class="ftp-cov">${p.title?artHTML(p,'ftpa'):fav(p.author,'ftpa')}</div>${p.title?`<h2>${esc(p.title)}</h2>`:''}<div class="ftp-by">${fav(p.author)}<span><b>${esc(p.author.name||'SauceLab user')}</b><small>${ago(p.created)}${p.genre?' · '+esc(p.genre):''}</small></span></div>
 ${p.text?`<p class="ftext">${ftags(p.text)}</p>`:''}
 <div class="ftp-act">${p.title?`<button class="cta" data-fplay="${p.id}">${ic('play')}Play</button>`:''}<button data-flike="${p.id}" class="${p.liked?'on':''}">${ic('heart')}<span>${p.likes||0}</span></button><button data-fshare="${p.id}">${ic('share')}</button>${p.project?`<button data-ffork="${p.id}">${ic('fork')}Fork</button>`:''}</div>
 <h3 class="ftp-ch">Comments <small>${cs.length}</small></h3><div class="ftp-cs">${cs.length?cs.map(c=>`<div class="fcm">${fav(c.author)}<div><b>${esc(c.author.name||'SauceLab user')}</b><p>${esc(c.text)}</p><small>${ago(c.at)}</small></div></div>`).join(''):'<p class="dim">No comments yet. Say something nice.</p>'}</div>
 <div class="ftp-in"><input id="fcIn" maxlength="300" placeholder="Leave a comment…"><button class="cta" id="fcGo">Send</button></div><div class="row2"><span class="sp"></span><button data-x>Close</button></div></div>`,b=>{
  b.addEventListener('click',e=>{if(feedClick(e)&&e.target.closest('[data-ffork],[data-fshare]'))closeModal()});
  const go=async()=>{const v=$('fcIn').value.trim();if(!v)return;try{await FEED.comment(p,v);closeModal();trackPage(id);loadFeed()}catch(x){x.message.includes('Sign in')?authSheet('in'):S.toast(x.message)}};$('fcGo').onclick=go;$('fcIn').onkeydown=e=>{if(e.key==='Enter')go()}})}
function newPost(){if(FEED.on()&&!AUTH.user){authSheet('in');S.toast('Sign in to post',2500);return}
 const ps=P.live().sort((a,b)=>(b.updated||0)-(a.updated||0)),me=ME.get();let att=null,file=null,genre='',fork=false,picking=false;
 openModal(`<div class="cmp"><div class="cmp-top"><button data-x class="cmp-x">Cancel</button><b>New post</b><button class="cmp-go" id="npGo" disabled>Post</button></div>
 <div class="cmp-body"><div class="cmp-me">${fav(me)}<div><b>${esc(me.name||'You')}</b><small>${me.handle?'@'+esc(me.handle):'Posting to For You'}</small></div></div>
 <textarea id="npT" maxlength="500" rows="3" placeholder="What are you working on? Add #hashtags"></textarea><div class="cmp-count"><span id="npC">0</span>/500</div>
 <div id="npAtt"></div><p class="auerr" id="npErr"></p></div></div>`,b=>{
  const T=$('npT'),A=$('npAtt'),go=$('npGo'),valid=()=>{go.disabled=!(T.value.trim()||att)},
  card=()=>{if(picking){A.innerHTML=`<div class="cmp-pick"><div class="cmp-ph"><b>Pick a song</b><button data-npk="close">${ic('x')}</button></div>${ps.map(p=>`<button class="cmp-row" data-nps="${p.id}">${artHTML(p,'cmp-ra')}<span><b>${esc(p.title||'Untitled song')}</b><small>${p.status==='finished'?'Finished':'Draft'} · ${ago(p.updated)}</small></span>${ic('right')}</button>`).join('')||'<p class="dim">No songs yet. Make one with the + button.</p>'}</div>`;return}
   if(!att){A.innerHTML=`<div class="cmp-add"><span class="cmp-lbl">Add to your post</span><div class="cmp-tiles"><button data-npk="song"><i>${ic('studio')}</i><b>My songs</b><small>Post a song you made</small></button><button data-npk="file"><i>${ic('upload')}</i><b>Upload audio</b><small>MP3, WAV, M4A</small></button></div></div>`;return}
   A.innerHTML=`<div class="cmp-att">${artHTML(att,'cmp-aa')}<div class="cmp-ai"><b>${esc(att.title)}</b><small>${att.kind==='song'?'Your song':'Uploaded audio'}${att.dur?' · '+fmtDur(att.dur):''}</small></div><button class="cmp-rm" data-npk="rm" aria-label="Remove">${ic('x')}</button></div>
   <span class="cmp-lbl">Genre</span><div class="cmp-gen">${FGEN.map(g=>`<button data-npg="${g}" class="${genre===g?'on':''}">${g}</button>`).join('')}</div>
   ${att.kind==='song'?`<label class="cmp-sw"><span><b>Let others fork it</b><small>Shares the beat and instrument parts so people can remix</small></span><input type="checkbox" id="npFork"${fork?' checked':''}><i></i></label>`:''}`};
  card();T.oninput=()=>{$('npC').textContent=T.value.length;valid()};setTimeout(()=>T.focus(),50);
  A.onclick=e=>{const k=e.target.closest('[data-npk]'),s=e.target.closest('[data-nps]'),g=e.target.closest('[data-npg]');
   if(g){genre=genre===g.dataset.npg?'':g.dataset.npg;card();return}
   if(s){const p=P.get(s.dataset.nps);att={kind:'song',id:p.id,title:p.title||'Untitled song',art:p.art,dur:p.dur||0};picking=false;card();valid();return}
   if(!k)return;const v=k.dataset.npk;if(v==='song'){picking=true;card()}else if(v==='close'){picking=false;card()}else if(v==='rm'){att=null;file=null;card();valid()}
   else if(v==='file'){const i=document.createElement('input');i.type='file';i.accept='audio/*,.mp3,.wav,.m4a';i.onchange=async()=>{file=i.files[0];if(!file)return;if(file.size>25e6){$('npErr').textContent='That file is over 25 MB';file=null;return}let d=0;try{d=(await S.ensureAC().decodeAudioData(await file.arrayBuffer())).duration}catch(x){}att={kind:'file',title:file.name.replace(/\.[^.]+$/,'').slice(0,60),dur:d};card();valid()};i.click()}};
  A.onchange=e=>{if(e.target.id==='npFork')fork=e.target.checked};
  go.onclick=async()=>{const err=$('npErr');err.textContent='';const o={text:T.value.trim(),genre:att?genre:''};
   try{go.disabled=true;go.textContent='Posting…';
    if(att&&att.kind==='song'){const p=P.get(att.id);go.textContent='Mixing…';const r=await getMix(att.id);if(!r||!r.blob)throw new Error('Couldn’t mix that song');
     o.blob=r.blob;o.ext=(r.blob.type||'').includes('wav')?'wav':'mp3';o.title=att.title;o.art=p.art&&p.art.length<300000?p.art:'';o.dur=att.dur||r.dur||0;
     if(fork){try{const j=JSON.parse(localStorage.getItem('saucelab-proj:'+att.id));j.tracks.forEach(t=>{if(t.kind==='audio')t.clips=[]});o.project=j}catch(x){}}}
    else if(att&&att.kind==='file'){o.blob=file;o.ext=(file.name.split('.').pop()||'mp3').toLowerCase();o.title=att.title;o.dur=att.dur}
    go.textContent='Posting…';await FEED.create(o);closeModal();if(FD.tab==='studio')FD.tab='foryou';S.toast('Posted');if(document.body.dataset.view!=='home')go_('home');else renderHome()}
   catch(x){err.textContent=x.message||'Couldn’t post';go.disabled=false;go.textContent='Post'}}})}
const go_=v=>go(v);
/* ---------- Cloud save (songs follow your account to any device) + Live collab ---------- */
const CLOUD={t:{},on:()=>!!(AUTH.client&&AUTH.user),upKey:'saucelab-cloud-up',
 upSet(){return new Set(LS.get(this.upKey,[]))},markUp(k){const a=LS.get(this.upKey,[]);a.push(k);LS.set(this.upKey,a.slice(-4000))},
 async upAudio(pid){const j=JSON.parse(localStorage.getItem(PJ(pid))||'null');if(!j)return;const ids=new Set();j.tracks.forEach(t=>(t.clips||[]).forEach(c=>c.buf&&ids.add(c.buf)));(j.tracks||[]).forEach(t=>(t.takes||[]).forEach(k=>k.buf&&ids.add(k.buf)));const done=this.upSet();
  for(const id of ids){const key=pid+'/'+id;if(done.has(key))continue;const d=await S.IDB.get(id);if(!d||!d.ch)continue;try{const b=new AudioBuffer({length:d.ch[0].length,numberOfChannels:d.ch.length,sampleRate:d.sr});d.ch.forEach((a,i)=>b.copyToChannel(a,i));const blob=S.toWav(b);const r=await AUTH.client.storage.from('audio').upload(key+'.wav',blob,{contentType:'audio/wav',upsert:true});if(!r.error){this.markUp(key)}else console.warn('audio up',r.error)}catch(e){console.warn('audio',e)}}},
 async push(pid,force){if(!this.on())return;const json=localStorage.getItem(PJ(pid)),e=P.get(pid);if(!json||!e)return;if(!force&&e.cloudAt&&e.updated<=e.cloudAt)return;
  await this.upAudio(pid);const now=new Date().toISOString();const row={id:pid,title:e.title||'Untitled song',json,meta:e,updated_at:now};
  const{data:ex}=await AUTH.client.from('projects').select('id,owner').eq('id',pid).maybeSingle();if(!ex)row.owner=AUTH.user.id;
  const r=ex?await AUTH.client.from('projects').update(row).eq('id',pid):await AUTH.client.from('projects').insert(row);if(r.error){console.warn('cloud push',r.error);return}
  P.upd(pid,x=>{x.cloudAt=Date.parse(now);x.cloud=1});this.stat('Saved to your account')},
 later(pid,ms=4000){clearTimeout(this.t[pid]);this.t[pid]=setTimeout(()=>this.push(pid).catch(e=>console.warn(e)),ms)},
 async pull(){if(!this.on())return 0;const{data,error}=await AUTH.client.from('projects').select('id,title,meta,updated_at,owner').order('updated_at',{ascending:false}).limit(300);if(error){console.warn('cloud pull',error);return 0}let n=0;
  for(const r of data||[]){const at=Date.parse(r.updated_at),e=P.get(r.id);if(e&&e.cloudAt&&at<=e.cloudAt)continue;if(e&&!e.cloudAt&&e.updated>at)continue;if(e&&e.cloudAt&&e.updated>e.cloudAt)continue;
   const{data:full}=await AUTH.client.from('projects').select('json').eq('id',r.id).maybeSingle();if(!full)continue;try{localStorage.setItem(PJ(r.id),full.json)}catch(x){S.toast('Device storage is full');break}
   const a=P.all(),m={...(r.meta||{}),id:r.id,title:r.title,cloud:1,cloudAt:at,shared:r.owner!==AUTH.user.id};const i=a.findIndex(x=>x.id===r.id);if(i>=0)a[i]={...a[i],...m};else a.unshift(m);P.save(a);n++}
  if(n){dispatchEvent(new Event('sl-projects'));if(document.body.dataset.view==='library'||document.body.dataset.view==='home')rerender()}return n},
 async audio(pid,id){if(!this.on())return null;const u=AUTH.client.storage.from('audio');const r=await u.download(pid+'/'+id+'.wav');if(r.error||!r.data)return null;const ab=await r.data.arrayBuffer(),ac=new (window.OfflineAudioContext||webkitOfflineAudioContext)(1,1,44100);return await ac.decodeAudioData(ab)},
 stat(t){const el=document.getElementById('cloudStat');if(el){el.textContent=t;el.classList.add('on');clearTimeout(this._s);this._s=setTimeout(()=>el.classList.remove('on'),2200)}}};
window.SLcloudAudio=(pid,id)=>CLOUD.audio(pid,id);
addEventListener('sl-saved',e=>{if(CLOUD.on()&&e.detail&&e.detail.id)CLOUD.later(e.detail.id,COLLAB.pid===e.detail.id?600:4000)});
addEventListener('online',()=>CLOUD.pull());

const COLLAB={ch:null,pid:null,peers:{},q:null,
 me(){const m=ME.get();return{id:AUTH.user.id,name:m.name||AUTH.user.email.split('@')[0],photo:m.photo&&m.photo.length<4000?m.photo:''}},
 async join(pid){if(!CLOUD.on()||!pid)return;if(this.pid===pid&&this.ch)return;this.leave();const{data}=await AUTH.client.from('projects').select('id,owner').eq('id',pid).maybeSingle();if(!data){this.pill();return}
  this.pid=pid;const ch=AUTH.client.channel('proj:'+pid,{config:{broadcast:{self:false},presence:{key:AUTH.user.id}}});this.ch=ch;
  ch.on('broadcast',{event:'snap'},({payload})=>this.recv(payload)).on('broadcast',{event:'pull'},()=>this.fetchLatest()).on('presence',{event:'sync'},()=>{this.peers=ch.presenceState();this.pill()});
  ch.subscribe(async st=>{if(st==='SUBSCRIBED'){await ch.track({...this.me(),at:Date.now()});this.pill()}})},
 leave(){if(this.ch){try{AUTH.client.removeChannel(this.ch)}catch(e){}}this.ch=null;this.pid=null;this.peers={};this.pill()},
 others(){return Object.entries(this.peers).filter(([k])=>!AUTH.user||k!==AUTH.user.id).map(([,v])=>v[0]).filter(Boolean)},
 send(json){if(!this.ch||!this.pid)return;clearTimeout(this.q);this.q=setTimeout(async()=>{if(!this.others().length)return;await CLOUD.upAudio(this.pid);const by=this.me().name;if(json.length<180000)this.ch.send({type:'broadcast',event:'snap',payload:{json,by,at:Date.now()}});else{await CLOUD.push(this.pid,true);this.ch.send({type:'broadcast',event:'pull',payload:{by}})}},350)},
 recv(p){if(!p||!p.json||S.getPid()!==this.pid)return;if(S.applyRemote(p.json)){try{localStorage.setItem(PJ(this.pid),p.json)}catch(e){}this.flash(p.by)}},
 async fetchLatest(){const{data}=await AUTH.client.from('projects').select('json').eq('id',this.pid).maybeSingle();if(data)this.recv({json:data.json,by:'Collaborator'})},
 flash(by){const el=document.getElementById('collabPill');if(!el)return;el.classList.add('ping');el.dataset.last=(by||'Someone')+' made a change';el.title=el.dataset.last;clearTimeout(this._f);this._f=setTimeout(()=>el.classList.remove('ping'),900)},
 pill(){const el=document.getElementById('collabPill');if(!el)return;const o=this.others();if(!CLOUD.on()){el.hidden=true;return}el.hidden=false;
  el.innerHTML=`<button class="cp-b" data-collab aria-label="Live collab">${o.length?`<span class="cp-live"></span>${o.slice(0,3).map(p=>`<i class="cp-av" title="${esc(p.name)}">${p.photo?`<img src="${p.photo}" alt="">`:esc((p.name||'?')[0].toUpperCase())}</i>`).join('')}<b>${o.length} live</b>`:`${ic('users')}<b>Collab</b>`}</button><span id="cloudStat" class="cp-stat"></span>`}};
addEventListener('sl-commit',e=>{if(COLLAB.pid&&e.detail&&e.detail.id===COLLAB.pid)COLLAB.send(e.detail.json)});
document.addEventListener('click',e=>{if(e.target.closest('[data-collab]'))collabSheet()});
async function collabSheet(){const pid=S.getPid();if(!CLOUD.on())return authSheet('in');if(!pid)return;S.saveNow&&S.saveNow();S.toast('Getting your live link…',0);await CLOUD.push(pid,true);
 const{data:row,error}=await AUTH.client.from('projects').select('id,owner,collab_code').eq('id',pid).maybeSingle();S.toast('',1);if(error||!row)return S.toast('Couldn’t start collab. Check your connection.');
 let code=row.collab_code;const mine=row.owner===AUTH.user.id;if(!code&&mine){code=Math.random().toString(36).slice(2,10);await AUTH.client.from('projects').update({collab_code:code}).eq('id',pid)}
 const link=SITE+'?join='+encodeURIComponent(pid)+'.'+code,o=COLLAB.others();await COLLAB.join(pid);
 openModal(`<div class="acard2 csheet"><h2>Live collab</h2><p class="dim">Anyone you send this link to can open this song and edit it with you. Changes show up on both screens right away. They need a SauceLab account.</p>
  ${code?`<div class="cs-link"><input readonly value="${esc(link)}" aria-label="Invite link"><button class="cta" id="csCopy">Copy link</button></div>${navigator.share?'<button id="csShare" class="wide">'+ic('share')+'Share invite</button>':''}`:'<p class="dim">Only the song’s owner can make an invite link.</p>'}
  <h3>In this session</h3><div class="cs-ppl"><div class="cs-p"><i class="cp-av">${esc((COLLAB.me().name||'?')[0].toUpperCase())}</i><span>${esc(COLLAB.me().name)} (you)</span></div>${o.map(p=>`<div class="cs-p"><i class="cp-av">${p.photo?`<img src="${p.photo}" alt="">`:esc((p.name||'?')[0].toUpperCase())}</i><span>${esc(p.name)}</span><small class="live">● live</small></div>`).join('')||'<small class="dim">Nobody else yet. Send the link.</small>'}</div>
  ${mine&&code?'<button class="linkb red" id="csReset">Turn off old invite links</button>':''}<div class="row2"><span class="sp"></span><button data-x class="cta">Done</button></div></div>`);
 const cp=document.getElementById('csCopy');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(link);cp.textContent='Copied'}catch(e){document.querySelector('.cs-link input').select()}};
 const sh=document.getElementById('csShare');if(sh)sh.onclick=()=>navigator.share({title:'Make music with me on SauceLab',url:link}).catch(()=>{});
 const rs=document.getElementById('csReset');if(rs)rs.onclick=async()=>{await AUTH.client.from('projects').update({collab_code:Math.random().toString(36).slice(2,10)}).eq('id',pid);closeModal();collabSheet()}}
async function joinFromLink(){const m=location.search.match(/[?&]join=([^&]+)/);if(!m)return;const [pid,code]=decodeURIComponent(m[1]).split('.');history.replaceState(null,'',location.pathname+location.hash);
 if(!CLOUD.on()){localStorage.setItem('saucelab-pending-join',pid+'.'+code);S.toast('Sign in to join the session',4000);authSheet('in');return}
 S.toast('Joining the session…',0);const r=await AUTH.client.rpc('join_project',{pid,code});if(r.error||!r.data){S.toast('That invite link isn’t valid anymore. Ask for a new one.',5000);return}
 await CLOUD.pull();const ok=S.open&&S.open(pid);if(ok!==false){go('studio');S.toast('You’re in! Changes sync live.',3000)}}

async function syncProfile(pull){if(!AUTH.client||!AUTH.user)return null;const me=ME.get();
 if(pull&&!me.name){try{const{data}=await AUTH.client.from('profiles').select('*').eq('id',AUTH.user.id).maybeSingle();if(data&&data.name){ME.set({...me,name:data.name,handle:data.handle||'',photo:data.photo||me.photo||'',bio:data.bio||'',nick:data.nick||'',location:data.location||'',banner:data.banner||'',links:data.links||{},talents:data.talents||[],genres:data.genres||[]});if(document.body.dataset.view==='profile')renderProfile();return null}}catch(e){}}
 const sm=v=>v&&v.length<200000?v:null;try{return await AUTH.client.from('profiles').upsert({id:AUTH.user.id,name:me.name||AUTH.user.email.split('@')[0],handle:me.handle||null,photo:sm(me.photo),bio:me.bio||null,nick:me.nick||null,location:me.location||null,banner:sm(me.banner),links:me.links||{},talents:me.talents||[],genres:me.genres||[]})}catch(e){return null}}
function homeClick(e){if(feedClick(e))return;const t=e.target;const menu=t.closest('[data-menu]');if(menu){e.stopPropagation();return songMenu(menu.dataset.menu)}
 const q=t.closest('[data-q]');if(q){const k=q.dataset.q;if(k==='new')newSong();else if(k==='rec'){newSong('New recording','artist');setTimeout(()=>S.toast('Tap the Beat lane to add your beat, then hit the red button to record.',5000),1600)}else if(k==='note'){const n=newNote({});go('notes');openNote(n.id)}else if(k==='beat'){newSong('New beat','producer')}else if(k==='stems'){importStemsPick()}else if(k==='conv'){go('convert')}else{lib.tab='convert';go('library')}return}
 const o=t.closest('[data-open]');if(o)return openInStudio(o.dataset.open);const c=t.closest('[data-col]');if(c){lib.tab=A.get(c.dataset.col)?.type==='playlist'?'playlists':'albums';lib.album=c.dataset.col;return go('library')}
 const n=t.closest('[data-note]');if(n){go('notes');return openNote(n.dataset.note)}const g=t.closest('[data-goto]');if(g)return go(g.dataset.goto);const nc=t.closest('[data-newcol]');if(nc)return editCollection(null,nc.dataset.newcol);
 const h=t.closest('[data-hist]');if(h){const hist=LS.get(K.hist,[]).filter(x=>itemMeta(x));playQueue(hist.slice(0,6).map(x=>({t:x.t,id:x.id})),+h.dataset.hist)}}
$('v-home').addEventListener('click',homeClick);
$('v-home').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.pc'))e.target.click()});

/* ---------- library ---------- */
const lib={tab:'songs',filter:'all',album:null,proj:null,q:'',sort:'recent',sq:false};
const LTABS={songs:'Songs',plugins:'Plugins',imported:'Imported',albums:'Albums',playlists:'Playlists',recent:'Recently played',convert:'Convert',trash:'Trash'};
function renderLib(){const el=$('v-library');
 let body='';
 if(lib.proj&&P.get(lib.proj)&&!P.get(lib.proj).deleted)body=projectPage(P.get(lib.proj));else if(lib.album&&A.get(lib.album))body=albumPage(A.get(lib.album));
 else if(lib.tab==='songs'){const all=P.live(),q=lib.q.toLowerCase(),list=all.filter(p=>(lib.filter==='all'||(lib.filter==='fav'?p.fav:lib.filter==='finished'?p.status==='finished':p.status!=='finished'))&&(!q||(p.title||'').toLowerCase().includes(q))).sort(lib.sort==='name'?(a,b)=>(a.title||'').localeCompare(b.title||''):(a,b)=>(b.updated||0)-(a.updated||0));
  const tiles=[['draft','Drafts','notes'],['finished','Finished','check'],['fav','Favorites','star'],['recent','Recently played','play'],['imported','Imported audio','upload'],['trash','Deleted songs','trash']],FL={all:'All songs',draft:'Drafts',finished:'Finished',fav:'Favorites'};
  body=`<div class="ltiles">${tiles.map(([k,l,i])=>`<button data-lt="${k}" class="${lib.filter===k?'on':''}">${ic(i)}<span>${l}</span></button>`).join('')}</div>
  <div class="lbar"><button class="lall" data-lall>${FL[lib.filter]||'All songs'}${lib.filter!=='all'?` ${ic('x')}`:''}</button><span class="sp"></span><button class="lsort" data-lsort aria-label="Sort" title="Sort: ${lib.sort==='name'?'A–Z':'Recent'}">${ic('list')}<small>${lib.sort==='name'?'A–Z':'Recent'}</small></button><button class="lnew" data-lnew>${ic('plus')}New</button></div>
  ${list.length?`<div class="lrows">${list.map(p=>`<div class="lrow" data-open="${p.id}" role="button" tabindex="0">${artHTML(p,'lra')}<div class="lri"><b>${esc(p.title||'Untitled song')}</b><small>${p.type==='producer'?'Producer':'Artist'} · ${p.status==='finished'?'Finished':'Draft'} · ${ago(p.updated)}</small></div><button class="lfav${p.fav?' on':''}" data-fav="${p.id}" aria-label="${p.fav?'Unfavorite':'Favorite'}">${p.fav?'★':'☆'}</button><button class="more" data-menu="${p.id}" aria-label="More options">${ic('more')}</button></div>`).join('')}</div>`:`<div class="empty2"><b>${all.length?'Nothing here':'No songs yet'}</b>${all.length?'Try another filter.':'Your songs show up here.'}<br><button class="cta" data-q="new">New song</button></div>`}`}
 else if(lib.tab==='albums'||lib.tab==='playlists'){const type=lib.tab==='albums'?'album':'playlist',list=A.all().filter(a=>a.type===type);
  body=list.length?`<div class="cards2"><button class="newcard" data-newcol="${type}"><span>${ic('plus')}</span>New ${type}</button>${list.map(colCard).join('')}</div>`:`<div class="empty2"><b>No ${type}s yet</b>${type==='album'?'Put finished songs together, like an album called “Chapter One”.':'Make playlists of your songs and imported audio.'}<br><button class="cta" data-newcol="${type}">${ic('plus')}New ${type}</button></div>`}
 else if(lib.tab==='plugins'){const pi=S.plugInfo?S.plugInfo():{mine:[],fx:[],irs:[],smps:[]},sec=(t,arr,f)=>arr.length?`<h3 class="plsec">${t}<small>${arr.length}</small></h3><div class="prows">${arr.map(f).join('')}</div>`:'';
  body=`<div class="plhead"><div><b>Plugins & sound packs</b><span>Add preset packs, effect presets, reverb spaces (impulse responses) and sample packs. Everything you add shows up in the studio.</span></div><div class="btnrow"><button class="cta" data-plug="pre">${ic('upload')}Preset pack</button><button data-plug="ir">${ic('upload')}Reverb space</button><button data-plug="smp">${ic('upload')}Samples</button></div><p class="plnote">${ic('lock')}VST, AU and AAX plugins (Waves, Auto-Tune, Serum…) are desktop programs and can’t run inside a web app. If you add one, SauceLab tells you which plugin it is.</p></div>
  ${sec('Vocal chains',pi.mine,q=>`<div class="prow static"><span class="pri" style="background-image:${cover(q.name+'preset')}"></span><span><b>${esc(q.name)}</b><small>${q.n} effects</small></span></div>`)}${sec('Effect presets',pi.fx,q=>`<div class="prow static"><span class="pri" style="background-image:${cover(q.name+'fx')}"></span><span><b>${esc(q.name)}</b><small>${esc(q.type)}</small></span></div>`)}${sec('Reverb spaces',pi.irs,q=>`<div class="prow static"><span class="pri" style="background-image:${cover(q.name+'ir')}"></span><span><b>${esc(q.name)}</b><small>Impulse response</small></span></div>`)}${sec('Samples',pi.smps,q=>`<div class="prow static"><span class="pri" style="background-image:${cover(q.name+'smp')}"></span><span><b>${esc(q.name)}</b><small>${q.dur?q.dur.toFixed(1)+' s':'Sample'}</small></span></div>`)}${pi.mine.length+pi.fx.length+pi.irs.length+pi.smps.length?'':'<div class="pempty">Nothing added yet.</div>'}`}
 else if(lib.tab==='imported'){const fs=F.all().sort((a,b)=>b.added-a.added);
  body=`<div class="impban"><div><b>Bring in your old songs</b><span>Add finished songs, beats or demos from your phone or computer: MP3, WAV, M4A and more. They stay saved here and play in the player.</span></div><button class="cta" data-impsongs>${ic('upload')}Import songs</button><button data-tab2="convert">${ic('conv')}Convert a video</button></div>${fs.length?`<div class="rows">${fs.map((f,i)=>`<div class="row1" data-file="${f.id}">${artHTML({name:f.name})}<div><b>${esc(f.name)}</b><small>${esc(({beat:'Beat',song:'Song',sample:'Sample'})[f.kind]||'Audio')} · ${fmtDur(f.dur)} · ${fmtSize(f.size)} · added ${fmtDate(f.added)}</small></div><div class="acts"><button data-fa="play" aria-label="Play">${ic('play')}</button><button data-fa="more" aria-label="More">${ic('more')}</button></div></div>`).join('')}</div>`:`<div class="empty2"><b>No imported audio yet</b>Convert a video or audio file and save it here to reuse in any song.</div>`}`}
 else if(lib.tab==='recent'){const h=LS.get(K.hist,[]).filter(x=>itemMeta(x));body=h.length?`<div class="rows">${h.map((x,i)=>{const m=itemMeta(x);return`<button class="row1" data-hist="${i}">${artHTML(m)}<div><b>${esc(m.title)}</b><small>${esc(m.sub)} · ${ago(x.at)}</small></div><span>${ic('play')}</span></button>`}).join('')}</div>`:`<div class="empty2"><b>Nothing played yet</b>Songs you play from your Library show up here.</div>`}
 else if(lib.tab==='trash'){const t=P.all().filter(p=>p.deleted);body=`<p class="dim" style="margin-top:0">Deleted songs stay here for 30 days, then they’re removed for good.</p>${t.length?`<div class="rows">${t.map(p=>`<div class="row1">${artHTML(p)}<div><b>${esc(p.title||'Untitled song')}</b><small>Deleted ${ago(p.deleted)} · ${Math.max(0,30-Math.floor((now()-p.deleted)/864e5))} days left</small></div><div class="acts" style="gap:6px"><button data-restore="${p.id}" style="width:auto;padding:0 12px;border:1px solid var(--line)">Restore</button><button data-kill="${p.id}" aria-label="Delete forever" style="color:#ff6b6b">${ic('trash')}</button></div></div>`).join('')}</div>`:'<div class="empty2"><b>Trash is empty</b></div>'}`}
 else if(lib.tab==='convert'){lib.tab='songs';setTimeout(()=>go('convert'),0)}
 const TT=[['songs','Songs'],['albums','Albums'],['playlists','Playlists'],['imported','Imported'],['plugins','Plugins']],sub=lib.tab==='recent'||lib.tab==='trash';
 el.innerHTML=`<div class="lhead"><h1>Library</h1><span class="sp"></span>${lib.tab==='songs'&&!lib.album&&!lib.proj?`<button class="lic${lib.sq||lib.q?' on':''}" data-lsq aria-label="Search songs">${ic('search')}</button>`:''}<button class="lic" data-lnew aria-label="New">${ic('plus')}</button></div>
 ${lib.album||lib.proj?'':sub?`<button class="linkb lback" data-tab2="songs">${ic('back')} ${LTABS[lib.tab]}</button>`:`<nav class="ltabs">${TT.map(([k,l])=>`<button data-tab2="${k}" class="${lib.tab===k?'on':''}">${l}</button>`).join('')}</nav>`}
 ${lib.tab==='songs'&&(lib.sq||lib.q)&&!lib.album&&!lib.proj?`<input type="search" id="libSearch" class="lsearch" placeholder="Search your songs" value="${esc(lib.q)}" aria-label="Search songs">`:''}${body}`;
 const s=$('libSearch');if(s)s.oninput=()=>{lib.q=s.value;const p=s.selectionStart;renderLib();const n=$('libSearch');n.focus();n.setSelectionRange(p,p)}}
function albumPage(a){const items=a.items.map(it=>({it,m:itemMeta(it)})).filter(x=>x.m),dur=items.reduce((s,x)=>s+(x.m.dur||0),0);
 return`<button class="linkb" data-backlib>${ic('back')} Back</button><div class="adet" style="margin-top:10px">${artHTML(a)}<div><div class="kind">${a.type}</div><h1>${esc(a.name)}</h1><p>${esc(a.desc||'')}${a.desc?'<br>':''}${items.length} songs${dur?' · '+fmtDur(dur):''} · Private (only on this device)</p>
 <div class="btnrow"><button class="bigplay" data-aplay aria-label="Play">${ic('play')}</button><button data-ashuf>${ic('shuffle')}Shuffle</button><button data-afav>${a.fav?'★ Favorited':'☆ Favorite'}</button><button data-aadd>${ic('plus')}Add songs</button><button data-aedit>Edit</button></div></div></div>
 ${items.length?`<div class="rows">${items.map((x,i)=>`<div class="row1" data-ai="${i}"><span class="num">${i+1}</span><div><b>${esc(x.m.title)}</b><small>${esc(x.m.sub)}${x.m.dur?' · '+fmtDur(x.m.dur):''}</small></div><div class="acts"><button data-mv="-1" aria-label="Move up">${ic('up')}</button><button data-mv="1" aria-label="Move down">${ic('down')}</button><button data-rm aria-label="Remove from ${a.type}">${ic('x')}</button></div></div>`).join('')}</div>`:`<div class="empty2"><b>No songs in here yet</b><button class="cta" data-aadd>Add songs</button></div>`}`}
function addSongsTo(aid){const a=A.get(aid),ps=P.live(),fs=F.all();
 openModal(`<h2>Add songs</h2><p>Pick from your songs and imported audio.</p><div class="pick">${ps.map(p=>`<label><input type="checkbox" value="p:${p.id}" ${a.items.some(x=>x.t==='p'&&x.id===p.id)?'checked disabled':''}>${esc(p.title||'Untitled song')}<small style="margin-left:auto;color:var(--dim)">${p.status==='finished'?'Finished':'Draft'}</small></label>`).join('')}${fs.map(f=>`<label><input type="checkbox" value="f:${f.id}" ${a.items.some(x=>x.t==='f'&&x.id===f.id)?'checked disabled':''}>${esc(f.name)}<small style="margin-left:auto;color:var(--dim)">Imported</small></label>`).join('')||''}</div>
 <div class="row2"><button data-x>Cancel</button><button class="cta" id="aGo">Add</button></div>`,b=>b.querySelector('#aGo').onclick=()=>{const sel=[...b.querySelectorAll('input:checked:not(:disabled)')].map(i=>{const[t,id]=i.value.split(':');return{t,id}});A.upd(aid,x=>x.items.push(...sel));closeModal();renderLib();if(sel.length)S.toast('Added '+sel.length+' song'+(sel.length>1?'s':''))})}
function fileMenu(id){const f=F.get(id);if(!f)return;
 openModal(`<h2>${esc(f.name)}</h2><p>${fmtDur(f.dur)} · ${fmtSize(f.size)}</p><div class="mlist2"><button data-a="song">${ic('studio')}Add to the open song as a track</button><button data-a="new">${ic('plus')}Start a new song with this</button><button data-a="col">${ic('album')}Add to album or playlist</button><button data-a="ren">Rename</button><button data-a="dl">${ic('dl')}Download</button><button data-a="del" class="red">${ic('trash')}Delete</button></div>`,
 b=>b.onclick=async ev=>{const a=ev.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;closeModal();const r=await S.IDB.get('file:'+id);
  if(k==='song'||k==='new'){if(!r)return S.toast('File missing');try{const buf=await S.ensureAC().decodeAudioData(await r.blob.arrayBuffer());if(k==='new')S.create(f.name);S.addBufferTrack(buf,f.name);go('studio');S.toast(f.name+' added as a track')}catch(e){S.toast('Could not open that audio')}}
  else if(k==='col')addToCollection([{t:'f',id}]);else if(k==='dl'){if(r)S.saveFile(safeName(f.name)+'.'+(r.ext||'mp3'),r.blob,r.blob.type)}
  else if(k==='ren'){openModal(`<h2>Rename</h2><label class="fl">Name<input type="text" id="rn" value="${esc(f.name)}" maxlength="60"></label><div class="row2"><button data-x>Cancel</button><button class="cta" id="rGo">Save</button></div>`,bb=>bb.querySelector('#rGo').onclick=()=>{const v=bb.querySelector('#rn').value.trim().slice(0,60);if(v){const all=F.all();all.find(x=>x.id===id).name=v;F.save(all)}closeModal();renderLib()})}
  else if(k==='del'&&await confirmBox('Delete “'+f.name+'”?','This removes the file from your Library. Songs that already use it keep their copy.')){F.save(F.all().filter(x=>x.id!==id));S.IDB.del('file:'+id);A.save(A.all().map(a=>({...a,items:a.items.filter(x=>!(x.t==='f'&&x.id===id))})));renderLib();S.toast('Deleted')}})}
$('v-library').addEventListener('click',async e=>{const t=e.target;
 const menu=t.closest('[data-menu]');if(menu){e.stopPropagation();return songMenu(menu.dataset.menu)}
 const fv=t.closest('[data-fav]');if(fv){e.stopPropagation();P.upd(fv.dataset.fav,x=>x.fav=!x.fav);return renderLib()}
 const tb=t.closest('[data-tab2]');if(tb&&tb.dataset.tab2==='notes'){return go('notes')}if(tb&&tb.dataset.tab2==='convert'){return go('convert')}if(tb){lib.tab=tb.dataset.tab2;lib.album=null;lib.proj=null;return renderLib()}
 const f=t.closest('[data-f]');if(f){lib.filter=f.dataset.f;return renderLib()}
 const lt=t.closest('[data-lt]');if(lt){const k=lt.dataset.lt;if(k==='recent'||k==='trash'||k==='imported'){lib.tab=k;return renderLib()}lib.filter=lib.filter===k?'all':k;return renderLib()}
 if(t.closest('[data-lall]')){lib.filter='all';return renderLib()}
 if(t.closest('[data-lsort]')){lib.sort=lib.sort==='name'?'recent':'name';return renderLib()}
 if(t.closest('[data-lsq]')){lib.sq=!(lib.sq||lib.q);if(!lib.sq)lib.q='';renderLib();const s=$('libSearch');if(s)s.focus();return}
 if(t.closest('[data-lnew]')){openModal(`<h2>New</h2><div class="sheetlist"><button data-ln="song">${ic('plus')}New song</button><button data-ln="imp">${ic('upload')}Import songs (MP3, WAV…)</button><button data-ln="pf">${ic('file')}Open a SauceLab project file</button><button data-ln="album">${ic('album')}New album</button><button data-ln="playlist">${ic('list')}New playlist</button></div><div class="row2"><span class="sp"></span><button data-x>Close</button></div>`,b=>b.querySelectorAll('[data-ln]').forEach(y=>y.onclick=()=>{const k=y.dataset.ln;closeModal();if(k==='song')newSong();else if(k==='imp')importSongs();else if(k==='pf'){const d=document.createElement('button');d.dataset.openpf='1';d.hidden=true;$('v-library').appendChild(d);d.click();d.remove()}else editCollection(null,k)}));return}
 const q=t.closest('[data-q]');if(q)return newSong();
 if(t.closest('[data-openpf]')){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const id=S.importProjectJSON(JSON.parse(await f.text()));if(!id)throw 0;S.toast('Opened “'+(P.get(id)?.title||'song')+'”');renderLib()}catch(err){S.toast('That isn’t a SauceLab project file.')}};i.click();return}
 const nc=t.closest('[data-newcol]');if(nc)return editCollection(null,nc.dataset.newcol);
 const c=t.closest('[data-col]');if(c){lib.album=c.dataset.col;return renderLib()}
 if(t.closest('[data-backlib]')){lib.album=null;lib.proj=null;return renderLib()}
 if(t.closest('[data-impsongs]'))return importSongs();
 const pl=t.closest('[data-plug]');if(pl){const k=pl.dataset.plug,i=document.createElement('input');i.type='file';i.multiple=true;i.accept=k==='pre'?'.json,.fst,.fxp,.fxb,.vstpreset,.aupreset,.xps,.tfx,.preset,.vst3,.dll,.component,.aax,.vst':'audio/*,.wav,.aiff,.mp3,.m4a,.flac';
  i.onchange=async()=>{const fs=[...i.files];if(!fs.length)return;const bins=fs.filter(f=>/\.(vst3?|dll|component|aaxplugin|aax)$/i.test(f.name));if(bins.length)openModal(`<h2>Desktop plugins can’t run here</h2><p>${bins.map(f=>esc(f.name)).join(', ')} ${bins.length>1?'are':'is a'} desktop plugin${bins.length>1?'s':''} (VST/AU/AAX). Web apps can’t load them, so SauceLab skipped ${bins.length>1?'them':'it'}. Use SauceLab’s built-in effects, or bring that plugin’s sound in as a sample.</p><div class="row2"><button data-x>OK</button></div>`);
   const rest=fs.filter(f=>!bins.includes(f));if(rest.length){if(k==='pre')await S.importPresets(rest);else await S.importAudioKind(rest,k)}setTimeout(renderLib,300)};i.click();return}
 if(lib.proj&&P.get(lib.proj)){const id=lib.proj;if(t.closest('[data-pst]'))return openInStudio(id);if(t.closest('[data-pplay]'))return playQueue([{t:'p',id}]);if(t.closest('[data-pmore]'))return songMenu(id,true);
  if(t.closest('[data-pdl]')){(async()=>{const r=await getMix(id);if(r)S.saveFile(safeName(P.get(id).title)+'.mp3',r.blob,'audio/mpeg')})();return}
  const pv=t.closest('[data-pv]');if(pv)return versionAct(id,+pv.dataset.i,pv.dataset.pv)}
 const a=lib.album&&A.get(lib.album);
 if(a){if(t.closest('[data-aplay]'))return playQueue(a.items,0);if(t.closest('[data-ashuf]')){const q2=[...a.items].sort(()=>Math.random()-.5);return playQueue(q2,0)}
  if(t.closest('[data-afav]')){A.upd(a.id,x=>x.fav=!x.fav);return renderLib()}if(t.closest('[data-aadd]'))return addSongsTo(a.id);if(t.closest('[data-aedit]'))return editCollection(a.id);
  const row=t.closest('[data-ai]');if(row){const i=+row.dataset.ai,live=a.items.filter(itemMeta),it=live[i];
   const mv=t.closest('[data-mv]');if(mv){const j=i+(+mv.dataset.mv);if(j<0||j>=live.length)return;A.upd(a.id,x=>{const l=x.items.filter(itemMeta);[l[i],l[j]]=[l[j],l[i]];x.items=l});return renderLib()}
   if(t.closest('[data-rm]')){A.upd(a.id,x=>{x.items=x.items.filter(y=>!(y.t===it.t&&y.id===it.id))});return renderLib()}
   return playQueue(live,i)}}
 const o=t.closest('[data-open]');if(o){if(t.closest('[data-menu],.more,[data-fav]'))return;lib.proj=o.dataset.open;lib.album=null;renderLib();scrollTo(0,0);return}
 const fr=t.closest('[data-file]');if(fr){const k=t.closest('[data-fa]')?.dataset.fa;if(k==='more')return fileMenu(fr.dataset.file);return playQueue([{t:'f',id:fr.dataset.file}])}
 const h=t.closest('[data-hist]');if(h){const hist=LS.get(K.hist,[]).filter(x=>itemMeta(x));return playQueue(hist.map(x=>({t:x.t,id:x.id})),+h.dataset.hist)}
 const rs=t.closest('[data-restore]');if(rs){P.upd(rs.dataset.restore,x=>x.deleted=0);S.toast('Restored');return renderLib()}
 const kl=t.closest('[data-kill]');if(kl){const p=P.get(kl.dataset.kill);if(await confirmBox('Delete “'+(p.title||'Untitled song')+'” forever?','This can’t be undone.','Delete forever')){P.save(P.all().filter(x=>x.id!==p.id));try{localStorage.removeItem(PJ(p.id))}catch(err){}S.IDB.del('mix:'+p.id);renderLib()}}});
$('v-library').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.pc'))e.target.click()});

/* ---------- converter ---------- */
const CV={file:null,buf:null,url:null};
const CVF=[{v:'mp3',l:'MP3',d:'Audio · plays anywhere',k:'a'},{v:'wav',l:'WAV',d:'Audio · full quality',k:'a'},{v:'m4a',l:'M4A',d:'Audio · AAC, Apple friendly',k:'r',mt:['audio/mp4;codecs=mp4a.40.2']},{v:'opus',l:'OPUS',d:'Audio · small files',k:'r',mt:['audio/ogg;codecs=opus','audio/webm;codecs=opus']},{v:'mp4',l:'MP4',d:'Video · for TikTok, IG, YouTube',k:'v',mt:['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1.42E01E,opus','video/mp4']},{v:'webm',l:'WEBM',d:'Video · web format',k:'v',mt:['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']}];
const cvMt=f=>f.mt?f.mt.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t)):'x';
const cvList=()=>CVF.filter(f=>cvMt(f));
const cvCur=()=>CVF.find(f=>f.v===(CV.fmt||'mp3'))||CVF[0];
const canShareF=()=>{try{return!!(navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'])],'a.mp3',{type:'audio/mpeg'})]}))}catch(e){return false}};

const CVSITE='https://saucelab-i95s.netlify.app',CVBLOCK=/(^|\.)(youtube\.com|youtu\.be|googlevideo\.com|ytimg\.com|tiktokcdn\.com|tiktokcdn-us\.com|cdninstagram\.com|fbcdn\.net|scdn\.co|sndcdn\.com|tiktok\.com|instagram\.com|spotify\.com|soundcloud\.com|music\.apple\.com|twitter\.com|x\.com|facebook\.com|fb\.watch|snapchat\.com|twitch\.tv|vimeo\.com|audiomack\.com|deezer\.com|tidal\.com|pandora\.com|music\.amazon\.)/i;
function renderConv(){const el=$('v-convert');if(!el)return;el.innerHTML=convHTML();bindConv()}
function cvFixUrl(u){try{const x=new URL(u.trim());let m;if(/drive\.google\.com$/.test(x.hostname)&&(m=x.pathname.match(/\/file\/d\/([^/]+)/)||[0,x.searchParams.get('id')])[1])return'https://drive.google.com/uc?export=download&id='+m[1];if(/dropbox\.com$/.test(x.hostname)){x.searchParams.set('dl','1');return x.href}return x.href}catch(e){return null}}
async function loadUrl(raw){const err=$('cvUErr'),btn=$('cvUGo');const say=m=>{if(err)err.textContent=m};say('');const u=cvFixUrl(raw||'');if(!u||!/^https?:/i.test(u))return say('Paste a full link that starts with https://');
 const host=new URL(u).hostname;if(CVBLOCK.test(host)||/[?&]source=youtube\b/.test(u))return say('SauceLab can’t download from streaming sites like YouTube, TikTok or Spotify. Use your own copy of the file, or paste a direct file link (Google Drive, Dropbox, or a link ending in .mp3, .wav, .mp4).');
 if(btn){btn.disabled=true;btn.textContent='Getting it…'}
 try{let r=null;try{r=await fetch(u,{mode:'cors'});if(!r.ok)r=null}catch(e){r=null}
  if(!r)r=await fetch(CVSITE+'/api/media?url='+encodeURIComponent(u));
  if(!r.ok){let m='';try{m=(await r.json()).error}catch(e){}throw new Error(m||'That link didn’t give us a file ('+r.status+').')}
  const ct=(r.headers.get('content-type')||'').split(';')[0];if(/text\/html/.test(ct))throw new Error('That link opens a web page, not a file. Use a direct download link.');
  const blob=await r.blob();if(blob.size>100e6)throw new Error('That file is over 100 MB.');
  let name=decodeURIComponent((new URL(r.url&&!r.url.includes('/api/media')?r.url:u).pathname.split('/').pop()||'').replace(/\+/g,' '))||'linked file';if(name==='uc')name='Drive file';const cd=r.headers.get('content-disposition');const fm=cd&&cd.match(/filename\*?=(?:UTF-8'')?"?([^";]+)/i);if(fm)name=decodeURIComponent(fm[1]);
  if(!/\.[a-z0-9]{2,4}$/i.test(name))name+='.'+((ct.split('/')[1]||'mp3').replace('mpeg','mp3').replace('x-',''));
  await loadConv(new File([blob],name,{type:blob.type||ct}))}
 catch(e){say(e.message||'Couldn’t get that link.');if(btn){btn.disabled=false;btn.textContent='Get file'}}}
function convHTML(){const f=CV.file,b=CV.buf,done=CV.out,cur=cvCur(),src=CV.isVid?'Video':'Audio',hd=`<div class="cvhd"><h1>${f?src:'Video'} to ${cur.l}</h1>`;
 if(!f||!b)return`<div class="cvx">${hd}<p>Turn any video or audio file into MP3, WAV, M4A or MP4. Nothing to install, no watermark, free.</p></div>
 <div class="drop2 cvdrop" id="cvDrop"><span class="cvup">${ic('upload')}</span><b>Click or drag & drop to upload your file</b><span class="dim">MP4, MOV, MP3, WAV, M4A, AAC, FLAC and more</span><button class="cta cvbig" id="cvPick">Select a file</button><input type="file" id="cvIn" accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.flac,.ogg,.mp4,.mov,.webm" hidden></div>
 <div class="cvor"><span>or paste a link</span></div><div class="cvurl"><input type="url" id="cvU" placeholder="https://… Google Drive, Dropbox or a direct file link" inputmode="url" autocapitalize="off"><button class="cta" id="cvUGo">Get file</button></div><p class="auerr" id="cvUErr"></p><div class="cvfmts">${cvList().map(x=>`<button class="cvchip${x.v===cur.v?' on':''}" data-cvf="${x.v}">${x.l}</button>`).join('')}</div>
 <p class="dim cvnote">Works with your own files and direct file links. It doesn’t download from YouTube, TikTok or other streaming sites. For beats, use the producer’s own download.</p></div>`;
 const st=CV.step||0,pct=CV.pct||0,vid=cur.k==='v',steps=['Decoding your file',(cur.k==='a'?'Converting':'Recording')+' to '+cur.l,vid?'Encoding the video':'Encoding the audio','Preparing your download'];
 return`<div class="cvx">${hd}</div>
 <div class="cvcard"><div class="cvfile"><span class="cvfi">${ic(CV.isVid?'film':'file')}</span><div><b>${esc(f.name)}</b><small>${fmtSize(f.size)} · ${fmtDur(b.duration)} · ${CV.isVid?'Video':b.numberOfChannels===1?'Mono':'Stereo'}</small></div>${CV.busy?`<span class="cvpct">${pct}%</span>`:''}<button class="cvx-x" data-cv="clear" aria-label="Remove file">${ic('trash')}</button></div>
 ${CV.busy||done?`<ul class="cvsteps">${steps.map((s2,i)=>`<li class="${i<st||done?'ok':i===st?'now':''}"><i></i>${s2}</li>`).join('')}</ul><div class="cvbar"><i style="width:${done?100:pct}%"></i></div>${CV.busy&&cur.k!=='a'?`<p class="dim cvrt">This format records in real time, so it takes about ${fmtDur(b.duration)}. Keep this page open.</p>`:''}`:
 `<ul class="cvsteps"><li class="ok"><i></i>Uploaded securely</li><li class="ok"><i></i>Reading your file</li><li class="ok"><i></i>Checking your file</li></ul>
 ${CV.isVid?`<video controls playsinline src="${CV.url}" class="cvvid"></video>`:`<audio controls src="${CV.url}" class="cvaudio"></audio>`}
 <span class="cvlbl">Select format to convert to</span>
 <div class="cvgrid">${cvList().map(x=>`<button class="cvopt${x.v===cur.v?' on':''}" data-cvf="${x.v}"><b>${x.l}</b><small>${x.d}</small></button>`).join('')}</div>
 <button class="cta cvbig" data-cv="go">Convert to ${cur.l}</button>
 <details class="cvmore"><summary>More options</summary>
  <div class="opt"><span>Name</span><input type="text" id="cvName" value="${esc(CV.name||f.name.replace(/\.[^.]+$/,''))}" maxlength="60"></div>
  <div class="opt" id="cvBrRow"${cur.v!=='mp3'?' hidden':''}><span>Bitrate</span><select id="cvBr"><option>128</option><option>192</option><option>256</option><option selected>320</option></select></div>
  <div class="opt"${cur.k!=='a'?' hidden':''}><span>Sample rate</span><select id="cvSr"><option value="44100">44,100 Hz</option><option value="48000">48,000 Hz</option></select></div>
  <div class="opt"${cur.k!=='a'?' hidden':''}><span>Channels</span><select id="cvCh"><option value="2">Stereo</option><option value="1">Mono</option></select></div>
  <div class="opt"><span>Save to Library as</span><select id="cvKind"><option value="beat">Beat</option><option value="song">Song</option><option value="sample">Sample</option></select></div>
  <label class="sw" style="margin:6px 0"><input type="checkbox" id="cvNorm"> Normalize volume</label>
  <div class="btnrow"><button data-cv="song">${ic('studio')}Add to open song</button></div></details>`}
 </div>
 ${done?`<div class="cvdone"><span class="cvok">${ic('check')}</span><h2>Your file is ready</h2><p class="dim">${esc(done.name)}.${done.ext} · ${fmtSize(done.blob.size)}</p>
  <div class="cvacts"><button class="cta cvbig" data-cv="get">${ic('dl')}Download</button>${canShareF()?`<button class="cvbig cvsec" data-cv="phone">${ic('share')}Save to phone</button>`:''}<button class="cvbig cvsec" data-cv="savelib">${ic('lib')}Save to Library</button></div>
  <button class="cvagain" data-cv="again">Convert another file</button></div>`:''}
 <div class="prog" hidden id="cvProg"><i></i></div></div>`}
function bindConv(){const drop=$('cvDrop'),inp=$('cvIn');const ug=$('cvUGo');if(ug){ug.onclick=()=>loadUrl($('cvU').value);$('cvU').onkeydown=e=>{if(e.key==='Enter')loadUrl(e.target.value)};$('cvU').onpaste=e=>setTimeout(()=>{const v=e.target.value;if(/^https?:/.test(v))loadUrl(v)},50)}if(drop&&inp){$('cvPick').onclick=()=>inp.click();inp.onchange=()=>{if(inp.files[0])loadConv(inp.files[0])};
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');const f=e.dataTransfer.files[0];if(f)loadConv(f)};}
 document.querySelectorAll('[data-cvf]').forEach(b=>b.onclick=()=>{const n=$('cvName');if(n)CV.name=n.value;CV.fmt=b.dataset.cvf;renderConv()});
 document.querySelectorAll('[data-cv]').forEach(b=>b.onclick=()=>{const k=b.dataset.cv;
  if(k==='clear'||k==='again'){if(CV.url)URL.revokeObjectURL(CV.url);Object.assign(CV,{file:null,buf:null,url:null,out:null,busy:false,step:0,pct:0,isVid:false,name:null});renderConv();return}
  if(k==='get'&&CV.out){S.saveFile(safeName(CV.out.name)+'.'+CV.out.ext,CV.out.blob,CV.out.blob.type);return}
  if(k==='phone'&&CV.out){const o=CV.out,file=new File([o.blob],safeName(o.name)+'.'+o.ext,{type:o.blob.type});navigator.share({files:[file],title:o.name}).catch(()=>{});return}
  if(k==='savelib'&&CV.out){(async()=>{const o=CV.out,id=S.nid();if(!await S.IDB.set('file:'+id,{blob:o.blob,ext:o.ext})){S.toast('Storage is full');return}const all=F.all();all.unshift({id,name:o.name,kind:o.kind||'beat',size:o.blob.size,dur:o.dur,added:now(),fmt:o.ext});F.save(all);S.toast('Saved to Library › Imported')})();return}
  runConv(k)})}
function cvVidInfo(url){return new Promise(r=>{const v=document.createElement('video');v.preload='metadata';v.muted=true;v.onloadedmetadata=()=>r(v.videoWidth>0?{w:v.videoWidth,h:v.videoHeight}:null);v.onerror=()=>r(null);setTimeout(()=>r(null),4000);v.src=url})}
async function loadConv(f){S.toast('Reading '+f.name+'…',0);try{const ab=await f.arrayBuffer(),buf=await S.ensureAC().decodeAudioData(ab);if(CV.url)URL.revokeObjectURL(CV.url);Object.assign(CV,{out:null,busy:false,step:0,pct:0,name:null});CV.file=f;CV.buf=buf;CV.url=URL.createObjectURL(f);
  CV.vinfo=/^video\//.test(f.type)||/\.(mp4|mov|webm|m4v)$/i.test(f.name)?await cvVidInfo(CV.url):null;CV.isVid=!!CV.vinfo;if(!CV.fmt)CV.fmt='mp3';S.toast('Loaded '+f.name);renderConv()}
 catch(e){S.toast('Couldn’t read the audio in that file. This browser may not support that format. MP4, MP3, WAV and M4A work best.',6000)}}
// records audio (and a picture) in real time with MediaRecorder
function cvRecord(fmt,buf,onPct){return new Promise((res,rej)=>{const mt=cvMt(fmt),c=S.ensureAC(),dst=c.createMediaStreamDestination(),D=buf.duration;let tracks=[...dst.stream.getAudioTracks()],draw=null,vel=null,an=null,src;
  if(fmt.k==='v'){let W=1280,H=720;const vi=CV.isVid&&CV.vinfo;if(vi){const s=Math.min(1,1280/Math.max(vi.w,vi.h));W=Math.round(vi.w*s/2)*2;H=Math.round(vi.h*s/2)*2}
   const can=document.createElement('canvas');can.width=W;can.height=H;const x=can.getContext('2d');tracks=[...can.captureStream(30).getVideoTracks(),...tracks];
   if(vi){vel=document.createElement('video');vel.src=CV.url;vel.playsInline=true;draw=()=>{try{x.drawImage(vel,0,0,W,H)}catch(e){}}}
   else{an=c.createAnalyser();an.fftSize=128;const fd=new Uint8Array(an.frequencyBinCount),nm=(CV.name||CV.file.name).replace(/\.[^.]+$/,'');
    draw=t=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1a0f0c');g.addColorStop(1,'#0b0b0e');x.fillStyle=g;x.fillRect(0,0,W,H);const rg=x.createRadialGradient(W*.3,H*.3,0,W*.3,H*.3,W*.6);rg.addColorStop(0,'rgba(255,90,54,.35)');rg.addColorStop(1,'rgba(255,90,54,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
     x.fillStyle='#fff';x.textAlign='center';x.font='700 '+Math.round(H/12)+'px Geist,Manrope,sans-serif';x.fillText(nm.slice(0,40),W/2,H*.4);x.font='500 '+Math.round(H/30)+'px Geist,Manrope,sans-serif';x.fillStyle='rgba(255,255,255,.65)';x.fillText('made on SauceLab',W/2,H*.48);
     an.getByteFrequencyData(fd);const n=40,bw=W*.6/n;for(let i=0;i<n;i++){const v=fd[Math.floor(i*fd.length/50)]/255,bh=Math.max(6,v*H*.25);x.fillStyle='rgba(255,'+Math.round(120-60*v)+',80,'+(.5+.5*v)+')';x.beginPath();x.roundRect(W*.2+i*bw+bw*.2,H*.72-bh/2,bw*.6,bh,bw*.3);x.fill()}
     x.fillStyle='rgba(255,255,255,.15)';x.fillRect(W*.2,H*.88,W*.6,4);x.fillStyle='#ff5a36';x.fillRect(W*.2,H*.88,W*.6*Math.min(1,t/D),4)}}}
  const rec=new MediaRecorder(new MediaStream(tracks),Object.assign({mimeType:mt,audioBitsPerSecond:192000},fmt.k==='v'?{videoBitsPerSecond:4e6}:{})),chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  const g=c.createGain();g.gain.value=CV.gain||1;g.connect(dst);if(an){g.connect(an)}
  if(vel){src=c.createMediaElementSource(vel);src.connect(g)}else{src=c.createBufferSource();src.buffer=buf;src.connect(g)}
  let t0,tm,done=false;const loop=()=>{const el=vel?vel.currentTime:c.currentTime-t0;if(draw)draw(el);onPct(Math.min(99,Math.round(el/D*100)));tm=setTimeout(loop,33)};
  const fin=()=>{if(done)return;done=true;setTimeout(()=>{clearTimeout(tm);try{vel?vel.pause():src.stop()}catch(e){}if(rec.state!=='inactive')rec.stop()},250)};
  rec.onstop=()=>{try{src.disconnect()}catch(e){}res(new Blob(chunks,{type:mt.split(';')[0]}))};rec.onerror=e=>rej(e.error||new Error('recording failed'));
  rec.start(500);t0=c.currentTime;if(vel){vel.onended=fin;vel.play().catch(rej)}else{src.onended=fin;src.start()}setTimeout(fin,(D+1.5)*1000);loop()})}
async function convert(){const sr=+$('cvSr').value,ch=+$('cvCh').value,b=CV.buf,len=Math.ceil(b.duration*sr),oc=new OfflineAudioContext(ch,len,sr),s=oc.createBufferSource();s.buffer=b;
 let node=s;if($('cvNorm').checked){let pk=0;for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i+=2){const v=Math.abs(d[i]);if(v>pk)pk=v}}const g=oc.createGain();g.gain.value=pk>0?Math.min(8,.98/pk):1;s.connect(g);node=g}
 node.connect(oc.destination);s.start(0);return oc.startRendering()}
function encMp3(lame,buf,kbps){const ch=buf.numberOfChannels,enc=new lame.Mp3Encoder(ch,buf.sampleRate,kbps),cv=a=>{const o=new Int16Array(a.length);for(let i=0;i<a.length;i++){const x=Math.max(-1,Math.min(1,a[i]));o[i]=x<0?x*32768:x*32767}return o},L=cv(buf.getChannelData(0)),R=ch>1?cv(buf.getChannelData(1)):null,out=[];
 for(let i=0;i<L.length;i+=1152){const m=R?enc.encodeBuffer(L.subarray(i,i+1152),R.subarray(i,i+1152)):enc.encodeBuffer(L.subarray(i,i+1152));if(m.length)out.push(new Uint8Array(m))}const f=enc.flush();if(f.length)out.push(new Uint8Array(f));return new Blob(out,{type:'audio/mpeg'})}
function encWav(buf){const ch=buf.numberOfChannels,n=buf.length,ab=new ArrayBuffer(44+n*ch*2),v=new DataView(ab),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');v.setUint32(4,36+n*ch*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);v.setUint32(24,buf.sampleRate,true);v.setUint32(28,buf.sampleRate*ch*2,true);v.setUint16(32,ch*2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*ch*2,true);
 const C=[];for(let c=0;c<ch;c++)C.push(buf.getChannelData(c));let o=44;for(let i=0;i<n;i++)for(let c=0;c<ch;c++){const x=Math.max(-1,Math.min(1,C[c][i]));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2}return new Blob([ab],{type:'audio/wav'})}
let convBusy=false;
// import old songs straight into the Library (kept as-is, no re-encoding)
function importSongs(){const inp=document.createElement('input');inp.type='file';inp.multiple=true;inp.accept='audio/*,.mp3,.wav,.m4a,.aac,.flac,.ogg';
 inp.onchange=async()=>{const fs=[...inp.files];if(!fs.length)return;let ok=0,bad=[];S.toast('Importing '+fs.length+' file'+(fs.length>1?'s':'')+'…',0);
  for(const f of fs){try{const ab=await f.arrayBuffer();let dur=0;try{const b=await S.ensureAC().decodeAudioData(ab.slice(0));dur=b.duration}catch(e){throw new Error('not audio')}
   const ext=(f.name.split('.').pop()||'audio').toLowerCase(),id=S.nid();if(!await S.IDB.set('file:'+id,{blob:f,ext}))throw new Error('storage full');
   const all=F.all();all.unshift({id,name:f.name.replace(/\.[^.]+$/,'').slice(0,60),kind:'song',size:f.size,dur,added:now(),fmt:ext});F.save(all);ok++}catch(e){bad.push(f.name+(e.message==='storage full'?' (storage full)':''))}}
  S.toast(ok?`Imported ${ok} song${ok>1?'s':''} to Library › Imported`:'Nothing imported',3000);if(bad.length)openModal(`<h2>Some files didn’t import</h2><p>These aren’t audio files this browser can play:</p><ul>${bad.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><div class="row2"><button data-x>OK</button></div>`);
  lib.tab='imported';lib.album=null;lib.proj=null;if(document.body.dataset.view==='library')renderConv();else go('library')};inp.click()}
window.importSongs=importSongs;
async function runConv(mode){if(mode==='go'){if(convBusy||!CV.buf)return;convBusy=true;const v=id=>{const el=$(id);return el?(el.type==='checkbox'?el.checked:el.value):null};
  const opt={name:(v('cvName')||CV.name||'audio').trim().slice(0,60),fmt:CV.fmt||'mp3',br:+(v('cvBr')||320),sr:+(v('cvSr')||44100),ch:+(v('cvCh')||2),kind:v('cvKind')||'beat',norm:!!v('cvNorm')};
  const set=(st,p)=>{CV.step=st;CV.pct=p;renderConv()},tick=ms=>new Promise(z=>setTimeout(z,ms));
  try{CV.busy=true;set(0,8);await tick(250);set(1,30);
   const b=CV.buf,len=Math.ceil(b.duration*opt.sr),oc=new OfflineAudioContext(opt.ch,len,opt.sr),s=oc.createBufferSource();s.buffer=b;let node=s;
   if(opt.norm){let pk=0;for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i+=2){const x=Math.abs(d[i]);if(x>pk)pk=x}}const g=oc.createGain();g.gain.value=pk>0?Math.min(8,.98/pk):1;s.connect(g);node=g}
   node.connect(oc.destination);s.start(0);const out=await oc.startRendering();set(2,60);await tick(30);
   let blob,ext;const fm=cvCur();if(opt.fmt==='mp3'){const lame=await S.loadLame();blob=encMp3(lame,out,opt.br);ext='mp3'}else if(opt.fmt==='wav'){blob=encWav(out);ext='wav'}
   else{let pk=1;if(opt.norm&&CV.isVid){pk=0;const d=CV.buf.getChannelData(0);for(let i=0;i<d.length;i+=4)pk=Math.max(pk,Math.abs(d[i]))}CV.gain=opt.norm&&CV.isVid&&pk>0?Math.min(8,.98/pk):1;set(1,0);
    blob=await cvRecord(fm,out,p=>{CV.pct=p;const pe=document.querySelector('.cvpct'),be=document.querySelector('.cvbar i');if(pe)pe.textContent=p+'%';if(be)be.style.width=p+'%'});set(2,96);
    const m=blob.type;ext=fm.v==='m4a'?'m4a':fm.v==='opus'?(m.includes('ogg')?'ogg':'webm'):m.includes('mp4')?'mp4':'webm';if(fm.v==='m4a')blob=new Blob([blob],{type:'audio/mp4'})}set(3,98);await tick(250);
   CV.busy=false;CV.out={blob,ext,name:opt.name,kind:opt.kind,dur:out.duration};renderConv()}
  catch(e){CV.busy=false;CV.step=0;renderConv();S.toast('Conversion failed: '+(e&&e.message||'error'),5000)}finally{convBusy=false}return}
 if(convBusy||!CV.buf)return;convBusy=true;const prog=$('cvProg'),bar=prog&&prog.firstChild;if(prog){prog.hidden=false;bar.style.width='15%'}
 try{const name=($('cvName').value||'audio').trim().slice(0,60),fmt=CV.fmt==='wav'?'wav':'mp3',kind=$('cvKind').value;S.toast('Converting…',0);const out=await convert();if(bar)bar.style.width='55%';await new Promise(z=>setTimeout(z,20));
  if(mode==='song'){S.addBufferTrack(out,name);if(bar)bar.style.width='100%';S.toast(name+' added to “'+(S.project.title||'your song')+'”');go('studio');return}
  let blob,ext;if(fmt==='mp3'){const lame=await S.loadLame();blob=encMp3(lame,out,+$('cvBr').value);ext='mp3'}else{blob=encWav(out);ext='wav'}if(bar)bar.style.width='100%';
  if(mode==='dl')await S.saveFile(safeName(name)+'.'+ext,blob,blob.type);
  else{const id=S.nid();if(!await S.IDB.set('file:'+id,{blob,ext}))throw new Error('storage full');const all=F.all();all.unshift({id,name,kind,size:blob.size,dur:out.duration,added:now(),fmt:ext});F.save(all);S.toast('Saved to Library › Imported audio')}}
 catch(e){S.toast('Conversion failed: '+(e&&e.message||'error'),5000)}finally{convBusy=false;if(prog)setTimeout(()=>{prog.hidden=true},800)}}

/* ---------- notes ---------- */
const SECT=['Intro','Verse','Pre-hook','Hook','Bridge','Outro','Other'],SCOL={Intro:'#5cc8ff',Verse:'#38d39f','Pre-hook':'#ffc93c',Hook:'#ff6b4a',Bridge:'#b18cff',Outro:'#5cc8ff',Other:'#9b99a6'};
const notes=()=>LS.get(K.notes,[]),saveNotes=v=>LS.set(K.notes,v),folders=()=>LS.get(K.folders,['Ideas','Finished lyrics']);
const NS={cur:null,folder:'all',q:''};
function newNote(o){const n={id:S.nid(),title:o.title||'',folder:o.folder||(NS.folder!=='all'&&NS.folder!=='fav'?NS.folder:''),concept:'',project:o.project||'',sections:[{type:'Notes',text:''}],favs:[],rhymes:'',rem:[],memos:[],drafts:[],created:now(),updated:now()};const a=notes();a.unshift(n);saveNotes(a);return n}
const getNote=id=>notes().find(n=>n.id===id);
function onePage(n){if(n.sections.length===1&&!n.concept)return false;const parts=[];if(n.concept&&n.concept.trim())parts.push(n.concept.trim());n.sections.forEach(s=>{if(s.text.trim())parts.push(s.text.replace(/\s+$/,''))});n.sections=[{type:'Notes',text:parts.join('\n\n')}];n.concept='';return true}
function noteText(n){return n.sections.map(s=>s.text).join('\n')}
function noteSnippet(n){const l=noteText(n).split('\n').find(x=>x.trim());return l?l.trim():(n.concept||'Empty note')}
function syl(w){w=w.toLowerCase().replace(/[^a-z']/g,'').replace(/'/g,'');if(!w)return 0;if(w.length<=3)return 1;w=w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/,'').replace(/^y/,'');const m=w.match(/[aeiouy]{1,2}/g);return m?m.length:1}
const lineSyl=l=>l.split(/\s+/).reduce((s,w)=>s+syl(w),0);
document.addEventListener('click',e=>{if(e.target.closest('[data-notesback]')){lib.tab='songs';lib.proj=null;lib.album=null;go('library')}});
function renderNotes(){const el=$('v-notes');el.innerHTML=`<div class="vh"><h1>Notes</h1><button class="cta" id="nNew">${ic('plus')}New note</button><div class="sub">Write lyrics, save ideas, record voice memos, and link them to your songs.</div></div><div class="notes" id="nWrap"><div class="nlist" id="nList"></div><div class="ned" id="nEd"></div></div>`;
 $('nNew').onclick=()=>{const n=newNote({});openNote(n.id)};renderNotesList();if(NS.cur&&getNote(NS.cur))openNote(NS.cur,true);else{const f=notes()[0];if(f&&innerWidth>900)openNote(f.id,true);else $('nEd').innerHTML=`<div class="empty2"><b>No note open</b>Pick a note or start a new one.</div>`}}
function renderNotesList(){const el=$('nList');if(!el)return;const q=NS.q.toLowerCase(),fs=folders();
 const list=notes().filter(n=>(!q||(n.title+'\n'+n.concept+'\n'+noteText(n)).toLowerCase().includes(q))).sort((a,b)=>b.updated-a.updated);
 const snip=n=>{if(q){const l=(noteText(n)+'\n'+n.concept).split('\n').find(x=>x.toLowerCase().includes(q));if(l)return l.trim()}return noteSnippet(n)};
 el.innerHTML=`<input type="search" id="nQ" placeholder="Search all your lyrics" value="${esc(NS.q)}" aria-label="Search notes">
 ${list.length?list.map(n=>`<button class="nitem${n.id===NS.cur?' on':''}" data-n="${n.id}"><b>${esc(n.title||'Untitled note')}</b><small>${esc(snip(n))}</small><small>${n.folder?esc(n.folder)+' · ':''}${ago(n.updated)}${n.project&&P.get(n.project)?' · 🔗 '+esc(P.get(n.project).title||'song'):''}</small></button>`).join(''):`<div class="empty2">${notes().length?'No notes match.':'No notes yet. Tap New note to start writing.'}</div>`}`;
 const qi=$('nQ');qi.oninput=()=>{NS.q=qi.value;const p=qi.selectionStart;renderNotesList();const n=$('nQ');n.focus();n.setSelectionRange(p,p)}}
$('v-notes').addEventListener('click',e=>{const t=e.target,n=t.closest('[data-n]');if(n)return openNote(n.dataset.n);const f=t.closest('[data-nf]');if(f){NS.folder=f.dataset.nf;return renderNotesList()}
 if(t.closest('[data-nf-new]'))openModal(`<h2>New folder</h2><label class="fl">Name<input type="text" id="fN" maxlength="30"></label><div class="row2"><button data-x>Cancel</button><button class="cta" id="fGo">Create</button></div>`,b=>b.querySelector('#fGo').onclick=()=>{const v=b.querySelector('#fN').value.trim().slice(0,30);if(v&&!folders().includes(v))LS.set(K.folders,[...folders(),v]);closeModal();NS.folder=v||NS.folder;renderNotesList()})});
const ST={},deb=(k,f,ms)=>{clearTimeout(ST[k]);ST[k]=setTimeout(f,ms)};let lastTa=null;
function updNote(id,f,soft){const a=notes(),n=a.find(x=>x.id===id);if(!n)return;f(n);n.updated=now();saveNotes(a);const s=$('nSaved');if(s)s.textContent='Saved';if(!soft)renderNotesList()}
function openNote(id,keepScroll){for(const k in ST){clearTimeout(ST[k]);delete ST[k]}const ed0=$('nEd');if(ed0&&NS.cur){const pid=NS.cur,tt=$('nT');if(tt)updNote(pid,n=>{n.title=tt.value.slice(0,80);const c=$('nC'),r=$('nR');if(c)n.concept=c.value.slice(0,2000);if(r)n.rhymes=r.value.slice(0,2000);ed0.querySelectorAll('.secn').forEach(s=>{const i=+s.dataset.si,ta=s.querySelector('[data-ly]');if(n.sections[i]&&ta)n.sections[i].text=ta.value.slice(0,20000)})},true)}{const a=notes(),x=a.find(q=>q.id===id);if(x&&onePage(x))saveNotes(a)}const n=getNote(id);if(!n)return;NS.cur=id;const w=$('nWrap');if(!w){go('notes');return}w.classList.add('editing');const ps=P.live();
 const memoHTML=n.memos.map(m=>`<div class="memo" data-memo="${m.id}"><audio controls preload="none" data-src="${m.id}"></audio><button data-mm="more" aria-label="Memo options">${ic('more')}</button><small>${fmtDate(m.at)} · ${new Date(m.at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}${m.dur?' · '+fmtDur(m.dur):''}</small></div>`).join('');
 $('nEd').innerHTML=`<button class="linkb" id="nBack" style="align-self:flex-start">${ic('back')} All notes</button>
 <input type="text" class="ntitle" id="nT" value="${esc(n.title)}" placeholder="Song title" maxlength="80" aria-label="Song title">
 <div class="nmeta">
 <select id="nP" aria-label="Linked song"><option value="">Not linked to a song</option>${ps.map(p=>`<option value="${p.id}"${n.project===p.id?' selected':''}>🔗 ${esc(p.title||'Untitled song')}</option>`).join('')}</select>
 ${n.project&&P.get(n.project)?`<button id="nOpen">${ic('studio')}Open song</button>`:`<button id="nMk">${ic('plus')}Make a song from this</button>`}
 <span style="flex:1"></span><span class="saved" id="nSaved">Saved</span><span>Created ${fmtDate(n.created)}</span><button id="nDel" aria-label="Delete note" style="color:#ff6b6b">${ic('trash')}</button></div>
 
 <div class="ncols"><div style="display:flex;flex-direction:column;gap:12px" id="nSecs"></div>
 <div class="tools">
  <div class="tool rltool"><h3>Rhyme Lab</h3>${rlHTML("rlNote")}</div>
  <div class="tool"><h3>Voice memos <button id="mRec" class="recm">${ic('mic')}Record</button></h3><div id="nMemos">${memoHTML||'<small class="dim">Hum a melody or flow idea so you don’t forget it.</small>'}</div></div>
  <div class="tool"><h3>Reminders</h3><div style="display:flex;gap:6px"><input type="text" id="remT" placeholder="e.g. send hook to producer" aria-label="Reminder"><input type="date" id="remD" aria-label="Date" style="max-width:150px"><button id="remAdd">Add</button></div><div id="nRem">${n.rem.map(r=>`<div class="rem${r.done?' done':''}" data-r="${r.id}"><input type="checkbox" ${r.done?'checked':''} aria-label="Done"><span>${esc(r.text)}</span><small class="dim">${r.date?esc(r.date):''}</small><button data-rdel aria-label="Delete reminder" style="min-height:28px;width:28px;padding:0;background:transparent;border:0">${ic('x')}</button></div>`).join('')}</div></div>
  <div class="tool"><h3>Drafts <button id="dSave">Save draft</button></h3><div class="rows">${n.drafts.map((d,i)=>`<div class="row1" style="cursor:default"><span class="num">${n.drafts.length-i}</span><div><b>${esc(d.title||n.title||'Draft')}</b><small>${fmtDate(d.at)} ${new Date(d.at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</small></div><div class="acts"><button data-dres="${i}" style="width:auto;padding:0 10px">Restore</button><button data-ddel="${i}" aria-label="Delete draft">${ic('x')}</button></div></div>`).join('')||'<small class="dim">Save versions of this song to compare or go back to.</small>'}</div></div>
 </div></div>`;
 renderSections(n);renderNotesList();bindNote(n.id);if(!keepScroll)views.scrollTop=0}
function renderSections(n,el){el=el||$('nSecs');if(!el||!n)return;const s=n.sections[0]||{text:''},lines=s.text.split('\n').filter(l=>l.trim()).length;
 el.innerHTML=`<div class="secn one" data-si="0"><textarea class="lyr" data-ly spellcheck="true" placeholder="Start writing… lyrics, ideas, anything." aria-label="Note">${esc(s.text)}</textarea><div class="gut" data-gut hidden></div><div class="nstat" data-stat>${lines} lines</div></div>`;
 const ta=el.querySelector('[data-ly]');ta.style.height=Math.max(360,ta.scrollHeight+4)+'px'}
function gutter(){}
function renderStruct(n){const el=$('nStruct');if(el)el.innerHTML=n.sections.length>1?n.sections.map((s,i)=>`<button data-jump="${i}" style="--sc:${SCOL[s.type]}">${esc(s.type)}</button>`).join(''):''}
function bindNote(id){const ed=$('nEd'),N=()=>getNote(id);
 $('nBack').onclick=()=>{$('nWrap').classList.remove('editing');NS.cur=null;renderNotesList()};
 $('nT').oninput=e=>{$('nSaved').textContent='Saving…';deb('t',()=>updNote(id,n=>n.title=e.target.value.slice(0,80)),400)};
 $('nP').onchange=e=>{updNote(id,n=>n.project=e.target.value);openNote(id,true)};
 const op=$('nOpen');if(op)op.onclick=()=>openInStudio(N().project);
 const mk=$('nMk');if(mk)mk.onclick=()=>{const n=N();chooseSession(n.title,tp=>{const pid=S.create(n.title||'Untitled song',{type:tp});if(pid){updNote(id,x=>x.project=pid);go('studio',true);S.toast('New song linked to this note')}})};
 $('nDel').onclick=async()=>{if(await confirmBox('Delete this note?','The lyrics, drafts and voice memos in it are deleted for good.')){const n=N();n.memos.forEach(m=>S.IDB.del('memo:'+m.id));saveNotes(notes().filter(x=>x.id!==id));NS.cur=null;renderNotes()}};
 ed.oninput=e=>{const ta=e.target.closest('[data-ly]');if(!ta)return;const sec=ta.closest('.secn'),i=+sec.dataset.si;ta.style.height=Math.max(360,ta.scrollHeight+4)+'px';$('nSaved').textContent='Saving…';
  deb('s'+i,()=>{updNote(id,n=>n.sections[i].text=ta.value.slice(0,20000),true);const n=N();gutter(n,sec);const lines=ta.value.split('\n'),bars=lines.filter(l=>l.trim()).length,sy=lines.map(lineSyl).filter(Boolean),avg=sy.length?Math.round(sy.reduce((a,b)=>a+b)/sy.length):0;sec.querySelector('[data-stat]').textContent=bars+' lines'},350);gutter({favs:N().favs},sec)};
 ed.addEventListener('scroll',e=>{const ta=e.target;if(ta.matches&&ta.matches('[data-ly]'))ta.closest('.secn').querySelector('[data-gut]').scrollTop=ta.scrollTop},true);
 ed.addEventListener('focusin',e=>{if(e.target.matches('[data-ly]'))lastTa=e.target});
 ed.onchange=e=>{const st=e.target.closest('[data-st]');if(st){const i=+st.closest('.secn').dataset.si;updNote(id,n=>n.sections[i].type=st.value,true);renderSections(N())}
  const rm=e.target.closest('.rem');if(rm&&e.target.type==='checkbox'){updNote(id,n=>{const r=n.rem.find(x=>x.id===rm.dataset.r);if(r)r.done=e.target.checked},true);rm.classList.toggle('done',e.target.checked)}};
 ed.onclick=async e=>{const t=e.target;
  const sa=t.closest('[data-sa]');if(sa){const sec=sa.closest('.secn'),i=+sec.dataset.si,k=sa.dataset.sa,ta=sec.querySelector('[data-ly]');
   if(k==='fav'){const v=ta.value,p=ta.selectionStart,line=v.slice(v.lastIndexOf('\n',p-1)+1,(v.indexOf('\n',p)+1||v.length+1)-1).trim();if(!line)return S.toast('Put your cursor on a line first');updNote(id,n=>{if(!n.favs.includes(line))n.favs.push(line)},true);return openNote(id,true)}
   if(k==='fmt'){const v=ta.value.split('\n').map(l=>l.replace(/\s+/g,' ').trim()).map(l=>l?l.charAt(0).toUpperCase()+l.slice(1):'').join('\n').replace(/\n{3,}/g,'\n\n').trim();updNote(id,n=>n.sections[i].text=v,true);return renderSections(N())}
   if(k==='up'||k==='down'){const j=i+(k==='up'?-1:1);if(j<0||j>=N().sections.length)return;updNote(id,n=>{[n.sections[i],n.sections[j]]=[n.sections[j],n.sections[i]]},true);return renderSections(N())}
   if(k==='del'){if(ta.value.trim()&&!await confirmBox('Delete this '+N().sections[i].type.toLowerCase()+'?','Its lyrics are removed. Save a draft first if you might want them back.'))return;updNote(id,n=>n.sections.splice(i,1),true);return renderSections(N())}}
  const as=t.closest('[data-addsec]');if(as){updNote(id,n=>n.sections.push({type:as.dataset.addsec,text:''}),true);renderSections(N());const all=ed.querySelectorAll('[data-ly]');all[all.length-1].focus();return}
  const j=t.closest('[data-jump]');if(j){$('sec'+j.dataset.jump).scrollIntoView({behavior:'smooth',block:'center'});return}
  const uf=t.closest('[data-unfav]');if(uf){updNote(id,n=>n.favs.splice(+uf.dataset.unfav,1),true);return openNote(id,true)}
  const w=t.closest('[data-word]');if(w){const ta=lastTa;if(ta){const p=ta.selectionStart,v=ta.value,ins=(p&&!/\s$/.test(v.slice(0,p))?' ':'')+w.dataset.word;ta.value=v.slice(0,p)+ins+v.slice(ta.selectionEnd);ta.selectionStart=ta.selectionEnd=p+ins.length;ta.focus();ta.dispatchEvent(new Event('input',{bubbles:true}))}else navigator.clipboard?.writeText(w.dataset.word).then(()=>S.toast('Copied “'+w.dataset.word+'”')).catch(()=>{});return}
  if(t.closest('#remAdd')){const tx=$('remT').value.trim().slice(0,140);if(!tx)return;updNote(id,n=>n.rem.push({id:S.nid(),text:tx,date:$('remD').value,done:false}),true);return openNote(id,true)}
  const rd=t.closest('[data-rdel]');if(rd){const r=rd.closest('.rem').dataset.r;updNote(id,n=>n.rem=n.rem.filter(x=>x.id!==r),true);return openNote(id,true)}
  if(t.closest('#dSave')){updNote(id,n=>{n.drafts.unshift({at:now(),title:n.title,concept:n.concept,sections:JSON.parse(JSON.stringify(n.sections))});n.drafts=n.drafts.slice(0,20)},true);S.toast('Draft saved');return openNote(id,true)}
  const dr=t.closest('[data-dres]');if(dr){if(!await confirmBox('Restore this draft?','Your current lyrics are saved as a new draft first, so nothing is lost.','Restore',false))return;updNote(id,n=>{const d=n.drafts[+dr.dataset.dres];n.drafts.unshift({at:now(),title:n.title,concept:n.concept,sections:JSON.parse(JSON.stringify(n.sections))});n.sections=JSON.parse(JSON.stringify(d.sections));n.concept=d.concept||'';n.drafts=n.drafts.slice(0,20)});S.toast('Draft restored');return openNote(id,true)}
  const dd=t.closest('[data-ddel]');if(dd){updNote(id,n=>n.drafts.splice(+dd.dataset.ddel,1),true);return openNote(id,true)}
  if(t.closest('#mRec'))return memoRec(id);
  const mm=t.closest('[data-mm]');if(mm)return memoMenu(id,mm.closest('[data-memo]').dataset.memo)};
 ed.querySelectorAll('audio[data-src]').forEach(async a=>{const r=await S.IDB.get('memo:'+a.dataset.src);if(r&&r.blob)a.src=URL.createObjectURL(r.blob)});
 rlBind($('rlNote'),()=>lastTa)}
let memoR=null;
async function memoRec(id){const b=$('mRec');if(memoR){memoR.stop();return}
 let st;try{st=await S.getMic()}catch(e){return S.toast(S.isClaude()?'Voice memos need SauceLab on its own website. The mic is blocked in this preview.':'Microphone blocked. Allow the mic for this site in your browser settings.',6000)}
 const chunks=[],r=new MediaRecorder(st),t0=now();memoR=r;r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 r.onstop=async()=>{memoR=null;const blob=new Blob(chunks,{type:r.mimeType||'audio/webm'}),mid=S.nid();if(!await S.IDB.set('memo:'+mid,{blob}))return S.toast('Could not save the memo');updNote(id,n=>n.memos.unshift({id:mid,at:t0,dur:(now()-t0)/1000}),true);S.toast('Memo saved');openNote(id,true)};
 r.start();b.classList.add('live');b.innerHTML=ic('mic')+'Stop';S.toast('Recording memo… tap Stop when done',3000)}
function memoMenu(id,mid){openModal(`<h2>Voice memo</h2><div class="mlist2"><button data-a="song">${ic('studio')}Add to the linked song</button><button data-a="dl">${ic('dl')}Download</button><button data-a="del" class="red">${ic('trash')}Delete</button></div><div class="row2"><button data-x>Close</button></div>`,b=>b.onclick=async e=>{const a=e.target.closest('[data-a]');if(!a)return;closeModal();const r=await S.IDB.get('memo:'+mid);
 if(a.dataset.a==='song'){if(!r)return;const n=getNote(id);try{const buf=await S.ensureAC().decodeAudioData(await r.blob.arrayBuffer());if(n.project&&P.get(n.project)&&n.project!==S.pid)S.open(n.project);else if(!n.project){const pid=S.create(n.title||'Untitled song');updNote(id,x=>x.project=pid,true)}S.addBufferTrack(buf,'Memo');go('studio');S.toast('Memo added as a track')}catch(err){S.toast('Could not open that memo')}}
 else if(a.dataset.a==='dl'){if(r)S.saveFile('voice-memo.'+(r.blob.type.includes('mp4')?'m4a':'webm'),r.blob,r.blob.type)}
 else if(await confirmBox('Delete this memo?','It can’t be undone.')){S.IDB.del('memo:'+mid);updNote(id,n=>n.memos=n.memos.filter(x=>x.id!==mid),true);openNote(id,true)}})}

/* ---------- lyrics panel inside the Studio ---------- */
/* ---------- Rhyme Lab: perfect / slant / multi-syllable / sounds-like, filtered by Basic · Hard · Rare ---------- */
const RL={mode:'all',lvl:'all',syl:[],sort:'best',cache:{},bank:LS.get('saucelab-wordbank',[])};
let RBANK=null,RD=null;const RV=/^(AA|AE|AH|AO|AW|AY|EH|ER|EY|IH|IY|OW|OY|UH|UW)$/,CONS={P:'s',B:'s',T:'s',D:'s',K:'s',G:'s',M:'n',N:'n',NG:'n',F:'f',V:'f',TH:'f',DH:'f',S:'f',Z:'f',SH:'f',ZH:'f',HH:'f',L:'l',R:'l',CH:'a',JH:'a'};
const PHS='AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW B CH D DH F G HH JH K L M N NG P R S SH T TH V W Y Z ZH'.split(' '),PC={},CP={};PHS.forEach((p,i)=>{const c=i<26?String.fromCharCode(97+i):String.fromCharCode(65+i-26);PC[p]=c;CP[c]=p});
const isV=c=>c<'p'&&c>='a',SZ=new Set([PC.S,PC.Z]),famOf=c=>isV(c)?'v':CONS[CP[c]]||'x';
async function rbLoad(){if(RBANK)return RBANK;try{RBANK=await (await fetch('rhymebank.json')).json()}catch(e){RBANK=[]}return RBANK}
async function rdLoad(){if(RD)return RD;const t=await (await fetch('rhymedict.txt')).text(),L=t.split('\n'),n=L.length,W=new Array(n),Zf=new Uint8Array(n),Sy=new Uint8Array(n),C=new Array(n),ix=new Map();
 for(let i=0;i<n;i++){const a=L[i].split(',');W[i]=a[0];Zf[i]=+a[1];Sy[i]=+a[2];C[i]=a[3];ix.set(a[0],i)}RD={W,Zf,Sy,C,ix};return RD}
const bare=c=>c.replace(/\*/g,'');
/* code of a word or phrase (starred = stressed vowel) */
async function codeOf(w){const d=await rdLoad(),ws=w.toLowerCase().replace(/[^a-z' ]/g,' ').trim().split(/\s+/).slice(-3);let out='';
 for(const x of ws){let i=d.ix.get(x);if(i===undefined&&x.endsWith('s'))i=d.ix.get(x.slice(0,-1));if(i!==undefined){out+=d.C[i]+(d.ix.get(x)===undefined?PC.Z:'');continue}
  try{const j=await (await fetch('https://api.datamuse.com/words?sp='+encodeURIComponent(x)+'&md=r&max=1')).json(),t=(j[0]&&j[0].word===x&&(j[0].tags||[]).find(t=>t.startsWith('pron:')))||'';if(!t)return null;out+=t.slice(5).trim().split(/\s+/).map(p=>(/[12]$/.test(p)?'*':'')+PC[p.replace(/\d/,'')]).join('')}catch(e){return null}}return out||null}
function rhymePart(code){let k=code.lastIndexOf('*');if(k<0){k=[...code].findIndex(isV);if(k<0)return null}let r=code.slice(k);while(r.length>2&&SZ.has(r[r.length-1]))r=r.slice(0,-1);return r}
async function rlEngine(w){const d=await rdLoad(),code=await codeOf(w);if(!code)throw new Error('unknown');const Q=rhymePart(code),Qb=bare(Q),qv=[...Qb].filter(isV).join(''),qlf=famOf(Qb[Qb.length-1]),qw=w.toLowerCase().trim(),qlast=qw.split(/\s+/).pop(),out=[];
 for(let i=0;i<d.W.length;i++){const ww=d.W[i];if(ww===qw||ww===qlast)continue;if(ww.length>qlast.length+1&&ww.endsWith(qlast))continue;let c=d.C[i];while(c.length>2&&SZ.has(c[c.length-1]))c=c.slice(0,-1);const cb=bare(c);let kind=null;
  if(c.endsWith(Q))kind='perfect';else if(cb.endsWith(Qb)&&Qb.length>1)kind='near';
  else if(qv.length){const vs=[];for(let k=0;k<c.length;k++){if(c[k]==='*')continue;if(isV(c[k]))vs.push((c[k-1]==='*'?'*':'')+c[k])}const n=qv.length;if(vs.length>=n&&vs.slice(-n).map(x=>x.replace('*','')).join('')===qv&&vs[vs.length-n][0]==='*'&&famOf(cb[cb.length-1])===qlf)kind='slant'}
  if(kind)out.push({w:ww,kind,z:d.Zf[i],f:d.Zf[i],sy:d.Sy[i],score:(kind==='perfect'?3000:kind==='near'?2000:1000)+d.Zf[i],phrase:false})}
 out.forEach(o=>{o.lvl=o.z>=42?'basic':(o.z>=29||(o.sy>=3&&o.z>=24))?'hard':'rare';if(o.lvl==='basic'&&o.sy>=3&&o.z<50)o.lvl='hard'});
 return{code,out}}
async function bankMatches(w,code){const b=await rbLoad();if(!b.length||!code)return[];const Q=rhymePart(code),Qb=[...bare(Q)].map(c=>CP[c]).join(' '),qv=Qb.split(' ').filter(x=>RV.test(x)).join(' '),qlast=Qb.split(' ').pop(),qwl=w.toLowerCase().split(/\s+/).pop(),out=[];
 for(const [ph,tail,vow,sy] of b){const pl=ph.toLowerCase();if(pl===w.toLowerCase()||pl.split(/[\s-]+/).pop()===qwl)continue;if((' '+tail).endsWith(' '+Qb))out.push({w:ph,kind:'perfect',score:4000+sy,f:0,sy,lvl:'hard',bank:1,phrase:/\s/.test(ph)});
  else if(qv&&(' '+vow).endsWith(' '+qv)){const tl=tail.split(' '),last=tl[tl.length-1];if(RV.test(qlast)?RV.test(last):CONS[last]&&CONS[last]===CONS[qlast])out.push({w:ph,kind:'slant',score:3500+sy,f:0,sy,lvl:'hard',bank:1,phrase:/\s/.test(ph)})}}
 return out}
async function rlFetch(w){const k=w.toLowerCase().trim();if(RL.cache[k])return RL.cache[k];const {code,out}=await rlEngine(k),bm=await bankMatches(k,code);bm.forEach(o=>{if(!out.some(x=>x.w===o.w.toLowerCase()))out.push(o)});RL.cache[k]=out;return out}
function rlPass(o){if(RL.mode==='perfect'&&o.kind!=='perfect')return 0;if(RL.mode==='slant'&&o.kind==='perfect')return 0;if(RL.mode==='multi'&&!(o.sy>=3||o.phrase))return 0;
 if(RL.lvl!=='all'&&o.lvl!==RL.lvl)return 0;if(RL.syl.length&&!RL.syl.includes(Math.min(4,o.sy)))return 0;return 1}
function rlSort(a){const S2={best:(x,y)=>y.score-x.score,rare:(x,y)=>x.f-y.f,common:(x,y)=>y.f-x.f,syl:(x,y)=>y.sy-x.sy||y.score-x.score,az:(x,y)=>x.w.localeCompare(y.w)}[RL.sort];return a.slice().sort(S2)}
function rlHTML(id){const chip=(k,v,l,cur)=>`<button data-rl${k}="${v}" class="${cur===v?'on':''}">${l}</button>`;
 return`<div class="rlab" id="${id}"><div class="rl-top"><div class="rl-in">${ic('search')}<input type="search" data-rlw placeholder="Word or phrase to rhyme (e.g. lit, on fire)" aria-label="Word to rhyme" autocomplete="off"><button data-rlgo class="cta">Find</button></div><button data-rlline title="Rhyme with the end of your last line">${ic('notes')}Last line</button><button data-rlspark class="rl-sparkb" title="Ideas for your next line: end words, inside rhymes and angles. It never writes bars for you.">✨ Spark</button></div>
 <div class="rl-row"><span>Type</span>${chip('m','all','Any','all')}${chip('m','perfect','Perfect','')}${chip('m','slant','Slant','')}${chip('m','multi','Multi-syllable','')}</div>
 <div class="rl-row"><span>Level</span>${chip('l','all','Any','all')}${chip('l','basic','Basic','')}${chip('l','hard','🔥 Fire','')}${chip('l','rare','💎 Rare','')}</div>
 <div class="rl-row"><span>Syllables <small>(pick one or more)</small></span>${chip('s','0','Any','0')}${chip('s','1','1','')}${chip('s','2','2','')}${chip('s','3','3','')}${chip('s','4','4+','')}</div>
 <div class="rl-out" data-rlout><small class="dim">Tip: put your cursor on a word in your lyrics and press Find. Tap a word to add it, hold it to save it to your word bank.</small></div>
 <div class="rl-bank" data-rlbank></div></div>`}
function rlBind(root,taGetter){const q=s=>root.querySelector(s),out=q('[data-rlout]'),inp=q('[data-rlw]');let last=null;
 const sync=()=>{['m','l'].forEach(k=>root.querySelectorAll('[data-rl'+k+']').forEach(b=>b.classList.toggle('on',b.dataset['rl'+k]===(k==='m'?RL.mode:RL.lvl))));root.querySelectorAll('[data-rls]').forEach(b=>{const v=+b.dataset.rls;b.classList.toggle('on',v?RL.syl.includes(v):!RL.syl.length)})};
 const bank=()=>{const b=q('[data-rlbank]');b.innerHTML=RL.bank.length?`<div class="rl-bh"><b>Word bank</b><button data-rlbclr class="linkb">Clear</button></div><div class="rl-bw">${RL.bank.map(w=>`<button data-rlword="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:''};
 const OPEN=root._open||(root._open=new Set());const draw=()=>{if(!last)return;const res=rlSort(last.list.filter(rlPass)),picks=res.filter(o=>o.bank).sort((a,b)=>(a.kind==='perfect'?0:1)-(b.kind==='perfect'?0:1)||((/[A-Z]/.test(b.w)||b.phrase)?1:0)-((/[A-Z]/.test(a.w)||a.phrase)?1:0)||b.sy-a.sy),rest=res.filter(o=>!o.bank);
  const grp={};rest.forEach(o=>{const k=o.sy>=4?'4+':String(o.sy);(grp[k]=grp[k]||[]).push(o)});const keys=Object.keys(grp).sort((a,b)=>RL.lvl==='basic'?parseInt(a)-parseInt(b):parseInt(b)-parseInt(a));
  const item=o=>`<button class="rlw ${o.lvl} ${o.kind}" data-rlword="${esc(o.w)}" title="${o.kind==='perfect'?'Perfect rhyme':o.kind==='near'?'Near rhyme':'Slant rhyme'} · ${o.lvl==='hard'?'Fire':o.lvl==='rare'?'Rare word':'Basic'}">${esc(o.w)}${o.lvl==='hard'?'<i>🔥</i>':o.lvl==='rare'?'<i>💎</i>':''}</button>`;
  const autoOpen=k=>RL.syl.length||keys.length===1||OPEN.has(k);
  const sec=(k,label,list,cls='')=>{const open=k==='fire'?!OPEN.has('fire-x'):autoOpen(k),lim=OPEN.has(k+'+')?list.length:24;return`<div class="rl-g ${cls}${open?' open':''}"><button class="rl-gh" data-rlg="${k}"><span>${label}</span><b>${list.length}</b><i>${open?'▾':'▸'}</i></button>${open?`<div class="rl-gb">${list.slice(0,lim).map(item).join('')}${list.length>lim?`<button class="rl-more" data-rlmore="${k}">+${list.length-lim} more</button>`:''}</div>`:''}</div>`};
  out.innerHTML=res.length?`<div class="rl-meta"><b>${res.length}</b> for “${esc(last.w)}”${RL.lvl!=='all'||RL.mode!=='all'||RL.syl.length?` · <button class="linkb" data-rlreset>show all ${last.list.length}</button>`:''}<span> · tap a group to open it</span></div>`+(picks.length?sec('fire','🔥 Fire picks · names, brands & phrases',picks,'rl-fire'):'')+keys.map(k=>sec(k,k+(k==='1'?' syllable':' syllables'),grp[k])).join('')
   :`<small class="dim">Nothing matches these filters for “${esc(last.w)}”. ${last.list.length?'<button class="linkb" data-rlreset>Show all '+last.list.length+'</button>':'Try another word.'}</small>`};
 const find=async w=>{w=(w??inp.value).trim();const ta=taGetter&&taGetter();if(!w&&ta&&document.body.contains(ta)){const v=ta.value,p=ta.selectionStart,a=v.slice(0,p).match(/[\w']+$/),b=v.slice(p).match(/^[\w']+/);w=((a?a[0]:'')+(b?b[0]:'')).trim()}
  if(!w){out.innerHTML='<small class="dim">Type a word, or put your cursor on one in your lyrics.</small>';return}inp.value=w;out.innerHTML='<div class="rl-load"><i></i><i></i><i></i></div>';
  try{last={w,list:await rlFetch(w)};OPEN.clear();draw()}catch(e){if(e&&e.message==='unknown'){out.innerHTML=`<small class="dim">I don’t know how “${esc(w)}” is pronounced yet. Try a similar word or spelling.</small>`;return}out.innerHTML=`<small class="dim">The rhyme finder needs the internet. ${S.isClaude&&S.isClaude()?'This preview blocks it, so open <a href="https://saucelab-i95s.netlify.app/" target="_blank" rel="noopener">SauceLab on its website</a>.':'Check your connection and try again.'}</small>`}};
 const STOP=new Set("the a an and or but to of in on at for with my your our his her its it is im i'm i you me we they them this that was were be been am are got get just like so up down out no yes not dont don't can cant can't will wont won't all one since when then from what who how been had has have do did".split(' '));
 const lastLine=()=>{const ta=taGetter&&taGetter();if(!ta||!document.body.contains(ta))return inp.value.trim();const before=ta.value.slice(0,ta.selectionStart),lines=before.split('\n').map(x=>x.trim()).filter(Boolean);return lines.length?lines[lines.length-1]:''};
 let sparkSeed=0;const spark=async(line)=>{line=(line||'').replace(/[^\w' ]/g,' ').replace(/\s+/g,' ').trim();if(!line){out.innerHTML='<small class="dim">Write a line first (or type one in the box), then press ✨ Spark.</small>';return}
  out.innerHTML='<div class="rl-load"><i></i><i></i><i></i></div>';const ws=line.split(' '),end=ws[ws.length-1],end2=ws.length>1&&!STOP.has(ws[ws.length-2].toLowerCase())?ws.slice(-2).join(' '):'',sy=lineSyl(line);
  const pick=(l,n)=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}const top=a.filter(o=>o&&o.bank),rest=a.filter(o=>!(o&&o.bank));return[...top.slice(0,Math.ceil(n/3)),...rest].slice(0,n)};
  const safe=async w=>{try{return await rlFetch(w)}catch(e){return[]}};
  const endR=(await safe(end)).filter(o=>o.w.toLowerCase()!==end.toLowerCase()),endStrong=endR.filter(o=>o.kind==='perfect'||(o.bank&&o.kind==='near')),flip=end2?(await safe(end2)).filter(o=>o.sy>=2&&o.w.toLowerCase()!==end2.toLowerCase()):[];
  const inner=[];for(const w of [...new Set(ws.slice(0,-1).filter(w=>w.length>2&&!STOP.has(w.toLowerCase())))].slice(-3)){const r=(await safe(w)).filter(o=>o.kind==='perfect');if(r.length)inner.push([w,pick(r,5)])}
  let ang=[];try{ang=(await rhymeWords(end,'trg')).slice(0,30)}catch(e){}
  const chips=l=>l.map(o=>{const w=typeof o==='string'?o:o.w,lv=typeof o==='string'?'':o.lvl;return`<button class="rlw ${lv}" data-rlword="${esc(w)}">${esc(w)}${lv==='hard'?'<i>🔥</i>':lv==='rare'?'<i>💎</i>':''}</button>`}).join('');
  const box=(t,sub,body)=>body?`<div class="sp-box"><div class="sp-h"><b>${t}</b><small>${sub}</small></div><div class="rl-gb">${body}</div></div>`:'';
  const endList=pick(endStrong.length>=6?endStrong:endR,14);
  out.innerHTML=`<div class="spark"><div class="sp-top"><div><small>Your last line</small><p>“${esc(line)}”</p></div><div class="sp-sy"><b>${sy}</b><small>syllables · aim for ${Math.max(1,sy-1)}–${sy+1}</small></div></div>`+
   box('End your next line on…','rhymes with “'+esc(end)+'”',chips(endList))+
   box('Flip it bigger','multi-syllable rhymes for “'+esc(end2)+'”',flip.length?chips(pick(flip,10)):'')+
   inner.map(([w,l])=>box('Inside rhyme','words that rhyme with “'+esc(w)+'”',chips(l))).join('')+
   box('Angles to write about','ideas linked to “'+esc(end)+'”',ang.length?chips(pick(ang,12)):'')+
   (endList.length||flip.length||inner.length?'':'<small class="dim">No ideas for that line yet. Try ending it on a different word.</small>')+
   `<div class="sp-foot"><button class="linkb" data-rlspark2>🔀 New ideas</button><small>Spark only suggests words. The bars are yours.</small></div></div>`};
 q('[data-rlspark]').onclick=()=>{sparkSeed++;spark(lastLine())};
 root.addEventListener('click',e=>{if(e.target.closest('[data-rlspark2]')){sparkSeed++;spark(lastLine())}});
 q('[data-rlgo]').onclick=()=>find();inp.onkeydown=e=>{if(e.key==='Enter')find()};
 q('[data-rlline]').onclick=()=>{const ta=taGetter&&taGetter();if(!ta||!document.body.contains(ta))return S.toast('Click into your lyrics first');const lines=ta.value.slice(0,ta.selectionStart).split('\n').map(x=>x.trim()).filter(Boolean),cur=ta.value.slice(0,ta.selectionStart).split('\n').pop().trim(),src=cur&&lines.length>1&&!/[\w']$/.test(ta.value.slice(0,ta.selectionStart))?lines[lines.length-1]:(lines.length>1?lines[lines.length-2]:lines[0]);const m=(src||'').match(/([\w']+)\W*$/);if(!m)return S.toast('No line to rhyme with yet');find(m[1])};
 root.addEventListener('click',e=>{const t=e.target;let b;
  if(b=t.closest('[data-rlm]')){RL.mode=b.dataset.rlm;sync();draw()}else if(b=t.closest('[data-rll]')){RL.lvl=b.dataset.rll;sync();draw()}else if(b=t.closest('[data-rls]')){const v=+b.dataset.rls;if(!v)RL.syl=[];else{RL.syl=RL.syl.includes(v)?RL.syl.filter(x=>x!==v):[...RL.syl,v].sort();if(RL.syl.length===4)RL.syl=[]}sync();draw()}
  else if(t.closest('[data-rlreset]')){RL.mode='all';RL.lvl='all';RL.syl=[];sync();draw()}else if(t.closest('[data-rlbclr]')){RL.bank=[];LS.set('saucelab-wordbank',[]);bank()}
  else if(b=t.closest('[data-rlg]')){const k=b.dataset.rlg;if(k==='fire'){OPEN.has('fire-x')?OPEN.delete('fire-x'):OPEN.add('fire-x')}else{OPEN.has(k)?OPEN.delete(k):OPEN.add(k)}draw()}
  else if(b=t.closest('[data-rlmore]')){OPEN.add(b.dataset.rlmore+'+');draw()}
  else if(b=t.closest('[data-rlword]')){if(Date.now()-(root._held||0)<500)return;insertWord(b.dataset.rlword)}});
 let ht;root.addEventListener('pointerdown',e=>{const b=e.target.closest('.rl-out [data-rlword]');if(!b)return;ht=setTimeout(()=>{root._held=Date.now();const w=b.dataset.rlword;if(!RL.bank.includes(w)){RL.bank.unshift(w);RL.bank=RL.bank.slice(0,60);LS.set('saucelab-wordbank',RL.bank);bank();S.toast('Saved “'+w+'” to your word bank')}},500)});['pointerup','pointerleave','pointercancel'].forEach(n=>root.addEventListener(n,()=>clearTimeout(ht)));
 root.addEventListener('contextmenu',e=>{if(e.target.closest('.rl-out [data-rlword]'))e.preventDefault()});
 sync();bank();return{find}}
async function rhymeWords(w,mode){const q=mode==='ml'?'ml':'rel_'+mode,r=await fetch(`https://api.datamuse.com/words?${q}=${encodeURIComponent(w.toLowerCase())}&max=60`),j=await r.json();return j.map(x=>String(x.word)).filter(x=>/^[\w' -]{1,30}$/.test(x))}
function insertWord(word){const ta=lastTa;if(ta&&document.body.contains(ta)){const p=ta.selectionStart,v=ta.value,ins=(p&&!/\s$/.test(v.slice(0,p))?' ':'')+word;ta.value=v.slice(0,p)+ins+v.slice(ta.selectionEnd);ta.selectionStart=ta.selectionEnd=p+ins.length;ta.focus();ta.dispatchEvent(new Event('input',{bubbles:true}))}
 else navigator.clipboard?.writeText(word).then(()=>S.toast('Copied “'+word+'”')).catch(()=>{})}
function attachSecHandlers(root,id,o){const N=()=>getNote(id),T={},st=t=>{const s=$(o.saved);if(s)s.textContent=t};
 const stat=(sec,v)=>{const lines=v.split('\n'),bars=lines.filter(l=>l.trim()).length,sy=lines.map(lineSyl).filter(Boolean),avg=sy.length?Math.round(sy.reduce((a,b)=>a+b)/sy.length):0,el=sec.querySelector('[data-stat]');if(el)el.textContent=bars+' bars'+(avg?' · ~'+avg+' syllables/line':'')};
 root.addEventListener('input',e=>{const ta=e.target.closest('[data-ly]');if(!ta)return;const sec=ta.closest('.secn'),i=+sec.dataset.si;ta.style.height=Math.max(130,ta.scrollHeight+4)+'px';st('Saving…');gutter({favs:(N()||{favs:[]}).favs},sec);
  clearTimeout(T[i]);T[i]=setTimeout(()=>{updNote(id,n=>{if(n.sections[i])n.sections[i].text=ta.value.slice(0,20000)},true);st('Saved');stat(sec,ta.value)},350)});
 root.addEventListener('scroll',e=>{const ta=e.target;if(ta.matches&&ta.matches('[data-ly]'))ta.closest('.secn').querySelector('[data-gut]').scrollTop=ta.scrollTop},true);
 root.addEventListener('focusin',e=>{if(e.target.matches('[data-ly]'))lastTa=e.target});
 root.addEventListener('change',e=>{const s=e.target.closest('[data-st]');if(!s)return;const i=+s.closest('.secn').dataset.si;updNote(id,n=>n.sections[i].type=s.value,true);o.refresh()});
 root.addEventListener('click',async e=>{const t=e.target,sa=t.closest('[data-sa]');
  if(sa){const sec=sa.closest('.secn'),i=+sec.dataset.si,k=sa.dataset.sa,ta=sec.querySelector('[data-ly]');
   if(k==='fav'){const v=ta.value,p=ta.selectionStart,line=v.slice(v.lastIndexOf('\n',p-1)+1,(v.indexOf('\n',p)+1||v.length+1)-1).trim();if(!line)return S.toast('Put your cursor on a line first');updNote(id,n=>{if(!n.favs.includes(line))n.favs.push(line)},true);gutter(N(),sec);return S.toast('Saved to favorite lines')}
   if(k==='fmt'){const v=ta.value.split('\n').map(l=>l.replace(/\s+/g,' ').trim()).map(l=>l?l.charAt(0).toUpperCase()+l.slice(1):'').join('\n').replace(/\n{3,}/g,'\n\n').trim();updNote(id,n=>n.sections[i].text=v,true);return o.refresh()}
   if(k==='up'||k==='down'){const j=i+(k==='up'?-1:1);if(j<0||j>=N().sections.length)return;updNote(id,n=>{[n.sections[i],n.sections[j]]=[n.sections[j],n.sections[i]]},true);return o.refresh()}
   if(k==='del'){if(ta.value.trim()&&!await confirmBox('Delete this '+N().sections[i].type.toLowerCase()+'?','Its lyrics are removed. Save a draft in Notes first if you might want them back.'))return;updNote(id,n=>n.sections.splice(i,1),true);return o.refresh()}}
  const as=t.closest('[data-addsec]');if(as){updNote(id,n=>n.sections.push({type:as.dataset.addsec,text:''}),true);o.refresh();const all=root.querySelectorAll('[data-ly]');if(all.length)all[all.length-1].focus()}})}
const lyricsFor=pid=>notes().filter(n=>n.project===pid).sort((a,b)=>b.updated-a.updated)[0];
function renderStudioLyrics(){const el=$('p-lyrics');if(!el)return;const pid=S.pid,title=S.project.title||'Untitled song';let n=lyricsFor(pid);if(!n&&pid&&!notes().some(x=>!x.project)){n=newNote({title,project:pid})}
 if(!n){const others=notes().filter(x=>!x.project);
  el.innerHTML=`<div class="lyhead"><b>${esc(title)}</b>${others.length?`<select id="lyLink" aria-label="Link a note you already wrote"><option value="">Link an existing note…</option>${others.map(x=>`<option value="${x.id}">${esc(x.title||'Untitled note')}</option>`).join('')}</select>`:''}</div><div class="secn one"><textarea class="lyr" id="lyFirst" spellcheck="true" placeholder="Add lyrics/notes here…" aria-label="Lyrics"></textarea></div>`;
  const ta=$('lyFirst');ta.oninput=()=>{const v=ta.value;if(!v)return;const nn=newNote({title,project:pid});updNote(nn.id,x=>x.sections=[{type:'Notes',text:v}],true);renderStudioLyrics();const t2=document.querySelector('#p-lyrics [data-ly]');if(t2){t2.focus();t2.setSelectionRange(v.length,v.length)}};
  const l=$('lyLink');if(l)l.onchange=()=>{if(l.value){updNote(l.value,x=>x.project=pid,true);renderStudioLyrics();S.toast('Note linked to this song')}};return}
 el.innerHTML=`<div class="lyhead"><b>${esc(n.title||title)}</b><span class="saved" id="lySaved">Saved</span><span style="flex:1"></span><button id="lyRhy" class="${window._lyRL?'on':''}">${ic('search')}Rhyme Lab</button><button id="lyFull" class="lyfull">${ic('notes')}Full notes</button></div><div id="lyRL" ${window._lyRL?'':'hidden'}>${rlHTML('rlStudio')}</div><div class="lysecs" id="lySecs"></div>`;
 renderSections(n,$('lySecs'));attachSecHandlers($('lySecs'),n.id,{saved:'lySaved',refresh:()=>renderSections(getNote(n.id),$('lySecs'))});
 $('lyFull').onclick=()=>notesOver(n.id);
 rlBind($('rlStudio'),()=>lastTa);$('lyRhy').onclick=()=>{window._lyRL=!window._lyRL;$('lyRL').hidden=!window._lyRL;$('lyRhy').classList.toggle('on',window._lyRL);if(window._lyRL)$('rlStudio').querySelector('[data-rlw]').focus()}}
addEventListener('sl-tab',e=>{if(e.detail==='lyrics')renderStudioLyrics()});
function notesOver(id){const v=$('v-notes');if(!v._home)v._home=v.parentNode;document.body.appendChild(v);renderNotes();openNote(id);v.hidden=false;document.body.classList.add('notesover');const bar=document.createElement('div');bar.className='nover-bar';bar.innerHTML=`<button class="nover-x" aria-label="Back to studio">${ic('back')}<span>Back to studio</span></button><b>Notes</b><small>The beat keeps playing while you write</small>`;v.prepend(bar);bar.querySelector('button').onclick=notesOverClose;history.pushState({nover:1},'')}
function notesOverClose(){const v=$('v-notes');if(!document.body.classList.contains('notesover'))return;try{const ed=$('nEd');if(ed&&NS.cur)openNote(NS.cur,true)}catch(e){}document.body.classList.remove('notesover');if(v._home)v._home.appendChild(v);if(document.body.dataset.view==='studio')v.hidden=true;v.querySelector('.nover-bar')?.remove();renderStudioLyrics()}
addEventListener('popstate',()=>{if(document.body.classList.contains('notesover'))notesOverClose()});
addEventListener('sl-open',()=>{if(S.tab==='lyrics')renderStudioLyrics()});

/* ---------- boot ---------- */
purgeTrash();if(!localStorage.getItem('saucelab-artist-demo')){try{localStorage.setItem('saucelab-artist-demo','1')}catch(e){}S.makeArtistDemo().then(()=>rerender()).catch(()=>{})}checkRecovery();addEventListener('sl-projects',()=>{if(document.body.dataset.view==='home')renderHome()});
go(location.hash.slice(1)||'home');
}
if(window.SL)boot();else addEventListener('sl-ready',boot);
})();

// installable app + offline
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude|anthropic/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
