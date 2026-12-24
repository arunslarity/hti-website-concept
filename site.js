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
stages.forEach(([name,desc,cta,id],i)=>$('#chapters').insertAdjacentHTML('beforeend',
  '<div class="step"><article class="chapter"><img src="'+photo(shotsByStep[i])+'" alt=""><div><label>0'+(i+1)+' / 03</label><h2>'+name+'</h2><p>'+desc+'</p><button class="go" data-family="'+id+'">'+cta+' ↗</button></div></article></div>'));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const chosen=new Set(), search=$('[type=search]'),form=$('form');
let group=0;
const features=[
['studio','Manual application','A hand gun follows complex shapes on short runs. The OptiFlex 2 W mounts at the booth.',0],
['feed','Powder feed','For frequent colour changes, consider a feed centre that cleans the injectors and hoses between runs.',1],
['hopper','Powder hoppers','For long runs in one colour, match hopper capacity to powder consumption between refills.',2]];
function screen(el,ids){
  el.innerHTML='<div class="studio">'+ids.map(id=>'<img data-photo="'+id+'" src="'+photo(id)+'" alt="">').join('')+'</div><div class="readout"><small></small><span class="counter"></span></div>';
  el.dataset.current='-1';
}
screen($('#showcase .screen'),features.map(x=>x[0]));
$('.parts').innerHTML=features.map(([id,title,body,i])=>'<article><img class="inlinePhoto" loading="lazy" alt="" src="'+photo(id)+'"><small>0'+(i+1)+' / 03</small><h3>'+title+'</h3><p>'+body+'</p></article>').join('');
const stacked=matchMedia('(max-width:850px)');
function sync(el){
  const panel=el.firstElementChild,rows=[...el.lastElementChild.children];
  if(stacked.matches||panel.hidden||!rows.length||!rows[0].querySelector)return;
  const rect=el.getBoundingClientRect();
  if(rect.bottom<0||rect.top>innerHeight)return;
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
  const image=panel.querySelectorAll('img')[index];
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
many('#rows .await-entry').forEach(el=>appear.unobserve(el));
$('#category').value=group;
$('#catalog').intent=null;
let ids=items.map((_,i)=>i).filter(i=>(!group||items[i][0]===group)&&(families[items[i][0]]+' '+items[i].slice(2).join(' ')).toLowerCase().includes(search.value.trim().toLowerCase()));
many('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',group===i));
let panel=$('#catalog .screen');panel.hidden=!ids.length;panel.style.display=ids.length?'':'none';
search.placeholder='Search '+items.length+' products';screen(panel,ids.map(i=>items[i][1]));
$('#rows').innerHTML=ids.map(i=>'<article><img class="inlinePhoto" data-photo="'+items[i][1]+'" loading="lazy" alt="" src="'+photo(items[i][1])+'"><small>'+families[items[i][0]]+'</small><h3>'+items[i][2]+'</h3><p>'+items[i][3]+'</p><button class="add" data-add="'+i+'"></button><a href="#contact" class="jump">Enquire ↗</a>'+([3,16].includes(i)?'<button class="compareFit" data-fit="'+(i===3?0:1)+'">Compare plug fit in 3D →</button>':'')+'</article>').join('')||'No matches. <button data-family="0">Reset search</button>';
selection();schedule();observe()
}
function edit(){$('#edit').hidden=false;$('#review').hidden=true}
function selection(){
many('[data-add]').forEach(b=>{let yes=chosen.has(+b.dataset.add);b.setAttribute('aria-pressed',yes);b.textContent=yes?'✓ Added':'＋ Add to enquiry'});
$('#picked').innerHTML=[...chosen].map(i=>'<button type="button" data-add="'+i+'" aria-label="Remove '+items[i][2]+'"><img src="'+photo(items[i][1])+'" alt="">'+items[i][2]+' <span>×</span></button>').join('');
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
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':''}
document.onclick=e=>{let b=e.target.closest('button,a');menu(b===$('#menu')&&!$('nav').classList.contains('open'));if(!b)return;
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
document.onkeydown=e=>{if(e.key==='Escape')menu(false)};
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
 if($('#maskDialog').open||reduce.matches||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('dialog,textarea,select,#site-menu,[contenteditable]')||document.documentElement.style.overflow==='hidden'){cancelTravel();return}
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
// Set the starting state before paint. Trigger the copy at its own position,
// even when the photograph occupies most of a phone screen.
const seen=new WeakSet();
function enter(el,instant=false){
 if(!el.classList.contains('await-entry'))return;
 appear.unobserve(el);
 el.classList.remove('await-entry');
 if(instant||reduce.matches||!el.isConnected)return;
 const photo=el.matches('.inlinePhoto');
 const delay=el.matches('h3')?45:el.matches('p')?80:el.matches('.add,.jump,.compareFit')?105:0;
 el.animate([{opacity:0,transform:'translateY('+(photo?20:13)+'px)'},{opacity:1,transform:'translateY(0)'}],
  {duration:photo?760:610,delay,easing:'cubic-bezier(.2,.68,.24,1)',fill:'backwards'});
}
const appear=new IntersectionObserver(entries=>entries.forEach(({target:el,isIntersecting})=>{
 if(!isIntersecting)return;
 if(el.matches('.inlinePhoto')&&el.decode){
  appear.unobserve(el);
  el.decode().catch(()=>{}).then(()=>enter(el));
 }else enter(el);
}),{rootMargin:'0px 0px -12px 0px'});
function observe(){
 const fresh=many('#rows article>*,.parts article>*,section>h2,.lineHead,.demoTitle,.buying>div,.intro,form,.bar').filter(el=>!seen.has(el));
 fresh.forEach(el=>{
  seen.add(el);
  if(reduce.matches)return;
  el.classList.add('await-entry');
  appear.observe(el);
 });
}
document.addEventListener('focusin',e=>{
 const block=e.target.closest('article,form,.bar,.lineHead,.demoTitle');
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
  if(k<3)el.textContent=messages[i][k];
  if(reduce.matches)return;
  el.getAnimations().forEach(a=>a.cancel());
  el.animate([{opacity:0,transform:'translateY('+(k<2?'60%':'12px')+')',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:820,delay:110*k+65,fill:'backwards',easing:'cubic-bezier(.16,.82,.28,1)'})
 })
}
let coverVisible=false,firstShow=true;
function playScene(index){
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
reduce.onchange=()=>{playing=false;playScene(shot);schedule()};
let x0,y0;
$('.hero').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('.hero').addEventListener('touchend',e=>{let t=e.changedTouches[0],dx=x0-t.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(y0-t.clientY)*2)playScene((shot+(dx>0?1:2))%3)},{passive:true});
playScene(0);
