import { useEffect, useRef } from 'preact/hooks'
import type { ComponentChildren } from 'preact'
import { Icon } from './Icon'

export function Modal({
  title,
  onClose,
  children,
  size = 'md',
  open = true,
}: {
  title: string
  onClose: () => void
  children: ComponentChildren
  size?: 'md' | 'lg'
  /** Keeps the dialog mounted while closed, so heavy children (an embed) survive a close. */
  open?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      class="modal"
      data-size={size}
      onClose={onClose}
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) dismisses.
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <div class="modal__inner">
        <header class="modal__head">
          <h2>{title}</h2>
          <button class="icon-btn" aria-label="Close" onClick={() => ref.current?.close()}>
            <Icon name="close" size={20} />
          </button>
        </header>
        <div class="modal__body">{children}</div>
      </div>
    </dialog>
  )
}
