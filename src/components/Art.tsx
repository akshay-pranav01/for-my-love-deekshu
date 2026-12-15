const P='#4b2a63',K='#f7a8c8',L='#cdb2f0',C='#ffe9c9',G='#f6d58f',W='#fff',B='#8fd0ff',s={stroke:P,strokeWidth:2.5,strokeLinejoin:'round' as const,strokeLinecap:'round' as const}
const S=c=><svg viewBox="0 0 100 100" aria-hidden><g {...s}>{c}</g></svg>
export const art=[
 S(<><path d="M50 66C28 66 14 56 14 48C24 38 40 40 50 47C60 40 76 38 86 48C86 56 72 66 50 66Z" fill={K}/><path d="M16 49C32 56 68 56 84 49" fill="none"/><path d="M76 14c-4-7-14-2-9 6l9 9 9-9c5-8-5-13-9-6z" fill={L}/></>),
 S(<><ellipse cx="50" cy="76" rx="32" ry="11" fill={L}/><ellipse cx="50" cy="58" rx="23" ry="9" fill={K}/><ellipse cx="50" cy="43" rx="14" ry="7" fill={C}/><path d="M72 30c10-14 20-10 20-10s0 14-14 18M20 30c-8-12-16-8-16-8s0 12 12 16" fill="#bfe3c0"/></>),
 S(<><rect x="12" y="32" width="76" height="52" rx="10" fill={L}/><rect x="30" y="22" width="22" height="12" rx="4" fill={K}/><circle cx="50" cy="58" r="18" fill={W}/><circle cx="50" cy="58" r="9" fill={K}/><circle cx="78" cy="42" r="3" fill={W}/></>),
 S(<><circle cx="50" cy="52" r="30" fill={W}/><circle cx="50" cy="52" r="19" fill={K}/><path d="M12 22v24M8 22v10c0 5 8 5 8 0V22M88 22c-8 4-8 18 0 24v32" fill="none"/></>),
 S(<><path d="M20 58h60l-8 28H28z" fill={K}/><circle cx="36" cy="46" r="13" fill={G}/><circle cx="62" cy="46" r="13" fill={G}/><circle cx="49" cy="30" r="13" fill={G}/></>),
 S(<><path d="M24 46h52l-7 42H31z" fill={K}/><path d="M20 46h60M26 30c8-10 14 8 22-2s14 8 24-2M70 8l-12 34M78 10l-12 34" fill="none"/></>),
 S(<><path d="M14 52h72c0 20-14 34-36 34S14 72 14 52z" fill={L}/><path d="M22 52c0-18 56-18 56 0z" fill={C}/><path d="M36 42c0-14 22-14 22 0z" fill="#e3b79a"/></>),
 S(<><circle cx="36" cy="60" r="24" fill={W}/><path d="M12 60h48c-3 18-12 24-24 24S15 78 12 60z" fill={K}/><circle cx="74" cy="64" r="16" fill="#f6a07a"/><path d="M72 30c10 2 14 12 10 20-10-2-14-12-10-20z" fill="#bfe3c0"/></>),
 S(<><rect x="14" y="40" width="72" height="46" rx="6" fill={L}/><path d="M14 40l8-16h14l-8 16M38 40l8-16h14l-8 16M62 40l8-16h14l-8 16" fill={K}/><path d="M50 52l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill={W}/></>),
 S(<><path d="M16 18h68a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H44L26 84V66h-10a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z" fill={W}/><path d="M50 58C30 46 34 30 46 32c4 1 4 6 4 6s0-5 4-6c12-2 16 14-4 26z" fill={K}/></>),
 S(<><circle cx="50" cy="54" r="32" fill={W}/><path d="M50 34v20l14 8" fill="none"/><path d="M38 14l12 8 12-8" fill={K}/></>),
 S(<><rect x="38" y="12" width="24" height="42" rx="12" fill={K}/><path d="M28 44c0 18 44 18 44 0M50 64v20M36 86h28M80 20v22M80 20l10 4" fill="none"/></>),
 S(<><g transform="rotate(-10 38 54)"><rect x="12" y="22" width="48" height="58" fill={W}/><rect x="17" y="27" width="38" height="36" fill={L}/></g><g transform="rotate(10 62 50)"><rect x="40" y="18" width="48" height="58" fill={W}/><rect x="45" y="23" width="38" height="36" fill={K}/></g></>),
 S(<><path d="M50 6l16 22-16 32-16-32z" fill={B}/><path d="M24 54l12 16-12 22-12-22zM76 54l12 16-12 22-12-22z" fill={B}/></>)]
export const Pig=({className=''})=><svg className={className} viewBox="0 0 100 100" aria-hidden><g {...s}>
 <path d="M22 36c-8-16 6-24 20-14zM78 36c8-16-6-24-20-14z" fill="#ffa6c9"/><circle cx="50" cy="56" r="34" fill="#ffc9df"/>
 <ellipse cx="50" cy="66" rx="16" ry="12" fill="#ff9bc2"/><circle cx="44" cy="66" r="2.4" fill={P}/><circle cx="56" cy="66" r="2.4" fill={P}/>
 <circle cx="36" cy="52" r="4" fill={P} stroke="none"/><circle cx="64" cy="52" r="4" fill={P} stroke="none"/><circle cx="24" cy="62" r="6" fill="#ff8fb8" stroke="none" opacity=".6"/><circle cx="76" cy="62" r="6" fill="#ff8fb8" stroke="none" opacity=".6"/></g></svg>
export const Rabbit=({className=''})=><svg className={className} viewBox="0 0 100 100" aria-hidden><g {...s}>
 <ellipse cx="34" cy="24" rx="10" ry="24" fill={W}/><ellipse cx="66" cy="24" rx="10" ry="24" fill={W}/><ellipse cx="34" cy="26" rx="4.5" ry="16" fill="#ffc2d9" stroke="none"/><ellipse cx="66" cy="26" rx="4.5" ry="16" fill="#ffc2d9" stroke="none"/>
 <circle cx="50" cy="66" r="30" fill={W}/><circle cx="38" cy="62" r="3.6" fill={P} stroke="none"/><circle cx="62" cy="62" r="3.6" fill={P} stroke="none"/><path d="M46 70h8l-4 5z" fill="#ff8fb8"/>
 <circle cx="29" cy="72" r="5.5" fill="#ff8fb8" stroke="none" opacity=".6"/><circle cx="71" cy="72" r="5.5" fill="#ff8fb8" stroke="none" opacity=".6"/></g></svg>
