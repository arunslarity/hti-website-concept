(()=>{

const themes=document.createElement('style');
themes.textContent=`
header #menu{display:inline-flex!important;align-items:center;justify-content:center;flex-shrink:0;width:44px;height:44px;margin:0;line-height:1;font-size:22px;letter-spacing:0;border-radius:50%;position:relative}
header #menu:after{position:absolute;content:"";width:21px;height:12px;box-sizing:border-box;border-block:1.6px solid currentColor;background:linear-gradient(currentColor,currentColor) center/100% 1.5px no-repeat}
header #menu[aria-expanded=true]:after{display:none}
header #menu{color:inherit}
header #menu:hover{background:#92a8c526}
#site-menu{position:absolute;z-index:90;top:calc(100% - 5px);right:5vw;color:#102033;box-shadow:0 10px 56px #00112130;padding:16px;background:#fff;width:min(90vw,345px);border-radius:15px;max-height:calc(100svh - 105px);overflow:auto;font:15px/1.35 Inter,Arial,sans-serif;letter-spacing:0;text-align:left}
#site-menu[hidden]{display:none}
#site-menu a{padding:13px 10px;display:block;border-radius:7px}
#site-menu a:hover,#site-menu a:focus-visible{color:#064ec6;background:#edf4ff}
@media(min-width:1001px){header #menu,#site-menu{display:none!important}}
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
document.head.append(themes);
const bar=document.querySelector("header");
const navStyle=document.createElement("style");
navStyle.textContent=`
html{scroll-padding-top:var(--nav-height,80px)}
body>header{position:fixed;inset:0 0 auto;z-index:100;transition:transform .26s ease,background-color .2s,color .2s,box-shadow .2s;will-change:transform}
body>header.is-away{transform:translateY(calc(-100% - 4px));pointer-events:none}
body>header.is-raised{background:#fffffffa;color:#0a1c32;box-shadow:0 2px 20px #00163616}
body>header.is-raised .logo g,body>header.is-raised .brand g{fill:#185da5}
body>header.is-raised .quote{background:#075ce0;color:white}
body>header.is-raised:after{border-color:transparent}
body>header.is-raised #menu{border-color:#ccd9e6}
body>header #menu{border:1px solid #8098b944}
body>header:has(.logo):not(.is-raised) #menu{background:#07192a63;border-color:#ffffff70}
body>header:has(.logo){padding-block:clamp(12px,1.1vw,24px)}
body>header:has(.logo) nav{gap:2vw}
@media(max-width:850px){body>header:has(.logo){padding-block:10px}}
@media(prefers-reduced-motion:reduce){body>header{transition:none}}
`;
document.head.append(navStyle);

const btn=document.getElementById('menu'),panel=document.createElement('div');
panel.id='site-menu';panel.hidden=true;
panel.innerHTML='<div class="pages">'+document.querySelector('header nav').innerHTML+'</div>';
btn.after(panel);
btn.setAttribute('aria-controls',panel.id);
btn.setAttribute('aria-label','Menu');
function show(flag){
  panel.hidden=!flag;
  btn.setAttribute('aria-expanded',flag);
  btn.textContent=flag?'×':'';
}
show(false);
matchMedia("(min-width:1001px)").addEventListener("change",()=>show(false));
const measure=()=>{
 const h=bar.offsetHeight;
 if(!h)return;
 document.documentElement.style.setProperty('--nav-height',(h+10)+'px');

};
new ResizeObserver(measure).observe(bar);measure();
const home=document.getElementById('home'),end=document.querySelector('footer');
let last=0,travel=0;
addEventListener('resize',scrollNav);
function reveal(){bar.classList.remove('is-away');travel=0}
function scrollNav(){
 const top=home.getBoundingClientRect().top;
 const y=Math.max(0,-top);
 const outside=top>=innerHeight||end.getBoundingClientRect().top<=bar.offsetHeight;
 bar.classList.toggle('outside',outside);
 bar.style.setProperty('--lead',Math.max(0,top)+'px');
 if(outside&&!panel.hidden)show(false);
 const delta=y-last;last=y;
 bar.classList.toggle("is-raised",y>innerHeight*.68);
 if(y<bar.offsetHeight||!panel.hidden||bar.matches(':focus-within')&&bar.querySelector(':focus-visible'))return reveal();
 if(delta*travel<0)travel=0;
 travel+=delta;
 if(travel< -10)reveal();
 if(travel>40){bar.classList.add('is-away');travel=0}
}
window.addEventListener('scroll',scrollNav,{passive:true});
bar.addEventListener('focusin',reveal);
bar.addEventListener('click',e=>{if(e.target.closest('a,.quote'))e.target.closest('a,.quote').blur()});
scrollNav();
document.addEventListener('click' ,e=>{
 if(btn.contains(e.target)){e.stopImmediatePropagation();show(panel.hidden);return}

 show(false);
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopImmediatePropagation();show(false);btn.focus()}},true);
document.addEventListener('click',()=>{if(panel.hidden)btn.textContent=''});
})();
