// Yol bulma ve çarpışma. Bütün canavarlar buradan yürür: duvardan ya da kilitli kapıdan geçemezler
import {KUT,golge} from './dunya.js';
const C=.2,X0=-12,Z0=-24,W=121,H=172,N=W*H,PAY=.42,hyp=Math.hypot;
// Kapılar: ad, orta, duvar aralığı. acik: menteşe açısı, kilit: kilitli mi (main.js günceller)
export const KAPI={on:{x:2.2,z:6,a:1.72,b:2.68,acik:0,kilit:true},arka:{x:0,z:-6,a:-.5,b:.5,acik:0,kilit:true}};
const kapali=k=>k.acik<1.1;
let G;
export function kur(){G=new Uint8Array(N);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=X0+i*C,z=Z0+j*C;for(const k of KUT)if(x>k[0]-PAY&&x<k[2]+PAY&&z>k[1]-PAY&&z<k[3]+PAY){G[j*W+i]=1;break}if(!G[j*W+i])for(const[n,k]of[[2,KAPI.on],[3,KAPI.arka]])if(Math.abs(z-k.z)<.5&&x>k.a&&x<k.b)G[j*W+i]=n}}
// Daire biçimli gövdeyi duvarlara sürterek kaydırır; oyuncu da canavar da bunu kullanır
export function kay(p,dx,dz,r){for(const[a,b]of[[dx,0],[0,dz]]){if(!a&&!b)continue;const x=p.x+a,z=p.z+b;let ok=true;for(const k of KUT)if(x+r>k[0]&&x-r<k[2]&&z+r>k[1]&&z-r<k[3]){if(p.x+r>k[0]&&p.x-r<k[2]&&p.z+r>k[1]&&p.z-r<k[3]&&!(x>k[0]&&x<k[2]&&z>k[1]&&z<k[3])&&(a?a*(p.x-(k[0]+k[2])/2):b*(p.z-(k[1]+k[3])/2))>0)continue;ok=false;break}
  if(ok)for(const n in KAPI){const k=KAPI[n];if(kapali(k)&&x+r>k.a&&x-r<k.b&&Math.abs(z-k.z)<r+.05&&Math.abs(z-k.z)<=Math.abs(p.z-k.z)){ok=false;break}}
  if(ok){p.x=x;p.z=z}}}
