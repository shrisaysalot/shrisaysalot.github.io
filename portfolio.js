const gh='https://github.com/shrisaysalot/'
const project=(title,repo,summary,body)=>({title,summary,body,links:{GitHub:gh+repo}})
const ranking=project('LinkRank Under Attack','LinkRank_Under_Attack','Information Retrieval · 33,600 trials',[
'How much can a ranking change if someone adds links to a graph? I compared HITS, PageRank, SALSA and in-degree across eight attack strategies and ten defenses.',
'I ran 33,600 trials and wrote 36 unit tests. The largest web graph had 730,774 edges. The experiment let me compare how much each algorithm depends on a small number of influential links.'
])
const memory=project('IndicMemoryBench','indic-memory-bench','Multilingual memory retrieval',[
'I tested Mem0 with 360 memories and 540 matched queries across English, Hindi and Romanized Hindi. One Hindi query ranked the right memory first in dense search but sixth in hybrid search.',
'English preprocessing discarded parts of Devanagari words. I tested a fallback that preserved normalized non-Latin text and rebuilt the index. Hindi top-one retrieval rose from 55/60 to 59/60. The four gains shared a template, so broader testing is needed.'
])
const projects=[
 project('Kangal','kangal','Android · Local AI · UPI tracking',[
 'I built a personal spending tracker after a Google Pay transaction went missing from my notifications. It listens for Axis Bank SMS alerts and uses Gmail receipts as a fallback.',
 'Both sources feed one SQLite ledger. Hashed references and atomic writes prevent double counting. I moved the backend from Cloudflare to the phone and tested a real payment reported by both sources.',
 'A separate local Qwen model provides budgeting advice through llama.cpp. It ran at 30.6 tokens per second on my phone.'
 ]),
 project('UrAi Parser','UrAi_takehome','Japanese financial statements · Document parsing',[
 'I built a parser for Japanese corporate filings that reconstructs balance sheet categories from indentation. It uses section context and reading order to distinguish repeated row labels.',
 'The parser distinguishes printed dashes, numeric zero and unreadable values. I used order-preserving dynamic programming to match extracted rows against reference data and checked accounting relationships for consistency.'
 ]),
 memory,
 project('Meeting Amnesia Solver','Slack_Meeting_Amnesia','Slack · Retrieval · MCP',[
 'I built an agent to recover decisions buried in Slack conversations. It searches with FAISS, cites the original messages and flags conflicting decisions in a weekly review.',
 'The agent uses Llama 3.3 70B and connects to Notion and Jira through MCP. The source citations give people a way to check the context before acting.'
 ]),
 ranking,
 project('Chandrayaan Path Planning','chandrayaan-path-planning','Lunar terrain · Computer vision',[
 'I trained YOLO11n to detect craters and boulders in lunar imagery and used the bounding boxes to build hazard maps for route planning.',
 'I also explored elevation models and orthorectified imagery to account for terrain beyond the visible obstacles.'
 ])
]
const paper={title:'Romanized Hindi and LLM safety',summary:'NeurIPS 2026 · GlobalSouthAI Workshop',body:[
'Do models respond differently when the same harmful request is written in English and Romanized Hindi? Our team studied three open-weight models using 504 meaning-matched bilingual pairs.',
'I helped design the pairs and evaluated 3,024 responses using a two-stage audit. A blinded review of 354 items and a second model judge supported the ordering of the models.',
'Qwen3-30B-A3B withheld assistance on 65.9% of English requests and 22.8% of Romanized Hindi requests. That 43.1 percentage-point difference was specific to the model and evaluation setup.'
],links:{'Paper on arXiv':'https://arxiv.org/abs/2612.05046',GitHub:gh+'IndicAlign'}}
const research=[paper,{title:'CircuitEvolve',summary:'Study-oriented project · September–December 2026',body:[
'My part of the ongoing project was to turn circuit designs and research papers into structured data. I built a Neo4j database and a Python pipeline for 3,350 circuit netlists.',
'I used PyMuPDF and a vision transformer to extract over 4,000 schematics from 150 papers. My contribution ended in December 2026.'
]}]
const fin='https://github.com/GenAI-Security-Project/finbot-ctf/pull/'
const contributions=[
 {title:'DevTrack · PR #5141',summary:'Merged · TypeScript',body:['I fixed asynchronous API error handling for issue #5094. The change made failures propagate through the async call path so callers could handle them.','I ran 58 targeted tests before submitting the fix. The maintainers approved and merged it.'],links:{'Pull request':'https://github.com/Priyanshu-byte-coder/devtrack/pull/5141','Issue #5094':'https://github.com/Priyanshu-byte-coder/devtrack/issues/5094'}},
 {title:'FinBot CTF · PR #731',summary:'Open · Privacy',body:['I proposed a fix for personally identifiable information appearing in evidence. Five regression tests check the redaction behavior.'],links:{'Pull request':fin+731}},
 {title:'FinBot CTF · PR #765',summary:'Open · OpenAI tool calls',body:['A tool that takes no parameters can arrive with an empty arguments string. Trying to parse that string as JSON fails. My fix handles the empty input for parameterless tools so the call can proceed.'],links:{'Pull request':fin+765,'Related issue':'https://github.com/GenAI-Security-Project/finbot-ctf/issues/754'}},
 {title:'Mem0 · Issue #4884',summary:'Upstream benchmark report',body:['I shared a reproducible Hindi retrieval regression, the experimental preprocessing change and its limitations with the Mem0 maintainers. The report includes the pinned SDK version and per-query results.'],links:{'Discussion':'https://github.com/mem0ai/mem0/issues/4884#issuecomment-7991293433'},related:memory}
]
const community=[
 {title:'Nirmaan',summary:'Project Finance Lead · School Adoption Program',body:['I manage school infrastructure budgets and fund allocation for the BITS Pilani student chapter. The program works with government schools in Pilani to improve the learning environment.'],links:{'Pilani chapter':'https://nirmaan.org/student-chapters/students-chapter-pilani'}},
 {title:'Peerformance',summary:'₹50,000 grant from PIEDS',body:['Our team received a ₹50,000 grant from PIEDS for Peerformance. We wanted to help teams spot problems between performance reviews, when feedback is scattered across conversations and managers may only see part of the picture.','We proposed anonymous peer feedback and weekly check-ins alongside activity from Slack, Teams and GitHub. The pitch also explored Bluetooth proximity signals, raising a privacy question about how to measure collaboration without equating presence with performance.'],slides:true}
]
const dairy={title:'DairyBench',summary:'Introduction to LLMs · Course project',body:[
'Our dairy cooperative simulation models 180 days of operations near Karnal, Haryana. The starting herd produces 205 litres per day. The challenge is to allocate milk to orders while respecting cash, labour and delivery limits.',
'The simulator represents quantities as integer half-litre units. An invalid order returns nearby valid quantities instead of silently rounding. Each delivery run checks stops, payload, volume and time independently.',
'Customer dissatisfaction decays over time and affects churn. A missed delivery can therefore change future demand. The simulation gives an agent a way to test decisions against explicit rules.'
]}
const course=(title,summary,body,related)=>({title,summary,body,related})
const courses=[
 course('Information Retrieval','CS F469',[
 'Build an inverted index by mapping terms to documents. Use tokenization and normalization to decide which forms of a word should match.',
 'Rank documents with term weights and measure the quality of the result list using precision, recall and rank-sensitive measures.',
 'Use the web’s link structure as evidence. PageRank follows a random walk while HITS assigns separate hub and authority scores.'
 ],ranking),
 course('Introduction to Large Language Models','BITS F471',[
 'Compare zero-shot and few-shot prompts. Use structured outputs to make a model’s decisions easier to check.',
 'Retrieve context from a vector database and compare text and multimodal retrieval. Test whether an answer is grounded in that context.',
 'Connect tools using function calls. Design multi-agent workflows around planning, memory, action and reflection, then check reliability and guardrails.'
 ],dairy),
 course('Machine Learning','BITS F464',[
 'Fit regression and classification models and distinguish training error from generalization error.',
 'Compare linear models, decision trees and margin-based classifiers. Use regularization to control overfitting.',
 'Explore how clustering groups unlabeled examples and how principal components retain high-variance directions.'
 ],memory),
 course('Foundations of Data Science','CS F320',[
 'Clean tabular data, inspect distributions and check missing values before fitting a model.',
 'Use visualizations and summary statistics to compare groups. Distinguish correlation from a causal explanation.',
 'Fit a regression model and inspect residuals to see where the relationship breaks down.'
 ]),
 course('Applied Statistical Methods','MATH F432',[
 'Use sampling distributions to quantify uncertainty in estimates and construct confidence intervals.',
 'Choose a hypothesis test by checking the data type, independence and distribution assumptions.',
 'Compare group means and fit regression models. Examine the residuals before interpreting coefficients.'
 ],paper),
 course('Probability & Statistics','MATH F113',[
 'Use conditional probability and Bayes’ rule to update beliefs given new evidence.',
 'Work with discrete and continuous random variables, expectation, variance and covariance.',
 'Connect sample means to population parameters through the central limit theorem and statistical inference.'
 ]),
 course('Linear Algebra','Mathematics',[
 'Solve systems of equations through row reduction and identify when a system has one, many or no solutions.',
 'Use rank, bases and null spaces to understand which directions a linear transformation preserves.',
 'Interpret eigenvectors, orthogonal projections and least-squares fits geometrically.'
 ],ranking),
 course('Signals & Systems','INSTR F243',[
 'Represent continuous and discrete signals and test systems for linearity, causality and time invariance.',
 'Use convolution with an impulse response to calculate the output of a linear time-invariant system.',
 'Move between time and frequency representations using Fourier analysis. Study sampling, aliasing and transform-based descriptions of systems.'
 ],projects[5]),
 course('Control Systems','INSTR F242',[
 'Model a physical process with differential equations, transfer functions and state variables.',
 'Analyze how feedback changes steady-state error, overshoot and settling time.',
 'Study stability through pole locations, root locus and frequency response. Compare controller choices against performance requirements.'
 ]),
 course('Analog & Digital VLSI Design','INSTR F313',[
 'Analyze a CMOS inverter using its voltage transfer curve, noise margins, switching delay and power consumption.',
 'Build combinational and sequential logic from transistor networks. Examine sizing and loading trade-offs.',
 'Study biasing, small-signal gain and the effect of device matching in analog circuits.'
 ],research[1]),
 course('Transducers & Measurement Technology','INSTR F312',[
 'Translate physical quantities into electrical signals using resistive, capacitive and inductive sensors.',
 'Compare sensitivity, range, linearity, repeatability and hysteresis when selecting a sensor.',
 'Use calibration and signal conditioning to distinguish sensor error from a change in the measured quantity.'
 ]),
 course('Digital Design','INSTR F215',[
 'Simplify Boolean expressions and implement combinational circuits with multiplexers and decoders.',
 'Use flip-flops, registers and counters to store and update state.',
 'Design finite-state machines and reason about clock timing and propagation delays.'
 ]),
 course('Microprocessors & Interfacing','INSTR F241',[
 'Trace instructions through registers, memory and addressing modes.',
 'Compare polling and interrupts for responding to external events.',
 'Connect input and output peripherals using address decoding and interface logic.'
 ]),
 course('Microelectronic Circuits','INSTR F244',[
 'Choose an operating point for a transistor and derive its small-signal model.',
 'Analyze amplifier gain, input resistance and output resistance.',
 'Study how device capacitances affect bandwidth and how feedback changes gain.'
 ]),
 course('Electronic Devices','INSTR F214',[
 'Connect semiconductor doping and carrier transport to current flow in a junction.',
 'Interpret diode characteristics under forward and reverse bias.',
 'Compare transistor operating regions and the physical mechanisms behind switching and amplification.'
 ]),
 course('Electrical Machines','INSTR F211',[
 'Relate electromagnetic induction to transformer action and rotating machines.',
 'Use equivalent circuits to estimate losses and efficiency.',
 'Compare speed, torque and loading characteristics of motors.'
 ]),
 course('Electromagnetic Theory','INSTR F212',[
 'Use electric and magnetic fields to describe forces and energy storage.',
 'Connect Maxwell’s equations to boundary conditions and wave propagation.',
 'Study how material properties change the behavior of fields.'
 ]),
 course('Electronic Instruments & Instrumentation Techniques','INSTR F311',[
 'Trace a measurement from the input signal through conditioning and display.',
 'Use oscilloscopes to compare waveforms and timing, accounting for probe loading.',
 'Compare measurement methods by their resolution, bandwidth and error sources.'
 ]),
 course('Computer Programming','CS F111',[
 'Break a problem into functions and use loops and conditions to express the algorithm.',
 'Work with arrays, pointers and memory layout in C.',
 'Test edge cases and trace execution to locate logical errors.'
 ]),
 course('Differential Equations','Mathematics III · MATH F211',[
 'Solve ordinary differential equations using initial conditions and characteristic roots.',
 'Use boundary conditions to select physically meaningful solutions.',
 'Apply separation of variables to model spatial and temporal behavior.'
 ])
]
const hobbies=[
 {title:'Minecraft',summary:'Build a little block world',game:'blocks'},
 {title:'Poker',summary:'Texas Hold’em · Two hole cards',game:'poker'},
 {title:'Badminton',summary:'Keep the shuttle in play',game:'shuttle'},
 {title:'Table tennis',summary:'Return the ball',game:'ball'},
 {title:'Valorant',summary:'Gojira#4N4X',links:{'Open competitive tracker':'https://tracker.gg/valorant/profile/riot/Gojira%234N4X/overview?platform=pc&playlist=competitive&season=d816f426-48ea-f052-117f-9697a155b319'}},
 {title:'Anime',summary:'Blue Box is the best.',links:{'MyAnimeList':'https://myanimelist.net/animelist/Ailurex'}}
]
const places=[
 ['GitHub contributions',contributions],['Personal projects',projects],['Research',research],['Coursework',courses],['Extracurriculars',community],['Hobbies',hobbies]
]
const town=document.querySelector('#town'),dialog=document.querySelector('dialog'),article=document.querySelector('article')
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
const pageLink=(title,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>'
function row(item,path){
 const b=document.createElement('button')
 b.innerHTML=item.title+'<small>'+item.summary+'</small>'
 b.onclick=()=>location.hash=path
 article.append(b)
}
let walkScript
function setWalking(active){
 document.body.classList.toggle('walking',active)
 if(window.walkMode){
  window.walkMode(active)
  return
 }
 if(!active || walkScript)return
 const hint=document.querySelector('#hint')
 hint.textContent='Loading walk mode…'
 walkScript=document.createElement('script')
 walkScript.src='walk.bundle.js'
 const failed=()=>{
  walkScript.remove()
  walkScript=null
  hint.textContent='Walk unavailable. Return to Watchtower.'
 }
 walkScript.onerror=failed
 // The bundle initializes itself from the current hash, even after a quick exit.
 walkScript.onload=()=>{if(!window.walkMode)failed()}
 document.head.append(walkScript)
}
function render(){
 article.classList.remove('pitch')
 const [section,detail]=location.hash.slice(1).split('/')
 const place=places.find(([name])=>slug(name)===section)
 const room=places.indexOf(place)
 const walking=section==='walk'
 setWalking(walking)
 if(walking){
  document.body.classList.remove('inside')
  dialog.close()
  return
 }
 if(section!=='map'||currentRoom===undefined)enterRoom(room)
 if(place&&!detail){dialog.close();return}
 if(section==='campfire'){
  if(!dialog.open)dialog.showModal()
  document.querySelector('#back').textContent='← Village'
  document.querySelector('#back').onclick=dismiss
  article.innerHTML='<h2>Shrisay Shandilya</h2><h3>Incoming Siemens PLM intern · Summer 2027</h3><p>I study Electronics and Instrumentation at BITS Pilani, graduating in 2028. I build tools for evaluating AI agents and work on multilingual model safety.</p><p>For a quick tour, start with the project I built to track my own spending, or explore our research on Romanized Hindi.</p>'
  row(projects[0],'personal-projects/kangal')
  row(paper,'research/romanized-hindi-and-llm-safety')
  dialog.scrollTop=0
  return
 }
 if(section==='map'){
  if(!dialog.open)dialog.showModal()
  document.querySelector('#back').textContent='← Village'
  document.querySelector('#back').onclick=dismiss
  article.innerHTML='<h2>Village map</h2>'
  places.forEach(([title,items])=>row({title,summary:items.map(item=>item.title).slice(0,3).join(' · ')},slug(title)))
  dialog.scrollTop=0
  return
 }
 if(!place){dialog.close();return}
 if(!dialog.open)dialog.showModal()
 const items=place[1]
 const item=items.find(o=>slug(o.title)===detail)
 const shelf=rooms[room].objects.find(o=>slug(o.label)===detail)
 const parent=rooms[room].objects.find(o=>o.items.length>1&&o.items.some(i=>items[i]===item))
 document.querySelector('#back').textContent=parent?'← '+parent.label:'← '+rooms[room].name
 document.querySelector('#back').onclick=()=>location.hash=parent?section+'/'+slug(parent.label):section
 article.classList.remove('pitch')
 article.innerHTML='<h2>'+ (item?item.title:place[0])+'</h2>'
 if(!item){
  if(!shelf){location.hash=section;return}
  article.innerHTML='<h2>'+shelf.label+'</h2>'
  const books=document.createElement('section')
  books.className='books'
  article.append(books)
  shelf.items.forEach(i=>{
   const button=document.createElement('button')
   button.textContent=items[i].title
   button.onclick=()=>location.hash=section+'/'+slug(items[i].title)
   books.append(button)
  })
 }else{
  article.innerHTML+='<h3>'+item.summary+'</h3>'
  if(item.body)article.innerHTML+=items===courses?'<ul>'+item.body.map(s=>'<li>'+s+'</li>').join('')+'</ul>':item.body.map(s=>'<p>'+s+'</p>').join('')
  for(const [name,url] of Object.entries(item.links||{}))article.innerHTML+=pageLink(name,url)
  if(item.related){
   const rel=item.related
   article.innerHTML+='<h3>Related work</h3>'
   if(rel===dairy)article.innerHTML+='<details><summary>'+rel.title+'</summary>'+rel.body.map(s=>'<p>'+s+'</p>').join('')+'</details>'
   else row(rel,slug(research.includes(rel)?'Research':'Personal projects')+'/'+slug(rel.title))
  }
  if(item.slides)slides()
  if(item.game)play(item.game)
 }
 dialog.scrollTop=0
}
function slides(){
 article.classList.add('pitch')
 const story=document.createElement('section')
 story.append(...article.children)
 article.append(story)
 let index=0
 article.insertAdjacentHTML('beforeend','<section class="deck"><div><button>← Previous</button><strong></strong><button>Next →</button></div><img alt="Peerformance pitch"><nav aria-label="Choose a slide"></nav></section>')
 const box=article.querySelector('.deck')
 const buttons=box.querySelectorAll('button')
 const captions=['Peerformance','The problem','Our proposal','Team workflows','AI and Bluetooth','Alternatives','Pilot plan','Revenue model','Our team']
 const thumbs=captions.map((title,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<img src="deck'+i+'.webp" alt="'+title+'">'
  b.onclick=()=>{index=i;show()}
  box.querySelector('nav').append(b)
  return b
 })
 function show(){
  box.querySelector('img').src='deck'+index+'.webp'
  box.querySelector('strong').textContent=captions[index]+' · '+(index+1)+'/9'
  thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  buttons[0].disabled=index===0
  buttons[1].disabled=index===8
 }
 buttons.forEach((b,i)=>b.onclick=()=>{index+=i?1:-1;show()})
 box.onkeydown=e=>{
  if(e.key==='ArrowLeft')buttons[0].click()
  if(e.key==='ArrowRight')buttons[1].click()
 }
 show()

}
function play(game){
 const box=document.createElement('div')
 box.className='play'
 article.append(box)
 if(game==='blocks'){
  box.style.display='grid';box.style.gridTemplateColumns='repeat(8,1fr)'
  for(let i=0;i<40;i++){
   const b=document.createElement('button')
   b.style.cssText='aspect-ratio:1;margin:0;padding:0;box-shadow:none'
   const colors=['#69c7ed','#73be4b','#a05c33','#8d94a6','#e5b354']
   let n=i<24?0:i<32?1:2
   b.setAttribute('aria-label','Change block '+(i+1))
   b.style.background=colors[n]
   b.onclick=()=>b.style.background=colors[n=(n+1)%colors.length]
   box.append(b)
  }
  return
 }
 if(game==='poker'){
  box.innerHTML='<div class="cards"></div><button>Deal again</button>'
  function deal(){
   const deck=Array.from({length:52},(_,i)=>i)
   box.firstChild.replaceChildren()
   for(let i=0;i<2;i++){
    const n=deck.splice(Math.floor(Math.random()*deck.length),1)[0]
    const card=document.createElement('div')
    const suit='♠♥♣♦'[Math.floor(n/13)]
    card.style.color='♥♦'.includes(suit)?'#bd232a':'#172237'
    card.innerHTML='<span>'+['A','2','3','4','5','6','7','8','9','10','J','Q','K'][n%13]+suit+'</span>'+suit
    box.firstChild.append(card)
   }
  }
  box.lastChild.onclick=deal
  deal()
 }else rally(box,game==='shuttle')
}
const sceneWidth=1672,sceneHeight=941
const buildings=[
 [355,642,438,310],[477,380,330,210],[1385,625,490,315],
 [1291,307,310,240],[622,219,216,135],[1078,223,229,130]
]
places.forEach(([title],i)=>{
 const b=document.createElement('button')
 b.className='house'
 const [x,y,w,h]=buildings[i]
 Object.assign(b.style,{left:x/sceneWidth*100+'%',top:y/sceneHeight*100+'%',width:w/sceneWidth*100+'%',height:h/sceneHeight*100+'%'})
 b.innerHTML='<span>'+title+'</span>'
 b.onclick=()=>location.hash=slug(title)
 town.append(b)
})
let returnToWalk=false
document.querySelector('#home').onclick=()=>location.hash='campfire'
document.querySelector('#exit').onclick=()=>location.hash=returnToWalk?'walk':''
document.querySelector('#mode').onclick=()=>location.hash=document.body.classList.contains('walking')?'':'walk'
window.addEventListener('hashchange',e=>{
 const previous=new URL(e.oldURL).hash
 if(previous==='#walk')returnToWalk=true
 if(!location.hash)returnToWalk=false
})
window.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(currentRoom>=0&&e.key==='Escape')document.querySelector('#exit').click()
 if(!location.hash&&e.key.toLowerCase()==='w')location.hash='walk'
})
function dismiss(){location.hash=currentRoom<0?(returnToWalk?'walk':''):slug(places[currentRoom][0])}
document.querySelector('#close').onclick=dialog.oncancel=dismiss
dialog.onclick=e=>{if(e.target===dialog) {
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
}}
document.querySelector('#night').onclick=e=>{
 e.target.textContent=document.body.classList.toggle('dark')?'☀ Day mode':'☾ Night mode'

}
window.onhashchange=render
document.querySelector('#map').onclick=()=>location.hash='map'
const viewport=document.querySelector('#viewport')
const scene=document.querySelector('#scene')
let drag
viewport.addEventListener('pointerdown',e=>{
 if(viewport.classList.contains('pan')&&e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft}
})
viewport.addEventListener('pointermove',e=>{
 if(!drag||!e.buttons)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.abs(dx)+Math.abs(dy)<8&&!drag.moved)return
 drag.moved=true
 viewport.setPointerCapture(e.pointerId)
 viewport.scrollLeft=drag.left-dx
})
viewport.addEventListener('pointerup',()=>drag=null)
viewport.addEventListener('pointercancel',()=>drag=null)

