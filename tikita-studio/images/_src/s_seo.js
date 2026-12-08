// 서이준 — sage
const SEO='#a9bdb4';
SCENES.S1=()=>{ // 21:00 B2 studio
  const R=rng(601);const vy=640;
  fillAll('#07090a');
  // mirror back wall
  const my0=200,my1=900;ctx.fillStyle=vgrad(my0,my1,[[0,'#141a1a'],[1,'#0c100f']]);ctx.fillRect(0,my0,W,my1-my0);
  // reflection: mirrored floor + light strip in mirror
  ctx.save();ctx.beginPath();ctx.rect(0,my0,W,my1-my0);ctx.clip();
  for(let i=-12;i<=12;i++){ctx.strokeStyle='rgba(170,140,100,0.10)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(512+i*20,my1-80);ctx.lineTo(512+i*80,my1);ctx.stroke();}
  ctx.fillStyle='rgba(160,130,95,0.16)';ctx.fillRect(0,my1-80,W,80);
  rrect(380,my0+70,264,10,5);ctx.fillStyle='rgba(235,248,240,0.6)';ctx.fill();glow(512,my0+75,200,'#e6fff2',0.12);
  ctx.restore();
  for(let i=1;i<4;i++){ctx.fillStyle='#030404';ctx.fillRect(i*W/4-3,my0,6,my1-my0);}
  ctx.fillStyle='rgba(220,240,230,0.08)';poly([[120,my0],[250,my0],[90,my1],[-40,my1]],ctx.fillStyle);
  // barre
  ctx.strokeStyle='#6d5a43';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(0,640);ctx.lineTo(W,640);ctx.stroke();ctx.strokeStyle='rgba(255,230,190,0.3)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,636);ctx.lineTo(W,636);ctx.stroke();
  // ceiling
  ctx.fillStyle='#030405';ctx.fillRect(0,0,W,my0);
  for(let i=0;i<3;i++){const y=60+i*50;rrect(300-i*60,y,424+i*120,12,6);ctx.fillStyle=i===2?'rgba(240,255,248,0.95)':'rgba(80,90,88,0.6)';ctx.fill();}
  glow(512,166,420,'#eafff4',0.35);
  // wooden floor in perspective
  const fy=my1;ctx.fillStyle=vgrad(fy,H,[[0,'#3b2c1f'],[0.4,'#5a412b'],[1,'#2a1e14']]);ctx.fillRect(0,fy,W,H-fy);
  for(let i=-30;i<=30;i++){const xb=512+i*120,xt=512+i*16;ctx.strokeStyle='rgba(20,12,6,0.45)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(xt,fy);ctx.lineTo(xb,H);ctx.stroke();}
  for(let k=1;k<14;k++){const y=fy+(H-fy)*Math.pow(k/14,1.7);ctx.strokeStyle='rgba(20,12,6,0.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  ellGlow(512,1060,520,160,'#f4e6cf',0.22);
  // tape marks
  const tape=(x,y,s)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,0.35);ctx.rotate(Math.PI/4);ctx.fillStyle='rgba(240,240,232,0.85)';ctx.fillRect(-s,-5,2*s,10);ctx.fillRect(-5,-s,10,2*s);ctx.restore();};
  tape(330,1020,40);tape(700,1020,40);tape(512,1180,55);tape(210,1320,70);tape(820,1320,70);
  // speaker
  ctx.fillStyle='#0b0c0d';rrect(820,700,150,230,10);ctx.fill();ctx.fillStyle='#16181a';ctx.beginPath();ctx.arc(895,780,44,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(895,880,24,0,Math.PI*2);ctx.fill();
  capThreeQuarter(560,1230,1.15);
  finish({no:'SCENE #01',time:'21:00',place:'B2 · STUDIO B',accent:SEO},SEO,{seed:41,vig:0.6});
};
SCENES.S2=()=>{ // 00:00 alley — v2
  const R=rng(612);
  fillAll('#06090b');
  // sky strip
  ctx.fillStyle=vgrad(0,320,[[0,'#070c10'],[1,'#16232a']]);ctx.fillRect(330,0,360,330);
  const LW=[[0,-40],[380,300],[380,1000],[0,1260]],RW=[[W,-40],[640,300],[640,1000],[W,1260]];
  const wall=(q,base,seed,flip)=>{const RR=rng(seed);poly(q,lgrad(q[0][0],0,q[1][0],0,[[0,base],[1,mix(base,'#000000',0.45)]]));
    ctx.save();poly(q,null);ctx.clip();
    for(let k=0;k<40;k++){const v=k/40;ctx.strokeStyle='rgba(0,0,0,0.12)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...quadPt([q[0],q[1],q[2],q[3]],0,v));ctx.lineTo(...quadPt([q[0],q[1],q[2],q[3]],1,v));ctx.stroke();}
    const cols=[0.06,0.2,0.33,0.44,0.53,0.61,0.68,0.74,0.79,0.84];
    cols.forEach((u,ci)=>{for(let r=0;r<6;r++){const v0=0.08+r*0.12;const sq=subQuad(q,u,v0,u+(0.07-ci*0.005),v0+0.07);const lit=RR()<0.35;
      poly(sq,lit?hexA(RR()<0.65?'#ffcf8a':'#cfe6ff',lerp(0.45,0.85,RR())):'rgba(10,14,16,0.9)');if(!lit){poly(sq,null,'rgba(140,160,170,0.15)');}}});
    // sign box & AC units
    const sg=subQuad(q,0.12,0.78,0.3,0.86);poly(sg,hexA(SEO,0.55));glow(...quadPt(q,0.21,0.82),90,SEO,0.25);
    const ac=subQuad(q,0.5,0.82,0.6,0.9);poly(ac,'#2b3133');
    ctx.restore();};
  wall(LW,'#20282b',5);wall(RW,'#1a2124',6);
  // far cross street glow + subway sign
  ctx.fillStyle=vgrad(300,1000,[[0,'#0c1418'],[1,'#1a2226']]);ctx.fillRect(380,330,260,670);
  ellGlow(512,960,220,80,'#ffd7a0',0.35);rrect(470,820,84,34,6);ctx.fillStyle='rgba(110,190,255,0.85)';ctx.fill();glow(512,837,120,'#6fc0ff',0.35);
  // power lines
  ctx.strokeStyle='rgba(0,0,0,0.85)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(330,120+i*26);ctx.quadraticCurveTo(512,190+i*26,690,110+i*30);ctx.stroke();}
  // street lamp ahead right
  ctx.fillStyle='#07090a';ctx.fillRect(600,420,9,600);ctx.beginPath();ctx.moveTo(604,428);ctx.quadraticCurveTo(604,390,560,390);ctx.lineTo(560,397);ctx.quadraticCurveTo(598,397,598,428);ctx.fill();
  ctx.fillStyle='#fff2d2';ctx.beginPath();ctx.ellipse(552,400,18,6,0,0,Math.PI*2);ctx.fill();glow(552,404,90,'#ffe7b8',0.85);
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[536,404],[568,404],[690,1060],[400,1060]],vgrad(404,1060,[[0,'rgba(255,232,190,0.30)'],[1,'rgba(255,232,190,0.05)']]));ctx.restore();
  // ground
  poly([[0,1260],[380,1000],[640,1000],[W,1260],[W,H],[0,H]],vgrad(1000,H,[[0,'#151a1b'],[1,'#07090a']]));
  ellGlow(545,1060,180,40,'#ffe0a8',0.45);
  withAlpha(0.4,()=>blurred(6,()=>{ctx.fillStyle='#ffe7b8';ctx.fillRect(546,1070,10,180);ctx.fillStyle='#6fc0ff';ctx.fillRect(500,1010,24,90);}));
  // warm light behind camera on ground
  ellGlow(512,1560,700,260,'#ffd9a0',0.22);
  // long shadow of a walker behind, cast forward
  withAlpha(0.8,()=>blurred(3,()=>{ctx.fillStyle='#020303';ctx.beginPath();
    ctx.moveTo(430,H);ctx.lineTo(500,1290);ctx.lineTo(492,1180);ctx.quadraticCurveTo(488,1120,500,1095);ctx.quadraticCurveTo(512,1070,524,1095);ctx.quadraticCurveTo(536,1120,532,1180);ctx.lineTo(526,1290);ctx.lineTo(600,H);ctx.lineTo(548,H);ctx.lineTo(513,1330);ctx.lineTo(482,H);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.ellipse(512,1072,15,22,0,0,Math.PI*2);ctx.fill();}));
  // mist & snow
  ctx.fillStyle=vgrad(800,1150,[[0,'rgba(180,200,195,0)'],[0.5,'rgba(180,200,195,0.07)'],[1,'rgba(180,200,195,0)']]);ctx.fillRect(0,800,W,350);
  const RS=rng(46);ctx.fillStyle='#fff';for(let i=0;i<220;i++){ctx.globalAlpha=lerp(0.2,0.8,RS());ctx.beginPath();ctx.arc(RS()*W,RS()*H*0.9,Math.pow(RS(),3)*2.6+0.5,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
  finish({no:'SCENE #02',time:'00:00',place:'ALLEY · 10 STEPS',accent:SEO},SEO,{seed:42,vig:0.6});
};
SCENES.S3=()=>{ // lift-fall-catch: top-down sneakers in spotlight
  const R=rng(603);
  fillAll('#1c140d');
  // planks top-down
  for(let x=0;x<W;x+=86){const c=mix('#4a3522','#6a4d31',R());ctx.fillStyle=c;ctx.fillRect(x,0,86,H);let y=-R()*400;while(y<H){const l=lerp(300,700,R());ctx.fillStyle='rgba(15,9,4,0.5)';ctx.fillRect(x,y,86,2);y+=l;}
    ctx.fillStyle='rgba(15,9,4,0.6)';ctx.fillRect(x,0,2,H);for(let k=0;k<6;k++){ctx.strokeStyle='rgba(30,18,8,0.18)';ctx.lineWidth=1.5;ctx.beginPath();const ox=x+R()*86;ctx.moveTo(ox,0);ctx.bezierCurveTo(ox+10,H/3,ox-10,2*H/3,ox+5,H);ctx.stroke();}}
  // darken & spotlight
  ctx.fillStyle='rgba(5,4,3,0.72)';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=rgrad(512,700,40,520,[[0,'rgba(255,240,215,0.42)'],[0.7,'rgba(255,240,215,0.18)'],[1,'rgba(255,240,215,0)']]);ctx.fillRect(0,0,W,H);ctx.restore();
  // tape numbers 8
  ctx.save();ctx.translate(250,330);ctx.rotate(-0.2);ctx.fillStyle='rgba(235,235,225,0.75)';ctx.fillRect(-30,-6,60,12);ctx.font='700 30px "JetBrains Mono"';ctx.fillText('8',-9,-16);ctx.restore();
  // sneakers
  const shoe=(x,y,rot,len,col,sole,lace)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    blurred(10,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.beginPath();ctx.ellipse(8,14,len*0.52,len*0.22,0,0,Math.PI*2);ctx.fill();});
    ctx.fillStyle=sole;ctx.beginPath();ctx.ellipse(0,0,len*0.5,len*0.2,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(-len*0.02,0,len*0.45,len*0.165,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=mix(col,'#000000',0.35);ctx.beginPath();ctx.ellipse(-len*0.2,0,len*0.13,len*0.09,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=lace;ctx.lineWidth=3;for(let i=0;i<5;i++){const lx=-len*0.02+i*len*0.06;ctx.beginPath();ctx.moveTo(lx,-len*0.07);ctx.lineTo(lx+len*0.03,len*0.07);ctx.stroke();}
    ctx.restore();};
  sneakerTop(440,600,Math.PI/2+0.06,270,'#17191b','#e8e6e1','#cfd6d2',true);sneakerTop(560,610,Math.PI/2-0.05,270,'#17191b','#e8e6e1','#cfd6d2');
  sneakerTop(450,860,-Math.PI/2+0.1,225,'#efeee9','#d4d1c9',hexA(SEO,1));sneakerTop(565,850,-Math.PI/2-0.06,225,'#efeee9','#d4d1c9',hexA(SEO,1),true);
  // dust
  const RD=rng(12);ctx.fillStyle='#fff6e6';for(let i=0;i<160;i++){const a=RD()*Math.PI*2,r=Math.sqrt(RD())*460;ctx.globalAlpha=0.5*RD();ctx.beginPath();ctx.arc(512+Math.cos(a)*r,700+Math.sin(a)*r*1.1,RD()*2.2,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
  towelFold(800,1220,250,170,0.35,'#9fb3a9');
  ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fillRect(0,0,W,H*0.12);
  finish({no:'SCENE #03',time:'5·6·7·8',place:'LIFT · FALL · CATCH',accent:SEO},SEO,{seed:43,vig:0.55});
};
SCENES.S4=()=>{ // 01:00 stairwell one step
  const R=rng(604);
  fillAll('#0a0c0c');
  // steps receding up
  for(let i=7;i>=0;i--){const y=lerp(980,180,i/7),h=lerp(300,70,i/7);const w=lerp(1300,500,i/7);const x=512-w/2;
    ctx.fillStyle=vgrad(y-h*0.4,y,[[0,mix('#2a2e2d','#1a1d1c',i/7)],[1,mix('#3b403e','#222625',i/7)]]);ctx.fillRect(x,y-h*0.45,w,h*0.45);
    ctx.fillStyle=mix('#1b1e1d','#101211',i/7);ctx.fillRect(x,y,w,h*0.55);
    ctx.fillStyle='rgba(200,170,80,0.55)';ctx.fillRect(x,y-h*0.45,w,3);}
  // green exit glow from top
  glow(512,60,520,'#3dff9a',0.18);ctx.fillStyle='rgba(20,60,40,0.25)';ctx.fillRect(0,0,W,500);
  // the near step (big) where items sit
  ctx.fillStyle=vgrad(980,1330,[[0,'#444a47'],[1,'#2c302e']]);ctx.fillRect(-40,980,1104,350);ctx.fillStyle='#151817';ctx.fillRect(-40,1330,1104,210);ctx.fillStyle='rgba(210,180,90,0.6)';ctx.fillRect(-40,980,1104,4);
  ellGlow(512,1120,520,180,'#e6fff2',0.12);
  // two water bottles side by side
  const bottle=(x,y,h)=>{ctx.save();blurred(10,()=>{ctx.fillStyle='rgba(0,0,0,0.6)';ctx.beginPath();ctx.ellipse(x+18,y+8,48,14,0,0,Math.PI*2);ctx.fill();});
    ctx.fillStyle=lgrad(x-38,0,x+38,0,[[0,'rgba(170,200,215,0.35)'],[0.3,'rgba(235,248,255,0.65)'],[0.6,'rgba(170,200,215,0.3)'],[1,'rgba(120,150,165,0.4)']]);
    rrect(x-38,y-h,76,h,16);ctx.fill();ctx.fillStyle='rgba(120,170,200,0.35)';ctx.fillRect(x-38,y-h*0.55,76,h*0.55-8);
    ctx.fillStyle=hexA(SEO,0.95);ctx.fillRect(x-38,y-h*0.62,76,44);ctx.fillStyle='#e9efec';rrect(x-18,y-h-30,36,32,5);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillRect(x-24,y-h+12,6,h-30);ctx.restore();};
  bottle(450,1110,230);bottle(560,1112,230);
  capThreeQuarter(780,1080,0.95);
  towelFold(230,1150,240,300,-0.08,'#b9c4be');
  finish({no:'SCENE #04',time:'01:00',place:'STAIRWELL · ONE STEP',accent:SEO},SEO,{seed:44,vig:0.6});
};
