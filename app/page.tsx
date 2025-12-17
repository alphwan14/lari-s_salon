import { Hero } from '@/components/home/Hero'
import { Section } from '@/components/Section'
import { FeaturedStyles } from '@/components/home/FeaturedStyles'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Gallery } from '@/components/home/Gallery'
import { Testimonials } from '@/components/home/Testimonials'
import { ClickableLink } from '@/components/ui/ClickableLink'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Section title="Trending Hairstyles" subtitle="Featured Styles">
        <FeaturedStyles />
      </Section>
      <Section title="Why Choose Us" subtitle="Our Promise">
        <WhyChooseUs />
      </Section>
      <Section title="Gallery" subtitle="Real Client Looks">
        <Gallery />
      </Section>
      <Section>
        <div className="card mx-auto max-w-3xl p-8 text-center">
          <h3 className="text-2xl font-bold">Book Your Appointment Today</h3>
          <p className="mt-2 text-gray-600">Fast, easy, and affordable — chat with us on WhatsApp.</p>
          <ClickableLink href="/booking" className="btn-primary mt-5 inline-flex" trackCurrentPage>Book Now</ClickableLink>
        </div>
      </Section>
    </main>
  )
}


