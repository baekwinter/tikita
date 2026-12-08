// 백유한 — pale silver / moon
const BAEK='#cfd6e4';
SCENES.B1=()=>{ // 02:47 ON AIR — writer's POV through glass into booth
  const R=rng(701);
  fillAll('#05070b');
  // booth interior through glass
  const gx0=60,gx1=964,gy0=230,gy1=980;
  ctx.fillStyle=vgrad(gy0,gy1,[[0,'#0b1018'],[1,'#121822']]);ctx.fillRect(gx0,gy0,gx1-gx0,gy1-gy0);
  // acoustic panels
  for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=gx0+20+c*146,y=gy0+20+r*120;ctx.fillStyle=(r+c)%2?'#0e141d':'#111925';ctx.fillRect(x,y,136,110);}
  // booth window to night (moon)
  ctx.fillStyle=vgrad(300,560,[[0,'#0b1626'],[1,'#1a2a40']]);ctx.fillRect(620,280,280,260);glow(800,360,110,'#f2f5ff',0.5);ctx.fillStyle='#f6f8ff';ctx.beginPath();ctx.arc(800,360,26,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(235,240,255,0.25)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(800,360,62,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#05070b';ctx.lineWidth=10;ctx.strokeRect(620,280,280,260);
  // desk in booth + lamp pool
  ctx.fillStyle='#1d222b';ctx.fillRect(gx0,800,gx1-gx0,180);ellGlow(420,820,300,60,'#ffe4b8',0.35);
  // ON AIR lamp
  rrect(150,270,220,64,8);ctx.fillStyle='#2a0606';ctx.fill();ctx.save();ctx.font='700 34px "JetBrains Mono"';ctx.fillStyle='#ff5a4a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=24;ctx.textAlign='center';ctx.fillText('ON AIR',260,315);ctx.restore();glow(260,302,170,'#ff2a1a',0.3);
  // mic + headphones on desk
  studioMic(430,700,1.05);headphones(640,790,0.7,'#22252b',0.1);
  // empty chair silhouette
  ctx.fillStyle='#07090c';rrect(250,640,140,200,24);ctx.fill();
  // glass reflections + frame
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(200,215,240,0.06)';poly([[gx0,gy0],[gx0+180,gy0],[gx0+520,gy1],[gx0+340,gy1]],ctx.fillStyle);ctx.restore();
  vuMeters(600,840,260,110,R,['#9fe0b0','#9fe0b0','#9fe0b0','#9fe0b0']);ctx.globalAlpha=1;
  ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(gx0,gy0,gx1-gx0,gy1-gy0);
  ctx.strokeStyle='#0a0c10';ctx.lineWidth=26;ctx.strokeRect(gx0,gy0,gx1-gx0,gy1-gy0);
  // control room wall
  ctx.fillStyle='#07090c';ctx.fillRect(0,0,W,gy0-13);ctx.fillRect(0,0,gx0-13,H);ctx.fillRect(gx1+13,0,W,H);
  // console foreground
  consoleFaders(80,1010,944,1380,R,'#9fe0b0',16);
  ctx.fillStyle='#050608';ctx.fillRect(0,1380,W,160);
  // printed script with moon mark on console
  ctx.save();ctx.translate(780,1230);ctx.rotate(0.12);ctx.fillStyle='#e9e6df';ctx.fillRect(-90,-60,180,120);for(let i=0;i<5;i++){ctx.fillStyle='rgba(40,40,46,0.3)';ctx.fillRect(-72,-36+i*16,130-(i%2)*30,4);}ctx.restore();
  finish({no:'SCENE #01',time:'02:47',place:'8F · ON AIR',accent:BAEK},BAEK,{seed:51,vig:0.6});
};
SCENES.B2=()=>{ // 3'40" talkback
  const R=rng(702);
  fillAll('#04060a');
  // glass with booth beyond (dim)
  ctx.fillStyle=vgrad(120,760,[[0,'#0a0f17'],[1,'#121a26']]);ctx.fillRect(0,120,W,640);
  withAlpha(0.6,()=>studioMic(560,520,0.9));ellGlow(520,700,300,60,'#ffe4b8',0.18);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(200,215,240,0.05)';poly([[100,120],[260,120],[520,760],[360,760]],ctx.fillStyle);ctx.restore();
  ctx.fillStyle='#07090c';ctx.fillRect(0,0,W,120);ctx.fillRect(0,760,W,30);
  // console close-up
  poly([[0,790],[W,790],[W,H],[0,H]],vgrad(790,H,[[0,'#1a1d22'],[1,'#08090b']]));
  vuMeters(80,820,860,130,R,['#9fe0b0','#9fe0b0','#bfe8ff','#bfe8ff','#9fe0b0','#9fe0b0']);
  for(let i=0;i<10;i++){const x=110+i*84;ctx.strokeStyle='#050607';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,1130);ctx.lineTo(x,1440);ctx.stroke();const fy=lerp(1180,1400,R());ctx.fillStyle='#c9ccd2';ctx.fillRect(x-18,fy-9,36,18);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillRect(x-18,fy-9,36,3);
    for(let j=0;j<2;j++){ctx.fillStyle='#2a2d33';ctx.beginPath();ctx.arc(x,1010+j*50,15,0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,1010+j*50);ctx.lineTo(x+lerp(-10,10,R()),1010+j*50-12);ctx.stroke();}}
  // TALKBACK button lit
  rrect(640,1060,240,70,10);ctx.fillStyle='#e9eef8';ctx.fill();glow(760,1095,200,BAEK,0.6);ctx.fillStyle='#1a1d22';ctx.font='700 22px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('TALKBACK',760,1104);ctx.textAlign='left';
  // countdown display
  rrect(140,1160,260,70,8);ctx.fillStyle='#050607';ctx.fill();ctx.save();ctx.font='500 44px "JetBrains Mono"';ctx.fillStyle='#ffd36a';ctx.shadowColor='#ffb020';ctx.shadowBlur=16;ctx.fillText('03:40',170,1212);ctx.restore();
  // a hand-written note card
  ctx.save();ctx.translate(560,1330);ctx.rotate(-0.06);ctx.fillStyle='#ece9e2';ctx.fillRect(-120,-70,240,140);ctx.fillStyle='#3b4150';ctx.font='500 22px "Noto Serif KR"';ctx.fillText('달무리 님의 사연',-100,-22);for(let i=0;i<3;i++){ctx.fillStyle='rgba(40,40,46,0.3)';ctx.fillRect(-100,4+i*18,180-i*30,4);}ctx.restore();
  finish({no:'SCENE #02',time:'3′40″',place:'TALKBACK · MIC OFF',accent:BAEK},BAEK,{seed:52,vig:0.6});
};
SCENES.B3=()=>{ // 04:15 empty booth, dawn
  const R=rng(703);
  fillAll('#070a10');
  // big window dawn
  const wx0=90,wx1=934,wy0=150,wy1=820;
  ctx.fillStyle=vgrad(wy0,wy1,[[0,'#0b1430'],[0.6,'#213b66'],[0.85,'#4a5f86'],[1,'#7b7a96']]);ctx.fillRect(wx0,wy0,wx1-wx0,wy1-wy0);
  ctx.save();ctx.beginPath();ctx.rect(wx0,wy0,wx1-wx0,wy1-wy0);ctx.clip();
  skyline(R,{y:820,minH:30,maxH:200,minW:24,maxW:70,color:'#0d1426',winColors:['#ffd39a','#e8eefc'],winP:0.06,winSize:[3,4],gap:[9,11]});
  ctx.fillStyle='#fff';for(let i=0;i<40;i++){ctx.globalAlpha=0.5*R();ctx.fillRect(lerp(wx0,wx1,R()),lerp(wy0,500,R()),1.5,1.5);}ctx.globalAlpha=1;
  ctx.restore();ctx.strokeStyle='#04060a';ctx.lineWidth=16;ctx.strokeRect(wx0,wy0,wx1-wx0,wy1-wy0);ctx.fillStyle='#04060a';ctx.fillRect(510,wy0,10,wy1-wy0);
  // desk
  poly([[0,960],[W,960],[W,H],[0,H]],vgrad(960,H,[[0,'#1c212b'],[1,'#07090c']]));ctx.fillStyle='rgba(200,215,240,0.15)';ctx.fillRect(0,960,W,2);
  // mic pulled down, headphones hung on boom
  studioMic(380,980,1.1,0.25);headphones(250,820,0.75,'#2a2e36',-0.3);
  ctx.fillStyle='#0a0c10';rrect(820,860,240,190,30);ctx.fill();ctx.fillStyle='rgba(200,215,240,0.12)';ctx.fillRect(830,862,220,3);
  // mug with steam
  const mx=700,my=1070;ctx.fillStyle=lgrad(mx-60,0,mx+60,0,[[0,'#bfc6d4'],[0.5,'#eef1f6'],[1,'#a9b1c0']]);rrect(mx-60,my-120,120,130,14);ctx.fill();
  ctx.strokeStyle='#cfd5e0';ctx.lineWidth=14;ctx.beginPath();ctx.arc(mx+66,my-60,30,-1.2,1.2);ctx.stroke();ctx.fillStyle='#6b4a2e';ctx.beginPath();ctx.ellipse(mx,my-118,56,10,0,0,Math.PI*2);ctx.fill();
  withAlpha(0.35,()=>blurred(12,()=>{ctx.strokeStyle='#ffffff';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(mx,my-130);ctx.bezierCurveTo(mx-40,my-200,mx+40,my-260,mx,my-340);ctx.stroke();}));
  glow(512,700,600,'#7b8cc0',0.12);
  finish({no:'SCENE #03',time:'04:15',place:'8F · EMPTY BOOTH',accent:BAEK},BAEK,{seed:53,vig:0.55});
};
SCENES.B4=()=>{ // 01:58 New Year — moon halo
  const R=rng(704);
  fillAll(vgrad(0,H,[[0,'#03050c'],[0.6,'#0d1730'],[1,'#05070c']]));
  // moon with halo (달무리)
  const mx=512,my=470;glow(mx,my,420,'#dfe7ff',0.25);
  ctx.strokeStyle='rgba(225,232,255,0.35)';ctx.lineWidth=16;ctx.filter='blur(6px)';ctx.beginPath();ctx.arc(mx,my,250,0,Math.PI*2);ctx.stroke();ctx.filter='none';
  ctx.strokeStyle='rgba(255,220,200,0.12)';ctx.lineWidth=8;ctx.filter='blur(4px)';ctx.beginPath();ctx.arc(mx,my,268,0,Math.PI*2);ctx.stroke();ctx.filter='none';
  ctx.fillStyle=rgrad(mx-20,my-20,10,90,[[0,'#ffffff'],[1,'#dfe5f2']]);ctx.beginPath();ctx.arc(mx,my,82,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(160,170,190,0.25)';[[mx-24,my-14,16],[mx+22,my+20,12],[mx+8,my-34,8]].forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();});
  ctx.fillStyle='#fff';for(let i=0;i<90;i++){ctx.globalAlpha=0.6*R();ctx.fillRect(R()*W,R()*800,1.6,1.6);}ctx.globalAlpha=1;
  // city
  skyline(R,{y:1000,minH:40,maxH:240,minW:24,maxW:80,color:'#070b16',winColors:['#ffd39a','#e8eefc','#9fc3e8'],winP:0.22,winSize:[4,5],gap:[10,12]});
  // window frame (we're in booth)
  ctx.strokeStyle='#020306';ctx.lineWidth=40;ctx.strokeRect(20,40,W-40,1000);ctx.fillStyle='#020306';ctx.fillRect(500,40,24,1000);
  // desk
  poly([[0,1040],[W,1040],[W,H],[0,H]],vgrad(1040,H,[[0,'#151a24'],[1,'#05070a']]));ctx.fillStyle='rgba(220,230,255,0.25)';ctx.fillRect(0,1040,W,2);
  // reflection of moon on desk
  ellGlow(512,1100,260,26,'#dfe7ff',0.25);
  // letter with one line
  ctx.save();ctx.translate(560,1230);ctx.rotate(-0.04);blurred(14,()=>{ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(-200,-100,420,230);});
  ctx.fillStyle=lgrad(-200,-110,200,110,[[0,'#f2efe8'],[1,'#d9d5cc']]);ctx.fillRect(-210,-110,420,220);
  ctx.fillStyle='#2f3542';ctx.font='500 17px "Noto Sans KR"';ctx.fillText('보낸 사람  달무리',-180,-60);ctx.fillStyle='rgba(40,40,46,0.25)';ctx.fillRect(-180,-44,360,1.5);
  ctx.font='500 26px "Noto Serif KR"';ctx.fillStyle='#1f2430';ctx.fillText('제목: 마지막 사연',-180,0);
  ctx.font='400 15px "Noto Sans KR"';ctx.fillStyle='rgba(40,40,46,0.5)';ctx.fillText('(본문 없음)',-180,40);
  ctx.strokeStyle='rgba(120,130,150,0.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(150,60,26,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(150,60,14,0,Math.PI*2);ctx.fillStyle='rgba(120,130,150,0.5)';ctx.fill();
  ctx.restore();
  // mic edge silhouette left
  withAlpha(0.95,()=>studioMic(120,1000,1.0,0.1));
  finish({no:'SCENE #04',time:'01:58',place:'NEW YEAR · LAST LETTER',accent:BAEK},BAEK,{seed:54,vig:0.55});
};
