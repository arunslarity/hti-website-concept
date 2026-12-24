(()=>{
 const opening=document.querySelector('#presentation'),film=opening.querySelector('video');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const end=document.querySelector('#thankyou');
 const root=document.documentElement;
 const meter=opening.querySelector('[role=progressbar]');
 const filmPath=()=>matchMedia('(max-aspect-ratio:1/1)').matches?'media/slarity-tall.mp4?v=entry1':'media/slarity-wide.mp4?v=entry1';
 const original=filmPath();
 let buffered,timeout,released=false;
 function finish(){
  clearTimeout(timeout);
  film.pause();
  opening.classList.add('done');
 }
 function release(play){
  if(released)return;
  released=true;
  clearTimeout(window.htiEscape);
  root.classList.remove('preparing');
  if(!play||reduced.matches||navigator.connection?.saveData||scrollY>0){finish();return}
  film.muted=true;
  film.addEventListener('ended',finish,{once:true});
  film.addEventListener('error',finish,{once:true});
  film.addEventListener('playing',()=>{opening.classList.add('playing');clearTimeout(timeout)});
  timeout=setTimeout(finish,2500);
  film.play().catch(finish);
 }
 // The same complete, local video is used again at the end. Don't stream
 // over a variable connection during the animation.
 async function prepareFilm(){
  if(reduced.matches||navigator.connection?.saveData)return false;
  if(location.protocol==='file:')buffered=original;
  else{
   const response=await fetch(original);
   if(!response.ok)throw Error('Opening film unavailable');
   buffered=URL.createObjectURL(await response.blob());
  }
  if(released)return false;
  film.preload='auto';
  return new Promise(resolve=>{
   film.addEventListener('canplay',()=>resolve(true),{once:true});
   film.addEventListener('error',()=>resolve(false),{once:true});
   film.src=buffered;
   // Some mobile browsers only emit canplay once a visible video plays.
   // The response body has already been buffered above.
   if(buffered.startsWith('blob:'))setTimeout(()=>resolve(true),1000);
  })
 }
 if(!root.classList.contains('preparing'))release(false);
 else{
  // Real milestones only. A slow/unsupported GPU uses the static comparison.
  const pending=new Set(['catalogue','contact','film','font','equipment','f0','cover0','inspect','mask','f2','f3']);
  let total=pending.size;
  window.htiCatalogue=photos=>{
   delete window.htiCatalogue;
   total+=photos.length;
   photos.forEach(promise=>{
    pending.add(promise);
    promise.finally(()=>window.htiPrepared(promise));
   });
   window.htiPrepared('catalogue');
  };
  let playable=false;
  const deadline=setTimeout(()=>release(false),16000);
  window.htiPrepared=key=>{
   if(released||!pending.delete(key))return;
   if(pending.has('catalogue'))return;
   const fraction=1-pending.size/total;
   meter.style.setProperty('--progress',fraction);
   meter.setAttribute('aria-valuenow',Math.round(100*fraction));
   if(!pending.size){
    clearTimeout(deadline);
    requestAnimationFrame(()=>requestAnimationFrame(()=>release(playable)));
   }
  };
  const contact=new Image();
  contact.src=matchMedia('(max-width:850px)').matches?'media/prep.webp':'prep.jpg';
  contact.decode().catch(()=>{}).finally(()=>window.htiPrepared('contact'));
  prepareFilm().then(ok=>{playable=ok}).catch(()=>{}).finally(()=>window.htiPrepared('film'));
  document.fonts.load('400 16px Inter').catch(()=>{}).finally(()=>window.htiPrepared('font'));
 }
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)finish()}).observe(opening);
 new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){end.classList.add('signed');obs.disconnect()}},{rootMargin:'0px 0px -28% 0px'}).observe(end);
 reduced.addEventListener('change',()=>{if(reduced.matches)finish()});
 const finale=document.querySelector('#finale'),outro=finale.querySelector('video');
 let active=false,played=false;
 if(reduced.matches||navigator.connection?.saveData)finale.classList.add('held');
 function hold(){
  outro.pause();
  finale.classList.remove('playing');
  finale.classList.toggle('held',active||reduced.matches||!!navigator.connection?.saveData);
 }
 function showFinale(){
  if(!active||document.hidden||reduced.matches||navigator.connection?.saveData||played)return;
  played=true;
  finale.classList.remove('held');
  outro.muted=true;
  const src=original===filmPath()&&buffered?buffered:filmPath();
  if(outro.getAttribute('src')!==src)outro.src=src;
  else outro.currentTime=0;
  outro.play().catch(hold);
 }
 outro.addEventListener('playing',()=>{if(active)finale.classList.add('playing')});
 outro.addEventListener('ended',hold);
 outro.addEventListener('error',hold);
 new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio<.05){active=played=false;hold();return}
  if(entry.intersectionRatio>=.88){active=true;showFinale()}
 },{threshold:[0,.05,.88,1]}).observe(finale);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)outro.pause();
  else if(active&&finale.classList.contains('playing'))outro.play().catch(hold);
  else showFinale();
 });
 reduced.addEventListener('change',()=>{if(reduced.matches)hold()});
 document.querySelectorAll('#finale a,#presentation .begin').forEach(link=>link.addEventListener('click',e=>{
  if(!document.body.classList.contains('show-alt'))return;
  e.preventDefault();
  scrollTo({top:opening.offsetHeight,behavior:reduced.matches?'instant':'smooth'});
 }));
})();
