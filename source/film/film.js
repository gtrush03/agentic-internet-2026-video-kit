let P=0,C,g;
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,N=()=>(R()+R()+R()+R()-2)*.87,TAU=Math.PI*2;
const lp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const add=h=>C.insertAdjacentHTML('beforeend',h),head=t=>add(`<h1>${t}</h1>`);
const foot=t=>add(`<div class="src" style="bottom:auto;top:1234px">${t}</div>`);
const T=(x,y,t,o='',c='t')=>add(`<div class="a ${c}" style="left:${x}px;top:${y}px;${o}">${t}</div>`);
const TR=(r,y,t,o='',c='t')=>add(`<div class="a ${c}" style="right:${r}px;top:${y}px;text-align:right;${o}">${t}</div>`);
const icon=(l,bg,x,y,s,p=.2)=>(p=l=='openai'?.03:p,0)||add(`<div class="a ic" style="left:${x}px;top:${y-s/2}px;width:${s}px;height:${s}px;background:${bg}">${l?`<img src="../logos/use/${l}.svg" style="width:${s*(1-2*p)}px;height:${s*(1-2*p)}px;object-fit:contain">`:''}</div>`);
const bg=()=>{g.fillStyle='#fff';g.fillRect(0,0,1080,1350)};
const glow=(x,y,r,c,a)=>{a*=r>200?.42:.5;c='0,92,255';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.45,`rgba(${c},${a*.32})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const add2=()=>g.globalCompositeOperation='multiply',nor=()=>g.globalCompositeOperation='source-over';
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const grain=(k=3)=>{const d=g.getImageData(0,0,2160,2700),a=d.data;for(let i=0;i<a.length;i+=4){const n=(Math.random()-.5)*k;a[i]+=n;a[i+1]+=n;a[i+2]+=n}g.putImageData(d,0,0)};
const load=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s});
let eid=0;const WP=['M155.547 49.3554C150.795 49.3555 146.428 50.5115 142.447 52.8232C138.466 55.0707 135.159 58.1533 132.526 62.0703C129.894 65.9873 128.16 70.3539 127.325 75.1699H183.673C183.095 70.4181 181.458 66.0831 178.761 62.166C176.128 58.249 172.788 55.1349 168.743 52.8232C164.698 50.5115 160.299 49.3554 155.547 49.3554Z', 'M233.062 49.3554C228.31 49.3554 223.944 50.5115 219.962 52.8232C215.981 55.0707 212.674 58.1532 210.041 62.0703C207.409 65.9873 205.674 70.3539 204.839 75.1699H261.188C260.61 70.4181 258.972 66.0831 256.275 62.166C253.642 58.2492 250.303 55.1348 246.258 52.8232C242.213 50.5115 237.814 49.3555 233.062 49.3554Z'],BP=['M151.387 32.3066C158.901 32.3066 165.822 33.856 172.15 36.9541C178.478 40.0522 183.884 44.3366 188.366 49.8076C192.848 55.2787 196.144 61.6071 198.254 68.792C200.363 75.9111 201.022 83.4594 200.231 91.4355L161.064 91.4638C135.687 91.4824 128.255 126.086 151.387 136.523C142.29 136.523 133.984 134.183 126.47 129.503C119.021 124.823 113.056 118.56 108.573 110.716C104.157 102.806 101.948 94.0717 101.948 84.5137C101.948 77.2627 103.234 70.5063 105.805 64.2441C108.375 57.9161 111.901 52.3788 116.384 47.6328C120.932 42.8208 126.206 39.063 132.204 36.3603C138.202 33.6577 144.597 32.3066 151.387 32.3066ZM155.547 49.3554C150.795 49.3555 146.428 50.5115 142.447 52.8232C138.466 55.0707 135.159 58.1533 132.526 62.0703C129.894 65.9873 128.16 70.3539 127.325 75.1699H183.673C183.095 70.4181 181.458 66.0831 178.761 62.166C176.128 58.249 172.788 55.1349 168.743 52.8232C164.698 50.5115 160.299 49.3554 155.547 49.3554Z', 'M230.045 32.3066C237.56 32.3066 244.482 33.8559 250.81 36.9541C257.138 40.0522 262.544 44.3365 267.026 49.8076C271.508 55.2787 274.804 61.607 276.914 68.792C279.023 75.9111 279.682 83.4594 278.891 91.4355H239.768C214.372 91.4355 206.906 126.058 230.045 136.523C220.949 136.523 212.643 134.183 205.128 129.503C197.68 124.823 191.714 118.56 187.232 110.716C182.815 102.806 180.607 94.0717 180.607 84.5137C180.607 77.2627 181.893 70.5063 184.463 64.2441C187.034 57.916 190.561 52.3789 195.043 47.6328C199.592 42.8208 204.865 39.063 210.864 36.3603C216.862 33.6578 223.256 32.3066 230.045 32.3066ZM233.062 49.3554C228.31 49.3554 223.944 50.5115 219.962 52.8232C215.981 55.0707 212.674 58.1532 210.041 62.0703C207.409 65.9873 205.674 70.3539 204.839 75.1699H261.188C260.61 70.4181 258.972 66.0831 256.275 62.166C253.642 58.2492 250.303 55.1348 246.258 52.8232C242.213 50.5115 237.814 49.3555 233.062 49.3554Z'];
const EY=(cx,cy,w)=>{const n=eid++,e=k=>`<clipPath id="w${n}${k}"><path d="${WP[k]}"/></clipPath><g clip-path="url(#w${n}${k})"><rect x="95" y="40" width="190" height="45" fill="#fff"/><circle class="pu" cx="${k?246.483:169.959}" cy="70.2035" r="15.79" fill="#2A2A2A"/><rect class="lid" x="95" y="48" width="190" height="0" fill="#005CFF"/></g>`;add(`<svg class="eyes" viewBox="101.95 32.31 177.27 104.22" style="left:${cx-w/2}px;top:${cy-w*.294}px;width:${w}px;overflow:visible">${BP.map(d=>`<path d="${d}" fill="#005CFF"/>`).join('')}${e(0)}${e(1)}</svg>`)},hw=t=>`<span class="hw">${t}</span>`,arc=(y,a=1)=>{g.save();g.translate(540,y);g.scale(1.5,1);const q=g.createRadialGradient(0,0,0,0,0,520);q.addColorStop(0,`rgba(0,92,255,${.3*a})`);q.addColorStop(.5,`rgba(0,92,255,${.13*a})`);q.addColorStop(1,'rgba(0,92,255,0)');g.fillStyle=q;g.fillRect(-520,-520,1040,1040);g.restore()};
const num=(x,y,t,z,c=B)=>T(x,y,t.replace('.','<span style="margin:0 .045em 0 .05em">.</span>'),`font:400 ${z}px/.9 H;letter-spacing:-.02em;color:${c}`);
const S=[],B='#005cff',K='#2a2a2a',G='#5a6272',P1='#cfe0ff';
const tile=(l,b,x,y,z,p=.21)=>{icon(l,b,x-z/2,y,z,p);if(b=='#fff')C.lastElementChild.style.boxShadow='inset 0 0 0 3px #dbe5f6'};
const LI=['linkedin-white','#0a66c2'],WK=['wikipedia-w','#eef1f6'],GH=['github-white','#24292f'],YA=['yahoo-white','#6001d2'],IG=['instagram-white','#ff0069'],YT=['youtube-white','#ff0000'],RD=['reddit-white','#ff4500'],GO=['google','#fff'],OA=['openai','#fff'],CL=['claude','#fff'];
const H1=(t,z=108)=>{add(`<h1 style="top:50px;left:58px;font:400 ${z}px/.98 H;letter-spacing:-.048em">${t}</h1>`);const e=C.lastElementChild;while(e.offsetWidth>960&&z>60)e.style.fontSize=--z+'px'};
const big=(x,y,t,z,c=B,w=400)=>T(x,y,t,`font:${w} ${z}px/.9 H;letter-spacing:-.05em;color:${c}`);
const say=(x,y,t,z=44)=>T(x,y,t,`font-size:${z}px;line-height:1.16;letter-spacing:-.028em`);
S[0]=async()=>{bg();EY(540,770,800);[LI,WK,GH,YA,IG,YT,RD,GO].forEach((l,i)=>tile(...l,62+47+i*123.1,1106,94));
 add(`<div class="a" style="left:54px;top:44px;font:400 152px/.94 H;letter-spacing:-.057em">The State of<br>the Agentic<br>Internet 2026</div>`);
 foot('We read what your agent<br>reads. We have concerns.');const e=C.querySelector('.src');e.style.color=K;e.style.fontSize='40px';e.style.lineHeight='1.14';e.style.top='1226px'};
const LG4=[[['linkedin',98]],[['wikiglobe',100],['wikipedia',58]],[['github',92]],[['yahoo',98]]];
S[1]=async()=>{bg();H1('People google it.<br>Agents LinkedIn it.');T(62,330,'Sites agents get in their top 10 results',`letter-spacing:-.03em;font-size:46px;color:${G}`);
 [['LinkedIn',11.5],['Wikipedia',7.6],['GitHub',5.7],['Yahoo',4.7]].forEach(([n,v],i)=>{const y=432+i*186,c=i%2?G:B;add(`<div class="a" style="left:62px;top:${y+1}px;height:98px;display:flex;align-items:center;gap:18px">${LG4[i].map(([l,h])=>`<img src="../logos/word/${l}.svg" style="height:${h}px;display:block">`).join('')}</div>`);TR(62,y,v.toFixed(1).replace('.','<span style="margin:0 .045em 0 .05em">.</span>')+'%',`font:400 104px/1 H;letter-spacing:-.02em;color:${c}`);g.fillStyle=i%2?'#a9b4c6':B;g.fillRect(62,y+120,956*v/11.5,16)});
 foot('Share of agent searches with the site<br>in the top 10 results. Keenable, 2026.')};
const hair=(x,y,a,len,c1,c2,w=2)=>{const b=a+N()*.16,mx=x+Math.cos(a)*len*.55,my=y+Math.sin(a)*len*.55,ex=mx+Math.cos(b)*len*.45,ey=my+Math.sin(b)*len*.45;g.lineCap='round';g.strokeStyle=c1;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(mx,my);g.stroke();g.strokeStyle=c2;g.lineWidth=w*.62;g.beginPath();g.moveTo(mx,my);g.lineTo(ex,ey);g.stroke()};
const pick=a=>a[Math.floor(R()*a.length)];
const BLUE=['#0050e6','#005cff','#005cff','#1a6cff','#0048d0'];
S[2]=async()=>{bg();H1('Your agent’s top hobby:<br>stalking companies');
 const cx=540,cy=728,D=[24.6,11.7,9.6,9.4,8.2,4.2,4.0,28.3],Q=[BLUE,['#c3d6f8','#cfdffb','#d8e5fc'],['#dbe7fc','#e4edfd','#d3e1fa'],['#c3d6f8','#cfdffb','#d8e5fc'],['#dbe7fc','#e4edfd','#d3e1fa'],['#2a2a2a','#3a3a3a','#1c1c1c'],['#c3d6f8','#cfdffb','#d8e5fc'],['#e3e8f0','#ebeff5','#dbe1ea']];
 const cum=[0];D.forEach(v=>cum.push(cum[cum.length-1]+v));
 for(let L=0;L<11;L++){const r0=340-L*20,n=1500-L*70;for(let k=0;k<n;k++){const p=R()*100,q=cum.findIndex(c=>c>p)-1,a=p/100*TAU-TAU/4,r=r0+N()*12,len=72+R()*30;hair(cx+Math.cos(a)*r,cy+Math.sin(a)*r,a,len,pick(Q[q]),pick(Q[q]),3)}}
 EY(cx,cy-4,236);
 const at=(p,r)=>[cx+Math.cos(p/100*TAU-TAU/4)*r,cy+Math.sin(p/100*TAU-TAU/4)*r],lab=(p,r,t,z=36,c=K)=>{const[x,y]=at(p,r);add(`<div class="a t" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%);text-align:center;font-size:${z}px;line-height:1.08;letter-spacing:-.03em;color:${c}">${t}</div>`)};
 T(568,458,'24.6%'.replace('.','<span style="margin:0 .04em">.</span>'),'font:400 112px/.9 H;letter-spacing:-.03em;color:#fff');T(648,564,'companies','font-size:46px;letter-spacing:-.03em;color:#fff');
 lab(30.4,320,'News<br>11.7%');lab(41.1,322,'People<br>9.6%');lab(50.6,322,'Products<br>9.4%');lab(59.4,322,'Docs<br>8.2%');lab(69.7,350,'Prices<br>4.0%',32);lab(85.5,300,'Other<br>28.3%',36,G);
 T(62,1068,'Code 4.2%<br>(the job)','font-size:40px;line-height:1.1;letter-spacing:-.03em');
 foot('Share of agent searches on Keenable, July<br>to Dec 2026.')};
