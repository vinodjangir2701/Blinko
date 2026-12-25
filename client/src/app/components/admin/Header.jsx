import { Bell, Menu, Search } from 'lucide-react'
import React from 'react'
import Image from 'next/image'

export default function Header({ onMenuClick }) {
  return (
    <div className='sticky top-0 h-16 w-full border-b border-gray-200 bg-white px-3 sm:px-5 md:pl-10'>

      <div className='flex justify-between items-center h-full'>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            <Menu size={22} />
          </button>
          <div className='flex min-w-0 items-center gap-2 rounded-lg bg-gray-50 p-2 sm:gap-3 sm:px-3 sm:py-1.5'>
          <Search size={22} strokeWidth={1.5} />
          <input type="text" name="search" id="search" placeholder='Search...' className='w-full min-w-0 border-0 bg-transparent text-sm font-medium outline-0 placeholder:font-normal sm:w-48' />
          </div>
        </div>

        <div className='flex shrink-0 items-center gap-3 sm:gap-5'>
          <Bell size={20} strokeWidth={1.5} />
          <Image
            src="/profile.svg"
            alt="profile"
            width={20}
            height={20}
            className="h-8 w-8 rounded-full"
            unoptimized
          />
        </div>
      </div>

    </div>
  )
}