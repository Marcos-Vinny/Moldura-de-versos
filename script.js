const $=id=>document.getElementById(id);
const W=1080;
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,a)=>a[r()*a.length|0];
function edge(r,H,d){const s=r()*(W+H)*2,o=Math.pow(r(),1.6)*d;
 if(s<W)return[s,o];if(s<W+H)return[W-o,s-W];if(s<2*W+H)return[s-W-H,H-o];return[o,s-2*W-H]}
function dot(c,x,y,rad,col,a=1){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,rad,0,7);c.fill();c.globalAlpha=1}
function leaf(c,x,y,len,ang,col,a=.9){c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len/2,-len/3,len,0);c.quadraticCurveTo(len/2,len/3,0,0);c.fill();c.restore()}
function flower(c,r,x,y,s,col,mid){const n=5+(r()*4|0),a=r()*7;for(let i=0;i<n;i++)leaf(c,x,y,s,a+i*6.283/n,col,.85);for(let i=0;i<n;i++)leaf(c,x,y,s*.55,a+(i+.5)*6.283/n,"#fff",.35);dot(c,x,y,s*.18,mid)}
function vines(c,r,H,col,tip){const flip=r()<.5;for(const [cx,cy,dx,dy] of [[0,0,1,1],[W,H,-1,-1]]){for(const horiz of [true,false]){
 const L=(horiz?W:H)*(.65+r()*.25),ph=r()*7;let px,py;
 for(let t=0;t<=L;t+=14){const w=45+Math.sin(t/90+ph)*25;const x=horiz?cx+dx*(flip?W*0+t:t):cx+dx*w,y=horiz?cy+dy*w:cy+dy*t;
  if(t){c.strokeStyle=col;c.lineWidth=5*(1-t/L)+1;c.beginPath();c.moveTo(px,py);c.lineTo(x,y);c.stroke();
   if(t%42==0){const base=Math.atan2(y-py,x-px);const s=(35+r()*35)*(1-t/L*.5);leaf(c,x,y,s,base+(t%84?1:-1)*(.7+r()*.5),col);if(r()<.28)tip(x+(r()-.5)*40,y+(r()-.5)*40,1-t/L*.5)}}
  px=x;py=y}}}}
const grad=(c,x0,y0,x1,y1,cs)=>{const g=c.createLinearGradient(x0,y0,x1,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
const fundo=(c,H,cs)=>{c.fillStyle=grad(c,0,0,0,H,cs);c.fillRect(0,0,W,H)};
function luz(c,x,y,R,col,a){const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,col);g.addColorStop(1,col+"00");c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.globalAlpha=1}
function folhaRica(c,x,y,ang,L,c1,c2,a=1){c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=a;c.fillStyle=grad(c,0,-L*.3,L*.3,L*.3,[c1,c2]);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.15,-L*.42,L*.65,-L*.32,L,0);c.bezierCurveTo(L*.65,L*.32,L*.15,L*.42,0,0);c.fill();
 c.strokeStyle="rgba(255,255,230,.35)";c.lineWidth=Math.max(.8,L*.012);c.beginPath();c.moveTo(0,0);c.lineTo(L*.9,0);for(let k=.2;k<.75;k+=.15)for(const d of[-1,1]){c.moveTo(L*k,0);c.quadraticCurveTo(L*(k+.08),d*L*.06,L*(k+.15),d*L*.17*(1-k*.5))}c.stroke();c.restore()}
function petalaRedonda(c,x,y,ang,L,w,c1,c2){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=grad(c,0,0,L,0,[c1,c2]);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.2,-w,L*1.05,-w,L,-w*.12);c.quadraticCurveTo(L*.93,0,L,w*.12);c.bezierCurveTo(L*1.05,w,L*.2,w,0,0);c.fill();c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.2;c.stroke();c.restore()}
function rosa(c,r,x,y,R,p){luz(c,x+R*.12,y+R*.18,R*1.35,"#000000",.3);const a=r()*7;
 for(let k=0;k<5;k++){const n=7-(k>2?2:0),q=R*(1-k*.17);for(let i=0;i<n;i++)petalaRedonda(c,x,y,a+k*.55+i*6.283/n+(r()-.5)*.2,q,q*.62,p[0],k%2?p[1]:p[2])}
 dot(c,x,y,R*.17,p[0]);c.strokeStyle=p[2];c.lineWidth=Math.max(1.5,R*.035);for(let i=0;i<5;i++){c.beginPath();c.arc(x+(r()-.5)*R*.08,y+(r()-.5)*R*.08,R*(.05+i*.045),a+i*2.1,a+i*2.1+3.6);c.stroke()}}
function margarida(c,r,x,y,R,c1,c2){luz(c,x+R*.1,y+R*.15,R*1.2,"#000000",.22);const a=r()*7,n=13+(r()*6|0);for(const[k,e]of[[.5,1],[0,.82]])for(let i=0;i<n;i++)petalaRedonda(c,x,y,a+(i+k)*6.283/n,R*e*(.9+r()*.2),R*.16,c1,c2);
 dot(c,x,y,R*.27,"#b86b0a");for(let i=1;i<60;i++){const d=Math.sqrt(i/60)*R*.25,t=i*2.39996;dot(c,x+Math.cos(t)*d,y+Math.sin(t)*d,R*.028,i%3?"#ffcf3a":"#fff0a0")}}
function ramo(c,r,x,y,ang,L,cor,fol){let px=x,py=y,a=ang;const n=11;for(let i=0;i<n;i++){a+=(r()-.5)*.35;const nx=px+Math.cos(a)*L/n,ny=py+Math.sin(a)*L/n;c.strokeStyle=cor;c.lineWidth=7*(1-i/n)+1;c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();
 for(const d of[-1,1])if(r()<.8)folhaRica(c,nx,ny,a+d*(.6+r()*.5),(45+r()*50)*(1-i/n*.55),pick(r,fol),fol[0]);px=nx;py=ny}}
