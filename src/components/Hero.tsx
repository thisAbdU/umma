import { useEffect, useState } from 'preact/hooks'
import { Mark } from './Logo'
import { HERO_SLIDES } from '../data'
import { Icon } from './Icon'

const ROTATE_MS = 7000

export function Hero({ onContact }: { onContact: () => void }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % HERO_SLIDES.length), ROTATE_MS)
    return () => clearInterval(t)
  }, [paused])

  const slide = HERO_SLIDES[i]

  return (
    <section class="hero" id="home">
      <div class="hero__glow" aria-hidden="true" />
      <div class="hero__grid-bg" aria-hidden="true" />

      <div class="shell hero__inner">
        <div class="hero__copy">
          <span class="pill">
            <span class="pill__dot" /> Software engineering for growing businesses
          </span>

          <h1 key={i} class="hero__title">
            {slide.title}
            <span class="dot">.</span>
          </h1>

          <p key={`c${i}`} class="hero__lede">{slide.copy}</p>

          <div class="hero__actions">
            <a class="btn btn--primary" href="#solutions">
              Explore solutions <Icon name="arrow" size={18} />
            </a>
            <button class="btn btn--ghost" onClick={onContact}>
              Get in touch
            </button>
          </div>

          <div
            class="dots"
            role="tablist"
            aria-label="Highlights"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusIn={() => setPaused(true)}
            onFocusOut={() => setPaused(false)}
          >
            {HERO_SLIDES.map((s, n) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={n === i}
                aria-label={s.title}
                data-active={n === i}
                onClick={() => setI(n)}
              />
            ))}
          </div>

          <dl class="stats">
            <div><dt>Odoo &amp; ERPNext</dt><dd>Both platforms, one team</dd></div>
            <div><dt>Training &amp; handover</dt><dd>Your team runs it after go-live</dd></div>
            <div><dt>Cloud or on-site</dt><dd>You choose where data lives</dd></div>
          </dl>
        </div>

        <div class="hero__art">
          <HeroPanel slide={slide} index={i} />
        </div>
      </div>
    </section>
  )
}

/** Decorative product shot: a glass ERP dashboard that re-renders with each hero slide. */
function HeroPanel({ slide, index }: { slide: (typeof HERO_SLIDES)[number]; index: number }) {
  const { kpis, bars, rows } = slide.panel

  return (
    <div class="panel" key={index} aria-hidden="true">
      <div class="panel__chrome">
        <span class="panel__brand">
          <Mark size={20} />
          Umritz ERP
        </span>
        <span class="panel__live"><i />live</span>
      </div>

      <div class="panel__kpis">
        {kpis.map((k) => (
          <div key={k.label}>
            <span>{k.label}</span>
            <strong>{k.value}</strong>
            <em>{k.delta}</em>
          </div>
        ))}
      </div>

      <div class="panel__chart">
        {bars.map((b, n) => (
          <span key={n} style={{ height: `${b}%`, animationDelay: `${120 + n * 70}ms` }} />
        ))}
      </div>

      <ul class="panel__rows">
        {rows.map((r) => (
          <li key={r}><Icon name="check" size={13} /> {r}</li>
        ))}
      </ul>
    </div>
  )
}
