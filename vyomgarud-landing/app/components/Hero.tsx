'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  const line1 = 'Autonomy. Absolute'
  const line2 = 'Aerial Supremacy Redefined'

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  }

  const child = {
    hidden: { opacity: 0, y: `0.25em` },
    visible: {
      opacity: 1,
      y: `0em`,
      transition: { duration: 0.05 },
    },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden"
    >
      {/* 🔹 Background Image */}
      <img
        src="https://images.unsplash.com/photo-1614358108424-04d03647e343?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=2000"
        alt="VyomGarud Drone Background"
        className="absolute inset-0 w-full h-full object-cover brightness-[1.15] contrast-[1.1]"
      />

      {/* 🔹 Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/50 to-[#3432c7]/70" />

      {/* 🔹 Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 lg:px-16 text-balance">
        {/* First Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-3 sm:mb-4 leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {Array.from(line1).map((char, index) => (
            <motion.span key={index} variants={child}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Second Heading */}
        <motion.h1
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
          variants={container}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          {Array.from(line2).map((char, index) => (
            <motion.span key={index} variants={child}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* CTA Button */}
        <motion.a
          href="#about"
          className="mt-10 sm:mt-12 inline-block px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#ff7b00] text-[#ff7b00] rounded-xl font-semibold hover:bg-[#ff7b00] hover:text-white transition-colors duration-300 shadow-[0_0_10px_rgba(255,123,0,0.4)] hover:shadow-[0_0_20px_rgba(255,123,0,0.6)] text-base sm:text-lg md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          Explore
        </motion.a>
      </div>
    </section>
  )
}
