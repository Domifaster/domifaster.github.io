// Los lugares del recorrido. Cada uno se arma solo cuando el visitante se acerca.
const giraA=(p,x,y,z,a,f)=>{const m=p.m;p.m=mul(m,mul(mover(x,y,z),rotY(a)));f();p.m=m};
const TX=(c,s)=>hex(c).map(v=>v*(s||1));
// carros: el color se da al pintar
function hacerCarro(){const c=new Pieza,d=new Pieza;c.perfil([[-2.05,.42],[-2.1,.78],[-1.95,.95],[-1.25,1.02],[1.0,.98],[1.95,.82],[2.1,.62],[2.08,.40]],.86,.10,K.bl);c.perfil([[-1.45,.98],[-.95,1.46],[.35,1.47],[1.02,.98]],.74,.10,K.bl);
  d.perfil([[-1.28,1.02],[-.90,1.38],[-.36,1.39],[-.36,1.02]],.755,.02,K.vid);d.perfil([[-.26,1.02],[-.26,1.39],[.30,1.39],[.80,1.02]],.755,.02,K.vid);d.cua([.99,1.0,.62],[.99,1.0,-.62],[.42,1.42,-.55],[.42,1.42,.55],K.vid);d.cua([-1.44,1.02,-.6],[-1.44,1.02,.6],[-1.0,1.42,.54],[-1.0,1.42,-.54],K.vid);
  for(const x of[-1.28,1.30])for(const z of[-.80,.80]){d.tubo([x,.33,z-.1],[x,.33,z+.1],.33,.33,K.neg,16);d.tubo([x,.33,z-.11],[x,.33,z+.11],.18,.18,K.hielo,10)}
  for(const z of[-.6,.6]){d.bola([2.03,.68,z],[.07,.09,.16],K.bl,8,5,1);d.caja(-2.09,.72,z,.05,.13,.3,hex('#ff5a4a'),2)}d.caja(2.08,.45,0,.06,.1,1.2,K.neg);d.caja(-2.1,.5,0,.03,.12,.4,K.bl);return[c,d]}
function hacerBus(){const c=new Pieza,d=new Pieza;c.perfil([[-4.6,.45],[-4.65,2.7],[-4.5,2.95],[4.4,2.95],[4.62,2.6],[4.7,1.2],[4.68,.45]],1.2,.10,K.bl);d.perfil([[-4.3,1.45],[-4.3,2.5],[4.15,2.5],[4.2,1.45]],1.215,.02,K.vid);for(let x=-3.3;x<4;x+=1.25)d.caja(x,1.45,0,.09,1.05,2.44,K.bl);d.cua([4.70,1.3,.95],[4.70,1.3,-.95],[4.63,2.6,-.95],[4.63,2.6,.95],K.vid);d.cua([-4.66,1.6,-.9],[-4.66,1.6,.9],[-4.67,2.55,.9],[-4.67,2.55,-.9],K.vid);d.caja(0,.95,0,9.2,.16,2.42,K.ac);for(const x of[-2.9,3.0])for(const z of[-1.08,1.08]){d.tubo([x,.46,z-.12],[x,.46,z+.12],.46,.46,K.neg,16);d.tubo([x,.46,z-.13],[x,.46,z+.13],.24,.24,K.gris,10)}for(const z of[-.85,.85]){d.caja(-4.68,.85,z,.05,.3,.22,hex('#ff5a4a'),2);d.bola([4.7,.8,z],[.05,.12,.18],K.bl,8,5,1)}return[c,d]}
// trancón: avenida de tres carriles
function setTrancon(L){semilla=31;S=new Pieza;const p=new Pieza,g=new Pieza,o={};p.cua([-200,-.03,300],[500,-.03,300],[500,-.03,-300],[-200,-.03,-300],K.lote);via(p,-120,330,-5.6,5.6);for(const z of[-1.85,1.85])rayas(p,-60,z,220,'x');
  for(const[x0,x1]of[[-62,-12],[-4,44],[52,104],[112,160]]){manzana(p,g,x0,x1,-46,-5.6,{});manzana(p,g,x0,x1,5.6,46,{norte:1})}for(const x of[-8,48,108]){via(p,x-4,x+4,-60,60);cebra(p,x-6,0,'x')}
  // semáforo
  for(const z of[-6.2,6.2]){p.tubo([43.5,0,z],[43.5,4.2,z],.08,.07,K.pet2,8);p.caja(43.5,3.4,z,.32,1.05,.32,K.neg)}p.tubo([43.5,4.2,-6.2],[43.5,4.6,-1.4],.06,.05,K.pet2,7);p.caja(43.5,3.75,-1.4,.32,1.05,.34,K.neg);o.m=L.subir(p);o.s=L.subir(S);o.g=L.subir(g);
  const l=new Pieza;l.bola([0,0,0],[.05,.12,.12],K.bl,10,8,2);o.luz=L.subir(l);const c=hacerCarro(),b=hacerBus();o.carro=c.map(x=>L.subir(x));o.bus=b.map(x=>L.subir(x));
  semilla=12;o.fila=[];const T=['#f4c338','#eef4f7','#c4483a','#3f7fa6','#f4c338','#8fa3ae','#24465c','#f4c338','#dfe8ec'].map(h=>hex(h));for(const[z,x0]of[[-3.7,-26],[0,-30],[3.7,-24]]){let x=x0,i=0;while(x<41){const B=z===-3.7&&(i===5||i===10),h=B?9.6:4.3;if(x+h>41)break;o.fila.push([x+h/2,z+entre(-.12,.12),B,B?hex('#e9f5f9'):T[Math.floor(azar()*T.length)]]);x+=h+entre(.9,1.7);i++}}return o}
