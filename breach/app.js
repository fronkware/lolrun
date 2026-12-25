'use strict';
const C=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob([...window.HV].reverse().join('')),c=>c.charCodeAt(0))));
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),modal=$('#modal');
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='breach26';
let S=Object.assign({stage:0,q:0,done:{},hints:{},people:C.people,t0:0,t1:0,voices:0},load());
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}}
let LAB=null;
function save(){if(LAB)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch{}};
const go=n=>{S.stage=n;save();render();scrollTo(0,0)};
const DK='huntvault26d',scr=s=>[...btoa(s)].reverse().join(''),unscr=s=>atob([...s].reverse().join(''));
let drops=null;try{const m=location.hash.match(/d=([^&]+)/);drops=m?JSON.parse(unscr(decodeURIComponent(m[1]))):JSON.parse(localStorage.getItem(DK));if(m)localStorage.setItem(DK,JSON.stringify(drops))}catch{}
if(!Array.isArray(drops))drops=[];
const allDrops=()=>drops.filter(Boolean);
const wav=f=>{const R=22050,n=R*.13|0,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++){const t=i/R,e=Math.min(1,i/80,(n-i)/600);b.setInt16(44+i*2,Math.max(-1,Math.min(1,1.6*Math.sin(6.2832*f*t)))*e*30000,true)}return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const bp={};let bn=0;function beep(f){const P=bp[f]=bp[f]||Array.from({length:4},()=>{const a=new Audio(wav(f));a.preload='auto';return a});const a=P[bn++%4];try{a.currentTime=0}catch{}return a.play()}
let photo=null;try{photo=localStorage.getItem(KEY+'p')}catch{}
$('#case').textContent=C.case;

/* ---------- shared bits ---------- */
function form(sel,fn){$(sel).addEventListener('submit',e=>{e.preventDefault();fn($(sel+' input').value)})}
function say(t,ok){const m=$('.msg');if(!m)return;m.textContent=t;m.className='msg'+(ok?' ok':' shake');if(!ok)buzz(80);setTimeout(()=>m.classList.remove('shake'),400)}
function hintBox(key,list){
  const n=S.hints[key]||0;list=list||[];
  if(!list.length)return'';
  return`<div class="hint">${list.slice(0,n).map(h=>`<div class="note"><b>Support says:</b> ${esc(h)}</div>`).join('')}
  ${n<list.length?`<button class="btn alt" data-hint="${key}">${n?'Ask support again':'Ask support for a hint'}</button>`:''}</div>`}
let hintAt=0;
document.addEventListener('click',e=>{const b=e.target.closest('[data-hint]');if(!b)return;
  const w=Math.ceil((hintAt+45e3-Date.now())/1e3);
  if(w>0){b.textContent=`You are caller number ${w} in the queue`;return}
  hintAt=Date.now();S.hints[b.dataset.hint]=(S.hints[b.dataset.hint]||0)+1;save();render()});

