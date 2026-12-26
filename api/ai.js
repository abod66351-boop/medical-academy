<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Medical Academy</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<style>
:root{--bg:#F6F3EC;--surface:#FBF9F4;--ink:#0E1B2C;--muted:#5C6672;--line:#D9D6CF;--teal:#2F7F7B;--teal-ink:#FFFFFF;--bar:#0E1B2C;--bar-ink:#F6F3EC;--danger:#9B3B3B;--ok:#2F7F4F}
[data-theme=dark]{--bg:#0B1522;--surface:#122134;--ink:#EDE9E0;--muted:#9AA6B3;--line:#243650;--teal:#5BB3AD;--teal-ink:#0B1522;--bar:#060D16;--bar-ink:#EDE9E0;--danger:#D98080;--ok:#7CC49A}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Manrope","IBM Plex Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}
[dir=rtl] body{font-family:"IBM Plex Sans Arabic","Manrope",system-ui,Tahoma,sans-serif}
header.top{background:var(--bar);color:var(--bar-ink);display:flex;align-items:center;justify-content:space-between;padding:12px 16px;position:sticky;top:0;z-index:5}
header.top strong{font-weight:700}
header.top .tools{display:flex;gap:8px}
header.top button{background:transparent;color:var(--bar-ink);border:1px solid rgba(255,255,255,.28);border-radius:4px;padding:6px 12px;font:inherit;font-size:14px;cursor:pointer;min-height:36px}
main{max-width:720px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:24px;line-height:1.3;margin:0 0 4px;font-weight:600}
h2{font-size:18px;margin:32px 0 4px;font-weight:600}
p.sub{color:var(--muted);margin:0 0 16px;max-width:60ch}
.row{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--line)}
.row .main{min-width:0;flex:1}
.row .name{font-weight:500;overflow-wrap:anywhere}
.meta{color:var(--muted);font-size:14px}
.btn{border:1px solid var(--line);background:transparent;color:var(--ink);padding:8px 14px;border-radius:4px;font:inherit;font-size:14px;cursor:pointer;min-height:40px}
.btn.primary{background:var(--teal);color:var(--teal-ink);border-color:var(--teal);font-weight:600}
.btn.danger{color:var(--danger)}
.btn.link{border:0;padding:0;min-height:0;font-weight:500;background:none;text-align:start}
.btn[disabled]{opacity:.5;cursor:default}
input,select{width:100%;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:4px;padding:10px 12px;font:inherit;min-height:44px}
label{display:block;font-size:14px;color:var(--muted);margin:12px 0 4px}
.form{border-top:2px solid var(--teal);padding-top:8px;margin-top:8px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.chip{border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:4px;padding:6px 12px;font:inherit;font-size:14px;cursor:pointer;min-height:36px}
.chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.out{white-space:pre-wrap;border-inline-start:3px solid var(--teal);padding:4px 16px;margin-top:20px;max-width:68ch;line-height:1.8}
.note{font-size:14px;color:var(--muted);margin-top:12px;max-width:60ch}
.msg{color:var(--danger);font-size:14px;margin-top:8px;overflow-wrap:anywhere}
.info{color:var(--teal);font-size:14px;margin-top:8px}
.q{border-top:1px solid var(--line);padding:16px 0}
.q .stem{font-weight:600;margin-bottom:8px}
.opt{display:block;width:100%;text-align:start;margin:6px 0;border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:4px;padding:10px 12px;font:inherit;cursor:pointer}
.opt.right{border-color:var(--ok);color:var(--ok);font-weight:600}
.opt.wrong{border-color:var(--danger);color:var(--danger)}
.why{white-space:pre-wrap;margin-top:8px;color:var(--ink)}
.tabs{display:flex;gap:16px;margin:16px 0;border-bottom:1px solid var(--line)}
.tab{background:none;border:0;border-bottom:3px solid transparent;color:var(--muted);font:inherit;padding:8px 0;cursor:pointer}
.tab[aria-selected=true]{color:var(--ink);border-bottom-color:var(--teal);font-weight:600}
:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
@media (max-width:420px){.grid2{grid-template-columns:1fr}}
</style>
</head>
<body>
<div id="app"></div>
<script>
const SB_URL='https://qwmlhzycmnnlgldrzbgv.supabase.co';
const SB_KEY='sb_publishable_mFnL4lQQy1uzI_ZLQ8YPlg_x6rZuX8r';
const sb=supabase.createClient(SB_URL,SB_KEY);
pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const T={
en:{app:"Medical Academy",email:"Email",password:"Password (6+ characters)",signIn:"Sign in",signUp:"Create account",toUp:"New here? Create an account",toIn:"Already have an account? Sign in",signOut:"Sign out",
checkEmail:"Account created. Open the confirmation email, then sign in.",
lib:"Your library",libSub:"Upload your own books and notes. They stay private to your account.",upload:"Upload a PDF or text file",uploading:"Reading file…",
noDocs:"No files yet. Upload your first book or notes.",open:"Open",del:"Delete",noText:"No readable text found. This looks like a scanned file; scanned books are not supported yet.",
back:"Back to library",pages:"pages",from:"From page",to:"To page",tabLearn:"Learn",tabPlan:"Study plan",
explain:"Explain",quiz:"Make questions",busy:"Working…",trunc:"The selected pages were long, so only the first part was used. Choose fewer pages for full coverage.",
modes:{academic:"Academic",simple:"Simplified",arabic:"Egyptian Arabic",bilingual:"Bilingual",zero:"From zero",expert:"Expert"},
note:"AI-generated from your pages. Check it against your book and follow your instructors and clinical protocols.",
correct:"Correct",wrong:"Not quite",src:"Source: page",examDate:"Exam date",makePlan:"Build plan",
planBad:"Choose an exam date at least 2 days from today.",planTitle:"Your plan",day:"Study",rev:"Revise",planNote:"Each study day starts with a quick recall of the previous day's pages. The plan isn't saved yet.",
lang:"عربي"},
ar:{app:"الأكاديمية الطبية",email:"الإيميل",password:"كلمة السر (6 حروف أو أكتر)",signIn:"دخول",signUp:"إنشاء حساب",toUp:"جديد؟ أنشئ حساب",toIn:"عندك حساب؟ سجّل دخول",signOut:"خروج",
checkEmail:"اتعمل الحساب. افتح إيميل التأكيد وبعدين سجّل دخول.",
lib:"مكتبتك",libSub:"ارفع كتبك وملاحظاتك. بتفضل خاصة بحسابك بس.",upload:"ارفع ملف PDF أو نص",uploading:"جاري قراءة الملف…",
noDocs:"مفيش ملفات لسه. ارفع أول كتاب أو ملاحظات.",open:"افتح",del:"حذف",noText:"مفيش نص مقروء في الملف. شكله ملف متصوّر، والكتب المتصوّرة لسه مش مدعومة.",
back:"رجوع للمكتبة",pages:"صفحة",from:"من صفحة",to:"إلى صفحة",tabLearn:"تعلّم",tabPlan:"خطة المذاكرة",
explain:"اشرح",quiz:"اعمل أسئلة",busy:"جاري الشغل…",trunc:"الصفحات المختارة طويلة فاتستخدم أول جزء بس. اختار صفحات أقل علشان تتغطى كلها.",
modes:{academic:"أكاديمي",simple:"مبسّط",arabic:"مصري",bilingual:"ثنائي اللغة",zero:"من الصفر",expert:"متقدم"},
note:"شرح مولّد بالذكاء الاصطناعي من صفحاتك. راجعه على كتابك وافضل ماشي مع مدرّسينك وبروتوكولات التدريب العملي.",
correct:"صح",wrong:"مش بالظبط",src:"المصدر: صفحة",examDate:"تاريخ الامتحان",makePlan:"اعمل الخطة",
planBad:"اختار تاريخ امتحان بعد يومين على الأقل من النهارده.",planTitle:"خطتك",day:"ذاكر",rev:"راجع",planNote:"كل يوم مذاكرة بيبدأ بمراجعة سريعة لصفحات اليوم اللي قبله. الخطة لسه مش بتتحفظ.",
lang:"EN"}
};
const S={lang:'en',theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',user:null,ready:false,
view:'lib',docs:[],doc:null,pages:[],msg:'',info:'',busy:'',authMode:'in',email:'',pass:'',
from:1,to:1,mode:'academic',out:'',outNote:'',quiz:null,tab:'learn',exam:'',plan:null};
const t=k=>T[S.lang][k];

function h(tag,props,...kids){
 const e=document.createElement(tag);
 for(const[k,v]of Object.entries(props||{})){
  if(k==='class')e.className=v;
  else if(k==='value')e.value=v;
  else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
  else if(v===true)e.setAttribute(k,'');
  else if(v!==false&&v!=null)e.setAttribute(k,v);
 }
 for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(c))}
 return e;
}

