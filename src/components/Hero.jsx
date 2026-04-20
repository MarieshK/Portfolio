import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const skills = ['Full Stack Development', 'AI Integration', 'IoT Systems', 'Machine Learning']

function TypingEffect() {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = skills[index]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIndex((index + 1) % skills.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, index])

  return (
    <span className="text-cyan-400 font-semibold">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Floating shape
function FloatingShape({ className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 6, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Floating shapes */}
      <FloatingShape
        delay={0}
        className="absolute top-20 left-16 w-16 h-16 rounded-xl border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-sm"
      />
      <FloatingShape
        delay={1.5}
        className="absolute top-32 right-20 w-10 h-10 rounded-full border border-violet-500/20 bg-violet-500/5"
      />
      <FloatingShape
        delay={3}
        className="absolute bottom-32 left-24 w-12 h-12 rounded-lg border border-blue-500/20 bg-blue-500/5 rotate-45"
      />
      <FloatingShape
        delay={2}
        className="absolute bottom-40 right-32 w-20 h-20 rounded-2xl border border-cyan-500/10 bg-cyan-500/5"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium border border-cyan-500/30 text-cyan-400 bg-cyan-500/10 mb-6 tracking-widest uppercase">
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-5xl md:text-7xl font-bold mb-4 leading-tight"
        >
          Hi, I'm{' '}
          <span className="text-gradient">Mariesh</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-slate-400 text-lg md:text-xl mb-3 font-medium tracking-wide"
        >
          Full Stack Developer | AI &amp; Electronics Enthusiast
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          I build intelligent systems that combine software, AI, and electronics to solve real world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-slate-400 text-base md:text-lg mb-10 h-8"
        >
          <TypingEffect />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              boxShadow: '0 0 30px rgba(6,182,212,0.35)',
            }}
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide border border-white/10 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-all duration-200 glass"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  )
}
