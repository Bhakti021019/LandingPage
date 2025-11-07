'use client'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden px-4 sm:px-6 md:px-10 lg:px-16 py-20"
    >
      {/* 🔹 Background Image */}
      <img
        src="https://images.unsplash.com/photo-1479356558243-f9d175b1abea?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600"
        alt="VyomGarud Drone in flight"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* 🔹 Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/40 to-[#3432c7]/70" />

      {/* 🔹 Content Container */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 sm:mb-8 text-[#ff7b00] leading-tight"
        >
          About VyomGarud
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto px-2 sm:px-4"
        >
          VyomGarud develops cutting-edge UAV systems designed for defense, surveillance,
          and industrial applications. Our mission is to redefine aerial autonomy through
          precision engineering and advanced control systems. We aim to empower industries
          and defense sectors with reliable, adaptive, and high-performance aerial solutions.
        </motion.p>
      </div>
    </section>
  )
}
