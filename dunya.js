// Kurtboğan Santrali: bina, eşya, ışık. Ölçüler metre. +z ön (yol), -z arka bahçe
import * as THREE from 'three';
import {Paket,Torba} from './esya.js';import {getir,tekrar} from './getir.js';import {parcali} from './indir.js';import {PK} from './veri/paket.js';
const V3=THREE.Vector3;
// Işık değerleri: lambalar odaya göre açılıp kapanır. uL: salon, koridor, makine, dinlenme. uD: bahçe lambası, uS: gökyüzü
export const U={uL:{value:[0,1,2,3].map(()=>new V3())},uD:{value:new V3()},uS:{value:new V3(.02,.026,.036)}};
export const LAM=[{p:[-.6,2.55,2.9],r:[1.0,.78,.5],g:15},{p:[0,2.6,-3],r:[.95,.72,.42],g:8},{p:[-3.1,2.6,-3],r:[.62,.86,.8],g:13},{p:[2.9,2.4,-2.6],r:[1.0,.7,.42],g:10}];
const DIS={p:[1.1,2.7,-6.5],r:[1.0,.8,.5],g:22},DIS2={p:[3.15,2.6,6.55],g:22},SOKAK=[{p:[-3.2,4.5,10.2],g:150},{p:[-5.75,5,-16.9],g:130}];
export const SOKAKL=SOKAK;
// Köşe karartması: yüzeye yakın duvar, taban ve tavan ışığı keser
const kose=(ic,x,y,z,nx,ny,nz)=>{const O=ODA[ic];let a=1;const k=(d,n)=>{if(Math.abs(n)<.5&&d<.55)a*=.52+.48*Math.sqrt(Math.max(0,d)/.55)};k(x-O[0]-.07,nx);k(O[2]-.07-x,nx);k(z-O[1]-.07,nz);k(O[3]-.07-z,nz);k(y,ny);k(2.9-y,ny);return a};
const ODA=[[-4,0,4,6],[-1,-6,1,0],[-5,-6,-1,0],[1,-6,5,0]];
export const oda=(x,z)=>z>6||z<-6.05||Math.abs(x)>(z>0?4:5)?-1:z>0?0:x<-1?2:x>1?3:1;
export const KUT=[];   // çarpışma: x0,z0,x1,z1
const TIK=[];          // ışık kesen kutular: x0,y0,z0,x1,y1,z1
const engel=(x0,z0,x1,z1)=>KUT.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
export const golge=(ax,ay,az,bx,by,bz)=>{let a=0,b=1;const dx=bx-ax,dy=by-ay,dz=bz-az;for(const k of TIK){a=.003;b=.985;let v=true;for(let i=0;i<3;i++){const o=i===0?ax:i===1?ay:az,d=i===0?dx:i===1?dy:dz;if(Math.abs(d)<1e-6){if(o<k[i]||o>k[i+3]){v=false;break}}else{let p=(k[i]-o)/d,q=(k[i+3]-o)/d;if(p>q){const r=p;p=q;q=r}if(p>a)a=p;if(q<b)b=q;if(a>=b){v=false;break}}}if(v)return true}return false};
// Bir noktaya düşen ışık: [salon,koridor,makine,dinlenme,bahçe,gök]
export function isikAl(x,y,z,nx,ny,nz,o=[]){const ic=oda(x,z);
  const ka=ic>=0&&(nx||ny||nz)?kose(ic,x,y,z,nx,ny,nz):1;for(let i=0;i<5;i++){const L=i<4?LAM[i]:z>-1&&ic<0?DIS2:DIS;let v=0;if(i<4?(ic===i||ic===1||i===1&&ic>=0||ic<0&&z<-6&&i===1):ic<=1){const X=L.p[0]-x,Y=L.p[1]-y,Z=L.p[2]-z,d=Math.hypot(X,Y,Z)||.01,c=(X*nx+Y*ny+Z*nz)/d;if((c>-.15||!nx&&!ny&&!nz)&&d<14&&!golge(x+nx*.03,y+ny*.03,z+nz*.03,L.p[0],L.p[1],L.p[2]))v=L.g*(nx||ny||nz?Math.max(0,c*.87+.13):.55)/(1+d*d*.85);if(i<4&&ic===i)v+=L.g*(.05+.02*ny*-1)+L.g*.02}if(i===4&&ic<0)for(const Q of SOKAK){const X=Q.p[0]-x,Y=Q.p[1]-y,Z=Q.p[2]-z,d=Math.hypot(X,Y,Z)||.01,c=(X*nx+Y*ny+Z*nz)/d;if(d<17&&(c>-.15||!nx&&!ny&&!nz)&&!golge(x+nx*.03,y+ny*.03,z+nz*.03,...Q.p))v+=Q.g*(nx||ny||nz?Math.max(0,c*.87+.13):.55)/(1+d*d*.85)*Math.min(1,(17-d)/4)}o[i]=v*ka}
  if(ic<0)o[5]=1.35+.75*ny;else{const c=.22*nx+.42*ny+.88*nz;o[5]=(ic===0&&(c>-.1||!nx&&!ny&&!nz)&&!golge(x+nx*.03,y+ny*.03,z+nz*.03,x+.22*20,y+.42*20,z+.88*20))?Math.max(.1,c)*.9+.03:.02}return o}
