'use strict';
/* حل سؤال داخل سایت */
const TY={tf:'صحیح یا غلط',fill:'جای خالی',pick:'انتخاب درست',mc:'چهارگزینه‌ای',match:'وصل کردنی',short:'کوتاه‌پاسخ',long:'پاسخ بلند',exam:'امتحان'};
const LET=['آفرین، درست بود!','دقیقاً همینه!','عالی! یه قطره عسل دیگه.','همینه، ادامه بده!','درست زدی به هدف!'];
const pk=()=>P.e!=null?'e'+P.e+':'+P.q:P.l+':'+P.q;
const pq=()=>P.B.q[P.q-1];
const pn=()=>P.e!=null?19:L[P.l].n;
const an=(k=pk())=>S.ans[k]||(S.ans[k]={a:[]});
const pa=k=>S.ans[k]||null;
/* یکسان‌سازی جواب نوشتنی با پاسخ‌نامه */
const nrm=t=>en(String(t||'')).replace(/[\s\u200c\u200e\u200f«»]/g,'').replace(/[−–]/g,'-').replace(/[،;]/g,',').replace(/[.٫]/g,'/').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/ۀ|هٔ|ة/g,'ه').replace(/ℝ/g,'R').replace(/ℕ/g,'N').replace(/ℤ/g,'Z').replace(/\*/g,'×').replace(/\/$/,'').replace(/^(برابر|عدد)/,'').replace(/(است|واحد)$/,'').toLowerCase();
const KEYS=[['∪','∩','∈','⊆','′','∅','∞','(',')','[',']','{','}','ℝ','ℕ','ℤ','≤','≥','√','²','ⁿ','/','−','+','='],['sin','cos','tan','cot','θ','α','°','√','²','/','−','+','=','(',')','×','≤','≥'],['√','∛','∜','²','³','ⁿ','/','(',')','−','+','=','×','≤','≥','±'],['!','×','P(',')','/','+','−','=','ⁿ']];
const pchap=()=>P.e!=null?null:L[P.l].ch;
const keysBar=()=>{const c=pchap(),k=c==null?[...new Set([...KEYS[2],...KEYS[1],...KEYS[0],...KEYS[3]])]:KEYS[c];return'<div class="keys" aria-label="نمادهای ریاضی">'+k.map(x=>'<button data-a="key" data-v="'+x+'" tabindex="-1">'+x+'</button>').join('')+'</div>'};
async function play(o){P=Object.assign({B:null,err:0,act:0},o);cur=P.e!=null?null:P.l;openS(playS,'full');try{P.B=await qLoad(P.e!=null?'e'+(P.e+1):'q'+(P.l+1))}catch(e){P.err=1}if(shown===playS){redoS();padInit()}
  if(P.e==null){S.last={l:P.l,q:P.q};save()}}
