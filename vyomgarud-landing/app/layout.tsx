import './globals.css'
import { Poppins } from 'next/font/google'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'] })

export const metadata = {
  title: 'VyomGarud | UAV Systems',
  description: 'Precision-engineered UAV solutions for defense and industry.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} overflow-x-hidden bg-black text-white`}>
        {children}
      </body>
    </html>
  )
}

