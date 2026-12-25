'use strict';
let me=null,S=null,tab='hive',rday=null,brush=1,cur=null;
const root=document.documentElement;
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}};
const fresh=()=>({v:1,mode:'full',theme:'',exam:'',q:{},rev:{},log:{},iss:[],ex:[],bd:{},run:null,hi:0,ans:{},way:'site',fs:18,last:null});
function load(){let o=null;try{o=JSON.parse(LS.get('m10_'+me.k)||'null')}catch(e){}S=Object.assign(fresh(),o||{})}
let warned=false;
function save(){if(!LS.set('m10_'+me.k,JSON.stringify(S))&&!warned){warned=true;toast('حافظهٔ مرورگر بسته است؛ گزارش رو همین حالا بفرست تا پاک نشه.')}}
const day=(k=today())=>S.log[k]||(S.log[k]={q:{},min:0,act:[],tp:[],hd:[],hx:'',msg:'',fo:0,mo:-1,ex:[],sent:0});
const peek=k=>S.log[k]||null;
/* محاسبه */
const tgt=l=>S.mode==='full'?l.n:Math.floor(l.n/2);
const marks=i=>S.q[i]||{};
const cnt=(i,s)=>Object.values(marks(i)).filter(v=>!s||v===s).length;
const prog=l=>Math.min(1,cnt(l.i)/tgt(l));
const doneAll=()=>L.reduce((a,l)=>a+cnt(l.i),0);
const active=k=>{const d=peek(k);return !!d&&(d.min>0||Object.values(d.q).some(o=>Object.keys(o).length)||d.sent||(d.ex||[]).length)};
function streak(){let d=new Date(),n=0;if(!active(dk(d)))d=addD(d,-1);while(active(dk(d))){n++;d=addD(d,-1)}return n}
const left=()=>S.exam?Math.round((fromK(S.exam)-fromK(today()))/864e5):null;
const openIss=()=>S.iss.filter(x=>!x.done);
function weak(){const e=S.ex[S.ex.length-1];if(!e)return[];const g={},m={};EX[e.no].b.forEach((b,i)=>exl(e.no,i+1).forEach(l=>{g[l]=(g[l]||0)+(e.s[i]||0);m[l]=(m[l]||0)+b}));return Object.keys(m).map(Number).map(l=>({l,r:g[l]/m[l]})).filter(x=>x.r<.7).sort((a,b)=>a.r-b.r)}
function nextStep(){
  if(S.mode==='goal'){
    if(!S.ex.length)return{ex:0,t:'با روش هدفمند، اول امتحان ۱ رو همین‌جا بزن تا بفهمیم کجا باید کار کنیم.',b:'بریم امتحان ۱'};
    const w=weak().find(x=>prog(L[x.l])<1);
    if(w)return{l:w.l,t:'توی امتحان '+fa(S.ex[S.ex.length-1].no+1)+' از «'+L[w.l].t+'» نمره جا موند. اول مرور و نکاتش، بعد یکی در میون تمرین.',b:'بریم سراغش'};
    const n=[0,1,2].find(i=>!S.ex.some(e=>e.no===i));
    if(n!=null)return{ex:n,t:'اشکال‌های امتحان قبلی رو جمع کردی! حالا امتحان '+fa(n+1)+' رو امتحان کن.',b:'بریم امتحان '+fa(n+1)};
  }
  const l=L.find(l=>prog(l)<1);
  if(!l)return{ex:0,t:'همهٔ خونه‌ها پر از عسل شد! حالا وقت امتحان شبیه‌سازه.',b:'بریم امتحان'};
  const m=marks(l.i);let q=1;while(q<=l.n&&(m[q]||(S.mode!=='full'&&q%2)))q++;
  const c=cnt(l.i);
  return{l:l.i,go:c?1:0,t:c?'توی «'+l.t+'» رسیدی به سؤال '+fa(Math.min(q,l.n))+'. '+fa(tgt(l)-Math.min(tgt(l),c))+' سؤال دیگه، این خونه پر می‌شه.':'خونهٔ بعدی «'+l.t+'»ه. اول مرور و نکاتش رو بخون، بعد سؤال‌ها رو همین‌جا حل کن.',b:c?'ادامهٔ سؤال‌ها':'بریم '+l.code};
}
/* تصویرها */
const I={
 hive:'<path d="M12 2.6 20 7.2v9.6l-8 4.6-8-4.6V7.2z"/><path d="M12 7.4 16 9.7v4.6l-4 2.3-4-2.3V9.7z" fill="currentColor"/>',
 pen:'<path d="M4 20h16M6 16l9.6-9.6a2.1 2.1 0 0 1 3 3L9 19l-4 1z"/>',
 ask:'<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M10 9a2 2 0 1 1 2.6 2c-.5.2-.6.5-.6 1M12 13.9v.1"/>',
 clk:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 me:'<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4l-5.2 2.8 1-5.9L3.500 9.200l5.900-.8z"/>',
 sun:'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 send:'<path d="M21 4 3 11l6 2.500L12 20l3-5z"/><path d="m9 13.500 5-4"/>',
 share:'<path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v8h14v-8"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
 play:'<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>',
 plus:'<path d="M12 5v14M5 12h14"/>'};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';
const bee=(c='')=>'<svg class="'+c+'" viewBox="0 0 120 104" aria-hidden="true"><g class="wing b" opacity=".92"><ellipse cx="50" cy="26" rx="15" ry="25" transform="rotate(-24 50 26)" fill="#dff0ff" stroke="#6d8fc4" stroke-width="2.500"/></g><g class="wing" opacity=".92"><ellipse cx="72" cy="24" rx="15" ry="25" transform="rotate(16 72 24)" fill="#eef7ff" stroke="#6d8fc4" stroke-width="2.500"/></g><path d="M22 66 8 70l13 5z" fill="#1a2350"/><clipPath id="bb"><ellipse cx="62" cy="66" rx="42" ry="30"/></clipPath><ellipse cx="62" cy="66" rx="42" ry="30" fill="#ffc02e"/><g clip-path="url(#bb)" fill="#1a2350"><rect x="28" y="30" width="11" height="74"/><rect x="50" y="30" width="11" height="74"/></g><ellipse cx="62" cy="66" rx="42" ry="30" fill="none" stroke="#1a2350" stroke-width="3"/><path d="M88 40q4-14 14-14M80 38q0-13 8-18" fill="none" stroke="#1a2350" stroke-width="3" stroke-linecap="round"/><circle cx="103" cy="26" r="4" fill="#1a2350"/><circle cx="89" cy="19" r="4" fill="#1a2350"/><g fill="#fff" stroke="#1a2350" stroke-width="2.500"><circle cx="77" cy="61" r="8"/><circle cx="95" cy="61" r="7"/><path d="M85 60h3" /></g><circle cx="79" cy="62" r="3" fill="#1a2350"/><circle cx="96" cy="62" r="3" fill="#1a2350"/><path d="M80 77q7 7 14 0" fill="none" stroke="#1a2350" stroke-width="3" stroke-linecap="round"/><circle cx="72" cy="74" r="4" fill="#ff8f6b" opacity=".7"/></svg>';
const drip='<svg class="drip" viewBox="0 0 480 54" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H480V14C462 14 462 34 446 34S430 12 412 12 392 50 372 50 352 14 330 14 312 26 296 26 280 10 256 10 232 40 212 40 194 12 170 12 150 22 134 22 116 10 96 10 80 46 58 46 40 14 22 14 10 24 0 24Z"/></svg>';
const headr=(t,s,mini)=>'<header class="top'+(mini?' mini':'')+'"><div class="row"><span class="small">'+s+'</span><button class="iconb" data-a="theme" aria-label="عوض کردن رنگ صفحه">'+ic('sun')+'</button></div><h1 class="disp">'+t+'</h1>'+drip+'</header><div class="under"></div>';
/* کندو: ۵ ردیف ۳-۲-۳-۲-۳ */
const R=70,HW=121.2,PX=[];
(()=>{let i=0;[3,2,3,2,3].forEach((c,r)=>{for(let k=0;k<c;k++){PX[i++]=[(c===3?321.200:260.600)-k*HW,76+r*107]}})})();
const hexp=(x,y,r)=>[0,1,2,3,4,5].map(a=>{const t=Math.PI/180*(60*a-90);return(x+r*Math.cos(t)).toFixed(1)+','+(y+r*Math.sin(t)).toFixed(1)}).join(' ');
function comb(){
  const H=76*2+4*107;let s='<svg class="comb" viewBox="0 0 400 '+H+'" role="group" aria-label="نقشهٔ کندو، ۱۳ درس"><defs>';
  L.forEach((l,i)=>{s+='<clipPath id="hx'+i+'"><polygon points="'+hexp(PX[i][0],PX[i][1],R-5)+'"/></clipPath>'});s+='</defs>';
  [[18.2,183],[381.8,183],[18.2,397],[381.8,397]].forEach(p=>{s+='<polygon points="'+hexp(p[0],p[1],R-5)+'" fill="var(--wax)" stroke="var(--waxline)" stroke-width="3" class="side"/>'});
  L.forEach((l,i)=>{const[x,y]=PX[i],p=prog(l),c=CH[l.ch].c,top=y+R-5-(2*(R-5))*p,lv=p?(p>=1?y-R:top):y+R+8;
    const bad=openIss().filter(z=>z.l===i).length,ln=l.s.length;
    const tx=col=>{let t='';l.s.forEach((w,k)=>{t+='<text x="'+x+'" y="'+(y-(ln===2?20:8)+k*25)+'" text-anchor="middle" font-size="21" font-family="Lalezar,Vazir" fill="'+col+'">'+w+'</text>'});
      return t+'<text x="'+x+'" y="'+(y+(ln===2?33:28))+'" text-anchor="middle" font-size="15.500" font-weight="700" font-family="Vazir" fill="'+col+'">'+(p>=1?'پر شد':fa(cnt(i))+' از '+fa(tgt(l)))+'</text>'};
    s+='<g class="cell" data-a="lesson" data-i="'+i+'" tabindex="0" role="button" aria-label="'+l.code+'، '+l.t+'، '+fa(cnt(i))+' سؤال از '+fa(tgt(l))+'"><polygon points="'+hexp(x,y,R-5)+'" fill="var(--wax)"/><g clip-path="url(#hx'+i+')">'+
      '<g class="lv" data-lv="'+lv.toFixed(1)+'" style="transform:translateY('+(S._lv&&S._lv[i]!=null?S._lv[i]:y+R+8)+'px)"><g class="wv" style="animation-duration:'+(4+i%4)+'s"><path d="M'+(x-70)+' 0q15.750-9 31.500 0t31.500 0 31.500 0 31.500 0 31.500 0 31.500 0 31.500 0 31.500 0V170H'+(x-70)+'z" fill="'+c+'"/></g></g>'+
      '</g>'+
      tx('#1a2350')+
      '<polygon class="bd" points="'+hexp(x,y,R-5)+'" fill="none" stroke="'+(p>=1?'var(--honey2)':'var(--waxline)')+'" stroke-width="4" stroke-linejoin="round"/>'+
      '<circle cx="'+x+'" cy="'+(y-47)+'" r="4.500" fill="'+c+'" stroke="#1a2350" stroke-opacity=".5"/>'+
      (bad?'<g><circle cx="'+(x+38)+'" cy="'+(y-42)+'" r="13" fill="var(--iss)"/><text x="'+(x+38)+'" y="'+(y-36.500)+'" text-anchor="middle" font-size="15" font-weight="700" font-family="Vazir" fill="var(--card)">'+fa(bad)+'</text></g>':'')+'</g>'});
  return s+'</svg>'}
