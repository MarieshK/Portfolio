import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    year: '2022',
    title: 'Started the Journey',
    desc: 'Started journey with programming curiosity — exploring how software could solve real problems.',
    color: 'cyan',
  },
  {
    year: '2023',
    title: 'Full Stack Development',
    desc: 'Built full stack applications using React, Node.js, Express, and MongoDB.',
    color: 'blue',
  },
  {
    year: '2024',
    title: 'AI & Machine Learning',
    desc: 'Exploring AI and machine learning integration — connecting models to real applications.',
    color: 'violet',
  },
  {
    year: '2025',
    title: 'Intelligent Systems',
    desc: 'Working toward building intelligent assistant systems that understand natural human commands.',
    color: 'purple',
  },
  {
    year: 'Future',
    title: 'Intelligent Automation',
    desc: 'Future goal: intelligent automation systems that bridge software, AI, and hardware seamlessly.',
    color: 'rose',
  },
]

const colorMap = {
  cyan: { dot: 'bg-cyan-400', ring: 'ring-cyan-500/30', text: 'text-cyan-400', line: 'from-cyan-500/40' },
  blue: { dot: 'bg-blue-400', ring: 'ring-blue-500/30', text: 'text-blue-400', line: 'from-blue-500/40' },
  violet: { dot: 'bg-violet-400', ring: 'ring-violet-500/30', text: 'text-violet-400', line: 'from-violet-500/40' },
  purple: { dot: 'bg-purple-400', ring: 'ring-purple-500/30', text: 'text-purple-400', line: 'from-purple-500/40' },
  rose: { dot: 'bg-rose-400', ring: 'ring-rose-500/30', text: 'text-rose-400', line: 'from-rose-500/40' },
}

export default function Timeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="timeline" className="relative py-28 px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">My path</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
            style={{ originY: 0 }}
            className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-violet-500/30 to-transparent"
          />

          <div className="space-y-10">
            {steps.map((step, i) => {
              const c = colorMap[step.color]
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                  className="flex gap-6 items-start"
                >
                  {/* Dot */}
                  <div className="relative flex-shrink-0 mt-1">
                    <div className={`w-3 h-3 rounded-full ${c.dot} ring-4 ${c.ring} z-10 relative`} />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="glass rounded-xl p-5 flex-1 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xs font-bold tracking-widest ${c.text} uppercase`}>{step.year}</span>
                    </div>
                    <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
