// El mundo del boceto: ciudad, moto, mensajero, restaurante, casa y mapa del Valle de Aburrá.
const K={pet:hex('#022746'),pet2:hex('#0b3c66'),azul:hex('#14598c'),hielo:hex('#cde8f1'),ac:hex('#3fb6e0'),bl:hex('#f6fbfd'),neg:hex('#0a1c2c'),gris:hex('#8fa9b8'),teja:hex('#c4694a'),ladr:hex('#b9745a'),
  via:hex('#5b7688'),anden:hex('#b4cad5'),lote:hex('#93b1bf'),pasto:hex('#74aa9c'),hoja:hex('#3f9184'),hoja2:hex('#2f7a75'),vid:hex('#2b5f83'),kraft:hex('#dba567'),piel:hex('#c98d64'),piel2:hex('#a8704c'),amar:hex('#ffd58a')};
const ATLAS={logo:[0,0,.25,.5],rest:[0,.5,.5,.75],port:[0,.80,.25,.95],desp:[.25,.80,.5,.95],vial:[.25,0,.5,.25],pant:[.25,.25,.5,.5],dom:[.5,0,1,.25],carne:[.5,.25,.75,.5625],alerta:[.77,.25,1,.75],equipo:[.5,.76,1,.95],sala:[.5,.5625,.75,.75]};
// ruta: recta, curva, recta, curva, recta
const RUTA=[['r',0,0,0,78],['c',78,-8,8,0,1],['r',86,-8,Math.PI/2,62],['c',94,-70,8,Math.PI/2,-1],['r',94,-78,0,260]];
function enRuta(s){for(const g of RUTA){if(g[0]==='r'){const[,x,z,h,l]=g;if(s<=l||g===RUTA[4])return[x+Math.cos(h)*s,z-Math.sin(h)*s,h,0];s-=l}
  else{const[,cx,cz,r,h0,d]=g,l=r*Math.PI/2;if(s<=l){const h=h0+d*s/r;return[cx+Math.sin(h)*r*d,cz+Math.cos(h)*r*d,h,d*Math.sin(s/l*Math.PI)]}s-=l}}}

function hacerMoto(){const c=new Pieza,s=new Pieza,t=new Pieza,P=(l,w,b,k,z)=>c.perfil(l,w,b,k,z);
  // rueda
  s.aro(.245,.066,K.neg,24,8);s.aro(.178,.014,K.hielo,24,6,1.6);s.tubo([0,0,-.07],[0,0,.07],.045,.045,K.gris,10);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;s.tubo([0,0,0],[Math.cos(a)*.178,Math.sin(a)*.178,0],.02,.014,K.hielo,5,0,false)}
  // chasis y motor
  for(const z of[-.085,.085]){c.tubo([.68,.31,z],[.47,.95,z],.027,.03,K.gris);c.tubo([-.66,.31,z],[-.1,.42,z],.027,.03,K.pet2);c.tubo([-.55,.36,z*1.3],[-.42,.74,z*1.2],.03,.03,K.gris)}
  P([[-.2,.30],[.2,.26],[.33,.38],[.3,.62],[-.12,.62],[-.26,.46]],.12,.03,hex('#33495a'));P([[.02,.42],[.3,.42],[.3,.60],[.02,.60]],.15,.02,K.gris);
  c.tubo([.2,.32,.12],[-.2,.25,.15],.03,.03,K.gris);c.tubo([-.2,.25,.15],[-.86,.40,.17],.045,.06,K.hielo,10);
  c.aro(.33,.035,K.azul,12,6,2.6,[.35,2.4]);const n0=c.a.length;// guardabarros se corre a la rueda delantera
  for(let i=n0-12*6*6*12;i<n0;i+=12){c.a[i]+=.66;c.a[i+1]+=.31}
  P([[.45,.79],[.33,.96],[.08,.95],[-.1,.80],[.0,.64],[.34,.62]],.15,.055,K.azul);P([[.40,.74],[.10,.80],[-.04,.74],[.02,.67],[.34,.65]],.156,.02,K.hielo);
  P([[-.04,.78],[.02,.86],[-.35,.845],[-.78,.90],[-.80,.84],[-.4,.74]],.14,.04,K.neg);
  P([[-.08,.75],[-.42,.75],[-.88,.85],[-.86,.76],[-.42,.56],[-.1,.56]],.125,.04,K.azul);
  P([[.44,1.04],[.60,.98],[.72,.84],[.66,.70],[.50,.72],[.42,.86]],.13,.05,K.azul);P([[.44,1.03],[.58,.99],[.44,1.22],[.40,1.2]],.09,.02,K.ac);
  c.bola([.685,.83,0],[.05,.075,.095],K.bl,10,6,1);c.caja(-.9,.78,0,.03,.06,.18,hex('#ff5a4a'),2);c.caja(-.93,.56,0,.015,.12,.2,K.bl);
  c.tubo([.40,1.03,-.2],[.40,1.03,.2],.018,.018,K.neg);for(const z of[-1,1]){c.tubo([.40,1.03,z*.2],[.36,1.09,z*.38],.022,.026,K.neg);c.tubo([.40,1.06,z*.27],[.42,1.27,z*.36],.008,.008,K.neg,5);c.bola([.42,1.29,z*.38],[.02,.045,.07],K.neg,8,5);c.tubo([-.02,.38,z*.1],[-.02,.38,z*.26],.018,.018,K.neg,6)}
  // caja con el logo
  const B=c;B.caja(-.64,.93,0,.44,.02,.4,K.neg);const y=.955;P([[-.90,y],[-.40,y],[-.38,y+.03],[-.38,y+.40],[-.92,y+.40],[-.92,y+.03]],.27,.02,K.bl);
  for(const z of[1,-1]){const q=.272*z,a=-.65-.155*z,b=-.65+.155*z;c.tex([a,y+.045,q],[b,y+.045,q],[b,y+.355,q],[a,y+.355,q],K.bl,ATLAS.logo)}
  c.tex([-.923,y+.045,-.155],[-.923,y+.045,.155],[-.923,y+.355,.155],[-.923,y+.355,-.155],K.bl,ATLAS.logo);
  // tapa, gira sobre el borde de adelante (origen en la bisagra)
  t.perfil([[-.55,0],[0,0],[0,.05],[-.04,.075],[-.51,.075],[-.55,.05]],.278,.02,K.pet2);
  return{c,s,t}}
