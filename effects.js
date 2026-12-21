/* Drawings, animation and 3D. You only need this file to change how things move. */
{
const $=i=>document.getElementById(i);

$('do').innerHTML=does.map(([t,p],i)=>`<li><div class="num" aria-hidden="true">${i+1}</div><div><h3>${t}</h3><p>${p}</p></div></li>`).join('');

$('asks').innerHTML=asks.map((a,i)=>`<button id="ask${i}" aria-pressed="false">${a[0]}</button>`).join('');
const lis=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const pick=n=>{const a=asks[n];[...$('asks').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 $('out').innerHTML=`<div><h3>First I'd ask</h3>${lis(a[1])}</div><div class="story"><h3>Then I'd write</h3><p>${a[2]}</p></div><div><h3>It's done when</h3>${lis(a[3])}</div>`};
[...$('asks').children].forEach((b,i)=>b.onclick=()=>pick(i));pick(0);

const box=(x,y,w,h,f,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const ln=(x,y,w,c='var(--dark)',o=.4)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="${c}" opacity="${o}"/>`;
const svg=(bg,label,s)=>`<svg viewBox="0 0 560 380" role="img" aria-label="${label}"><rect width="560" height="380" fill="${bg}"/>${s}</svg>`;
const tx=(x,y,t,z=18,c='var(--dark)',a='start')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}">${t}</text>`;
const tick=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--dark)"/><path d="M${x-6} ${y}l4 5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

const app=svg('var(--sky)','Illustration of a web platform and a mobile app with a checked user story',
 box(40,54,380,270,'#5fa3b6',18)+box(30,42,380,270,'#fff',18)+box(30,42,380,40,'var(--dark)',18)+box(30,62,380,20,'var(--dark)',0)+[52,72,92].map(x=>`<circle cx="${x}" cy="62" r="5" fill="var(--sky)"/>`).join('')
 +tx(54,118,'User story',20)+ln(54,134,240)+ln(54,150,190)+tx(54,194,'Acceptance criteria',20)+[222,254,286].map((y,i)=>tick(67,y-4)+ln(92,y-8,[210,170,190][i])).join('')
 +box(378,92,150,268,'#5fa3b6',28)+box(368,80,150,268,'var(--dark)',28)+box(378,92,130,244,'var(--ink)',18)+box(390,108,106,76,'var(--coral)')+ln(402,126,66)+ln(402,142,44)+box(390,194,106,42,'#d3dadd')+ln(402,211,60)+box(390,246,106,42,'#d3dadd')+ln(402,263,74)+box(390,300,106,24,'var(--dark)',12));

const nodes=[[280,70,'User feedback'],[455,190,'Priorities'],[280,310,'Sprint'],[105,190,'Product KPIs']];
const loop=svg('var(--coral)','Illustration of a loop from user feedback to priorities to sprint to product KPIs',
 `<ellipse cx="280" cy="190" rx="175" ry="120" fill="none" stroke="var(--on-coral)" stroke-width="5"/>`
 +[[411,107,38],[411,273,142],[149,273,218],[149,107,322]].map(([x,y,r])=>`<path d="M-12-13L14 0-12 13z" transform="translate(${x} ${y}) rotate(${r})" fill="var(--on-coral)"/>`).join('')
 +nodes.map(([x,y,t],i)=>box(x-81,y-24,170,58,'#c84a32',29)+box(x-85,y-29,170,58,i%2?'var(--on-coral)':'#fff',29)+tx(x,y+6,t,19,i%2?'#fff':'var(--on-coral)','middle')).join('')
 +tx(280,186,'Every sprint',21,'var(--on-coral)','middle')+tx(280,212,'starts here again',21,'var(--on-coral)','middle'));

let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const shap=svg('var(--ink)','Illustrative explainability chart, not real study data',
 `<path d="M300 44v262" stroke="var(--dark)" stroke-width="2"/>`
 +[95,72,50,30].map((s,r)=>{const y=74+r*58;let o=ln(40,y-4,[118,92,106,74][r],'var(--dark)',.35);for(let i=0;i<46;i++){const u=(rnd()+rnd()+rnd())/1.5-1,x=300+u*s*1.9;o+=`<circle cx="${x.toFixed(1)}" cy="${(y+(rnd()-.5)*30*(1-Math.abs(u)*.7)).toFixed(1)}" r="5.5" fill="${u>0?'var(--coral)':'#4f9db4'}" opacity=".85"/>`}return o}).join('')
 +tx(290,334,'Less price sensitive',17,'#2f7489','end')+tx(310,334,'More price sensitive',17,'#b83a22')+tx(280,363,'Illustration, not study data',14,'#5b6063','middle'));

const dash=svg('#2b3a42','Illustration of a dashboard with bars, a trend line and a ring chart',
 box(34,34,492,312,'#1a2429',20)+[0,1,2].map(i=>box(54+i*154,54,144,70,'var(--ink)')+ln(70+i*154,72,60)+box(70+i*154,90,[86,64,100][i],18,['var(--coral)','#4f9db4','var(--dark)'][i],4)).join('')
 +box(54,138,298,188,'var(--ink)')+[60,86,74,110,98,132].map((h,i)=>box(76+i*44,308-h,28,h,i==5?'var(--coral)':'var(--sky)',5)).join('')+`<path d="M90 222l44-22 44 10 44-34 44 8 44-26" fill="none" stroke="var(--dark)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`
 +box(362,138,144,188,'var(--ink)')+`<circle cx="434" cy="216" r="42" fill="none" stroke="var(--sky)" stroke-width="20"/><circle cx="434" cy="216" r="42" fill="none" stroke="var(--coral)" stroke-width="20" stroke-dasharray="170 264" transform="rotate(-90 434 216)"/>`+ln(392,290,84)+ln(392,304,56));

const pictures={app,loop,shap,dash};
$('cases').innerHTML=cases.map(([t,w,v,b],i)=>`<article class="case" style="--i:${i}"><header><div class="num" aria-hidden="true">${i+1}</div><div><p>${w}</p><h3>${t}</h3></div></header><div class="body"><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul>${pictures[v]}</div></article>`).join('');

const li=a=>a.map(([b,s,d])=>`<li><b>${b}</b><span>${s}</span><span>${d}</span></li>`).join('');
$('exp').innerHTML=li(experience);
$('edu').innerHTML=li(education);

/* the About text brightens as you read down the page */
const say=$('say');say.innerHTML=say.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const ws=[...say.children],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const read=()=>{const r=say.getBoundingClientRect(),p=calm?1:(innerHeight*.85-r.top)/(r.height+innerHeight*.25);ws.forEach((w,i)=>w.classList.toggle('on',i/ws.length<p))};
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);read();

if(!calm){
 const hero=document.querySelector('.hero');
 hero.addEventListener('pointermove',e=>{hero.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));hero.style.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3))});
 /* each project panel shrinks slightly as the next one slides over it */
 const cs=[...document.querySelectorAll('.case')];
 const stack=()=>cs.forEach((c,i)=>{const n=cs[i+1];if(!n)return;const o=(c.offsetTop+c.offsetHeight-n.offsetTop)/c.offsetHeight;c.style.setProperty('--k',(1-.05*Math.min(1,Math.max(0,o))).toFixed(4))});
 addEventListener('scroll',stack,{passive:true});stack();
}

