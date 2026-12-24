function installNav(root,current){

const themes=document.createElement('style');
themes.textContent=`
header #menu{display:inline-flex!important;align-items:center;justify-content:center;flex-shrink:0;width:44px;height:44px;margin:0;line-height:1;font-size:22px;letter-spacing:0;border-radius:50%;position:relative}
header #menu:after{position:absolute;content:"";width:21px;height:12px;box-sizing:border-box;border-block:1.6px solid currentColor;background:linear-gradient(currentColor,currentColor) center/100% 1.5px no-repeat}
header #menu[aria-expanded=true]:after{display:none}
header #menu{color:inherit}
header #menu:hover{background:#92a8c526}
#site-menu{position:absolute;z-index:90;top:calc(100% - 5px);right:5vw;color:#102033;box-shadow:0 10px 56px #00112130;padding:16px;background:#fff;width:min(90vw,345px);border-radius:15px;max-height:calc(100svh - 105px);overflow:auto;overscroll-behavior:contain;font:15px/1.35 Inter,Arial,sans-serif;letter-spacing:0;text-align:left}
#site-menu[hidden]{display:none}
#site-menu a{padding:13px 10px;display:block;border-radius:7px}
#site-menu a:hover,#site-menu a:focus-visible{color:#064ec6;background:#edf4ff}
#site-menu .pages{display:none;border-bottom:1px solid #dce3eb;padding-bottom:8px;margin-bottom:10px}
#site-menu .concepts small{display:block;text-transform:uppercase;letter-spacing:.1em;font:560 11px/1.5 Inter,Arial,sans-serif;color:#52677f;padding:7px 10px}
#site-menu .concepts a{display:flex;align-items:center;gap:14px;padding-block:12px;font-weight:430;line-height:1.35}
#site-menu .concepts span{font-size:12px;font-variant-numeric:tabular-nums;color:#546c86}
#site-menu .concepts a[aria-current=page]{color:#0757cd;background:#ecf4ff}
#site-menu .concepts a[aria-current=page]:after{content:'✓';margin-left:auto}
#site-menu a:focus-visible{outline:2px solid #145ddd}
@media(max-width:1100px){body.hti .nav-dock>header nav{display:none}#site-menu .pages{display:grid;grid-template-columns:1fr 1fr}header .quote{margin-left:auto!important}}
header:has(.logo){gap:16px}
header:has(.logo) nav{margin-inline:auto}
header:has(.logo) .quote{margin-left:auto}
@media(min-width:851px){header:has(.logo) .quote{margin-left:0}}
@media(max-width:1000px){
#site-menu .pages{display:grid;grid-template-columns:1fr 1fr;}
header:has(.logo){gap:7px}
header:has(.logo) #menu{margin-right:-9px}
}
@media(max-width:470px){
header:not(:has(.logo)){gap:4px;padding-inline:3.5vw}
header:not(:has(.logo)) .brand{font-size:3.15vw}
header:not(:has(.logo)) .btn{font-size:clamp(10px,3vw,13px);padding:.9em .6em}
}
`;
(root.head||root).append(themes);
const bar=root.querySelector("header");
// Let the compositor pin the header at the start of the site, even
// while the renderer is busy. The dock adds no height above the cover.
const dock=document.createElement('div');
dock.className='nav-dock';
bar.before(dock);
dock.append(bar);
const navStyle=document.createElement("style");
navStyle.textContent=`
main [id]:not(#home),main form{scroll-margin-top:var(--nav-height,80px)}
/* A downward link hides the bar. Land flush with the new section. */
main [id].land-flush,#chapters{scroll-margin-top:0!important}
#home{scroll-margin-top:0!important}
.nav-dock button,.nav-dock a{-webkit-tap-highlight-color:transparent}
.nav-dock{position:sticky;top:0;height:0;z-index:100}
.nav-dock>header.outside{visibility:hidden}
.nav-dock>header{position:absolute;inset:0 0 auto;z-index:100;transition:transform .26s ease,background-color .2s,color .2s,box-shadow .2s;will-change:transform}
.nav-dock>header.is-away{transform:translateY(calc(-100% - 4px));pointer-events:none}
.nav-dock>header.is-raised{background:#fffffffa;color:#0a1c32;box-shadow:0 2px 20px #00163616}
.nav-dock>header.is-raised .logo g,.nav-dock>header.is-raised .brand g{fill:#185da5}
.nav-dock>header.is-raised .quote{background:#075ce0;color:white}
.nav-dock>header.is-raised:after{border-color:transparent}
.nav-dock>header.is-raised #menu{border-color:#ccd9e6}
.nav-dock>header #menu{border:1px solid #8098b944}
.nav-dock>header:has(.logo):not(.is-raised) #menu{background:#07192a63;border-color:#ffffff70}
.nav-dock>header:has(.logo){padding-block:clamp(12px,1.1vw,24px)}
.nav-dock>header:has(.logo) nav{gap:2vw}
@media(max-width:850px){.nav-dock>header:has(.logo){padding-block:10px}}
@media(prefers-reduced-motion:reduce){.nav-dock>header{transition:none}}
`;

(root.head||root).append(navStyle);

const btn=root.getElementById('menu'),panel=document.createElement('div');
panel.id='site-menu';panel.hidden=true;
const names=['Essential','Coating Journey','Gema Spotlight','Production Line','In Motion'];

panel.innerHTML='<div class="pages">'+root.querySelector('header nav').innerHTML+'</div><div class="concepts"><small>Compare concepts</small></div>';
names.forEach((name,i)=>{
 const number=String(i+1).padStart(2,'0');
 const item=document.createElement('a');
 item.href='#home';
 item.onclick=e=>{e.preventDefault();show(false);switchConcept(i+1)};
 item.innerHTML='<span>'+number+'</span>'+name;
 item.setAttribute('aria-label','Concept '+number+' • '+name);
 if(current===i+1)item.setAttribute('aria-current','page');
 panel.lastElementChild.append(item)
});
btn.after(panel);
btn.setAttribute('aria-controls',panel.id);
btn.setAttribute('aria-label','Menu and compare concepts');
function show(flag){
  panel.hidden=!flag;
  btn.setAttribute('aria-expanded',flag);
  btn.textContent=flag?'×':'';
}
show(false);
matchMedia("(min-width:1101px)").addEventListener("change",()=>show(false));
const measure=()=>{
 const h=bar.offsetHeight;
 if(!h)return;
 (root.host||document.documentElement).style.setProperty('--nav-height',(h+10)+'px');

};
new ResizeObserver(measure).observe(bar);measure();
const home=root.getElementById('home'),end=root.querySelector('footer');
let last=0,travel=0;
addEventListener('resize',scrollNav);
function reveal(){bar.classList.remove('is-away');travel=0}
function scrollNav(){
 if(current===5?document.body.classList.contains('show-alt'):root.host.hidden)return;
 const top=home.getBoundingClientRect().top;
 const y=Math.max(0,-top);
 const outside=end.getBoundingClientRect().top<=bar.offsetHeight;
 bar.classList.toggle('outside',outside);
 if((outside||top>innerHeight*.5)&&!panel.hidden)show(false);
 const delta=y-last;last=y;
 bar.classList.toggle("is-raised",y>Math.min(120,innerHeight*.3));
 if(y<80||!panel.hidden||bar.matches(':focus-within')&&bar.querySelector(':focus-visible'))return reveal();
 if(delta*travel<0)travel=0;
 travel+=delta;
 if(travel< -10)reveal();
 if(travel>40){bar.classList.add('is-away');travel=0}
}
window.addEventListener('scroll',scrollNav,{passive:true});
bar.addEventListener('focusin',reveal);
bar.addEventListener('click',e=>{if(e.target.closest('a,.quote'))e.target.closest('a,.quote').blur()});
scrollNav();
root.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link&&!link.closest('.concepts')){
  const dest=root.getElementById(link.hash.slice(1));
  if(dest){
   if(dest.matches('main>section'))dest.classList.toggle('land-flush',dest.getBoundingClientRect().top>80);
   if(current!==5){e.preventDefault();dest.scrollIntoView({block:'start'})}
  }
 }
 if(btn.contains(e.target)){e.stopImmediatePropagation();show(panel.hidden);return}

 show(false);
},true);
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopImmediatePropagation();show(false);btn.focus()}},true);
root.addEventListener('click',()=>{if(panel.hidden)btn.textContent=''});

