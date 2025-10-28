'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-lg font-bold tracking-wide">
          LPG Delivery
        </Link>
        <div className="space-x-6 hidden md:flex">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/auth/login">Login</Link> {/* Only for users */}
        </div>
      </div>
    </nav>
  )
}