// İki nokta arasında duvar ya da kapalı kapı var mı
export function arada(ax,az,bx,bz,ya=1.4,yb=ya){if(golge(ax,ya,az,bx,yb,bz))return true;for(const n in KAPI){const k=KAPI[n];if(kapali(k)&&(az-k.z)*(bz-k.z)<0){const u=(k.z-az)/(bz-az),x=ax+(bx-ax)*u;if(x>k.a&&x<k.b)return true}}return false}
const g=new Float32Array(N),dam=new Uint32Array(N),kap=new Uint32Array(N),ana=new Int32Array(N);let no=0;
const yig=[];const it=(f,i)=>{let n=yig.length;yig.push([f,i]);while(n){const a=(n-1)>>1;if(yig[a][0]<=f)break;yig[n]=yig[a];n=a}yig[n]=[f,i]};
const al=()=>{const u=yig[0],s=yig.pop(),L=yig.length;if(L){let n=0;for(;;){let c=n*2+1;if(c>=L)break;if(c+1<L&&yig[c+1][0]<yig[c][0])c++;if(yig[c][0]>=s[0])break;yig[n]=yig[c];n=c}yig[n]=s}return u};
const bos=(i,kl)=>{const v=G[i];return v===0||v===2&&!kl.on||v===3&&!kl.arka};
const yakin=(x,z,kl)=>{const a=Math.round((x-X0)/C),b=Math.round((z-Z0)/C);let en=-1,ed=1e9;for(let r=0;r<6;r++){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const q=a+i,w=b+j;if(q<0||w<0||q>=W||w>=H)continue;const k=w*W+q;if(!bos(k,kl))continue;const X=X0+q*C,Z=Z0+w*C;const d=hyp(X-x,Z-z);if(d<ed&&(r<1||!golge(x,.4,z,X,.4,Z))){ed=d;en=k}}if(en>=0)return en}return en};
const acikHat=(a,b,kl)=>{const ax=a%W,az=a/W|0,bx=b%W,bz=b/W|0,n=Math.ceil(hyp(bx-ax,bz-az)*3);for(let i=1;i<n;i++){const u=i/n;if(!bos(Math.round(az+(bz-az)*u)*W+Math.round(ax+(bx-ax)*u),kl))return false}return true};
// {L:[[x,z]...], ulas}: ulaşılamazsa hedefe en yakın noktaya kadar
export function bul(x,z,X,Z,kl){const s=yakin(x,z,kl),e=yakin(X,Z,kl);if(s<0)return{L:[],ulas:false};no++;yig.length=0;g[s]=0;dam[s]=no;ana[s]=-1;const ex=e<0?Math.round((X-X0)/C):e%W,ez=e<0?Math.round((Z-Z0)/C):e/W|0,h=i=>{const a=Math.abs(i%W-ex),b=Math.abs((i/W|0)-ez);return a>b?a+.414*b:b+.414*a};it(h(s),s);let en=s,eh=h(s),bit=false;
  while(yig.length){const[,i]=al();if(kap[i]===no)continue;kap[i]=no;if(i===e){en=i;bit=true;break}const q=h(i);if(q<eh){eh=q;en=i}const a=i%W,b=i/W|0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const A=a+di,B=b+dj;if(A<0||B<0||A>=W||B>=H)continue;const j=B*W+A;if(!bos(j,kl)||di&&dj&&(!bos(b*W+A,kl)||!bos(B*W+a,kl)))continue;const c=g[i]+(di&&dj?1.414:1);if(dam[j]!==no||c<g[j]){dam[j]=no;g[j]=c;ana[j]=i;it(c+h(j),j)}}}
  const Y=[];for(let i=en;i>=0;i=ana[i])Y.push(i);Y.reverse();const L=[];let k=0;while(k<Y.length-1){let m=Math.min(Y.length-1,k+60);while(m>k+1&&!acikHat(Y[k],Y[m],kl))m--;L.push([X0+Y[m]%W*C,Z0+(Y[m]/W|0)*C]);k=m}return{L,ulas:bit}}
// Canavarı hedefe yürütür. Önündeki kilitsiz kapıyı açtırır. Döner: ulas (yol var mı), var (vardı mı)
export function yuru(c,X,Z,v,dt,ac){const p=c.g.position,kl={on:KAPI.on.kilit,arka:KAPI.arka.kilit};c.yT=(c.yT||0)-dt;if(!c.yol||c.yT<=0||hyp(c.yh[0]-X,c.yh[1]-Z)>.5&&c.yT<.3){c.yol=bul(p.x,p.z,X,Z,kl);c.yh=[X,Z];c.yT=c.yol.ulas?.45:1.1}
  const L=c.yol.L;while(L.length&&hyp(L[0][0]-p.x,L[0][1]-p.z)<.09)L.shift();
  for(const n in KAPI){const k=KAPI[n];if(!k.kilit&&kapali(k)&&hyp(p.x-k.x,p.z-k.z)<1&&(!L.length||L.some(q=>(q[1]-k.z)*(p.z-k.z)<=0)))ac?.(n)}
  let hx=X,hz=Z;const son=!L.length;if(!son)[hx,hz]=L[0];const dx=hx-p.x,dz=hz-p.z,d=hyp(dx,dz);if(son&&(!c.yol.ulas||d<.05||arada(p.x,p.z,X,Z,.4)))return{ulas:c.yol.ulas,var:true};
  c.bak(hx,hz,Math.min(1,dt*7));const s=Math.min(d,v*dt),ox=p.x,oz=p.z;kay(p,dx/d*s,dz/d*s,son?.3:.36);const m=hyp(p.x-ox,p.z-oz);c.f+=m;return{ulas:c.yol.ulas,var:son&&(d<.12||m<s*.05),m}}
export const serbest=(x,z)=>{const i=Math.round((x-X0)/C),j=Math.round((z-Z0)/C);return i>=0&&j>=0&&i<W&&j<H&&G[j*W+i]===0};
