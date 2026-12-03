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
const temas=[
["Jardim",(c,r,H)=>{const p=pick(r,[["#fbf4ea","#5d7a55",["#d9667b","#f0a48c","#b8405e"],"#3b2a2e"],["#f1f4fb","#4f7468",["#6c7fd1","#a58bd6","#5aa3c9"],"#232b47"],["#fffaf0","#74803f",["#eaa21f","#e4702c","#f3c64b"],"#43301a"]]);
 c.fillStyle=p[0];c.fillRect(0,0,W,H);vines(c,r,H,p[1],(x,y,k)=>flower(c,r,x,y,(35+r()*45)*k,pick(r,p[2]),"#f6d365"));
 for(const[x,y]of[[75,75],[W-75,H-75]])for(let i=0;i<4;i++)flower(c,r,x+(r()-.5)*130,y+(r()-.5)*130,50+r()*50,pick(r,p[2]),"#f6d365");return p[3]}],
["Noite estrelada",(c,r,H)=>{const p=pick(r,[["#0b1030","#2a2f6b"],["#14082b","#4a2158"],["#041a26","#10495a"]]);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=0;i<550;i++){const[x,y]=r()<.65?edge(r,H,190):[r()*W,r()*H];dot(c,x,y,r()*2.2+.4,"#fff",r()*.7+.1)}
 for(let i=0;i<45;i++){const[x,y]=edge(r,H,130),s=7+r()*20;c.fillStyle="#ffe9a8";c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s,y);c.quadraticCurveTo(x,y,x,y+s);c.quadraticCurveTo(x,y,x-s,y);c.quadraticCurveTo(x,y,x,y-s);c.fill()}
 const mx=r()<.5?135:W-135;dot(c,mx,135,62,"#ffedb5");dot(c,mx+28,118,56,p[0]);return"#f4f1ff"}],
["Aquarela",(c,r,H)=>{c.fillStyle="#fdfcf9";c.fillRect(0,0,W,H);const p=pick(r,[["#e8748f","#f4b183","#c88fd0"],["#4d9fd6","#62c4b5","#8e8ddb"],["#e6a23c","#d9634c","#9bb35a"]]);
 for(let i=0;i<55;i++){const[x,y]=edge(r,H,100),col=pick(r,p),R=50+r()*120;for(let k=0;k<5;k++){c.globalAlpha=.055;c.fillStyle=col;c.beginPath();for(let a=0;a<6.28;a+=.35){const q=R*(.65+r()*.55);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}}
 c.globalAlpha=1;for(let i=0;i<200;i++){const[x,y]=edge(r,H,150);dot(c,x,y,r()*5+1,pick(r,p),.6)}return"#2c2a38"}],
["Folhagem",(c,r,H)=>{const p=pick(r,[["#f3f1e4",["#2f5d46","#5e8c5a","#9ab27a"],"#1f3529"],["#102a24",["#2e6b52","#59966b","#c7b26a"],"#f0eedc"],["#fbf0e2",["#a8432a","#d07a2d","#8a5a2b"],"#40241a"]]);c.fillStyle=p[0];c.fillRect(0,0,W,H);
 for(let i=0;i<330;i++){const[x,y]=edge(r,H,75);leaf(c,x,y,40+r()*80,r()*7,pick(r,p[1]),.55+r()*.4)}return p[2]}],
["Dourado",(c,r,H)=>{const p=pick(r,[["#14161d","#d4af5f","#f5ecd6"],["#3a0f1c","#dcb46a","#f8ecdf"],["#0f2c33","#cfae6b","#eef0e4"],["#f6f1e4","#98742a","#33291a"]]);c.fillStyle=p[0];c.fillRect(0,0,W,H);c.strokeStyle=p[1];
 for(const[m,w]of[[35,5],[52,1.5],[66,1.5]]){c.lineWidth=w;c.strokeRect(m,m,W-2*m,H-2*m)}
 const n=7+(r()*12|0),step=18+r()*12,round=r()<.5;
 for(const[x,y,a]of[[66,66,0],[W-66,66,1.571],[W-66,H-66,3.1416],[66,H-66,4.712]]){c.save();c.translate(x,y);c.rotate(a);c.lineWidth=2;for(let i=1;i<=6;i++){c.beginPath();round?c.arc(0,0,i*step,0,1.571):(c.moveTo(i*step,0),c.lineTo(0,i*step));c.stroke()}for(let i=0;i<=n;i++){const t=i/n*1.571;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t)*6*step,Math.sin(t)*6*step);c.lineWidth=.8;c.stroke()}c.restore()}
 for(const y of[52,H-52]){c.save();c.translate(W/2,y);c.rotate(.785);c.fillStyle=p[0];c.fillRect(-18,-18,36,36);c.lineWidth=3;c.strokeRect(-18,-18,36,36);c.fillStyle=p[1];c.fillRect(-7,-7,14,14);c.restore()}return p[2]}],
