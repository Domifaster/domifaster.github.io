// Personajes articulados: cara, pelo y manos modelados, esqueleto con dos huesos por brazo y pierna, y poses que se mezclan. Son inventados, no retratan a nadie.
const V={mas:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],por:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]};
const punto=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
const LG={br:.285,an:.265,mu:.44,pi:.42,to:.49};
// coloca un hueso de p hacia q; h orienta el giro
function hueso(p,q,h){const y=uni(resta(q,p));let z=resta(h,V.por(y,V.dot(h,y)));z=uni(z);const x=cruz(y,z);return new Float32Array([x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,p[0],p[1],p[2],1])}
// codo o rodilla: dónde queda la articulación para llegar de a hasta b
function dobla(a,b,l1,l2,polo){let d=resta(b,a),D=Math.hypot(...d);const m=l1+l2-.004;if(D>m){d=V.por(d,m/D);D=m;b=V.mas(a,d)}const u=V.por(d,1/(D||1)),c=(l1*l1-l2*l2+D*D)/(2*D||1),h=Math.sqrt(Math.max(0,l1*l1-c*c));let w=resta(polo,V.por(u,V.dot(polo,u)));w=uni(w);return[V.mas(V.mas(a,V.por(u,c)),V.por(w,h)),b]}

const TINTE={mensajero:{chaq:K.pet,franja:K.hielo,pant:K.pet2,piel:K.piel,guante:K.neg,casco:1},relevo:{chaq:K.pet,franja:K.hielo,pant:hex('#2b4a63'),piel:K.piel2,guante:K.neg,casco:2},
  cocina:{chaq:K.bl,franja:0,pant:K.pet2,piel:K.piel2,pelo:hex('#1d1411'),peinado:'gorro',delantal:K.ac},
  clienta:{dama:1,chaq:hex('#ea6a55'),franja:0,pant:hex('#5f8fb5'),piel:hex('#e3ab86'),pelo:hex('#5b3320'),peinado:'largo',corta:1,escote:1,iris:hex('#5f8a4e'),labio:hex('#c9475a')},
  despacho:{dama:1,chaq:K.ac,franja:0,pant:K.pet,piel:hex('#cf9870'),pelo:hex('#2a1812'),peinado:'cola',corta:1,logo:1,labio:hex('#b9505a')},
  rutas:{dama:1,chaq:K.azul,franja:0,pant:K.pet,piel:hex('#b27a55'),pelo:hex('#3a2017'),peinado:'moña',corta:1,diadema:1,labio:hex('#a8434c')},
  nueva:{dama:1,chaq:K.pet,franja:K.hielo,pant:hex('#2b4a63'),piel:hex('#c58d66'),pelo:hex('#38201a'),peinado:'cola',logo:1,labio:hex('#b84a55'),iris:hex('#6b4226')},
  celador:{chaq:hex('#5d7f97'),franja:0,pant:hex('#1d3346'),piel:K.piel,pelo:hex('#2b2b2b'),peinado:'gorra',insignia:1}};
// ---- la cabeza: perfil de frente, de atrás y de lado según la altura
const CAB={F:curva([[-.014,.024],[-.004,.062],[.012,.086],[.03,.094],[.06,.095],[.10,.097],[.135,.098],[.165,.103],[.20,.095],[.232,.068],[.248,.036],[.256,.001]]),B:curva([[-.014,.022],[.01,.044],[.05,.076],[.10,.104],[.15,.114],[.195,.104],[.23,.074],[.248,.038],[.256,.001]]),Z:curva([[-.014,.020],[-.004,.036],[.02,.060],[.06,.081],[.10,.093],[.145,.0985],[.19,.092],[.228,.066],[.247,.034],[.256,.001]])};
const gau=(v,s)=>Math.exp(-v*v/s/s),NAR=curva([[.078,0],[.087,.013],[.097,.021],[.107,.017],[.125,.009],[.15,.002],[.16,0]]);
function cabezaPt(o,a,y,ex=0){const c=Math.cos(a),s=Math.sin(a),q=v=>Math.sign(v)*Math.pow(Math.abs(v),.88),j=o.dama?1-.17*(1-su(.0,.105,y)):1;let x=(c>0?CAB.F(y):CAB.B(y))*q(c),z=CAB.Z(y)*j*q(s);
  if(c>0){const w=Math.abs(z);x+=NAR(y)*(o.dama?.82:1)*gau(z,o.dama?.0105:.013+.004*su(.115,.095,y))-.006*gau(w-.040,.020)*gau(y-.136,.017)+.004*gau(w-.050,.022)*gau(y-.086,.020)+.003*gau(w,.028)*gau(y-.060,.016)}
  if(ex){const d=Math.hypot(x,z)||1;x+=x/d*ex;z+=z/d*ex}return[x,y,z]}