// carretera de montaña, bajando hacia el valle
const curvaM=x=>13*Math.sin(x/36),altoM=x=>-x*.075;
function setMontana(L){semilla=77;const p=new Pieza,o={},s=new Pieza;
  const R=(x,w)=>{const r=Math.sin(x*.21+w*.13)*1.1+Math.sin(x*.083-w*.21)*1.7;if(w<-6){const d=-w-6;return Math.min(95,d*.85+Math.min(d*.3,3)*r)}if(w>6){const d=w-6;return Math.max(-88-altoM(x),-d*.78+Math.min(d*.3,3)*r)}return 0};
  const q=(x,w)=>[x,altoM(x)+R(x,w),curvaM(x)+w],Ws=[-125,-90,-64,-44,-30,-20,-13,-9,-6,6,7.6,12,19,29,42,60,84,115],V=['#5f9a86','#5b9683','#6aa58f','#4f8a7c','#74ad94'].map(h=>hex(h));
  for(let x=-90;x<330;x+=6)for(let j=0;j<Ws.length-1;j++){const w=Ws[j],v=Ws[j+1];if(w===-6)continue;const a=q(x,v),b=q(x+6,v),c=q(x+6,w),d=q(x,w),k=w===-9||w===6?hex('#b99a78'):uno(V).map(t=>t*entre(.94,1.06));p.tri(a,b,c,k);p.tri(a,c,d,k)}
  for(let x=-90;x<330;x+=3){const f=(w,a,b,k,y)=>p.cua([a,altoM(a)+y,curvaM(a)+w[1]],[b,altoM(b)+y,curvaM(b)+w[1]],[b,altoM(b)+y,curvaM(b)+w[0]],[a,altoM(a)+y,curvaM(a)+w[0]],k);f([-6,6],x,x+3,hex('#66808f'),0);f([-4.6,-4.45],x,x+3,K.bl,.02);f([4.45,4.6],x,x+3,K.bl,.02);f([-.16,-.04],x,x+3,hex('#ffd25a'),.02);f([.04,.16],x,x+3,hex('#ffd25a'),.02);
    const A=[x,altoM(x),curvaM(x)+5.4],B=[x+3,altoM(x+3),curvaM(x+3)+5.4];p.cua([A[0],A[1]+.42,A[2]],[B[0],B[1]+.42,B[2]],[B[0],B[1]+.72,B[2]],[A[0],A[1]+.72,A[2]],K.hielo);p.caja(A[0],A[1],A[2]+.1,.1,.7,.1,K.gris)}
  const pino=(x,w,e)=>{const[a,b,c]=q(x,w);p.tubo([a,b-.5,c],[a,b+1.2*e,c],.14*e,.1*e,hex('#76543f'),5);for(let i=0;i<3;i++)p.tubo([a,b+(.8+i*1.05)*e,c],[a,b+(2.5+i*1.05)*e,c],(1.35-i*.33)*e,.02,uno(['#2f7a6a','#3a8875','#276b5f'].map(h=>hex(h))),8,0,false)};
  for(let i=0;i<150;i++)pino(entre(-80,320),-entre(13,75),entre(1,2.1));for(let i=0;i<80;i++)pino(entre(-80,320),entre(17,60),entre(.9,1.6));
  // el valle y las montañas del frente
  const y0=-92;p.cua([-900,y0,1400],[1300,y0,1400],[1300,y0,60],[-900,y0,60],hex('#9fc3bd'));for(let i=0;i<2300;i++){const x=entre(-420,820),z=165+Math.pow(azar(),1.2)*330,h=azar()<.10?entre(14,30):entre(3,7),w=entre(3.5,8);p.caja(x,y0,z,w,h,w,uno([K.ladr,K.bl,K.bl,K.hielo,hex('#e3b89f'),hex('#a9d2e2'),hex('#e9dccd'),hex('#d8a084')]),azar()<.3?.5:0)}
  for(const[z,al,k]of[[640,96,'#4f9a8b'],[800,150,'#5b9fae'],[980,205,'#7fb4cf']]){let a=null;for(let x=-1100;x<=1500;x+=52){const h=al*(.62+.25*Math.sin(x*.006+z)+.16*Math.sin(x*.017+z*2)+.07*Math.sin(x*.05));const b=[x,y0+h,z];if(a){p.cua([a[0],y0,z-190],[x,y0,z-190],b,a,hex(k).map(v=>v*entre(.96,1.04)))}a=b}}
  // letrero verde de carretera
  const x=92,[a,b,c]=[x,altoM(x)-.6,curvaM(x)+7.3];for(const d of[-1.1,1.1])p.tubo([a,b-.4,c+d],[a,b+3.7,c+d],.07,.07,K.gris,7);p.caja(a,b+2.1,c,.08,1.7,3.4,hex('#1f6f55'));p.tex([a-.05,b+2.1,c-1.7],[a-.05,b+2.1,c+1.7],[a-.05,b+3.8,c+1.7],[a-.05,b+3.8,c-1.7],hex('#1f6f55'),ATLAS.vial);o.m=L.subir(p);return o}
