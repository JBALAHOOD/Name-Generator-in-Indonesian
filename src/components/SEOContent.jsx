import React from 'react'
import { Lightbulb, Target, Sparkles } from 'lucide-react'

const SEOContent = ({ category }) => {
  const getContent = () => {
    switch (category) {
      case 'restaurant':
        return {
          tips: [
            'Pilih nama yang mudah diingat dan diucapkan pelanggan',
            'Pertimbangkan jenis masakan atau konsep restoran Anda',
            'Hindari nama yang terlalu panjang atau rumit',
            'Pastikan nama tersedia untuk domain dan media sosial'
          ],
          examples: [
            'Warung Rasa Nusantara - menggambarkan cita rasa Indonesia',
            'Dapur Mama Sari - memberikan kesan homemade dan hangat',
            'Restoran Bumbu Tradisi - menekankan keaslian rasa tradisional'
          ]
        }
      case 'fashion':
        return {
          tips: [
            'Nama harus mencerminkan style dan target market Anda',
            'Pertimbangkan tren fashion yang sedang populer',
            'Pilih nama yang terdengar stylish dan modern',
            'Pastikan nama mudah untuk branding di media sosial'
          ],
          examples: [
            'Butik Elegan Style - menggambarkan fashion berkelas',
            'Trend Kekinian Store - menekankan fashion up-to-date',
            'Fashion Lokal Pride - mendukung produk lokal Indonesia'
          ]
        }
      case 'technology':
        return {
          tips: [
            'Gunakan nama yang terdengar inovatif dan futuristik',
            'Pertimbangkan layanan teknologi yang Anda tawarkan',
            'Pilih nama yang mudah untuk domain .com',
            'Pastikan nama tidak bertentangan dengan brand teknologi besar'
          ],
          examples: [
            'Digital Solusi Nusantara - menggambarkan solusi teknologi lokal',
            'Inovasi Tech Center - menekankan pusat inovasi teknologi',
            'Smart Indonesia Hub - menggabungkan teknologi dan identitas nasional'
          ]
        }
      case 'services':
        return {
          tips: [
            'Nama harus menggambarkan jenis layanan yang ditawarkan',
            'Pilih nama yang memberikan kesan profesional dan terpercaya',
            'Hindari nama yang terlalu generik atau umum',
            'Pertimbangkan target pasar dan lokasi bisnis Anda'
          ],
          examples: [
            'Jasa Konsultan Bisnis Pro - menggambarkan layanan profesional',
            'Solusi Cepat Indonesia - menekankan kecepatan dan kualitas',
            'Layanan Terpercaya Nusantara - memberikan kesan dapat diandalkan'
          ]
        }
      default:
        return {
          tips: [
            'Pilih nama yang mudah diingat dan diucapkan',
            'Pastikan nama mencerminkan nilai dan visi bisnis Anda',
            'Hindari nama yang terlalu panjang atau rumit',
            'Periksa ketersediaan domain dan trademark'
          ],
          examples: [
            'Sukses Mandiri Indonesia - menggambarkan kemandirian dan kesuksesan',
            'Berkah Nusantara Jaya - memberikan kesan berkah dan kemakmuran',
            'Prima Solusi Terpercaya - menekankan kualitas dan kepercayaan'
          ]
        }
    }
  }

  const content = getContent()

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Tips Memilih Nama Bisnis yang Tepat
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Panduan lengkap untuk menciptakan nama bisnis yang memorable dan efektif
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tips Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-yellow-100 rounded-full p-3 mr-4">
                <Lightbulb className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Tips Penting
              </h3>
            </div>
            <ul className="space-y-4">
              {content.tips.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <div className="bg-blue-100 rounded-full p-1 mr-3 mt-1 flex-shrink-0">
                    <Target className="h-3 w-3 text-blue-600" />
                  </div>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Examples Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-purple-100 rounded-full p-3 mr-4">
                <Sparkles className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Contoh Nama Bisnis
              </h3>
            </div>
            <div className="space-y-4">
              {content.examples.map((example, index) => {
                const [name, description] = example.split(' - ')
                return (
                  <div key={index} className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-1">{name}</h4>
                    <p className="text-gray-600 text-sm">{description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Additional SEO Content */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Mengapa Nama Bisnis yang Baik Penting?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Mudah Diingat
              </h4>
              <p className="text-gray-600">
                Nama yang baik akan mudah diingat pelanggan dan membantu word-of-mouth marketing.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Branding Kuat
              </h4>
              <p className="text-gray-600">
                Nama yang unik membantu membangun identitas brand yang kuat dan berbeda dari kompetitor.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Profesional
              </h4>
              <p className="text-gray-600">
                Nama yang tepat memberikan kesan profesional dan meningkatkan kepercayaan pelanggan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SEOContent