/* ---------- Auth ---------- */
async function submitAuth(){
 S.msg='';S.info='';
 const email=S.email.trim(),password=S.pass;
 if(!email||password.length<6){S.msg=t('password');render();return}
 S.busy=t('busy');render();
 const r=S.authMode==='up'?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});
 S.busy='';
 if(r.error)S.msg=r.error.message;
 else if(S.authMode==='up'&&!r.data.session)S.info=t('checkEmail');
 render();
}
function authView(){
 return h('section',{},
  h('h1',{},t('app')),
  h('div',{class:'form'},
   h('label',{},t('email')),
   h('input',{type:'email',autocomplete:'email',value:S.email,oninput:e=>S.email=e.target.value}),
   h('label',{},t('password')),
   h('input',{type:'password',autocomplete:S.authMode==='up'?'new-password':'current-password',value:S.pass,oninput:e=>S.pass=e.target.value}),
   S.msg&&h('div',{class:'msg',role:'alert'},S.msg),
   S.info&&h('div',{class:'info'},S.info),
   h('div',{style:'margin-top:16px'},h('button',{class:'btn primary',disabled:!!S.busy,onclick:submitAuth},S.authMode==='up'?t('signUp'):t('signIn'))),
   h('div',{style:'margin-top:16px'},h('button',{class:'btn link',onclick:()=>{S.authMode=S.authMode==='up'?'in':'up';S.msg='';S.info='';render()}},S.authMode==='up'?t('toIn'):t('toUp')))));
}

