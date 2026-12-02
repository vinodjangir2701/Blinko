"use client";
import { axiosClient, notify } from '@/utils/helper';
// import axios from 'axios';
import { useRouter } from 'next/navigation';
import React from 'react'

export default function StatusBtn({ value, id, field, statustype, onChanged}) {

  const router = useRouter();

  function statusHandeler() {
    axiosClient.patch(`api/${statustype}/status-update/${id}`, { field: field }).
      then(
        (response) => {
          notify(field + "-changed", response.data.success)
          if (response.data.success) {
            onChanged?.()
            router.refresh();
          }
        }
      ).catch(
        (error) => {
          notify(error.response?.data?.message, false)
        }
      )
  }

  const labelMap = {
    status: value ? "Active" : "In-Active",
    is_home: value ? "Home" : "Not Home",
    is_top: value ? "Top" : "Not Top",
    is_popular: value ? "Popular" : "Not Popular",
    is_Featured: value ? "Feature" : "Not Featured",
    top_Selling: value ? "topSell" : "Not topSell",
  };

  return (
    <button
      onClick={statusHandeler}
      className={`${ value ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600 opacity-50 font-medium'} px-2.5 pt-0.5 pb-1 hover:font-medium rounded-full text-sm cursor-pointer`}>
       {
        labelMap[field]   // labelMap[is_home] = value ? "Home" : "Not Home"
       }
    </button>
  )
}
