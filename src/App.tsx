import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,motion,MotionConfig} from 'framer-motion'
import {photos,song} from './config/deekshuData'
import {Dodge} from './components/Games'
import Curtain from './components/Curtain'
import Lilies from './components/Lilies'
import Sunflower,{BloomSunflower} from './components/Sunflower'
import {Pig,Rabbit} from './components/Art'
import Jar from './components/Jar'
import Arcade from './components/Arcade'

const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

function Sparkles(){
 useEffect(()=>{ if(calm()) return; let last=0,n=0
  const f=(e:PointerEvent)=>{ if(e.timeStamp-last<55) return; last=e.timeStamp
   const s=document.createElement('i'); s.className='spark'; s.textContent=['◆','✦','♥','◆'][n++%4]
   s.style.left=e.clientX+'px'; s.style.top=e.clientY+'px'; s.style.color=['#f08ab8','#c58be8','#f6c453','#8fd0ff'][n%4]; s.style.setProperty('--dx',(Math.random()*30-15)+'px'); document.body.append(s); setTimeout(()=>s.remove(),800) }
  addEventListener('pointermove',f); return ()=>removeEventListener('pointermove',f) },[])
 return null
}


function Polaroid({p,i,neat,board}){
 const [flip,setFlip]=useState(false),[bad,setBad]=useState(false),drag=useRef(false)
 const cols=Math.ceil(photos.length/2), x=4+(i%cols)*(77/Math.max(1,cols-1)), y=Math.floor(i/cols)*50+2, j=((i*37)%11)-5
 return <motion.div className="pola" drag dragConstraints={board} whileDrag={{scale:1.08,zIndex:30}} whileHover={{zIndex:20}}
   key={String(neat)} style={{left:`${x+(neat?0:j*.8)}%`,top:`${y+(neat?0:j*.7)}%`}}
   initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1,rotate:neat?0:j*2}}
   onDragStart={()=>drag.current=true} onPointerDown={()=>drag.current=false}>
  <button aria-label={`Flip photo: ${p.caption}`} onClick={()=>!drag.current&&setFlip(!flip)}>
   <motion.span className="card3d" animate={{rotateY:flip?180:0}} transition={{type:'spring',stiffness:140,damping:18}}>
    <span className="face">{bad?<span className="ph">deekshu</span>:<img src={p.src} alt={p.caption} draggable={false} onError={()=>setBad(true)}/>}<em>{p.caption}</em></span>
    <span className="face back"><em>{p.note}</em><b>— Achu</b><Pig className="mini"/></span>
   </motion.span>
  </button>
 </motion.div>
}

const ease=[.22,1,.36,1] as const
const pages=[['home','home'],['wall','photos'],['cards','the jar'],['slot','reasons'],['ask','one question']]
export default function App(){
 const board=useRef(null),audio=useRef<HTMLAudioElement>(null),[page,setPage]=useState('home'),[neat,setNeat]=useState(false),[open,setOpen]=useState(false),[playing,setPlaying]=useState(false)
 const yt=song.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1]
 const play=()=>audio.current?.play().then(()=>setPlaying(true),()=>setPlaying(false))
 const start=()=>{setOpen(true);if(yt)setPlaying(true);else play()}
 const toggle=()=>{if(playing){audio.current?.pause();setPlaying(false)}else if(yt)setPlaying(true);else play()}
 const view={
  home:<header className="hero">{open&&<><Lilies side="left"/><Lilies side="right"/></>}
   <Pig className="cute pig"/><Rabbit className="cute rabbit"/>
   <BloomSunflower open={open}>
    <motion.div className="core-text" initial={{opacity:0,y:14,filter:'blur(10px)'}} animate={open?{opacity:1,y:0,filter:'blur(0px)',transitionEnd:{filter:'none'}}:{}} transition={{duration:1.1,delay:1.5,ease}}>
     <span className="eyebrow light">for Deekshu, with love</span>
     <h1><span>Welcome to your little universe,</span> Deekshu</h1>
     <p>Handcrafted with love by your favourite Kazhudha</p>
     <motion.button className="btn glow" whileHover={{scale:1.04}} whileTap={{scale:.96}} onClick={()=>setPage('wall')}>Enter the magic <span aria-hidden>→</span></motion.button>
    </motion.div>
   </BloomSunflower>
   <motion.small className="dest" initial={{opacity:0,y:10}} animate={open?{opacity:1,y:0}:{}} transition={{duration:.8,delay:2.4,ease}}><span aria-hidden>✈︎</span> Next stops: Sri Lanka and Greece</motion.small></header>,
  wall:<section><span className="eyebrow">chapter one</span><h2>our scrapbook</h2><p className="lede">Drag them around. Click one to read the back.</p>
   <div className="seg" role="group" aria-label="Arrange photos">{[[false,'Messy scrapbook'],[true,'Neat grid']].map(([v,t])=><button key={t as string} aria-pressed={neat===v} onClick={()=>setNeat(v as boolean)}>{neat===v&&<motion.i layoutId="seg" className="seg-pill" transition={{type:'spring',stiffness:420,damping:34}}/>}<span>{t}</span></button>)}</div>
   <div className="board" ref={board}>{photos.map((p,i)=><Polaroid key={i} {...{p,i,neat,board}}/>)}</div></section>,
  cards:<Jar/>,slot:<Arcade/>,ask:<Dodge/>}[page]
 return <MotionConfig reducedMotion="user"><Sparkles/><div className="aurora" aria-hidden><i/><i/><i/></div><Curtain open={open}/>
  <AnimatePresence>{!open&&<motion.button key="seal" className="seal" onClick={start} autoFocus aria-label="Open the gift" initial={{opacity:0,scale:.6}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.25,filter:'blur(6px)'}} transition={{duration:.7,ease}} whileHover={{scale:1.05}} whileTap={{scale:.95}}><Sunflower/><span><small>for Deekshu</small>open me</span></motion.button>}</AnimatePresence>
  <motion.nav style={{pointerEvents:open?'auto':'none'}} initial={{opacity:0,y:-20}} animate={open?{opacity:1,y:0}:{opacity:0,y:-20}} transition={{duration:.9,delay:open?2:0,ease}}>
   <span className="brand" aria-hidden><i>✦</i>D</span>
   <div className="tabs">{pages.map(([k,t])=><button key={k} className={k===page?'on':''} aria-current={k===page?'page':undefined} onClick={()=>setPage(k)}>{k===page&&<motion.i layoutId="tab" className="tab-pill" transition={{type:'spring',stiffness:420,damping:34}}/>}<span>{t}</span></button>)}</div>
   <div className="player"><button aria-label={playing?'Pause music':'Play music'} onClick={toggle}><span className={'rec'+(playing?' spin':'')}><Sunflower/></span><i className={'tone'+(playing?' on':'')}/></button>
    <small>{playing?'now playing':'paused'}</small>{!yt&&<input type="range" min="0" max="1" step=".05" defaultValue="1" aria-label="Volume" onChange={e=>{audio.current!.volume=+e.target.value}}/>}</div></motion.nav>
  <AnimatePresence mode="wait"><motion.main key={page} className="page" initial={{opacity:0,y:24,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)',transitionEnd:{filter:'none'}}} exit={{opacity:0,y:-16,filter:'blur(8px)'}} transition={{duration:.5,ease}}>{view}</motion.main></AnimatePresence>
  {yt?playing&&<iframe className="yt" title="Our song" allow="autoplay" src={`https://www.youtube.com/embed/${yt}?autoplay=1&loop=1&playlist=${yt}`}/>:<audio ref={audio} src={song} loop/>}
 </MotionConfig>
}
