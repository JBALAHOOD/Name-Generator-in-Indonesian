import React from 'react'
import { Shirt } from 'lucide-react'
import CategoryHero from '../components/CategoryHero'
import NameGenerator from '../components/NameGenerator'
import SEOContent from '../components/SEOContent'

const Fashion = () => {
  const examples = [
    'Butik Elegan Style',
    'Trend Kekinian Store',
    'Fashion Lokal Pride',
    'Gaya Modis Indonesia',
    'Koleksi Cantik Nusantara',
    'Style Modern Berkelas'
  ]

  return (
    <div>
      <CategoryHero
        title="Generator Nama Fashion"
        description="Ciptakan nama brand fashion yang stylish dan memorable. Sempurna untuk butik, toko pakaian, dan bisnis fashion lainnya."
        icon={Shirt}
        gradient="from-pink-500 via-purple-500 to-indigo-500"
        examples={examples}
      />
      
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NameGenerator
            defaultCategory="fashion"
            title="Generator Nama Fashion"
          />
        </div>
      </div>
      
      <SEOContent category="fashion" />
    </div>
  )
}

export default Fashion