function brilhos(c,r,H,n,col,faixa){for(let i=0;i<n;i++){const[x,y]=edge(r,H,faixa),s=1+r()*3.5;luz(c,x,y,s*5,col,.5);dot(c,x,y,s*.7,col,.9)}}
function montanha(c,r,H,base,amp,col){c.fillStyle=col;c.beginPath();c.moveTo(0,H);let y=base;for(let x=0;x<=W+40;x+=40){y+=(r()-.5)*amp;y+=(base-y)*.25;c.lineTo(x,y)}c.lineTo(W,H);c.fill()}
function pinheiro(c,x,y,h,col){c.fillStyle=col;for(let i=0;i<5;i++){const t=y-h+i*h*.17,w=h*(.08+i*.045);c.beginPath();c.moveTo(x,t);c.lineTo(x+w,t+h*.27);c.lineTo(x-w,t+h*.27);c.fill()}c.fillRect(x-2,y-h*.1,4,h*.12)}
function lua(c,x,y,R){luz(c,x,y,R*4,"#cfe0ff",.4);dot(c,x,y,R,"#f6f0d8");c.save();c.beginPath();c.arc(x,y,R,0,7);c.clip();for(const[a,b,s]of[[-.3,-.2,.22],[.35,.25,.3],[-.15,.5,.15],[.45,-.4,.12],[-.55,.2,.1]])dot(c,x+a*R,y+b*R,s*R,"#cbc3a8",.55);luz(c,x+R*.6,y+R*.4,R*1.5,"#3a3f63",.7);c.restore()}
function arvore(c,r,x,y,a,l,w,n,col){const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2+(r()-.5)*l*.35,(y+y2)/2+(r()-.5)*l*.35,x2,y2);c.stroke();
 if(n){arvore(c,r,x2,y2,a+(r()-.5)*.55,l*.77,w*.65,n-1,col);arvore(c,r,x2,y2,a+(r()<.5?-1:1)*(.55+r()*.55),l*.6,w*.48,n-1,col)}}