function hacerBolsa(){const b=new Pieza;b.caja(0,0,0,.26,.30,.18,K.kraft);b.caja(0,.24,0,.264,.05,.184,hex('#c58f52'));b.tex([-.09,.05,.092],[.09,.05,.092],[.09,.23,.092],[-.09,.23,.092],K.kraft,ATLAS.logo);for(const z of[-.05,.05])b.aro(.05,.008,hex('#a87440'),8,5,1,[0,Math.PI]);return b}
// ciudad (S guarda solo los volúmenes, para dibujar las sombras sin repetir cada detalle)
let S=new Pieza;const sombra=(p,f)=>{S.m=p.m;f(S)};
function lote(p,w,d,pisos,est,atras){const h=pisos*3+.6,k=est.k,z=-d/2;sombra(p,s=>s.caja(0,0,z,w,est.t?h+1:h,d,k));if(atras){est.to=0;est.b=0}p.caja(0,0,z,w,h,d,k);const lam=(a,b,y,q,Z,c)=>p.cua([a,y,Z],[b,y,Z],[b,y+q,Z],[a,y+q,Z],c);if(!atras){lam(-w/2,w/2,0,.62,.04,est.z);for(let f=1;f<pisos;f++)lam(-w/2,w/2,f*3+.1,.14,.04,K.bl)}const n=Math.max(1,Math.floor(w/2.6)),a=w/n;
  if(!atras)for(let f=0;f<pisos;f++)for(let i=0;i<n;i++){const x=-w/2+a*(i+.5),y=f*3+1.1,on=azar()<.6?entre(.75,1):0;
    if(f===0&&i===est.pu){p.cua([x-.55,.15,.03],[x+.55,.15,.03],[x+.55,2.35,.03],[x-.55,2.35,.03],K.pet2);continue}
    p.cua([x-.65,y-.1,.02],[x+.65,y-.1,.02],[x+.65,y+1.4,.02],[x-.65,y+1.4,.02],K.bl);p.cua([x-.55,y,.05],[x+.55,y,.05],[x+.55,y+1.3,.05],[x-.55,y+1.3,.05],K.vid,on);
    if(est.b&&f>0){p.caja(x,f*3+.75,.45,1.9,.12,.9,K.bl);for(const q of[-.92,-.46,0,.46,.92])lam(x+q-.03,x+q+.03,f*3+.85,.85,.88,K.pet2);lam(x-.95,x+.95,f*3+1.64,.07,.89,K.pet2)}}
  if(est.t){const y=h,m=y+Math.min(2.2,d*.22),o=.45;p.cua([-w/2-o,y-.05,o],[w/2+o,y-.05,o],[w/2+o,m,z],[-w/2-o,m,z],K.teja);p.cua([w/2+o,y-.05,-d-o],[-w/2-o,y-.05,-d-o],[-w/2-o,m,z],[w/2+o,m,z],K.teja);p.tri([-w/2,y,0],[-w/2,y,-d],[-w/2,m,z],k);p.tri([w/2,y,0],[w/2,y,-d],[w/2,m,z],k)}
  else{p.caja(0,h,z,w+.3,.35,d+.3,est.k2||K.hielo);if(azar()<.5)p.caja(entre(-w/4,w/4),h+.35,z,1.6,1.3,1.6,K.azul)}
  if(est.to){const m=Math.max(2,Math.floor(w/.7)),b=w/m;for(let i=0;i<m;i++)p.cua([-w/2+b*i,2.95,.05],[-w/2+b*(i+1),2.95,.05],[-w/2+b*(i+1),2.45,1.25],[-w/2+b*i,2.45,1.25],i%2?K.bl:est.to)}}
