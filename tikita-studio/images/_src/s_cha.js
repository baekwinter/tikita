// 차선우 — steel blue
const CHA='#6b8fa3', CHA2='#4a78c8';
function P3(X,Y,Z,vx=512,vy=640,f=1000){return[vx+f*X/Z,vy+f*Y/Z];}
SCENES.C2=()=>{ // elevator
  const R=rng(202);
  fillAll('#0a0c10');
  const vx=512,vy=700;
  // door frame
  const D={x0:262,x1:762,y0:330,y1:1330};
  // side walls (mirror/steel)
  poly([[0,0],[D.x0-40,D.y0-90],[D.x0-40,D.y1+40],[0,H]],lgrad(0,0,D.x0,0,[[0,'#1b2028'],[1,'#2a313b']]));
  poly([[W,0],[D.x1+40,D.y0-90],[D.x1+40,D.y1+40],[W,H]],lgrad(W,0,D.x1,0,[[0,'#181c23'],[1,'#2a313b']]));
  // mirror panel reflections on side walls
  ctx.save();poly([[0,120],[D.x0-60,D.y0-40],[D.x0-60,D.y1-10],[0,H-160]],null);ctx.clip();
  ctx.fillStyle=lgrad(0,0,D.x0,0,[[0,'rgba(140,165,195,0.05)'],[0.6,'rgba(170,195,220,0.16)'],[1,'rgba(120,140,170,0.06)']]);ctx.fillRect(0,0,D.x0,H);
  withAlpha(0.35,()=>blurred(14,()=>{ctx.fillStyle='#05070a';ctx.fillRect(70,520,90,640);ctx.beginPath();ctx.ellipse(115,470,46,56,0,0,Math.PI*2);ctx.fill();}));
  ctx.restore();
  ctx.save();poly([[W,120],[D.x1+60,D.y0-40],[D.x1+60,D.y1-10],[W,H-160]],null);ctx.clip();
  ctx.fillStyle=lgrad(W,0,D.x1,0,[[0,'rgba(140,165,195,0.05)'],[0.6,'rgba(170,195,220,0.14)'],[1,'rgba(120,140,170,0.06)']]);ctx.fillRect(D.x1,0,W-D.x1,H);
  ctx.restore();
  // ceiling light panel
  poly([[0,0],[W,0],[D.x1+40,D.y0-90],[D.x0-40,D.y0-90]],vgrad(0,D.y0,[[0,'#101318'],[1,'#1a1f27']]));
  const lp=[[200,40],[824,40],[700,170],[324,170]];poly(lp,vgrad(40,170,[[0,'rgba(235,242,255,0.95)'],[1,'rgba(205,220,240,0.85)']]));glow(512,110,420,'#dfe9ff',0.25);
  // floor
  poly([[0,H],[D.x0-40,D.y1+40],[D.x1+40,D.y1+40],[W,H]],vgrad(D.y1,H,[[0,'#16191e'],[1,'#07080a']]));
  // control panel on right wall
  const cp=[[D.x1+70,640],[D.x1+150,600],[D.x1+150,1060],[D.x1+70,1000]];poly(cp,'#0d1014');
  for(let i=0;i<8;i++){const t=i/7;const y=lerp(660,960,t);const x=D.x1+108;const lit=i===1;ctx.beginPath();ctx.ellipse(x,y-t*16,12,13,0,0,Math.PI*2);ctx.fillStyle=lit?hexA(CHA2,0.9):'#2a2f37';ctx.fill();ctx.strokeStyle=lit?'rgba(220,235,255,0.9)':'rgba(255,255,255,0.15)';ctx.lineWidth=2;ctx.stroke();if(lit)glow(x,y-t*16,40,CHA2,0.6);}
  // doors: brushed steel
  ctx.save();ctx.beginPath();ctx.rect(D.x0,D.y0,D.x1-D.x0,D.y1-D.y0);ctx.clip();
  ctx.fillStyle=lgrad(D.x0,0,D.x1,0,[[0,'#3b434e'],[0.3,'#7c8794'],[0.48,'#a9b4c0'],[0.52,'#9aa5b2'],[0.75,'#6d7884'],[1,'#3a424c']]);ctx.fillRect(D.x0,D.y0,D.x1-D.x0,D.y1-D.y0);
  for(let x=D.x0;x<D.x1;x+=1.5){ctx.fillStyle=`rgba(${R()<0.5?255:0},${R()<0.5?255:0},${R()<0.5?255:0},${R()*0.05})`;ctx.fillRect(x,D.y0,1,D.y1-D.y0);}
  ctx.fillStyle=vgrad(D.y0,D.y1,[[0,'rgba(255,255,255,0.12)'],[0.5,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,0.35)']]);ctx.fillRect(D.x0,D.y0,D.x1-D.x0,D.y1-D.y0);
  // faint reflections of two people, apart
  withAlpha(0.28,()=>blurred(22,()=>{ctx.fillStyle='#10141a';ctx.fillRect(320,640,120,700);ctx.beginPath();ctx.ellipse(380,580,56,70,0,0,Math.PI*2);ctx.fill();ctx.fillRect(590,700,110,640);ctx.beginPath();ctx.ellipse(645,640,50,64,0,0,Math.PI*2);ctx.fill();}));
  ctx.restore();
  // seam
  ctx.fillStyle='#08090b';ctx.fillRect(510,D.y0,4,D.y1-D.y0);ctx.fillStyle='rgba(255,236,200,0.5)';ctx.fillRect(511.5,D.y0,1,D.y1-D.y0);
  // frame
  ctx.strokeStyle='#4a525d';ctx.lineWidth=14;ctx.strokeRect(D.x0-7,D.y0-7,D.x1-D.x0+14,D.y1-D.y0+14);
  // indicator
  const ix=392,iy=212,iw=240,ih=78;rrect(ix,iy,iw,ih,8);ctx.fillStyle='#030304';ctx.fill();ctx.strokeStyle='#3a414b';ctx.lineWidth=3;ctx.stroke();
  ctx.font='500 58px "JetBrains Mono"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.letterSpacing='4px';
  ctx.save();ctx.shadowColor='#ffb35c';ctx.shadowBlur=24;ctx.fillStyle='#ffc47a';ctx.fillText('21',ix+iw/2+24,iy+ih/2+3);ctx.restore();
  ctx.fillStyle='#ffc47a';ctx.beginPath();ctx.moveTo(ix+52,iy+20);ctx.lineTo(ix+72,iy+52);ctx.lineTo(ix+32,iy+52);ctx.closePath();ctx.save();ctx.shadowColor='#ffb35c';ctx.shadowBlur=18;ctx.fill();ctx.restore();
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  // handrail reflection floor line
  ctx.fillStyle='rgba(200,215,235,0.08)';ctx.fillRect(D.x0,D.y1+20,D.x1-D.x0,3);
  finish({no:'SCENE #02',time:'40″',place:'ELEVATOR · 1F→21F',accent:CHA},CHA,{seed:22,vig:0.65});
};
SCENES.C4=()=>{ // NYE 23:50 top-down
  const R=rng(404);
  fillAll(lgrad(0,0,W,H,[[0,'#0e131b'],[0.5,'#070a0f'],[1,'#030406']]));
  // reflection bands of ceiling lights
  withAlpha(0.5,()=>blurred(30,()=>{ctx.fillStyle='rgba(180,205,235,0.25)';ctx.save();ctx.translate(512,768);ctx.rotate(-0.35);ctx.fillRect(-900,-260,1800,70);ctx.fillRect(-900,140,1800,40);ctx.restore();}));
  const fw=[[150,180],[200,420],[930,380],[960,240]];
  // phone
  const ph={x:600,y:150,w:230,h:440,r:34,rot:0.12};
  ctx.save();ctx.translate(ph.x+ph.w/2,ph.y+ph.h/2);ctx.rotate(ph.rot);
  blurred(16,()=>{rrect(-ph.w/2+10,-ph.h/2+18,ph.w,ph.h,ph.r);ctx.fillStyle='rgba(0,0,0,0.8)';ctx.fill();});
  rrect(-ph.w/2,-ph.h/2,ph.w,ph.h,ph.r);ctx.fillStyle='#14171c';ctx.fill();
  rrect(-ph.w/2+8,-ph.h/2+8,ph.w-16,ph.h-16,28);ctx.fillStyle=vgrad(-ph.h/2,ph.h/2,[[0,'#0d1a2c'],[1,'#04070c']]);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='rgba(230,236,245,0.75)';ctx.font='400 15px "Noto Sans KR"';ctx.fillText('12월 31일 목요일',0,-120);
  ctx.font='500 76px "Cormorant Garamond"';ctx.fillStyle='#eef2f8';ctx.save();ctx.shadowColor=hexA(CHA2,0.8);ctx.shadowBlur=20;ctx.fillText('23:50',0,-50);ctx.restore();
  glow(0,-70,170,CHA2,0.25);
  rrect(-90,40,180,54,14);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();ctx.font='400 13px "Noto Sans KR"';ctx.fillStyle='rgba(230,236,245,0.7)';ctx.fillText('서명 기한 10분 전',0,73);
  ctx.restore();ctx.textAlign='left';
  // contract (left) & blank (right)
  const sheet=(cx,cy,w,h,rot,fn)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);blurred(18,()=>{ctx.fillStyle='rgba(0,0,0,0.75)';ctx.fillRect(-w/2+14,-h/2+22,w,h);});ctx.fillStyle=lgrad(-w/2,-h/2,w/2,h/2,[[0,'#ece7de'],[1,'#d3cdc2']]);ctx.fillRect(-w/2,-h/2,w,h);fn&&fn(w,h);ctx.restore();};
  sheet(330,960,360,500,-0.06,(w,h)=>{ctx.fillStyle='#2b2b30';ctx.font='700 22px "Noto Serif KR"';ctx.textAlign='center';ctx.fillText('재 계 약 합 의 서',0,-h/2+58);ctx.textAlign='left';
    for(let i=0;i<12;i++){ctx.fillStyle='rgba(50,50,58,0.35)';ctx.fillRect(-w/2+36,-h/2+100+i*24,(i%4===3?0.5:0.85-R()*0.1)*(w-72),5);}
    ctx.fillStyle='rgba(50,50,58,0.5)';ctx.font='400 14px "Noto Sans KR"';ctx.fillText('서명',-w/2+36,h/2-50);ctx.fillRect(-w/2+80,h/2-52,150,1.5);});
  sheet(690,1000,330,460,0.05,null);
  // pen between
  ctx.save();ctx.translate(520,1010);ctx.rotate(-1.2);ctx.lineCap='round';
  blurred(8,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(-150,8,300,22);});
  ctx.fillStyle=lgrad(0,-11,0,11,[[0,'#2a2d33'],[0.35,'#0d0e11'],[1,'#050506']]);rrect(-150,-11,250,22,11);ctx.fill();
  ctx.fillStyle=lgrad(0,-8,0,8,[[0,'#e6e9ee'],[0.5,'#9aa1ab'],[1,'#5b616b']]);ctx.fillRect(96,-8,18,16);
  ctx.beginPath();ctx.moveTo(114,-7);ctx.lineTo(160,0);ctx.lineTo(114,7);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fillRect(-140,-8,230,2);ctx.restore();
  // cufflink
  ctx.save();ctx.translate(250,1360);blurred(6,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.beginPath();ctx.ellipse(5,8,26,24,0,0,Math.PI*2);ctx.fill();});
  ctx.fillStyle=rgrad(-6,-6,2,26,[[0,'#ffffff'],[0.4,'#b9c0ca'],[1,'#4d535c']]);ctx.beginPath();ctx.ellipse(0,0,24,22,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
  glow(512,980,520,'#fff3dd',0.10);
  finish({no:'SCENE #04',time:'23:50',place:"21F · NEW YEAR'S EVE",accent:CHA},CHA,{seed:24});
};
SCENES.C1=()=>{ // 22:00 21F conference — v2
  const R=rng(111);const vy=600;const P=(X,Y,Z)=>[512+1000*X/Z,vy+1000*Y/Z];
  fillAll('#04060a');
  const wy0=200,wy1=855;
  // sky + city through full-width window
  ctx.fillStyle=vgrad(wy0,wy1,[[0,'#050913'],[0.45,'#0f1c31'],[0.6,'#243650'],[0.63,'#1b2940'],[1,'#0a0f18']]);ctx.fillRect(0,wy0,W,wy1-wy0);
  ellGlow(512,610,700,90,'#d9944f',0.28);
  ctx.save();ctx.beginPath();ctx.rect(0,wy0,W,wy1-wy0);ctx.clip();
  // Namsan
  ctx.fillStyle='#0b1220';ctx.beginPath();ctx.ellipse(250,640,230,70,0,Math.PI,0);ctx.fill();
  ctx.fillStyle='#0a0f19';ctx.fillRect(246,470,9,170);ctx.fillRect(233,478,35,16);ctx.fillRect(249,415,3,58);
  glow(250,414,14,'#ff4040',1);glow(250,486,30,'#dce9ff',0.6);
  skyline(R,{y:650,minH:6,maxH:60,minW:10,maxW:30,color:'#121c2c',winColors:['#f2c27a','#e9e2d0','#9fc3e8'],winP:0.22,winSize:[2,2],gap:[5,6]});
  bokeh(R,220,{x0:0,x1:W,y0:640,y1:760,r0:1,r1:3.5,colors:['#f6c27a','#ffffff','#9fc3e8','#ffb070'],a0:0.35,a1:1});
  skyline(R,{y:740,minH:20,maxH:150,minW:16,maxW:52,color:'#0c1320',winColors:['#f2c27a','#f4efe4','#9fc3e8','#e0a65a'],winP:0.34,winSize:[3,3],gap:[7,8]});
  skyline(R,{y:855,minH:40,maxH:330,minW:40,maxW:110,color:'#070b12',winColors:['#f6d29a','#f4efe4','#a9c9ee'],winP:0.30,winSize:[5,6],gap:[11,13],winA:0.85});
  // car light trails
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const y=lerp(800,848,R());const c=R()<0.5?'#ff4a3a':'#ffe6b0';ctx.fillStyle=lgrad(0,0,W,0,[[0,hexA(c,0)],[0.5,hexA(c,0.55)],[1,hexA(c,0)]]);ctx.fillRect(0,y,W,1.6);}ctx.restore();
  for(let i=0;i<8;i++)glow(lerp(0,W,R()),lerp(460,700,R()),6,'#ff3030',0.9);
  ctx.restore();
  // window reflections of room lights
  glow(380,330,90,'#fff3dc',0.10);glow(650,300,70,'#fff3dc',0.08);
  // mullions
  for(let i=0;i<=6;i++){const x=lerp(-20,W+20,i/6);ctx.fillStyle='#020305';ctx.fillRect(x-5,wy0,10,wy1-wy0);ctx.fillStyle='rgba(150,180,215,0.14)';ctx.fillRect(x+4,wy0,1.2,wy1-wy0);}
  ctx.fillStyle='#020305';ctx.fillRect(0,wy0-8,W,10);ctx.fillRect(0,wy1-4,W,10);
  // ceiling
  ctx.fillStyle=vgrad(0,wy0,[[0,'#020304'],[1,'#0b0d12']]);ctx.fillRect(0,0,W,wy0-6);
  [3.85,4.35,4.85,5.3].forEach(z=>{[-1.3,0,1.3].forEach(X=>{const [x,y]=P(X,-2.2,z);const r=1000*0.11/z;ctx.fillStyle=X===0?'rgba(255,247,230,1)':'rgba(120,130,145,0.5)';ctx.beginPath();ctx.ellipse(x,y,r,r*0.3,0,0,Math.PI*2);ctx.fill();if(X===0)glow(x,y+3,r*3.5,'#fff1d6',0.45);});});
  // floor
  ctx.fillStyle='#040507';ctx.fillRect(0,wy1+5,W,H-wy1);
  // table
  const T=[P(-0.95,0.55,5.25),P(0.95,0.55,5.25),P(0.95,0.55,0.66),P(-0.95,0.55,0.66)];
  poly(T,vgrad(T[0][1],H,[[0,'#151c28'],[0.3,'#0a0e15'],[1,'#030405']]));
  ctx.save();poly(T,null);ctx.clip();
  // reflection of window (flip)
  ctx.save();ctx.globalAlpha=0.45;ctx.filter='blur(4px)';ctx.translate(0,T[0][1]*2+6);ctx.scale(1,-1.6);ctx.drawImage(cv,0,560,W,300,0,T[0][1]*0+ (T[0][1]-300)/1.6*0+ ( (T[0][1]+3) - 300) ,W,300);ctx.restore();
  ctx.fillStyle=vgrad(T[0][1],H,[[0,'rgba(0,0,0,0)'],[0.35,'rgba(3,4,6,0.6)'],[1,'rgba(3,4,6,0.95)']]);ctx.fillRect(0,T[0][1],W,H);
  [3.85,4.35,4.85,5.2,2.6,1.6].forEach(z=>{const [x,y]=P(0,0.55,z);ellGlow(x,y,1000*0.55/z,1000*0.13/z,'#ffe9c8',0.22);});
  ctx.restore();
  ctx.strokeStyle='rgba(190,210,235,0.45)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(...T[0]);ctx.lineTo(...T[1]);ctx.stroke();
  ctx.strokeStyle='rgba(190,210,235,0.12)';ctx.beginPath();ctx.moveTo(...T[1]);ctx.lineTo(...T[2]);ctx.moveTo(...T[0]);ctx.lineTo(...T[3]);ctx.stroke();
  // chairs: backlit silhouettes
  const chair=(X,Z,out=0)=>{const s=X<0?-1:1;const xx=X+s*out;const d=0.3;const a=P(xx,0.1,Z-d),b=P(xx,0.1,Z+d),c=P(xx,0.6,Z+d),e=P(xx,0.6,Z-d);
    ctx.beginPath();ctx.moveTo(a[0],a[1]+10);ctx.quadraticCurveTo(a[0],a[1]-2,(a[0]+b[0])/2,(a[1]+b[1])/2-6);ctx.quadraticCurveTo(b[0],b[1]-2,b[0],b[1]+10);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();
    ctx.fillStyle='#050608';ctx.fill();ctx.save();ctx.clip();ctx.fillStyle=vgrad(Math.min(a[1],b[1])-6,Math.min(a[1],b[1])+18,[[0,'rgba(200,215,235,0.55)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(Math.min(a[0],b[0])-5,Math.min(a[1],b[1])-10,Math.abs(b[0]-a[0])+10,30);ctx.restore();};
  [4.7,3.9,3.1].forEach(z=>{chair(-1.15,z);});[4.7].forEach(z=>chair(1.15,z));
  chair(1.32,3.75,0.05);chair(1.32,2.95,0.12);
  // contract + pen
  const sh=[P(0.0,0.55,1.92),P(0.5,0.55,1.85),P(0.47,0.55,1.24),P(-0.08,0.55,1.3)];
  blurred(12,()=>poly(sh.map(([x,y])=>[x+8,y+12]),'rgba(0,0,0,0.7)'));
  poly(sh,lgrad(sh[0][0],sh[0][1],sh[2][0],sh[2][1],[[0,'#d8d3ca'],[1,'#f1ece3']]));
  for(let i=0;i<9;i++){const v=0.12+i*0.075;ctx.strokeStyle='rgba(60,60,66,0.45)';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(...quadPt(sh,0.1,v));ctx.lineTo(...quadPt(sh,i===8?0.4:0.74-R()*0.12,v));ctx.stroke();}
  ctx.strokeStyle=hexA(CHA2,1);ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(...quadPt(sh,0.86,0.2));for(let t=0.2;t<0.72;t+=0.015){ctx.lineTo(...quadPt(sh,0.86+Math.sin(t*44)*0.025,t));}ctx.stroke();
  const pa=P(-0.46,0.55,1.12),pb=P(-0.02,0.55,1.55),nb=P(0.07,0.55,1.66);
  ctx.save();ctx.lineCap='round';blurred(7,()=>{ctx.strokeStyle='rgba(0,0,0,0.75)';ctx.lineWidth=20;ctx.beginPath();ctx.moveTo(pa[0]+8,pa[1]+14);ctx.lineTo(nb[0]+8,nb[1]+14);ctx.stroke();});
  ctx.strokeStyle='#0b0c0f';ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(...pa);ctx.lineTo(...pb);ctx.stroke();
  ctx.strokeStyle='rgba(225,235,248,0.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pa[0]+3,pa[1]-7);ctx.lineTo(pb[0]-1,pb[1]-7);ctx.stroke();
  ctx.strokeStyle='#cfd3d9';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(...pb);ctx.lineTo(...nb);ctx.stroke();ctx.restore();
  glow(600,1030,300,'#ffeed6',0.12);
  finish({no:'SCENE #01',time:'22:00',place:'21F · CONFERENCE',accent:CHA},CHA,{seed:21,vig:0.6});
};
SCENES.C3=()=>{ // hotel terrace 23:10 — v2
  const R=rng(313);
  fillAll(vgrad(0,H,[[0,'#03050b'],[0.42,'#0b1628'],[0.56,'#1c2f48'],[1,'#05070b']]));
  skyline(R,{y:760,minH:30,maxH:240,minW:20,maxW:64,color:'#0a1220',winColors:['#f2c27a','#f4efe4','#9fc3e8'],winP:0.2,winSize:[3,4],gap:[8,10]});
  ellGlow(560,770,620,110,'#d89a5a',0.25);
  bokeh(R,300,{x0:-40,x1:W+40,y0:760,y1:1120,r0:3,r1:24,colors:['#f6c27a','#ffd9a0','#ffffff','#9fc3e8','#ff8a5c',CHA],a0:0.12,a1:0.55});
  // party glass door at left, ajar
  const fr=[[0,140],[250,230],[250,1180],[0,1290]];
  ctx.save();poly(fr,null);ctx.clip();
  ctx.fillStyle=lgrad(0,0,250,0,[[0,'#5a3a16'],[1,'#2a1a0a']]);ctx.fillRect(0,0,260,H);
  const R2=rng(19);bokeh(R2,50,{x0:0,x1:250,y0:220,y1:760,r0:5,r1:28,colors:['#ffd79a','#ffe9c4','#ffb85a','#fff4dc'],a0:0.25,a1:0.8});
  withAlpha(0.5,()=>blurred(10,()=>{ctx.fillStyle='#1a0f05';ctx.fillRect(40,620,60,560);ctx.beginPath();ctx.ellipse(70,590,30,36,0,0,Math.PI*2);ctx.fill();ctx.fillRect(150,660,54,520);ctx.beginPath();ctx.ellipse(177,632,27,33,0,0,Math.PI*2);ctx.fill();}));
  ctx.restore();
  ctx.strokeStyle='#050403';ctx.lineWidth=18;poly(fr,null,'#050403');ctx.lineWidth=18;ctx.stroke();
  ctx.fillStyle='#c9a46a';ctx.fillRect(226,700,8,120);
  // warm spill on terrace floor
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[0,1290],[250,1180],[700,1536],[0,1536]],lgrad(0,1300,600,1536,[[0,'rgba(255,190,110,0.22)'],[1,'rgba(255,190,110,0)']]));ctx.restore();
  // ledge (top of parapet) seen slightly from above
  const L0=1080,L1=1150;
  poly([[250,L0],[W,L0-22],[W,L1-30],[250,L1]],lgrad(0,L0,0,L1,[[0,'#8d97a4'],[0.15,'#5c6570'],[1,'#2a3038']]));
  poly([[250,L1],[W,L1-30],[W,H],[250,H]],vgrad(L1,H,[[0,'#181c22'],[1,'#07080a']]));
  ctx.fillStyle='rgba(255,255,255,0.55)';poly([[250,L0],[W,L0-22],[W,L0-19],[250,L0+3]],ctx.fillStyle);
  // snow accumulation on ledge
  ctx.fillStyle='rgba(235,242,250,0.55)';for(let x=260;x<W;x+=3){ctx.fillRect(x,lerp(L0,L0-22,(x-250)/(W-250))+1,3,2+Math.random()*2);}
  // business card on ledge
  const card=[[560,1094],[740,1086],[756,1124],[566,1134]];blurred(5,()=>poly(card.map(([x,y])=>[x+5,y+7]),'rgba(0,0,0,0.55)'));
  poly(card,lgrad(560,1090,756,1130,[[0,'#f4f0e9'],[1,'#d9d3c8']]));
  ctx.save();ctx.translate(586,1110);ctx.rotate(-0.04);ctx.fillStyle='rgba(40,40,46,0.65)';ctx.fillRect(0,-8,46,6);ctx.fillStyle='rgba(40,40,46,0.35)';ctx.fillRect(0,4,92,3);ctx.fillRect(0,11,70,3);ctx.restore();
  // champagne flute
  const fx=860,fy=1078;ctx.save();ctx.strokeStyle='rgba(225,235,248,0.8)';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(fx-16,fy-150);ctx.quadraticCurveTo(fx-18,fy-80,fx,fy-62);ctx.quadraticCurveTo(fx+18,fy-80,fx+16,fy-150);ctx.stroke();
  ctx.fillStyle=lgrad(0,fy-120,0,fy-62,[[0,'rgba(240,200,120,0.55)'],[1,'rgba(240,190,100,0.75)']]);ctx.beginPath();ctx.moveTo(fx-15,fy-118);ctx.quadraticCurveTo(fx-16,fy-80,fx,fy-64);ctx.quadraticCurveTo(fx+16,fy-80,fx+15,fy-118);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(fx,fy-62);ctx.lineTo(fx,fy-8);ctx.stroke();ctx.beginPath();ctx.ellipse(fx,fy-6,20,5,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  glow(fx,fy-100,50,'#ffd79a',0.35);
  // snow
  const RS=rng(45);ctx.fillStyle='#ffffff';
  for(let i=0;i<380;i++){const x=RS()*W,y=RS()*H*0.95,r=Math.pow(RS(),3)*3+0.6;ctx.globalAlpha=lerp(0.25,0.9,RS());ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;withAlpha(0.55,()=>blurred(6,()=>{for(let i=0;i<16;i++){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(RS()*W,RS()*H*0.9,lerp(7,13,RS()),0,Math.PI*2);ctx.fill();}}));
  finish({no:'SCENE #03',time:'23:10',place:'HOTEL · TERRACE',accent:CHA},CHA,{seed:23,vig:0.6});
};
