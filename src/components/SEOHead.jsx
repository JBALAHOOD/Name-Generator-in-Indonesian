import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEOHead = () => {
  const location = useLocation();

  const seoData = {
    '/': {
      title: 'Generator Nama Bisnis Indonesia - Ciptakan Nama Unik untuk Bisnis Anda',
      description: 'Generator nama bisnis Indonesia terbaik untuk restoran, fashion, teknologi, dan jasa. Dapatkan ide nama bisnis kreatif dan unik dengan mudah. Gratis dan mudah digunakan!',
      keywords: 'generator nama bisnis, nama bisnis indonesia, ide nama bisnis, nama restoran, nama toko fashion, nama perusahaan teknologi, nama jasa, bisnis indonesia'
    },
    '/restaurant': {
      title: 'Generator Nama Restoran Indonesia - Ide Nama Unik untuk Bisnis Kuliner',
      description: 'Ciptakan nama restoran yang menarik dan mudah diingat. Generator nama restoran Indonesia dengan berbagai pilihan kreatif untuk bisnis kuliner Anda.',
      keywords: 'generator nama restoran, nama restoran indonesia, ide nama restoran, nama warung, nama cafe, bisnis kuliner indonesia'
    },
    '/fashion': {
      title: 'Generator Nama Toko Fashion - Ide Nama Kreatif untuk Bisnis Mode',
      description: 'Temukan nama toko fashion yang stylish dan memorable. Generator nama untuk butik, toko pakaian, dan bisnis fashion Indonesia.',
      keywords: 'generator nama fashion, nama toko fashion, nama butik, ide nama toko pakaian, bisnis fashion indonesia'
    },
    '/technology': {
      title: 'Generator Nama Perusahaan Teknologi - Ide Nama Modern untuk Startup',
      description: 'Ciptakan nama perusahaan teknologi yang inovatif dan profesional. Generator nama untuk startup, software house, dan bisnis IT Indonesia.',
      keywords: 'generator nama teknologi, nama perusahaan teknologi, nama startup, software house, bisnis IT indonesia'
    },
    '/services': {
      title: 'Generator Nama Jasa - Ide Nama Profesional untuk Bisnis Layanan',
      description: 'Temukan nama yang tepat untuk bisnis jasa Anda. Generator nama untuk konsultan, agensi, dan berbagai layanan profesional Indonesia.',
      keywords: 'generator nama jasa, nama bisnis jasa, ide nama layanan, konsultan, agensi, bisnis layanan indonesia'
    }
  };

  useEffect(() => {
    const currentSEO = seoData[location.pathname] || seoData['/'];
    
    // Update document title
    document.title = currentSEO.title;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', currentSEO.description);
    }
    
    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', currentSEO.keywords);
    }
    
    // Update Open Graph title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', currentSEO.title);
    }
    
    // Update Open Graph description
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', currentSEO.description);
    }
    
    // Update Twitter title
    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', currentSEO.title);
    }
    
    // Update Twitter description
    const twitterDescription = document.querySelector('meta[property="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', currentSEO.description);
    }
    
    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const baseUrl = 'https://generator-nama-bisnis.com';
      const fullUrl = location.pathname === '/' ? baseUrl : `${baseUrl}${location.pathname}`;
      canonical.setAttribute('href', fullUrl);
    }
  }, [location.pathname]);

  return null;
};

export default SEOHead;