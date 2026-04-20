import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, GitFork } from 'lucide-react'

const projects = [
  {
    title: 'AI Study Assistant',
    description:
      'Full stack web application that provides intelligent responses using AI integration. Features a chat interface and dynamic backend communication.',
    tags: ['React', 'Node.js', 'Express', 'AI API', 'MongoDB'],
    color: 'cyan',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    border: 'border-cyan-500/20',
    glow: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]',
    icon: '🤖',
  },
  {
    title: 'Electronics Project Showcase',
    description:
      'Full stack platform for displaying electronics and IoT projects. Includes project upload functionality and dynamic database storage.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API', 'IoT'],
    color: 'violet',
    gradient: 'from-violet-500/20 to-purple-500/10',
    border: 'border-violet-500/20',
    glow: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]',
    icon: '⚡',
  },
]

function TiltCard({ children, className }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12
    setTilt({ x, y })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.y, rotateY: tilt.x }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-blue-400 uppercase">What I've built</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <TiltCard
                className={`glass rounded-2xl border ${p.border} ${p.glow} transition-all duration-300 overflow-hidden h-full`}
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${p.gradient}`} />

                <div className="p-7">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{p.icon}</div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        className="p-2 rounded-lg glass border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <GitFork size={16} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        className="p-2 rounded-lg glass border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </motion.button>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-400 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
