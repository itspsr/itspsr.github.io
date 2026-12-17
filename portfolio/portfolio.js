const search=document.querySelector('input[type=search]');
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
const $=s=>document.querySelector(s), listData=[["sheetpilot","SheetPilot","Data visualization","Explore spreadsheet data through interactive charts.","public/dashboard.png","assets/quality.png","Open CSV, TSV and Excel files in the browser.|Check data quality before plotting.|Compare group totals or follow trends over time.|Explore distributions with histograms and relationships with scatter plots.","","#cbe9dd"],["social-media-intelligence","Social Media Intelligence","Excel analytics","Which campaign delivers the most approvals for its budget? This Excel workbook compares 1,143 Facebook ads.","docs/images/approvals.svg","docs/images/cost-per-approval.svg","Compare approval volume by campaign.|Check cost per approval alongside volume.|Change the contribution per conversion in the green input cells.|See how that assumption changes campaign ROI."],["bharatbox","BharatBox","Personal cloud","Keep family photos and files on your own server.","docs/tour/collections.jpg","docs/tour/photo-viewer.jpg","Connect an Android phone by QR code or hostname.|Browse files as thumbnails and search photos by camera, filename or year.|Invite family members to shared albums.|Create expiring links and revoke access when needed.","try.html","#c8d9ff"],["blackify","Blackify","Browser extension","Switch a single tab or a whole website to a dark palette.","docs/night.jpg","docs/stars.jpg","Choose pure black for an AMOLED screen or a warmer theme for reading.|Save different preferences for individual websites.|Try a temporary theme in one tab.|Follow the system theme and store settings in the browser.","themes.html","#dcd2ff"],["csv-compare","CSV Compare","Data quality","Find out what changed between two CSV exports.","assets/example.svg","","Match records by unique ID even when rows move.|Keep leading zeros intact and flag duplicate or missing IDs.|Compare values with optional whitespace and case handling.|Download a report that distinguishes absent fields from empty ones.","compare.html#demo","#d9e7ff"],["textkit","TextKit","Browser extension","Turn copied spreadsheet columns into ready-to-use text.","assets/hero.svg","","Format one value per line as SQL, CSV or JSON.|Skip blank rows and remove duplicate lines.|Join wrapped lines into paragraphs and track text counts.|Process edits locally in a desktop browser.","demo/","#f1d8e3"],["ferrylane","FerryLane","File transfer","Move original photos and videos between Android and iPhone.","assets/preview.png","assets/walkthrough.gif","Pair two phones with a room code, short link or QR code.|Queue up to 100 files of up to 4 GiB each.|Review names and storage estimates before accepting.|Track transfer speed and retry interrupted pairing with both tabs open.","direct.html","#fddbc3"],["pocketfold-ios","PocketFold","iPhone · PWA","Keep selected photos and documents in a separate encrypted vault on iPhone.","assets/batch-import.png","assets/locked-vault.png","Import several files together.|Unlock the vault with a separate passphrase.|Keep encrypted files on the device.|Open the installed web app offline."],["touchlink","TouchLink","macOS","Share trackpad gestures with someone on another Mac.","docs/images/heart-session.webp","docs/images/triple-tap-heart.gif","Pair with a six-character room code.|See named touch positions as they move.|Feel taps on supported Force Touch trackpads.|Send a heart with three quick taps."],["gitcrew","GitCrew","Python CLI","Run a project from a build check through deployment verification in the terminal.","workflow.svg","terminal-demo.svg","Run the configured build or a short startup check.|Execute the project test command.|Use dedicated steps for Git pushes and deployment.|Verify the deployed project from the CLI."],["firstrole-kit","FirstRole Kit","Career tools","Organize a first job search from the initial shortlist to the application.","docs/job-search.png","docs/resume-builder.png","Filter employer listings for internships and graduate roles.|Prepare a résumé in the browser.|Follow the link to the employer’s application.|Track applications as they progress."],["draftlift","Draftlift","Writing tools","Turn rough notes into a LinkedIn draft you can edit in your browser.","docs/images/studio.png","docs/images/draft.png","Start from your own notes.|Structure a post with local templates.|Revise the resulting text before sharing.|Work without an account or API key."],["trendpost","TrendPost","Python · Streamlit","Prepare a short X post from a trending topic and keep its sources attached.","docs/studio.png","docs/review.png","Discover topics from public feeds.|Generate a draft with source links.|Prepare a matching image with alt text.|Review locally in Streamlit or use the command line."],["get-me-a-job","Get Me a Job","AI applications","Match a résumé to openings and review a tailored application draft.","docs/dashboard.png","docs/application-draft.png","Import a PDF or DOCX résumé.|Follow the search and role verification steps.|Edit a tailored draft before applying.|Track progress across applications."],["mailpeek","MailPeek","Email analytics","Review email open and click signals in a self-hosted dashboard.","docs/dashboard.svg","docs/timeline.svg","Host the tracker on your own server.|Review recorded opens.|Inspect tracked link clicks.|Follow events on a timeline."],["cirrus-desk","Cirrus Desk","Linux · noVNC","Access a persistent Linux workspace from a browser.","docs/assets/workspace-anywhere.webp","docs/assets/connection.svg","Run the desktop on a Debian server.|Launch applications from the XFCE dock.|Use the terminal for server tasks.|Return to saved projects across sessions."]], reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const platforms=['Web · CSV, TSV, Excel','Excel workbook','Self-hosted web + Android','Desktop browsers','Web + browser extension','Desktop browser extension','Android + iPhone browsers','iPhone web app','macOS','Python 3.9+ and Git','Web','Web','Streamlit + Python CLI','Web','Self-hosted web','Linux server + browser'];
const summary=i=>{const [n,t,k,s]=listData[i];return '<small>'+k+' / '+platforms[i]+'</small><h3><a href="'+n+'.html">'+t+' ↗</a></h3><p>'+s+'</p>'};
for(let j=0;j<2&&$('#pick0');j++){
 const box=$('#pick'+j);
 listData.forEach((d,i)=>box.add(new Option(d[1],i)));
 box.value=j?4:0;
 box.onchange=()=>{const i=+box.value;$('#result'+j).innerHTML=summary(i)+'<ul>'+listData[i][6].split('|').map(x=>'<li>'+x+'</li>').join('')+'</ul>'};
 box.onchange()
}
if($('#lines')){
 const calc=()=>{const values=[...new Set($('#lines').value.split('\n').map(x=>x.trim()).filter(Boolean))];
 $('#sql').textContent=values.length?'('+values.map(x=>"'"+x.replaceAll("'","''")+"'").join(', ')+')':'Enter a value';
 const [a,b,c]=['cost','count','value'].map(x=>$('#'+x).valueAsNumber);
 $('#roi').textContent=a>0&&Number.isInteger(b)&&b>=0&&c>=0?'ROI '+((b*c-a)*100/a).toFixed(1)+'%':'Check spend, approvals and contribution.'};
 document.addEventListener('input',calc);calc()
}
if($('#mail'))$('#mail').onsubmit=e=>{e.preventDefault();const [a,b,c]=e.target.elements;location.href='mailto:pratik6472@gmail.com?subject='+encodeURIComponent('Portfolio inquiry from '+a.value)+'&body='+encodeURIComponent(c.value+'\n\n'+a.value+' · '+b.value)};
if($('#ask')){
const docs=listData.map((d,i)=>[d[0],d[1],d[3]+' '+d[6].replaceAll('|',' '),d[2]+' '+platforms[i]]);
docs.push(['experience','Experience & education','Pratik is an MBA candidate at IIT Patna (2025–2027 expected). He worked on P2P sourcing analytics and interned at Flip Robo Technologies in 2022.','job internship college study'],['profile','About Pratik','Pratik Kumar works in data analytics and business intelligence with SQL, Python, Power BI, Tableau and Excel.','skills who background'],['contact','Contact','Email pratik6472@gmail.com for opportunities.','hire connect resume résumé']);
const tokens=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
$('#ask').onsubmit=e=>{e.preventDefault();const words=tokens($('#ask input').value).filter(w=>w.length>1&&!('what how is are the pratik about which me do you can of to and in with on for his projects use'.split(' ').includes(w)));
const hits=docs.map(d=>[d,words.reduce((a,w)=>a+(tokens(d[1]).includes(w)?5:tokens(d.join(' ')).includes(w)?1:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
$('#answer').innerHTML=hits.slice(0,3).map(([[n,t,s]])=>'<section><h3><a href="'+n+'.html">'+t+' ↗</a></h3><p>'+s+'</p></section>').join('')||'<p>Try a topic like MBA, Excel, Python, storage or contact.</p>'};
document.querySelectorAll('.prompt').forEach(b=>b.onclick=()=>{$('#ask input').value=b.textContent;$('#ask').requestSubmit()})
}
async function github(path){
const r=await fetch('https://api.github.com/'+path,{signal:AbortSignal.timeout(8500)});if(!r.ok)throw Error();return r.json()
}
function row(parent,label,url){
 const a=document.createElement('a');a.href=url;a.textContent=label+' ↗';a.className='item';parent.append(a)
}
if($('#stats')||$('#building')){
 const root=$('#stats')||$('#building');
 github('users/itspsr/repos?per_page=100&sort=pushed&type=owner').then(async data=>{
 let repos=data,page=2;while(data.length===100){data=await github('users/itspsr/repos?per_page=100&sort=pushed&type=owner&page='+page++);repos=repos.concat(data)}
 root.innerHTML='<small>Recently pushed on GitHub</small>';
 if($('#stats')){
 root.innerHTML='<div class="metrics">'+[repos.length,...['stargazers_count','forks_count'].map(k=>repos.reduce((s,r)=>s+r[k],0))].map((v,i)=>'<div><h2 data-total="'+v+'">'+v+'</h2><small>'+['Public repos','Stars','Forks'][i]+'</small></div>').join('')+'</div>'+root.innerHTML;countUp()
 }
 repos.slice(0,6).forEach(r=>row(root,r.name+' · '+r.pushed_at.slice(0,10)+' · '+r.stargazers_count+' stars',r.html_url))
 }).catch(()=>root.innerHTML='<p>Live totals unavailable. <a href="https://github.com/itspsr?tab=repositories">See activity on GitHub ↗</a></p>')
}
if($('#prs'))github('search/issues?q=author:itspsr+is:pr&sort=updated&per_page=12').then(r=>{
 $('#prs').textContent=r.total_count+' public pull requests';
 r.items.forEach(x=>row($('#prs'),x.title+' · '+x.state,x.html_url))
}).catch(()=>$('#prs').textContent='Live activity is unavailable. Use the GitHub links below.')
function countUp(){if(reduced)return;document.querySelectorAll('[data-total]').forEach(el=>{const start=performance.now();function tick(t){let f=Math.min(1,Math.max(0,(t-start)/700));el.textContent=Math.round(el.dataset.total*f);if(f<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)})}
countUp();
if(!reduced&&'IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.25,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:560,easing:'ease-out'});obs.unobserve(e.target)}}));
 document.querySelectorAll('section,.card,article figure').forEach(x=>obs.observe(x));
 if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.btn').forEach(x=>{x.onpointermove=e=>{const b=x.getBoundingClientRect();x.style.translate=(e.clientX-b.left-b.width/2)*.08+'px '+(e.clientY-b.top-b.height/2)*.14+'px'};x.onpointerleave=()=>x.style.translate='none'})
}
if($('#globe')){
 const c=$('#globe'),ctx=c.getContext('2d'),tau=2*Math.PI,step=tau/listData.length;
 let angle=0,selected=-1,drag=null,paused=reduced,visible=false,last=0,raf=0,points=[];
 const stars=Array.from({length:190},(_,i)=>[Math.random()*900,Math.random()*900,i%3*.55+.45]);
 const g=ctx.createRadialGradient(320,280,10,450,450,334);
 ['#392073','#181338','#0a0d24','#133359','#51d9ff'].forEach((v,i)=>g.addColorStop([0,.42,.82,.97,1][i],v));
 function draw(){
 ctx.clearRect(0,0,900,900);
 ctx.fillStyle='#b7cafa';stars.forEach(([x,y,r])=>ctx.fillRect(x,y,r,r));
 ctx.save();ctx.translate(450,450);ctx.rotate(-.35);ctx.strokeStyle='#9588ff80';
 for(const radius of [412,440]){ctx.beginPath();ctx.ellipse(0,0,radius,141,0,0,tau);ctx.stroke()}ctx.restore();
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(450,450,334,0,tau);ctx.fill();
 function project(a,b){
 const x=Math.sin(a)*Math.cos(b),y=Math.sin(b);
 return [450+332*(x*.954+y*.3),450+332*(y*.954-x*.3),Math.cos(a)*Math.cos(b)]
 }
 for(let j=-19;j<=19;j++){
 const b=j*.078,n=Math.round(104*Math.cos(b));
 ctx.beginPath();
 for(let i=0;i<n;i++){
 const [x,y,z]=project(i*tau/n-angle,b);if(z<=0)continue;
 const r=1+z*1.15;ctx.rect(x,y,r,r)
 }
 ctx.fillStyle='#9fcfff99';ctx.fill()
 }
 const active=(Math.round(angle/step)%16+16)%16;
 points=[];
 listData.forEach((d,i)=>{
 const [x,y,z]=project(i*step-angle,((i*7)%13-6)*.15);
 if(z<0)return;
 points.push({x,y,i});
 const on=i===active;ctx.fillStyle=on?'#bcff60':'#7dfaff';
 ctx.beginPath();ctx.arc(x,y,on?14:8,0,tau);ctx.fill();
 ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.arc(x,y,on?23:13,0,tau);ctx.stroke();
 if(on){ctx.font='bold 23px Arial';ctx.textAlign='center';let w=ctx.measureText(d[1]).width+32;ctx.fillStyle='#090a19';ctx.fillRect(x-w/2,y+30,w,42);ctx.fillStyle='#fff';ctx.fillText(d[1],x,y+59)}
 });
 if(active!==selected){selected=active;$('#focus').innerHTML=summary(active);$('#number').textContent=String(active+1).padStart(2,'0')+' / 16'}
 }
 function tick(t){
 if(t-last>=32){angle+=Math.min(65,t-last)*tau/160000;last=t;draw()}
 raf=requestAnimationFrame(tick)
 }
 function sync(){
 cancelAnimationFrame(raf);$('#motion').textContent=paused?'Play':'Pause';
 if(!paused&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 function choose(i){paused=true;sync();angle=i*step;draw()}
 $('#motion').onclick=()=>{paused=!paused;sync()};
 $('#prev').onclick=()=>choose(selected-1);$('#next').onclick=()=>choose(selected+1);
 c.onpointerdown=e=>{paused=true;sync();drag=[e.clientX,angle];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(drag){angle=drag[1]+(drag[0]-e.clientX)*Math.PI/c.clientWidth;draw()}};
 c.onpointerup=e=>{
 if(drag&&Math.abs(e.clientX-drag[0])<6){
 const box=c.getBoundingClientRect(),x=(e.clientX-box.left)*900/box.width,y=(e.clientY-box.top)*900/box.height;
 const pt=points.find(p=>Math.hypot(x-p.x,y-p.y)<34);if(pt)choose(pt.i)
 }drag=null
 };
 c.onlostpointercapture=()=>drag=null;
 $('#focus').onfocusin=()=>{paused=true;sync()};
 document.addEventListener('visibilitychange',sync);
 draw();sync();new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(c)
}
if($('#screen')){
 let slide=0;const slides=[0,2,3,6];
 $('#cycle').onclick=()=>{slide=(slide+1)%slides.length;const i=slides[slide],d=listData[i];$('#screen').src='https://raw.githubusercontent.com/itspsr/'+d[0]+'/main/'+d[4];$('#screen').alt=d[1]+' preview';$('#current').innerHTML=summary(i)}
}

document.addEventListener('click',e=>{if(!e.target.closest('details'))$('details').open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('details').open=false});
if($('#ask')&&window.LanguageModel){
 (async()=>{if(await LanguageModel.availability()!=='available')return;
 const btn=document.createElement('button');btn.textContent='Summarize matches with on-device AI';btn.type='button';$('#ask').after(btn);
 btn.onclick=async()=>{if(!$('#ask input').value.trim())return;$('#ask').requestSubmit();const source=$('#answer').innerText;btn.disabled=true;let session;try{session=await LanguageModel.create();const result=await session.prompt('Summarize only the following profile search results in two sentences. '+source);const out=document.createElement('p');out.textContent='AI summary · '+result;$('#answer').prepend(out)}catch{btn.textContent='AI unavailable. Use search above.'}finally{session?.destroy();btn.disabled=false}}
 })().catch(()=>{})
}
if(!reduced&&'IntersectionObserver' in window){const pause=new IntersectionObserver(es=>es.forEach(e=>{e.target.getAnimations({subtree:true}).filter(a=>a instanceof CSSAnimation).forEach(a=>e.isIntersecting?a.play():a.pause())}));document.querySelectorAll('.frame,.laptop').forEach(x=>pause.observe(x))}