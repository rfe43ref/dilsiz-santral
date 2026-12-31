// Dilsiz Santral: oyun akışı
import * as THREE from 'three';
import * as D from './dunya.js';import * as Y from './yaratik.js';import * as S from './ses.js';import * as M from './mik.js';import * as I from './girdi.js';
import * as Yol from './yol.js';import * as F from './fx.js';import {Bilgisayar,yeniGece,duzelt} from './pc.js';import {Sigorta,Kutu} from './mini.js';import {SITE,URUN,NOT,SORU} from './siteler.js';
const $=i=>document.getElementById(i),V3=THREE.Vector3,PI=Math.PI,rs=(a,b)=>a+Math.random()*(b-a),sc=L=>L[Math.random()*L.length|0],kis=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,ANH='dilsiz-santral-1';
const SAAT=180,SON=5,G=I.G;
const IK={otur:'M7 4v9h10M7 13v7M17 13v7M7 4h2',pc:'M3 5h18v12H3zM8 21h8M12 17v4',goz:'M2 12q10-9 20 0q-10 9-20 0zM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',kilitle:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',ac:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 6.800-1',dayan:'M7 21v-6l-3-4 2-1 3 3V5h2v6V3h2v8V4h2v8V6h2v9l-2 6z',kapi:'M5 3h9v18H5zM14 3l5 2v14l-5 2M11 12h.1',kapat:'M6 3h12v18H6zM14 12h.1',kep:'M4 4h16M5 8h14M5 11h14M5 14h14M12 15v6M9 18l3 3 3-3',tel:'M3 9c5-6 13-6 18 0l-3 3-4-2V9a9 9 0 0 0-4 0v1l-4 2zM7 14h10l2 6H5z',birak:'M3 14c5-6 13-6 18 0l-3 3-4-2v-3a9 9 0 0 0-4 0v3l-4 2z',dolap:'M5 3h14v18H5zM12 3v18M10 12h.1M14 12h.1',sim:'M13 3L6 13h5l-1 8 8-11h-6z',kutu:'M5 3h14v18H5zM8 7c5 0 3 5 8 5M8 12c4 0 4 5 8 5',kol:'M12 21V8M8 5h8v3H8zM7 21h10',cik:'M14 4h5v16h-5M4 12h10M10 8l4 4-4 4',nefes:'M4 9c0-4 6-4 6 0 0 5-4 4-4 8M14 7h5M14 12h6M14 17h4',fen:'M4 9h9v6H4zM13 9l5-3v12l-5-3',dur:'M8 5v14M16 5v14',kut:'M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9'};
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
// ---------- Sahne ----------
const R=new THREE.WebGLRenderer({canvas:$('tuval'),antialias:true,powerPreference:'high-performance'});R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.5;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const sahne=new THREE.Scene(),GOK=new THREE.Color(0x05070a);sahne.background=GOK;sahne.fog=new THREE.FogExp2(0x05070a,.035);const kam=new THREE.PerspectiveCamera(68,1,.04,80);
const fener=new THREE.SpotLight(0xffe6c2,0,24,.5,.75,1);fener.castShadow=true;fener.shadow.mapSize.set(1024,1024);fener.shadow.camera.near=.25;fener.shadow.bias=-.0015;fener.shadow.normalBias=.025;sahne.add(fener,fener.target);
const ekranI=new THREE.PointLight(0x7fb6d8,0,3.2,1.6);ekranI.position.set(-1.95,1.2,4.95);sahne.add(ekranI);const gozI=new THREE.SpotLight(0xffb850,0,11,.27,.6,1.1);sahne.add(gozI,gozI.target);
let oran=Math.min(devicePixelRatio||1,1.75),yavas=0;const boyut=()=>{R.setPixelRatio(oran);R.setSize(innerWidth,innerHeight,false);kam.aspect=innerWidth/innerHeight;kam.updateProjectionMatrix()};addEventListener('resize',boyut);
// ---------- Durum ----------
const o={SAAT,t:0,D:null,elektrik:true,net:true,pcAcik:true,sakin:0,saat:()=>{const m=Math.floor(o.t/SAAT*60);return`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`},saatNo:()=>Math.min(SON-1,Math.floor(o.t/SAAT))};
let DR={},kip='menu',mod='gez',P={x:-.5,z:2,y:1.62,yaw:PI,pit:0,v:0,ad:0,git:0},pil=1,fenA=false,mini=null,pc,cr={},kayit=null,gurultu=0,sars=0,sonO=null,ray=null,gec=1;
const KV=new V3(),L={v:[1,1,1,1]},ZERO=[0,0,0,0];
const sifirDurum=()=>{DR={c:null,siradaki:12,son:null,kilitOn:true,kilitArka:true,arkaA:0,arkaH:0,onA:0,onH:0,kep:0,kepS:0,nefes:1,tutuyor:false,final:null,net:null,kork:0,sim:14,kuryeB:8,koli:false,disT:0}};
const oyna=()=>kip==='oyun';
o.kaydet=()=>{};
const sakla=()=>{kayit={h:o.saatNo(),D:structuredClone(o.D),pil:Math.max(.5,pil)};try{localStorage.setItem(ANH,JSON.stringify(kayit))}catch{}};
// ---------- Bilgisayar bağları ----------
o.pcGuc=v=>{if(!o.elektrik)return;o.pcAcik=v;S.cal(v?'salter':'mandal',{v:.5});if(!v){pc.mini?.bitir(null);pc.gir=-1;pc.par=null;$('pcSal').hidden=true}};
o.masadanBak=()=>{pc.kapat()};
o.panik=()=>kepenk();
o.siparis=()=>{DR.kuryeB=Math.min(DR.kuryeB,rs(6,11))};
o.hatSifir=()=>{S.ugursuz(.3);DR.siradaki=Math.max(DR.siradaki,8);setTimeout(()=>oyna()&&!mesgul()&&TUR.kon(),2500)};
o.elektrikGel=()=>elektrikGel();o.izler=()=>{const r=[[P.x,P.z,'ben']];for(const k in cr)if(cr[k].g.visible)r.push([cr[k].g.position.x,cr[k].g.position.z,'o']);return r};
o.baglandi=()=>son('baglandi');
o.kesmeBitti=()=>{birak();DR.koli=false;DR.final={t:0,kol:0,a:0};elektrikKes(true);if(mod!=='gez')modCik();sakla();alt('Makine odasındaki kolu indir');setTimeout(()=>oyna()&&alt(''),4500)};
// ---------- Olaylar ----------
// Canavar için tek yuva var: DR.c. Dolu olduğu sürece başkası gelemez
const birak=()=>{const A=DR.c;DR.c=null;for(const k in cr)cr[k].gizle();if(A?.k==='kon')cevap(null);F.huzme(0);gozI.intensity=0;$('nem').style.opacity=0;DR.siradaki=Math.max(DR.siradaki,5)};
const dumanla=(c,ren)=>{const p=c.g.position;F.duman(p.x,1,p.z,36,ren);S.hisirti(0,1.1,.7,700,.7,{x:p.x,z:p.z});birak()};
const ic=()=>D.oda(P.x,P.z)>=0;
function elektrikKes(f){if(!o.elektrik)return;o.elektrik=false;pc.kesildi();pc.kapat();S.cal('salter',{v:1});S.nota(110,0,1.2,.25,'sawtooth',{kay:.25});S.sus();if(!f)DR.c={k:'al',f:'bekle',t:0,bek:rs(4,6)}}
function elektrikGel(){o.elektrik=true;o.pcAcik=true;S.cal('salter',{v:1});S.cal('vana',{v:.4});if(DR.c?.k==='al')cr.al.g.visible?dumanla(cr.al,[.12,.01,.008]):birak();pc.ciz()}
function kepenk(){if(!o.elektrik||DR.kepS>0)return S.cal('kilitli',{v:.4});DR.kep=11;DR.kepS=30;S.cal('motor',{v:.5,h:1.5});S.cal('vur_metal',{v:.8,x:-1.8,z:6});if(!o.D.urun.sigorta&&Math.random()<.4)setTimeout(()=>oyna()&&!mesgul()&&elektrikKes(),12500)}
function netGit(){o.net=false;DR.net={d:DR.net?.d||{}};DR.disT=0;pc.gir=-1;pc.par=null;$('pcSal').hidden=true;pc.mini?.bitir(null);pc.ciz();S.cal('kirildi',{v:.6,x:-6.6,z:-17,m:40})}
const mesgul=()=>!!(DR.c||DR.final||!o.elektrik);
const TUR={
  gul(){const h=o.saatNo(),a=Math.random()<.5?['on','arka']:['arka','on'];DR.c={k:'gul',f:'gel',t:0,i:0,L:h>1?[...a,a[0]]:h||o.t>SAAT*.5?a:[a[0]]};a[0]==='on'?cr.gul.goster(10.8,8.6,-PI/2):cr.gul.goster(10.8,-9.5,-PI/2);S.cal('hirla',{v:.9,x:9,z:a[0]==='on'?8:-8,m:30,h:.4})},
  tep(){DR.c={k:'tep',f:'gel',t:0,s:0};cr.tep.goster(11,8.4,-PI/2)},
  kon(){DR.c={k:'kon',f:'cal',t:0,z:0};if(DR.kep<=0)cr.kon.goster(rs(-2.6,-1),7.3,PI)},
  kar(){DR.c={k:'kar',f:'bin',t:0,s:0};cr.kar.goster(-1.95,2.05,0);cr.kar.g.position.y=-1.9},
  al(){elektrikKes()},net:netGit,
  hor(){const yer=[];for(let i=0;i<60;i++){const a=rs(0,6.3),r=rs(6,8.5),x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(D.oda(x,z)<0&&Yol.serbest(x,z)&&Yol.bul(x,z,P.x,P.z,{on:true,arka:true}).ulas)yer.push([x,z])}if(!yer.length)return;const q=yer[0];DR.c={k:'hor',f:'kalk',t:0,yan:0};cr.hor.goster(...q,Math.atan2(P.x-q[0],P.z-q[1]));cr.hor.g.position.y=-1.75;S.cal('hirla',{v:.9,x:q[0],z:q[1],m:22,h:.7});S.hisirti(0,2,.7,300,.8,{x:q[0],z:q[1],m:20})},
  // Kapı kilitsiz bırakıldıysa içeri süzülür, dönmeni bekler
  sin(k){const q=Yol.KAPI[k];DR.c={k:'hor',f:'sin',t:0,yan:0};cr.hor.goster(q.x,q.z+Math.sign(q.z)*.9,0);kapiAc(k)}};
