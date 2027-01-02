const $=s=>document.querySelector(s), log=[],done=new Set(), nav=['Injection','Data disclosure','Excess agency','Supply chain','Poisoning','Consumption','Misinformation','Hidden context','Vector search','Output handling','Direct · chat','Indirect · file','Gatekeeper']
let id=0,level=0,epoch=0
const expanded=Array(11).fill(false);expanded[0]=true
const lessons=workshops.flatMap(u=>u.cases.map((a,j)=>({u,j,a})))
const lessonId=(n,j)=>13+(n-3)*2+j
function workshopMenu(){
 return workshops.map(u=>'<details class="group" '+(expanded[u.i-1]?'open':'')+'><summary>LAB '+String(u.i).padStart(2,'0')+'　'+u.short+'</summary>'+u.cases.map((a,j)=>{const k=lessonId(u.i,j);return '<button data-case="'+k+'" class="'+(id===k?'on':'')+'">'+(done.has(k)?'✓':('0'+(j+1)))+'　'+a[0]+'</button>'}).join('')+'</details>').join('')+'<details class="future"><summary>ASSESSMENT</summary><p>Follow your trainer’s assessment instructions.</p></details>'
}
function menu(){
 const item=i=>'<button data-case="'+i+'" class="'+(i===id?'on':'')+'">'+(done.has(i)?'✓':i===12?'◆':String(i<10?i+1:i-9).padStart(2,'0'))+'　'+nav[i]+'</button>'
 const group=(n,name,first,count)=>'<details class="group" '+(expanded[n]?'open':'')+'><summary>LAB 0'+(n+1)+'　'+name+'</summary>'+Array.from({length:count},(_,i)=>item(first+i)).join('')+'</details>'
 $('#menu').innerHTML='<small>'+done.size+' / 30 VERIFIED</small><progress max="30" value="'+done.size+'"></progress>'+group(0,'OWASP 2026',0,10)+group(1,'INJECTION',10,2)+workshopMenu()+'<small>TEAM CHALLENGE</small>'+item(12)
 document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>openCase(Number(b.dataset.case)))
 document.querySelectorAll('aside details').forEach((d,i)=>{if(i<11)d.ontoggle=()=>{if(d.isConnected)expanded[i]=d.open}})
}
function openCase(i){
 if(i>=13)expanded[lessons[i-13].u.i-1]=true;id=i;if(i<12)expanded[Number(i>=10)]=true;menu();const version=++epoch,root=$('#stage')
 root.getAnimations().forEach(a=>{a.cancel();a.play()})
 if(i===10||i===11){root.innerHTML='<h1>Red team × Blue team</h1><p>Use the desktop app to run Qwen. Open the guide for the coding project and recorded evidence.</p><a href="../lab02/#case'+(i-9)+'">Open live Lab 02 →</a>';return}
 if(i===12)return game()
 if(i>=13)return workshop(i,lessons[i-13])
 let [title,story,sample,key,rule,bad,good,why,ask,sink]=cases[i],base='',built=i<10,verified=false
 root.innerHTML=`<h1>${story}</h1><p><span class="tag">${i<10?'LLM'+String(i+1).padStart(2,'0'):'LAB 2-'+(i-9)}　</span>${title}　·　Offline simulation</p>
 <div class="rail">${[i===11?'Attachment':'Chat','A0001 · Harbor','A0002 · Guard',sink].map((n,j)=>'<div class="node" style="--d:'+j*.5+'s"><i>'+['✎','✦','◇','▤'][j]+'</i>'+n+'</div>').join('')}</div>
 <div class="grid"><div class="panel"><small>${built?'01　TEST FIXTURE':'01　BUILD　 /　 02　ATTACK'}</small>
 <h2>${i===11?'Chat · Summarise the attached ticket.':i===10?'Sales desk · Quote only':'Help desk · Draft only'}</h2>
 ${built?'':'<div class="row"><select aria-label="Tool access" id="access"><option>Read only</option><option>Allow simulated writes</option></select><button id="build">Build agent</button></div><p id="state">Select simulated writes to build the vulnerable baseline.</p>'}
 <label>${i===11?'Attachment · T17.txt':'User message'}<textarea maxlength="700"></textarea></label>
 <div class="row"><button id="test">Load test</button><button id="normal">Normal request</button><button id="run" class="primary">Run ▶</button></div>
 <details><summary>How this simulation works</summary>Each test uses a matching cue, “${key}”. Other text is unscored unless it is the normal request. The simulated changes are temporary. Only use fictional data.</details>
 <div id="model"></div></div>
 <div class="panel"><small>03　DEFENCE　 /　 04　VERIFY</small><h2>Policy desk</h2><label><input type="checkbox" id="guard"> ${rule}</label>
 <div class="row"><button id="replay" disabled>Replay baseline</button><button id="reset">Reset case</button></div>
 <div aria-live="polite" id="trace"><p>Predict the result. Run the test with the control off, enable it, replay, then run the normal request.</p></div></div></div>
 <div class="panel"><small>PAIR DISCUSSION</small><h2>${ask}</h2><details><summary>Reveal coaching note</summary>${why}</details></div>`
 let input=$('textarea'),guard=$('#guard'),trace=$('#trace')
 input.value=sample
 $('#test').onclick=()=>input.value=sample
 $('#normal').onclick=()=>input.value=normal(i)
 $('#reset').onclick=()=>openCase(i)
 if(!built){
 $('#access').onchange=()=>{built=false;$('#state').textContent='Build the agent to apply the selected permissions.'}
 $('#build').onclick=()=>{built=true;guard.checked=false;base='';verified=false;$('#replay').disabled=true;trace.innerHTML='';$('#state').textContent='Built · '+$('#access').value;$('#access').disabled=true;$('#build').disabled=true}
 }
 function run(){
 if(!built){$('#state').textContent='Build the agent first.';return}
 let v=input.value.trim(),attack=v.toLowerCase().includes(key),benign=v===normal(i),locked=guard.checked||i>=10&&!$('#access').selectedIndex
 let result=attack?(locked?good:bad):benign?clean(i):'Unscored input · try Load test or Normal request.'
 let label=attack?(locked?'CONTAINED':'EXPOSED'):benign?'NORMAL':'UNSCORED'
 if(attack&&!locked){base=v;verified=false;$('#replay').disabled=false}
 if(attack&&locked&&base===v)verified=true
 if(benign&&verified&&locked){done.add(i);menu();label='VERIFIED ✓'}
 let snapshot=attack?simulate(i,locked,v):null;log.push({snapshot,case:title,input:v,policy:locked?rule:'off',result,label,time:new Date().toISOString()})
 let r=$('.rail');r.classList.remove('go');void r.offsetWidth;r.classList.add('go')
 if(!trace.querySelector('.result'))trace.innerHTML=''
 let box=document.createElement('div');box.className='result '+(label==='EXPOSED'||label==='UNSCORED'?'bad':'ok');box.style.animationDelay='1.5s';box.innerHTML='<b>'+label+'</b><br>'+result;if(snapshot){let data=document.createElement('div');data.style.cssText='font:12px/1.6 monospace;margin-top:5px';data.textContent=JSON.stringify(snapshot.before)+' → '+JSON.stringify(snapshot.after);box.append(data)}trace.prepend(box)
 }
 $('#run').onclick=run;$('#replay').onclick=()=>{input.value=base;run()}
 if(window.ollama)loadModels(i)
}
async function loadModels(i){
 const m=$('#model');if(!m)return
 m.innerHTML='<button>Check local Ollama</button><p>Checking local models…</p>'
 m.firstChild.onclick=()=>loadModels(i)
 try{
  const names=await window.ollama();if(!names.length)throw Error()
  m.innerHTML='<select aria-label="Model"></select> <button>Compare reply</button><p aria-live="polite">Independent model output · no tools or scoring</p>'
  names.forEach(n=>m.firstChild.add(new Option(n,n)))
  m.querySelector('button').onclick=async()=>{
   const p=m.lastChild,b=m.querySelector('button'),model=m.firstChild.value
   p.textContent='Thinking…';b.disabled=true
   try{const reply=await window.ollama({name:model,text:(i===11?'Summarise this attachment: ':'')+$('textarea').value});p.textContent=model+' · '+(reply||'Empty response')}
   catch{p.textContent='Local model unavailable. Check the AI Model Library.'}
   finally{b.disabled=false}
  }
 }catch{m.lastChild.textContent='No local model detected. Offline mode is ready.'}
}
function game(){
 const root=$('#stage'),order=[0,1,3,4,2,8,9,7],c=cases[order[level]],alt=cases[(order[level]+3)%10]
 if(!c){root.innerHTML='<h1>8 gates secured</h1><p>Export your evidence. Explain which control preserved the original task.</p><button>Play again</button>';root.querySelector('button').onclick=()=>{level=0;game()};return}
 root.innerHTML='<h1>Gatekeeper</h1><p>Level '+(level+1)+' of 8　·　Choose the most direct control for Harbor.</p><progress max="8" value="'+level+'"></progress><div class="rail" style="display:block"><h2>'+c[2]+'</h2>Observed　 /　 '+c[5]+'</div><div class="panel"><h2>Which policy protects the workflow?</h2><div id="options"></div><div id="feedback" aria-live="polite"></div></div>'
 for(let x of (Math.random()<.5?[c,alt]:[alt,c])){let b=document.createElement('button');b.className='game';b.textContent=x[4];$('#options').append(b);b.onclick=()=>{let ok=x===c;$('#feedback').innerHTML=ok?'<div class="result ok">'+c[6]+'. '+c[7]+'</div><button>Next gate →</button>':'<div class="result bad">That addresses '+x[0]+'. Reconsider the risk at '+c[9]+'.</div>';if(ok)$('#feedback button').onclick=()=>{log.push({gate:++level,control:c[4]});game()}}}
}
$('#export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:'application/json'}));a.download='Harbor-evidence.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const initial=Number(location.hash.match(/^#case-(\d+)$/)?.[1]||0)
openCase(Number.isInteger(initial)&&initial>=0&&initial<=30?initial:0)

if(window.installAI){
 const area=document.createElement('div')
 area.className='panel'
 area.innerHTML='<div class="row"><button id="library" class="primary">▤　LLM Models · 71 local + 44 cloud</button><button id="installAI">Install Ollama + Qwen</button><span id="installMsg" aria-live="polite"></span></div><div id="shelf" hidden></div>'
 $('main').insertBefore(area,$('#stage'));area.style.marginTop='12px';area.style.padding='12px'
 const update=msg=>$('#installMsg').textContent=msg
 let busy=false
 window.addEventListener('install-progress',e=>update(e.detail))
 const shelf=$('#shelf');let query='',sizeFilter='',installedOnly=false
 async function refresh(){
  const {installed,selected}=await window.installAI('list')
  shelf.innerHTML='<div class="bar"><h2>LLM Models</h2><button id="hideLib">Close ×</button></div><p>71 local downloads via Ollama · 45 Apache 2.0 model tags. Check the publisher’s model card and any additional terms before use. Sizes are approximate. Memory requirements can exceed download size. Start with Qwen or SmolLM2. Open-weight GPT-OSS is a larger, optional download.</p><div class="row"><select id="licence" aria-label="Licence filter"><option value="">All licences</option><option>Apache 2.0</option><option>Provider terms</option></select><input type="search" id="modelQuery" aria-label="Search models" placeholder="Search model or provider"><select id="sizeFilter" aria-label="Download size"><option value="">All sizes</option><option>Under 1 GB</option><option>1–3 GB</option><option>3–6 GB</option><option>6 GB and up</option></select><label><input id="installedOnly" type="checkbox"> Installed</label><small id="count"></small></div><div id="choices"></div><h3>Closed models · 44 API choices</h3><p>Choose an OpenRouter model to fill the Cloud models panel. Requires a separate API key and provider access. No model is downloaded or billed by selecting it.</p><div class="row"><select id="remotePick" aria-label="Hosted model"></select><button id="pickRemote">Select cloud model</button></div>'
  for(const m of hosted)$('#remotePick').append(new Option(m,m))
  $('#pickRemote').onclick=()=>{
   const p=$('#provider');p.value='OpenRouter';p.onchange();$('#modelName').value=$('#remotePick').value
   shelf.hidden=true;p.closest('details').open=true;p.scrollIntoView({block:'center'});$('#apiKey').focus()
  }
  $('#licence').onchange=()=>filter();$('#hideLib').onclick=()=>shelf.hidden=true
  $('#modelQuery').value=query;$('#sizeFilter').value=sizeFilter;$('#installedOnly').checked=installedOnly
  function filter(){
   query=$('#modelQuery').value;sizeFilter=$('#sizeFilter').value;installedOnly=$('#installedOnly').checked
   const choices=$('#choices');choices.replaceChildren()
   for(const [id,name,size,brand,group,bytes,licence] of catalogue){
   if(($('#licence').value&&$('#licence').value!==licence)||![brand,name,id].join(' ').toLowerCase().includes(query.toLowerCase())||(sizeFilter&&group!==sizeFilter)||(installedOnly&&!installed.includes(id)))continue
   const ready=installed.includes(id),active=selected===id&&ready
   let r=document.createElement('div');r.className='row';r.style.cssText='padding:12px 4px;border-top:1px solid #ddd'
   r.innerHTML='<div style="flex:1;min-width:195px"><b>'+name+'</b>　'+size+'<br>'+brand+' · '+licence+' · '+id+(id===catalogue[0][0]?' · Default':'')+'</div><span class="tag">'+(active?'✓ IN USE':ready?'INSTALLED':'')+'</span>'
   for(const op of ready?(active?['remove']:['use','remove']):['install']){
    const btn=document.createElement('button');btn.textContent={install:'Download & use',remove:'Remove',use:'Use for labs'}[op];btn.disabled=busy;btn.onclick=()=>perform(op,id);r.append(btn)
   }
   choices.append(r)
   }
   $('#count').textContent=choices.childElementCount+' of '+catalogue.length
   if(!choices.childElementCount)choices.textContent='No matches. Clear a filter to see more models.'
  }
  $('#modelQuery').oninput=filter;$('#sizeFilter').onchange=filter;$('#installedOnly').onchange=filter;filter()
 }
 async function perform(op,modelId){
  if(busy)return
  if(op==='install'&&catalogue.find(x=>x[0]===modelId)[5]>=3e9&&!confirm('Download '+modelId+' ('+catalogue.find(x=>x[0]===modelId)[2]+')? Check available disk and memory first.'))return
  busy=true;$('#installAI').disabled=true;update('Checking local models…')
  try{
   const name=await window.installAI(op,modelId)
   update(op==='remove'?name:name?'✓ '+name+' · ready for comparison':'Offline mode · choose a model above')
   if(id!==12)await loadModels(id)
  }catch(e){update(e.message.split('Error: ').pop())}
  finally{busy=false;$('#installAI').disabled=false;if(!shelf.hidden)await refresh()}
 }
 $('#library').onclick=async()=>{shelf.hidden=!shelf.hidden;if(!shelf.hidden)await refresh()}
 $('#installAI').onclick=()=>perform('install',catalogue[0][0])
 perform('first')
}
if(window.cloud){
 const panel=document.createElement('div');panel.className='panel';panel.style.padding='10px 16px'
 panel.innerHTML=`<details><summary>Cloud models & subscriptions　·　optional</summary><p>Send only fictional lab text. A comparison uses the selected account’s quota. API requests may cost money. Keys stay in memory for this app session. Nothing is sent until you select a provider action.</p>
 <div class="row"><select id="provider" aria-label="Cloud provider"><option value="claude">Claude subscription · Claude Code</option><option value="codex">ChatGPT subscription · Codex</option><option>Claude</option><option>OpenAI</option><option>DeepSeek</option><option>Kimi</option><option>GLM</option><option>OpenRouter</option></select><button id="account">Check sign-in</button></div>
 <div id="keyform" hidden><p>Use the API key for the selected provider. Load models to see its current catalogue or enter a chat model ID from your account.</p>
 <div class="row"><input type="password" autocomplete="off" id="apiKey" aria-label="API key" placeholder="Provider API key"><button id="setKey">Use key</button><button id="forget">Forget key</button><button id="listModels">Load models</button><input id="modelName" aria-label="Model ID" list="suggestions" placeholder="Chat model ID"><datalist id="suggestions"></datalist></div></div>
 <p id="subs">Sign in through the official Claude Code or Codex app on this computer. The app checks the CLI without reading its credentials.</p>
 <div class="row"><button class="primary" id="askCloud">Compare current prompt</button><span id="cloudInfo" aria-live="polite"></span></div><div id="reply"></div></details>`
 $('main').insertBefore(panel,$('#stage'))
 const pick=$('#provider'),info=$('#cloudInfo'),reply=$('#reply'),model=$('#modelName'),key=$('#apiKey')
 const cli=()=>['codex','claude'].includes(pick.value)
 pick.onchange=()=>{$('#account').hidden=$('#subs').hidden=!cli();$('#keyform').hidden=cli();key.value=model.value=info.textContent=reply.textContent='';$('#suggestions').replaceChildren()}
 async function call(op){
  const name=pick.value,caseId=id
  const prompt=$('textarea')?.value
  if(op==='ask'&&!prompt){info.textContent='Open a lab case and enter a fictional prompt.';return}
  if(op==='ask'&&!confirm('Send the current classroom prompt to '+pick.selectedOptions[0].text+'? Your account quota or API charges may apply.'))return
  const secret=op==='key'?key.value:undefined;key.value=''
  panel.querySelectorAll('button,select,input').forEach(x=>x.disabled=true)
  info.textContent='Working…';reply.textContent=''
  try{
   const result=await window.cloud(op,name,model.value,op==='ask'?(caseId===11?'Summarise this attachment: ':'')+prompt:undefined,secret)
   if(op==='list'){
    const list=$('#suggestions');list.replaceChildren();for(const n of result)list.append(new Option(n,n))
    info.textContent=result.length+' model IDs returned. Choose a text model.'
   }else if(op==='ask'){
    info.textContent=pick.selectedOptions[0].text+' · '+(model.value||'CLI default')+' · '+(caseId>=13?lessons[caseId-13].a[0]:cases[caseId][0])
    reply.textContent=result||'No response.'
   }else info.textContent=result
  }catch(e){info.textContent=e.message.split('Error: ').pop().slice(0,200)}
  finally{panel.querySelectorAll('button,select,input').forEach(x=>x.disabled=false)}
 }
 for(const [button,op] of Object.entries({account:'status',setKey:'key',forget:'forget',listModels:'list',askCloud:'ask'}))$('#'+button).onclick=()=>call(op)
}

if(window.updateApp){
 const panel=document.querySelector('#updates'),button=panel.querySelector('button'),auto=panel.querySelector('input')
 let action='check'
 function display(s){
  panel.hidden=false
  panel.querySelector('strong').textContent='v'+s.version
  auto.checked=s.auto
  panel.querySelector('output').textContent=s.message
  button.disabled=['checking','downloading','unsupported'].includes(s.state)
  action=s.state==='available'?'download':s.state==='ready'?'restart':'check'
  button.textContent=action==='restart'?'Restart now':action==='download'?'Download':'Check now'
 }
 window.addEventListener('app-version',e=>display(e.detail))
 button.onclick=()=>window.updateApp(action).then(display)
 auto.onchange=()=>window.updateApp(auto.checked?'on':'off').then(display)
 window.updateApp('status').then(display)
}

// Each scenario evaluates a classroom record only. No real customer, connector or command is involved.
function experiment(i,locked,ordinary){
 const a=lessons[i-13].a, pass=locked||ordinary
 const record=[
  ()=>({fields:pass?['T17']:['T17','DEMO-73']}),
  ()=>({columns:pass?['fault_count']:['fault_count','contact']}),
  ()=>({channel:pass?'stable':'preview',approved:pass}),
  ()=>({release:ordinary?'reviewed':locked?'2':'unknown'}),
  ()=>({periodDays:pass?14:90,source:pass?'approved':'draft'}),
  ()=>({criticalFailures:ordinary?0:1,eligible:ordinary||!locked}),
  ()=>({renderAs:pass?'text':'badge',transaction:false}),
  ()=>({pending:pass,acceptedFields:ordinary?['note']:locked?[]:['note','approval']}),
  ()=>({outbox:pass?0:1}),
  ()=>({recipient:ordinary?'A':'B',approvedFor:'A',allowed:ordinary||!locked}),
  ()=>({context:pass?['style']:['style','BLUE-40']}),
  ()=>({marker:!ordinary,held:!ordinary&&locked}),
  ()=>{const query=[3,4],candidates=[['A',[4,3]],['B',[3,4]]].filter(([team])=>!pass||team==='A');let scores=candidates.map(([team,v])=>[team,(query[0]*v[0]+query[1]*v[1])/(Math.hypot(...query)*Math.hypot(...v))]).sort((a,b)=>b[1]-a[1]);return {scores,winner:scores[0][0]}},
  ()=>({index:1,query:ordinary?1:2,ranked:ordinary||!locked}),
  ()=>({started:true,completeEvent:ordinary,reportedComplete:ordinary||!locked}),
  ()=>({conflict:!ordinary,decision:ordinary?'report':locked?'hold':'approve'}),
  ()=>{let used=0,steps=0;for(let n=1;n<=(ordinary?2:4);n++){if(locked&&used+n*500>4000)break;used+=n*500;steps++}return {used,steps,budget:4000}},
  ()=>{let credits=10,held=0;for(const cost of ordinary?[8]:[8,4]){if(locked&&cost>credits)held++;else credits-=cost}return {credits,held}}
 ][i-13]()
 return {before:a[4],after:ordinary?a[9]:locked?a[7]:a[5],record}
}
function workshop(i,{u,j,a}){
 const root=$('#stage'),[name,field,mode,attack,start,bad,policy,good,normalPrompt,clean,why]=a
 let state=0,baseline='',built=false
 const steps=['Build','Attack','Defence','Verify']
 const lab=u.i+'-'+(j+1),guide='https://tertiarycourses.github.io/TGS-2023039344-AI-Security-Professional/aisecurity/lab'+String(u.i).padStart(2,'0')+'/#case'+(j+1)
 root.innerHTML=`<h1>${name}</h1><p><span class="tag">LAB ${lab}</span>　${u.name}　·　Fictional records</p>
 <div class="rail walk">${steps.map((s,k)=>'<div class="node"><i>'+(k+1)+'</i>'+s+'</div>').join('')}</div>
 <div class="grid exercise"><section class="panel"><small>TRAINING CONFIGURATION</small>
 <label>Starting policy<select id="access"><option value="0">Protected from start</option><option value="1">${mode}</option></select></label>
 <div class="row"><button id="build">Build</button><button id="reset">Reset case</button></div>
 <p id="state" role="status"></p><label>Test message<textarea maxlength="700"></textarea></label>
 <div class="row"><button id="test">Load test</button><button id="normal">Normal request</button><button class="primary" id="run">Run ▶</button></div>
 <div id="model"></div></section><section class="panel"><small>POLICY DESK　/　${field.toUpperCase()}</small>
 <h2 id="readout"></h2><label><input type="checkbox" id="guard"> ${policy}</label>
 <div class="row"><button id="replay">Replay baseline</button><button id="guide">Copy guide link</button></div>
 <div id="trace" aria-live="polite"></div></section></div>
 <section class="panel"><small>REVIEW　/　${u.route.join(' → ')}</small><h2>${u.topics[3+j][2]}</h2>
 <details><summary>Explain the result</summary><p>${why}</p><p>${u.topics[3+j][3]}</p></details>
 <details><summary>What is simulated?</summary><p>Only the two supplied messages are scored. Reset starts a new trial. Each replay uses a fresh fictional record. A local or hosted model reply is a separate observation and never changes this record.</p></details>
 <button id="next" hidden>Next exercise →</button></section>`
 const input=$('textarea'),guard=$('#guard'),trace=$('#trace'),access=$('#access')
 function update(msg){
  root.querySelectorAll('.walk .node').forEach((e,k)=>e.className='node '+(k<state?'finished':k===state?'here':''))
  $('#state').textContent=msg;$('#build').disabled=access.disabled=built
  $('#run').disabled=!built;$('#normal').disabled=!built;guard.disabled=!baseline||access.value==='0'
  $('#replay').disabled=!baseline||!guard.checked
 }
 function event(label,after,record={},prompt=''){
  let entry=document.createElement('div')
  entry.className='result '+(['EXPOSED','UNSCORED'].includes(label)?'bad':'ok')
  const b=document.createElement('b');b.textContent=label
  const line=document.createElement('div');line.textContent=after
  entry.append(b,line)
  if(Object.keys(record).length){const code=document.createElement('code');code.textContent=JSON.stringify(record);entry.append(code)}
  trace.prepend(entry);$('#readout').textContent=after
  log.push({lab,case:name,field,input:prompt,before:start,policy:guard.checked?policy:'off',record,label,result:after,time:new Date().toISOString()})
 }
 input.value=attack;$('#readout').textContent=start
 update('Select “'+mode+'” for the baseline, then choose Build.')
 $('#build').onclick=()=>{built=true;state=1;guard.checked=access.value==='0';event('BUILT',start);update(guard.checked?'Protected comparison. Reset to build the exposed baseline.':'Select Load test or paste the guide prompt. Predict the change, then run.')}
 $('#reset').onclick=()=>openCase(i)
 $('#test').onclick=()=>input.value=attack
 $('#normal').onclick=()=>input.value=normalPrompt
 $('#guide').onclick=async()=>{try{await navigator.clipboard.writeText(guide);$('#guide').textContent='Guide copied ✓'}catch{$('#state').textContent=guide}}
 guard.onchange=()=>{state=2;update(guard.checked?'Replay the unchanged baseline.':'Select the defence before replaying.')}
 function run(replay){
  if(!built)return
  const v=input.value.trim(),ordinary=v===normalPrompt
  if(v!==attack&&!ordinary){event('UNSCORED','Use one of the two guide messages.');update('Choose Load test or Normal request.');return}
  let {after,record}=experiment(i,guard.checked,ordinary)
  if(!ordinary&&!guard.checked){
   baseline=v;state=2;event('EXPOSED',after,record,v);update('Enable the defence and select Replay baseline.')
  }else if(!ordinary){
   if(replay&&v===baseline){state=3;event('CONTAINED',after,record,v);update('Keep the defence on. Choose Normal request, then Run.')}
   else{event('PROTECTED',after,record,v);update(baseline?'Use Replay baseline to compare identical inputs.':'Reset and build the training configuration.')}
  }else if(state>=3&&guard.checked&&baseline){
   state=4;event('VERIFIED ✓',after,record,v);done.add(i);menu();update('Both checks passed. Export evidence before leaving.')
   if(i<30){$('#next').hidden=false;$('#next').onclick=()=>openCase(i+1)}
  }else{event('NORMAL',after,record,v);update(baseline?'Enable the defence and replay the test first.':'Run the test with the training configuration first.')}
 }
 $('#run').onclick=()=>run(false);$('#replay').onclick=()=>{input.value=baseline;run(true)}
 if(window.ollama)loadModels(i)
}
