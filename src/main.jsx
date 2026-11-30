import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home/Home.jsx'
import Category from './components/Category.jsx'
import FeaturedCollection from './components/FeaturedCollection.jsx'
import PromotionalBanner from './components/PromotionalBanner.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Home />
    <Category />
    <FeaturedCollection />
    <PromotionalBanner />
    <WhyChooseUs />
    <Newsletter />
    <Footer />
  </StrictMode>,
)
