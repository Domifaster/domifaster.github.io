// Personajes articulados: esqueleto con dos huesos por brazo y pierna, y poses que se mezclan.
const V={mas:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],por:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]};
const punto=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
const LG={br:.285,an:.265,mu:.44,pi:.42,to:.49};
// coloca un hueso de p hacia q; h orienta el giro
function hueso(p,q,h){const y=uni(resta(q,p));let z=resta(h,V.por(y,V.dot(h,y)));z=uni(z);const x=cruz(y,z);return new Float32Array([x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,p[0],p[1],p[2],1])}
// codo o rodilla: dónde queda la articulación para llegar de a hasta b
function dobla(a,b,l1,l2,polo){let d=resta(b,a),D=Math.hypot(...d);const m=l1+l2-.004;if(D>m){d=V.por(d,m/D);D=m;b=V.mas(a,d)}const u=V.por(d,1/(D||1)),c=(l1*l1-l2*l2+D*D)/(2*D||1),h=Math.sqrt(Math.max(0,l1*l1-c*c));let w=resta(polo,V.por(u,V.dot(polo,u)));w=uni(w);return[V.mas(V.mas(a,V.por(u,c)),V.por(w,h)),b]}

const TINTE={mensajero:{chaq:K.pet,franja:K.hielo,pant:K.pet2,piel:K.piel,guante:K.neg,casco:1},relevo:{chaq:K.pet,franja:K.hielo,pant:hex('#2b4a63'),piel:K.piel2,guante:K.neg,casco:2},
  cocina:{chaq:K.bl,franja:0,pant:K.pet2,piel:K.piel2,pelo:hex('#1d1411'),peinado:'gorro',delantal:K.ac},
  clienta:{chaq:hex('#e8745a'),franja:0,pant:hex('#e9eef2'),piel:hex('#d9a27c'),pelo:hex('#4a2a1c'),peinado:'largo',corta:1},
  despacho:{chaq:K.ac,franja:0,pant:K.pet,piel:hex('#c68e66'),pelo:hex('#20140f'),peinado:'cola',corta:1,logo:1},
  rutas:{chaq:K.azul,franja:0,pant:K.pet,piel:hex('#a9714d'),pelo:hex('#3a2017'),peinado:'moña',corta:1,diadema:1},
  nueva:{chaq:K.pet,franja:K.hielo,pant:hex('#2b4a63'),piel:hex('#b97f58'),pelo:hex('#2a1812'),peinado:'cola',logo:1},
  celador:{chaq:hex('#5d7f97'),franja:0,pant:hex('#1d3346'),piel:K.piel,pelo:hex('#2b2b2b'),peinado:'gorra',insignia:1}};
