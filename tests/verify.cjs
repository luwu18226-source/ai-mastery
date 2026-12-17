const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('dist/index.html','utf8');
const bank=JSON.parse(html.match(/<script id="bank" type="application\/json">(.*?)<\/script>/s)[1]);
const migration=JSON.parse(html.match(/<script id="migration" type="application\/json">(.*?)<\/script>/s)[1]);
const code=html.match(/<script>\n(.*?)<\/script>/s)[1];
function setup(storage={}){const els={},events={};const el=id=>els[id]??={innerHTML:'',value:'',textContent:id==='bank'?JSON.stringify(bank):id==='migration'?JSON.stringify(migration):'',hidden:true,focus(){},setSelectionRange(){}};const ctx={document:{getElementById:el,addEventListener:(n,f)=>events[n]=f,createElement:()=>({click(){}})},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},window:{scrollTo(){},addEventListener(){}},setTimeout(){},confirm:()=>true,Blob,URL,console};vm.createContext(ctx);vm.runInContext(code,ctx);return {run:s=>vm.runInContext(s,ctx),els,events,storage};}
const {run,els,events,storage}=setup();
assert.equal(bank.length,266);assert.equal(new Set(bank.map(q=>q.id)).size,266);
for(const [t,n]of Object.entries({blank:40,tf:39,mc:44,match:44,note:35,short:15,full:49}))assert.equal(bank.filter(q=>q.type===t).length,n);
for(const q of bank){assert(q.text&&q.answer&&q.explanation&&q.source==='AI Updated Important Questions(2).docx');if(q.type==='note')assert(q.answer.split(/\s+/).length>=50&&q.answer.split(/\s+/).length<=80);if(!['note','short'].includes(q.type))assert(q.accepted.includes(q.answer));if(['mc','tf','blank','match'].includes(q.type))for(const a of q.accepted)assert(q.options.includes(a));}
assert.equal(bank.filter(q=>q.type==='full').reduce((n,q)=>n+q.source_numbers.length,0),51);
assert.deepEqual(bank.find(q=>q.id==='full-CPU').source_numbers,[18,37]);assert.deepEqual(bank.find(q=>q.id==='full-API').source_numbers,[17,46]);
assert.equal(bank.find(q=>q.id==='mc-61').number,45);assert.equal(bank.find(q=>q.id==='match-54').number,44);
assert.equal(bank.find(q=>q.id==='match-20').answer[0],'T');
// All three rounds include everything once, and subjective writing cannot auto-pass.
for(const r of [1,2,3]){run(`begin('round',${r})`);assert.equal(run('state.session.queue.length'),266);assert.equal(run('new Set(state.session.queue).size'),266);assert.throws(()=>run('grade(BYID["note-1"],"anything")'));run('for(const q of QUESTIONS)grade(q,q.answer,written(q)?true:null);save()');assert.equal(run(`stats(${r}).done`),266);assert.equal(run(`stats(${r}).auto`),216);assert.equal(run(`stats(${r}).right`),216);assert.equal(run(`stats(${r}).self`),50);}
assert.equal(run('[1,2,3].map(stats).reduce((n,s)=>n+s.done,0)'),798);
run('begin("shuffle");grade(current(),"wrong",written(current())?false:null)');assert.equal(run('stats(1).done'),266);assert.equal(run('Object.keys(state.mistakes).length'),1);run('begin("mistakes");grade(current(),current().answer,written(current())?true:null)');assert.equal(run('Object.keys(state.mistakes).length'),0);
// Full form normalization, writing compare/assess workflow, delayed exam review.
assert(run('isCorrect(BYID["full-GPT"],"generative pre trained transformer")'));
run('state=fresh();page="dashboard";begin("shuffle",1,"note");document.getElementById("answer-text").value="My written response";submitAnswer()');assert(run('revealed()'));assert.equal(run('Object.keys(state.session.results).length'),0);assert(els.app.innerHTML.includes('Self-assessment checklist'));
const click=attrs=>events.click({target:{closest:()=>({dataset:attrs,hasAttribute:k=>Object.keys(attrs).some(x=>'data-'+x.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())===k)})}});
click({self:'false'});assert.equal(run('Object.keys(state.mistakes).length'),1);assert.equal(run('result().method'),'self');assert.equal(run('result().answer'),'My written response');
run('state=fresh();page="dashboard";begin("round",3);state.session.queue=["tf-1","note-1"];state.session.index=0;choice="False";setDraft(current(),choice);submitAnswer()');assert.equal(run('stats(3).done'),0);assert(!els.app.innerHTML.includes('Model answer:</b>'));run('document.getElementById("answer-text").value="A saved written answer";submitAnswer();reviewExam()');assert.equal(run('stats(3).done'),1);assert(run('revealed()'));assert.equal(run('stats(3).self'),0);click({self:'true'});assert.equal(run('stats(3).done'),2);assert.equal(run('stats(3).auto'),1);assert.equal(run('stats(3).self'),1);
run('save();state=valid(JSON.parse(localStorage.getItem(KEY)))');assert.equal(run('stats(3).done'),2);
// Malformed imports cannot replace valid data.
assert.throws(()=>run('valid({version:2,records:{"1:retired":{answer:"x",correct:true}},drafts:{},mistakes:{},notes:{},revealed:{}})'));
// Legacy identities survive renumbering; retired records are excluded; old labels remap.
const legacy={version:1,records:{'1:mc-61':{answer:'c) To adjust weights in a neural network',correct:true},'1:match-35':{answer:'OO. Data organized in rows and columns (e.g., spreadsheet)',correct:true},'1:mc-30':{answer:'c) Turing Test',correct:true}},drafts:{'3:match-35':'OO. Data organized in rows and columns (e.g., spreadsheet)'},mistakes:{'match-35':{answer:'OO. Data organized in rows and columns (e.g., spreadsheet)'},'mc-30':{answer:'x'}},notes:{'mc-61':'Keep this note','mc-30':'Retired'},session:null};
const oldText=JSON.stringify(legacy),m=setup({'ai-mastery-303-v1':oldText});assert.equal(m.run('stats(1).done'),2);assert.equal(m.run('state.records["1:match-35"].answer.slice(0,2)'),'GG');assert.equal(m.run('state.drafts["3:match-35"].slice(0,2)'),'GG');assert.equal(m.run('state.notes["mc-61"]'),'Keep this note');assert.equal(m.storage['ai-mastery-303-v1'],oldText);assert.equal(m.run('state.migration.retired'),1);assert.equal(m.run('current()'),null);
for(const p of ['dashboard','study','mistakes','library','sources','settings']){run(`page='${p}';render()`);assert(els.app.innerHTML.length>100);}
assert(!/<(?:link|script)[^>]+(?:src|href)=/i.test(html));assert(!/[\u4e00-\u9fff]/.test(html));console.log('Passed: 266 items; all 798 round reviews; 50–80-word models; writing assessment; delayed grading; objective accuracy isolation; mistakes; full forms; persistence; legacy migration and relabeling; backup validation; all views; English-only offline bundle.');