function settle(){const n=nextStep(),f=$('.fly'),h=$('.hive');if(!h)return;S._lv=S._lv||{};
  requestAnimationFrame(()=>setTimeout(()=>{document.querySelectorAll('.lv').forEach((g,i)=>{g.style.transform='translateY('+g.dataset.lv+'px)';S._lv[i]=g.dataset.lv});
    if(f&&n.l!=null){const k=h.clientWidth/400,p=PX[n.l];f.style.transform='translate('+((p[0]-70)*k).toFixed(0)+'px,'+((p[1]-88)*k+34).toFixed(0)+'px)'}else if(f)f.style.display='none'},60))}
/* صفحه‌ها */
const V={};
V.hive=()=>{const n=nextStep(),d=left(),st=streak(),all=L.reduce((a,l)=>a+tgt(l),0),dn=L.reduce((a,l)=>a+Math.min(tgt(l),cnt(l.i)),0);
  let pace='';if(d>0&&dn<all)pace='برای اینکه تا امتحان کندو پر بشه، روزی حدود '+fa(Math.ceil((all-dn)/Math.max(1,d)))+' سؤال کافیه.';
  const md={full:'همهٔ سؤال‌ها، درس به درس.',even:'فقط سؤال‌های زوج هر درس؛ نصف کار، همون پوشش.',goal:'اول امتحان شبیه‌ساز، بعد فقط درس‌هایی که نمره جا موند.'};
  return headr('سلام '+esc(me.n.split(' ')[0])+'!','کندوی ریاضیِ '+esc(me.n))+
  '<div class="say"><div class="bub"><p>'+n.t+'</p><button class="btn sm" style="margin-top:10px" data-a="next">'+n.b+'</button></div><div class="beewrap">'+bee('bob')+'</div></div>'+
  runBar()+
  '<div class="stats"><div class="stat"><b class="disp">'+fa(doneAll())+'</b><span>سؤال از '+fa(TOTAL)+'</span></div><div class="stat"><b class="disp">'+fa(st)+'</b><span>روز پشت سر هم</span></div><button class="stat" data-a="examdate"><b class="disp">'+(d==null?'؟':d>=0?fa(d):'✓')+'</b><span>'+(d==null?'تاریخ امتحانت؟':d>0?'روز تا امتحان':d===0?'امروز امتحانه!':'امتحان تموم شد')+'</span></button></div>'+
  (pace?'<p class="sub" style="text-align:center;margin-top:10px">'+pace+'</p>':'')+
  '<div class="hive">'+comb()+'<div class="fly">'+bee()+'</div></div><div class="legend">'+CH.map(c=>'<span><i style="background:'+c.c+'"></i>'+c.n+'، '+c.t+'</span>').join('')+'</div>'+
  '<section class="card luck"><div class="hx disp">؟</div><div style="flex:1"><h2 class="disp">سؤال شانسی</h2><p class="sub">زنبور یکی از سؤال‌های حل‌نکرده‌ات رو میاره؛ همین‌جا حلش کن.</p><button class="btn sm" style="margin-top:8px" data-a="luck">یکی بده</button></div></section>'+
  '<section class="card"><h2 class="disp">با کدوم روش پیش می‌ری؟</h2><div class="seg">'+[['full','کامل'],['even','سؤال‌های زوج'],['goal','هدفمند']].map(m=>'<button data-a="mode" data-v="'+m[0]+'" aria-pressed="'+(S.mode===m[0])+'">'+m[1]+'</button>').join('')+'</div><p class="sub" style="margin-top:10px">'+md[S.mode]+'</p></section>'+foot()};
