import React from 'react'
import { Sparkles } from 'lucide-react'
import CategoryHero from '../components/CategoryHero'
import NameGenerator from '../components/NameGenerator'
import SEOContent from '../components/SEOContent'

const Home = () => {
  const examples = [
    'Sukses Mandiri Indonesia',
    'Berkah Nusantara Jaya',
    'Prima Solusi Terpercaya',
    'Inovasi Kreatif Nusantara',
    'Maju Bersama Indonesia',
    'Cahaya Harapan Bangsa'
  ]

  return (
    <div>
      <CategoryHero
        title="Generator Nama Bisnis Indonesia"
        description="Buat nama bisnis yang unik, memorable, dan sesuai dengan identitas Indonesia. Dapatkan inspirasi nama bisnis terbaik untuk berbagai kategori usaha."
        icon={Sparkles}
        gradient="from-blue-600 via-purple-600 to-pink-600"
        examples={examples}
      />
      
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NameGenerator
            defaultCategory="umum"
            title="Generator Nama Bisnis"
          />
        </div>
      </div>
      
      <SEOContent category="general" />
    </div>
  )
}

export default Home