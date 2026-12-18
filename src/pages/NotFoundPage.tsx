import { Button, SectionHeader } from '@/components/common'

export function NotFoundPage() {
  return (
    <section className="portfolio-section text-center py-12">
      <SectionHeader
        title="Page Not Found"
        subtitle="The page you requested does not exist."
        className="justify-center text-center"
      />
      <Button to="/" variant="primary">
        Back to Home
      </Button>
    </section>
  )
}
