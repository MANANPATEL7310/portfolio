import { isValidElement, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import ReactMarkdown, { type Components } from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import { MermaidDiagram } from './MermaidDiagram'

export interface MarkdownViewerProps {
  content: string
}

function extractNodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join('')
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractNodeText(node.props.children)
  }
  return ''
}

function extractLanguage(className?: string): string {
  if (!className) return 'code'
  const match = /language-([\w-]+)/.exec(className)
  return match?.[1] ?? 'code'
}

interface CodeBlockProps {
  language: string
  rawCode: string
  children: ReactNode
}

function CodeBlock({ language, rawCode, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="portfolio-code-block">
      <div className="portfolio-code-header">
        <span className="portfolio-muted-text font-mono uppercase">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code' : 'Copy code'}
          className="portfolio-btn portfolio-btn-ghost px-2 py-1 text-xs"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-success" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="portfolio-code-pre">{children}</pre>
    </div>
  )
}

const markdownComponents: Components = {
  pre({ children }) {
    if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
      const className = children.props.className
      const language = extractLanguage(className)
      const rawCode = extractNodeText(children.props.children).replace(/\n$/, '')

      if (language === 'mermaid') {
        return <MermaidDiagram chart={rawCode} />
      }

      return (
        <CodeBlock language={language} rawCode={rawCode}>
          {children}
        </CodeBlock>
      )
    }

    return <pre className="portfolio-code-pre">{children}</pre>
  },
  table({ children }) {
    return (
      <div className="overflow-x-auto my-4">
        <table>{children}</table>
      </div>
    )
  },
  img({ src, alt }) {
    return <img src={src} alt={alt ?? ''} loading="lazy" />
  },
  a({ href, children }) {
    const isExternal = Boolean(href && /^https?:\/\//i.test(href))
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  },
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <div className="portfolio-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
