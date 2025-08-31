import React from 'react';

export default function DeleteModal({ isOpen, onClose, onConfirm, eventTitle }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-sm shadow-lg text-center">
        <h2 className="text-xl font-bold mb-4">Delete Event</h2>
        <p className="mb-6">
          Are you sure you want to delete <strong>{eventTitle}</strong>?
        </p>
        <div className="flex justify-around">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