const rutaM=(s,w)=>{const x=s,h=Math.atan2(-13/36*Math.cos(x/36),1);return[x,altoM(x),curvaM(x)+w,h,Math.atan(-.075),-13/36/36*Math.sin(x/36)]};
// unidad residencial con portería
function setPorteria(L){semilla=9;S=new Pieza;const p=new Pieza,g=new Pieza,o={};p.cua([-200,-.02,200],[200,-.02,200],[200,-.02,-200],[-200,-.02,-200],hex('#7fae9f'));via(p,-60,60,-3.6,3.6);p.caja(-2,0,-6.6,30,.15,6,K.anden);p.caja(-10,0,6.3,46,.15,5.4,K.anden);rayas(p,-50,0,44,'x');
  // muro, entrada y nombre
  for(const[a,b]of[[-26,-5.9],[5.2,30]]){const z=(a+b)/2;p.caja(8,0,z,.4,2.3,b-a,hex('#e9dccd'));p.caja(8,2.3,z,.55,.14,b-a,K.teja);sombra(p,s=>s.caja(8,0,z,.4,2.4,b-a,K.bl));for(let i=a+1.5;i<b;i+=2.1)p.bola([7.2,.7,i],[.55,.75,.95],uno([K.hoja,K.hoja2]),7,5)}
  // caseta
  giraA(p,4.1,.15,-5.4,0,()=>{p.caja(0,0,0,3.4,2.9,2.5,K.bl);sombra(p,s=>s.caja(0,0,0,3.4,3.1,2.5,K.bl));p.caja(0,2.9,.25,4.1,.22,3.4,K.azul);p.caja(0,0,1.27,3.42,.95,.05,K.azul);p.cua([-1.5,1.05,1.27],[.55,1.05,1.27],[.55,2.2,1.27],[-1.5,2.2,1.27],K.amar,1);p.caja(-.48,1.05,1.3,.05,1.15,.05,K.pet2);p.caja(-.48,.98,1.42,2.2,.07,.35,K.pet2);p.cua([.8,.05,1.28],[1.5,.05,1.28],[1.5,2.2,1.28],[.8,2.2,1.28],K.pet2);p.tex([-1.45,2.28,1.29],[.95,2.28,1.29],[.95,2.88,1.29],[-1.45,2.88,1.29],K.bl,ATLAS.port,0);p.cua([-1.73,1.05,.9],[-1.73,1.05,-.9],[-1.73,2.2,-.9],[-1.73,2.2,.9],K.amar,1)});
  p.caja(6.1,.0,-3.75,.34,1.1,.34,K.pet2);
  // torres, casas y árboles detrás
  for(const[x,z,w,h]of[[27,-22,13,34],[30,14,13,42],[52,-6,14,50],[24,34,12,30],[48,-40,13,40],[56,30,14,36]])torre(p,x,z,w,h);for(const[x,z,e]of[[11,-9,1.5],[14,-14,1.8],[11.5,9,1.6],[16,6.5,1.2],[17,-5.5,1.2],[-9,-8.6,1.3],[-17,-8.4,1.5],[-2.4,-9.6,1.4]])arbol(p,x,z,e);farol(p,g,.2,-4.6,1);farol(p,g,13,-4.4,1);farol(p,g,-15,-4.6,1);g.disco(3.6,.17,-3.6,3.6,2.2,[.5,.36,.17]);o.m=L.subir(p);o.s=L.subir(S);o.g=L.subir(g);
  const t=new Pieza;t.caja(0,-.07,2.9,.09,.14,6.3,K.bl);for(let i=0;i<5;i++)t.caja(0,-.075,.7+i*1.25,.1,.15,.6,hex('#e2563f'));o.talan=L.subir(t);return o}
