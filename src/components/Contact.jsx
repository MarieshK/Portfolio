import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { GitFork, Link2, Mail, Send } from 'lucide-react'

const socials = [
  { icon: GitFork, label: 'GitHub', href: 'https://github.com/', color: 'hover:text-white hover:border-white/30' },
  { icon: Link2, label: 'LinkedIn', href: 'https://linkedin.com/', color: 'hover:text-blue-400 hover:border-blue-400/30' },
  { icon: Mail, label: 'Email', href: 'mailto:mariesh@example.com', color: 'hover:text-cyan-400 hover:border-cyan-400/30' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Let's talk</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">Contact</h2>
          <p className="text-slate-400 mt-4 text-sm">Have a project in mind or just want to connect? Drop a message.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass rounded-2xl p-8 border border-white/5 glow-cyan"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(field => (
              <div key={field.id}>
                <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">{field.label}</label>
                <input
                  type={field.type}
                  required
                  placeholder={field.placeholder}
                  value={form[field.id]}
                  onChange={e => setForm({ ...form, [field.id]: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              style={{
                background: sent
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
                boxShadow: sent
                  ? '0 0 30px rgba(16,185,129,0.3)'
                  : '0 0 30px rgba(6,182,212,0.3)',
              }}
            >
              {sent ? (
                <>✓ Message Sent!</>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center gap-4 mt-8"
        >
          {socials.map(({ icon: Icon, label, href, color }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/10 text-slate-400 text-sm font-medium transition-all duration-200 ${color}`}
            >
              <Icon size={16} />
              {label}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
