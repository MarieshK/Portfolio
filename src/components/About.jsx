import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Cpu, Code2, Rocket } from 'lucide-react'

const highlights = [
  { icon: Code2, label: 'Full Stack', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { icon: Brain, label: 'AI & ML', color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { icon: Cpu, label: 'IoT & Electronics', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { icon: Rocket, label: 'Automation', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Who I am</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass rounded-2xl p-8 glow-cyan"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base">
              <p>
                I'm a developer passionate about building <span className="text-cyan-400 font-medium">intelligent and practical systems</span>.
              </p>
              <p>
                My focus is combining <span className="text-violet-400 font-medium">Full Stack Development</span> with AI and Electronics to create real-world solutions.
              </p>
              <p>
                Currently building projects involving <span className="text-blue-400 font-medium">machine learning integration</span>, IoT systems, and automation.
              </p>
              <p>
                My goal is to create a personal AI assistant capable of understanding natural human commands and performing tasks efficiently.
              </p>
              <p>
                I prefer <span className="text-emerald-400 font-medium">practical learning</span> over theoretical learning and enjoy building projects that demonstrate real-world value.
              </p>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, label, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass rounded-xl p-6 flex flex-col items-center gap-3 cursor-default group"
              >
                <div className={`${bg} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                  <Icon className={`${color} w-6 h-6`} />
                </div>
                <span className="text-slate-300 text-sm font-medium text-center">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
