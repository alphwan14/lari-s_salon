'use client';

import { Card, CardContent } from '@/components/ui/Card'
import { Users, BadgeCheck, Sparkles, Award, Heart, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  { 
    icon: Users, 
    title: 'Expert Stylists', 
    desc: 'Our certified professionals bring years of experience and passion to every service.',
    color: 'from-brand-500 to-accent-500'
  },
  { 
    icon: Award, 
    title: 'Award Winning', 
    desc: 'Recognized for excellence in hair styling and customer service multiple years running.',
    color: 'from-gold-500 to-gold-600'
  },
  { 
    icon: Sparkles, 
    title: 'Modern Trends', 
    desc: 'Stay ahead with the latest techniques and styles from fashion capitals worldwide.',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    icon: BadgeCheck, 
    title: 'Quality Products', 
    desc: 'We use only premium, professional-grade products for stunning, lasting results.',
    color: 'from-emerald-500 to-green-500'
  },
  { 
    icon: Heart, 
    title: 'Personalized Care', 
    desc: 'Every service is tailored to your unique style, hair type, and preferences.',
    color: 'from-rose-500 to-red-500'
  },
  { 
    icon: Shield, 
    title: 'Hygiene First', 
    desc: 'Maintaining the highest standards of cleanliness and tool sterilization.',
    color: 'from-blue-500 to-cyan-500'
  }
]

export function WhyChooseUs() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1 }
  }

  return (
    <div className="py-20 bg-white">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-brand-600">Lari's Salon</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference that comes with premium service, expert craftsmanship, and genuine care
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
          {features.map((f, index) => (
            <motion.div key={f.title} variants={item} whileHover={{ y: -5 }} className="group">
              <Card className="border-0 shadow-soft hover:shadow-elegant bg-white rounded-3xl transition-all duration-500 h-full group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-brand-50">
                <CardContent className="p-8 text-center">
                  <div className={`inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r ${f.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300 mb-6`}>
                    <f.icon className="w-10 h-10" />
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-gray-900 mb-3 group-hover:text-brand-700 transition-colors">
                    {f.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {f.desc}
                  </p>

                  <div className="mt-6 text-xs font-semibold text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-brand-500 to-accent-500 rounded-3xl p-8 text-white max-w-4xl mx-auto shadow-elegant">
            <h3 className="font-display text-2xl font-bold mb-4">Ready for Your Transformation?</h3>
            <p className="text-brand-100 mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust Lari's Salon for their beauty needs
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-brand-600 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Book Your Appointment Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}