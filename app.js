{
const $=s=>document.querySelector(s);
const app=$('#app');
const DK='#2b2147';
const COL={
 red:{tr:'kırmızı',hex:'#e53935',obj:'apple'},
 blue:{tr:'mavi',hex:'#1e7be0',obj:'fish'},
 yellow:{tr:'sarı',hex:'#fdd22b',obj:'banana'},
 green:{tr:'yeşil',hex:'#3fa34d',obj:'leaf'},
 orange:{tr:'turuncu',hex:'#fb8c00',obj:'carrot'},
 purple:{tr:'mor',hex:'#8e3fbf',obj:'grapes'},
 pink:{tr:'pembe',hex:'#f472b6',obj:'pig'}
};
const OB={
 apple:{en:'apple',tr:'elma',d:f=>`<path class="b" d="M50 30c-8-8-30-8-32 14-2 22 14 42 24 42 4 0 6-2 8-2s4 2 8 2c10 0 26-20 24-42-2-22-24-22-32-14z" fill="${f}"/><path d="M50 30c0-8 2-14 6-18" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M55 21c6-8 16-9 21-5-6 7-15 9-21 5z" fill="#43a047" stroke="${DK}" stroke-width="2"/><ellipse cx="32" cy="48" rx="5" ry="10" fill="#fff" opacity=".45"/>`},
 banana:{en:'banana',tr:'muz',d:f=>`<path class="b" d="M18 24c2 34 26 58 64 50 5-1 5-8 0-8-30 3-48-14-54-42-1-6-10-6-10 0z" fill="${f}"/><path d="M15 26l-3-10 9 3z" fill="#6d4c41" stroke="${DK}" stroke-width="2"/><path d="M30 40c6 14 18 24 34 27" stroke="#0002" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 leaf:{en:'leaf',tr:'yaprak',d:f=>`<path class="b" d="M18 84C16 44 44 16 86 14c2 40-26 70-68 70z" fill="${f}"/><path d="M14 90l6-8M22 80C40 60 58 40 78 22" stroke="${DK}" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 carrot:{en:'carrot',tr:'havuç',d:f=>`<path d="M50 34C46 22 40 14 30 10M50 34c0-12 2-20 8-28M50 34c4-10 12-16 22-16" stroke="#43a047" stroke-width="6" fill="none" stroke-linecap="round"/><path class="b" d="M32 34h36c3 0 4 3 3 5L53 92c-1 3-5 3-6 0L29 39c-1-2 0-5 3-5z" fill="${f}"/><path d="M38 50h8M50 62h8M43 76h6" stroke="#0003" stroke-width="3" stroke-linecap="round"/>`},
 grapes:{en:'grapes',tr:'üzüm',pl:1,d:f=>`<path d="M50 26c0-8 4-14 10-18" stroke="#6d4c41" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 18c8-6 18-4 22 2-8 4-16 4-22-2z" fill="#43a047" stroke="${DK}" stroke-width="2"/>${[[40,34],[60,34],[30,50],[50,50],[70,50],[40,66],[60,66],[50,82]].map(([x,y])=>`<circle class="b" cx="${x}" cy="${y}" r="11" fill="${f}"/>`).join('')}`},
 fish:{en:'fish',tr:'balık',d:f=>`<path class="b" d="M72 50L92 32V68z" fill="${f}"/><path class="b" d="M10 50C24 26 58 22 76 46v8C58 78 24 74 10 50z" fill="${f}"/><circle cx="28" cy="46" r="4" fill="${DK}"/><path d="M44 34c5 9 5 23 0 32" stroke="#0003" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 pig:{en:'pig',tr:'domuzcuk',d:f=>`<path class="b" d="M26 32l-6-18 20 8zM74 32l6-18-20 8z" fill="${f}"/><circle class="b" cx="50" cy="54" r="32" fill="${f}"/><ellipse cx="50" cy="64" rx="13" ry="9" fill="#0001" stroke="${DK}" stroke-width="2.5"/><circle cx="45" cy="64" r="2.5" fill="${DK}"/><circle cx="55" cy="64" r="2.5" fill="${DK}"/><circle cx="37" cy="46" r="3.5" fill="${DK}"/><circle cx="63" cy="46" r="3.5" fill="${DK}"/>`}
};
const objSvg=(o,f)=>`<svg class="ob" viewBox="0 0 100 100" aria-hidden="true">${OB[o].d(f)}</svg>`;
const ALL=Object.keys(COL);
const AGES={
 'yas-1-2':{n:'1–2 yaş',t:'Dinle ve dokun',c:'#ffdf8a',rate:.78,cols:['red','blue','yellow','green'],acts:['balloons','splash','song'],
  d:'Tek kelime, bol tekrar ve şarkılar. Dokun, sesi duy; yanlış cevap yok.',
  note:'Bu yaşta amaç kelimeyi duymak ve sevmek. Ekranda hep tek kelime söylenir, yanlış cevap yoktur. Kucağınıza alın, kelimeyi siz de tekrar edin ve evde aynı renkte bir eşyayı gösterin. Günde 5–10 dakika yeter.'},
 'yas-3-4':{n:'3–4 yaş',t:'Bul ve eşleştir',c:'#a9dcff',rate:.86,cols:['red','blue','yellow','green','orange','purple','pink'],acts:['find','whatcolor','song'],
  d:'Soruyu dinle, doğru cevabı bul. Eşleştirme oyunları ve el çırpmalı şarkılar.',
  note:'Çocuk sesi dinleyip seçim yapar. Yanlışta ceza yok: dokunduğu rengin adı söylenir ve tekrar denenir. Doğru cevap arttıkça seçenek 2\'den 4\'e çıkar. Üstteki hoparlör soruyu yeniden okur.'},
 'yas-5-6':{n:'5–6 yaş',t:'Dinle, oku, uygula',c:'#ffc2d6',rate:.95,cols:ALL,acts:['colorit','mix','song'],
  d:'Tam cümleleri anla, kelimeleri oku, oyunlarla ve dansla uygula.',
  note:'Bu yaşta tam cümle dinlenir: "Color the apple green!" gibi talimatı anlayıp uygular. Karıştırma oyununda orange, purple, pink, gray gibi 10 yeni renk keşfedilir, bulunanlar bu cihazda saklanır.'}
};
const ACTS={
 balloons:{tr:'Balonlar',h:'Balona dokun, rengini İngilizce duy.'},
 splash:{tr:'Boya sıçrat',h:'Ekrana dokun, boya sıçrasın. Alttan renk seçilebilir.'},
 song:{tr:'Renk şarkısı',h:'Oynat\'a bas, birlikte söyleyin ve el çırpın.'},
 find:{tr:'Rengi bul',h:'Soruyu dinle, doğru renge dokun.'},
 whatcolor:{tr:'Bu ne renk?',h:'Resme bak, rengini seç.'},
 colorit:{tr:'Söyleneni boya',h:'Önce boya seç, sonra söylenen resme dokun.'},
 mix:{tr:'Renk karıştır',h:'İki boya seç, kasede karışsın.'},
 dance:{tr:'Şarkılar ve dans',h:'Müziği aç, birlikte dans edin.'}
};
const PAINTS={red:'#e53935',yellow:'#fdd22b',blue:'#1e7be0',white:'#ffffff',black:'#2a2533'};
const MIX=[['red+yellow','orange','#fb8c00','turuncu'],['blue+red','purple','#8e3fbf','mor'],['red+white','pink','#f9a8d4','pembe'],['black+red','dark red','#8b1a1a','koyu kırmızı'],['blue+yellow','green','#3fa34d','yeşil'],['white+yellow','light yellow','#fff3a3','açık sarı'],['black+yellow','olive','#7d7a22','zeytin yeşili'],['blue+white','light blue','#93c5fd','açık mavi'],['black+blue','navy blue','#1e2a6b','lacivert'],['black+white','gray','#9ca3af','gri']];

/* ---------- state ---------- */
const S={slow:false,music:true,voice:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('hoppily-set-v1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hoppily-set-v1',JSON.stringify({slow:S.slow,music:S.music,voice:S.voice}))}catch(e){}};
const CFG=window.HOPPILY_CONFIG||{};
const sb=(window.supabase&&CFG.supabaseUrl&&/^https:\/\//.test(CFG.supabaseUrl))?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
const LS='hoppily-demo-kids-v1';
const lsGet=()=>{try{const a=JSON.parse(localStorage.getItem(LS)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const lsSet=a=>{try{localStorage.setItem(LS,JSON.stringify(a))}catch(e){}};
const local={list:async()=>lsGet(),put:async k=>{const a=lsGet();const i=a.findIndex(x=>x.id===k.id);if(i<0)a.push(k);else a[i]=k;lsSet(a)},del:async id=>lsSet(lsGet().filter(x=>x.id!==id))};
let session=null;
const dbStore={
 list:async()=>{const {data,error}=await sb.from('kids').select('id,data').order('created_at');if(error)throw error;return (data||[]).map(r=>Object.assign({},r.data,{id:r.id})).filter(k=>k.name)},
 put:async k=>{const d=JSON.parse(JSON.stringify(k));delete d.id;const {error}=await sb.from('kids').upsert({id:k.id,user_id:session.user.id,data:d,updated_at:new Date().toISOString()});if(error)throw error},
 del:async id=>{const {error}=await sb.from('kids').delete().eq('id',id);if(error)throw error}};
let auth={state:'loading',name:'',email:''},store=null,KIDS=[],kid=null,editing=null,pendingRoute='';
const K=()=>kid||{stars:0,found:[]};
let saveT=null;
function saveKid(){if(!kid||!store)return;clearTimeout(saveT);const k=kid,st=store;saveT=setTimeout(()=>{Promise.resolve(st.put(k)).catch(()=>{})},1200)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ageOf(k){const d=new Date();let m=(d.getFullYear()-k.by)*12+(d.getMonth()+1-k.bm);if(m<0)m=0;return{y:Math.floor(m/12),m:m%12}}
function ageTxt(k){const a=ageOf(k);return a.y?`${a.y} yaş${a.m?' '+a.m+' ay':''}`:`${a.m} aylık`}
function grpOf(k){if(k.grp&&AGES[k.grp])return k.grp;const y=ageOf(k).y;return y<3?'yas-1-2':y<5?'yas-3-4':'yas-5-6'}
const newId=()=>(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
async function setSession(s){session=s||null;
 if(session){store=dbStore;const m=session.user.user_metadata||{};auth={state:'in',name:m.name||'',email:session.user.email||''};
  try{KIDS=await store.list()}catch(e){KIDS=[]}
  if(kid&&!KIDS.find(k=>k.id===kid.id))kid=null}
 else if(auth.state==='demo'){return}
 else{store=null;auth={state:'out',name:'',email:''};KIDS=[];kid=null}
 paintLogin();
 if(session&&pendingRoute){const r=pendingRoute;pendingRoute='';if(r==='start')start();else go(r)}
 else if(!session&&['oyna','cocuklar','profil'].includes(R.v))go('giris')}
async function initAuth(){
 if(!sb){auth={state:'nocfg',name:'',email:''};paintLogin();return}
 sb.auth.onAuthStateChange((ev,s)=>{setTimeout(()=>{if(ev==='PASSWORD_RECOVERY'){session=s;go('sifre-yeni');return}
  if(ev==='INITIAL_SESSION'||ev==='SIGNED_IN'||ev==='SIGNED_OUT'||ev==='USER_UPDATED')setSession(s)},0)});
}
function useDemo(){store=local;auth={state:'demo',name:'',email:''};KIDS=lsGet();paintLogin();start()}
const ERR=m=>{m=String(m||'');
 if(/already registered|already exists/i.test(m))return 'Bu e-posta ile zaten bir hesap var. Giriş yapmayı deneyin.';
 if(/invalid login credentials/i.test(m))return 'E-posta ya da şifre hatalı.';
 if(/email not confirmed/i.test(m))return 'Önce e-postanıza gelen doğrulama bağlantısına tıklayın.';
 if(/password should be at least|weak/i.test(m))return 'Şifre çok zayıf. En az 8 karakter, harf ve rakam kullanın.';
 if(/rate limit|too many/i.test(m))return 'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin.';
 if(/invalid email|unable to validate email/i.test(m))return 'E-posta adresi geçersiz görünüyor.';
 if(/fetch|network/i.test(m))return 'Bağlantı kurulamadı. İnternetinizi kontrol edin.';
 return 'Bir sorun oldu: '+m};
/* ---------- helpers ---------- */
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const art=w=>/^[aeiou]/.test(w)?'an':'a';
const np=(c,o)=>OB[o].pl?`${c} ${OB[o].en}`:`${art(c)} ${c} ${OB[o].en}`;
const isC=(o,c)=>`The ${OB[o].en} ${OB[o].pl?'are':'is'} ${c}`;
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
const onC=h=>lum(h)>.6?DK:'#fff';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let gen=0;let stops=[];
const live=g=>g===gen;
const later=(f,ms)=>{const g=gen;const t=setTimeout(()=>{if(live(g))f()},ms);stops.push(()=>clearTimeout(t))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function stopAll(){gen++;stops.forEach(f=>{try{f()}catch(e){}});stops=[];stopSpeech()}

function blobPath(cx,cy,r,seed,k=9){let s=seed;const rr=()=>(s=s*16807%2147483647)/2147483647;const p=[];for(let i=0;i<k;i++){const a=i/k*Math.PI*2,q=r*(.74+rr()*.42);p.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}
 const m=(a,b)=>`${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`;let d=`M${m(p[k-1],p[0])}`;for(let i=0;i<k;i++)d+=`Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m(p[i],p[(i+1)%k])}`;return d+'Z'}
const blobSvg=(h,seed)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${blobPath(50,52,40,seed)}" fill="#0002" transform="translate(0 4)"/><path d="${blobPath(50,50,40,seed)}" fill="${h}" stroke="${h==='#ffffff'?'#b9aee0':'#fff'}" stroke-width="3"/><ellipse cx="36" cy="36" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 36 36)"/></svg>`;
const balloon=h=>`<svg viewBox="0 0 100 150" aria-hidden="true"><path d="M50 104c-7 12 7 20 0 32s5 10 0 14" stroke="#7a6f8f" stroke-width="2" fill="none"/><path d="M44 106h12l-6-9z" fill="${h}"/><path d="M50 6C25 6 11 27 11 50c0 29 23 48 39 52 16-4 39-23 39-52C89 27 75 6 50 6z" fill="${h}" stroke="#0002" stroke-width="2"/><ellipse cx="33" cy="34" rx="8" ry="15" fill="#fff" opacity=".45" transform="rotate(25 33 34)"/></svg>`;
const I={
 back:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 spk:'<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#ffc400" stroke="#e09b00" stroke-width="1.2" stroke-linejoin="round"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
 stop:'<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/></svg>',
 broom:'<svg viewBox="0 0 24 24"><path d="M14 3l-4 9M6 13h9l2 8H4z" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 17v4M12 17v4" stroke="currentColor" stroke-width="2"/></svg>',
 note:'<svg viewBox="0 0 100 100"><path d="M38 72V24l42-10v48" stroke="#2b2147" stroke-width="7" fill="none" stroke-linejoin="round"/><ellipse cx="28" cy="74" rx="13" ry="10" fill="#e53935"/><ellipse cx="70" cy="64" rx="13" ry="10" fill="#1e7be0"/></svg>'
};
const bowlSvg=`<svg viewBox="0 0 200 140" aria-hidden="true"><defs><linearGradient id="gm"><stop id="g1" offset=".5" stop-color="#fff"/><stop id="g2" offset=".5" stop-color="#fff"/></linearGradient></defs><path d="M10 40c0 50 40 92 90 92s90-42 90-92" fill="#c7b9ff" stroke="${DK}" stroke-width="4"/><path d="M40 70c14 22 40 30 70 26" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="40" rx="90" ry="22" fill="#efeaff" stroke="${DK}" stroke-width="4"/><ellipse id="liq" cx="100" cy="42" rx="76" ry="15" fill="#efeaff" style="transition:fill .9s"/></svg>`;
const pot=(h)=>`<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="12" y="22" width="56" height="66" rx="14" fill="#fff" stroke="${DK}" stroke-width="3"/><rect x="14" y="44" width="52" height="42" rx="12" fill="${h}"/><rect x="8" y="10" width="64" height="16" rx="7" fill="${DK}"/><path d="M${h==='#ffffff'?'14 44h52':'0 0'}" stroke="#d9d2ee" stroke-width="2"/></svg>`;
const PIC={
 balloons:()=>`<svg viewBox="0 0 160 150">${['#e53935','#fdd22b','#1e7be0'].map((h,i)=>`<g transform="translate(${i*45} ${i%2?0:14}) scale(.7)">${balloon(h).replace(/<\/?svg[^>]*>/g,'')}</g>`).join('')}</svg>`,
 splash:()=>`<svg viewBox="0 0 120 100"><path d="${blobPath(42,44,32,7)}" fill="#3fa34d"/><path d="${blobPath(80,58,26,19)}" fill="#e53935"/><circle cx="100" cy="22" r="7" fill="#1e7be0"/><circle cx="16" cy="84" r="6" fill="#fdd22b"/></svg>`,
 song:()=>I.note,
 find:()=>`<svg viewBox="0 0 150 100"><path d="${blobPath(30,50,26,3)}" fill="#e53935"/><path d="${blobPath(75,50,26,11)}" fill="#1e7be0"/><path d="${blobPath(120,50,26,23)}" fill="#fdd22b"/></svg>`,
 whatcolor:()=>objSvg('apple','#e53935'),
 colorit:()=>`<svg viewBox="0 0 140 100"><g class="ob" transform="translate(0 0)">${OB.fish.d('#fff')}</g><path d="${blobPath(118,74,18,5)}" fill="#1e7be0"/></svg>`,
 dance:()=>FI.dance,
 mix:()=>bowlSvg.replace('id="liq"','').replace('#efeaff" style','#fb8c00" style')
};

/* ---------- speech ---------- */
const hasTTS='speechSynthesis' in window;
let voices=[],voice=null;
function loadVoices(){if(!hasTTS)return;voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
 voice=voices.find(v=>v.name===S.voice)||voices.find(v=>/en.US/i.test(v.lang)&&/Samantha|Google US|Aria|Jenny|Ava|Allison|Natural/i.test(v.name))||voices.find(v=>/en.US/i.test(v.lang))||voices.find(v=>/en.GB/i.test(v.lang))||voices[0]||null}
if(hasTTS){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
let curRate=.9;
let AUD=new Set(),TRACKS=[],clip=null;
const slug=t=>t.toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const fetchJ=u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[]);
fetchJ('audio/manifest.json').then(a=>{if(Array.isArray(a))AUD=new Set(a)});
fetchJ('music/manifest.json').then(a=>{TRACKS=Array.isArray(a)?a.filter(t=>t&&t.file):[];if(R.v==='oyna'&&!R.act&&kid)render()});
function stopSpeech(){try{speechSynthesis.cancel()}catch(e){}if(clip){const c=clip;clip=null;try{c.pause()}catch(e){}}}
function say(t,r){const k=slug(t);return AUD.has(k)?playClip(k):ttsSay(t,r)}
function playClip(k){stopSpeech();return new Promise(res=>{const a=new Audio('audio/'+k+'.mp3');clip=a;let done=false;const fin=()=>{if(!done){done=true;if(clip===a)clip=null;res()}};
 a.playbackRate=(S.slow?.85:1)*(kid?[.92,1,1.05][kid.lv||0]:1);a.onended=fin;a.onerror=fin;a.onpause=fin;setTimeout(fin,9000);a.play().catch(fin)})}
const greet=()=>kid&&(AUD.has('hello')?say('Hello!'):say(`Hello ${kid.name}!`));
function ttsSay(t,r){return new Promise(res=>{if(!hasTTS){setTimeout(res,600);return}
 try{speechSynthesis.cancel()}catch(e){}
 const u=new SpeechSynthesisUtterance(t);u.lang=voice?voice.lang:'en-US';if(voice)u.voice=voice;
 u.rate=(r||curRate)*(S.slow?.82:1)*(kid?[.9,1,1.05][kid.lv||0]:1);u.pitch=1.15;let done=false;const fin=()=>{if(!done){done=true;res()}};
 u.onend=fin;u.onerror=fin;setTimeout(fin,2500+t.length*110);speechSynthesis.speak(u)})}

/* ---------- sound ---------- */
let ac=null;
function ctx(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(A)ac=new A()}if(ac&&ac.state==='suspended')ac.resume();return ac}
const hz=n=>440*2**((n-69)/12);
function tone(f,t0,d,type='triangle',v=.16,f2){const c=ctx();if(!c||!S.music)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.015);g.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+d+.05)}
const now=()=>ctx()?ac.currentTime+.02:0;
const sfx={
 pop:()=>tone(500,now(),.18,'sine',.25,1400),
 splat:()=>tone(260,now(),.22,'sine',.25,90),
 yes:()=>{const t=now();[72,76,79,84].forEach((n,i)=>tone(hz(n),t+i*.09,.3,'triangle',.18))},
 no:()=>{const t=now();tone(hz(62),t,.2,'sine',.15);tone(hz(58),t+.16,.3,'sine',.15)},
 drop:()=>tone(900,now(),.15,'sine',.2,300)
};
const MEL=[[[67,1],[64,1],[67,1],[64,1],[65,1],[67,1],[69,2]],[[72,1],[69,1],[67,1],[64,1],[65,1],[62,1],[60,2]]];
function jingle(m){const c=ctx();if(!c||!S.music)return 0;const b=60/220;let t=c.currentTime+.05;m.forEach(([n,l])=>{tone(hz(n),t,b*l*.95,'triangle',.17);tone(hz(n-12),t,b*l*.9,'sine',.08);t+=b*l});return (t-c.currentTime)*1000+80}
document.addEventListener('pointerdown',()=>{ctx();if(hasTTS&&!window._u){window._u=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}},{capture:true});

/* ---------- fx ---------- */
function word(st,c,tr,hex){const w=document.createElement('div');w.className='word';w.style.background=hex;w.style.color=onC(hex);w.innerHTML=`${cap(c)}<small>${tr}</small>`;st.append(w);setTimeout(()=>w.remove(),1600)}
function confetti(st){if(reduce)return;const cs=Object.values(COL).map(c=>c.hex);for(let i=0;i<26;i++){const d=document.createElement('i');d.className='conf';d.style.left=rnd(100)+'%';d.style.background=pick(cs);d.style.animationDelay=(Math.random()*.35)+'s';st.append(d);setTimeout(()=>d.remove(),2000)}}
function addStar(){if(!kid)return;kid.stars=(kid.stars||0)+1;saveKid();const s=$('#sc');if(s){s.textContent=kid.stars;const p=s.parentNode;p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}}

/* ---------- auth views ---------- */
const eye='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>';
const pw=(id,lab,ac)=>`<label class="fl" for="${id}">${lab}</label><div class="pw"><input id="${id}" type="password" autocomplete="${ac}" minlength="8"><button type="button" class="pwt" data-for="${id}" aria-label="Şifreyi göster">${eye}</button></div>`;
function authShell(title,sub,body,foot){
 app.innerHTML=`<div class="authp"><header class="nav band"><div class="wrap"><a class="ib" href="#" aria-label="Ana sayfa">${I.back}</a><span class="logo">${logo}</span><div class="brand">Hoppily</div></div></header>
 <section class="band"><div class="authw"><div class="authc"><h1>${title}</h1><p class="lead">${sub}</p>${body}<p class="err" id="er" hidden></p><p class="okm" id="ok" hidden></p></div><div class="authf">${foot||''}</div></div><div class="authart">${heroArt()}</div></section></div>`;
 app.querySelectorAll('.pwt').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.for);i.type=i.type==='password'?'text':'password'})}
