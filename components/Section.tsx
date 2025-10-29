'use client';
import React from 'react'
import { motion } from 'framer-motion'

type Props = {
  id?: string
  title?: string
  subtitle?: string
  children: React.ReactNode
}

export function Section({ id, title, subtitle, children }: Props) {
  return (
    <section id={id} className="section">
      {(title || subtitle) && (
        <div className="mx-auto mb-8 max-w-3xl text-center">
          {subtitle && (
            <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-sm font-medium uppercase tracking-wider text-brand-secondary">
              {subtitle}
            </motion.p>
          )}
          {title && (
            <motion.h2 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-2 text-3xl font-bold sm:text-4xl">
              {title}
            </motion.h2>
          )}
        </div>
      )}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        {children}
      </motion.div>
    </section>
  )
}


