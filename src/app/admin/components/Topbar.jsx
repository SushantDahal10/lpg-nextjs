'use client'
import { Bell, LogOut } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between bg-white shadow px-6">
      <h1 className="text-xl font-semibold text-gray-700">Admin Panel</h1>
      <div className="flex items-center gap-6">
        <button className="relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </header>
  )
}