function sirala(dt){const h=o.saatNo(),mes=mesgul();
  if(o.D.yolda.length&&!DR.koli&&ic()&&!mes&&(DR.kuryeB-=dt)<=0){DR.koli=true;DR.kuryeB=8;S.cal('korna',{v:.6,x:3,z:13,m:40});S.cal('motor',{v:.5,x:3,z:13,m:40,h:.8});bildir([{ad:'Koli ön bahçede'}])}
  if(!ic()){DR.siradaki=Math.max(DR.siradaki,6);if(mes||o.sakin)return;DR.disT+=dt;
    if(DR.disT>4&&!DR.sinB){DR.sinB=1;const k=['on','arka'].find(k=>!kilit(k)&&hyp(P.x-Yol.KAPI[k].x,P.z-Yol.KAPI[k].z)>7);if(k&&Math.random()<.6)return TUR.sin(k)}
    if(DR.disT>(o.net?7:5)){DR.disT=-rs(8,12);if(!o.net||h>0||Math.random()<.5)TUR.hor()}return}
  DR.disT=Math.min(0,DR.disT);DR.sinB=0;
  if(o.sakin||(DR.siradaki-=dt)>0)return;if(mes){DR.siradaki=5;return}
  let A=['gul','tep','kon'];if(mod==='otur'&&pc.acik)A.push('kar');if(h>0||o.t>SAAT*.35)A.push('al');if(o.net&&(h>0||o.t>SAAT*.3))A.push('net');A=A.filter(a=>a!==DR.son);const a=sc(A);DR.son=a;TUR[a]();DR.siradaki=[20,17,14,11,9][h]*rs(.8,1.25);if(a==='net')DR.siradaki=Math.max(DR.siradaki,14)}
// ---------- Kapılar ----------
const kilit=k=>k==='on'?DR.kilitOn:DR.kilitArka,acikMi=k=>(k==='on'?DR.onH:DR.arkaH)>.1,kapiYer=k=>{const q=Yol.KAPI[k];return{x:q.x,z:q.z}};
const kilitle=(k,v)=>{if(k==='on')DR.kilitOn=v;else DR.kilitArka=v;Yol.KAPI[k].kilit=v},ayarla=(k,h)=>{if(k==='on')DR.onH=h;else DR.arkaH=h};
function kapiAc(k){if(acikMi(k))return;kilitle(k,false);ayarla(k,1.9);S.cal('kapi_ac',{v:.9,...kapiYer(k),m:24})}
function kapiKapa(k,kl){const a=acikMi(k);ayarla(k,0);if(a)S.cal('kapi_kapa',{v:.9,...kapiYer(k),m:24});if(kl){kilitle(k,true);setTimeout(()=>S.cal('mandal',{v:.9,...kapiYer(k)}),a?260:0)}}
// ---------- Ölüm ve son ----------
const OLUM={gul:['Gulyabani','Kilidi söktüğü kapıyı hemen yeniden kilitle. İçeri girdiyse dışarı kaç, kapıyı üstüne kilitle.'],kon:['Karakoncolos','Sorduğu soruya içinde “kara” geçen cevabı ver.'],kar:['Karabasan','Ekran kararıp soluk duyunca kalk, arkana dön, feneri yüzüne tut.'],al:['Al Karısı','Işığa gelir. Karanlıkta yaklaşınca feneri söndür, yolundan çekil.'],tep:['Tepegöz','Gözünün ışığı sana değmesin. Salondan çık ya da kepengi indir.'],hor:['Hortlak','Feneri üstünde tut, toprağa döner. Dışarı çıkarken kapıyı kilitle.'],vakit:['Saat 05.00','Dozer binayı yıktı. Hat hâlâ çalıyor.']};
let ol=null;
function oldu(k){if(kip!=='oyun')return;kip='oluyor';mikBit();pc.kapat();mini?.bitir(null);G.kilit=1;I.sifir();S.sus();$('hud').hidden=true;$('delik').hidden=true;document.body.classList.remove('dolapta');if(k==='vakit'){return bitis('vakit')}
  const c=cr[k];for(const q in cr)if(q!==k)cr[q].gizle();F.huzme(0);gozI.intensity=0;$('nem').style.opacity=0;cevap(null);DR.c=null;if(mod==='delik'||mod==='dolap'){P.x=mod==='delik'?2.2:3.6;P.z=mod==='delik'?4.9:-3.4}mod='gez';ol={k,t:0};const y=P.yaw;c.goster(P.x-Math.sin(y)*.9,P.z-Math.cos(y)*.9,y);c.m.u.uIs.value.set(0,0,0);S.ciglik();sars=1}
