import { Bell, Search } from 'lucide-react'
import React from 'react'
import Image from 'next/image'

export default function Header() {
  return (
    <div className='w-full bg-white border-b border-gray-200 h-16 px-8'>

      <div className='flex justify-between items-center h-full'>

        <div className='flex gap-3 p-3 py-1.5 bg-gray-50 rounded-lg items-center'>
          <Search size={22} strokeWidth={1.5} />
          <input type="text" name="search" id="search" placeholder='Search...' className='broder-0 outline-0 font-medium text-sm placeholder:font-normal' />
        </div>

        <div className='flex gap-5 items-center'>
          <Bell size={22} strokeWidth={1.5} />
          <Image
            src="/profile.svg"
            alt="profile"
            width={20}
            height={20}
            className="rounded-full w-8 h-auto"
            unoptimized
          />
        </div>
      </div>

    </div>
  )
}
