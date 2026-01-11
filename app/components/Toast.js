'use client'

import { useEffect } from 'react'

export default function Toast({ message, type = 'info', isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  if (!isVisible) return null

  const typeStyles = {
    success: 'bg-emerald-500 text-white',
    error: 'bg-rose-500 text-white',
    warning: 'bg-amber-500 text-white',
    info: 'bg-indigo-500 text-white',
  }

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  }

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] animate-slideDown">
      <div className={`${typeStyles[type]} rounded-xl shadow-2xl px-5 py-4 flex items-center gap-3 min-w-[280px] max-w-[90vw] backdrop-blur-sm border border-white/20`}>
        <span className="text-xl">{icons[type]}</span>
        <p className="font-semibold text-sm flex-1">{message}</p>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/20 active:scale-95"
          aria-label="Close"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
