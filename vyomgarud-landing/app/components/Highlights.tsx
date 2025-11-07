'use client'
import { motion, cubicBezier } from 'framer-motion'

const easeOut = cubicBezier(0.17, 0.55, 0.55, 1) // ✅ correct easing function

const highlights = [
  '5+ Years in UAV Innovation',
  'Trusted by Defense & Industrial Leaders',
  'Advanced AI-Driven Flight Autonomy',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut, // ✅ now correctly typed
    },
  },
}

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="min-h-screen flex flex-col justify-center items-center bg-[linear-gradient(0deg,#000000,#3432c7)] text-center px-6 py-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOut }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-extrabold text-[#ff7b00] mb-16"
      >
        Why Choose VyomGarud
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col md:flex-row gap-10 justify-center items-center text-gray-300"
      >
        {highlights.map((h, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="p-10 bg-[#141414] rounded-2xl w-72 md:w-80 border border-gray-800 hover:border-[#ff7b00] transition-all shadow-lg hover:shadow-[#ff7b0033]"
          >
            <p className="text-xl font-semibold leading-relaxed text-white">{h}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
