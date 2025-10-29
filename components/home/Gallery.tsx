'use client';

import Image from 'next/image'
import { motion } from 'framer-motion'

// Updated with local images from public/gallery/
const images = [
  '/gallery/img1.jpg',
  '/gallery/img2.jpg',
  '/gallery/img4.jpg',
  '/gallery/img5.jpg',
  '/gallery/img6.jpg',
  '/gallery/img7.jpg',
  '/gallery/img8.jpg',
  '/gallery/img9.jpg',
  '/gallery/img10.jpg'
]

export function Gallery() {
  return (
    <div className="py-20 bg-gray-50">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-brand-600">Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Witness the artistry and transformation that happens within our salon walls
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative mb-6 overflow-hidden rounded-3xl group cursor-pointer"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <Image 
                  src={src} 
                  alt={`Salon transformation ${i + 1}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-lg">Transformation #{i + 1}</h3>
                    <p className="text-sm opacity-90">Client satisfaction guaranteed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 italic">
            "Every style tells a story. Let us help write yours."
          </p>
        </motion.div>
      </div>
    </div>
  )
}