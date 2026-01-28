'use client'

import { motion } from 'framer-motion'
import { fadeIn, stagger, viewportConfig } from '@/lib/constants'
import { benefits } from '@/lib/constants'

export function BenefitsSection() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={stagger}
        >
          <motion.h2
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl md:text-4xl text-dark mb-12 text-center"
          >
            O que essa conversa resolve
          </motion.h2>

          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center md:text-left">
                <h3 className="font-medium text-dark mb-2">{benefit.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