const showErr=m=>{const e=$('#er');e.textContent=m;e.hidden=!m;if(m)$('#ok').hidden=true};
const showOk=m=>{const e=$('#ok');e.textContent=m;e.hidden=!m;if(m)$('#er').hidden=true};
const busyBtn=(b,on,t)=>{b.disabled=on;if(t)b.querySelector('span').textContent=t};
const noCfg='<p class="warn">Üyelik sistemi henüz bağlanmadı. Kurulum tamamlanınca burası çalışacak. Şimdilik bu cihazda deneyebilirsiniz.</p><button class="big alt" id="demo">Bu cihazda dene</button>';
function signupView(){
 authShell('Ücretsiz hesap açın','Bir ebeveyn hesabı açın; çocuk profillerini hesabınızın içinde oluşturacaksınız.',
 sb?`<form id="af" novalidate><label class="fl" for="nm">Adınız</label><input id="nm" autocomplete="name" maxlength="60">
 <label class="fl" for="em">E-posta</label><input id="em" type="email" autocomplete="email" inputmode="email">
 ${pw('p1','Şifre','new-password')}<p class="hint">En az 8 karakter, en az bir harf ve bir rakam.</p>${pw('p2','Şifre tekrar','new-password')}
 <label class="chk"><input type="checkbox" id="cb"> <span>Ebeveyn ya da yasal vasi olduğumu onaylıyorum.</span></label>
 <button class="yel" type="submit"><span>Kayıt ol</span></button></form>`:noCfg,
 'Zaten hesabınız var mı? <a href="#giris">Giriş yapın</a>');
 const d=$('#demo');if(d)d.onclick=useDemo;if(!sb)return;
 $('#af').onsubmit=async e=>{e.preventDefault();const name=$('#nm').value.trim(),email=$('#em').value.trim(),p1=$('#p1').value,p2=$('#p2').value,b=e.target.querySelector('button[type=submit]');
  if(!name)return showErr('Lütfen adınızı yazın.');if(!/^\S+@\S+\.\S+$/.test(email))return showErr('Geçerli bir e-posta adresi yazın.');
  if(p1.length<8||!/[a-zA-ZğüşöçıİĞÜŞÖÇ]/.test(p1)||!/\d/.test(p1))return showErr('Şifre en az 8 karakter olmalı, harf ve rakam içermeli.');
  if(p1!==p2)return showErr('Şifreler aynı değil.');if(!$('#cb').checked)return showErr('Devam etmek için ebeveyn onayını işaretleyin.');
  busyBtn(b,true,'Kaydediliyor…');pendingRoute='start';
  const {data,error}=await sb.auth.signUp({email,password:p1,options:{data:{name},emailRedirectTo:location.origin+location.pathname}});
  busyBtn(b,false,'Kayıt ol');if(error){pendingRoute='';return showErr(ERR(error.message))}
  if(!data.session){pendingRoute='';showOk(`Neredeyse bitti! ${email} adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıkladıktan sonra giriş yapabilirsiniz.`);e.target.hidden=true}}}