/* ---------- stages ---------- */
const kids=C.kids.join(' and ');
const SIG='<p style="margin-top:18px">Sincerely,<br><b>G.P.T.</b><br><span class="small">Account Administrator</span></p>';
const V=[
()=>{app.innerHTML=`<h1>Notice of data breach</h1><p class="small">Bureau of Records, Evidence and Clue Handling (BREACH)<br>December 25, 2026. Case ${esc(C.case)}.<br>This notice contains the minimum information required by law.</p>
<p>Dear ${esc(kids)},</p>
<h2>What happened</h2><p>On or about December 25, 2026, an unauthorized person got into your scavenger hunt records. Our lawyers told us to inform you that our security team was just a brick holding down your paperwork. Sadly, the brick was compromised and the files were breached.</p>
<h2>What information was involved</h2><ul style="margin:0 0 14px;padding-left:22px">${C.records.map(r=>`<li>${esc(r.t)}</li>`).join('')}</ul>
<h2>What we are doing</h2><p>The minimum. This year's hunt remains cancelled due to funding cuts.</p>
<h2>What you can do</h2><p>You may sign in to review your records. Your username is on a card. We are required to tell you where it is, but not clearly:</p><div class="note" style="font-size:20px">${esc(C.usernameClue)}</div>
<form id="f"><label for="u">Username</label><input id="u" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="btn">Review my records</button></form><p class="msg" role="status"></p>${hintBox(0,C.hints[0])}
<h2>For more information</h2><p>We would prefer that you didn't.</p>${SIG}`;
form('#f',v=>{if(norm(v)===norm(C.username)){if(!S.t0)S.t0=Date.now();go(1)}else say("We don't have that username. We are not required to help.")})},
()=>{const q=C.questions[S.q];if(!q)return go(2);
if(q.box){app.innerHTML=`<h1>Verify your identity</h1><p>Check ${S.q+1} of ${C.questions.length}. ${esc(q.q)}</p><button id="hu" class="human" role="checkbox" aria-checked="false"><i></i><span>I am human</span></button><p class="msg" role="status"></p>`;$('#hu').onclick=()=>{const b=$('#hu');if(b.dataset.on)return;b.dataset.on=1;b.classList.add('spin');$('span',b).textContent='Checking...';setTimeout(()=>{if(!b.isConnected)return;b.classList.replace('spin','yes');b.setAttribute('aria-checked','true');$('span',b).textContent='You seem human enough';buzz(60);setTimeout(()=>{if(b.isConnected){S.q++;save();go(2)}},1300)},2200)};return}
app.innerHTML=`<h1>Verify your identity</h1><p>The intruder skipped this step. You can't. Please complete ${C.questions.length} security checks.</p>
<form id="f"><label for="u">Check ${S.q+1} of ${C.questions.length}</label><p style="font-size:20px">${esc(q.q)}</p><input id="u" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="btn">Answer</button></form><p class="msg" role="status"></p>${hintBox('q'+S.q,[q.hint])}`;
form('#f',v=>{if(q.exact?q.exact.includes(norm(v)):q.accept.some(a=>norm(v).includes(norm(a)))){S.q++;buzz(40);save();render()}else say("That doesn't match our records.")})},
()=>{const bar=(l,i)=>{const n=[5,8,3,7,4,9,6,2][i%8],b='█';return b.repeat(n)+l+b.repeat(12-n)};
app.innerHTML=`<h1>Your exposed records</h1><p>These ${C.records.length} records were copied. We hid the sensitive parts for your protection, using the free trial of our redaction software.</p>
${C.records.map((r,i)=>`<div class="note"><b>${esc(r.t)}</b><p style="margin:4px 0 8px">${esc(r.c)}</p><pre style="margin:0 0 6px;font-size:16px">${bar(r.l,i)}</pre><span class="small">Copied at ${r.at} AM</span></div>`).join('')}
<h2>Found something?</h2><p>We think the intruder left a message in here. If you can read it, we're required to accept it.</p>
<form id="f"><label for="u">Hidden message</label><input id="u" autocomplete="off"><button class="btn">Report it</button></form><p class="msg" role="status"></p>${hintBox(2,C.hints[2])}${SIG}`;
form('#f',v=>{if(norm(v)===C.spell){buzz([60,60,300]);go(3)}else say("That isn't it. The notice period is still running.")})},
()=>{const t=S.off?C.intruder2:C.intruder1,L=t.split('\n');
app.innerHTML=`<h1>${esc(L[0])}</h1><pre>${esc(L.slice(1).join('\n').trim())}\n\n  THE INTRUDER</pre>${S.off?`<form id="f"><label for="u">Word on the note</label><input id="u" autocomplete="off"><button class="btn">Submit</button></form>`:`<p class="small">Status: ${navigator.onLine?'connected':'disconnected'}</p>`}<p class="msg" role="status"></p>${hintBox(3,C.hints[3])}`;
if(S.off)form('#f',v=>norm(v)===norm(C.noteWord)?go(4):say('WRONG WORD. KEEP LOOKING.'));else if(!navigator.onLine)wentOff()},
()=>{const n=Object.keys(S.done).length;if(!S.done.CAMERA)setTimeout(()=>loadFaces().catch(()=>{}),1500);
app.innerHTML=`<h1>Request for evidence</h1>${n===0||!navigator.onLine?`<div class="note" style="border:2px solid var(--brick)"><b>Turn Wi-Fi back on now.</b><br>Airplane mode off, Wi-Fi on. The checks below need it.<br><span class="small">This phone is ${navigator.onLine?'online. You are all set.':'still offline.'}</span></div>`:''}<p>You have the right to see the evidence. We have the right to make it difficult. Please pass five human checks. Each one releases one fact about the intruder and one vault digit.</p><p>Do them in any order. We'll keep the results here.</p>
${CH.map(c=>`<button class="task ${S.done[c.id]?'done':''}" data-c="${c.id}"><b>${c.n}</b><small>${S.done[c.id]?esc(C.evidence[c.id]):c.d}</small><em>${c.id}${S.done[c.id]?`<strong>${C.digits[c.id]}</strong>`:''}</em></button>`).join('')}
${n===5?'<button class="btn" id="n">Name the intruder</button>':`<p class="small">${n} of 5 complete</p>`}${SIG}`;
app.onclick=e=>{const b=e.target.closest('[data-c]');if(b&&!S.done[b.dataset.c])open(b.dataset.c);if(e.target.id==='n')go(5)}},
()=>{app.innerHTML=`<h1>Who broke into your records?</h1>${CH.map(c=>`<div class="note">${esc(C.evidence[c.id])}</div>`).join('')}
<h2>Accuse somebody</h2>${C.suspects.map(s=>`<button class="btn alt" data-s="${esc(s)}">${esc(s)}</button>`).join('')}<p class="msg" role="status"></p><p class="small">Suspect list reviewed and approved by G.P.T., Account Administrator.</p>${hintBox(5,C.hints[5])}`;
app.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=b.dataset.s;if(s===C.culprit){buzz(200);go(6)}else{say(C.alibis[s]||'Solid alibi. Cleared.');b.disabled=true;$('.msg').scrollIntoView({block:'center'})}}},
()=>{if(!S.ben){app.innerHTML=`<h1>${esc(C.culprit)} has been detained</h1><p>${esc(C.arrest)}</p><form id="f"><label for="u">Password from ${esc(C.culprit)}</label><input id="u" autocomplete="off"><button class="btn">Submit statement</button></form><p class="msg" role="status"></p>`;form('#f',v=>{if(norm(v)===norm(C.culpritWord)){S.ben=1;buzz(200);save();render();scrollTo(0,0)}else say('That is not what he told us.')});return}
app.innerHTML=`<h1>${esc(C.culprit)} has confessed</h1><p>${esc(C.culprit)} wasn't working alone. Somebody gave the orders.</p>
<form id="f"><label for="u">Who was really behind it?</label><input id="u" autocomplete="off"><button class="btn">Accuse</button></form><p class="msg" role="status"></p>${hintBox(6,C.hints[6])}`;
form('#f',v=>{const x=norm(v);if(C.mastermindAliases.some(a=>x.includes(norm(a)))){buzz([80,60,80,60,400]);go(7)}else if(x===norm(C.culprit))say('He says he was only following orders. Whose?');else if(x==='gpt'||x.includes('administrator'))say('Yes. But who is that, really?');else say(C.gptWrong)})},
()=>{if(S.code)return door();app.innerHTML=`<h1>${esc(C.reveal)}</h1><p>${esc(C.gptRight)}</p><p>${esc(C.vaultIntro)}</p>
<div class="digits">${CH.map(c=>`<div>${c.id}<b>${C.digits[c.id]}</b></div>`).join('')}</div>
<form id="f"><div class="slots">${[0,1,2,3,4].map(i=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" autocomplete="off">`).join('')}</div><button class="btn">Unlock the vault</button></form><p class="msg" role="status"></p>${hintBox(7,C.hints[7])}`;
const I=[...app.querySelectorAll('.slots input')];I.forEach((x,i)=>{x.oninput=()=>{x.value=x.value.replace(/\D/g,'').slice(-1);if(x.value&&I[i+1])I[i+1].focus()};x.onkeydown=e=>{if(e.key==='Backspace'&&!x.value&&i)I[i-1].focus()}});
form('#f',()=>{if(I.map(x=>x.value).join('')===C.order.map(o=>C.digits[o]).join('')){S.code=1;buzz(200);save();render();scrollTo(0,0)}else{say('The vault stays shut. Check the order.');I.forEach(x=>x.value='');I[0].focus()}})},
()=>{const m=S.t0&&S.t1?Math.max(1,Math.round((S.t1-S.t0)/6e4)):0;
app.innerHTML=`<h1>The vault is open</h1><p>It contains directions to your prize:</p><p style="font-size:25px;line-height:1.3;font-weight:650;white-space:pre-line">${esc(C.prizeRiddle)}</p>
${S.fin?`<h2 id="end" style="font-size:30px">Case ${esc(C.case)} closed</h2>${C.final.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}${m?`<p class="small">Solved by ${esc(kids)} in ${m} minutes.</p>`:''}
${photo?`<img class="shot" src="${photo}" alt="Your family photo"><a class="btn" style="display:block;text-align:center;text-decoration:none" href="${photo}" download="suspects-2026.jpg">Save the suspect lineup</a>`:''}`
:`${hintBox(8,C.hints[8])}<h2>Close the case</h2><p>There's a code in with your prize. Case ${esc(C.case)} stays open until you enter it.</p><form id="f"><label for="u">Code</label><input id="u" autocomplete="off"><button class="btn">Close the case</button></form><p class="msg" role="status"></p>`}`;
if(!S.fin)form('#f',v=>{if(norm(v)===norm(C.boxWord)){S.fin=1;S.t1=Date.now();save();render();bricks();$('#end').scrollIntoView({block:'start'})}else say('Not the right code. Did you find the prize?')})}
];
function render(){if(LAB)return lab();app.onclick=null;document.body.classList.toggle('bad',S.stage===3);V[S.stage]()}
function wentOff(){if(LAB||S.stage!==3||S.off)return;S.off=1;save();buzz([200,80,200]);render()}
addEventListener('offline',wentOff);for(const e of['online','offline'])addEventListener(e,()=>{if(!LAB&&S.stage===4&&modal.hidden)render()});
function door(){app.innerHTML=`<h1>The door is heavy</h1><p>It takes <b>${C.fingers} fingers</b>, all held on the door together for three seconds. Try four people with two fingers each. At least two of them must be criminals.</p><div id="door"><b>0</b><span>of ${C.fingers} fingers</span></div><button class="btn alt" id="force" hidden>Force the door</button>`;
  const d=$('#door');let n=0,t=0,open=false;const done=()=>{if(open)return;open=true;clearInterval(k);if(S.stage!==7)return;go(8);bricks()};
  const f=e=>{e.preventDefault();n=e.targetTouches.length;d.firstChild.textContent=n;if(n<C.fingers)t=0};for(const x of['touchstart','touchmove','touchend','touchcancel'])d.addEventListener(x,f,{passive:false});d.oncontextmenu=e=>e.preventDefault();
  const k=setInterval(()=>{if(!d.isConnected)return clearInterval(k);if(n>=C.fingers){t+=.1;d.lastChild.textContent=t<3?`hold it... ${Math.ceil(3-t)}`:'';buzz(30);if(t>=3)done()}else d.lastChild.textContent=`of ${C.fingers} fingers`},100);
  setTimeout(()=>{const b=$('#force');if(b){b.hidden=false;b.onclick=done}},30000)}
function bricks(){const d=document.createElement('div');d.id='drop';for(let i=0;i<46;i++)d.innerHTML+=`<i style="left:${Math.random()*96}%;background:${['#B23A26','#1D4D39','#D49A1F'][i%3]};--r:${Math.random()*500-250}deg;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*2.2}s"></i>`;document.body.append(d);setTimeout(()=>d.remove(),7500);buzz([100,60,100,60,500])}

/* ---------- challenge shell ---------- */
let stop=[],lock=null;
function shut(){stop.splice(0).forEach(f=>{try{f()}catch{}});modal.hidden=true;modal.innerHTML='';try{lock&&lock.release()}catch{}lock=null}
function open(id){const c=CH.find(c=>c.id===id);modal.hidden=false;modal.scrollTop=0;modal.innerHTML=`<div><button class="x">Close</button><h1>${c.n}</h1><section></section></div>`;$('.x',modal).onclick=()=>{shut();render()};
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>lock=l).catch(()=>{})}catch{}
  c.run($('section',modal),()=>win(id))}
function win(id){if(!LAB){if(S.done[id])return;S.done[id]=1;save()}buzz([60,40,200]);stop.splice(0).forEach(f=>{try{f()}catch{}});
  $('section',modal).innerHTML=`<p>Human check passed. Your ${id} digit is</p><div class="num">${C.digits[id]}</div>${id==='CAMERA'&&photo?`<img class="shot" src="${photo}" alt="Your family photo">`:''}<div class="note">${esc(C.evidence[id])}</div><button class="btn">${LAB?'Back to the sensor lab':'Back to the checks'}</button>`;
  $('section .btn',modal).onclick=()=>{shut();render()};modal.scrollTop=0}
const loop=f=>{let on=true,l=performance.now();const t=n=>{if(!on)return;f(Math.min(.05,(n-l)/1e3),n);l=n;requestAnimationFrame(t)};requestAnimationFrame(t);const off=()=>on=false;stop.push(off);return off};
const listen=(ev,f)=>{addEventListener(ev,f);stop.push(()=>removeEventListener(ev,f))};
const why=(el,e)=>{el.innerHTML=`<p><b>This phone said no.</b> ${esc(e&&e.name==='NotAllowedError'?'Tap the icon left of the web address, allow the camera, microphone and location, then try again.':'Open this page in Chrome, not inside an email app, and try again.')}</p><button class="btn">Try again</button>`;$('.btn',el).onclick=()=>{const id=CH.find(c=>c.n===$('h1',modal).textContent).id;shut();open(id)}};

/* ---------- maze ---------- */
const MW=6,MH=8;
function maze(){let s=C.mazeSeed||12;const R=()=>(s=(s*16807)%2147483647)/2147483647,seen=new Set([0]),st=[0],openW=new Set();
  while(st.length){const c=st[st.length-1],x=c%MW,y=c/MW|0,n=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&b>=0&&a<MW&&b<MH&&!seen.has(b*MW+a));
    if(!n.length){st.pop();continue}const[a,b]=n[R()*n.length|0],d=b*MW+a;openW.add(Math.min(c,d)+'-'+Math.max(c,d));seen.add(d);st.push(d)}
  const W=[[0,0,MW,0],[0,MH,MW,MH],[0,0,0,MH],[MW,0,MW,MH]];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const c=y*MW+x;if(x<MW-1&&!openW.has(c+'-'+(c+1)))W.push([x+1,y,x+1,y+1]);if(y<MH-1&&!openW.has(c+'-'+(c+MW)))W.push([x,y+1,x+1,y+1])}
  return W}
function drawMaze(g,u,W,opt){g.fillStyle='#fff';g.fillRect(0,0,MW*u,MH*u);g.font=`600 ${u*.24}px D,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#A9B8B0';
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)g.fillText('ABCDEF'[x]+(y+1),(x+.5)*u,(y+.5)*u);
  g.fillStyle='#D49A1F';star(g,(MW-.5)*u,(MH-.5)*u,u*.36);
  g.lineCap='round';W.forEach((w,i)=>{const a=opt(i);if(a<=0)return;g.globalAlpha=a;g.strokeStyle=i<4?'#17251F':'#B23A26';g.lineWidth=u*.09;g.beginPath();g.moveTo(w[0]*u,w[1]*u);g.lineTo(w[2]*u,w[3]*u);g.stroke();g.globalAlpha=1})}