/* ---------- Library ---------- */
async function loadDocs(){
 const{data,error}=await sb.from('documents').select('id,title,file_path,created_at').order('created_at',{ascending:false});
 if(error)S.msg=error.message;else S.docs=data||[];
 render();
}
async function upload(file){
 if(!file)return;
 S.busy=t('uploading');S.msg='';render();
 try{
  const pages=[];
  if(/\.pdf$/i.test(file.name)){
   const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
   for(let i=1;i<=pdf.numPages;i++){
    const pg=await pdf.getPage(i),c=await pg.getTextContent();
    pages.push(c.items.map(x=>x.str).join(' ').replace(/\s+/g,' ').replace(/\u0000/g,'').trim());
    if(i%10===0){S.busy=t('uploading')+' '+i+'/'+pdf.numPages;render()}
   }
  }else{
   const txt=(await file.text()).replace(/\u0000/g,'');
   for(let i=0;i<txt.length;i+=3000)pages.push(txt.slice(i,i+3000));
  }
  if(!pages.some(p=>p.length>20))throw new Error(t('noText'));
  const{data:doc,error}=await sb.from('documents').insert({title:file.name.replace(/\.[^.]+$/,'')}).select().single();
  if(error)throw error;
  const rows=pages.map((c,i)=>({document_id:doc.id,page_number:i+1,content:c||' '}));
  for(let i=0;i<rows.length;i+=50){
   const{error:e2}=await sb.from('document_pages').insert(rows.slice(i,i+50));
   if(e2)throw e2;
  }
  const path=S.user.id+'/'+doc.id+'-'+file.name.replace(/[^\w.-]/g,'_');
  const up=await sb.storage.from('books').upload(path,file);
  if(!up.error)await sb.from('documents').update({file_path:path}).eq('id',doc.id);
  await loadDocs();
 }catch(e){S.msg=e.message||String(e)}
 S.busy='';render();
}
async function removeDoc(d){
 if(d.file_path)await sb.storage.from('books').remove([d.file_path]);
 const{error}=await sb.from('documents').delete().eq('id',d.id);
 if(error)S.msg=error.message;
 await loadDocs();
}
function libView(){
 return h('section',{},
  h('h1',{},t('lib')),h('p',{class:'sub'},t('libSub')),
  h('label',{},t('upload')),
  h('input',{type:'file',accept:'.pdf,.txt,application/pdf,text/plain',disabled:!!S.busy,onchange:e=>upload(e.target.files[0])}),
  S.busy&&h('div',{class:'info'},S.busy),
  S.msg&&h('div',{class:'msg',role:'alert'},S.msg),
  h('div',{style:'margin-top:16px'},
   S.docs.length?S.docs.map(d=>h('div',{class:'row'},
    h('div',{class:'main'},h('div',{class:'name'},d.title),h('div',{class:'meta'},new Date(d.created_at).toLocaleDateString(S.lang==='ar'?'ar-EG':'en-GB'))),
    h('button',{class:'btn primary',onclick:()=>openDoc(d)},t('open')),
    h('button',{class:'btn danger',onclick:()=>removeDoc(d)},t('del'))
   )):h('p',{class:'sub'},t('noDocs'))));
}