function fitVillage(){
 const width=viewport.clientWidth,height=viewport.clientHeight
 if(!width||!height)return
 // Scale the whole scene so the artwork and its buttons share one coordinate system.
 const ratio=sceneWidth/sceneHeight
 const w=Math.max(width,Math.ceil(height*ratio))
 const h=Math.max(height,Math.ceil(width/ratio))
 const inside=document.body.classList.contains('inside')
 // Buildings sit higher in the village than the exhibits in the rooms.
 const focus=inside ? 0.60 : 0.42
 const crop=Math.min(h-height,Math.max(0,Math.round(h*focus-height/2)))
 viewport.classList.toggle('pan',w>width)
 scene.style.width=w+'px'
 scene.style.height=h+'px'
 viewport.scrollLeft=Math.round((w-width)/2)
 viewport.scrollTop=crop
}
new ResizeObserver(fitVillage).observe(viewport)
let currentRoom
const objects=document.querySelector('#objects')
const land=document.querySelector('#land')
const sceneStatus=document.querySelector('#scene-status')
let sceneRequest=0
async function loadScene(index,room){
 const request=++sceneRequest
 const name=room?room.name:'Village'
 scene.classList.remove('scene-error')
 scene.classList.add('scene-loading')
 sceneStatus.textContent='Loading '+name+'…'
 land.alt=room?room.name:'Village road viewed from the watchtower'
 const file=room?'room'+index:'village'
 try{
  land.src=file+'.webp'
  try{
   await land.decode()
  }catch{
   if(request!==sceneRequest)return
   land.src=file+'.png'
   await land.decode()
  }
 }catch{
  if(request!==sceneRequest)return
  scene.classList.replace('scene-loading','scene-error')
  sceneStatus.textContent=name+' artwork couldn’t load.'
  return
 }
 if(request!==sceneRequest)return
 lightScene(index,land.src)
 viewport.classList.remove('preview')
 scene.classList.remove('scene-loading')
 sceneStatus.textContent=''
}
function enterRoom(index){
 const room=rooms[index]
 document.body.classList.toggle('inside',!!room)
 if(index===currentRoom&&!scene.classList.contains('scene-error'))return
 currentRoom=index
 objects.replaceChildren()
 loadScene(index,room)
 document.querySelector('#exit').textContent=room?(returnToWalk?'← Street · ':'← Watchtower · ')+room.name:''
 if(room){
  const [section,items]=places[index]
  for(const {label,x,y,w,h,items:ids} of room.objects){
   const b=document.createElement('button')
   b.className='house object'
   b.setAttribute('aria-label',label)
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
   b.innerHTML='<span>'+label+'</span>'
   b.onclick=()=>location.hash=slug(section)+'/'+slug(ids.length===1?items[ids[0]].title:label)
   objects.append(b)
  }
 }
 fitVillage()
}
const fire=document.querySelector('#fire')
groundLetters(fire)
fire.onclick=()=>location.hash='campfire'
for(let i=0;i<14;i++){
 const spark=document.createElement('i')
 spark.style.left=(i%7)*15+'%'
 spark.style.animationDelay=-(i*.31)+'s'
 spark.style.animationDuration=1.5+(i%4)*.4+'s'
 fire.append(spark)
}
render()
