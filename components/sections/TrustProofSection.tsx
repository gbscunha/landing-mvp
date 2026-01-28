'use client'

import { motion } from 'framer-motion'
import { fadeIn, stagger, viewportConfig } from '@/lib/constants'
import { trustPoints } from '@/lib/constants'

export function TrustProofSection() {
  return (
    <section className="py-24 px-6 bg-dark text-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={stagger}
          className="text-center"
        >
          <motion.h2
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl md:text-4xl mb-12"
          >
            O que você pode esperar
          </motion.h2>

          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-stone-300"
          >
            {trustPoints.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
