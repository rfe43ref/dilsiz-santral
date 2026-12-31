// Dolaptayken oyuncunun gerçek sesi. Ses yalnız cihazda ölçülür; kaydedilmez, hiçbir yere gönderilmez
import {cikis,mikKipi} from './ses.js';
const AN='dilsiz-mik';
export const mik={ac:0,dur:'kapali',sev:0,ses:0,konus:0};
try{mik.ac=+(localStorage.getItem(AN)??1)}catch{mik.ac=1}
let ak=null,c=null,an=null,buf=null,ist=0,taban=.006,t=0,tut=0,akC=0;
const yaz=()=>{try{localStorage.setItem(AN,mik.ac)}catch{}};
export const var_=()=>!!navigator.mediaDevices?.getUserMedia;
// Dolaba girince açılır, çıkınca kapanır
export async function basla(){if(!mik.ac||!var_()||ak)return ak?true:false;const n=++ist;mik.dur='bekle';mikKipi(true);try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false}});if(n!==ist){s.getTracks().forEach(q=>q.stop());return false}
    ak=s;c=c||new(window.AudioContext||window.webkitAudioContext)();if(c.state!=='running')await c.resume().catch(()=>{});if(n!==ist)return false;const k=c.createMediaStreamSource(s),y=c.createBiquadFilter(),a=c.createBiquadFilter();y.type='highpass';y.frequency.value=140;a.type='lowpass';a.frequency.value=3400;an=c.createAnalyser();an.fftSize=1024;buf=new Float32Array(1024);k.connect(y);y.connect(a);a.connect(an);taban=.006;t=0;tut=0;akC=0;mik.sev=mik.ses=mik.konus=0;mik.dur='acik';return true}
  catch(e){if(n===ist){mik.dur=e?.name==='NotAllowedError'?'izinyok':'yok';birak(mik.dur)}return false}}
function birak(d){ak?.getTracks().forEach(q=>q.stop());ak=null;an=null;mik.sev=mik.ses=mik.konus=0;mik.dur=d;mikKipi(false)}
export function bitir(){ist++;if(ak||mik.dur==='bekle')birak(mik.ac?'hazir':'kapali')}
// Menüden açınca izin hemen sorulur
export async function degis(){if(mik.ac){mik.ac=0;yaz();bitir();mik.dur='kapali';return 0}mik.ac=1;const o=await basla();bitir();if(!o){mik.ac=0;yaz();return -1}yaz();return 1}
// Oyuna girerken izin bir kez sorulur ki dolaptayken pencere çıkmasın
let sordu=0;export async function izinAl(){if(sordu||!mik.ac||!var_())return;sordu=1;if(await basla())bitir()}
// Dolapta olduğun sürece açık kalır: telefon mikrofonu keserse yeniden açar
let yT=0;export function surdur(dt){if(!mik.ac||mik.dur==='izinyok'||mik.dur==='yok'||mik.dur==='bekle')return;const q=ak?.getAudioTracks()[0];if(q&&q.readyState==='live'&&!q.muted&&c.state==='running'){yT=0;return}if((yT+=dt)<1)return;yT=0;if(q&&q.readyState==='live'){c.resume().catch(()=>{});return}bitir();basla()}
// mik.ses: 0 sessiz, 1 fısıltı, 2 konuşma, 3 bağırma
export function olc(dt){if(!an){return}t+=dt;an.getFloatTimeDomainData(buf);let q=0;for(const v of buf)q+=v*v;const r=Math.sqrt(q/buf.length);
  // Oyunun hoparlörden çıkan sesi eşiği yükseltir, seninki sayılmaz
  akC=Math.max(cikis(),akC*Math.exp(-dt*5));if(t<.6){taban=Math.max(.003,Math.min(.03,taban+(r-taban)*.2));return}
  if(r<taban*2)taban=Math.max(.003,taban+(r-taban)*Math.min(1,dt*.8));const e=Math.max(.014,taban*3)+akC*.35;mik.sev+=(Math.min(1,Math.max(0,(r-e*.5)/(e*6)))-mik.sev)*Math.min(1,dt*14);
  if(r>e)tut=Math.min(.6,tut+dt);else tut=Math.max(0,tut-dt*1.5);mik.ses=tut<.12?0:r>e*6?3:r>e*2.2?2:1;mik.konus=mik.ses>1?mik.konus+dt:Math.max(0,mik.konus-dt*.5)}
// Deneme için: mikrofonu dışarıdan kesilmiş gibi yapar
export const kes=()=>ak?.getTracks().forEach(q=>q.stop()),kesik=()=>ak?.getAudioTracks()[0]?.readyState;
