import { useEffect, useId, useState } from 'react'
import { useTheme } from '@/hooks'

export interface MermaidDiagramProps {
  chart: string
}

interface RenderedDiagram {
  chart: string
  theme: string
  svg: string | null
  error: boolean
}

function readPaletteVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const { theme, isDark } = useTheme()
  const rawId = useId()
  const baseId = `mermaid-${rawId.replace(/:/g, '-')}`
  const [rendered, setRendered] = useState<RenderedDiagram | null>(null)

  useEffect(() => {
    let cancelled = false

    const renderDiagram = async () => {
      try {
        const { default: mermaid } = await import('mermaid')

        const bgCard = readPaletteVar('--palette-bg-card')
        const bgInput = readPaletteVar('--palette-bg-input')
        const bgSection = readPaletteVar('--palette-bg-section')
        const border = readPaletteVar('--palette-border')
        const textPrimary = readPaletteVar('--palette-text-primary')
        const textSecondary = readPaletteVar('--palette-text-secondary')
        const accent = readPaletteVar('--palette-accent')

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            darkMode: isDark,
            background: bgCard,
            primaryColor: bgInput,
            primaryTextColor: textPrimary,
            primaryBorderColor: accent,
            secondaryColor: bgSection,
            secondaryTextColor: textSecondary,
            secondaryBorderColor: border,
            tertiaryColor: bgCard,
            tertiaryTextColor: textPrimary,
            lineColor: accent,
            textColor: textPrimary,
            mainBkg: bgInput,
            nodeBorder: accent,
            clusterBkg: bgSection,
            clusterBorder: border,
            fontFamily: readPaletteVar('--token-font-sans'),
          },
        })

        const renderId = `${baseId}-${theme}`
        const { svg } = await mermaid.render(renderId, chart)

        if (!cancelled) {
          setRendered({ chart, theme, svg, error: false })
        }
      } catch {
        if (!cancelled) {
          setRendered({ chart, theme, svg: null, error: true })
        }
      }
    }

    void renderDiagram()

    return () => {
      cancelled = true
    }
  }, [baseId, chart, isDark, theme])

  const isCurrent = rendered?.chart === chart && rendered?.theme === theme

  if (isCurrent && rendered.error) {
    return (
      <div className="portfolio-code-block">
        <div className="portfolio-code-header">
          <span className="portfolio-badge-warning">Mermaid diagram preview unavailable</span>
        </div>
        <pre className="portfolio-code-pre">
          <code>{chart}</code>
        </pre>
      </div>
    )
  }

  if (isCurrent && rendered.svg) {
    return (
      <div
        className="portfolio-mermaid-card"
        role="img"
        aria-label="Diagram"
        dangerouslySetInnerHTML={{ __html: rendered.svg }}
      />
    )
  }

  return (
    <div className="portfolio-mermaid-card">
      <p className="portfolio-muted-text">Rendering diagram...</p>
    </div>
  )
}