function oluKare(dt){ol.t+=dt;const c=cr[ol.k],q=ol.t;c.g.rotation.y=P.yaw;c.poz(q*9,q*3,{uzan:kis(q*3,0,1)});c.b.bas.rotation.set(-c.b.gov.rotation.x*.9+.06*Math.sin(q*31),0,.22*Math.sin(q*27));c.g.updateMatrixWorld(true);const b=c.b.bas.getWorldPosition(KV).sub(c.g.position),yk={gul:.15,kon:.12,kar:.13,al:.13,tep:.24,hor:.12}[ol.k],d=Math.max({gul:.62,tep:.8,kar:.68}[ol.k]||.5,1.4-q*2.8);c.g.position.set(P.x-Math.sin(P.yaw)*d-b.x,P.y-yk-b.y+.02,P.z-Math.cos(P.yaw)*d-b.z);P.pit*=.8;fener.intensity=(Math.random()<.2?.8:6);sars=1;if(q>1.25){c.gizle();c.g.position.y=0;bitis(ol.k);ol=null}}
function bitis(k){kip='son';$('kart').hidden=false;$('kart').className='olum';$('kart').innerHTML=`<h2>${OLUM[k][0]}</h2><p>${OLUM[k][1]}</p><div><button id="kY">${o.saatNo()?`${String(kayit?.h??0).padStart(2,'0')}:00’dan dene`:'Yeniden dene'}</button><button id="kM" class="ik">Ana ekran</button></div>`;$('kY').onclick=()=>{if(k==='vakit')kayit=null;baslat(kayit)};$('kM').onclick=menu}
function son(k){kip='son';G.kilit=1;I.sifir();pc.kapat();mini?.bitir(null);$('hud').hidden=true;S.sus();try{localStorage.removeItem(ANH)}catch{}const iyi=k==='kesildi';for(const q in cr)cr[q].gizle();if(iyi){S.zafer();fener.intensity=0;fener.visible=false;D.kapilar.yagmur.visible=false;D.U.uS.value.set(.95,.9,.86);F.u.sabah.value=1;F.u.sim.value=0;D.U.uD.value.set(0,0,0);kam.position.set(-4.4,1.9,-15.5);kam.rotation.set(.03,PI+.32,0,'YXZ');kam.fov=62;kam.updateProjectionMatrix();GOK.set(0xa9a39c);sahne.fog.color.set(0xa9a39c)}else S.ugursuz(.4);
  $('kart').hidden=false;$('kart').className=iyi?'iyi':'olum';$('kart').innerHTML=iyi?`<h2>Hat 0 kesildi</h2><p>Zil sustu. Dağın üstü ağarıyor. Bahçede kocaman ayak izleri var, hepsi binadan uzağa gidiyor.</p><div><button id="kM">Ana ekran</button></div>`:`<h2>Hat 0 bağlandı</h2><p>Karşıdaki artık senin sesinle konuşuyor. Aynaya baktığında on küçük delik sayıyorsun.</p><div><button id="kM">Ana ekran</button></div>`;$('kM').onclick=menu}
const gorur=(x,y,z)=>!Yol.arada(P.x,P.z,x,z,P.y,y);
const yon=(x,z)=>{const a=Math.atan2(-(x-P.x),-(z-P.z))-P.yaw;return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))};
// ---------- Tehlikeler ----------
const ODAK=[[-.6,3],[0,-1.6],[-2.7,-3],[2.7,-3]];
const adimSesi=(A,c,dt,ara,{v=1,h=.6,m=20}={})=>{if((A.ad=(A.ad||0)-dt)>0)return false;A.ad=ara;const p=c.g.position;S.cal((D.oda(p.x,p.z)<0?'ad_cim':'ad_ahsap')+(Math.random()*4|0),{v,x:p.x,z:p.z,m,h});return true};
const gumbur=(p,m)=>{const g=kis(1-hyp(p.x-P.x,p.z-P.z)/m,0,1);S.cal('dus',{v:1,x:p.x,z:p.z,m:m*1.6,h:.5});S.nota(38,0,.3,.5,'sine',{x:p.x,z:p.z,m:m*1.5,kay:.6});sars=Math.max(sars,g*.35);DR.titre=.18;if(ic()&&g>.25)F.duman(P.x+rs(-1,1),2.8,P.z+rs(-1,1),2,[.1,.09,.075],.2)};
const degdi=(c,m=.95)=>{const p=c.g.position;return hyp(p.x-P.x,p.z-P.z)<m&&!Yol.arada(p.x,p.z,P.x,P.z)};
// Peşine düşen: yoldan yürür, kilitli kapıda kalır. Sen dışarıdayken iki kapı da kilitliyse içeride hapsolur
function kovala(A,c,dt,v){const p=c.g.position,d=hyp(p.x-P.x,p.z-P.z),cI=D.oda(p.x,p.z)>=0,gor=mod!=='dolap'&&d<14&&gorur(p.x,1.3,p.z);A.av=(A.av||0)+dt;if(gor){A.iz=[P.x,P.z];A.gorT=A.av}
  if(mod==='dolap'){if(A.av-(A.gorT??-9)<1.2&&d<5)A.bul=1;const h=A.bul?[3.75,-3.4]:A.iz||[0,-1.6];const r=Yol.yuru(c,...h,v*(A.bul?1:.5),dt,kapiAc);if(A.bul&&hyp(p.x-3.75,p.z+3.4)<.7)return oldu(A.k);A.sak=(A.sak||0)+dt;if(!A.bul&&A.sak>8)return dumanla(c);if(r.var&&!A.bul)A.iz=sc(ODAK.slice(0,3));return r}
  A.sak=0;A.bul=A.duydu=0;const r=Yol.yuru(c,P.x,P.z,v,dt,kapiAc);A.dur=0;
  if(!r.ulas&&cI!==ic()){A.hap=(A.hap||0)+dt;if(r.var){A.dur=1;let k=hyp(p.x-2.2,p.z-6)<hyp(p.x,p.z+6)?'on':'arka';c.bak(kapiYer(k).x,kapiYer(k).z,Math.min(1,dt*6));if((A.vT=(A.vT||0)-dt)<0){A.vT=1.1;S.cal('vur_ahsap',{v:1,...kapiYer(k),m:26,h:.6,k:800});if(hyp(P.x-kapiYer(k).x,P.z-kapiYer(k).z)<3)sars=Math.max(sars,.25)}
    if(A.son&&A.hap>7.5){A.hap=0;S.cal('kirildi',{v:1,...kapiYer(k)});kapiAc(k)}}if(!A.son&&A.hap>(cI?6:4)){if(cI)bildir([{ik:'kilitle',ad:'İçeride kaldı, dağıldı'}]);return dumanla(c)}}else A.hap=0;
  if(degdi(c))return oldu(A.k);if(!A.son&&A.av>45)return dumanla(c);return r}
