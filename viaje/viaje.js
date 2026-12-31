// Entrada de la página. El viaje completo: el dedo mueve T (0 a 9) y cada parada actúa su parte de la entrega.
{
const $=i=>document.getElementById(i),cv=$('escena'),secs=[...document.querySelectorAll('#viaje section')],N=secs.length,copias=secs.map(s=>s.querySelector('.copia')),fijas=secs.map(s=>s.querySelector('.fija')),pi=Math.PI;
let marcas=[],zonas=[],G={},KIT={},MO,CO,MP,pedido=0,subido=0,subV=0,giro=0;
// ---- posición del dedo -> momento del viaje
const D=.34;
let alto=1;function medir(){W=innerWidth;Hs=innerHeight;H=cv.clientHeight||Hs;hor=W>=800&&W>=Hs;alto=secs[1].offsetTop-secs[0].offsetTop||Hs;zonas=copias.map(c=>{const b=hor?90:c.offsetTop+c.offsetHeight;let x=0;if(hor)for(const e of c.children){const r=e.getBoundingClientRect();if(r.width)x=Math.max(x,r.right)}c.parentNode.style.setProperty('--fin',b+'px');return[b,Hs-(quieto()&&!hor?124:70),x]});tam()}
function tam(){if(!L)return;const w=Math.round(W*calidad),h=Math.round(H*calidad);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
// u es el avance de cada escena (0 a 1). INI: donde empieza al llegar; FIN: hasta donde actúa sola; SEG: cuánto tarda; FOTO: la imagen quieta
const deU=(i,u)=>i===0?u/2:i===N-1?i-.5+u/2:i-.5+u,UI=[0,.16,.16,.16,.16,.16,.16,.10,.16,.16,.12,.32],UT=[.69,.80,.80,.79,.84,.84,.82,.84,.84,.84,.84,.95],SEG=[10,8,7,9,10,14,10,11,11,12,10,6],FOTO=[.13,.62,.62,.46,.5,.39,.36,.74,.66,.33,.60,.7],INI=UI.map((u,i)=>deU(i,u)),FIN=UT.map((u,i)=>deU(i,u));
let base=[...INI],vt=0,masS=0;
function aT(y){const q=lim(y/alto,0,N-1),i=Math.min(N-2,Math.floor(q));return mez(base[i],base[i+1],q-i)}
const parte=T=>{const i=Math.min(N-1,Math.floor(T+.5));return[i,i===0?T*2:i===N-1?(T-i+.5)*2:T-i+.5]};
// ---- modo quieto: si el celular pide menos movimiento, si de verdad no puede, o a mano
const rm=matchMedia('(prefers-reduced-motion:reduce)');let lentoYa=false,mano=null;
const auto=()=>rm.matches||(navigator.deviceMemory||4)<=.5||lentoYa,quieto=()=>mano===null?auto():mano;
// ---- ayudas de escena
const rectT=()=>[0,0,W,H];
function vista(i,o,az,el,d,ex={}){const z=zonas[i],cx=hor?W*(ex.cx??.70):W*(ex.px??.5),cy=hor?Hs*(ex.cy??.54):(ex.abre===undefined?(z[0]+z[1])/2+(ex.dy||0):mez((z[0]+z[1])/2+(ex.dy||0),Hs*.55,ex.abre));return camara(o,az+giro+.032*Math.sin(vt*.42),el+.010*Math.sin(vt*.63),d*(hor?1.08:1),ex.fov||(hor?.58:.80),rectT(),cx,cy,Math.max(.12,d*.05),ex.lejos||1500)}
const moto=(l,M,s,tapa=0,plana=0)=>{const w=-s/.31;l.push([MO[0],M],[MO[1],mul(M,mul(mover(.66,.31,0),rotZ(w)))]);const r=mul(M,mul(mover(-.66,.31-plana*.035,0),rotZ(w)));l.push([MO[1],r],[MO[2],mul(M,mul(mover(-.375,1.36,0),rotZ(-tapa)))])};
const en=(x,y,z,h,inc=0,pend=0)=>mul(mover(x,y,z),mul(rotY(h),mul(rotZ(pend),rotX(inc))));
const espejo=p=>({...p,mi:[p.md[0],p.md[1],-p.md[2]],md:[p.mi[0],p.mi[1],-p.mi[2]],pi:[p.pd[0],p.pd[1],-p.pd[2]],pd:[p.pi[0],p.pi[1],-p.pi[2]],gi:-p.gi});
// bajarse de la moto por la izquierda (t de 0 a 1); lado 1 = por la derecha
function bajar(t,lado=0){let z=0,p;if(t<.25)p=pose(POSE.moto,POSE.pata,su(0,.25,t));else{const k=su(.25,1,t);z=-.62*k;p=pose(POSE.pata,POSE.pie,k);p.y+=Math.sin(k*pi)*.05;const a=[.05,.45,.19-z],b=[.24,1.10,.22-z*.5],c=[0,.08,.1],r=1-k;p.pd=a.map((v,i)=>r*r*v+2*r*k*b[i]*1.25+k*k*c[i]);p.pd[1]=Math.max(.08,p.pd[1]-(r*k)*.45);p.pi=[mez(.02,0,k),.08,mez(-.36,-.1,k)];const q=su(.45,.95,t);p.mi=mix3([.30,1.06,-.33-z],POSE.pie.mi,q);p.md=mix3([.30,1.06,.33-z*.8],POSE.pie.md,q)}return lado?[-z,espejo(p)]:[z,p]}
const suelto=(M,z)=>mul(M,mover(0,0,z));
// caminar de a hasta b: devuelve matriz y pose
function camina(a,b,t,base,carga,piso,h1,h0){const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz),k=lim(t),q=k*k*(3-2*k),x=a[0]+dx*q,z=a[1]+dz*q,hd=Math.atan2(-dz,dx);let h=hd;const cerca=(p,q)=>{let r=(q-p)%(2*pi);if(r>pi)r-=2*pi;if(r<-pi)r+=2*pi;return p+r};if(h0!==undefined)h=mez(cerca(hd,h0),hd,su(0,.18,k));if(h1!==undefined&&k>.5)h=mez(hd,cerca(hd,h1),su(.82,1,k));return[en(x,typeof piso==='function'?piso(z,x):piso,z,h),anda(base,d*q,su(0,.12,k)*(1-su(.88,1,k)),carga)]}
const bolsaEn=(m,h,baja=.13)=>mul(mover(m[0],m[1]-baja,m[2]),rotY(h));
const juntas=(f,y,a=.12)=>({mi:[f,y,-a],md:[f,y,a]});
// nadie se queda congelado: respiran y mueven un poco la cabeza
const pers=(l,q,M,p,o)=>{const f=q.length*1.7;return persona(l,KIT[q],M,{...p,y:p.y+.005*Math.sin(vt*2.1+f),in:p.in+.008*Math.sin(vt*1.3+f),ca:p.ca+.035*Math.sin(vt*.9+f),gi:p.gi+.07*Math.sin(vt*.55+f)},{visera:1.12,...o})};
const tarjetas=[...document.querySelectorAll('.abre')].map(e=>({e,i:+e.dataset.i,a:+e.dataset.a,b:+e.dataset.b,on:0}));let anc={};
function abrir(i,u,c){for(const t of tarjetas){const v=t.i===i?su(t.a,t.a+.035,u)*(1-su(t.b,t.b+.035,u)):0;if(!v){if(t.on){t.e.style.visibility='hidden';t.on=0}continue}const p=anc[t.e.dataset.n];if(!p||!c)continue;const[x,y]=proy(c,p),w=t.w||(t.w=t.e.offsetWidth),h=t.e.offsetHeight,izq=t.e.classList.contains('iz'),z=zonas[i],xm=hor?z[2]+18:12,X=lim(x-(izq?w-26:26),xm,W-w-12),Y=lim(y-h-12,(hor?80:z[0]+4),Hs-h-78);t.e.style.cssText=`visibility:visible;opacity:${lim(v*1.6)};transform:translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) scale(${.6+.4*v});transform-origin:${izq?w-26:26}px 100%;--p:${lim(x-X-7,16,w-30)}px`;t.on=1}}

// ---- escenas
const S0={x:curva([[0,3.75],[.2,3.6],[.5,3.5],[.72,4]]),z:curva([[0,-4.3],[.2,-4],[.42,-2.5],[.74,-1.9]]),az:curva([[0,.34],[.4,.62],[.76,.36],[1,-.15]]),el:curva([[0,.09],[.45,.17],[1,.12]]),d:curva([[0,8.8],[.45,9.4],[.78,9],[1,9]]),s:curva([[.77,4],[.88,12],[1,30]])};
const pisoA=z=>z<-3.5?.15:.01+.14*(1-su(-3.55,-3.3,z));
function calle(o,c,n,A,p,astro){const g=A?G.dia:G.noche,b=p?p.bajo:pal('bajo',n);cielo(c,n,p,astro);luces(c,n,.0031,b,p);pintar([[G.comun.piso,ID()],[A?g.a:g.b,ID()],[G.comun.cerros,ID()]]);if(A){L.pinta(g.tren,mover(32,8.1,mez(-120,34,o.tren||0)));L.pinta(g.cable,ID());for(let i=0;i<9;i++){const t=(i/9+(o.cable||0))%1;for(const q of[0,1]){const u=q?1-t:t;L.pinta(g.cabina,mover(...CABLE[0].map((v,j)=>mez(v,CABLE[1][j],u)+(j===0?(q?2.2:-2.2):j===1?-1.4:0))))}}}
  sombras([[A?g.sa:g.sb,ID()]],.17,.34*(1-su(.35,1,n)*.75))}
const sombraG=(l,piso,n)=>liviano||sombras(l,piso,.40*(1-su(.35,1,n)*.55));
function tomar(u){const s=S0.s(u),[x,z,h]=enRuta(s),Z=z-1.9,vj=su(.74,.80,u),o=[mez(S0.x(u),x,vj),mez(.95,.9,vj),mez(S0.z(u),Z,vj)],c=vista(0,o,S0.az(u),S0.el(u),S0.d(u));calle({tren:lim(u*.5),cable:u*.08},c,0,1);
  const l=[],M=en(x,0,Z,h,-.05*(1-su(.7,.77,u))),tapa=1.9*su(.29,.37,u)*(1-su(.50,.56,u));moto(l,M,s,tapa);
  // cocina entrega
  const da=su(0,.10,u),suelta=su(.12,.17,u),pc=pose(pose(con(POSE.lleva,juntas(.30,1.08)),con(POSE.pie,juntas(.45,1.12)),mez(.55,1,da)),con(POSE.pie,{md:[.12,1.55,.36]}),suelta),qc=pers(l,'cocina',en(4.05,.15,-4.75,pi),pc,{feliz:1,codo:suelta>.4?[[-.35,-1,-.5],[-.1,-1,.6]]:0});
  let R,p,bol,hb=0;const caja=[3.36,-2.55],ini=[3.12,-4.75],reci=pose(con(POSE.pie,juntas(.30,1.12,.17)),con(POSE.pie,juntas(.46,1.10,.15)),da);
  if(u<.18){R=en(ini[0],.15,ini[1],0);p=pose(reci,POSE.lleva,su(.12,.18,u))}
  else if(u<.38){[R,p]=camina(ini,caja,(u-.18)/.20,POSE.lleva,1,pisoA,-pi/2,0)}
  else if(u<.56){R=en(caja[0],.01,caja[1],-pi/2);const a=su(.38,.45,u),b=su(.45,.49,u),d=su(.49,.55,u);p=pose(pose(pose(POSE.lleva,con(POSE.pie,{...juntas(.42,1.52),in:.05}),a),con(POSE.pie,{...juntas(.56,1.27),in:.16}),b),con(POSE.pie,{md:[.45,1.42,.05]}),d)}
  else if(u<.63){[R,p]=camina(caja,[4,-2.52],(u-.56)/.07,POSE.pie,0,.01,0,-pi/2)}
  else{const[q,r]=bajar(1-su(.63,.75,u));R=suelto(M,q);p=r}
  const r=pers(l,'mensajero',R,p,{visera:1.12*(1-su(.73,.77,u))});
  if(u<.49){const k=su(.09,.13,u),m=mix3(qc.medio,r.medio,k);l.push([CO.pedido[pedido],bolsaEn(m,u<.18?0:u<.38?mez(0,-pi/2,su(.18,.36,u)):-pi/2)])}
  anc={cocina:qc.cabeza,men:r.cabeza};sombraG(l,.17,0);pintar(l,.6);abrir(0,u,c)}

const celG=()=>{const[a,b]=zonas[1],h=hor?Math.min(Hs*.76,Hs-154,680):b-a-16,w=Math.min(h*.56,hor?390:W-60);return[(hor?W*.70:W/2)-w/2,hor?72+(Hs-140-h)/2:a+12,w,h]};
const tel=$('tel'),pasos=[...tel.querySelectorAll('.ps span')],barra=tel.querySelector('u'),partes=tel.querySelectorAll('i');let telOn=false;
function cel(b,v,t){const g=Math.min(11,Math.max(2,b[2]*.05));tel.style.cssText=`visibility:visible;left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px;border-width:${g}px;border-radius:${Math.min(36,b[2]*.15)}px`;partes.forEach(p=>{p.style.opacity=v;p.style.zoom=Math.min(1.25,Math.max(.5,b[2]/236))});barra.style.transform=`scaleX(${.06+.94*t})`;pasos.forEach((p,i)=>p.classList.toggle('ya',t>=[0,.12,.97][i]));telOn=true;const x=Math.max(0,b[0]+g),y=Math.max(0,b[1]+g);return[x,y,Math.min(W,b[0]+b[2]-g)-x,Math.min(H,b[1]+b[3]-g)-y]}
const S1={s:curva([[0,30],[.15,60],[1,60.01]]),az:curva([[0,-.15],[.14,-.5],[.30,-1.2]]),el:curva([[0,.12],[.14,.16],[.30,.42]]),d:curva([[0,9],[.14,7.6],[.30,2.7]])};
function enrutar(u){const e=su(.86,1,u),q=su(.29,.42,u),g=celG();let c0;
  if(q<1){const s=S1.s(u),[x,z,h]=enRuta(s),Z=z-1.9,k=su(.12,.21,u),M=en(x,0,Z,h),l=[],f=su(.14,.29,u);const o=[mez(x,x+.33,f),mez(.9,1.33,f),mez(Z,Z+.12,f)],c=c0=vista(1,o,S1.az(u),S1.el(u),S1.d(u));calle({tren:.55,cable:.08},c,0,1);moto(l,M,s);
    const p=pose(POSE.moto,con(POSE.pata,{md:[.33,1.30,.13],mi:[.24,1.02,-.24],in:.06,ca:.24}),k);pers(l,'mensajero',M,p,{visera:1.12*su(.10,.17,u)});const ph=punto(M,[.345,1.375,.13]);l.push([CO.cel,mul(mover(...ph),mul(rotY(h),mul(rotZ(-.42),escala(mez(.01,1,su(.14,.19,u))))))]);sombraG(l,.05,0);pintar(l,.6);
    velo([.008,.153,.275],q);if(q>0){const a=proy(c,ph),al=.15*Hs/(2*Math.tan((hor?.29:.40))*a[2])*(H/Hs)*.92,r=[a[0]-al*.25,a[1]-al*.5,al*.5,al],b=r.map((v,i)=>mez(v,g[i],q));mapaEn(0,cel(b,su(.75,1,q),0),0)}}
  if(q>=1){velo([.008,.153,.275],1);const t=lim((u-.44)/.38),o=[-44,-44,W+88,H+88],b=g.map((v,i)=>mez(v,o[i],e)),r=cel(b,1-su(.0,.35,e),t);mapaEn(0,r,t,e);}
  abrir(1,u,c0||null)}
// k: 0 barrio en el celular, 1 todo el valle
function mapaEn(k,rect,t,e=0,luz=6.8,acerca=0,i=2){const gl=L.gl,[zt,zb]=zonas[2],fov=.62,tf=Math.tan(fov/2),az2=hor?-.2:-.55,ll=hor?1250:1320;ventana(rect);gl.clearColor(...hex('#d3eaf2'),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
  const dv=hor?Math.max(ll/2/tf/.7,1180/2/(tf*W*.52/Hs)):Math.max(ll/2/tf/((zb-zt)/Hs)*1.06,880/2/(tf*W/Hs)),a=rect[2]/rect[3],dt=a>.8?mez(700,620,e):330/2/(tf*a),dm=mez(mez(dt,dv,k),230,acerca),o=[mez(-10,255,k*(1-acerca)),0,mez(8,-45,k*(1-acerca))],az=mez(-.12,az2,k)*(1-acerca),el=mez(1.08,1.45,acerca),cxv=hor?W*.72:W*.55,cyv=hor?Hs*.485:(zt+zb)/2-2,cx=mez(rect[0]+rect[2]/2,cxv,k*(1-acerca)),cy=mez(rect[1]+rect[3]*mez(.43,.5,e),cyv,k*(1-acerca)),c=camara(o,az+giro*.5+.03*Math.sin(vt*.4),el,dm,fov,rect,cx,cy,dm*.05,dm*6);
  luces(c,0,0,[.8,.9,.94]);gl.uniform1f(L.A.u.luz,luz);sombras([[MP.t,ID()]],0,.2);L.pinta(MP.t,ID());if(k>.02)L.pinta(MP.arcos,ID());if(k<.6)L.pinta(MP.reco,ID());
  const r=enReco(t),f=1-k,px=mez(-10,r[0],f),pz=mez(20,r[1],f),es=dm*mez(.046,.072,f)*(hor?.8:1),M=mul(mover(px,12.5,pz),mul(rotY(f>.5?r[2]:-.25),escala(es))),l=[];moto(l,M,t*60);persona(l,KIT.mensajero,M,POSE.moto,{visera:0});sombras(l,13,.08+.27*f);gl.clear(gl.DEPTH_BUFFER_BIT);pintar(l,.6);return c}
function cobertura(u){const k=su(0,.2,u),a=su(.86,1,u),luz=mez(0,6.8,lim((u-.17)/.24)),c=mapaEn(k,rectT(),1,1,k<.98&&a===0?mez(6.8,0,su(0,.12,u)):luz,a);rotulos(c,su(.17,.2,u)*(1-su(.84,.88,u)),luz)}

const LAD={'Medellín':1,'Itagüí':-1,'La Estrella':-1,'Caldas':-1,'Envigado':1,'Sabaneta':1,'Bello':-1,'Copacabana':1,'Girardota':1,'Barbosa':-1},rot=MAPA.map(([n,c,ps])=>{const e=document.createElement('span');e.textContent=n;if(n==='Medellín')e.className='gr';$('rotulos').append(e);return{n,c,ps,e}});
const ori=document.createElement('span');ori.textContent='Oriente Antioqueño →';$('rotulos').append(ori);let rotOn=false;
function rotulos(c,v,luz){let mx=0,my=0;rotOn=v>0;for(const r of rot){const o=v*su(ORDEN[r.n]+.6,ORDEN[r.n]+1.5,luz);r.e.style.opacity=o;const l=LAD[r.n];let m=l>0?-1e9:1e9;for(const p of r.ps[0]){const q=proy(c,[p[0],12,p[1]])[0];if(l>0?q>m:q<m)m=q}const y=proy(c,[r.c[0],12,r.n==='Medellín'?-8:r.c[1]])[1]-10,w=r.w||(r.w=r.e.offsetWidth),x=l>0?m+8:m-8-w;if(r.n==='Medellín'){mx=x;my=y}r.e.style.transform=`translate(${Math.round(lim(x,8,W-w-8))}px,${Math.round(y)}px)`}
  ori.style.opacity=v*su(5.4,6.4,luz);const q=proy(c,[150,12,120]),w=ori.w||(ori.w=ori.offsetWidth);ori.style.transform=`translate(${Math.round(lim(mx,8,W-w-14))}px,${Math.round(Math.max(q[1]-10,my+28))}px)`}

const CALOR={alto:hex('#58b0d4'),bajo:hex('#fdf0d8'),cielo:[.80,.84,.88],suelo:[.60,.60,.60],sol:[.52,.44,.32]};
const S3={x:curva([[0,-24],[.16,-9],[.5,9],[.84,27],[1,39]]),az:curva([[0,-1.5],[.16,-1.40],[.42,-1.24],[.60,-.2],[.76,1.36],[1,1.45]]),el:curva([[0,1.38],[.13,.62],[.28,.27],[.42,.34],[.60,1.36],[.76,.52],[1,.44]]),d:curva([[0,120],[.12,24],[.26,9.5],[.42,10.5],[.60,19],[.76,11],[1,11]])};
function trancon(u){const g=G.trancon,x=S3.x(u),z=1.85+.14*Math.sin(x*.55),c=vista(3,[x,.9,z],S3.az(u),S3.el(u),S3.d(u),{abre:1-su(.05,.18,u)}),as=[.93,.24,-.22],l=[],M=en(x,0,z,-.075*Math.cos(x*.55),.10*Math.sin(x*.55));cielo(c,0,CALOR,as);luces(c,0,.0036,CALOR.bajo,CALOR);pintar([[g.m,ID()],[G.comun.cerros,ID()]]);sombras([[g.s,ID()]],.17,.32);
  const v=u<.80?0:1,sem=[['#ff4b3e','#3a2224'],['#1f3a34','#36e08c']];for(const q of[-6.2,-1.4,6.2]){const X=43.32,y=q===-1.4?3.75:3.4;l.push([g.luz,mover(X,y+.78,q),hex(sem[v][0])],[g.luz,mover(X,y+.24,q),hex(sem[v][1])])}
  const autos=[],av=su(.8,1.05,u)*7+u*1.4;for(const[a,b,B,k]of g.fila){const m=mover(a+av*(a>10?1:.35),0,b);autos.push([B?g.bus[0]:g.carro[0],m,k],[B?g.bus[1]:g.carro[1],m])}
  const pe=l.length;moto(l,M,x);const r=pers(l,'mensajero',M,con(POSE.moto,{gi:.35*Math.sin(u*14)}),{visera:0});sombras([...autos.filter((_,i)=>i%2===0),...l.slice(pe)],.03,.36);pintar(autos,.35);pintar(l,.6);anc={men:r.cabeza};abrir(3,u,c)}

const S4={s:curva([[0,-34],[.16,-6],[.5,52],[.84,108],[1,138]]),az:curva([[0,-1.9],[.2,-2.25],[.5,-2.75],[.84,-2.2],[1,-1.7]]),el:curva([[0,.15],[.5,.24],[1,.15]]),d:curva([[0,9],[.4,9.4],[.6,12],[1,8.4]])};
function montana(u){const g=G.montana,s=S4.s(u)+masS,[x,y,z,h,pe,cu]=rutaM(s,2.5),inc=lim(-cu*26,-.3,.3)*-1,M=en(x,y,z,h,inc,pe),as=[.45,.13,.88],luzS=uni([.42,.55,.62]),l=[];let c;const pv=subV,cab=punto(M,[-.34,1.74,0]);
  if(pv>.5){c=camara(cab,h-pi/2+giro*1.4+.10*Math.sin(s*.05)-.30,.10-pe,0,hor?1.05:1.25,rectT(),W/2,Hs*(hor?.40:.42),.08,2200)}else c=vista(4,[x,y+.95,z],S4.az(u)+h*.6,S4.el(u),S4.d(u)*(1-pv*1.6),{abre:0,lejos:2600});
  cielo(c,.12,TARDE,as);luces(c,.42,.0009,TARDE.bajo,TARDE,luzS);pintar([[g.m,ID()]]);moto(l,M,s);const r=pers(l,'mensajero',M,con(POSE.moto,{gi:-.45*su(.3,.45,u)*(1-su(.6,.75,u))}),{visera:0});if(pv>.5){const h0=new Set([KIT.mensajero.ca,KIT.mensajero.ko,KIT.mensajero.vi,KIT.mensajero.to,...KIT.mensajero.bo]);for(let i=l.length-1;i>=0;i--)if(h0.has(l[i][0]))l.splice(i,1)}
  if(pv<=.5)sombraPend(l,x,y,z,pe,h);pintar(l,.7);anc={men:r.cabeza};abrir(4,u,c)}
// en la loma la sombra va como una mancha suave que sigue la pendiente
function sombraPend(l,x,y,z,pe,h){const gl=L.gl,u=L.A.u;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(u.modo,1);gl.uniform4f(u.tinta,.03,.12,.2,.30);L.pinta(CO.plano,mul(mover(x-.25,y+.04,z-.35),mul(rotY(h),mul(rotZ(pe),new Float32Array([1.15,0,0,0,0,1,0,0,0,0,.42,0,0,0,0,1])))));gl.uniform1f(u.modo,0);gl.depthMask(true);gl.disable(gl.BLEND)}

const zR=-80.4,S5={x:curva([[0,160],[.12,175],[.15,175.6],[1,175.61]]),r:curva([[.24,136],[.38,169],[.44,172.5],[.85,172.51],[.90,176],[1,196]]),az:curva([[0,-.5],[.2,.12],[.42,-.10],[.7,.14],[1,.3]]),tx:curva([[0,160],[.13,175.4],[.30,175.2],[.46,174.3],[.84,174.0],[1,184]]),d:curva([[0,9],[.2,7.6],[.34,7.8],[.48,10.6],[.8,10.2],[1,11]])};
// se chuza la llanta: llega el relevo, le presta su moto y el mismo mensajero sigue con el pedido
function llanta(u){const n=.60,x=S5.x(u),dir=su(.03,.12,u)*(1-su(.12,.16,u)),M=en(x,0,zR,.05*Math.sin(u*150)*dir,.05*Math.sin(u*170)*dir),c=vista(5,[S5.tx(u),.92,zR+.3],S5.az(u),.13,S5.d(u),{px:.5}),l=[];calle({},c,n,0);foco(174.6,3.1,-78.3,.55);
  const xr=S5.r(u),sale=su(.86,.94,u),zr=zR+1.75*sale,Mr=en(xr,0,zr,-.12*Math.sin(sale*pi));moto(l,M,x,1.9*su(.42,.46,u)*(1-su(.54,.58,u)),1);const xc=172.5-.64;
  let R,p,o={};if(u<.16){R=M;p=POSE.moto;o.visera=1.12*su(.13,.16,u)}else if(u<.22){const[q,r]=bajar(su(.16,.22,u),1);R=suelto(M,q);p=r}else if(u<.255)[R,p]=camina([x,zR+.62],[x-.62,zR+.86],(u-.22)/.035,POSE.pie,0,.01,pi/2,0);
  else if(u<.44){const k=su(.255,.29,u)*(1-su(.40,.44,u));R=en(x-.62,.01,zR+.86,pi/2);p=pose(POSE.pie,con(POSE.agacha,{md:[.42,.34+.05*Math.sin(u*90),.08],gi:-.8*su(.33,.37,u)}),k);o.punta=[0,-.8*k]}
  else if(u<.54){R=en(x-.62,.01,zR+.80,pi/2);const a=su(.44,.48,u),b=su(.495,.54,u);p=pose(pose(con(POSE.pie,{}),con(POSE.pie,{...juntas(.62,1.27),in:.16}),a),POSE.lleva,b)}
  else if(u<.64){[R,p]=camina([x-.62,zR+.80],[xc,zR+.80],(u-.54)/.10,POSE.lleva,1,.01,pi/2,pi/2)}
  else if(u<.71){R=en(xc,.01,zR+.80,pi/2);const a=su(.64,.665,u),b=su(.665,.685,u),d=su(.69,.71,u);p=pose(pose(pose(POSE.lleva,con(POSE.pie,juntas(.46,1.50)),a),con(POSE.pie,{...juntas(.60,1.27),in:.14}),b),POSE.pie,d)}
  else if(u<.745)[R,p]=camina([xc,zR+.80],[172.5,zR+.63],(u-.71)/.035,POSE.pie,0,.01,0,pi/2);
  else{const[q,r]=bajar(1-su(.745,.81,u),1);R=suelto(Mr,q);p=r;o.visera=1.12*(1-su(.80,.84,u));o.feliz=1}
  const r=pers(l,'mensajero',R,p,o);if(u>.27&&u<.42)l.push([CO.llave,mul(mover(...r.manos[1]),rotZ(-.9))]);if(u>.475&&u<.685)l.push([CO.pedido[pedido],bolsaEn(r.medio,pi/2)]);
  let q;if(xr>145){moto(l,Mr,xr,1.9*su(.57,.62,u)*(1-su(.70,.73,u)));let Q,z;if(u<.45){Q=Mr;z=POSE.moto}else if(u<.52){const[a,b]=bajar(su(.45,.52,u));Q=suelto(Mr,a);z=b}else{[Q,z]=camina([172.5,zR-.62],[173.75,zR-.70],lim((u-.52)/.09),POSE.pie,0,.01,-.9,0);const s=su(.74,.78,u);z=pose(z,con(POSE.pie,{md:[.10,1.62+.03*Math.sin(u*80),.36+.09*Math.sin(u*95)]}),s);if(s>.3)o={codo:[[-.35,-1,-.5],[0,-1,.8]]};else o={}}q=pers(l,'relevo',Q,z,{visera:1.12*su(.44,.49,u),feliz:1,codo:u>.52?o.codo:0})}
  sombraG(l,.05,n);const f=su(.25,.75,n);brillos([[G.noche.g,ID()]],f);pintar(l,.6);brillos([[G.comun.faro,M],...(xr>145?[[G.comun.faro,Mr]]:[])],f);anc={men:r.cabeza,rel:q&&q.cabeza};abrir(5,u,c)}

const S6={x:curva([[0,-22],[.14,1.9],[.16,2.1],[.72,2.11],[.82,5],[1,19]]),az:curva([[0,-.9],[.18,-.42],[.5,-.28],[.72,-.5],[1,-1.1]]),d:curva([[0,11],[.2,8.4],[.5,8.6],[.75,9.5],[1,12]]),tx:curva([[0,-18],[.16,2.5],[.72,2.8],[1,11]])};
function porteria(u){const g=G.porteria,n=.84,x=S6.x(u),z=.55,M=en(x,0,z,0),c=vista(6,[S6.tx(u),1.05,mez(-.2,-.7,su(.1,.2,u))],S6.az(u),.115,S6.d(u)),l=[],b=pal('bajo',n);cielo(c,n);luces(c,n,.004,b);foco(3.4,3.0,-2.0,.95);pintar([[g.m,ID()]]);sombras([[g.s,ID()]],.17,.12);const ab=su(.56,.70,u);
  pintar([[g.talan,mul(mover(6.1,1.02,-3.6),rotX(-1.35*ab))]]);moto(l,M,x);const k=su(.17,.22,u)*(1-su(.47,.52,u)),r=pers(l,'mensajero',M,pose(pose(POSE.moto,con(POSE.pata,{gi:.0}),su(.14,.18,u)*(1-su(.68,.73,u))),con(POSE.pata,{md:[.06,1.60,.165],mi:[.10,1.0,-.24],in:.03,gi:.55,ca:0}),k),{visera:1.12*su(.13,.17,u)*(1-su(.70,.74,u)),feliz:u>.36,codo:k>.4?[[-.35,-1,-.5],[.3,-1,.5]]:0});if(k>.6)l.push([CO.cel,mul(r.C,mul(mover(.03,.12,.178),mul(rotY(pi/2),rotZ(.25))))]);
  let[R,p]=camina([3.7,-3.1],[2.9,-1.0],lim((u-.10)/.12),POSE.pie,0,(z)=>.01+.14*(1-su(-3.6,-3.3,z)),-pi/2-.75,-pi/2);const s=su(.50,.56,u)*(1-su(.84,.9,u));p=pose(p,con(POSE.pie,{mi:[.42,1.34,-.32],md:[.08,.84,.25],gi:.55}),s);const w=pers(l,'celador',R,p,{feliz:u>.48,codo:s>.3?[[0,-1,-.7],[-.35,-1,.5]]:0});
  sombraG(l,.05,n);const f=su(.25,.75,n);brillos([[g.g,ID()]],f);pintar(l,.6);brillos([[G.comun.faro,M]],f);anc={men:r.cabeza,cel:w.cabeza,cli:[r.cabeza[0]+.1,r.cabeza[1]+.02,r.cabeza[2]]};abrir(6,u,c)}

const S7={x:curva([[0,193],[.13,212.1],[.15,212.2],[1,212.21]]),tx:curva([[0,193],[.14,212],[.28,211.6],[.40,211.3],[.54,210.55],[1,210.5]]),tz:curva([[0,-79.9],[.16,-80.2],[.4,-81],[.54,-82.8],[1,-82.8]]),az:curva([[0,-.7],[.15,-.05],[.30,.05],[.44,-.42],[.58,-.18],[.84,-.40],[1,-.5]]),d:curva([[0,10],[.16,8.6],[.4,8.2],[.56,6.3],[.84,6.8],[1,8]])};
function entrega(u){const n=.96,x=S7.x(u),Z=-79.9,M=en(x,0,Z,0,-.05*su(.2,.26,u)),c=vista(8,[S7.tx(u),1.02,S7.tz(u)],S7.az(u),.10,S7.d(u)),l=[];calle({},c,n,0);foco(209.9,2.6,-81.7,1.2);moto(l,M,x,1.9*su(.27,.32,u)*(1-su(.40,.44,u)));
  const caja=[x-.64,Z-.62],fin=[211.02,-82.52],cl=[210.36,-83.10],hr=Math.atan2(-(cl[1]-fin[1]),cl[0]-fin[0]),hc=hr+pi,piso=z=>.01+.14*(1-su(-81.6,-81.35,z))+.11*(1-su(-83.0,-82.8,z));let R,p,o={};
  if(u<.15){R=M;p=POSE.moto;o.visera=1.12*su(.12,.15,u)}else if(u<.24){const[q,r]=bajar(su(.15,.24,u));R=suelto(M,q);p=r}else if(u<.28)[R,p]=camina([x,Z-.62],caja,(u-.24)/.04,POSE.pie,0,.01,-pi/2,0);
  else if(u<.40){R=en(caja[0],.01,caja[1],-pi/2);const a=su(.30,.34,u),b=su(.345,.375,u),d=su(.375,.40,u);p=pose(pose(pose(POSE.pie,con(POSE.pie,{...juntas(.56,1.27),in:.16}),a),con(POSE.pie,juntas(.42,1.52)),b),POSE.lleva,d)}
  else if(u<.53)[R,p]=camina(caja,fin,(u-.40)/.13,POSE.lleva,1,piso,hr,-pi/2);
  else{R=en(fin[0],.15,fin[1],hr);const a=su(.53,.57,u),b=su(.60,.65,u);p=pose(pose(POSE.lleva,con(POSE.pie,{...juntas(.47,1.14),in:.08}),a),con(POSE.pie,{md:[.10,1.60+.03*Math.sin(u*60),.36+.10*Math.sin(u*75)],gi:-.25}),b);o.codo=b>.3?[[-.35,-1,-.5],[0,-1,.8]]:0;o.feliz=u>.5}
  const r=pers(l,'mensajero',R,p,o),e=su(.50,.57,u),j=su(.60,.65,u),br=j*(1-su(.90,.97,u)),salto=Math.abs(Math.sin((u-.62)*46))*.16*br,Pc=pose(pose(pose(con(POSE.pie,{md:[.10,1.52,.36]}),con(POSE.pie,juntas(.30,1.05,.2)),su(.40,.48,u)),con(POSE.pie,{...juntas(.45,1.13,.15),in:.06}),e),con(POSE.pie,{...juntas(.235,1.13,.13),in:-.04,ca:.12,gi:.25*Math.sin(u*46)}),j);
  if(salto>0){Pc.pi=[-.10*salto*4,.08-salto*.12,-.1];Pc.pd=[-.16*salto*4,.08+salto*.2,.1]}const w=pers(l,'clienta',en(cl[0],.27+salto,cl[1],hc),Pc,{feliz:1,codo:u<.42?[[-.35,-1,-.5],[0,-1,.8]]:0,punta:[-salto*2,-salto*3]});
  if(u>.325){const k=su(.565,.60,u);l.push([CO.pedido[pedido],bolsaEn(mix3(r.medio,w.medio,k),mez(u<.4?-pi/2:hr,hr,1),mez(.13,.15,k))])}
  const ps=Math.abs(Math.sin(u*38))*.14*su(.5,.6,u),P=en(209.45,.15+ps,-82.55,-.25,0,ps*1.2);l.push([CO.perro,P],[CO.cola,mul(P,mul(mover(-.18,.30,0),rotX(.7*Math.sin(u*140))))]);
  sombraG(l,.17,n);const f=su(.25,.75,n);brillos([[G.noche.g,ID()]],f);pintar(l,.6);brillos([[G.comun.faro,M]],f);
  const t=lim((u-.60)/.36);if(t>0&&t<1){const cs=[K.ac,K.hielo,K.bl,hex('#e8745a'),K.amar],F=[];for(let i=0;i<46;i++){const a=i*2.4,v=.5+((i*37)%17)/17*1.0,y=1.75+(1.9+((i*53)%11)/9)*t-4.4*t*t,X=cl[0]+.25+Math.cos(a)*v*t*1.5,Zc=cl[1]+.35+Math.sin(a)*v*t*1.1;if(y>.2)F.push([CO.confeti,mul(mover(X,y,Zc),mul(rotX(t*14+i),rotZ(t*11+i*2))),cs[i%5]])}pintar(F)}
  anc={cli:w.cabeza,men:r.cabeza};abrir(8,u,c)}

const S8={x:curva([[0,-4.2],[.20,-.10],[.80,-.09],[1,-3.6]]),az:curva([[0,-.35],[.25,.12],[.6,-.12],[.84,.1],[1,.3]]),d:curva([[0,9.6],[.25,9],[.55,8.8],[.84,9.6],[1,9.6]]),tx:curva([[0,-1.0],[.22,.62],[.8,.86],[1,.5]])};
function liquidar(u){const g=G.despacho,n=.8,c=vista(9,[S8.tx(u),1.06,-.4],S8.az(u),.075,S8.d(u)),l=[];cielo(c,1,ADENTRO);luces(c,n,.0,ADENTRO.bajo,ADENTRO,uni([-.25,.9,.5]));foco(.7,3.3,-.2,.42);pintar([[g.m,ID()]]);
  const va=u<.5,[R,p0]=va?camina([-4.2,.0],[-.12,-.2],lim(u/.21),POSE.pie,0,0,0):camina([-.12,-.2],[-3.9,.1],lim((u-.86)/.14),POSE.pie,0,0,undefined,0);
  const a=su(.21,.27,u)*(1-su(.33,.38,u)),h5=su(.64,.68,u)*(1-su(.71,.76,u)),ad=su(.76,.80,u)*(1-su(.85,.88,u));let p=pose(pose(pose(p0,con(POSE.pie,{md:[.47,1.17,.10]}),a),con(POSE.pie,{md:[.46,1.60,.06],in:.04}),h5),con(POSE.pie,{md:[.12,1.6+.03*Math.sin(u*70),.36+.08*Math.sin(u*90)]}),ad);const r=pers(l,'mensajero',R,p,{feliz:u>.3,codo:h5>.3||ad>.3?[[-.35,-1,-.5],[-.1,-1,.6]]:0});
  const co=su(.36,.40,u)*(1-su(.60,.64,u)),q=pose(pose(pose(con(POSE.pie,juntas(.36,1.12,.16)),con(POSE.pie,{mi:[.47,1.17,-.06]}),a),con(POSE.pie,{mi:[.44,1.13+.02*Math.sin(u*160),-.14],md:[.44,1.13-.02*Math.sin(u*160),.12],ca:-.22}),co),con(POSE.pie,{mi:[.46,1.60,-.02],in:.04}),h5),w=pers(l,'despacho',en(1.30,0,-.26,pi),q,{feliz:u>.28,codo:h5>.3?[[-.1,-1,-.6],[-.35,-1,.5]]:0});
  if(u>.17&&u<.40){const k=su(.27,.30,u);l.push([CO.sobre,mul(mover(...mix3(r.manos[1],w.manos[0],k)),rotY(0))])}
  const pa=su(.42,.58,u)*.34;if(pa>.01)l.push([CO.papel,mul(mover(.70,1.19,.55),new Float32Array([1,0,0,0,-.25*pa,pa,0,0,0,0,1,0,0,0,0,1]))]);
  const gi=su(.44,.52,u),sa=su(.52,.56,u)*(1-su(.86,.9,u)),t=pers(l,'rutas',en(2.36,0,-1.18,mez(pi/2,-pi/2-.45,gi)),pose(con(POSE.pie,juntas(.36,.95+.0*gi,.16)),con(POSE.pie,{md:[.08,1.58+.03*Math.sin(u*70),.38+.09*Math.sin(u*85)]}),sa),{feliz:gi>.5,codo:sa>.3?[[-.35,-1,-.5],[0,-1,.8]]:0});
  sombras(l,.01,.22);pintar(l,.5);anc={des:w.cabeza,rut:t.cabeza,men:r.cabeza};abrir(9,u,c)}

const S9={az:curva([[0,1.35],[.35,1.12],[1,.72]]),d:curva([[0,10],[.35,7.4],[1,7.0]])};
function cierre(u){const n=1,s=mez(228,236,su(0,.25,u)),[x,z,h]=enRuta(s),Z=z-1.9,M=en(x,0,Z,h),c=vista(11,[x+.1,1.0,Z],S9.az(u),.09,S9.d(u)),l=[];calle({},c,n,0);foco(x+2.4,2.8,Z+2.2,.9);moto(l,M,s);const k=su(.24,.34,u);const r=pers(l,'mensajero',M,pose(POSE.moto,con(POSE.pata,{mi:[.375,1.12,-.33],md:[.18,1.68+.03*Math.sin(u*40),.50+.10*Math.sin(u*48)],in:.12,gi:-.45,ca:.02}),k),{visera:1.12*su(.2,.28,u),feliz:1,codo:k>.3?[[-.35,-1,-.5],[0,-1,.8]]:0});
  sombraG(l,.05,n);const f=1;brillos([[G.noche.g,ID()]],f);pintar(l,.6);brillos([[G.comun.faro,M],[CO.halo,mul(M,mul(mover(.80,.83,0),escala(.42)))]],.9);anc={men:r.cabeza};abrir(11,u,c)}

// ---- escaleras del barrio: las cuatro fases del servicio, un descanso para cada una
const PX=k=>k*3.3,PY=k=>.51+1.02*k,AL=[.17,.35,.53,.71],pisoG=(z,x)=>{if(x<-.75)return .51*lim((x+1.65)/.9);const k=lim(Math.floor((x+.75)/3.3),0,3);return PY(k)+(k<3?1.02*lim((x-PX(k)-.75)/1.8):0)};
const SG={d:curva([[0,13],[.2,11.2],[.7,11.6],[1,13]]),az:curva([[0,-.5],[.3,-.20],[.8,-.02],[1,.3]])};
const fasesE=[...document.querySelectorAll('.fase')];let fasesOn=false;
function gradas(u){const g=G.gradas,n=.9,l=[];let k=0;while(k<3&&u>AL[k]+.055)k++;const de=k?PX(k-1):-4.6,ini=k?AL[k-1]+.055:.0,[R,p0]=camina([de,0],[PX(k),0],lim((u-ini)/(AL[k]-ini)),POSE.lleva,1,pisoG,0,0);
  const q=su(.74,.79,u),p=pose(p0,con(p0,{gi:.55}),q),x=R[12],y=R[13],c=vista(7,[x+.1+1.1*(1-su(.5,.72,u))-.9*su(.6,.75,u),y+.55,.2],SG.az(u),.10,SG.d(u));cielo(c,n);luces(c,n,.006,pal('bajo',n));foco(x+.9,y+2.6,1.4,.95);pintar([[g.m,ID()]]);
  const r=pers(l,'mensajero',R,p,{visera:1.12,feliz:u>.7});l.push([CO.pedido[pedido],bolsaEn(r.medio,0)]);sombras(l,y+.01,.22);brillos([[g.g,ID()]],.8);pintar(l,.6);anc={men:r.cabeza};abrir(7,u,c);
  fasesOn=true;fasesE.forEach((e,i)=>{const w=proy(c,[PX(i),PY(i)-.27,1.13]),an=e.w||(e.w=e.offsetWidth),v=su(AL[i]-.13,AL[i]-.05,u)*(1-su(.9,.97,u)),L0=hor?W*.44:0,o=v*(w[0]-an/2>L0+2&&w[0]+an/2<W-2&&w[1]<Hs-86?1:0);e.style.cssText=`visibility:${o>.01?'visible':'hidden'};opacity:${o};transform:translate(${(w[0]-an/2).toFixed(1)}px,${(w[1]-15).toFixed(1)}px) scale(${(.7+.3*v).toFixed(3)})`})}
// ---- el equipo recibe a quien llega
const SQ={d:curva([[0,10],[.3,8.6],[.8,8.2],[1,9]]),az:curva([[0,.5],[.3,.12],[.8,-.16],[1,-.4]])};
function equipo(u){const n=.80,X=189.9,Z=-82.35,l=[],c=vista(10,[X+.1,1.05,Z],SQ.az(u),.10,SQ.d(u));calle({},c,n,0);foco(X+.2,3.1,Z+1.7,1.5);const Ma=en(X-3.0,0,-80.3,.5),Mb=en(X+3.2,0,-80.2,pi-.5);moto(l,Ma,0);moto(l,Mb,0);
  const piso=()=>.15,da=su(.32,.38,u),su2=su(.44,.50,u),ap=su(.46,.52,u),alza=su(.48,.54,u)*(1-su(.70,.76,u)),br=su(.46,.5,u)*(1-su(.70,.76,u)),salto=Math.abs(Math.sin((u-.46)*42))*.13*br;
  let R,p;if(u<.28){[R,p]=camina([X-3.6,Z],[X-.42,Z],lim((u-.04)/.24),POSE.lleva,1,piso,0,0)}else{R=en(X-.42,.15,Z,0);p=pose(pose(POSE.lleva,con(POSE.pie,{...juntas(.47,1.16),in:.07}),da),con(POSE.pie,{...juntas(.34,1.28,.07+.07*Math.sin(u*130)),gi:-.2}),ap)}
  const r=pers(l,'mensajero',R,p,{visera:1.12,feliz:u>.3});
  const P=pose(pose(pose(con(POSE.pie,juntas(.22,1.0,.2)),con(POSE.pie,{...juntas(.45,1.16,.16),in:.05}),da),con(POSE.lleva,juntas(.30,1.12,.16)),su2),con(POSE.pie,{...juntas(.12,1.80,.17),ca:-.1}),alza);if(salto>0){P.pi=[-.08*salto*4,.08-salto*.1,-.1];P.pd=[-.14*salto*4,.08+salto*.2,.1]}
  const w=pers(l,'nueva',en(X+.42,.15+salto,Z,pi),P,{feliz:u>.36,codo:alza>.4?[[-.1,-.6,-1],[-.1,-.6,1]]:0,punta:[-salto*2,-salto*3]});
  if(u>.02)l.push([CO.casco,bolsaEn(mix3(r.medio,w.medio,su(.38,.44,u)),mez(0,pi,su(.44,.52,u)),-.02)]);
  const sa=su(.42,.48,u),s=pers(l,'relevo',en(X+1.75,.15,Z-.62,pi-.35),pose(con(POSE.pie,{}),con(POSE.pie,{md:[.10,1.62+.03*Math.sin(u*70),.36+.09*Math.sin(u*85)]}),sa),{visera:1.12,feliz:1,codo:sa>.3?[[-.35,-1,-.5],[0,-1,.8]]:0});
  const s2=pers(l,'despacho',en(X-1.55,.15,Z-.75,.35),con(POSE.pie,juntas(.34,1.26,.07+.07*sa*Math.sin(u*120+1))),{feliz:1});
  sombraG(l,.17,n);brillos([[G.noche.g,ID()]],1);pintar(l,.6);anc={men:r.cabeza,nue:w.cabeza};abrir(10,u,c)}

const ESC=[tomar,enrutar,cobertura,trancon,montana,llanta,porteria,gradas,entrega,liquidar,equipo,cierre],USA=[['comun','dia'],['comun','dia'],[],['comun','trancon'],['montana'],['comun','noche'],['comun','porteria'],['comun','gradas'],['comun','noche'],['comun','despacho'],['comun','noche'],['comun','noche']],HACE={comun:setComun,dia:setDia,noche:setNoche,trancon:setTrancon,montana:setMontana,porteria:setPorteria,despacho:setDespacho,gradas:setGradas};
const arma=k=>{if(!G[k]&&L){G[k]=HACE[k](L);nuevoSet=true}};
let cola=null;function adelantar(i){clearTimeout(cola);cola=setTimeout(()=>{for(const j of[i+1,i-1,i+2,i+3])for(const k of USA[j]||[])if(!G[k]){arma(k);return adelantar(i)}},180)}
function dibujar(T){const gl=L.gl,[i,u]=parte(T);for(const k of USA[i])arma(k);gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...K.pet,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);ventana(rectT());
  telOn=false;if(i!==7&&fasesOn){fasesOn=false;for(const e of fasesE)e.style.visibility='hidden'}if(i!==2&&rotOn){rotOn=false;for(const r of rot)r.e.style.opacity=0;ori.style.opacity=0}ESC[i](u);if(!telOn)tel.style.visibility='hidden';if(i===2)abrir(2,u,null);adelantar(i);
  const q=quieto();$('nube').style.opacity=q?0:su(2.43,2.49,T)*(1-su(2.505,2.60,T));const b=Math.round(T-.5),v=(T-(b+.5))/.155,cor=!q&&b>=3&&Math.abs(v)<1;$('cortina').style.cssText=cor?`visibility:visible;transform:translate3d(${(-v*135).toFixed(2)}%,0,0) skewX(-14deg)`:''}

// ---- textos y riel: el texto no se mueve con el dedo, aparece y se va con cada parada
let capa=null;const riel=[...document.querySelectorAll('.puntos button')];let parada=0;
function textos(T){const Q=quieto(),ya=lim(Math.round(T),0,N-1),[i,u]=parte(T);copias.forEach((c,j)=>{const d=T-j,pie=j===N-1?1-su(.04,.26,(scrollY-(N-1)*alto)/Hs):1,v=pie*(Q?(ya===j?1:0):1-su(D+.005,j===1&&d>0?.41:.47,Math.abs(d)));if(v===c.v)return;c.v=v;const f=fijas[j];f.style.visibility=v>.01?'visible':'hidden';f.style.opacity=v;c.style.transform=v<1&&!Q?`translateY(${((d<0?1:-1)*(1-v)*9).toFixed(1)}px)`:'';secs[j].classList.toggle('ver',v>.5)});
  document.body.classList.toggle('osc',(i===1&&u>.345&&u<.95)||i>=5);$('avance').style.transform=`scaleX(${T/(N-1)})`;if(ya!==parada||!riel[ya].hasAttribute('aria-current')){parada=ya;riel.forEach((b,j)=>{b.classList.toggle('ya',j<=ya);j===ya?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});$('parada').textContent=riel[ya].getAttribute('aria-label')}if(capa)capa.style.backgroundImage=`url(viaje/respaldo-${ya}.jpg)`;if(subido&&ya!==4)subir(0)}
// ---- el reloj: el dedo lleva de una parada a otra, y en cada parada la escena actúa sola
let yv=scrollY,ant=0,ult=0,cuadros=0,suma=0,corriendo=false,arr=null,toque=0,espera=0,ficha=null,fijo=false,nuevoSet=false,liviano=false;
const NIV=[2,1.5,1.2,1,.8,.62];
function ritmo(ms){if(ms>400||nuevoSet){nuevoSet=false;return}cuadros++;suma+=ms;if(cuadros<30)return;const m=suma/cuadros;cuadros=suma=0;if(m<44||quieto())return;const k=NIV.find(v=>v<calidad-.01);if(k){calidad=k;tam()}else if(!liviano)liviano=true;else if(m>190){lentoYa=true;cambio()}}
function paso(t){if(!corriendo)return;const ms=ant?t-ant:16;if(ant)ritmo(ms);ant=t;const y=scrollY,q=quieto(),n=lim(Math.round(y/alto),0,N-1),lejos=Math.abs(y-yv)>Hs*2.2;
  const aqui=Math.abs(y/alto-n)<.02||(n===N-1&&y>n*alto),mueve=Math.abs(y-yv)>.5||giro||arr||Math.abs(subV-subido)>.01;
  if(!mueve&&!q&&t-ult<30){requestAnimationFrame(paso);return}const dt=Math.min(.12,ult?(t-ult)/1000:.016);ult=t;
  yv=q||lejos?y:yv+(y-yv)*(1-Math.exp(-dt*11));if(Math.abs(y-yv)<.5)yv=y;if(!arr)giro*=q?0:Math.exp(-dt*5);if(Math.abs(giro)<.002&&!arr)giro=0;subV=q?subido:subV+(subido-subV)*(1-Math.exp(-dt*7));if(Math.abs(subV-subido)<.01)subV=subido;
  let vive=false;if(!q&&!fijo){vt+=dt;if(aqui&&yv===y){for(let j=0;j<N;j++)if(j!==n)base[j]=INI[j];espera+=dt;if(n!==4)masS=0;if(espera>.35&&!ficha){const c=FIN[n];if(base[n]<c)base[n]=Math.min(c,base[n]+dt*(c-INI[n])/SEG[n]*lim((espera-.35)*2.5,.1,1));else if(n===4&&masS<120)masS+=dt*8}}else espera=0;vive=!ficha&&!document.hidden&&t-toque<45000}
  const T=q?deU(n,FOTO[n]):aT(yv);textos(T);if(L)dibujar(T);
  if(mueve||vive||yv!==y)requestAnimationFrame(paso);else{corriendo=false;ant=ult=0}}
function mover1(){toque=performance.now();if(!corriendo&&!fijo){corriendo=true;ant=ult=0;requestAnimationFrame(t=>{toque=t;paso(t)})}}
function subir(v){subido=v;document.body.classList.toggle('primera',!!v);$('subir').textContent=v?'Bajarme de la moto':'Subirme a la moto';mover1()}
function rotulaModo(){const q=quieto();document.body.classList.toggle('quieto',q);$('modo').textContent=q?'Ver con movimiento':'Ver sin movimiento'}
function cambio(){rotulaModo();medir();mover1()}
addEventListener('scroll',mover1,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)mover1()});
let an0=0;addEventListener('resize',()=>{if(innerWidth!==an0||Math.abs(innerHeight-Hs)>120||hor){const n=lim(Math.round(scrollY/alto),0,N-1),an=innerWidth!==an0;an0=innerWidth;for(const t of tarjetas)t.w=0;for(const e of fasesE)e.w=0;medir();if(an)scrollTo({top:n*alto,behavior:'instant'})}mover1()});rm.addEventListener('change',cambio);
function ir(i){scrollTo({top:i*alto,behavior:Math.abs(i-scrollY/alto)>1.6?'instant':'smooth'})}
// con ratón o teclado: si queda entre dos paradas, termina de llegar
if(matchMedia('(pointer:fine)').matches){let r=0,y0=scrollY;addEventListener('scroll',()=>{clearTimeout(r);r=setTimeout(()=>{const q=scrollY/alto,d=scrollY-y0;y0=scrollY;if(arr||q>=N-1||Math.abs(q-Math.round(q))<.01)return;ir(d>0?(q%1>.1?Math.ceil(q):Math.floor(q)):(q%1<.9?Math.floor(q):Math.ceil(q)))},150)},{passive:true})}
// con el dedo: un empujón corto basta para pasar a la parada siguiente, sin devolverse
{let t0=null;addEventListener('touchstart',e=>{const t=e.touches[0];t0=e.touches.length>1||e.target.closest('dialog,nav')||scrollY>(N-1)*alto+4?null:[t.clientX,t.clientY,Math.round(scrollY/alto)]},{passive:true});addEventListener('touchend',e=>{if(!t0||ficha)return;const t=e.changedTouches[0],dx=t.clientX-t0[0],dy=t.clientY-t0[1],n=t0[2]+(dy<0?1:-1);t0=null;if(Math.abs(dy)<34||Math.abs(dy)<Math.abs(dx)*1.2||n<0||n>=N)return;setTimeout(()=>{if(Math.abs(scrollY-n*alto)>2)ir(n)},50)},{passive:true})}
riel.forEach((b,i)=>b.onclick=()=>ir(i));document.querySelector('.marca').onclick=e=>{e.preventDefault();ir(0)};
for(const b of[$('modo'),$('ver-mov')])b.onclick=()=>{mano=!quieto();cambio()};$('subir').onclick=()=>subir(subido?0:1);
// ---- fichas: cada botón abre solo su parte, y el viaje espera quieto detrás
function abrirFicha(id){const d=$('f-'+id);if(!d||d.open)return false;d.showModal();d.querySelector('.rueda').scrollTop=0;ficha=d;document.documentElement.classList.add('con-ficha');if(id==='cotizar')$('f-cotiza').dispatchEvent(new Event('input'));return true}
document.querySelectorAll('dialog.ficha').forEach(d=>{d.addEventListener('close',()=>{ficha=document.querySelector('dialog.ficha[open]');if(!ficha){document.documentElement.classList.remove('con-ficha');mover1()}});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.cerrar'))d.close()})});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"],[data-ficha]');if(!a||a.classList.contains('marca'))return;e.preventDefault();abrirFicha(a.dataset.ficha||a.getAttribute('href').slice(1))});
{const copia=()=>{$('tira-v').textContent=$('r-mes').textContent;const s=$('r-sub').textContent;$('tira-s').textContent=s.length<12?s:''};new MutationObserver(copia).observe($('r-mes'),{childList:true,characterData:true,subtree:true});copia()}
const COSAS=[['Hamburguesa','¡Llegó mi hamburguesa!'],['Medicamentos','¡Llegaron mis medicamentos!'],['Mercado','¡Llegó mi mercado!'],['Paquete','¡Llegó mi paquete!']];
// lo que escoge arriba queda puesto en el cotizador, si no lo ha cambiado a mano
const TIPOS=['Restaurante o comidas rápidas','Farmacia o droguería','Minimercado o tienda','Empresa con envíos de documentos o paquetes'],tipo=$('c-tipo');let tocado=false;tipo.addEventListener('change',e=>{if(e.isTrusted)tocado=true});
function elegir(k){pedido=k;if(!tocado){tipo.value=TIPOS[k];tipo.dispatchEvent(new Event('change',{bubbles:true}))}document.querySelectorAll('.elige button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));document.querySelectorAll('[data-que]').forEach(e=>e.textContent=COSAS[k][+e.dataset.que]);for(const t of tarjetas)t.w=0;mover1()}
document.querySelectorAll('.elige button').forEach((b,i)=>b.onclick=()=>elegir(i));
addEventListener('pointerdown',e=>{toque=performance.now();if(e.target.closest('button,a,nav,footer,dialog')||quieto()||ficha)return;arr=[e.clientX,giro];mover1()});addEventListener('pointermove',e=>{if(arr)giro=lim(arr[1]-(e.clientX-arr[0])/W*1.6,-.8,.8)});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{if(arr){arr=null;mover1()}});

const LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAMAAABrrFhUAAAASFBMVEUCJ0YCJ0YCJ0YCJ0YCJ0YCJ0YCJ0YCJ0YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC6B0gGAAAAGHRSTlMC/ooqzW2wUAAAAAAAAAAAAAAAAAAAAAAL6tB6AAAHr0lEQVR42u2diXLbMAxEJZz//8eV0zSNIzmxSAJYWuE0nUzrGQlL7CN4SF6W3/bbftth4ysHr2t8k60ZkarjSW1rdtukUIeJn9aqJqQA6cBrbRMqNoWv9W0T4doC3JpV2UFXmCbE1xbgpkF+HmAJ8OaFiwuQbQVAAW5p4BcXYEsDv7gANyBeXIAkCZAFSDECtgAJOEQXYF2DB0V8AdZVry5AKAqmEGDzwdUFWFdPF8DU/fbn1tz//n7UN/qlbR9UmScJ9BR5+MmOYTmoapSoSxjhTAFki2Lfdh+3o08dfO7f3bOrCdRwoA+vxbzbMeFdCujhngrvV9r8Tan3/3YyGBvow0ttt/u1X/eB6bL7FB8K8PavC3+osIkgEDZ4yADed//BLoI8u9vCH8HzhwqsVj8aPBTA+KlPHxeqdGzfjwT5r4ZVg0C/2cC6b7T9PPGxWztK7vf9j/ckeP+dW3bmaNZC6LYj+A+D70hZuOUGbOZK8NNW2BsWmm5AJi+F/4nwlgNtAyJPLcDn/cDW6/vsAvydbXRMGvwFBICYHs4rwCAFJhZgjAIzCzBkLJhagBEKzC3AenkB5OoC9M8LZhege244vQC96wM+vQCd5cALCLBeXgC5ugBdIHwJAbpA+BIC9NTE9BIC9NRDdHkT+G3f9vaz/U0xzUSATZDTmF3JBNIEqTo07wwHl8TJIsgVTXAvwvhjNLZM1nz0+OOzKbB5YSgPZJmwDZVAl6tLsCwXl4AmVWAZNiTM+xoAungKbD6Qi6fAoAXqiVPg8ITxtVJgCAmmToERNpC5BRiwSKuTK9ANgtlToP+1NmMnhWyS0XSgAmPXBcIXM4/gbUAjYdZrlmzgcDgUg1nvGfKBugvYuNRUvhgOBjMUkLHeG1wNJriAx+JX0EbmppRlGA+EK0DDvTd+RhS5hWzjZ0YB5XCcAt88C2k4HggcDL67V6hVAU8FQOc1Q6aEIQpIEH1DVsYiCoKfbhRrWYQlEwBdaRe1Vy6JAOgyQdi60NCSyAJ95zMowIEVSNzaqOUBoCcFAvcHKA8AHdeLXBzWjAqgOwUi98g8DQAdKRB6ZMqzANCRArGbhJoFgHbuxh4b9CwAtF8tdotM0gDQfjkGdoBnjLyBFORMADRfMHCf3DIB0HxFgiUg53jOUAmoSaYTUAJalugCSsC8GRhDEpDzuOOIBNTEvHNAAlrmdRWQgKnLMIpHQE5VnuAIqLnsITQC9pVmEKWgFAGg7drjBaAqALS5T7AIqOnqY52VKnjnlSARUAouL0gE5PkFoEoANBFIcAhoy/wCWCkA6gXQWgDUCyC1ACgXQIsBsLSc0BIMAkrZPQgGAfUFBPD14gJ07gTq7U1l+tN7yny4AMOmw0nvm6PRaWgABByYsXUC1Dw7iSOAY8TfUIoMWhQVCAK0kEhnIqAGOFEnIqBHZKJPQ8BnvkSvoSd4FgJaUCryJAR8DtY1i8IKgb9GGI8oAxLi5zAY0QwEfPo7RHktGAUdA3+t9+L4BqDQeszha0ANHY66v6E3vAb02JsR8BLgXAcVnBByFPy1jkcKTUCKt6MjE/Bs72g6AhgGf60OMFwCnh+feM1mYCQBJcePjkpAS7odBiVgy+CU/vXkDIS/ViARJgE5DUg9CFAk+zf2R9dMCKT660oAAxwCNNOQXRMBxcFf8930rQX49ycZcj0p6Q6IMKUllySxL1jP3KcGfINMAyQ7+kNWPAdQYnfoiueAswToKcpba/JQB0hiNkpqxRViAEo127AtoWEG0EyzjdwWH5SUXV3RPClXFAN07k3lzrkDOqVqWZZADNB5H4aYADRD/IYxAnhV/JFjoKSlYceqtCEYQLis/wMTgNM6ofwRzU4DUGH8gQlASXVY3/vbpd4AnjfSpCaAwOM/dgh48sasEP+hRSCn4K/7m4ep2ABamv6RCUAJABrwxdNh6wAeX/3xgCMZUmoAqz+R4pUG6MLPmM1YqhwBetyng86jVBpAq3s/0gAaeG2mYaeRrM4ArfhnHflEUpgBLEZ69rFHEesMoOV9H1sDj1aeWWn8KUSpMoCceurHlYKeQwybA3iD/Zlsa0SkH43IJPL4vRYZgELHdYRVEDsdP0t+/HEA0NN552tBK1oGdYz0j9wKpbPVH1XEH7cM7GexYxXxBx4GOYu/ivCLvlXSUfBXdBQABn+hp8HOXdReLn7Cx19o/H4m/hr81ZyGVBj7x8avJ/BHLxg/nyg67QXjf2CAw+pXauKPfSBEn75mTfUTHT+j4y/4ibDjrAbCX3T8Co6/4AfiDg1whD8uwp8Ex3/Ur0j4o+DwjwxAQPgLj5+fQ04V/jw6/gMDOA7+jJd8AwDhT8PD3xsACH8Sn/771AbCHyWEv+tbHPyldP/O2wqDv5Tu3wV3ILrL63b/VwMcVZz+qvA/GAEMBX/ESfHfG4BA7G+eFf599yrG2ldi+PcGcAj7iy6JzdDwl9n79wYQhOonOfzPBkDAXx759xFq+eQv1/pfDaDVO5/Zuf8lRK6tfqyg8z+P8FJa/ZlyTfgfiLc6/ElJ5n8Z4qkKf3Vdf9fJJdWvVAf/XwBfkvm/xe4LRPOH200cEzgRQLffxUmPRp8fXi17pqmqO2MF/tt+22+7YvsDc2KVopTmN4UAAAAASUVORK5CYII=';
function atlas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');return new Promise(r=>{const im=new Image;im.onload=async()=>{try{await Promise.race([document.fonts.load('800 90px Montserrat'),new Promise(q=>setTimeout(q,1500))])}catch{}x.drawImage(im,16,16,480,480);const t=(s,X,Y,px,k,w)=>{x.fillStyle=k;x.font=`800 ${px}px Montserrat,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y,w)};t('Restaurante',512,644,138,'#cde8f1',940);t('Portería',256,896,104,'#022746',470);t('Despacho',768,896,96,'#cde8f1',470);t('Las Palmas',768,74,74,'#ffffff',460);t('↓ Medellín',768,176,74,'#ffffff',460);
  x.fillStyle='#0f4a78';x.fillRect(516,260,504,248);x.strokeStyle='#cde8f1';x.lineWidth=9;x.beginPath();x.moveTo(550,460);x.lineTo(640,390);x.lineTo(700,430);x.lineTo(790,320);x.stroke();x.fillStyle='#3fb6e0';for(const[a,b]of[[550,460],[700,430],[790,320]]){x.beginPath();x.arc(a,b,17,0,7);x.fill()}for(let i=0;i<4;i++){x.fillStyle=i===1?'#3fb6e0':'#cde8f1';x.fillRect(850,290+i*52,140,28)}r(c)};im.onerror=()=>r(c);im.src=LOGO})}