function hacerPersona(L,o){const s=f=>{const p=new Pieza;f(p);return L.subir(p)},k={},m=o.corta?o.piel:o.chaq,C=o.guante||o.piel;
  k.to=s(p=>{p.forma([[-.155,0,.02,.05],[-.135,0,.095,.150],[-.04,0,.128,.176],[.05,0,.120,.160],[.05,0,.121,.161],[.16,.005,.112,.150],[.235,.01,.120,.165],[.285,.012,.127,.178],[.36,.012,.130,.198],[.43,.005,.110,.200],[.47,-.002,.080,.140],[.50,0,.058,.062]],j=>j<4?o.pant:o.franja&&j===6?o.franja:o.chaq,16);p.tubo([0,.47,0],[.012,.585,0],.052,.048,o.piel,10);
    if(o.casco||o.logo)p.tex([.143,.30,.115],[.143,.30,.035],[.136,.38,.035],[.136,.38,.115],o.chaq,ATLAS.logo);if(o.casco)p.tex([-.125,.27,-.075],[-.125,.27,.075],[-.118,.42,.075],[-.118,.42,-.075],K.hielo,ATLAS.logo);
    if(o.delantal){p.cua([.128,-.12,.12],[.128,-.12,-.12],[.142,.36,-.09],[.142,.36,.09],o.delantal);p.cua([.10,-.42,.15],[.10,-.42,-.15],[.128,-.12,-.13],[.128,-.12,.13],o.delantal)}
    if(o.insignia){p.bola([.128,.36,.09],[.008,.026,.022],K.amar,8,6);p.tubo([-.0,.02,0],[-.0,.055,0],.135,.132,K.neg,14)}});
  k.br=s(p=>{p.bola([0,0,0],.068,o.chaq,10,7);p.tubo([0,0,0],[0,o.corta?.15:LG.br,0],.064,o.corta?.068:.052,o.chaq,12);if(o.corta)p.tubo([0,.13,0],[0,LG.br,0],.045,.04,o.piel,10);p.bola([0,LG.br,0],o.corta?.041:.052,m,9,6)});
  const an=z=>s(p=>{p.tubo([0,0,0],[0,LG.an-.03,0],o.corta?.04:.052,o.corta?.031:.040,m,10);if(o.franja)p.tubo([0,.15,0],[0,.185,0],.049,.047,o.franja,10);p.bola([0,LG.an+.02,0],[.034,.052,.043],C,9,7);p.bola([.028,LG.an-.005,z*.0],[.018,.034,.018],C,7,5)});k.an=[an(-1),an(1)];
  k.mu=s(p=>{p.bola([0,0,0],.086,o.pant,10,7);p.tubo([0,0,0],[0,LG.mu,0],.084,.062,o.pant,12);p.bola([0,LG.mu,0],.063,o.pant,9,6)});
  k.pi=s(p=>{p.tubo([0,0,0],[0,LG.pi,0],.062,.046,o.pant,12)});
  k.za=s(p=>{const z=o.casco||o.insignia?K.neg:K.bl;p.forma([[-.075,.045,.135,.05],[-.05,.045,.14,.054],[-.02,.03,.115,.05],[.02,.0,.06,.046],[.05,0,.05,.045]],j=>j?z:K.bl,12)});
  // cabeza (el frente mira hacia +x)
  k.ca=s(p=>{p.bola([0,.12,0],[.112,.132,.105],o.piel,16,12);p.bola([.112,.105,0],[.018,.022,.016],o.piel.map(v=>v*.93),8,6);for(const z of[-1,1]){p.bola([.098,.135,z*.042],[.013,.021,.0145],K.neg,9,7);p.bola([.109,.142,z*.039],[.004,.006,.005],K.bl,6,5);p.tubo([.100,.182,z*.024],[.092,.177,z*.062],.0055,.0045,(o.pelo||K.neg),5);p.bola([.0,.12,z*.105],[.022,.032,.014],o.piel,8,6);p.bola([.092,.082,z*.062],[.010,.014,.018],hex('#e88f78'),7,5)}
    const h=o.pelo;if(o.peinado&&o.peinado!=='gorro'&&o.peinado!=='gorra'){p.casco([-.006,.128,0],[.124,.143,.119],h,22,13,(a,b)=>!(Math.abs(a)<1.05&&b<.62)&&!(Math.abs(a)<1.6&&b<-.15)&&b>-.9)}
    if(o.peinado==='largo'){p.forma([[-.20,-.075,.03,.06],[-.14,-.075,.052,.10],[-.02,-.07,.06,.118],[.10,-.05,.075,.122],[.20,-.03,.06,.09]],h,14);for(const z of[-1,1])p.tubo([.0,.2,z*.10],[-.02,-.12,z*.112],.036,.022,h,8)}
    if(o.peinado==='cola'){p.bola([-.12,.19,0],[.035,.035,.035],K.bl,8,6);p.tubo([-.13,.19,0],[-.2,.02,0],.045,.02,h,9);p.bola([-.14,.18,0],.045,h,8,6)}
    if(o.peinado==='moña')p.bola([-.05,.29,0],[.062,.055,.062],h,10,8);
    if(o.diadema){p.aro(.128,.009,K.neg,14,6,1,[0,Math.PI]);const n=14*6*6*12;for(let i=p.a.length-n;i<p.a.length;i+=12){const x=p.a[i];p.a[i]=0;p.a[i+2]=x;p.a[i+1]+=.13;const q=p.a[i+3];p.a[i+3]=0;p.a[i+5]=q}for(const z of[-1,1])p.bola([0,.12,z*.12],[.03,.036,.016],K.neg,8,6);p.tubo([.01,.10,.125],[.09,.055,.075],.005,.005,K.neg,5);p.bola([.093,.055,.07],.01,K.neg,6,5)}
    if(o.peinado==='gorro'){p.casco([0,.13,0],[.118,.135,.111],h,18,10,(a,b)=>Math.abs(a)>1.3&&b>-.5&&b<.4);p.forma([[.19,0,.108,.104],[.24,0,.115,.112],[.25,0,.14,.137],[.32,0,.13,.128],[.345,0,.06,.06],[.347,0,.001,.001]],K.bl,16)}
    if(o.peinado==='gorra'){p.casco([0,.13,0],[.117,.134,.110],h,18,10,(a,b)=>Math.abs(a)>1.3&&b>-.5&&b<.4);p.forma([[.185,-.0,.118,.113],[.225,0,.122,.118],[.25,.0,.145,.137],[.275,-.01,.11,.105],[.282,-.01,.001,.001]],j=>j===0?K.neg:hex('#33536b'),16);p.bola([.115,.19,0],[.075,.01,.085],K.neg,12,5);p.bola([.121,.225,0],[.008,.018,.018],K.amar,8,6)}});
  const boca=f=>s(p=>{if(f){p.casco([.082,.068,0],[.030,.034,.042],hex('#7a2230'),14,8,(a,b)=>b<-.02&&Math.abs(a)<1.7);p.tubo([.108,.067,-.034],[.108,.067,.034],.0065,.0065,K.bl,6)}else for(let i=0;i<5;i++){const q=t=>[.1035-Math.abs(t)*.10*Math.abs(t)*8,.058+t*t*9,t];p.tubo(q(-.03+i*.012),q(-.018+i*.012),.0045,.0045,hex('#7a3a34'),5)}});k.bo=[boca(0),boca(1)];
  if(o.casco){k.ko=s(p=>{const w=(a,b)=>!(Math.abs(a)<1.12&&b>-.36&&b<.50);p.casco([0,.135,0],[.168,.176,.158],K.bl,28,16,(a,b)=>w(a,b)&&b>-1.0);p.casco([0,.135,0],[.150,.158,.142],K.neg,20,12,(a,b)=>w(a,b)&&b>-1.0);p.perfil([[-.12,.255],[-.03,.312],[.08,.306],[.085,.295],[-.03,.299],[-.115,.245]],.034,.004,o.casco===2?K.pet2:K.ac);});
    k.vi=s(p=>{p.casco([0,0,0],[.176,.182,.163],K.neg,30,18,(a,b)=>Math.abs(a)<1.22&&b>-.40&&b<.55);for(const z of[-1,1])p.bola([0,0,z*.162],[.022,.022,.012],K.gris,8,6)})}
  return k}