const DAVRAN={
  // Gulyabani: evi dolanır, kilitleri dışarıdan söker
  gul(A,c,dt,h){const p=c.g.position;let v=0,vur=0;if(A.f!=='av'&&!ic()&&hyp(p.x-P.x,p.z-P.z)<11&&gorur(p.x,1.6,p.z)){A.f='av';S.cal('hirla',{v:1,x:p.x,z:p.z,m:30,h:.45})}
    if(A.f==='gel'){const k=A.L[A.i];if(!k){A.f='git';return}const q=kapiYer(k);v=2.5+h*.1;const r=Yol.yuru(c,q.x,q.z+Math.sign(q.z)*.95,v,dt);if(r.var){A.f='sok';A.s=0;A.ti=0}}
    else if(A.f==='sok'){const k=A.L[A.i],q=kapiYer(k);c.bak(q.x,q.z,Math.min(1,dt*7));vur=1;A.s+=dt;if(!kilit(k)){if(A.s>.9){kapiAc(k);A.f='av';S.cal('hirla',{v:1,...q,m:30,h:.45})}}else{const T=(5.2-h*.35)*(o.D.urun.surgu?1.8:1);if((A.ti-=dt)<0){A.ti=.62;S.cal('pim',{v:1,...q,m:28,h:.55+.4*A.s/T});S.cal('gicir',{v:.6,...q,m:20,h:.6})}if(A.s>T){kilitle(k,false);S.cal('kilit_ac',{v:1,...q,m:34});S.cal('vur_metal',{v:.8,...q,m:28,h:.8});A.f='it';A.s=0}}}
    else if(A.f==='it'){const k=A.L[A.i],q=kapiYer(k);vur=1;A.s+=dt;if(kilit(k)){S.cal('hirla',{v:1,...q,m:28,h:.5});S.cal('vur_ahsap',{v:1,...q,m:28,h:.5,k:600});A.i++;A.f='gel'}else if(A.s>5.4-h*.4||acikMi(k)){kapiAc(k);A.f='av';S.ugursuz(.3)}}
    else if(A.f==='av'){v=A.son?2.55+h*.05:2.75+h*.08;const r=kovala(A,c,dt,v);if(DR.c!==A&&!A.son)return;if(A.dur){v=0;vur=1}}
    else{v=2.4;const r=Yol.yuru(c,p.z>0?-10.8:10.8,p.z>0?5.6:-20,v,dt);if(r.var||(A.g=(A.g||0)+dt)>14)return birak()}
    if(oyna()){c.guncelle(dt,{v:v?1:0,vur});if(v&&adimSesi(A,c,dt,.56,{h:.45,m:26}))gumbur(p,9)}},
  // Tepegöz: pencereye eğilir, gözünün ışığını salonda gezdirir
  tep(A,c,dt,h){const p=c.g.position;let v=0;const hedef=[-1.8,8.25];A.k2=A.k2||0;if(A.f==='gel'){v=2.6;if(Yol.yuru(c,...hedef,v,dt).var){A.f='bak';A.s2=0}}else if(A.f==='git'){v=2.4;A.g=(A.g||0)+dt;if(Yol.yuru(c,-10.8,5.4,v,dt).var||A.g>12)return birak()}else{c.bak(-1.8,3,Math.min(1,dt*5));A.s2+=dt;if(A.s2>11+h){A.f='git';c.yol=null}}
    A.k2+=((A.f==='bak'?1:0)-A.k2)*Math.min(1,dt*2.6);const kp=DR.kep>0;A.sw=(A.sw||0)+dt;const px=P.x,pz=P.z;let hx=-1.8+3*Math.sin(A.sw*.8),hz=2.6,hy=.9;if(A.s>.15){hx=px;hz=pz;hy=P.y-.3}A.h=A.h||[hx,hy,hz];const e=Math.min(1,dt*(A.s>.15?3:4));A.h[0]+=(hx-A.h[0])*e;A.h[1]+=(hy-A.h[1])*e;A.h[2]+=(hz-A.h[2])*e;
    c.guncelle(dt,{v:v?1:0,bak:A.k2,ya:kis((A.h[0]+1.8)*-.12,-.4,.4)});c.g.updateMatrixWorld(true);const g=c.b.goz.localToWorld(KV.set(0,.276,.29)),gx=g.x,gy=g.y,gz=g.z;let H;if(A.f==='bak')H=KV.set(...A.h);else H=KV.set(gx+Math.sin(c.g.rotation.y)*6,.3,gz+Math.cos(c.g.rotation.y)*6);const hv=[H.x,H.y,H.z];
    const E1=new V3(gx,gy,gz),guc=A.f==='bak'?1:.55;F.huzme(guc,E1,H,kp);gozI.position.copy(E1);gozI.target.position.set(...hv);gozI.target.updateMatrixWorld();gozI.intensity=(kp&&ic()?0:1)*(!ic()||D.oda(P.x,P.z)===0?26:0)*guc;
    // Işık değiyor mu: açı, arada duvar, kepenk
    const a=KV.set(hv[0]-gx,hv[1]-gy,hv[2]-gz).normalize(),dx=P.x-gx,dy=P.y-.15-gy,dz=P.z-gz,dl=hyp(dx,dy,dz),ac=Math.acos(kis((a.x*dx+a.y*dy+a.z*dz)/dl,-1,1)),deg=mod!=='dolap'&&ac<.25&&dl<11&&!(kp&&ic())&&!D.golge(gx,gy,gz,P.x,P.y-.15,P.z)&&!(D.oda(P.x,P.z)>=0&&Yol.arada(gx,gz,P.x,P.z,gy,P.y-.15));
    A.s=kis(A.s+(deg?dt/(1.5-h*.08):-dt*.5),0,1);$('nem').className='isi';$('nem').style.opacity=A.s*.95;if(deg&&(A.ti=(A.ti||0)-dt)<0){A.ti=.35;S.nota(90+A.s*160,0,.4,.25,'sawtooth',{kay:1.3})}if(A.s>=1){S.cal('cam_kir',{v:1});return oldu('tep')}
    if(v&&adimSesi(A,c,dt,.95,{h:.35,m:30}))gumbur(p,16)},
  // Karakoncolos: telefonda sorar. Yanlış cevapta dolaptan çıkar
  kon(A,c,dt,h){const p=c.g.position;if(A.f==='cal'){if(!ic())A.t-=dt;if((A.z-=dt)<0){A.z=2.8;for(let i=0;i<14;i++)S.nota(i%2?1180:1340,i*.065,.07,.1,'square',{x:-.85,z:5.3,m:26})}if(A.t>14){A.f='dolap';A.s=0;c.gizle();S.ugursuz(.25)}}
    else if(A.f==='sor'){A.s-=dt;$('cevS').style.transform=`scaleX(${Math.max(0,A.s/A.T)})`;if((A.ti=(A.ti||0)-dt)<0){A.ti=1.9;S.hisirti(0,1.1,.4,650,.9)}if(A.s<0||hyp(P.x+.85,P.z-5.2)>2.6)cevapla(-1)}
    else if(A.f==='dolap'){A.s+=dt;if((A.ti=(A.ti||0)-dt)<0){A.ti=.8;S.cal(A.s>1.4?'gicir2':'vur_ahsap',{v:.9,x:4.4,z:-3.4,m:24,h:.8})}if(A.s>2.6){if(mod==='dolap')return oldu('kon');A.f='av';A.iz=[P.x,P.z];c.goster(3.75,-3.4,-PI/2);S.cal('kapi_ac2',{v:1,x:4.2,z:-3.4,m:26});for(let i=0;i<3;i++)S.nota(500-i*90,i*.12,.2,.2,'triangle',{x:4,z:-3.4,m:26,kay:.7})}return}
    else if(A.f==='av'){kovala(A,c,dt,2.95+h*.06);if(DR.c!==A)return;if(adimSesi(A,c,dt,.3,{h:1.15,v:.9,m:18})&&Math.random()<.25)S.nota(700,0,.25,.12,'triangle',{x:p.x,z:p.z,m:16,kay:.5})}
    if(oyna()&&c.g.visible){if(A.f!=='av')c.bak(P.x,P.z,dt*4);c.guncelle(dt,{v:A.f==='av'&&!A.dur?1:0,vur:A.dur,soru:A.f!=='av'})}},
  // Karabasan: oturanın arkasında kabarır
  kar(A,c,dt,h){const p=c.g.position,d=hyp(p.x-P.x,p.z-P.z),is=fenA&&pil>0&&mod==='gez'&&d<7&&yon(p.x,p.z)<.4&&gorur(p.x,1.2,p.z);if(mod==='gez'&&d>5)A.uz=(A.uz||0)+dt;else A.uz=0;A.s+=is?0:dt/(13-h);A.y=kis((A.y||0)+(is?dt:-dt*.5),0,1.1);p.y+=(kis(A.s*2.6-1,-1,0)*1.9-p.y)*Math.min(1,dt*2);c.bak(P.x,P.z,Math.min(1,dt*3));c.guncelle(dt,{yan:A.y});if(is&&(A.ti2=(A.ti2||0)-dt)<0){A.ti2=.25;S.hisirti(0,.3,.5,5000,1.5,{x:p.x,z:p.z});F.duman(p.x,1.2,p.z,3,[.03,.02,.04])}
    $('nem').className='kab';$('nem').style.opacity=is?.2:kis(A.s*1.15+.1*Math.sin(A.t*2.6),0,.96);if((A.ti=(A.ti||0)-dt)<0){A.ti=2.4-A.s*1.1;S.hisirti(0,1,.3+A.s*.6,420,1.1,{x:p.x,z:p.z,m:12});S.hisirti(1.05,.8,.2+A.s*.5,260,1.1,{x:p.x,z:p.z,m:12})}
    if(A.y>1||A.uz>3){S.cal('hirla',{v:.9,x:p.x,z:p.z,h:.6});return dumanla(c,[.02,.015,.03])}if(A.s>=1)return oldu('kar')},
  // Al Karısı: karanlıkta gezer, fener ışığına koşar
  al(A,c,dt,h){const p=c.g.position;if(A.f==='bekle'){if(A.t>A.bek){const q=ODAK.filter(q=>q[0]!==undefined).sort((a,b)=>hyp(b[0]-P.x,b[1]-P.z)-hyp(a[0]-P.x,a[1]-P.z))[0];c.goster(...q,0);A.f='gez';for(let i=0;i<5;i++)S.nota(880-i*70+rs(-20,20),i*.17,.16,.14,'triangle',{x:q[0],z:q[1],m:26,kay:.8})}return}
    const d=hyp(p.x-P.x,p.z-P.z),is=fenA&&pil>0&&ic()&&mod!=='dolap'&&(gorur(p.x,1.4,p.z)||d<4);if(is||gurultu>6&&d<4&&ic()){if(!A.he){S.cal('hirla',{v:.8,x:p.x,z:p.z,m:22,h:1.5})}A.he=[P.x,P.z];A.ku=1.4}
    let v=A.he?2.55+h*.1:1.25+h*.08;const g=A.he||(A.g=A.g||sc(ODAK));const r=Yol.yuru(c,g[0],g[1],v,dt);if(r.var){if(A.he){if((A.ku-=dt)<0){A.he=null;A.g=ODAK.slice().sort((a,b)=>hyp(b[0]-P.x,b[1]-P.z)-hyp(a[0]-P.x,a[1]-P.z))[0]}}else{A.bk=(A.bk||0)+dt;if(A.bk>1.1){A.bk=0;A.g=sc(ODAK.filter(q=>q!==A.g))}}v=0}
    c.guncelle(dt,{v:A.he?3:v,uzan:A.he?.8:0});if(v&&(A.ad=(A.ad||0)-dt)<0){A.ad=A.he?.34:.7;S.cal('kumas'+(Math.random()<.5?'':'2'),{v:1,x:p.x,z:p.z,m:15});S.cal('ad_ahsap'+(Math.random()*4|0),{v:.6,x:p.x,z:p.z,m:13,h:1.2})}if(!A.he&&(A.mr=(A.mr||2)-dt)<0){A.mr=rs(4,7);[392,370,330,294].forEach((f,i)=>S.nota(f,i*.4,.5,.1,'sine',{x:p.x,z:p.z,m:20}))}
    if(mod!=='dolap'&&degdi(c,.9)||mod==='dolap'&&A.duydu&&A.he&&hyp(p.x-3.75,p.z+3.4)<.7)return oldu('al');if(mod!=='dolap')A.duydu=0},
  // Hortlak: topraktan kalkar, ışıkta toprağa döner
  hor(A,c,dt,h){const p=c.g.position,d=hyp(p.x-P.x,p.z-P.z);if(A.f==='kalk'){p.y=Math.min(0,p.y+dt*.85);c.bak(P.x,P.z,dt*2);if((A.ti=(A.ti||0)-dt)<0){A.ti=.2;F.duman(p.x,.15,p.z,2,[.05,.04,.028],.3)}c.guncelle(dt,{uzan:.6});if(p.y>=0){A.f='av'}return}
    if(A.f==='sin'){const r=Yol.yuru(c,-.3,-1.7,2.2,dt,kapiAc);c.guncelle(dt,{v:r.var?0:1});if(D.oda(p.x,p.z)>=0&&(ic()||d<5&&gorur(p.x,1.2,p.z))){A.f='av';S.cal('hirla',{v:1,x:p.x,z:p.z,m:24,h:.7})}else if(kilit('on')&&kilit('arka')&&D.oda(p.x,p.z)>=0&&(A.hap=(A.hap||0)+dt)>6){bildir([{ik:'kilitle',ad:'İçeride kaldı, dağıldı'}]);return dumanla(c,[.06,.05,.035])}else if(A.t>40)return dumanla(c,[.06,.05,.035]);return}
    const is=fenA&&pil>0&&!mini&&d<9&&yon(p.x,p.z)<.36&&gorur(p.x,1,p.z);A.yan=kis(A.yan+(is?dt*(o.D.urun.ampul?2:1):-dt*.35),0,2);if(is&&(A.ti=(A.ti||0)-dt)<0){A.ti=.25;S.hisirti(0,.3,.5,4200,1.4,{x:p.x,z:p.z});F.duman(p.x,1,p.z,2,[.07,.06,.04])}if(A.yan>1.7){S.cal('hirla',{v:.9,x:p.x,z:p.z,h:.9});return dumanla(c,[.07,.055,.04])}
    kovala(A,c,dt,(is?.25:1)*(1.65+h*.12));if(DR.c!==A)return;c.guncelle(dt,{v:is||A.dur?0:1,yan:is?1:0});if(!is){adimSesi(A,c,dt,.6,{h:.8,m:16});if((A.in=(A.in||1)-dt)<0){A.in=rs(1.6,2.8);S.hisirti(0,.9,.45,380,1.6,{x:p.x,z:p.z,m:14})}}}};
