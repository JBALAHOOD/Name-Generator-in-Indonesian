import React from 'react'
import { Briefcase } from 'lucide-react'
import CategoryHero from '../components/CategoryHero'
import NameGenerator from '../components/NameGenerator'
import SEOContent from '../components/SEOContent'

const Services = () => {
  const examples = [
    'Jasa Konsultan Bisnis Pro',
    'Solusi Cepat Indonesia',
    'Layanan Terpercaya Nusantara',
    'Profesional Service Center',
    'Ahli Solusi Terbaik',
    'Konsultan Handal Indonesia'
  ]

  return (
    <div>
      <CategoryHero
        title="Generator Nama Layanan"
        description="Temukan nama untuk bisnis jasa dan layanan yang profesional dan terpercaya. Cocok untuk konsultan, jasa, dan service provider."
        icon={Briefcase}
        gradient="from-green-600 via-emerald-500 to-teal-500"
        examples={examples}
      />
      
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NameGenerator
            defaultCategory="layanan"
            title="Generator Nama Layanan"
          />
        </div>
      </div>
      
      <SEOContent category="services" />
    </div>
  )
}

export default Services