function loginView(){
 authShell('Tekrar hoş geldiniz','E-posta adresiniz ve şifrenizle giriş yapın.',
 sb?`<form id="af" novalidate><label class="fl" for="em">E-posta</label><input id="em" type="email" autocomplete="email" inputmode="email">${pw('p1','Şifre','current-password')}
 <p class="hint"><a href="#sifre">Şifremi unuttum</a></p><button class="yel" type="submit"><span>Giriş yap</span></button></form>`:noCfg,
 'Hesabınız yok mu? <a href="#kayit">Ücretsiz kayıt olun</a>');
 const d=$('#demo');if(d)d.onclick=useDemo;if(!sb)return;
 $('#af').onsubmit=async e=>{e.preventDefault();const email=$('#em').value.trim(),p=$('#p1').value,b=e.target.querySelector('button[type=submit]');
  if(!email||!p)return showErr('E-posta ve şifrenizi yazın.');busyBtn(b,true,'Giriş yapılıyor…');pendingRoute='start';
  const {error}=await sb.auth.signInWithPassword({email,password:p});busyBtn(b,false,'Giriş yap');if(error){pendingRoute='';showErr(ERR(error.message))}}}
function forgotView(){
 authShell('Şifrenizi mi unuttunuz?','E-posta adresinizi yazın, size yeni şifre belirleme bağlantısı gönderelim.',
 sb?`<form id="af" novalidate><label class="fl" for="em">E-posta</label><input id="em" type="email" autocomplete="email" inputmode="email"><button class="yel" type="submit"><span>Bağlantı gönder</span></button></form>`:noCfg,
 '<a href="#giris">Giriş sayfasına dön</a>');
 const d=$('#demo');if(d)d.onclick=useDemo;if(!sb)return;
 $('#af').onsubmit=async e=>{e.preventDefault();const email=$('#em').value.trim(),b=e.target.querySelector('button[type=submit]');if(!/^\S+@\S+\.\S+$/.test(email))return showErr('Geçerli bir e-posta adresi yazın.');
  busyBtn(b,true,'Gönderiliyor…');const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});busyBtn(b,false,'Bağlantı gönder');
  if(error)return showErr(ERR(error.message));showOk('Bu adrese kayıtlı bir hesap varsa birkaç dakika içinde e-posta gelecek. Gereksiz klasörünü de kontrol edin.')}}