function estilo(bajo){const r=azar();return{k:uno([K.bl,K.hielo,hex('#a9d2e2'),hex('#7fb4cc'),K.ladr,hex('#e9dccd'),hex('#5f9bbb')]),t:bajo?r<.65:r<.2,b:r>.45,to:r>.3&&r<.6?uno([K.azul,K.teja,K.ac]):0,pu:0,z:uno([K.azul,K.pet2,hex('#8f5a48'),hex('#7d9fb0')]),k2:uno([K.hielo,K.bl])}}
function torre(p,x,z,w,h){sombra(p,s=>s.caja(x,0,z,w,h,w,K.bl));const k=uno([K.ladr,hex('#c98a6c'),K.bl,hex('#9cc7d9'),hex('#6ea6c2')]);p.caja(x,0,z,w,h,w,k);p.caja(x,h,z,w*.6,2,w*.6,K.azul);const nf=Math.floor(h/3.2);
  for(let f=1;f<nf;f++)for(const s of[1,-1]){const y=f*3.2,q=w/2+.05;for(let i=-1;i<2;i++){const o=azar()<.45?1:0,c=i*w*.3,a=w*.1;p.cua([x+c-a,y,z+s*q],[x+c+a,y,z+s*q],[x+c+a,y+1.7,z+s*q],[x+c-a,y+1.7,z+s*q],K.vid,o);p.cua([x+s*q,y,z+c-a],[x+s*q,y,z+c+a],[x+s*q,y+1.7,z+c+a],[x+s*q,y+1.7,z+c-a],K.vid,azar()<.45?1:0)}}}
function arbol(p,x,z,e=1){sombra(p,s=>s.bola([x,2.5*e,z],[1.35*e,1.1*e,1.3*e],K.bl,7,4));p.tubo([x,0,z],[x,1.7*e,z],.13*e,.1*e,hex('#7a5a48'),6);const k=uno([K.hoja,K.hoja2]);p.bola([x,2.6*e,z],[1.15*e,1.05*e,1.15*e],k,8,5);p.bola([x+.6*e,2.15*e,z+.3*e],.75*e,uno([K.hoja,K.hoja2]),6,4);p.bola([x-.6*e,2.3*e,z-.25*e],.8*e,k,6,4)}
function farol(p,g,x,z,s){sombra(p,q=>q.tubo([x,0,z],[x,5.3,z],.08,.06,K.bl,4,0,false));p.tubo([x,0,z],[x,5.2,z],.075,.055,K.pet2,7);p.tubo([x,5.2,z],[x,5.45,z+s*1.3],.05,.05,K.pet2,6);p.caja(x,5.36,z+s*1.35,.22,.1,.6,K.bl,1);g.disco(x,.19,z+s*1.7,4.4,3.6,[.42,.31,.15])}
function manzana(p,g,x0,x1,z0,z1,o={}){const w=x1-x0,d=z1-z0;p.caja((x0+x1)/2,0,(z0+z1)/2,w,.15,d,K.anden);const m=2.5;
  if(o.parque){p.caja((x0+x1)/2,.12,(z0+z1)/2,w-5,.06,d-5,K.pasto);for(let i=0;i<w*d/180;i++){const x=entre(x0+4,x1-4),z=entre(z0+4,z1-4);if(o.libre&&!o.libre(x,z))continue;arbol(p,x,z,entre(.9,1.5))}return}
  p.caja((x0+x1)/2,.12,(z0+z1)/2,w-5,.04,d-5,K.lote);
  const lado=(a,b,f,g2,eje,bajo,atras)=>{let x=a;while(x<b-3){let q=Math.min(entre(6.5,11),b-x);if(b-x-q<4)q=b-x;const c=x+q/2;if(!(o.sin&&eje==='S'&&x+q>o.sin[0]&&x<o.sin[1])){const M=p.m;p.m=mul(mover(eje==='S'||eje==='N'?c:f,.1,eje==='S'||eje==='N'?f:c),rotY(g2));lote(p,q-.05,entre(8,10),bajo?uno([1,1,2,2]):uno([2,3,3,4,5]),estilo(bajo),atras);p.m=M}
      else if(x<o.sin[0]){const r=o.sin[0]-x;if(r>3){const M=p.m;p.m=mul(mover(x+r/2,.1,f),rotY(0));lote(p,r-.05,9,bajo?2:3,estilo(bajo));p.m=M}q=o.sin[1]-x}x+=q}};
  lado(x0+m,x1-m,z1-m,0,'S',o.bajo);lado(x0+m,x1-m,z0+m,Math.PI,'N',0,!o.norte);lado(z0+m+10,z1-m-10,x1-m,Math.PI/2,'E',0);lado(z0+m+10,z1-m-10,x0+m,-Math.PI/2,'O',0);
  if(!o.plana&&w>40&&d>40)for(let i=0;i<2;i++)torre(p,x0+w*(i?.68:.32),z0+d*entre(.35,.5),entre(9,12),entre(20,42));
  for(let x=x0+6;x<x1-4;x+=17)if(!(o.sin&&x>o.sin[0]-2&&x<o.sin[1]+2)){farol(p,g,x,z1-.6,1);if(azar()<.8)arbol(p,x+8,z1-1.1,.75)}}
