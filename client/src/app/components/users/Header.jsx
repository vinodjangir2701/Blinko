"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Home, LogIn, ShoppingBasket, ShoppingCart, Search, UserRound, ShoppingBag, Menu, ChevronDown, Beef, Cookie, Package, MapPin, Coffee, ShieldCheck, X, } from "lucide-react";
import Image from "next/image";
import { GiChimney } from "react-icons/gi";
import { getCategory, logout } from "@/api/apicall";
import { BsWhatsapp } from "react-icons/bs";
import HeadNotification from "./HeadNotification";
import { useDispatch, useSelector } from "react-redux";
// import store from "@/Redux/store";
import { useRouter } from "next/navigation";
import { setUser } from "@/Redux/features/userSlice";
import CartViewBox from "./CartViewBox";


const navmenu = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "Shop",
    href: "/shop?",
    icon: ShoppingBasket,
  },
  {
    label: "Fashion",
    href: "/shop?category=fashion",
    icon: Cookie,
  },
  {
    label: "Electronics",
    href: "/shop?category=electronics",
    icon: Beef,
  },
  {
    label: "Home & Garde",
    href: "/shop?category=home-garden",
    icon: GiChimney,
  },
  {
    label: "Blog",
    href: "/shop?",
    icon: Beef,
  },
  {
    label: "Contact",
    href: "/shop?",
    icon: GiChimney,
  },
]