function coracao(c,x,y,s,ang,c1,c2,a){c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=a;const g=c.createRadialGradient(-s*.4,-s*.4,s*.05,0,0,s*1.4);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.beginPath();c.moveTo(0,s*.85);c.bezierCurveTo(-s*1.55,-s*.15,-s*.65,-s*1.2,0,-s*.42);c.bezierCurveTo(s*.65,-s*1.2,s*1.55,-s*.15,0,s*.85);c.fill();c.globalAlpha=a*.6;c.fillStyle="#fff";c.beginPath();c.ellipse(-s*.45,-s*.38,s*.24,s*.12,-.6,0,7);c.fill();c.restore()}
const temas=[
["Jardim",(c,r,H,seed)=>{const p=pick(r,[[["#fff8f1","#f8e3dc"],["#8c1f3f","#d9536f","#ffb3bd"],["#d96a4a","#f6a57e","#ffe0c6"],"#3b1f28"],[["#f4f6ff","#dde3fa"],["#3b3f94","#7d74cf","#cfc2f5"],["#a0457f","#d678b0","#f8c7e0"],"#1f2347"],[["#17302b","#08150f"],["#9c2542","#e0617a","#ffc2c9"],["#c98a2b","#f0bf5a","#ffe9b0"],"#fff3e6"]]);
 fundo(c,H,p[0]);for(let i=0;i<24;i++){const[x,y]=edge(r,H,300);luz(c,x,y,90+r()*160,pick(r,[p[1][2],p[2][2]]),.22)}
 const verde=["#2f5a37","#5f8a4a","#8fae63"],m=seed%3;
 const buque=(x,y,dx,dy,R)=>{const d=Math.atan2(dy,dx);for(const a of[-.8,-.35,.35,.8])ramo(c,r,x,y,d+a,R*3.6+r()*90,"#3f6540",verde);for(let i=0;i<18;i++)folhaRica(c,x+dx*r()*R*1.5,y+dy*r()*R*1.5,r()*7,70+r()*70,pick(r,verde),"#234a2c");
  margarida(c,r,x+dx*R*2.2,y+dy*R*.2,R*.55,"#e9dcc8","#ffffff");margarida(c,r,x+dx*R*.2,y+dy*R*2.25,R*.5,"#e9dcc8","#ffffff");rosa(c,r,x+dx*R*1.4,y+dy*R*.35,R*.62,p[2]);rosa(c,r,x+dx*R*.35,y+dy*R*1.4,R*.66,p[2]);rosa(c,r,x+dx*R*.35,y+dy*R*.35,R,p[1])};
 if(m===0){buque(20,20,1,1,155);buque(W-20,H-20,-1,-1,165)}else if(m===1){buque(15,H-15,1,-1,150);buque(W-15,H-15,-1,-1,140);buque(W-15,15,-1,1,95);buque(15,15,1,1,80)}
 else{const pos=[];for(let x=0;x<=W;x+=135)pos.push([x,25],[W-x,H-25]);for(let y=145;y<H-100;y+=H/9)pos.push([18,y],[W-18,H-y]);for(const[x,y]of pos)for(let i=0;i<4;i++)folhaRica(c,x,y,r()*7,60+r()*60,pick(r,verde),"#234a2c");
  pos.forEach(([x,y],i)=>i%3===2?margarida(c,r,x,y,55+r()*20,"#e9dcc8","#ffffff"):rosa(c,r,x,y,52+r()*30,p[1+i%2]))}
 for(let i=0;i<30;i++){const[x,y]=edge(r,H,230);petalaRedonda(c,x,y,r()*7,14+r()*22,8+r()*6,p[1][1],p[1][2])}return p[3]}],
["Noite estrelada",(c,r,H,seed)=>{const p=pick(r,[[["#050a24","#1b2260","#4a3f8c"],["#6a5cff","#ff6fb5","#36c5f0"]],[["#10031f","#341450","#8a3b6b"],["#b44cff","#ff8a5c","#5b6cff"]],[["#01131c","#073545","#1d6f6c"],["#2ee6b0","#3aa0ff","#a0ff8a"]]]);
 fundo(c,H,p[0]);for(let i=0;i<55;i++){const t=r(),x=t*W+(r()-.5)*260,y=(seed%2?t:1-t)*H*.75+(r()-.5)*260;luz(c,x,y,70+r()*190,pick(r,p[1]),.12)}
 for(let i=0;i<1100;i++){const[x,y]=r()<.6?edge(r,H,260):[r()*W,r()*H];dot(c,x,y,r()*r()*2.4+.4,"#fff",r()*.8+.15)}
 for(let i=0;i<34;i++){const[x,y]=edge(r,H,170),s=10+r()*r()*34;luz(c,x,y,s*1.8,"#bcd4ff",.6);c.fillStyle="#fffbe8";c.beginPath();c.moveTo(x,y-s);for(const[a,b]of[[x+s,y],[x,y+s],[x-s,y],[x,y-s]])c.quadraticCurveTo(x,y,a,b);c.fill()}
 const e=r()<.5;lua(c,e?150:W-150,145,72);
 for(let i=0;i<2;i++){const x=e?W-80-i*190:300+i*130,y=60+i*75;c.strokeStyle=grad(c,x-220,y+85,x,y,["#ffffff00","#ffffff"]);c.lineWidth=3;c.beginPath();c.moveTo(x-220,y+85);c.lineTo(x,y);c.stroke();luz(c,x,y,22,"#ffffff",.9)}
 montanha(c,r,H,H-175,75,"#2a2c5ecc");montanha(c,r,H,H-110,60,"#141638");montanha(c,r,H,H-55,30,"#070918");
 for(let x=-10;x<W+20;x+=24+r()*20){const lado=Math.abs(x-W/2)/(W/2);pinheiro(c,x,H-15+r()*20,50+r()*60+lado*lado*140,"#04060f")}
 brilhos(c,r,H,26,"#ffe58a",230);return"#f6f3ff"}],
["Aquarela",(c,r,H,seed)=>{fundo(c,H,["#fffdf8","#fbf5ec"]);const p=pick(r,[["#d93f6e","#f29a6b","#9d5fb8","#f6c453"],["#1f78c1","#1fb5a3","#6f63c9","#8fd3e8"],["#e08a1e","#c4442f","#6f9440","#f0c24b"],["#7b2d8e","#e0457b","#3552a8","#f59db5"]]);
 const mancha=(x,y,R,col,a)=>{const base=Array.from({length:18},()=>.65+r()*.6);for(let k=0;k<7;k++){c.globalAlpha=a;c.fillStyle=c.strokeStyle=col;c.beginPath();const pt=base.map((q,i)=>{const t=i/18*6.283,d=R*q*(.88+r()*.24);return[x+Math.cos(t)*d,y+Math.sin(t)*d]}),meio=(i)=>[(pt[i][0]+pt[(i+1)%18][0])/2,(pt[i][1]+pt[(i+1)%18][1])/2];c.moveTo(...meio(17));pt.forEach((v,i)=>c.quadraticCurveTo(...v,...meio(i)));c.closePath();c.fill();if(k<2){c.globalAlpha=a*1.6;c.lineWidth=2.5;c.stroke()}}c.globalAlpha=1};
 for(let i=0;i<42;i++){const[x,y]=edge(r,H,90);mancha(x,y,60+r()*130,pick(r,p),.06)}
 const m=seed%2,cantos=m?[[40,40],[W-40,H-40]]:[[W-40,40],[40,H-40]];
 for(const[x,y]of cantos){const d=Math.atan2(H/2-y,W/2-x);for(const a of[-.85,-.4,.45,.9])ramo(c,r,x,y,d+a,300+r()*200,"#6d7f5a99",["#7f9f7088","#49705a99","#a9bd8a88"]);
  for(let f=0;f<4;f++){const fx=x+(f?(r()-.5)*340:0),fy=y+(f?(r()-.5)*340:0),R=f?45+r()*40:125,col=pick(r,p),a=r()*7;for(let i=0;i<6;i++)for(let k=0;k<2;k++)mancha(fx+Math.cos(a+i*1.047)*R*.55,fy+Math.sin(a+i*1.047)*R*.55,R*(.45-k*.17),col,.075);mancha(fx,fy,R*.22,"#8a4a12",.14);for(let i=0;i<22;i++)dot(c,fx+(r()-.5)*R*.45,fy+(r()-.5)*R*.45,2+r()*3,"#d99a1e",.9)}}
 for(let i=0;i<280;i++){const[x,y]=edge(r,H,190);dot(c,x,y,r()*r()*7+1,pick(r,p),.3+r()*.5)}
 for(let i=0;i<110;i++){const[x,y]=edge(r,H,210);c.save();c.translate(x,y);c.rotate(r()*7);c.fillStyle=grad(c,-5,-5,5,5,["#fff0a8","#b8860b"]);c.fillRect(-r()*6,-r()*4,3+r()*8,2+r()*5);c.restore()}return"#2c2438"}],
["Folhagem",(c,r,H,seed)=>{const p=pick(r,[[["#14352b","#06130f"],["#1f5c43","#3f8a5c","#7fb56a","#b9cf7a"],"#0b261b","#f4f1dc"],[["#f7f4e6","#e8e6cf"],["#2f6048","#5d8f62","#91b27a","#c2cf9a"],"#1d4032","#18291f"],[["#3a1710","#140604"],["#a8341f","#d8641f","#eb9a2c","#8a4a1e"],"#4a140a","#ffefda"]]);
 fundo(c,H,p[0]);for(let i=0;i<20;i++){const[x,y]=edge(r,H,320);luz(c,x,y,80+r()*180,p[1][3],.16)}
 const palma=(x,y,a,L,col)=>{const ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L,mx=(x+ex)/2-Math.sin(a)*L*.18,my=(y+ey)/2+Math.cos(a)*L*.18;c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();
  for(let t=.08;t<1;t+=.055){const u=1-t,X=u*u*x+2*u*t*mx+t*t*ex,Y=u*u*y+2*u*t*my+t*t*ey,d=Math.atan2(2*u*(my-y)+2*t*(ey-my),2*u*(mx-x)+2*t*(ex-mx));for(const s of[-1,1])folhaRica(c,X,Y,d+s*.85,L*.27*(1-t*.65),col,p[2],.95)}};
 for(const[x,y]of[[0,0],[W,0],[W,H],[0,H]]){const d=Math.atan2(H/2-y,W/2-x);for(let i=0;i<5;i++)palma(x,y,d+(i-2)*.48+(r()-.5)*.25,230+r()*190,pick(r,p[1]))}
 for(let i=0;i<170;i++){const[x,y]=edge(r,H,60);folhaRica(c,x,y,r()*7,60+r()*100,pick(r,p[1]),p[2])}
 for(const[x,y]of seed%2?[[60,60],[W-60,H-60]]:[[W-60,60],[60,H-60]])for(let i=0;i<9;i++)folhaRica(c,x,y,i*.7+r(),130+r()*90,pick(r,p[1]),p[2]);
 brilhos(c,r,H,55,"#ffe7a0",220);return p[3]}],
["Dourado",(c,r,H,seed)=>{const p=pick(r,[[["#1b2030","#07090f"],"#fbf1d8"],[["#4a1226","#1a030c"],"#fdeede"],[["#0f3a40","#03171a"],"#eef6ea"],[["#fbf6ea","#efe4c8"],"#3a2a12"]]);
 fundo(c,H,p[0]);luz(c,W/2,H/2,H*.6,"#d9b45a",.13);const ouro=grad(c,0,0,W,H,["#8a6420","#f8e08e","#b48a35","#fff0b4","#9a7128","#f1d57c"]);c.strokeStyle=c.fillStyle=ouro;
 for(const[m,w]of[[28,7],[45,1.5],[72,3]]){c.lineWidth=w;c.strokeRect(m,m,W-2*m,H-2*m)}for(let x=45;x<W-40;x+=22)for(const y of[58.5,H-58.5])dot(c,x,y,3,ouro);for(let y=67;y<H-60;y+=22)for(const x of[58.5,W-58.5])dot(c,x,y,3,ouro);
 const voluta=(x,y,a,s,d)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(1,d);c.strokeStyle=ouro;c.lineWidth=3.5;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(s*.5,-s*.05,s,s*.15,s,s*.5);for(let t=0;t<9;t+=.2){const q=s*.28*(1-t/10);c.lineTo(s*.72+Math.cos(t)*q,s*.5+Math.sin(t)*q)}c.stroke();for(let k=.15;k<.9;k+=.15)folhaRica(c,s*k,s*.5*k*k*k,-.9+k,s*.2,"#f6dc8a","#8f6a22");c.restore()};
 const n=11+(r()*9|0),redondo=seed%2;
 for(const[x,y,sx,sy]of[[72,72,1,1],[W-72,72,-1,1],[W-72,H-72,-1,-1],[72,H-72,1,-1]]){c.save();c.translate(x,y);c.scale(sx,sy);c.strokeStyle=ouro;
  for(let i=0;i<=n;i++){const t=i/n*1.571,R=i%2?135:170;c.lineWidth=1.4;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t)*R,Math.sin(t)*R);c.stroke();dot(c,Math.cos(t)*R,Math.sin(t)*R,i%2?4:6,ouro)}
  for(const q of[48,95,118]){c.lineWidth=q===95?5:2;c.beginPath();redondo?c.arc(0,0,q,0,1.571):(c.moveTo(q,0),c.lineTo(q*.72,q*.72),c.lineTo(0,q));c.stroke()}
  voluta(165,0,0,170,1);voluta(0,165,1.571,170,-1);voluta(330,0,0,95,1);voluta(0,330,1.571,95,-1);for(let i=0;i<7;i++)petalaRedonda(c,0,0,i*.2618,62,14,"#8a6420","#ffeaa0");c.restore()}
 for(const[y,s]of[[100,1],[H-100,-1]]){c.save();c.translate(W/2,y);c.scale(1,s);for(let i=-4;i<=4;i++)petalaRedonda(c,0,12,-1.571+i*.3,66-Math.abs(i)*7,10,"#9a7128","#ffeaa0");for(const d of[-1,1]){voluta(d*20,16,d>0?0:3.1416,100,d)}dot(c,0,14,11,ouro);c.restore()}
 brilhos(c,r,H,60,"#ffdf8a",240);return p[1]}],
