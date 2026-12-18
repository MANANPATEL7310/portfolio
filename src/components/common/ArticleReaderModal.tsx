import { useEffect, useId, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { LearningArticle } from '@/types'
import { Badge } from './Badge'
import { Button } from './Button'

export interface ArticleReaderModalProps {
  article: LearningArticle | null
  onClose: () => void
}

export function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const pressedOutsideRef = useRef(false)
  const headingId = useId()
  const isOpen = article !== null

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
      className="portfolio-modal"
    >
      {article ? (
        <article className="flex flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <Badge variant="accent">{article.category}</Badge>
                <span className="portfolio-muted-text">
                  {article.date} · {article.readTime}
                </span>
              </div>
              <h1 id={headingId} className="portfolio-section-title">
                {article.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="portfolio-btn portfolio-btn-ghost px-2 py-2 shrink-0"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </header>

          <div className="p-5 flex flex-col gap-4 overflow-y-auto">
            <p className="portfolio-body-text font-medium text-primary">
              {article.summary}
            </p>

            <div className="flex flex-col gap-3">
              {article.content.map((paragraph, idx) => (
                <p key={idx} className="portfolio-body-text">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>

              {article.externalUrl ? (
                <Button
                  variant="secondary"
                  href={article.externalUrl}
                  target="_blank"
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span>Read original</span>
                </Button>
              ) : null}
            </div>
          </div>
        </article>
      ) : null}
    </dialog>
  )
}
