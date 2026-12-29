import { useState } from 'preact/hooks'
import { CATEGORIES, FAQS, INDUSTRIES, SERVICES, WORK, type Category, type Offering } from '../data'
import { Card } from './Card'
import { Icon } from './Icon'
import { Mark, Wordmark } from './Logo'

function Eyebrow({ children }: { children: string }) {
  return <span class="eyebrow">{children}</span>
}

export function About() {
  return (
    <section class="section" id="about">
      <div class="shell split">
        <figure class="split__media" data-reveal>
          <img
            src="/team.webp"
            width="1200"
            height="800"
            alt="Three illustrated teammates, including two women wearing hijabs, collaborating at a laptop"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div data-reveal>
          <Eyebrow>About Umritz</Eyebrow>
          <h2>One system for your whole team</h2>
          <p>
            When sales, inventory and finance keep separate records, even a simple order can mean entering the same
            details three times. We connect those records so every team can follow an order from quotation to payment.
          </p>
          <p>
            We start by mapping how you work, then configure the software, migrate your data and train your staff in
            English or Amharic.
          </p>
          <ul class="checks">
            <li><Icon name="check" size={18} /> Process mapping before any configuration</li>
            <li><Icon name="check" size={18} /> Data migration with reconciled opening balances</li>
            <li><Icon name="check" size={18} /> Local support after go-live</li>
          </ul>
          <a class="link" href="#solutions">Explore industry solutions <Icon name="arrow" size={16} /></a>
        </div>
      </div>
    </section>
  )
}

export function Services({ onOpen }: { onOpen: (o: Offering) => void }) {
  return (
    <section class="section section--alt" id="services">
      <div class="shell">
        <header class="section__head" data-reveal>
          <Eyebrow>Our services</Eyebrow>
          <h2>How we can help</h2>
          <p class="section__lede">
            From a first website to a full ERP rollout — delivered, migrated and supported by a team on the ground.
          </p>
        </header>

        <div class="grid grid--3">
          {SERVICES.map((o) => <Card key={o.id} offering={o} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  )
}

export function Solutions({ onOpen }: { onOpen: (o: Offering) => void }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const shown = filter === 'all' ? INDUSTRIES : INDUSTRIES.filter((o) => o.category === filter)

  return (
    <section class="section" id="solutions">
      <div class="shell">
        <header class="section__head" data-reveal>
          <Eyebrow>Industries</Eyebrow>
          <h2>Software for your industry</h2>
          <p class="section__lede">Pick the work you do — we have already built most of it.</p>
        </header>

        <div class="filters" role="group" aria-label="Filter industry solutions" data-reveal>
          <button data-on={filter === 'all'} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All industries
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} data-on={filter === c.id} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <div class="grid grid--4">
          {shown.map((o) => <Card key={o.id} offering={o} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section class="section section--alt" id="work">
      <div class="shell">
        <header class="section__head" data-reveal>
          <Eyebrow>Our work</Eyebrow>
          <h2>Systems you can open right now</h2>
          <p class="section__lede">
            Every link below is a running demo, not a screenshot. Click through and try it.
          </p>
        </header>

        <div class="grid grid--3">
          {WORK.map((w) => (
            <a key={w.url} class="card" href={w.url} target="_blank" rel="noopener noreferrer" data-reveal>
              <span class="card__icon"><Icon name={w.icon} size={24} /></span>
              <h3>{w.title}</h3>
              <p>{w.blurb}</p>
              <span class="card__more">Open demo <Icon name="arrow" size={16} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section class="section" id="faq">
      <div class="shell faq">
        <header data-reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2>Common questions</h2>
          <p class="section__lede">Still unsure? A free consultation answers the rest.</p>
        </header>

        <div class="faq__list" data-reveal>
          {FAQS.map((f) => (
            <details key={f.q} name="faq">
              <summary>
                {f.q}
                <span class="faq__chev" aria-hidden="true"><Icon name="arrow" size={18} /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cta({ onContact }: { onContact: () => void }) {
  return (
    <section class="section">
      <div class="shell">
        <div class="cta" data-reveal>
          <div>
            <h2>Tell us the first process you want to fix.</h2>
            <p>We will come back with an approach, a rough timeline and what it takes from your side.</p>
          </div>
          <button class="btn btn--light" onClick={onContact}>
            Request a quote <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

export function Footer({ onOpen, onContact }: { onOpen: (o: Offering) => void; onContact: () => void }) {
  return (
    <footer class="footer" id="contact">
      <div class="shell footer__grid">
        <div class="footer__brand">
          <a class="brand brand--light" href="#home">
            <Mark size={36} />
            <span><Wordmark /><small>IT Solutions</small></span>
          </a>
          <p>ERP, web and custom software for Ethiopian businesses.</p>
          <p class="footer__meta">
            <Icon name="map" size={16} /> Addis Ababa, Ethiopia
          </p>
          <button class="btn btn--primary btn--sm" onClick={onContact}>
            Request a quote <Icon name="arrow" size={16} />
          </button>
        </div>

        <nav aria-label="Services">
          <h3>Services</h3>
          {SERVICES.map((o) => (
            <button key={o.id} onClick={() => onOpen(o)}>{o.title}</button>
          ))}
        </nav>

        <nav aria-label="Industries">
          <h3>Industries</h3>
          {INDUSTRIES.slice(0, 6).map((o) => (
            <button key={o.id} onClick={() => onOpen(o)}>{o.title}</button>
          ))}
          <a href="#solutions">All industries →</a>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="#work">Our work</a>
          <a href="#faq">FAQs</a>
          <button onClick={onContact}>Contact</button>
        </nav>
      </div>

      <div class="shell footer__end">
        <span>© {new Date().getFullYear()} Umritz IT Solutions</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
