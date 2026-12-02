'use client';
import React, { useState } from 'react'
import DeleteBtn from './DeleteBtn'
import { createPortal } from 'react-dom';
import { Trash2, X } from 'lucide-react';

export default function ConfirmDelete({
  title = "Delete confirm करें",
  message = "क्या आप सच में इसे delete करना चाहते हैं? ये action undo नहीं होगा।",
  loading = false,
  id,
  name,
  deletetype,
  onDeleted 
}) {

  const [openModal, setOpenModal] = useState(false);

  return (
    <>

      <button onClick={() => setOpenModal(true)} className='pr-4 cursor-pointer text-gray-500 hover:text-red-500'>
        <Trash2 size={22} strokeWidth={2} />
      </button>


      {
        openModal && createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            onClick={() => setOpenModal(false)}
          >
            <div
              className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >

              {/* Close */}
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {/* Icon */}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <Trash2 size={22} className="text-red-600" />
              </div>

              {/* Text */}
              <h3 className="text-center text-lg font-semibold text-gray-800">
                {title}
              </h3>
              <p className="mt-2 text-center text-sm text-gray-500">{message}</p>

              {/* Buttons */}
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  disabled={loading}
                  className="rounded-lg border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                
                <button
                  type="button"
                  disabled={loading}
                >
                  {loading ? "Deleting..." : <DeleteBtn  id={id} name={name} deletetype={deletetype} onDeleted={onDeleted}/>}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      }
    </>
  )
}