/* 3D objects: a sprint board, a chart, a finished tick and a conversation.
   Loaded last, so the page works without them. */
const build3d=()=>{
 const T=THREE,cv=$('three'),css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();let R;
 try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{return}
 cv.classList.remove('off');
 R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;
 const S=new T.Scene,cam=new T.PerspectiveCamera(24,1,.1,100);
 /* a small lit studio, used only for reflections */
 const st=new T.Scene;st.background=new T.Color('#23262c');
 [['#ffffff',9,[0,7,2],[7,.2,5]],[css('--coral'),7,[-7,1,3],[.2,5,5]],[css('--sky'),7,[7,0,3],[.2,6,5]],['#ffffff',4,[0,1,8],[5,1,.2]]].forEach(([c,k,q,z])=>{const m=new T.Mesh(new T.BoxGeometry(...z),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k*.3)}));m.position.set(...q);st.add(m)});
 S.environment=new T.PMREMGenerator(R).fromScene(st,.03).texture;
 const sun=new T.DirectionalLight('#fff',.9);sun.position.set(-3,5,6);S.add(sun);
 const mat=(c,l=0)=>new T.MeshPhysicalMaterial({color:new T.Color(c).offsetHSL(0,0,l).convertSRGBToLinear(),roughness:.24,clearcoat:1,clearcoatRoughness:.08});
 const M={w:mat(css('--ink')),c:mat(css('--coral'),-.06),s:mat(css('--sky'),-.12),d:mat('#1d2226')};
 const slab=(w,h,d,r,m,x=0,y=0,z=0)=>{const a=w/2-r,b=h/2-r,f=new T.Shape;
  f.absarc(a,b,r,0,Math.PI/2);f.absarc(-a,b,r,Math.PI/2,Math.PI);f.absarc(-a,-b,r,Math.PI,Math.PI*1.5);f.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);
  const v=Math.min(.05,d/3),g=new T.ExtrudeGeometry(f,{depth:d-2*v,bevelThickness:v,bevelSize:v,bevelOffset:-v,bevelSegments:5,curveSegments:14});g.center();
  const q=new T.Mesh(g,m);q.position.set(x,y,z);return q};
 const grp=(...a)=>{const g=new T.Group;g.add(...a);S.add(g);return g};
 const board=grp(slab(1.9,1.6,.22,.2,M.w),slab(.46,.5,.14,.09,M.s,-.58,.4,.17),slab(.46,.36,.14,.09,M.s,-.58,-.12,.17),slab(.46,.66,.14,.09,M.c,0,.32,.17),slab(.46,.34,.14,.09,M.d,.58,.48,.17),slab(.46,.34,.14,.09,M.d,.58,.06,.17),slab(.46,.34,.14,.09,M.d,.58,-.36,.17));
 const chart=grp(slab(.44,.7,.44,.12,M.s,-.56,-.5),slab(.44,1.15,.44,.12,M.w,0,-.275),slab(.44,1.75,.44,.12,M.c,.56,.025));
 const disc=slab(1.7,1.7,.34,.845,M.c),a1=slab(.26,.62,.2,.12,M.w,-.3,-.12,.24),a2=slab(.26,1.02,.2,.12,M.w,.15,.03,.24);a1.rotation.z=.8;a2.rotation.z=-.75;
 const tick3=grp(disc,a1,a2);
 const tail=slab(.5,.5,.3,.08,M.s,-.42,-.55);tail.rotation.z=Math.PI/4;
 const chat=grp(slab(1.9,1.25,.36,.42,M.s,0,.12),tail,...[-.48,0,.48].map(x=>slab(.26,.26,.16,.125,M.w,x,.12,.22)));
 const obs=[[board,-.32,.35],[chart,.42,-.5],[tick3,.1,.4],[chat,.25,-.35]];
 let mx=0,my=0,tx=0,ty=0,seen=false,raf=0;
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;
  const wide=Math.max(3.1,10/cam.aspect);cam.position.z=wide/2/Math.tan(12*Math.PI/180);cam.updateProjectionMatrix();
  const half=wide*cam.aspect/2,gap=Math.min(3.4,half*2/4);obs.forEach(([o],i)=>{o.position.x=(i-1.5)*gap});draw(0)};
 const draw=t=>{mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  obs.forEach(([o,rx,ry],i)=>{const u=t/1000+i*1.7;o.position.y=calm?0:Math.sin(u*.9)*.13;o.rotation.set(rx*.6+my*.35,ry+mx*.6+(calm?0:Math.sin(u*.5)*.22),calm?0:Math.sin(u*.7)*.05)});R.render(S,cam)};
 const loop=t=>{draw(t);raf=seen?requestAnimationFrame(loop):0};
 const sizeWatch=new ResizeObserver(size);sizeWatch.observe(cv);size();
 if(!calm){addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
  const seeWatch=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(loop)});seeWatch.observe(cv)}
};
const lib=document.createElement('script');lib.src='https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';lib.onload=build3d;document.body.append(lib);

$('pull').onclick=()=>{const on=$('yours').classList.toggle('in');
 $('said').textContent=on?"It's in my sprint now. The next step is a conversation, so tell me what you need.":'This is my board. The finished work is on the right and your project is still in To do.';
 $('pull').textContent=on?'Put it back':'Pull it into my sprint';$('talk').hidden=!on};

$('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('lingeshmanivasakam@gmail.com');b.textContent='Copied'}catch{b.textContent='Select it above'}setTimeout(()=>b.textContent='Copy address',2000)};
}
