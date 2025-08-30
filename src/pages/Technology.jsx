import React from 'react'
import { Cpu } from 'lucide-react'
import CategoryHero from '../components/CategoryHero'
import NameGenerator from '../components/NameGenerator'
import SEOContent from '../components/SEOContent'

const Technology = () => {
  const examples = [
    'Digital Solusi Nusantara',
    'Inovasi Tech Center',
    'Smart Indonesia Hub',
    'Teknologi Maju Bersama',
    'Cyber Solutions Pro',
    'Digital Innovation Labs'
  ]

  return (
    <div>
      <CategoryHero
        title="Generator Nama Teknologi"
        description="Buat nama perusahaan teknologi yang inovatif dan futuristik. Ideal untuk startup tech, software house, dan bisnis digital."
        icon={Cpu}
        gradient="from-blue-600 via-cyan-500 to-teal-500"
        examples={examples}
      />
      
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NameGenerator
            defaultCategory="teknologi"
            title="Generator Nama Teknologi"
          />
        </div>
      </div>
      
      <SEOContent category="technology" />
    </div>
  )
}

export default Technology