function star(g,x,y,r){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}
function xmas(g,x,y,r){g.fillStyle='#6B4226';g.fillRect(x-r*.16,y+r*.6,r*.32,r*.4);g.fillStyle='#1D4D39';for(let i=0;i<3;i++){const t=y-r+i*r*.48,w=r*(.45+i*.2);g.beginPath();g.moveTo(x,t);g.lineTo(x+w,t+r*.72);g.lineTo(x-w,t+r*.72);g.fill()}g.fillStyle='#D49A1F';star(g,x,y-r,r*.28)}
function sizeCanvas(cv){const u=100;cv.width=MW*u;cv.height=MH*u;return u}
function runTilt(el,ok){
  const link=location.href.split(/[?#]/)[0]+'?map=1';
  el.innerHTML=`<p>One of you is the <b>pilot</b> and tilts this phone to steer the tree to the star. The walls are invisible.</p><p>The other is the <b>navigator</b>. Scan this with the second phone to get the map, then call out directions. The pilot can't look at it.</p><div class="qr"></div><p class="small">Hold this phone flat and level when you press start.</p><button class="btn">Start flying</button>`;
  const q=document.createElement('script');q.src='qrcode.js';q.onload=()=>{const k=qrcode(0,'M');k.addData(link);k.make();const d=$('.qr',el);if(d)d.innerHTML=k.createSvgTag({cellSize:4,margin:8,scalable:true})};document.head.append(q);
  $('.btn',el).onclick=async()=>{
    try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)await DeviceOrientationEvent.requestPermission()}catch{}
    try{await modal.requestFullscreen();await screen.orientation.lock('portrait')}catch{}
    stop.push(()=>{try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch{}});
    el.innerHTML='<canvas class="maze"></canvas><p class="small" style="margin-top:10px">Ornaments lost: <b id="b">0</b></p><button class="btn alt">Recenter the tilt</button>';
    const cv=$('canvas',el),u=sizeCanvas(cv),g=cv.getContext('2d'),W=maze(),lit=W.map((_,i)=>i<4?1:0),r=.27;let x=.5,y=.5,vx=0,vy=0,b0=null,g0=0,tb=0,tg=0,hits=0,last=0,got=false;const K={};
    $('.btn',el).onclick=()=>{b0=null};
    listen('deviceorientation',e=>{if(e.beta==null)return;got=true;if(b0===null){b0=e.beta;g0=e.gamma}const dB=e.beta-b0,dG=e.gamma-g0,an=(screen.orientation&&screen.orientation.angle)||0;[tb,tg]=an===90?[-dG,dB]:an===270?[dG,-dB]:an===180?[-dB,-dG]:[dB,dG]});
    listen('keydown',e=>{K[e.key]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});listen('keyup',e=>K[e.key]=0);
    setTimeout(()=>{if(!got&&matchMedia('(pointer:coarse)').matches&&el.isConnected&&$('#b',el))$('.small',el).insertAdjacentHTML('beforeend','<br>No tilt sensor found. Open this page in Chrome.')},2500);
    const cl=v=>Math.max(-1,Math.min(1,v));
    loop((dt,now)=>{
      const ax=cl(tg/22)+(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),ay=cl(tb/22)+(K.ArrowDown?1:0)-(K.ArrowUp?1:0);
      for(let n=0;n<4;n++){const h=dt/4;vx+=(ax*9-vx*2.2)*h;vy+=(ay*9-vy*2.2)*h;x+=vx*h;y+=vy*h;
        W.forEach((w,i)=>{const px=Math.max(w[0],Math.min(w[2],x)),py=Math.max(w[1],Math.min(w[3],y));let dx=x-px,dy=y-py,d=Math.hypot(dx,dy);if(d>=r||d===0)return;dx/=d;dy/=d;x=px+dx*r;y=py+dy*r;const v=vx*dx+vy*dy;
          if(v<0){vx-=1.25*v*dx;vy-=1.25*v*dy;if(v<-.9&&now-last>250){last=now;if(i>3)$('#b',el).textContent=++hits;buzz(35)}}if(i>3)lit[i]=1})}
      for(let i=4;i<lit.length;i++)lit[i]=Math.max(0,lit[i]-dt*.9);
      drawMaze(g,u,W,i=>lit[i]);xmas(g,x*u,y*u,r*u);
      if(Math.hypot(x-MW+.5,y-MH+.5)<.36)ok()})}}

