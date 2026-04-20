import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const categories = [
  {
    title: 'Frontend',
    color: 'cyan',
    skills: ['React', 'HTML', 'CSS', 'JavaScript', 'Tailwind'],
  },
  {
    title: 'Backend',
    color: 'violet',
    skills: ['Node.js', 'Express.js', 'REST API'],
  },
  {
    title: 'Database',
    color: 'blue',
    skills: ['MongoDB'],
  },
  {
    title: 'Tools',
    color: 'emerald',
    skills: ['Git', 'Postman', 'VS Code'],
  },
  {
    title: 'Future Focus',
    color: 'rose',
    skills: ['Machine Learning', 'AI Systems', 'IoT', 'Automation'],
  },
]

const colorMap = {
  cyan: {
    border: 'border-cyan-500/30',
    title: 'text-cyan-400',
    tag: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    glow: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]',
    dot: 'bg-cyan-400',
  },
  violet: {
    border: 'border-violet-500/30',
    title: 'text-violet-400',
    tag: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]',
    dot: 'bg-violet-400',
  },
  blue: {
    border: 'border-blue-500/30',
    title: 'text-blue-400',
    tag: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]',
    dot: 'bg-blue-400',
  },
  emerald: {
    border: 'border-emerald-500/30',
    title: 'text-emerald-400',
    tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]',
    dot: 'bg-emerald-400',
  },
  rose: {
    border: 'border-rose-500/30',
    title: 'text-rose-400',
    tag: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    glow: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.2)]',
    dot: 'bg-rose-400',
  },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="relative py-28 px-6">
      {/* bg accent */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">What I work with</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">Skills</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => {
            const c = colorMap[cat.color]
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className={`glass rounded-2xl p-6 border ${c.border} ${c.glow} transition-all duration-300 cursor-default`}
              >
                <div className="flex items-center gap-2 mb-5">
                  <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                  <h3 className={`font-semibold text-sm tracking-wide ${c.title}`}>{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border ${c.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