// punto de la cara a cierta altura y a cierto lado
const enCara=(o,y,z,ex=0)=>{const w=CAB.Z(y)*(o.dama?1-.17*(1-su(.0,.105,y)):1),s=Math.min(.999,Math.pow(Math.min(1,Math.abs(z)/w),1/.88));const p=cabezaPt(o,Math.asin(s)*Math.sign(z||1),y);return[p[0]+ex,y,z]};
function hacerPersona(L,o){const s=f=>{const p=new Pieza;f(p);return L.subir(p)},k={hw:o.dama?.160:.188},m=o.corta?o.piel:o.chaq,C=o.guante||o.piel,P=5,ep=o.corta?P:0,eC=o.guante?0:P,D=o.dama,os=(c,f)=>c.map(v=>v*f),mz=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  // ---- torso
  k.to=s(p=>{if(D){const A=[[-.150,0,.03,.03],[-.12,0,.062,.080],[-.07,-.006,.094,.150],[-.02,-.006,.106,.160],[.03,-.002,.104,.146],[.03,-.002,.106,.148],[.055,0,.101,.138],[.055,0,.101,.137],[.11,.004,.090,.116],[.16,.008,.090,.114],[.22,.013,.101,.126],[.275,.022,.119,.139],[.315,.025,.121,.146],[.36,.017,.108,.156],[.41,.004,.090,.157],[.44,-.002,.076,.128],[.465,-.004,.062,.090],[.50,-.002,.046,.050]],pr=o.franja?[.24,.285]:0;
      p.forma(A,j=>j<4?o.pant:j<7?(j===4?K.pet:os(o.chaq,.9)):o.escote&&j>=14?o.piel:pr&&(j===10)?o.franja:o.chaq,20);
      if(o.escote){p.tira([-1,-.6,-.2,.2,.6,1].map(z=>[.071-.02*z*z,.444-.018*(1-z*z)+.006*z*z,z*.118]),[0,.3,0],.008,.006,os(o.chaq,1.08),6);p.tira([-1,-.5,0,.5,1].map(z=>[.080-.030*z*z,.452+.03*z*z-.022,z*.060]),[0,.3,0],.0022,.0022,hex('#f2cf7a'),5);p.bola([.083,.428,0],[.004,.007,.006],hex('#f7dc92'),7,5)}
      p.tubo([-.002,.46,0],[.012,.59,0],.045,.041,o.piel,14,P)}
    else{p.forma([[-.145,0,.02,.04],[-.11,0,.066,.10],[-.03,0,.116,.170],[.03,0,.120,.160],[.03,0,.126,.167],[.06,0,.124,.164],[.06,0,.120,.159],[.16,.005,.113,.152],[.235,.01,.120,.166],[.285,.012,.127,.178],[.36,.012,.130,.196],[.415,.006,.114,.200],[.45,.0,.092,.168],[.475,-.002,.074,.112],[.50,0,.056,.060]],j=>j<3?o.pant:j<6?os(o.chaq,o.chaq===K.bl?.92:1.5):o.franja&&j===8?o.franja:o.chaq,20);p.tubo([0,.47,0],[.012,.59,0],.054,.050,o.piel,14,P)}
    // cuello, cremallera y bolsillos de la chaqueta
    if(o.casco||(o.logo&&!o.corta)){const w=D?.88:1;p.malla((a,t)=>{const g=.42+a*(Math.PI*2-.84),r=(.066+.012*t)*(D?.86:1);return[r*Math.cos(g)*.98,.462+t*(.052+.006*Math.cos(g)),r*Math.sin(g)*1.06]},18,2,os(o.chaq,1.7));
      const fr=y=>D?curva([[.05,.101],[.11,.094],[.16,.098],[.22,.114],[.30,.146],[.36,.125],[.41,.094],[.45,.070]])(y):curva([[.05,.123],[.16,.118],[.235,.130],[.30,.140],[.36,.142],[.41,.121],[.45,.092]])(y);p.tira([.05,.12,.19,.26,.32,.37,.41,.448].map(y=>[fr(y)+.001,y,0]),[-.5,.25,0],.0045,.003,K.gris,5);
      if(!D)for(const z of[-1,1])p.tira([[.112,.075,z*.062],[.106,.135,z*.092]],[-.4,.1,0],.0035,.003,os(o.chaq,2.2),4)}
    if(o.casco||o.logo)p.tex(...(D?[[.128,.300,.100],[.142,.300,.034],[.130,.366,.034],[.112,.366,.100]]:[[.1435,.30,.115],[.1435,.30,.035],[.1375,.38,.035],[.1375,.38,.115]]),o.chaq,ATLAS.logo);if(o.casco||(o.logo&&!o.corta)){const x=D?-.106:-.125;p.tex([x,.27,-.075],[x,.27,.075],[x+.012,.42,.075],[x+.012,.42,-.075],K.hielo,ATLAS.logo)}
    if(o.delantal){p.cua([.134,-.12,.12],[.134,-.12,-.12],[.146,.36,-.09],[.146,.36,.09],o.delantal);p.cua([.10,-.42,.15],[.10,-.42,-.15],[.134,-.12,-.13],[.134,-.12,.13],o.delantal)}
    if(o.insignia){p.bola([.134,.36,.09],[.008,.026,.022],K.amar,8,6);p.tubo([0,.02,0],[0,.055,0],.137,.134,K.neg,14);p.tira([[.145,.44,0],[.142,.36,0],[.136,.24,0],[.130,.14,0]],[-.5,.3,0],t=>.012+.012*t,.004,K.pet,5)}
    });
  // ---- brazos y manos
  k.br=s(p=>{const g=D?.80:1;if(o.corta){p.forma([[-.055*g,0,.02,.02],[-.035,0,.050*g,.050*g],[0,0,.064*g,.064*g],[.06,0,.063*g,.063*g],[.135,0,.066*g,.068*g],[.140,0,.060*g,.062*g]],o.chaq,14);p.forma([[.10,0,.046*g,.046*g],[.17,0,.045*g,.045*g],[.24,0,.040*g,.040*g],[LG.br,0,.038*g,.038*g]],o.piel,12,P);p.bola([0,LG.br,0],.039*g,o.piel,10,7,P)}
    else{p.forma([[-.055*g,0,.02,.02],[-.035,0,.052*g,.052*g],[0,0,.067*g,.067*g],[.07,0,.063*g,.064*g],[.075,0,.065*g,.066*g],[.095,0,.064*g,.065*g],[.10,0,.061*g,.062*g],[.20,0,.056*g,.056*g],[LG.br,0,.054*g,.054*g]],j=>o.franja&&(j===4)?K.ac:o.chaq,14);p.bola([0,LG.br,0],.054*g,m,10,7)}});
  const an=z=>s(p=>{const g=D?.80:1,W=LG.an-.012;if(o.corta)p.forma([[0,0,.038*g,.038*g],[.05,0,.040*g,.041*g],[.14,0,.033*g,.034*g],[W,0,.023*g,.026*g]],o.piel,12,P);else p.forma([[0,0,.053*g,.053*g],[.10,0,.050*g,.050*g],[.145,0,.047*g,.048*g],[.145,0,.049*g,.050*g],[.18,0,.048*g,.049*g],[.18,0,.046*g,.047*g],[W-.03,0,.042*g,.043*g],[W-.03,0,.046*g,.047*g],[W-.005,0,.044*g,.045*g]],j=>o.franja&&(j===3)?o.franja:j>=7?os(o.chaq,1.6):m,12);
    // palma, cuatro dedos y pulgar; la palma mira hacia adentro
    const y=LG.an-.012,h=o.guante?1.12:D?.86:1,q=z>0?-1:1;p.forma([[y-.012,0,.022*h,.018*h],[y+.012,0,.030*h,.0165*h],[y+.040,0,.034*h,.015*h],[y+.056,0,.031*h,.013*h],[y+.060,0,.02*h,.008*h]],C,10,eC);
    for(let i=0;i<4;i++){const x=(-.0255+i*.017)*h*-q,l=[.040,.050,.052,.044][i]*h;p.tira([[x,y+.048,0],[x*1.04,y+.048+l*.45,-z*.004],[x*1.03,y+.048+l*.82,-z*.013],[x*.98,y+.048+l*1.04,-z*.024]],[x,y,z*.4],t=>(.0088-.0022*t*t)*h*(t>.99?.55:1),t=>(.0088-.002*t*t)*h*(t>.99?.55:1),i&&o.guante?C:C,6,eC)}
    p.tira([[q*.018*h,y+.004,-z*.006],[q*.036*h,y+.022,-z*.014],[q*.040*h,y+.042,-z*.022],[q*.036*h,y+.056,-z*.027]],[0,y+.02,z*.4],t=>(.0105-.003*t)*h*(t>.99?.5:1),t=>(.0105-.003*t)*h*(t>.99?.5:1),C,6,eC)});k.an=[an(-1),an(1)];
  // ---- piernas y zapatos
  k.mu=s(p=>{const g=D?.93:1;p.forma([[-.10,.0,.03,.03],[-.085,0,.070*g,.058*g],[-.055,0,.096*g,.078*g],[0,0,.106*g,.089*g],[.06,0,.099*g,.089*g],[.12,0,.089*g,.083*g],[.25,0,.072*g,.070*g],[.36,0,.062*g,.061*g],[LG.mu,0,.058*g,.058*g]],o.pant,14);p.bola([0,LG.mu,0],.058*g,o.pant,10,7)});
  k.pi=s(p=>{const g=D?.90:1;p.forma([[-.02,0,.050*g,.050*g],[.03,-.002,.0555*g,.0555*g],[.08,-.004,.057*g,.056*g],[.16,-.006,.055*g,.053*g],[.30,0,.046*g,.045*g],[LG.pi-.035,0,.044*g,.043*g],[LG.pi-.035,0,.049*g,.048*g],[LG.pi,0,.048*g,.047*g]],j=>j>=6?mz(o.pant,K.bl,o.escote?.45:.12):o.pant,14);if(o.casco)p.bola([.036,.0,0],[.028,.058,.044],os(o.pant,.86),10,7)});
  k.za=s(p=>{const n=o.casco||o.insignia,c=n?K.neg:K.bl,q=D?.92:1;p.forma([[-.078,.045,.138*q,.052*q],[-.062,.047,.145*q,.055*q],[-.046,.046,.142*q,.054*q]],n?hex('#e9f2f6'):hex('#d7e3ea'),16);p.forma([[-.048,.045,.136*q,.052*q],[-.03,.038,.124*q,.050*q],[-.008,.022,.094*q,.047*q],[.02,.004,.066*q,.047*q],[.045,-.004,.056*q,.047*q],[.05,-.004,.046*q,.040*q]],j=>j>3?os(c,n?2:.9):c,16);for(let i=0;i<3;i++)p.tubo([.075-i*.022,-.012+i*.014,-.020],[.075-i*.022,-.012+i*.014,.020],.0045,.0045,n?K.gris:K.ac,5)});
  // ---- cabeza (el frente mira hacia +x)
  const h=o.pelo||K.neg,rub=hex('#dd6a58'),h2=mz(h,hex('#e0935a'),.30),h3=os(h,.72);
  k.ca=s(p=>{p.malla((a,t)=>{const q=a*2-1,g=Math.sign(q)*Math.pow(Math.abs(q),1.35)*Math.PI;return cabezaPt(o,g,-.014+.27*t)},28,20,c=>{const w=Math.abs(c[2]),f=c[0]>0?1:0;return mz(mz(o.piel,rub,f*(D?.30:.16)*gau(w-.052,.020)*gau(c[1]-.093,.018)+f*.14*gau(w,.012)*gau(c[1]-.098,.012)),os(o.piel,.80),.55*(1-su(-.012,.022,c[1]))+f*.22*gau(w-.040,.022)*gau(c[1]-.150,.012))},P);
    for(const z of[-1,1]){p.bola([-.004,.121,z*.099],[.018,.030,.010],o.piel,10,8,P);p.bola([.002,.121,z*.106],[.009,.018,.005],os(o.piel,.80),8,6,P);if(o.aretes)p.bola([.002,.086,z*.107],.0065,hex('#f7dc92'),8,6,7)}
    // cejas
    if(o.pelo||o.casco)for(const z of[-1,1])p.tira([.018,.034,.050,.064].map((w,i)=>enCara(o,[.166,.1735,.172,.164][i]-(D?0:.003),z*w,.0025)),[0,.13,0],t=>(D?.0034:.0052)*(1-.6*t),.003,o.casco?hex('#1c1310'):h3,5);
    // ---- pelo
    const tope=a=>{const w=Math.abs(a);return curva([[0,.214],[.5,.208],[.85,.190],[1.15,.150],[1.42,.105],[1.75,.060],[2.3,.028],[3.15,.018]])(w)};
    if(o.peinado&&o.peinado!=='gorro'&&o.peinado!=='gorra')p.malla((a,t)=>{const g=(a*2-1)*Math.PI,y=.2555+(tope(g)-.2555)*Math.sin(t*Math.PI/2);const q=cabezaPt(o,g,y,.0145*(1-.55*t*t));q[1]+=.0115*(1-t*t);return q},30,9,(c,a)=>mz(h3,h2,.5+.32*Math.sin(a*61)+.16*Math.sin(a*143)),6);
    if(o.peinado==='gorro'||o.peinado==='gorra')p.malla((a,t)=>{const g=1.32+a*(Math.PI*2-2.64),q=cabezaPt(o,g,.04+.17*t,.006);return q},18,4,h,6);
    const rizo=(P,an,gr,c,n)=>p.tira(P,[-.01,.13,0],an,gr,c,n||6,6);
    if(o.peinado==='cola'||o.peinado==='moña'){
      if(D)for(const z of[-1,1])rizo([enCara(o,.205,z*.052,.006),[.070,.160,z*.090],[.052,.112,z*.098],[.048,.078,z*.091],[.046,.052,z*.084]],t=>.0062*Math.pow(Math.sin(Math.PI*Math.min(1,.12+t*.86)),.8),.003,h,5)}
    if(o.peinado==='cola'){p.bola([-.128,.186,0],[.022,.026,.026],o.franja?K.ac:K.bl,10,7);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,c=Math.cos(a)*.020,d=Math.sin(a)*.026;p.tira([[-.128+c*.3,.188,d*.4],[-.172+c,.196,d],[-.206+c*1.2,.150,d*1.25],[-.212+c*1.1,.080,d*1.3],[-.196+c*.7,.012,d*.9],[-.176,-.034,d*.3]],[-.17,.1,0],t=>.017*Math.sin(Math.PI*Math.min(1,.18+t*.82)),t=>.013*Math.sin(Math.PI*Math.min(1,.2+t*.8)),i%3===0?h2:i%3===1?h:h3,6,6)}}
    if(o.peinado==='moña'){p.bola([-.07,.282,0],[.056,.050,.056],h,12,9,6);p.aro&&0}
    if(o.diadema){const n0=p.a.length;p.aro(.136,.0075,K.neg,16,6,1,[0,Math.PI]);for(let i=n0;i<p.a.length;i+=12){const x=p.a[i];p.a[i]=.012;p.a[i+2]=x*.92;p.a[i+1]=p.a[i+1]*1.02+.13;const q=p.a[i+3];p.a[i+3]=0;p.a[i+5]=q}for(const z of[-1,1])p.bola([.006,.12,z*.119],[.030,.036,.016],K.neg,10,7);p.tira([[.02,.10,.128],[.07,.062,.108],[.108,.052,.060]],[0,.1,0],.004,.004,K.neg,5);p.bola([.112,.052,.054],.0095,K.neg,7,5)}
    if(o.peinado==='gorro')p.forma([[.175,0,.114,.110],[.235,0,.119,.116],[.24,0,.119,.116],[.25,0,.142,.139],[.29,0,.150,.146],[.33,0,.132,.129],[.35,0,.07,.07],[.355,0,.001,.001]],j=>j<2?K.bl:os(K.bl,.97),18);
    if(o.peinado==='gorra'){const G=hex('#33536b');p.forma([[.178,0,.118,.113],[.212,0,.122,.118],[.212,0,.124,.120],[.25,.004,.148,.140],[.272,-.004,.120,.116],[.282,-.006,.001,.001]],j=>j===0?K.neg:G,18);p.bola([.112,.184,0],[.074,.009,.084],K.neg,14,5,7);p.bola([.126,.232,0],[.008,.018,.018],K.amar,9,6,7)}});
  // pelo suelto, aparte, para que se mueva con ella
  if(o.peinado==='largo')k.pl=s(p=>{const ond=(a,t)=>.0085*Math.sin(t*12.5+Math.sin(a*2)*1.3+a*.8)*su(.38,.65,t),pto=(a,t,ex)=>{const w=Math.abs(a),largo=.50+.022*Math.sin(a*5)+.012*Math.sin(a*11),y=.262-largo*t,e=.017+ex+.0032*Math.sin(a*17+t*3)*su(.05,.3,t);if(y>.085){const v=su(.262,.085,y),b=a*(.55+.45*Math.min(1,v*2.2)),q=cabezaPt(o,b,Math.min(y,.2535),e);return[q[0],q[1]+.010*(1-v),q[2]]}
      const q=cabezaPt(o,a,.085,e),v=su(.085,-.07,y),c=su(1.0,2.1,w),X=mez(.030,-.088,c),Zz=Math.sin(Math.min(w,Math.PI))*.128*Math.sign(a)+(w<1.5?Math.sign(a)*.004:0),fin=1-.42*su(.80,1,t);return[mez(q[0],X,v)*1+ond(a,t),y,mez(q[2],Zz,v)*fin+ond(a+1,t)*.8]},col=(a,t)=>{const v=.5+.5*Math.sin(a*23+Math.sin(a*7+t*4)*1.4),g=.5+.5*Math.sin(a*9.3+1);return mz(mz(mz(h3,h,v),h2,.55*g*v),hex('#c98a55'),.38*su(.45,1,t)*(.5+.5*v))};
      for(const z of[-1,1])p.malla((s,t)=>pto(z*(1.02+s*2.13),t,.0),24,18,(c,s,t)=>col(z*(1.02+s*2.13),t),6);
      // mechones de adelante, sobre los hombros
      for(const z of[-1,1])for(let i=0;i<3;i++){const P=[],W=16;for(let q=0;q<W;q++){const t=q/(W-1),y=.258-.50*t;if(y>.10){const v=su(.258,.10,y),b=enCara(o,.12,.0);const c=cabezaPt(o,z*mez(.30+.1*i,1.02+i*.12,Math.sin(v*Math.PI/2)),Math.min(y,.250),.021);P.push([c[0],c[1]+.008*(1-v),c[2]])}else{const c=cabezaPt(o,z*(1.02+i*.12),.10,.021),v=su(.10,-.06,y);P.push([mez(c[0],.066-.030*i,v)+.0075*Math.sin(t*13+i),y,mez(c[2],z*(.088+.013*i),v)+z*.0075*Math.sin(t*13+1.3+i)])}}
        p.tira(P,[-.02,.08,0],t=>.0215*Math.pow(Math.max(0,1-Math.pow(t,4)),.8)*(.45+.55*Math.min(1,t*5)),t=>.0085*Math.pow(Math.max(0,1-Math.pow(t,4)),.8),t=>mz([h2,h,h3][i],hex('#c98a55'),.40*su(.45,1,t)),7,6)}});
  // ---- ojos: abiertos y cerrados
  const iris=o.iris||hex('#4a2c1a'),ojos=ab=>s(p=>{for(const z of[-1,1]){const c=[.0855,.136,z*.0395],ry=D?.0195:.0170,rz=D?.0212:.0195;if(ab){p.bola(c,[.0135,ry,rz],hex('#f7f9fa'),12,8,7);p.bola([c[0]+.0082,c[1]-.0005,c[2]-z*.0012],[.0065,D?.0150:.0118,D?.0148:.0116],iris,12,7,7);p.bola([c[0]+.0114,c[1]-.0005,c[2]-z*.0012],[.0048,.0078,.0074],hex('#0c0a0c'),9,6,7);p.bola([c[0]+.0148,c[1]+.0058,c[2]+.0046],[.002,.0036,.0034],[1.25,1.25,1.25],7,5,7);
        p.casco(c,[.0146,ry+.0012,rz+.0014],o.piel,12,9,(a,b)=>b>(D?.60:.55)&&Math.abs(a)<1.75,P)}else p.bola(c,[.0146,ry+.001,rz+.001],o.piel,12,8,P);
      const A=[],n=8;for(let i=0;i<=n;i++){const t=i/n*2-1,w=t*rz*1.05,y=ab?Math.sqrt(Math.max(0,1-t*t*.92))*ry*(D?.76:.70):-Math.sqrt(Math.max(0,1-t*t*.9))*ry*.42;A.push([c[0]+.0128*Math.sqrt(Math.max(0,1-t*t*.55))-(1-Math.abs(t))*.0008*0,c[1]+y,c[2]+w])}p.tira(A,c,D?.0030:.0021,D?.0026:.0018,D?hex('#1a0e0c'):hex('#3a2219'),5);
      if(D)for(const[dt,l]of[[1.0,.0105],[.80,.009]]){const w=z*dt*rz*1.02,y=ab?Math.sqrt(Math.max(0,1-dt*dt*.92))*ry*.76:-Math.sqrt(Math.max(0,1-dt*dt*.9))*ry*.42,b=[c[0]+.0128*Math.sqrt(1-dt*dt*.55),c[1]+y,c[2]+w];p.tira([b,[b[0]+l*.35,b[1]+(ab?l*.42:-l*.3),b[2]+z*l*.5],[b[0]+l*.45,b[1]+(ab?l*.95:-l*.4),b[2]+z*l*.9]],c,t=>.0017*(1-t*.8),.0014,hex('#1a0e0c'),4)}}});k.oj=[ojos(0),ojos(1)];
  // ---- boca: sonrisa cerrada y sonrisa abierta
  const lab=o.labio||os(mz(o.piel,hex('#b9524a'),.45),.92),boca=f=>s(p=>{const w=D?.0265:.0275,y0=.0585,n=10,U=t=>y0+(f?.0035:.0008)+.0075*t*t-(f?.0:.0014)*gau(t,.22),I=t=>f?y0-.0165*(1-t*t)+.0075*t*t:U(t)-.0008,q=(t,y,e)=>enCara(o,y,t*w,e);
    if(f)p.malla((a,t)=>{const r=a*2-1;return q(r,U(r)+(I(r)-U(r))*t,.0008)},n,5,(c,a,t)=>t<.52?hex('#fdfdfb'):t<.62?hex('#5a1620'):hex('#b8434c'),7);
    const T=[...Array(n+1).keys()].map(i=>i/n*2-1);p.tira(T.map(t=>q(t,U(t)+.0022,.0014)),[0,.06,0],t=>.0036*Math.pow(Math.max(0,1-Math.pow(Math.abs(t*2-1),2.4)),.6)+.0004,.0028,lab,6,D?7:P);p.tira(T.map(t=>q(t,I(t)-.0026,.0018)),[0,.06,0],t=>.0046*Math.pow(Math.max(0,1-Math.pow(Math.abs(t*2-1),2.2)),.7)+.0004,.0036,mz(lab,[1,.75,.72],.12),6,D?7:P);});k.bo=[boca(0),boca(1)];
  if(o.casco){k.ko=s(p=>{const w=(a,b)=>!(Math.abs(a)<1.12&&b>-.36&&b<.50);p.casco([0,.135,0],[.168,.176,.158],K.bl,28,16,(a,b)=>w(a,b)&&b>-1.0);p.casco([0,.135,0],[.150,.158,.142],K.neg,20,12,(a,b)=>w(a,b)&&b>-1.0);p.perfil([[-.12,.255],[-.03,.312],[.08,.306],[.085,.295],[-.03,.299],[-.115,.245]],.034,.004,o.casco===2?K.pet2:K.ac);
      // borde de la visera, respiradero, correa y logo atrás
      const B=[];for(let i=0;i<=14;i++){const a=-1.12+2.24*i/14;B.push([.1705*Math.cos(a)*Math.cos(.50),.135+.178*Math.sin(.50),.1605*Math.sin(a)*Math.cos(.50)])}p.tira(B,[0,.135,0],.0055,.005,K.neg,5);const B2=B.map((_,i)=>{const a=-1.12+2.24*i/14;return[.1705*Math.cos(a)*Math.cos(-.36),.135+.178*Math.sin(-.36),.1605*Math.sin(a)*Math.cos(-.36)]});p.tira(B2,[0,.135,0],.0055,.005,K.neg,5);
      for(const z of[-1,1])p.tira([[.138,.036,z*.035],[.150,.040,0]],[0,.13,0],.006,.004,K.neg,5);p.tex([-.166,.075,-.045],[-.166,.075,.045],[-.166,.165,.045],[-.166,.165,-.045],K.bl,ATLAS.logo)});
    k.vi=s(p=>{p.casco([0,0,0],[.176,.182,.163],K.neg,30,18,(a,b)=>Math.abs(a)<1.22&&b>-.40&&b<.55,7);for(const z of[-1,1])p.bola([0,0,z*.162],[.022,.022,.012],K.gris,8,6)})}
  for(const q of[...k.oj,...k.bo,k.vi,k.ko&&k.ca])if(q)q.f=1;return k}