/* ---------- voices ---------- */
function runVoice(el,ok){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let fails=0;
  const draw=(note)=>{const i=S.voices;if(i>=C.voices.length)return ok();
    el.innerHTML=`<p>We need voice samples from ${C.voices.length} people. Find each one and get them to say <b>"Merry Christmas"</b> into the phone.</p>${C.voices.map((v,j)=>`<div class="note"><b>${esc(v)}</b><br><span class="small">${j<i?esc(C.voiceResults[v]||'Match: 7%. Cleared.'):j===i?'Up next':'Waiting'}</span></div>`).join('')}<button class="btn">Record ${esc(C.voices[i])}</button><p class="msg" role="status">${esc(note||'')}</p>${fails>1||!SR?'<button class="btn alt" id="w">We both heard them say it</button>':''}`;
    const accept=()=>{fails=0;S.voices++;save();buzz(60);draw()};
    if($('#w',el))$('#w',el).onclick=accept;
    $('.btn',el).onclick=()=>{if(!SR){fails=2;return draw("This browser can't listen. Chrome can.")}
      const r=new SR(),b=$('.btn',el);let hit=false,heard='',err='';r.lang='en-US';r.interimResults=true;r.maxAlternatives=5;b.disabled=true;b.textContent='Listening…';
      let over=false;const kill=setTimeout(()=>{try{r.stop()}catch{}setTimeout(()=>r.onend&&r.onend(),1500)},9000);stop.push(()=>{r.onend=null;try{r.abort()}catch{}});
      r.onresult=e=>{for(const res of e.results)for(const a of res){heard=heard&&!res.isFinal?heard:a.transcript;if(/\b(merry|mary|marry)\s+(christmas|x-?mas|chris)/i.test(a.transcript))hit=true}if(hit)try{r.stop()}catch{}};
      r.onerror=e=>err=e.error;
      r.onend=()=>{if(over)return;over=true;clearTimeout(kill);if(!el.isConnected||modal.hidden)return;if(hit)return accept();fails++;draw(err==='not-allowed'?'The microphone is blocked. Tap the icon left of the web address and allow it.':heard?`We heard "${heard}". Close, but no.`:"We didn't hear anything. Louder!")};
      try{r.start()}catch{r.onend()}}};
  draw()}

/* ---------- cameras ---------- */
async function camera(el,face){const v=$('video',el);const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1280},height:{ideal:960}},audio:false});
  stop.push(()=>s.getTracks().forEach(t=>t.stop()));v.srcObject=s;await v.play();return s}
function grab(v,max){const k=Math.min(1,max/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);return c}
let faceReady;function loadFaces(){return faceReady=faceReady||new Promise((res,rej)=>{const s=document.createElement('script');s.src='face-api.js';s.onload=()=>faceapi.nets.ssdMobilenetv1.loadFromUri('.').then(res,rej);s.onerror=rej;document.head.append(s)}).catch(e=>{faceReady=null;throw e})}
const countFaces=async c=>(await faceapi.detectAllFaces(c,new faceapi.SsdMobilenetv1Options({minConfidence:.38,maxResults:40}))).map(d=>d.box);
function runFaces(el,ok){let face='user';
  el.innerHTML=`<p>Get at least <b>${S.people} faces</b> in one photo. Prop the phone up and squeeze in. It counts you, then takes the picture by itself.</p><p class="small">The photo stays on this phone.</p><button class="btn">Open the camera</button>`;
  const start=async()=>{el.innerHTML=`<div class="cam"><video playsinline muted></video><canvas></canvas></div><div class="num" id="n">…</div><p id="t">Loading the face counter.</p><button class="btn alt">Swap to other camera</button>`;let live=true,busyFlip=false;stop.push(()=>live=false);
    try{const v=$('video',el);let s=await camera(el,face);
      $('.btn.alt',el).onclick=async()=>{if(busyFlip)return;busyFlip=true;s.getTracks().forEach(t=>t.stop());face=face==='user'?'environment':'user';try{s=await camera(el,face)}catch(e){why(el,e)}busyFlip=false};
      await loadFaces();let since=0,miss=0,t0=Date.now(),best=0;const snap=()=>{live=false;photo=grab(v,1100).toDataURL('image/jpeg',.72);try{localStorage.setItem(KEY+'p',photo)}catch{}ok()};const o=$('.cam canvas',el),g=o.getContext('2d');
      while(live&&el.isConnected){if(!v.videoWidth||busyFlip){await new Promise(r=>setTimeout(r,120));continue}
        const c=grab(v,960),B=await countFaces(c);if(!live)return;
        o.width=c.width;o.height=c.height;g.strokeStyle='#D49A1F';g.lineWidth=5;B.forEach(b=>g.strokeRect(b.x,b.y,b.width,b.height));
        $('#n',el).textContent=`${B.length} of ${S.people}`;
        if(B.length>=S.people){since=since||Date.now();const left=3-Math.floor((Date.now()-since)/1e3);$('#t',el).textContent=left>0?`Hold it. ${left}`:'Got it';
          miss=0;if(left<=0)return snap()}
        else if(since&&++miss<2){}else{since=0;$('#t',el).textContent=B.length?'More faces. Closer together, facing the camera.':'No humans detected.'}
        best=Math.max(best,B.length);if(best>1&&Date.now()-t0>6e4&&!$('#all',el)){$('.btn',el).insertAdjacentHTML('beforebegin','<button class="btn" id="all">Nobody else is coming. Take it.</button>');$('#all',el).onclick=snap}
        await new Promise(r=>setTimeout(r,90))}
    }catch(e){if(live)why(el,e)}};
  $('.btn',el).onclick=start}
