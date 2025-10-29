import { Section } from '@/components/Section'

export default function AboutPage() {
  return (
    <main>
      <Section title="About Lari's Salon" subtitle="Our Story">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-gray-700">
            Founded in Mombasa, Lari's Salon is trusted by hundreds of happy clients. We focus on professional care, modern trends, and a warm Kenyan welcome. Karibu sana!
          </p>
          <p className="text-gray-700">
            Our mission is to empower confidence through beautiful, healthy hair. We believe in affordability, quality, and community.
          </p>
          <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
            <iframe
              title="Salon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63822.47699618602!2d39.606!3d-4.0435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184013b630b3b2d1%3A0x8b7a6d8c1f8f0b6!2sMombasa!5e0!3m2!1sen!2ske!4v1695135600000"
              width="100%"
              height="360"
              loading="lazy"
              style={{ border: 0 }}
            />
          </div>
          <div className="text-center">
            <a href="/booking" className="btn-primary">Visit Us</a>
          </div>
        </div>
      </Section>
    </main>
  )
}


