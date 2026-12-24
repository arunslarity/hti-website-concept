const $=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)];
const families=['All products','Powder equipment','Masking plugs','Masking tapes','Booths & systems','Measurement','Wet painting'];
const items=[
[1,'studioalt','Gema manual powder guns','Hand spraying and touch-ups · OptiFlex 2 W','Part shape, powder type and current gun model'],
[1,'editorial-optigun','Gema automatic powder guns','Conveyorised production','Line speed, gun spacing and part height'],
[1,'hopperalt','Gema powder hoppers','Powder supply to spray guns','Number of guns, hopper capacity and powder type'],
[2,'editorial-gtm','GTM metric threaded plugs','Mask tapped holes','Metric thread, depth and curing cycle'],
[2,'editorial-cones','Conical masking plugs','Protect bores and through holes','Hole diameter, depth and oven temperature'],
[3,'p5hd','Green polyester tape','Mask edges and contact faces','Roll width, length and curing conditions'],
[3,'p6hd','High-temperature tape','Protect selected surfaces during curing','Substrate, peak temperature and exposure time'],
[4,'editorial-classic','Gema ClassicLine booths','Manual booths for batch coating','Part envelope, output and colour change frequency'],
[4,'editorial-cyclone','Gema powder recovery systems','Collect overspray for recovery','Existing booth, airflow and powder usage'],
[4,'editorial-oven','Industrial curing ovens','Batch and conveyorised curing','Part mass, dimensions and required cure schedule'],
[4,'editorial-filter','Cartridge filters','Capture airborne powder in booths','Filter dimensions, mount and booth model'],
[5,'editorial-qnix4500','QNix 4500 thickness gauge','Measure film on ferrous and non-ferrous metals','Base material, probe access and thickness range'],
[6,'x3hd','Liquid painting booths','Wet spray application','Paint type, part dimensions and floor plan'],
[6,'editorial-fanuc','FANUC painting robots','Automated spray paths','Required reach, workpiece and cycle time'],
[1,'editorial-nozzles','Gema powder gun spares','Replacement nozzles and wear parts','Gun model, part number and quantity'],
[4,'editorial-plant','Conveyorised coating plants','Integrated production lines','Plant layout, shift volume and largest part'],
[2,'editorial-gbm','GBM washer pull plugs','Mask a through hole and its surrounding face','Hole diameter, part thickness and bare face diameter']
];
const photo=id=>id+'.jpg';
const stages=[
['Mask.','Protect threads, bores and contact faces with plugs and tape.','Explore masking',2],
['Coat.','Match the spray pattern to the part profile and conveyor speed.','Explore powder guns',1],
['Check.','Check the cured film with a probe suited to the metal beneath it.','Explore measurement',5]];
const shotsByStep=['mask','f2','f3'];
const chapterPreviews=["data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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"];
stages.forEach(([name,desc,cta,id],i)=>$('#chapters').insertAdjacentHTML('beforeend',
  '<div class="step"><article class="chapter"><img data-scene="'+shotsByStep[i]+'" src="'+chapterPreviews[i]+'" alt=""><div><label>0'+(i+1)+' / 03</label><h2>'+name+'</h2><p>'+desc+'</p><button class="go" data-family="'+id+'">'+cta+' ↗</button></div></article></div>'));
