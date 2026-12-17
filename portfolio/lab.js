(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],get=k=>{try{return localStorage.getItem('pk6'+k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem('pk6'+k,v)}catch{}};
const project=location.pathname.split('/').pop().split('.')[0],tick=k=>{if(get('track')==='1')set(k,Number(get(k))+1)};
tick('views');if(listData.some(d=>d[0]===project))tick('opens');
document.addEventListener('click',e=>{if(e.target.closest('a[href$=".pdf"]'))tick('pdf')});
if(q('#meeting'))q('#meeting').onsubmit=e=>{e.preventDefault();const date=new Date(e.target.elements[0].value);if(date<=new Date()){alert('Choose a future time.');return}location.href='mailto:pratik6472@gmail.com?subject=Meeting%20request&body='+encodeURIComponent('Hi Pratik, would '+date.toString()+' work for a meeting?')};
let install;window.addEventListener('beforeinstallprompt',e=>{if(q('#install')){e.preventDefault();install=e}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(q('#term')){
 const quality=q('#quality');quality.value=get('quality')||'Auto';quality.onchange=()=>set('quality',quality.value);
 function counts(){q('#counts').textContent=['views','opens','pdf'].map((k,i)=>['Page views','Project opens','Résumé clicks'][i]+' '+Number(get(k))).join(' · ')}
 for(const k of ['sound','autoTheme','track']){const el=q('#'+k);el.checked=get(k)==='1';el.onchange=()=>set(k,el.checked?'1':'0')}
 q('#clear').onclick=()=>{['views','opens','pdf'].forEach(k=>set(k,0));counts()};counts();
 q('#install').onclick=()=>{if(install){install.prompt();install=null}q('#installInfo').textContent='Use Install app or Add to Home Screen in the browser menu when available. Previously visited pages can reopen offline. Live GitHub data needs internet.'};
 q('#term').onsubmit=e=>{e.preventDefault();const s=e.target.elements[0].value.trim().toLowerCase(),routes={projects:'projects',skills:'match',resume:'recruiter',city:'mission',launch:'index'},d=listData.find(v=>s==='open '+v[0]||s==='open '+v[1].toLowerCase());
 if(d||Object.hasOwn(routes,s))location.href=(d?d[0]:routes[s])+'.html';else q('#out').textContent=s==='orbit'?'✦ Orbit unlocked · 16 planets, one portfolio.':'Try open sheetpilot or city.'}
}
if(q('#explain')){
 const buttons=all('[data-step]');buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('#explain').textContent=(i?'From '+buttons[i-1].textContent.slice(4)+' → ':'Start with ')+b.textContent.slice(4)+(buttons[i+1]?' → '+buttons[i+1].textContent.slice(4):' · final step')});buttons[0].click()
}
const release=q('.release');
if(release)release.ontoggle=async()=>{if(!release.open||release.dataset.done)return;const p=release.querySelector('p');p.textContent='Checking GitHub…';try{const data=await github('repos/itspsr/'+release.dataset.name+'/releases?per_page=5');p.textContent=data.length?'Latest published releases · asset download counts':'No GitHub releases published.';data.forEach(r=>row(p,r.tag_name+' · '+r.assets.reduce((s,a)=>s+a.download_count,0)+' downloads',r.html_url));release.dataset.done='1'}catch{p.textContent='Release data unavailable. See the repository.'}};
if(q('#match')){
 const skills={'Power BI':['experience','Sourcing dashboards'],'SQL':['textkit','Formatting SQL values'],'Excel':['social-media-intelligence','Marketing ROI'],'Python':['gitcrew','Python CLI'],'Tableau':['profile','Profile'],'CSV':['csv-compare','Export reconciliation'],'Visualization':['sheetpilot','Interactive charts'],'Marketing':['social-media-intelligence','Campaign analysis'],'Dashboard':['experience','Factory compliance'],'Machine learning':['experience','Internship models'],'Analytics':['sheetpilot','Spreadsheet analysis'],'A/B':['experience','Regional experiments']};
 function evidence(k,parent){const [path,label]=skills[k];row(parent,k+' · '+label,path+'.html')}
 for(const k of Object.keys(skills)){let b=document.createElement('button');b.textContent=k;b.onclick=()=>{q('#evidence').replaceChildren();evidence(k,q('#evidence'))};q('#skillmap').append(b)}
 q('#match').onclick=()=>{const s=q('#jd').value.toLowerCase(),box=q('#findings'),hits=Object.keys(skills).filter(k=>s.includes(k.toLowerCase()));box.textContent=hits.length?hits.length+' matching portfolio topics':'Try Excel, SQL or Python.';hits.forEach(k=>evidence(k,box))}
}
if(q('#repos')){
 const repos=q('#repos'),city=q('#city'),heat=q('#heat'),freq={};
 async function load(){
 let events=[];try{events=await github('users/itspsr/events/public?per_page=100')}catch{}
 events.forEach(e=>freq[e.repo.name]=(freq[e.repo.name]||0)+1);
 if(!events.length)heat.textContent='No recent events available.';
 else for(let i=55;i>=0;i--){const day=new Date(Date.now()-86400000*i).toISOString().slice(0,10),n=events.filter(e=>e.created_at.startsWith(day)).length,b=document.createElement('button');b.title=day+' · '+n+' events';b.setAttribute('aria-label',b.title);b.style.background=n?'hsl(164 70% '+Math.min(75,27+n*6)+'%)':'#283044';b.onclick=()=>q('#day').textContent=b.title;heat.append(b)}
 try{
 let data=[],batch=[],page=1;do{batch=await github('users/itspsr/repos?type=owner&sort=pushed&per_page=100&page='+page++);data.push(...batch)}while(batch.length===100);
 const lang=q('#lang'),sort=q('#sort');[...new Set(data.map(r=>r.language).filter(Boolean))].sort().forEach(x=>lang.add(new Option(x,x)));
 function update(){
 const filtered=data.filter(r=>!lang.value||r.language===lang.value);
 const age=r=>Math.max(0,(Date.now()-Date.parse(r.pushed_at))/86400000);
 const score=r=>sort.selectedIndex===1?r.stargazers_count:sort.selectedIndex===2?freq[r.full_name]||0:-age(r);
 filtered.sort((a,b)=>score(b)-score(a));repos.replaceChildren();city.replaceChildren();
 filtered.forEach((r,i)=>{row(repos,r.name+' · '+(r.language||'Other')+' · '+r.stargazers_count+' stars · '+(freq[r.full_name]||0)+' recent events · '+r.pushed_at.slice(0,10),r.html_url);
 {const a=document.createElement('a');a.href=r.html_url;a.title=r.name+' · '+(freq[r.full_name]||0)+' events';a.textContent=r.name;a.style.height=92+80/(1+age(r)/20)+Math.min(95,Math.log2(1+(freq[r.full_name]||0))*17)+'px';city.append(a)}})
 }sort.onchange=lang.onchange=update;update()
 }catch{repos.textContent='GitHub unavailable. ';row(repos,'Open public repositories','https://github.com/itspsr?tab=repositories')}
 }load()
}
if(q('#solar')){
 const sky=q('.sky'),solar=q('#solar');
 q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await q('.cosmos').requestFullscreen()}catch{q('.cosmos').classList.toggle('expanded')}};
 q('#cockpit').onclick=()=>{sky.classList.toggle('cockpit');q('#cockpit').setAttribute('aria-pressed',String(sky.classList.contains('cockpit')))};
 if(!reduced&&solar.animate)solar.animate([{transform:'scale(.55) rotate(-16deg)',opacity:0},{transform:'none',opacity:1}],{duration:950,easing:'ease-out'});
 if(get('sound')==='1'){
 let ac;document.addEventListener('click',e=>{if(!e.target.closest('#solar,#next,#prev'))return;try{ac??=new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);g.gain.value=.05;o.frequency.value=440;o.frequency.exponentialRampToValueAtTime(770,ac.currentTime+.15);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.2);o.start();o.stop(ac.currentTime+.2)}catch{}})
 }
}
})();
if(document.querySelector('#match')&&window.LanguageModel){
(async()=>{if(await LanguageModel.availability()!=='available')return;
const btn=document.createElement('button');btn.textContent='Explain matches with on-device AI';document.querySelector('#match').after(btn);
btn.onclick=async()=>{document.querySelector('#match').click();const box=document.querySelector('#findings'),p=document.createElement('p');let model;btn.disabled=true;try{model=await LanguageModel.create();p.textContent=await model.prompt('Explain the relevance of these listed portfolio examples in two short sentences. Do not infer any additional experience. '+box.innerText);box.append(p)}catch{p.textContent='AI is unavailable. Use the matches above.';box.append(p)}finally{model?.destroy();btn.disabled=false}}})().catch(()=>{})}