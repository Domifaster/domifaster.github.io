// Motor propio de Domifaster: dibuja las piezas en 3D con WebGL, sin librerías ni imágenes.
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const ID=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const mover=(x,y,z)=>{const m=ID();m[12]=x;m[13]=y;m[14]=z;return m};
const escala=s=>{const m=ID();m[0]=m[5]=m[10]=s;return m};
const rotY=a=>{const m=ID(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m};
const rotX=a=>{const m=ID(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m};
const rotZ=a=>{const m=ID(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m};
const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const uni=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
let semilla=7;const azar=()=>{semilla=(semilla*16807)%2147483647;return semilla/2147483647};
const entre=(a,b)=>a+azar()*(b-a),uno=l=>l[Math.floor(azar()*l.length)];

// recorta un polígono en triángulos
function orejas(P){let ar=0;const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}
  const ix=[...P.keys()];if(ar<0)ix.reverse();const out=[];let g=0;
  const s=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  while(ix.length>3&&g++<9999){let ok=false;for(let i=0;i<ix.length;i++){const m=ix.length,ia=ix[(i+m-1)%m],ib=ix[i],ic=ix[(i+1)%m],a=P[ia],b=P[ib],c=P[ic];
    if(s(a,b,c)<=0)continue;let d=false;for(const k of ix){if(k===ia||k===ib||k===ic)continue;const q=P[k];if(s(a,b,q)>=0&&s(b,c,q)>=0&&s(c,a,q)>=0){d=true;break}}
    if(d)continue;out.push([ia,ib,ic]);ix.splice(i,1);ok=true;break}if(!ok)break}
  if(ix.length===3)out.push([...ix]);return out}

// constructor de piezas: posición, normal, color, luz, textura
class Pieza{
  constructor(){this.a=[];this.m=ID()}
  v(p,n,c,e=0,u=-1,w=-1){const m=this.m;this.a.push(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14],
    m[0]*n[0]+m[4]*n[1]+m[8]*n[2],m[1]*n[0]+m[5]*n[1]+m[9]*n[2],m[2]*n[0]+m[6]*n[1]+m[10]*n[2],c[0],c[1],c[2],e,u,w)}
  tri(a,b,c,k,e){const n=uni(cruz(resta(b,a),resta(c,a)));this.v(a,n,k,e);this.v(b,n,k,e);this.v(c,n,k,e)}
  cua(a,b,c,d,k,e){this.tri(a,b,c,k,e);this.tri(a,c,d,k,e)}
  tex(a,b,c,d,k,r,e=0){const n=uni(cruz(resta(b,a),resta(c,a))),[x0,y0,x1,y1]=r;this.v(a,n,k,e,x0,y1);this.v(b,n,k,e,x1,y1);this.v(c,n,k,e,x1,y0);this.v(a,n,k,e,x0,y1);this.v(c,n,k,e,x1,y0);this.v(d,n,k,e,x0,y0)}
  caja(x,y,z,w,h,d,k,e=0,piso=false){const a=x-w/2,b=x+w/2,c=y,t=y+h,f=z-d/2,g=z+d/2;
    this.cua([a,c,g],[b,c,g],[b,t,g],[a,t,g],k,e);this.cua([b,c,f],[a,c,f],[a,t,f],[b,t,f],k,e);this.cua([b,c,g],[b,c,f],[b,t,f],[b,t,g],k,e);this.cua([a,c,f],[a,c,g],[a,t,g],[a,t,f],k,e);this.cua([a,t,g],[b,t,g],[b,t,f],[a,t,f],k,e);
    if(piso)this.cua([a,c,f],[b,c,f],[b,c,g],[a,c,g],k,e)}
  bola(c,r,k,na=10,nb=7,e=0,A=[0,Math.PI*2],E=[-Math.PI/2,Math.PI/2]){const R=Array.isArray(r)?r:[r,r,r],q=(i,j)=>{const a=A[0]+(A[1]-A[0])*i/na,b=E[0]+(E[1]-E[0])*j/nb,n=[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];return[[c[0]+n[0]*R[0],c[1]+n[1]*R[1],c[2]+n[2]*R[2]],uni([n[0]/R[0],n[1]/R[1],n[2]/R[2]])]};
    for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const s=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];for(const t of[0,1,2,0,2,3])this.v(s[t][0],s[t][1],k,e)}}
  tubo(p,q,r1,r2,k,n=8,e=0,tapas=true){const d=uni(resta(q,p)),u=uni(cruz(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),w=cruz(d,u),pt=(o,r,i)=>{const a=i/n*Math.PI*2,m=[0,1,2].map(j=>u[j]*Math.cos(a)+w[j]*Math.sin(a));return[[0,1,2].map(j=>o[j]+m[j]*r),m]};
    for(let i=0;i<n;i++){const s=[pt(p,r1,i),pt(p,r1,i+1),pt(q,r2,i+1),pt(q,r2,i)];for(const t of[0,1,2,0,2,3])this.v(s[t][0],s[t][1],k,e);if(tapas){this.tri(p,s[0][0],s[1][0],k,e);this.tri(q,s[3][0],s[2][0],k,e)}}}
  perfil(P,w,bis,k,z=0,e=0){const n=P.length,cx=P.reduce((s,p)=>s+p[0],0)/n,cy=P.reduce((s,p)=>s+p[1],0)/n,Q=P.map(p=>{const l=Math.hypot(p[0]-cx,p[1]-cy)||1,f=Math.max(0,1-bis/l);return[cx+(p[0]-cx)*f,cy+(p[1]-cy)*f]}),T=orejas(Q);
    for(const s of[1,-1]){for(const t of T)this.tri(...t.map(i=>[Q[i][0],Q[i][1],z+s*w]),k,e);
      for(let i=0;i<n;i++){const j=(i+1)%n;this.cua([Q[i][0],Q[i][1],z+s*w],[Q[j][0],Q[j][1],z+s*w],[P[j][0],P[j][1],z+s*(w-bis)],[P[i][0],P[i][1],z+s*(w-bis)],k,e)}}
    for(let i=0;i<n;i++){const j=(i+1)%n;this.cua([P[i][0],P[i][1],z+w-bis],[P[j][0],P[j][1],z+w-bis],[P[j][0],P[j][1],z-w+bis],[P[i][0],P[i][1],z-w+bis],k,e)}}
  aro(R,r,k,na=22,nb=8,plano=1,A=[0,Math.PI*2]){const q=(i,j)=>{const a=A[0]+(A[1]-A[0])*i/na,b=j/nb*Math.PI*2,c=Math.cos(b),s=Math.sin(b);return[[(R+r*c)*Math.cos(a),(R+r*c)*Math.sin(a),r*s*plano],uni([c*Math.cos(a),c*Math.sin(a),s])]};
    for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const s=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];for(const t of[0,1,2,0,2,3])this.v(s[t][0],s[t][1],k)}}
  // cuerpo suave: anillos [alto, centro x, medio fondo, medio ancho]
  forma(an,k,n=14,e=0){const q=(j,i)=>{const[y,cx,rx,rz]=an[j],a=i/n*Math.PI*2,A=an[Math.max(0,j-1)],B=an[Math.min(an.length-1,j+1)],dy=B[0]-A[0]||1,s=-((B[2]+B[3])-(A[2]+A[3]))/2/dy;return[[cx+rx*Math.cos(a),y,rz*Math.sin(a)],uni([Math.cos(a)/Math.max(rx,.01)*.1,s,Math.sin(a)/Math.max(rz,.01)*.1])]};
    for(let j=0;j<an.length-1;j++)for(let i=0;i<n;i++){const s=[q(j,i),q(j,i+1),q(j+1,i+1),q(j+1,i)],c=typeof k==='function'?k(j):k;for(const t of[0,1,2,0,2,3])this.v(s[t][0],s[t][1],c,e)}}
  // esfera a la que se le quitan las celdas que no pasan la prueba
  casco(c,R,k,na,nb,ok,e=0){for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const a=(i+.5)/na*Math.PI*2-Math.PI,b=(j+.5)/nb*Math.PI-Math.PI/2;if(!ok(a,b))continue;const w=Math.PI*2/na,h=Math.PI/nb;this.bola(c,R,k,1,1,e,[a-w/2,a+w/2],[b-h/2,b+h/2])}}
  // superficie libre: f(s,t) da el punto; la normal sale de la propia forma
  malla(f,nu,nv,k,e=0,s0=0,s1=1,t0=0,t1=1){const h=1e-3,q=(i,j)=>{const s=s0+(s1-s0)*i/nu,t=t0+(t1-t0)*j/nv,a=f(s,t),b=f(s+(i<nu?h:-h),t),c=f(s,t+(j<nv?h:-h));return[a,uni(cruz(resta(b,a),resta(c,a))),typeof k==='function'?k(a,s,t):k]},G=[];for(let i=0;i<=nu;i++){G.push([]);for(let j=0;j<=nv;j++)G[i].push(q(i,j))}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const S=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]],r=S.find(x=>x[1][0]||x[1][1]||x[1][2])[1];for(const l of[0,1,2,0,2,3]){let n=S[l][1];if(n[0]*r[0]+n[1]*r[1]+n[2]*r[2]<-.2)n=n.map(v=>-v);this.v(S[l][0],n,S[l][2],e)}}}
  // tira que sigue un camino: pelo, cejas, labios, dedos. o: centro del que se aleja la cara plana
  tira(P,o,an,gr,k,n=6,e=0){const m=P.length,A=P.map((p,i)=>{const T=uni(resta(P[Math.min(m-1,i+1)],P[Math.max(0,i-1)]));let N=resta(p,o);const d=N[0]*T[0]+N[1]*T[1]+N[2]*T[2];N=uni([N[0]-T[0]*d,N[1]-T[1]*d,N[2]-T[2]*d]);const w=cruz(T,N),t=i/(m-1),a=Math.max(typeof an==='function'?an(t):an,1e-4),g=Math.max(typeof gr==='function'?gr(t):gr,1e-4),R=[];for(let j=0;j<=n;j++){const c=Math.cos(j/n*Math.PI*2),s=Math.sin(j/n*Math.PI*2);R.push([[0,1,2].map(l=>p[l]+w[l]*c*a+N[l]*s*g),uni([0,1,2].map(l=>w[l]*c/a+N[l]*s/g))])}return[R,typeof k==='function'?k(t):k]});
    for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){const S=[[A[i][0][j],A[i][1]],[A[i][0][j+1],A[i][1]],[A[i+1][0][j+1],A[i+1][1]],[A[i+1][0][j],A[i+1][1]]];for(const l of[0,1,2,0,2,3])this.v(S[l][0][0],S[l][0][1],S[l][1],e)}}
  disco(x,y,z,rx,rz,k,n=20){for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,u=[0,1,0];this.v([x,y,z],u,k);this.v([x+rx*Math.cos(a),y,z+rz*Math.sin(a)],u,[0,0,0]);this.v([x+rx*Math.cos(b),y,z+rz*Math.sin(b)],u,[0,0,0])}}
}