const pst=q=>P.e!=null?(filled('e'+P.e+':'+q)?1:0):(marks(P.l)[q]||0);
const filled=k=>{const a=pa(k);return!!a&&(a.a||[]).some(x=>x!=null&&x!=='')||!!padGet(k).length};
function step(d){const n=pn();let q=P.q+d;if(P.e==null&&S.mode!=='full'&&P.src!=='grid')while(q>=1&&q<=n&&q%2)q+=d;return q>=1&&q<=n?q:0}
const inp=(i,ph,c='')=>'<input class="field pin '+c+'" data-pin="'+i+'" dir="auto" autocomplete="off" autocapitalize="off" placeholder="'+ph+'" aria-label="'+ph+'" value="'+esc(an().a[i]||'')+'">';
const playS=()=>{const n=pn(),head=(P.e!=null?'امتحان '+fa(P.e+1):L[P.l].t);
  const top='<div class="ph"><button class="xb" data-a="pback" aria-label="برگشت">×</button><div style="flex:1;min-width:0"><b class="disp" style="font-size:22px">سؤال '+fa(P.q)+'</b> <span class="sub">از '+fa(n)+'</span><div class="sub pht">'+(P.B&&P.e==null?TY[pq().t]+'، ':'')+head+'</div></div>'+(P.e!=null&&S.run&&S.run.k==='exam'?'<b class="disp tag hn" style="font-size:19px;direction:ltr" data-clock>'+clk()+'</b>':'')+'<button class="fs" data-a="fs" data-v="-1" aria-label="ریزتر">−</button><button class="fs" data-a="fs" data-v="1" aria-label="درشت‌تر"><b style="font-size:19px">آ</b></button></div>'+
    '<div class="pdots">'+Array.from({length:n},(_,i)=>'<i class="d'+pst(i+1)+(i+1===P.q?' c':'')+'"></i>').join('')+'</div>';
  if(P.err)return top+'<section class="card" style="text-align:center"><div style="width:100px;margin:0 auto">'+bee('bob')+'</div><p style="margin:10px 0">سؤال نیومد. اینترنتت رو چک کن.</p><button class="btn" data-a="pretry">دوباره امتحان کن</button></section>';
  if(!P.B)return top+'<section class="paper" style="text-align:center;min-height:180px;display:grid;place-items:center"><div><div style="width:90px;margin:0 auto">'+bee('bob')+'</div><p>زنبور داره سؤال رو میاره…</p></div></section>';
  const q=pq(),B=P.B,A=an(),done=!!A.s,ex=P.e!=null;
  let bl=null,body='';
  if(q.t==='fill'&&!done)bl=i=>'<b class="qslot">'+(q.n>1?fa(i+1):'؟')+'</b>';
  let h=top+'<section class="paper" style="font-size:'+(S.fs||18)+'px"><div class="qp" aria-label="'+esc(q.x)+'">'+qT(B,q.l,bl)+'</div>'+(q.f?'<div class="qfw">'+qF(q.f)+'</div>':'')+(q.g?'<span class="ref">کتاب درسی: '+esc(q.g)+'</span>':'')+'</section>';
  const opt=(i,html)=>{let c='';if(done){c=i===q.k?' ok':(A.a[0]===i?' no':' off')}else if(A.a[0]===i)c=' sel';return'<button class="op'+c+'" data-a="pans" data-v="'+i+'"'+(done?' disabled':'')+'>'+html+'</button>'};
  if(q.t==='tf')h+='<div class="ops two">'+opt(1,'صحیح')+opt(0,'غلط')+'</div>';
  else if(q.t==='mc'||q.t==='pick')h+='<div class="ops" style="font-size:'+(S.fs||18)+'px">'+q.o.map((o,i)=>opt(i,(q.t==='mc'?'<em>'+fa(i+1)+'</em>':'')+'<span>'+qT(B,o)+'</span>')).join('')+'</div>';
  else if(q.t==='match'){const M=q.m;h+='<p class="sub" style="margin:12px 2px 0">'+(done?'':'اول یه مورد از بالا رو انتخاب کن، بعد جفتش رو از پایین بزن.')+'</p><div class="mt" style="font-size:'+Math.min(18,S.fs||17)+'px">'+M[0].map((x,i)=>{const v=A.a[i],c=done?(v===q.k[i]?' ok':' no'):(P.act===i?' sel':'');return'<button class="op'+c+'" data-a="mrow" data-v="'+i+'"'+(done?' disabled':'')+'><em>'+x[0]+'</em><span>'+qT(B,x[1])+'</span><b class="lk">'+(v||'؟')+(done&&v!==q.k[i]?' ← '+q.k[i]:'')+'</b></button>'}).join('')+'</div><div class="mt two" style="font-size:'+Math.min(17,S.fs||17)+'px">'+M[1].map(x=>'<button class="op sm'+(A.a.includes(x[0])?' off':'')+'" data-a="mlet" data-v="'+x[0]+'"'+(done?' disabled':'')+'><em>'+x[0]+'</em><span>'+qT(B,x[1])+'</span></button>').join('')+'</div>';if(!done)h+='<div class="rowb"><button class="btn" data-a="pchk"'+(M[0].every((_,i)=>A.a[i])?'':' disabled')+'>بررسی کن</button></div>'}
  else if(!done){const many=q.t==='fill';h+='<div class="abox">'+(many?Array.from({length:Math.max(1,q.n)},(_,i)=>inp(i,q.n>1?'جای خالی '+fa(i+1):'جوابت رو بنویس')).join(''):'<textarea class="field pin" data-pin="0" dir="auto" style="min-height:'+(q.t==='short'?84:120)+'px" placeholder="راه‌حل و جوابت رو اینجا بنویس، یا پایین با انگشت حلش کن" aria-label="جواب">'+esc(A.a[0]||'')+'</textarea>')+keysBar()+'</div>'}
  if(done&&q.t!=='tf'&&q.t!=='mc'&&q.t!=='pick'&&q.t!=='match'&&(A.a||[]).some(Boolean))h+='<section class="mine"><b>جواب من</b><div dir="auto">'+A.a.filter(Boolean).map(esc).join('<br>')+'</div></section>';
  if(q.t!=='tf'||padGet(pk()).length)h+=padH(ex||q.t==='long'||q.t==='short');
  if(ex){h+='<div class="pnav">'+nav('prev')+'<button class="btn ghost" data-a="exgrid">فهرست</button>'+(step(1)?nav('next'):'<button class="btn" data-a="exend">تموم کردم</button>')+'</div>';return h}
  if(done)h+=reveal(q,A);
  else{if(q.t==='fill'||q.t==='short'||q.t==='long')h+='<div class="rowb"><button class="btn" data-a="pchk">'+(q.t==='fill'?'بررسی کن':'جواب درست رو ببینم')+'</button></div>';h+='<div class="rowb"><button class="btn ghost" data-a="pdunno">'+ic('ask')+'بلد نیستم، اشکال دارم</button></div>'}
  return h+'<div class="pnav">'+nav('prev')+nav('next')+'</div>'};