function via(p,x0,x1,z0,z1){p.cua([x0,.01,z1],[x1,.01,z1],[x1,.01,z0],[x0,.01,z0],K.via)}
function rayas(p,x,z,l,ej,c=K.bl){for(let i=0;i<l;i+=5)ej==='x'?p.cua([x+i,.03,z+.07],[x+i+2.2,.03,z+.07],[x+i+2.2,.03,z-.07],[x+i,.03,z-.07],c):p.cua([x-.07,.03,z+i+2.2],[x+.07,.03,z+i+2.2],[x+.07,.03,z+i],[x-.07,.03,z+i],c)}
function cebra(p,x,z,ej){for(let i=-3;i<=3;i++)ej==='x'?p.cua([x-1.1,.035,z+i+.27],[x+1.1,.035,z+i+.27],[x+1.1,.035,z+i-.27],[x-1.1,.035,z+i-.27],K.bl):p.cua([x+i-.27,.035,z+1.1],[x+i+.27,.035,z+1.1],[x+i+.27,.035,z-1.1],[x+i-.27,.035,z-1.1],K.bl)}

function restaurante(p,g){const M=p.m;p.m=mul(M,mover(1.5,.1,-6));const w=13;p.caja(0,0,-5,w,6.6,10,K.bl);sombra(p,s=>{s.caja(0,0,-5,w,6.6,10,K.bl);s.caja(0,3,.85,w,.1,1.7,K.bl);s.caja(3.7,0,.3,4.1,1,.6,K.bl)});p.caja(0,6.6,-5,w+.4,.4,10.4,K.pet2);
  p.caja(0,0,.03,w,.5,.1,K.azul);for(const x of[-4.7,-2.3]){p.cua([x-1.05,.55,.08],[x+1.05,.55,.08],[x+1.05,2.7,.08],[x-1.05,2.7,.08],hex('#ffe3b0'),1);p.caja(x,1.6,.1,2.1,.05,.05,K.pet2);p.caja(x,.55,.1,.05,2.15,.05,K.pet2)}
  p.caja(.1,0,.07,1.5,2.75,.1,K.pet2);p.cua([-.45,.2,.14],[.65,.2,.14],[.65,2.55,.14],[-.45,2.55,.14],hex('#ffe3b0'),1);
  p.cua([1.7,1,.08],[5.7,1,.08],[5.7,2.7,.08],[1.7,2.7,.08],hex('#ffe3b0'),1);p.caja(3.7,.85,.35,4.3,.14,.7,K.pet2);p.caja(3.7,.0,.3,4.1,.85,.5,K.ac);
  for(let i=0;i<16;i++){const a=-w/2+w/16*i,b=a+w/16,k=i%2?K.bl:K.azul;p.cua([a,3.7,.05],[b,3.7,.05],[b,3,1.7],[a,3,1.7],k)}
  p.caja(0,2.38,1.72,w,.62,.08,K.pet);p.tex([-.9,2.38,1.78],[2.6,2.38,1.78],[2.6,2.99,1.78],[-.9,2.99,1.78],K.pet,ATLAS.rest,2.5);
  for(const x of[-5.1,-2.55,0,2.55,5.1]){p.caja(x,4.05,.02,1.75,1.8,.1,K.azul);p.cua([x-.75,4.15,.09],[x+.75,4.15,.09],[x+.75,5.75,.09],[x-.75,5.75,.09],K.vid,1);p.caja(x,4.15,.1,.05,1.6,.05,K.bl)}
  for(const x of[-5.3,-2.9]){p.tubo([x,0,2],[x,.75,2],.05,.05,K.pet2,6);p.tubo([x,.75,2],[x,.8,2],.42,.42,K.bl,14);for(const s of[-.62,.62])p.caja(x+s,0,2,.32,.46,.32,K.ac)}
  for(const x of[-6.3,6.3]){p.caja(x,0,.6,.6,.5,.6,K.pet2);p.bola([x,.95,.6],[.42,.55,.42],K.hoja,9,7)}
  p.m=M;g.disco(1.5,.2,-3.4,8,3,[.3,.21,.1])}