const VS=`attribute vec3 p,n,c;attribute float e;attribute vec2 t;uniform mat4 V,M;uniform vec3 L;uniform float sombra,piso;
varying vec3 vp,vn,vc;varying float ve;varying vec2 vt;
void main(){vec4 w=M*vec4(p,1.);if(sombra>.5){float h=max(w.y-piso,0.);w.xz-=L.xz/L.y*h;w.y=piso;}vp=w.xyz;vn=mat3(M[0].xyz,M[1].xyz,M[2].xyz)*n;vc=c;ve=e;vt=t;gl_Position=V*w;}`;
const FS=`precision highp float;varying vec3 vp,vn,vc;varying float ve;varying vec2 vt;uniform vec3 L,ojo,cielo,suelo,sol,niebla;uniform float modo,noche,dens,brillo,luz;uniform vec3 tono;uniform vec4 tinta,foco;uniform sampler2D T;
void main(){
 if(modo>.5&&modo<1.5){gl_FragColor=tinta;return;}
 if(modo>1.5){gl_FragColor=vec4(vc*tinta.a,1.);return;}
 vec3 N=normalize(vn),D=ojo-vp;float dist=length(D);D/=dist;if(dot(N,D)<0.)N=-N;
 vec3 b=vc*tono;if(vt.x>=0.){vec4 k=texture2D(T,vt);b=mix(vc,k.rgb/max(k.a,.01),k.a);}
 if(ve>=10.&&ve<30.)b=mix(b,mix(vec3(.20,.59,.74),vec3(.04,.30,.48),step(ve,10.5)),smoothstep(ve-10.,ve-9.,luz));
 if(ve>=30.){if(ve-30.>luz)discard;b=vec3(.01,.15,.27);}
 vec3 c=b*(mix(suelo,cielo,N.y*.5+.5)+sol*max(dot(N,L),0.));
 if(foco.w>0.){vec3 f=foco.xyz-vp;float q=length(f);c+=b*vec3(1.,.72,.42)*foco.w*max(0.,1.-q/8.5)*(.35+.65*max(dot(N,f/q),0.));}
 c+=brillo*sol*pow(max(dot(N,normalize(L+D)),0.),40.)*.5;
 c+=brillo*cielo*pow(1.-max(dot(N,D),0.),3.)*.22;
 if(ve>4.5&&ve<5.5){float f=1.-max(dot(N,D),0.);c+=b*vec3(.10,.05,.03)+b*vec3(.55,.22,.12)*f*f*.6;}
 if(ve>5.5&&ve<6.5){float s=max(dot(N,normalize(L+D)),0.);c+=(b+.10)*cielo*(pow(s,18.)*.8+pow(1.-max(dot(N,D),0.),3.)*.35);}
 if(ve>6.5&&ve<7.5){c=b*(.62+.38*length(cielo));c+=pow(max(dot(N,normalize(L+D*1.4)),0.),60.)*.8;}
 if(ve>0.&&ve<=1.)c=mix(c,vec3(1.,.8,.47),ve*noche);
 if(ve>1.5&&ve<3.)c=mix(c,b*1.25,.75);
 c=mix(c,niebla,1.-exp(-dist*dens));
 gl_FragColor=vec4(c,1.);}`;
