'use client';

import { Aperture, LayoutDashboard, Menu, Settings, ShoppingBag, ShoppingBasket, SwatchBook } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
 
export default function Sidebar({ isOpen, setIsOpen }) {

  const iconSize = 22;
  const sidebar_menu = [
    {
      menu_name: "Dashboard",
      menu_icon: <LayoutDashboard size={iconSize} strokeWidth={1.5} />,
      path: "/admin"
    },
    {
      menu_name: "Brand",
      menu_icon: <Aperture size={iconSize} strokeWidth={1.5} />,
      path: "/admin/brand"
    },
    {
      menu_name: "Category",
      menu_icon: <ShoppingBag size={iconSize} strokeWidth={1.5} />,
      path: "/admin/category"
    },
    {
      menu_name: "Product",
      menu_icon: <ShoppingBasket size={iconSize} strokeWidth={1.5} />,
      path: "/admin/product"
    },
    {
      menu_name: "Color",
      menu_icon: <SwatchBook size={iconSize} strokeWidth={1.5} />,
      path: "/admin/color"
    },
    {
      menu_name: "Settings",
      menu_icon: <Settings size={iconSize} strokeWidth={1.5} />,
      path: "/admin/settings"
    },

  ]

  
  const pathname = usePathname();
  function menuOpenHandeler() {
    setIsOpen(!isOpen)
  }
  
  return (
    <aside className={`h-screen fixed left-0 top-0 bg-white shadow-2xl px-5 py-2 z-10 duration-200 ${isOpen ? "w-55" : "w-22"}`}>
      <header className={`flex ${isOpen? 'justify-between' : 'justify-center'} items-center relative h-14 px-0 mx-0 border-b border-gray-200`}>
        <Image
          src={isOpen ? "/logo.svg" : "/logo-short.svg" }
          alt="logo"
          style={ isOpen ? { width: "130px", height: "auto" } : { width: "30px", height: "auto" } }
          width={100}
          height={50}
        />
        <button
          onClick={menuOpenHandeler}
          className='absolute right-[-46] top-1.5 bg-white p-2 rounded-4xl shadow-xl cursor-pointer hover:shadow-2xl'>
          <Menu size={22} strokeWidth={2} />
        </button>
      </header>
      
      <div className='my-6'>
        {
          sidebar_menu.map((menu, index) => (
            <Link href={menu.path} key={index}>
              <li className={`flex gap-3 font-normal text-sm px-4 py-2 items-center my-3
                ${menu.path == pathname  ? 'bg-[color:var(--prime-color)] text-white font-semibold' : 'hover:bg-sky-50 hover:text-sky-700'}
                ${isOpen? 'rounded-md' : 'rounded-lg'}
                `}>
                <div>{menu.menu_icon}</div>
                {
                  isOpen && <h3>{menu.menu_name}</h3>
                }
                
              </li>
            </Link>
          ))
        }
      </div>
    </aside>
  )
}
