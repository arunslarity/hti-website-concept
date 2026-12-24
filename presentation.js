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
  film.addEventListener('playing',()=>{opening.classList.add('playing');clearTimeout(timeout)});
  film.addEventListener('waiting',()=>{opening.classList.remove('playing');clearTimeout(timeout);timeout=setTimeout(finish,2500)});
  timeout=setTimeout(finish,2700);
  film.src=matchMedia('(max-aspect-ratio:1/1)').matches?'media/slarity-tall.mp4':'media/slarity-wide.mp4';
  film.play().catch(finish);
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
  const src=matchMedia('(max-aspect-ratio:1/1)').matches?'media/slarity-tall.mp4':'media/slarity-wide.mp4';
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
