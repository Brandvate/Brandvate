import type { CSSProperties } from 'react'
import { ROW_ONE, ROW_TWO, type Logo } from '../data/toolLogos'

const CSS = `
.ll{--ll-h:clamp(26px,3vw,36px);--ll-gap:clamp(34px,4vw,56px);position:relative;overflow:hidden;padding:4px 0 20px;-webkit-mask-image:linear-gradient(to right,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)}
.ll__track{display:flex;width:max-content;animation:ll-scroll var(--ll-dur) linear infinite;will-change:transform}
.ll--rev .ll__track{animation-direction:reverse}
.ll:hover .ll__track{animation-play-state:paused}
.ll__list{display:flex;align-items:center;margin:0;padding:0;list-style:none}
.ll__item{position:relative;flex:0 0 auto;margin-right:var(--ll-gap);height:var(--ll-h);color:rgba(255,255,255,.7);transition:color .35s ease}
.ll__item svg{display:block;height:100%;width:auto;aspect-ratio:1/1;fill:currentColor;transition:transform .3s cubic-bezier(.4,0,.2,1)}
.ll__item:hover{color:var(--ll-c)}
.ll__item:hover svg{transform:scale(1.2)}
.ll__tip{position:absolute;top:100%;left:50%;margin-top:4px;font:500 11px/1.2 'Plus Jakarta Sans',system-ui,sans-serif;white-space:nowrap;color:#fff;opacity:0;translate:-50% 4px;pointer-events:none;transition:opacity .25s ease,translate .25s ease}
.ll__item:hover .ll__tip{opacity:.85;translate:-50% 0}
@keyframes ll-scroll{from{transform:translateX(0)}to{transform:translateX(-25%)}}
@media (prefers-reduced-motion:reduce){.ll__track{animation:none}}
`
function Row({ logos, label, seconds, reverse }: { logos: Logo[]; label: string; seconds: number; reverse?: boolean }) {
  // 4 identical copies; the track slides by exactly one copy (-25%) and then loops seamlessly
  return (
    <div className={`ll${reverse ? ' ll--rev' : ''}`} role="region" aria-label={label} style={{ '--ll-dur': `${seconds}s` } as CSSProperties}>
      <div className="ll__track">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="ll__list" aria-hidden={copy > 0 || undefined}>
            {logos.map((l) => (
              <li key={l.n} className="ll__item" style={{ '--ll-c': l.c } as CSSProperties}>
                <svg viewBox="0 0 24 24" role="img" aria-label={l.n}>
                  <path d={l.p} />
                </svg>
                <span className="ll__tip" aria-hidden="true">{l.n}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default function LogoLoop() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 pb-2 md:pb-4">
      <style>{CSS}</style>
      <Row logos={ROW_ONE} label="Marketing, automation and analytics tools" seconds={45} />
      <Row logos={ROW_TWO} label="Development, design and cloud tools" seconds={50} reverse />
    </div>
  )
}
