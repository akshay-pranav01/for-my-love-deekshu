import {useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {traits,habits,names,reasons} from '../config/deekshuData'
import {boom} from './Games'
import {slotSpin,slotWin,jackpot} from './sfx'
const lists=[traits,habits,names],pick=a=>a[Math.random()*a.length|0]
export default function Arcade(){
 const [strips,setStrips]=useState(lists.map(l=>[l[0]])),[spin,setSpin]=useState(0),[busy,setBusy]=useState(false),[msg,setMsg]=useState('pull the lever'),n=useRef(0),jack=useRef(false)
 const go=()=>{if(busy)return;setBusy(true);setMsg('spinning…');jack.current=++n.current%5===0
  setStrips(s=>lists.map((l,i)=>[s[i][s[i].length-1],...Array.from({length:16+i*8},()=>pick(l))]));setSpin(v=>v+1);slotSpin(lists.map((_,i)=>1.6+i*.6))}
 const stop=()=>{if(!spin)return;setBusy(false);setMsg((jack.current?'Jackpot! ':'')+pick(reasons));if(jack.current){boom();jackpot()}else slotWin()}
 return <section id="slot"><span className="eyebrow">chapter three</span><h2>why Achu adores Mutta Bonda</h2><p className="lede">Pull the lever. Every fifth spin is a jackpot.</p>
  <div className="cab"><div className="marquee">love machine</div>
   <div className="screen">{strips.map((s,i)=><div className="win" key={i}><motion.div key={spin} initial={{y:0}} animate={{y:-(s.length-1)*150}} transition={{duration:spin?1.6+i*.6:0,ease:[.15,.7,.2,1.04]}} onAnimationComplete={i===2?stop:undefined}>{s.map((t,k)=><span key={k}>{t}</span>)}</motion.div></div>)}</div>
   <p className="readout" aria-live="polite">{msg}</p>
   <div className="deckpanel"><i className="stick"/><button className="push" onClick={go} disabled={busy}>spin</button><i className="coin"/></div>
   <button className="arm" aria-label="Pull the lever" onClick={go}><motion.span animate={{rotateX:busy?150:0}} transition={{type:'spring',stiffness:170,damping:13}}><b/></motion.span></button>
  </div></section>
}