const foot=()=>'<p class="foot">معلم ریاضی: محسن خلیلی<br>ادیبستان بامداد پارسی</p>';
const sumQ=d=>{const r=[0,0,0];if(d)Object.values(d.q).forEach(o=>Object.values(o).forEach(v=>r[v-1]++));return r};
V.report=()=>{const k=rday||(rday=today()),d=day(k),q=sumQ(d),tot=q[0]+q[1]+q[2],D=[0,1,2].map(i=>dk(addD(new Date(),-i)));
  const les=Object.keys(d.q).filter(i=>Object.keys(d.q[i]).length);
  return headr('گزارش ریاضی',jd(k,1),1)+
  '<div class="seg" style="margin-top:0">'+D.map((x,i)=>'<button data-a="rday" data-v="'+x+'" aria-pressed="'+(x===k)+'">'+['امروز','دیروز','پریروز'][i]+'</button>').join('')+'</div>'+runBar()+
  '<section class="card"><h2 class="disp">چقدر ریاضی خوندی؟</h2><div class="mins"><button class="rnd" data-a="min" data-v="-5" aria-label="۵ دقیقه کمتر">−</button><b class="disp'+(d.min>60&&d.min%60?' lg':'')+'">'+hm(d.min)+'</b><button class="rnd" data-a="min" data-v="5" aria-label="۵ دقیقه بیشتر">+</button></div><div class="chips" style="justify-content:center">'+[15,30,45,60].map(m=>'<button class="chip" data-a="min" data-v="'+m+'">+'+fa(m)+' دقیقه</button>').join('')+'</div>'+(k===today()&&!S.run?'<div class="rowb"><button class="btn ghost" data-a="timer">'+ic('clk')+'با تایمر تمرکز بخون</button></div>':'')+'</section>'+
  '<section class="card"><h2 class="disp">تمرین‌های حل‌شده</h2>'+(tot?'<p class="sub">این‌ها رو خودِ کندو از روی خونه‌ها برداشته.</p>'+les.map(i=>{const v=Object.values(d.q[i]),l=L[i];return'<button class="hist" data-a="lesson" data-i="'+i+'"><span><b>'+l.t+'</b><br><span class="sub">'+l.code+'</span></span><span style="flex:none;text-align:left"><b>'+fa(v.length)+' سؤال</b><br><span class="sub">'+[[1,'درست'],[2,'غلط'],[3,'اشکال']].map(z=>[v.filter(y=>y===z[0]).length,z[1]]).filter(z=>z[0]).map(z=>fa(z[0])+' '+z[1]).join('، ')+'</span></span></button>'}).join(''):'<p class="sub">'+(k===today()?'هنوز سؤالی علامت نزدی. توی کندو یه درس رو باز کن و سؤال‌هاش رو حل کن؛ خودش میاد اینجا.':'برای این روز سؤالی علامت نخورده.')+'</p>'+(k===today()?'<div class="rowb"><button class="btn ghost" data-a="pick">بریم سر سؤال‌ها</button></div>':''))+
  '<label class="l" id="lact">کار دیگه‌ای هم کردی؟</label><div class="chips">'+ACT.map((a,i)=>'<button class="chip" data-a="tog" data-f="act" data-v="'+i+'" aria-pressed="'+d.act.includes(i)+'">'+a+'</button>').join('')+'</div></section>'+
  '<section class="card"><h2 class="disp">روی کدوم درس‌ها کار کردی؟</h2><div class="chips">'+L.map(l=>'<button class="chip" data-a="tog" data-f="tp" data-v="'+l.i+'" aria-pressed="'+(d.tp.includes(l.i)||les.includes(String(l.i)))+'">'+l.s.join(' ')+'</button>').join('')+'</div></section>'+
  '<section class="card"><h2 class="disp">کجاها رو خوب نفهمیدی؟</h2><p class="sub">هرچی دقیق‌تر بگی، سر کلاس بهتر می‌شه روش وقت گذاشت.</p><div class="chips">'+L.map(l=>'<button class="chip h" data-a="tog" data-f="hd" data-v="'+l.i+'" aria-pressed="'+d.hd.includes(l.i)+'">'+l.s.join(' ')+'</button>').join('')+'</div><input class="field" data-in="hx" maxlength="200" placeholder="مثلاً: پیدا کردن قدرنسبت وقتی دو جمله رو داریم" aria-label="توضیح جایی که سخت بود" value="'+esc(d.hx)+'"><div class="rowb"><button class="btn ghost" data-a="newiss">'+ic('ask')+'یه سؤال مشخص دارم</button></div></section>'+
  '<section class="card"><h2 class="disp">حالت با ریاضی چطور بود؟</h2><div class="seg">'+MOOD.map((m,i)=>'<button data-a="set" data-f="mo" data-v="'+i+'" aria-pressed="'+(d.mo===i)+'">'+m+'</button>').join('')+'</div><label class="l">تمرکزت از ۵</label><div class="seg" style="margin-top:6px">'+[1,2,3,4,5].map(i=>'<button data-a="set" data-f="fo" data-v="'+i+'" aria-pressed="'+(d.fo===i)+'">'+fa(i)+'</button>').join('')+'</div><label class="l" for="msg">حرفی با معلم ریاضی داری؟</label><textarea class="field" id="msg" data-in="msg" maxlength="500" placeholder="هرچی دوست داری بنویس">'+esc(d.msg)+'</textarea></section>'+
  '<div style="margin-top:18px"><button class="btn" data-a="send">'+ic('send')+(d.sent?'دوباره بفرست':'فرستادن گزارش برای معلم')+'</button>'+(d.sent?'<p class="sub" style="text-align:center;margin-top:8px">گزارش این روز رو قبلاً فرستادی. اگه چیزی عوض شده، دوباره بفرست.</p>':'')+'</div>'};
V.iss=()=>{const a=openIss(),n=a.filter(x=>!x.sent),s=a.filter(x=>x.sent),z=S.iss.filter(x=>x.done);
  const row=x=>'<div class="iss"><div style="flex:1"><b>'+esc(isT(x))+'</b>'+(x.t?'<p class="sub" style="color:var(--ink)">'+esc(x.t)+'</p>':'')+'<p class="sub">'+(x.l!=null?L[x.l].code:'خارج از مجموعهٔ تمرین')+'</p>'+(x.l!=null&&x.q?'<button class="lnk" data-a="open2" data-l="'+x.l+'" data-q="'+x.q+'">باز کردن سؤال</button>':'')+'</div><button class="btn ghost sm" data-a="'+(x.done?'undone':'done')+'" data-id="'+x.id+'">'+(x.done?'برگردون':'حل شد')+'</button></div>';
  return headr('اشکال‌های من','هر گره‌ای رو اینجا بذار',1)+
  '<button class="btn" data-a="newiss">'+ic('plus')+'یه اشکال جدید</button>'+
  (a.length?'':'<section class="card" style="text-align:center"><div style="width:110px;margin:0 auto">'+bee('bob')+'</div><h2 class="disp" style="margin-top:6px">فعلاً گره‌ای نداری</h2><p class="sub">موقع حل، هر سؤالی رو نفهمیدی «اشکال دارم» بزن تا خودش بیاد اینجا.</p></section>')+
  (n.length?'<section class="card"><h2 class="disp">هنوز نفرستادی</h2>'+n.map(row).join('')+'<div class="rowb"><button class="btn" data-a="sendiss">'+ic('send')+'فرستادن '+fa(n.length)+' اشکال برای معلم</button></div><p class="sub" style="margin-top:8px">اگه عکس سؤال یا راه‌حل خودت رو داری، بعد از پیام، توی همون چت بفرستش.</p></section>':'')+
  (s.length?'<section class="card"><h2 class="disp">منتظر جواب</h2>'+s.map(row).join('')+'</section>':'')+
  (z.length?'<section class="card"><h2 class="disp">گره‌هایی که باز کردی ('+fa(z.length)+')</h2>'+z.slice(-8).reverse().map(row).join('')+'</section>':'')};
const isT=x=>x.l!=null?L[x.l].t+(x.q?'، سؤال '+fa(x.q):''):(x.tt||'سؤال آزاد');
V.exam=()=>{const r=S.run&&S.run.k==='exam'?S.run:null;
  let h=headr('امتحان شبیه‌ساز','۱۹ سؤال، ۲۰ نمره، ۱۲۰ دقیقه',1);
  if(r)h+='<section class="card" style="text-align:center"><h2 class="disp">امتحان '+fa(r.no+1)+' در جریانه</h2><p class="sub">سؤال‌ها رو همین‌جا ببین و حل کن، یا از صفحهٔ '+fa(EX[r.no].p)+' جزوه.</p><div class="clock disp" data-clock>'+clk()+'</div><p class="sub">ساعت حتی با بستن صفحه هم جلو می‌ره.</p><div class="rowb"><button class="btn" data-a="exopen">دیدن سؤال‌ها</button></div><div class="rowb"><button class="btn ghost" data-a="exend">تموم کردم</button><button class="btn ghost" data-a="excancel">بی‌خیال</button></div></section>';
  EX.forEach((e,i)=>{const a=S.ex.filter(x=>x.no===i),b=a[a.length-1];
    h+='<section class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h2 class="disp">امتحان '+fa(i+1)+'</h2>'+(b?'<span class="tag hn disp" style="font-size:20px">'+num(b.t)+' از ۲۰</span>':'')+'</div><p class="sub">سؤال‌ها همین‌جا باز می‌شن (توی جزوه: صفحهٔ '+fa(e.p)+')</p><div class="rowb"><button class="btn'+(b?' ghost':'')+'" data-a="exstart" data-i="'+i+'"'+(S.run?' disabled':'')+'>'+ic('play')+(b?'دوباره':'شروع')+'</button><button class="btn ghost" data-a="exgrade" data-i="'+i+'">فقط نمره بدم</button></div></section>'});
  const w=weak(),le=S.ex[S.ex.length-1];
  if(le)h+='<section class="card"><h2 class="disp">'+(w.length?'این‌ها رو دوباره ببین':'هیچ درسی زیر ۷۰٪ نبود')+'</h2><p class="sub">بر اساس آخرین نمره‌ای که دادی (امتحان '+fa(le.no+1)+')</p>'+w.map(x=>'<button class="hist" data-a="lesson" data-i="'+x.l+'"><span style="flex:1"><b>'+L[x.l].t+'</b><br><span class="sub">مرور صفحهٔ '+fa(L[x.l].rev)+'</span><span class="bar" style="display:block;margin-top:6px"><i style="width:'+Math.round(x.r*100)+'%"></i></span></span><b style="flex:none">'+fa(Math.round(x.r*100))+'٪</b></button>').join('')+'</section>';
  return h};
