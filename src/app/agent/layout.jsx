'use client'

import Sidebar from './components/Sidebar'
import '../globals.css'

export default function AgentLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <Sidebar />
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  )
}
