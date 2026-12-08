// 한서하 — light blue
const HAN='#8fb4ff';
SCENES.H1=()=>{ // 15:10 stairwell, daytime
  const R=rng(501);
  fillAll('#1a1d20');
  const topY=470,botY=1420,cx=512;const n=13;
  // upper landing wall
  ctx.fillStyle=vgrad(120,topY,[[0,'#cfd2cc'],[1,'#b9bdb6']]);ctx.fillRect(200,120,624,topY-120);
  // window with daylight
  const wx=300,wy=170,ww=210,wh=210;ctx.fillStyle=vgrad(wy,wy+wh,[[0,'#eaf3ff'],[1,'#c9ddf5']]);ctx.fillRect(wx,wy,ww,wh);
  ctx.strokeStyle='#8c9088';ctx.lineWidth=8;ctx.strokeRect(wx,wy,ww,wh);ctx.beginPath();ctx.moveTo(wx+ww/2,wy);ctx.lineTo(wx+ww/2,wy+wh);ctx.stroke();
  glow(wx+ww/2,wy+wh/2,260,'#eef6ff',0.55);
  // steel door right + exit sign
  ctx.fillStyle='#5f6a5c';ctx.fillRect(600,200,170,topY-200);ctx.strokeStyle='#3e463c';ctx.lineWidth=4;ctx.strokeRect(600,200,170,topY-200);ctx.fillStyle='#c8ccc4';ctx.fillRect(612,330,10,40);
  rrect(625,140,120,46,4);ctx.fillStyle='#17b26a';ctx.fill();glow(685,163,90,'#3dff9a',0.35);
  ctx.fillStyle='#effff5';ctx.font='700 22px "Noto Sans KR"';ctx.textAlign='center';ctx.fillText('비상구',685,172);ctx.textAlign='left';
  // side walls with mint lower paint along slope
  const leftEdge=y=>lerp(200,-60,(y-topY)/(botY-topY)),rightEdge=y=>lerp(824,1084,(y-topY)/(botY-topY));
  poly([[0,0],[200,120],[200,topY],[0,botY-200],[0,0]],'#c3c6bf');
  poly([[W,0],[824,120],[824,topY],[W,botY-200]],'#b4b8b0');
  poly([[0,760],[200,topY-120],[200,topY],[0,botY]],'#7fae9c');
  poly([[W,760],[824,topY-120],[824,topY],[W,botY]],'#74a291');
  ctx.strokeStyle='#4f7a6b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,760);ctx.lineTo(200,topY-120);ctx.moveTo(W,760);ctx.lineTo(824,topY-120);ctx.stroke();
  // ceiling
  poly([[0,0],[W,0],[824,120],[200,120]],'#d7d9d3');
  // light shafts from window
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[wx,wy+wh],[wx+ww,wy+wh],[640,1300],[220,1300]],lgrad(0,wy+wh,0,1300,[[0,'rgba(220,235,255,0.22)'],[1,'rgba(220,235,255,0)']]));ctx.restore();
  // stairs
  for(let i=n-1;i>=0;i--){const t0=i/n,t1=(i+1)/n;const y0=lerp(topY,botY,Math.pow(t0,1.25)),y1=lerp(topY,botY,Math.pow(t1,1.25));const l0=leftEdge(y0)+40,r0=rightEdge(y0)-40,l1=leftEdge(y1)+40,r1=rightEdge(y1)-40;
    const ym=lerp(y0,y1,0.38);
    poly([[l0,y0],[r0,y0],[lerp(r0,r1,0.38),ym],[lerp(l0,l1,0.38),ym]],lgrad(0,y0,0,ym,[[0,'#9a9d97'],[1,'#8a8d87']]));
    poly([[lerp(l0,l1,0.38),ym],[lerp(r0,r1,0.38),ym],[r1,y1],[l1,y1]],vgrad(ym,y1,[[0,'#6f726d'],[1,'#5d605b']]));
    ctx.fillStyle='#c2a24a';ctx.fillRect(lerp(l0,l1,0.38),ym-3,lerp(r0,r1,0.38)-lerp(l0,l1,0.38),5);
  }
  // handrail
  ctx.strokeStyle='#3d4440';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-20,1010);ctx.lineTo(215,topY-40);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,0.35)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-20,1003);ctx.lineTo(215,topY-46);ctx.stroke();
  // script on a step
  ctx.save();ctx.translate(600,1040);ctx.rotate(-0.08);blurred(8,()=>{ctx.fillStyle='rgba(0,0,0,0.45)';ctx.fillRect(-120,10,250,140);});
  ctx.fillStyle='#f4f2ec';ctx.fillRect(-120,-20,250,150);ctx.fillStyle='#e6e3db';ctx.fillRect(-114,-14,250,150);ctx.fillStyle='#fbfaf6';ctx.fillRect(-120,-20,244,144);
  ctx.fillStyle=hexA(HAN,0.9);ctx.fillRect(-120,-20,10,144);
  ctx.fillStyle='#2b2d33';ctx.font='700 20px "Noto Sans KR"';ctx.fillText('NOX 4주 특집',-92,18);ctx.font='400 14px "Noto Sans KR"';ctx.fillStyle='#6a6d74';ctx.fillText('대본 리딩 · 1회',-92,44);
  for(let i=0;i<3;i++){ctx.fillStyle='rgba(40,40,46,0.18)';ctx.fillRect(-92,66+i*16,150-i*30,5);}ctx.restore();
  tint('#d8e6ff',0.12,'overlay');
  finish({no:'SCENE #01',time:'15:10',place:'7F · STAIRWELL',accent:HAN},HAN,{seed:31,vig:0.55,gr:10});
};
SCENES.H2=()=>{ // 02:00 laundromat
  const R=rng(502);
  fillAll(vgrad(0,H,[[0,'#0d1118'],[1,'#06080c']]));
  // back wall tiles
  ctx.fillStyle='#1a2029';ctx.fillRect(0,150,W,900);
  for(let y=150;y<1050;y+=46){for(let x=(y/46)%2?0:-23;x<W;x+=46){ctx.strokeStyle='rgba(255,255,255,0.03)';ctx.strokeRect(x,y,46,46);}}
  // fluorescent tube
  rrect(180,70,664,22,11);ctx.fillStyle='#f3fbff';ctx.fill();glow(512,82,520,'#dff2ff',0.45);
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[180,92],[844,92],[1024,700],[0,700]],vgrad(92,700,[[0,'rgba(220,240,255,0.14)'],[1,'rgba(220,240,255,0)']]));ctx.restore();
  // window left with neon
  ctx.fillStyle='#04070d';ctx.fillRect(0,180,210,820);
  const RN=rng(3);bokeh(RN,24,{x0:0,x1:210,y0:600,y1:980,r0:4,r1:16,colors:['#ffd59a','#9fc3e8','#ff7a5c'],a0:0.2,a1:0.5});
  ctx.save();ctx.font='700 44px "Noto Sans KR"';ctx.fillStyle='#d8e8ff';ctx.shadowColor=HAN;ctx.shadowBlur=30;ctx.translate(105,420);ctx.textAlign='center';['빨','래','방'].forEach((c,i)=>ctx.fillText(c,0,i*62));ctx.font='500 20px "JetBrains Mono"';ctx.fillText('24H',0,200);ctx.restore();
  glow(105,480,240,HAN,0.35);
  ctx.strokeStyle='#0a0d12';ctx.lineWidth=14;ctx.strokeRect(0,180,210,820);
  // dryers 2x3
  const gx=250,gy=220,cw=250,chh=380;
  for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=gx+c*(cw+12),y=gy+r*(chh+14);
    ctx.fillStyle=lgrad(x,y,x+cw,y+chh,[[0,'#d9dde3'],[1,'#a6adb7']]);rrect(x,y,cw,chh,10);ctx.fill();
    ctx.fillStyle='#2a2f37';ctx.fillRect(x+14,y+16,cw-28,40);ctx.fillStyle='rgba(140,220,170,0.9)';ctx.font='400 16px "JetBrains Mono"';ctx.fillText('00:00',x+24,y+43);
    const dx=x+cw/2,dy=y+chh/2+40,dr=88;ctx.beginPath();ctx.arc(dx,dy,dr+14,0,Math.PI*2);ctx.fillStyle='#7f8791';ctx.fill();
    ctx.beginPath();ctx.arc(dx,dy,dr,0,Math.PI*2);ctx.fillStyle=rgrad(dx-30,dy-30,10,dr,[[0,'#1d2633'],[1,'#05070a']]);ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle='rgba(200,225,255,0.18)';ctx.beginPath();ctx.ellipse(dx-30,dy-40,50,22,-0.6,0,Math.PI*2);ctx.fill();ctx.restore();
    ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(dx,dy,dr,Math.PI*1.1,Math.PI*1.45);ctx.stroke();}
  // floor
  ctx.fillStyle=vgrad(1030,H,[[0,'#14181e'],[1,'#07080a']]);ctx.fillRect(0,1030,W,H-1030);
  withAlpha(0.25,()=>{ctx.save();ctx.translate(0,2060);ctx.scale(1,-1);ctx.drawImage(cv,0,700,W,330,0,700,W,330);ctx.restore();});
  ctx.fillStyle=vgrad(1030,H,[[0,'rgba(7,8,10,0.4)'],[1,'rgba(7,8,10,1)']]);ctx.fillRect(0,1030,W,H-1030);
  // bench
  ctx.fillStyle='#3a2f26';ctx.fillRect(120,1120,820,34);ctx.fillStyle='#2a221b';ctx.fillRect(120,1154,820,14);ctx.fillStyle='#151210';ctx.fillRect(160,1168,22,160);ctx.fillRect(880,1168,22,160);
  ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(120,1120,820,2);
  // two paper cups + steam
  const cup=(x,y)=>{ctx.fillStyle=lgrad(x-34,0,x+34,0,[[0,'#cdb79a'],[0.5,'#f1e6d4'],[1,'#bda68a']]);ctx.beginPath();ctx.moveTo(x-34,y-110);ctx.lineTo(x+34,y-110);ctx.lineTo(x+26,y);ctx.lineTo(x-26,y);ctx.closePath();ctx.fill();
    ctx.fillStyle='#e9dcc6';ctx.beginPath();ctx.ellipse(x,y-110,34,8,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#b89a6c';ctx.beginPath();ctx.ellipse(x,y-109,29,6,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=hexA(HAN,0.6);ctx.fillRect(x-30,y-70,60,14);
    withAlpha(0.35,()=>blurred(10,()=>{ctx.strokeStyle='#ffffff';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x,y-120);ctx.bezierCurveTo(x-30,y-170,x+30,y-210,x-5,y-270);ctx.stroke();}));};
  cup(650,1120);cup(735,1122);
  finish({no:'SCENE #02',time:'02:00',place:'1F · LAUNDROMAT',accent:HAN},HAN,{seed:32,vig:0.6});
};
SCENES.H3=()=>{ // ON AIR studio Q&A
  const R=rng(503);
  fillAll('#04060c');
  // LED wall panels
  for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=40+c*160,y=120+r*120;const a=0.10+0.25*R();ctx.fillStyle=hexA(c%2?HAN:'#5a78d8',a);ctx.fillRect(x,y,150,110);}
  ctx.fillStyle=vgrad(120,720,[[0,'rgba(4,6,12,0)'],[1,'rgba(4,6,12,0.9)']]);ctx.fillRect(0,120,W,600);
  // spotlight cone
  ctx.save();ctx.globalCompositeOperation='lighter';poly([[470,0],[554,0],[760,1120],[264,1120]],vgrad(0,1120,[[0,'rgba(235,242,255,0.38)'],[1,'rgba(235,242,255,0.06)']]));ctx.restore();
  const RD=rng(8);ctx.fillStyle='#fff';for(let i=0;i<140;i++){const y=RD()*1100,t=y/1120;const x=lerp(512,lerp(270,754,RD()),t);ctx.globalAlpha=0.35*RD();ctx.fillRect(x,y,2,2);}ctx.globalAlpha=1;
  // floor + spot circle
  ctx.fillStyle=vgrad(820,H,[[0,'#0d1320'],[1,'#030408']]);ctx.fillRect(0,820,W,H-820);
  ellGlow(512,1120,280,70,'#eef4ff',0.6);
  // stool
  ctx.strokeStyle='#1a1d23';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(452,880);ctx.lineTo(420,1125);ctx.moveTo(572,880);ctx.lineTo(604,1125);ctx.moveTo(512,890);ctx.lineTo(512,1105);ctx.stroke();
  ctx.strokeStyle='#2a2e36';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(512,1010,70,14,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle=lgrad(420,0,604,0,[[0,'#1d2026'],[0.5,'#4a505b'],[1,'#1d2026']]);ctx.beginPath();ctx.ellipse(512,872,98,24,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#0f1115';ctx.fillRect(414,872,196,14);
  // question card on stool
  ctx.save();ctx.translate(520,862);ctx.rotate(0.18);ctx.scale(1,0.42);ctx.fillStyle='#fdfcf8';ctx.fillRect(-60,-80,120,160);ctx.fillStyle=hexA(HAN,1);ctx.font='700 70px "Cormorant Garamond"';ctx.textAlign='center';ctx.fillText('Q.',0,20);ctx.restore();
  // camera foreground left
  ctx.fillStyle='#050608';rrect(-60,900,360,230,20);ctx.fill();ctx.fillRect(40,1130,60,400);rrect(-40,1260,260,60,10);ctx.fill();
  ctx.beginPath();ctx.ellipse(300,1015,40,90,0,0,Math.PI*2);ctx.fillStyle='#0b0d11';ctx.fill();ctx.strokeStyle='rgba(160,180,220,0.3)';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='rgba(160,185,230,0.25)';ctx.fillRect(-60,900,360,3);
  glow(230,930,26,'#ff2a2a',1);ctx.fillStyle='#ff4a4a';ctx.beginPath();ctx.arc(230,930,7,0,Math.PI*2);ctx.fill();
  // ON AIR sign
  rrect(712,60,250,70,8);ctx.fillStyle='#2a0606';ctx.fill();ctx.strokeStyle='#5a1010';ctx.lineWidth=3;ctx.stroke();
  ctx.save();ctx.font='700 36px "JetBrains Mono"';ctx.fillStyle='#ff5a4a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=26;ctx.textAlign='center';ctx.fillText('ON AIR',837,108);ctx.restore();glow(837,95,180,'#ff2a1a',0.3);
  finish({no:'SCENE #03',time:'LIVE',place:'STUDIO · Q&A',accent:HAN},HAN,{seed:33,vig:0.6});
};
SCENES.H4=()=>{ // 22:00 green room
  const R=rng(504);
  fillAll(vgrad(0,H,[[0,'#120f0d'],[1,'#07060a']]));
  ctx.fillStyle='#1b1714';ctx.fillRect(0,0,W,1000);
  // mirror with bulbs
  const mx=130,my=170,mw=620,mh=560;
  ctx.fillStyle='#0b0a0c';ctx.fillRect(mx-40,my-40,mw+80,mh+80);
  ctx.fillStyle=lgrad(mx,my,mx+mw,my+mh,[[0,'#2a2622'],[0.5,'#17181c'],[1,'#101114']]);ctx.fillRect(mx,my,mw,mh);
  // reflection: door ajar with light strip
  ctx.fillStyle='#0c0c0f';ctx.fillRect(mx+380,my+120,150,440);ctx.fillStyle='rgba(255,225,170,0.6)';ctx.fillRect(mx+380,my+120,8,440);glow(mx+384,my+340,120,'#ffd9a0',0.25);
  ctx.fillStyle='rgba(255,255,255,0.05)';poly([[mx+60,my],[mx+180,my],[mx+40,my+mh],[mx-40+40,my+mh]],ctx.fillStyle);
  const bulbs=[];for(let i=0;i<7;i++)bulbs.push([mx+i*(mw/6),my-20]);for(let i=1;i<6;i++){bulbs.push([mx-20,my+i*(mh/6)]);bulbs.push([mx+mw+20,my+i*(mh/6)]);}
  bulbs.forEach(([x,y])=>{glow(x,y,70,'#ffcf8a',0.35);ctx.fillStyle='#fff6e0';ctx.beginPath();ctx.arc(x,y,15,0,Math.PI*2);ctx.fill();});
  // counter
  ctx.fillStyle=lgrad(0,800,0,860,[[0,'#3a312a'],[1,'#221c17']]);ctx.fillRect(40,800,W-80,60);ctx.fillStyle='#120e0b';ctx.fillRect(40,860,W-80,260);
  ctx.fillStyle='rgba(255,220,170,0.25)';ctx.fillRect(40,800,W-80,2);
  // items: brushes cup, bottles
  ctx.fillStyle='#2c2a2f';ctx.fillRect(170,700,46,100);for(let i=0;i<5;i++){ctx.strokeStyle='#bba48a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(180+i*7,700);ctx.lineTo(170+i*10,640-i*6);ctx.stroke();}
  ctx.fillStyle='rgba(220,230,240,0.35)';rrect(250,720,40,80,6);ctx.fill();ctx.fillStyle='rgba(30,30,36,0.9)';ctx.fillRect(258,708,24,14);
  // phone lying flat on counter, screen lit
  poly([[500,818],[640,812],[668,846],[520,854]],'#0a0b0e');poly([[506,820],[634,815],[660,844],[524,850]],lgrad(506,818,660,850,[[0,'#2a4a7a'],[1,'#122440']]));
  poly([[540,826],[612,823],[622,834],[548,838]],'rgba(235,242,255,0.85)');glow(580,834,150,HAN,0.35);
  // sofa foreground with knit sweater
  ctx.fillStyle='#16141a';rrect(-40,1130,1104,420,40);ctx.fill();ctx.fillStyle='#1f1c24';rrect(-40,1080,1104,120,40);ctx.fill();
  ctx.fillStyle='rgba(255,220,170,0.08)';ctx.fillRect(0,1082,W,3);
  ctx.save();ctx.fillStyle=lgrad(300,1100,760,1400,[[0,'#a9c4ef'],[1,'#7f9cc9']]);ctx.beginPath();ctx.moveTo(300,1120);ctx.bezierCurveTo(420,1080,620,1100,760,1140);ctx.lineTo(820,1330);ctx.bezierCurveTo(700,1380,540,1360,420,1400);ctx.bezierCurveTo(360,1300,320,1220,300,1120);ctx.fill();
  ctx.save();ctx.clip();ctx.strokeStyle='rgba(50,70,110,0.28)';ctx.lineWidth=2;for(let yy=1090;yy<1420;yy+=14){for(let xx=280;xx<840;xx+=16){ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+8,yy+8);ctx.lineTo(xx+16,yy);ctx.stroke();}}ctx.restore();
  // sleeve hanging
  ctx.fillStyle='#93b1e0';ctx.beginPath();ctx.moveTo(760,1150);ctx.bezierCurveTo(860,1200,880,1290,866,1350);ctx.lineTo(806,1356);ctx.bezierCurveTo(810,1300,790,1250,740,1200);ctx.fill();ctx.fillStyle='#7f9ccc';rrect(802,1342,70,46,8);ctx.fill();ctx.strokeStyle='rgba(40,60,100,0.35)';ctx.lineWidth=2;for(let k=0;k<7;k++){ctx.beginPath();ctx.moveTo(810+k*9,1346);ctx.lineTo(810+k*9,1384);ctx.stroke();}ctx.restore();
  glow(520,1200,360,'#ffd9a0',0.10);
  finish({no:'SCENE #04',time:'22:00',place:'B1 · GREEN ROOM',accent:HAN},HAN,{seed:34,vig:0.6});
};