function newPassView(){
 authShell('Yeni şifre belirleyin','Yeni şifrenizi iki kez yazın.',`<form id="af" novalidate>${pw('p1','Yeni şifre','new-password')}${pw('p2','Yeni şifre tekrar','new-password')}<button class="yel" type="submit"><span>Şifreyi kaydet</span></button></form>`,'');
 $('#af').onsubmit=async e=>{e.preventDefault();const p1=$('#p1').value,p2=$('#p2').value,b=e.target.querySelector('button[type=submit]');
  if(p1.length<8||!/\d/.test(p1))return showErr('Şifre en az 8 karakter olmalı ve rakam içermeli.');if(p1!==p2)return showErr('Şifreler aynı değil.');
  busyBtn(b,true,'Kaydediliyor…');const {error}=await sb.auth.updateUser({password:p1});busyBtn(b,false,'Şifreyi kaydet');if(error)return showErr(ERR(error.message));
  showOk('Şifreniz değişti.');later(()=>{pendingRoute='';setSession(session).then(start)},900)}}

/* ---------- views ---------- */
let R={v:'',age:null,act:null};
function route(){stopAll();R.v=location.hash.slice(1);R.act=null;
 if(['giris','kayit'].includes(R.v)&&auth.state==='in'){R.v='';setTimeout(start,0)}
 if(['oyna','cocuklar','profil'].includes(R.v)&&!store)R.v='';
 if(R.v==='oyna'&&!kid)R.v=KIDS.length?'cocuklar':'profil';
 render()}
