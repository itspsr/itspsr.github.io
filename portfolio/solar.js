(()=>{
const commits={"blackify":["2026-12-15T19:08:22Z","Refresh Blackify README and publish illustrated theme studio, installation, help and privacy pages","5121e7e0ce08614f41bd9c1ef54a08b703d0ec50"],"ferrylane":["2026-12-12T15:31:54Z","Document a first test and link to the project directory","9ce1d0294a2396ad9f9a1f57173d4582d6b47495"],"gitcrew":["2026-11-29T18:15:24Z","Link the portfolio project overview","16b8b7ba6bca3535f432b7e1c04a1ee72cb8de01"],"firstrole-kit":["2026-11-29T20:12:11Z","Open employer applications directly from Apply links","d53fd0a342d0aeea7b46b922756881a87100a3a8"],"textkit":["2026-12-12T15:32:00Z","Document a first test and link to the project directory","48c5da9876ed948c56469e194be35abe41bc2c30"],"pocketfold-ios":["2026-12-12T15:31:48Z","Document a first test and link to the project directory","4b82227f8adb53dcdfa903791089d29875847e80"],"trendpost":["2026-11-29T18:15:08Z","Link the portfolio project overview","59eb0400a9ed28d977dcdffd1d0fbf259c55f3d9"],"sheetpilot":["2026-12-13T12:45:51Z","Refresh SheetPilot documentation with dashboard GIF, browser logos and a verified Bitcoin QR with copy action","e7222dc8c6804ce537968178cb644708d698530c"],"touchlink":["2026-12-12T15:31:18Z","Document a first test and link to the project directory","325bc1379c26cdc33e15f483f847831514307272"],"get-me-a-job":["2026-11-30T03:44:03Z","Frame the matched job and application details in the walkthrough","0cb52adbf06396b2d7d4b00d229e48fcc62ce980"],"social-media-intelligence":["2026-11-30T12:14:27Z","Illustrate campaign volume and acquisition cost in README","618fb59f7d639c872544b01b5b3e5efc87874bca"],"csv-compare":["2026-12-12T19:27:38Z","Add responsive Product Hunt badge below the CSV Compare demo buttons","4fceee019b890a91435a2c9bbf146038a4cfc965"],"cirrus-desk":["2026-11-30T04:06:11Z","Require the desktop access code for file transfers","7e62e2af3d156c82da4b8d786ecee937c1146fa1"],"draftlift":["2026-11-29T18:15:13Z","Link the portfolio project overview","4a7fb4f3cf32a30f12b6caa48589a5204e3d33cc"],"bharatbox":["2026-12-17T08:24:40Z","Connect nine storage and comparison searches to existing BharatBox guides","2c3da988411120ae47eed97c457b6f14fc1c6815"],"mailpeek":["2026-12-12T15:32:14Z","Document a first test and link to the project directory","2b682065594dd0ce8b03c65d61438a54a66d1246"]}, ids=listData.map((d,i)=>i), order=()=>ids.slice().sort((a,b)=>commits[listData[b][0]][0].localeCompare(commits[listData[a][0]][0]));
const $s=s=>document.querySelector(s),motionOff=matchMedia('(prefers-reduced-motion: reduce)').matches;
let ranking=order(),selected=ranking[0],touched=false,render=()=>{};
const themes=['Galaxy','Black Hole','Mars','AMOLED'];
const nav=document.querySelector('header nav');
const theme=document.createElement('select');theme.className='theme';theme.setAttribute('aria-label','Choose theme');
themes.forEach(t=>theme.add(new Option(t,t)));
nav.after(theme);
function apply(t){theme.value=themes.includes(t)?t:themes[0];document.documentElement.dataset.space=theme.value;render()}
try{apply(localStorage.getItem('pkTheme'))}catch{apply('Galaxy')}
theme.onchange=()=>{apply(theme.value);try{localStorage.setItem('pkTheme',theme.value)}catch{}};
const menu=$s('details div');
menu.insertAdjacentHTML('afterbegin','<a href="recruiter.html">Recruiter mode</a><a href="visitors.html">Visitor globe</a><a href="credentials.html">Achievement galaxy</a>');
function commitLink(i){
 const [n,t]=listData[i],[date,msg,sha]=commits[n],a=document.createElement('a');
 a.href='https://github.com/itspsr/'+n+'/commit/'+sha;a.className='commit';
 a.textContent=date.slice(0,10)+' · '+t+' · '+msg+' ↗';return a
}
const grid=$s('.grid'),cards=grid?[...grid.querySelectorAll('.card')]:[];
function sortCards(){
 if(!cards.length)return;
 ranking.forEach((i,k)=>{
 const card=cards.find(a=>a.getAttribute('href')===listData[i][0]+'.html');if(!card)return;
 grid.append(card);card.querySelector('small').textContent=commits[listData[i][0]][0].slice(0,10)+' / '+listData[i][2];
 if($s('#solar'))card.hidden=k>=4
 })
}
function refresh(){
 ranking=order();sortCards();
 if($s('#screen')){
 let slide=0;
 function show(){const i=ranking[slide],d=listData[i];$s('#screen').src='https://raw.githubusercontent.com/itspsr/'+d[0]+'/main/'+d[4];$s('#screen').alt=d[1]+' preview';$s('#current').innerHTML=summary(i)}
 show();$s('#cycle').onclick=()=>{slide=(slide+1)%4;show()}
 }
 if($s('#recentList'))$s('#recentList').replaceChildren(...ranking.slice(0,5).map(commitLink));
 if(!touched)selected=ranking[0];render()
}
if($s('#solar')||cards.length||$s('#stats')){
 refresh();
 (async()=>{
 let cached;try{cached=JSON.parse(localStorage.getItem('pkCommits5'))}catch{}
 if(cached&&Date.now()-cached.at<1800000&&Object.keys(commits).every(n=>cached.data?.[n])){Object.assign(commits,cached.data);refresh();return}
 let queue=ids.slice(),success=0;
 await Promise.all([1,2,3,4].map(async()=>{
 while(queue.length){
 const i=queue.shift(),n=listData[i][0];
 try{
 const [r]=await github('repos/itspsr/'+n+'/commits?per_page=1');
 if(!/^[0-9a-f]{40}$/.test(r.sha))continue;
 commits[n]=[r.commit.committer.date,r.commit.message.split('\n')[0],r.sha];success++
 }catch{}
 }
 }));
 refresh();if(success===16)try{localStorage.setItem('pkCommits5',JSON.stringify({at:Date.now(),data:commits}))}catch{}
 })()
}
if(!$s('#solar'))return;
let quality='Auto';try{quality=localStorage.getItem('pk6quality')||'Auto';if(localStorage.getItem('pk6autoTheme')==='1'){const hr=new Date().getHours();apply(hr<6||hr>=20?'AMOLED':hr>=17?'Mars':'Galaxy')}}catch{}
if(quality==='Auto')quality=innerWidth<760?'Low':'Medium';
const canvas=$s('#solar'),ctx=canvas.getContext('2d'),circle=(x,y,r,fill)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
let clock=0,paused=motionOff,visible=false,last=0,raf,points=[],flight=null,drag=null;
const stars=Array.from({length:quality==='Low'?65:quality==='Ultra'?390:190},()=>[Math.random()*1000,Math.random()*900,Math.random()*1.8+.5]);
const hues=[173,282,216,262,34,321,188,5,348,61,94,150,40,300,206,19];
const lens={x:500,y:450},textures=new Map(),startTime=performance.now();
const clouds=document.createElement('canvas');clouds.width=1000;clouds.height=900;
const fog=clouds.getContext('2d');
for(let j=0;j<460;j++){
 const x=Math.random()*1000,y=650-x*.44+90*Math.sin(x*.011)+(Math.random()-.5)*210,r=18+Math.random()*105;
 const g=fog.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,j%4?'#6944ca11':'#2a9be027');g.addColorStop(1,'#15174700');fog.fillStyle=g;fog.fillRect(x-r,y-r,r*2,r*2)
}
function planet(i,h,mono){
 const key=i+'-'+h+'-'+mono;if(textures.has(key))return textures.get(key);
 const tile=document.createElement('canvas'),N=quality==='Low'?80:quality==='Ultra'?232:144;tile.width=tile.height=N;
 const tx=tile.getContext('2d'),pic=tx.createImageData(N,N),a=pic.data;
 const base=[0,4,2].map(v=>mono?189:132+104*Math.cos(h*Math.PI/180+v*Math.PI/3));
 for(let j=0;j<N*N;j++){
 let u=(j%N+.5)*2/N-1,v=(Math.floor(j/N)+.5)*2/N-1,z2=1-u*u-v*v;
 if(z2<0)continue;
 let z=Math.sqrt(z2),lon=Math.atan2(u,z),lat=Math.asin(v),t=i*13.1;
 let noise=Math.sin(7*lon+t+Math.sin(lat*11))+Math.sin(8*lat+t+Math.cos(lon*7))+.35*Math.sin(31*lon+23*lat)+.17*Math.cos(71*lat+23*lon);
 let gas=i%3!==1,pattern=gas?.88+.12*Math.sin(lat*24+noise*.9)+.1*Math.cos(lat*45+noise):noise>.17?1.16:.58;
 let diffuse=Math.max(0,-.73*u-.38*v+.52*z),rim=Math.pow(1-z,3),light=(.14+.91*diffuse)*pattern;
 for(let k=0;k<3;k++)a[j*4+k]=base[k]*light+rim*(80+42*k)+(!gas&&Math.abs(v)>.88?120*diffuse:0)+Math.random()*5;
 a[j*4+3]=255
 }
 tx.putImageData(pic,0,0);textures.set(key,tile);return tile
}
function backdrop(hole,mono,now){
 if(!mono&&quality!=='Low'){ctx.save();ctx.globalAlpha=hole?.5:.86;ctx.drawImage(clouds,-50+42*Math.sin(clock/19000),-30+28*Math.cos(clock/23000),1100,960);ctx.restore()}
 const cockpit=canvas.parentNode.classList.contains('cockpit'),warp=motionOff?0:Math.max(0,1-(now-startTime)/1800);
 ctx.lineWidth=1.5;ctx.strokeStyle='#bddeff9e';ctx.beginPath();
 stars.forEach(([sx,sy,r],i)=>{
 let x=(sx+clock*r/530)%1000,y=sy;
 if(hole){const dx=x-lens.x,dy=y-lens.y,m=11500/(dx*dx+dy*dy+2200);x+=dx*m;y+=dy*m}
 if(cockpit||warp){let z=.12+(i*.618+clock*.00007)%1;x=500+(x-500)/z;y=450+(y-450)/z}
 let streak=warp*.35+(cockpit?.025:0);ctx.moveTo(x,y);ctx.lineTo(x+r+(x-500)*streak,y+(y-450)*streak)
 });ctx.stroke();
}
function bridge(){
 const target=points.find(p=>p.i===selected);
 ctx.save();ctx.strokeStyle='#7dfaff';ctx.lineWidth=2;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(500,760);ctx.lineTo(target.x,target.y);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#070e21';ctx.beginPath();ctx.moveTo(0,600);ctx.lineTo(220,764);ctx.lineTo(780,764);ctx.lineTo(1000,600);ctx.lineTo(1000,900);ctx.lineTo(0,900);ctx.fill();ctx.stroke();
 ctx.fillStyle='#90ffff';ctx.font='bold 22px monospace';ctx.fillText('DESTINATION / '+listData[selected][1].toUpperCase(),500,818);
 ctx.font='18px monospace';ctx.fillText('←   PREVIOUS      ENTER   OPEN      NEXT   →',500,854);ctx.restore()
}
canvas.tabIndex=0;canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Enter'].includes(e.key)){e.preventDefault();if(e.key==='Enter')go(selected,true);else $s(e.key==='ArrowLeft'?'#prev':'#next').click()}};
$s('#cockpit').addEventListener('click',()=>requestAnimationFrame(()=>{canvas.focus({preventScroll:true});sync()}));

function paint(now){
 const mars=theme.value==='Mars',hole=theme.value==='Black Hole',mono=theme.value==='AMOLED',tone=mars?'#ff9b6a':hole?'#ffa853':mono?'#f5f5f5':'#89edff';
 ctx.clearRect(0,0,1000,900);
 backdrop(hole,mono,now);
 if(!motionOff){const m=(clock%8100)/1400;if(m<1){let x=950-m*930,y=36+350*m;const trail=ctx.createLinearGradient(x,y,x+125,y-48);trail.addColorStop(0,'#fff');trail.addColorStop(1,'#fff0');ctx.strokeStyle=trail;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+125,y-48);ctx.stroke()}}
 ctx.save();ctx.translate(500,450);ctx.rotate(-.28);
 for(const r of [237,428]){ctx.strokeStyle=tone+'55';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,r,r*.83,0,0,Math.PI*2);ctx.stroke()}
 const glow=ctx.createRadialGradient(0,0,40,0,0,195);glow.addColorStop(0,hole?'#ff902b':mono?'#666':'#ffac54');glow.addColorStop(1,'#ff663300');circle(0,0,195,glow);
 const sun=ctx.createRadialGradient(-18,-22,2,0,0,84);sun.addColorStop(0,'#fffde0');sun.addColorStop(.7,mono?'#eee':'#ffce63');sun.addColorStop(1,mono?'#888':'#ff7730');circle(0,0,82,hole?'#000':sun);
 if(hole){ctx.strokeStyle='#ffe8b9';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,0,161,19,0,0,7);ctx.stroke()}
 ctx.restore();
 points=ranking.map((i,k)=>{
 const outer=k>=6,r=outer?428:237,a=(outer?(k-6)/10:k/6)*Math.PI*2+clock*Math.PI*2/(outer?205000:160000)-1.32;
 const dx=r*Math.cos(a),dy=.83*r*Math.sin(a),x=500+dx*.961+dy*.276,y=450+dy*.961-dx*.276;
 const size=24+(i*7)%14,h=mono?200:mars?10+(i*9)%45:hues[i],sat=mono?0:76;
 const tile=planet(i,h,mono);
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-450,x-500)-.55);
 if(quality!=='Low'){ctx.shadowBlur=quality==='Ultra'?19:10;ctx.shadowColor='hsl('+h+','+sat+'%,63%)'}
 ctx.drawImage(tile,-size,-size,size*2,size*2);ctx.restore();ctx.lineWidth=3;ctx.strokeStyle='hsla('+h+','+sat+'%,81%,.85)';
 if(i%3===0){ctx.beginPath();ctx.ellipse(x,y,size*1.58,size*.28,-.41,0,Math.PI*2);ctx.stroke()}
 if(i===selected){ctx.strokeStyle=tone;ctx.beginPath();ctx.arc(x,y,size+10,0,7);ctx.stroke()}
 ctx.font='bold 20px Arial';ctx.textAlign='center';ctx.fillStyle=i===selected?tone:'#eeeeff';ctx.fillText(listData[i][1],Math.min(900,Math.max(100,x)),y+size+32,176);
 return {x,y,i}
 });
 if(canvas.parentNode.classList.contains("cockpit"))bridge();
 if(flight){
 let u=Math.min(1,(now-flight.start)/flight.ms),p=flight.from,q=points.find(v=>v.i===selected),dx=q.x-p.x,dy=q.y-p.y;
 ctx.save();ctx.translate(p.x+dx*u,p.y+dy*u-64*Math.sin(Math.PI*u));ctx.rotate(Math.atan2(dy-201*Math.cos(Math.PI*u),dx));
 ctx.fillStyle=tone;ctx.beginPath();ctx.moveTo(-9,-6);ctx.lineTo(-45,0);ctx.lineTo(-9,6);ctx.fill();
 ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(25,0);ctx.lineTo(-18,-14);ctx.lineTo(-10,0);ctx.lineTo(-18,14);ctx.fill();circle(5,0,5,'#5555ef');ctx.restore();
 if(u===1){const open=flight.open;flight=null;if(open)zoom(q)}
 }
}
function zoom(q){
 const url=listData[q.i][0]+'.html';
 if(motionOff||!canvas.animate){location.href=url;return}
 canvas.style.transformOrigin=q.x/10+'% '+q.y/9+'%';
 canvas.animate([{transform:'scale(1)'},{transform:'scale(4)',opacity:.15}],{duration:480,easing:'ease-in'}).finished.then(()=>location.href=url)
}
function frame(t){if(t-last>=(quality==='Low'?48:quality==='Ultra'?15:31)){if(!paused)clock+=Math.min(70,t-last);last=t;paint(t)}if(!paused||flight)raf=requestAnimationFrame(frame)}
function sync(){cancelAnimationFrame(raf);last=performance.now();$s('#motion').textContent=paused?'Play':'Pause';paint(last);if(visible&&!document.hidden&&(!paused||flight))raf=requestAnimationFrame(frame)}
render=()=>{
 $s('#focus').innerHTML=summary(selected);$s('#focus').append(commitLink(selected));
 $s('#number').textContent=String(ranking.indexOf(selected)+1).padStart(2,'0')+' / 16';
 $s('#focus h3 a').onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();go(selected,true)}};sync()
};
function go(i,open=false){
 const start=points.find(p=>p.i===selected);paused=touched=true;selected=i;
 if(!motionOff)flight={start:performance.now(),from:start.i===i?{x:500,y:450}:start,ms:open?550:850,open};
 render();if(open&&motionOff)zoom({i})
}
$s('#motion').onclick=()=>{paused=!paused;sync()};
$s('#prev').onclick=()=>go(ranking[(ranking.indexOf(selected)+15)%16]);
$s('#next').onclick=()=>go(ranking[(ranking.indexOf(selected)+1)%16]);
const hint=$s('#planetHint');
canvas.addEventListener('pointermove',e=>{if(drag||e.pointerType==='touch')return;let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1000/b.width,y=(e.clientY-b.top)*900/b.height;const p=points.find(p=>Math.hypot(x-p.x,y-p.y)<55);hint.textContent=p?listData[p.i][1]+' · '+listData[p.i][3]:'';if(theme.value==='Black Hole'&&!motionOff){lens.x=x;lens.y=y;if(paused&&!flight)paint(performance.now())}});
canvas.onpointerleave=()=>{hint.textContent='';lens.x=500;lens.y=450};
canvas.onpointerdown=e=>{drag=[e.clientX,clock];canvas.setPointerCapture(e.pointerId);paused=true;sync()};
canvas.onpointermove=e=>{if(drag){clock=(drag[1]+(e.clientX-drag[0])*120+6560000)%6560000;paint(performance.now())}};
canvas.onpointerup=e=>{if(drag&&Math.abs(e.clientX-drag[0])<7){let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1000/b.width,y=(e.clientY-b.top)*900/b.height;const p=points.find(p=>Math.hypot(x-p.x,y-p.y)<55);if(p)go(p.i,true)}drag=null};
canvas.onlostpointercapture=()=>drag=null;
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
document.addEventListener('visibilitychange',sync);render();
const speech=window.SpeechRecognition||window.webkitSpeechRecognition,voice=$s('#voice'),status=$s('#heard');
const norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');
function command(s){
 const name=norm(s.replace(/^(open|show|launch)\s+/i,'')),i=listData.findIndex(d=>[norm(d[0]),norm(d[1])].includes(name));
 const routes={resume:'recruiter',skills:'skills',contact:'card',projects:'projects',dashboard:'dashboard',assistant:'assistant',timeline:'experience',recommendations:'discover'};
 if(Object.hasOwn(routes,name))location.href=routes[name]+'.html';else if(i>=0)go(i,true);else status.textContent='Try “Open BharatBox” or type a project name.'
}
$s('#command').onsubmit=e=>{e.preventDefault();command(e.target.elements[0].value)};
voice.onclick=()=>{if(!speech){status.textContent='Voice unavailable here. Type a project name instead.';return}
 const rec=new speech();rec.lang='en-IN';rec.onresult=e=>{status.textContent=e.results[0][0].transcript;command(status.textContent)};
 rec.onerror=()=>status.textContent='Voice unavailable. Try typing a name.';rec.onend=()=>voice.disabled=false;
 try{rec.start();voice.disabled=true;status.textContent='Listening…'}catch{voice.disabled=false;status.textContent='Use the text field.'}
};
})();
if(document.querySelector('#earth')){
const places={"AD":[42,1],"AE":[25,55],"AF":[34,69],"AG":[17,-61],"AI":[18,-63],"AL":[41,19],"AM":[40,44],"AO":[-8,13],"AQ":[-77,166],"AR":[-34,-58],"AS":[-14,-170],"AT":[48,16],"AU":[-31,159],"AW":[12,-69],"AX":[60,19],"AZ":[40,49],"BA":[43,18],"BB":[13,-59],"BD":[23,90],"BE":[50,4],"BF":[12,-1],"BG":[42,23],"BH":[26,50],"BI":[-3,29],"BJ":[6,2],"BL":[17,-62],"BM":[32,-64],"BN":[4,114],"BO":[-16,-68],"BQ":[12,-68],"BR":[-3,-32],"BS":[25,-77],"BT":[27,89],"BW":[-24,25],"BY":[53,27],"BZ":[17,-88],"CA":[47,-52],"CC":[-12,96],"CD":[-4,15],"CF":[4,18],"CG":[-4,15],"CH":[47,8],"CI":[5,-4],"CK":[-21,-159],"CL":[-33,-70],"CM":[4,9],"CN":[31,121],"CO":[4,-74],"CR":[9,-84],"CU":[23,-82],"CV":[14,-23],"CW":[12,-69],"CX":[-10,105],"CY":[35,33],"CZ":[50,14],"DE":[52,13],"DJ":[11,43],"DK":[55,12],"DM":[15,-61],"DO":[18,-69],"DZ":[36,3],"EC":[-2,-79],"EE":[59,24],"EG":[30,31],"EH":[27,-13],"ER":[15,38],"ES":[40,-3],"ET":[9,38],"FI":[60,24],"FJ":[-18,178],"FK":[-51,-57],"FM":[7,151],"FO":[62,-6],"FR":[48,2],"GA":[0,9],"GB":[51,0],"GD":[12,-61],"GE":[41,44],"GF":[4,-52],"GG":[49,-2],"GH":[5,0],"GI":[36,-5],"GL":[64,-51],"GM":[13,-16],"GN":[9,-13],"GP":[16,-61],"GQ":[3,8],"GR":[37,23],"GS":[-54,-36],"GT":[14,-90],"GU":[13,144],"GW":[11,-15],"GY":[6,-58],"HK":[22,114],"HN":[14,-87],"HR":[45,15],"HT":[18,-72],"HU":[47,19],"ID":[-6,106],"IE":[53,-6],"IL":[31,35],"IM":[54,-4],"IN":[22,88],"IO":[-7,72],"IQ":[33,44],"IR":[35,51],"IS":[64,-21],"IT":[41,12],"JE":[49,-2],"JM":[17,-76],"JO":[31,35],"JP":[35,139],"KE":[-1,36],"KG":[42,74],"KH":[11,104],"KI":[1,173],"KM":[-11,43],"KN":[17,-62],"KP":[39,125],"KR":[37,126],"KW":[29,47],"KY":[19,-81],"KZ":[43,76],"LA":[17,102],"LB":[33,35],"LC":[14,-61],"LI":[47,9],"LK":[6,79],"LR":[6,-10],"LS":[-29,27],"LT":[54,25],"LU":[49,6],"LV":[56,24],"LY":[32,13],"MA":[33,-7],"MC":[43,7],"MD":[47,28],"ME":[42,19],"MF":[18,-63],"MG":[-18,47],"MH":[7,171],"MK":[41,21],"ML":[12,-8],"MM":[16,96],"MN":[47,106],"MO":[22,113],"MP":[15,145],"MQ":[14,-61],"MR":[18,-15],"MS":[16,-62],"MT":[35,14],"MU":[-20,57],"MV":[4,73],"MW":[-15,35],"MX":[19,-99],"MY":[3,101],"MZ":[-25,32],"NA":[-22,17],"NC":[-22,166],"NE":[13,2],"NF":[-29,167],"NG":[6,3],"NI":[12,-86],"NL":[52,4],"NO":[59,10],"NP":[27,85],"NR":[0,166],"NU":[-19,-169],"NZ":[-36,174],"OM":[23,58],"PA":[8,-79],"PE":[-12,-77],"PF":[-17,-149],"PG":[-9,147],"PH":[14,120],"PK":[24,67],"PL":[52,21],"PM":[47,-56],"PN":[-25,-130],"PR":[18,-66],"PS":[31,34],"PT":[38,-9],"PW":[7,134],"PY":[-25,-57],"QA":[25,51],"RE":[-20,55],"RO":[44,26],"RS":[44,20],"RU":[54,20],"UA":[44,34],"RW":[-1,30],"SA":[24,46],"SB":[-9,160],"SC":[-4,55],"SD":[15,32],"SE":[59,18],"SG":[1,103],"SH":[-15,-5],"SI":[46,14],"SJ":[78,16],"SK":[48,17],"SL":[8,-13],"SM":[43,12],"SN":[14,-17],"SO":[2,45],"SR":[5,-55],"SS":[4,31],"ST":[0,6],"SV":[13,-89],"SX":[18,-63],"SY":[33,36],"SZ":[-26,31],"TC":[21,-71],"TD":[12,15],"TF":[-49,70],"TG":[6,1],"TH":[13,100],"TJ":[38,68],"TK":[-9,-171],"TL":[-8,125],"TM":[37,58],"TN":[36,10],"TO":[-21,-175],"TR":[41,28],"TT":[10,-61],"TV":[-8,179],"TW":[25,121],"TZ":[-6,39],"UG":[0,32],"UM":[28,-177],"US":[40,-74],"UY":[-34,-56],"UZ":[39,66],"VA":[41,12],"VC":[13,-61],"VE":[10,-66],"VG":[18,-64],"VI":[18,-64],"VN":[10,106],"VU":[-17,168],"WF":[-13,-176],"WS":[-13,-171],"YE":[12,45],"YT":[-12,45],"ZA":[-26,28],"ZM":[-15,28],"ZW":[-17,31]}, canvas=document.querySelector('#earth'),ctx=canvas.getContext('2d'),names=new Intl.DisplayNames(['en'],{type:'region'}),picker=document.querySelector('#country'),pins=new Set(),report=document.querySelector('#locations');
let center=0;
const label=id=>names.of(id);
Object.keys(places).sort((a,b)=>label(a).localeCompare(label(b))).forEach(id=>picker.add(new Option(label(id),id)));
function drawEarth(){
 ctx.clearRect(0,0,800,800);
 const fill=ctx.createRadialGradient(290,200,10,400,400,365);fill.addColorStop(0,'#24578b');fill.addColorStop(1,'#060920');ctx.fillStyle=fill;ctx.beginPath();ctx.arc(400,400,365,0,7);ctx.fill();
 function point(lat,lon,r,col){
 const a=(lon-center)*Math.PI/180,b=lat*Math.PI/180;if(Math.cos(a)<0)return;
 ctx.fillStyle=col;ctx.beginPath();ctx.arc(400+360*Math.sin(a)*Math.cos(b),400-360*Math.sin(b),r,0,7);ctx.fill()
 }
 for(let a=-90;a<=90;a+=5)for(let b=-180;b<180;b+=5)point(a,b,1.6,'#65bbdd77');
 Object.values(places).forEach(p=>point(...p,3,'#79adbf'));
 pins.forEach(id=>point(...places[id],9,'#beff61'));
 if(picker.value)point(...places[picker.value],12,'#ffb662')
}
picker.onchange=()=>{
 const id=picker.value,post=document.querySelector('#post');post.hidden=!id;
 if(id){center=places[id][1];post.href='https://github.com/itspsr/itspsr.github.io/issues/new?title='+encodeURIComponent('[Portfolio visit] '+id)+'&body='+encodeURIComponent('I choose to share my country publicly on the portfolio globe.')}
 drawEarth()
};
document.querySelector('#west').onclick=()=>{center-=45;drawEarth()};
document.querySelector('#east').onclick=()=>{center+=45;drawEarth()};
drawEarth();
github('repos/itspsr/itspsr.github.io/issues?state=open&per_page=100').then(rows=>{
 rows.forEach(r=>{let code=r.title.match(/^\[Portfolio visit\] ([A-Z]{2})$/)?.[1];if(!r.pull_request&&places[code])pins.add(code)});
 report.textContent=pins.size?'Public check-ins · '+[...pins].map(label).join(', '):'No public check-ins yet.';drawEarth()
}).catch(()=>report.textContent='Public check-ins unavailable. You can still preview a country.')
}