'use client'

import Modal from './Modal'

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || 'Confirm Delete'}>
      <div className="space-y-4">
        <p className="text-gray-700">{message || 'Are you sure you want to delete this item?'}</p>
        <div className="flex gap-3 pt-4">
          <button
            onClick={onConfirm}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-xl hover:from-rose-600 hover:to-rose-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl active:scale-95"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  )
}