/* ---------- Document workspace ---------- */
async function openDoc(d){
 S.doc=d;S.view='doc';S.pages=[];S.out='';S.quiz=null;S.plan=null;S.msg='';S.tab='learn';S.busy=t('busy');render();
 const{data,error}=await sb.from('document_pages').select('page_number,content').eq('document_id',d.id).order('page_number').range(0,1999);
 S.busy='';
 if(error)S.msg=error.message;else S.pages=data||[];
 S.from=1;S.to=Math.min(5,S.pages.length)||1;render();
}
function selectedText(){
 const a=Math.max(1,Math.min(S.from,S.to)),b=Math.max(S.from,S.to);
 let txt=S.pages.filter(p=>p.page_number>=a&&p.page_number<=b).map(p=>`[Page ${p.page_number}]\n${p.content}`).join('\n\n');
 S.outNote='';
 if(txt.length>20000){txt=txt.slice(0,20000);S.outNote=t('trunc')}
 return txt;
}
async function callAI(task){
 if(S.busy)return;
 const text=selectedText();
 S.busy=t('busy');S.msg='';S.out='';S.quiz=null;render();
 try{
  const{data}=await sb.auth.getSession();
  const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(data.session?data.session.access_token:'')},
   body:JSON.stringify({task,mode:S.mode,text,lang:S.lang})});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.error||('Error '+r.status));
  if(task==='quiz'){
   const arr=JSON.parse(d.text.replace(/```json|```/g,'').trim());
   if(!Array.isArray(arr)||!arr.length)throw new Error('Bad question format. Try again.');
   S.quiz=arr.map(q=>({...q,picked:null}));
  }else S.out=d.text;
 }catch(e){S.msg=e.message||String(e)}
 S.busy='';render();
}
function quizView(){
 return h('div',{style:'margin-top:20px'},S.quiz.map((q,qi)=>h('div',{class:'q'},
  h('div',{class:'stem',dir:'auto'},(qi+1)+'. '+q.q),
  q.options.map((o,oi)=>{
   let cls='opt';
   if(q.picked!==null){if(oi===q.answer)cls+=' right';else if(oi===q.picked)cls+=' wrong'}
   return h('button',{class:cls,dir:'auto',disabled:q.picked!==null,onclick:()=>{q.picked=oi;render()}},o);
  }),
  q.picked!==null&&h('div',{},
   h('div',{class:'why',dir:'auto'},(q.picked===q.answer?t('correct'):t('wrong'))+'. '+q.why),
   q.page&&h('div',{class:'meta'},t('src')+' '+q.page)))));
}
function makePlan(){
 const a=Math.max(1,Math.min(S.from,S.to)),b=Math.max(S.from,S.to),total=b-a+1;
 const today=new Date();today.setHours(0,0,0,0);
 const exam=new Date(S.exam+'T00:00:00');
 const days=Math.round((exam-today)/86400000);
 if(!S.exam||!(days>=2)){S.plan=null;S.msg=t('planBad');render();return}
 S.msg='';
 const revDays=Math.max(1,Math.round(days*0.25)),learn=Math.max(1,days-revDays);
 const per=Math.ceil(total/learn),rows=[];
 let p=a;
 for(let d=0;d<learn&&p<=b;d++){const x=p,y=Math.min(b,p+per-1);rows.push({off:d,kind:'day',x,y,prev:d>0?rows[rows.length-1]:null});p=y+1}
 const blocks=Math.ceil(total/revDays);
 for(let r=0;r<revDays;r++){const x=a+r*blocks,y=Math.min(b,x+blocks-1);if(x<=b)rows.push({off:learn+r,kind:'rev',x,y})}
 S.plan=rows;render();
}
function planView(){
 const fmt=off=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+off);return d.toLocaleDateString(S.lang==='ar'?'ar-EG':'en-GB',{weekday:'short',day:'numeric',month:'short'})};
 return h('div',{},
  h('label',{},t('examDate')),
  h('input',{type:'date',value:S.exam,onchange:e=>S.exam=e.target.value}),
  h('div',{style:'margin-top:12px'},h('button',{class:'btn primary',onclick:makePlan},t('makePlan'))),
  S.plan&&h('div',{style:'margin-top:16px'},
   h('h2',{},t('planTitle')),
   S.plan.map(r=>h('div',{class:'row'},
    h('div',{class:'main'},
     h('div',{class:'name'},fmt(r.off)),
     h('div',{class:'meta'},(r.kind==='day'?t('day'):t('rev'))+': '+t('pages')+' '+r.x+(r.y>r.x?'–'+r.y:'')+(r.prev?'  (+ '+t('rev')+' '+r.prev.x+(r.prev.y>r.prev.x?'–'+r.prev.y:'')+')':'')))
   )),
   h('p',{class:'note'},t('planNote'))));
}
function docView(){
 const n=S.pages.length;
 return h('section',{},
  h('button',{class:'btn link',onclick:()=>{S.view='lib';S.msg='';render()}},'← '+t('back')),
  h('h1',{style:'margin-top:12px'},S.doc.title),
  h('p',{class:'sub'},n+' '+t('pages')),
  h('div',{class:'grid2'},
   h('div',{},h('label',{},t('from')),h('input',{type:'number',min:1,max:n,value:S.from,oninput:e=>S.from=+e.target.value||1})),
   h('div',{},h('label',{},t('to')),h('input',{type:'number',min:1,max:n,value:S.to,oninput:e=>S.to=+e.target.value||1}))),
  h('div',{class:'tabs',role:'tablist'},
   ['learn','plan'].map(k=>h('button',{class:'tab',role:'tab','aria-selected':String(S.tab===k),onclick:()=>{S.tab=k;S.msg='';render()}},k==='learn'?t('tabLearn'):t('tabPlan')))),
  S.tab==='plan'?planView():h('div',{},
   h('div',{class:'chips',role:'group'},Object.entries(T[S.lang].modes).map(([k,v])=>h('button',{class:'chip','aria-pressed':String(S.mode===k),onclick:()=>{S.mode=k;render()}},v))),
   h('div',{style:'margin-top:12px;display:flex;gap:8px;flex-wrap:wrap'},
    h('button',{class:'btn primary',disabled:!!S.busy||!n,onclick:()=>callAI('explain')},t('explain')),
    h('button',{class:'btn',disabled:!!S.busy||!n,onclick:()=>callAI('quiz')},t('quiz'))),
   S.busy&&h('div',{class:'info'},S.busy),
   S.outNote&&h('div',{class:'note'},S.outNote),
   S.out&&h('div',{class:'out',dir:'auto'},S.out),
   S.quiz&&quizView(),
   (S.out||S.quiz)&&h('p',{class:'note'},t('note'))),
  S.msg&&h('div',{class:'msg',role:'alert'},S.msg));
}