// oficina de despacho, por dentro
function setDespacho(L){const p=new Pieza,o={};semilla=3;for(let i=-7;i<7;i++)for(let j=-5;j<6;j++)p.cua([i,0,j+1],[i+1,0,j+1],[i+1,0,j],[i,0,j],(i+j)%2?hex('#c9dde6'):hex('#bdd4df'));p.cua([-7,0,-2.9],[7,0,-2.9],[7,4.6,-2.9],[-7,4.6,-2.9],hex('#dcebf1'));p.caja(0,0,-2.87,14,.16,.06,K.azul);
  p.cua([-7,0,-2.88],[7,0,-2.88],[7,1.05,-2.88],[-7,1.05,-2.88],K.azul);
  // letrero y logo
  p.caja(1.55,2.42,-2.84,3.0,.74,.08,K.pet);p.tex([.1,2.42,-2.79],[3.0,2.42,-2.79],[3.0,3.145,-2.79],[.1,3.145,-2.79],K.pet,ATLAS.desp,0);p.tex([-1.35,2.25,-2.86],[-.35,2.25,-2.86],[-.35,3.25,-2.86],[-1.35,3.25,-2.86],hex('#dcebf1'),ATLAS.logo);
  // ventana de noche
  p.caja(-3.3,1.35,-2.87,2.3,1.9,.1,K.bl);p.cua([-4.35,1.45,-2.8],[-2.25,1.45,-2.8],[-2.25,3.15,-2.8],[-4.35,3.15,-2.8],hex('#0f3d63'));for(let i=0;i<16;i++){const x=entre(-4.25,-2.4),h=entre(.2,.9);p.cua([x,1.45,-2.79],[x+.16,1.45,-2.79],[x+.16,1.45+h,-2.79],[x,1.45+h,-2.79],hex('#0a2b48'));for(let y=1.52;y<1.4+h;y+=.14)if(azar()<.6)p.cua([x+.04,y,-2.785],[x+.09,y,-2.785],[x+.09,y+.06,-2.785],[x+.04,y+.06,-2.785],K.amar)}p.caja(-3.3,1.35,-2.77,.06,1.9,.06,K.bl);
  // repisa con cascos y cajas
  for(const y of[1.55,2.15])p.caja(4.6,y,-2.62,2.2,.06,.5,K.pet2);for(let i=0;i<4;i++){p.casco([3.85+i*.5,1.78,-2.6],[.17,.17,.155],i%2?K.ac:K.bl,14,9,(a,b)=>b>-.9);p.bola([3.88+i*.5,1.77,-2.52],[.13,.08,.12],K.neg,9,5)}for(let i=0;i<3;i++)p.caja(3.95+i*.62,2.21,-2.6,.44,.4+.06*i,.36,i===1?K.kraft:K.hielo);
  // mostrador
  p.caja(.62,0,-.35,.62,1.0,2.5,K.pet2);p.caja(.60,1.0,-.35,.82,.07,2.7,K.bl);p.tex([.305,.2,-1.0],[.305,.2,-.4],[.305,.8,-.4],[.305,.8,-1.0],K.pet2,[0,0,0,0]);
  p.caja(.66,1.07,-1.25,.05,.05,.3,K.neg);p.caja(.70,1.10,-1.25,.04,.34,.52,K.neg);p.caja(.72,1.07,.55,.26,.13,.26,K.neg);
  // escritorio de rutas
  p.caja(2.35,.72,-1.75,1.7,.06,.85,K.bl);for(const x of[1.56,3.14])p.caja(x,0,-1.75,.07,.72,.8,K.pet2);p.caja(2.35,.78,-2.05,.06,.18,.06,K.neg);p.caja(2.35,.94,-2.08,1.0,.62,.05,K.neg);p.caja(3.0,.78,-1.6,.09,.12,.09,K.ac);p.caja(2.35,.78,-1.62,.5,.025,.17,K.gris);
  p.tex([1.88,.97,-2.05],[2.82,.97,-2.05],[2.82,1.53,-2.05],[1.88,1.53,-2.05],K.azul,ATLAS.pant,0);
  // plantas y lámparas
  p.tubo([-4.9,0,-2.2],[-4.9,.5,-2.2],.2,.26,K.bl,12);for(let i=0;i<9;i++){const a=i*.7;p.bola([-4.9+Math.cos(a)*.24,.95+Math.sin(i*2)*.22,-2.2+Math.sin(a)*.24],[.15,.32,.11],i%2?K.hoja:K.hoja2,7,5)}for(const x of[-.2,2.9]){p.tubo([x,4.6,-1],[x,3.55,-1],.012,.012,K.neg,4);p.forma([[3.32,x,.27,.27],[3.40,x,.24,.24],[3.55,x,.06,.06]],K.azul,14);p.bola([x,3.33,-1],[.12,.09,.12],K.amar,9,6,2)}
  o.m=L.subir(p);return o}