export default function Header({ user }) {

  const dispatcher = useDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatcher(setUser(user ?? null));
  }, [user, dispatcher])

  const handleLogout = async () => {
    const response = await logout();
    if (response.success) {
      router.push("/");
      router.refresh();
    }
  }

  const { cartItems } = useSelector((store) => store.cart);
  const { wishlistItems } = useSelector((store) => store.cart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({});
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [search, setSearch] = useState("");
  const locations = ["Jaipur", "Delhi", "Mumbai", "Bengaluru"];

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(search.trim())}`;
    }
  }

  useEffect(() => {
    const fetchCategory = async () => {
      const { categories, meta } = await getCategory({ limit: 25, status: true });
      setCategories(categories);
      setMeta(meta);
    }
    fetchCategory();
  }, [])


  return (

    <>
      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-300 ${mobileMenuOpen
          ? "visible bg-black/40"
          : "invisible bg-black/0"
          }`}
        onClick={() => setMobileMenuOpen(false)}
      >

        {/* Sidebar */}
        <div className={`absolute left-0 top-0 flex h-full w-[90%] max-w-[90%] flex-col overflow-y-auto custom-scrollbar bg-white shadow-xl animate-in slide-in-from-left duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >

          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-6">

            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
              <Image
                src="/logo.svg"
                alt="Blinko"
                width={145}
                height={50}
                className="h-auto w-[145px] object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f7f8fb] text-[#202435] transition hover:bg-[#e5e7ef]"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>

             

          </div>

          {/* Location */}
          <div className="relative mx-5 mb-2">

            <button
              type="button"
              onClick={() => setLocationOpen(!locationOpen)}
              className="flex w-full items-center justify-between rounded-lg border border-[#d9d9e9] px-4 py-3 text-left shadow-sm"
            >
              <div>
                <span className="block text-[15px] text-[#9b9eaa]">
                  Your Location
                </span>

                <span className="mt-1 block text-[18px] font-semibold text-[#233A95]">
                  {selectedLocation || "Select a Location"}
                </span>
              </div>

              <ChevronDown size={22} className="text-[#233A95]" />
            </button>

            {locationOpen && (
              <div className="absolute left-0 top-full z-50 mt-1 max-h-[200px] w-full overflow-y-auto rounded-lg border bg-white p-2 shadow-xl">
                {locations.map((location) => (
                  <button
                    key={location}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(location);
                      setLocationOpen(false);
                    }}
                    className="block w-full rounded-md px-4 py-3 text-left text-[16px] hover:bg-[#f3f4f7]"
                  >
                    {location}
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* All Categories */}
          <div className="px-5">

            <button
              type="button"
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex h-[78px] w-full items-center justify-between rounded-lg bg-[#29bdf2] px-4 text-white"
            >
              <span className="flex items-center gap-5 text-[18px] font-semibold uppercase">
                <Menu size={24} />
                All Categories
              </span>

              <ChevronDown
                size={23}
                className={`transition-transform ${categoryOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {categoryOpen && (
              <div className="mt-2 max-h-[300px] overflow-y-auto rounded-lg border border-[#e5e7ef] scrollbar-none ">

                {categories.map((category) => (
                  <Link
                    key={category._id}
                    href={`/shop?category=${encodeURIComponent(category.slug)}`}
                    onClick={() => {
                      setCategoryOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-5 border-b border-[#e5e7ef] px-5 py-4 text-[17px] text-[#303446] hover:bg-[#f7f8fb]"
                  >
                    <Image
                      src={`http://localhost:5000/category/${category.image}`}
                      alt={category.name}
                      width={28}
                      height={28}
                      unoptimized
                      className="h-7 w-7 object-contain"
                    />

                    {category.name}
                  </Link>
                ))}

              </div>
            )}

          </div>

          {/* Site Navigation Heading */}
          <div className="px-5 pb-2 pt-4">
            <p className="text-[13px] text-[#b4b7c1]">
              Site Navigation
            </p>
          </div>

          {/* Navigation Links */}
          <div className="border-t border-[#e5e7ef]">

            {navmenu?.map((nav, index) => (
              <Link
                key={index}
                href={nav.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[72px] items-center justify-between border-b border-[#e5e7ef] px-6 text-[18px] font-medium text-[#303446] hover:text-[#29bdf2]"
              >

                <span className="flex items-center gap-5">
                  <nav.icon size={22} />
                  {nav.label}
                </span>

                <ChevronDown
                  size={20}
                  className="text-[#a5a8b5]"
                />

              </Link>
            ))}

          </div>

          {/* Account Links */}
          <div className="border-b border-[#e5e7ef]">

            {[
              { label: "My Account", href: "/account" },
              { label: "My Orders", href: "/account/orders" },
              { label: "My Wishlist", href: "/account/wishlist" },
              { label: "Order Tracking", href: "/orders" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block border-t border-[#e5e7ef] px-6 py-5 text-[17px] text-[#303446]"
              >
                {item.label}
              </Link>
            ))}

          </div>

        </div>
      </div>


      <header className="w-full border-t border-[#233A95] bg-white text-[#202435]">
        {/* Top Info Header */}
        <div className="hidden md:block border-b border-[#e5e5e5] ">
          <div className="mx-auto flex min-h-[32px] max-w-[1200px]  flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 text-[13px] lg:px-0">
            <div className="flex items-center gap-7">
              <Link href="/about" className="whitespace-nowrap hover:text-[#29bdf2]">
                About Us
              </Link>
              <Link href="/account" className="whitespace-nowrap hover:text-[#29bdf2]">
                My account
              </Link>
              <Link href="/wishlist" className="whitespace-nowrap hover:text-[#29bdf2]">
                Wishlist
              </Link>
              <Link href="/orders" className="hidden whitespace-nowrap hover:text-[#29bdf2] sm:block">
                Order Tracking
              </Link>
            </div>

            <div className="hidden flex items-center gap-3 xl:flex">
              <ShieldCheck size={21} strokeWidth={1.5} className="text-[#233A95]" />
              <span className="whitespace-nowrap">
                100% Secure delivery without contacting the courier
              </span>
            </div>

            <div className="hidden items-center gap-3 border-l border-[#e5e5e5] pl-7 md:flex">
              <span className="whitespace-nowrap">Need help? Call Us:</span>
              <a href="tel:+0020500" className="flex gap-2 items-center whitespace-nowrap font-semibold text-[#29bdf2]">
                <BsWhatsapp />
                + 954-944-8840
              </a>
            </div>

            <div className="hidden items-center gap-5 border-l border-[#e5e5e5] pl-7 md:flex">
              <button type="button" className="flex items-center gap-2 whitespace-nowrap">
                English <ChevronDown size={14} />
              </button>
              <button type="button" className="flex items-center gap-2 whitespace-nowrap">
                USD <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Notification Header */}
        <div >
          <HeadNotification />
        </div>

        {/* Mobile Header */}
        <div className="md:hidden top-0 border-b border-[#e5e7ef] bg-white">
          <div className="flex h-[76px] items-center justify-between px-5">

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-start"
            >
              <Menu size={32} strokeWidth={1.5} />
            </button>

            {/* Center Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <Image
                src="/logo.svg"
                alt="Blinko"
                width={125}
                height={48}
                priority
                className="h-auto w-[125px] object-contain"
              />
            </Link>

            {/* Cart */}
            <div className="flex items-center">
              <CartViewBox />
            </div>

          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block mx-auto px-4 lg:px-0">
          {/* Main header */}
          <div className="flex min-h-[100px] max-w-[1400px] mx-auto flex-wrap items-center justify-between gap-5 py-2 lg:flex-nowrap lg:gap-6">
            <Link href="/" className="flex shrink-0 flex-col items-start">
              <Image
                src="http://localhost:3000/logo.svg"
                alt="Blinko"
                width={160}
                height={60}
                priority
                unoptimized
                className="w-[160px] h-auto object-contain"

              />
              <span className="mt-1 text-[13px] text-[#9b9eaa]">
                Everything in One Place
              </span>
            </Link>

            {/* Location */}
            <div className="relative hidden w-[260px] shrink-0 lg:block">

              <button type="button" aria-expanded={locationOpen} onClick={() => setLocationOpen(!locationOpen)} className="flex h-[74px] w-full items-center justify-between rounded-[9px] border border-[#d9d9e9] px-4 text-left">
                <span>
                  <span className="block text-[15px] text-[#9b9eaa]">
                    Your Location
                  </span>
                  <span className="mt-1 block text-[18px] font-semibold text-[#233A95]">
                    {selectedLocation || "Select a Location"}
                  </span>
                </span>
                <ChevronDown size={22} className="text-[#233A95]" />
              </button>

              {locationOpen && (
                <div className="absolute left-0 top-full z-50 mt-1 w-full rounded-lg border bg-white p-2 shadow-xl">
                  {locations.map((location) => (
                    <button
                      key={location}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(location);
                        setLocationOpen(false);
                      }}
                      className="block w-full rounded-md px-4 py-3 text-left text-sm hover:bg-[#f3f4f7]"
                    >
                      {location}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              role="search"
              className="order-3 flex h-[74px] min-w-[200px] flex-1 items-center rounded-[9px] bg-[#f3f4f7] px-4 lg:order-none"
            >
              <input
                type="search"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for products..."
                aria-label="Search products"
                className="h-full min-w-0 flex-1 bg-transparent text-[18px] outline-none placeholder:text-[#9297a8]"
              />
              <button type="submit" aria-label="Search" className="ml-3 shrink-0">
                <Search size={26} strokeWidth={1.8} className="text-[#34445c]" />
              </button>
            </form>

            {/* Actions */}
            <div className="flex w-[240px] shrink-0 items-center justify-center gap-1 sm:gap-5">

              {/* Account Dropdown */}
              <div className="group/account relative flex min-w-[54px] flex-col items-center">
                <Link
                  href=""
                  className="flex flex-col items-center gap-0 text-black"
                >
                  <span className="relative flex h-9 items-center justify-center">
                    <UserRound
                      size={23}
                      strokeWidth={2}
                      className="transition-colors group-hover/account:text-[#29bdf2]"
                    />
                  </span>

                  <span className="whitespace-nowrap text-[15px] font-medium leading-2">
                    Account
                  </span>
                </Link>

                {/* Dropdown */}
                <div className="invisible absolute right-[-80px] top-full z-50 w-[260px] pt-4 opacity-0 translate-y-2 transition-all duration-200 group-hover/account:visible group-hover/account:translate-y-0 group-hover/account:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

                    {/* Welcome */}
                    <div className="border-b border-gray-100 px-3 pb-3 pt-1">
                      <h4 className="text-[18px] font-semibold text-gray-900">
                        Welcome to Blinko!
                      </h4>
                      <p className="mt-1 text-[13px] text-gray-500">
                        Manage your account & orders
                      </p>
                    </div>

                    {/* Menu */}
                    <div className="py-2">
                      {[
                        { label: "My Account", href: "/account", Icon: UserRound },
                        { label: "My Orders", href: "/account/orders", Icon: Package },
                        { label: "My Wishlist", href: "/account/wishlist", Icon: Heart },
                        { label: "My Addresses", href: "/account/addresses", Icon: MapPin },
                      ].map(({ label, href, Icon }) => (
                        <Link
                          key={label}
                          href={href}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[17px] font-medium text-gray-700 transition-colors hover:bg-[#eaf9ff] hover:text-[#29bdf2]"
                        >
                          <Icon size={18} strokeWidth={1.8} />
                          {label}
                        </Link>
                      ))}
                    </div>

                    {/* Login Button */}
                    <div className="border-t border-gray-100 px-2 pt-3 pb-1">
                      <Link
                        href="/login"
                        onClick={user && handleLogout}
                        className={`flex w-full items-center justify-center gap-2 rounded-lg ${user ? "bg-[#f23a29] hover:bg-[#d22919]" : "bg-[#29bdf2] hover:bg-[#159fd1]"} px-4 py-2.5 text-[14px] font-semibold text-white transition-colors `}
                      >
                        <LogIn size={18} />
                        {user ? "Logout" : "Login / Register"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>





              <Link
                href="/wishlist"
                className="group flex min-w-[54px] flex-col items-center gap-0 text-black"
              >
                <span className="relative flex h-9 items-center justify-center">
                  <Heart
                    size={23}
                    strokeWidth={2}
                    className="transition-colors group-hover:text-[#29bdf2]"
                  />

                  <span className="absolute -right-3 -top-0.5 flex h-[24px] min-w-[24px] items-center justify-center rounded-full bg-[#ed2525] px-1 text-[14px] font-bold leading-none text-white">
                    {wishlistItems.length || 0}
                  </span>
                </span>

                <span className="whitespace-nowrap text-[15px] font-medium leading-2">
                  Wishlist
                </span>
              </Link>


              {/* <Link
              href="/cart"
              className="group flex min-w-[54px] flex-col items-center gap-0 text-black"
            >
              <span className="relative flex h-9 items-center justify-center">
                <ShoppingCart
                  size={23}
                  strokeWidth={2}
                  className="transition-colors group-hover:text-[#29bdf2]"
                />

                <span className="absolute -right-3 -top-0.5 flex h-[24px] min-w-[24px] items-center justify-center rounded-full bg-[#ed2525] px-1 text-[14px] font-bold leading-none text-white">
                  {cartItems.length || 0}
                </span>
              </span>

              <span className="whitespace-nowrap text-[15px] font-medium leading-2">
                Your Cart
              </span>
            </Link> */}

              <CartViewBox />

            </div>
          </div>

          {/* Navigation */}
          <div className=" bg-[#f3f4f74a]">
            <div className="max-w-[1400px] mx-auto flex min-h-[84px] items-center gap-4 lg:gap-10 ">
              <div className="relative hidden w-[314px]  shrink-0 lg:block">
                <button
                  type="button"
                  aria-expanded={categoryOpen}
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex h-[60px] w-full items-center justify-between rounded-full bg-[#29bdf2] px-8 text-white hover:bg-[#16aee4]"
                >
                  <span className="flex items-center gap-5">
                    <Menu size={24} />
                    <span className="whitespace-nowrap text-[18px] font-semibold uppercase">
                      All Categories
                    </span>
                  </span>
                  <ChevronDown size={22} />
                </button>

                <span className="absolute -right-3 top-[50%] translate-y-[-50%] rounded-full bg-[#f0f0f5] px-2 py-0.5 text-[14px] text-[#73778a]">
                  {meta?.total}
                </span>

                {categoryOpen && (
                  <div className="absolute left-0 top-full z-50 mt-2 max-h-[420px] w-full overflow-y-auto rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                    {categories.map((category, index) => (
                      <Link
                        key={category._id}
                        href={`/shop?category=${encodeURIComponent(category.slug)}`}
                        onClick={() => setCategoryOpen(false)}
                        className="block px-6 py-3 text-[15px] hover:bg-[#f3f4f7] hover:text-[#233A95]"
                      >
                        <div className='flex items-center gap-4'>
                          <Image
                            className="h-6 w-6 block"
                            src={'http://localhost:5000/category/' + category.image}
                            alt=""
                            width={30}
                            height={30}
                            unoptimized
                          />
                          <div className="text-[18px]">{category.name}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <nav className="flex min-w-0 flex-1 items-center justify-between gap-1   overflow-x-auto">

                {
                  navmenu?.map((nav, index) => (
                    <Link
                      key={index}
                      href={nav.href}
                      className="flex shrink-0 items-center gap-4 text-[17px] font-medium hover:text-[#29bdf2]"
                    >
                      <nav.icon size={20} /> {nav.label}
                    </Link>
                  ))
                }

              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}