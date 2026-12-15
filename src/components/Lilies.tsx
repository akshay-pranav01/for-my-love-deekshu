const petal='M0 0C-16-22-36-66-22-100C-14-122-4-132 2-146C8-126 26-108 26-84C28-50 12-20 0 0Z'
function Bloom({x,y,s,d}){return <g transform={`translate(${x} ${y}) scale(${s})`}>
 {[-62,62,0,-112,112,180].map((a,i)=><g key={a} className="tepal" style={{['--a' as any]:a+'deg',animationDelay:d+(i>2?0:.25)+'s'}}>
  <path d={petal} fill="url(#lp)" stroke="#d98ab5" strokeWidth=".8"/><path d="M0-6Q5-70 2-132" stroke="#c2568f" strokeWidth="2" fill="none" opacity=".55"/>
  {[0,1,2,3,4,5,6].map(k=><circle key={k} cx={(k%3-1)*7} cy={-30-k*7} r="1.5" fill="#a8326f"/>)}</g>)}
 <g className="stamen" style={{animationDelay:d+1.6+'s'}}>{[-40,-24,-8,8,24,40].map(a=><g key={a} transform={`rotate(${a})`}><path d="M0 0Q8-40 0-68" stroke="#b9c86a" strokeWidth="2.2" fill="none"/><ellipse cy="-70" rx="7" ry="3" fill="#b4561f"/></g>)}</g></g>}
export default function Lilies({side}){return <svg className={'lily '+side} viewBox="0 0 340 700" aria-hidden>
 <defs><radialGradient id="lp" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="140"><stop stopColor="#d8e59a"/><stop offset=".25" stopColor="#ef9cc6"/><stop offset=".7" stopColor="#fbd9ea"/><stop offset="1" stopColor="#fffafd"/></radialGradient></defs>
 {['M60 700C80 540 90 380 160 235','M60 700C120 600 200 540 228 455'].map(p=><path key={p} className="stem" pathLength={1} d={p} stroke="#5f7f45" strokeWidth="9" fill="none"/>)}
 <g fill="#6d8f4e" className="stamen"><path d="M74 590C20 540 8 470 12 420C58 466 88 520 74 590Z"/><path d="M86 520C150 500 180 440 186 392C130 414 94 462 86 520Z"/></g>
 <Bloom x={160} y={235} s={1} d={3}/><Bloom x={228} y={455} s={.7} d={3.6}/></svg>}