/* ---------- GPS dead drops ---------- */
const dist=(a,b)=>{const k=Math.PI/180,x=(b[1]-a[1])*k*Math.cos((a[0]+b[0])/2*k),y=(b[0]-a[0])*k;return Math.hypot(x,y)*6371000};
function runDrops(el,ok){const drops=allDrops();S.drop=S.drop||0;
  const code=()=>{stop.splice(0).forEach(f=>{try{f()}catch{}});el.innerHTML=`<p>You should have three cards. Together they describe exactly one code.</p><form id="dc"><label for="dci">Code</label><input id="dci" inputmode="numeric" autocomplete="off"><button class="btn">Enter</button></form><p class="msg" role="status"></p><button class="btn alt">Back to the signals</button>`;
    form('#dc',v=>{if(norm(v)===norm(C.dropCode)){buzz(200);treeShot(el,ok)}else{const m=$('.msg',el);m.textContent='No. All three cards have to be true.';buzz(80)}});$('.btn.alt',el).onclick=()=>{S.drop=0;save();hunt()}};
  const hunt=()=>{if(S.drop>=drops.length)return code();
    el.innerHTML=`<h2>Signal ${S.drop+1} of ${drops.length}</h2><div id="cp" hidden><svg viewBox="-60 -60 120 120" width="170" height="170" role="img" aria-label="Direction of the signal"><circle r="56" fill="#fff" stroke="#17251F" stroke-width="3"/><g id="ar"><path d="M0-46L24 30L0 14L-24 30Z" fill="#B23A26"/></g></svg><p class="small" id="ct">Hold the phone flat. The arrow points to the signal.</p></div><div class="num" id="n">…</div><p id="t">Looking for satellites. Stand under open sky.</p><div class="meter"><i></i></div><p class="small" id="m"></p><button class="btn" id="f" hidden>We found the card</button><button class="btn alt" id="all">We have all three cards</button>`;
    $('#all',el).onclick=code;$('#f',el).onclick=()=>{stop.splice(0).forEach(f=>{try{f()}catch{}});S.drop++;save();hunt()};
    let d=null,sm=null,ref=null,t0=Date.now(),near=false,brg=null,hx=null,hy=0;
    const point=e=>{let h=e.webkitCompassHeading;if(h==null){if(!e.absolute||e.alpha==null)return;h=360-e.alpha}h=(h-13)*Math.PI/180;/* magnetic to true north in Connecticut */
      if(hx===null){hx=Math.cos(h);hy=Math.sin(h)}else{hx+=(Math.cos(h)-hx)*.15;hy+=(Math.sin(h)-hy)*.15}
      const B=$('#cp',el);if(!B||brg===null)return;const close=sm!==null&&sm<9;B.hidden=near;$('#ar',el).style.opacity=close?.15:1;$('#ct',el).textContent=close?'Too close for the compass. Follow the beeps.':'Hold the phone flat. The arrow points to the signal.';
      $('#ar',el).setAttribute('transform',`rotate(${(brg-Math.atan2(hy,hx)*180/Math.PI).toFixed(0)})`)};
    listen('deviceorientationabsolute',point);listen('deviceorientation',point);
    const w=navigator.geolocation.watchPosition(p=>{const N=$('#n',el);if(!N)return;const q0=drops[S.drop],kk=Math.PI/180;brg=Math.atan2((q0[1]-p.coords.longitude)*Math.cos(q0[0]*kk),q0[0]-p.coords.latitude)/kk;d=dist([p.coords.latitude,p.coords.longitude],drops[S.drop]);sm=sm===null?d:sm+(d-sm)*.6;if(ref===null)ref=sm;
      const T=$('#t',el),q=Math.max(0,Math.min(100,100-(sm-4)*1.6));$('.meter i',el).style.width=q+'%';
      if(sm<Math.max(6.1,Math.min(10.7,p.coords.accuracy))){if(!near)buzz([100,50,300]);near=true;N.textContent='Here';T.textContent='The signal is within a few steps of you. Put the phone down and search.';$('#f',el).hidden=false}
      else{near=false;N.textContent=sm>60?'Cold':sm>35?'Cool':sm>18?'Warm':'Hot';if(Math.abs(sm-ref)>2.5){T.textContent=sm<ref?'Getting closer.':'Wrong way.';ref=sm}else if(/satellites/.test(T.textContent))T.textContent='Start walking.'}
      $('#m',el).textContent=Date.now()-t0>75e3?`Support took pity on you: about ${Math.round(sm*3.28)} feet away.`:''},e=>{if(e.code===1)why(el,{name:'NotAllowedError'});else $('#t',el)&&($('#t',el).textContent='No GPS yet. Move into the open.')},{enableHighAccuracy:true,maximumAge:0,timeout:20000});
    stop.push(()=>navigator.geolocation.clearWatch(w));
    let on=true;stop.push(()=>on=false);(function tick(){if(!on)return;if(sm!==null){buzz(near?60:25);beep(near?1500:900).catch(()=>{})}setTimeout(tick,sm===null?800:Math.max(140,Math.min(2200,sm*32)))})()};
  el.innerHTML=`<p>The intruder hid three cards outside. Each one is giving off a signal, and this phone can pick it up. The arrow shows the direction, and the beeping gets faster as you get closer.</p><p>You need all three. <b>Coats on, and stay off the road.</b></p><button class="btn">${S.drop?'Keep going':'Start the receiver'}</button>`;$('.btn',el).onclick=async()=>{try{const D=window.DeviceOrientationEvent;if(D&&D.requestPermission)await D.requestPermission(true)}catch{}hunt()}}
function runBoot(el,ok){if(allDrops().length===3||LAB&&allDrops().length)return runDrops(el,ok);
  el.innerHTML=`<p>Put on shoes. In 2025 you walked the whole call tree for customer service. The intruder left footprints on the same route.</p><p>Walk <b>${C.steps} steps outside</b> with the phone in your hand, then photograph a real tree.</p><button class="btn">Start walking</button>`;
  $('.btn',el).onclick=async()=>{try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission)await DeviceMotionEvent.requestPermission()}catch{}
    let n=0,lp=9.8,last=0,up=false,off=false;el.innerHTML=`<div class="num" id="n">0</div><p>of ${C.steps} steps. Your call is important to us.</p><div class="meter"><i></i></div>`;
    listen('devicemotion',e=>{const a=e.accelerationIncludingGravity;if(off||!a||a.x==null)return;const m=Math.hypot(a.x,a.y,a.z);lp+=(m-lp)*.06;const d=m-lp,t=performance.now();
      if(d>1.3&&!up&&t-last>300){up=true;last=t;n++;const N=$('#n',el);if(N){N.textContent=n;$('.meter i',el).style.width=100*n/C.steps+'%'}if(n>=C.steps){off=true;buzz(200);treeShot(el,ok)}}else if(d<.3)up=false})}}