// Keep a complete, inline preview on screen while the full photo decodes.
// A slow connection must never paint a partial scan over the navy background.
const portrait=matchMedia('(max-width:850px) and (orientation:portrait)');
const loads=new WeakMap();
async function loadScene(el){
 const id=el.dataset.scene, file=portrait.matches?'media/'+id+'.webp':photo(id);
 if(loads.get(el)===file)return;
 loads.set(el,file);
 for(const src of [file,photo(id)+'?retry=1']){
  const next=window.htiCover?.getAttribute('src')===src?window.htiCover:new Image();
  next.fetchPriority=el.closest('.cover')?'high':'low';
  if(!next.src)next.src=src;
  try{
   await next.decode();
   if(loads.get(el)===file){
    el.src=src;
    el.dataset.loaded='true';
    if(queuedShot===el)playScene(shots.indexOf(el));
   }
   return
  }catch{
   if(loads.get(el)!==file)return;
  }
 }
 loads.delete(el);
}
const scenes=many('[data-scene]');
let queuedShot=null;
// Reserve bandwidth for the film and the first full-size cover. Start the
// remaining images together as soon as the film is buffered, before scrolling.
const preparing=document.documentElement.classList.contains('preparing');
const first=scenes.find(el=>el.dataset.scene==='f0');
loadScene(first).finally(()=>window.htiPrepared?.('f0'));
let warming=!preparing;
function warmScenes(){scenes.forEach(loadScene)}
window.htiOpening.then(()=>{
 warming=true;
 warmScenes();
 loadProducts();
});
portrait.addEventListener('change',()=>warming?warmScenes():loadScene(first));
window.addEventListener('online',warmScenes);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const chosen=new Set(), search=$('[type=search]'),form=$('form');
let group=0;
const features=[
['studio','Manual application','A hand gun follows complex shapes on short runs. The OptiFlex 2 W mounts at the booth.',0],
['feed','Powder feed','For frequent colour changes, consider a feed centre that cleans the injectors and hoses between runs.',1],
['hopper','Powder hoppers','For long runs in one colour, match hopper capacity to powder consumption between refills.',2]];
const stacked=matchMedia('(max-width:850px)');
const fallbackPhotos=new Map();
function productURL(id){
 if(fallbackPhotos.has(id))return fallbackPhotos.get(id);
 if(stacked.matches||innerWidth*devicePixelRatio<2150)return 'media/'+id+'.webp';
 return photo(id);
}
function inlinePhoto(id){
 return '<img class="inlinePhoto" data-photo="'+id+'" decoding="async" alt="">';
}
// Use the image nodes from the active layout. Keep them warm through
// catalogue filters without fetching both layouts on the same phone.
function loadProducts(){
 if(!warming)return;
 const selector=stacked.matches?'.sequence .inlinePhoto':'.sequence .studio img';
 return many(selector).map(async pic=>{
  if(pic.hasAttribute('src'))return;
  const id=pic.dataset.photo;
  pic.decoding='async';
  pic.fetchPriority='low';
  pic.src=productURL(id);
  try{await pic.decode()}
  catch{
   if(!pic.isConnected)return;
   const alt=pic.src.includes('.webp')?photo(id):'media/'+id+'.webp';
   pic.src=alt+'?retry=1';
   try{await pic.decode();fallbackPhotos.set(id,pic.src)}catch{}
  }
 });
}
stacked.addEventListener('change',()=>{loadProducts();schedule()});
document.addEventListener('error',e=>{
 const pic=e.target;
 if(pic.matches?.('.model img')&&!pic.dataset.retried){
  pic.dataset.retried='1';
  pic.src=pic.previousElementSibling?'quick.png':'steady.png';
 }
},true);
function screen(el,ids){
  el.innerHTML='<div class="studio">'+ids.map(id=>'<img data-photo="'+id+'" alt="">').join('')+'</div><div class="readout"><small></small><span class="counter"></span></div>';
  el.dataset.current='-1';
}
screen($('#showcase .screen'),features.map(x=>x[0]));
$('.parts').innerHTML=features.map(([id,title,body,i])=>'<article>'+inlinePhoto(id)+'<small>0'+(i+1)+' / 03</small><h3>'+title+'</h3><p>'+body+'</p></article>').join('');
function sync(el){
  const panel=el.firstElementChild,rows=[...el.lastElementChild.children];
  if(stacked.matches||panel.hidden||!rows.length||!rows[0].querySelector)return;
  const rect=el.getBoundingClientRect();
  if(rect.bottom< -innerHeight||rect.top>innerHeight*2)return;
  let best=Infinity,index=0;
  rows.forEach((row,i)=>{
    let r=row.getBoundingClientRect(),dist=Math.abs(r.top+r.height/2-innerHeight/2);
    if(dist<best){best=dist;index=i}
  });
  const pointed=rows.findIndex(r=>r.querySelector(':focus-visible'));
 if(pointed>=0&&document.activeElement.getBoundingClientRect().top>=0&&document.activeElement.getBoundingClientRect().bottom<innerHeight)index=pointed;
 else if(el.intent!=null&&el.intent<rows.length)index=el.intent;
 if(panel.dataset.current===String(index))return;
  panel.dataset.current=index;
  const pics=panel.querySelectorAll('img'),image=pics[index];
  function reveal(){
    if(panel.dataset.current!==String(index)||!image.isConnected)return;
    const last=panel.querySelector('.visible');
    if(last!==image){
      panel.querySelectorAll('.previous').forEach(pic=>pic.classList.remove('previous'));
      if(last){last.classList.remove('visible');last.classList.add('previous')}
      image.classList.add('visible');
    }
    rows.forEach((row,i)=>row.classList.toggle('active',i===index));
    panel.querySelector('.readout small').textContent=rows[index].querySelector('h3').textContent;
    panel.querySelector('.counter').textContent=String(index+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0');
  }
  if(image.complete&&image.naturalWidth) reveal();
  else image.addEventListener('load',reveal,{once:true});
}
let queued=false;
function paint(){queued=false;storyFrame();many('.sequence').forEach(sync)}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint)}}
addEventListener('scroll',()=>{many('.sequence').forEach(el=>{if(Math.abs(scrollY-el.hoverY)>3)el.intent=null});schedule()},{passive:true});addEventListener('resize',schedule);document.fonts.ready.then(schedule);
families.forEach((f,i)=>$('#filters').insertAdjacentHTML('beforeend','<button data-family="'+i+'">'+f+'</button>'));
$('#category').innerHTML=families.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('');
$('#category').onchange=e=>{group=Number(e.target.value);search.value='';render()};
function render(){
many('#rows article>*').forEach(el=>{appear.unobserve(el)});
many('#rows article').forEach(row=>revisit.unobserve(row));
$('#category').value=group;
$('#catalog').intent=null;
let ids=items.map((_,i)=>i).filter(i=>(!group||items[i][0]===group)&&(families[items[i][0]]+' '+items[i].slice(2).join(' ')).toLowerCase().includes(search.value.trim().toLowerCase()));
many('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',group===i));
let panel=$('#catalog .screen');panel.hidden=!ids.length;panel.style.display=ids.length?'':'none';
search.placeholder='Search '+items.length+' products';screen(panel,ids.map(i=>items[i][1]));
$('#rows').innerHTML=ids.map(i=>'<article>'+inlinePhoto(items[i][1])+'<small>'+families[items[i][0]]+'</small><h3>'+items[i][2]+'</h3><p>'+items[i][3]+'</p><button class="add" data-add="'+i+'"></button><a href="#contact" class="jump">Enquire ↗</a>'+([3,16].includes(i)?'<button class="compareFit" data-fit="'+(i===3?0:1)+'">Compare plug fit in 3D →</button>':'')+'</article>').join('')||'No matches. <button data-family="0">Reset search</button>';
loadProducts();
selection();schedule();observe()
}
function edit(){$('#edit').hidden=false;$('#review').hidden=true}
function selection(){
many('[data-add]').forEach(b=>{let yes=chosen.has(+b.dataset.add);b.setAttribute('aria-pressed',yes);b.textContent=yes?'✓ Added':'＋ Add to enquiry'});
$('#picked').innerHTML=[...chosen].map(i=>'<button type="button" data-add="'+i+'" aria-label="Remove '+items[i][2]+'"><img src="media/'+items[i][1]+'.webp" alt="">'+items[i][2]+' <span>×</span></button>').join('');
$('#sales select').innerHTML='<option value="">＋ Add a product</option>'+items.map((it,i)=>chosen.has(i)?'':'<option value="'+i+'">'+it[2]+'</option>').join('');
$('#continue').textContent=chosen.size?'Review '+chosen.size+' selected ↗':'Start an enquiry ↗';
updatePrompt();
}
function updatePrompt(){
 const i=many('.intent button').findIndex(b=>b.getAttribute('aria-pressed')==='true');
 $('textarea').placeholder=[chosen.size?items[[...chosen].at(-1)][4]:'Model, part number and quantity','Current equipment, line speed and the issue you want to resolve','Largest part dimensions, parts per shift and colour changes per shift'][i];
}
let profile='',timing='';
function setIntent(i){
 many('.intent button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
 if(i===0){profile='';timing=''}
 const tag=$('#lineBrief');tag.hidden=!profile;tag.textContent=[profile,timing].filter(Boolean).join(' · ')+'  ×';tag.setAttribute('aria-label','Remove '+profile);
 updatePrompt();
}
function toggle(i){if(chosen.has(i))chosen.delete(i);else chosen.add(i);edit();selection();schedule()}
$('#sales select').onchange=e=>{if(e.target.value!=='')toggle(+e.target.value)};
search.oninput=()=>{group=0;render()};
document.onclick=e=>{let b=e.target.closest('button,a');if(!b)return;
if(b.id==='dismiss')$('#maskDialog').close();
if(b.hasAttribute('data-fit')){
 $('#maskDialog').showModal();$('#maskDialog').scrollTop=0;
 many('[data-stage]')[Number(b.dataset.fit)].click();
 $('.viewToggle button').click();$('#homeView').click();
}
if(b.id==='maskEnquire'){
 $('#maskDialog').close();
 const index=items.findIndex(i=>i[2].startsWith(b.dataset.code+' '));
 if(index<0)return;
 if(!chosen.has(index))toggle(index);
 edit();form.scrollIntoView({block:'start'});
}
if(b.hasAttribute('data-intent')){
 edit();profile=b.id==='discuss'?'Automatic line · '+$('.profiles [aria-pressed=true]').textContent+($('#areas button').getAttribute('aria-pressed')==='true'?'':' · '+$('#areas [aria-pressed=true]').textContent):'';
 timing=b.id==='discuss'?$('#timeCost').dataset.brief||'':'';
 setIntent(Number(b.dataset.intent));
 form.scrollIntoView({block:'start'})
}
if(b.matches('.quote,.jump')){if(b.matches('.jump')){const i=+b.previousElementSibling.dataset.add;if(!chosen.has(i))toggle(i)}e.preventDefault();form.scrollIntoView({block:'start'})}
if(b.dataset.add)toggle(+b.dataset.add);
if(b.dataset.family){group=+b.dataset.family;search.value='';render();if(!b.closest('#filters'))$('#range').scrollIntoView()}
if(b.id==='lineBrief'){profile='';timing='';b.hidden=true}
if(b.closest('.intent'))setIntent(many('.intent button').indexOf(b))};

form.onsubmit=e=>{e.preventDefault();let f=new FormData(form);$('#brief').textContent=[$('.intent [aria-pressed=true]').textContent,profile,timing,[...chosen].map(i=>items[i][2]).join(', '),f.get('notes'),[f.get('person'),f.get('company')].filter(Boolean).join(' · '),f.get('email'),f.get('phone')].filter(Boolean).join('\n\n');$('#edit').hidden=true;$('#review').hidden=false;$('#status').textContent='Nothing has been sent. Copy your enquiry and submit it on HTI’s contact page.';form.scrollIntoView({block:'start'})};
$('#back').onclick=edit;
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#brief').textContent);$('#status').textContent='Copied. Paste into HTI’s enquiry form to send.'}catch{let r=document.createRange();r.selectNodeContents($('#brief'));getSelection().removeAllRanges();getSelection().addRange(r);$('#status').textContent='Copy the selected text, then continue to HTI.'}};
const panels=many('.chapter'),track=$('#chapters');
const deck=document.createElement('div');
deck.className='deck';
deck.append(...panels);
track.replaceChildren(deck);
const motion=matchMedia('(min-height:621px) and (prefers-reduced-motion:no-preference)');
const hold=.55,travel=.48,stride=hold+travel,span=2*stride+hold;
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
track.style.setProperty('--distance',(1+span)*100+'svh');
function storyFrame(){
 if(!motion.matches)return;
 const h=deck.offsetHeight;if(!h)return;
 const u=(scrollY-track.offsetTop)/h;
 if(u< -1.2||u>span+1.2)return;
 panels.forEach((el,i)=>{
   const t=u-i*stride;
   const entering=i?clamp(1+t/travel):1;
   const leaving=i===2?0:clamp((t-hold)/travel);
   const offset=1-ease(entering);
   const alpha=ease((entering-.48)/.48)*(1-ease(leaving/.19));
   const progress=clamp(t/hold);
   el.style.transform='translate3d(0,'+offset*100+'%,0)';
   el.style.setProperty('--visible',alpha);
   el.style.setProperty('--advance',progress);
   el.style.setProperty('--lens',1.045-.045*progress);
   el.style.setProperty('--drift',(1-entering)*26-leaving*24+'px');
   el.inert=alpha<.55;
 });
}
motion.onchange=()=>{panels.forEach(el=>{el.inert=false;el.removeAttribute('style')});schedule()};
// Follow wheel input directly. Finish a partial transition only after a quiet interval.
let aim=0,position=0,velocity=0,clock=0,wheelFrame=0,settleTimer=0,touching=false,sign=0;
let lastY=scrollY,source='',snapping=false,rate=22,lastWheel=-Infinity,lastScroll=-Infinity,coarse=false;
const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
function cancelTravel(){
 clearTimeout(settleTimer);cancelAnimationFrame(wheelFrame);wheelFrame=clock=velocity=0;source='';snapping=false;
}
function glide(now){
 const dt=clock?Math.min(.05,(now-clock)/1000):.016;clock=now;
 const w=snapping?15:rate,x=position-aim,v=velocity+w*x,decay=Math.exp(-w*dt);
 position=aim+(x+v*dt)*decay;velocity=(velocity-w*v*dt)*decay;
 const done=Math.abs(aim-position)<.52&&Math.abs(velocity)<18;
 if(done){position=aim;velocity=0}
 scrollTo({top:position,behavior:'instant'});
 if(!done)wheelFrame=requestAnimationFrame(glide);
 else{clock=wheelFrame=0;snapping=false}
}
function moveTo(y,snap){
 if(!wheelFrame){position=scrollY;clock=velocity=0;wheelFrame=requestAnimationFrame(glide)}
 aim=Math.min(maxScroll(),Math.max(0,y));snapping=snap;
}
function settle(){
 if($('#maskDialog').open||!motion.matches||touching||!sign||!source)return;
 const h=deck.offsetHeight,start=track.getBoundingClientRect().top+scrollY;
 if(!h)return;
 const u=((wheelFrame?aim:scrollY)-start)/h;
 source='';
 if(u<0||u>span)return;
 for(let i=0;i<2;i++){
   const gap=u-i*stride-hold;
   if(gap<=.002||gap>=travel-.002)continue;
   const target=start+(i*stride+(sign>0?stride:hold))*h;
   if((target-scrollY)*sign>0)moveTo(Math.round(target),true);
   break
 }
}
function queueStop(delay){clearTimeout(settleTimer);settleTimer=setTimeout(settle,delay)}
addEventListener('wheel',e=>{
 if(document.documentElement.classList.contains('preparing')||$('#maskDialog').open||reduce.matches||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('dialog,textarea,select,#site-menu,[contenteditable]')||document.documentElement.style.overflow==='hidden'){cancelTravel();return}
 const now=performance.now();
 if(now-lastWheel>180){coarse=!!e.deltaMode||Math.abs(e.deltaY)>=36;rate=coarse?21:50}
 lastWheel=now;
 if(snapping)cancelTravel();
 if(!e.cancelable){cancelTravel();source='native';sign=Math.sign(e.deltaY);queueStop(175);return}
 e.preventDefault();
 const px=e.deltaY*(e.deltaMode===1?30:e.deltaMode===2?innerHeight*.85:1);
 let base=wheelFrame?aim:scrollY;
 if(sign!==Math.sign(px)){position=base=scrollY;velocity=0}
 sign=Math.sign(px);source='wheel';
 moveTo(base+px,false);queueStop(coarse?205:165)
},{passive:false});
addEventListener('scroll',()=>{
 lastScroll=performance.now();
 if(touching)sign=Math.sign(scrollY-lastY)||sign;
 if(!wheelFrame&&source==='native'&&!touching){
  sign=Math.sign(scrollY-lastY)||sign;queueStop(175)
 }
 lastY=scrollY
},{passive:true});
addEventListener('touchstart',()=>{cancelTravel();sign=0;lastY=scrollY;touching=true;source='native'}, {passive:true});
addEventListener('touchend',()=>{touching=false;sign=Math.sign(scrollY-lastY)||sign;queueStop(185)}, {passive:true});
addEventListener('touchcancel',()=>{touching=false;cancelTravel()},{passive:true});
addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')cancelTravel()},{passive:true});
addEventListener('keydown',cancelTravel);
addEventListener('click',cancelTravel,true);
addEventListener('resize',cancelTravel);
reduce.addEventListener('change',cancelTravel);
// Loading is independent of motion. Each line must enter the viewport
// before its timer starts, even if its photo was decoded at startup.
const seen=new WeakSet();
function enter(el,instant=false){
 if(!el.classList.contains('await-entry'))return;
 appear.unobserve(el);
 el.classList.remove('await-entry');
 if(instant||reduce.matches||!el.isConnected)return;
 const photo=el.matches('.inlinePhoto');
 if(stacked.matches){
  const hero=el.closest('.heroText');
  const delay=hero?90*Array.from(hero.querySelectorAll('em,p,.go')).indexOf(el):
   el.matches('h2,h3')?55:el.matches('p')?100:el.matches('.add,.jump,.compareFit,.go')?140:0;
  const rise=photo?26:el.matches('em,h2,h3')?22:16;
  el.animate([{opacity:0,transform:'translateY('+rise+'px)'},{opacity:1,transform:'translateY(0)'}],
   {duration:photo?740:680,delay,easing:'cubic-bezier(.21,.64,.26,1)',fill:'backwards'});
  return;
 }
 const delay=el.matches('h3')?45:el.matches('p')?80:el.matches('.add,.jump,.compareFit')?105:0;
 el.animate([{opacity:photo ? .68 : 0,transform:'translateY('+(photo?10:13)+'px)'},{opacity:1,transform:'translateY(0)'}],
  {duration:photo?440:610,delay,easing:'cubic-bezier(.2,.68,.24,1)',fill:'backwards'});
}
const appear=new IntersectionObserver(entries=>entries.forEach(({target:el,isIntersecting})=>{
 if(!isIntersecting)return;
 enter(el);
}),{rootMargin:'0px 0px -22px 0px'});
function prepareEntry(el){
 if(reduce.matches)return;
 el.classList.add('await-entry');
 appear.observe(el);
}
// Only re-arm a whole card when scrolling well back above it. Small
// direction changes and browser toolbar resizes must never hide live copy.
const revisit=new IntersectionObserver(entries=>{
 if(!stacked.matches||reduce.matches)return;
 for(const {target,isIntersecting,boundingClientRect} of entries){
  if(isIntersecting||boundingClientRect.top<=innerHeight||!target.isConnected||target.matches(':focus-within'))continue;
  Array.from(target.children).forEach(prepareEntry);
 }
},{rootMargin:'0px 0px 180px 0px'});
function observe(){
 const common='#rows article>*,.parts article>*,section>h2,.demoTitle,.buying>div,form';
 const extra=stacked.matches?
  '.heroText em,.heroText p,.heroText .go,.chapter>div>*,.lineHead>*,#lineText,#gema .lede,.bar>*,#about>div>h2,#about>div>p,.intro>*,.familySelect':
  '.lineHead,.intro,.bar';
 const fresh=many(common+','+extra).filter(el=>!seen.has(el));
 fresh.forEach(el=>{
  seen.add(el);
  prepareEntry(el);
 });
 many('#rows article,.parts article').forEach(row=>revisit.observe(row));
}
document.addEventListener('focusin',e=>{
 const block=e.target.closest('article,form,.bar,.lineHead,.demoTitle,.heroText,.intro,.buying>div,.familySelect');
 if(block)[block,...block.querySelectorAll('.await-entry')].forEach(el=>enter(el,true));
});
many('.sequence').forEach(el=>{
 el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||stacked.matches||wheelFrame||performance.now()-lastScroll<100)return;const row=e.target.closest('article');if(row){el.hoverY=scrollY;el.intent=[...row.parentElement.children].indexOf(row);sync(el)}else if(el.intent!=null){el.intent=null;schedule()}});
 el.onpointerleave=()=>{el.intent=null;schedule()};el.onfocusin=schedule;el.onfocusout=schedule
});
render();paint();observe();

