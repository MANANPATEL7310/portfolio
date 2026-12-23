import { useEffect, useRef, useState } from 'react'
import { Award, Expand } from 'lucide-react'

export interface PdfThumbnailProps {
  pdfUrl: string | null
  title: string
  hoverLabel: string
}

interface ThumbnailState {
  url: string
  dataUrl: string | null
  status: 'loaded' | 'error'
}

const TARGET_RENDER_WIDTH = 640

export function PdfThumbnail({ pdfUrl, title, hoverLabel }: PdfThumbnailProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [thumbnail, setThumbnail] = useState<ThumbnailState | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || isVisible) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '150px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible || !pdfUrl) return

    let cancelled = false
    let destroyTask: (() => Promise<void>) | null = null

    const renderPageOne = async () => {
      try {
        const headResponse = await fetch(pdfUrl, { method: 'HEAD' })
        const contentType = headResponse.headers.get('content-type')?.toLowerCase() ?? ''
        if (!headResponse.ok || !contentType.includes('pdf')) {
          if (!cancelled) {
            setThumbnail({ url: pdfUrl, dataUrl: null, status: 'error' })
          }
          return
        }

        const [pdfjs, workerMod] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])

        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default

        const loadingTask = pdfjs.getDocument({ url: pdfUrl })
        destroyTask = () => loadingTask.destroy()

        const pdfDoc = await loadingTask.promise
        if (cancelled) {
          await loadingTask.destroy()
          return
        }

        const page = await pdfDoc.getPage(1)
        const baseViewport = page.getViewport({ scale: 1 })
        const scale = TARGET_RENDER_WIDTH / baseViewport.width
        const viewport = page.getViewport({ scale })

        const canvas = document.createElement('canvas')
        canvas.width = Math.round(viewport.width)
        canvas.height = Math.round(viewport.height)

        const context = canvas.getContext('2d')
        if (!context) {
          await loadingTask.destroy()
          if (!cancelled) {
            setThumbnail({ url: pdfUrl, dataUrl: null, status: 'error' })
          }
          return
        }

        await page.render({ canvas, canvasContext: context, viewport }).promise
        const dataUrl = canvas.toDataURL('image/png')

        await loadingTask.destroy()

        if (!cancelled) {
          setThumbnail({ url: pdfUrl, dataUrl, status: 'loaded' })
        }
      } catch {
        if (!cancelled) {
          setThumbnail({ url: pdfUrl, dataUrl: null, status: 'error' })
        }
      }
    }

    void renderPageOne()

    return () => {
      cancelled = true
      if (destroyTask) {
        void destroyTask()
      }
    }
  }, [isVisible, pdfUrl])

  const isCurrent = Boolean(pdfUrl && thumbnail?.url === pdfUrl)
  const previewSrc = isCurrent && thumbnail?.status === 'loaded' ? thumbnail.dataUrl : null
  const isError = !pdfUrl || (isCurrent && thumbnail?.status === 'error')

  return (
    <div ref={containerRef} className="portfolio-cert-preview">
      {previewSrc ? (
        <img
          src={previewSrc}
          alt={`${title} certificate preview`}
          className="portfolio-cert-canvas"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1.5 px-3 text-center">
          <Award className="size-6 text-accent" aria-hidden="true" />
          <span className="portfolio-muted-text">
            {isError ? title : 'Loading preview...'}
          </span>
        </div>
      )}

      <span className="portfolio-cert-hover-badge" aria-hidden="true">
        <Expand className="size-3" />
        <span>{hoverLabel}</span>
      </span>
    </div>
  )
}
