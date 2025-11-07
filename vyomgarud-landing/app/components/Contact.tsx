'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Contact() {
  const benefits = [
    'Cutting-edge UAV innovation',
    'Custom solutions for defense and industry',
    'Seamless integration and support',
    'Trusted performance and reliability',
    'Fast project turnaround',
  ]

  return (
    <section
      id="contact"
      className="py-20 bg-[#0d0d0d] text-white px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* ---------- LEFT SIDE ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-snug mb-6">
            Learn more about how we can help
          </h2>
          <p className="text-gray-300 mb-8 max-w-lg">
            Get in touch with one of our UAV experts to learn more about VyomGarud’s
            cutting-edge drone systems and aerospace capabilities.
          </p>

          <ul className="space-y-3 text-gray-300">
            {benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="text-[#ff7b00] mt-1 shrink-0" size={20} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ---------- RIGHT SIDE ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-[#f6f6f6] p-8 rounded-2xl border border-gray-800 shadow-xl"
        >
          <form className="flex flex-col gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="p-3 rounded-md bg-[#f9f9f9] border text-black border-gray-700 focus:border-[#ff7b00] focus:outline-none"
                placeholder="First Name*"
                required
              />
              <input
                className="p-3 rounded-md bg-[#f6f3f3] text-black border border-gray-700 focus:border-[#ff7b00] focus:outline-none"
                placeholder="Last Name*"
                required
              />
            </div>

            <input
              className="p-3 rounded-md  bg-[#f6f3f3] text-black border border-gray-700 focus:border-[#ff7b00] focus:outline-none"
              placeholder="Email*"
              type="email"
              required
            />

            <input
              className="p-3 rounded-md  bg-[#f6f3f3] text-black border border-gray-700 focus:border-[#ff7b00] focus:outline-none"
              placeholder="Phone*"
              type="tel"
            />

            <textarea
              className="p-3 rounded-md  bg-[#f6f3f3] text-black border border-gray-700 focus:border-[#ff7b00] focus:outline-none"
              rows={4}
              placeholder="How can we help you?"
              required
            />

            <button
              type="submit"
              className="mt-2 bg-[#ff7b00] text-white font-semibold py-3 rounded-md hover:bg-[#ff9440] transition-colors"
            >
              Get in touch
            </button>

            <p className="text-gray-500 text-sm mt-2">
              By submitting this form, you agree to VyomGarud’s{' '}
              <a href="#" className="text-[#ff7b00] underline">
                privacy policy
              </a>
              .
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
