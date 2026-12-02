"use client"

import React from 'react'
import HeroBanner from '../components/users/HeroBanner'
import CategorySection from '../components/users/Homepage/CategorySection'
import BestSellers from '../components/users/Homepage/BestSeller'
import PromoBanners from '../components/users/Homepage/PromoBanners'
import Header from '../components/admin/Header'
import TopProducts from '../components/users/Homepage/TopProducts'


export default function HomePage() {

  return (
    <div>
      <section >
        <HeroBanner />
      </section>
      <section className="py-4 mt-8">
        <CategorySection />
      </section>

      <section className="py-4">
        <BestSellers />
      </section>

      <div className='my-8'>
        <PromoBanners />
      </div>

      <section className="py-4">
        <TopProducts />
      </section>

       
    </div>
  )
}
