'use client'

import { formatCurrency } from '../utils/calculations'

export default function SummaryCard({ title, amount, icon, color = 'blue' }) {
  const iconBgClasses = {
    blue: 'bg-blue-50',
    green: 'bg-emerald-50',
    red: 'bg-rose-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
  }

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 border border-white/50 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(amount)}
          </p>
        </div>
        <div className={`${iconBgClasses[color]} rounded-xl p-3.5 shadow-sm`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  )
}