S[3]=async()=>{bg();H1('Ask AI for the best<br>CRM. A CRM answers.');
 ['A','B','C','D'].forEach((n,i)=>{const y=326+i*164;big(58,y,'#1',138,B,500);big(300,y+8,'CRM '+n,118,K);TR(62,y+36,'says CRM '+n,`font-size:46px;letter-spacing:-.03em;color:${G}`);if(i<3){g.fillStyle='#d5dfee';g.fillRect(62,y+138,956,2)}});
 num(56,1012,'85.0%',146);say(514,1022,'of lists by a vendor<br>rank that vendor #1',46);
 foot('404,854 “best X” listicles. 19.9% of the ones<br>agents see are by a company on the list.');0};
S[4]=async()=>{add('<i></i>');add('<i></i>')};
S[5]=async()=>{bg();H1('Read me. Just<br>don’t train on me.');
 const hang=(x,rot,f,ink,t,v,d,L)=>{const q=L.map((l,i)=>`<div class="ic" style="position:absolute;left:${40+(i%3)*114}px;top:${428+(i/3|0)*104}px;width:94px;height:94px;background:#fff;${f=='#fff'?'box-shadow:inset 0 0 0 3px #dbe5f6':''}"><img src="../logos/use/${l}.svg" style="width:${l=='openai'?92:56}px;height:${l=='openai'?92:56}px;object-fit:contain"></div>`).join('');add(`<div class="a" style="left:${x}px;top:312px;width:424px;height:836px;transform:rotate(${rot}deg);color:${ink}"><svg width="424" height="836" style="position:absolute;left:0;top:0;overflow:visible"><path fill-rule="evenodd" fill="${f}" stroke="${B}" stroke-width="6" stroke-linejoin="round" d="M40 0H384A40 40 0 0 1 424 40V796A40 40 0 0 1 384 836H40A40 40 0 0 1 0 796V176L98 140A80 80 0 1 0 112 70L0 110V40A40 40 0 0 1 40 0Z"/></svg><div class="a" style="left:36px;top:222px;font:400 97px/.96 H;letter-spacing:-.05em">${t}</div>${q}<div class="a" style="left:34px;top:650px;font:400 96px/.8 H;letter-spacing:-.01em">${v.replace('.','<span style="margin:0 .06em 0 .07em">.</span>')}</div><div class="a t" style="left:40px;top:750px;font-size:34px;line-height:1.12">${d}</div></div>`)};
 hang(74,-2.500,B,'#fff','Training?<br>Go away.','17.1%','of sites block<br>AI training bots',['openai','claude','google','meta','apple','bytedance']);hang(582,2.200,'#fff',B,'Search?<br>Come in.','4.0%','of sites block<br>AI search bots',['openai','claude']);
 foot('robots.txt files of 5,445 sites. 29.4% of the<br>training blocks are one Cloudflare setting.');0};