function tehlike(dt){const h=o.saatNo(),A=DR.c;if(A){A.t+=dt;DAVRAN[A.k](A,cr[A.k],dt,h);if(!oyna())return}
  const N=DR.final;if(N){N.t+=dt;if(N.t>8&&!N.c){N.c={k:'gul',f:'av',son:1,t:0};cr.gul.goster(2.2,7.1,PI);S.cal('kirildi',{v:1,x:2.2,z:6});kapiAc('on');S.cal('hirla',{v:1,x:2.2,z:6,m:40,h:.4});S.ugursuz(.35)}if(N.c){DAVRAN.gul(N.c,cr.gul,dt,h);if(!oyna())return}
    const kl=N.a?D.kapilar.kol2:D.kapilar.kol;if(DR.tutuyor&&N.yer){N.kol+=dt/(N.a?2.2:1.5);if(N.kol>=1){S.cal('salter',{v:1});S.cal('kol',{v:1});kl.rotation.x=2.4;if(N.a)return son('kesildi');N.a=1;N.kol=0;N.yer=0;DR.tutuyor=false;sonS='x';alt('Şimdi bahçedeki direk');setTimeout(()=>oyna()&&alt(''),4500)}}else N.kol=Math.max(0,N.kol-dt*.3);if(N.kol)kl.rotation.x=.5+N.kol*1.9}}
const alt=m=>{$('alt').textContent=m;$('alt').hidden=!m};
// ---------- Etkileşim ----------
function secenek(){const r=[],p=P,d=(x,z)=>hyp(x-p.x,z-p.z),h=DR;if(mini)return[['cik','cik',miniKapat]];if(mod==='delik'||mod==='dolap')return[['cik','cik',()=>modCik()]];
  if(mod==='otur'){if(o.elektrik)r.push(['pc','pc',()=>pc.ac()]);r.push(['cik','cik',()=>modCik()])}
  if(h.c?.f==='cal'&&d(-.85,5.2)<1.9)r.push(['tel','tel',telAc]);if((mod==='otur'||d(-1.15,5.1)<1.25)&&o.elektrik&&h.kepS<=0)r.push(['kep','kep',kepenk]);if(mod==='otur')return r;
  const N=h.final;if(N){const q=N.a?[-6.6,-16.7]:[-2.9,-5.7];N.yer=d(...q)<1.35?1:0;if(N.yer)return[['kol'+N.a,'kol',null,1]]}
  if(!N&&d(-1.95,4.6)<1.15&&yon(-1.95,5.4)<1.2)r.push(['otur','otur',otur]);
  for(const k of['on','arka']){const q=kapiYer(k);if(d(q.x,q.z)>1.55||d(q.x,q.z)>.8&&yon(q.x,q.z)>1.15)continue;if(k==='on'&&ic()&&!acikMi(k))r.push(['goz','goz',delik]);if(acikMi(k))r.push([k+1,'kapat',()=>kapiKapa(k)]);else r.push([k+2,'kapi',()=>kapiAc(k)]);if(!kilit(k))r.push([k+3,'kilitle',()=>kapiKapa(k,1)])}
  if(h.koli&&d(3.2,9.4)<1.4)r.push(['kut','kut',koliAl]);
  if(d(4.2,-3.4)<1.35&&yon(4.6,-3.4)<1&&!(h.c?.k==='kon'))r.push(['dolap','dolap',dolap]);
  if(!o.elektrik&&!N&&d(-4.6,-3)<1.4&&yon(-4.8,-3)<1)r.push(['sim','sim',()=>{fenA=false;miniAc(Sigorta,1+o.saatNo()*.6,k=>k&&elektrikGel())}]);
  if(!o.net&&d(-6.6,-16.9)<1.4)r.push(['kutu','kutu',()=>miniAc(Kutu,1,k=>{if(k){o.net=true;pc.ciz();S.cal('onay',{v:.6});DR.net=null}},DR.net.d)]);
  return r}
