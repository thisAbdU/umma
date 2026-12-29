import { useEffect, useState } from 'preact/hooks'
import { CALENDLY_URL, CONTACT_EMAIL, OFFERINGS } from '../data'
import { useThemeValue } from '../lib/theme'
import { Icon } from './Icon'

export function ContactForm({ service, active }: { service?: string; active?: boolean }) {
  if (CALENDLY_URL) return <Booking service={service} active={active} />
  return <EmailForm service={service} />
}

/**
 * Calendly inline embed. The chosen reason prefills the booking's first custom question.
 * The iframe mounts on the first open and stays mounted, so reopening is instant.
 */
function Booking({ service, active }: { service?: string; active?: boolean }) {
  const [reason, setReason] = useState(service ?? 'General consultation')
  const [opened, setOpened] = useState(Boolean(active))
  const theme = useThemeValue()

  useEffect(() => {
    if (service) setReason(service)
  }, [service])

  useEffect(() => {
    if (active) setOpened(true)
  }, [active])

  const src = `${CALENDLY_URL}?${new URLSearchParams({
    a1: reason,
    embed_domain: location.hostname,
    embed_type: 'Inline',
    hide_gdpr_banner: '1',
    // Survives even if the custom question is missing, so the reason is never lost.
    utm_content: reason,
    utm_source: 'website',
    // Honoured on paid Calendly plans; ignored elsewhere, which just leaves the default light widget.
    ...(theme === 'dark'
      ? { background_color: '111a2a', text_color: 'e6edf8', primary_color: '2f8bff' }
      : {}),
  })}`

  return (
    <div class="booking">
      <p class="muted">Tell us what it is about, then pick a time that suits you.</p>

      <div class="form">
        <label>
          <span>What do you need?</span>
          <select value={reason} onInput={(e) => setReason((e.target as HTMLSelectElement).value)}>
            <option>General consultation</option>
            {OFFERINGS.map((o) => (
              <option key={o.id}>{o.title}</option>
            ))}
          </select>
        </label>
      </div>

      {opened && <iframe class="calendly" src={src} title="Book a free consultation" />}

      <p class="muted booking__fallback">
        Calendar not loading?{' '}
        <a href={src} target="_blank" rel="noreferrer">Open the booking page</a>
        {CONTACT_EMAIL ? <> or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</> : '.'}
      </p>
    </div>
  )
}

function EmailForm({ service }: { service?: string }) {
  const [sent, setSent] = useState(false)

  const submit = (e: Event) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>
    const topic = fields.service
    const body = encodeURIComponent(
      `Hello Umritz IT Solutions,\n\n${topic}\n${fields.message}\n\n${fields.client}`,
    )

    if (CONTACT_EMAIL) {
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic)}&body=${body}`
    } else {
      const a = document.createElement('a')
      a.href = `data:text/plain;charset=utf-8,${body}`
      a.download = 'Umritz-project-brief.txt'
      a.click()
    }
    setSent(true)
  }

  return (
    <>
      <p class="muted">
        {CONTACT_EMAIL
          ? `We reply within one business day. This prepares an email to ${CONTACT_EMAIL}.`
          : 'Our contact details are being updated. Save your project brief here to share with us later.'}
      </p>

      <form class="form" onSubmit={submit}>
        <label>
          <span>Your name</span>
          <input name="client" required maxLength={100} autocomplete="name" placeholder="Abebe Bekele" />
        </label>

        <label>
          <span>What do you need?</span>
          <select name="service">
            <option>General consultation</option>
            {OFFERINGS.map((o) => (
              <option key={o.id} selected={o.title === service}>
                {o.title}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Project details</span>
          <textarea
            name="message"
            required
            maxLength={1200}
            rows={4}
            placeholder="Industry, number of users, tools you already use, and the first process you want to improve."
          />
        </label>

        <button class="btn btn--primary" type="submit">
          {CONTACT_EMAIL ? 'Open email app' : 'Download project brief'}
          <Icon name="arrow" size={18} />
        </button>

        {sent && (
          <p class="form__ok" role="status">
            <Icon name="check" size={18} /> Brief ready — check your downloads.
          </p>
        )}
      </form>
    </>
  )
}
