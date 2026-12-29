import { useEffect, useState } from 'preact/hooks'
import { INDUSTRIES, SERVICES, type Offering } from '../data'
import { useTheme } from '../lib/theme'
import { useScrollSpy } from '../lib/useScrollSpy'
import { Icon } from './Icon'
import { Mark, Wordmark } from './Logo'

const SECTIONS = ['home', 'about', 'services', 'solutions', 'work', 'faq']

export function Header({
  onOpen,
  onContact,
  onSearch,
}: {
  onOpen: (o: Offering) => void
  onContact: () => void
  onSearch: () => void
}) {
  const [open, setOpen] = useState<'services' | 'solutions' | null>(null)
  const [stuck, setStuck] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const active = useScrollSpy(SECTIONS)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = (e: Event) => {
      if (!(e.target as HTMLElement).closest('.menu')) setOpen(null)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(null); setDrawer(false) }
    }
    addEventListener('click', close)
    addEventListener('keydown', esc)
    return () => { removeEventListener('click', close); removeEventListener('keydown', esc) }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', drawer)
  }, [drawer])

  const Dropdown = ({ id, label, items, all }: { id: 'services' | 'solutions'; label: string; items: Offering[]; all?: string }) => (
    <div class="menu" data-open={open === id}>
      <button
        class="nav__link"
        aria-expanded={open === id}
        onClick={() => setOpen(open === id ? null : id)}
      >
        {label}
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div class="menu__panel" role="menu">
        {items.map((o) => (
          <button key={o.id} class="menu__item" role="menuitem" onClick={() => { setOpen(null); onOpen(o) }}>
            <span class="menu__icon"><Icon name={o.icon} size={18} /></span>
            <span>
              <strong>{o.title}</strong>
              <small>{o.summary}</small>
            </span>
          </button>
        ))}
        {all && <a class="menu__all" href={all} onClick={() => setOpen(null)}>View all <Icon name="arrow" size={16} /></a>}
      </div>
    </div>
  )

  return (
    <>
      <div class="ticker">
        <span><Icon name="map" size={15} /> Addis Ababa, Ethiopia</span>
        <span class="ticker__sep" />
        <span><Icon name="chat" size={15} /> Support in Amharic &amp; English</span>
      </div>

      <header class="nav" data-stuck={stuck}>
        <div class="nav__inner">
          <a class="brand" href="#home">
            <Mark size={38} />
            <span>
              <Wordmark />
              <small>IT Solutions</small>
            </span>
          </a>

          <nav class="nav__links" aria-label="Main">
            <a class="nav__link" href="#home" aria-current={active === 'home'}>Home</a>
            <a class="nav__link" href="#about" aria-current={active === 'about'}>About</a>
            <Dropdown id="services" label="Services" items={SERVICES} />
            <Dropdown id="solutions" label="Industries" items={INDUSTRIES.slice(0, 8)} all="#solutions" />
            <a class="nav__link" href="#work" aria-current={active === 'work'}>Work</a>
            <a class="nav__link" href="#faq" aria-current={active === 'faq'}>FAQs</a>
          </nav>

          <div class="nav__actions">
            <button class="icon-btn" aria-label="Search services" onClick={onSearch}>
              <Icon name="search" size={19} />
            </button>
            <button class="icon-btn" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={toggleTheme}>
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} />
            </button>
            <button class="btn btn--primary btn--sm nav__cta" onClick={onContact}>
              Free consultation
            </button>
            <button class="icon-btn nav__burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)}>
              <Icon name={drawer ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawer && (
      <div class="drawer">
        <nav aria-label="Mobile">
          {[['#home', 'Home'], ['#about', 'About'], ['#services', 'Services'], ['#solutions', 'Industries'], ['#faq', 'FAQs']].map(
            ([href, label]) => (
              <a key={href} href={href} onClick={() => setDrawer(false)}>
                {label} <Icon name="arrow" size={18} />
              </a>
            ),
          )}
        </nav>
        <button class="btn btn--primary" onClick={() => { setDrawer(false); onContact() }}>
          Free consultation
        </button>
      </div>
      )}
    </>
  )
}