const BD=[['q1','۱','اولین قطره','اولین سؤال'],['q100','۱۰۰','صد قطره عسل','۱۰۰ سؤال'],['half','۵۰٪','نصف کندو','نصف کندو پر شد'],['c0','ف۱','فصل ۱ کامل',''],['c1','ف۲','فصل ۲ کامل',''],['c2','ف۳','فصل ۳ کامل',''],['c3','ف۶','فصل ۶ کامل',''],['s3','۳','سه روز پیاپی',''],['s7','۷','یک هفته پیاپی',''],['ask','؟','شجاعِ پرسیدن','اولین اشکال'],['knot','۵','گره‌گشا','۵ اشکال حل شد'],['ex1','۲۰','اولین امتحان',''],['ex17','۱۷','هفده به بالا','نمرهٔ ۱۷ یا بیشتر'],['h10','۱۰','ده ساعت ریاضی',''],['all','۱۳','کندوی پر','همهٔ خونه‌ها']];
function badgeTest(){const min=Object.values(S.log).reduce((a,d)=>a+(d.min||0),0),da=doneAll(),c=i=>L.filter(l=>l.ch===i).every(l=>prog(l)>=1),pr=L.reduce((a,l)=>a+prog(l),0)/13,st=streak();
  return{q1:da>=1,q100:da>=100,half:pr>=.5,c0:c(0),c1:c(1),c2:c(2),c3:c(3),s3:st>=3,s7:st>=7,ask:S.iss.length>0,knot:S.iss.filter(x=>x.done).length>=5,ex1:S.ex.length>0,ex17:S.ex.some(e=>e.t>=17),h10:min>=600,all:pr>=1}}
function badges(){const t=badgeTest(),n=[];BD.forEach(b=>{if(t[b[0]]&&!S.bd[b[0]]){S.bd[b[0]]=today();n.push(b[2])}});if(n.length){save();toast('نشان تازه: '+n.join('، '));burst(90)}}
V.me=()=>{const T=[['','آفتابگردان','linear-gradient(90deg,#e8f0fb 50%,#ffb81c 50%)'],['night','شب کندو','linear-gradient(90deg,#10182f 50%,#ffc02e 50%)'],['lav','اسطوخودوس','linear-gradient(90deg,#d9c8f6 50%,#ffb81c 50%)'],['leaf','سبزه‌زار','linear-gradient(90deg,#b9dfbd 50%,#ffb81c 50%)']];
  const tot=Object.values(S.log).reduce((a,d)=>a+(d.min||0),0);
  let st=new Date();const wd=(st.getDay()+1)%7;const start=addD(st,-wd-21);let heat='';for(let i=0;i<28;i++){const k=dk(addD(start,i)),d=peek(k),v=d?sumQ(d).reduce((a,b)=>a+b,0)*2+d.min:0;heat+=k>today()?'<div style="opacity:.35">'+jday(k)+'</div>':'<div class="'+(v>90?'h3':v>40?'h2':v>0?'h1':'')+(k===today()?' td':'')+'" title="'+jd(k)+'">'+jday(k)+'</div>'}
  const hs=Object.keys(S.log).filter(k=>S.log[k].sent).sort().reverse().slice(0,10);
  return headr(esc(me.n),'کارنامهٔ کندوی من',1)+
  '<section class="card"><h2 class="disp">نشان‌ها</h2><div class="bgs">'+BD.map(b=>'<div class="bg'+(S.bd[b[0]]?' on':'')+'"><div class="hx"><b class="disp">'+b[1]+'</b></div>'+b[2]+'</div>').join('')+'</div></section>'+
  '<section class="card"><h2 class="disp">چهار هفتهٔ اخیر</h2><div class="heat">'+['ش','ی','د','س','چ','پ','ج'].map(x=>'<span>'+x+'</span>').join('')+heat+'</div><p class="sub" style="margin-top:10px">در کل '+hm(tot)+' ریاضی ثبت کردی. هر روز پررنگ‌تر یعنی کار بیشتر.</p></section>'+
  '<section class="card"><h2 class="disp">کارت کندوی من</h2><p class="sub">یه عکس از کندوت بساز و برای دوستات بفرست یا استوری کن.</p><div class="rowb"><button class="btn" data-a="card">'+ic('share')+'ساختن کارت</button></div></section>'+
  '<section class="card"><h2 class="disp">رنگ کندو</h2><div class="themes">'+T.map(t=>'<button data-a="setth" data-v="'+t[0]+'" aria-pressed="'+(S.theme===t[0])+'"><i style="background:'+t[2]+'"></i>'+t[1]+'</button>').join('')+'</div></section>'+
  (hs.length?'<section class="card"><h2 class="disp">گزارش‌هایی که فرستادی</h2>'+hs.map(k=>{const d=S.log[k],q=sumQ(d);return'<div class="hist"><b>'+jd(k)+'</b><span class="sub">'+hm(d.min)+'، '+fa(q[0]+q[1]+q[2])+' سؤال</span></div>'}).join('')+'</section>':'')+
  '<section class="card"><h2 class="disp">تنظیم‌ها</h2><div class="rowb"><button class="btn ghost" data-a="examdate">تاریخ امتحان</button><button class="btn ghost" data-a="guide">سه روش مطالعه</button></div><div class="rowb"><button class="btn ghost" data-a="install">نصب روی گوشی</button><button class="btn ghost" data-a="backup">پشتیبان‌گیری</button></div><p class="sub" style="margin-top:12px">همه‌چیز فقط روی همین گوشی ذخیره می‌شه و تا خودت نفرستی، کسی نمی‌بینه.</p></section>'+foot()};
/* تایمر */
const el=()=>{const r=S.run;return r?Math.max(0,Math.floor(((r.p||Date.now())-r.s-(r.o||0))/1000)):0};
const clk=()=>{const r=S.run;if(!r)return'';let s=r.d?Math.max(0,r.d*60-el()):el();const h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60;return fa((h?h+':':'')+String(m).padStart(2,'0')+':'+String(c).padStart(2,'0'))};
const runBar=()=>S.run&&!(S.run.k==='exam'&&tab==='exam')?'<button class="run" data-a="runopen"><span style="width:44px;flex:none">'+bee()+'</span><span style="flex:1;font-weight:600">'+(S.run.k==='exam'?'امتحان '+fa(S.run.no+1):S.run.p?'استراحت دادی':'داری تمرکز می‌کنی')+'</span><b class="disp" data-clock>'+clk()+'</b></button>':'';
function endFocus(){const r=S.run;if(!r)return;const m=Math.round(Math.min(el(),(r.d||600)*60)/60),k=dk(new Date(r.s));S.run=null;if(m>0){day(k).min=Math.min(900,day(k).min+m)}save();return m}
let bk='';
setInterval(()=>{if(!S)return;const t=today();if(bk&&bk!==t){rday=null;paint()}bk=t;if(!S.run)return;document.querySelectorAll('[data-clock]').forEach(e=>e.textContent=clk());
  if(S.run.d&&!S.run.p&&el()>=S.run.d*60&&!S.run.z){if(S.run.k==='exam'){S.run.z=1;save();beep();toast('وقت امتحان تموم شد. برو سراغ تصحیح.')}else{const m=endFocus();beep();burst(70);paint();closeS();toast(fa(m)+' دقیقه تمرکز! به گزارش امروز اضافه شد.');badges()}}},500);
