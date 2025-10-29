import './globals.css'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
          <Navbar />
          <main style={{ minHeight: '80vh', padding: '20px' }}>
            {children}
          </main>
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  )
}
