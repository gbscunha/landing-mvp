'use client'

import { motion } from 'framer-motion'
import { fadeIn, stagger, viewportConfig } from '@/lib/constants'
import { howItWorksSteps } from '@/lib/constants'

export function HowItWorksSection() {
  return (
    <section className="py-24 px-6 bg-white">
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
            className="font-display text-3xl md:text-4xl text-dark mb-16 text-center"
          >
            Como funciona
          </motion.h2>

          <div className="space-y-12">
            {howItWorksSteps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeIn}
                transition={{ duration: 0.5 }}
                className="flex gap-6 items-start"
              >
                <span className="text-4xl font-display text-stone-200 select-none">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl font-medium text-dark mb-2">{step.title}</h3>
                  <p className="text-warm-gray leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
