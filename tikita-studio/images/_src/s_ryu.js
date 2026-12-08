// 류시온 — mint
const RYU='#7fd9bf';
function dawScreen(x,y,w,h,R){rrect(x-8,y-8,w+16,h+16,8);ctx.fillStyle='#050607';ctx.fill();ctx.fillStyle='#0b1012';ctx.fillRect(x,y,w,h);
  for(let t=0;t<7;t++){const ty=y+24+t*(h-30)/7;ctx.fillStyle='rgba(255,255,255,0.04)';ctx.fillRect(x,ty,w,1);let cx=x+60+R()*40;while(cx<x+w-40){const cw=lerp(40,160,R());const col=[RYU,'#5fb8ff','#c4b2ff','#ffd36a'][t%4];ctx.fillStyle=hexA(col,0.25);ctx.fillRect(cx,ty+3,cw,(h-30)/7-6);
    ctx.strokeStyle=hexA(col,0.8);ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<cw;k+=3){const a=Math.sin(k*0.3+t)*0.5+R()*0.5;ctx.moveTo(cx+k,ty+(h-30)/14-a*10);ctx.lineTo(cx+k,ty+(h-30)/14+a*10);}ctx.stroke();cx+=cw+lerp(10,60,R());}}
  ctx.fillStyle='#ff5a4a';ctx.fillRect(x+w*0.62,y,2,h);ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fillRect(x,y,58,h);glow(x+w/2,y+h/2,w*0.7,RYU,0.12);}
