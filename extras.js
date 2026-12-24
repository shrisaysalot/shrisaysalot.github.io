function rally(box,shuttle){
 box.innerHTML='<canvas width="480" height="300" tabindex="0" aria-label="Rally court"></canvas><button>Start rally</button>'
 const court=box.firstChild,button=box.lastChild,c=court.getContext('2d')
 let x=240,y=75,vx=60,vy=155,paddle=240,opponent=240,score=0,record=0,active=false,last=0
 const held=new Set()
 court.onpointermove=court.onpointerdown=e=>{paddle=Math.max(39,Math.min(441,(e.clientX-court.getBoundingClientRect().left)*480/court.clientWidth))}
 court.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){held.add(e.key);e.preventDefault()}}
 court.onkeyup=e=>held.delete(e.key)
 court.onblur=()=>held.clear()
 button.onclick=()=>{
  x=240;y=65;vx=75;vy=155;score=0;active=true
  button.textContent='Restart'
  court.focus()
 }
 function paint(now){
  if(!court.isConnected)return
  const dt=Math.min(.035,(now-last)/1000)
  last=now
  if(active){
   paddle=Math.max(39,Math.min(441,paddle+dt*390*(Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft')))))
   x+=vx*dt;y+=vy*dt
   if(x<13||x>467){vx=-vx;x=Math.max(13,Math.min(x,467))}
   opponent+=Math.min(1,dt*9)*(x-opponent)
   if(y<49&&vy<0){vy=-vy;vx=(Math.random()-.5)*255}
   if(y>=260&&vy>0&&Math.abs(paddle-x)<53&&y<277){
    score++;record=Math.max(record,score);vy=-Math.min(370,155+score*13);vx=(x-paddle)*4.7
   }
   if(y>300){active=false;button.textContent='Play again'}
  }
  c.fillStyle=shuttle?'#23795b':'#226191';c.fillRect(0,0,480,300)
  c.strokeStyle='#f6eee0';c.lineWidth=3;c.strokeRect(10,10,460,280)
  c.beginPath();c.moveTo(240,10);c.lineTo(240,290);c.stroke()
  c.fillStyle='#101f34';c.fillRect(10,146,460,9)
  c.fillStyle='#eee';c.fillRect(10,146,460,2)
  for(let i=12;i<470;i+=7)c.fillRect(i,149,1,6)
  for(const [pos,z,col] of [[opponent,37,'#ef8250'],[paddle,269,'#ffcf52']]){
   c.fillStyle='#142131';c.fillRect(pos-40,z-5,80,17)
   c.fillStyle=col;c.fillRect(pos-39,z-6,78,12)
  }
  c.fillStyle='#fff';c.font='bold 16px monospace';c.fillText('Rally '+score+'   Best '+record,18,29)
  if(shuttle){
   c.beginPath();c.moveTo(x,y);c.lineTo(x-9,y-Math.sign(vy)*18);c.lineTo(x+9,y-Math.sign(vy)*18);c.fill()
  }
  c.beginPath();c.arc(x,y,shuttle?5:8,0,Math.PI*2);c.fill()
  if(!active){
   c.fillStyle='#132737db';c.fillRect(0,100,480,92)
   c.fillStyle='white';c.textAlign='center'
   c.fillText(y>300?'Missed! Rally: '+score:'Move the paddle to return the '+(shuttle?'shuttle':'ball'),240,137)
   c.fillText('Mouse, touch or ← →',240,165);c.textAlign='left'
  }
  requestAnimationFrame(paint)
 }
 requestAnimationFrame(paint)
}
function nightScene(){
 const scene=document.querySelector('#scene')
 const layer=document.createElement('div')
 layer.id='nightSky'
 scene.append(layer)
}
nightScene()
const lamps=[
 [[64,50,43,13]],
 [[56,13,49,15],[76,46,16,7]],
 [[50,12,58,15],[50,48,18,6]],
 [[50,13,62,15]],
 [[51,13,64,15]],
 [[50,12,49,15],[52,54,39,13]]
]
const outdoor=[
 [8,23,18,15],[45,42,8,15],[42.3,65,12,15],[57.2,59.5,12,15],
 [53,32,6,15],[47,26,5,15],[52,26,5,15],[9.3,72,9,15],[23.7,75,9,15],
 [34,66,9,15],[71.4,67,10,15],[72.2,42,8,15],[78.4,42,8,15],[69.6,41,7,15],
 [36.5,45,7,15],[38.2,42,7,15],[29.5,43,7,15],[17.7,76,16,13],[58.6,46.5,13,15]
]
function lightScene(index,src){
 const scene=document.querySelector('#scene')
 let light=document.querySelector('#illumination')
 if(!light){
  light=document.createElement('div')
  light.id='illumination'
  scene.append(light)
 }
 const sources=lamps[index]||outdoor
 light.style.backgroundImage='url("'+src+'")'
 light.style.maskImage=sources.map(([x,y,size,power])=>'radial-gradient(ellipse '+size+'% '+size*1.65+'% at '+x+'% '+y+'%,rgba(0,0,0,'+power/15+') 0%,#0009 34%,#0004 67%,transparent 100%)').join(',')
 light.classList.toggle('forge',index===0)
}
function groundLetters(button){
 const letters={
 A:['01110','11011','11011','11111','11011','11011'],
 B:['11110','11011','11110','11011','11011','11110'],
 O:['01110','11011','11011','11011','11011','01110'],
 U:['11011','11011','11011','11011','11011','01110'],
 T:['11111','01110','01110','01110','01110','01110'],
 M:['110011','111111','111111','110011','110011','110011'],
 E:['11111','11000','11110','11000','11000','11111']
 }
 for(const word of ['ABOUT','ME']){
 const canvas=document.createElement('canvas')
 canvas.className=word.toLowerCase()
 canvas.width=word==='ABOUT'?142:66
 canvas.height=38
 const c=canvas.getContext('2d')
 let x=7
 c.transform(1,0,-.17,1,5,0)
 for(const ch of word){
  const shape=letters[ch]
  for(const [depth,color] of [[0,'#39462a'],[-1,'#c9c9ad']]){
   shape.forEach((row,y)=>[...row].forEach((value,i)=>{
    if(value==='0')return
    c.fillStyle=color
    if(depth===-1)c.fillStyle=['#d5d4bb','#c3c4aa','#b8bc9e'][(i+y)%3]
    const edge=depth===0?1:0
    c.fillRect(x+i*5-edge,4+y*4+depth-edge,5+edge*2,4+edge*2)
   }))
  }
  x+=shape[0].length*5+2
 }
 button.append(canvas)
 }
}
