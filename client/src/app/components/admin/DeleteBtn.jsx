'use client';
import { notify } from '@/utils/helper';
import axios from 'axios';
// import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react'

export default function DeleteBtn({ id, name, deletetype, onDeleted }) {
  const router = useRouter();
  function delCatHandeler(id) {
    axios.delete(`${process.env.NEXT_PUBLIC_BASE_API_URL}api/${deletetype}/delete/${id}`, {withCredentials: true}).then(
      (response) => {
        if (response.data.success) {
          notify(name + " deleted", response.data?.success)
          if(onDeleted) {
            onDeleted?.()
          }
          router.refresh();
        }
      }
    ).catch(
      (error) => {
        notify(error.response?.data?.message, false)
      }
    )
  };

  return (
    // <button onClick={() => delCatHandeler(id)} className='pr-4 cursor-pointer text-gray-500 hover:text-red-500'>
    //   <Trash2 size={22} strokeWidth={2} />
    // </button>

    <button
      type="button"
      onClick={() => delCatHandeler(id)}
      className="rounded-lg bg-red-500 px-5 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      Delete
    </button>
  )

}