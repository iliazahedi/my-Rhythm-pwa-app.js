
const $=s=>document.querySelector(s),P=n=>String(n).padStart(2,'0'),fd=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const KEY=d=>d.getFullYear()+'-'+P(d.getMonth()+1)+'-'+P(d.getDate()),D=k=>new Date(k+'T12:00');
const F=(k,o)=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',o).format(D(k));
const days=(a,b)=>Math.round((D(b)-D(a))/864e5),sum=(a,f)=>a.reduce((s,x)=>s+(+x[f]||0),0);
const uid=()=>Math.random().toString(36).slice(2,9),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S={name:'',roll:4,plan:'',phone:'',reg:0,mail:{to:'',url:'',tok:'',auto:0,rem:0,last:''},sg:120,pg:0,wg:8,meals:{},hw:[],subj:[],tasks:[],done:{},rest:{},sess:[],mist:[],pieces:[],prac:[],water:{},sleep:{},mood:{},habits:[],hlog:{},notes:{},timer:{start:0,acc:0,sid:'',topic:''}};
let tab=0,db,bpm=80,run=0,ac,nx,bt=0,tm,cur;
const today=()=>KEY(new Date(Date.now()-S.roll*36e5));
const idb=()=>new Promise(r=>{try{const q=indexedDB.open('myrhythm',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const id_=v=>/^[a-z0-9]{1,12}$/.test(v)?v:uid(),str=(v,n)=>String(v==null?'':v).slice(0,n||200),num=(v,a,b)=>Math.min(b,Math.max(a,+v||0)),ok=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&KEY(D(v))==v,dt=v=>ok(v)?v:today(),okh=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v),hm=v=>okh(v)?v:'09:00',hm2=v=>okh(v)?v:'';
const RD=/^\d{4}-\d\d-\d\d$/,RK=/^[a-z0-9]{1,12}\|\d{4}-\d\d-\d\d$/,RM=/^\d{4}-\d\d-\d\d\|[0-3]$/,sd=v=>/^[a-z0-9]{0,12}$/.test(v)?String(v):'';
const rec=(o,f,g)=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.entries(o).slice(0,9000).filter(([k])=>f.test(k)&&ok((k.match(/\d{4}-\d\d-\d\d/)||[])[0])).map(([k,v])=>[k,g?g(v):1])):{};
const arr=(a,f)=>Array.isArray(a)?a.slice(0,5000).filter(x=>x&&typeof x==='object').map(f):[];
function clean(o){const seen=new Set(),I=x=>{let i=id_(x.id);while(seen.has(i))i=uid();seen.add(i);return i},t=o.timer||{},m=o.mail||{};return{v:1,phone:ph(o.phone),reg:num(o.reg,0,1),mail:{to:str(m.to,120),url:/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(m.url)?m.url:'',tok:str(m.tok,60),auto:num(m.auto,0,23),rem:num(m.rem,0,1),last:ok(m.last)?m.last:''},sg:num(o.sg==null?120:o.sg,0,1440),pg:num(o.pg,0,600),ts:num(o.ts,0,9e15),name:str(o.name,40),roll:num(o.roll,0,8),wg:num(o.wg||8,1,30),plan:str(o.plan,2000),
subj:arr(o.subj,x=>({id:I(x),n:str(x.n,60)})),
tasks:arr(o.tasks,x=>({id:I(x),t:str(x.t,100),time:hm(x.time),cat:CT[x.cat]?x.cat:'self',rep:[0,1,7].includes(+x.rep)?+x.rep:0,date:dt(x.date)})),
done:rec(o.done,RK),hlog:rec(o.hlog,RK),rest:rec(o.rest,RD),meals:rec(o.meals,RM),
sess:arr(o.sess,x=>({d:dt(x.d),sid:sd(x.sid),topic:str(x.topic,60),min:num(x.min,0,1440),q:num(x.q,0,1000),c:num(x.c,0,1000)})),
mist:arr(o.mist,x=>({id:I(x),d:dt(x.d),sid:sd(x.sid),txt:str(x.txt,500)})),
pieces:arr(o.pieces,x=>({id:I(x),n:str(x.n,60),bpm:num(x.bpm,0,300)})),
prac:arr(o.prac,x=>({d:dt(x.d),pid:sd(x.pid),min:num(x.min,0,600),bpm:num(x.bpm,0,300)})),
habits:arr(o.habits,x=>({id:I(x),n:str(x.n,60)})),hw:arr(o.hw,x=>({id:I(x),n:str(x.n,100)})),
water:rec(o.water,RD,v=>num(v,0,50)),mood:rec(o.mood,RD,v=>num(v,1,5)),notes:rec(o.notes,RD,v=>str(v,2000)),sleep:rec(o.sleep,RD,v=>({b:hm2(v&&v.b),w:hm2(v&&v.w)})),
timer:{start:num(t.start,0,9e15),acc:num(t.acc,0,1728e5),sid:sd(t.sid),topic:str(t.topic,60),goal:num(t.goal,0,600),n:num(t.n,0,1)}}}
async function load(){db=await idb();let a,b;try{a=await new Promise((r,j)=>{const q=db.transaction('s').objectStore('s').get('d');q.onsuccess=()=>r(q.result);q.onerror=j})}catch(e){}
try{b=JSON.parse(localStorage.getItem('mr'))}catch(e){}
const v=[a,b].filter(x=>x&&typeof x==='object').sort((x,y)=>(+y.ts||0)-(+x.ts||0))[0];
if(v)S={...S,...clean(v)}}
function save(){S.ts=Date.now();sync();try{localStorage.setItem('mr',JSON.stringify(S))}catch(e){}try{db.transaction('s','readwrite').objectStore('s').put(S,'d')}catch(e){}}
const occ=k=>S.tasks.filter(t=>t.rep?k>=t.date&&(t.rep==1||days(t.date,k)%7==0):t.date==k).sort((a,b)=>a.time>b.time?1:-1);
const prog=k=>{const o=occ(k),d=o.filter(t=>S.done[t.id+'|'+k]).length;return o.length?Math.round(d/o.length*100):0};
const CT={study:'درس',music:'موسیقی',health:'سلامت',self:'شخصی'};
const opt=(a,v)=>a.map(x=>`<option value="${x.id}"${x.id==v?' selected':''}>${E(x.n)}</option>`).join('');
const rmb=(l,id)=>`<button onclick="A.rm('${l}','${id}')" aria-label="حذف">✕</button>`;
const tl=(k,del)=>{const o=occ(k);return o.length?o.map(t=>`<div class=it><input class=cb type=checkbox ${S.done[t.id+'|'+k]?'checked':''} onchange="A.tog('${t.id}','${k}')"><span>${fd(t.time)} · ${E(t.t)}<br><small class=mu>${CT[t.cat]}${t.rep?t.rep==1?' · هر روز':' · هر هفته':''}</small></span><button onclick="A.edit('${t.id}')" aria-label="ویرایش">✎</button>${del?rmb('tasks',t.id):''}</div>`).join(''):'<p class=mu>فعالیتی برای این روز نیست. اولین فعالیت را اضافه کن.</p>'};
const form=(k,t)=>{t=t||{};return `<div class=row><input id=t maxlength=100 placeholder="عنوان فعالیت" value="${E(t.t||'')}"><input id=tm type=time value=${t.time||'09:00'} style="flex:0 0 110px"></div><div class=row><select id=ct>${Object.entries(CT).map(([a,b])=>`<option value=${a} ${t.cat==a?'selected':''}>${b}</option>`).join('')}</select><select id=rp>${[[0,'یک‌بار'],[1,'هر روز'],[7,'هر هفته']].map(([a,b])=>`<option value=${a} ${t.rep==a?'selected':''}>${b}</option>`).join('')}</select><button class=g onclick="A.add('${k}','${t.id||''}')">${t.id?'ذخیره':'افزودن'}</button></div>`};
const el=()=>S.timer.acc+(S.timer.start?Date.now()-S.timer.start:0),fmt=m=>fd(P(Math.floor(m/6e4))+':'+P(Math.floor(m/1e3)%60));
const wk=a=>a.filter(x=>{const n=days(x.d,today());return n>=0&&n<7});
function sched(){while(nx<ac.currentTime+.1){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=bt%4?800:1200;g.gain.setValueAtTime(.3,nx);g.gain.exponentialRampToValueAtTime(.001,nx+.05);o.connect(g);g.connect(ac.destination);o.start(nx);o.stop(nx+.06);nx+=60/bpm;bt++}}
const has=k=>occ(k).length||S.sess.some(x=>x.d==k)||S.prac.some(x=>x.d==k);
const score=k=>{if(S.rest[k])return null;const[d,n]=cnt(k),P=[];if(n)P.push([50,d/n]);if(S.sg)P.push([30,Math.min(1,sum(S.sess.filter(x=>x.d==k),'min')/S.sg)]);if(S.pg)P.push([20,Math.min(1,sum(S.prac.filter(x=>x.d==k),'min')/S.pg)]);const w=P.reduce((a,x)=>a+x[0],0);return w?Math.round(P.reduce((a,x)=>a+x[0]*x[1],0)/w*100):null};
const lb=v=>v>=85?'عالی':v>=60?'خوب':v>=30?'در مسیر':'روز سبک';
const avg=(a,b)=>{const v=[];for(let i=a;i<=b;i++){const k=ago(today(),i),x=has(k)?score(k):null;if(x!=null)v.push(x)}return v.length?Math.round(v.reduce((p,c)=>p+c,0)/v.length):null};
const report=()=>{const k=today(),s=score(k),[d,n]=cnt(k),ss=S.sess.filter(x=>x.d==k),q=sum(ss,'q'),a=avg(1,7),b=avg(8,14);
return ['گزارش MY RHYTHM · '+F(k,{weekday:'long',day:'numeric',month:'long'}),
'نمره امروز: '+(S.rest[k]?'روز استراحت':s==null?'—':fd(s)+' از ۱۰۰ ('+lb(s)+')'),
'فعالیت‌ها: '+fd(d)+' از '+fd(n)+' انجام شد',
'مطالعه: '+fd(sum(ss,'min'))+' دقیقه'+(q?' · '+fd(q)+' تست با دقت '+fd(Math.round(sum(ss,'c')/q*100))+'٪':''),
'پیانو: '+fd(sum(S.prac.filter(x=>x.d==k),'min'))+' دقیقه',
'آب: '+fd(S.water[k]||0)+' لیوان'+(S.mood[k]?' · حال امروز: '+fd(S.mood[k])+' از ۵':''),
'میانگین نمره ۷ روز اخیر: '+(a==null?'—':fd(a))+(b==null?'':' · ۷ روز قبل‌تر: '+fd(b)),
...weak().map(o=>'مرور بیشتر: '+o.n+' ('+fd(Math.round(o.c/o.q*100))+'٪)'),
...occ(k).filter(t=>!S.done[t.id+'|'+k]).map(t=>'انجام‌نشده: '+t.t)].join('\n')};
async function post(o){if(!S.mail.url)return 0;try{await fetch(S.mail.url,{method:'POST',mode:'no-cors',body:JSON.stringify({tok:S.mail.tok,...o})});return 1}catch(e){return 0}}
let st,sending=0;
function sync(){clearTimeout(st);st=setTimeout(()=>{if(!S.mail.url||!S.mail.rem)return;const it=[];for(let i=0;i<3;i++){const k=ago(today(),-i);occ(k).forEach(t=>{if(!S.done[t.id+'|'+k])it.push({k:t.id+'|'+k,at:new Date(k+'T'+t.time+':00').getTime(),t:t.t})})}post({type:'plan',items:it})},3000)}
function auto(){const m=S.mail;if(sending||!m.url||!m.auto||new Date().getHours()<m.auto||m.last==today())return;sending=1;post({type:'report',subject:'گزارش خودکار MY RHYTHM · '+today(),text:report()}).then(ok=>{sending=0;if(ok){m.last=today();save()}})}
const ph=v=>{const d=String(v==null?'':v).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[\s-]/g,''),m=d.match(/^(?:\+98|0098|98|0)?(9\d{9})$/);return m?'0'+m[1]:''};
const regV=()=>`<h1>خوش آمدی به MY RHYTHM 🌷</h1><p class=mu>اطلاعاتت فقط روی همین دستگاه ذخیره می‌شود. این یک پروفایل محلی است، نه حساب آنلاین، و رمز عبور ندارد.</p><div class=card><div class=row><input id=rn maxlength=40 placeholder="نام" value="${E(S.name)}" autocomplete=given-name></div><div class=row><input id=re type=email dir=ltr placeholder="example@gmail.com" value="${E(S.mail.to)}" autocomplete=email></div><div class=row><input id=rph type=tel dir=ltr inputmode=numeric placeholder="09123456789" value="${E(S.phone)}" autocomplete=tel></div><div class=row><button class=g onclick="A.reg()">ثبت‌نام و ارسال پیام</button></div><p class=mu id=rerr style="color:#b3453b"></p></div>`;
function welcome(){const m='سلام '+S.name+'! ثبت‌نام در MY RHYTHM انجام شد. از امروز برنامه، درس و تمرینت را اینجا دنبال کن.',sub='خوش آمدی به MY RHYTHM',
mt='mailto:'+S.mail.to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(m),sm='sms:+98'+S.phone.slice(1)+'?&body='+encodeURIComponent(m);
if(S.mail.url)post({type:'report',subject:sub,text:m});
sh('<h3>ثبت‌نام انجام شد 🎉</h3><p>'+(S.mail.url?'ایمیل خوش‌آمد ارسال شد. ':'')+'برای ارسال پیام روی دکمه‌ها بزن و در برنامه‌ی پیام «ارسال» را لمس کن:</p><div class=row>'+(S.mail.url?'':'<a class=btn href="'+E(mt)+'">ایمیل</a>')+'<a class=btn href="'+E(sm)+'">پیامک</a></div>')}
const weak=()=>{const m={};S.sess.filter(x=>x.topic&&x.q).forEach(x=>{const k=x.sid+'|'+x.topic,o=m[k]=m[k]||{n:x.topic,q:0,c:0};o.q+=x.q;o.c+=x.c});return Object.values(m).filter(o=>o.q>=5).sort((a,b)=>a.c/a.q-b.c/b.q).slice(0,3)};
const cnt=k=>{const o=occ(k);return [o.filter(t=>S.done[t.id+'|'+k]).length,o.length]};
const nextT=k=>{const n=new Date(),h=P(n.getHours())+':'+P(n.getMinutes());return occ(k).find(t=>!S.done[t.id+'|'+k]&&t.time>=h)};
const gr=()=>{const h=new Date().getHours();return h<5?'شب بخیر':h<12?'صبح بخیر':h<17?'ظهر بخیر':h<20?'عصر بخیر':'شب بخیر'};
const act=k=>occ(k).some(t=>S.done[t.id+'|'+k])||S.sess.some(x=>x.d==k);
const ago=(k,i)=>KEY(new Date(D(k)-i*864e5));
const bars=ws=>{const v=[...Array(7)].map((_,i)=>{const d=ago(today(),6-i);return [d,sum(ws.filter(x=>x.d==d),'min')]}),m=Math.max(1,...v.map(x=>x[1]));return '<div class=bars>'+v.map(([d,n])=>`<div><i style="height:${n/m*52}px"></i>${F(d,{weekday:'narrow'})}</div>`).join('')+'</div>'};
const ring=(p,id,col)=>`<svg width=140 height=140 viewBox="0 0 140 140"><circle cx=70 cy=70 r=60 fill=none stroke="var(--bg)" stroke-width=12 /><circle ${id?'id=rg':''} cx=70 cy=70 r=60 fill=none stroke="${col}" stroke-width=12 stroke-linecap=round stroke-dasharray=377 stroke-dashoffset="${377*(1-p)}" style="transition:stroke-dashoffset .5s"/></svg>`;
function sh(h){cl();const d=document.createElement('div');d.className='sh';d.innerHTML='<div role=dialog aria-modal=true>'+h+'</div>';d.onclick=e=>{if(e.target==d)cl()};document.body.appendChild(d)}
function cl(){document.querySelectorAll('.sh').forEach(x=>x.remove())}
let tt;function toast(m,u){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.innerHTML='<span>'+m+'</span>'+(u?'<button>برگردان</button>':'');if(u)d.querySelector('button').onclick=()=>{u();d.remove()};document.body.appendChild(d);clearTimeout(tt);tt=setTimeout(()=>d.remove(),4500)}
function stopM(){if(run){clearInterval(tm);run=0}if(ac){try{ac.close()}catch(e){}ac=null}}
const A={
tab(i){stopM();tab=i;scrollTo(0,0);R(1)},open(){sh('<h3>فعالیت جدید</h3>'+form(tab==1?cur:today()));setTimeout(()=>{const e=$('#t');e&&e.focus()},60)},day(k){cur=k;R()},set(f,v){S[f]=v;save()},
add(k,id){const t=str($('#t').value.trim(),100);if(!t)return;const o={t,time:hm($('#tm').value),cat:$('#ct').value,rep:+$('#rp').value},x=id&&S.tasks.find(y=>y.id==id);x?Object.assign(x,o):S.tasks.push({id:uid(),date:k,...o});save();cl();R()},
edit(id){const t=S.tasks.find(x=>x.id==id);if(t)sh('<h3>ویرایش فعالیت</h3>'+form(t.date,t))},

tog(id,k){const q=id+'|'+k;S.done[q]?delete S.done[q]:S.done[q]=1;save();R()},
reg(){const n=str($('#rn').value.trim(),40),e=$('#re').value.trim().toLowerCase(),p=ph($('#rph').value),er=$('#rerr');
if(!n){er.textContent='نام را وارد کن.';return}
if(!/^[a-z0-9._%+-]+@(gmail|googlemail)\.com$/.test(e)){er.textContent='یک آدرس Gmail معتبر وارد کن.';return}
if(!p){er.textContent='شماره موبایل را به‌صورت ۰۹۱۲۳۴۵۶۷۸۹ وارد کن.';return}
S.name=n;S.mail.to=e;S.phone=p;S.reg=1;save();R();welcome()},
rpt(){sh('<h3>گزارش امروز</h3><pre style="white-space:pre-wrap;font:inherit;margin:0 0 8px">'+E(report())+'</pre><p class=mu>نمره = انجام فعالیت‌ها (۵۰٪) + هدف مطالعه (۳۰٪) + هدف پیانو (۲۰٪). آب، خواب و غذا فقط گزارش می‌شوند و در نمره نیستند.</p><div class=row><button class=g onclick="A.send()">ارسال به ایمیل</button><button onclick="A.share()">اشتراک‌گذاری</button></div>')},
send(){if(S.mail.url)post({type:'report',subject:'گزارش MY RHYTHM · '+today(),text:report()}).then(ok=>toast(ok?'درخواست ارسال شد؛ ایمیلت را چک کن':'اتصال برقرار نشد'));else if(/.+@.+/.test(S.mail.to))location.href='mailto:'+S.mail.to+'?subject='+encodeURIComponent('گزارش MY RHYTHM')+'&body='+encodeURIComponent(report());else{cl();toast('اول ایمیل را در بخش «من» وارد کن')}},
async share(){const t=report();try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);toast('کپی شد')}}catch(e){}},
mset(f,v){const m=S.mail;if(f=='url'&&v&&!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(v)){toast('آدرس Apps Script معتبر نیست');R();return}m[f]=f=='auto'?num(v,0,23):f=='rem'?+v:str(v,200);save();R()},
ml(i){const q=today()+'|'+i;S.meals[q]?delete S.meals[q]:S.meals[q]=1;save();R()},hw(){const n=str($('#hwn').value.trim(),100);if(!n)return;S.hw.push({id:uid(),n});save();R()},rm(l,id){const old=S[l];S[l]=old.filter(x=>x.id!=id);save();R();toast('حذف شد',()=>{S[l]=old;save();R()})},
mv(id){const t=S.tasks.find(x=>x.id==id);if(t)t.date=today();save();R()},
rest(k){S.rest[k]?delete S.rest[k]:S.rest[k]=1;save();R()},
note(k,v){S.notes[k]=v;save()},
subj(){const n=$('#sn').value.trim();if(!n)return;S.subj.push({id:uid(),n});save();R()},
ts(){const T=S.timer;T.start=Date.now();T.sid=$('#sb').value;T.topic=$('#tp').value;T.goal=+$('#gl').value||0;T.n=0;save();R()},
tp(){const T=S.timer;T.acc+=Date.now()-T.start;T.start=0;save();R()},
tf(){const T=S.timer,m=Math.round(el()/6e4),q=num($('#qq').value,0,1000),c=Math.min(num($('#qc').value,0,1000),q);if(m<1&&!q)return alert('جلسه خیلی کوتاه است.');S.sess.push({d:today(),sid:T.sid,topic:T.topic,min:m,q,c});S.timer={start:0,acc:0,sid:'',topic:''};save();R()},
mist(){const x=$('#mt').value.trim();if(!x)return;S.mist.push({id:uid(),d:today(),sid:$('#ms').value,txt:x});save();R()},
piece(){const n=$('#pn').value.trim();if(!n)return;S.pieces.push({id:uid(),n,bpm:num($('#pb').value,0,300)});save();R()},
prac(){const m=num($('#pm').value,0,600);if(!m||!$('#pp').value)return alert('قطعه و مدت را وارد کن.');S.prac.push({d:today(),pid:$('#pp').value,min:m,bpm:num($('#pq').value,0,300)});save();R()},
met(){if(run)stopM();else try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume();nx=ac.currentTime+.05;bt=0;tm=setInterval(sched,25);run=1}catch(e){stopM();toast('مترونوم در این دستگاه در دسترس نیست')}R()},
w(d){const k=today();S.water[k]=Math.max(0,(S.water[k]||0)+d);save();R()},
sl(){const k=today();S.sleep[k]={b:$('#sb1').value,w:$('#sw').value};save();R()},
md(v){S.mood[today()]=v;save();R()},
hb(){const n=$('#hn').value.trim();if(!n)return;S.habits.push({id:uid(),n});save();R()},
ht(id){const q=today()+'|'+id;S.hlog[q]?delete S.hlog[q]:S.hlog[q]=1;save();R()},
async exp(){const f=new File([JSON.stringify(S)],'myrhythm-'+today()+'.json',{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()},
imp(i){const f=i.files[0];i.value='';if(!f)return;if(f.size>3e6)return alert('فایل بزرگ‌تر از حد مجاز است.');f.text().then(t=>{const o=JSON.parse(t);if(!o||typeof o!=='object'||!Array.isArray(o.tasks)||o.v>1)throw 0;if(!confirm('اطلاعات فعلی با فایل جایگزین شود؟'))return;S={...S,...clean(o)};save();R();toast('بازیابی شد')}).catch(()=>alert('فایل پشتیبان معتبر نیست.'))}};
const V=[
()=>{const k=today(),p=prog(k),late=S.tasks.filter(t=>!t.rep&&t.date<k&&!S.done[t.id+'|'+t.date]),h=S.hlog;
return `<h1>${gr()} ${E(S.name||'دوست من')} 🌷</h1><p class=mu>${F(k,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>
${S.name?'':`<div class=card><div class=row><input id=nm placeholder="اسمت را بنویس"><button class=g onclick="A.set('name',$('#nm').value.trim());R()">ذخیره</button></div></div>`}
<div class=card><div class=ring>${ring(S.rest[k]?1:p/100,0,'var(--ac)')}<b>${S.rest[k]?'🌿':fd(p)+'٪'}</b></div><p class=mu style="text-align:center;margin:8px 0 0">${S.rest[k]?'امروز استراحت می‌کنی':fd(cnt(k)[0])+' از '+fd(cnt(k)[1])+' فعالیت انجام شد'}</p><div class=dots aria-label="هفته اخیر">${[...Array(7)].map((_,i)=>`<i class="${act(ago(k,6-i))?'on':''}"></i>`).join('')}</div><div class=row><button onclick="A.rest('${k}')">${S.rest[k]?'برگشت به برنامه':'امروز روز استراحته'}</button></div></div>
${late.length?`<div class=card><h3>عقب‌افتاده‌ها</h3>${late.map(t=>`<div class=it><span>${E(t.t)}<br><small class=mu>${F(t.date,{day:'numeric',month:'long'})}</small></span><button class=g onclick="A.mv('${t.id}')">انتقال به امروز</button></div>`).join('')}</div>`:''}
${nextT(k)&&!S.rest[k]?`<div class=card style="background:var(--lv)"><div class=mu>فعالیت بعدی</div><b>${fd(nextT(k).time)} · ${E(nextT(k).t)}</b></div>`:''}<div class=card><h3>برنامه امروز</h3>${tl(k)}</div>
<div class=card><h3>امروز تا اینجا · نمره ${score(k)==null?'—':fd(score(k))}</h3><p>مطالعه: ${fd(sum(S.sess.filter(x=>x.d==k),'min'))} دقیقه · پیانو: ${fd(sum(S.prac.filter(x=>x.d==k),'min'))} دقیقه · آب: ${fd(S.water[k]||0)} لیوان</p></div>
<div class=card><h3>یادداشت روز</h3><textarea rows=3 onchange="A.note('${k}',this.value)">${E(S.notes[k]||'')}</textarea></div>`},
()=>{const d0=D(cur),s=new Date(d0.getTime()-((d0.getDay()+1)%7)*864e5);
return `<h1>برنامه 🗓</h1><div class=days>${[...Array(7)].map((_,i)=>{const k=KEY(new Date(s.getTime()+i*864e5));return `<button class="${k==cur?'on':''}" onclick="A.day('${k}')">${F(k,{weekday:'short'})}<br>${F(k,{day:'numeric'})}</button>`}).join('')}</div>
<div class=row><button onclick="A.day('${ago(cur,7)}')">هفته قبل</button><button onclick="A.day('${today()}')">امروز</button><button onclick="A.day('${ago(cur,-7)}')">هفته بعد</button></div><div class=card style="margin-top:12px"><h3>${F(cur,{weekday:'long',day:'numeric',month:'long'})}</h3>${tl(cur,1)}</div>`},
()=>{const T=S.timer,k=today(),ws=wk(S.sess);
return `<h1>درس 📖</h1>
<div class=card><h3>دروس من</h3>${S.subj.map(s=>`<div class=it><span>${E(s.n)}</span>${rmb('subj',s.id)}</div>`).join('')}<div class=row><input id=sn placeholder="مثلاً زیست‌شناسی"><button class=g onclick="A.subj()">+</button></div></div>
<div class=card><h3>تایمر تمرکز</h3><div class=ring>${ring(T.goal?Math.min(1,el()/(T.goal*6e4)):0,1,'var(--ac)')}<b id=el style="font-size:26px">${fmt(el())}</b></div><div class=row><select id=sb ${T.start||T.acc?'disabled':''}>${opt(S.subj,T.sid)}</select><input id=tp placeholder="مبحث" value="${E(T.topic)}" ${T.start||T.acc?'disabled':''}><select id=gl ${T.start||T.acc?'disabled':''}><option value=0>زمان آزاد</option>${[25,45,60,90].map(m=>`<option value=${m} ${T.goal==m?'selected':''}>${fd(m)} دقیقه</option>`).join('')}</select></div>
<div class=row>${T.start?'<button onclick="A.tp()">توقف</button>':`<button class=g onclick="A.ts()">${T.acc?'ادامه':'شروع'}</button>`}</div>
${T.acc&&!T.start?`<div class=row><input id=qq type=number placeholder="تعداد تست"><input id=qc type=number placeholder="درست"><button class=g onclick="A.tf()">پایان و ثبت</button></div>`:''}</div>
<div class=card><h3>گزارش ۷ روز اخیر</h3>${S.subj.map(s=>{const a=ws.filter(x=>x.sid==s.id),q=sum(a,'q');return `<div class=it><span>${E(s.n)}</span><span class=mu>${fd(sum(a,'min'))} دقیقه${q?` · دقت ${fd(Math.round(sum(a,'c')/q*100))}٪`:''}</span></div>`}).join('')||'<p class=mu>اول یک درس اضافه کن.</p>'}${weak().length?`<h3 style="margin-top:12px">مباحث برای مرور بیشتر</h3>${weak().map(o=>`<div class=it><span>${E(o.n)}</span><span class=mu>دقت ${fd(Math.round(o.c/o.q*100))}٪</span></div>`).join('')}`:''}${bars(ws)}<p class=mu>مجموع: ${fd(sum(ws,'min'))} دقیقه</p></div>
<div class=card><h3>دفترچه اشتباهات</h3>${[...S.mist].reverse().map(m=>`<div class=it><span>${E(m.txt)}<br><small class=mu>${E((S.subj.find(s=>s.id==m.sid)||{}).n||'')} · ${F(m.d,{day:'numeric',month:'long'})}</small></span>${rmb('mist',m.id)}</div>`).join('')}<div class=row><select id=ms>${opt(S.subj)}</select></div><textarea id=mt rows=2 placeholder="اشتباه یا نکته مهم"></textarea><div class=row><button class=g onclick="A.mist()">ثبت</button></div></div>`},
()=>{const k=today();
return `<h1>موسیقی 🎹</h1>
<div class=card><h3>مترونوم</h3><div class=row><input type=number min=30 max=240 value=${bpm} style="flex:0 0 90px" onchange="bpm=Math.max(30,Math.min(240,+this.value||80))"><button class=g onclick="A.met()">${run?'توقف':'شروع'}</button></div></div>
<div class=card><h3>قطعه‌ها</h3>${S.pieces.map(p=>{const l=[...S.prac].reverse().find(x=>x.pid==p.id);return `<div class=it><span>${E(p.n)}<br><small class=mu>هدف ${fd(p.bpm)} · آخرین ${l&&l.bpm?fd(l.bpm):'—'} BPM</small></span>${rmb('pieces',p.id)}</div>`}).join('')||'<p class=mu>هنوز قطعه‌ای ثبت نکرده‌ای.</p>'}<div class=row><input id=pn placeholder="نام قطعه"><input id=pb type=number placeholder="BPM هدف" style="flex:0 0 110px"><button class=g onclick="A.piece()">+</button></div></div>
<div class=card><h3>تکلیف استاد</h3>${S.hw.map(x=>`<div class=it><span>${E(x.n)}</span><button class=g onclick="A.rm('hw','${x.id}')">انجام شد</button></div>`).join('')||'<p class=mu>تکلیفی ثبت نشده.</p>'}<div class=row><input id=hwn maxlength=100 placeholder="مثلاً گام دو ماژور"><button class=g onclick="A.hw()">+</button></div></div>
<div class=card><h3>ثبت تمرین · امروز ${fd(sum(S.prac.filter(x=>x.d==k),'min'))} دقیقه</h3><div class=row><select id=pp>${opt(S.pieces)}</select><input id=pm type=number placeholder="دقیقه"><input id=pq type=number placeholder="BPM"><button class=g onclick="A.prac()">ثبت</button></div></div>`},
()=>{const k=today(),sl=S.sleep[k]||{},h=sl.b&&sl.w?((+sl.w.slice(0,2)+sl.w.slice(3)/60-(+sl.b.slice(0,2)+sl.b.slice(3)/60)+24)%24).toFixed(1):0;
return `<h1>من 🌿</h1>
<div class=card><h3>آب · ${fd(S.water[k]||0)} از ${fd(S.wg)} لیوان (هدف شخصی)</h3><div class=bar><i style="width:${Math.min(100,(S.water[k]||0)*100/S.wg)}%"></i></div><div class=row><button onclick="A.w(-1)">−</button><button class=g onclick="A.w(1)">+ یک لیوان</button></div></div>
<div class=card><h3>وعده‌ها</h3>${['صبحانه','ناهار','شام','میان‌وعده'].map((n,i)=>`<div class=it><input class=cb type=checkbox ${S.meals[k+'|'+i]?'checked':''} onchange="A.ml(${i})"><span>${n}</span></div>`).join('')}<textarea rows=2 placeholder="برنامه‌ی غذایی من (هر چیزی که متخصص تغذیه‌ات گفته)" onchange="A.set('plan',this.value)">${E(S.plan)}</textarea></div><div class=card><h3>حال امروز</h3><div class="row em">${['😞','😕','😐','🙂','😄'].map((e,i)=>`<button class="${S.mood[k]==i+1?'on':''}" onclick="A.md(${i+1})">${e}</button>`).join('')}</div></div>
<div class=card><h3>خواب${h?` · ${fd(h)} ساعت`:''}</h3><div class=row><label>خواب <input id=sb1 type=time value="${sl.b||''}" onchange="A.sl()"></label><label>بیداری <input id=sw type=time value="${sl.w||''}" onchange="A.sl()"></label></div></div>
<div class=card><h3>عادت‌ها</h3>${S.habits.map(x=>`<div class=it><input class=cb type=checkbox ${S.hlog[k+'|'+x.id]?'checked':''} onchange="A.ht('${x.id}')"><span>${E(x.n)}</span>${rmb('habits',x.id)}</div>`).join('')}<div class=row><input id=hn placeholder="عادت جدید"><button class=g onclick="A.hb()">+</button></div></div>
<div class=card><h3>گزارش و ایمیل</h3><div class=row><button class=g onclick="A.rpt()">گزارش و نمره امروز</button></div>
<div class=row><input type=tel dir=ltr placeholder="شماره موبایل" value="${E(S.phone)}" onchange="A.set('phone',ph(this.value));R()"></div>
<div class=row><input type=email placeholder="Gmail من" value="${E(S.mail.to)}" onchange="A.mset('to',this.value.trim())"></div>
<div class=row><input placeholder="آدرس Apps Script (اختیاری)" value="${E(S.mail.url)}" onchange="A.mset('url',this.value.trim())"><input placeholder="کد امنیتی" value="${E(S.mail.tok)}" onchange="A.mset('tok',this.value.trim())"></div>
<div class=row><label>ارسال خودکار گزارش بعد از ساعت <input type=number min=0 max=23 value=${S.mail.auto} style="width:70px" onchange="A.mset('auto',this.value)"> (۰ = خاموش)</label></div>
<div class=row><label><input class=cb type=checkbox ${S.mail.rem?'checked':''} onchange="A.mset('rem',this.checked?1:0)"> یادآوری فعالیت‌ها به ایمیل</label></div>
<div class=row><label>هدف مطالعه (دقیقه در روز) <input type=number min=0 max=1440 value=${S.sg} style="width:80px" onchange="A.set('sg',Math.max(0,Math.min(1440,+this.value||0)))"></label></div>
<div class=row><label>هدف پیانو (دقیقه در روز) <input type=number min=0 max=600 value=${S.pg} style="width:80px" onchange="A.set('pg',Math.max(0,Math.min(600,+this.value||0)))"></label></div>
<p class=mu>ارسال خودکار و یادآوری فقط با Apps Script کار می‌کنند و گزارش خودکار وقتی ارسال می‌شود که برنامه باز باشد. صفر کردن هدف مطالعه یا پیانو آن را از نمره حذف می‌کند.</p></div>
<div class=card><h3>تنظیمات</h3><div class=row><input value="${E(S.name)}" placeholder="نام" onchange="A.set('name',this.value.trim())"></div><div class=row><label>شروع روز (ساعت) <input type=number min=0 max=8 value=${S.roll} style="width:70px" onchange="A.set('roll',Math.max(0,Math.min(8,+this.value||0)));R()"></label></div><p class=mu>اگر شب‌ها دیر می‌خوابی، ساعت شروع روز را روی ۴ نگه دار تا جلسه‌های بعد از نیمه‌شب برای همان روز حساب شوند.</p>
<div class=row><label>هدف آب (لیوان) <input type=number min=1 max=30 value=${S.wg} style="width:70px" onchange="A.set('wg',Math.max(1,Math.min(30,+this.value||8)));R()"></label></div><p class=mu>هدف آب فقط یک یادآور شخصی است، نه توصیه‌ی پزشکی.</p><div class=row><button class=g onclick="A.exp()">پشتیبان‌گیری</button><label><button onclick="this.nextElementSibling.click()">بازیابی</button><input type=file accept=".json,application/json" hidden onchange="A.imp(this)"></label></div></div>`}];
const nm=['امروز','برنامه','درس','موسیقی','من'],ic=['<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>','<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>','<path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h10"/>','<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>','<path d="M12 21c-5-4-8-7-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 10c0 4-3 7-8 11z"/>'];
function R(a){cur=cur||today();$('#nav').style.display=S.reg?'':'none';if(!S.reg){$('#app').className='a';$('#app').innerHTML=regV();return}$('#app').className=a?'a':'';$('#app').innerHTML=V[tab]()+(tab<2?'<button class=fab onclick="A.open()" aria-label="فعالیت جدید">+</button>':'');document.querySelectorAll('nav button').forEach((b,i)=>b.className=i==tab?'on':'')}
(async()=>{await load();cur=today();$('#nav').innerHTML=nm.map((n,i)=>`<button onclick="A.tab(${i})"><svg viewBox="0 0 24 24">${ic[i]}</svg>${n}</button>`).join('');R();
setInterval(()=>{const e=$('#el'),T=S.timer;if(e)e.textContent=fmt(el());const r=$('#rg');if(r&&T.goal)r.setAttribute('stroke-dashoffset',377*(1-Math.min(1,el()/(T.goal*6e4))));if(T.goal&&T.start&&!T.n&&el()>=T.goal*6e4){T.n=1;save();toast('هدف زمانی تمام شد 🎉')}},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopM();else{cur=today();R()}});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
auto();setInterval(auto,6e4);if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})})();