["Mar",(c,r,H,seed)=>{const p=pick(r,[[["#ffe9c7","#ffc19a","#e98a9b"],["#9d6f9f","#6a5690","#3f3f78","#232a58"],"#3a1f45","#fff3c4"],[["#d6f3ff","#a8e0f5","#e9fbf8"],["#5cc4cf","#2f9cb8","#17709a","#0b4770"],"#0d3550","#fff6bd"],[["#0b1236","#2b2f6e","#79508a"],["#33477f","#223463","#142248","#0a1230"],"#f3f0ff","#f4f0dc"]]);
 fundo(c,H,p[0]);const noite=seed%3===0||p[2]==="#f3f0ff",sx=r()<.5?175:W-175;
 if(p[2]==="#f3f0ff"){for(let i=0;i<350;i++)dot(c,r()*W,r()*H*.8,r()*1.8,"#fff",r());lua(c,sx,140,62)}else{luz(c,sx,140,300,p[3],.85);dot(c,sx,140,66,p[3])}
 for(let i=0;i<16;i++){const x=r()*W,y=40+r()*170;if(Math.abs(x-sx)>120)for(let k=0;k<6;k++)luz(c,x+k*30,y+(r()-.5)*25,35+r()*40,p[2]==="#f3f0ff"?"#8d86c8":"#ffffff",.3)}
 c.strokeStyle=p[2];c.lineWidth=3;for(let i=0;i<6;i++){const x=(sx<W/2?W-330:120)+r()*210,y=65+r()*100,s=9+r()*12;c.beginPath();c.moveTo(x-s,y-s*.2);c.quadraticCurveTo(x-s*.4,y-s*.7,x,y);c.quadraticCurveTo(x+s*.4,y-s*.7,x+s,y-s*.2);c.stroke()}
 p[1].forEach((col,i)=>{const base=H-205+i*55,ph=r()*7,f=48+r()*30,onda=x=>base+Math.sin(x/f+ph)*17+Math.sin(x/23+i)*4;
  c.fillStyle=grad(c,0,base-30,0,base+110,[col,p[1][Math.min(i+1,3)]]);c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,onda(x));c.lineTo(W,H);c.fill();
  c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=3;c.beginPath();for(let x=0;x<=W;x+=6)c.lineTo(x,onda(x));c.stroke();for(let k=0;k<90;k++){const x=r()*W;dot(c,x,onda(x)+r()*13,r()*3+.6,"#fff",r()*.8)}
  if(i===0){const bx=sx<W/2?790:290,by=onda(bx)+6;c.fillStyle=p[2]==="#f3f0ff"?"#05081c":"#40243a";c.beginPath();c.moveTo(bx-75,by-22);c.lineTo(bx+75,by-22);c.lineTo(bx+45,by+12);c.lineTo(bx-45,by+12);c.fill();c.fillRect(bx-3,by-150,6,130);c.fillStyle="#fff6e8";for(const d of[-1,1]){c.beginPath();c.moveTo(bx+d*8,by-145+(d<0?25:0));c.quadraticCurveTo(bx+d*80,by-80,bx+d*(d<0?55:72),by-32);c.lineTo(bx+d*8,by-32);c.fill()}}});
 for(let i=0;i<70;i++){const y=H-190+r()*180,x=sx+(r()-.5)*190;c.globalAlpha=.25+r()*.55;c.fillStyle=p[3];c.fillRect(x,y,12+r()*45,2.5)}c.globalAlpha=1;
 for(const s of[0,1])for(let i=0;i<38;i++){const x=s?W-r()*r()*105:r()*r()*105,y=230+r()*(H-440),R=3+r()*13;c.strokeStyle=p[1][1];c.globalAlpha=.65;c.lineWidth=2;c.beginPath();c.arc(x,y,R,0,7);c.stroke();dot(c,x-R*.35,y-R*.35,R*.2,"#fff",.9)}
 c.globalAlpha=1;return p[2]}],
