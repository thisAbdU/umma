import { useEffect, useState } from 'preact/hooks'

/** Returns the id of the section currently closest to the top of the viewport. */
export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids.join()])

  return active
}