function sinGL(){cv.style.display='none';capa=document.createElement('div');capa.id='foto';cv.after(capa);const s=document.createElement('style');s.textContent='#nube,#rotulos,#tel,#cortina,.abre,.fase,#subir,#ver-mov{display:none!important}';document.head.append(s)}
async function empezar(){an0=innerWidth;document.body.classList.toggle('quieto',quieto());medir();rotulaModo();elegir(0);textos(aT(scrollY));document.body.classList.add('en-viaje');try{L=new Lienzo(cv);{const p=new Pieza;p.cua([-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],K.pet);L.placa=L.subir(p)}const m=hacerMoto();MO=[L.subir(m.c),L.subir(m.s),L.subir(m.t)];CO=hacerCosas(L);for(const k in TINTE)KIT[k]=hacerPersona(L,TINTE[k]);MP=mapa(L);const at=await atlas();try{L.textura(at)}catch(e){console.warn(e)}cv.addEventListener('webglcontextlost',e=>{e.preventDefault();L=null;sinGL();mover1()})}catch(e){console.warn(e);L=null;sinGL()}
  medir();mover1();requestAnimationFrame(()=>requestAnimationFrame(()=>{window.listo=true}));document.fonts?.ready.then(()=>{for(const t of tarjetas)t.w=0;medir();mover1()})}
window.boceto={quieto,elegir,subir,G,N,T:()=>aT(scrollY),calidad:()=>[calidad,liviano],parar:()=>{fijo=true;corriendo=false},seguir:()=>{fijo=false;mover1()},ver:(i,u,v=0)=>{fijo=true;corriendo=false;vt=v;for(let j=0;j<N;j++)base[j]=INI[j];base[i]=quieto()?INI[i]:deU(i,u);scrollTo({top:i*alto,behavior:'instant'});yv=i*alto;const T=quieto()?deU(i,FOTO[i]):base[i];subV=subido;textos(T);if(L)dibujar(T)}};
empezar();
}