["Corações",(c,r,H,seed)=>{const p=pick(r,[[["#fff3f4","#ffd5dd"],["#ff8fa3","#c9143e"],["#ffc2cc","#ee5c7c"],"#4a0f22"],[["#47091c","#14020a"],["#ff7a8e","#a50d34"],["#ffb8c4","#d63d62"],"#ffeef1"],[["#f9ecff","#ffd9ec"],["#d99bff","#7b2fb5"],["#ffabd5","#d63b8c"],"#35104a"]]);
 fundo(c,H,p[0]);for(let i=0;i<45;i++){const[x,y]=edge(r,H,290);luz(c,x,y,35+r()*110,p[2][0],.3)}
 for(let i=0;i<135;i++){const[x,y]=edge(r,H,135),s=7+r()*r()*40;coracao(c,x,y,s,(r()-.5)*1.1,...(r()<.5?p[1]:p[2]),.45+r()*.55)}
 const cantos=seed%2?[[90,95],[W-90,H-95]]:[[W-90,95],[90,H-95]];
 for(const[x,y]of cantos){const dx=x<W/2?1:-1,dy=y<H/2?1:-1;for(let i=0;i<14;i++)folhaRica(c,x,y,r()*7,90+r()*80,"#6f9a5a","#224a2e");rosa(c,r,x+dx*155,y-dy*35,62,["#7d0a2a",p[2][1],p[2][0]]);rosa(c,r,x-dx*35,y+dy*155,66,["#7d0a2a",p[2][1],p[2][0]]);rosa(c,r,x,y,120,["#5e041c",p[1][1],p[1][0]]);coracao(c,x+dx*210,y+dy*75,38,dx*.3,...p[1],1);coracao(c,x+dx*60,y+dy*260,30,-dx*.3,...p[2],1)}
 for(const[x,y]of cantos.map(([x,y])=>[W-x,y])){c.strokeStyle=p[1][1];c.lineWidth=3.5;c.beginPath();const d=x<W/2?1:-1,e=y<H/2?1:-1;c.moveTo(x-d*95,y+e*210);c.bezierCurveTo(x+d*45,y+e*80,x-d*100,y-e*30,x+d*210,y-e*50);c.stroke();coracao(c,x,y,64,d*-.25,...p[1],1);coracao(c,x+d*80,y+e*55,32,d*.35,...p[2],1)}
 brilhos(c,r,H,45,"#ffd9a0",230);return p[3]}],
null,
["Chuva",(c,r,H,seed)=>{const p=pick(r,[[["#0b111d","#1d2b43","#35465f"],"#ffbd66"],[["#141019","#2b2740","#4c4a66"],"#ffd08a"],[["#04161b","#0f343d","#2b5a60"],"#bfe8ff"]]);
 fundo(c,H,p[0]);for(let i=0;i<110;i++){const x=r()*W,y=r()*r()*190-30;luz(c,x,y,40+r()*80,i%3?"#6c7c98":"#1a2232",.3)}
 for(let i=0;i<38;i++){const[x,y]=edge(r,H,230);luz(c,x,H*.5+(y-H*.5)*.98,18+r()*55,pick(r,[p[1],"#7fb4ff","#e88aa8"]),.2)}
 const e=seed%2,lx=e?125:W-125,topo=H-520,chao=H-125,d=e?1:-1;
 c.fillStyle=grad(c,0,chao,0,H,[p[0][2],"#05070c"]);c.fillRect(0,chao,W,H-chao);
 c.fillStyle=grad(c,0,topo,0,chao,[p[1]+"55",p[1]+"00"]);c.beginPath();c.moveTo(lx,topo);c.lineTo(lx+170,chao);c.lineTo(lx-170,chao);c.fill();
 c.fillStyle="#05070b";c.fillRect(lx-6,topo,12,chao-topo);c.fillRect(lx-22,chao-14,44,18);luz(c,lx,topo,190,p[1],.75);dot(c,lx,topo,19,"#fff3d0");c.beginPath();c.moveTo(lx-34,topo-16);c.lineTo(lx,topo-46);c.lineTo(lx+34,topo-16);c.fillStyle="#05070b";c.fill();
 for(let i=0;i<55;i++){const y=chao+r()*(H-chao),w=15+r()*(110-(y-chao)*.4);c.globalAlpha=.12+r()*.45;c.fillStyle=p[1];c.fillRect(lx+(r()-.5)*130-w/2,y,w,2.5)}c.globalAlpha=1;
 const ux=lx+d*205,uy=chao-165;c.fillStyle="#05070b";c.beginPath();c.arc(ux,uy,78,3.1416,0);for(let i=3;i>=0;i--)c.quadraticCurveTo(ux-78+i*39+19.5,uy-16,ux-78+i*39,uy);c.fill();c.fillRect(ux-2,uy-90,4,150);dot(c,ux-d*17,uy+35,17,"#05070b");c.beginPath();c.moveTo(ux-d*33,uy+52);c.lineTo(ux+d*3,uy+52);c.lineTo(ux+d*14,uy+130);c.lineTo(ux-d*45,uy+130);c.fill();c.fillRect(ux-d*29-5,uy+125,10,40);c.fillRect(ux-d*5-5,uy+125,10,40);
 const incl=d*.22;for(let i=0;i<650;i++){const[x,y]=r()<.75?edge(r,H,260):[r()*W,r()*H],l=18+r()*60;c.strokeStyle=grad(c,x,y,x+l*incl,y+l,["#cfe2ff00","#dcebff"]);c.globalAlpha=.2+r()*.55;c.lineWidth=.8+r()*1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+l*incl,y+l);c.stroke()}c.globalAlpha=1;
 for(let i=0;i<85;i++){const[x,y]=edge(r,H,130),R=2+r()*r()*13;dot(c,x+1,y+2,R,"#000",.35);const g=c.createRadialGradient(x,y-R*.3,0,x,y,R);g.addColorStop(0,"#ffffff10");g.addColorStop(1,"#cfe4ff90");dot(c,x,y,R,g);dot(c,x-R*.3,y-R*.35,R*.25,"#fff",.95)}
 return"#f0f5ff"}],
