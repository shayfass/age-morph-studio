// Runs every OpenSpec scenario against index.html. Usage: npm i jsdom && node tests/spec-scenarios.test.js
const {JSDOM}=require('jsdom'),fs=require('fs'),path=require('path');
const HTML=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function app(url='https://example.com/'){
 const dom=new JSDOM(HTML,{runScripts:'dangerously',url});const w=dom.window,d=w.document,errs=[];
 w.addEventListener('error',e=>errs.push(e.message));
 w.Element.prototype.scrollIntoView=()=>{};w.navigator.clipboard={writeText:t=>{w.__clip=t;return Promise.resolve()}};
 const $=id=>d.getElementById(id);
 const set=(id,v)=>{const e=$(id);if(e.type==='checkbox')e.checked=v;else e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))};
 const tab=t=>d.querySelector(`[data-t=${t}]`).click();
 const pres=()=>[...d.querySelectorAll('#out pre')].map(p=>p.textContent);
 const ages=a=>{let b;while(b=d.querySelector('[data-a][aria-pressed=true]'))b.click();a.forEach(x=>{const b=d.querySelector(`[data-a="${x}"]`);if(b)b.click();else{$('customAge').value=x;$('addAge').click()}})};
 return {w,d,$,set,tab,pres,ages,errs};
}
const T=[];const t=(cap,name,fn)=>T.push({cap,name,fn});
const ok=(c,m)=>{if(!c)throw new Error(m)};

