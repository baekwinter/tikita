const W=1024,H=1536;
const cv=document.getElementById('c'); const ctx=cv.getContext('2d');
const SCENES={};
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hexA(hex,a=1){const h=hex.replace('#','');const n=parseInt(h.length===3?h.split('').map(c=>c+c).join(''):h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
function mix(h1,h2,t){const p=h=>{const n=parseInt(h.replace('#',''),16);return[n>>16&255,n>>8&255,n&255]};const a=p(h1),b=p(h2);const c=a.map((v,i)=>Math.round(v+(b[i]-v)*t));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');}
function vgrad(y0,y1,stops){const g=ctx.createLinearGradient(0,y0,0,y1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function lgrad(x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function rgrad(x,y,r0,r1,stops){const g=ctx.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;}
function fillAll(style){ctx.fillStyle=style;ctx.fillRect(0,0,W,H);}
function glow(x,y,r,color,a=1,comp='lighter'){ctx.save();ctx.globalCompositeOperation=comp;ctx.fillStyle=rgrad(x,y,0,r,[[0,hexA(color,a)],[0.35,hexA(color,a*0.35)],[1,hexA(color,0)]]);ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
function ellGlow(x,y,rx,ry,color,a=1,comp='lighter'){ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);glow(0,0,rx,color,a,comp);ctx.restore();}
function poly(pts,style,stroke){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(style){ctx.fillStyle=style;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}}
function rrect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function blurred(px,fn){ctx.save();ctx.filter=`blur(${px}px)`;fn();ctx.restore();}
function withAlpha(a,fn){ctx.save();ctx.globalAlpha=a;fn();ctx.restore();}
function lerp(a,b,t){return a+(b-a)*t;}
// perspective: point on a quad (tl,tr,br,bl) at u,v in [0,1]
function quadPt(q,u,v){const [tl,tr,br,bl]=q;const top=[lerp(tl[0],tr[0],u),lerp(tl[1],tr[1],u)];const bot=[lerp(bl[0],br[0],u),lerp(bl[1],br[1],u)];return[lerp(top[0],bot[0],v),lerp(top[1],bot[1],v)];}
function subQuad(q,u0,v0,u1,v1){return[quadPt(q,u0,v0),quadPt(q,u1,v0),quadPt(q,u1,v1),quadPt(q,u0,v1)];}
function skyline(R,{y,minH,maxH,minW,maxW,color,winColors,winP=0.3,winA=0.9,x0=-40,x1=W+40,winSize=[5,7],gap=[10,12]}){
  let x=x0;const bs=[];
  while(x<x1){const w=lerp(minW,maxW,R());const h=lerp(minH,maxH,Math.pow(R(),1.4));bs.push({x,w,h});x+=w+(R()<0.25?R()*14:0);}
  bs.forEach(b=>{ctx.fillStyle=color;ctx.fillRect(b.x,y-b.h,b.w,b.h+2);
    if(R()<0.12){ctx.fillRect(b.x+b.w*0.45,y-b.h-lerp(10,40,R()),2,40);}
    const [ww,wh]=winSize,[gx,gy]=gap;
    for(let wy=y-b.h+8;wy<y-6;wy+=gy){for(let wx=b.x+5;wx<b.x+b.w-ww-3;wx+=gx){if(R()<winP){ctx.fillStyle=hexA(winColors[Math.floor(R()*winColors.length)],winA*lerp(0.35,1,R()));ctx.fillRect(wx,wy,ww,wh);}}}
  });return bs;}
function bokeh(R,n,{x0=0,x1=W,y0=0,y1=H,r0=6,r1=30,colors,a0=0.15,a1=0.6}){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x=lerp(x0,x1,R()),y=lerp(y0,y1,R()),r=lerp(r0,r1,Math.pow(R(),2)),c=colors[Math.floor(R()*colors.length)],a=lerp(a0,a1,R());ctx.fillStyle=rgrad(x,y,0,r,[[0,hexA(c,a)],[0.7,hexA(c,a*0.8)],[1,hexA(c,0)]]);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}ctx.restore();}
function grain(amount=14,seed=7){const R=rng(seed);const id=ctx.getImageData(0,0,W,H);const d=id.data;for(let i=0;i<d.length;i+=4){const n=(R()-0.5)*amount;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}ctx.putImageData(id,0,0);}
function vignette(a=0.75,inner=0.35){ctx.save();ctx.fillStyle=rgrad(W/2,H*0.48,W*inner,H*0.78,[[0,'rgba(0,0,0,0)'],[1,`rgba(0,0,0,${a})`]]);ctx.fillRect(0,0,W,H);ctx.restore();}
function tint(color,a=0.12,comp='soft-light'){ctx.save();ctx.globalCompositeOperation=comp;ctx.fillStyle=hexA(color,a);ctx.fillRect(0,0,W,H);ctx.restore();}
function caption({no,time,place,accent}){
  ctx.save();
  ctx.fillStyle=vgrad(H-260,H,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,0.72)']]);ctx.fillRect(0,H-260,W,260);
  ctx.textBaseline='alphabetic';
  ctx.font='500 64px "Cormorant Garamond"';ctx.fillStyle=hexA(accent,0.85);ctx.letterSpacing='6px';
  ctx.fillText(time,64,H-104);
  ctx.font='400 17px "JetBrains Mono"';ctx.letterSpacing='5px';ctx.fillStyle='rgba(238,234,231,0.62)';
  ctx.fillText(place,66,H-66);
  ctx.textAlign='right';ctx.fillStyle=hexA(accent,0.8);ctx.fillText(no,W-62,H-66);
  ctx.fillStyle='rgba(238,234,231,0.18)';ctx.fillRect(66,H-92,W-128,1);
  ctx.restore();}
function finish(cap,accent,{vig=0.7,gr=12,seed=11}={}){vignette(vig);tint(accent,0.10);caption(cap);grain(gr,seed);}
function capThreeQuarter(x,y,s,col='#16181a',brim='#0b0c0d'){ // baseball cap seen from front-above
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  blurred(10,()=>{ctx.fillStyle='rgba(0,0,0,0.6)';ctx.beginPath();ctx.ellipse(10,40,120,34,0,0,Math.PI*2);ctx.fill();});
  // brim
  ctx.fillStyle=mix(col,'#ffffff',0.06);ctx.beginPath();ctx.moveTo(-100,18);ctx.bezierCurveTo(-110,120,110,120,100,18);ctx.bezierCurveTo(60,36,-60,36,-100,18);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.28)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-100,20);ctx.bezierCurveTo(-108,116,108,116,100,20);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-80,34);ctx.bezierCurveTo(-82,96,82,96,80,34);ctx.stroke();
  // crown
  ctx.fillStyle=rgrad(-20,-60,10,130,[[0,mix(col,'#ffffff',0.18)],[0.6,col],[1,mix(col,'#000000',0.5)]]);
  ctx.beginPath();ctx.moveTo(-98,22);ctx.bezierCurveTo(-105,-60,-40,-95,0,-95);ctx.bezierCurveTo(40,-95,105,-60,98,22);ctx.bezierCurveTo(60,32,-60,32,-98,22);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=2;
  [[-0.0,0],[-45,0],[45,0]].forEach(([dx])=>{ctx.beginPath();ctx.moveTo(0,-93);ctx.quadraticCurveTo(dx*1.1,-40,dx*1.6,26);ctx.stroke();});
  ctx.fillStyle=mix(col,'#ffffff',0.1);ctx.beginPath();ctx.ellipse(0,-93,9,4,0,0,Math.PI*2);ctx.fill();
  ctx.restore();}
function sneakerTop(x,y,rot,len,upper,sole,lace,left=false){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);if(left)ctx.scale(1,-1);
  const L=len,Wd=len*0.36;
  const path=()=>{ctx.beginPath();ctx.moveTo(-L*0.5,0);ctx.bezierCurveTo(-L*0.5,-Wd*0.42,-L*0.3,-Wd*0.46,-L*0.1,-Wd*0.40);ctx.bezierCurveTo(L*0.1,-Wd*0.36,L*0.2,-Wd*0.55,L*0.38,-Wd*0.46);ctx.bezierCurveTo(L*0.52,-Wd*0.36,L*0.52,Wd*0.30,L*0.38,Wd*0.40);ctx.bezierCurveTo(L*0.2,Wd*0.48,L*0.05,Wd*0.36,-L*0.1,Wd*0.38);ctx.bezierCurveTo(-L*0.3,Wd*0.44,-L*0.5,Wd*0.40,-L*0.5,0);ctx.closePath();};
  blurred(10,()=>{ctx.save();ctx.translate(8,12);path();ctx.fillStyle='rgba(0,0,0,0.75)';ctx.fill();ctx.restore();});
  path();ctx.fillStyle=sole;ctx.fill();
  ctx.save();ctx.scale(0.92,0.84);path();ctx.fillStyle=upper;ctx.fill();ctx.restore();
  // toe cap
  ctx.save();ctx.beginPath();ctx.ellipse(L*0.34,0,L*0.12,Wd*0.32,0,0,Math.PI*2);ctx.fillStyle=mix(upper,'#ffffff',0.12);ctx.fill();ctx.restore();
  // collar opening
  ctx.fillStyle=mix(upper,'#000000',0.6);ctx.beginPath();ctx.ellipse(-L*0.28,0,L*0.15,Wd*0.25,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=mix(upper,'#ffffff',0.06);ctx.beginPath();ctx.ellipse(-L*0.12,0,L*0.06,Wd*0.2,0,0,Math.PI*2);ctx.fill(); // tongue
  ctx.strokeStyle=lace;ctx.lineWidth=Math.max(2,len*0.013);for(let i=0;i<5;i++){const lx=-L*0.06+i*L*0.055;ctx.beginPath();ctx.moveTo(lx,-Wd*0.17);ctx.lineTo(lx+L*0.03,Wd*0.17);ctx.moveTo(lx,Wd*0.17);ctx.lineTo(lx+L*0.03,-Wd*0.17);ctx.stroke();}
  ctx.restore();}
function towelFold(x,y,w,h,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);
  blurred(10,()=>{ctx.fillStyle='rgba(0,0,0,0.55)';rrect(-w/2+8,-h/2+12,w,h,18);ctx.fill();});
  rrect(-w/2,-h/2,w,h,18);ctx.fillStyle=lgrad(-w/2,-h/2,w/2,h/2,[[0,mix(col,'#ffffff',0.15)],[1,mix(col,'#000000',0.25)]]);ctx.fill();
  ctx.save();ctx.clip();const R=rng(99);for(let i=0;i<2600;i++){ctx.fillStyle=R()<0.5?'rgba(255,255,255,0.10)':'rgba(0,0,0,0.10)';ctx.fillRect(-w/2+R()*w,-h/2+R()*h,2,2);}
  ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(-w/2,-h*0.08,w,6);ctx.fillStyle='rgba(255,255,255,0.15)';ctx.fillRect(-w/2,-h*0.08+6,w,3);
  ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(-w/2,h/2-26,w,10);ctx.restore();ctx.restore();}
function studioMic(x,y,s,rot=0){ // broadcast mic on boom, pointing left-down
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.strokeStyle='#15171b';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(260,-260);ctx.lineTo(120,-120);ctx.lineTo(60,-40);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(256,-266);ctx.lineTo(116,-126);ctx.stroke();
  ctx.save();ctx.translate(0,0);ctx.rotate(-0.6);
  ctx.fillStyle=lgrad(-40,0,40,0,[[0,'#0d0e11'],[0.4,'#3a3e46'],[0.6,'#22252b'],[1,'#0a0b0d']]);rrect(-42,-120,84,190,40);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<8;i++)ctx.fillRect(-36,-104+i*12,72,3);
  ctx.strokeStyle='#4a4f58';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,20,60,24,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();ctx.restore();}