// escaleras del barrio, en la loma
function setGradas(L){semilla=41;const p=new Pieza,g=new Pieza,o={},M=[K.azul,K.ac,hex('#1f6a99'),hex('#7fc4de')];p.cua([-60,-.02,60],[70,-.02,60],[70,-.02,-60],[-60,-.02,-60],hex('#7d97a5'));
  p.caja(-1.2,0,0,.9,.51,2.2,K.bl);for(let i=0;i<3;i++)p.caja(-1.5+i*.3,0,0,.3,.17*(i+1)+.004,2.24,i%2?K.hielo:K.bl);
  for(let k=0;k<4;k++){const x=k*3.3,y=.51+1.02*k,w=k===3?5:1.5;p.caja(x+(k===3?1.75:0),0,0,w,y,2.24,M[k]);p.caja(x+(k===3?1.75:0),y-.05,0,w+.04,.06,2.32,K.bl);
    if(k<3)for(let i=0;i<6;i++){const a=x+.75+.3*i+.15;p.caja(a,0,0,.3,y+.17*(i+1),2.24,M[k]);p.caja(a,y+.17*(i+1)-.03,0,.31,.035,2.28,i%2?K.hielo:K.bl)}
    // baranda y farol del lado de las casas
    const r=(a,b)=>{p.tubo([a[0],a[1]+.95,-1.02],[b[0],b[1]+.95,-1.02],.03,.03,K.hielo,6)};r([x-.75,y],[x+.75,y]);if(k<3)r([x+.75,y],[x+2.55,y+1.02]);for(const q of[-.7,.1,.75])p.tubo([x+q,y,-1.02],[x+q,y+.95,-1.02],.022,.022,K.hielo,5);
    p.tubo([x-.62,y,-1.02],[x-.62,y+2.75,-1.02],.045,.035,K.pet2,6);p.bola([x-.62,y+2.85,-1.02],[.13,.15,.13],K.amar,9,7,1);
    // casa de cada descanso
    const c=[hex('#e8a27c'),K.ladr,hex('#e9dccd'),hex('#7fb4cc')][k],h=4.6+(k%2)*1.6;p.caja(x+.2,0,-4.2,3.24,y+h,5.6,c);p.caja(x+.2,y+h,-4.2,3.5,.16,5.9,k%2?K.teja:K.hielo);p.caja(x+.75,y,-1.38,.86,2.05,.06,K.pet2);
    p.caja(x-.45,y+1.0,-1.38,1.12,1.12,.06,K.bl);p.cua([x-.93,y+1.08,-1.34],[x+.03,y+1.08,-1.34],[x+.03,y+2.04,-1.34],[x-.93,y+2.04,-1.34],K.vid,1);p.caja(x-.45,y+1.08,-1.32,.04,.96,.03,K.bl);
    p.caja(x-.45,y+.82,-1.28,1.1,.16,.2,K.teja);for(let i=0;i<4;i++)p.bola([x-.86+i*.27,y+1.02,-1.26],.14,i%2?K.hoja:K.hoja2,6,5);
    for(const q of[-.6,.85])if(h>5||q>0){p.caja(x+q,y+3.2,-1.38,1.0,1.05,.06,K.bl);const on=q>0||k%2;p.cua([x+q-.42,y+3.28,-1.34],[x+q+.42,y+3.28,-1.34],[x+q+.42,y+4.17,-1.34],[x+q-.42,y+4.17,-1.34],K.vid,on?1:0)}
    g.disco(x-.2,y+.02,.1,1.5,1.0,[.34,.24,.11])}
  // el barrio sube por la loma
  for(let i=0;i<190;i++){const z=-entre(8,46),x=entre(-26,34),y=(-z-6)*.42+x*.10,w=entre(2.4,3.6),h=entre(2.6,5);p.caja(x,y-4,z,w,h+4,w,uno([K.ladr,K.ladr,hex('#d8a084'),K.bl,K.hielo,hex('#a9d2e2'),hex('#e9dccd'),hex('#e8a27c')]));for(const q of[-.6,.6])if(azar()<.62)p.cua([x+q-.3,y+h-1.7,z+w/2+.03],[x+q+.3,y+h-1.7,z+w/2+.03],[x+q+.3,y+h-.9,z+w/2+.03],[x+q-.3,y+h-.9,z+w/2+.03],K.amar,1)}
  for(const[x,z]of[[-3.4,-2.2],[-5.4,-3.2]]){const e=1.0;p.tubo([x,0,z],[x,1.7*e,z],.13,.1,hex('#7a5a48'),6);p.bola([x,2.6*e,z],[1.1,1,1.1],K.hoja2,8,5);p.bola([x+.5,2.2,z+.3],.7,K.hoja,6,4)}
  for(const x of[1.6,5.2])for(let i=0;i<3;i++)p.bola([x+i*.5,.28,1.5],[.34,.36,.3],i%2?K.hoja:K.hoja2,7,5);
  o.m=L.subir(p);o.g=L.subir(g);return o}