function treeShot(el,ok){let tries=0;const start=async()=>{el.innerHTML=`<p>Now point the camera at a tree. The whole tree, trunk and all.</p><div class="cam"><video playsinline muted></video></div><button class="btn">Photograph the tree</button><p class="msg" role="status"></p>`;
    try{await camera(el,'environment');const v=$('video',el);$('.btn',el).onclick=()=>{const c=grab(v,160),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let e=0,k=0;const L=i=>d[i]*.3+d[i+1]*.59+d[i+2]*.11;
      for(let i=0;i<d.length-c.width*4-4;i+=4){e+=Math.abs(L(i)-L(i+4))+Math.abs(L(i)-L(i+c.width*4));k++}e/=k;tries++;
      if(e>9||tries>3)ok();else say(e<3?'That looks like a wall. Or a pocket.':"Too smooth to be a tree. We're looking for branches.")}}catch(e){why(el,e)}};start()}

/* ---------- loud, then silent ---------- */
function runQuiet(el,ok){
  el.innerHTML=`<p><b>Take everyone outside.</b> Coats on.</p><p><b>First,</b> all of you cheer or sing as loud as you can until the bar fills.</p><p><b>Then</b> everyone goes completely silent for 15 seconds, with the phone lying still on something flat, out of the wind. One laugh and it starts over.</p><button class="btn">We're ready</button>`;
  $('.btn',el).onclick=async()=>{try{
    const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});stop.push(()=>s.getTracks().forEach(t=>t.stop()));
    const A=new(window.AudioContext||webkitAudioContext)();await A.resume();stop.push(()=>A.close());const an=A.createAnalyser();an.fftSize=2048;A.createMediaStreamSource(s).connect(an);const buf=new Float32Array(2048);
    el.innerHTML='<h2 id="h">Quiet for a moment, measuring the outdoors</h2><div class="meter"><i></i><u></u></div><div class="num" id="n"></div><p id="t"></p>';
    let ph=0,t=0,amb=[],base=-55,sm=-60,fill=0,move=0,still=0,elapsed=0;
    listen('devicemotion',e=>{const a=e.acceleration;if(a&&a.x!=null)move=Math.max(move,Math.hypot(a.x,a.y,a.z))});
    const pct=d=>Math.max(0,Math.min(100,(d+70)*100/70)),bar=$('.meter i',el),mark=$('.meter u',el),H=$('#h',el),N=$('#n',el),T=$('#t',el);
    loop(dt=>{an.getFloatTimeDomainData(buf);let q=0;for(const v of buf)q+=v*v;const db=Math.max(-90,10*Math.log10(q/buf.length+1e-9));sm+=(db-sm)*.3;t+=dt;bar.style.width=pct(sm)+'%';
      if(ph===0){amb.push(db);mark.hidden=true;if(t>2){amb.sort((a,b)=>a-b);base=Math.max(-65,Math.min(-32,amb[amb.length>>1]));ph=1;t=0;mark.hidden=false;H.textContent='Now cheer!'}}
      else if(ph===1){const goal=Math.min(base+30,-14)-Math.max(0,t-8)*.6;mark.style.left=pct(goal)+'%';if(sm>goal)fill+=dt;N.textContent=Math.min(100,fill/4*100|0)+'%';T.textContent='Keep the bar past the red line.';if(fill>=4){ph=2;t=0;buzz(200);H.textContent='Now silence. Put the phone down.';T.textContent='Starting in a few seconds.';N.textContent='15'}}
      else if(t>4){elapsed+=dt;const lim=Math.max(base+9,-50)+Math.max(0,elapsed-45)*.3;mark.style.left=pct(lim)+'%';if(H.textContent!=='Silent night'){H.textContent='Silent night';T.textContent='Not a sound.'}
        if(sm>lim||move>1.2){if(still>.6){T.textContent=move>1.2?'The phone moved. Starting over.':'We heard that. Starting over.';buzz(60)}still=0}else still+=dt;move*=.9;
        N.textContent=Math.ceil(Math.max(0,15-still));if(still>=15)ok()}})
  }catch(e){why(el,e)}}}

const CH=[
 {id:'TREE',n:'Tree flight',d:'Two people, two phones, one invisible maze.',run:runTilt},
 {id:'BELL',n:'Voice samples',d:`Get ${C.voices.length} people to wish you a merry Christmas.`,run:runVoice},
 {id:'CAMERA',n:'Suspect lineup',d:'Fit a crowd in one photo.',run:runFaces},
 {id:'BOOT',n:'Dead drops',d:'Outside. Bring a phone and a coat.',run:runBoot},
 {id:'CANDLE',n:'Silent night',d:'Outside. Very loud, then very quiet. Needs everyone.',run:runQuiet}];

/* ---------- host panel: hold the logo ---------- */
let hold;const L=$('#logo');L.addEventListener('pointerdown',()=>hold=setTimeout(()=>{if(prompt('Staff PIN')===C.pin)host()},1300));['pointerup','pointerleave','pointercancel'].forEach(e=>L.addEventListener(e,()=>clearTimeout(hold)));L.addEventListener('contextmenu',e=>e.preventDefault());
function host(){if(LAB){S=LAB;LAB=null}shut();modal.hidden=false;const N=['Notice','Questions','Records','Note','Checks','Accuse','Mastermind','Vault','End'];
  modal.innerHTML=`<div class="host"><button class="x">Close</button><h1>Host panel</h1><button data-lab>Open the sensor lab</button><h2>Jump to</h2>${N.map((n,i)=>`<button data-j="${i}">${n}${i===S.stage?' (now)':''}</button>`).join('')}<h2>Mark a check as passed</h2>${CH.map(c=>`<button data-p="${c.id}">${c.n}${S.done[c.id]?' ✓':''}</button>`).join('')}<h2>Faces needed in the photo</h2><input id="pp" type="number" min="1" max="20" value="${S.people}"><h2>Dead drops outside</h2><p class="small">Stand on each spot under open sky, at least 80 feet apart, and tap. Then copy the link and email that one to the kids.</p>${[0,1,2].map(i=>`<button data-d="${i}">Plant drop ${i+1}${drops[i]?' ✓':''}</button>`).join('')}${drops.filter(Boolean).length===3?`<p><button data-l>Copy the hunt link</button></p><p class="small" id="lk" style="overflow-wrap:anywhere;user-select:all">${location.href.split(/[?#]/)[0]}#d=${encodeURIComponent(scr(JSON.stringify(drops)))}</p>`:''}<p class="msg" id="pm" role="status"></p><h2>Or paste coordinates</h2><p class="small">From Google Maps, like 41.12345, -72.12345</p>${[0,1,2].map(i=>`<label for="co${i}">Drop ${i+1}</label><input id="co${i}" value="${drops[i]?drops[i].join(', '):''}">`).join('')}<p><button data-co>Use these coordinates</button></p><h2>Start over</h2><button data-r>Erase progress on this phone</button></div>`;
  $('#pp').onchange=e=>{S.people=Math.max(1,+e.target.value||1);save()};
  modal.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.className==='x'){modal.onclick=null;shut();render()}else if(b.dataset.j){modal.onclick=null;shut();if(+b.dataset.j>0&&!S.t0)S.t0=Date.now();if(b.dataset.j==='1')S.q=0;if(+b.dataset.j<=3)S.off=0;if(+b.dataset.j<=7)S.code=0;if(+b.dataset.j<=6)S.ben=0;S.fin=0;go(+b.dataset.j)}else if('lab'in b.dataset){modal.onclick=null;shut();enterLab()}else if('co'in b.dataset){const v=[0,1,2].map(i=>coord($('#co'+i).value));if(v.some(x=>!x)){$('#pm').textContent='Each drop needs two numbers, latitude then longitude.';$('#pm').scrollIntoView({block:'center'});return}drops=v;try{localStorage.setItem(DK,JSON.stringify(drops))}catch{}host();$('#pm').textContent='Saved. Copy the hunt link again.';$('#pm').className='msg ok';$('#pm').scrollIntoView({block:'center'})}else if(b.dataset.d)plant(+b.dataset.d);else if('l'in b.dataset){const t=$('#lk').textContent;navigator.clipboard.writeText(t).then(()=>b.textContent='Copied',()=>b.textContent='Press and hold the link below')}else if(b.dataset.p){S.done[b.dataset.p]=1;save();host()}else if('r'in b.dataset&&confirm('Erase all progress?')){try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'p')}catch{}location.reload()}}}