function koliAl(){DR.koli=false;S.cal('al',{v:.7});for(const id of o.D.yolda){if(id==='pil')pil=1;else o.D.urun[id]=1}bildir(o.D.yolda.map(id=>URUN.find(u=>u.id===id)));o.D.yolda=[]}
function miniAc(M,z,f,d){I.sifir();mini=new M($('mini'),z,k=>{mini=null;f(k)},d)}
const miniKapat=()=>mini?.bitir(null);
function otur(){mod='otur';ray={x:P.x,z:P.z};P.x=-1.95;P.z=4.12;P.yaw=PI;P.pit=-.1;S.cal('gicir',{v:.4});I.sifir()}
function delik(){mod='delik';$('delik').hidden=false;P.sy=P.yaw;S.cal('kumas',{v:.5})}
// Dolapta konuşursan evdeki canavar duyar; ses ne kadar yüksekse o kadar uzaktan
const mikBit=()=>{M.bitir();$('mk').hidden=true};
function dinleBeni(dt){if(mod!=='dolap'){if(!$('mk').hidden)mikBit();return}M.surdur(dt);M.olc(dt);const m=M.mik,e=$('mk');e.hidden=!m.ac||m.dur==='izinyok'||m.dur==='yok';e.className=m.ses>1?'k':m.ses?'f':'';$('mkS').style.transform=`scaleX(${m.sev})`;if(!m.ses)return;
  const A=DR.c,c=A&&cr[A.k],R=[0,2.6,8,16][m.ses];if(!A){if(m.ses>1&&DR.siradaki>3)DR.siradaki-=dt*(m.ses>2?6:2.5);return}if(!c.g.visible||A.duydu)return;const p=c.g.position,d=hyp(p.x-3.75,p.z+3.4)*(D.oda(p.x,p.z)>=0?1:1.5);if(d>R||m.ses>1&&m.konus<.25)return;
  const kv=A.f==='av'||A.k==='hor'&&A.f!=='kalk';if(kv){A.duydu=1;A.bul=1;A.sak=0}else if(A.k==='al'&&A.f==='gez'){A.duydu=1;A.he=[3.75,-3.4];A.ku=1.4}else if(A.k==='gul'&&D.oda(p.x,p.z)>=0){A.duydu=1;A.f='av';A.bul=1;A.av=0}else return;S.cal('hirla',{v:1,x:p.x,z:p.z,m:30,h:.7});S.ugursuz(.25);sars=Math.max(sars,.3)}
function dolap(){mod='dolap';ray={x:3.75,z:-3.4};P.x=4.55;P.z=-3.4;P.yaw=PI/2;P.pit=0;document.body.classList.add('dolapta');S.cal('kapi_ac2',{v:.6});fenA=false;gurultu=3;M.basla();$('mk').hidden=!M.mik.ac}
function modCik(){if(mod==='otur'){P.x=-1.95;P.z=3.75;S.cal('gicir2',{v:.4})}if(mod==='dolap'){P.x=ray.x;P.z=ray.z;S.cal('kapi_kapa2',{v:.6});document.body.classList.remove('dolapta');mikBit()}if(mod==='delik'){$('delik').hidden=true;P.yaw=Math.atan2(-(2.2-P.x),-(6-P.z));P.pit=0}mod='gez';DR.tutuyor=false}
function telAc(){const A=DR.c;A.f='sor';A.q=sc(SORU.filter(q=>q!==DR.sonQ));DR.sonQ=A.q;A.T=A.s=9-o.saatNo()*.6;S.cal('mandal',{v:.8});cevap(A)}
function cevap(A){const e=$('cev');e.hidden=!A;if(!A)return;const L=[[1,A.q[1]],[0,A.q[2]],[0,A.q[3]]].sort(()=>Math.random()-.5);e.innerHTML=`<p>“${A.q[0]}”</p><div class="sr"><i id="cevS"></i></div>`+L.map(a=>`<button data-c="${a[0]}">${a[1]}</button>`).join('')}
function cevapla(k){const A=DR.c;if(A?.f!=='sor')return;cevap(null);S.cal('mandal',{v:.8});if(k===1){const L=o.D.ank.filter(a=>!o.D.bul[a.n]),q=L.length&&sc(L);alt(q?`“Bildin. ${SITE.find(s=>s.id===q.site).ad} sayfasına bak.”`:'“Bildin.”');setTimeout(()=>oyna()&&alt(''),5000);cr.kon.g.visible?dumanla(cr.kon,[.2,.23,.26]):birak()}else{alt('“Kara demedin.”');setTimeout(()=>oyna()&&alt(''),2500);S.ugursuz(.3);cr.kon.gizle();A.f='dolap';A.s=0;A.ti=0}}
$('cev').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();cevapla(+b.dataset.c)}});
const bildir=L=>{const e=$('bil');e.innerHTML=L.map(u=>`<span>${sv(IK[u.ik||'kut'])}${u.ad}</span>`).join('');e.classList.add('v');clearTimeout(e.z);e.z=setTimeout(()=>e.classList.remove('v'),3200)};
let sonS='';function dugmeler(){const L=secenek(),k=L.map(a=>a[0]+a[1]).join();if(k===sonS)return;sonS=k;DR.tutuyor=false;$('eyl').innerHTML=L.map((a,i)=>`<button data-i="${i}" class="${a[3]?'tut':''} e-${a[1]}" aria-label="${a[0]}">${sv(IK[a[1]])}</button>`).join('');o.sec=L}
$('eyl').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();S.uyan();const a=o.sec[+b.dataset.i];if(a[3]){DR.tutuyor=true;b.classList.add('b');try{b.setPointerCapture(e.pointerId)}catch{}}else a[2]()});
for(const q of['pointerup','pointercancel','lostpointercapture'])$('eyl').addEventListener(q,()=>{DR.tutuyor=false;$('eyl').querySelector('.b')?.classList.remove('b')});
const fenDeg=()=>{if(mod==='dolap')return;fenA=!fenA;S.cal(fenA?'fener':'fener2',{v:.6})};$('bFen').addEventListener('pointerdown',e=>{e.preventDefault();S.uyan();fenDeg()});
G.bas=k=>{if(!oyna())return;if(k==='f')fenDeg();if(k==='escape')pc.acik?pc.kapat():durdur();const n=+k;if(n&&o.sec?.[n-1]&&!pc.acik){const a=o.sec[n-1];a[3]?DR.tutuyor=true:a[2]()}};addEventListener('keyup',e=>{if(+e.key)DR.tutuyor=false});
// ---------- Oyuncu ----------
const HIZ=2.05,KOS=3.5;
function oyuncu(dt){const[bx,by]=I.bakis(),k=.0052;P.yaw-=bx*k;P.pit=kis(P.pit-by*k,-1.2,1.1);gurultu=Math.max(0,gurultu-dt*6);
  if(mod==='otur'){let a=Math.atan2(Math.sin(P.yaw-PI),Math.cos(P.yaw-PI));P.yaw=PI+kis(a,-2.4,2.4)}if(mod==='delik')P.yaw=P.sy+kis(P.yaw-P.sy,-.35,.35);if(mod==='dolap'){let a=Math.atan2(Math.sin(P.yaw-PI/2),Math.cos(P.yaw-PI/2));P.yaw=PI/2+kis(a,-.5,.5);P.pit=kis(P.pit,-.4,.3)}
  G.sabit=mod!=='gez'||mini;let v=0;if(mod==='gez'&&!mini){const m=I.yuru(),h=(m.k?KOS:HIZ)*hyp(m.x,m.y),s=Math.sin(P.yaw),c=Math.cos(P.yaw);P.v+=(h-P.v)*Math.min(1,dt*9);const l=hyp(m.x,m.y)||1,dx=(m.x*c+m.y*s)/l,dz=(-m.x*s+m.y*c)/l;if(h>.01){P.dx=dx;P.dz=dz}v=P.v;if(v>.05){it((P.dx||0)*v*dt,(P.dz||0)*v*dt);P.git+=v*dt;if(P.git>(v>2.6?1.05:.78)){P.git=0;const dis=!ic();S.cal((dis?'ad_cim':D.oda(P.x,P.z)===2?'ad_beton':'ad_ahsap')+(Math.random()*4|0),{v:v>2.6?.55:.28,y:0});gurultu=Math.max(gurultu,v>2.6?9:v>1?3.4:1.4)}}}else P.v=0;
  P.sal=(P.sal||0)+v*dt*6.5;const g=mod==='otur'?1.24:1.62;P.y+=(g-P.y)*Math.min(1,dt*7);
  if(fenA){pil=Math.max(0,pil-dt/190);if(!pil)fenA=false}else if(o.elektrik)pil=Math.min(1,pil+dt/420)}