const shots=many('.cover img'),cues=many('.director button:not(#pause)'),pause=$('#pause');
let shot=0,playing=!reduce.matches,timer;
const messages=[
 ['Every part.','The same finish.','Industrial powder coating equipment, from a single Gema spray gun to a conveyorised line.'],
 ['Coverage in','every recess.','Compare manual and automatic Gema guns for complex profiles and repeat runs.'],
 ['Check the finish','before dispatch.','Choose a coating thickness gauge for your substrate, film range and probe access.']
];
function headline(i){
 const bits=many('.heroText em,.heroText p,.heroText .go');
 bits.forEach((el,k)=>{
  enter(el,true);
  if(k<3)el.textContent=messages[i][k];
  if(reduce.matches)return;
  el.getAnimations().forEach(a=>a.cancel());
  el.animate([{opacity:0,transform:'translateY('+(k<2?'60%':'12px')+')',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:820,delay:110*k+65,fill:'backwards',easing:'cubic-bezier(.16,.82,.28,1)'})
 })
}
let coverVisible=false,firstShow=!stacked.matches;
function playScene(index){
 loadScene(shots[index]);
 // Keep the sharp cover and its caption together during a slow slide change.
 queuedShot=shot!==index&&!shots[index].dataset.loaded?shots[index]:null;
 if(queuedShot)return;
 if(shot!==index)headline(index);
 clearTimeout(timer);shot=index;
 shots.forEach((pic,i)=>{pic.classList.toggle('current',i===index);cues[i].setAttribute('aria-pressed',i===index)});
 pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow');
 $('.director').classList.toggle('playing',playing);
 $('.cover').classList.toggle('paused',!playing);if(playing&&!document.hidden&&coverVisible)timer=setTimeout(()=>playScene((shot+1)%3),9500);
}
cues.forEach((button,i)=>button.onclick=()=>playScene(i));
pause.onclick=()=>{playing=!playing;playScene(shot)};
document.addEventListener('visibilitychange',()=>playScene(shot));
new IntersectionObserver(([entry])=>{
 coverVisible=entry.intersectionRatio>=.48;
 if(coverVisible){
  if(firstShow){headline(shot);firstShow=false}
  playScene(shot)
 }else clearTimeout(timer)
},{threshold:[0,.48]}).observe($('.hero'));
reduce.onchange=()=>{
 if(reduce.matches)many('.await-entry').forEach(el=>enter(el,true));
 playing=false;playScene(shot);schedule()
};
let x0,y0;
$('.hero').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('.hero').addEventListener('touchend',e=>{let t=e.changedTouches[0],dx=x0-t.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(y0-t.clientY)*2)playScene((shot+(dx>0?1:2))%3)},{passive:true});
playScene(0);
window.htiPrepared?.('site');
