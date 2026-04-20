import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative py-10 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gradient font-bold text-lg"
        >
          Mariesh
        </motion.span>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 text-sm text-center"
        >
          Designed and built with passion for technology and innovation.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-xs"
        >
          © {new Date().getFullYear()} Mariesh
        </motion.p>
      </div>
    </footer>
  )
}
