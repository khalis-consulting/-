'use strict';
/* نمایش سؤال‌های جزوه: هر کلمه و فرمول یک تکهٔ برداری است تا روی هر گوشی درشت و خوانا چیده شود */
const QB={g:null,p:{}};
const qGet=f=>QB.p[f]||(QB.p[f]=fetch(f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete QB.p[f];throw e}));
const qLoad=async f=>{const a=await Promise.all([qGet('glyphs'),qGet(f)]);QB.g=a[0];return a[1]};
const qCol=c=>c<0?'none':c===0?'currentColor':QB.g.c[c-1];
const qGl=s=>s?s.split(' ').map(t=>{const a=t.split(','),k=QB.g.s[a[3]]/50;return QB.g.g[a[0]]?'<path d="'+QB.g.g[a[0]]+'" transform="translate('+a[1]+' '+a[2]+')scale('+k.toFixed(4)+' '+(-k).toFixed(4)+')"'+(a[4]?' fill="'+qCol(+a[4])+'"':'')+'/>':''}).join(''):'';
const qDr=d=>(d||[]).map(p=>'<path d="'+p[0]+'" fill="'+qCol(p[1])+'"'+(p[2]>=0?' stroke="'+qCol(p[2])+'" stroke-width="'+p[3]+'"':'')+(p[4]?' opacity="'+p[4]+'"':'')+'/>').join('');
const qEm=v=>(v/220).toFixed(3)+'em';
const qU=u=>'<svg class="qu" viewBox="0 '+(-u[1])+' '+u[0]+' '+(u[1]+u[2])+'" style="width:'+qEm(u[0])+';vertical-align:-'+qEm(u[2])+'" fill="currentColor">'+qGl(u[3])+qDr(u[4])+'</svg>';
/* tokens -> html ; blank(i) جای خالی را می‌سازد */
function qT(B,t,blank){let h='',open=false,n=0;for(let i=0;i<t.length;i++){const x=t[i];if(x==='n'){if(open){h+='</span>';open=false}h+='<br>';continue}if(x==='j'||x==='J')continue;if(x&&x.L){h+='<span class="ql" dir="ltr">'+x.L.map(y=>y==='b'?(blank?blank(n++):'<i class="qb"></i>'):qU(B.u[y])).join(' ')+'</span> ';continue}const nx=t[i+1],glue=nx==='j'||nx==='J',prev=t[i-1]==='j'||t[i-1]==='J';
  if(!prev&&!open&&glue){h+='<span class="qn">';open=true}
  h+=x==='b'?(blank?blank(n++):'<i class="qb"></i>'):qU(B.u[x]);
  if(nx==='J')h+=' ';
  if(open&&!glue){h+='</span>';open=false}if(!glue)h+=' '}return h+(open?'</span>':'')}
const qF=a=>a.map(qF1).join('');
const qF1=f=>'<svg class="qf" viewBox="0 0 '+f.w+' '+f.h+'" style="width:'+qEm(f.w)+'" fill="currentColor">'+qDr(f.d)+qGl(f.g)+'</svg>';
