import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Home from './components/Home/Home.jsx'
// import Category from './components/Home/Category.jsx'
// import FeaturedCollection from './components/Home/FeaturedCollection.jsx'
// import PromotionalBanner from './components/Home/PromotionalBanner.jsx'
// import WhyChooseUs from './components/Home/WhyChooseUs.jsx'
// import Newsletter from './components/Home/Newsletter.jsx'
// import Footer from './components/Footer.jsx'
// import NavBar from './components/Navbar.jsx'
import ShopPage from './pages/ShopPage/ShopPage.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    <NavBar />
    <Home />
    <Category />
    <FeaturedCollection />
    <PromotionalBanner />
    <WhyChooseUs />
    <Newsletter />
    <Footer /> */}
    <ShopPage />
  </StrictMode>,
)