const nav=d=>{const q=step(d==='next'?1:-1);return'<button class="btn'+(d==='next'&&P.e==null&&an().r?'':' ghost')+'" data-a="pgo" data-v="'+q+'"'+(q?'':' disabled')+'>'+(d==='next'?'سؤال بعدی':'قبلی')+'</button>'};
function reveal(q,A){const st=marks(P.l)[P.q]||0,o=S.iss.find(x=>x.l===P.l&&x.q===P.q&&!x.done);let h='',cls=A.r===1?'ok':A.r===2?'no':A.r===3?'qq':'self';
  const t=A.r===1?(P.msg||(P.msg=LET[Math.random()*LET.length|0])):A.r===2?'این یکی نشد؛ جواب درست رو ببین':A.r===3?'ثبت شد توی اشکال‌ها':'جواب درست اینه';
  h+='<section class="res '+cls+'"><h2 class="disp">'+t+'</h2>'+(A.r===1&&((q.t==='tf'||q.t==='pick')&&q.a.length<2||q.t==='mc'&&q.a.length<3||q.t==='match')?'':'<div class="paper" style="font-size:'+Math.max(16,(S.fs||18)-1)+'px;margin-top:10px"><div class="qp">'+qT(P.B,q.a)+'</div></div>');
  if(!A.r)h+='<p style="font-weight:700;margin-top:12px">جواب تو چطور بود؟</p><div class="brush" style="grid-template-columns:repeat(3,1fr)">'+[[1,'درست بود','✓'],[2,'غلط بود','✗'],[3,'نفهمیدم','؟']].map(a=>'<button class="b'+a[0]+'" data-a="pself" data-v="'+a[0]+'"><span style="font-size:18px">'+a[2]+'</span>'+a[1]+'</button>').join('')+'</div>';
  if(A.r===3||o)h+='<label class="l" for="pit">کجاش رو نفهمیدی؟</label><textarea class="field" id="pit" data-pit maxlength="400" placeholder="مثلاً: نمی‌دونم چرا اول باید مخرج مشترک گرفت">'+esc(o?o.t:'')+'</textarea>';
  if(A.r)h+='<div class="rowb"><button class="btn ghost sm" style="flex:1" data-a="pagain">دوباره حل کن</button><button class="btn ghost sm" style="flex:1" data-a="pshare">'+ic('share')+'بفرست برای معلم</button></div>'+(A.r===2?'<div class="rowb"><button class="btn ghost sm" data-a="pdunno" style="flex:1">'+ic('ask')+'هنوز نفهمیدم، اشکال دارم</button></div>':'');
  return h+'</section>'}