["Galhos secos",(c,r,H,seed)=>{const p=pick(r,[[["#ece5da","#c9bcae","#8f8078"],"#231d1c",["#9c4a35","#c47a45"],"#201a1a"],[["#cdd6dd","#93a3b1","#4f5f70"],"#121a23",["#4d5c6e","#8493a5"],"#0e151e"],[["#15101f","#33263f","#6a4a63"],"#08060c",["#a8546e","#d68a8f"],"#f6eef7"]]);
 fundo(c,H,p[0]);const e=seed%2;lua(c,e?W-185:185,150,70);
 for(let i=0;i<30;i++){const x=r()*W,y=H-330+r()*300;luz(c,x,y,90+r()*160,p[0][0],.35)}
 montanha(c,r,H,H-120,55,p[1]+"55");montanha(c,r,H,H-60,35,p[1]);
 for(let i=0;i<7;i++)arvore(c,r,r()*W,H-70,-1.571+(r()-.5)*.3,38+r()*25,5,4,p[1]+"77");
 const x=e?25:W-25,d=e?1:-1;arvore(c,r,x,H+10,-1.571+d*.04,290,52,7,p[1]);arvore(c,r,x,H-420,-1.571+d*1.1,120,19,5,p[1]);arvore(c,r,W-x,-10,e?2.7:.44,170,22,6,p[1]);arvore(c,r,x,5,e?.25:2.89,130,13,5,p[1]);
 for(let i=0;i<9;i++){const bx=(e?W-380:90)+r()*290,by=55+r()*180,s=9+r()*17;c.fillStyle=p[1];c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx-s,by-s,bx-s*2.2,by-s*.25);c.quadraticCurveTo(bx-s,by-s*.35,bx,by+s*.35);c.quadraticCurveTo(bx+s,by-s*.35,bx+s*2.2,by-s*.25);c.quadraticCurveTo(bx+s,by-s,bx,by);c.fill()}
 for(let i=0;i<75;i++){const[a,b]=edge(r,H,210);folhaRica(c,a,b,r()*7,14+r()*30,pick(r,p[2]),p[2][0],.5+r()*.5)}return p[3]}],
["Girassóis",(c,r,H,seed)=>{const p=pick(r,[["#ffb347","#7a2e4d","#fff4dc","#ffd27a"],["#17261c","#070d09","#fdf0c4","#6f8f4e"],["#fffaf0","#f6dfa6","#432806","#f5b21c"],["#8fd0f2","#eef9ff","#12314a","#ffffff"],["#4a2a12","#160b04","#ffefc2","#b9741f"]]);
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 const brilho=(x,y,R,col,a)=>{const q=c.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,col);q.addColorStop(1,col+"00");c.globalAlpha=a;c.fillStyle=q;c.fillRect(x-R,y-R,2*R,2*R);c.globalAlpha=1};
 for(let i=0;i<26;i++){const[x,y]=edge(r,H,260);brilho(x,y,60+r()*170,p[3],.12+r()*.25)}
 const petala=(x,y,ang,ini,fim,larg,c1,c2)=>{c.save();c.translate(x,y);c.rotate(ang);const q=c.createLinearGradient(ini,0,fim,0);q.addColorStop(0,c1);q.addColorStop(1,c2);c.fillStyle=q;const L=fim-ini,t=(r()-.5)*larg;
  c.beginPath();c.moveTo(ini,0);c.bezierCurveTo(ini+L*.25,-larg,ini+L*.7,-larg*.8,fim,t);c.bezierCurveTo(ini+L*.7,larg*.8,ini+L*.25,larg,ini,0);c.fill();
  c.strokeStyle="rgba(150,72,0,.45)";c.lineWidth=1.3;c.stroke();for(const k of[-.22,.22]){c.beginPath();c.moveTo(ini,0);c.quadraticCurveTo(ini+L*.5,k*larg,fim-L*.18,t*.7);c.stroke()}c.restore()};
 const folha=(x,y,ang,L)=>{c.save();c.translate(x,y);c.rotate(ang);const q=c.createLinearGradient(0,-L*.4,0,L*.4);q.addColorStop(0,pick(r,["#8bb53f","#6d9a35","#55852f"]));q.addColorStop(1,"#1f4420");c.fillStyle=q;
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.05,-L*.55,L*.65,-L*.45,L,0);c.bezierCurveTo(L*.65,L*.45,L*.05,L*.55,0,0);c.fill();
  c.strokeStyle="rgba(220,240,160,.5)";c.lineWidth=Math.max(1,L*.012);c.beginPath();c.moveTo(0,0);c.lineTo(L*.92,0);for(let k=.18;k<.75;k+=.14)for(const d of[-1,1]){c.moveTo(L*k,0);c.quadraticCurveTo(L*(k+.1),d*L*.08,L*(k+.17),d*L*.22*(1-k*.5))}c.stroke();c.restore()};
 const flor=(x,y,R)=>{brilho(x+R*.1,y+R*.16,R*1.25,"#000000",.45);const a=r()*7,n=19+(r()*5|0);
  for(let i=0;i<7;i++){const t=a+i*.898+r()*.4;folha(x+Math.cos(t)*R*.35,y+Math.sin(t)*R*.35,t,R*(.8+r()*.4))}
  for(const[k,esc,c1,c2]of[[0,1.08,"#a84d00","#ef9a00"],[.5,.98,"#e07c00","#ffc414"],[.25,.8,"#f09000","#ffe246"]])
   for(let i=0;i<n;i++)petala(x,y,a+(i+k)*6.283/n+(r()-.5)*.13,R*.28,R*esc*(.88+r()*.22),R*(.12+r()*.05),c1,c2);
  const q=c.createRadialGradient(x-R*.1,y-R*.12,R*.03,x,y,R*.45);q.addColorStop(0,"#8c5a1c");q.addColorStop(.6,"#4a2708");q.addColorStop(1,"#1d0e02");dot(c,x,y,R*.44,q);
  for(let i=1;i<240;i++){const d=Math.sqrt(i/240),t=i*2.39996+a,X=x+Math.cos(t)*d*R*.41,Y=y+Math.sin(t)*d*R*.41,T=R*(.012+d*.017);dot(c,X,Y,T,d>.76?"#c9800f":d<.35?"#7d8a22":"#2a1504");dot(c,X-T*.3,Y-T*.3,T*.45,d>.76?"#ffd65a":"#a4702c",.8)}};
 const buque=(x,y,dx,dy,R)=>{for(let i=0;i<22;i++){const horiz=i%2,d=r()*R*3.1;folha(x+(horiz?dx*d:0),y+(horiz?0:dy*d),Math.atan2(dy,dx)+(r()-.5)*2.6,70+r()*110)}
  flor(x+dx*R*2.35,y+dy*R*.12,R*.42);flor(x+dx*R*.1,y+dy*R*2.35,R*.45);flor(x+dx*R*1.45,y+dy*R*.3,R*.65);flor(x+dx*R*.3,y+dy*R*1.45,R*.62);flor(x+dx*R*.35,y+dy*R*.35,R)};
 const m=seed%4;
 if(m===0){const e=r()<.5;buque(e?30:W-30,25,e?1:-1,1,160+r()*25);buque(e?W-30:30,H-25,e?-1:1,-1,175+r()*25);flor(e?W-40:40,35,80+r()*25);flor(e?40:W-40,H-40,75+r()*25)}
 else if(m===1){for(let x=0;x<=W;x+=90)folha(x,H+20,-1.57+(r()-.5)*1.5,150+r()*110);for(let x=35;x<W;x+=145)flor(x+(r()-.5)*40,H-150-r()*45,62+r()*22);for(let x=0;x<=W;x+=180)flor(x+(r()-.5)*50,H-35,100+r()*30);
  buque(20,15,1,1,105);buque(W-20,15,-1,1,105)}
 else if(m===2){for(const[x,y,R]of[[40,40,285],[W-40,H-40,305],[W-25,35,170],[25,H-35,160]])flor(x,y,R*(.92+r()*.14))}
 else{const pos=[];for(let x=0;x<=W;x+=135)pos.push([x,25],[W-x,H-25]);for(let y=145;y<H-100;y+=H/9)pos.push([15,y],[W-15,H-y]);
  for(const[x,y]of pos)for(let i=0;i<3;i++)folha(x,y,r()*7,75+r()*60);for(const[x,y]of pos)flor(x+(r()-.5)*30,y+(r()-.5)*30,58+r()*30);for(const[x,y]of[[70,70],[W-70,H-70]])flor(x,y,140)}
 for(let i=0;i<38;i++){const[x,y]=edge(r,H,230),t=r()*7;petala(x,y,t,0,16+r()*26,6+r()*6,"#e88a00","#ffd93b")}
 return p[2]}]
];
temas[7]=temas[10];
const opcoes=[
["Misturadas",[0,1,2,3,4,5,6,10,8,9],""],
["🌻 Sunflower",[10],"sunflower girassol girassois sol amarelo"],
["Triste",[8,9],"triste tristeza chorar choro lagrima dor melancolia sozinho solidao luto perda depre chuva"],
["Saudade",[9,5,1],"saudade lembranca memoria distancia passado despedida"],
["Romântica",[6,0],"romantic amor paixao coracao namor beijo"],
["Alegre",[10,0,2],"alegre alegria feliz felicidade festa riso primavera"],
["Calma",[5,2,3],"calm paz tranquil sereno silencio descanso suave"],
["Esperança",[10,5,0],"esperanca fe recomeco amanhecer sonho forca"],
["Mistério",[1,9,4],"misterio sombrio escur segredo medo gotic"],
["Elegante",[4],"elegante dourado ouro luxo classic chique"],
["Flores",[0,10],"flor jardim rosa"],
["Noite",[1],"noite estrela lua ceu universo"],
["Natureza",[3,0,10],"natureza folha floresta arvore mato verde outono"],
["Mar",[5],"mar praia onda oceano agua"],
["Aquarela",[2],"aquarela tinta pintura colorid abstrat"]
];
let escolha=0,filtro=opcoes[0][1];
const chips=opcoes.slice(0,10).map((o,i)=>{const b=document.createElement("button");b.type="button";b.textContent=o[0];if(i===1)b.className="sun";b.onclick=()=>{$("qmsg").textContent="";$("q").value="";escolher(i)};$("chips").append(b);return b});
function aplicar(ids,nome,i){filtro=ids;chips.forEach((b,k)=>b.setAttribute("aria-pressed",k===i));$("hg").textContent="Escolha uma arte: "+nome;base+=100003;gerar()}
function escolher(i){aplicar(opcoes[i][1],opcoes[i][0],i)}
const limpa=t=>t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
$("busca").onsubmit=e=>{e.preventDefault();const ws=limpa($("q").value).split(/[^a-z]+/).filter(Boolean);
 const achou=opcoes.filter(o=>{const ks=o[2].split(" ").filter(Boolean);return ws.some(w=>ks.some(k=>k.length<4?w===k||w===k+"es"||w===k+"s":w.startsWith(k)))});
 if(!achou.length){$("qmsg").textContent="Ainda não conheço essa palavra. Tente triste, saudade, amor, chuva, praia, noite ou girassol.";return}
 const ids=[...new Set(achou.flatMap(o=>o[1]))];$("qmsg").textContent="Mostrando: "+ids.map(i=>temas[i][0]).join(", ")+".";aplicar(ids,$("q").value.trim(),-1)};