function speaker(x,y,w,h){ctx.fillStyle=lgrad(x,0,x+w,0,[[0,'#0d0f12'],[1,'#1b1e23']]);rrect(x,y,w,h,8);ctx.fill();ctx.fillStyle='#050607';ctx.beginPath();ctx.arc(x+w/2,y+h*0.66,w*0.33,0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x+w/2,y+h*0.25,w*0.14,0,Math.PI*2);ctx.fillStyle='#08090b';ctx.fill();ctx.stroke();}
SCENES.R1=()=>{ // 02:40 atelier
  const R=rng(801);
  fillAll('#050708');
  // wall with acoustic panels; empty clock hook
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=40+c*192,y=60+r*170;ctx.fillStyle=(r+c)%2?'#0c1112':'#0e1415';ctx.fillRect(x,y,182,160);for(let k=0;k<8;k++){ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(x+k*23,y,3,160);}}
  ctx.strokeStyle='rgba(180,200,195,0.18)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(512,140,60,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#9aa';ctx.fillRect(510,78,4,10); // pale circle where a clock was
  // screens
  dawScreen(110,360,500,300,R);dawScreen(640,390,300,270,R);
  speaker(30,560,120,190);speaker(874,560,120,190);
  // desk
  poly([[0,760],[W,760],[W,H],[0,H]],vgrad(760,H,[[0,'#1a1f21'],[1,'#060708']]));ctx.fillStyle=hexA(RYU,0.35);ctx.fillRect(0,760,W,2);
  ellGlow(450,800,520,90,RYU,0.22);
  // keyboard (synth)
  ctx.save();ctx.translate(512,900);ctx.fillStyle='#0d0f12';rrect(-380,-50,760,110,10);ctx.fill();
  for(let i=0;i<36;i++){ctx.fillStyle='#e8eaec';ctx.fillRect(-360+i*20,-10,18,64);}for(let i=0;i<36;i++){if([1,2,4,5,6].includes(i%7)){ctx.fillStyle='#0b0c0e';ctx.fillRect(-360+i*20-6,-10,12,38);}}
  for(let i=0;i<6;i++){ctx.fillStyle='#2a2d33';ctx.beginPath();ctx.arc(-330+i*40,-32,9,0,Math.PI*2);ctx.fill();}ctx.restore();
  // contract + headphones
  ctx.save();ctx.translate(330,1160);ctx.rotate(-0.1);blurred(14,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(-150,-90,320,220);});ctx.fillStyle='#e9e6df';ctx.fillRect(-160,-110,320,220);
  ctx.fillStyle='#22262a';ctx.font='700 20px "Noto Serif KR"';ctx.fillText('비공개 작사 계약서',-130,-62);for(let i=0;i<5;i++){ctx.fillStyle='rgba(40,40,46,0.3)';ctx.fillRect(-130,-36+i*20,240-(i%2)*40,4);}
  ctx.fillStyle='rgba(40,40,46,0.6)';ctx.font='400 13px "Noto Sans KR"';ctx.fillText('작사  ______ (표기하지 않음)',-130,88);ctx.restore();
  headphones(720,1150,0.95,'#15171b',0.15);
  finish({no:'SCENE #01',time:'02:40',place:'SEONGSU · ATELIER',accent:RYU},RYU,{seed:61,vig:0.6});
};
SCENES.R2=()=>{ // 04:20 whiteboard
  const R=rng(802);
  fillAll('#0b0e0f');
  // whiteboard
  const bx=90,by=150,bw=844,bh=760;ctx.fillStyle='#1c2224';ctx.fillRect(bx-14,by-14,bw+28,bh+28);
  ctx.fillStyle=lgrad(bx,by,bx+bw,by+bh,[[0,'#e9eeed'],[1,'#c9d1cf']]);ctx.fillRect(bx,by,bw,bh);
  // ghosted erased marks
  withAlpha(0.18,()=>blurred(6,()=>{ctx.strokeStyle='#5a6b66';ctx.lineWidth=14;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(bx+60,by+100+i*100);ctx.lineTo(bx+bw-100,by+120+i*96);ctx.stroke();}}));
  // handwritten lines crossed out
  ctx.font='500 30px "Noto Serif KR"';ctx.fillStyle='#1b2a3a';
  const lines=['1절 — 꽃이 지는 건','  네가 날 떠나서가 아니라','  내가 먼저 손을 놓아서','  …다시','떨어지는 게 아니라 내려앉는 거야'];
  lines.forEach((t,i)=>{const y=by+110+i*110;ctx.fillText(t,bx+60,y);if(i<4){ctx.strokeStyle='rgba(200,40,40,0.85)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(bx+50,y-10);for(let x=bx+50;x<bx+60+ctx.measureText(t).width;x+=24){ctx.lineTo(x,y-10+(R()-0.5)*8);}ctx.stroke();}});
  // tally of 7 retakes
  ctx.strokeStyle=hexA('#127a62',1);ctx.lineWidth=5;for(let i=0;i<7;i++){const x=bx+bw-200+i*22;ctx.beginPath();ctx.moveTo(x,by+60);ctx.lineTo(x+(i===4?-90:0),by+60+(i===4?40:60));ctx.stroke();}
  ctx.font='400 18px "JetBrains Mono"';ctx.fillStyle='#127a62';ctx.fillText('TAKE 07',bx+bw-200,by+150);
  // last line circled in mint
  ctx.strokeStyle=hexA('#13a081',1);ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(bx+330,by+110+4*110-10,300,46,-0.02,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(bx,by+bh-30,bw,30);ctx.fillStyle='#2a3133';ctx.fillRect(bx,by+bh,bw,22);
  // floor + trash + crumpled papers
  ctx.fillStyle=vgrad(960,H,[[0,'#121617'],[1,'#050607']]);ctx.fillRect(0,960,W,H-960);
  const crumple=(x,y,r,seed)=>{const RR=rng(seed);ctx.beginPath();for(let a=0;a<Math.PI*2;a+=0.45){const rr=r*lerp(0.75,1.1,RR());ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr*0.85);}ctx.closePath();ctx.fillStyle=rgrad(x-r*0.3,y-r*0.3,2,r,[[0,'#f2f1ec'],[1,'#b9bcb8']]);ctx.fill();ctx.strokeStyle='rgba(0,0,0,0.15)';ctx.lineWidth=1.5;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(x+lerp(-r,r,RR())*0.6,y+lerp(-r,r,RR())*0.6);ctx.lineTo(x+lerp(-r,r,RR())*0.6,y+lerp(-r,r,RR())*0.6);ctx.stroke();}};
  ctx.fillStyle=lgrad(640,0,860,0,[[0,'#1a1f21'],[0.5,'#2c3336'],[1,'#141819']]);ctx.beginPath();ctx.moveTo(640,1060);ctx.lineTo(860,1060);ctx.lineTo(840,1340);ctx.lineTo(660,1340);ctx.closePath();ctx.fill();
  [[690,1050,40,1],[760,1040,44,2],[820,1056,36,3],[730,1010,38,4],[600,1320,34,5],[900,1300,30,6]].forEach(([x,y,r,s])=>crumple(x,y,r,s));
  // one unfolded sheet in light
  ellGlow(330,1220,280,90,'#eafff8',0.25);
  ctx.save();ctx.translate(330,1220);ctx.rotate(0.1);ctx.fillStyle='#ecebe6';ctx.beginPath();ctx.moveTo(-170,-90);ctx.lineTo(150,-110);ctx.lineTo(170,95);ctx.lineTo(-160,110);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,0.12)';ctx.lineWidth=2;[[-120,-90,-60,100],[20,-100,60,100],[-160,0,160,-10]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();});
  ctx.fillStyle='#24303a';ctx.font='500 22px "Noto Serif KR"';ctx.fillText('네가 버린 문장',-120,-20);ctx.fillStyle=hexA('#13a081',1);ctx.fillRect(-120,-8,170,3);ctx.restore();
  finish({no:'SCENE #02',time:'04:20',place:'ATELIER · WHITEBOARD',accent:RYU},RYU,{seed:62,vig:0.6});
};
SCENES.R3=()=>{ // REC — console & vocal booth
  const R=rng(803);
  fillAll('#040607');
  // booth beyond glass, warm
  const gx0=110,gx1=914,gy0=200,gy1=820;
  ctx.fillStyle=vgrad(gy0,gy1,[[0,'#1a1410'],[1,'#2a1e14']]);ctx.fillRect(gx0,gy0,gx1-gx0,gy1-gy0);
  ellGlow(512,420,380,280,'#ffcf8a',0.30);
  // vocal mic with pop filter
  ctx.strokeStyle='#0b0c0e';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(512,820);ctx.lineTo(512,520);ctx.stroke();
  ctx.fillStyle=lgrad(470,0,554,0,[[0,'#1c1e22'],[0.5,'#9aa0a8'],[1,'#1c1e22']]);rrect(470,360,84,170,40);ctx.fill();
  ctx.strokeStyle='rgba(20,20,24,0.8)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(420,430,70,90,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='rgba(20,20,24,0.35)';ctx.fill();
  // member silhouettes soft
  withAlpha(0.55,()=>blurred(16,()=>{ctx.fillStyle='#0a0806';[[260,560],[700,580],[800,600]].forEach(([x,y])=>{ctx.beginPath();ctx.ellipse(x,y,46,58,0,0,Math.PI*2);ctx.fill();ctx.fillRect(x-70,y+50,140,300);});}));
  // glass reflection + frame
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(127,217,191,0.06)';poly([[gx0,gy0],[gx0+160,gy0],[gx0+460,gy1],[gx0+300,gy1]],ctx.fillStyle);ctx.restore();
  ctx.strokeStyle='#020304';ctx.lineWidth=26;ctx.strokeRect(gx0,gy0,gx1-gx0,gy1-gy0);ctx.fillStyle='#020304';ctx.fillRect(0,0,W,gy0-13);ctx.fillRect(0,0,gx0-13,H);ctx.fillRect(gx1+13,0,W,H);
  // REC light
  rrect(820,90,150,62,8);ctx.fillStyle='#2a0606';ctx.fill();ctx.save();ctx.font='700 34px "JetBrains Mono"';ctx.fillStyle='#ff4a3a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=24;ctx.fillText('● REC',832,134);ctx.restore();glow(895,121,150,'#ff2a1a',0.3);
  // console
  consoleFaders(60,860,964,1300,R,RYU,18);
  vuMeters(80,870,300,0,R,[]);
  // monitors on console sides
  dawScreen(20,620,0,0,R);
  ctx.fillStyle='#050607';ctx.fillRect(0,1300,W,240);
  ellGlow(512,1300,520,80,RYU,0.18);
  finish({no:'SCENE #03',time:'REC',place:'B2 · STUDIO B',accent:RYU},RYU,{seed:63,vig:0.6});
};
SCENES.R4=()=>{ // 22:00 desk edge
  const R=rng(804);
  fillAll('#050708');
  // window blinds at back
  for(let i=0;i<30;i++){const y=80+i*24;ctx.fillStyle=i%2?'#0c1112':'#0a0e0f';ctx.fillRect(120,y,784,20);ctx.fillStyle='rgba(127,217,191,0.06)';ctx.fillRect(120,y,784,2);}
  // desk lamp mint
  ctx.strokeStyle='#15191b';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(820,880);ctx.lineTo(760,620);ctx.lineTo(620,520);ctx.stroke();
  ctx.fillStyle='#1b2022';ctx.beginPath();ctx.moveTo(560,470);ctx.lineTo(680,500);ctx.lineTo(650,590);ctx.lineTo(530,560);ctx.closePath();ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[540,560],[650,590],[760,980],[260,980]],vgrad(560,980,[[0,hexA(RYU,0.40)],[1,hexA(RYU,0.06)]]));ctx.restore();glow(595,575,90,RYU,0.7);
  ctx.fillStyle='#0d1012';ctx.beginPath();ctx.ellipse(820,885,70,18,0,0,Math.PI*2);ctx.fill();
  // desk
  poly([[0,880],[W,880],[W,H],[0,H]],vgrad(880,H,[[0,'#1d2224'],[1,'#060708']]));ctx.fillStyle=hexA(RYU,0.35);ctx.fillRect(0,880,W,2);
  ellGlow(500,1000,360,110,RYU,0.30);
  // closed laptop
  ctx.save();ctx.translate(320,1000);ctx.rotate(-0.05);blurred(12,()=>{ctx.fillStyle='rgba(0,0,0,0.75)';ctx.fillRect(-230,-60,480,170);});ctx.fillStyle=lgrad(-240,-80,240,80,[[0,'#3a3f45'],[1,'#1c1f23']]);rrect(-240,-80,480,160,12);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(-236,-78,472,2);ctx.restore();
  // lyric notebook + pen
  ctx.save();ctx.translate(560,1180);ctx.rotate(0.08);blurred(12,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(-200,-110,420,240);});
  ctx.fillStyle='#e9e7e0';ctx.fillRect(-210,-120,420,240);ctx.fillStyle='#cfccc4';ctx.fillRect(-4,-120,8,240);
  ctx.fillStyle='#22303a';ctx.font='500 20px "Noto Serif KR"';ctx.fillText('잔향',-180,-76);for(let i=0;i<5;i++){ctx.fillStyle='rgba(40,40,46,0.28)';ctx.fillRect(-180,-50+i*24,150-(i%2)*30,3);ctx.fillRect(24,-90+i*24,150-(i%3)*25,3);}
  ctx.restore();
  ctx.save();ctx.translate(780,1240);ctx.rotate(-0.7);ctx.fillStyle='#0d0f11';rrect(-110,-8,220,16,8);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fillRect(-100,-6,190,2);ctx.restore();
  // headphones resting
  headphones(860,1020,0.7,'#121416',0.6);
  // glasses
  ctx.save();ctx.translate(200,1250);ctx.rotate(0.2);ctx.strokeStyle='#0b0c0e';ctx.lineWidth=7;rrect(-80,-26,68,52,14);ctx.stroke();rrect(12,-26,68,52,14);ctx.stroke();ctx.beginPath();ctx.moveTo(-12,-8);ctx.quadraticCurveTo(0,-16,12,-8);ctx.stroke();ctx.beginPath();ctx.moveTo(80,-14);ctx.lineTo(150,-40);ctx.stroke();
  ctx.fillStyle='rgba(127,217,191,0.12)';rrect(-78,-24,64,48,12);ctx.fill();rrect(14,-24,64,48,12);ctx.fill();ctx.restore();
  finish({no:'SCENE #04',time:'22:00',place:'ATELIER · DESK',accent:RYU},RYU,{seed:64,vig:0.6});
};