const VS2=`attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,.9999,1.);}`;
const FS2=`precision highp float;varying vec2 q;uniform vec3 F,R,U,alto,bajo,L,astro;uniform vec4 k;uniform float noche;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){vec3 d=normalize(F+R*(q.x+k.z)*k.x+U*(q.y+k.w)*k.y);float y=max(d.y,0.);vec3 c=mix(bajo,alto,1.-exp(-y*4.2));
 float s=dot(d,normalize(astro));c=mix(c,mix(vec3(1.),vec3(.86,.95,1.),noche),smoothstep(.9966,.9970,s)*(.55+.45*noche));c+=pow(max(s,0.),60.)*.16;
 vec2 g=vec2(atan(d.x,d.z)*46.,d.y*52.),i=floor(g);float a=h(i);vec2 o=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;c+=step(.86,a)*smoothstep(.09,.0,length(o))*noche*smoothstep(.12,.4,d.y)*.8;
 gl_FragColor=vec4(c,1.);}`;

class Lienzo{
  constructor(cv){const gl=this.gl=cv.getContext('webgl',{alpha:false,antialias:true,stencil:true,powerPreference:'default'});if(!gl)throw 0;this.cv=cv;
    const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
      ['p','n','c','e','t'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
    this.A=prog(VS,FS);this.B=prog(VS2,FS2);this.q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)}
  subir(P){const gl=this.gl,b=gl.createBuffer(),n=P.a.length/12;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P.a),gl.STATIC_DRAW);P.a=null;return{b,n}}
  textura(c){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  usar(){const gl=this.gl;gl.useProgram(this.A.p);for(let i=0;i<5;i++)gl.enableVertexAttribArray(i)}
  pinta(o,M){const gl=this.gl;gl.bindBuffer(gl.ARRAY_BUFFER,o.b);let f=0;[3,3,3,1,2].forEach((s,i)=>{gl.vertexAttribPointer(i,s,gl.FLOAT,false,48,f);f+=s*4});gl.uniformMatrix4fv(this.A.u.M,false,M);gl.drawArrays(gl.TRIANGLES,0,o.n)}
  fondo(c){const gl=this.gl,u=this.B.u;gl.useProgram(this.B.p);for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(0);gl.bindBuffer(gl.ARRAY_BUFFER,this.q);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    for(const k of['F','R','U','alto','bajo','astro'])gl.uniform3fv(u[k],c[k]);gl.uniform4fv(u.k,c.k);gl.uniform1f(u.noche,c.noche);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true)}
}
