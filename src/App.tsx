import { useEffect, useState } from 'preact/hooks'
import { CALENDLY_URL, type Offering } from './data'
import { observeReveals } from './lib/reveal'
import { ContactForm } from './components/ContactForm'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Icon } from './components/Icon'
import { Modal } from './components/Modal'
import { SearchPanel } from './components/SearchPanel'
import { About, Cta, Faq, Footer, Services, Solutions, Work } from './components/Sections'

type Dialog =
  | { kind: 'offering'; offering: Offering }
  | { kind: 'contact'; service?: string }
  | { kind: 'search' }
  | null

export function App() {
  const [dialog, setDialog] = useState<Dialog>(null)

  const openOffering = (offering: Offering) => setDialog({ kind: 'offering', offering })
  const openContact = (service?: string) => setDialog({ kind: 'contact', service })
  const close = () => setDialog(null)

  // Content is static after mount; one pass wires up every reveal target.
  useEffect(() => observeReveals(), [])

  // Keyboard shortcut for search, the way every modern app does it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setDialog({ kind: 'search' })
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a class="skip" href="#main">Skip to content</a>

      <Header
        onOpen={openOffering}
        onContact={() => openContact()}
        onSearch={() => setDialog({ kind: 'search' })}
      />

      <main id="main">
        <Hero onContact={() => openContact()} />
        <About />
        <Services onOpen={openOffering} />
        <Solutions onOpen={openOffering} />
        <Work />
        <Faq />
        <Cta onContact={() => openContact()} />
      </main>

      <Footer onOpen={openOffering} onContact={() => openContact()} />

      {dialog?.kind === 'offering' && (
        <Modal title={dialog.offering.title} onClose={close}>
          <span class="modal__icon"><Icon name={dialog.offering.icon} size={26} /></span>
          <p class="lead">{dialog.offering.summary}</p>
          <p>{dialog.offering.detail}</p>
          <button class="btn btn--primary" onClick={() => openContact(dialog.offering.title)}>
            Request a quote <Icon name="arrow" size={18} />
          </button>
        </Modal>
      )}

      {(CALENDLY_URL || dialog?.kind === 'contact') && (
        <Modal title="Free consultation" onClose={close} size="lg" open={dialog?.kind === 'contact'}>
          <ContactForm
            service={dialog?.kind === 'contact' ? dialog.service : undefined}
            active={dialog?.kind === 'contact'}
          />
        </Modal>
      )}

      {dialog?.kind === 'search' && (
        <Modal title="Search" onClose={close} size="lg">
          <SearchPanel onOpen={openOffering} />
        </Modal>
      )}
    </>
  )
}
