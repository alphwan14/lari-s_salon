'use client';

import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { ClickableLink } from '@/components/ui/ClickableLink'
import { Sparkles, Scissors } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
          alt="Luxury salon interior with modern chairs"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/70 via-brand-700/50 to-accent-600/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Floating elements - Hidden on smallest screens */}
      <motion.div
        className="hidden xs:block absolute top-10 left-5 lg:top-20 lg:left-10 text-gold-300 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="w-6 h-6 lg:w-10 lg:h-10" />
      </motion.div>
      
      <motion.div
        className="hidden xs:block absolute bottom-10 right-5 lg:bottom-20 lg:right-10 text-white opacity-20"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Scissors className="w-5 h-5 lg:w-8 lg:h-8" />
      </motion.div>

      <div className="section relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 sm:mb-6"
          >
            {/* Main Heading - Responsive sizes */}
            <h1 className="font-display text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-3 sm:mb-4 leading-tight">
              Lari's{' '}
              <span className="text-gold-300 bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
                Salon
              </span>
            </h1>
            
            {/* Divider */}
            <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-gradient-to-r from-gold-400 to-gold-200 mx-auto mb-4 sm:mb-6 rounded-full" />
            
            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light text-white/90 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
              Where{' '}
              <span className="text-gold-300 font-semibold">beauty</span>{' '}
              meets{' '}
              <span className="text-brand-200 font-semibold">elegance</span>. 
              Your transformation begins here.
            </p>
          </motion.div>

          {/* CTA Buttons - Stack on mobile, row on larger screens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 px-2 sm:px-0"
          >
            <ClickableLink href="/booking" trackCurrentPage className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-xl sm:rounded-2xl shadow-elegant transform hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Book Your Transformation
              </Button>
            </ClickableLink>
            <ClickableLink href="/services" trackCurrentPage className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-white/10 hover:text-white hover:border-white/80 focus:bg-white/10 focus:text-white focus:border-white/80 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-xl sm:rounded-2xl backdrop-blur-sm transition-all duration-300"
              >
                Explore Services
              </Button>
            </ClickableLink>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 sm:mt-12 flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm text-white/80"
          >
            <div className="text-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gold-300">500+</div>
              <div className="text-xs">Happy Clients</div>
            </div>
            <div className="w-px h-6 sm:h-8 bg-white/30"></div>
            <div className="text-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gold-300">5★</div>
              <div className="text-xs">Rated Service</div>
            </div>
            <div className="w-px h-6 sm:h-8 bg-white/30"></div>
            <div className="text-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gold-300">3+</div>
              <div className="text-xs">Years Experience</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 sm:h-3 bg-white/70 rounded-full mt-1 sm:mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}