const VN=(()=>{const x1=352,y=722,r1=282,r2=404,ar=d=>{const a=Math.acos((d*d+r1*r1-r2*r2)/(2*d*r1)),b=Math.acos((d*d+r2*r2-r1*r1)/(2*d*r2));return r1*r1*(a-Math.sin(2*a)/2)+r2*r2*(b-Math.sin(2*b)/2)};let lo=r2-r1+1,hi=r1+r2;for(let i=0;i<50;i++){const m=(lo+hi)/2;ar(m)>.0795*Math.PI*r1*r1?lo=m:hi=m}return{x1,y,r1,r2,x2:x1+lo}})();
const vgen=rn=>{const V={L:[],M:[],R:[]},Q={L:['#0050e6','#005cff','#1a6cff','#0048d0'],M:['#2a2a2a','#1c1c1c','#3a3a3a'],R:['#c3d6f8','#cfdffb','#d8e5fc','#dbe7fc']};
 const fill=(cx,r,n,own)=>{const p=[];for(let i=0;i<n;i++){const q=r*Math.sqrt(rn()),a=rn()*TAU;p.push([cx+Math.cos(a)*q,VN.y+Math.sin(a)*q,a,q])}p.sort((a,b)=>b[3]-a[3]);p.forEach(([x,y,a],i)=>{const o=own=='L'?Math.hypot(x-VN.x2,y-VN.y)<VN.r2:Math.hypot(x-VN.x1,y-VN.y)<VN.r1,k=o?'M':own;if(own=='R'&&(o||x>1130))return;if(i%600==0||!V[k].length)for(const s in Q)for(const c of Q[s])V[s].push({c,h:[]});const u=V[k],m=Q[k].length;u[u.length-1-Math.floor(rn()*m)].h.push([x,y,a+(rn()+rn()-1)*.5,20+rn()*16,(rn()+rn()-1)*.4])})};
 fill(VN.x2,VN.r2,17000,'R');fill(VN.x1,VN.r1,13000,'L');return V};