function casa(p,g,x){const M=p.m;p.m=mul(M,mover(x,.1,-84.4));const w=10.5;p.caja(0,0,-4.5,w,6.2,9,K.bl);sombra(p,s=>s.caja(0,0,-4.5,w,7.4,9,K.bl));p.cua([-w/2-.6,6.1,.7],[w/2+.6,6.1,.7],[w/2+.6,8.3,-4.5],[-w/2-.6,8.3,-4.5],K.teja);p.cua([-w/2-.6,6.1,-9.7],[w/2+.6,6.1,-9.7],[w/2+.6,8.3,-4.5],[-w/2-.6,8.3,-4.5],K.teja);p.tri([-w/2,6.2,0],[-w/2,6.2,-9],[-w/2,8.2,-4.5],K.bl);p.tri([w/2,6.2,0],[w/2,6.2,-9],[w/2,8.2,-4.5],K.bl);
  p.caja(0,0,.6,2.6,.16,1.2,K.gris);p.caja(0,.16,.06,1.75,2.75,.1,K.pet2);p.cua([-.62,.2,.12],[.62,.2,.12],[.62,2.7,.12],[-.62,2.7,.12],K.amar,1);p.caja(-1.05,.16,.6,.09,2.5,1.05,K.azul);
  p.cua([-1.7,3.45,.05],[1.7,3.45,.05],[1.7,3.15,1.5],[-1.7,3.15,1.5],K.teja);
  for(const[a,b]of[[-3.4,1],[3.4,1],[-3.4,4],[0,4],[3.4,4]]){p.caja(a,b-.12,.02,1.85,1.75,.1,K.pet2);p.cua([a-.8,b,.09],[a+.8,b,.09],[a+.8,b+1.5,.09],[a-.8,b+1.5,.09],K.vid,1);p.caja(a,b,.1,.05,1.5,.05,K.pet2);p.caja(a,b-.3,.3,1.9,.25,.4,K.teja);for(let i=-2;i<3;i++)p.bola([a+i*.38,b+.05,.32],.19,i%2?K.hoja:K.hoja2,6,5)}
  // sala iluminada detrás de la puerta
  const q=(a,b,c,d,z,k,k2=k)=>gradua(p,a,b,c,d,z,k,k2);q(-.62,.60,.62,2.70,.128,hex('#ffd9a0'),hex('#f2b87e'));p.disco2([.30,2.08,.129],.32,hex('#fff0cd'),hex('#f6c188'));q(-.62,.2,.62,.60,.130,hex('#8a5230'),hex('#b06c42'));q(-.62,.60,.62,.65,.131,hex('#fff1dc'));for(const X of[-.35,-.02,.31])q(X,.2,X+.008,.60,.1305,hex('#7b4729'));
  q(-.52,1.52,-.08,2.06,.131,hex('#9b5d38'));q(-.48,1.56,-.12,2.02,.132,hex('#d9f0f6'),hex('#8fcfe6'));p.tri([-.48,1.56,.133],[-.12,1.56,.133],[-.24,1.84,.133],hex('#4d9a72'),2);p.tri([-.48,1.56,.134],[-.22,1.56,.134],[-.40,1.76,.134],hex('#2f7d63'),2);
  q(-.06,.44,.62,.80,.132,hex('#1d6f9b'),hex('#2c8dbd'));q(.0,.76,.62,1.12,.131,hex('#2a86b4'),hex('#48a9d2'));q(.24,.84,.46,1.04,.133,hex('#ffd27a'),hex('#ffe3a6'));q(-.12,.40,.04,.92,.133,hex('#17608a'),hex('#2580ab'));q(.0,.34,.05,.44,.132,hex('#5b3520'));
  q(.38,2.30,.392,2.7,.133,hex('#3b2a22'));p.tri([.24,2.14,.133],[.53,2.14,.133],[.385,2.40,.133],hex('#ea6a55'),2);p.disco2([.385,2.13,.134],.07,hex('#fffbe8'),hex('#ffe9b0'));
  // farolitos, luces de cuerda, materas, tapete y número
  for(const s of[-1.38,1.38]){p.caja(s,2.18,.12,.13,.34,.13,K.pet);p.caja(s,2.22,.17,.09,.25,.09,[1,.88,.6],1)}
  let a=null;for(let i=0;i<=22;i++){const u=i/22,X=-1.62+3.24*u,y=3.08-.13*Math.abs(Math.sin(u*Math.PI*4)),b=[X,y,1.46];if(a)p.tubo(a,b,.006,.006,K.pet,4);if(i%2)p.bola([X,y-.045,1.46],[.034,.045,.034],[1,.9,.62],8,6,1);a=b}
  p.caja(0,.16,.80,1.12,.018,.56,hex('#8c5a3c'));p.caja(0,.165,.80,1.0,.018,.44,hex('#a8704a'));
  const mata=(X,Z,e,fl)=>{p.forma([[.0,X,.13*e,.13*e],[.02,X,.14*e,.14*e],[.30*e,X,.19*e,.19*e],[.34*e,X,.205*e,.205*e],[.345*e,X,.16*e,.16*e],[.30*e,X,.01,.01]],K.teja,14);const n0=p.a.length;for(let i=0;i<22;i++){const g=i*2.4,r=(.05+.16*((i*7)%11)/11)*e,y=(.42+.34*((i*5)%13)/13)*e;p.bola([X+Math.cos(g)*r,y,Math.sin(g)*r],[.085*e,.10*e,.075*e],i%3?K.hoja:K.hoja2,7,5);if(fl&&i%2)p.bola([X+Math.cos(g)*r*1.35,y+.07*e,Math.sin(g)*r*1.35],[.036*e,.034*e,.036*e],i%4===1?hex('#ff7f9d'):hex('#ffd0dc'),7,5)}};
  const con3=(X,Z,e,fl)=>{const m=p.m;p.m=mul(m,mover(0,0,Z));mata(X,Z,e,fl);p.m=m};con3(-1.78,.62,1.15,1);con3(1.72,.55,1.3,1);con3(2.25,.72,.85,0);
  p.caja(1.02,1.30,.12,.09,.15,.03,K.bl);p.bola([1.02,1.375,.14],[.022,.022,.01],K.ac,8,6);
  p.m=M;g.disco(x,.21,-82.6,4.6,3.2,[.80,.54,.25])}