const coord=t=>{const m=String(t).match(/-?\d+(?:\.\d+)?/g);if(!m||m.length!==2)return null;const a=+m[0],b=+m[1];return Math.abs(a)<=90&&Math.abs(b)<=180?[a,b]:null};
function plant(i){const m=$('#pm'),P=[],t0=Date.now();m.textContent='Stand still for 12 seconds.';
  const w=navigator.geolocation.watchPosition(p=>{P.push(p.coords)},e=>{m.textContent=e.code===1?'Location is blocked. Allow it for this site.':'No GPS yet.'},{enableHighAccuracy:true,maximumAge:0});stop.push(()=>navigator.geolocation.clearWatch(w));
  const go=()=>{if(!$('#pm'))return;if(!P.length){if(Date.now()-t0<40e3)return setTimeout(go,2000);m.textContent='No GPS fix. Try again in the open.';return}
    let a=0,b=0,k=0,best=1e9;P.forEach(c=>{const q=1/(c.accuracy*c.accuracy+1);a+=c.latitude*q;b+=c.longitude*q;k+=q;best=Math.min(best,c.accuracy)});drops[i]=[+(a/k).toFixed(6),+(b/k).toFixed(6)];try{localStorage.setItem(DK,JSON.stringify(drops))}catch{}host();$('#pm').textContent=`Drop ${i+1} planted, accurate to about ${Math.round(best*3.28)} feet.`;$('#pm').className='msg ok';$('#pm').scrollIntoView({block:'center'})};setTimeout(go,12000)}

