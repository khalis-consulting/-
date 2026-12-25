'use strict';
/* داده‌های جزوه */
const CH=[{n:'فصل ۱',t:'مجموعه، الگو و دنباله',c:'#ffc02e'},{n:'فصل ۲',t:'مثلثات',c:'#ffa04a'},{n:'فصل ۳',t:'توان‌های گویا و عبارت‌های جبری',c:'#c9d94f'},{n:'فصل ۶',t:'شمارش، بدون شمردن',c:'#ff9e9a'}];
const L=[
 [0,'فصل ۱ درس ۱','مجموعه‌های متناهی و نامتناهی',['متناهی و','نامتناهی'],2,3,6,36],
 [0,'فصل ۱ درس ۲','متمم یک مجموعه',['متمم','مجموعه'],7,8,11,36],
 [0,'فصل ۱ درس ۳','الگو و دنباله',['الگو و','دنباله'],12,13,16,35],
 [0,'فصل ۱ درس ۴','دنباله‌های حسابی و هندسی',['حسابی و','هندسی'],17,18,20,36],
 [1,'فصل ۲ درس ۱','نسبت‌های مثلثاتی',['نسبت‌های','مثلثاتی'],21,22,27,36],
 [1,'فصل ۲ درس ۲','دایرهٔ مثلثاتی',['دایرهٔ','مثلثاتی'],28,29,33,36],
 [1,'فصل ۲ درس ۳','روابط بین نسبت‌های مثلثاتی',['روابط','مثلثاتی'],34,35,38,36],
 [2,'فصل ۳ درس ۱','ریشه و توان',['ریشه','و توان'],39,40,42,34],
 [2,'فصل ۳ درس ۲','ریشهٔ nاُم',['ریشهٔ','nاُم'],43,44,46,34],
 [2,'فصل ۳ درس ۳','توان‌های گویا',['توان‌های','گویا'],47,48,50,34],
 [2,'فصل ۳ درس ۴','عبارت‌های جبری',['عبارت‌های','جبری'],51,52,55,35],
 [3,'فصل ۶ درس ۱','شمارش',['شمارش'],56,57,60,34],
 [3,'فصل ۶ درس ۲','جایگشت',['جایگشت'],61,62,64,35]
].map((a,i)=>({i,ch:a[0],code:a[1],t:a[2],s:a[3],rev:a[4],p1:a[5],p2:a[6],n:a[7]}));
const TOTAL=L.reduce((s,x)=>s+x.n,0);
const EX=[{p:65,g:87,b:[1,1,1,1,1.25,1,1.25,1,1,.75,1.25,1,1.25,.5,1.25,1.25,1,1,1.25]},{p:69,g:88,b:[1,1,1,1.25,1,1,1,1.25,1,.75,1.25,.75,1,.75,1.25,1.5,1,1,1.25]},{p:73,g:89,b:[1,1,1,1,1.25,1,1.25,1,1,.75,1.25,.75,1.25,.75,1.25,1.25,1,1,1.25]}];
const exl=(e,q)=>({4:[0],5:[1],6:[2],7:[e===1?2:3],8:[3],9:[4],10:[4],11:[e===2?5:6],12:[5],13:[6],14:[7],15:[8,9],16:[10],17:[10],18:[11],19:[12]}[q]||[]);
const ACT=['درسنامهٔ جزوه رو خوندم','کتاب درسی حل کردم','جزوهٔ کلاس رو مرور کردم','فیلم آموزشی دیدم','نمونه‌سؤال مدرسه حل کردم'];
const MOOD=['گیج','خسته','معمولی','خوب','عالی'];
/* ابزارها */
const $=(s,r=document)=>r.querySelector(s);
const fa=x=>String(x).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const en=x=>String(x).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addD=(d,n)=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return x};
const fromK=k=>{const a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2],12)};
const today=()=>dk(new Date());
const JF=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long'});
const JP=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',weekday:'long',year:'numeric'});
const jd=(k,y)=>{const p={};(y?JP:JF).formatToParts(fromK(k)).forEach(x=>p[x.type]=x.value);return p.weekday+' '+p.day+' '+p.month+(y?' '+p.year:'')};
const jday=k=>{let r='';JF.formatToParts(fromK(k)).forEach(x=>{if(x.type==='day')r=x.value});return r};
const hm=m=>{m=Math.round(m||0);const h=Math.floor(m/60),r=m%60;return !m?'۰ دقیقه':[h?fa(h)+' ساعت':'',r?fa(r)+' دقیقه':''].filter(Boolean).join(' و ')};
const num=x=>fa(String(Math.round(x*100)/100)).replace('.','٫');
const b64=s=>{const b=new TextEncoder().encode(s);let r='';b.forEach(c=>r+=String.fromCharCode(c));return btoa(r).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const r=atob(s);return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(r,c=>c.charCodeAt(0)))};
const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)};
const pack=(p,o)=>{const c=b64(JSON.stringify(o));return p+'.'+c+'.'+fnv(c)};
const unpack=(p,s)=>{const m=String(s).match(new RegExp(p+'\\.([A-Za-z0-9_-]+)\\.([a-z0-9]+)'));if(!m||fnv(m[1])!==m[2])return null;try{return JSON.parse(ub64(m[1]))}catch(e){return null}};
/* لینک شخصی:  #helma.<نام> */
const parseLink=t=>{const m=String(t||'').match(/#([a-z0-9-]{2,24})\.([A-Za-z0-9_-]{2,120})\s*$/i);if(!m)return null;try{const n=ub64(m[2]).trim().slice(0,40);return n&&!/[<>]/.test(n)?{k:m[1].toLowerCase(),n}:null}catch(e){return null}};
const mkLink=(base,k,n)=>base+'#'+k+'.'+b64(n);
