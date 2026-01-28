'use client'

import { motion } from 'framer-motion'
import { fadeIn, stagger, viewportConfig } from '@/lib/constants'
import { targetAudience } from '@/lib/constants'
import { CheckIcon, XIcon } from '@/components/icons'

interface AudienceListProps {
  items: readonly string[]
  type: 'ideal' | 'notIdeal'
}

function AudienceList({ items, type }: AudienceListProps) {
  const isIdeal = type === 'ideal'

  return (
    <motion.div variants={fadeIn} transition={{ duration: 0.5 }}>
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isIdeal ? 'bg-accent/10' : 'bg-stone-100'
          }`}
        >
          {isIdeal ? (
            <CheckIcon className="w-5 h-5 text-accent" />
          ) : (
            <XIcon className="w-5 h-5 text-stone-400" />
          )}
        </div>
        <h3 className="font-medium text-dark text-lg">
          {isIdeal ? 'Para quem é' : 'Para quem não é'}
        </h3>
      </div>
      <ul className={`space-y-4 ${isIdeal ? 'text-warm-gray' : 'text-stone-400'}`}>
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className={isIdeal ? 'text-accent mt-1' : 'mt-1'}>→</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function TargetAudienceSection() {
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
            Para quem é (e não é)
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            <AudienceList items={targetAudience.ideal} type="ideal" />
            <AudienceList items={targetAudience.notIdeal} type="notIdeal" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
