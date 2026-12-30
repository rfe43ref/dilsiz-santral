// Masadaki bilgisayar: Dizin, notlar, santral işi, depo, mesajlar, parazit ve kesme kodu
import {SITE,URUN,HAT,ARAMA} from './siteler.js';
import * as S from './ses.js';
import {Devre,Frekans,Sira} from './mini.js';
const $=i=>document.getElementById(i),rs=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rs(a,b+1)),sc=L=>L[Math.random()*L.length|0],kar=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};
const ses=(a,v=.5)=>S.cal(a,{v,y:0,r:.02});
// Para bitmez: depo hep açık, üstte sonsuz işareti durur. false olunca para yeniden sayılır
const SINIRSIZ=true,SONSUZ='M12 12c-2.2-3-3.9-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2.1 0 3.8-1.5 6-4.5s3.9-4.5 6-4.5a4.5 4.5 0 0 1 0 9c-2.1 0-3.8-1.5-6-4.5z';
// Altı parça altı ayrı sitede durur
const dagit=n=>{const L=SITE.filter(s=>s.an!==0).map(s=>s.id),r=[];while(r.length<n)r.push(L.splice(Math.random()*L.length|0,1)[0]);return r};
export const yeniGece=()=>{const Y=dagit(6);return{v:2,coin:12,ank:Y.map((site,i)=>({n:i+1,kod:String(ri(100,999)),site})),bul:{},urun:{},yolda:[],gez:{},saatli:{},mes:[],oku:0}};
// Eski kayıtlarda parçalar tek sitedeydi: bulunanlar kalır, yerleri dağıtılır
export const duzelt=D=>{if(D.v!==2){const Y=dagit(6);D.ank.forEach((a,i)=>a.site=Y[i]);D.gez={};D.v=2}return D};
const SIM={göz:'<path d="M10 60q50-46 100 0q-50 46-100 0z"/><circle cx="60" cy="60" r="16"/><circle cx="60" cy="60" r="5"/>',saat:'<circle cx="60" cy="60" r="44"/><path d="M60 26v34l22 14M60 10v8M60 102v8"/>',zar:'<rect x="22" y="22" width="76" height="76"/><circle cx="42" cy="42" r="6"/><circle cx="78" cy="78" r="6"/><circle cx="60" cy="60" r="6"/>',dalga:'<path d="M6 60h18l8-32 14 64 14-78 14 70 10-38 6 14h24"/>',üçgen:'<path d="M60 14l48 86H12z"/><path d="M60 46v26M60 84v4"/>'};
const IK={diz:'M4 5h16v14H4zM4 9h16',mar:'M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9',san:'M5 4l4 1 1 4-2 2a12 12 0 0 0 5 5l2-2 4 1 1 4c-8 3-18-7-15-15z',mes:'M3 6h18v12H3zM3 6l9 7 9-7',alg:'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12l6-5M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',kap:'M6 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8.500 8L20 18M8.500 16L20 6'};
const UI={pil:'M3 8h15v8H3zM18 11h3v2h-3M7 12h5',kilit:'M4 10h13v4H4zM17 8h3v8h-3zM8 10V7',alg:IK.alg,sim:'M13 3L6 13h5l-1 8 8-11h-6z',fen:'M4 9h9v6H4zM13 9l5-3v12l-5-3M20 12h2',suz:'M4 5h16l-6 8v6l-4-2v-4z',ant:'M12 11v10M7 6a7 7 0 0 0 0 9M17 6a7 7 0 0 1 0 9M12 9a1.500 1.500 0 1 0 .1 0',buy:'M10 4a6 6 0 1 0 .1 0M14.500 14.500L20 20'};
const SI={defter:'M12 3a6 6 0 0 1 6 6v5l2 3H4l2-3V9a6 6 0 0 1 6-6zM10 20h4',saatci:'M12 5a8 8 0 1 0 .1 0M12 9v4l3 2M10 2h4',cark:'M4 5h13v14H4zM8 5v14M13 5v14M17 9h3V5',gol:'M3 13q3-3 6 0t6 0 6 0M3 18q3-3 6 0t6 0 6 0M12 10V3l5 4z',ses:'M5 4l4 1 1 4-2 2a12 12 0 0 0 5 5l2-2 4 1 1 4c-8 3-18-7-15-15z',terzi:'M5 19L19 5M17 3l4 4M5 19c-3-6 6-3 3-9',kuyu:'M4 12h16v8H4zM6 12V5h12v7M12 5v5M10 10h4',dis:'M7 4c2 0 3 1 5 1s3-1 5-1c5 2 1 9 0 12-1 6-3 4-3 0 0-3-4-3-4 0 0 4-2 6-3 0C6 13 2 6 7 4z',harita:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',cocuk:'M12 9a6 6 0 1 0 .1 0M6 9a3 3 0 1 1 4-4M18 9a3 3 0 1 0-4-4M9.500 14h.1M14.500 14h.1M10 18h4',mum:'M9 11h6v10H9zM12 11V8M12 8c-3-2 0-4 0-6 0 2 3 4 0 6z',kasap:'M4 9l2-5h12l2 5zM5 9v11h14V9M5 13h14M5 16h14',ayna:'M12 3a6 8 0 1 0 .1 0M12 19v3M8 22h8M9 9l4-4',tren:'M6 4h12v13H6zM6 11h12M9 14h.1M15 14h.1M8 17l-2 4M16 17l2 4',arsiv:'M5 7h14l-1 14H6zM3 7h18M9 7V4h6v3M10 11v6M14 11v6',radyo:'M3 9h18v11H3zM6 9l10-6M8 14.500a2 2 0 1 0 .1 0M14 13h4M14 16h4',mek:'M3 6h18v12H3zM3 6l9 7 9-7',ruya:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM16 4h4l-4 5h4',cam:'M5 3h14v18H5zM12 3v18M5 12h14',liste:'M5 4h14v16H5zM8 9l1 1 2-2M8 15l1 1 2-2M14 9h2M14 15h2',sis:'M9 9h6l2 12H7zM9 9V5h6v4M3 5l4 1M21 5l-4 1',o1:'M10 14l-2 2a3 3 0 0 1-4-4l3-3M14 10l2-2a3 3 0 0 1 4 4l-3 3M9 5v2M15 17v2',o2:'M4 20h4v-4h4v-4h4V8h4',o3:'M9 9a5 5 0 1 0 .1 0M15 9a5 5 0 1 0 .1 0M12 6l2-3',o4:'M3 3h18v18H3zM8 8h8v8H8zM3 3l5 5M21 3l-5 5M3 21l5-5M21 21l-5-5',o5:'M6 12c4-6 10-5 13 0-3 5-9 6-13 0zM6 12L2 8v8zM15 11h.1'};
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,GUC='M12 3v9M6.5 6.5a8 8 0 1 0 11 0',CIK='M5 5l14 14M19 5L5 19',GERI='M15 5l-7 7 7 7',APP=[['diz','Dizin'],['san','Santral'],['mar','Depo'],['mes','Mesajlar'],['alg','Algıç','algic'],['kap','Şifre']];
const D2=D=>{const L=D.ank.filter(a=>!D.bul[a.n]);return L.length?sc(L):null};
export class Bilgisayar{
  constructor(o){this.o=o;this.k=$('pc');this.gir=-1;this.sifirla();
    // Basılan düğme parmak inerken akılda tutulur: çubuk o sırada yeniden çizilse de dokunuş kaybolmaz
    const yap=q=>{if(!this.acik)return;S.uyan();ses('mklik',.35);const[a,...p]=q.split('|');this[a]?.(...p)};let bs=null,ye=0;
    this.k.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-e]');ye=0;bs=b&&!b.disabled?{id:e.pointerId,q:b.dataset.e,x:e.clientX,y:e.clientY}:null});
    addEventListener('pointerup',e=>{const b=bs;if(!b||b.id!==e.pointerId)return;bs=null;if(Math.hypot(e.clientX-b.x,e.clientY-b.y)<18){ye=1;yap(b.q)}});
    addEventListener('pointercancel',()=>{bs=null});
    addEventListener('touchend',e=>{if(ye){ye=0;if(e.cancelable)e.preventDefault()}},{passive:false});
    this.k.addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b&&!b.disabled&&e.detail===0)yap(b.dataset.e)})}
  sifirla(){this.mini?.bitir(null);this.app='masa';this.say=null;this.kay=this.alt=this.rs=0;this.yuk=0;this.par=null;this.parT=45;this.gir=-1;this.cag=null;this.cagT=4;this.acik=false;this.k.hidden=true;$('pcSal').hidden=true}
  get D(){return this.o.D}
  var(u){return !!this.D.urun[u]}
  ac(){this.acik=true;this.k.hidden=false;document.body.classList.add('pcde');this.ciz()}
  kapat(){this.acik=false;this.k.hidden=true;document.body.classList.remove('pcde')}
  kalk(){this.o.masadanBak()}
  guc(){this.o.pcGuc(!this.o.pcAcik);this.ciz()}
  panik(){this.o.panik()}
  git(a){this.app=a;if(a==='mes')this.D.oku=0;this.ciz()}
  para(n){if(!SINIRSIZ)this.D.coin=Math.max(0,Math.round(this.D.coin+n));this.ust()}
  yeter(f){return SINIRSIZ||this.D.coin>=f}
  soz(m){this.D.mes.push({m,t:this.o.saat()});this.D.oku++;ses('mesaj',.45);if(this.acik)this.app==='mes'?this.git('mes'):this.ciz()}
  dak(){return(this.o.t/this.o.SAAT%1)*60}
  acikMi(s){return!s.o&&(!s.w||s.w.some(([a,b])=>this.dak()>=a&&this.dak()<b))}
  apps(){return APP.filter(a=>!a[2]||this.var(a[2]))}
  ust(){const u=$('pcUst');if(!u||!this.acik)return;const h=`<button data-e="git|masa" class="bas" aria-label="Masaüstü">${sv('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z')}</button><div class="app">${this.apps().map(a=>`<button data-e="git|${a[0]}" class="${this.app===a[0]?'se':''}" aria-label="${a[1]}">${sv(IK[a[0]])}${a[0]==='mes'&&this.D.oku?`<i>${this.D.oku}</i>`:''}</button>`).join('')}</div><div class="dr"><span class="cn"${SINIRSIZ?' role="img" aria-label="Sınırsız para"':''}>${sv('M12 4a8 8 0 1 0 .1 0M10 8v8h2a4 4 0 0 0 0-8z')}${SINIRSIZ?sv(SONSUZ):this.D.coin}</span><b>${this.o.saat()}</b><button data-e="panik" class="pn" aria-label="Kepenk düğmesi"></button><button data-e="guc" aria-label="Bilgisayarı kapat">${sv(GUC)}</button><button data-e="kalk" aria-label="Ekrandan kalk">${sv(CIK)}</button></div>`;const y=h.replace(/<b>.*?<\/b>/,'');if(y!==this.ustH||!u.querySelector('.cn')){u.innerHTML=h;this.ustH=y}else u.querySelector('.dr b').textContent=this.o.saat()}
  a_masa(){return`<div class="kay msu">${this.apps().map(a=>`<button data-e="git|${a[0]}" class="sim a-${a[0]}"><em>${sv(IK[a[0]])}${a[0]==='mes'&&this.D.oku?`<i>${this.D.oku}</i>`:''}</em><span>${a[1]}</span></button>`).join('')}</div>`}
  ciz(){if(!this.acik)return;const g=$('pcGov');if(!this.o.elektrik||!this.o.pcAcik){this.ustKapali();g.className='';g.innerHTML=`<div class="kara">${this.o.elektrik?'<button data-e="guc" class="buy" aria-label="Bilgisayarı aç"><svg viewBox="0 0 24 24"><path d="M12 3v9M6.5 6.5a8 8 0 1 0 11 0"/></svg></button>':''}</div>`;return}
    this.ust();if(this.mini)return;const y=g.querySelector('.kay')?.scrollTop||0,eski=g.dataset.a;g.dataset.a=this.app;g.className=this.app==='masa'?'':'pen';const A=APP.find(a=>a[0]===this.app);g.innerHTML=(A?`<div class="bsl2">${sv(IK[A[0]])}<b>${A[1]}</b><button data-e="git|masa" aria-label="Pencereyi kapat">${sv(CIK)}</button></div>`:'')+this['a_'+this.app]();if(eski===this.app&&(this.app!=='diz'||!this.say)){const k=g.querySelector('.kay');if(k)k.scrollTop=y}if(this.app==='mes')g.querySelector('.kay').scrollTop=1e6}
  ustKapali(){$('pcUst').innerHTML='<div class="app"></div><div class="dr"><button data-e="kalk" aria-label="Ekrandan kalk"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'}
  bagYok(){return this.o.net?'':'<div class="kay sfe"><p class="hata">Telefon hattı koptu.</p><p>Bahçedeki direğin kutusundan onar.</p></div>'}
  a_diz(){const b=this.bagYok();if(b)return b;const s=this.say;if(this.yuk>0)return'<div class="kay sfe"><p class="yuk">Bağlanıyor<i></i></p></div>';
    if(!s)return`<div class="kay sit">${SITE.map(s=>{const a=this.var('buyutec')&&this.D.ank.find(a=>a.site===s.id&&!this.D.bul[a.n]),w=this.D.saatli[s.id]&&s.w;return`<button data-e="sayfa|${s.id}" class="sim ${this.D.gez[s.id]?'gz':''} ${a?'anh':''}"><em>${sv(SI[s.id])}</em><span>${s.ad}${w?`<small>${s.w.map(q=>`:${String(q[0]).padStart(2,'0')}-:${String(q[1]).padStart(2,'0')}`).join(' ')}</small>`:''}</span></button>`}).join('')}</div>`;
    const P=this.D.ank.filter(a=>a.site===s.id);
    const cu=`<div class="cub"><button data-e="geri" aria-label="Geri">${sv(GERI)}</button><span>${s.u}</span><button data-e="kaynak" class="${this.kay?'se':''}" aria-label="Kaynak kodu">${sv('M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16')}</button></div>`;
    if(this.kay)return cu+`<div class="kay kyn"><pre>${this.kod(s)}</pre></div>`;
    return cu+`<div class="kay sfe s-${s.id}"><div class="rsm" role="button" data-e="resim" aria-label="Sayfadaki resim"><svg viewBox="0 0 120 120">${SIM[s.s]}</svg></div><h1>${s.ad}</h1>${s.m.map(p=>`<p>${p}</p>`).join('')}${P.length?`<div class="prc">${P.map(a=>`<button class="ht ${this.D.bul[a.n]?'al':''}" data-e="al|${a.n}"><b>${a.n}</b>${a.kod}</button>`).join('')}</div>`:''}</div>`}
  kod(s){const h=t=>t.replace(/</g,'&lt;'),r=[`<html lang="tr">`,`<head>`,`  <title>${s.ad}</title>`,`  <meta name="sunucu" content="${s.u}">`,`  <link rel="stil" href="/${s.id}.css">`,`</head>`,`<body class="${s.s}">`,`  <img src="/${s.id}/simge.svg" alt="">`,`  <h1>${s.ad}</h1>`].map(h);
    s.m.forEach((p,i)=>{r.push(h(`  <p>${p.replace(/<[^>]+>/g,'').slice(0,60)}...</p>`));if(i===1)r.push(h(`  <script src="/${s.id}/say.js"></script>`));});r.push(h('</body>'),h('</html>'));return r.map((x,i)=>`<i>${i+1}</i>${x}`).join('\n')}
  sayfa(id){const s=SITE.find(s=>s.id===id);this.say=s;this.kay=0;this.alt=0;this.rs=0;this.yuk=this.var('anten')?rs(.3,.7):rs(1.2,2.6);this.ciz()}
  geri(){if(this.kay)this.kay=0;else this.say=null;this.ciz()}
  kaynak(){this.kay=this.kay?0:1;this.ciz()}
  resim(){this.rs=(this.rs||0)+1;const r=$('pcGov').querySelector('.rsm');r?.classList.remove('kay2');void r?.offsetWidth;r?.classList.add('kay2');}
  al(n){const a=this.D.ank[n-1];if(this.D.bul[n])return;this.D.bul[n]=a.kod;ses('onay',.6);S.nota(660,0,.5,.12,'triangle');S.nota(880,.12,.7,.12,'triangle');this.ciz();if(Object.keys(this.D.bul).length===6)setTimeout(()=>this.soz('Altısı da tamam. Şifre penceresinden gönder. Karşıdaki sana başka bir düğme de gösterecek. Ona basma.'),1500)}
  a_mes(){return`<div class="kay sfe msj">${this.D.mes.map(c=>`<p><b>Neriman</b><small>${c.t}</small><br>${c.m}</p>`).join('')||'<p>Mesaj yok.</p>'}</div>`}
  a_mar(){const b=this.bagYok();if(b)return b;const D=this.D;return`<div class="kay sfe"><ul class="mr">${URUN.map(u=>{const v=D.urun[u.id]&&!u.t,y=D.yolda.includes(u.id);return`<li><em>${sv(UI[u.i])}</em><div><b>${u.ad}</b><p>${u.a}</p></div>${v?'<span>Sende</span>':y?'<span>Yolda</span>':`<button class="bt" data-e="satinal|${u.id}" ${this.yeter(u.f)?'':'disabled'}>${u.f}</button>`}</li>`}).join('')}</ul></div>`}
  satinal(id){const u=URUN.find(u=>u.id===id),D=this.D;if(!this.yeter(u.f)||D.yolda.includes(id)||D.urun[id]&&!u.t)return;this.para(-u.f);ses('para2',.5);if(u.el){D.yolda.push(id);this.o.siparis()}else{D.urun[id]=1;ses('onay',.5)}this.ciz()}
  // ---- Santral işi ----
  a_san(){const b=this.bagYok();if(b)return b;const c=this.cag;return`<div class="kay snt"><div class="arn">${c?`<div class="sr"><i id="csr"></i></div><p>${c.m}</p>`:`<p class="bos">${this.son||'Hat boş'}</p>`}</div><div class="fis">${Object.entries(HAT).map(([k,h])=>`<button data-e="bagla|${k}" ${c?'':'disabled'}>${sv(h[1])}<span>${h[0]}</span></button>`).join('')}</div><button class="kpt" data-e="bagla|sifir" ${c?'':'disabled'} aria-label="Telefonu kapat">${sv('M3 14c5-6 13-6 18 0l-3 3-4-2v-3a9 9 0 0 0-4 0v3l-4 2z')}</button></div>`}
  bagla(k){const c=this.cag;if(!c)return;this.cag=null;this.cagT=rs(2.5,5);if(k===c.k){const n=k==='sifir'?8:ri(4,6);this.para(n);this.son=k==='sifir'?'Kapattın':'Bağlandı'+(SINIRSIZ?'':', +'+n);this.isT=(this.isT||0)+1;if(this.isT%5===0){const L=D2(this.D);if(L)this.soz(`İşini iyi yapıyorsun. Bir parça ${SITE.find(s=>s.id===L.site).ad} sayfasında.`)}ses(k==='sifir'?'mandal':'tik',.7)}else if(c.k==='sifir'){this.son='...';this.o.hatSifir()}else{this.para(-3);this.son='Yanlış hat';ses('red',.5)}this.ciz()}
  // ---- Algıç ----
  a_alg(){return`<div class="kay hrt"><svg viewBox="-6 -9 12 19"><path class="dv" d="M-4 6H4V0H5V-6H-5V0H-4zM-4 0H-.7M.7 0H4M-1 0V-2.500M-1-3.500V-6M1 0V-2.500M1-3.500V-6"/><g id="nok"></g></svg></div>`}
  // ---- Hat 0 ----
  a_kap(){const D=this.D,n=Object.keys(D.bul).length;return`<div class="kay sfe kpi"><div class="kk">${D.ank.map(a=>`<div class="${D.bul[a.n]?'v':''}"><b>${a.n}</b><span>${D.bul[a.n]||'···'}</span><small>${D.bul[a.n]?SITE.find(s=>s.id===a.site).ad:'&nbsp;'}</small></div>`).join('')}</div>${this.gir>=0?`<div class="ilr"><i style="width:${Math.min(100,this.gir*100)}%"></i></div>`:`<div class="iki"><button class="bt k" data-e="bitir" ${n<6||!this.o.net?'disabled':''}>Hattı kes</button>${n===6?'<button class="bt b" data-e="birles">Hattı bağla</button>':''}</div>`}</div>`}
  bitir(){if(Object.keys(this.D.bul).length<6)return;this.gir=0;ses('uyari',.5);this.ciz()}
  birles(){this.o.baglandi()}
  // ---- Parazit ----
  parazit(){this.par={t:15};S.hisirti(0,1.2,.5,3000,.5);ses('uyari',.6);this.parCiz()}
  parCiz(){if(!this.par||this.mini)return;$('pcSal').hidden=false;$('pcSal').innerHTML=`<button data-e="savun" aria-label="Paraziti temizle">${sv('M4 5h16v11H4zM8 20h8M7 9l2 2-2 2M11 13h5')}</button><div class="sr"><i id="psr"></i></div>`}
  savun(){if(!this.par)return;this.par=null;$('pcSal').hidden=true;this.oyna(1+this.o.saatNo()*.35).then(k=>{if(k===null)return;if(k){this.para(5);ses('onay',.6)}else this.parKayip();this.ciz()})}
  parKayip(){const B=Object.keys(this.D.bul);if(B.length>1&&this.gir<0&&Math.random()<.45){delete this.D.bul[sc(B)];this.app='kap'}else this.para(-Math.max(4,Math.round(this.D.coin*.35)));this.gir=-1;ses('red',.8);S.hisirti(0,.8,.7,2200,.4);document.body.classList.add('bzk');setTimeout(()=>document.body.classList.remove('bzk'),700);this.ciz()}
  oyna(z){return new Promise(o=>{this.mini=new(sc([Devre,Frekans,Sira]))($('pcMin'),z,k=>{this.mini=null;o(k)})})}
  // ---- Zaman ----
  kesildi(){this.mini?.bitir(null);this.par=null;$('pcSal').hidden=true;this.gir=-1;this.yuk=0;this.cag=null;this.cagT=6;this.ciz()}
  guncelle(dt){const o=this.o,D=this.D;if(!o.elektrik||!o.pcAcik)return;
    if((this.dkT=(this.dkT||0)+dt)>1){this.dkT=0;if(this.acik)this.ust()}
    if(this.yuk>0&&(this.yuk-=dt)<=0){this.yuk=0;if(!this.acikMi(this.say)){if(this.say.w)D.saatli[this.say.id]=1;ses('red',.4);this.say=null}else D.gez[this.say.id]=1;this.ciz()}
    if(!o.net)return;
    if(this.app==='san'&&this.acik&&!this.mini){if(this.cag){this.cag.t-=dt;const e=$('csr');if(e)e.style.transform=`scaleX(${Math.max(0,this.cag.t/this.cag.T)})`;if(this.cag.t<=0){this.cag=null;this.cagT=3;this.son='Kapandı';this.ciz()}}else if((this.cagT-=dt)<=0){const s=Math.random()<.16+.05*o.saatNo(),a=sc(ARAMA.filter(a=>(a[1]==='sifir')===s&&a[0]!==this.sonA));this.sonA=a[0];const T=11-o.saatNo();this.cag={m:a[0],k:a[1],t:T,T};S.nota(620,0,.12,.1,'square');S.nota(620,.2,.12,.1,'square');this.ciz()}}
    if(this.app==='alg'&&this.acik){const g=$('nok');if(g)g.innerHTML=o.izler().map(([x,z,k])=>`<circle class="${k}" cx="${x}" cy="${z}" r=".32"/>`).join('')}
    if(this.gir>=0){this.gir+=dt/10;if(this.app==='kap'&&this.acik){const e=$('pcGov').querySelector('.ilr i');if(e)e.style.width=Math.min(100,this.gir*100)+'%'}if(this.gir>=1){this.gir=-1;o.kesmeBitti();return}}
    if(this.mini)this.mini.guncelle(dt);
    else if(!o.sakin){if(this.par){this.par.t-=dt;const e=$('psr');if(e)e.style.transform=`scaleX(${Math.max(0,this.par.t/15)})`;if(this.par.t<=0){this.par=null;$('pcSal').hidden=true;this.parKayip()}}else if((this.parT-=dt)<=0){this.parT=(rs(55,80)-o.saatNo()*6)*(this.var('suz')?1.8:1);this.parazit()}}
  }
}
