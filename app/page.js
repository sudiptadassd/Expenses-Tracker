'use client'

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import SummaryCard from './components/SummaryCard'
import CapitalCard from './components/CapitalCard'
import {
  getCapitals,
  getTransactions,
} from './utils/storage'
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance,
  calculateCapitalBalance,
  getMonthlySummary,
  getTodayTransactions,
} from './utils/calculations'

export default function Dashboard() {
  const [capitals, setCapitals] = useState([])
  const [transactions, setTransactions] = useState([])
  const [monthlySummary, setMonthlySummary] = useState({ income: 0, expenses: 0, balance: 0 })

  useEffect(() => {
    loadData()
    
    // Listen for storage changes (for cross-tab updates)
    const handleStorageChange = () => {
      loadData()
    }
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const loadData = () => {
    const caps = getCapitals()
    const trans = getTransactions()
    
    // Calculate current balance for each capital
    const capsWithBalance = caps.map(cap => ({
      ...cap,
      currentBalance: calculateCapitalBalance(cap.id, trans, cap.openingBalance)
    }))
    
    setCapitals(capsWithBalance)
    setTransactions(trans)
    
    // Calculate monthly summary
    const now = new Date()
    const summary = getMonthlySummary(trans, now.getFullYear(), now.getMonth())
    setMonthlySummary(summary)
  }

  const totalIncome = calculateTotalIncome(transactions)
  const totalExpenses = calculateTotalExpenses(transactions)
  const overallBalance = calculateBalance(transactions, capitals)
  const todayTransactions = getTodayTransactions(transactions)
  const todayExpenses = todayTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)

  return (
    <div className="min-h-screen pb-24 pt-4">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6 animate-slideUp">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Dashboard</h1>
          <p className="text-white/90 text-sm font-medium">Track your gain and expenses</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <SummaryCard
              title="Total Balance"
              amount={overallBalance}
              icon="💰"
              color="blue"
            />
          </div>
          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <SummaryCard
              title="Total Gain"
              amount={totalIncome}
              icon="📈"
              color="green"
            />
          </div>
          <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <SummaryCard
              title="Total Expenses"
              amount={totalExpenses}
              icon="📉"
              color="red"
            />
          </div>
          <div className="animate-slideUp" style={{ animationDelay: '0.4s' }}>
            <SummaryCard
              title="Today's Expenses"
              amount={todayExpenses}
              icon="📅"
              color="orange"
            />
          </div>
        </div>

        {/* Monthly Overview */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-6 border border-white/50 animate-slideUp hover:shadow-xl transition-all duration-300">
          <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
            <span>📊</span>
            <span>This Month</span>
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-xl bg-emerald-50/50">
              <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Gain</p>
              <p className="text-lg font-bold text-emerald-600">
                ₹{monthlySummary.income.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-3 rounded-xl bg-rose-50/50">
              <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Expenses</p>
              <p className="text-lg font-bold text-rose-600">
                ₹{monthlySummary.expenses.toLocaleString()}
              </p>
            </div>
            <div className={`text-center p-3 rounded-xl ${
              monthlySummary.balance >= 0 ? 'bg-emerald-50/50' : 'bg-rose-50/50'
            }`}>
              <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Balance</p>
              <p className={`text-lg font-bold ${
                monthlySummary.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                ₹{monthlySummary.balance.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Capital Summary */}
        <div className="mb-6 animate-slideUp">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 drop-shadow-md">
            <span>💰</span>
            <span>Capitals</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capitals.map((capital, index) => (
              <div key={capital.id} style={{ animationDelay: `${0.5 + index * 0.1}s` }} className="animate-slideUp">
                <CapitalCard capital={capital} />
              </div>
            ))}
          </div>
          {capitals.length === 0 && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center border border-white/50">
              <p className="text-gray-500 mb-3">No capitals added yet</p>
              <a
                href="/capitals"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl active:scale-95"
              >
                Add your first capital →
              </a>
            </div>
          )}
        </div>
      </div>
      <Navbar />
    </div>
  )
}