// un cuadro de luz que cambia de color de abajo hacia arriba
function gradua(p,a,b,c,d,z,k,k2){const n=[0,0,1];p.v([a,b,z],n,k,2);p.v([c,b,z],n,k,2);p.v([c,d,z],n,k2,2);p.v([a,b,z],n,k,2);p.v([c,d,z],n,k2,2);p.v([a,d,z],n,k2,2)}
Pieza.prototype.disco2=function(c,r,k,k2,m=20){const n=[0,0,1],q=i=>[c[0]+Math.max(-1,Math.min(1,Math.cos(i/m*Math.PI*2)))*r,c[1]+Math.sin(i/m*Math.PI*2)*r,c[2]];for(let i=0;i<m;i++){this.v(c,n,k,2);this.v(q(i),n,k2,2);this.v(q(i+1),n,k2,2)}};
// la sede: fachada con aviso, vitrina con cascos y cajas
function sede(p,g,x,z){const M=p.m;p.m=mul(M,mover(x,.1,z));const w=9.4;p.caja(0,0,-.35,w,3.5,.7,hex('#dfeef4'));p.caja(0,0,.02,w,.62,.06,K.pet);p.caja(0,.62,.03,w,.05,.08,K.ac);
  p.caja(0,2.34,.30,w+.1,.86,.72,K.pet);p.caja(0,2.30,.30,w+.14,.05,.76,K.ac,1);gradua(p,-w/2,2.36,w/2,3.19,.662,K.pet,K.pet);p.tex([-.82,2.40,.665],[1.42,2.40,.665],[1.42,2.96,.665],[-.82,2.96,.665],K.pet,ATLAS.dom,2.5);p.caja(-1.14,2.44,.665,.46,.46,.02,K.hielo,2);p.tex([-1.35,2.455,.68],[-.93,2.455,.68],[-.93,2.875,.68],[-1.35,2.875,.68],K.hielo,ATLAS.logo,2.5);
  // vitrina: cascos y cajas de la marca
  const q=(a,b,c,d,k,k2=k,Z=.07)=>gradua(p,a,b,c,d,Z,k,k2);p.caja(-1.05,.74,.03,3.5,1.52,.07,K.pet2);q(-2.72,.80,.62,2.20,hex('#e9b276'),hex('#ffe9c4'));for(const y of[1.12,1.66]){q(-2.72,y-.10,.62,y,hex('#eebf88'),hex('#c78d56'),.072);p.caja(-1.05,y,.09,3.3,.035,.10,hex('#7a4a30'),2)}
  const cas=(X,y,k,v)=>{p.casco([X,y+.13,.11],[.145,.145,.06],k,16,10,(a,b)=>b>-.8,2);p.bola([X+.035,y+.125,.150],[.095,.052,.028],K.pet,10,6,2);p.bola([X+.055,y+.145,.172],[.05,.012,.006],hex('#7fc4de'),8,5,2);v&&p.caja(X,y+.235,.15,.10,.018,.02,K.ac,2)},cj=(X,y,k)=>{p.caja(X,y,.12,.36,.30,.08,k,2);p.caja(X,y+.25,.125,.37,.05,.085,K.pet2,2);p.tex([X-.10,y+.03,.163],[X+.10,y+.03,.163],[X+.10,y+.23,.163],[X-.10,y+.23,.163],k,ATLAS.logo,2.5)};
  for(let i=0;i<6;i++){const X=-2.45+i*.56;i%2?cj(X,1.695,K.bl):cas(X,1.695,i===2?hex('#2f8fbd'):K.bl,1);i%2?cas(X,1.155,i===3?K.bl:hex('#2f8fbd'),1):cj(X,1.155,i===2?hex('#cde8f1'):K.bl)}
  for(const X of[-2.76,-1.05,.66])p.caja(X,.76,.14,.05,1.48,.04,K.pet2);
  // puerta y afiche
  p.caja(1.72,.0,.03,1.16,2.26,.07,K.pet2);q(1.22,.10,2.22,2.18,hex('#c98f5c'),hex('#ffe6bd'),.075);q(1.22,.10,2.22,.55,hex('#8f5a38'),hex('#a96d45'),.077);p.caja(1.72,.1,.10,.05,2.1,.03,K.pet2);for(const X of[1.60,1.84])p.caja(X,.95,.12,.03,.34,.04,K.gris);
  p.caja(3.35,.86,.04,1.5,1.22,.05,K.ac);p.tex([2.66,1.16,.07],[4.04,1.16,.07],[4.04,1.72,.07],[2.66,1.72,.07],K.ac,ATLAS.equipo);
  for(const X of[-3.6,2.5]){p.forma([[0,X,.17,.17],[.36,X,.24,.24],[.37,X,.18,.18]],K.bl,14);for(let i=0;i<16;i++){const a=i*2.4,r=.05+.17*((i*7)%11)/11;p.bola([X+Math.cos(a)*r,.55+.40*((i*5)%13)/13,Math.sin(a)*r*.8],[.11,.13,.09],i%3?K.hoja:K.hoja2,7,5)}}
  p.m=M;g.disco(x-.6,.20,z+1.5,4.6,2.0,[.72,.50,.24])}