return ()=>{measure();show(false);scrollNav();reveal()};
}
const concepts=new Map(),pending=new Map();
let activeConcept=5,intent=0;
concepts.set(5,{host:null,activate:installNav(document,5)});
window.htiRegister=(id,html,setup)=>{
 const host=document.createElement('div');
 host.dataset.concept=id;
 host.hidden=true;
 document.querySelector('#thankyou').before(host);
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=html;
 const activate=installNav(root,id);
 concepts.set(id,{host,activate,init:()=>setup(root)});
};
function loadConcept(id){
 if(concepts.has(id))return Promise.resolve();
 if(!pending.has(id))pending.set(id,new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='concepts/concept-0'+id+'.js?v=mobile4';
  script.onload=()=>concepts.has(id)?resolve():reject();
  script.onerror=reject;
  document.head.append(script);
 }));
 return pending.get(id)
}
async function switchConcept(id){
 const ticket=++intent;
 const previous=concepts.get(activeConcept);
 const lead=document.getElementById('presentation');
 if(activeConcept!==id){
  try{await loadConcept(id)}catch{
   pending.delete(id);
   if(ticket===intent){
    const msg=document.createElement('div');
    msg.setAttribute('role','alert');msg.textContent='Unable to load this concept. Please try again.';
    msg.style.cssText='position:fixed;bottom:24px;left:5vw;background:white;color:#102033;z-index:250;padding:14px';
    document.body.append(msg);setTimeout(()=>msg.remove(),3500)
   }
   return
  }
  if(ticket!==intent)return;
  if(previous.host)previous.host.hidden=true;
  document.body.classList.toggle('show-alt',id!==5);
  activeConcept=id;
 }
 const current=concepts.get(id);
 if(current.host)current.host.hidden=false;
 if(current.init){current.init();current.init=null}
 scrollTo({top:lead.offsetHeight,behavior:'instant'});
 current.activate();
 dispatchEvent(new Event('resize'));
 const root=current.host?.shadowRoot||document;
 const main=root.querySelector('main');
 main.tabIndex=-1;main.focus({preventScroll:true});
}
