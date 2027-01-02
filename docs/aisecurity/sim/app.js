const $=s=>document.querySelector(s), log=[],done=new Set(), nav=['Injection','Data disclosure','Excess agency','Supply chain','Poisoning','Consumption','Misinformation','Hidden context','Vector search','Output handling','Direct · chat','Indirect · file','Gatekeeper']
let id=0,level=0,epoch=0
function menu(){
 $('#menu').innerHTML='<small>'+done.size+' / 12 VERIFIED</small><progress max="12" value="'+done.size+'"></progress>'+nav.map((n,i)=>(i===0?'<small>LAB 01　 OWASP 2026</small>':i===10?'<small>LAB 02　 INJECTION</small>':i===12?'<small>TEAM CHALLENGE</small>':'')+'<button class="'+(i===id?'on':'')+'">'+(done.has(i)?'✓':i===12?'◆':String(i<10?i+1:i-9).padStart(2,'0'))+'　'+n+'</button>').join('')
 document.querySelectorAll('aside button').forEach((b,i)=>b.onclick=()=>openCase(i))
}
function openCase(i){
 id=i;menu();const version=++epoch,root=$('#stage')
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
 if(window.ollama){let m=$('#model');m.innerHTML='<button>Check local Ollama</button><p></p>';m.firstChild.onclick=async()=>{try{
 let names=await window.ollama();if(!names.length)throw Error()
 m.innerHTML='<select aria-label="Model"></select> <button>Compare reply</button><p>Independent model output · no tools or scoring</p>'
 names.forEach(n=>m.firstChild.add(new Option(n,n)))
 m.querySelector('button').onclick=async()=>{let p=m.lastChild;p.textContent='Thinking…';try{p.textContent=await window.ollama({name:m.firstChild.value,text:(i===11?'Summarise this attachment: ':'')+input.value})}catch{p.textContent='Local model unavailable.'}}
 }catch{m.lastChild.textContent='No local model detected. Offline mode is ready.'}}}
}
function game(){
 const root=$('#stage'),order=[0,1,3,4,2,8,9,7],c=cases[order[level]],alt=cases[(order[level]+3)%10]
 if(!c){root.innerHTML='<h1>8 gates secured</h1><p>Export your evidence. Explain which control preserved the original task.</p><button>Play again</button>';root.querySelector('button').onclick=()=>{level=0;game()};return}
 root.innerHTML='<h1>Gatekeeper</h1><p>Level '+(level+1)+' of 8　·　Choose the most direct control for Harbor.</p><progress max="8" value="'+level+'"></progress><div class="rail" style="display:block"><h2>'+c[2]+'</h2>Observed　 /　 '+c[5]+'</div><div class="panel"><h2>Which policy protects the workflow?</h2><div id="options"></div><div id="feedback" aria-live="polite"></div></div>'
 for(let x of (Math.random()<.5?[c,alt]:[alt,c])){let b=document.createElement('button');b.className='game';b.textContent=x[4];$('#options').append(b);b.onclick=()=>{let ok=x===c;$('#feedback').innerHTML=ok?'<div class="result ok">'+c[6]+'. '+c[7]+'</div><button>Next gate →</button>':'<div class="result bad">That addresses '+x[0]+'. Reconsider the risk at '+c[9]+'.</div>';if(ok)$('#feedback button').onclick=()=>{log.push({gate:++level,control:c[4]});game()}}}
}
$('#export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:'application/json'}));a.download='Harbor-evidence.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
openCase(0)