function headphones(x,y,s,col='#1a1c20',rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.strokeStyle=col;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,90,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-2,96,Math.PI*1.1,Math.PI*1.9);ctx.stroke();
  [[-90,10],[90,10]].forEach(([dx,dy])=>{ctx.fillStyle=col;rrect(dx-26,dy-8,52,84,22);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.08)';rrect(dx-20,dy,40,66,18);ctx.fill();});
  ctx.restore();}
function consoleFaders(x0,y0,x1,y1,R,ledCol,n=14){ // console top seen at angle
  poly([[x0,y0],[x1,y0],[x1+60,y1],[x0-60,y1]],vgrad(y0,y1,[[0,'#16181c'],[1,'#0a0b0d']]));
  for(let i=0;i<n;i++){const t=(i+0.5)/n;const xa=lerp(x0,x1,t),xb=lerp(x0-60,x1+60,t);
    ctx.strokeStyle='#050607';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(lerp(xa,xb,0.35),lerp(y0,y1,0.35));ctx.lineTo(lerp(xa,xb,0.9),lerp(y0,y1,0.9));ctx.stroke();
    const k=lerp(0.4,0.85,R());const fx=lerp(xa,xb,k),fy=lerp(y0,y1,k);ctx.fillStyle='#c9ccd2';ctx.fillRect(fx-9,fy-5,18,10);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillRect(fx-9,fy-5,18,2);
    for(let j=0;j<3;j++){const kx=lerp(xa,xb,0.08+j*0.08),ky=lerp(y0,y1,0.08+j*0.08);ctx.fillStyle='#2a2d33';ctx.beginPath();ctx.arc(kx,ky,6+j,0,Math.PI*2);ctx.fill();}
    if(R()<0.5){const lx=lerp(xa,xb,0.3),ly=lerp(y0,y1,0.3);ctx.fillStyle=hexA(ledCol,0.9);ctx.fillRect(lx-3,ly-2,6,4);glow(lx,ly,10,ledCol,0.5);}}}
function vuMeters(x,y,w,h,R,cols){for(let i=0;i<cols.length;i++){const bx=x+i*(w/cols.length)+6;const bw=w/cols.length-12;rrect(bx,y,bw,h,4);ctx.fillStyle='#050607';ctx.fill();const lv=lerp(0.3,0.9,R());for(let s=0;s<12;s++){if(s/12>lv)break;const c=s>9?'#ff5a4a':s>7?'#ffd36a':cols[i];ctx.fillStyle=hexA(c,0.9);ctx.fillRect(bx+4,y+h-8-s*(h-12)/12,bw-8,(h-12)/12-3);}glow(bx+bw/2,y+h*0.6,bw,cols[i],0.12);}}