function verdict(r){const A=an();A.s=1;A.r=r;A.t=Date.now();P.msg='';cur=P.l;const f=mark(P.q,r);redoS();padInit();const e=$('.res');e&&e.scrollIntoView({block:'nearest',behavior:'smooth'});if(f)full();else if(r===1){burst(26);try{navigator.vibrate&&navigator.vibrate(30)}catch(_){}}badges()}
/* چرک‌نویس */
let pads={},pc=null;
const padK=k=>'m10p_'+me.k+'_'+k;
const padGet=k=>{if(!me)return[];if(pads[k])return pads[k];let a=[];try{a=JSON.parse(LS.get(padK(k))||'[]')}catch(e){}return pads[k]=a};
const padSet=(k,a)=>{pads[k]=a;try{a.length?localStorage.setItem(padK(k),JSON.stringify(a)):localStorage.removeItem(padK(k))}catch(e){toast('جای خالی کم شد؛ چرک‌نویس‌های قدیمی رو پاک کن.')}};
const padH=big=>{const k=pk(),on=P.pad!=null?P.pad:padGet(k).length>0;return'<section class="padw"><button class="padt" data-a="pad" aria-expanded="'+on+'">'+ic('pen')+'<span>چرک‌نویس، با انگشت یا قلم حل کن</span><b>'+(on?'−':'+')+'</b></button>'+(on?'<canvas id="pad" data-h="'+(big?300:220)+'" aria-label="جای نوشتن با انگشت"></canvas><div class="rowb" style="margin-top:8px"><button class="btn ghost sm" style="flex:1" data-a="padu">یکی برگرد</button><button class="btn ghost sm" style="flex:1" data-a="padc">پاک کن</button></div>':'')+'</section>'};
function padDraw(x,a,k,w){x.lineCap=x.lineJoin='round';x.strokeStyle='#1f3f8f';x.lineWidth=w;a.forEach(s=>{x.beginPath();x.moveTo(s[0]*k,s[1]*k);if(s.length===2)x.lineTo(s[0]*k+.1,s[1]*k);for(let i=2;i<s.length;i+=2)x.lineTo(s[i]*k,s[i+1]*k);x.stroke()})}
function padInit(){const c=$('#pad');pc=null;if(!c||!P)return;const k=pk(),w=c.clientWidth,a=padGet(k);let my=0;a.forEach(s=>{for(let i=1;i<s.length;i+=2)my=Math.max(my,s[i])});
  const h=Math.max(+c.dataset.h,Math.ceil(my*w/1000)+40),r=Math.min(3,devicePixelRatio||1);c.style.height=h+'px';c.width=w*r;c.height=h*r;const x=c.getContext('2d');x.scale(r,r);
  const re=()=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(60,90,160,.13)';x.lineWidth=1;for(let y=32;y<h;y+=32){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}padDraw(x,padGet(k),w/1000,2.4)};re();pc={re,k};
  let s=null;const pt=e=>{const b=c.getBoundingClientRect();return[Math.round((e.clientX-b.left)*1000/w),Math.round((e.clientY-b.top)*1000/w)]};
  c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}s=pt(e)};
  c.onpointermove=e=>{if(!s)return;const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];(ev.length?ev:[e]).forEach(z=>{const p=pt(z),n=s.length;if(Math.abs(p[0]-s[n-2])+Math.abs(p[1]-s[n-1])<4)return;x.lineCap=x.lineJoin='round';x.strokeStyle='#1f3f8f';x.lineWidth=2.4;x.beginPath();x.moveTo(s[n-2]*w/1000,s[n-1]*w/1000);x.lineTo(p[0]*w/1000,p[1]*w/1000);x.stroke();s.push(p[0],p[1])})};
  const end=()=>{if(!s)return;const l=padGet(k);l.push(s);s=null;padSet(k,l);re();if(l.some(q=>q.some((v,i)=>i%2&&v*w/1000>h-26)))padInit()};c.onpointerup=end;c.onpointercancel=end}