const vdraw=(x,V,dl,dr,ck,mk_,gr=1)=>{const C_=(cx,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,VN.y,r*gr,0,TAU);x.fill()},H_=(B_,dx,col)=>{x.lineCap='round';x.lineWidth=2.8;for(const b of B_){if(!b.h.length)continue;x.strokeStyle=col||b.c;x.beginPath();for(const h of b.h){const wv=Math.sin(h[0]*.013+h[1]*.009-ck*3.2)*.34,l=h[3]*gr,a1=h[2]+wv*.4,a2=h[2]+wv+h[4],x0=h[0]+dx,xm=x0+Math.cos(a1)*l*.55,ym=h[1]+Math.sin(a1)*l*.55;x.moveTo(x0,h[1]);x.quadraticCurveTo(xm,ym,xm+Math.cos(a2)*l*.5,ym+Math.sin(a2)*l*.5)}x.stroke()}};
 C_(VN.x2+dr,VN.r2,'#d3e1fa');H_(V.R,dr);C_(VN.x1+dl,VN.r1,'#0054ee');H_(V.L,dl);if(mk_>0){x.save();x.globalAlpha=mk_;x.save();x.beginPath();x.arc(VN.x1+dl,VN.y,VN.r1,0,TAU);x.clip();C_(VN.x2+dr,VN.r2,'#242424');x.restore();H_(V.M,dl);x.restore()}if(mk_<1){x.save();x.globalAlpha=1-mk_;H_(V.M,dl,'#0054ee');x.restore()}};
S[6]=async()=>{bg();H1('Rules from 9,959 repos.<br>Almost no overlap.');
 vdraw(g,vgen(R),0,0,0,1);
 T(108,600,'92%','font:400 210px/.9 H;letter-spacing:-.05em;color:#fff');T(116,800,'of lines are in<br>just one repo','font-size:50px;line-height:1.1;letter-spacing:-.03em;color:#fff');
 T(716,590,'Everyone<br>else’s rules','font-size:58px;line-height:1.06;letter-spacing:-.035em');tile(...CL,764,790,92);tile(...OA,874,790,92);
 add(`<svg class="a" width="1080" height="1350" style="left:0;top:0"><path d="M566 1088C592 1040 602 960 596 884" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" pathLength="1"/></svg>`);
 T(378,1086,'8% shared','font:400 72px/1 H;letter-spacing:-.045em');
 foot('Same wording in more than one repo’s<br>CLAUDE.md or AGENTS.md, 2026.')};
S[7]=async()=>{bg();const v=[19.9,20.1,20.2,20.1,20.3,20.2,20.3,20.2,20.1,20.4,20.4,20.2,20.3,20.1,20.1,20.2,20.1,20.1,20.4,20.1,20.0,20.2,20.3,20.2,20.4,20.0,20.2,20.3,20.4,20.6,20.6,20.7,20.9,20.9,20.8,20.9,21.2,21.1,21.0,22.9,23.0,24.0,26.5,26.1,26.3,27.9,28.4,27.5,26.2],X=i=>150+i*17.5,Y=k=>1090-(k-19)*76;
 [20,22,24,26,28].forEach(k=>{g.fillStyle='#d5dfee';g.fillRect(150,Y(k)-1,868,2);T(62,Y(k)-20,k+'%',`font-size:34px;letter-spacing:-.03em;color:${G}`)});

 v.forEach((k,i)=>{g.fillStyle=i>=39?B:'#8db4ff';g.fillRect(X(i)-(i?11:0),Y(k)-6,i?38-(i==48?11:0):27,12)});
 H1('It’s not a dash —<br>it’s a cry for help');
 T(150,Y(28)+26,'<span style="background:#fff;padding-right:16px">28.4%</span>',`font:400 140px/.9 H;letter-spacing:-.02em;color:${B}`);T(156,Y(26)+22,'<span style="background:#fff">of web pages, Oct 2026</span>','font-size:46px;letter-spacing:-.03em');
 
 [[1,'2023'],[13,'2024'],[25,'2025'],[37,'2026']].forEach(([i,t])=>T(X(i),1118,t,`font-size:34px;color:${G}`));
 foot('Pages with an em dash. Axis starts at 19%.<br>New pages: 23.6%. Pages from 2022: 26.3%.')};
S[8]=async()=>{bg();EY(540,800,900);add(`<div class="a" style="left:54px;top:44px;font:400 158px/.96 H;letter-spacing:-.056em">Your agent is<br>what it reads.</div>`);
 foot('The web, the way<br>your agent needs it.');const e=C.querySelector('.src');e.style.color=K;e.style.fontSize='40px';e.style.lineHeight='1.14';e.style.top='1226px'};


