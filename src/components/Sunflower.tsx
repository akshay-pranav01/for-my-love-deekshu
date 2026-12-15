import {useId} from 'react'

// Golden-angle (Fibonacci) seed spiral, the way real sunflower heads are packed.
const spiral = (n: number, R: number) => Array.from({length: n}, (_, i) => {
 const r = Math.sqrt((i + 1) / n) * R, a = (i + 1) * 2.39996
 return [r * Math.cos(a), r * Math.sin(a), (i + 1) / n] as const
})

// One petal, base near the disk and tip pointing up (-y).
const petal = (base: number, tip: number, w: number) =>
 `M0 ${-base}C${w} ${-base - (tip - base) * .25} ${w * 1.15} ${-base - (tip - base) * .7} 0 ${-tip}C${-w * 1.15} ${-base - (tip - base) * .7} ${-w} ${-base - (tip - base) * .25} 0 ${-base}Z`

const smallSeeds = spiral(90, 42)

/** Compact sunflower used on the curtain seal and the vinyl label. */
export default function Sunflower() {
 const id = useId().replace(/:/g, '')
 return <svg viewBox="-100 -100 200 200" aria-hidden>
  <defs>
   <linearGradient id={`p${id}`} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#e8930c"/><stop offset=".55" stopColor="#f8bf2e"/><stop offset="1" stopColor="#ffe08a"/></linearGradient>
   <radialGradient id={`d${id}`}><stop stopColor="#2a1406"/><stop offset=".7" stopColor="#4a2810"/><stop offset="1" stopColor="#7a4a1a"/></radialGradient>
  </defs>
  {[0, 1].map(l => Array.from({length: 24}, (_, k) =>
   <path key={l + '-' + k} d={petal(40, l ? 92 : 100, l ? 11 : 12)} fill={l ? `url(#p${id})` : '#e0900f'} opacity={l ? 1 : .9} transform={`rotate(${k * 15 + l * 7.5})`}/>))}
  <circle r="46" fill={`url(#d${id})`}/>
  {smallSeeds.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" fill="#b07a3c" opacity=".55"/>)}
 </svg>
}

const heroSeeds = spiral(420, 55)
const layers = [
 {n: 26, base: 52, tip: 99, w: 12.5, off: 0, fill: 'b', delay: 0},
 {n: 26, base: 52, tip: 93, w: 11.5, off: 360 / 52, fill: 'm', delay: .18},
 {n: 22, base: 54, tip: 82, w: 10, off: 360 / 88, fill: 'f', delay: .36},
]

/**
 * The hero sunflower. Petals unfurl layer by layer when `open` turns true,
 * then the whole head keeps turning slowly. Content passed as children sits
 * still inside the seed disk while the flower rotates around it.
 */
export function BloomSunflower({open, children}: {open: boolean, children?: any}) {
 const id = useId().replace(/:/g, '')
 return <div className={'bloom' + (open ? ' open' : '')}>
  <div className="bloom-halo" aria-hidden/>
  <div className="bloom-turn" aria-hidden>
   <svg viewBox="-100 -100 200 200">
    <defs>
     <linearGradient id={`b${id}`} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#c86f06"/><stop offset=".6" stopColor="#ec9f17"/><stop offset="1" stopColor="#f9c445"/></linearGradient>
     <linearGradient id={`m${id}`} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#e08a0b"/><stop offset=".5" stopColor="#f7b928"/><stop offset="1" stopColor="#ffd968"/></linearGradient>
     <linearGradient id={`f${id}`} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#efa316"/><stop offset=".55" stopColor="#ffd04a"/><stop offset="1" stopColor="#fff0b0"/></linearGradient>
     <radialGradient id={`d${id}`}><stop stopColor="#1e0c03"/><stop offset=".55" stopColor="#3a1c08"/><stop offset=".86" stopColor="#5e3412"/><stop offset="1" stopColor="#8a5520"/></radialGradient>
     <radialGradient id={`s${id}`}><stop offset=".72" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".35"/></radialGradient>
    </defs>
    {layers.map((L, li) => Array.from({length: L.n}, (_, k) => {
     const a = k * 360 / L.n + L.off
     return <g key={li + '-' + k} transform={`rotate(${a})`}>
      <path className="petal" style={{['--d' as any]: `${L.delay + (k % L.n) * .022}s`}} d={petal(L.base, L.tip, L.w)} fill={`url(#${L.fill}${id})`}/>
      <path className="petal vein" style={{['--d' as any]: `${L.delay + (k % L.n) * .022}s`}} d={`M0 ${-L.base - 4}L0 ${-L.tip + 10}`} stroke="#b8650a" strokeOpacity=".28" strokeWidth=".7" fill="none"/>
     </g>
    }))}
    <g className="disk">
     <circle r="58" fill={`url(#d${id})`}/>
     {Array.from({length: 64}, (_, k) => <circle key={k} cx={Math.cos(k * .0982) * 56} cy={Math.sin(k * .0982) * 56} r="1.7" fill="#d89a2a" opacity=".75"/>)}
     {heroSeeds.map(([x, y, t], i) => <circle key={i} cx={x} cy={y} r={.9 + t * 1.3} fill={t > .8 ? '#9c6a2c' : '#6b4320'} opacity={.35 + t * .45}/>)}
     <circle r="58" fill={`url(#s${id})`}/>
    </g>
   </svg>
  </div>
  <div className="bloom-core">{children}</div>
 </div>
}
