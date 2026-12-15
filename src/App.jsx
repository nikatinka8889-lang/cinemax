import { Outlet, useLocation } from 'react-router'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Hero from './components/Hero/Hero'
import './App.scss'

export default function Layout() {
  const location = useLocation()

  return (
    <div className="cinemax">
      <Header />

      {location.pathname === '/' && <Hero />}

      <main className="content">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}