window.DUR=64*60/116;let CK=0,LB=0;const BT=60/116,ORD=[0,1,2,3,5,6,7,8],CUT=[0,12,20,28,36,44,52,60].map(x=>x*BT),
WP_=[[[0,0],[8,4],[10.4,5.4],[11.1,5.55],[12,6]],0,[[0,0],[3.6,2],[7.3,2.55],[8,3]],[[0,0],[3.4,1.45],[7.4,1.78],[8,2]],[[0,0],[2.5,1],[4.2,1.46],[7.3,1.5],[8,2]],[[0,0],[4,2.2],[7.3,2.6],[8,3]],0,[[0,0],[2.6,1.2],[4.6,2],[5.2,2.35],[7.4,2.64],[8,3]],[[0,0],[3,1.75],[6,5]]],
warp=(i,b)=>{const k=WP_[i];if(!k||b<0)return b;for(let j=1;j<k.length;j++)if(b<k[j][0])return k[j-1][1]+(k[j][1]-k[j-1][1])*(b-k[j-1][0])/(k[j][0]-k[j-1][0]);return k[k.length-1][1]},F=document.getElementById('film'),SC=[],Z=+(new URLSearchParams(location.search).get('z')||1);if(Z>1)document.body.style.zoom=Z;
const eo=x=>1-Math.pow(1-cl(x),4),ei=x=>cl(x)**3,io=x=>{x=cl(x);return x<.5?4*x**3:1-Math.pow(-2*x+2,3)/2},bk=(x,s=1.7)=>{x=cl(x);return x==0?0:1+(s+1)*(x-1)**3+s*(x-1)**2},sg=(t,a,d)=>cl((t-a)/d);
const bnc=x=>{x=cl(x);const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
const put=(e,tr,o=1)=>{if(e._b==null)e._b=e.style.transform||'';e.style.transform=tr+' '+e._b;e.style.opacity=o};
const pp=(e,t,a,d=.26)=>{const q=sg(t,a,d);if(e._b==null)e._b=e.style.transform||'';e.style.transform=e._b+` scale(${lp(.3,1,bk(q))})`;e.style.opacity=q>0?cl(q*6):0};
const look=(e,x,y=0)=>e.querySelectorAll('.pu').forEach(p=>p.setAttribute('transform',`translate(${x} ${y})`)),lid=(e,b)=>e.querySelectorAll('.lid').forEach(p=>p.setAttribute('height',28*b));
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return lp(k[i-1][1],k[i][1],io((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]},blink=(t,a)=>{const x=(t-a)/.2;return x<0||x>1?0:Math.sin(x*Math.PI)};
const dotted=(v,d=1)=>v.toFixed(d).replace('.','<span style="margin:0 .045em 0 .05em">.</span>')+'%',cnt=(e,v,q)=>{e.style.opacity=q>0?1:0;e.innerHTML=dotted(v*eo(q))};
const split=e=>{const L=e.innerHTML.split('<br>');e.innerHTML=L.map(l=>`<span style="display:block;overflow:hidden;padding:.06em .06em .2em 0;margin-bottom:-.26em"><span class="ln" style="display:block;width:max-content">${l}</span></span>`).join('');return [...e.querySelectorAll('.ln')]},rise=(l,t,a,d=.32)=>{const q=sg(t,a,d);l.style.transform=`translateY(${(1-eo(q))*125}%)`;l.style.opacity=q>0?1:0};
const mk=()=>{const d=document.createElement('div');d.className='sc';d.innerHTML='<canvas width="2160" height="2700"></canvas>';F.append(d);C=d;g=d.firstChild.getContext('2d',{willReadFrequently:true});g.scale(2,2);return d};
const clear=x=>x.clearRect(0,0,1080,1350),rnd=(()=>{let q=99;return()=>(q=(q*16807)%2147483647)/2147483647})();

const TN=[],W0=['best X','robots.txt','#1','CLAUDE.md','—','10 best CRMs','AGENTS.md','best X','robots.txt','—'];let tun,BALL,NUM,DASH,GX,AR,VB;
const tunnel=(t,dir,al)=>{tun.style.display=al>0?'block':'none';if(al<=0)return;TN.forEach((o,i)=>{const z=((o.z+dir*t)%1+1)%1,p=.22/(z*.95+.05),x=540+Math.cos(o.a)*o.r*p,y=770+Math.sin(o.a)*o.r*p*1.05,s=.1+p*.56;o.e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${o.w*(1-z)*24}deg)`;o.e.style.opacity=al*cl((1-z)*5)*cl(z*14)*cl((y-90*s-335)/70)})};
const READY=(async()=>{await Promise.all(['350 20px H','400 20px H','500 20px H','400 20px T','20px S'].map(f=>document.fonts.load(f)));
 for(let k=0;k<9;k++){sd=7+k*131;const d=mk();await S[k]();const s={d,g,c:d.querySelector('canvas'),e:[...d.children].filter(e=>e.tagName!='CANVAS')};if(k)s.e.pop().remove();else s.e.pop().remove();SC.push(s);const h=s.e.find(e=>e.tagName=='H1');if(h)s.ln=split(h)}

 C=SC[0].d;const I='font:400 124px/.96 H;letter-spacing:-.055em;left:54px;top:44px';add(`<div class="a" style="${I}">We read what<br>your agent reads.</div>`);SC[0].a=split(C.lastElementChild);add(`<div class="a" style="${I};font-size:158px;color:#005cff">We have<br>concerns.</div>`);SC[0].b=split(C.lastElementChild);SC[0].t=split(SC[0].e[9]);
 tun=document.createElement('div');tun.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1350px;z-index:0';F.prepend(tun);
 const SL_=[...Array(34).keys()];for(let i=33;i>0;i--){const j=Math.floor(rnd()*(i+1));[SL_[i],SL_[j]]=[SL_[j],SL_[i]]}const LG=[LI,WK,GH,YA,IG,YT,RD,GO,OA,CL];for(let i=0;i<34;i++){C=tun;if(i%5<3){tile(...LG[Math.floor(i*.6)%10],0,100,200)}else add(`<div class="a" style="font:400 120px/1 H;letter-spacing:-.05em;color:${i%2?K:B}">${W0[Math.floor(i/2.5)%10]}</div>`);const e=C.lastElementChild;e.style.left='0';e.style.top='0';TN.push({e,a:(SL_[i]+rnd()*.8)/34*TAU,r:470+rnd()*330,z:i/34,w:rnd()*2-1})}
 SC[0].c.remove();SC[8].c.remove();
 {const s=SC[1];C=s.d;tile(...LI,374,482,94);GX=C.lastElementChild;GX.style.zIndex=4}

 {const D=[24.6,11.7,9.6,9.4,8.2,4.2,4.0,28.3],a=['#c3d6f8','#cfdffb','#d8e5fc'],b=['#dbe7fc','#e4edfd','#d3e1fa'],Q=[['#0050e6','#005cff','#1a6cff','#0048d0'],a,b,a,b,['#2a2a2a','#3a3a3a','#1c1c1c'],a,['#e3e8f0','#ebeff5','#dbe1ea']],cum=[0];D.forEach(v=>cum.push(cum[cum.length-1]+v));BALL=[];
  for(let L=0;L<11;L++){const m={};for(let k=0;k<1500-L*70;k++){const p=rnd()*100,q=cum.findIndex(c=>c>p)-1,c=Q[q][Math.floor(rnd()*Q[q].length)];(m[c]??={c,q,h:[]}).h.push([p/100*TAU-TAU/4,340-L*20+(rnd()+rnd()-1)*22,72+rnd()*30,(rnd()+rnd()-1)*.32])}BALL.push(...Object.values(m))}}
 VB=vgen(rnd);

 {const v=[19.9,20.1,20.2,20.1,20.3,20.2,20.3,20.2,20.1,20.4,20.4,20.2,20.3,20.1,20.1,20.2,20.1,20.1,20.4,20.1,20.0,20.2,20.3,20.2,20.4,20.0,20.2,20.3,20.4,20.6,20.6,20.7,20.9,20.9,20.8,20.9,21.2,21.1,21.0,22.9,23.0,24.0,26.5,26.1,26.3,27.9,28.4,27.5,26.2];
  DASH=v.map((k,i)=>({k,x:150+i*17.5-(i?11:0),w:i?38-(i==48?11:0):27,y:1090-(k-19)*76,sx:90+rnd()*860,sy:530+rnd()*330,sr:rnd()*6-3}))}
 await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))})();
const hairs=(x,B_,f,w)=>{x.lineCap='round';x.lineWidth=w;for(const b of B_){x.strokeStyle=b.c;x.beginPath();for(const h of b.h)f(x,h,b);x.stroke()}};
const ST=(e,o)=>e.style.opacity=o;
const A=[
 t=>{const s=SC[0],{e}=s,b=t/BT,D=4,ey=e[0],q=sg(b,D,.7),u=cl(b/3.5),suck=ei(sg(b,3.3,.65));
  tunnel(.10*b+.05*u*u*b+.0,-1,b<D?cl(b*3+.5)*(1-suck):0);tun.style.transform=`scale(${1-.96*suck})`;tun.style.transformOrigin='540px 790px';
  const sc=b<D?kf(b,[[0,.44],[2.9,.60],[3.5,.70],[3.95,.40]]):lp(.40,1,bk(q,2.4)),br=b<D?Math.sin(b*TAU)*.012:0,dy=b<D?20:lp(20,0,eo(q));
  put(ey,`translateY(${dy}px) scale(${sc+br},${sc*(b<D&&b>3.5?lp(1,.72,sg(b,3.5,.45)):1)-br})`);ey.style.transformOrigin='50% 50%';
  look(ey,b<D?kf(b,[[0,0],[.35,-27],[.8,-27],[1,0],[1.35,0],[1.6,-27],[1.9,-27],[2.1,-12],[3.6,-12]]):kf(b,[[4,-12],[4.4,0]]),b<D?kf(b,[[1,0],[1.2,-8],[1.4,0],[2.0,0],[2.2,-9],[3.6,-9]]):0);lid(ey,Math.max(blink(t,1.15*BT),blink(t,5.0*BT)));
  s.a.forEach((l,i)=>{if(b<1.9)l.style.transform='none';l.style.opacity=b<1.95?1:0});s.b.forEach((l,i)=>{rise(l,b,2+i*.16,.4);if(b>=3.9||b<2)l.style.opacity=0});
  s.t.forEach((l,i)=>rise(l,b,D+i*.12,.5));
  for(let i=1;i<9;i++)pp(e[i],b,D+.45+i*.09,.5);ST(e[9],1);
  const x=io(sg(b,5.55,.45));if(x>0){const o=1-cl(x*2.2);[ey,e[9],...e.slice(2,9)].forEach(k=>ST(k,o));const G_=e[1];G_.style.transform=`translate(${(374-109)*x}px,${(482-1106)*x}px) rotate(${x*360}deg) scale(${1+.5*Math.sin(x*Math.PI)})`;G_.style.zIndex=3;ST(G_,1)}},
 t=>{const s=SC[1],{e}=s,x=s.g,b=t/BT,out=ei(sg(b,7.5,.5));
  rise(s.ln[0],b,.1,.6);rise(s.ln[1],b,1,.6);ST(GX,b<=.25?1:0);ST(e[1],cl((b-.4)*3));clear(x);
  const hl=cl((b-5.3)*5),im=b>5.3?Math.exp(-(b-5.3)*3.5)*Math.sin((b-5.3)*9):0;
  [11.5,7.6,5.7,4.7].forEach((v,i)=>{const a=[.25,2,3,4][i],n=e[2+i*2],p=e[3+i*2],y=552+i*186,q=eo(sg(b,a+.1,i?1:1.5)),k=i==2?hl:0,mx=(u,w)=>`rgb(${u.map((c,j)=>Math.round(lp(c,w[j],k)))})`;
   n.style.transformOrigin='0 60%';p.style.transformOrigin='100% 60%';if(i)pp(n,b,a,.45);else{const c=eo(sg(b,.25,.7));ST(n,b>.25?1:0);n.style.clipPath=`inset(-5% ${0}% -5% ${74*(1-c)}%)`}pp(p,b,a+.1,.45);p.innerHTML=dotted(v*q);
   if(i==2){n.style.transform+=` scale(${1+im*.14})`;p.style.transform+=` scale(${1+im*.14})`;p.style.color=mx([90,98,114],[0,92,255])}
   x.fillStyle=i==0?B:i==2?mx([169,180,198],[0,92,255]):'#a9b4c6';const h=16+(i==2?Math.max(0,im)*22:0);x.fillRect(62,y+8-h/2,956*v/11.5*q,h)});
  s.d.style.transformOrigin='540px 728px';s.d.style.transform=out?`scale(${1-out}) rotate(${out*40}deg)`:'none'},
 t=>{const s=SC[2],{e}=s,x=s.g,b=t/BT,gr=bk(sg(b,-.1,.8),2),sp=(1-eo(sg(b,-.1,1.1)))*-2.6,ro=ei(sg(b,2.6,.37)),X_=540-1350*ro,rot=sp-ro*4.2,pu=bk(sg(b,.95,.4),2.2)*(1-ro),cx=X_,cy=728;
  clear(x);hairs(x,BALL,(x,h,B_)=>{const wv=Math.sin(h[0]*5+CK*3.2)*.09+Math.sin(h[0]*2-CK*2)*.05+(1-gr)*.7,a=h[0]+rot,off=B_.q==0?pu*26:0,oa=(12.3/100)*TAU-TAU/4+rot,ox=cx+Math.cos(oa)*off,oy=cy+Math.sin(oa)*off,r=h[1]*(.35+.62*gr),l=h[2]*.96*gr*(1+.04*Math.sin(CK*Math.PI)),x0=ox+Math.cos(a)*r,y0=oy+Math.sin(a)*r,a1=a+wv*.5,a2=a+wv+h[3];const xm=x0+Math.cos(a1)*l*.55,ym=y0+Math.sin(a1)*l*.55;x.moveTo(x0,y0);x.quadraticCurveTo(xm,ym,xm+Math.cos(a2)*l*.5,ym+Math.sin(a2)*l*.5)},2.7);
  s.ln.forEach((l,i)=>{rise(l,b,.05+i*.55,.4)});const fo=1-cl(ro*9);
  put(e[1],`translateX(${X_-540}px) scale(${bk(sg(b,-.05,.5))}) rotate(${-ro*240}deg)`);lid(e[1],blink(LB*BT,5.6*BT));look(e[1],kf(b,[[.3,-27],[.75,-27],[.95,0],[2.7,0]]),kf(b,[[.8,0],[1,-7],[2.4,-7],[2.6,0]]));
  const lx=pu*20;pp(e[2],b,.95,.35);e[2].style.transform+=` translate(${lx}px,${-lx}px)`;e[2].style.opacity*=fo;pp(e[3],b,1.1,.35);e[3].style.transform+=` translate(${lx}px,${-lx}px)`;e[3].style.opacity*=fo;for(let i=4;i<10;i++){pp(e[i],b,1.15+i*.07,.35);e[i].style.opacity*=fo}pp(e[10],b,1.85,.35);e[10].style.opacity*=fo},
 t=>{const s=SC[3],{e}=s,b=t/BT;rise(s.ln[0],b,-.1,.35);rise(s.ln[1],b,.3,.35);ST(s.c,cl(b*5)*(1-sg(b,1.85,.1)));
  let al=0;for(let r=0;r<4;r++){const j=3-r,a=j*.25;let sl=0;for(let m=j+1;m<4;m++)sl+=bk(sg(b,m*.25-.02,.22),2);const q=sg(b,a-.02,.2),f=ei(sg(b,1.8+r*.02,.24))*900;for(let c=0;c<3;c++)put(e[1+r*3+c],`translate(${lp(-1100,0,eo(q))}px,${(sl-r)*164+f}px) rotate(${f/900*(r%2?14:-14)}deg)`,q>0?1:0)}
  cnt(e[13],85,sg(b,.8,.55));ST(e[14],cl((b-.85)*6))},
 0,
 t=>{const s=SC[5],{e}=s,b=t/BT;s.ln.forEach((l,i)=>rise(l,b,.3+i*.15,.4));s.d.style.background='none';
  const k=i=>{const a=.75+i*.17;return b>a?Math.exp(-(b-a)*6)*Math.sin((b-a)*16):0};let kick=0;for(let i=0;i<6;i++)kick+=k(i)*2.2;
  [1,2].forEach((i,n)=>{const f=ei(sg(b,2.62+n*.07,.4)),x=Math.max(0,b-(n?.55:.1));if(e[i]._b==null)e[i]._b=e[i].style.transform;e[i].style.transformOrigin=f?'50% 50%':'110px 110px';const sw=(n?12:7)*Math.exp(-2.4*x)*Math.cos(x*6.5)+cl(LB-3)*.7*Math.sin(LB*Math.PI/2+n*2);const zz=n?1:lp(5.2,1,eo(sg(b,-.02,.55)));e[i].style.transform=`translate(${n?lp(760,0,bk(sg(b,.4,.45))):0}px,${f*1300}px) `+e[i]._b+` rotate(${sw+(n?0:kick)+f*(n?38:-38)}deg) scale(${zz})`;ST(e[i],1);
   [...e[i].querySelectorAll('.ic')].forEach((c,j)=>{const a=(n?1.25:.75)+j*(n?.2:.17),q=sg(b,a-.2,.2),r=b>a?Math.exp(-(b-a)*7)*Math.cos((b-a)*18)*.3:0;c.style.transform=`translate(${(1-q)*(n?500:-260+j*70)}px,${(1-q)*900}px) rotate(${(1-q)*200}deg) scale(${lp(2.4,1,q)+r})`;c.style.opacity=q>0?1:0})});
  s.fl.style.display=b<.03?'block':'none'},
 t=>{const s=SC[6],{e}=s,x=s.g,b=t/BT,out=ei(sg(b,7.35,.65)),fo=1-cl(out*5);rise(s.ln[0],b,-.05,.6);rise(s.ln[1],b,2.9,.6);clear(x);
  const q=eo(sg(b,-.05,1.5)),t_=io(sg(b,2.1,.75)),im=b>2.8?Math.exp(-(b-2.8)*2.6)*Math.sin((b-2.8)*8):0,dl=lp(-800,0,q)+lp(-92,0,t_)-Math.max(0,im)*26,dr=lp(900,0,q)+lp(92,0,t_)+Math.max(0,im)*26;
  x.save();x.translate(540,722);x.scale(1,1-out);x.translate(-540,-722);if(out<1)vdraw(x,VB,dl,dr,CK*BT*2.2,cl((b-3)*2.2));x.restore();
  const L_=[1,2],R_=[3,4,5];L_.forEach(i=>put(e[i],`translateX(${dl}px)`,cl((b-.5-i*.3)*3)*fo));R_.forEach(i=>put(e[i],`translateX(${dr}px)`,cl((b-.9-(i-3)*.25)*3)*fo));e[1].innerHTML=Math.round(92*eo(sg(b,.7,1.5)))+'%';
  const p=e[6].firstChild,dq=io(sg(b,3.5,.6));p.setAttribute('stroke-dasharray','1 2');p.setAttribute('stroke-dashoffset',-(1-dq));ST(e[6],dq>.01?fo:0);pp(e[7],b,4,.5);e[7].style.opacity*=fo},
 t=>{const s=SC[7],{e}=s,x=s.g,b=t/BT,out=ei(sg(b,2.66,.34));rise(s.ln[0],b,.05,.4);rise(s.ln[1],b,.45,.4);clear(x);
  const gA=cl((b-.2)*3)*(1-out);x.fillStyle='#d5dfee';x.globalAlpha=gA;[20,22,24,26,28].forEach(k=>x.fillRect(150,1089-(k-19)*76,868*eo(sg(b,.2,.6)),2));x.globalAlpha=1;
  const show=b>1.95&&b<2.75;x.fillStyle='#fff';if(show){x.fillRect(150,1090-9*76+8,320,150);x.fillRect(150,1090-7*76+10,500,60)}
  let cur=19.9;DASH.forEach((d,i)=>{const a=i<39?-.12+i*.013:1.22+(i-39)*.075,q=i<39?io(sg(b,a,.55)):bk(sg(b,a,.14),2.6);if(i>=39&&b>=a)cur=Math.max(cur,d.k);let X_=i<39?lp(d.sx,d.x,q):d.x,Y_=i<39?lp(d.sy,d.y,q)-Math.sin(q*Math.PI)*90:lp(1100,d.y,q),r=i<39?d.sr*(1-q):0,w=d.w;if(i>=39&&b<a)return;if(out){X_=lp(X_,540-w/2,out);Y_=lp(Y_,800,out);r=out*3}x.save();x.translate(X_+w/2,Y_);x.rotate(r);x.fillStyle=i>=39?B:'#8db4ff';x.fillRect(-w/2,-6,w,12);x.restore()});
  for(let i=1;i<6;i++)ST(e[i-1],gA);for(let i=8;i<12;i++)ST(e[i],gA);
  const c=sg(b,1.95,.3);e[6].innerHTML=dotted(28.4);pp(e[6],b,1.9,.35);e[6].style.transformOrigin='0 50%';e[6].style.opacity*=1-cl(out*4);ST(e[7],cl((b-2.0)*6)*(1-cl(out*4)));
  const zm=Math.sin(cl((b-1.1)/1.05)*Math.PI)**1.2*.34;s.d.style.transformOrigin='1018px 700px';s.d.style.transform=`scale(${1+zm})`;s.e[5].style.opacity=1-cl(zm*9)},
 t=>{const s=SC[8],{e}=s,b=t/BT,ey=e[0],E=1.75;e[1]._l??=split(e[1]);e[1]._l.forEach((l,i)=>rise(l,b,.0+i*.18,.45));ST(e[1],1);
  tunnel(.42*b,1,b>.0?1-sg(b,E-.55,.5):0);tun.style.transform='none';
  let g_=0;for(let i=0;i<5;i++){const a=.3+i*.3;if(b>a)g_+=Math.exp(-(b-a)*8)*Math.sin((b-a)*18)*.05}
  const q=bk(sg(b,-.05,.5),2.2);ey.style.transformOrigin='50% 50%';put(ey,`scale(${q*(1+g_)},${q*(1-g_)})`);
  look(ey,kf(b,[[.25,-27],[.45,-27],[.6,0],[.8,0],[.95,-27],[1.2,-27],[1.45,-12],[1.6,-12],[1.85,0]]),kf(b,[[.6,0],[.7,-8],[.85,0],[1.3,0],[1.45,-9],[1.65,-9],[1.85,0]]));lid(ey,blink(t,2.3*BT));}];
window.renderAt=async t=>{await READY;if(!SC[5].fl){const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#005cff;z-index:9';SC[5].d.append(f);SC[5].fl=f}
 let k=0;while(k<7&&t>=CUT[k+1]-1e-6)k++;const pre=.12*BT;SC.forEach(s=>s.d.style.display='none');ORD.forEach((i,p)=>{if(p==k||(p==k+1&&i==7&&t>CUT[p]-pre)){SC[i].d.style.display='block';LB=(t-CUT[p])/BT;CK=t/BT;A[i](warp(i,LB)*BT)}});if(k>0&&k<7)tun.style.display='none';
 const b=t/BT,fr=b-Math.floor(b),pm=b>=12&&b<60&&Math.floor(b)%2==0?.006*Math.exp(-fr*6):0;F.style.transformOrigin='540px 700px';F.style.transform=`scale(${1+pm})`;
 const tg=document.getElementById('tag');tg.innerHTML='The web, the way<br>your agent needs it.';tg.style.color=K;tg.style.opacity=cl((b-62.4)*2);return new Promise(r=>requestAnimationFrame(()=>r()))};