let ac;function beep(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();[0,.22,.44].forEach((t,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=[660,830,990][i];g.gain.setValueAtTime(.0001,ac.currentTime+t);g.gain.exponentialRampToValueAtTime(.2,ac.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+t+.3);o.connect(g).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.32)});navigator.vibrate&&navigator.vibrate([120,60,120])}catch(e){}}
/* برگه‌های کشویی */
let shown=null,lastF=null,P=null;
function openS(fn,cls){shown=fn;const s=$('#sheet');s.classList.toggle('full',cls==='full');if(!s.classList.contains('on'))lastF=document.activeElement;s.innerHTML='<div class="in" role="dialog" aria-modal="true" tabindex="-1">'+fn()+'</div>';requestAnimationFrame(()=>{s.classList.add('on');const x=$('.in',s);x&&x.focus({preventScroll:true})});document.body.style.overflow='hidden';if(!history.state||!history.state.s)history.pushState({s:1},'')}
function redoS(){const s=$('#sheet .in');if(s&&shown){const y=s.scrollTop;s.innerHTML=shown();s.scrollTop=y}}
function hideS(){$('#sheet').classList.remove('full');$('#sheet').classList.remove('on');document.body.style.overflow='';shown=null;cur=null;P=null;lastF&&lastF.focus&&document.contains(lastF)&&lastF.focus({preventScroll:true})}
function closeS(){if(!shown)return;hideS();if(history.state&&history.state.s)history.back()}
addEventListener('popstate',()=>{if(shown){hideS();paint()}});
const hd=(t,s)=>'<div class="hd"><div><h2 class="disp">'+t+'</h2>'+(s?'<p class="sub">'+s+'</p>':'')+'</div><button class="xb" data-a="close" aria-label="بستن">×</button></div>';
const lessonS=()=>{const l=L[cur],m=marks(cur),c=cnt(cur),half=S.mode!=='full',site=S.way!=='paper',A=[[1,'درست','✓'],[2,'غلط','✗'],[3,'اشکال دارم','؟'],[0,'پاک کن','']];
  let g='';for(let q=1;q<=l.n;q++){const s=m[q]||0;g+='<button class="q'+(s?' s'+s:'')+(half&&q%2&&!s?' dim':'')+'" data-a="'+(site?'open':'q')+'" data-q="'+q+'" aria-label="سؤال '+fa(q)+(s?'، '+A[s-1][1]:'')+'"><span>'+fa(q)+(s?'<small>'+A[s-1][2]+'</small>':'')+'</span></button>'}
  const fq=firstQ(l),fin=prog(l)>=1;
  return hd(l.t,l.code+'، '+fa(l.n)+' سؤال')+
  '<div style="display:flex;align-items:center;gap:10px;margin-top:12px"><div class="bar" style="flex:1"><i style="width:'+Math.round(prog(l)*100)+'%;background:'+CH[l.ch].c+'"></i></div><b data-cnt>'+fa(c)+' از '+fa(tgt(l))+'</b></div>'+
  '<div class="rowb"><button class="btn ghost" data-a="review">'+(S.rev[cur]?'✓ مرور و نکات':'مرور و نکات')+'</button><button class="btn" data-a="go">'+ic('play')+(fin?'دوباره از اول':c?'ادامه از سؤال '+fa(fq):'شروع حل')+'</button></div>'+
  '<div class="seg"><button data-a="way" data-v="site" aria-pressed="'+site+'">همین‌جا حل می‌کنم</button><button data-a="way" data-v="paper" aria-pressed="'+!site+'">روی کاغذ حل کردم</button></div>'+
  (site?'<p class="sub" style="margin-top:12px">روی هر شماره بزن تا سؤالش باز بشه.'+(half?' پررنگ‌ها سؤال‌های زوج‌اند.':'')+'</p><div class="qg">'+g+'</div>':
  '<p class="sub" style="margin-top:12px">اگه از روی جزوه حل کردی (صفحهٔ '+fa(l.p1)+' تا '+fa(l.p2)+')، وضعیت رو انتخاب کن و روی شماره‌ها بزن.</p>'+
  '<div class="brush">'+A.map(a=>'<button class="b'+a[0]+'" data-a="brush" data-v="'+a[0]+'" aria-pressed="'+(brush===a[0])+'">'+(a[2]?'<span style="font-size:18px">'+a[2]+'</span>':'')+a[1]+'</button>').join('')+'</div><div class="qg">'+g+'</div>'+
  '<section class="card"><h3>چند تا رو یک‌جا ثبت کن</h3><div class="rowb" style="align-items:center"><input class="field" style="margin:0" id="r1" inputmode="numeric" placeholder="از ۱" aria-label="از سؤال"><input class="field" style="margin:0" id="r2" inputmode="numeric" placeholder="تا ۱۲" aria-label="تا سؤال"><button class="btn sm" data-a="range">ثبت</button></div></section>')};
const issS=(x)=>()=>hd('چی گره خورده؟',x.q?L[x.l].t+'، سؤال '+fa(x.q):'')+
  (x.q&&x.fix?'':'<label class="l" for="il">از کدوم درس؟</label><select class="field" id="il"><option value="">خارج از مجموعهٔ تمرین</option>'+L.map(l=>'<option value="'+l.i+'"'+(x.l===l.i?' selected':'')+'>'+l.code+'، '+l.t+'</option>').join('')+'</select><label class="l" for="iq">شمارهٔ سؤال (اگه داره)</label><input class="field" id="iq" inputmode="numeric" placeholder="مثلاً ۱۴" value="'+(x.q?fa(x.q):'')+'">')+
  '<label class="l" for="it">دقیقاً کجاش رو نفهمیدی؟</label><textarea class="field" id="it" maxlength="400" placeholder="مثلاً: نمی‌دونم چرا اول باید تانژانت رو حساب کنیم">'+esc(x.t||'')+'</textarea><div class="rowb"><button class="btn" data-a="issave" data-id="'+(x.id||'')+'">ثبت اشکال</button>'+(x.fix?'<button class="btn ghost" data-a="back">بدون توضیح</button>':'')+'</div>';
const timerS=()=>S.run&&S.run.k!=='exam'?hd(S.run.p?'استراحت کوتاه':'زنبورِ پرکار','تا تموم بشه، فقط ریاضی')+'<div style="width:150px;margin:14px auto 0">'+bee('bob')+'</div><div class="clock disp" data-clock>'+clk()+'</div><div class="rowb"><button class="btn ghost" data-a="pause">'+(S.run.p?'ادامه می‌دم':'یه لحظه صبر کن')+'</button><button class="btn" data-a="stop">تموم شد، ثبت کن</button></div><p class="sub" style="text-align:center;margin-top:12px">می‌تونی صفحه رو ببندی؛ زمان جلو می‌ره.</p>':
  hd('تایمر تمرکز','هر چقدر تمرکز کنی، خودش می‌ره توی گزارش امروز')+'<div style="width:130px;margin:14px auto 0">'+bee('bob')+'</div><div class="rowb" style="flex-direction:column">'+[[25,'۲۵ دقیقه، یه پرواز کوتاه'],[45,'۴۵ دقیقه، یه جلسهٔ کامل'],[60,'۶۰ دقیقه، پرواز بلند']].map(t=>'<button class="btn ghost" data-a="tstart" data-v="'+t[0]+'">'+t[1]+'</button>').join('')+'<button class="btn" data-a="tstart" data-v="0">زمان آزاد، خودم تمومش می‌کنم</button></div>';
const pickS=()=>hd('کدوم درس؟','یکی رو انتخاب کن')+L.map(l=>'<button class="hist" data-a="lesson" data-i="'+l.i+'"><span><b>'+l.t+'</b><br><span class="sub">'+l.code+'</span></span><b style="flex:none">'+fa(cnt(l.i))+' از '+fa(tgt(l))+'</b></button>').join('');
const dateS=()=>{let o='<option value="">هنوز نمی‌دونم</option>';for(let i=0;i<60;i++){const k=dk(addD(new Date(),i));o+='<option value="'+k+'"'+(S.exam===k?' selected':'')+'>'+jd(k)+'</option>'}return hd('امتحان ریاضی کِیه؟','تا بگم روزی چند سؤال کافیه')+'<select class="field" id="xd" aria-label="تاریخ امتحان">'+o+'</select><div class="rowb"><button class="btn" data-a="xdsave">ثبت تاریخ</button></div>'};
let K=null;
function deal(){const a=[];L.forEach(l=>{const m=marks(l.i);for(let q=1;q<=l.n;q++)if(!m[q]&&(S.mode==='full'||q%2===0))a.push([l.i,q])});K=a.length?a[Math.random()*a.length|0]:null}
const luckS=()=>{if(!K)return hd('سؤالی نموند!','همه رو حل کردی. وقت امتحان شبیه‌سازه.');const l=L[K[0]];return hd('سؤال شانسی','جزوه رو باز کن و حلش کن')+'<section class="card luck"><div class="hx disp spin">'+fa(K[1])+'</div><div style="flex:1"><h3>سؤال '+fa(K[1])+'</h3><p style="font-weight:600">'+l.t+'</p><p class="sub">'+l.code+'، بین صفحهٔ '+fa(l.p1)+' تا '+fa(l.p2)+'</p></div></section><label class="l">چی شد؟</label><div class="brush" style="grid-template-columns:repeat(3,1fr)">'+[[1,'درست','✓'],[2,'غلط','✗'],[3,'اشکال دارم','؟']].map(a=>'<button class="b'+a[0]+'" data-a="luckm" data-v="'+a[0]+'"><span style="font-size:18px">'+a[2]+'</span>'+a[1]+'</button>').join('')+'</div><div class="rowb"><button class="btn ghost" data-a="luck">یکی دیگه بده</button></div>'};
let G=null;
const gradeS=()=>{const e=EX[G.no],set=G.s.filter(x=>x!=null).length,t=G.s.reduce((a,x)=>a+(x||0),0);
  return hd('تصحیح امتحان '+fa(G.no+1),'هر سؤال رو باز کن، جوابت رو با راهنما مقایسه کن و نمره بده')+'<div style="position:sticky;top:-16px;background:var(--bg);padding:10px 0;z-index:2;display:flex;justify-content:space-between;align-items:center"><b class="disp" style="font-size:34px" data-gt>'+num(t)+' از ۲۰</b><span class="sub" data-gs>'+fa(set)+' از ۱۹ سؤال</span></div>'+
  e.b.map((b,i)=>'<div class="grw"><div class="gr" data-g="'+i+'">'+grow(i)+'</div>'+gq(i)+'</div>').join('')+'<div class="rowb"><button class="btn" data-a="gsave">ثبت نمره</button></div>'};