const VC=`attribute vec4 is;attribute vec2 ds;varying vec3 vIs;uniform vec3 uL[4];uniform vec3 uD,uS;`,VB=`vIs=is.x*uL[0]+is.y*uL[1]+is.z*uL[2]+is.w*uL[3]+ds.x*uD+ds.y*uS;`;
const bag=(m,f)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VC).replace('#include <begin_vertex>','#include <begin_vertex>\n'+VB);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vIs;').replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\nirradiance+=vIs;');f?.(s)};return m};
const NM=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',THREE.ShaderChunk.normal_fragment_maps.replace(/mapN\.xy \*= normalScale;/,'mapN.xy*=normalScale;mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));')).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(roughness*texelRough(vNormalMapUv),.12,1.);').replace('void main() {','float texelRough(vec2 u){return texture2D(normalMap,u).b;}\nvoid main() {')};
const MT={},DOK={};
// Yüzey biriktirici
class Yuz{constructor(){this.p=[];this.n=[];this.u=[];this.i=[]}
  ekle(o,a,b,la,lb,n,olc,ad=.34){const A=Math.max(1,Math.round(la/ad)),B=Math.max(1,Math.round(lb/ad)),k=this.p.length/3;for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const s=la*i/A,t=lb*j/B,x=o[0]+a[0]*s+b[0]*t,y=o[1]+a[1]*s+b[1]*t,z=o[2]+a[2]*s+b[2]*t;this.p.push(x,y,z);this.n.push(...n);this.u.push(...(Math.abs(n[1])>.5?[x/olc,z/olc]:Math.abs(n[0])>.5?[z/olc,y/olc]:[x/olc,y/olc]))}
    const cr=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=cr[0]*n[0]+cr[1]*n[1]+cr[2]*n[2]>0;for(let j=0;j<B;j++)for(let i=0;i<A;i++){const q=k+j*(A+1)+i,r=q+A+1;d?this.i.push(q,q+1,r+1,q,r+1,r):this.i.push(q,r+1,q+1,q,r,r+1)}}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return pisir(g)}}
export function pisir(g,ofs){const P=g.attributes.position,N=g.attributes.normal,n=P.count,a=new Float32Array(n*4),b=new Float32Array(n*2),o=[],M=new Map();for(let i=0;i<n;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(ofs){x+=ofs[0];y+=ofs[1];z+=ofs[2]}const nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),k=g.kaba?`${x*12|0},${y*12|0},${z*12|0},${Math.round(nx*2)},${Math.round(ny*2)},${Math.round(nz*2)}`:null;let v=k&&M.get(k);if(!v){v=isikAl(x,Math.max(.02,y),z,nx,ny,nz,[]);if(k)M.set(k,v)}a.set(v.slice(0,4),i*4);b[i*2]=v[4];b[i*2+1]=v[5]}g.setAttribute('is',new THREE.BufferAttribute(a,4));g.setAttribute('ds',new THREE.BufferAttribute(b,2));return g}
const YZ={},yz=ad=>YZ[ad]||(YZ[ad]=new Yuz());
// Duvar: eks x ya da z boyunca, açıklıklar [a,b,y0,y1]; iki yüz iki doku
function duvar(eks,sab,a,b,H,k1,k2,ac=[],T=.14){const par=[];let s=a;for(const o of[...ac].sort((p,q)=>p[0]-q[0])){if(o[0]>s)par.push([s,o[0],0,H]);if(o[2]>0)par.push([o[0],o[1],0,o[2]]);if(o[3]<H)par.push([o[0],o[1],o[3],H]);s=o[1]}if(s<b)par.push([s,b,0,H]);
  for(const[p,q,y0,y1]of par){const D=(k,yon)=>{if(!k)return;const d=sab+yon*T/2;eks==='x'?yz(k).ekle([p,y0,d],[1,0,0],[0,1,0],q-p,y1-y0,[0,0,yon],DOK[k].b):yz(k).ekle([d,y0,p],[0,0,1],[0,1,0],q-p,y1-y0,[yon,0,0],DOK[k].b)};D(k1,1);D(k2,-1);TIK.push(eks==='x'?[p,y0,sab-T/2+.01,q,y1,sab+T/2-.01]:[sab-T/2+.01,y0,p,sab+T/2-.01,y1,q]);if(y0<1)eks==='x'?engel(p,sab-T/2,q,sab+T/2):engel(sab-T/2,p,sab+T/2,q)}}