const grao=document.createElement("canvas");grao.width=grao.height=160;{const g=grao.getContext("2d"),r=rng(7);for(let i=0;i<3200;i++){g.fillStyle=i%2?"rgba(255,255,255,.1)":"rgba(0,0,0,.1)";g.fillRect(r()*160,r()*160,1.5,1.5)}}
function acabamento(c,H){c.save();c.fillStyle=c.createPattern(grao,"repeat");c.fillRect(0,0,W,H);const v=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.72);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(20,10,0,.22)");c.fillStyle=v;c.fillRect(0,0,W,H);c.restore()}
function wrap(c,text,max){const out=[];for(const line of text.split("\n")){let cur="";for(let w of line.split(/\s+/).filter(Boolean)){
 const t=cur?cur+" "+w:w;if(c.measureText(t).width<=max){cur=t;continue}if(cur)out.push(cur);
 while(c.measureText(w).width>max&&w.length>1){let n=w.length-1;while(n>1&&c.measureText(w.slice(0,n)).width>max)n--;out.push(w.slice(0,n));w=w.slice(n)}cur=w}out.push(cur)}return out}
function render(cv,art,formato){const H=+(formato||$("formato").value);cv.width=W;cv.height=H;const c=cv.getContext("2d");c.lineCap="round";
 const r=rng(art.seed),ink=temas[art.tema][1](c,r,H,art.seed);
 acabamento(c,H,art.seed);
 const fam=`"${$("fonte").value}", Georgia, serif`,titulo=$("titulo").value.trim(),autor=$("autor").value.trim(),poema=$("poema").value.replace(/\s+$/,"");
 const maxW=720,maxH=H-400;let s=52,blocks,total;
 for(;;s--){blocks=[];const add=(txt,font,size,gap)=>{c.font=font;for(const l of wrap(c,txt,maxW))blocks.push({l,font,h:size*1.4});if(gap)blocks.push({l:"",font,h:gap})};
  if(titulo)add(titulo,`700 ${s*1.5}px ${fam}`,s*1.5,s*.8);if(poema)add(poema,`500 ${s}px ${fam}`,s,0);if(autor){blocks.push({l:"",font:"",h:s*.8});add("— "+autor,`italic 500 ${s*.8}px ${fam}`,s*.8,0)}
  total=blocks.reduce((a,b)=>a+b.h,0);if(total<=maxH||s<=14)break}
 c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;let y=Math.max(200,(H-total)/2);
 const dark=parseInt(ink.slice(1,3),16)<128;c.shadowColor=dark?"#fffffff0":"#000000e0";c.shadowBlur=14;
 for(const b of blocks){if(b.l){c.font=b.font;c.fillText(b.l,W/2,y+b.h/2);c.fillText(b.l,W/2,y+b.h/2)}y+=b.h}
 c.shadowBlur=0;return s>14||total<=maxH}
