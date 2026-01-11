'use client'

import { formatCurrency, formatDate } from '../utils/calculations'

export default function TransactionItem({ transaction, capitals, categories, onEdit, onDelete }) {
  const capital = capitals.find(c => c.id === transaction.capitalId)
  const isIncome = transaction.type === 'income'
  
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md p-5 border border-white/50 mb-3 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              isIncome 
                ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                : 'bg-rose-100 text-rose-700 shadow-sm'
            }`}>
              {isIncome ? 'Gain' : 'Expense'}
            </span>
            {!isIncome && transaction.category && (
              <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-gray-100 text-gray-700">
                {transaction.category}
              </span>
            )}
            {isIncome && transaction.source && (
              <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-gray-100 text-gray-700">
                {transaction.source}
              </span>
            )}
          </div>
          
          <p className={`text-2xl font-bold mb-3 ${
            isIncome ? 'text-emerald-600' : 'text-rose-600'
          }`}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </p>
          
          <div className="text-sm text-gray-600 space-y-1.5">
            <p className="flex items-center gap-2">
              <span className="text-gray-400">📅</span>
              <span className="font-medium">{formatDate(transaction.date)}</span>
            </p>
            {capital && (
              <p className="flex items-center gap-2">
                <span className="text-gray-400">💰</span>
                <span className="font-medium">{capital.name}</span>
              </p>
            )}
            {transaction.note && (
              <p className="flex items-start gap-2 text-gray-500 italic mt-2 pt-2 border-t border-gray-100">
                <span className="text-gray-400">💬</span>
                <span>{transaction.note}</span>
              </p>
            )}
          </div>
        </div>
        
        <div className="flex flex-col gap-2 shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(transaction)}
              className="p-2.5 text-indigo-600 hover:bg-indigo-50 active:bg-indigo-100 rounded-xl transition-all duration-200 active:scale-95 shadow-sm"
              aria-label="Edit"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(transaction.id)}
              className="p-2.5 text-rose-600 hover:bg-rose-50 active:bg-rose-100 rounded-xl transition-all duration-200 active:scale-95 shadow-sm"
              aria-label="Delete"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
