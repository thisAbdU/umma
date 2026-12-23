/**
 * Fade/slide elements in as they enter the viewport.
 * One shared observer over [data-reveal]; unobserves after the first reveal.
 * ponytail: CSS `animation-timeline: view()` replaces this entirely once
 * Firefox ships scroll-driven animations unflagged.
 */
export function observeReveals(root: ParentNode = document) {
  const targets = root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.setAttribute('data-shown', ''))
    return () => {}
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-shown', '')
        io.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  )

  targets.forEach((el) => io.observe(el))
  return () => io.disconnect()
}
