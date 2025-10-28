'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()
  const links = [
    { name: 'Dashboard', path: '/agent/dashboard' },
    { name: 'Pickups', path: '/agent/pickups' },
    { name: 'Profile', path: '/agent/profile' },
  ]

  return (
    <aside className="w-64 bg-blue-900 text-white flex flex-col p-6 min-h-screen">
      <h2 className="text-2xl font-bold mb-8 text-center">Agent Portal</h2>
      <nav className="flex-1">
        <ul>
          {links.map((link) => (
            <li key={link.path} className={`mb-4 px-4 py-2 rounded hover:bg-blue-700 ${pathname === link.path ? 'bg-blue-700' : ''}`}>
              <Link href={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
