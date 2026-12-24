(()=>{
 const opening=document.querySelector('#presentation'),film=opening.querySelector('video');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const end=document.querySelector('#thankyou');
 let timeout;
 function finish(){
  clearTimeout(timeout);
  film.pause();
  opening.classList.add('done');
 }
 if(reduced.matches||location.hash||scrollY>0||navigator.connection?.saveData)finish();
 else{
  film.muted=true;
  film.addEventListener('ended',finish,{once:true});
  film.addEventListener('error',finish,{once:true});
  film.addEventListener('playing',()=>clearTimeout(timeout),{once:true});
  film.addEventListener('waiting',()=>{clearTimeout(timeout);timeout=setTimeout(finish,2500)});
  film.addEventListener('canplay',()=>clearTimeout(timeout));
  timeout=setTimeout(finish,2700);
  film.src=matchMedia('(max-aspect-ratio:1/1)').matches?'slarity-tall.mp4':'slarity-wide.mp4';
  film.play().catch(finish);
 }
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)finish()}).observe(opening);
 new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){end.classList.add('signed');obs.disconnect()}},{rootMargin:'0px 0px -28% 0px'}).observe(end);
 reduced.addEventListener('change',()=>{if(reduced.matches)finish()});
})();