// poses en metros: x adelante, y arriba, z derecha. i = izquierda, d = derecha
const POSE={pie:{x:0,y:.93,in:.02,mi:[.05,.84,-.25],md:[.05,.84,.25],pi:[0,.08,-.10],pd:[0,.08,.10],gi:0,ca:0},
  moto:{x:-.13,y:.92,in:.34,mi:[.375,1.12,-.33],md:[.375,1.12,.33],pi:[.05,.45,-.19],pd:[.05,.45,.19],gi:0,ca:.18},
  pata:{x:-.13,y:.92,in:.10,mi:[.02,.99,-.20],md:[.02,.99,.20],pi:[.02,.09,-.36],pd:[.05,.45,.19],gi:0,ca:0},
  lleva:{x:0,y:.93,in:-.02,mi:[.31,1.10,-.12],md:[.31,1.10,.12],pi:[0,.08,-.10],pd:[0,.08,.10],gi:0,ca:.05},
  agacha:{x:-.10,y:.46,in:.42,mi:[.42,.40,-.10],md:[.40,.30,.14],pi:[.16,.08,-.13],pd:[-.30,.09,.13],gi:0,ca:.25}};
function pose(a,b,t){if(t<=0)return a;if(t>=1)return b;const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o}
const con=(a,c)=>({...a,...c});
// camina según la distancia recorrida; f baja el paso al llegar
function anda(base,d,f,carga){const h=d*Math.PI/.56,p=con(base,{}),q=(g)=>[.27*f*Math.cos(g),.08+Math.max(0,-Math.sin(g))*.11*f,0];const a=q(h),b=q(h+Math.PI);p.pi=[a[0],a[1],-.09];p.pd=[b[0],b[1],.09];p.y=base.y-.022*f*Math.abs(Math.cos(h));p.in=base.in+.05*f;if(!carga){p.mi=[base.mi[0]-.2*f*Math.cos(h),base.mi[1]+.03*f,base.mi[2]];p.md=[base.md[0]+.2*f*Math.cos(h),base.md[1]+.03*f,base.md[2]]}else{const y=.012*f*Math.cos(h*2);p.mi=[p.mi[0],p.mi[1]+y,p.mi[2]];p.md=[p.md[0],p.md[1]+y,p.md[2]]}return p}
// lista de piezas para dibujar a la persona; devuelve también las manos en el mundo
function persona(l,k,M,p,o={}){const up=[Math.sin(p.in),Math.cos(p.in),0],H=[p.x,p.y,0],T=new Float32Array([Math.cos(p.in),-Math.sin(p.in),0,0,up[0],up[1],0,0,0,0,1,0,H[0],H[1],0,1]),add=(b,m)=>l.push([b,mul(M,m)]);add(k.to,T);
  const man=[];for(const[s,z,m,f]of[[0,-1,p.mi,p.pi],[1,1,p.md,p.pd]]){const h=V.mas(V.mas(H,V.por(up,.41)),[0,0,z*.188]),[c,q]=dobla(h,m,LG.br,LG.an+.02,o.codo?o.codo[s]:[-.35,-1,z*.55]);add(k.br,hueso(h,c,[0,0,z]));add(k.an[s],hueso(c,q,[0,0,z]));man.push(q);
    const g=V.mas(H,[0,-.03,z*.088]),[r,t]=dobla(g,f,LG.mu,LG.pi,[1,.25,z*.22]);add(k.mu,hueso(g,r,[0,0,1]));add(k.pi,hueso(r,t,[0,0,1]));add(k.za,mul(mover(t[0],t[1],t[2]),rotZ(o.punta&&o.punta[s]||0)))}
  const n=V.mas(H,V.por(up,.55)),C=mul(mover(n[0],n[1],0),mul(rotY(-p.gi),rotZ(p.ca-p.in*.0)));add(k.ca,C);add(k.bo[o.feliz?1:0],C);if(k.ko){add(k.ko,C);add(k.vi,mul(C,mul(mover(0,.135,0),rotZ(o.visera??0))))}
  const w=man.map(q=>punto(M,q));return{manos:w,medio:V.por(V.mas(w[0],w[1]),.5),cabeza:punto(M,[n[0],n[1]+.2,0]),C:mul(M,C)}}
