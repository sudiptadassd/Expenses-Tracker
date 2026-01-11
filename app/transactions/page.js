'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import TransactionItem from '../components/TransactionItem'
import Modal from '../components/Modal'
import DeleteConfirmModal from '../components/DeleteConfirmModal'
import { useToast } from '../contexts/ToastContext'
import { getCapitals, getTransactions, saveTransactions, getCategories } from '../utils/storage'
import { calculateCapitalBalance, formatDate, getDateString } from '../utils/calculations'
import { DEFAULT_CATEGORIES } from '../data/dummyData'

export default function Transactions() {
  const { showToast } = useToast()
  const [transactions, setTransactions] = useState([])
  const [capitals, setCapitals] = useState([])
  const [categories, setCategories] = useState([])
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    capitalId: 'all',
    startDate: '',
    endDate: '',
  })
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null })

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [transactions, filters])

  const loadData = () => {
    const trans = getTransactions()
    const caps = getCapitals()
    const cats = getCategories()
    
    const sorted = [...trans].sort((a, b) => new Date(b.date) - new Date(a.date))
    
    setTransactions(sorted)
    setCapitals(caps)
    setCategories(cats.length > 0 ? cats : DEFAULT_CATEGORIES)
  }

  const applyFilters = () => {
    let filtered = [...transactions]

    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type)
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(t => 
        t.type === 'expense' && t.category === filters.category
      )
    }

    if (filters.capitalId !== 'all') {
      filtered = filtered.filter(t => t.capitalId === filters.capitalId)
    }

    if (filters.startDate) {
      filtered = filtered.filter(t => t.date >= filters.startDate)
    }
    if (filters.endDate) {
      filtered = filtered.filter(t => t.date <= filters.endDate)
    }

    setFilteredTransactions(filtered)
  }

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  const handleEdit = (transaction) => {
    setEditingTransaction({ ...transaction })
    setShowEditModal(true)
  }

  const handleDeleteClick = (id) => {
    setDeleteModal({ isOpen: true, id })
  }

  const handleDeleteConfirm = () => {
    const updated = transactions.filter(t => t.id !== deleteModal.id)
    setTransactions(updated)
    saveTransactions(updated)
    setDeleteModal({ isOpen: false, id: null })
    showToast('Transaction deleted successfully', 'success')
  }

  const handleSaveEdit = (e) => {
    e.preventDefault()
    if (!editingTransaction.amount || !editingTransaction.date || !editingTransaction.capitalId) {
      showToast('Please fill all required fields', 'warning')
      return
    }

    const updated = transactions.map(t => 
      t.id === editingTransaction.id ? editingTransaction : t
    )
    
    const sorted = [...updated].sort((a, b) => new Date(b.date) - new Date(a.date))
    
    setTransactions(sorted)
    saveTransactions(sorted)
    setShowEditModal(false)
    setEditingTransaction(null)
    showToast('Transaction updated successfully', 'success')
  }

  const handleEditInputChange = (e) => {
    const { name, value } = e.target
    setEditingTransaction(prev => ({ ...prev, [name]: value }))
  }

  const clearFilters = () => {
    setFilters({
      type: 'all',
      category: 'all',
      capitalId: 'all',
      startDate: '',
      endDate: '',
    })
  }

  const incomeSources = ['Salary', 'Business', 'Other']
  const availableCategories = categories

  return (
    <div className="min-h-screen pb-24 pt-4">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6 animate-slideUp">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Transactions</h1>
          <p className="text-white/90 text-sm font-medium">View and manage all transactions</p>
        </div>

        {/* Filters */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-5 mb-6 border border-white/50 animate-slideUp">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span>🔍</span>
              <span>Filters</span>
            </h2>
            <button
              onClick={clearFilters}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold hover:underline transition-colors"
            >
              Clear All
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all duration-200 bg-white/50"
              >
                <option value="all">All</option>
                <option value="income">Gain</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Category Filter */}
            {filters.type === 'expense' || filters.type === 'all' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all duration-200 bg-white/50"
                >
                  <option value="all">All Categories</option>
                  {availableCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            ) : null}

            {/* Capital Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Capital
              </label>
              <select
                value={filters.capitalId}
                onChange={(e) => handleFilterChange('capitalId', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all duration-200 bg-white/50"
              >
                <option value="all">All Capitals</option>
                {capitals.map(cap => (
                  <option key={cap.id} value={cap.id}>{cap.name}</option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all duration-200 bg-white/50"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all duration-200 bg-white/50"
              />
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="animate-slideUp">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white drop-shadow-md flex items-center gap-2">
              <span>📋</span>
              <span>{filteredTransactions.length} Transaction{filteredTransactions.length !== 1 ? 's' : ''}</span>
            </h2>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center border border-white/50">
              <p className="text-gray-500 font-medium">No transactions found</p>
            </div>
          ) : (
            <div>
              {filteredTransactions.map((transaction, index) => (
                <div key={transaction.id} style={{ animationDelay: `${index * 0.05}s` }} className="animate-slideUp">
                  <TransactionItem
                    transaction={transaction}
                    capitals={capitals}
                    categories={availableCategories}
                    onEdit={handleEdit}
                    onDelete={() => handleDeleteClick(transaction.id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setEditingTransaction(null)
        }}
        title="Edit Transaction"
      >
        {editingTransaction && (
          <form onSubmit={handleSaveEdit}>
            <div className="space-y-5">
              {/* Amount */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Amount <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  name="amount"
                  value={editingTransaction.amount}
                  onChange={handleEditInputChange}
                  min="0"
                  step="0.01"
                  required
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={getDateString(editingTransaction.date)}
                  onChange={(e) => handleEditInputChange({ target: { name: 'date', value: e.target.value } })}
                  required
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                />
              </div>

              {/* Source/Category */}
              {editingTransaction.type === 'income' ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Source <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="source"
                    value={editingTransaction.source || ''}
                    onChange={handleEditInputChange}
                    required
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                  >
                    {incomeSources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="category"
                    value={editingTransaction.category || ''}
                    onChange={handleEditInputChange}
                    required
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                  >
                    {availableCategories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Capital */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Capital <span className="text-rose-500">*</span>
                </label>
                <select
                  name="capitalId"
                  value={editingTransaction.capitalId}
                  onChange={handleEditInputChange}
                  required
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
                >
                  {capitals.map(capital => (
                    <option key={capital.id} value={capital.id}>{capital.name}</option>
                  ))}
                </select>
              </div>

              {/* Note */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Note
                </label>
                <textarea
                  name="note"
                  value={editingTransaction.note || ''}
                  onChange={handleEditInputChange}
                  rows="3"
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none transition-all duration-200 bg-white/50"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl active:scale-95"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false)
                    setEditingTransaction(null)
                  }}
                  className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
      />

      <Navbar />
    </div>
  )
}
