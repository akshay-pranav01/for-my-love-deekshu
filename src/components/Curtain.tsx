import {useEffect,useRef,useState} from 'react'
// Velvet drawn on canvas: folds bunch up as each drape is pulled, and the hem trails behind.
export default function Curtain({open}){
 const ref=useRef<HTMLCanvasElement>(null),[gone,setGone]=useState(false)
 useEffect(()=>{const c=ref.current!,x=c.getContext('2d')!;let id=0,start=0
  const W=c.width=innerWidth,H=c.height=innerHeight,half=W/2+2,ROWS=56
  const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2
  const clamp=v=>Math.max(0,Math.min(1,v))
  const draw=(now)=>{if(open&&!start)start=now;const t=start?(now-start)/3400:0;x.clearRect(0,0,W,H)
   for(const side of [0,1]){x.save();if(side){x.translate(W,0);x.scale(-1,1)}
    for(let r=0;r<ROWS;r++){const v=r/ROWS,p=ease(clamp((t-v*.22)/.78))
     const pinch=Math.exp(-(((v-.64)/.14)**2))*.08
     const w=half*(1-p*(.7+pinch-v*v*.05))+Math.sin(v*5+now/900)*3*v
     // after gathering, each drape glides off its own side; the hem trails a little behind the top
     const off=ease(clamp((t-.5-v*.14)/.6))*(w+40)
     x.save();x.translate(-off,0)
     const g=x.createLinearGradient(0,0,w,0)
     for(let i=0;i<=54;i++){const u=i/54,l=Math.sin(u*56+Math.sin(u*17)*2.4+Math.sin(v*3+u*9)*.5)
      g.addColorStop(u,`hsl(${322+l*6} 48% ${58+l*9+Math.max(0,l)**6*14-v*6}%)`)}
     x.fillStyle=g;x.fillRect(0,v*H,w,H/ROWS+1)
     x.fillStyle='#f3d9c8';x.fillRect(w-3,v*H,3,H/ROWS+1);x.restore()}
    x.restore()}
   // the valance lifts up and out of the top of the screen
   const lift=ease(clamp((t-.45)/.55))*160;x.save();x.translate(0,-lift)
   const s=W/8;for(let i=0;i<8;i++){const g=x.createLinearGradient(0,0,0,110);g.addColorStop(0,'#c77fb4');g.addColorStop(1,'#f2b4d6')
    x.fillStyle=g;x.beginPath();x.moveTo(i*s,0);x.lineTo((i+1)*s,0);x.lineTo((i+1)*s,52);x.quadraticCurveTo((i+.5)*s,140,i*s,52);x.fill()
    x.strokeStyle='#f3d9c8';x.lineWidth=4;x.beginPath();x.moveTo(i*s,52);x.quadraticCurveTo((i+.5)*s,140,(i+1)*s,52);x.stroke()}
   x.restore()
   if(t>1.3){setGone(true);return} id=requestAnimationFrame(draw)}
  id=requestAnimationFrame(draw);return ()=>cancelAnimationFrame(id)},[open])
 return gone?null:<canvas ref={ref} className="curtain" aria-hidden/>
}
