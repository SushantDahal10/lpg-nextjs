'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Truck, ShoppingBag, UserCog } from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const links = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/manage-agents', label: 'Manage Agents', icon: <UserCog size={20} /> },
    { href: '/admin/manage-dealers', label: 'Manage Dealers', icon: <Truck size={20} /> },
    { href: '/admin/manage-orders', label: 'Manage Orders', icon: <ShoppingBag size={20} /> },
    { href: '/admin/manage-users', label: 'Manage Users', icon: <Users size={20} /> },
  ]

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-4 text-2xl font-semibold text-blue-600 border-b">LPG Admin</div>
      <nav className="flex-1 p-3 space-y-2">
        {links.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              pathname === href
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-700 hover:bg-blue-100'
            }`}
          >
            {icon}
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
