import React from 'react';
import { ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  const businessResources = [
    {
      title: 'Kementerian Koperasi dan UKM',
      url: 'https://www.kemenkopukm.go.id/',
      description: 'Portal resmi pemerintah untuk UMKM Indonesia'
    },
    {
      title: 'OSS (Online Single Submission)',
      url: 'https://oss.go.id/',
      description: 'Sistem perizinan berusaha terintegrasi secara elektronik'
    },
    {
      title: 'Badan Pusat Statistik',
      url: 'https://www.bps.go.id/',
      description: 'Data statistik ekonomi dan bisnis Indonesia'
    },
    {
      title: 'Bank Indonesia',
      url: 'https://www.bi.go.id/',
      description: 'Informasi ekonomi dan kebijakan moneter'
    },
    {
      title: 'Otoritas Jasa Keuangan',
      url: 'https://www.ojk.go.id/',
      description: 'Regulasi dan pengawasan jasa keuangan'
    },
    {
      title: 'Indonesia Investment',
      url: 'https://www.indonesia-investments.com/',
      description: 'Portal investasi dan bisnis Indonesia'
    }
  ];

  const businessCategories = [
    {
      title: 'Asosiasi Pengusaha Indonesia',
      url: 'https://www.apindo.or.id/',
      description: 'Organisasi pengusaha terbesar di Indonesia'
    },
    {
      title: 'Kamar Dagang Indonesia',
      url: 'https://www.kadin.id/',
      description: 'Organisasi bisnis dan perdagangan Indonesia'
    },
    {
      title: 'Startup Ranking Indonesia',
      url: 'https://www.startupranking.com/countries/indonesia',
      description: 'Database startup dan teknologi Indonesia'
    },
    {
      title: 'Indonesia Creative Economy',
      url: 'https://www.bekraf.go.id/',
      description: 'Badan Ekonomi Kreatif Indonesia'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-400">Generator Nama Bisnis Indonesia</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Platform terpercaya untuk menghasilkan nama bisnis kreatif dan unik. 
              Membantu entrepreneur Indonesia menemukan identitas brand yang tepat 
              untuk berbagai kategori bisnis.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Dibuat dengan</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>untuk UMKM Indonesia</span>
            </div>
          </div>

          {/* Government & Official Resources */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-400">Sumber Daya Bisnis Resmi</h4>
            <ul className="space-y-2">
              {businessResources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start space-x-2 text-sm text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3 mt-0.5 flex-shrink-0 opacity-60 group-hover:opacity-100" />
                    <div>
                      <div className="font-medium">{resource.title}</div>
                      <div className="text-xs text-gray-500">{resource.description}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Organizations */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-400">Organisasi Bisnis</h4>
            <ul className="space-y-2">
              {businessCategories.map((category, index) => (
                <li key={index}>
                  <a 
                    href={category.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start space-x-2 text-sm text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3 mt-0.5 flex-shrink-0 opacity-60 group-hover:opacity-100" />
                    <div>
                      <div className="font-medium">{category.title}</div>
                      <div className="text-xs text-gray-500">{category.description}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 Generator Nama Bisnis Indonesia. Semua hak dilindungi.
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Kebijakan Privasi</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Syarat Penggunaan</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Kontak</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">FAQ</a>
            </div>
          </div>
          
          {/* SEO Keywords Footer */}
          <div className="mt-6 text-xs text-gray-500 leading-relaxed">
            <p>
              <strong>Kata Kunci:</strong> generator nama bisnis indonesia, ide nama bisnis, 
              nama restoran unik, nama toko fashion, nama perusahaan teknologi, 
              nama jasa profesional, bisnis UMKM indonesia, startup indonesia, 
              brand naming indonesia, creative business names, indonesian business generator
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;