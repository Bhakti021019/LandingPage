'use client'
import { motion } from 'framer-motion'

const products = [
  {
    title: 'Autonomous Drones',
    desc: 'Next-gen UAVs with adaptive AI navigation.',
    img: 'https://images.unsplash.com/photo-1614358108424-04d03647e343?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Defense Systems',
    desc: 'Rugged, military-grade UAV platforms.',
    img: 'https://plus.unsplash.com/premium_photo-1661964074409-dfa736a88357?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZGVmZW5jZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600',
  },
  {
    title: 'Industrial Solutions',
    desc: 'High-precision inspection and mapping drones.',
    img: 'https://media.istockphoto.com/id/1449083889/photo/male-developer-works-on-engineering-project-codes-on-laptop-and-looks-at-drone-in-modern.webp?a=1&b=1&s=612x612&w=0&k=20&c=DG0BHngou5x8Tppyw3bVmMNzD_RA4lOegvMgVslsmYY=',
  },
  {
    title: 'Training & Support',
    desc: 'Comprehensive UAV pilot and system support programs.',
    img: 'https://images.unsplash.com/photo-1733222765179-91af5d5382b8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dWF2JTIwdHJhaW5pbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
  },
]

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative min-h-screen flex flex-col justify-center text-white py-24 px-6 overflow-hidden"
    >
      {/* 🔹 Background Image */}
      <img
        src="https://images.unsplash.com/photo-1682687220305-ce7e76cfa4a7?auto=format&fit=crop&w=1920&q=80"
        alt="Drone flight background"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* 🔹 Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-[#000000b3] via-[#00000040] to-[#3432c7b3]" />

      {/* 🔹 Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 text-4xl md:text-5xl font-extrabold text-center mb-16 text-[#ff7b00]"
      >
        Our Capabilities
      </motion.h2>

      {/* 🔹 Cards */}
      <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {products.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl border border-gray-700 
                       bg-white/10 backdrop-blur-lg 
                       hover:bg-white/20 hover:border-[#ff7b00]
                       transition-all duration-500 ease-out
                       shadow-lg hover:shadow-[#ff7b0033]"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-40 object-cover rounded-xl mb-4 opacity-90"
            />
            <h3 className="text-2xl font-bold mb-3 text-white uppercase leading-snug">
              {p.title}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
