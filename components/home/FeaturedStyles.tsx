'use client';

import styles from '@/data/styles.json'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardHeader, Badge } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { Star, Clock } from 'lucide-react'
import { useState } from 'react'
import { formatPrice } from '@/utils/formatPrice'

export function FeaturedStyles() {
  const featured = styles.slice(0, 6)
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({})
  
  const handleImageError = (id: string) => {
    setImageErrors(prev => ({...prev, [id]: true}))
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="py-20 bg-gradient-to-b from-white to-brand-50">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
            Signature <span className="text-brand-600">Styles</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most requested African hairstyles, crafted to perfection by our expert stylists
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((style) => (
            <motion.div key={style.id} variants={item}>
              <Card className="overflow-hidden border-0 shadow-soft hover:shadow-elegant transition-all duration-500 group cursor-pointer bg-white rounded-3xl">
                <CardHeader className="p-0">
                  <div className="relative h-80 w-full overflow-hidden">
                    <Image 
                      src={style.image} 
                      alt={style.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                      onError={() => handleImageError(style.id)}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={featured.indexOf(style) < 2}
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 backdrop-blur-sm text-brand-700 border-0 font-semibold">
                        {style.type}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <div className="flex items-center gap-2 text-white">
                        <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                        <span className="text-sm font-semibold">{style.rating}★</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                        {style.name}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-gold-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {style.durationMinutes >= 60 
                              ? `${Math.floor(style.durationMinutes / 60)}h ${style.durationMinutes % 60}m`
                              : `${style.durationMinutes}m`
                            }
                          </span>
                        </div>
                        <div className="text-lg font-bold text-brand-600">
                          {formatPrice(style as any)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button 
                    className="w-full mt-4 bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
                    size="sm"
                  >
                    Book This Style
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="/hairstyles">
            <Button 
              variant="outline" 
              className="border-2 border-brand-500 text-brand-600 hover:bg-brand-500 hover:text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300"
            >
              View All Styles
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}