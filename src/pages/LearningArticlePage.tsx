import { useEffect, useState } from 'react'
import { AlertCircle, ArrowLeft, ExternalLink } from 'lucide-react'
import { useLocation, useParams } from 'react-router-dom'
import {
  Badge,
  Button,
  Card,
  SectionHeader,
} from '@/components/common'
import { MarkdownViewer } from '@/components/common/MarkdownViewer'
import { usePortfolio } from '@/hooks'

interface MarkdownFetchResult {
  url: string
  status: 'loaded' | 'missing'
  content: string
}

interface LocationState {
  from?: string
}

export function LearningArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const { store } = usePortfolio()
  const { learning, siteConfig } = store

  const article = learning.items.find((item) => item.slug === slug)
  const markdownUrl = article?.markdownUrl ?? null

  const [fetchResult, setFetchResult] = useState<MarkdownFetchResult | null>(null)

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — ${siteConfig.brandName}`
    } else {
      document.title = `${learning.notFoundTitle} — ${siteConfig.brandName}`
    }
  }, [article, learning.notFoundTitle, siteConfig.brandName])

  useEffect(() => {
    if (!markdownUrl) return

    const controller = new AbortController()

    fetch(markdownUrl, { signal: controller.signal })
      .then(async (res) => {
        const contentType = res.headers.get('content-type')?.toLowerCase() ?? ''
        if (!res.ok || contentType.includes('text/html')) {
          setFetchResult({ url: markdownUrl, status: 'missing', content: '' })
          return
        }

        const text = await res.text()
        // Guard against Vite SPA fallback returning index.html for missing files
        if (text.trimStart().toLowerCase().startsWith('<!doctype html')) {
          setFetchResult({ url: markdownUrl, status: 'missing', content: '' })
          return
        }

        setFetchResult({ url: markdownUrl, status: 'loaded', content: text })
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setFetchResult({ url: markdownUrl, status: 'missing', content: '' })
        }
      })

    return () => controller.abort()
  }, [markdownUrl])

  const state = (location.state as LocationState | null) ?? null
  const from = state?.from
  const hasSafeFrom =
    typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')
  const cameFromHome = from === '/'
  const backTarget = hasSafeFrom ? from : learning.viewAllPath
  const backLabel = cameFromHome
    ? learning.backToHomeLabel
    : learning.backToLearningLabel

  if (!article) {
    return (
      <section className="portfolio-section text-center py-12">
        <SectionHeader
          title={learning.notFoundTitle}
          subtitle={learning.notFoundSubtitle}
          className="justify-center text-center"
        />
        <Button to={learning.viewAllPath} variant="primary">
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{learning.backToLearningLabel}</span>
        </Button>
      </section>
    )
  }

  const isLoading = Boolean(markdownUrl) && fetchResult?.url !== markdownUrl
  const hasLoadedMarkdown =
    Boolean(markdownUrl) &&
    fetchResult?.url === markdownUrl &&
    fetchResult.status === 'loaded'

  return (
    <article className="portfolio-section flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          to={backTarget}
          state={hasSafeFrom ? { restoreScroll: true } : undefined}
          variant="secondary"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </Button>

        {article.externalUrl ? (
          <Button href={article.externalUrl} target="_blank" variant="ghost">
            <span>Read original</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      <header className="flex flex-col gap-2 pb-4 border-b border-border">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{article.category}</Badge>
          <span className="portfolio-muted-text">
            {article.date} · {article.readTime}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-primary">
          {article.title}
        </h1>

        <p className="portfolio-body-text">{article.summary}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {article.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </header>

      {isLoading ? (
        <Card className="py-10 text-center">
          <p className="portfolio-muted-text">{learning.loadingMarkdownLabel}</p>
        </Card>
      ) : hasLoadedMarkdown && fetchResult ? (
        <MarkdownViewer content={fetchResult.content} />
      ) : (
        <div className="flex flex-col gap-4">
          <Card className="flex items-center gap-2 text-warning">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            <p className="text-xs">{learning.missingMarkdownLabel}</p>
          </Card>

          <div className="flex flex-col gap-3">
            {article.content.map((paragraph, idx) => (
              <p key={idx} className="portfolio-body-text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}
