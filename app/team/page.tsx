import team from '@/data/team.json'
import Image from 'next/image'
import { Section } from '@/components/Section'
import { Card, CardContent } from '@/components/ui/Card'

export default function TeamPage() {
  return (
    <main>
      <Section title="Our Stylists" subtitle="Meet the team">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map(s => (
            <Card key={s.id} className="overflow-hidden">
              <div className="relative h-56 w-full">
                <Image src={s.image} alt={s.name} fill className="object-cover" />
              </div>
              <CardContent className="py-5">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="text-sm text-gray-600">{s.specialty} • {s.experienceYears} yrs</p>
                <p className="mt-2 text-sm text-gray-700">{s.bio}</p>
                <p className="mt-1 text-xs text-emerald">Rating: {'★'.repeat(Math.round(s.rating))}{'☆'.repeat(5 - Math.round(s.rating))}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  )
}


