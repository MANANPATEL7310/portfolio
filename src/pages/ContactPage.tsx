import { Card, SectionHeader } from '@/components/common'
import { usePortfolio } from '@/hooks'

export function ContactPage() {
  const { store } = usePortfolio()

  return (
    <section className="portfolio-section">
      <SectionHeader
        title={store.contact.pageTitle}
        subtitle={store.contact.pageSubtitle}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          {store.contact.infoCards.map((card) => (
            <Card key={card.id}>
              <p className="portfolio-card-title">{card.title}</p>
              {card.href ? (
                <a href={card.href} className="portfolio-link text-xs mt-1 inline-block">
                  {card.value}
                </a>
              ) : (
                <p className="portfolio-muted-text mt-1">{card.value}</p>
              )}
            </Card>
          ))}
        </div>

        <Card>
          <p className="portfolio-card-title">{store.contact.form.title}</p>
          <p className="portfolio-muted-text mt-2">
            Interactive Web3Forms submission & validation will be wired in Step 5.
          </p>
        </Card>
      </div>
    </section>
  )
}
