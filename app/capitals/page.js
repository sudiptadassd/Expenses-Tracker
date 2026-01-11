'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import CapitalCard from '../components/CapitalCard'
import Modal from '../components/Modal'
import DeleteConfirmModal from '../components/DeleteConfirmModal'
import { useToast } from '../contexts/ToastContext'
import { getCapitals, saveCapitals, getTransactions } from '../utils/storage'
import { calculateCapitalBalance } from '../utils/calculations'

export default function Capitals() {
  const { showToast } = useToast()
  const [capitals, setCapitals] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingCapital, setEditingCapital] = useState(null)
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null, name: '' })
  const [formData, setFormData] = useState({
    name: '',
    openingBalance: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const caps = getCapitals()
    const transactions = getTransactions()
    
    const capsWithBalance = caps.map(cap => ({
      ...cap,
      currentBalance: calculateCapitalBalance(
        cap.id,
        transactions,
        cap.openingBalance
      )
    }))
    
    setCapitals(capsWithBalance)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.openingBalance) {
      showToast('Please fill all fields', 'warning')
      return
    }

    const newCapital = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      openingBalance: parseFloat(formData.openingBalance),
    }

    const updated = [...capitals, newCapital]
    saveCapitals(updated.map(c => ({
      id: c.id,
      name: c.name,
      openingBalance: c.openingBalance
    })))
    
    setFormData({ name: '', openingBalance: '' })
    setShowAddModal(false)
    loadData()
    showToast('Capital added successfully', 'success')
  }

  const handleEdit = (capital) => {
    setEditingCapital({ ...capital })
    setFormData({
      name: capital.name,
      openingBalance: capital.openingBalance.toString(),
    })
    setShowEditModal(true)
  }

  const handleSaveEdit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.openingBalance) {
      showToast('Please fill all fields', 'warning')
      return
    }

    const updated = capitals.map(c => 
      c.id === editingCapital.id
        ? {
            ...c,
            name: formData.name.trim(),
            openingBalance: parseFloat(formData.openingBalance),
          }
        : c
    )

    saveCapitals(updated.map(c => ({
      id: c.id,
      name: c.name,
      openingBalance: c.openingBalance
    })))
    
    setShowEditModal(false)
    setEditingCapital(null)
    setFormData({ name: '', openingBalance: '' })
    loadData()
    showToast('Capital updated successfully', 'success')
  }

  const handleDeleteClick = (id) => {
    const capital = capitals.find(c => c.id === id)
    const transactions = getTransactions()
    const hasTransactions = transactions.some(t => t.capitalId === id)
    
    if (hasTransactions) {
      showToast('Cannot delete capital with existing transactions. Please delete or reassign transactions first.', 'error')
      return
    }

    setDeleteModal({ isOpen: true, id, name: capital?.name || '' })
  }

  const handleDeleteConfirm = () => {
    const updated = capitals.filter(c => c.id !== deleteModal.id)
    saveCapitals(updated.map(c => ({
      id: c.id,
      name: c.name,
      openingBalance: c.openingBalance
    })))
    setDeleteModal({ isOpen: false, id: null, name: '' })
    loadData()
    showToast('Capital deleted successfully', 'success')
  }

  const resetForm = () => {
    setFormData({ name: '', openingBalance: '' })
    setEditingCapital(null)
  }

  return (
    <div className="min-h-screen pb-24 pt-4">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 animate-slideUp">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Capitals</h1>
            <p className="text-white/90 text-sm font-medium">Manage your money sources</p>
          </div>
          <button
            onClick={() => {
              resetForm()
              setShowAddModal(true)
            }}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl active:scale-95"
          >
            + Add Capital
          </button>
        </div>

        {/* Capitals List */}
        {capitals.length === 0 ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center border border-white/50 animate-slideUp">
            <p className="text-gray-500 mb-4 font-medium">No capitals added yet</p>
            <button
              onClick={() => {
                resetForm()
                setShowAddModal(true)
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl active:scale-95"
            >
              Add Your First Capital
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capitals.map((capital, index) => (
              <div key={capital.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-slideUp">
                <CapitalCard
                  capital={capital}
                  onEdit={handleEdit}
                  onDelete={() => handleDeleteClick(capital.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          resetForm()
        }}
        title="Add Capital"
      >
        <form onSubmit={handleAdd}>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Cash, Bank, UPI"
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Opening Balance <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="openingBalance"
                value={formData.openingBalance}
                onChange={handleInputChange}
                placeholder="Enter opening balance"
                min="0"
                step="0.01"
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl active:scale-95"
              >
                Add Capital
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false)
                  resetForm()
                }}
                className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          resetForm()
        }}
        title="Edit Capital"
      >
        <form onSubmit={handleSaveEdit}>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Opening Balance <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="openingBalance"
                value={formData.openingBalance}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                required
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-white/50"
              />
              <p className="text-xs text-gray-500 mt-2 font-medium">
                Note: Changing opening balance will affect current balance calculations
              </p>
            </div>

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
                  resetForm()
                }}
                className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null, name: '' })}
        onConfirm={handleDeleteConfirm}
        title="Delete Capital"
        message={`Are you sure you want to delete "${deleteModal.name}"? This action cannot be undone.`}
      />

      <Navbar />
    </div>
  )
}