const it=(dx,dz)=>Yol.kay(P,dx,dz,.24);
// ---------- Işık ----------
function isik(dt){DR.sim-=dt;let gk=0;if(DR.sim<0){DR.sim=rs(16,38);DR.cak=.5;const u=rs(.8,2.6);setTimeout(()=>oyna()&&(S.hisirti(0,3.2,.8,140,.5),S.hisirti(.2,2.4,.5,90,.4)),u*1000)}if(DR.cak>0){DR.cak-=dt;gk=Math.random()<.65?DR.cak*2:0}D.U.uS.value.set(.085+gk*2.4,.115+gk*2.9,.16+gk*3.6);if(kip!=='son')GOK.setRGB(.004+gk*.09,.006+gk*.11,.01+gk*.15);F.u.sim.value=gk;
  DR.titre=Math.max(0,(DR.titre||0)-dt);const yak=DR.titre>0||DR.c?.f==='av'?.65:1;for(let i=0;i<4;i++){const he=o.elektrik?(Math.random()<.03*(yak<1?6:1)?.55:1)*yak:0;L.v[i]+=(he-L.v[i])*Math.min(1,dt*(o.elektrik?14:30));D.U.uL.value[i].fromArray(D.LAM[i].r).multiplyScalar(L.v[i])}D.U.uD.value.set(1,.8,.5).multiplyScalar(o.elektrik?1:0);D.uGuc.value=o.elektrik?1:.02;
  const ea=o.elektrik&&o.pcAcik;D.kapilar.ekran.material.color.setHex(ea?0x5a96b8:0x050608);{const c=cr.al;if(c?.g.visible&&!ol){const p=c.g.position;ekranI.position.set(p.x+Math.sin(c.g.rotation.y)*.45,1.75,p.z+Math.cos(c.g.rotation.y)*.45);ekranI.color.setHex(0xff2a12);ekranI.intensity=1.1+.3*Math.sin(performance.now()/90)}else{ekranI.position.set(-1.95,1.2,4.95);ekranI.color.setHex(0x7fb6d8);ekranI.intensity=ea?.55:0}}
  const p=kam.position,q=kam.quaternion;fener.intensity=fenA&&!ol?17*(pil<.12?(Math.random()<.3?.3:.8):1):ol?fener.intensity:0;fener.castShadow=true;fener.visible=fener.intensity>0;(ol?fener.position.set(.05,.1,.75):fener.position.set(.16,-.2,.05)).applyQuaternion(q).add(p);fener.target.position.set(0,-.02,-5).applyQuaternion(q).add(p)}
function kapilarG(dt){const e=(a,b,h)=>a+(b-a)*Math.min(1,dt*h),K=Yol.KAPI;DR.arkaA=e(DR.arkaA,DR.arkaH,5);DR.onA=e(DR.onA,DR.onH,5);K.on.acik=DR.onA;K.arka.acik=DR.arkaA;K.on.kilit=DR.kilitOn;K.arka.kilit=DR.kilitArka;const k=D.kapilar;k.arka.rotation.y=DR.arkaA;k.on.rotation.y=DR.onA;k.onS.position.x=DR.kilitOn?2.62:2.46;k.onS.visible=DR.onA<.1;k.arkaS.visible=DR.arkaA<.1;k.arkaS.position.x=DR.kilitArka?.46:.3;k.koli.visible=DR.koli;DR.kepS=Math.max(0,DR.kepS-dt);DR.kep=Math.max(0,DR.kep-dt);const a=DR.kep>0?1:.02;k.kepenk.scale.y=e(k.kepenk.scale.y,a,9);k.kepenk.visible=k.kepenk.scale.y>.03;
  const c=(DR.kilitOn?'':'a')+(DR.kilitArka?'':'b');if(c!==DR.kd){DR.kd=c;$('kOn').className=DR.kilitOn?'':'ac';$('kAr').className=DR.kilitArka?'':'ac'}}
function kamera(dt){if(mod==='delik'){kam.position.set(2.2,1.6,6.25);kam.rotation.set(.12,PI+kis(Math.atan2(Math.sin(P.yaw-P.sy),Math.cos(P.yaw-P.sy)),-.35,.35),0,'YXZ');kam.fov=96}else{const s=Math.sin(P.sal||0)*.022*Math.min(1,P.v/2),n=Math.sin(performance.now()/900)*.004;kam.position.set(P.x+Math.cos(P.yaw)*s*.6,P.y+Math.abs(s)*1.1+n,P.z);sars=Math.max(0,sars-dt*1.4);kam.rotation.set(P.pit+(Math.random()-.5)*.05*sars,P.yaw+(Math.random()-.5)*.05*sars,s*.25,'YXZ');kam.fov=(innerHeight>innerWidth?80:68)-(ol?ol.t*16:0)}kam.updateProjectionMatrix()}
// ---------- Döngü ----------
function saatIs(){const h=Math.floor(o.t/SAAT);if(h!==DR.sh){DR.sh=h;if(h>=SON)return oldu('vakit');if(!DR.yk)sakla();DR.yk=0;S.nota(392,0,1.6,.12,'triangle',{x:.9,z:5.8,m:20});if(!o.D['n'+h]){o.D['n'+h]=1;const N=NOT[h]||[];N.forEach((m,i)=>setTimeout(()=>oyna()&&pc.soz(m),1500+i*5000))}}$('saat').textContent=o.saat();const u=o.t/SAAT;D.kapilar.akrep.rotation.z=u/12*PI*2;D.kapilar.yelkovan.rotation.z=u%1*PI*2}
function ortam(dt){const dis=!ic();S.dinle(P.x,P.z,P.yaw);S.dongu('yagmur',dis?.28:0);D.kapilar.yagmur.visible=dis;S.dongu('ugultu',o.elektrik?(D.oda(P.x,P.z)===2?.14:.03):0);S.dongu('ruzgar',dis?.18:.03);if(!DR.c||!['kar','tep'].includes(DR.c.k))$('nem').style.opacity=0;
  let g=0;for(const k in cr)if(cr[k].g.visible){const p=cr[k].g.position;g=Math.max(g,1-hyp(p.x-P.x,p.z-P.z)/7)}if(DR.final)g=Math.max(g,.7);DR.kork+=(g-DR.kork)*.05;if(S.hazir()>30)S.dongu('kalp',DR.kork>.15?DR.kork*.4:0,.85+DR.kork*.45);$('kor').style.opacity=Math.max(0,DR.kork*.8).toFixed(2)}
