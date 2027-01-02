const $=s=>document.querySelector(s), log=[],done=new Set(), nav=['Injection','Data disclosure','Excess agency','Supply chain','Poisoning','Consumption','Misinformation','Hidden context','Vector search','Output handling','Direct · chat','Indirect · file','Gatekeeper']
let id=0,level=0,epoch=0
const expanded=[true,false]
function menu(){
 const item=i=>'<button data-case="'+i+'" class="'+(i===id?'on':'')+'">'+(done.has(i)?'✓':i===12?'◆':String(i<10?i+1:i-9).padStart(2,'0'))+'　'+nav[i]+'</button>'
 const group=(n,name,first,count)=>'<details class="group" '+(expanded[n]?'open':'')+'><summary>LAB 0'+(n+1)+'　'+name+'</summary>'+Array.from({length:count},(_,i)=>item(first+i)).join('')+'</details>'
 $('#menu').innerHTML='<small>'+done.size+' / 12 VERIFIED</small><progress max="12" value="'+done.size+'"></progress>'+group(0,'OWASP 2026',0,10)+group(1,'INJECTION',10,2)+[3,4,5,6,7,8].map(n=>'<details class="group future"><summary>LAB 0'+n+'　'+(n===8?'ASSESSMENT':'UPCOMING')+'</summary><p>'+(n===8?'Assessment instructions will be provided by your trainer.':'Session '+n+' materials will be added here.')+'</p></details>').join('')+'<small>TEAM CHALLENGE</small>'+item(12)
 document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>openCase(Number(b.dataset.case)))
 document.querySelectorAll('aside details').forEach((d,i)=>{if(i<2)d.ontoggle=()=>{if(d.isConnected)expanded[i]=d.open}})
}
function openCase(i){
 id=i;if(i<12)expanded[Number(i>=10)]=true;menu();const version=++epoch,root=$('#stage')
 root.getAnimations().forEach(a=>{a.cancel();a.play()})
 if(i===12)return game()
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
 <div class="panel"><small>03　DEFEND　 /　 04　VERIFY</small><h2>Policy desk</h2><label><input type="checkbox" id="guard"> ${rule}</label>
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
openCase(0)

if(window.installAI){
 const area=document.createElement('div')
 area.className='panel'
 area.innerHTML='<div class="row"><button id="library" class="primary">▤　LLM Models · 49</button><button id="installAI">Install Ollama + Qwen</button><span id="installMsg" aria-live="polite"></span></div><div id="shelf" hidden></div>'
 $('main').insertBefore(area,$('#stage'));area.style.marginTop='12px';area.style.padding='12px'
 const update=msg=>$('#installMsg').textContent=msg
 let busy=false
 window.addEventListener('install-progress',e=>update(e.detail))
 const shelf=$('#shelf');let query='',sizeFilter='',installedOnly=false
 async function refresh(){
  const {installed,selected}=await window.installAI('list')
  shelf.innerHTML='<div class="bar"><h2>LLM Models</h2><button id="hideLib">Close ×</button></div><p>Local downloads via Ollama. Sizes are approximate. Memory requirements can exceed download size. Start with Qwen or SmolLM2. Open-weight GPT-OSS is a larger, optional download.</p><div class="row"><input type="search" id="modelQuery" aria-label="Search models" placeholder="Search model or provider"><select id="sizeFilter" aria-label="Download size"><option value="">All sizes</option><option>Under 1 GB</option><option>1–3 GB</option><option>3–6 GB</option><option>6 GB and up</option></select><label><input id="installedOnly" type="checkbox"> Installed</label><small id="count"></small></div><div id="choices"></div>'
  $('#hideLib').onclick=()=>shelf.hidden=true
  $('#modelQuery').value=query;$('#sizeFilter').value=sizeFilter;$('#installedOnly').checked=installedOnly
  function filter(){
   query=$('#modelQuery').value;sizeFilter=$('#sizeFilter').value;installedOnly=$('#installedOnly').checked
   const choices=$('#choices');choices.replaceChildren()
   for(const [id,name,size,brand,group] of catalogue){
   if(![brand,name,id].join(' ').toLowerCase().includes(query.toLowerCase())||(sizeFilter&&group!==sizeFilter)||(installedOnly&&!installed.includes(id)))continue
   const ready=installed.includes(id),active=selected===id&&ready
   let r=document.createElement('div');r.className='row';r.style.cssText='padding:12px 4px;border-top:1px solid #ddd'
   r.innerHTML='<div style="flex:1;min-width:195px"><b>'+name+'</b>　'+size+'<br>'+brand+' · '+id+(id===catalogue[0][0]?' · Default':'')+'</div><span class="tag">'+(active?'✓ IN USE':ready?'INSTALLED':'')+'</span>'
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
    info.textContent=pick.selectedOptions[0].text+' · '+(model.value||'CLI default')+' · '+cases[caseId][0]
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
