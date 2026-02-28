import './globals.css'
import { inter, playfair, cormorant } from '../lib/fonts'

export const metadata = {
  title: 'Spice Haven Bistro - Authentic Flavors from Around the World',
  description: 'Experience authentic flavors from around the world at Spice Haven Bistro. We serve delicious Indian and international cuisine in a warm, welcoming atmosphere.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