function relieve(p,cx,cz){const na=72,R=[175,200,235,280,330,390,470,560],al=(a,r)=>{const t=(r-175)/300,n=Math.sin(a*5+1)*.16+Math.sin(a*11+r*.02)*.1+Math.sin(a*23+r*.05)*.05;return Math.max(0,Math.min(1.1,t))*(150+95*Math.sin(a*3+.6))*(1+n)+(r>180?Math.sin(a*31+r)*3:0)};
  const q=(i,j)=>{const a=i/na*Math.PI*2,r=R[j];return[cx+Math.cos(a)*r,al(a,r),cz+Math.sin(a)*r]};const V=[hex('#79b3ad'),hex('#69a7a8'),hex('#5b99a4'),hex('#4a889c'),hex('#3f7b95'),hex('#376f8d'),hex('#306585')];
  for(let i=0;i<na;i++)for(let j=0;j<7;j++){const a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1),k=V[j].map(v=>v*entre(.95,1.05));p.tri(a,b,c,k);p.tri(a,c,d,V[j])}
  for(let i=0;i<900;i++){const a=entre(0,Math.PI*2),r=entre(188,275)-(azar()*azar())*40,rr=Math.max(182,r);if(Math.sin(a*4+1)<-.35)continue;const y=al(a,rr)-3,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr,h=entre(5,7);p.caja(x,y,z,entre(3,5),h,entre(3,5),uno([K.ladr,K.teja,K.bl,K.hielo,hex('#d8a084'),hex('#8fc0d4')]),azar()<.3?.45:0)}}

// la ciudad se arma por partes, cuando hacen falta
const X=[[-120,-63.5],[-56.5,28.5],[35.5,82.5],[89.5,146.5],[153.5,256.5],[263.5,330]],Z=[[-230,-153.5],[-146.5,-81.5],[-74.5,-3.5],[3.5,66.5]];
const suelo=(p)=>{p.cua([-900,-.05,900],[1100,-.05,900],[1100,-.05,-1000],[-900,-.05,-1000],K.lote);for(const z of[0,-78,-150,70])via(p,-120,330,z-3.5,z+3.5);for(const x of[-60,32,86,150,260])via(p,x-3.5,x+3.5,-230,70);
    for(const[a,b]of[[-56,28],[36,82],[90,146],[154,256],[264,326]]){rayas(p,a,0,b-a-2,'x');rayas(p,a,-78,b-a-2,'x')}rayas(p,86,-73,68,'z');for(const x of[32,86,150,260])for(const z of[0,-78]){cebra(p,x-4.8,z,'x');cebra(p,x+4.8,z,'x')}cebra(p,86,-5,'z');cebra(p,86,-73,'z')};
function setComun(L){const o={};let p=new Pieza;suelo(p);o.piso=L.subir(p);semilla=5;p=new Pieza;relieve(p,60,-60);o.cerros=L.subir(p);p=new Pieza;p.m=ID();const h=[.95,.8,.5].map(v=>v*.33);p.v([.7,.02,0],[0,1,0],h);p.v([9,.02,-2.6],[0,1,0],[0,0,0]);p.v([10.5,.02,0],[0,1,0],[0,0,0]);p.v([.7,.02,0],[0,1,0],h);p.v([9,.02,2.6],[0,1,0],[0,0,0]);p.v([10.5,.02,0],[0,1,0],[0,0,0]);p.v([.7,.83,0],[0,1,0],h);p.v([6,.1,-1],[0,1,0],[0,0,0]);p.v([6,.9,1],[0,1,0],[0,0,0]);o.faro=L.subir(p);return o}
function setDia(L){const o={},g=new Pieza;
  semilla=11;S=new Pieza;let p=new Pieza;manzana(p,g,...X[0],...Z[2],{bajo:1});manzana(p,g,...X[1],...Z[2],{bajo:1,sin:[-5.2,8.2]});manzana(p,g,...X[2],...Z[2],{bajo:1});manzana(p,g,...X[3],...Z[2],{});manzana(p,g,...X[1],...Z[1],{plana:1});manzana(p,g,...X[2],...Z[1],{});manzana(p,g,...X[3],...Z[1],{});
  const lib=(x,z)=>z>17;manzana(p,g,...X[1],...Z[3],{parque:1,libre:lib});manzana(p,g,...X[2],...Z[3],{parque:1,libre:lib});manzana(p,g,...X[3],...Z[3],{});manzana(p,g,...X[0],...Z[3],{plana:1});restaurante(p,g);
  // viaducto del metro sobre la avenida
  for(let z=-216;z<68;z+=18)if(Math.abs(z)>5&&Math.abs(z+78)>5){p.tubo([32,0,z],[32,7,z],.75,.6,K.hielo,12);p.caja(32,6.6,z,5.4,.7,1.2,K.hielo)}p.caja(32,7.3,-80,6,.7,300,K.bl);for(const s of[-1,1])p.caja(32+s*2.9,8,-80,.15,.7,300,K.hielo);
  o.a=L.subir(p);S.m=ID();S.caja(32,7.3,-80,6,.7,300,K.bl);o.sa=L.subir(S);
  o.g=L.subir(g);
  // tren del metro y metrocable
  p=new Pieza;for(let i=0;i<4;i++){p.caja(0,0,i*15.4,2.9,3.3,14.8,K.bl);p.caja(0,1.5,i*15.4,2.96,1.15,13.6,K.vid,.8);p.caja(0,.35,i*15.4,2.97,.35,14.8,K.ac)}o.tren=L.subir(p);
  p=new Pieza;p.perfil([[-1.3,-3],[1.3,-3],[1.6,-1.6],[1.2,-.4],[-1.2,-.4],[-1.6,-1.6]],1.2,.2,K.bl);p.perfil([[-1.35,-2.1],[1.35,-2.1],[1.1,-.8],[-1.1,-.8]],1.22,.05,K.azul);p.tubo([0,-.4,0],[0,1.2,0],.08,.08,K.pet2,5);o.cabina=L.subir(p);
  p=new Pieza;const A=CABLE[0],B=CABLE[1];for(const s of[-2.2,2.2])p.tubo([A[0]+s,A[1],A[2]],[B[0]+s,B[1],B[2]],.14,.14,K.pet2,4);for(const t of[.12,.38,.64,.9]){const x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,z=A[2]+(B[2]-A[2])*t;p.tubo([x,y-46,z],[x,y,z],1.1,.6,K.bl,8);p.caja(x,y-.5,z,7,.6,.8,K.bl)}o.cable=L.subir(p);
return o}
function setNoche(L){const o={},g2=new Pieza;let p;
  semilla=23;S=new Pieza;p=new Pieza;manzana(p,g2,...X[3],...Z[2],{norte:1});manzana(p,g2,...X[3],...Z[1],{});manzana(p,g2,...X[4],...Z[1],{bajo:1,sin:[204,216.5]});manzana(p,g2,...X[5],...Z[1],{});manzana(p,g2,...X[5],...Z[2],{norte:1});manzana(p,g2,...X[2],...Z[1],{});manzana(p,g2,...X[4],...Z[0],{});manzana(p,g2,...X[3],...Z[0],{plana:1});
  manzana(p,g2,...X[4],...Z[2],{parque:1,libre:(x,z)=>z<-84+18?false:z>-58||0});for(let x=158;x<170;x+=17)farol(p,g2,x,-73.8,-1);casa(p,g2,210.3);sede(p,g2,189.9,-83.28);o.b=L.subir(p);o.sb=L.subir(S);
  o.g=L.subir(g2);return o}
