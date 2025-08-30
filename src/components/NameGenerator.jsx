import React, { useState } from 'react'
import { Copy, Sparkles, Loader2, Check } from 'lucide-react'

const NameGenerator = ({ defaultCategory = 'umum', title = 'Generator Nama Bisnis' }) => {
  const [keywords, setKeywords] = useState('')
  const [category, setCategory] = useState(defaultCategory)
  const [style, setStyle] = useState('modern')
  const [length, setLength] = useState('sedang')
  const [generatedNames, setGeneratedNames] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState(null)

  const categories = [
    { value: 'umum', label: 'Umum' },
    { value: 'teknologi', label: 'Teknologi' },
    { value: 'restoran', label: 'Restoran & Kuliner' },
    { value: 'fashion', label: 'Fashion & Pakaian' },
    { value: 'layanan', label: 'Jasa & Layanan' },
  ]

  const styles = [
    { value: 'modern', label: 'Modern' },
    { value: 'klasik', label: 'Klasik' },
    { value: 'unik', label: 'Unik & Kreatif' },
  ]

  const lengths = [
    { value: 'pendek', label: 'Pendek (1-2 kata)' },
    { value: 'sedang', label: 'Sedang (2-3 kata)' },
    { value: 'panjang', label: 'Panjang (3+ kata)' },
  ]

  // Local name generation logic
  const generateNames = async () => {
    if (!keywords.trim()) return

    setIsGenerating(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const baseNames = {
      umum: [
        'Sukses', 'Maju', 'Berkah', 'Jaya', 'Prima', 'Utama', 'Mandiri', 'Sejahtera',
        'Gemilang', 'Cemerlang', 'Terpercaya', 'Andalan', 'Pilihan', 'Favorit'
      ],
      teknologi: [
        'Digital', 'Smart', 'Tech', 'Cyber', 'Inovasi', 'Solusi', 'Sistem', 'Data',
        'Cloud', 'AI', 'Robotik', 'Otomasi', 'Canggih', 'Modern'
      ],
      restoran: [
        'Rasa', 'Dapur', 'Warung', 'Kedai', 'Bumbu', 'Kuliner', 'Masakan', 'Cita',
        'Lezat', 'Nikmat', 'Gurih', 'Sedap', 'Istimewa', 'Spesial'
      ],
      fashion: [
        'Style', 'Mode', 'Trend', 'Butik', 'Koleksi', 'Elegan', 'Cantik', 'Indah',
        'Glamour', 'Chic', 'Eksklusif', 'Premium', 'Berkelas', 'Mewah'
      ],
      layanan: [
        'Jasa', 'Layanan', 'Servis', 'Bantuan', 'Solusi', 'Konsultan', 'Ahli', 'Pro',
        'Terpercaya', 'Handal', 'Cepat', 'Tepat', 'Berkualitas', 'Profesional'
      ]
    }

    const suffixes = {
      modern: ['Hub', 'Center', 'Studio', 'Lab', 'Works', 'Pro', 'Plus', 'Max'],
      klasik: ['Tradisional', 'Asli', 'Murni', 'Sejati', 'Tulen', 'Ori', 'Khas'],
      unik: ['Kreatif', 'Inovatif', 'Unik', 'Spesial', 'Eksklusif', 'Limited']
    }

    const prefixes = ['Nusantara', 'Indonesia', 'Lokal', 'Nasional', 'Daerah']
    
    const keywordWords = keywords.split(' ').filter(word => word.length > 0)
    const categoryWords = baseNames[category] || baseNames.umum
    const styleWords = suffixes[style] || suffixes.modern

    const names = []
    
    // Generate different combinations
    for (let i = 0; i < 25; i++) {
      let name = ''
      const randomKeyword = keywordWords[Math.floor(Math.random() * keywordWords.length)]
      const randomCategory = categoryWords[Math.floor(Math.random() * categoryWords.length)]
      const randomStyle = styleWords[Math.floor(Math.random() * styleWords.length)]
      const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)]
      
      if (length === 'pendek') {
        const combinations = [
          `${randomKeyword} ${randomCategory}`,
          `${randomCategory} ${randomKeyword}`,
          `${randomKeyword} ${randomStyle}`,
          randomKeyword.charAt(0).toUpperCase() + randomKeyword.slice(1)
        ]
        name = combinations[Math.floor(Math.random() * combinations.length)]
      } else if (length === 'sedang') {
        const combinations = [
          `${randomKeyword} ${randomCategory} ${randomStyle}`,
          `${randomCategory} ${randomKeyword} Indonesia`,
          `${randomPrefix} ${randomKeyword}`,
          `${randomKeyword} ${randomCategory} Center`
        ]
        name = combinations[Math.floor(Math.random() * combinations.length)]
      } else {
        const combinations = [
          `${randomPrefix} ${randomKeyword} ${randomCategory} ${randomStyle}`,
          `${randomCategory} ${randomKeyword} Indonesia Terpercaya`,
          `${randomKeyword} ${randomCategory} Nusantara Premium`,
          `Pusat ${randomKeyword} ${randomCategory} Modern`
        ]
        name = combinations[Math.floor(Math.random() * combinations.length)]
      }
      
      // Capitalize first letter of each word
      name = name.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join(' ')
      
      if (!names.includes(name)) {
        names.push(name)
      }
    }

    setGeneratedNames(names.slice(0, 20))
    setIsGenerating(false)
  }

  const copyToClipboard = async (name, index) => {
    try {
      await navigator.clipboard.writeText(name)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
          <Sparkles className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Ciptakan nama bisnis yang unik dan menarik untuk kesuksesan usaha Anda.
          Dapatkan inspirasi nama yang sempurna dalam hitungan detik.
        </p>
      </div>

      {/* Generator Form */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Keywords Input */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kata Kunci Bisnis
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Contoh: kopi, makanan, teknologi"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kategori
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Style Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gaya
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {styles.map((styleOption) => (
                <option key={styleOption.value} value={styleOption.value}>
                  {styleOption.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Length Select */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Panjang Nama
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {lengths.map((lengthOption) => (
              <label key={lengthOption.value} className="flex items-center">
                <input
                  type="radio"
                  name="length"
                  value={lengthOption.value}
                  checked={length === lengthOption.value}
                  onChange={(e) => setLength(e.target.value)}
                  className="mr-3 text-blue-600"
                />
                <span className="text-sm text-gray-700">{lengthOption.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generateNames}
          disabled={!keywords.trim() || isGenerating}
          className="w-full bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Membuat Nama...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              <span>Generate Nama Bisnis</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Names */}
      {generatedNames.length > 0 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nama Bisnis yang Dihasilkan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {generatedNames.map((name, index) => (
              <div
                key={index}
                className="group bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors cursor-pointer"
                onClick={() => copyToClipboard(name, index)}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                    {name}
                  </span>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    {copiedIndex === index ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Klik pada nama untuk menyalin ke clipboard
          </p>
        </div>
      )}
    </div>
  )
}

export default NameGenerator