// cosas pequeñas
function hacerCosas(L){const s=f=>{const p=new Pieza;f(p);return L.subir(p)},o={},lg=(p,x,y,z)=>p.tex([-x,y,z],[x,y,z],[x,y+2*x,z],[-x,y+2*x,z],K.kraft,ATLAS.logo);
  o.pedido=[s(b=>{b.caja(0,0,0,.24,.28,.17,K.kraft);b.caja(0,.23,0,.245,.05,.175,hex('#c58f52'));lg(b,.08,.05,.088);for(const z of[-.05,.05])b.aro(.045,.008,hex('#a87440'),8,5,1,[0,Math.PI])}),
    s(b=>{b.caja(0,0,0,.22,.26,.15,K.bl);b.caja(0,.2,0,.225,.06,.155,hex('#d3ebe6'));b.caja(0,.045,.078,.05,.14,.006,hex('#2aa386'));b.caja(0,.09,.078,.14,.05,.006,hex('#2aa386'))}),
    s(b=>{b.caja(0,0,0,.26,.24,.19,hex('#79b79f'));b.tubo([-.05,.18,.02],[-.09,.44,.03],.032,.026,hex('#e0a45c'),8);b.bola([.05,.26,0],[.07,.075,.07],hex('#d9513f'),9,7);b.bola([.0,.27,-.05],[.09,.09,.05],K.hoja,8,6);lg(b,.07,.04,.097)}),
    s(b=>{b.caja(0,0,0,.30,.20,.22,hex('#d3a06a'));b.caja(0,0,0,.304,.204,.05,hex('#ead9b8'));b.caja(-.08,.06,.112,.10,.07,.004,K.bl)})];
  o.cel=s(p=>{p.caja(0,-.075,0,.012,.15,.074,K.neg);p.cua([-.007,-.066,-.031],[-.007,-.066,.031],[-.007,.066,.031],[-.007,.066,-.031],hex('#d3eaf2'),2)});
  o.sobre=s(p=>{p.caja(0,0,0,.02,.12,.22,hex('#f3e4c3'));p.caja(-.011,.03,0,.004,.05,.08,K.hoja)});
  o.papel=s(p=>p.caja(0,0,0,.005,1,.17,K.bl));
  o.llave=s(p=>{p.tubo([0,-.02,0],[0,.2,0],.014,.012,K.gris,7);p.bola([0,.22,0],[.035,.035,.014],K.gris,8,6)});
  o.confeti=s(p=>p.cua([-.022,0,.014],[.022,0,.014],[.022,0,-.014],[-.022,0,-.014],K.bl));
  o.casco=s(p=>{const w=(a,b)=>!(Math.abs(a)<1.12&&b>-.36&&b<.50);p.casco([0,.02,0],[.168,.176,.158],K.bl,24,14,(a,b)=>w(a,b)&&b>-1.0);p.casco([0,.02,0],[.150,.158,.142],K.neg,16,10,(a,b)=>w(a,b)&&b>-1.0);p.casco([0,.02,0],[.176,.182,.163],K.neg,24,14,(a,b)=>Math.abs(a)<1.22&&b>.18&&b<.72);p.perfil([[-.12,.14],[-.03,.197],[.08,.191],[.085,.18],[-.03,.184],[-.115,.13]],.034,.004,K.ac)});
  const aro=k=>s(p=>{const n=24;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,u=[1,0,0];p.v([0,0,0],u,k);p.v([0,Math.sin(a),Math.cos(a)],u,[0,0,0]);p.v([0,Math.sin(b),Math.cos(b)],u,[0,0,0])}});o.haloR=aro([.95,.10,.12]);o.haloC=aro([.62,.42,.18]);
  // la identificación de Domifaster
  o.carne=s(p=>{p.caja(0,-.056,0,.176,.112,.006,K.bl);p.tex([-.084,-.052,.0042],[.084,-.052,.0042],[.084,.052,.0042],[-.084,.052,.0042],K.bl,ATLAS.carne);p.tex([.084,-.052,-.0042],[-.084,-.052,-.0042],[-.084,.052,-.0042],[.084,.052,-.0042],K.bl,ATLAS.carne)});
  o.halo=s(p=>{const n=28;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,u=[1,0,0];p.v([0,0,0],u,[1,1,1]);p.v([0,Math.sin(a),Math.cos(a)],u,[0,0,0]);p.v([0,Math.sin(b),Math.cos(b)],u,[0,0,0])}});
  o.perro=s(p=>{const c=hex('#c58a55'),b=K.bl;p.bola([0,.27,0],[.20,.10,.095],c,12,8);p.bola([.13,.25,0],[.09,.09,.08],b,9,6);p.bola([.23,.42,0],[.09,.085,.08],c,11,8);p.bola([.31,.395,0],[.055,.04,.045],b,8,6);p.bola([.36,.41,0],.017,K.neg,6,5);for(const z of[-1,1]){p.bola([.285,.445,z*.045],.013,K.neg,6,5);p.bola([.19,.45,z*.082],[.035,.065,.022],hex('#8d5a33'),7,5);p.tubo([.12,.22,z*.05],[.13,.02,z*.05],.028,.024,b,7);p.tubo([-.13,.22,z*.05],[-.14,.02,z*.05],.03,.024,c,7)}});
  o.cola=s(p=>p.tubo([0,0,0],[-.10,.15,0],.02,.012,hex('#c58a55'),6));
  o.plano=s(p=>p.disco(0,0,0,1,1,[.03,.12,.24],20));return o}
