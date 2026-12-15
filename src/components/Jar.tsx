import {useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {vouchers} from '../config/deekshuData'
import {Card} from './Games'
export default function Jar(){
 const [phase,setPhase]=useState('idle'),[pick,setPick]=useState(-1),[last,setLast]=useState(-1),[turn,setTurn]=useState(0),shake=phase==='shake'
 const draw=()=>{let n;do n=Math.random()*vouchers.length|0;while(n===last);setLast(n);setPick(n);setTurn(t=>t+1);setPhase('shake');setTimeout(()=>setPhase('drawn'),3500)}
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
