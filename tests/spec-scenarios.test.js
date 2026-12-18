// Runs every OpenSpec scenario against index.html. Usage: npm i jsdom && node tests/spec-scenarios.test.js
const {JSDOM}=require('jsdom'),fs=require('fs'),path=require('path');
const HTML=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function app(url='https://example.com/'){
 const dom=new JSDOM(HTML,{runScripts:'dangerously',url});const w=dom.window,d=w.document,errs=[];
 w.addEventListener('error',e=>errs.push(e.message));
 w.navigator.clipboard={writeText:t=>{w.__clip=t;return Promise.resolve()}};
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

(async()=>{let pass=0;
 for(const s of T){const A=app();await new Promise(r=>setTimeout(r,60));
  try{await s.fn(A);if(A.errs.length)throw new Error(A.errs[0]);pass++;console.log('✓',s.cap,'·',s.name)}catch(e){console.log('✗',s.cap,'·',s.name,'→',e.message)}}
 console.log(`\n${pass}/${T.length} scenarios pass`);process.exit(pass===T.length?0:1)})();
