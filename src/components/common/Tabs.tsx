import { useRef, type KeyboardEvent } from 'react'

export interface TabOption<T extends string> {
  id: T
  label: string
}

export interface TabsProps<T extends string> {
  items: TabOption<T>[]
  activeId: T
  onChange: (id: T) => void
  ariaLabel: string
  idPrefix: string
  fullWidth?: boolean
  className?: string
}

export function Tabs<T extends string>({
  items,
  activeId,
  onChange,
  ariaLabel,
  idPrefix,
  fullWidth = false,
  className = '',
}: TabsProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])

  const selectByIndex = (index: number) => {
    const target = items[index]
    if (!target) return
    onChange(target.id)
    const el = buttonRefs.current[index]
    if (el) {
      el.focus()
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) return

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectByIndex((index + 1) % items.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectByIndex((index - 1 + items.length) % items.length)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectByIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectByIndex(items.length - 1)
    }
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`portfolio-tablist ${className}`.trim()}
    >
      {items.map((tab, index) => {
        const isSelected = tab.id === activeId
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[index] = el
            }}
            id={`${idPrefix}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => selectByIndex(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`${
              isSelected ? 'portfolio-tab-active' : 'portfolio-tab'
            } shrink-0 ${fullWidth ? 'flex-1' : ''}`.trim()}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