/* تصویر سؤال + حل برای معلم */
const P2={};const pth=i=>P2[i]||(P2[i]=new Path2D(QB.g.g[i]));
function cvG(x,s,ink){s&&s.split(' ').forEach(t=>{const a=t.split(',').map(Number),k=QB.g.s[a[3]]/50;x.save();x.translate(a[1],a[2]);x.scale(k,-k);x.fillStyle=a[4]?qCol(a[4]):ink;x.fill(pth(a[0]));x.restore()})}
function cvD(x,d,ink){(d||[]).forEach(p=>{const q=new Path2D(p[0]),c=v=>v===0?ink:qCol(v);x.save();if(p[4])x.globalAlpha=p[4];if(p[1]>=0){x.fillStyle=c(p[1]);x.fill(q)}if(p[2]>=0){x.strokeStyle=c(p[2]);x.lineWidth=p[3];x.stroke(q)}x.restore()})}
function cvT(x,B,t,R,y,W,k,ink,draw){/* راست‌چین و شکستن خط؛ خروجی: پایین متن */
  let lines=[[]],w=0;const sp=60,bw=560;const wd=v=>v==='b'?bw:B.u[v][0];
  const grp=[];let g=null;t.forEach((v,i)=>{if(v==='n'){grp.push('n');g=null;return}if(v==='j'||v==='J'){return}const o=v&&v.L?{l:v.L,rev:1}:{l:[v]};if((t[i-1]==='j'||t[i-1]==='J')&&g){g.l.push(v);return}g=o;grp.push(g)});
  grp.forEach(o=>{if(o==='n'){lines.push([]);w=0;return}o.w=o.l.reduce((a,v)=>a+wd(v),0)+(o.rev?(o.l.length-1)*40:0);if(w&&(w+o.w)*k>W){lines.push([]);w=0}lines[lines.length-1].push(o);w+=o.w+sp});
  lines.forEach(l=>{if(!l.length)return;let up=170,dn=70;l.forEach(o=>o.l.forEach(v=>{if(v!=='b'){up=Math.max(up,B.u[v][1]);dn=Math.max(dn,B.u[v][2])}}));y+=(up+34)*k;let cx=R;l.forEach(o=>{const a=o.rev?[...o.l].reverse():o.l;a.forEach(v=>{const ww=wd(v);cx-=ww*k;if(draw){x.save();x.translate(cx,y);x.scale(k,k);if(v==='b'){x.fillStyle='#888';x.fillRect(20,20,ww-40,10)}else{cvG(x,B.u[v][3],ink);cvD(x,B.u[v][4],ink)}x.restore()}if(o.rev)cx-=40*k});cx-=sp*k});y+=(dn+34)*k});return y}
async function qImage(){await Promise.all([document.fonts.load('40px Lalezar','سؤال۱۲'),document.fonts.load('600 30px Vazir','سؤال۱۲')]);
  const q=pq(),B=P.B,A=an(),pad=padGet(pk()),W=1080,M=60,k=.21,c=document.createElement('canvas'),x=c.getContext('2d');
  const mine=q.t==='tf'?(A.a[0]===1?'صحیح':A.a[0]===0?'غلط':''):q.t==='match'?A.a.map((v,i)=>fa(i+1)+' با '+v).join('، '):(q.t==='mc'||q.t==='pick')?'':(A.a||[]).filter(Boolean).join('\n');
  const paint=draw=>{let y=190;const D=(t,X,Y,f,col)=>{if(draw){x.font=f;x.fillStyle=col;x.fillText(t,X,Y)}};x.direction='rtl';x.textAlign='right';
    y=cvT(x,B,q.l,W-M,y,W-2*M,k,'#1b1b1b',draw)+10;
    (q.f||[]).forEach(f=>{const s=Math.min(k*1.1,(W-2*M)/f.w);if(draw){x.save();x.translate((W-f.w*s)/2,y);x.scale(s,s);cvD(x,f.d,'#1b1b1b');cvG(x,f.g,'#1b1b1b');x.restore()}y+=f.h*s+20});
    if(q.o)q.o.forEach((o,i)=>{const sel=A.a[0]===i,y0=y;y=cvT(x,B,o,W-M-70,y,W-2*M-90,k,'#1b1b1b',draw);if(draw){x.beginPath();x.arc(W-M-24,(y0+y)/2,20,0,7);x.fillStyle=sel?'#ffb81c':'#e8f0fb';x.fill();D(fa(i+1),W-M-16,(y0+y)/2+11,'700 28px Vazir','#1a2350')}});
    if(mine){y+=54;D('جواب من:',W-M,y,'700 32px Vazir','#1f3f8f');mine.split('\n').forEach(l=>{x.font='500 32px Vazir';let s='';l.split(' ').forEach(z=>{if(x.measureText(s+' '+z).width>W-2*M){y+=52;D(s,W-M,y,'500 32px Vazir','#1b1b1b');s=z}else s=s?s+' '+z:z});y+=52;D(s,W-M,y,'500 32px Vazir','#1b1b1b')})}
    if(pad.length){let my=0;pad.forEach(s=>{for(let i=1;i<s.length;i+=2)my=Math.max(my,s[i])});y+=44;D('حل من:',W-M,y,'700 32px Vazir','#1f3f8f');y+=16;if(draw){x.save();x.translate(M,y);padDraw(x,pad,(W-2*M)/1000,5);x.restore()}y+=my*(W-2*M)/1000+20}
    const o=S.iss.find(z=>z.l===P.l&&z.q===P.q&&!z.done);if(o&&o.t){y+=50;x.font='600 30px Vazir';D('سؤالم: '+o.t.slice(0,70),W-M,y,'600 30px Vazir','#6a45c2')}
    return y+50};
  c.width=W;c.height=60;const h=Math.min(5000,Math.max(620,paint(false)));c.height=h;x.fillStyle='#fffdf6';x.fillRect(0,0,W,h);x.fillStyle='#ffb81c';x.fillRect(0,0,W,140);x.direction='rtl';x.textAlign='right';x.fillStyle='#1a2350';x.font='54px Lalezar';x.fillText(me.n,W-M,66);x.font='600 32px Vazir';x.fillText(L[P.l].code+'، '+L[P.l].t+'، سؤال '+fa(P.q),W-M,114);paint(true);return new Promise(r=>c.toBlob(r,'image/png'))}