const CABLE=[[-150,34,-185],[150,104,-300]];

// mapa: límites urbanos reales de los 10 municipios (Alcaldía de Medellín, barrios unidos y simplificados)
const ORDEN={'Medellín':0,'Envigado':1,'Itagüí':1.4,'Bello':1.8,'Sabaneta':2.4,'La Estrella':2.8,'Copacabana':3.2,'Caldas':3.8,'Girardota':4.2,'Barbosa':5};
function mapa(L){const p=new Pieza,s=new Pieza,al=12;for(const[n,c,ps]of MAPA){const e=10+ORDEN[n]+(n==='Medellín'?.2:.6);for(const P of ps){for(const t of orejas(P))p.tri(...t.map(i=>[P[i][0],al,P[i][1]]),K.azul,e);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];p.cua([a[0],0,a[1]],[b[0],0,b[1]],[b[0],al,b[1]],[a[0],al,a[1]],K.pet2,0)}}
    if(n!=='Medellín'){const N=26,A=[-10,20],h=Math.hypot(c[0]-A[0],c[1]-A[1])*.2+14,pt=t=>[A[0]+(c[0]-A[0])*t,al+2+Math.sin(t*Math.PI)*h,A[1]+(c[1]-A[1])*t],d=uni([c[0]-A[0],0,c[1]-A[1]]),w=2.6,b=e-10-.7;
      for(let i=0;i<N;i++){const a=pt(i/N),q=pt((i+1)/N),x=-d[2]*w,z=d[0]*w,E=30+b+i/N*.9,r=(v,k)=>s.v(v,[0,1,0],K.pet,k);const A1=[a[0]+x,a[1],a[2]+z],A2=[a[0]-x,a[1],a[2]-z],B1=[q[0]+x,q[1],q[2]+z],B2=[q[0]-x,q[1],q[2]-z];r(A1,E);r(A2,E);r(B2,E+.03);r(A1,E);r(B2,E+.03);r(B1,E+.03)}}}
  // recorrido de la app (ilustrativo)
  const r=new Pieza;for(let i=0;i<RECO.length-1;i++){const a=RECO[i],b=RECO[i+1];r.tubo([a[0],al+1.5,a[1]],[b[0],al+1.5,b[1]],1.7,1.7,K.pet,8,1.9);r.bola([b[0],al+1.5,b[1]],1.7,K.pet,8,5,1.9)}
  for(const[x,z]of[RECO[0],RECO[RECO.length-1],[58,-38],[-88,-60],[-120,96],[70,96],[-40,-120]])r.tubo([x,al,z],[x,al+4,z],4.6,4.6,K.bl,18),r.tubo([x,al+4,z],[x,al+5,z],3,3,K.pet,18);
  return{t:L.subir(p),arcos:L.subir(s),reco:L.subir(r)}}
const RECO=[[-70,120],[-70,70],[-24,70],[-24,14],[28,14],[28,-44],[-4,-44],[-4,-84]];
function enReco(t){let l=[],T=0;for(let i=0;i<RECO.length-1;i++){const d=Math.hypot(RECO[i+1][0]-RECO[i][0],RECO[i+1][1]-RECO[i][1]);l.push(d);T+=d}let s=t*T;for(let i=0;i<l.length;i++){if(s<=l[i]||i===l.length-1){const a=RECO[i],b=RECO[i+1],q=Math.min(1,s/l[i]);return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,Math.atan2(-(b[1]-a[1]),b[0]-a[0])]}s-=l[i]}}
