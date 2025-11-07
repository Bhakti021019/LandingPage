'use client'
import { motion } from 'framer-motion'
import { Linkedin, Youtube, X } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0d0d0d] text-gray-300 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        {/* ---------- BRAND & SOCIAL ---------- */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">VyomGarud</h2>
          <p className="text-gray-400 mb-6">
            Precision-engineered UAV solutions redefining aerial autonomy and performance.
          </p>

          <div className="flex items-center gap-4 mb-6">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff7b00] transition"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff7b00] transition"
            >
              <X size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff7b00] transition"
            >
              <Youtube size={18} />
            </a>
          </div>

          <button className="px-5 py-2 border-2 border-[#ff7b00] text-[#ff7b00] rounded-md hover:bg-[#ff7b00] hover:text-white transition">
            Subscribe to newsletter
          </button>
        </div>

        {/* ---------- LINKS COLUMN ---------- */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Navigation</h3>
          <ul className="space-y-3">
            <li><a href="#hero" className="hover:text-[#ff7b00] transition">Home</a></li>
            <li><a href="#about" className="hover:text-[#ff7b00] transition">About</a></li>
            <li><a href="#capabilities" className="hover:text-[#ff7b00] transition">Capabilities</a></li>
            <li><a href="#highlights" className="hover:text-[#ff7b00] transition">Highlights</a></li>
            <li><a href="#contact" className="hover:text-[#ff7b00] transition">Contact</a></li>
          </ul>
        </div>

        {/* ---------- QUICK INFO ---------- */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:text-[#ff7b00] transition">About VyomGarud</a></li>
            <li><a href="#" className="hover:text-[#ff7b00] transition">Careers</a></li>
            <li><a href="#" className="hover:text-[#ff7b00] transition">Support</a></li>
          </ul>
        </div>

        {/* ---------- CONTACT INFO ---------- */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Get in Touch</h3>
          <p className="text-gray-400">
            Have questions? Reach out to our team for partnership or technical inquiries.
          </p>
          <p className="mt-4">
            <a href="mailto:info@vyomgarud.com" className="text-[#ff7b00] hover:underline">
              info@vyomgarud.com
            </a>
          </p>
        </div>
      </div>

      {/* ---------- BOTTOM BAR ---------- */}
      <div className="max-w-7xl mx-auto px-6 mt-12 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
        <div className="flex gap-6 mb-4 md:mb-0">
          <a href="#" className="hover:text-[#ff7b00] transition">Privacy Policy</a>
          <a href="#" className="hover:text-[#ff7b00] transition">Cookie Policy</a>
        </div>
        <p>© {currentYear} VyomGarud. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