async function gload(){openS(gradeS,'full');try{G.B=await qLoad('e'+(G.no+1));if(shown===gradeS)redoS()}catch(e){}}
const strokes=a=>{let my=0;a.forEach(s=>{for(let i=1;i<s.length;i+=2)my=Math.max(my,s[i])});return'<svg viewBox="0 0 1000 '+(my+20)+'" style="width:100%;height:auto;display:block" fill="none" stroke="#1f3f8f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">'+a.map(s=>'<polyline points="'+s.join(' ')+'"/>').join('')+'</svg>'};
const gq=i=>{if(!G.B)return'';const q=G.B.q[i],k='e'+G.no+':'+(i+1),a=pa(k),p=padGet(k),t=a&&a.a&&a.a[0];return'<details'+(G.op===i?' open':'')+'><summary>سؤال، جواب من و راهنمای تصحیح</summary><div class="paper" style="font-size:16px"><div class="qp">'+qT(G.B,q.l)+'</div>'+(q.f?'<div class="qfw">'+qF(q.f)+'</div>':'')+'</div>'+(t||p.length?'<section class="mine"><b>جواب من</b>'+(t?'<div dir="auto">'+esc(t).replace(/\n/g,'<br>')+'</div>':'')+(p.length?strokes(p):'')+'</section>':'')+'<div class="paper key" style="font-size:16px"><b>راهنمای تصحیح</b><div class="qp">'+qT(G.B,q.a)+'</div></div></details>'};
const grow=i=>{const b=EX[G.no].b[i],v=G.s[i],ls=exl(G.no,i+1);return'<div><b>سؤال '+fa(i+1)+'</b> <span class="sub">'+(ls.length?ls.map(x=>L[x].t).join(' / '):'ترکیبی')+'</span></div><b>'+(v==null?'–':num(v))+' از '+num(b)+'</b><div class="bt">'+[[0,'صفر'],[b/2,'نصف'],[b,'کامل']].map(o=>'<button data-a="g" data-i="'+i+'" data-v="'+o[0]+'" aria-pressed="'+(v===o[0])+'">'+o[1]+'</button>').join('')+'<button data-a="gs" data-i="'+i+'" data-v="-0.25" aria-label="یک‌چهارم کمتر">−</button><button data-a="gs" data-i="'+i+'" data-v="0.25" aria-label="یک‌چهارم بیشتر">+</button></div>'};
const guideS=()=>hd('چطور پیش برم؟')+[['کامل، وقتی وقت کافی داری','درس به درس پیش برو: مرور و نکات، بعد همهٔ سؤال‌ها. بعد از هر جواب، پاسخ درست رو همون‌جا می‌بینی.'],['زوج، وقتی وقتت محدوده','همون مسیر، ولی فقط سؤال‌های زوج. مرور و نکات رو حتماً بخون.'],['هدفمند، وقتی خیلی وقت کم داری','امتحان ۱ رو همین‌جا بزن، با راهنمای تصحیح به خودت نمره بده، بعد فقط سراغ درس‌هایی برو که نمره جا موند. بعدش امتحان ۲ و ۳.']].map(x=>'<section class="card"><h3>'+x[0]+'</h3><p class="sub" style="margin-top:4px">'+x[1]+'</p></section>').join('');
const backS=()=>hd('پشتیبان','برای وقتی که گوشی یا مرورگرت عوض می‌شه')+'<section class="card"><h3>۱. کد پشتیبان بگیر</h3><p class="sub">کد رو توی پیام‌های ذخیره‌شدهٔ خودت نگه دار.</p><div class="rowb"><button class="btn" data-a="bkcopy">'+ic('copy')+'کپی کد پشتیبان</button></div></section><section class="card"><h3>۲. برگردوندن</h3><textarea class="field" id="bkin" placeholder="کد پشتیبان رو اینجا بچسبون" aria-label="کد پشتیبان"></textarea><div class="rowb"><button class="btn ghost" data-a="bkload">برگردون</button></div></section>';
let ip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});
const instS=()=>{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);return hd('نصب روی گوشی','مثل یه برنامه، بدون آدرس زدن')+'<section class="card"><p>'+(ios?'توی سافاری دکمهٔ اشتراک‌گذاری پایین صفحه رو بزن و «Add to Home Screen» رو انتخاب کن.':'منوی سه‌نقطهٔ مرورگر رو باز کن و «Install app» یا «Add to Home screen» رو بزن.')+' اگه لینک رو از داخل تلگرام باز کردی، اول «Open in browser» رو بزن.</p><p class="sub" style="margin-top:10px">بعد از نصب، اگه اسمت رو نشناخت، لینک شخصی‌ات رو یک بار توی صفحهٔ شروع بچسبون.</p></section><div class="rowb"><button class="btn" data-a="cplink">'+ic('copy')+'کپی لینک شخصی من</button></div>'};
/* گزارش */
function repText(k){const d=day(k),q=sumQ(d),n=q[0]+q[1]+q[2],T=[];
  T.push('گزارش ریاضی '+me.n+' 🍯',jd(k,1),'');
  T.push('زمان: '+hm(d.min));
  if(n){T.push('تمرین: '+fa(n)+' سؤال ('+[[q[0],'درست'],[q[1],'غلط'],[q[2],'اشکال']].filter(x=>x[0]).map(x=>fa(x[0])+' '+x[1]).join('، ')+')');Object.keys(d.q).forEach(i=>{const c=Object.keys(d.q[i]);if(c.length)T.push('• '+L[i].t+': '+fa(c.length)+' سؤال')})}
  const tp=d.tp.filter(i=>!d.q[i]||!Object.keys(d.q[i]).length);if(tp.length)T.push('درس‌هایی که خوندم: '+tp.map(i=>L[i].t).join('، '));
  if(d.act.length)T.push('کارهای دیگه: '+d.act.map(i=>ACT[i]).join('، '));
  (d.ex||[]).forEach(e=>T.push('امتحان شبیه‌ساز '+fa(e[0]+1)+': '+num(e[1])+' از ۲۰'));
  const is=openIss().filter(x=>!x.sent);
  if(d.hd.length||d.hx||is.length){T.push('','جاهایی که اشکال دارم:');if(d.hd.length)T.push('• '+d.hd.map(i=>L[i].t).join('، '));if(d.hx)T.push('• '+d.hx);is.forEach(x=>{const z=x.l!=null&&x.q?pa(x.l+':'+x.q):null,y=z&&(z.a||[]).filter(v=>typeof v==='string'&&v).join('، ');T.push('• '+isT(x)+(x.t?': '+x.t:'')+(y&&!/^(الف|ب|پ|ت|ث|ج)(،|$)/.test(y)?' (جواب من: '+y.slice(0,120)+')':''))})}
  const a=[];if(d.mo>=0)a.push('حالم با ریاضی: '+MOOD[d.mo]);if(d.fo)a.push('تمرکز: '+fa(d.fo)+' از ۵');if(a.length)T.push('',a.join('، '));
  if(d.msg)T.push('','پیام برای معلم: '+d.msg);
  T.push('','کل کندو: '+fa(doneAll())+' از '+fa(TOTAL)+' سؤال، '+fa(streak())+' روز پشت سر هم');
  const o={v:1,k:me.k,n:me.n,d:k,m:d.min,q:Object.keys(d.q).filter(i=>Object.keys(d.q[i]).length).map(i=>{const v=Object.values(d.q[i]);return[+i,v.filter(x=>x===1).length,v.filter(x=>x===2).length,v.filter(x=>x===3).length]}),a:d.act,t:d.tp,h:d.hd,x:d.hx,mo:d.mo,f:d.fo,e:d.ex||[],i:is.map(x=>[x.l==null?-1:x.l,x.q||0]),T:doneAll(),s:streak()};
  T.push('','کد گزارش:',pack('MR1',o));return T.join('\n')}
