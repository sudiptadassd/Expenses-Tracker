'use client'

import { formatCurrency } from '../utils/calculations'

export default function CapitalCard({ capital, onEdit, onDelete }) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 border border-white/50 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{capital.name}</h3>
          <p className="text-xs text-gray-500 font-medium">
            Opening: {formatCurrency(capital.openingBalance)}
          </p>
        </div>
        <div className="flex gap-1.5">
          {onEdit && (
            <button
              onClick={() => onEdit(capital)}
              className="p-2.5 text-indigo-600 hover:bg-indigo-50 active:bg-indigo-100 rounded-xl transition-all duration-200 active:scale-95"
              aria-label="Edit"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(capital.id)}
              className="p-2.5 text-rose-600 hover:bg-rose-50 active:bg-rose-100 rounded-xl transition-all duration-200 active:scale-95"
              aria-label="Delete"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Current Balance</p>
        <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          {formatCurrency(capital.currentBalance)}
        </p>
      </div>
    </div>
  )
}
