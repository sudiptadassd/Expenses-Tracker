'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Dashboard', icon: '📊' },
    { href: '/add', label: 'Add', icon: '➕' },
    { href: '/transactions', label: 'Transactions', icon: '📝' },
    { href: '/capitals', label: 'Capitals', icon: '💰' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-2 pb-2">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center flex-1 h-full rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'text-indigo-600 bg-indigo-50 scale-105'
                    : 'text-gray-600 active:bg-gray-50'
                }`}
              >
                <span className={`text-xl mb-0.5 transition-transform ${isActive ? 'scale-110' : ''}`}>
                  {item.icon}
                </span>
                <span className={`text-xs font-semibold ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
