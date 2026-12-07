import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Home from './pages/home'

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>  {/* <-- Added minHeight to push footer down */}
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}