t('prompt-builder','Fill gaps',A=>{A.ages([25,80]);A.$('fillGaps').click();const s=[...A.d.querySelectorAll('[data-a][aria-pressed=true]')].map(b=>+b.dataset.a).sort((a,b)=>a-b);ok(s.every((a,i)=>!i||a-s[i-1]<=20),s)});
t('prompt-builder','Era clothing',A=>{A.set('birth','1990');A.tab('frames');ok(A.pres().some(p=>/1990s \(year 1991\)/.test(p)),'no decade')});
t('prompt-builder','Flow audio',A=>{A.set('tool','flow');A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/Audio:/.test(p)),'no audio')});
t('prompt-builder','Album mode',A=>{A.set('real',true);A.tab('frames');ok(A.pres().some(p=>/^Restore and prepare/.test(p)),'no restore')});
t('prompt-builder','Couple keyframe',A=>{A.set('subj','couple');A.ages([1,25,50]);A.tab('frames');const p=A.pres().find(x=>/two 50-year-old/.test(x));ok(p&&/photo 1 = left person/.test(p),'no couple')});
t('prompt-builder','Build-up',A=>{A.set('pace','build');A.ages([1,6,14,18,25]);A.tab('frames');const s=A.pres().map(p=>p.match(/Duration about (\d+)/)).filter(Boolean).map(m=>+m[1]);ok(s.at(-1)>s[0],s)});
t('face-fidelity','Maximum fidelity',A=>{A.set('ref',true);A.set('fid','max');A.tab('frames');ok(A.pres().filter(p=>/^photo|gradually/.test(p)).every(p=>/FACE LOCK/.test(p)),'no lock');A.tab('neg');ok(/beautified face/.test(A.pres()[0]),'neg')});
t('face-fidelity','Matching age',A=>{A.set('ref',true);A.set('refAge','30');A.ages([1,10,30]);A.tab('frames');ok(A.pres().some(p=>/30-year-old/.test(p)&&/exactly as it appears/.test(p)),'no exact')});
t('guided-generation','Save template',A=>{A.set('hair','red');A.$('tplName').value='T1';A.$('saveTpl').click();A.set('hair','blue');const c=[...A.d.querySelectorAll('[data-m]')].find(b=>b.textContent==='T1');ok(c,'no chip');c.click();ok(A.$('hair').value==='red','not restored')});
t('guided-generation','Length fit',A=>{A.tab('gen');A.$('genGo').click();const tot=+A.d.querySelector('#out').textContent.match(/סה״כ כ-(\d+)/)[1];ok(Math.abs(tot-30)<=6,tot)});
t('guided-generation','Add scene',A=>{A.tab('lib');A.d.querySelector('[data-x=door]').click();A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/Special elements:.*doorway/.test(p)),'no scene')});
t('quality-scoring','Large gap',A=>{A.ages([1,40]);ok(/השלם פערים/.test(A.$('tips').textContent),'no warning')});
t('quality-scoring','Missing identity marks',A=>{A.set('ref',false);A.tab('frames');ok(/סימנים מזהים/.test(A.d.querySelector('.lv').textContent),'no tip')});
t('production-planning','More variations',A=>{A.tab('cost');const c1=A.d.querySelector('.cv').textContent;A.set('vars','2');A.tab('cost');const c2=A.d.querySelector('.cv').textContent;const n=s=>parseFloat(s.slice(1));ok(Math.abs(n(c2)-2*n(c1))<0.02,c1+' '+c2)});
t('production-planning','Captions',A=>{A.set('caps',true);A.set('birth','1990');A.tab('edit');ok(/גיל \d+ · 19|20\d\d/.test(A.d.querySelector('table').textContent),'no caption')});
t('production-planning','Copy project',async A=>{A.$('copyProj').click();await new Promise(r=>setTimeout(r,20));const c=A.w.__clip||'';ok(/== מעבר/.test(c)&&/== פרומפט שלילי/.test(c)&&/== מוזיקה/.test(c)&&/== פוסט/.test(c),'incomplete')});
t('production-planning','Tick a clip',A=>{A.tab('track');const cb=A.d.querySelector('[data-d^="t-"]');cb.checked=true;cb.dispatchEvent(new A.w.Event('change',{bubbles:true}));const B=app();B.w.localStorage.setItem('ageStudio',A.w.localStorage.getItem('ageStudio'));ok(JSON.parse(A.w.localStorage.getItem('ageStudio')).done.includes(cb.dataset.d),'not saved')});
t('production-planning','Slow start',A=>{A.set('pace','slow');A.tab('edit');const f=[...A.d.querySelectorAll('.tl div:not(.x)')].map(x=>parseFloat(x.style.flex));ok(f[0]>f[1],f)});
t('project-sharing','Export',async A=>{A.$('exp').click();await new Promise(r=>setTimeout(r,20));const o=JSON.parse(A.w.__clip);ok(o.ages&&o.style&&o.tool&&'fid' in o,'missing keys')});
t('project-sharing','Invalid text',A=>{A.set('hair','red');A.$('impTxt').value='nope';A.$('imp').click();ok(/לא נראה/.test(A.$('impMsg').textContent)&&A.$('hair').value==='red','changed')});
t('site-hosting','Artifact',A=>{let called=false;const B=app('https://claude.ai/x');ok(!/github/.test(B.w.location.hostname),'host');ok(/endsWith\('github\.io'\)/.test(HTML),'no guard')});
t('site-hosting','Offline reopen',()=>{const sw=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');ok(/caches\.match/.test(sw)&&/index\.html/.test(sw),'no offline')});
t('site-hosting','Share link',()=>{ok(/og:title/.test(HTML)&&/og:description/.test(HTML)&&/theme-color/.test(HTML)&&fs.existsSync(path.join(__dirname,'..','manifest.webmanifest')),'meta')});

t('prompt-builder','Join instruction',A=>{for(const tool of Object.keys({flow:1,kling:1,hailuo:1,dreamina:1,runway:1,sora:1,generic:1})){A.set('tool',tool);A.tab('frames');const T=A.pres().filter(p=>/gradually grows/.test(p));ok(T.length&&T.every(p=>/Hold still for the first and last/.test(p)&&/one continuous shot/.test(p)),tool)}});
t('prompt-builder','Kling with 7 seconds',A=>{A.set('tool','kling');A.set('sec','7');A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/Generate a 10-second clip/.test(p)),'len');A.tab('edit');ok(/מייצרים 10 שנ׳ ← האצה ל-143%/.test(A.d.querySelector('table').textContent),'retime')});
t('prompt-builder','Sora',A=>{A.set('tool','sora');A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/Start frame = the age \d+ keyframe/.test(p)&&/final frame/.test(p)),'sora')});
t('prompt-builder','Video addition',A=>{A.set('customVid','warm smile at the end');A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/warm smile at the end$/.test(p)),'trans');A.tab('single');ok(/warm smile at the end$/.test(A.pres()[0]),'single')});
t('guided-generation','Create and use',A=>{A.tab('lib');A.$('scName').value="Grandma's kitchen";A.$('scText').value='Same kitchen table at every age.';A.$('scSave').click();A.tab('frames');ok(A.pres().filter(p=>/gradually grows/.test(p)).every(p=>/Special elements:.*Same kitchen table/.test(p)),'scene');ok(JSON.parse(A.w.localStorage.getItem('ageStudio')).myScenes.length===1,'persist')});
t('quality-scoring','Trim needed',A=>{A.set('tool','kling');A.set('sec','6');A.tab('frames');ok(/הכלי מייצר 10 שנ׳ ותכננת 6/.test(A.d.querySelectorAll('.lv')[A.d.querySelectorAll('.lv').length-1].textContent),'no tip')});
t('smoothness-audit','All tools × pacing: seams, lengths, identical keyframe setup',A=>{
 for(const tool of ['flow','kling','hailuo','dreamina','runway','sora','generic'])for(const pace of ['even','slow','build']){A.set('tool',tool);A.set('pace',pace);A.ages([1,6,14,18,25]);A.tab('frames');
  const P=A.pres(),T=P.filter(p=>/gradually grows/.test(p)),K=P.filter(p=>/^photo|^[a-z].* of a /.test(p)&&!/gradually/.test(p));
  ok(T.length===4,tool+pace+' count');
  T.forEach(p=>{ok(/Hold still/.test(p)&&/FACE LOCK|reference/.test(p)&&/kept consistent/.test(p),tool+' seam/id/bg');const g=p.match(/Generate a (\d+)-second/);const L={flow:[4,6,8],kling:[5,10],hailuo:[6,10],dreamina:[5,10],runway:[5,10],sora:[4,8,12]}[tool];if(L)ok(g?L.includes(+g[1]):L.includes(+p.match(/Duration about (\d+)/)[1]),tool+pace+' len')});
  const key=k=>k.split('\n').filter(l=>/^(Background|Expression|Keep)/.test(l)).map(l=>l.replace(/Color: [^.]+\./,'')).join('|');ok(new Set(K.map(key)).size===1,tool+' keyframes differ')}});

