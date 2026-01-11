'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import { useToast } from '../contexts/ToastContext'
import { getCapitals, getTransactions, saveTransactions, getCategories, saveCategories } from '../utils/storage'
import { calculateCapitalBalance } from '../utils/calculations'
import { DEFAULT_CATEGORIES } from '../data/dummyData'

export default function AddTransaction() {
  const router = useRouter()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState('income')
  const [capitals, setCapitals] = useState([])
  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    amount: '',
    date: new Date().toISOString().split('T')[0],
    capitalId: '',
    note: '',
    source: 'Salary',
    category: 'Food',
  })
  const [newCategory, setNewCategory] = useState('')
  const [showAddCategory, setShowAddCategory] = useState(false)

  useEffect(() => {
    const caps = getCapitals()
    const cats = getCategories()
    setCapitals(caps)
    setCategories(cats.length > 0 ? cats : DEFAULT_CATEGORIES)
    
    if (caps.length > 0 && !formData.capitalId) {
      setFormData(prev => ({ ...prev, capitalId: caps[0].id }))
    }
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAddCategory = (e) => {
    e.preventDefault()
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      const updatedCategories = [...categories, newCategory.trim()]
      setCategories(updatedCategories)
      saveCategories(updatedCategories)
      setFormData(prev => ({ ...prev, category: newCategory.trim() }))
      setNewCategory('')
      setShowAddCategory(false)
      showToast('Category added successfully', 'success')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.amount || !formData.date || !formData.capitalId) {
      showToast('Please fill all required fields', 'warning')
      return
    }

    const transactions = getTransactions()
    const newTransaction = {
      id: Date.now().toString(),
      type: activeTab,
      amount: parseFloat(formData.amount),
      date: formData.date,
      capitalId: formData.capitalId,
      note: formData.note || '',
      ...(activeTab === 'income' 
        ? { source: formData.source }
        : { category: formData.category }
      ),
    }

    const updatedTransactions = [...transactions, newTransaction]
    saveTransactions(updatedTransactions)

    setFormData({
      amount: '',
      date: new Date().toISOString().split('T')[0],
      capitalId: capitals.length > 0 ? capitals[0].id : '',
      note: '',
      source: 'Salary',
      category: 'Food',
    })

    showToast(`${activeTab === 'income' ? 'Gain' : 'Expense'} added successfully!`, 'success')
    router.push('/')
  }

  const incomeSources = ['Salary', 'Business', 'Other']
  const availableCategories = categories

  return (
    <div className="min-h-screen pb-24 pt-4">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6 animate-slideUp">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Add Transaction</h1>
          <p className="text-white/90 text-sm font-medium">Record your gain or expense</p>
        </div>

        {/* Tabs */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-1.5 mb-6 border border-white/50 animate-slideUp">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('income')}
              className={`flex-1 py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'income'
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-gray-50 active:bg-gray-100'
              }`}
            >
              💰 Gain 
            </button>
            <button
              onClick={() => setActiveTab('expense')}
              className={`flex-1 py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'expense'
                  ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-gray-50 active:bg-gray-100'
              }`}
            >
              💸 Expense
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/50 animate-slideUp">
          {/* Amount */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Amount <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="Enter amount"
              min="0"
              step="0.01"
              required
              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
            />
          </div>

          {/* Date */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
            />
          </div>

          {/* Source (Gain) or Category (Expense) */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {activeTab === 'income' ? 'Source' : 'Category'} <span className="text-rose-500">*</span>
            </label>
            {activeTab === 'income' ? (
              <select
                name="source"
                value={formData.source}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              >
                {incomeSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            ) : (
              <div>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none mb-3 transition-all duration-200 bg-white/50"
                >
                  {availableCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {!showAddCategory ? (
                  <button
                    type="button"
                    onClick={() => setShowAddCategory(true)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium hover:underline transition-colors"
                  >
                    + Add new category
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      placeholder="Category name"
                      className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                    />
                    <button
                      type="button"
                      onClick={handleAddCategory}
                      className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 font-medium shadow-md active:scale-95"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddCategory(false)
                        setNewCategory('')
                      }}
                      className="px-4 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-medium active:scale-95"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Capital */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Capital <span className="text-rose-500">*</span>
            </label>
            {capitals.length === 0 ? (
              <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
                <p className="text-sm text-amber-800 mb-3 font-medium">
                  No capitals available. Please add a capital first.
                </p>
                <a
                  href="/capitals"
                  className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-semibold hover:underline transition-colors"
                >
                  Add Capital →
                </a>
              </div>
            ) : (
              <select
                name="capitalId"
                value={formData.capitalId}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              >
                {capitals.map(capital => {
                  const transactions = getTransactions()
                  const balance = calculateCapitalBalance(
                    capital.id,
                    transactions,
                    capital.openingBalance
                  )
                  return (
                    <option key={capital.id} value={capital.id}>
                      {capital.name} (Balance: ₹{balance.toLocaleString()})
                    </option>
                  )
                })}
              </select>
            )}
          </div>

          {/* Note */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Note (Optional)
            </label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleInputChange}
              placeholder="Add a note..."
              rows="3"
              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none transition-all duration-200 bg-white/50"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={capitals.length === 0}
            className={`w-full py-4 px-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 ${
              capitals.length === 0
                ? 'bg-gray-300 cursor-not-allowed'
                : activeTab === 'income'
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700'
                : 'bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700'
            }`}
          >
            Add {activeTab === 'income' ? 'Gain' : 'Expense'}
          </button>
        </form>
      </div>
      <Navbar />
    </div>
  )
}