let once=0;function kare(ts){requestAnimationFrame(kare);let dt=Math.min(.05,(ts-once)/1000||.016);const ham=ts-once;once=ts;if(kip==='dur'||document.hidden)return;
  if(oyna()){adim(dt);yavas+=ham>30?1:-.5;yavas=Math.max(0,yavas);if(yavas>50&&oran>.85){oran*=.85;yavas=0;boyut()}}else if(ol){oluKare(dt);isik(dt);kamera(dt)}else if(kip==='menu'){const t=ts/1000;DR.arkaA=0;P.x=.6;P.z=1.1;P.y=1.45;P.yaw=PI+.25+.1*Math.sin(t*.13);P.pit=.0;mod='gez';isik(dt);kamera(dt);{const c=cr.gul,a=D.U.uL.value[0].x>.01&&Math.sin(t*.4)>-.75;if(!c.g.visible)c.goster(2.1,4.75,PI-.15);c.g.visible=a;c.g.rotation.y=PI-.35;c.guncelle(dt,{});c.g.visible=a}L.v[0]=Math.sin(t*.4)>-.8?.55:0}
  D.yagmur(dt,kam.position.x,kam.position.z);F.guncelle(dt,kam.position.x,kam.position.z,D.oda(kam.position.x,kam.position.z)>=0,fener.intensity>1,o.elektrik&&kip!=='son'?1:0,innerHeight*oran);ciz2(dt)}
// Yansıma ve bulanıklık telefon yavaşlarsa kapanır (oran düşmüşse)
let yawO=0,bul=0;function ciz2(dt){const iyi=oran>=Math.min(devicePixelRatio||1,1.75)*.8,d=Math.abs(Math.atan2(Math.sin(kam.rotation.y-yawO),Math.cos(kam.rotation.y-yawO)))/Math.max(dt,.008);yawO=kam.rotation.y;const h=ol?.55:oyna()&&d<40?kis((d-1.6)*.16,0,.45):0;bul+=(h-bul)*Math.min(1,dt*14);gozI.visible=gozI.intensity>0;F.yansit(R,sahne,kam,iyi&&(D.oda(kam.position.x,kam.position.z)<0));R.render(sahne,kam);F.bulanik(R,iyi?bul:0)}
function adim(dt){if(!DR.final)o.t+=dt;o.sakin=Math.max(0,(o.sakin||0)-dt);saatIs();if(!oyna())return;oyuncu(dt);dinleBeni(dt);if(!DR.final)sirala(dt);tehlike(dt);if(!oyna())return;pc.guncelle(dt);if(!oyna())return;mini?.guncelle(dt);dugmeler();kapilarG(dt);isik(dt);kamera(dt);ortam(dt);
  $('kolK').hidden=!DR.final?.yer;$('kolB').style.transform=`scaleX(${DR.final?DR.final.kol:0})`;
  $('bFen').classList.toggle('b',fenA);$('pil').style.transform=`scaleX(${pil})`;$('ari').hidden=o.net}
o.adim=adim;
// ---------- Akış ----------
function baslat(k){S.uyan();M.izinAl();D.kapilar.yagmur.visible=false;$('menu').hidden=$('kart').hidden=true;$('hud').hidden=false;kip='oyun';for(const q in cr){cr[q].gizle();cr[q].g.position.y=0}sifirDurum();F.u.sabah.value=0;F.huzme(0);gozI.intensity=0;cevap(null);o.D=k?duzelt(structuredClone(k.D)):yeniGece();o.t=k?k.h*SAAT:0;pil=k?k.pil:1;fenA=false;o.elektrik=o.net=o.pcAcik=true;o.sakin=8;DR.sh=-1;DR.yk=k?1:0;if(k){kayit=k;DR.sh=k.h}else sakla();pc.sifirla();alt('');mod='gez';mini=null;ol=null;sonS='x';P={x:-.8,z:2.6,y:1.62,yaw:PI,pit:-.05,v:0,git:0};G.kilit=0;GOK.set(0x05070a);sahne.fog.color.set(0x05070a);document.body.classList.remove('dolapta');$('delik').hidden=true;D.kapilar.kol.rotation.x=D.kapilar.kol2.rotation.x=.5;S.muzik('')}
const mikYaz=m=>{$('mMik').hidden=!M.var_();$('mMik').querySelector('span').textContent=m||(M.mik.ac&&M.mik.dur==='izinyok'?'Mikrofona izin verilmedi':M.mik.ac?'Dolapta sesimi dinle: açık':'Dolapta sesimi dinle: kapalı')};$('mMik').onclick=async()=>{S.uyan();mikYaz('İzin bekleniyor');const r=await M.degis();mikYaz(r<0?'Mikrofona izin verilmedi':'')};
function durdur(){if(!oyna())return;kip='dur';M.bitir();I.sifir();S.duraklat(true);$('kart').hidden=false;$('kart').className='dur';$('kart').innerHTML=`<h2>${o.saat()}</h2><div><button id="kD">Devam</button><button id="kM" class="ik">Ana ekran</button></div><label>Ses<input id="kS" type="range" min="0" max="100" value="${S.ayar.ses*100}"></label>`;$('kD').onclick=()=>{$('kart').hidden=true;S.duraklat(false);kip='oyun';if(mod==='dolap')M.basla()};$('kM').onclick=()=>{S.duraklat(false);menu()};$('kS').oninput=e=>{S.ayar.ses=e.target.value/100;S.seviye()}}
self.oyunda=()=>kip!=='menu'&&!!o.hazir;
function menu(){kip='menu';mikBit();mikYaz();self.guncelle?.();D.kapilar.yagmur.visible=false;S.sus();S.muzik('');pc.sifirla();document.body.classList.remove('pcde','dolapta');$('kart').hidden=true;$('hud').hidden=true;$('delik').hidden=true;$('menu').hidden=false;sifirDurum();F.u.sabah.value=0;F.huzme(0);gozI.intensity=0;cevap(null);$('nem').style.opacity=0;$('kor').style.opacity=0;o.elektrik=o.pcAcik=true;for(const q in cr){cr[q].gizle();cr[q].g.position.y=0}GOK.set(0x05070a);sahne.fog.color.set(0x05070a);try{kayit=JSON.parse(localStorage.getItem(ANH))}catch{kayit=null}$('mDev').hidden=!kayit;if(kayit)$('mDev').textContent=`${String(kayit.h).padStart(2,'0')}:00’dan devam`;$('mYen').className=kayit?'ik':''}
$('mYen').onclick=()=>baslat(null);$('mDev').onclick=()=>baslat(kayit);$('bDur').innerHTML=sv(IK.dur);$('bFen').insertAdjacentHTML('afterbegin',sv(IK.fen));$('bDur').onclick=durdur;document.addEventListener('visibilitychange',()=>{if(document.hidden)durdur()});
(async()=>{boyut();const y=$('yuz');await Promise.all([D.hazirla(q=>y.style.transform=`scaleX(${q})`),S.yukle('')]);D.kur(sahne);Yol.kur();F.kur(sahne,R);o.kutu=D.KUT;for(const[k,C]of Object.entries({gul:Y.Gul,kon:Y.Kon,kar:Y.Kar,al:Y.Al,tep:Y.Tep,hor:Y.Hor})){cr[k]=new C();sahne.add(cr[k].g)}
  sifirDurum();pc=new Bilgisayar(o);I.kur($('tuval'));for(const g of[true,false])for(const f of[true,false]){gozI.visible=g;fener.visible=f;R.compile(sahne,kam)}kam.position.set(-2.6,1.6,11);kam.rotation.set(-.4,0,0);F.yansit(R,sahne,kam,true);F.yansit(R,sahne,kam,true);$('yuk').hidden=true;menu();o.hazir=1;requestAnimationFrame(kare)})();
if(location.hash==='#dene'){window.oldur=oldu;window.T={o,M,cagir:(k,a)=>TUR[k]?.(a),P:()=>P,DR:()=>DR,kip:()=>kip,mod:()=>mod,cr,pc:()=>pc,mini:()=>mini,koy:(x,z,y,p=0)=>{P.x=x;P.z=z;P.yaw=y;P.pit=p},fen:v=>fenA=v,pil:()=>pil,ciz2,olay:(k,a)=>TUR[k](a),adim,Yol,F,D,kovala,kapiAc,kapiKapa,kilitle,cevapla,telAc,Y,R,sahne,kam,kipYap:k=>kip=k,tut:v=>DR.tutuyor=v,sec:()=>o.sec,baslat,otur,dolap,delik,kepenk,ciz:()=>{isik(.016);kamera(.016);R.render(sahne,kam);return R.info.render.calls}}}
