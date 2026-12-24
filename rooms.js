const exhibit=(label,x,y,w,h,...items)=>({label,x,y,w,h,items})
const rooms=[
 {name:'Forge',objects:[
  exhibit('DevTrack',48,72,17,29,0),
  exhibit('FinBot CTF',64,50,16,43,1,2),
  exhibit('Mem0',82,72,19,26,3)
 ]},
 {name:'Workshop',objects:[
  exhibit('Kangal',13,77,17,32,0),
  exhibit('LinkRank',27,63,11,23,4),
  exhibit('Slack agent',44,60,20,20,3),
  exhibit('IndicMemoryBench',61,64,14,15,2),
  exhibit('UrAi Parser',78,46,15,30,1),
  exhibit('Chandrayaan',87,78,18,28,5)
 ]},
 {name:'Mason’s study',objects:[
  exhibit('CircuitEvolve',21,70,24,32,1),
  exhibit('Hindi safety paper',79,67,22,35,0)
 ]},
 {name:'Library',objects:[
  exhibit('AI & data',29,48,11,39,0,1,2,3,18),
  exhibit('Mathematics',42.5,48,10,39,4,5,6,19),
  exhibit('Signals & control',56,48,11,39,7,8,10,17),
  exhibit('Electronics',70,48,11,39,9,11,12,13,14,15,16)
 ]},
 {name:'Barn',objects:[
  exhibit('Nirmaan',49,41,17,22,0),
  exhibit('PIEDS grant',49,65,17,17,1)
 ]},
 {name:'Inn',objects:[
  exhibit('Poker',25,72,31,30,1),
  exhibit('Anime',34,46,16,30,5),
  exhibit('Minecraft',52,48,18,30,0),
  exhibit('Valorant',64,55,11,17,4),
  exhibit('Badminton',90,36,10,20,2),
  exhibit('Table tennis',83,69,23,22,3)
 ]}
]