// poses en metros: x adelante, y arriba, z derecha. i = izquierda, d = derecha
const POSE={pie:{x:0,y:.962,in:.02,mi:[.05,.84,-.25],md:[.05,.84,.25],pi:[0,.08,-.10],pd:[0,.08,.10],gi:0,ca:0},
  moto:{x:-.13,y:.92,in:.34,mi:[.375,1.12,-.33],md:[.375,1.12,.33],pi:[.05,.45,-.19],pd:[.05,.45,.19],gi:0,ca:.18},
  pata:{x:-.13,y:.92,in:.10,mi:[.02,.99,-.20],md:[.02,.99,.20],pi:[.02,.09,-.36],pd:[.05,.45,.19],gi:0,ca:0},
  lleva:{x:0,y:.962,in:-.02,mi:[.31,1.10,-.12],md:[.31,1.10,.12],pi:[0,.08,-.10],pd:[0,.08,.10],gi:0,ca:.05},
  agacha:{x:-.10,y:.46,in:.42,mi:[.42,.40,-.10],md:[.40,.30,.14],pi:[.16,.08,-.13],pd:[-.30,.09,.13],gi:0,ca:.25}};
function pose(a,b,t){if(t<=0)return a;if(t>=1)return b;const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o}
const con=(a,c)=>({...a,...c});
// camina según la distancia recorrida; f baja el paso al llegar
function anda(base,d,f,carga){const h=d*Math.PI/.56,p=con(base,{}),q=(g)=>[.27*f*Math.cos(g),.08+Math.max(0,-Math.sin(g))*.11*f,0];const a=q(h),b=q(h+Math.PI);p.pi=[a[0],a[1],-.09];p.pd=[b[0],b[1],.09];p.y=base.y-.022*f*Math.abs(Math.cos(h));p.in=base.in+.05*f;if(!carga){p.mi=[base.mi[0]-.2*f*Math.cos(h),base.mi[1]+.03*f,base.mi[2]];p.md=[base.md[0]+.2*f*Math.cos(h),base.md[1]+.03*f,base.md[2]]}else{const y=.012*f*Math.cos(h*2);p.mi=[p.mi[0],p.mi[1]+y,p.mi[2]];p.md=[p.md[0],p.md[1]+y,p.md[2]]}return p}
// lista de piezas para dibujar a la persona; devuelve también las manos en el mundo
function persona(l,k,M,p,o={}){const up=[Math.sin(p.in),Math.cos(p.in),0],H=[p.x,p.y,0],T=new Float32Array([Math.cos(p.in),-Math.sin(p.in),0,0,up[0],up[1],0,0,0,0,1,0,H[0],H[1],0,1]),add=(b,m)=>l.push([b,mul(M,m)]);add(k.to,T);
  const man=[];for(const[s,z,m,f]of[[0,-1,p.mi,p.pi],[1,1,p.md,p.pd]]){const h=V.mas(V.mas(H,V.por(up,.41)),[0,0,z*k.hw]),[c,q]=dobla(h,m,LG.br,LG.an+.02,o.codo?o.codo[s]:[-.35,-1,z*.55]);add(k.br,hueso(h,c,[0,0,z]));add(k.an[s],hueso(c,q,[0,0,z]));man.push(q);
    const g=V.mas(H,[0,-.03,z*.088]),[r,t]=dobla(g,f,LG.mu,LG.pi,[1,.25,z*.22]);add(k.mu,hueso(g,r,[0,0,1]));add(k.pi,hueso(r,t,[0,0,1]));add(k.za,mul(mover(t[0],t[1],t[2]),rotZ(o.punta&&o.punta[s]||0)))}
  const n=V.mas(H,V.por(up,.55)),C=mul(mover(n[0],n[1],0),mul(rotY(-p.gi),rotZ(p.ca-p.in*.0)));add(k.ca,C);add(k.bo[o.feliz?1:0],C);if(k.oj)add(k.oj[o.guino?0:1],C);if(k.pl)add(k.pl,mul(C,mul(mover(0,.2,0),mul(rotX(o.vz||0),mul(rotZ(o.vx||0),mover(0,-.2,0))))));if(k.ko){add(k.ko,C);add(k.vi,mul(C,mul(mover(0,.135,0),rotZ(o.visera??0))))}
  const w=man.map(q=>punto(M,q));return{manos:w,medio:V.por(V.mas(w[0],w[1]),.5),cabeza:punto(M,[n[0],n[1]+.2,0]),C:mul(M,C)}}