t('quality-scoring','Points add up',A=>{A.tab('frames');for(const lv of A.d.querySelectorAll('.lv')){const r=[...lv.querySelectorAll('.pp')].map(x=>x.textContent.match(/(\d+)\/(\d+)/));const max=r.reduce((s,m)=>s+ +m[2],0),got=r.reduce((s,m)=>s+ +m[1],0);ok(max===100,'max '+max);ok(lv.querySelector('summary').textContent.includes(got+'/100'),'sum')}});
t('quality-scoring','Fix button',A=>{A.set('birth','');A.tab('frames');const b=A.d.querySelector('.lv [data-go=birth]');ok(b,'no fix btn');b.click();ok(A.$('birth').closest('label').classList.contains('flash'),'no highlight');A.set('ref',false);const r=A.d.querySelector('#tips [data-go=ref]');r.click();return new Promise(res=>setTimeout(()=>{ok(A.$('ref').checked,'ref not checked');res()},450))});
t('quality-scoring','Gap fix',A=>{A.ages([1,40]);A.d.querySelector('#tips [data-go=fillGaps]').click();ok(A.d.querySelectorAll('[data-a][aria-pressed=true]').length>2,'not filled')});

function img(w,h,f){const d=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,[r,g,b]=f(x,y);d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255}return d}
const SHARP=(x,y)=>{const v=((x>>2)+(y>>2))%2?200:60;return [v,v*0.8,v*0.6]}, SHARPBW=(x,y)=>{const v=((x>>2)+(y>>2))%2?200:60;return [v,v,v]};
function addPhoto(A,name,fn,age,W=1200,H=1600){const T=A.w.ageStudioTest;const p={id:'t'+name,name,url:'',w:W,h:H,age,m:T.analyzePixels(img(96,128,fn),96,128)};T.PH.push(p);return p}
t('photo-check','Blurry dark photo',A=>{const T=A.w.ageStudioTest;const p=addPhoto(A,'dark',()=>[35,35,35],'');const C=T.photoChecks(p);const f=n=>C.find(c=>c.name.startsWith(n));ok(!f('חדות').ok&&!f('חשיפה').ok,'checks');ok(T.pts(C)<70,'score '+T.pts(C));ok(f('חדות').fix&&f('חשיפה').fix,'fixes')});
t('photo-check','Sharp good photo',A=>{const T=A.w.ageStudioTest;const p=addPhoto(A,'good',SHARP,'');ok(T.pts(T.photoChecks(p))===100,T.photoChecks(p).filter(c=>!c.ok).map(c=>c.name))});
t('photo-check','Assign age',A=>{const p=addPhoto(A,'a',SHARP,'');A.tab('photos');const s=A.d.querySelector(`[data-pa="${p.id}"]`);s.value='6';s.dispatchEvent(new A.w.Event('change',{bubbles:true}));ok(!A.w.ageStudioTest.setReport().missing.includes(6),'6 still missing')});
t('photo-check','Mixed color and black-and-white',A=>{addPhoto(A,'c',SHARP,'1');addPhoto(A,'b',SHARPBW,'6');A.tab('photos');ok(/משחור-לבן לצבע/.test(A.d.querySelector('.verdict').textContent),'no grade tip')});
t('photo-check','Missing ages',A=>{addPhoto(A,'c',SHARP,'1');addPhoto(A,'d',SHARP,'6');A.tab('photos');ok(/אין תמונה לגילאים: 14, 25/.test(A.d.querySelector('.verdict').textContent),'no missing list')});
t('photo-check','Unavailable',A=>{addPhoto(A,'c',SHARP,'');A.tab('photos');ok(!A.$('aiGo')&&/זמינה כשפותחים את הכלי ב-Claude/.test(A.$('out').textContent),'ai shown');ok(A.d.querySelector('.ph .frs'),'local missing')});
t('photo-check','Use as reference',A=>{A.set('ref',false);addPhoto(A,'r',SHARP,'ref');A.tab('photos');A.$('phRef').click();ok(A.$('ref').checked&&A.$('fid').value==='max','not applied')});
t('photo-check','Album mode and ages',A=>{addPhoto(A,'c',SHARP,'1');addPhoto(A,'d',SHARP,'40');A.tab('photos');A.$('phAlbum').click();ok(A.$('real').checked,'album');A.tab('photos');A.$('phAges').click();ok(A.d.querySelector('[data-a="40"][aria-pressed=true]'),'age 40 not added')});

(async()=>{let pass=0;
 for(const s of T){const A=app();await new Promise(r=>setTimeout(r,60));
  try{await s.fn(A);if(A.errs.length)throw new Error(A.errs[0]);pass++;console.log('✓',s.cap,'·',s.name)}catch(e){console.log('✗',s.cap,'·',s.name,'→',e.message)}}
 console.log(`\n${pass}/${T.length} scenarios pass`);process.exit(pass===T.length?0:1)})();
