import { useEffect, useId, useRef, useState } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { Button } from './Button'

export interface PdfViewerModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  pdfUrl: string | null
  fileName: string
  downloadLabel: string
  missingPdfMessage: string
}

interface PdfVerificationResult {
  url: string
  available: boolean
}

export function PdfViewerModal({
  isOpen,
  onClose,
  title,
  subtitle,
  pdfUrl,
  fileName,
  downloadLabel,
  missingPdfMessage,
}: PdfViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const pressedOutsideRef = useRef(false)
  const headingId = useId()
  const [verification, setVerification] = useState<PdfVerificationResult | null>(null)

  // Sync open state with native <dialog>.showModal() / .close()
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  // Verify that pdfUrl resolves to an actual PDF rather than Vite's HTML SPA fallback
  useEffect(() => {
    if (!isOpen || !pdfUrl) return

    const controller = new AbortController()

    fetch(pdfUrl, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const contentType = res.headers.get('content-type')?.toLowerCase() ?? ''
        setVerification({
          url: pdfUrl,
          available: res.ok && contentType.includes('pdf'),
        })
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setVerification({ url: pdfUrl, available: false })
        }
      })

    return () => controller.abort()
  }, [isOpen, pdfUrl])

  const checkState = !pdfUrl
    ? 'missing'
    : verification?.url === pdfUrl
      ? verification.available
        ? 'available'
        : 'missing'
      : 'checking'

  // Light-dismiss fallback for browsers without native `closedby="any"` support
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
      className="portfolio-modal"
    >
      <div className="flex flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <h1 id={headingId} className="portfolio-section-title truncate">
              {title}
            </h1>
            {subtitle ? <p className="portfolio-muted-text mt-0.5">{subtitle}</p> : null}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {checkState === 'available' && pdfUrl ? (
              <>
                <Button
                  variant="secondary"
                  href={pdfUrl}
                  target="_blank"
                  aria-label={`Open ${title} in new tab`}
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open</span>
                </Button>
                <Button
                  variant="primary"
                  href={pdfUrl}
                  download={fileName}
                  aria-label={downloadLabel}
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{downloadLabel}</span>
                </Button>
              </>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="portfolio-btn portfolio-btn-ghost px-2 py-2"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-5">
          {checkState === 'available' && pdfUrl ? (
            <iframe
              src={pdfUrl}
              title={title}
              className="portfolio-pdf-frame"
            />
          ) : (
            <div className="portfolio-card flex flex-col items-center justify-center text-center py-12 gap-3">
              <FileText className="size-8 text-accent" aria-hidden="true" />
              <p className="portfolio-card-title">{title}</p>
              <p className="portfolio-muted-text max-w-md">
                {checkState === 'checking' ? 'Checking PDF document...' : missingPdfMessage}
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