function render(){document.body.style.overflow=R.act?'hidden':'';
 if(R.act)actView();else if(R.v==='kayit')signupView();else if(R.v==='giris')loginView();else if(R.v==='sifre')forgotView();else if(R.v==='sifre-yeni'&&session)newPassView();else if(R.v==='profil')profileView();else if(R.v==='cocuklar')pickView();else if(R.v==='oyna')ageView();else landing();window.scrollTo(0,0)}
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
const AV=['#ffb4c6','#ffd27a','#9fd8ff','#a8e6c4','#c9b6ff','#ffb98a'];
const face=(i,seed=5)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${blobPath(50,52,40,seed+(i||0)*7+1,10)}" fill="${AV[(i||0)%6]}"/><circle cx="38" cy="46" r="5" fill="${DK}"/><circle cx="62" cy="46" r="5" fill="${DK}"/><circle cx="29" cy="60" r="6" fill="#ff7f9e" opacity=".45"/><circle cx="71" cy="60" r="6" fill="#ff7f9e" opacity=".45"/><path d="M40 62c5 7 15 7 20 0" stroke="${DK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
function cloud(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-30" cy="0" r="24" fill="#fff"/><circle cx="4" cy="-14" r="32" fill="#fff"/><circle cx="36" cy="0" r="24" fill="#fff"/><rect x="-54" y="0" width="112" height="24" rx="12" fill="#fff"/></g>`}
const strip=s=>s.replace(/<\/?svg[^>]*>/g,'');
function block(x,y,l,c,top,side,r){return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 14l14-14h62l-14 14z" fill="${top}"/><path d="M62 14l14-14v62l-14 14z" fill="${side}"/><rect x="0" y="14" width="62" height="62" rx="10" fill="${c}"/><text x="31" y="60" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="42" fill="#fff">${l}</text></g>`}
const starP=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12l3.5 7.5 8.5 1-6.2 5.8 1.6 8.4L0 6.4-7.4 10.7-5.8 2.3-12-3.5l8.5-1z" fill="${c}"/>`;
const heroArt=()=>`<svg viewBox="0 0 540 470" role="img" aria-label="Kulaklıklı, dans eden tavşan Hoppy; harf blokları, Hello balonu, notalar ve kitap">
<path d="${blobPath(280,250,205,31,12)}" fill="#ebe3ff"/><circle cx="300" cy="230" r="150" fill="#f3eeff"/>
<ellipse cx="275" cy="440" rx="215" ry="24" fill="#e6dcf7"/>
${block(26,70,'A','#5b8cff','#8fb0ff','#3d6be0',-10)}${block(104,18,'B','#ffc93c','#ffe08a','#e0a81a',8)}${block(40,170,'C','#b07cff','#cfaeff','#8e57e8',-4)}
<g transform="translate(372 22)"><path d="M10 0h120a20 20 0 0 1 20 20v44a20 20 0 0 1-20 20H52l-22 20 4-20H10A20 20 0 0 1-10 64V20A20 20 0 0 1 10 0z" fill="#fff"/><text x="70" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#6a45e0" transform="rotate(-6 70 50)">Hello!</text></g>
${starP(350,150,1.3,'#ffc93c')}${starP(470,190,1,'#ff9db6')}${starP(160,330,1.1,'#ffc93c')}${starP(90,290,.8,'#b07cff')}
<g class="nt"><path d="M440 240v-46l34-8v40" stroke="#ff7aa2" stroke-width="7" fill="none" stroke-linejoin="round"/><ellipse cx="432" cy="242" rx="11" ry="8" fill="#ff7aa2"/><ellipse cx="466" cy="228" rx="11" ry="8" fill="#ff7aa2"/></g>
<g class="nt" style="animation-delay:-1.2s"><path d="M120 400v-38" stroke="#6a45e0" stroke-width="6" fill="none"/><path d="M120 362c10 4 16 10 14 20" stroke="#6a45e0" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="402" rx="10" ry="7" fill="#6a45e0"/></g>
<g transform="translate(392 372)"><path d="M0 10C20 0 44 0 60 12 76 0 100 0 120 10v48C100 48 76 48 60 60 44 48 20 48 0 58z" fill="#fff" stroke="#d9cdf7" stroke-width="3"/><path d="M60 12v48" stroke="#d9cdf7" stroke-width="3"/><path d="M14 22c12-4 24-4 34 2M14 34c12-4 24-4 34 2M72 24c10-6 22-6 34-2M72 36c10-6 22-6 34-2" stroke="#b9a8ef" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<g class="bun"><g stroke="#ddd2f8" stroke-width="3">
<g transform="rotate(-14 240 120)"><ellipse cx="240" cy="74" rx="25" ry="68" fill="#fff"/><ellipse cx="240" cy="80" rx="12" ry="50" fill="#ffc6d6" stroke="none"/></g>
<g transform="rotate(16 318 120)"><ellipse cx="318" cy="74" rx="25" ry="68" fill="#fff"/><ellipse cx="318" cy="80" rx="12" ry="50" fill="#ffc6d6" stroke="none"/></g>
<path d="M226 296C196 270 178 244 170 214" stroke-width="0" fill="none"/>
<path d="M232 300C206 280 186 256 176 226" stroke="#fff" stroke-width="28" fill="none" stroke-linecap="round"/>
<path d="M330 304C356 300 380 286 396 262" stroke="#fff" stroke-width="28" fill="none" stroke-linecap="round"/>
<ellipse cx="243" cy="420" rx="34" ry="17" fill="#fff" transform="rotate(-10 243 420)"/><ellipse cx="320" cy="424" rx="34" ry="17" fill="#fff" transform="rotate(10 320 424)"/>
<ellipse cx="280" cy="334" rx="74" ry="86" fill="#fff"/></g>
<ellipse cx="280" cy="350" rx="44" ry="56" fill="#f6f1ff"/><circle cx="176" cy="224" r="18" fill="#fff" stroke="#ddd2f8" stroke-width="3"/><circle cx="398" cy="258" r="18" fill="#fff" stroke="#ddd2f8" stroke-width="3"/>
<circle cx="280" cy="190" r="82" fill="#fff" stroke="#ddd2f8" stroke-width="3"/><ellipse cx="300" cy="222" rx="56" ry="40" fill="#f6f1ff"/>
<path d="M200 184a80 80 0 0 1 160 0" stroke="#7c5cff" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="186" y="164" width="26" height="50" rx="13" fill="#7c5cff"/><rect x="348" y="164" width="26" height="50" rx="13" fill="#7c5cff"/>
<ellipse cx="252" cy="188" rx="11" ry="14" fill="#261a5c"/><ellipse cx="308" cy="188" rx="11" ry="14" fill="#261a5c"/><circle cx="256" cy="182" r="4" fill="#fff"/><circle cx="312" cy="182" r="4" fill="#fff"/>
<circle cx="232" cy="214" r="12" fill="#ffb3c7" opacity=".7"/><circle cx="328" cy="214" r="12" fill="#ffb3c7" opacity=".7"/>
<path d="M273 206h14l-7 7z" fill="#ff8fab"/><path d="M262 222c8 14 28 14 36 0" fill="#ff8fab" stroke="#261a5c" stroke-width="4" stroke-linejoin="round"/></g></svg>`;
const FI={
 ear:'<svg viewBox="0 0 48 48"><path d="M10 28v-6a14 14 0 0 1 28 0v6" stroke="#6a45e0" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="6" y="26" width="10" height="16" rx="5" fill="#ff7aa2"/><rect x="32" y="26" width="10" height="16" rx="5" fill="#ff7aa2"/></svg>',
 book:'<svg viewBox="0 0 48 48"><path d="M4 12c7-4 14-4 20 2 6-6 13-6 20-2v26c-7-4-14-4-20 2-6-6-13-6-20-2z" fill="#ffe08a" stroke="#6a45e0" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 14v26" stroke="#6a45e0" stroke-width="3.5"/></svg>',
 game:'<svg viewBox="0 0 48 48"><path d="M14 14h20c7 0 10 6 11 14s-4 10-8 6l-5-5H16l-5 5c-4 4-9 2-8-6s4-14 11-14z" fill="#b9dcff" stroke="#6a45e0" stroke-width="3.5" stroke-linejoin="round"/><path d="M15 20v8M11 24h8" stroke="#6a45e0" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="21" r="2.6" fill="#ff7aa2"/><circle cx="36" cy="26" r="2.6" fill="#ff7aa2"/></svg>',
 dance:'<svg viewBox="0 0 48 48"><path d="M18 36V12l22-5v24" stroke="#6a45e0" stroke-width="4" fill="none" stroke-linejoin="round"/><ellipse cx="12" cy="37" rx="7" ry="5.5" fill="#ff7aa2"/><ellipse cx="34" cy="32" rx="7" ry="5.5" fill="#ffc93c"/></svg>',
 puzzle:'<svg viewBox="0 0 48 48"><path d="M8 14h10a5 5 0 1 1 10 0h10v10a5 5 0 1 0 0 10v8H8V32a5 5 0 1 0 0-10z" fill="#c9b6ff" stroke="#6a45e0" stroke-width="3.5" stroke-linejoin="round"/></svg>'
};
const AGEPIC={'yas-1-2':FI.ear,'yas-3-4':FI.puzzle,'yas-5-6':FI.book};
let picked='';
function kchips(){return KIDS.length?`<div class="kchips">${KIDS.map(k=>`<button class="kchip" data-id="${esc(k.id)}">${face(k.av)}<span>${esc(k.name)}</span></button>`).join('')}</div>`:''}
function paintLogin(){const el=$('#login');if(!el)return;let h='',lab='Hemen başla';
 if(auth.state==='loading')h='<p class="acct">Hesap kontrol ediliyor<span class="dots"><i></i><i></i><i></i></span></p>';
 else if(auth.state==='out'){h='<p class="acct">Hesabınız var mı? <a href="#giris">Giriş yapın</a></p>';lab='Ücretsiz kayıt ol'}
 else if(auth.state==='nocfg')h='<p class="acct">Üyelik sistemi henüz bağlanmadı; şimdilik bu cihazda deneyebilirsiniz.</p>';
 else if(auth.state==='in'){h=`<p class="acct"><b>Merhaba${auth.name?', '+esc(auth.name.split(' ')[0]):''}!</b>${KIDS.length?' Kim oynayacak?':' Şimdi çocuğunuzu tanıyalım.'}</p>${kchips()}`;lab=KIDS.length?'Devam et':'Çocuğumu tanıtayım'}
 else{h=`<p class="acct">Bu cihazda deneme modundasınız.</p>${kchips()}`;lab=KIDS.length?'Devam et':'Çocuğumu tanıtayım'}
 el.innerHTML=h;el.querySelectorAll('.kchip').forEach(b=>b.onclick=()=>choose(b.dataset.id));
 const t=$('#lgt');if(t)t.textContent=lab;const nl=$('#nl');if(nl)nl.textContent=auth.state==='in'?'Hesabım':'Giriş yap'}
function start(){if(auth.state==='out'||auth.state==='loading'){go('kayit');return}if(auth.state==='nocfg'){useDemo();return}if(!store)return;
 if(!KIDS.length){editing=null;go('profil')}else if(KIDS.length===1)choose(KIDS[0].id);else go('cocuklar')}
function choose(id){kid=KIDS.find(k=>k.id===id)||null;if(!kid)return;if(!Array.isArray(kid.found))kid.found=[];kid.stars=kid.stars||0;go('oyna');later(greet,250)}
const stepPic=[`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#ece6ff"/><circle cx="26" cy="30" r="10" fill="none" stroke="#6a45e0" stroke-width="4"/><path d="M34 32h16v8M44 32v6" stroke="#6a45e0" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
 `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fdeff5"/><g transform="translate(10 10) scale(.44)">${strip(face(0))}</g></svg>`,
 `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#e3f6ec"/><g transform="translate(12 12) scale(.83)">${strip(FI.puzzle)}</g></svg>`];
const logo=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="6" width="44" height="40" rx="14" fill="#7c5cff"/><ellipse cx="17" cy="10" rx="5" ry="10" fill="#fff" transform="rotate(-12 17 10)"/><ellipse cx="31" cy="10" rx="5" ry="10" fill="#fff" transform="rotate(12 31 10)"/><circle cx="24" cy="28" r="12" fill="#fff"/><circle cx="20" cy="27" r="2" fill="#261a5c"/><circle cx="28" cy="27" r="2" fill="#261a5c"/><path d="M21 32c2 2 4 2 6 0" stroke="#ff7aa2" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
function landing(){
 const sc=id=>()=>{const e=$('#'+id);if(e)e.scrollIntoView({behavior:'smooth'})};
 app.innerHTML=`<div class="lp"><nav class="nav band"><div class="wrap"><span class="logo">${logo}</span><div class="brand">Hoppily</div><div class="links"><button data-s="how">Nasıl çalışır?</button><button data-s="ages">Yaş grupları</button><button data-s="parents">Ebeveynler</button></div><button class="lnk strong" id="nl">Giriş yap</button><button class="coral" id="nv">Ücretsiz başla</button></div></nav>
 <section class="hero3 band"><div class="hg">
  <div class="ht"><span class="badge">${FI.ear}1–6 yaş çocuklar için sesli İngilizce</span><h1>İngilizce öğrenmek hiç bu kadar <em>neşeli</em> olmamıştı!</h1><p class="lead">Çocuğunuz dinleyerek, okuyarak, oyun oynayarak ve dans ederek İngilizceyle tanışsın. Her kelime sesli okunur; okuma bilmesine gerek yok.</p></div>
  <div class="ha">${heroArt()}</div>
  <div class="hc"><div class="agecard" id="agecard"><b class="aq">Çocuğunuz kaç yaşında?</b><div class="agechips">${Object.entries(AGES).map(([g,a])=>`<button data-g="${g}" class="${g===picked?'on':''}">${a.n}</button>`).join('')}</div><p class="ah" id="ah">${picked?`${AGES[picked].t}: ${AGES[picked].d}`:'Yaşını seçin, size uygun ekranı gösterelim.'}</p><button class="yel" id="lgo"><span id="lgt">Hemen başla</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="login"></div></div>
  <div class="ticks"><span>Reklam yok</span><span>Ücretsiz</span><span>Telefon, tablet, bilgisayar</span></div></div>
 </div></section>
 <section class="band feats"><div class="wrap fgrid">${[['ear','Dinleyerek','Her kelime ve cümle doğru telaffuzla sesli okunur.'],['book','Okuyarak','Resimli kelimeler, büyüdükçe kısa cümleler.'],['game','Oyun oynayarak','Dokun, bul, eşleştir: her oyun bir kelime öğretir.'],['dance','Dans ederek','Ritimli şarkılarla el çırp, zıpla, birlikte söyle.']].map(([i,t,d])=>`<div class="feat"><span class="fi">${FI[i]}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div></section>
 <section class="band" id="how"><div class="wrap"><h2>Üç adımda hazır</h2><div class="steps">
 <div class="step">${stepPic[0]}<h3>Ücretsiz hesap açın</h3><p>E-posta ve şifreyle kayıt olun. Telefon, tablet ya da bilgisayardan aynı hesapla girin.</p></div>
 <div class="step">${stepPic[1]}<h3>Çocuğunuzu tanıtın</h3><p>Adı, doğum tarihi, profil yüzü ve İngilizce seviyesi. Birden çok çocuk ekleyebilirsiniz.</p></div>
 <div class="step">${stepPic[2]}<h3>Yaşına göre ekran açılır</h3><p>Konular, oyunlar ve işleyiş yaşa göre değişir. Çocuk büyüdükçe ekran da değişir.</p></div></div></div></section>
 <section class="band" id="ages"><div class="wrap"><h2>Her yaşa ayrı bir dünya</h2><div class="ages">${Object.entries(AGES).map(([k,a])=>`<div class="acard" style="--c:${a.c}"><span class="ai">${AGEPIC[k]}</span><h3>${a.n}</h3><div class="sub">${a.t}</div><p>${a.d}</p></div>`).join('')}</div></div></section>
 <section class="band" id="parents"><div class="wrap"><h2>Ebeveynler için</h2><div class="safe">
 <div><h3>Eğitmen yok, baskı yok</h3><p>Canlı ders ya da randevu yok. Çocuk kendi hızında, istediği zaman oynar.</p></div>
 <div><h3>Reklamsız ve güvenli</h3><p>Dış bağlantı, satın alma ya da açılır pencere yok. Yanlışlıkla başka yere gidilemez.</p></div>
 <div><h3>Veriler size özel</h3><p>Çocuk profillerini yalnızca kendi hesabınızla görebilirsiniz. Şifreniz şifrelenmiş olarak saklanır.</p></div>
 <div><h3>Konu konu ilerleme</h3><p>İlk konu renkler. Sırada hayvanlar, sayılar, meyveler ve vücudumuz var.</p></div></div></div></section>
 <footer class="band foot"><div class="wrap"><b>Hoppily</b> küçük çocuklar için sesli İngilizce oyun alanı. Ses gelmezse telefonun sessiz modunu kapatıp sesi açın.</div></footer></div>`;
 paintLogin();
 app.querySelectorAll('.links button').forEach(b=>b.onclick=sc(b.dataset.s));
 $('#nl').onclick=()=>auth.state==='in'?start():go('giris');$('#nv').onclick=start;$('#lgo').onclick=start;
 $('#agecard .agechips').onclick=e=>{const b=e.target.closest('button');if(!b)return;picked=b.dataset.g;app.querySelectorAll('.agechips button').forEach(x=>x.classList.toggle('on',x===b));const A=AGES[picked];$('#ah').textContent=`${A.t}: ${A.d}`};
}
function pickView(){
 app.innerHTML=`<header class="top band"><div class="wrap"><a class="ib" href="#" aria-label="Ana sayfa">${I.back}</a><span class="logo">${logo}</span><div class="brand">Hoppily</div></div></header>
 <section class="band pick"><div class="wrap"><h1>Kim oynuyor?</h1><div class="kids">${KIDS.map(k=>`<button class="kid" data-id="${esc(k.id)}">${face(k.av)}<span>${esc(k.name)}</span><small>${ageTxt(k)}</small></button>`).join('')}<button class="kid add" id="ad"><span class="plus">+</span><span>Çocuk ekle</span></button></div></div></section>`;
 app.querySelectorAll('.kid[data-id]').forEach(b=>b.onclick=()=>choose(b.dataset.id));$('#ad').onclick=()=>{editing=null;go('profil')}}
const MONTHS=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function profileView(){const k=editing?Object.assign({},editing):{id:newId(),name:'',bm:0,by:0,av:rnd(6),lv:0,grp:'',stars:0,found:[]};
 const yNow=new Date().getFullYear();
 app.innerHTML=`<header class="top band"><div class="wrap"><button class="ib" id="bk" aria-label="Geri">${I.back}</button><span class="logo">${logo}</span><div class="brand">Hoppily</div></div></header>
 <section class="band"><div class="wrap pform"><form id="pf" novalidate><h1>${editing?'Profili düzenle':'Çocuğunuzu tanıyalım'}</h1><p class="lead">Doğum tarihine göre doğru yaş ekranı açılır; çocuk büyüdükçe ekran da kendiliğinden değişir.</p>
 <label class="fl" for="kn">Adı</label><input id="kn" maxlength="30" autocomplete="off" value="${esc(k.name)}" placeholder="Örneğin Atahan">
 <span class="fl">Doğum tarihi</span><div class="two"><select id="bm" aria-label="Doğum ayı"><option value="0">Ay</option>${MONTHS.map((m,i)=>`<option value="${i+1}"${k.bm===i+1?' selected':''}>${m}</option>`).join('')}</select><select id="by" aria-label="Doğum yılı"><option value="0">Yıl</option>${Array.from({length:9},(_,i)=>yNow-i).map(y=>`<option value="${y}"${k.by===y?' selected':''}>${y}</option>`).join('')}</select></div>
 <span class="fl">Profil yüzü</span><div class="avs" id="avs">${AV.map((_,i)=>`<button type="button" class="av${i===k.av?' on':''}" data-i="${i}" aria-label="Yüz ${i+1}">${face(i)}</button>`).join('')}</div>
 <span class="fl">İngilizcesi</span><div class="seg" id="lv">${['Yeni başlıyor','Birkaç kelime biliyor','Konuşabiliyor'].map((t,i)=>`<button type="button" data-i="${i}" class="${(k.lv||0)===i?'on':''}">${t}</button>`).join('')}</div><p class="hint">Yeni başlayanlara kelimeler biraz daha yavaş okunur.</p>
 <label class="fl" for="gp">Yaş ekranı</label><select id="gp"><option value="">Doğum tarihine göre (önerilen)</option>${Object.entries(AGES).map(([g,a])=>`<option value="${g}"${k.grp===g?' selected':''}>${a.n}: ${a.t}</option>`).join('')}</select>
 <p class="err" id="er" hidden></p><div class="acts2"><button class="big" type="submit">${editing?'Kaydet':'Kaydet ve başla'}</button>${editing?'<button type="button" class="big ghost" id="dl">Profili sil</button>':''}</div></form>
 <aside class="prev" id="pv"></aside></div></section>`;
 const f=id=>$('#'+id);
 const pv=()=>{k.name=f('kn').value.trim();k.bm=+f('bm').value;k.by=+f('by').value;k.grp=f('gp').value;
  const has=k.bm&&k.by,g=has?grpOf(k):(k.grp||picked||null),A=g&&AGES[g];
  f('pv').innerHTML=`<div class="pface">${face(k.av)}</div><h2>${esc(k.name)||'Çocuğunuz'}</h2><p>${has?ageTxt(k):'Doğum tarihini seçin'}</p>${A?`<div class="gcard" style="--c:${A.c}"><b>${A.n} ekranı açılacak</b><div class="sub">${A.t}</div><p>${A.d}</p><div class="chips">${A.acts.map(x=>`<span>${ACTS[x].tr}</span>`).join('')}</div></div>`:'<p class="hint">Doğum tarihini seçince hangi ekranın açılacağını burada göreceksiniz.</p>'}`};
 pv();f('pf').addEventListener('input',pv);f('pf').addEventListener('change',pv);
 f('avs').onclick=e=>{const b=e.target.closest('.av');if(!b)return;k.av=+b.dataset.i;f('avs').querySelectorAll('.av').forEach(x=>x.classList.toggle('on',x===b));pv()};
 f('lv').onclick=e=>{const b=e.target.closest('button');if(!b)return;k.lv=+b.dataset.i;f('lv').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
 f('bk').onclick=()=>{const e=editing;editing=null;go(e?'oyna':KIDS.length?'cocuklar':'')};
 const er=m=>{f('er').textContent=m;f('er').hidden=!m};
 f('pf').onsubmit=async e=>{e.preventDefault();pv();const d=new Date();
  if(!k.name)return er('Lütfen çocuğun adını yazın.');if(!k.bm||!k.by)return er('Lütfen doğum ayını ve yılını seçin.');
  if(k.by>d.getFullYear()||(k.by===d.getFullYear()&&k.bm>d.getMonth()+1))return er('Doğum tarihi ileri bir tarih olamaz.');
  er('');try{await store.put(k)}catch(x){return er('Kaydedilemedi. İnternet bağlantısını kontrol edip tekrar deneyin.')}
  const i=KIDS.findIndex(x=>x.id===k.id);if(i<0)KIDS.push(k);else KIDS[i]=k;editing=null;choose(k.id)};
 const dl=f('dl');if(dl){let sure=false;dl.onclick=async()=>{if(!sure){sure=true;dl.textContent='Emin misiniz? Silmek için tekrar dokunun';return}
  try{await store.del(k.id)}catch(x){return er('Silinemedi, tekrar deneyin.')}KIDS=KIDS.filter(x=>x.id!==k.id);if(kid&&kid.id===k.id)kid=null;editing=null;go(KIDS.length?'cocuklar':'')}}
}
function ageView(){const g=grpOf(kid),A=AGES[g];R.age=g;curRate=A.rate;
 app.innerHTML=`<header class="ahead band" style="--c:${A.c}"><div class="wrap"><button class="ib kface" id="hi" aria-label="Merhaba">${face(kid.av)}</button><div style="flex:1"><h1>Hello, ${esc(kid.name)}!</h1><p>${ageTxt(kid)}, ${A.n} ekranı: ${A.t}</p></div><div class="starc">${I.star}<span id="sc">${K().stars}</span></div><button class="ib gear" aria-label="Ebeveyn ayarları">${I.gear}</button></div></header>
 <section class="band"><div class="wrap"><div class="tiles">${A.acts.concat(TRACKS.some(t=>!t.ages||t.ages.includes(g))?['dance']:[]).map(k=>`<button class="tile" data-a="${k}" style="--c:${A.c}"><div class="tp">${PIC[k]()}</div><b>${ACTS[k].tr}</b><span>${ACTS[k].h}</span></button>`).join('')}</div>
 <div class="note"><b>Ebeveyn notu</b>${A.note}</div>${hasTTS?'':'<p class="warn">Bu tarayıcı sesli okumayı desteklemiyor. Safari veya Chrome ile açmayı deneyin.</p>'}</div></section>`;
 app.querySelector('.gear').onclick=openSheet;$('#hi').onclick=()=>{sfx.pop();greet()};
 app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{R.act=b.dataset.a;render()});
}
function actView(){const A=AGES[R.age],a=ACTS[R.act];curRate=A.rate;
 app.innerHTML=`<div class="play" style="--c:${A.c}"><div class="pbar"><button class="ib" id="bk" aria-label="Geri">${I.back}</button><div class="ptitle"><b>${a.tr}</b><span>${a.h}</span></div><button class="ib" id="ag" aria-label="Tekrar dinle">${I.spk}</button><div class="starc">${I.star}<span id="sc">${K().stars}</span></div></div><div class="stage" id="st"></div></div>`;
 $('#bk').onclick=()=>{stopAll();R.act=null;render()};
 const g={st:$('#st'),again:()=>{},gen};$('#ag').onclick=()=>g.again();
 G[R.act](g,A);
}

/* ---------- games ---------- */
const G={
 dance(g,A){const st=g.st;const list=TRACKS.filter(t=>!t.ages||t.ages.includes(R.age));if(!list.length)return;let i=0;const au=new Audio();au.preload='auto';stops.push(()=>{au.pause();au.removeAttribute('src')});
  st.innerHTML=`<div class="songbox"><div class="dbun" id="db">${heroArt()}</div><div class="lyr" id="ly"></div><div class="dctl"><button class="ib" id="pv" aria-label="Önceki şarkı">${I.back}</button><button class="big" id="pp">${I.play}<span>Oynat</span></button><button class="ib flip" id="nx" aria-label="Sonraki şarkı">${I.back}</button></div></div>`;
  const pp=$('#pp'),db=$('#db');const setBtn=on=>pp.innerHTML=on?`${I.stop}<span>Durdur</span>`:`${I.play}<span>Oynat</span>`;
  const load=()=>{au.src='music/'+encodeURIComponent(list[i].file);$('#ly').innerHTML=`${esc(list[i].title||'Song')}<small>${i+1} / ${list.length}</small>`};load();
  au.onplay=()=>{setBtn(true);db.classList.add('on')};au.onpause=()=>{setBtn(false);db.classList.remove('on')};au.onended=()=>{i=(i+1)%list.length;load();au.play().catch(()=>{})};
  pp.onclick=()=>{if(au.paused)au.play().catch(()=>{});else au.pause()};
  $('#pv').onclick=()=>{i=(i-1+list.length)%list.length;const p=!au.paused;load();if(p)au.play().catch(()=>{})};$('#nx').onclick=()=>{i=(i+1)%list.length;const p=!au.paused;load();if(p)au.play().catch(()=>{})};
  g.again=()=>pp.click()},
 balloons(g,A){const st=g.st;st.classList.add('sky');const n=innerWidth<600?4:5;
  const mk=i=>{const c=pick(A.cols);const b=document.createElement('button');b.className='bal';b.dataset.c=c;b.style.setProperty('--d',(-i*.7)+'s');b.setAttribute('aria-label',c);b.innerHTML=balloon(COL[c].hex);return b};
  const row=document.createElement('div');row.className='balrow';st.append(row);for(let i=0;i<n;i++)row.append(mk(i));
  row.addEventListener('pointerdown',e=>{const b=e.target.closest('.bal');if(!b||b.classList.contains('up'))return;const c=b.dataset.c;sfx.pop();word(st,c,COL[c].tr,COL[c].hex);say(`${cap(c)}! ${cap(c)} balloon!`);b.classList.add('up');later(()=>b.replaceWith(mk(rnd(4))),950)});
  g.again=()=>say('Touch a balloon!');later(()=>say('Balloons! Touch a balloon!'),300)},

 splash(g,A){const st=g.st;let cur=A.cols[0],cnt=0,seed=1;
  st.innerHTML=`<div class="cv" id="cv"></div><div class="pal">${A.cols.map(c=>`<button class="dot" data-c="${c}" style="--c:${COL[c].hex}" aria-label="${c}"></button>`).join('')}<button class="ib" id="cl" aria-label="Temizle">${I.broom}</button></div>`;
  const cv=$('#cv');const sel=c=>{cur=c;st.querySelectorAll('.dot').forEach(d=>d.classList.toggle('on',d.dataset.c===c))};sel(cur);
  st.querySelector('.pal').addEventListener('pointerdown',e=>{const d=e.target.closest('.dot');if(d){sel(d.dataset.c);cnt=0;sfx.drop();say(cap(cur)+'!')}});
  $('#cl').onclick=()=>{cv.innerHTML='';sfx.drop();say('All clean!')};
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,s=90+rnd(70),h=COL[cur].hex;seed=(seed*7+13)%9973+1;
   const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 100 100');el.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px`;
   el.innerHTML=`<path d="${blobPath(50,50,34,seed,11)}" fill="${h}" stroke="${h==='#fdd22b'?'#e0b400':'none'}"/>${[0,1,2,3].map(i=>`<circle cx="${50+Math.cos(i*1.7+seed)*44}" cy="${50+Math.sin(i*1.7+seed)*44}" r="${3+i%3*2}" fill="${h}"/>`).join('')}`;
   cv.append(el);if(cv.children.length>40)cv.firstChild.remove();sfx.splat();say(cap(cur)+'!');word(st,cur,COL[cur].tr,h);
   if(++cnt>=3){cnt=0;const i=A.cols.indexOf(cur);later(()=>sel(A.cols[(i+1)%A.cols.length]),300)}});
  g.again=()=>say(`Tap tap! ${cap(cur)}!`);later(()=>say('Let\'s paint! Tap tap!'),300)},

 song(g,A){const st=g.st;const age=R.age;let tok=0,beat=null;
  const lines=c=>{const o=COL[c].obj;return age==='yas-1-2'?[`${cap(c)}! ${cap(c)}!`,`I see ${c}!`]:age==='yas-3-4'?[`${cap(c)}, ${c}, I see ${c}!`,`${cap(np(c,o))}!`]:[`${cap(c)}, ${c}, what is ${c}?`,`${isC(o,c)}!`]};
  st.innerHTML=`<div class="songbox"><div class="disc" id="sd" style="--c:#fff">${I.note}</div><div class="lyr" id="ly">Color song<small>Renk şarkısı</small></div><button class="big" id="pp">${I.play}<span>Oynat</span></button></div>`;
  const sd=$('#sd'),ly=$('#ly'),pp=$('#pp');
  const setBtn=on=>pp.innerHTML=on?`${I.stop}<span>Durdur</span>`:`${I.play}<span>Oynat</span>`;
  function startBeat(){const ch=[[48,52,55],[43,47,50],[45,48,52],[41,45,48]];let b=0;const tick=()=>{const c=ctx();if(!c)return;const t=c.currentTime+.02,crd=ch[Math.floor(b/4)%4];
    tone(hz(crd[0]),t,.35,'sine',b%2?.05:.11);if(b%2===0)crd.forEach(n=>tone(hz(n+12),t,.3,'triangle',.025));tone(2400,t,.04,'square',.012);
    sd.classList.remove('beat');void sd.offsetWidth;sd.classList.add('beat');b++};tick();beat=setInterval(tick,600)}
  const stop=()=>{tok++;clearInterval(beat);beat=null;stopSpeech();setBtn(false)};
  stops.push(()=>{tok++;clearInterval(beat)});
  async function run(){const my=++tok;const ok=()=>my===tok&&live(g.gen);setBtn(true);startBeat();
   for(const [i,c] of A.cols.entries()){if(!ok())return;const C=COL[c];sd.style.setProperty('--c',C.hex);sd.innerHTML=objSvg(C.obj,C.hex);sd.firstChild.style.background='none';
    ly.innerHTML=`${cap(c)}<small>${C.tr}</small>`;await sleep(jingle(MEL[i%2]));
    for(const l of lines(c)){if(!ok())return;ly.innerHTML=`${l}<small>${C.tr}</small>`;await say(l)}await sleep(250)}
   if(!ok())return;sd.style.setProperty('--c','#fff');sd.innerHTML=I.note;ly.innerHTML='Colors, colors, I love colors!<small>Renkleri seviyorum!</small>';sfx.yes();await say('Colors, colors, I love colors! Yay!');
   if(ok()){stop();addStar();confetti(st)}}
  pp.onclick=()=>beat?stop():run();g.again=()=>{if(!beat)run()}},

 find(g,A){const st=g.st;let streak=0,target,busy=false;
  const ask=()=>say(`Where is ${target}? Tap ${target}!`);
  function round(){busy=false;const n=Math.min(2+Math.floor(streak/3),4);const opts=shuffle(A.cols).slice(0,n);target=pick(opts);
   st.innerHTML=`<div class="grid"><div class="q"><button class="ib" id="qa" aria-label="Soruyu dinle">${I.spk}</button><span>Where is ${target}?</span></div><div class="choices">${opts.map((c,i)=>`<button class="blob" data-c="${c}" aria-label="${c}">${blobSvg(COL[c].hex,(i+1)*17+rnd(50))}</button>`).join('')}</div><div></div></div>`;
   $('#qa').onclick=ask;ask()}
  st.addEventListener('pointerdown',async e=>{const b=e.target.closest('.blob');if(!b||busy)return;const c=b.dataset.c;
   if(c===target){busy=true;streak++;b.classList.add('yes');st.querySelectorAll('.blob').forEach(x=>x!==b&&x.classList.add('dim'));sfx.yes();addStar();confetti(st);word(st,c,COL[c].tr,COL[c].hex);const gg=gen;await say(`Yes! ${cap(c)}! Great job!`);if(live(gg))later(round,400)}
   else{streak=Math.max(0,streak-1);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');sfx.no();say(`That is ${c}. Find ${target}!`)}});
  g.again=ask;round()},

 whatcolor(g,A){const st=g.st;let target,busy=false,last='';
  const ask=()=>say(`What color ${OB[COL[target].obj].pl?'are':'is'} the ${OB[COL[target].obj].en}?`);
  function round(){busy=false;do{target=pick(A.cols)}while(target===last&&A.cols.length>1);last=target;const o=COL[target].obj;
   const opts=shuffle([target,...shuffle(A.cols.filter(c=>c!==target)).slice(0,2)]);
   st.innerHTML=`<div class="grid"><div class="q"><button class="ib" id="qa" aria-label="Soruyu dinle">${I.spk}</button><span>What color ${OB[o].pl?'are':'is'} the ${OB[o].en}?</span></div><div class="obj">${objSvg(o,COL[target].hex)}</div><div class="choices">${opts.map((c,i)=>`<button class="blob" style="width:clamp(84px,18vmin,150px)" data-c="${c}" aria-label="${c}">${blobSvg(COL[c].hex,(i+3)*29)}</button>`).join('')}</div></div>`;
   $('#qa').onclick=ask;ask()}
  st.addEventListener('pointerdown',async e=>{const b=e.target.closest('.blob');if(!b||busy)return;const c=b.dataset.c;
   if(c===target){busy=true;b.classList.add('yes');sfx.yes();addStar();confetti(st);st.querySelector('.obj').classList.add('yes');const gg=gen;await say(`Yes! ${isC(COL[c].obj,c)}!`);if(live(gg))later(round,400)}
   else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');sfx.no();say(`That is ${c}. Try again!`)}});
  g.again=ask;round()},

 colorit(g,A){const st=g.st;let paint=null,task=null,busy=false;st.classList.add('scroll');
  const ask=()=>say(`Color the ${OB[task.o].en} ${task.c}!`);
  function round(){busy=false;const objs=shuffle(ALL).slice(0,3).map(c=>COL[c].obj);task={o:pick(objs),c:pick(A.cols)};
   st.innerHTML=`<div class="grid"><div class="q"><button class="ib" id="qa" aria-label="Talimatı dinle">${I.spk}</button><span>Color the ${OB[task.o].en} ${task.c}!</span></div><div class="scene">${objs.map(o=>`<button class="thing" data-o="${o}" aria-label="${o}">${objSvg(o,'#ffffff')}</button>`).join('')}</div><div class="pal st">${A.cols.map(c=>`<button class="dot${c===paint?' on':''}" data-c="${c}" style="--c:${COL[c].hex}" aria-label="${c}"></button>`).join('')}</div></div>`;
   $('#qa').onclick=ask;ask()}
  st.addEventListener('pointerdown',async e=>{if(busy)return;const d=e.target.closest('.dot');
   if(d){paint=d.dataset.c;st.querySelectorAll('.dot').forEach(x=>x.classList.toggle('on',x===d));sfx.drop();say(cap(paint)+'!');return}
   const t=e.target.closest('.thing');if(!t)return;const o=t.dataset.o;
   if(!paint){sfx.no();say('Pick a color first!');return}
   if(o!==task.o){t.classList.remove('no');void t.offsetWidth;t.classList.add('no');sfx.no();say(`${OB[o].pl?'Those are the':'That is the'} ${OB[o].en}. Color the ${OB[task.o].en}!`);return}
   const bs=t.querySelectorAll('.b');bs.forEach(p=>p.setAttribute('fill',COL[paint].hex));
   if(paint!==task.c){t.classList.remove('no');void t.offsetWidth;t.classList.add('no');sfx.no();const gg=gen;await say(`That is ${paint}. We need ${task.c}!`);if(live(gg)&&!busy)bs.forEach(p=>p.setAttribute('fill','#ffffff'));return}
   busy=true;t.classList.add('yes');sfx.yes();addStar();confetti(st);const gg=gen;await say(`Great! ${cap(np(task.c,task.o))}!`);if(live(gg))later(round,700)});
  g.again=ask;round()},

 mix(g,A){const st=g.st;let sel=[],busy=false;st.classList.add('scroll');
  st.innerHTML=`<div class="mixw"><div class="pots">${Object.entries(PAINTS).map(([c,h])=>`<button class="pot" data-c="${c}" aria-label="${c}">${pot(h)}</button>`).join('')}</div>
  <div class="bowlr"><div class="slot" id="s0"></div><button class="bowl" id="bw" aria-label="Kaseyi boşalt">${bowlSvg}</button><div class="slot" id="s1"></div></div>
  <div class="res" id="rs">Pick two colors!</div><div class="found" id="fd"></div></div>`;
  const liq=$('#liq'),rs=$('#rs'),bw=$('#bw');
  const drawFound=()=>{$('#fd').innerHTML=MIX.map(m=>{const f=K().found.includes(m[1]);return `<div class="${f?'f':''}"><i style="${f?`background:${m[2]}`:''}"></i>${f?m[1]:'?'}</div>`}).join('')};drawFound();
  const reset=()=>{sel=[];['s0','s1'].forEach(id=>{const s=$('#'+id);s.classList.remove('f');s.style.removeProperty('--c')});liq.style.fill='#efeaff';rs.textContent='Pick two colors!'};
  st.addEventListener('pointerdown',async e=>{const p=e.target.closest('.pot');if(e.target.closest('#bw')&&!busy){reset();sfx.drop();return}if(!p||busy)return;
   if(sel.length===2)reset();const c=p.dataset.c;sel.push(c);const s=$('#s'+(sel.length-1));s.style.setProperty('--c',PAINTS[c]);s.classList.add('f');sfx.drop();p.classList.remove('yes');void p.offsetWidth;p.classList.add('yes');
   if(sel.length===1){liq.style.fill=PAINTS[c];rs.textContent=cap(c);say(cap(c)+'!');return}
   busy=true;const gg=gen;const [a,b]=sel;let res,hex,tr;
   if(a===b){res=a;hex=PAINTS[a];tr=''}else{const m=MIX.find(m=>m[0]===[a,b].sort().join('+'));res=m[1];hex=m[2];tr=m[3]}
   $('#g1').setAttribute('stop-color',PAINTS[a]);$('#g2').setAttribute('stop-color',PAINTS[b]);liq.style.fill='url(#gm)';rs.textContent=`${cap(a)} and ${b}…`;
   await say(`${cap(a)} and ${b}.`);if(!live(gg))return;bw.classList.add('mixing');tone(300,now(),.6,'sine',.12,700);await sleep(800);if(!live(gg))return;bw.classList.remove('mixing');
   liq.style.fill=hex;rs.textContent=a===b?`Still ${a}!`:`${cap(res)}! (${tr})`;
   const isNew=a!==b&&!K().found.includes(res);if(isNew){K().found.push(res);saveKid();addStar();confetti(st);drawFound()}sfx.yes();
   await say(a===b?`${cap(a)} and ${a} make ${a}!`:`${cap(a)} and ${b} make ${res}!`);if(isNew&&live(gg))await say('A new color!');busy=false});
  g.again=()=>say('Pick two colors and mix them!');later(()=>say('Pick two colors and mix them!'),300)}
};

/* ---------- parent sheet ---------- */
const sheet=$('#sheet');
function openSheet(){const seg=(k,a,b)=>`<div class="seg" data-k="${k}"><button data-v="1" class="${S[k]?'on':''}">${a}</button><button data-v="0" class="${S[k]?'':'on'}">${b}</button></div>`;
 sheet.innerHTML=`<div class="in" role="dialog" aria-label="Ebeveyn ayarları"><h2>Ebeveyn ayarları</h2>
 ${kid?`<div class="row"><span>${esc(kid.name)}, ${ageTxt(kid)}</span><div class="seg"><button id="ed">Profili düzenle</button><button id="sw">Çocuk değiştir veya ekle</button></div></div>`:''}
 <div class="row"><span>Konuşma hızı</span>${seg('slow','Daha yavaş','Normal')}</div>
 <div class="row"><span>Müzik ve efekt sesleri</span>${seg('music','Açık','Kapalı')}</div>
 <div class="row"><label for="vs"><b>Yedek ses (kayıtlı ses olmayan cümleler için)</b></label>${voices.length?`<select id="vs">${voices.map(v=>`<option ${voice&&v.name===voice.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select>`:'<span class="warn">Bu cihazda İngilizce ses bulunamadı. Ayarlar &gt; Erişilebilirlik &gt; Sesli içerik bölümünden İngilizce ses indirilebilir.</span>'}</div>
 <button class="big" id="tt">${I.spk}<span>Sesi dene</span></button>
 ${kid?`<div class="row"><span>Yıldızlar: ${K().stars}, keşfedilen renk: ${K().found.length}/10</span><div class="seg"><button id="rz">Sıfırla</button></div></div>`:''}
 <p style="margin:0;font-size:15px">${auth.state==='in'?'Giriş yapılan hesap: '+esc(auth.email)+'.':'Deneme modu: profiller yalnızca bu cihazda.'} Ses gelmezse telefonun sessiz modunu kapatın.</p>
 <div class="seg">${auth.state==='in'?'<button id="lo">Çıkış yap</button>':''}<button id="hm">Ana sayfaya dön</button><button id="cx" class="on">Kapat</button></div></div>`;
 sheet.hidden=false;
 sheet.querySelectorAll('.seg[data-k]').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b)return;S[s.dataset.k]=b.dataset.v==='1';save();s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
 const hello=()=>say('Hello! Red, blue, yellow!');
 const vs=$('#vs');if(vs)vs.onchange=()=>{S.voice=vs.value;save();loadVoices();hello()};
 $('#tt').onclick=()=>{sfx.yes();hello()};
 const rz=$('#rz');if(rz)rz.onclick=()=>{kid.stars=0;kid.found=[];saveKid();openSheet()};
 const ed=$('#ed');if(ed)ed.onclick=()=>{closeSheet();editing=kid;go('profil')};
 const sw=$('#sw');if(sw)sw.onclick=()=>{closeSheet();go('cocuklar')};
 $('#hm').onclick=()=>{closeSheet();go('')};
 const lo=$('#lo');if(lo)lo.onclick=async()=>{closeSheet();stopAll();kid=null;R.v='';R.act=null;try{await sb.auth.signOut()}catch(e){}go('')};
 $('#cx').onclick=closeSheet}
function closeSheet(){sheet.hidden=true;const s=$('#sc');if(s)s.textContent=K().stars}
sheet.addEventListener('click',e=>{if(e.target===sheet)closeSheet()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet()});

window.__phrases=()=>{const P=new Set();const add=x=>P.add(x);
 ['Hello!','Hello! Red, blue, yellow!','Touch a balloon!','Balloons! Touch a balloon!',"Let's paint! Tap tap!",'All clean!','Colors, colors, I love colors! Yay!','Pick a color first!','Pick two colors and mix them!','A new color!'].forEach(add);
 ALL.forEach(c=>{const C=cap(c),o=COL[c].obj;add(C+'!');add(`${C}! ${C} balloon!`);add(`Tap tap! ${C}!`);add(`${C}! ${C}!`);add(`I see ${c}!`);add(`${C}, ${c}, I see ${c}!`);add(`${cap(np(c,o))}!`);add(`${C}, ${c}, what is ${c}?`);add(`${isC(o,c)}!`);
  add(`Where is ${c}? Tap ${c}!`);add(`Yes! ${C}! Great job!`);add(`What color ${OB[o].pl?'are':'is'} the ${OB[o].en}?`);add(`Yes! ${isC(o,c)}!`);add(`That is ${c}. Try again!`);
  ALL.forEach(t=>{if(t!==c){add(`That is ${c}. Find ${t}!`);add(`That is ${c}. We need ${t}!`)}});
  Object.keys(OB).forEach(ob=>{add(`Color the ${OB[ob].en} ${c}!`);add(`Great! ${cap(np(c,ob))}!`)})});
 Object.keys(OB).forEach(a=>Object.keys(OB).forEach(b=>{if(a!==b)add(`${OB[a].pl?'Those are the':'That is the'} ${OB[a].en}. Color the ${OB[b].en}!`)}));
 const PK=Object.keys(PAINTS);PK.forEach(a=>{add(cap(a)+'!');PK.forEach(b=>{add(`${cap(a)} and ${b}.`);if(a===b)add(`${cap(a)} and ${a} make ${a}!`);else add(`${cap(a)} and ${b} make ${MIX.find(m=>m[0]===[a,b].sort().join('+'))[1]}!`)})});
 return [...P]};
addEventListener('hashchange',route);
route();
initAuth();
}

