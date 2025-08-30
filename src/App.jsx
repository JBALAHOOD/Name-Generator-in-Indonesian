import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import SEOHead from './components/SEOHead'
import Home from './pages/Home'
import Restaurant from './pages/Restaurant'
import Fashion from './pages/Fashion'
import Technology from './pages/Technology'
import Services from './pages/Services'

function App() {
  return (
    <Router>
      <SEOHead />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/fashion" element={<Fashion />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App