const issText=()=>{const a=openIss().filter(x=>!x.sent);return'اشکال‌های ریاضی '+me.n+'\n\n'+a.map((x,i)=>fa(i+1)+'. '+isT(x)+(x.l!=null&&x.q?' (صفحهٔ '+fa(L[x.l].p1)+' تا '+fa(L[x.l].p2)+')':'')+(x.t?'\n'+x.t:'')).join('\n\n')};
let O=null;
const sendS=()=>hd(O.k?'گزارشت آماده‌ست':'اشکال‌هات آماده‌ست','چت آقای خلیلی رو انتخاب کن و بفرست')+'<div class="pre">'+esc(O.t)+'</div><div class="rowb"><button class="btn" data-a="tg">'+ic('send')+'فرستادن در تلگرام</button></div><div class="rowb">'+(navigator.share?'<button class="btn ghost" data-a="shr">'+ic('share')+'برنامه‌های دیگه</button>':'')+'<button class="btn ghost" data-a="cpy">'+ic('copy')+'کپی متن</button></div><p class="sub" style="text-align:center;margin-top:10px">اگه تلگرام باز نشد، متن رو کپی کن و توی چت بچسبون.</p>';
function sent(){if(O.k){const d=day(O.k);d.sent=Date.now()}openIss().forEach(x=>{if(!x.sent)x.sent=Date.now()});save();paint();badges()}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let r=false;try{r=document.execCommand('copy')}catch(_){}a.remove();return r}}
/* جشن */
function burst(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),x=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,C=['#ffb81c','#ffa04a','#c9d94f','#ff9e9a','#6a45c2','#4c9a3f'],P=[...Array(n)].map(()=>({x:w/2+(Math.random()-.5)*w*.5,y:h*.62,a:(Math.random()-.5)*11,b:-9-Math.random()*11,r:5+Math.random()*8,t:Math.random()*6,c:C[Math.random()*6|0]}));let f=0;(function go(){x.clearRect(0,0,w,h);P.forEach(p=>{p.x+=p.a;p.y+=p.b;p.b+=.42;p.t+=.12;x.fillStyle=p.c;x.beginPath();for(let i=0;i<6;i++){const t=p.t+i*Math.PI/3;x.lineTo(p.x+p.r*Math.cos(t),p.y+p.r*Math.sin(t))}x.fill()});if(f++<110)requestAnimationFrame(go);else x.clearRect(0,0,w,h)})()}
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}
/* کارت تصویری */
async function card(){await Promise.all([document.fonts.load('40px Lalezar','کندو۱۲'),document.fonts.load('700 30px Vazir','کندو۱۲')]);
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.direction='rtl';x.textAlign='center';
  x.fillStyle='#e8f0fb';x.fillRect(0,0,1080,1350);
  x.fillStyle='#ffb81c';x.beginPath();x.moveTo(0,0);x.lineTo(1080,0);x.lineTo(1080,250);[[950,330],[820,240],[700,300],[560,236],[430,322],[290,240],[150,310],[0,250]].reduce((a,p)=>{x.bezierCurveTo(a[0]-60,a[1],p[0]+60,p[1],p[0],p[1]);return p},[1080,250]);x.fill();
  x.fillStyle='#1a2350';x.font='92px Lalezar';x.fillText('کندوی '+me.n.split(' ')[0],540,125);x.font='600 36px Vazir';x.fillText('ریاضی ۱، مجموعه تمرین ترم اول',540,195);
  const k=1.7,ky=1.5,ox=540-200*k,oy=350;
  L.forEach((l,i)=>{const px=ox+PX[i][0]*k,py=oy+(PX[i][1]-10)*ky,r=(R-5)*1.56,p=prog(l),path=()=>{x.beginPath();for(let a=0;a<6;a++){const t=Math.PI/180*(60*a-90);x.lineTo(px+r*Math.cos(t),py+r*Math.sin(t))}x.closePath()};
    path();x.fillStyle='#fff6dc';x.fill();x.save();path();x.clip();x.fillStyle=CH[l.ch].c;x.fillRect(px-r,py+r-2*r*p,2*r,2*r*p);x.restore();path();x.lineWidth=7;x.strokeStyle=p>=1?'#f29a00':'#f0c04e';x.stroke();
    x.fillStyle='#1a2350';x.font='38px Lalezar';l.s.forEach((w,j)=>x.fillText(w,px,py-(l.s.length===2?22:0)+j*42));x.font='700 26px Vazir';x.fillText(p>=1?'پر شد':fa(cnt(i))+' از '+fa(tgt(l)),px,py+62)});
  x.fillStyle='#1a2c5b';x.font='58px Lalezar';x.fillText(fa(doneAll())+' سؤال حل‌شده، '+fa(streak())+' روز پشت سر هم',540,1262);x.font='500 30px Vazir';x.fillText('ادیبستان بامداد پارسی',540,1314);
  return new Promise(r=>c.toBlob(r,'image/png'))}
/* کنش‌ها */
function mark(q,s){const l=cur,m=S.q[l]||(S.q[l]={}),d=day(),dq=d.q[l]||(d.q[l]={});const was=prog(L[l]);
  if(!s){delete m[q];Object.values(S.log).forEach(o=>{if(o.q[l])delete o.q[l][q]});S.iss=S.iss.filter(x=>!(x.l===l&&x.q===q&&!x.sent))}
  else{Object.values(S.log).forEach(o=>{if(o!==d&&o.q[l]&&!o.sent)delete o.q[l][q]});m[q]=s;dq[q]=s;const o=S.iss.find(x=>x.l===l&&x.q===q&&!x.done);if(s===3){if(!o)S.iss.push({id:Date.now()+'-'+q,l,q,t:'',ts:Date.now()})}else if(o){if(s===1)o.done=Date.now();else if(!o.sent&&!o.t)S.iss=S.iss.filter(x=>x!==o)}}
  if(!Object.keys(dq).length)delete d.q[l];save();return was<1&&prog(L[l])>=1}