/* ---------- sensor lab ---------- */
let labStop=[];const quit=()=>labStop.splice(0).forEach(f=>{try{f()}catch{}});
function enterLab(){LAB=JSON.parse(JSON.stringify(S));lab();scrollTo(0,0)}
function lab(){quit();S.voices=0;S.drop=0;document.body.classList.remove('bad');
  const box=(id,n,d,b)=>`<div class="note"><b>${n}</b> <span class="st" id="s_${id}">not started</span><p class="small" style="margin:4px 0">${d}</p><div id="o_${id}"></div><div class="host">${b||`<button data-t="${id}">Start</button>`}</div></div>`;
  app.innerHTML=`<h1>Sensor lab</h1><p>Nothing here changes the hunt's progress. Green means a live reading arrived.</p><button class="btn" data-t="all">Start all inputs</button>
  <h2>Inputs</h2>${box('tilt','Tilt','Tip it: the tree should slide toward the low side.')}${box('move','Motion and steps','Walk around: the count should follow your steps.')}${box('gps','GPS','Go outside. Aim for 30 feet or better.')}${box('mic','Microphone','Talk: the bar should jump.')}${box('talk','Speech','Say "Merry Christmas".','<button data-t="talk">Listen</button>')}${box('cam','Camera and face count','The count should match the faces in view.','<button data-t="cam">Start</button><button data-t="flip">Swap to other camera</button>')}
  <h2>Outputs</h2><div class="note host"><button data-t="buzz">Vibrate</button><button data-t="beep">Beep</button><button data-t="full">Full screen and lock</button><button data-t="wake">Keep screen on</button><button data-t="store">Save data</button><button data-t="drop">Falling bricks</button><p id="out" class="small" role="status" style="margin:8px 0 0">Tap one.</p></div>
  <h2>Play the real checks</h2><div class="host">${CH.map(c=>`<button data-r="${c.id}">${c.n}</button>`).join('')}</div><p class="small">Dead drops needs at least one planted drop. Otherwise it runs the 80-step walk.</p>
  <a class="btn alt" href="sensors.html" style="display:block;text-align:center;text-decoration:none">Test more sensors</a><button class="btn alt" data-t="host">Host panel (plant drops)</button><button class="btn alt" data-t="exit">Leave the lab</button>`;
  const O=id=>$('#o_'+id),st=(id,t,ok)=>{const e=$('#s_'+id);if(e){e.textContent=t;e.style.cssText='font-weight:650;color:'+(ok===true?'#1D6B49':ok===false?'#B23A26':'#51625A')}};
  const on=(ev,f)=>{addEventListener(ev,f);labStop.push(()=>removeEventListener(ev,f))},running={};
  const perm=async(E,id)=>{if(E&&E.requestPermission){try{const a=await E.requestPermission();if(a!=='granted')st(id,'permission refused',false)}catch(e){st(id,'permission error: '+e.message,false)}}};
  const silent=(id,ms)=>setTimeout(()=>{const e=$('#s_'+id);if(e&&e.textContent==='waiting')st(id,'no data from this device',false)},ms);
  const err=(id,e)=>st(id,(e.name||'Error')+': '+(e.message||''),false);
  const T={
    tilt(){st('tilt','waiting');O('tilt').innerHTML='<canvas width="300" height="120" style="background:#fff;border:1px solid #17251F;width:240px"></canvas><pre></pre>';const g=$('canvas',O('tilt')).getContext('2d'),t=$('pre',O('tilt'));
      const f=e=>{if(e.beta==null)return;const a=(screen.orientation&&screen.orientation.angle)||0,[y,x]=a===90?[-e.gamma,e.beta]:a===270?[e.gamma,-e.beta]:a===180?[-e.beta,-e.gamma]:[e.beta,e.gamma];st('tilt','working',true);g.clearRect(0,0,300,120);xmas(g,150+Math.max(-1,Math.min(1,x/30))*130,60+Math.max(-1,Math.min(1,y/30))*42,16);t.textContent=`left/right ${x.toFixed(0)}°  front/back ${y.toFixed(0)}°  screen ${a}°`};
      perm(window.DeviceOrientationEvent,'tilt').then(()=>{on('deviceorientation',f);silent('tilt',3000)})},
    move(){st('move','waiting');O('move').innerHTML='<pre></pre>';let n=0,lp=9.8,up=false,last=0,pk=0;const f=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;st('move','working',true);const m=Math.hypot(a.x,a.y,a.z);lp+=(m-lp)*.06;const d=m-lp,t=performance.now();pk=Math.max(pk*.98,Math.abs(d));if(d>1.3&&!up&&t-last>300){up=true;last=t;n++}else if(d<.3)up=false;$('pre',O('move')).textContent=`steps ${n}   shake ${pk.toFixed(1)} m/s²`};
      perm(window.DeviceMotionEvent,'move').then(()=>{on('devicemotion',f);silent('move',3000)})},
    gps(){st('gps','waiting');O('gps').innerHTML='<pre></pre>';let n=0;const w=navigator.geolocation.watchPosition(p=>{n++;const c=p.coords,ft=Math.round(c.accuracy*3.28);st('gps',ft<=35?'good fix':'weak fix',ft<=35);$('pre',O('gps')).textContent=`accurate to ${ft} ft, ${n} updates\n`+[0,1,2].map(i=>`drop ${i+1}: ${drops[i]?Math.round(dist([c.latitude,c.longitude],drops[i])*3.28)+' ft away':'not planted'}`).join('\n')},e=>st('gps',e.code===1?'permission refused':'no fix yet',false),{enableHighAccuracy:true,maximumAge:0});labStop.push(()=>navigator.geolocation.clearWatch(w))},
    async mic(){try{st('mic','waiting');O('mic').innerHTML='<div class="meter"><i></i></div><pre></pre>';const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const A=new(window.AudioContext||webkitAudioContext)();await A.resume();const an=A.createAnalyser(),buf=new Float32Array(2048);an.fftSize=2048;A.createMediaStreamSource(s).connect(an);let live=true,pk=-90;
      T.micOff=()=>{if(!live)return;live=false;s.getTracks().forEach(t=>t.stop());A.close();running.mic=0;st('mic','stopped')};labStop.push(T.micOff);
      (function f(){if(!live)return;an.getFloatTimeDomainData(buf);let q=0;for(const v of buf)q+=v*v;const db=Math.max(-90,10*Math.log10(q/2048+1e-9));pk=Math.max(pk,db);if(db>-88)st('mic','working',true);$('.meter i',O('mic')).style.width=Math.max(0,(db+70)*100/70)+'%';$('pre',O('mic')).textContent=`now ${db.toFixed(0)} dB   loudest ${pk.toFixed(0)} dB`;requestAnimationFrame(f)})();silent('mic',3000)}catch(e){running.mic=0;err('mic',e)}},
    talk(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return st('talk','not supported in this browser',false);T.micOff&&T.micOff();O('talk').innerHTML='<pre></pre>';st('talk','listening');let got='',bad='';const x=new R();x.lang='en-US';x.interimResults=true;x.onresult=e=>{got=[...e.results].map(q=>q[0].transcript).join(' ');$('pre',O('talk')).textContent='heard: '+got};x.onerror=e=>bad=e.error;x.onend=()=>st('talk',got?'working':'error: '+(bad||'heard nothing'),!!got);labStop.push(()=>{x.onend=null;x.abort()});try{x.start();setTimeout(()=>{const e=$('#s_talk');if(e&&e.textContent==='listening'){try{x.abort()}catch{}st('talk',got?'working':'no response from this browser',!!got)}},10000)}catch(e){err('talk',e)}},
    async cam(face){try{T.camOff&&T.camOff();T.face=face||T.face||'user';st('cam','waiting');O('cam').innerHTML='<div class="cam"><video playsinline muted></video></div><pre>loading face counter</pre>';const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:T.face,width:{ideal:1280}}});let live=true;T.camOff=()=>{live=false;s.getTracks().forEach(t=>t.stop())};labStop.push(T.camOff);const v=$('video',O('cam'));v.srcObject=s;await v.play();st('cam','camera working',true);await loadFaces();while(live){const t=performance.now(),b=await countFaces(grab(v,960));if(!live)return;$('pre',O('cam')).textContent=`faces ${b.length}   ${Math.round(performance.now()-t)} ms each`;await new Promise(q=>setTimeout(q,150))}}catch(e){running.cam=0;err('cam',e)}}
  };
  const out=t=>$('#out').textContent=t;
  app.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r){quit();return open(b.dataset.r)}const t=b.dataset.t;
    if(t==='all'){['tilt','move','gps','mic','cam'].forEach(k=>{if(!running[k]){running[k]=1;T[k]()}})}
    else if(t==='cam')T.cam();else if(t==='flip')T.cam(T.face==='user'?'environment':'user');else if(t==='talk')T.talk();
    else if(T[t]){if(!running[t]){running[t]=1;T[t]()}}
    else if(t==='buzz')out(navigator.vibrate?(navigator.vibrate([200,100,200])?'Vibration sent. Did you feel it?':'Vibration was refused.'):'This device has no web vibration. The hunt works without it.');
    else if(t==='beep'){try{for(let i=0;i<4;i++){await beep(i%2?1500:900);await new Promise(q=>setTimeout(q,260))}out('Played four beeps. If you heard nothing, turn up the media volume.')}catch(x){out('Beep blocked: '+x.message)}}
    else if(t==='full'){try{await document.documentElement.requestFullscreen();await screen.orientation.lock('portrait');out('Full screen and portrait lock work.')}catch(x){out('Not supported here. Lock the screen rotation by hand.')}setTimeout(()=>{try{document.exitFullscreen().catch(()=>{})}catch{}},1500)}
    else if(t==='wake'){try{const l=await navigator.wakeLock.request('screen');out('The screen will stay on.');labStop.push(()=>l.release())}catch(x){out('Not supported. Set a longer screen timeout by hand.')}}
    else if(t==='store'){try{localStorage.setItem('hvt','1');const k=localStorage.getItem('hvt')==='1';localStorage.removeItem('hvt');out(k?'Saving works.':'Saving failed.')}catch(x){out('Saving failed. Is this a private tab?')}}
    else if(t==='drop')bricks();else if(t==='host'){quit();host()}else if(t==='exit'){quit();S=LAB;LAB=null;render();scrollTo(0,0)}}}

/* ---------- boot ---------- */
if(new URLSearchParams(location.search).has('map')){app.innerHTML='<h1>Navigator map</h1><p>The tree starts at A1. Guide it to the star at F8. Don\'t show the pilot.</p><canvas class="maze"></canvas>';const cv=$('canvas'),u=sizeCanvas(cv),W=maze();const d=()=>drawMaze(cv.getContext('2d'),u,W,()=>1);d();document.fonts&&document.fonts.ready.then(d)}
else if(new URLSearchParams(location.search).has('lab')&&prompt('Staff PIN')===C.pin)enterLab();
else render();
console.log('%cStill looking? The answers are scrambled. The administrator is impressed, though.','font-size:16px');
