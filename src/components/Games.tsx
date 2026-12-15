import {useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {art} from './Art'
import confetti from 'canvas-confetti'
import {whatsapp} from '../config/deekshuData'
import {scratch as scratchSound,reward,celebrate} from './sfx'

export const boom=(colors=['#7E22CE','#F472B6','#E4BB55','#ffffff'])=>confetti({particleCount:150,spread:100,origin:{y:.65},colors,disableForReducedMotion:true,zIndex:200})

export function Card({text,n}){
 const ref=useRef<HTMLCanvasElement>(null),[done,setDone]=useState(false),moves=useRef(0),last=useRef(null),[sent,setSent]=useState(''),t=[['#ffd6e8','#e3ccfa'],['#fbe0ef','#d9c8f7'],['#ffe3ef','#f0d4fb']][n%3]
 useEffect(()=>{const draw=()=>{const x=ref.current!.getContext('2d')!,g=x.createLinearGradient(0,0,220,300)
  ;['#e8c9f5','#fde2ef','#c9b3f2','#fff0f7','#f4bfdc'].forEach((v,i)=>g.addColorStop(i/4,v));x.fillStyle=g;x.fillRect(0,0,220,300)
  for(let i=0;i<700;i++){x.fillStyle=Math.random()<.5?'#ffffffaa':'#8a3fb833';x.fillRect(Math.random()*220,Math.random()*300,2,2)}
  x.fillStyle='#8a3fb8';x.font='32px Parisienne';x.textAlign='center';x.fillText('scratch me',110,156)}
  document.fonts.load('32px Parisienne').then(draw,draw)},[])
 const reveal=()=>{if(done)return;setDone(true);boom();reward()}
 const scratch=e=>{if(!e.buttons||done)return;const c=ref.current!,x=c.getContext('2d')!,r=c.getBoundingClientRect()
  const p=[(e.clientX-r.left)*220/r.width,(e.clientY-r.top)*300/r.height],q=last.current||p;last.current=p
  x.globalCompositeOperation='destination-out';x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(p[0]+.1,p[1]);x.stroke();if(Math.hypot(p[0]-q[0],p[1]-q[1])>1.5||e.type==='pointerdown')scratchSound()
  if(++moves.current%8)return
  const d=x.getImageData(0,0,220,300).data;let clear=0;for(let i=3;i<d.length;i+=64)if(!d[i])clear++
  if(clear/(d.length/64)>.6)reveal()}
 const claim=()=>{const msg=`Kazhudha, I’m claiming: ${text}`
  if(whatsapp)window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`)
  else navigator.clipboard.writeText(msg).then(()=>setSent('Copied'),()=>setSent('Screenshot this'))}
 return <div className={'pin'+(done?' won':'')}><div className="cover" style={{background:`linear-gradient(160deg,${t[0]},${t[1]})`}}>{art[n-1]}</div>
  <div className="pinbody"><strong>{text}</strong><div className="by"><i>A</i><span>Achu</span><button className="save" disabled={!done} onClick={claim}>{sent||'Claim'}</button></div></div>
  <canvas ref={ref} width={220} height={300} className={done?'gone':''} tabIndex={done?-1:0} aria-label="Scratch card, press Enter to reveal"
   onKeyDown={e=>e.key==='Enter'&&reveal()} onPointerDown={e=>{last.current=null;scratch(e)}} onPointerMove={scratch}/></div>
}
const taunts=['No','Nice try, Mutta Bonda!','Error 404: No not found','Are you sure?','Catch me if you can!','Achu is too cute to say no!']
export function Dodge(){
 const [n,setN]=useState(0),[pos,setPos]=useState({x:0,y:0}),[won,setWon]=useState(false),no=useRef<HTMLButtonElement>(null),dlg=useRef<HTMLDialogElement>(null),cool=useRef(0)
 const run=()=>{ if(Date.now()-cool.current<250) return; cool.current=Date.now(); setN(v=>v+1)
  const w=Math.min(innerWidth*.3,380); setPos(p=>({x:(p.x>0?-1:1)*(90+Math.random()*(w-90)),y:(Math.random()-.5)*220})) }
 const near=e=>{const r=no.current!.getBoundingClientRect(); if(Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<r.width/2+60) run()}
 return <section id="ask" onPointerMove={near}><span className="eyebrow">the final chapter</span><h2>Do you love Achu sooo much?</h2><p className="lede">Choose carefully. (There is only one right answer.)</p>
  <div className="choices">
   <motion.button className="btn glow yes" whileTap={{scale:.95}} animate={{scale:1+Math.min(n,8)*.08}} onClick={()=>{setWon(true);boom();celebrate();dlg.current!.showModal()}}>Yes!</motion.button>
   <motion.button ref={no} className="btn no" animate={pos} transition={{type:'spring',stiffness:350,damping:22}} onClick={run} onFocus={run}>{n?taunts[1+(n-1)%5]:'No'}</motion.button>
  </div>
  {won&&<motion.p className="reason" initial={{opacity:0,y:10,filter:'blur(6px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}}>I knew it.</motion.p>}
  <dialog ref={dlg}><span className="eyebrow">a letter for you</span><h3>My dearest Deekshu,</h3><p>I knew you’d say yes, though I did make the other button a bit difficult. Being far from you is hard, but loving you is the easiest thing I do. Until the next hug, keep these little promises and keep smiling.</p><p>Yours, Achu (your Kazhudha)</p><form method="dialog"><button className="btn small">Close</button></form></dialog>
 </section>
}
