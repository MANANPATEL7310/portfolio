import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

export interface ImageViewerModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  imageUrl: string | null
  imageAlt: string
}

export function ImageViewerModal({
  isOpen,
  onClose,
  title,
  subtitle,
  imageUrl,
  imageAlt,
}: ImageViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const pressedOutsideRef = useRef(false)
  const headingId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const isPointerOutsideDialog = (clientX: number, clientY: number) => {
    const dialog = dialogRef.current
    if (!dialog) return false
    const rect = dialog.getBoundingClientRect()
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onPointerDown={(e) => {
        if (!('closedBy' in HTMLDialogElement.prototype)) {
          pressedOutsideRef.current = isPointerOutsideDialog(e.clientX, e.clientY)
        }
      }}
      onPointerUp={(e) => {
        if (
          !('closedBy' in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isPointerOutsideDialog(e.clientX, e.clientY)
        ) {
          onClose()
        }
        pressedOutsideRef.current = false
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="portfolio-modal portfolio-image-modal"
    >
      <div className="flex flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <h1 id={headingId} className="portfolio-section-title truncate">
              {title}
            </h1>
            {subtitle ? <p className="portfolio-muted-text mt-0.5">{subtitle}</p> : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="portfolio-btn portfolio-btn-ghost px-2 py-2 shrink-0"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="p-4 sm:p-5">
          {imageUrl ? (
            <div className="portfolio-card flex items-center justify-center">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="portfolio-image-preview"
              />
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  )
}