/* مرور و نکات */
const revS=()=>hd('مرور و نکات',L[cur].t)+'<div class="rv"><img src="r'+(cur+1)+'.webp" alt="مرور و نکات درس '+L[cur].t+'" width="696" height="3200" loading="eager"></div><div class="pnav"><button class="btn" data-a="revok">'+(S.rev[cur]?'برگشت به درس':'خوندم، بریم سر سؤال‌ها')+'</button></div>';
Object.assign(A,{
 way(e){S.way=e.dataset.v;save();redoS()},
 open(e){play({l:cur,q:+e.dataset.q,src:'grid'})},
 go(){const l=L[cur];play({l:cur,q:firstQ(l),src:'run'})},
 pback(){const e=P.e;pads={};if(e!=null){P=null;closeS();tab='exam';setTimeout(paint,60);return}const l=P.l;P=null;cur=l;openS(lessonS)},
 pretry(){play({l:P.l,q:P.q,e:P.e,src:P.src})},
 pgo(e){const q=+e.dataset.v;if(!q)return;P.q=q;P.act=0;P.pad=null;P.msg='';pads={};if(P.e==null){S.last={l:P.l,q};save()}redoS();const s=$('#sheet .in');s&&(s.scrollTop=0);padInit()},
 fs(e){S.fs=Math.max(15,Math.min(27,(S.fs||18)+ +e.dataset.v*1.5));save();redoS();padInit()},
 pans(e){const v=+e.dataset.v;an().a=[v];verdict(v===pq().k?1:2)},
 mrow(e){P.act=+e.dataset.v;redoS();padInit()},
 mlet(e){const a=an().a,v=e.dataset.v,n=pq().m[0].length;for(let i=0;i<n;i++)if(a[i]===v)a[i]='';a[P.act]=v;let j=0;for(;j<n&&a[(P.act+j)%n];j++);if(j<n)P.act=(P.act+j)%n;save();redoS();padInit()},
 pchk(){const q=pq(),A=an();if(q.t==='match'){verdict(q.k.every((z,i)=>A.a[i]===z)?1:2);return}
   if(q.t==='fill'){if(!(A.a||[]).some(Boolean)&&!padGet(pk()).length){toast('اول جوابت رو بنویس.');return}const v=nrm(A.a[0]);if(q.k&&v){const K=q.k.map(nrm);if(K.includes(v)){verdict(1);return}const num=z=>/^-?\d+(\/\d+)?$/.test(z);if(num(v)&&K.some(num)){verdict(2);return}}}
   A.s=1;A.r=0;save();redoS();padInit();const e=$('.res');e&&e.scrollIntoView({block:'nearest',behavior:'smooth'})},
 pself(e){verdict(+e.dataset.v)},
 pdunno(){verdict(3)},
 pagain(){const A=an();A.s=0;A.r=0;A.a=[];P.act=0;P.msg='';save();redoS();padInit();$('#sheet .in').scrollTop=0},
 pad(){const k=pk(),on=P.pad!=null?P.pad:padGet(k).length>0;P.pad=!on;redoS();padInit();if(!on){const c=$('#pad');c&&c.scrollIntoView({block:'nearest',behavior:'smooth'})}},
 padu(){const a=padGet(pk());a.pop();padSet(pk(),a);pc&&pc.re()},padc(){padSet(pk(),[]);pc&&pc.re()},
 key(e){const t=P.inp&&document.contains(P.inp)?P.inp:$('.pin');if(!t)return;const v=e.dataset.v,a=t.selectionStart==null?t.value.length:t.selectionStart,b=t.selectionEnd==null?a:t.selectionEnd;t.value=t.value.slice(0,a)+v+t.value.slice(b);t.focus({preventScroll:true});t.setSelectionRange(a+v.length,a+v.length);an().a[+t.dataset.pin]=t.value;save()},
 async pshare(){const b=await qImage(),f=new File([b],'soal.png',{type:'image/png'}),t='سؤال '+fa(P.q)+' از '+L[P.l].t+'، '+me.n;const o=S.iss.find(x=>x.l===P.l&&x.q===P.q&&!x.done);if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:t});if(o&&!o.sent){o.sent=Date.now();save()}toast('فرستاده شد.')}catch(e){}}else{const u=URL.createObjectURL(b),R=P;openS(()=>hd('عکس سؤال و حل تو','روی عکس نگه‌دار تا ذخیره بشه، بعد توی چت آقای خلیلی بفرست')+'<img src="'+u+'" alt="سؤال و حل" style="width:100%;border-radius:18px;margin-top:12px"><div class="rowb"><a class="btn" href="'+u+'" download="soal.png" style="text-decoration:none">دانلود عکس</a><button class="btn ghost" data-a="pret">برگشت</button></div>');A.pret=()=>{play(R)}}},
 review(){openS(revS,'full')},
 revok(){if(!S.rev[cur]){A.rev();toast('مرور ثبت شد.')}openS(lessonS)},
 exgrid(){const n=P.e;openS(()=>hd('امتحان '+fa(n+1),'رنگی‌ها رو جواب دادی')+'<div class="qg">'+Array.from({length:19},(_,i)=>'<button class="q'+(filled('e'+n+':'+(i+1))?' s1':'')+'" data-a="exq" data-v="'+(i+1)+'"><span>'+fa(i+1)+'</span></button>').join('')+'</div><div class="rowb"><button class="btn" data-a="exend">تموم کردم، بریم تصحیح</button></div>')},
 exq(e){play({e:S.run.no,q:+e.dataset.v,src:'exam'})},
 exopen(){play({e:S.run.no,q:exFirst(S.run.no),src:'exam'})}
});
const firstQ=l=>{const m=marks(l.i);for(let q=1;q<=l.n;q++)if(!m[q]&&(S.mode==='full'||q%2===0))return q;return 1};
const exFirst=n=>{for(let q=1;q<=19;q++)if(!filled('e'+n+':'+q))return q;return 1};
document.addEventListener('input',e=>{const d=e.target.dataset;if(!d||!P)return;if(d.pin!=null){an().a[+d.pin]=e.target.value;save()}else if(d.pit!=null){let o=S.iss.find(x=>x.l===P.l&&x.q===P.q&&!x.done);if(!o){o={id:Date.now()+'-'+P.q,l:P.l,q:P.q,t:'',ts:Date.now()};S.iss.push(o)}o.t=e.target.value;save()}});
document.addEventListener('focusin',e=>{if(P&&e.target.dataset&&e.target.dataset.pin!=null)P.inp=e.target});
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.keys button'))e.preventDefault()});
addEventListener('resize',()=>{if(P&&$('#pad'))padInit()});
boot();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
