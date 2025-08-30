import React from 'react'
import { ChefHat } from 'lucide-react'
import CategoryHero from '../components/CategoryHero'
import NameGenerator from '../components/NameGenerator'
import SEOContent from '../components/SEOContent'

const Restaurant = () => {
  const examples = [
    'Warung Rasa Nusantara',
    'Dapur Mama Sari',
    'Restoran Bumbu Tradisi',
    'Kedai Cita Rasa',
    'Rumah Makan Berkah',
    'Warung Sederhana Jaya'
  ]

  return (
    <div>
      <CategoryHero
        title="Generator Nama Restoran"
        description="Temukan nama restoran yang menggugah selera dan mudah diingat. Cocok untuk warung, kedai, restoran, dan bisnis kuliner lainnya."
        icon={ChefHat}
        gradient="from-orange-500 via-red-500 to-pink-500"
        examples={examples}
      />
      
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NameGenerator
            defaultCategory="restoran"
            title="Generator Nama Restoran"
          />
        </div>
      </div>
      
      <SEOContent category="restaurant" />
    </div>
  )
}

export default Restaurant