import './globals.css'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'

export const metadata = {
  title: 'LPG Cylinder Delivery System',
  description: 'Order and manage LPG cylinders easily',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: '80vh', padding: '20px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