const lin=v=>{v/=255;return 255*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)};
export function geoT(t,pis=true){const n=t.n,g=new THREE.BufferGeometry(),C=new Uint8Array(n*4),O=new Uint8Array(n*4);for(let i=0;i<n;i++){for(let k=0;k<3;k++)C[i*4+k]=lin(t.C[i*4+k]);C[i*4+3]=t.C[i*4+3];O[i*4]=t.R[i*2];O[i*4+1]=t.R[i*2+1]}g.setAttribute('position',new THREE.Float32BufferAttribute(t.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(t.N,3));g.setAttribute('boya',new THREE.BufferAttribute(C,4,true));g.setAttribute('ozk',new THREE.BufferAttribute(O,4,true));g.setAttribute('au',new THREE.BufferAttribute(new Uint16Array(t.U),2,true));g.setIndex(t.I);if(pis){g.kaba=1;pisir(g,pis.length?pis:null)}return g}
function esyaMat(atlas){return bag(new THREE.MeshStandardMaterial({roughness:1}),s=>{s.uniforms.uAt={value:atlas};s.uniforms.uGuc=uGuc;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 boya,ozk;attribute vec2 au;varying vec4 vB,vO;varying vec2 vAu;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=boya;vO=ozk;vAu=au;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uAt;uniform float uGuc;varying vec4 vB,vO;varying vec2 vAu;').replace('#include <map_fragment>','diffuseColor.rgb*=vB.rgb*texture2D(uAt,vAu).rgb;').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vO.x,.1,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vO.y*.6;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vB.a*2.*uGuc;')})}
export const uGuc={value:1};
let pk;
export const T0=()=>new Torba();
export const mesh=(t,pis=true,golgeli=true)=>{const m=new THREE.Mesh(geoT(t,pis),MT.esya);m.castShadow=m.receiveShadow=golgeli;return m};
export async function hazirla(il){
  const[ej,eb,dj,at,rk,yy]=await Promise.all([getir('./veri/esya.json'),parcali(...PK,il),getir('./veri/doku.json'),...['atlas','renk','yuzey'].map(a=>tekrar(()=>new THREE.TextureLoader().loadAsync(`./veri/${a}.jpg`)))]);
  pk=new Paket(ej,eb);at.colorSpace=THREE.SRGBColorSpace;at.flipY=false;at.anisotropy=4;MT.esya=esyaMat(at);
  const kes=(im,i,s)=>{const c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(im,0,i*512,512,512,0,0,512,512);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(s)t.colorSpace=THREE.SRGBColorSpace;return t};
  const TON={kagit:0x8d9a78,siva:0xa9a08c,tavan:0xa8a294,beton:0xb4b2ac,koyuahsap:0xb9b49c,cim:0x59604a,tugla:0x8d827c,fayans:0xa3b0a2,hali:0x9a6a5a};
  dj.forEach((d,i)=>{DOK[d.ad]=d;MT[d.ad]=bag(new THREE.MeshStandardMaterial({map:kes(rk.image,i,1),normalMap:kes(yy.image,i,0),color:TON[d.ad]||0xffffff}),NM)})}
export const kapilar={};
// İki nokta arası boru
function boru(t,p,q,r,ren,ro=.7,k=6){const Y=new V3(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),X=new V3(Math.abs(Y.y)>.8?1:0,Math.abs(Y.y)>.8?0:1,0),Z=new V3().crossVectors(X,Y).normalize();X.crossVectors(Y,Z);const b=t.n;for(let i=0;i<=k;i++){const a=i/k*Math.PI*2,c=Math.cos(a),d=Math.sin(a),n=[X.x*c+Z.x*d,X.y*c+Z.y*d,X.z*c+Z.z*d];for(const m of[p,q]){t.P.push(m[0]+n[0]*r,m[1]+n[1]*r,m[2]+n[2]*r);t.N.push(...n);t.renk(ren,ro,0,0);t.J.push(0,0,0)}}for(let i=0;i<k;i++){const a=b+i*2;t.I.push(a,a+1,a+3,a,a+3,a+2)}t.n+=(k+1)*2}
export function kur(sahne){
  const H=2.9,z=yz;
  // Dış kabuk
  duvar('x',6,-4,4,H,'tugla','kagit',[[-3.3,-.3,1,2.25],[1.72,2.68,0,2.12]],.2);duvar('z',-4,0,6,H,'kagit','tugla',[],.2);duvar('z',4,0,6,H,'tugla','kagit',[],.2);
  duvar('x',0,-4,4,H,'kagit','siva',[[-.7,.7,0,2.3]]);duvar('x',0,-5,-4,H,'tugla','siva');duvar('x',0,4,5,H,'tugla','siva');
  duvar('z',-1,-6,0,H,'siva','beton',[[-3.5,-2.5,0,2.12]]);duvar('z',1,-6,0,H,'fayans','siva',[[-3.5,-2.5,0,2.12]]);
  duvar('x',-6,-5,5,H,'beton','tugla',[[-.5,.5,0,2.12]],.2);duvar('z',-5,-6,0,H,'beton','tugla',[],.2);duvar('z',5,-6,0,H,'tugla','fayans',[],.2);
  const yer=(k,x0,z0,x1,z1,y,n)=>z(k).ekle([x0,y,z0],[1,0,0],[0,0,1],x1-x0,z1-z0,[0,n,0],DOK[k].b);
  yer('koyuahsap',-4,0,4,6,0,1);yer('beton',-5,-6,-1,0,.001,1);yer('koyuahsap',-1,-6,1,0,.001,1);yer('fayans',1,-6,5,0,.001,1);yer('tavan',-4,0,4,6,H,-1);yer('tavan',-5,-6,5,0,H,-1);yer('cati',-5.6,-6.6,5.6,6.6,H+.12,-1);
  TIK.push([-5.6,H,-6.6,5.6,H+.1,6.6]);
  { // Kırma çatı
    const e=H+.12,m=H+1.7,Y=yz('cati'),u=(a,b,la,lb,o)=>{const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...n)*(n[1]<0?-1:1);Y.ekle(o,a,b,la,lb,n.map(v=>v/l),DOK.cati.b,.9)};const L=Math.hypot(5.6,m-e);u([0,0,1],[5.6/L,(m-e)/L,0],13.2,L,[-5.6,e,-6.6]);u([0,0,1],[-5.6/L,(m-e)/L,0],13.2,L,[5.6,e,-6.6])}

  z('cim').ekle([-26,-.06,-34],[1,0,0],[0,0,1],52,60,[0,1,0],DOK.cim.b,1);z('kaldirim').ekle([-2.2,-.045,-9],[1,0,0],[0,0,1],4.4,3,[0,1,0],DOK.kaldirim.b,.5);z('kaldirim').ekle([.8,-.045,6],[1,0,0],[0,0,1],2.8,4.7,[0,1,0],DOK.kaldirim.b,.5);z('asfalt').ekle([-26,-.04,10.7],[1,0,0],[0,0,1],52,6,[0,1,0],DOK.asfalt.b,1);
  // Eşya
  const t=new Torba(),M=(ad,x,zz,r=0,{y=0,s=1,c=1,g=.0,rk=null}={})=>{const e=pk.en(ad);t.model(pk,ad,x,y,zz,r,s,0,rk);const k=Math.abs(Math.sin(r))>.7,w=(k?e[2]:e[0])*s/2,d=(k?e[0]:e[2])*s/2;if(c)engel(x-w+.03,zz-d+.03,x+w-.03,zz+d-.03);if(g)TIK.push([x-w,y+.02,zz-d,x+w,y+e[1]*s-.03,zz+d])};
  const P=Math.PI,AH=[104,72,48],KOYU=[42,38,36],PIR=[150,112,52],DEM=[70,74,76];
  t.model(pk,'masac',-2.1,0,5.32,P);t.model(pk,'masac',-.72,0,5.32,P);engel(-2.8,4.97,0,5.9);TIK.push([-2.78,.68,4.99,-.04,.73,5.66]);
  t.model(pk,'monitor',-1.95,.75,5.42,P);t.model(pk,'klavye',-1.95,.75,5.1,P);t.model(pk,'masalamba',-2.62,.75,5.4,2.4);t.model(pk,'kasa_pc',-2.55,0,5.35,P);t.model(pk,'hoparlor',-1.45,.75,5.45,P);t.model(pk,'kahve',-.2,.75,5.4,P);
  // Masa telefonu (kendi modelimiz)
  t.kutu(-.85,.79,5.25,.24,.07,.2,[30,28,30],{ro:.3,pah:.02});t.kutu(-.85,.85,5.29,.2,.05,.08,[30,28,30],{ro:.3,pah:.02});t.silindir(-.85,.835,5.2,.062,.02,[196,188,168],{ro:.4,k:20});for(let i=0;i<10;i++){const a=i/12*P*2;t.silindir(-.85+Math.cos(a)*.044,.847,5.2+Math.sin(a)*.044,.009,.004,[20,18,18],{k:8})}t.kutu(-.85,.905,5.29,.25,.035,.045,[36,33,36],{ro:.3,pah:.015});for(const s of[-1,1])t.silindir(-.85+s*.105,.895,5.29,.033,.05,[36,33,36],{ro:.3});
  // Kepenk düğmesi
  t.kutu(-1.15,.77,5.12,.13,.05,.13,[60,60,58],{ro:.5,pah:.012});t.silindir(-1.15,.81,5.12,.042,.035,[178,26,18],{ro:.3,em:.25,k:18});
  // Eski santral tablosu: fişler, kordonlar, lambalar
  t.kutu(-3.62,.45,2.6,.5,.9,3.2,AH,{ro:.55,pah:.02});t.kutu(-3.74,1.5,2.6,.26,1.25,3.2,AH,{ro:.55,pah:.02});t.kutu(-3.605,1.52,2.6,.02,1.08,3,[26,24,24],{ro:.6});t.kutu(-3.44,.92,2.6,.3,.04,3.2,[90,62,40],{ro:.45});engel(-4,1,-3.36,4.2);TIK.push([-3.86,0,1.02,-3.62,2.1,4.18],[-3.86,0,1.02,-3.4,.86,4.18]);
  for(let s=0;s<3;s++)for(let r=0;r<7;r++)for(let k=0;k<11;k++){const Z=1.2+s*1.0+k*.082,Y=1.12+r*.125;t.silindir(-3.59,Y,Z,.016,.014,PIR,{eks:0,k:8,me:.7,ro:.35});if((s*77+r*11+k*7)%9===0)t.silindir(-3.588,Y+.045,Z,.011,.014,[240,150,60],{eks:0,k:6,em:.9})}
  const kordon=(z0,y1,z1,rn)=>{let p=null;for(let i=0;i<=14;i++){const u=i/14,x=-3.42-.17*u+.24*Math.sin(u*P),y=.94+(y1-.94)*u-.12*Math.sin(u*P),Z=z0+(z1-z0)*u;const w=[x,y,Z];if(p)boru(t,p,w,.012,rn);p=w}};
  [[1.3,1.5,1.7],[1.7,1.25,1.36],[2.2,1.75,2.9],[2.6,1.37,2.35],[3.1,1.62,3.6],[3.6,1.12,3.2]].forEach((a,i)=>kordon(...a,[[120,34,26],[36,34,32],[150,120,60]][i%3]));
  for(let i=0;i<14;i++)t.silindir(-3.4,.97,1.25+i*.2,.014,.09,PIR,{me:.8,ro:.3,k:8});
  M('dosyadolap',3.62,4.9,-P/2,{g:1});M('dosyadolap',3.62,4.38,-P/2,{g:1});M('anahtardolap',3.62,4.6,-P/2,{y:1.32,c:0});M('radyator',1.0,5.78,P,{});M('askilik',3.6,5.55);M('koltuk',3.3,1.2,-P/2+.3,{g:1});M('sehpa',2.6,.55,0);M('evbitki',3.6,.4);t.model(pk,'hali',.3,.005,2.9,P/2);t.silindir(.9,2.05,5.87,.27,.05,[40,34,30],{eks:2,ro:.4,k:32});t.silindir(.9,2.05,5.845,.235,.012,[206,198,176],{eks:2,ro:.5,k:32});for(let i=0;i<12;i++){const a=i/12*P*2,u=i%3?.03:.05;boru(t,[.9+Math.sin(a)*.215,2.05+Math.cos(a)*.215,5.836],[.9+Math.sin(a)*(.215-u),2.05+Math.cos(a)*(.215-u),5.836],i%3?.004:.007,[24,20,18])}t.model(pk,'panel',-2.3,1.45,.1,0);t.model(pk,'resim3',3.86,1.4,2.9,-P/2);t.model(pk,'eskitel',-2.35,.05,.35);M('sehpa',-2.2,.45);
  // Lambalar
  const lam=(x,y,z,r)=>{t.silindir(x,(H+y)/2+.12,z,.008,H-y-.2,[20,20,20]);t.silindir(x,y+.1,z,.2,.14,[52,66,58],{r2:.05,ro:.45,k:20});t.silindir(x,y+.025,z,.055,.06,r,{em:1,k:12})};lam(-.6,2.35,2.9,[255,214,150]);t.kutu(0,2.86,-3,.16,.06,.9,[250,205,140],{em:.9});t.kutu(-3.1,2.86,-3,.16,.06,1.2,[190,235,225],{em:.9});lam(2.9,2.25,-2.6,[255,200,130]);t.kutu(1.1,2.62,-6.22,.22,.18,.22,[255,220,160],{em:.8});t.kutu(3.15,2.55,6.22,.22,.18,.22,[255,220,160],{em:.8});
  // Makine odası
  for(const zz of[-.75,-1.65,-4.6])M('sunucu',-4.45,zz,P/2,{g:1});for(const x of[-1.55])M('sunucu',x,-1.0,-P/2,{g:1});M('sunucu',-1.55,-1.75,-P/2,{g:1});t.model(pk,'sigorta',-4.74,1.05,-3,P/2);for(let i=0;i<5;i++)t.kutu(-4.86,2.3+i*.05,-3,.05,.03,5.6,[28+i*9,26,24],{ro:.8});t.kutu(-3.4,2.55,-3,.06,.05,5.8,DEM);
  t.kutu(-2.9,1.35,-5.84,.8,1.1,.12,[86,92,88],{ro:.5,pah:.02});t.kutu(-2.9,2.02,-5.8,.62,.16,.05,[186,150,40],{ro:.6});for(const s of[-1,1])t.kutu(-2.9+s*.17,1.35,-5.76,.05,.62,.06,PIR,{me:.7,ro:.35});M('palet',-2,-5.3,0,{c:0});M('cop',-4.3,-5.4,P/2);
  // Dinlenme
  M('tekyatak',4.35,-1.2,0,{g:0});M('komodin',3.5,-.35);t.model(pk,'abajur',3.5,.53,-.35);M('gardrop',4.62,-3.4,-P/2);M('lavabo',4.6,-5.2,-P/2);M('sehpa',2.1,-.45);M('tuptv',1.45,-5.4,P/2);M('susebili',2.5,-5.72);M('koltuk',2.6,-4.3,P*.9);t.model(pk,'resim6',4.88,1.5,-2.2,-P/2);
  // Arka bahçe
  const CT=[[-12,-24],[12,-24]];for(let i=0;i<=16;i++){const x=-12+i*1.5;t.kutu(x,.75,-24,.09,1.7,.09,[66,56,46],{ro:.95})}for(let i=0;i<=12;i++){const Z=-24+i*1.5;for(const x of[-12,12])t.kutu(x,.75,Z,.09,1.7,.09,[66,56,46],{ro:.95})}for(const y of[.35,.8,1.25,1.5]){t.kutu(0,y,-24,24,.012,.012,[96,90,84],{ro:.6});for(const x of[-12,12])t.kutu(x,y,-15,.012,.012,18,[96,90,84],{ro:.6})}
  engel(-12.4,-24.6,12.4,-23.8);engel(-12.6,-24.6,-11.8,10.6);engel(11.8,-24.6,12.6,10.6);engel(-12.4,10.1,12.4,10.7);
  // Yan ve ön çit, ön bahçe
  const CR=[66,56,46],TL=[96,90,84];for(let i=0;i<=10;i++){const Z=-4.5+i*1.5;if(Z<=10.3)for(const x of[-12,12])t.kutu(x,.75,Z,.09,1.7,.09,CR,{ro:.95})}for(let i=0;i<=16;i++){const x=-12+i*1.5;if(x<1||x>3.4)t.kutu(x,.75,10.3,.09,1.7,.09,CR,{ro:.95})}for(const y of[.35,.8,1.25,1.5]){for(const x of[-12,12])t.kutu(x,y,2.15,.012,.012,16.3,TL,{ro:.6});t.kutu(-5.6,y,10.3,12.8,.012,.012,TL,{ro:.6});t.kutu(7.75,y,10.3,8.5,.012,.012,TL,{ro:.6})}
  for(const x of[.85,3.55])t.kutu(x,.85,10.3,.16,1.9,.16,CR,{ro:.95});for(let i=0;i<9;i++)t.kutu(1.08+i*.28,.72,10.3,.1,1.3+.06*(i%2),.03,[82,70,56],{ro:.95});for(const y of[.4,1.1])t.kutu(2.2,y,10.33,2.6,.09,.03,[74,62,50],{ro:.95});
  t.kutu(4.05,.6,9.9,.09,1.3,.09,CR,{ro:.95});t.kutu(4.05,1.36,9.86,.34,.3,.44,[120,40,32],{ro:.5,pah:.03});engel(3.9,9.75,4.2,10.1);
  M('cop',1.15,6.45,0);for(const[x,Z,s]of[[-3.4,6.75,.8],[-.2,6.7,.7],[-10.8,2,1.1],[10.9,3.5,1.2],[8.4,9.2,1],[-7.6,-3,1]])M('cali',x,Z,x*2,{s,c:0,rk:[.36,.52,.3]});for(const[x,Z]of[[6.5,1.2],[6.5,1.75]])t.silindir(x,.1,Z,.13,1.9,[84,66,50],{eks:2,ro:.95});engel(6.2,.2,6.9,2.8);engel(-11.4,7.25,-7,9.2);
  t.silindir(-6.6,4.4,-17.4,.13,9,[70,58,46],{ro:.95,r2:.1,k:14});for(const y of[7.6,8.3])t.kutu(-6.6,y,-17.4,1.9,.1,.1,[70,58,46],{ro:.95});for(const y of[7.7,8.4])for(const x of[-.85,-.4,.4,.85])t.silindir(-6.6+x,y,-17.4,.05,.12,[150,168,160],{ro:.2});engel(-6.8,-17.6,-6.4,-17.2);
  for(const x of[-.85,-.4,.4,.85]){let p=null;for(let i=0;i<=12;i++){const u=i/12,w=[(-6.6+x)*(1-u)+(-2+x*.3)*u,8.45*(1-u)+2.75*u-1.3*Math.sin(u*P),-17.4+11.3*u];if(p)boru(t,p,w,.012,[14,14,15],.9,5);p=w}}
  t.kutu(-6.6,1.25,-17.14,.55,.75,.22,[92,104,98],{ro:.5,pah:.02});t.kutu(-6.6,1.25,-17.02,.47,.66,.02,[70,80,76],{ro:.5});t.silindir(-6.42,1.72,-17.06,.022,.04,[255,70,50],{em:.0,k:8});
  M('copkonteyner',3.4,-7.4,0);M('cop',-3.4,-6.9,0);for(const[x,Z,s]of[[-9.5,-10,1],[8.6,-21.5,1.1],[2.2,-22.4,.9],[-10.4,-21.6,1.1],[10.4,-11,1]])M('cali',x,Z,x,{s,c:0,rk:[.36,.52,.3]});for(let i=0;i<5;i++)t.silindir(8+i%3*.0,.12+(i>2?.22:0),-13+(i%3)*.27,.12,2.4,[84,66,50],{eks:0,ro:.95});engel(6.8,-13.3,9.2,-12.2);
  for(const Z of[-6.55,6.55]){t.kutu(0,2.98,Z,11.3,.2,.08,[70,58,48],{ro:.9});for(let i=0;i<14;i++){const h=1.55*(1-i/14);t.kutu(0,3.08+(i+.5)*.113,Z*.985,11.2*(1-(i+1)/14)+.02,.113,.05,[88,74,60].map(v=>v*(.85+.2*(i%2))),{ro:.95})}}for(const x of[-5.62,5.62])t.kutu(x,2.98,0,.08,.2,13.2,[70,58,48],{ro:.9});
  // Direğin kolu
  t.kutu(-6.6,.62,-17.1,.5,.42,.16,[60,64,60],{ro:.5,pah:.02});
  // Ağaçlar ve ön yol
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<30;i++){const a=i/30*P*2,R=17+r()*7,x=Math.cos(a)*R,Z=-9+Math.sin(a)*R*1.05;if(Z>9&&Z<18)continue;if(Math.abs(x)<13.6&&Z>-25.5&&Z<9)continue;t.model(pk,i%3?'agac':'agac2',x,-.1,Z,r()*6,.9+r()*.6,0,[.42,.46,.44])}
  // Yolun karşısı: camdan görünen ağaçlar, çalılar, uzakta köy ışıkları
  [[-11,18.4,1],[-7.2,19.6,1.25],[-4.4,18,.95],[-.6,19.8,1.2],[2.6,18.3,1],[6.4,19.4,1.2],[10.5,18.2,1.05]].forEach(([x,Z,q],i)=>t.model(pk,i%3===1?'agac2':'agac',x,-.1,Z,i*1.7,q,0,[.55,.62,.5]));for(let i=0;i<9;i++)t.model(pk,'cali',-9.5+i*2.3,-.05,17+.5*(i%2),i*2.1,.75+.2*(i%3),0,[.36,.52,.3]);
  for(let i=0;i<22;i++)t.kutu(-34+i*3.1+1.3*Math.sin(i*7),3.2+1.6*Math.sin(i*1.9)+.7*(i%3),56,.2,.2,.05,i%4?[255,196,110]:[255,232,190],{em:.8});
  for(const[x,Z,y]of[[-3.2,10.2,4.5],[-5.75,-16.9,5]]){t.kutu(x,y+.12,Z,.34,.14,.42,[46,50,52],{ro:.5,me:.5,pah:.03});t.kutu(x,y+.035,Z,.24,.05,.3,[255,216,150],{em:1})}boru(t,[-3.2,-.05,10.95],[-3.2,4.75,10.95],.06,[52,56,58],.5,10);boru(t,[-3.2,4.75,10.95],[-3.2,4.65,10.25],.035,[52,56,58],.5,8);boru(t,[-6.6,5.25,-17.35],[-5.8,5.15,-16.95],.035,[52,56,58],.5,8);engel(-3.3,10.7,-3.1,11.1);t.model(pk,'oto3',-9.2,-.02,8.2,1.4,1,0,[.6,.6,.6]);
  const em=mesh(t);sahne.add(em);
  const cg=new Torba();for(const[ad,x,Z,q]of[['oto3',-9.2,8.2,1.4]])cg.model(pk,ad,x,-.02,Z,q,1,1);
  for(const k in YZ){const m=new THREE.Mesh(YZ[k].geo(),MT[k]);m.receiveShadow=true;m.castShadow=true;sahne.add(m)}
  // Pencere: çerçeve, cam, buğu
  const c=new Torba();for(const x of[-3.3,-1.8,-.3])c.kutu(x,1.625,6,.07,1.3,.14,[64,58,50]);for(const y of[1,2.25])c.kutu(-1.8,y,6,3.05,.07,.16,[64,58,50]);for(const x of[1.7,2.7])c.kutu(x,1.06,6,.07,2.12,.24,AH);c.kutu(2.2,2.14,6,1.07,.07,.24,AH);for(const x of[-.52,.52])c.kutu(x,1.06,-6,.07,2.12,.24,AH);c.kutu(0,2.14,-6,1.1,.07,.24,AH);for(const X of[-1,1])for(const Z of[-3.52,-2.48])c.kutu(X,1.06,Z,.18,2.12,.06,AH);for(const x of[-.72,.72])c.kutu(x,1.15,0,.06,2.3,.18,AH);sahne.add(mesh(c));
  const cam=new THREE.Mesh(new THREE.PlaneGeometry(3,1.25),new THREE.MeshStandardMaterial({color:0x0c1216,transparent:true,opacity:.07,roughness:.08,metalness:.1,side:2,depthWrite:false}));cam.position.set(-1.8,1.625,6);sahne.add(cam);
  // Kepenk
  const kp=new Torba();for(let i=0;i<13;i++)kp.kutu(0,-i*.1-.05,0,3,.092,.03,[98,102,100],{ro:.5,me:.4});const kep=mesh(kp,[-1.8,2.25,5.86]);kep.position.set(-1.8,2.25,5.86);kep.scale.y=.02;kep.visible=false;sahne.add(kep);kapilar.kepenk=kep;
  // Kapılar: menteşe solda
  const kapi=(x,Z,w,ren,del)=>{const g=new THREE.Group(),q=new Torba();q.kutu(w/2,1.05,0,w,2.08,.05,ren,{ro:.6,pah:.01});for(const y of[.55,1.5])for(const s of[-1,1])q.kutu(w/2,y,s*.026,w*.66,.62,.014,ren.map(v=>v*.8),{ro:.6,pah:.01});for(const s of[-1,1]){q.silindir(w-.09,1.02,s*.06,.022,.07,PIR,{eks:2,me:.8,ro:.3});q.kutu(w-.13,1.02,s*.09,.12,.022,.02,PIR,{me:.8,ro:.3});q.kutu(w-.09,1.18,s*.032,.05,.09,.02,PIR,{me:.8,ro:.3})}if(del)for(const s of[-1,1])q.silindir(w/2,1.56,s*.036,.02,.02,PIR,{eks:2,me:.8,ro:.3});g.add(mesh(q,[x,0,Z]));g.position.set(x,0,Z);sahne.add(g);return g};
  kapilar.on=kapi(1.75,6,.92,[78,44,34],1);kapilar.arka=kapi(-.46,-6,.92,[58,70,66]);
  const sr=new Torba();sr.kutu(0,0,0,.2,.045,.03,PIR,{me:.8,ro:.3});kapilar.onS=mesh(sr,[2.5,1.32,5.93]);kapilar.arkaS=mesh(sr,[.3,1.32,-5.93]);sahne.add(kapilar.onS,kapilar.arkaS);
  // Ana kol
  const kl=new Torba();kl.kutu(0,.2,0,.05,.42,.05,DEM,{me:.6,ro:.4});kl.silindir(0,.42,0,.035,.44,[150,30,22],{eks:0,ro:.4,k:14});const kol=mesh(kl,[-2.9,1.35,-5.7]);kol.position.set(-2.9,1.35,-5.72);kol.rotation.x=.5;sahne.add(kol);kapilar.kol=kol;{const q=new Torba();q.kutu(0,.16,0,.045,.34,.045,DEM,{me:.6,ro:.4});q.silindir(0,.34,0,.032,.34,[170,34,22],{eks:0,ro:.4,k:14});const m=mesh(q,[-6.6,.62,-17]);m.position.set(-6.6,.6,-16.98);m.rotation.x=.5;sahne.add(m);kapilar.kol2=m}
  {const q=new Torba();q.kutu(0,.17,0,.52,.34,.38,[168,126,78],{ro:.9,pah:.01});q.kutu(0,.17,0,.07,.345,.385,[214,196,150],{ro:.6});q.kutu(.13,.345,.05,.16,.004,.11,[230,226,214],{ro:.8});const m=mesh(q,[3.2,0,9.4]);m.position.set(3.2,-.03,9.4);m.rotation.y=.3;m.visible=false;sahne.add(m);kapilar.koli=m}
  for(const[ad,l,w]of[['akrep',.12,.012],['yelkovan',.18,.008]]){const q=new Torba();q.kutu(0,l/2-.015,0,w,l+.03,.006,[24,20,18]);const m=mesh(q,[.9,2.05,5.83],false);m.position.set(.9,2.05,ad==='akrep'?5.83:5.824);sahne.add(m);kapilar[ad]=m}
  // Ekran ışığı ve monitör yüzü
  const ek=new THREE.Mesh(new THREE.PlaneGeometry(.49,.285),new THREE.MeshBasicMaterial({color:0x4d86a8}));ek.position.set(-1.95,1.225,5.225);ek.rotation.y=P;sahne.add(ek);kapilar.ekran=ek;
  // Yağmur: oyuncunun çevresinde döner, evin içine düşmez
  const N=1100,rp=new Float32Array(N*6);for(let i=0;i<N;i++)rp.set([Math.random()*20,Math.random()*8,Math.random()*20],i*6);const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));const ra=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x8fa3b5,transparent:true,opacity:.17,depthWrite:false}));ra.frustumCulled=false;sahne.add(ra);kapilar.yagmur=ra;ra.ham=Float32Array.from(rp);
  return{pk}}
const mod20=v=>((v%20)+20)%20;
export function yagmur(dt,px,pz){const R=kapilar.yagmur;if(!R.visible)return;const h=R.ham,a=R.geometry.attributes.position,p=a.array;for(let i=0;i<p.length;i+=6){h[i+1]-=dt*11;if(h[i+1]<0)h[i+1]+=8;const x=px-10+mod20(h[i]-px+10),z=pz-10+mod20(h[i+2]-pz+10),y=Math.abs(x)<5.7&&Math.abs(z)<6.7?-9:h[i+1];p[i]=x;p[i+1]=y;p[i+2]=z;p[i+3]=x+.03;p[i+4]=y+.32;p[i+5]=z}a.needsUpdate=true}
