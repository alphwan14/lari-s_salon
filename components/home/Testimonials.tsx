'use client';

import testimonials from '@/data/testimonials.json'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/Card'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

export function Testimonials() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="py-20 bg-gradient-to-br from-brand-50 to-accent-50">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
            Client <span className="text-brand-600">Love</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our amazing clients have to say
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div key={t.id} variants={item}>
              <Card className="border-0 shadow-soft hover:shadow-elegant bg-white/80 backdrop-blur-sm rounded-3xl transition-all duration-500 group hover:bg-white">
                <CardContent className="p-8 relative">
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-200 group-hover:text-brand-300 transition-colors" />
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-2xl ring-2 ring-brand-200 group-hover:ring-brand-300 transition-all duration-300">
                      <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-display font-semibold text-gray-900">{t.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < t.rating ? 'text-gold-400 fill-current' : 'text-gray-300'}`}
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="text-sm text-gray-500 ml-2">({t.rating}.0)</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed italic relative z-10">
                    "{t.comment}"
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                      Verified Client • {new Date().toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-soft">
            <div className="text-3xl font-bold text-brand-600">4.9</div>
            <div className="text-left">
              <div className="flex text-gold-400">
                {'★'.repeat(5)}
              </div>
              <div className="text-sm text-gray-600">Average Rating from 200+ Reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}