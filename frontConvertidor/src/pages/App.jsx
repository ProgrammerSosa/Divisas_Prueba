import { Convertidor } from '../components/convertidor/Convertidor.jsx'
import { Navbar } from '../components/Navbar/Navbar.jsx'
import { Footer } from '../components/Footer/Footer.jsx'
export const App = () => {
  return (
    <main>
      <Navbar />
      <Convertidor />
      <Footer />
    </main>
  )
}


