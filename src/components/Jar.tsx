import {useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {vouchers} from '../config/deekshuData'
import {Card} from './Games'
// Synthesised rattle: paper rolls clicking against glass, in bursts that match each 0.6s shake.
let ctx:AudioContext|null=null
function rattle(dur=3.5){try{
 ctx=ctx||new (window.AudioContext||(window as any).webkitAudioContext)();const a=ctx;a.resume?.()
 const t0=a.currentTime,len=a.sampleRate*.05,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0)
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(len*.12))
 const out=a.createGain();out.gain.setValueAtTime(.5,t0);out.gain.setValueAtTime(.5,t0+dur-.4);out.gain.linearRampToValueAtTime(0,t0+dur);out.connect(a.destination)
 for(let k=0;k<dur/.6;k++)for(let n=0;n<9;n++){const at=t0+k*.6+Math.random()*.45;if(at>t0+dur)continue
  const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain()
  src.buffer=buf;src.playbackRate.value=.7+Math.random()*.8;f.type='bandpass';f.frequency.value=1800+Math.random()*3200;f.Q.value=4
  g.gain.value=.25+Math.random()*.6;src.connect(f).connect(g).connect(out);src.start(at)}
}catch{}}
export default function Jar(){
 const [phase,setPhase]=useState('idle'),[pick,setPick]=useState(-1),[last,setLast]=useState(-1),[turn,setTurn]=useState(0),shake=phase==='shake'
 const draw=()=>{let n;do n=Math.random()*vouchers.length|0;while(n===last);setLast(n);setPick(n);setTurn(t=>t+1);setPhase('shake');rattle(3.5);setTimeout(()=>setPhase('drawn'),3500)}
 return <section><span className="eyebrow">chapter two</span><h2>a jar of little promises</h2><p className="lede">For all the dates the distance owes us.</p>
  <motion.div className="jar" animate={shake?{rotate:[0,-9,8,-7,9,-6,7,0],x:[0,-12,10,-8,9,-6,6,0]}:{rotate:0,x:0}} transition={{duration:.6,repeat:shake?Infinity:0}}>
   <div className="lid"/><div className="glass">{vouchers.map((_,i)=>!(phase==='drawn'&&i===pick)&&<i key={i} className={'roll'+(shake?' rattle':'')} style={{left:`${6+(i%4)*21+(i%3)*3}%`,bottom:`${5+Math.floor(i/4)*17}%`,rotate:`${(i*47)%70-35}deg`,animationDelay:`${i*37%90}ms`,['--c' as any]:['#e9c9f2','#f8c8da','#f6e2a8','#cfd9f7'][i%4]}}/>)}<span className="label">for Deekshu</span></div>
  </motion.div>
  <motion.button className="btn glow" whileHover={{scale:1.04}} whileTap={{scale:.96}} disabled={phase!=='idle'} onClick={draw}>{shake?'Shaking the jar…':'Pick your luck'}</motion.button>
  <AnimatePresence>{phase==='drawn'&&<motion.div className="drawn" initial={{opacity:0,backdropFilter:'blur(0px)'}} animate={{opacity:1,backdropFilter:'blur(18px)'}} exit={{opacity:0,backdropFilter:'blur(0px)'}}>
   <motion.div key={turn} initial={{y:260,scale:.3,rotate:-18}} animate={{y:0,scale:1,rotate:0}} transition={{type:'spring',damping:15,delay:.15}}><Card text={vouchers[pick]} n={pick+1}/></motion.div>
   <button className="btn small ghost" onClick={()=>setPhase('idle')}>Put it back in the jar</button></motion.div>}</AnimatePresence>
 </section>
}