["Mar",(c,r,H)=>{const p=pick(r,[["#eef7f7",["#9fd3d6","#58aebd","#2b7d98","#175372"],"#123447"],["#fff1e6",["#f6b9a0","#d9839a","#8c649b","#45467a"],"#33244a"]]);c.fillStyle=p[0];c.fillRect(0,0,W,H);
 dot(c,150+r()*780,125,60,"#f7b955",.9);
 p[1].forEach((col,i)=>{const base=H-190+i*45,ph=r()*7,f=60+r()*50;c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=8)c.lineTo(x,base+Math.sin(x/f+ph)*22);c.lineTo(W,H);c.fill();
 c.fillStyle=col;c.globalAlpha=.35;for(const s of[0,1]){c.beginPath();c.moveTo(s*W,0);for(let y=0;y<=H;y+=8)c.lineTo(s?W-75+i*17+Math.sin(y/f+ph)*16:75-i*17+Math.sin(y/f+ph)*16,y);c.lineTo(s*W,H);c.fill()}c.globalAlpha=1});return p[2]}],
["Corações",(c,r,H)=>{const p=pick(r,[["#fff0f2",["#d93654","#f27a8d","#a81f45"],"#4a1424"],["#2b0b17",["#e8506c","#f7a1ac","#b52a4e"],"#ffeaee"]]);c.fillStyle=p[0];c.fillRect(0,0,W,H);
 for(let i=0;i<190;i++){const[x,y]=edge(r,H,120),s=9+Math.pow(r(),2)*45;c.save();c.translate(x,y);c.rotate((r()-.5)*1.2);c.globalAlpha=.4+r()*.6;c.fillStyle=c.strokeStyle=pick(r,p[1]);c.lineWidth=3;c.beginPath();c.moveTo(0,s*.8);c.bezierCurveTo(-s*1.5,-s*.2,-s*.6,-s*1.2,0,-s*.4);c.bezierCurveTo(s*.6,-s*1.2,s*1.5,-s*.2,0,s*.8);r()<.75?c.fill():c.stroke();c.restore()}return p[2]}],
["Girassóis",(c,r,H)=>{const p=pick(r,[["#fff8e6","#fdeeb8","#4a2c0a"],["#cfe9f7","#f4fbff","#163247"],["#2a1b0c","#4a3012","#fff0c2"],["#f7efdc","#ecdcb4","#46300f"]]);
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 const sun=(x,y,R)=>{const a=r()*7,n=18+(r()*6|0),cor=pick(r,["#f6b800","#ffcb1f","#f2a30f"]);
  for(let i=0;i<n;i++)leaf(c,x,y,R*(.9+r()*.18),a+(i+.5)*6.283/n,"#d98a00",1);
  for(let i=0;i<n;i++)leaf(c,x,y,R*(.78+r()*.18),a+i*6.283/n,cor,1);
  dot(c,x,y,R*.4,"#5a3410");for(let i=1;i<110;i++){const q=R*.37*Math.sqrt(i/110),t=i*2.39996;dot(c,x+Math.cos(t)*q,y+Math.sin(t)*q,R*.022,i%3?"#8a561c":"#2e1a07")}};
 const folhas=(x,y,n,d)=>{for(let i=0;i<n;i++)leaf(c,x+(r()-.5)*d,y+(r()-.5)*d,70+r()*80,r()*7,pick(r,["#3f6b2a","#5d8a34","#7a9e3f"]),.95)};
 const m=r()*3|0;
 if(m===0){for(const[x,y]of[[40,40],[W-40,H-40]]){folhas(x,y,26,300);sun(x,y,170+r()*40);sun(x+(x<W/2?220:-220),y-(y<H/2?15:-15),80+r()*25);sun(x+(x<W/2?10:-10),y+(y<H/2?235:-235),75+r()*30)}}
 else if(m===1){for(let x=20;x<W+60;x+=125){const y=H-75-r()*85;c.strokeStyle="#4d7a2c";c.lineWidth=11;c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x+(r()-.5)*70,(y+H)/2,x,y);c.stroke();folhas(x,H-35,4,70);sun(x,y,68+r()*28)}
  folhas(50,50,14,170);folhas(W-50,50,14,170);sun(60,60,125);sun(W-60,60,85+r()*35)}
 else{const pos=[];for(let x=40;x<W;x+=166)pos.push([x,35],[W-x,H-35]);for(let y=210;y<H-150;y+=185)pos.push([30,y],[W-30,H-y]);
  for(const[x,y]of pos)folhas(x,y,5,110);for(const[x,y]of pos)sun(x+(r()-.5)*20,y+(r()-.5)*20,55+r()*35)}
 return p[2]}],