function full(){burst(140);toast('خونهٔ «'+L[cur].t+'» پر از عسل شد!')}
const A={
 tab(e){tab=e.dataset.v;if(tab==='report')rday=today();paint();scrollTo(0,0)},
 theme(){const o=['','night','lav','leaf'];S.theme=o[(o.indexOf(S.theme)+1)%4];theme();save()},
 setth(e){S.theme=e.dataset.v;theme();save();paint()},
 next(){const n=nextStep();if(n.l!=null){cur=n.l;if(n.go&&S.way!=='paper')play({l:n.l,q:firstQ(L[n.l]),src:'run'});else openS(lessonS)}else{tab='exam';paint();scrollTo(0,0)}},
 lesson(e){const i=+e.dataset.i;if(shown){hideS();cur=i;openS(lessonS)}else{cur=i;openS(lessonS)}},
 mode(e){S.mode=e.dataset.v;save();paint()},
 close(){closeS()},
 back(){const l=cur;if(l!=null)openS(lessonS);else closeS()},
 brush(e){brush=+e.dataset.v;document.querySelectorAll('.brush button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===brush))},
 q(e){const q=+e.dataset.q,s=marks(cur)[q]===brush?0:brush,f=mark(q,s);redoS();const b=$('.q[data-q="'+q+'"]');b&&(b.classList.add('pop'),b.focus({preventScroll:true}));if(f)full();badges();if(s===3){const o=S.iss.find(x=>x.l===cur&&x.q===q&&!x.done);openS(issS(Object.assign({fix:1},o)))}},
 range(){let a=+en($('#r1').value)||1,b=+en($('#r2').value);const n=L[cur].n;if(!b||a<1||b>n||a>b){toast('شماره‌ها باید بین ۱ تا '+fa(n)+' باشن.');return}let f=false,c=0;for(let i=a;i<=b;i++){if(S.mode!=='full'&&i%2)continue;f=mark(i,brush)||f;c++}redoS();if(f)full();else toast(fa(c)+' سؤال ثبت شد.');badges()},
 rev(){S.rev[cur]=S.rev[cur]?0:Date.now();if(S.rev[cur]){const d=day();if(!d.act.includes(0))d.act.push(0);if(!d.tp.includes(cur))d.tp.push(cur)}save();redoS()},
 rday(e){rday=e.dataset.v;paint()},
 min(e){const d=day(rday);d.min=Math.max(0,Math.min(900,d.min+ +e.dataset.v));save();paint()},
 tog(e){const d=day(rday),a=d[e.dataset.f],v=+e.dataset.v,i=a.indexOf(v);if(e.dataset.f==='tp'&&d.q[v]&&Object.keys(d.q[v]).length){toast('این درس از روی تمرین‌هات اومده.');return}i<0?a.push(v):a.splice(i,1);save();e.setAttribute('aria-pressed',i<0)},
 set(e){const d=day(rday),f=e.dataset.f,v=+e.dataset.v;d[f]=d[f]===v?(f==='mo'?-1:0):v;save();e.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===d[f]))},
 pick(){openS(pickS)},
 send(){const d=day(rday),q=sumQ(d);if(!d.min&&!(q[0]+q[1]+q[2])&&!d.act.length&&!d.tp.length&&!d.hd.length&&!d.hx&&!d.msg&&!(d.ex||[]).length&&!openIss().some(x=>!x.sent)){toast('اول یه چیزی ثبت کن: زمان، سؤال یا جایی که سخت بود.');return}O={k:rday,t:repText(rday)};openS(sendS)},
 sendiss(){O={k:null,t:issText()};openS(sendS)},
 tg(){const t=O.t;const i=t.indexOf('\n'),u='https://t.me/share/url?url='+encodeURIComponent(t.slice(0,i))+'&text='+encodeURIComponent(t.slice(i+1));sent();burst(80);open(u,'_blank')||(location.href=u)},
 async shr(){try{await navigator.share({text:O.t});sent();burst(80)}catch(e){}},
 async cpy(){if(await copy(O.t)){sent();toast('کپی شد. حالا توی چت آقای خلیلی بچسبون.')}else toast('کپی نشد؛ متن رو دستی انتخاب کن.')},
 open2(e){play({l:+e.dataset.l,q:+e.dataset.q,src:'grid'})},
 newiss(){openS(issS({}))},
 issave(e){const t=$('#it').value.trim(),id=e.dataset.id;if(id){const o=S.iss.find(x=>x.id===id);if(o)o.t=t;save();toast('ثبت شد. توی «اشکال‌ها» می‌بینیش.');badges();A.back();return}
   const l=$('#il').value,q=+en($('#iq').value)||0;if(l!==''&&q>L[l].n){toast('این درس '+fa(L[l].n)+' سؤال داره.');return}if(!t&&!q){toast('شمارهٔ سؤال یا یه توضیح کوتاه بنویس.');return}
   S.iss.push({id:Date.now()+'-n',l:l===''?null:+l,q:l===''?0:q,t,ts:Date.now()});save();closeS();setTimeout(()=>{paint();toast('ثبت شد.');badges()},60)},
 done(e){const o=S.iss.find(x=>x.id===e.dataset.id);o.done=Date.now();if(o.l!=null&&o.q&&marks(o.l)[o.q]===3){S.q[o.l][o.q]=1}save();paint();burst(50);badges()},
 undone(e){const o=S.iss.find(x=>x.id===e.dataset.id);o.done=0;save();paint()},
 examdate(){openS(dateS)},xdsave(){S.exam=$('#xd').value;save();closeS();setTimeout(paint,60)},
 luck(){deal();K&&S.way!=='paper'?play({l:K[0],q:K[1],src:'luck'}):openS(luckS)},
 luckm(e){const v=+e.dataset.v;cur=K[0];const q=K[1],f=mark(q,v);if(v===3){const o=S.iss.find(x=>x.l===cur&&x.q===q&&!x.done);openS(issS(Object.assign({fix:1},o)))}else{if(f)full();else toast(v===1?'آفرین! یه قطره عسل دیگه.':'ثبت شد. پاسخ‌نامه از صفحهٔ ۷۷ شروع می‌شه.');deal();openS(luckS)}badges()},
 timer(){openS(timerS)},
 tstart(e){beepInit();const v=+e.dataset.v;S.run={k:'focus',s:Date.now(),d:v,o:0};save();openS(timerS);paint()},
 pause(){const r=S.run;if(!r)return;if(r.p){r.o=(r.o||0)+Date.now()-r.p;r.p=0}else r.p=Date.now();save();redoS()},
 stop(){const m=endFocus();closeS();setTimeout(()=>{paint();toast(m?fa(m)+' دقیقه به گزارش امروز اضافه شد.':'کمتر از یک دقیقه بود، ثبت نشد.');badges()},60)},
 runopen(){if(S.run.k==='exam'){tab='exam';paint();scrollTo(0,0)}else openS(timerS)},
 exstart(e){beepInit();const n=+e.dataset.i;for(let q=1;q<=19;q++){const k='e'+n+':'+q;delete S.ans[k];padSet(k,[])}S.run={k:'exam',no:n,s:Date.now(),d:120,o:0};save();paint();scrollTo(0,0);play({e:n,q:1,src:'exam'})},
 excancel(){S.run=null;save();paint()},
 exend(){const r=S.run,m=Math.min(120,Math.round(el()/60));S.run=null;day().min=Math.min(900,day().min+m);save();hideS();G={no:r.no,s:Array(19).fill(null),d:m};paint();gload()},
 exgrade(e){G={no:+e.dataset.i,s:Array(19).fill(null),d:0};gload()},
 g(e){gset(+e.dataset.i,+e.dataset.v)},
 gs(e){const i=+e.dataset.i,b=EX[G.no].b[i];gset(i,Math.max(0,Math.min(b,(G.s[i]||0)+ +e.dataset.v)))},
 gsave(){const n=G.s.filter(x=>x==null).length;if(n===19){toast('هنوز به هیچ سؤالی نمره ندادی.');return}if(n&&!G.ok){G.ok=1;toast(fa(n)+' سؤال بی‌نمره مونده؛ دوباره بزنی، صفر حساب می‌شن.');return}const t=G.s.reduce((a,x)=>a+(x||0),0);S.ex.push({no:G.no,s:G.s.map(x=>x||0),t,k:today(),d:G.d});const d=day();d.ex=d.ex||[];d.ex.push([G.no,t]);save();closeS();setTimeout(()=>{tab='exam';paint();burst(t>=15?160:60);toast('نمرهٔ ثبت‌شده: '+num(t)+' از ۲۰');badges()},60)},
 guide(){openS(guideS)},install(){if(ip){ip.prompt();ip=null}else openS(instS)},backup(){openS(backS)},
 async bkcopy(){const o=Object.assign({},S);delete o._lv;toast(await copy(pack('MB1',{k:me.k,n:me.n,s:o}))?'کد پشتیبان کپی شد.':'کپی نشد.')},
 bkload(){const o=unpack('MB1',$('#bkin').value);if(!o||!o.s||o.s.v!==1){toast('این کد درست نیست.');return}S=Object.assign(fresh(),o.s);save();theme();closeS();setTimeout(()=>{paint();toast('همه‌چیز برگشت.')},60)},
 async cplink(){toast(await copy(mkLink(location.origin+location.pathname,me.k,me.n))?'لینک شخصی‌ات کپی شد.':'کپی نشد.')},
 async card(){const b=await card(),f=new File([b],'kandoo.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}else{const u=URL.createObjectURL(b);O={u};openS(()=>hd('کارت کندوی تو','روی عکس نگه‌دار تا ذخیره بشه')+'<img src="'+O.u+'" alt="کارت کندو" style="width:100%;border-radius:20px;margin-top:12px"><div class="rowb"><a class="btn" href="'+O.u+'" download="kandoo.png" style="text-decoration:none">دانلود عکس</a></div>')}},
 enter(){const v=$('#lk').value.trim(),p=parseLink(v);if(p){start(p);return}if(/https?:|#/.test(v)){toast('لینک کامل نیست؛ یک بار دیگه از پیام کپی‌اش کن.');return}if(v.length<2){toast('لینک یا اسمت رو بنویس.');return}start({k:'u'+fnv(v),n:v.replace(/[<>]/g,'').slice(0,40)})}
};
const beepInit=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
function gset(i,v){G.s[i]=Math.round(v*100)/100;G.ok=0;$('[data-g="'+i+'"]').innerHTML=grow(i);$('[data-gt]').textContent=num(G.s.reduce((a,x)=>a+(x||0),0))+' از ۲۰';$('[data-gs]').textContent=fa(G.s.filter(x=>x!=null).length)+' از ۱۹ سؤال'}
document.addEventListener('click',e=>{if(e.target.id==='sheet'){closeS();return}const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shown)closeS();if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('cell')){e.preventDefault();A.lesson(e.target)}if(e.key==='Enter'&&e.target.id==='lk'){e.preventDefault();A.enter()}});
document.addEventListener('input',e=>{const f=e.target.dataset&&e.target.dataset.in;if(f){day(rday)[f]=e.target.value;save()}});
function theme(){const t=S?S.theme:'';t?root.dataset.t=t:delete root.dataset.t;const m=$('meta[name=theme-color]');m.content=t==='night'?'#ffc02e':'#ffb81c'}
function paint(){if(!S)return;$('#app').innerHTML=V[tab]();const n=openIss().filter(x=>!x.sent).length;$('nav').hidden=false;$('nav>div').innerHTML=[['hive','کندو','hive'],['report','گزارش','pen'],['iss','اشکال‌ها','ask'],['exam','امتحان','clk'],['me','من','me']].map(t=>'<button data-a="tab" data-v="'+t[0]+'"'+(tab===t[0]?' aria-current="page"':'')+'>'+ic(t[2])+t[1]+(t[0]==='iss'&&n?'<em>'+fa(n)+'</em>':'')+'</button>').join('');if(tab==='hive')settle()}
function start(p){me=p;LS.set('m10_last',JSON.stringify(p));load();document.title='کندوی ریاضی '+me.n;theme();rday=today();tab='hive';paint();badges();scrollTo(0,0)}
function welcome(){$('nav').hidden=true;$('#app').innerHTML=headr('کندوی ریاضی','ریاضی ۱، پایهٔ دهم')+'<div class="say"><div class="bub"><p>سلام! لینک شخصی‌ات رو که توی تلگرام گرفتی اینجا بچسبون. اگه نداری، اسم و فامیلت رو بنویس.</p></div><div class="beewrap">'+bee('bob')+'</div></div><section class="card"><label class="l" style="margin-top:0" for="lk">لینک شخصی یا اسم</label><input class="field" id="lk" autocomplete="name"><div class="rowb"><button class="btn" data-a="enter">بریم توی کندو</button></div></section>'+foot();const b=$('.top .iconb');b&&b.remove()}
function boot(){const h=parseLink(location.hash);if(h){start(h);return}let l=null;try{l=JSON.parse(LS.get('m10_last')||'null')}catch(e){}if(l&&l.k&&l.n)start(l);else welcome()}
addEventListener('hashchange',()=>{const h=parseLink(location.hash);if(h&&(!me||h.k!==me.k)){if(shown)hideS();start(h)}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S&&!shown&&tab!=='report')paint()});
