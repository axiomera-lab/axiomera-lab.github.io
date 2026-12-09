'use strict';
// The original homepage menu/animation code remains in site.js.
if(!document.querySelector('#field')){
  const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
  menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
}
const feed=document.querySelector('.news-feed');
if(feed){
  const track=feed.querySelector('.news-track'),items=[...track.children],controls=feed.querySelector('.news-controls');
  const pause=feed.querySelector('[data-pause]'),position=feed.querySelector('[data-position]');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false,hover=false,focused=false,index=0,timer;
  controls.hidden=false;track.classList.add('enhanced');
  const move=step=>{
    const atEnd=track.scrollLeft>=track.scrollWidth-track.clientWidth-2;
    index=step>0&&atEnd?0:step<0&&track.scrollLeft<=2?items.length-1:(index+step+items.length)%items.length;
    track.scrollTo({left:items[index].offsetLeft-items[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'});
    position.textContent=`Announcement ${index+1} of ${items.length}`;
  };
  const update=()=>{
    clearInterval(timer);
    pause.setAttribute('aria-pressed',String(paused));
    pause.textContent=paused?'Resume automatic scrolling':'Pause automatic scrolling';
    if(!paused&&!hover&&!focused&&!reduce.matches&&!document.hidden)timer=setInterval(()=>move(1),9000);
  };
  pause.addEventListener('click',()=>{paused=!paused;update();});
  feed.querySelector('[data-previous]').addEventListener('click',()=>{move(-1);update();});
  feed.querySelector('[data-next]').addEventListener('click',()=>{move(1);update();});
  feed.addEventListener('mouseenter',()=>{hover=true;update();});feed.addEventListener('mouseleave',()=>{hover=false;update();});
  feed.addEventListener('focusin',()=>{focused=true;update();});
  feed.addEventListener('focusout',()=>setTimeout(()=>{focused=feed.contains(document.activeElement);update();},0));
  track.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();move(ev.key==='ArrowRight'?1:-1);}});
  track.addEventListener('scroll',()=>{index=items.reduce((best,item,i)=>Math.abs(item.offsetLeft-items[0].offsetLeft-track.scrollLeft)<Math.abs(items[best].offsetLeft-items[0].offsetLeft-track.scrollLeft)?i:best,0);},{passive:true});
  reduce.addEventListener('change',update);document.addEventListener('visibilitychange',update);update();
}
const search=document.querySelector('#publication-search');
if(search){
  document.querySelector('.filters').hidden=false;
  const researcher=document.querySelector('#researcher-filter'),year=document.querySelector('#year-filter'),type=document.querySelector('#type-filter');
  const cards=[...document.querySelectorAll('.publication')];
  const filter=()=>{let count=0;cards.forEach(card=>{
    card.hidden=!(card.textContent.toLowerCase().includes(search.value.trim().toLowerCase())&&(!researcher.value||card.dataset.researchers.split(' ').includes(researcher.value))&&(!year.value||card.dataset.year===year.value)&&(!type.value||card.dataset.type===type.value));
    if(!card.hidden)count++;
  });document.querySelector('#publication-count').textContent=count?`${count} publication${count===1?'':'s'}`:'No publications match these filters.';};
  [search,researcher,year,type].forEach(el=>el.addEventListener('input',filter));filter();
}