/* ---------- Shell ---------- */
function render(){
 const d=document.documentElement;
 d.lang=S.lang;d.dir=S.lang==='ar'?'rtl':'ltr';d.dataset.theme=S.theme;
 const body=!S.ready?h('p',{class:'sub'},t('busy')):!S.user?authView():(S.view==='doc'&&S.doc?docView():libView());
 document.getElementById('app').replaceChildren(
  h('header',{class:'top'},h('strong',{},t('app')),
   h('div',{class:'tools'},
    h('button',{onclick:()=>{S.lang=S.lang==='en'?'ar':'en';render()}},t('lang')),
    h('button',{'aria-label':'Theme',onclick:()=>{S.theme=S.theme==='dark'?'light':'dark';render()}},S.theme==='dark'?'Light':'Dark'),
    S.user&&h('button',{onclick:()=>sb.auth.signOut()},t('signOut')))),
  h('main',{},body));
}
sb.auth.onAuthStateChange((_e,session)=>{
 const u=session?session.user:null;
 if((u&&u.id)===(S.user&&S.user.id)&&S.ready)return;
 S.user=u;S.ready=true;S.view='lib';S.doc=null;S.msg='';
 if(u)loadDocs();else{S.docs=[];render()}
});
render();
</script>
</body>
</html>
