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
 const c=$('#globe'),ctx=c.getContext('2d');let index=0,drag=null;
 const TAU=Math.PI*2;
 function draw(){
 ctx.clearRect(0,0,700,700);const g=ctx.createRadialGradient(260,210,12,350,350,305);g.addColorStop(0,'#5336a3');g.addColorStop(.8,'#120e2d');g.addColorStop(1,'#24416a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(350,350,305,0,TAU);ctx.fill();
 function point(lat,lon){let a=lon-index*TAU/16,x=Math.sin(a)*Math.cos(lat),z=Math.cos(a)*Math.cos(lat);return [350+303*x,350+303*Math.sin(lat),z]}
 for(let j=-14;j<=14;j++)for(let i=0;i<70;i++){let [x,y,z]=point(j*.105,i*TAU/70);if(z>0){ctx.fillStyle='rgba(142,205,255,'+(.15+.6*z)+')';ctx.fillRect(x,y,3,3)}}
 listData.forEach((d,i)=>{let [x,y,z]=point(((i*7)%13-6)*.16,i*TAU/16);if(z<0)return;ctx.fillStyle=i===index?'#bbff52':'#50eafa';ctx.beginPath();ctx.arc(x,y,i===index?14:8,0,TAU);ctx.fill();if(i===index){ctx.font='bold 25px Arial';ctx.textAlign='center';ctx.fillText(d[1],x,y-25)}})
 $('#focus').innerHTML=summary(index)
 }
 function move(step){index=(index+step+16)%16;draw()}
 $('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
 c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(drag!==null&&Math.abs(e.clientX-drag)>24){move(e.clientX>drag?-1:1);drag=e.clientX}};
 c.onlostpointercapture=()=>drag=null;draw()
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