["Chuva",(c,r,H)=>{const p=pick(r,[["#1c2431","#3b4a5e"],["#25252d","#4a4a58"],["#102229","#2e4a52"]]);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 const incl=(r()-.5)*.6;c.strokeStyle="#b9d0e8";for(let i=0;i<420;i++){const[x,y]=r()<.8?edge(r,H,180):[r()*W,r()*H],l=20+r()*55;c.globalAlpha=.1+r()*.45;c.lineWidth=1+r()*2;c.beginPath();c.moveTo(x,y);c.lineTo(x+l*incl,y+l);c.stroke()}c.globalAlpha=1;
 for(let i=0;i<70;i++)dot(c,r()*W,r()*115-25,35+r()*55,"#8493a8",.13);
 for(let i=0;i<14;i++){const x=r()*W,y=H-20-r()*100,R=20+r()*70;c.strokeStyle="#b9d0e8";c.lineWidth=2;for(const k of[1,.6]){c.globalAlpha=.35;c.beginPath();c.ellipse(x,y,R*k,R*k*.25,0,0,7);c.stroke()}}c.globalAlpha=1;return"#eef3fa"}],
["Galhos secos",(c,r,H)=>{const p=pick(r,[["#e6e3de","#2f2b2a","#8c5a4c"],["#cfd5da","#222a33","#5d6b7a"],["#1d1a22","#8d8498","#b9788a"]]);c.fillStyle=p[0];c.fillRect(0,0,W,H);
 const galho=(x,y,a,l,w,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;c.strokeStyle=p[1];c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2+(r()-.5)*l*.3,(y+y2)/2+(r()-.5)*l*.3,x2,y2);c.stroke();
  if(n){galho(x2,y2,a+(r()-.5)*.5,l*.76,w*.66,n-1);galho(x2,y2,a+(r()<.5?-1:1)*(.6+r()*.5),l*.55,w*.5,n-1)}else if(r()<.2)leaf(c,x2,y2,18+r()*20,1+r(),p[2])};
 const e=r()<.5;galho(e?-10:W+10,40+r()*80,e?.12:3.02,165,18,6);galho(e?W+10:-10,H-30,e?-1.9:-1.24,170,20,6);
 for(let i=0;i<35;i++){const[x,y]=edge(r,H,140);leaf(c,x,y,15+r()*22,r()*7,p[2],.7)}
 return p[0]==="#1d1a22"?"#f0eaf2":"#201d22"}]
];
const opcoes=[
["Misturadas",[0,1,2,3,4,5,6,7,8,9],""],
["🌻 Sunflower",[7],"sunflower girassol girassois sol amarelo"],
["Triste",[8,9],"triste tristeza chorar choro lagrima dor melancolia sozinho solidao luto perda depre chuva"],
["Saudade",[9,5,1],"saudade lembranca memoria distancia passado despedida"],
["Romântica",[6,0],"romantic amor paixao coracao namor beijo"],
["Alegre",[7,0,2],"alegre alegria feliz felicidade festa riso primavera"],
["Calma",[5,2,3],"calm paz tranquil sereno silencio descanso suave"],
["Esperança",[7,5,0],"esperanca fe recomeco amanhecer sonho forca"],
["Mistério",[1,9,4],"misterio sombrio escur segredo medo gotic"],
["Elegante",[4],"elegante dourado ouro luxo classic chique"],
["Flores",[0,7],"flor jardim rosa"],
["Noite",[1],"noite estrela lua ceu universo"],
["Natureza",[3,0,7],"natureza folha floresta arvore mato verde outono"],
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
function wrap(c,text,max){const out=[];for(const line of text.split("\n")){let cur="";for(let w of line.split(/\s+/).filter(Boolean)){
 const t=cur?cur+" "+w:w;if(c.measureText(t).width<=max){cur=t;continue}if(cur)out.push(cur);
 while(c.measureText(w).width>max&&w.length>1){let n=w.length-1;while(n>1&&c.measureText(w.slice(0,n)).width>max)n--;out.push(w.slice(0,n));w=w.slice(n)}cur=w}out.push(cur)}return out}
function render(cv,art,formato){const H=+(formato||$("formato").value);cv.width=W;cv.height=H;const c=cv.getContext("2d");c.lineCap="round";
 const r=rng(art.seed),ink=temas[art.tema][1](c,r,H);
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
