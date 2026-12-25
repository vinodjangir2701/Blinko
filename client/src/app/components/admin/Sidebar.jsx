'use client';

import { Aperture, LayoutDashboard, Menu, Settings, ShoppingBag, ShoppingBasket, SwatchBook, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
 
export default function Sidebar({ isOpen, setIsOpen, mobileOpen, onMobileClose }) {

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
    <aside className={`fixed left-0 top-0 z-30 flex h-dvh max-w-[85vw] flex-col bg-white px-5 py-2 shadow-2xl transition-all duration-200
      w-64 md:z-10 ${isOpen ? "md:w-[220px]" : "md:w-[88px]"}
      ${mobileOpen ? "visible translate-x-0" : "invisible -translate-x-full"} md:visible md:translate-x-0`}>
      <header className={`flex justify-between ${isOpen ? '' : 'md:justify-center'} items-center relative h-14 shrink-0 px-0 mx-0 border-b border-gray-200`}>
        <Image
          src={isOpen ? "/logo.svg" : "/logo-short.svg" }
          alt="logo"
          className="hidden md:block"
          style={ isOpen ? { width: "130px", height: "auto" } : { width: "30px", height: "auto" } }
          width={100}
          height={50}
        />
        <Image
          src="/logo.svg"
          alt="logo"
          className="block md:hidden"
          width={130}
          height={50}
        />
        <button
          type="button"
          onClick={onMobileClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
        >
          <X size={22} />
        </button>
        <button
          type="button"
          onClick={menuOpenHandeler}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          className='absolute right-[-46px] top-1.5 hidden rounded-4xl bg-white p-2 shadow-xl hover:shadow-2xl md:block'>
          <Menu size={22} strokeWidth={2} />
        </button>
      </header>
      
      <nav className='custom-scrollbar -mx-2 min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3'>
        <ul>
        {
          sidebar_menu.map((menu, index) => (
            <li key={index} className="my-2">
              <Link
                href={menu.path}
                onClick={onMobileClose}
                aria-label={menu.menu_name}
                title={menu.menu_name}
                className={`flex gap-3 font-normal text-sm px-4 py-3 md:py-2 items-center
                ${menu.path == pathname  ? 'bg-[color:var(--prime-color)] text-white font-semibold' : 'hover:bg-sky-50 hover:text-sky-700'}
                ${isOpen? 'rounded-md' : 'rounded-lg md:justify-center md:px-0'}
                `}
              >
                <div>{menu.menu_icon}</div>
                <h3 className={isOpen ? '' : 'md:hidden'}>{menu.menu_name}</h3>
              </Link>
            </li>
          ))
        }
        </ul>
      </nav>
    </aside>
  )
}