// Cámara, luces, sombras y atmósfera.
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mez=(a,b,t)=>a+(b-a)*t,su=(a,b,v)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)},mix3=(a,b,t)=>a.map((v,i)=>mez(v,b[i],t));
// curva suave que pasa por cada punto sin rebotar
function curva(k){const n=k.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0]));for(let i=0;i<n;i++)m.push(i===0||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return x=>{if(x<=k[0][0])return k[0][1];if(x>=k[n-1][0])return k[n-1][1];let i=0;while(x>k[i+1][0])i++;const h=k[i+1][0]-k[i][0],t=(x-k[i][0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*k[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*k[i+1][1]+(t3-t2)*h*m[i+1]}}
const PAL={alto:[hex('#7cc4de'),hex('#0b3f6b'),hex('#011222')],bajo:[hex('#eaf6fa'),hex('#e6b596'),hex('#0f4a78')],cielo:[[.80,.88,.93],[.40,.47,.62],[.20,.31,.45]],suelo:[[.52,.62,.68],[.26,.29,.40],[.10,.17,.27]],sol:[[.42,.38,.32],[.40,.28,.20],[.15,.21,.28]]};
const TARDE={alto:hex('#4fa3cc'),bajo:hex('#ffdcae'),cielo:[.76,.80,.88],suelo:[.52,.50,.52],sol:[.70,.50,.28]},ADENTRO={alto:hex('#0b2c49'),bajo:hex('#0b2c49'),cielo:[.80,.80,.78],suelo:[.58,.55,.54],sol:[.26,.22,.17]};
const pal=(k,n)=>n<.55?mix3(PAL[k][0],PAL[k][1],n/.55):mix3(PAL[k][1],PAL[k][2],(n-.55)/.45);
const SOL=uni([.45,.85,.42]);
let L,W,H,Hs,hor,calidad=Math.min(devicePixelRatio||1,innerWidth<700?1.5:2);
function camara(o,az,el,d,fov,rect,cx,cy,cerca,lejos){const F=[-Math.cos(el)*Math.sin(az),-Math.sin(el),-Math.cos(el)*Math.cos(az)],R=[Math.cos(az),0,-Math.sin(az)],U=cruz(R,F),ojo=o.map((v,i)=>v-F[i]*d),ty=Math.tan(fov/2),tx=ty*rect[2]/rect[3],sx=(cx-rect[0])/rect[2]*2-1,sy=1-(cy-rect[1])/rect[3]*2;
  const V=new Float32Array([R[0],U[0],-F[0],0,R[1],U[1],-F[1],0,R[2],U[2],-F[2],0,-R[0]*ojo[0]-R[1]*ojo[1]-R[2]*ojo[2],-U[0]*ojo[0]-U[1]*ojo[1]-U[2]*ojo[2],F[0]*ojo[0]+F[1]*ojo[1]+F[2]*ojo[2],1]);
  const P=new Float32Array(16);P[0]=1/tx;P[5]=1/ty;P[8]=-sx;P[9]=-sy;P[10]=(lejos+cerca)/(cerca-lejos);P[11]=-1;P[14]=2*lejos*cerca/(cerca-lejos);
  return{V:mul(P,V),ojo,F,R,U,k:[tx,ty,-sx,-sy],rect}}
const proy=(c,p)=>{const m=c.V,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[c.rect[0]+(x/w+1)/2*c.rect[2],c.rect[1]+(1-y/w)/2*c.rect[3],w]};
function ventana(r){const gl=L.gl,k=calidad,x=Math.round(r[0]*k),y=Math.round((H-r[1]-r[3])*k),w=Math.round(r[2]*k),h=Math.round(r[3]*k);gl.viewport(x,y,w,h);gl.scissor(x,y,w,h)}
// n: 0 día, .55 atardecer, 1 noche. p: paleta propia (opcional)
function cielo(c,n,p,astro){L.fondo({F:c.F,R:c.R,U:c.U,k:c.k,alto:p?p.alto:pal('alto',n),bajo:p?p.bajo:pal('bajo',n),astro:astro||[-.42,.30,-.86],noche:p?0:su(.6,1,n)})}
function luces(c,n,dens,nie,p,sol){const gl=L.gl,u=L.A.u;L.usar();gl.uniformMatrix4fv(u.V,false,c.V);gl.uniform3fv(u.L,sol||SOL);L.sol=sol||SOL;gl.uniform3fv(u.ojo,c.ojo);for(const k of['cielo','suelo','sol'])gl.uniform3fv(u[k],p?p[k]:pal(k,n));gl.uniform3fv(u.niebla,nie);gl.uniform1f(u.noche,su(.25,.7,n));gl.uniform1f(u.dens,dens);gl.uniform1f(u.brillo,0);gl.uniform1f(u.modo,0);gl.uniform1f(u.sombra,0);gl.uniform1i(u.T,0);gl.uniform4f(u.foco,0,0,0,0);gl.uniform3f(u.tono,1,1,1)}
const foco=(x,y,z,f)=>L.gl.uniform4f(L.A.u.foco,x,y,z,f);
function sombras(l,piso,f){const gl=L.gl,u=L.A.u;if(f<.02||!l.length)return;gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(u.modo,1);gl.uniform1f(u.sombra,1);gl.uniform1f(u.piso,piso);gl.uniform4f(u.tinta,.01,.12,.24,f);for(const[o,m]of l)if(!o.f)L.pinta(o,m);gl.uniform1f(u.modo,0);gl.uniform1f(u.sombra,0);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST);gl.clear(gl.STENCIL_BUFFER_BIT)}
function brillos(l,f){const gl=L.gl,u=L.A.u;if(f<.02)return;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.uniform1f(u.modo,2);gl.uniform4f(u.tinta,1,1,1,f);for(const[o,m]of l)L.pinta(o,m);gl.uniform1f(u.modo,0);gl.depthMask(true);gl.disable(gl.BLEND)}
function velo(col,a){const gl=L.gl,u=L.A.u;if(a<.01)return;L.usar();gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.modo,1);gl.uniform1f(u.sombra,0);gl.uniform4f(u.tinta,...col,a);gl.uniformMatrix4fv(u.V,false,ID());L.pinta(L.placa,ID());gl.uniform1f(u.modo,0);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)}
function pintar(l,brillo=0){const u=L.A.u,gl=L.gl;if(brillo)gl.uniform1f(u.brillo,brillo);for(const[o,m,t]of l){if(t)gl.uniform3fv(u.tono,t);L.pinta(o,m);if(t)gl.uniform3f(u.tono,1,1,1)}if(brillo)gl.uniform1f(u.brillo,0)}
