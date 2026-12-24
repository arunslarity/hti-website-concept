(()=>{
 const opening=document.querySelector('#presentation'),film=opening.querySelector('video');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const end=document.querySelector('#thankyou');
 const root=document.documentElement;
 const meter=opening.querySelector('[role=progressbar]');
 const filmPath=()=>matchMedia('(max-aspect-ratio:1/1)').matches?'media/slarity-tall.mp4?v=entry1':'media/slarity-wide.mp4?v=entry1';
 const original=window.htiFilmPath;
 let buffered,ready=false,deadline;
 const pending=new Set(['catalogue','contact','film','font','equipment','f0','cover0','inspect','mask','f2','f3']);
 let total=pending.size;
 // Both a normal completion and the safety deadline start the film.
 function unlock(){
  if(ready)return;
  clearTimeout(deadline);
  clearTimeout(window.htiEscape);
  ready=true;
  root.classList.remove('preparing');
  startOpening();
 }
 window.htiCatalogue=photos=>{
  delete window.htiCatalogue;
  total+=photos.length;
  photos.forEach(promise=>{
   pending.add(promise);
   promise.finally(()=>window.htiPrepared(promise));
  });
  window.htiPrepared('catalogue');
 };
 window.htiPrepared=key=>{
  if(!pending.delete(key)||pending.has('catalogue'))return;
  const fraction=1-pending.size/total;
  meter.style.setProperty('--progress',fraction);
  meter.setAttribute('aria-valuenow',Math.round(100*fraction));
  if(!pending.size)unlock();
 };
 const contact=new Image();
 contact.src=matchMedia('(max-width:850px)').matches?'media/prep.webp':'prep.jpg';
 contact.decode().catch(()=>{}).finally(()=>window.htiPrepared('contact'));
 document.fonts.load('400 16px Inter').catch(()=>{}).finally(()=>window.htiPrepared('font'));

 // Play only while the card is on screen. A blocked inline video uses
 // a one-shot animated encoding of the same silent Slarity film.
 const versions=new Map();
 function animationSource(path){
  const src=path.split('?')[0].replace('slarity-','identity-').replace('.mp4','.webp');
  if(!versions.has(src))versions.set(src,location.protocol==='file:'?Promise.resolve(src):
   fetch(src).then(response=>{
    if(!response.ok)throw Error('Animation unavailable');
    return response.blob();
   }));
  return versions.get(src);
 }
 function card(section,video,closing){
  const held=closing?'held':'done';
  let visible=false,started=false,complete=false,serial=0,timer,asset,picture;
  const accessible=()=>visible&&!document.hidden&&!complete&&!reduced.matches;
  function clearImage(){
   if(!picture)return;
   picture.remove();
   if(picture.src.startsWith('blob:'))URL.revokeObjectURL(picture.src);
   picture=null;
  }
  function stop(hold){
   serial++;
   clearTimeout(timer);
   clearImage();
   started=false;
   complete=hold;
   video.pause();
   section.classList.remove('playing','waiting');
   section.classList.toggle(held,hold);
  }
  function playing(){
   clearTimeout(timer);
   section.classList.remove('waiting',held);
   section.classList.add('playing');
  }
  async function alternate(){
   if(!accessible()||picture)return;
   const step=++serial;
   clearTimeout(timer);
   video.pause();
   section.classList.add('waiting');
   try{
    const data=await animationSource(asset);
    if(step!==serial||!accessible())return;
    picture=new Image();
    picture.className='identityFilm';
    picture.alt='';
    picture.onload=()=>{
     if(step!==serial)return;
     playing();
     timer=setTimeout(()=>stop(true),5000);
    };
    picture.onerror=()=>{if(step===serial)stop(true)};
    picture.src=typeof data==='string'?data:URL.createObjectURL(data);
    video.after(picture);
   }catch{if(step===serial)stop(true)}
  }
  function play(){
   if(!accessible()||started||(!closing&&!ready))return;
   started=true;
   const step=++serial;
   section.classList.remove(held);
   section.classList.add('waiting');
   asset=closing?filmPath():original;
   const src=asset===original&&buffered?buffered:asset;
   video.defaultMuted=true;
   video.muted=true;
   video.playsInline=true;
   if(video.getAttribute('src')!==src)video.src=src;
   else if(video.ended)video.currentTime=0;
   timer=setTimeout(()=>{if(step===serial&&video.currentTime===0)alternate()},4500);
   video.play().catch(()=>{if(step===serial)alternate()});
  }
  video.addEventListener('playing',()=>{
   if(!accessible()||!started||picture){video.pause();return}
   playing();
  });
  video.addEventListener('ended',()=>{if(started&&!picture)stop(true)});
  video.addEventListener('error',()=>{if(started&&!picture)alternate()});
  const threshold=closing ? .86 : .55;
  new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio<.05){
    visible=false;
    if(closing){stop(reduced.matches);if(video.readyState)video.currentTime=0}
    else if(started)stop(true);
   }else if(entry.intersectionRatio>=threshold){
    visible=true;
    play();
   }
  },{threshold:[0,.05,threshold,1]}).observe(section);
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden){
    if(started)stop(false);
   }else play();
  });
  reduced.addEventListener('change',()=>{if(reduced.matches)stop(true)});
  if(reduced.matches)stop(true);
  return play;
 }
 const startOpening=card(opening,film,false);
 const finale=document.querySelector('#finale');
 card(finale,finale.querySelector('video'),true);
 if(!root.classList.contains('preparing'))ready=true;
 else{
  deadline=setTimeout(unlock,20000);
  window.htiOpening.then(src=>{
   buffered=src;
   if(src&&!ready){
    film.preload='auto';
    film.src=src;
   }
   window.htiPrepared('film');
  });
 }
 new IntersectionObserver(([entry],observer)=>{
  if(entry.isIntersecting){end.classList.add('signed');observer.disconnect()}
 },{rootMargin:'0px 0px -28% 0px'}).observe(end);
 document.querySelectorAll('#finale a,#presentation .begin').forEach(link=>link.addEventListener('click',e=>{
  if(!document.body.classList.contains('show-alt'))return;
  e.preventDefault();
  scrollTo({top:opening.offsetHeight,behavior:reduced.matches?'instant':'smooth'});
 }));
})();
