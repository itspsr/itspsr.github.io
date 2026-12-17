const search=document.querySelector('input');
if(search) search.oninput=()=>{
 let count=0;
 document.querySelectorAll('.card').forEach(card=>{
 card.hidden=!card.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
 if(!card.hidden)count++;
 });
 document.querySelector('[role=status]').textContent=count?count+' matching projects':'No projects found. Try another keyword.';
};
const frame=document.querySelector('.frame');
if(frame&&matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const s=frame.firstElementChild.style;
 let id;
 frame.onpointermove=e=>{
 cancelAnimationFrame(id);
 id=requestAnimationFrame(()=>{
 const r=frame.getBoundingClientRect();
 s.setProperty('--x',((e.clientX-r.left)/r.width-.5)*18+'deg');
 s.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*14+'deg');
 });
 };
 frame.onpointerleave=()=>{cancelAnimationFrame(id);s.removeProperty('--x');s.removeProperty('--y')};
}