let artes=[],sel=0,base=1+(Math.random()*1e6|0);
function gerar(){artes=Array.from({length:15},(_,i)=>({seed:base+i*7919,tema:filtro[i%filtro.length]}));sel=0;aberta=null;
 $("gal").replaceChildren(...artes.map((a,i)=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Arte "+(i+1)+": "+temas[a.tema][0]);b.append(document.createElement("canvas"));b.onclick=()=>{sel=i;aberta=null;principal();marcar()};return b}));tudo()}
function marcar(){[...$("gal").children].forEach((b,i)=>b.setAttribute("aria-pressed",!aberta&&i===sel))}
function principal(){const ok=render($("big"),atual());estrela();$("msg").textContent=ok?"":"O poema é longo demais para uma imagem. Use o formato Stories ou divida em partes."}
const tmp=document.createElement("canvas");
function mini(cv,art,formato){render(tmp,art,formato);cv.width=270;cv.height=tmp.height/4;cv.getContext("2d").drawImage(tmp,0,0,270,cv.height)}
function tudo(){principal();marcar();[...$("gal").children].forEach((b,i)=>mini(b.firstChild,artes[i]));mostrarFavs()}
let aberta=null,favs=[],loja=null,ocupado=false;
const atual=()=>aberta||artes[sel];
const chave=(a,f)=>a.tema+"-"+a.seed+"-"+f;
function estrela(){const k=chave(atual(),$("formato").value),tem=favs.some(f=>f.id===k);$("fav").textContent=tem?"♥ Favorita (remover)":"♡ Favoritar";$("fav").setAttribute("aria-pressed",tem);$("fav").disabled=!loja||ocupado}
function mostrarFavs(){$("favs").replaceChildren(...favs.map(f=>{const d=document.createElement("div");d.className="card";
 const v=document.createElement("button");v.type="button";v.className="ver";v.setAttribute("aria-label","Abrir favorita: "+temas[f.tema][0]);const cv=document.createElement("canvas");v.append(cv);mini(cv,f,f.formato);
 v.onclick=()=>{aberta={tema:f.tema,seed:f.seed};$("formato").value=f.formato;tudo();$("big").scrollIntoView({behavior:"smooth",block:"center"})};
 const x=document.createElement("button");x.type="button";x.className="alt rm";x.textContent="Remover";x.onclick=()=>mudar(f,false);d.append(v,x);return d}));
 if(loja)$("fmsg").textContent=favs.length?loja.aviso:"Nenhuma favorita ainda. Escolha uma arte e clique em Favoritar. "+loja.aviso}
async function mudar(f,salvar){if(!loja||ocupado)return;ocupado=true;estrela();
 try{await(salvar?loja.salvar(f):loja.remover(f.id));favs=favs.filter(x=>x.id!==f.id);if(salvar)favs.unshift(f);ocupado=false;mostrarFavs()}
 catch(e){ocupado=false;$("fmsg").textContent=(salvar?"Não foi possível salvar":"Não foi possível remover")+" a favorita. Tente de novo."}
 estrela()}
$("fav").onclick=()=>{const a=atual(),formato=$("formato").value,id=chave(a,formato);mudar({id,tema:a.tema,seed:a.seed,formato,quando:Date.now()},!favs.some(f=>f.id===id))};
const valida=f=>temas[f.tema]&&Number.isFinite(f.seed)&&["1080","1350","1920"].includes(f.formato);
async function abrirLoja(){try{
 if(window.claude?.use){const[db,user]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);const uid=db&&user?await user.id():null;
  if(!uid){$("fmsg").textContent="As favoritas não estão disponíveis aqui. Abra a página logado no claude.ai.";return}
  const col=db.collection("data/users/"+uid);const snap=await col.get();
  favs=snap.docs.map(d=>({...d.data(),id:d.id})).filter(valida);
  loja={aviso:"Ficam salvas na sua conta.",salvar:({id,...d})=>col.doc(id).set(d),remover:id=>col.doc(id).delete()}}
 else{const K="moldura-favoritas";favs=JSON.parse(localStorage.getItem(K)||"[]").filter(valida);const g=l=>localStorage.setItem(K,JSON.stringify(l));
  loja={aviso:"Ficam salvas neste navegador.",salvar:f=>g([f,...favs.filter(x=>x.id!==f.id)]),remover:id=>g(favs.filter(x=>x.id!==id))}}
 favs.sort((a,b)=>b.quando-a.quando);await fontes();mostrarFavs();estrela()
}catch(e){$("fmsg").textContent="Não foi possível carregar as favoritas. Recarregue a página para tentar de novo."}}
let timer;const depois=()=>{clearTimeout(timer);timer=setTimeout(async()=>{await fontes();tudo()},350)};
function fontes(){const f=$("fonte").value,txt=$("titulo").value+$("poema").value+$("autor").value+"—";return Promise.race([Promise.all(["500","700","italic 500"].map(w=>document.fonts.load(`${w} 40px "${f}"`,txt))).catch(()=>{}),new Promise(r=>setTimeout(r,3000))])}
$("f").addEventListener("input",e=>{depois()});
$("f").addEventListener("submit",e=>e.preventDefault());
$("mais").onclick=()=>{base+=100003;gerar()};
const dl=window.claude?.use?window.claude.use("downloads"):Promise.resolve(null);
$("baixar").onclick=async()=>{await fontes();principal();const blob=await new Promise(r=>$("big").toBlob(r,"image/png"));
 const nome=($("titulo").value.trim().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"")||"poema")+".png";
 try{const d=await dl;if(d){await d.save({filename:nome,data:blob});$("msg").textContent="Imagem enviada para download."}
  else if(window.claude){$("msg").textContent="O download não está disponível nesta visualização. Abra a página no claude.ai."}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}}
 catch(e){$("msg").textContent="A imagem não foi baixada. Clique em Baixar imagem para tentar de novo."}};
chips[0].setAttribute("aria-pressed",true);gerar();fontes().then(tudo);abrirLoja();