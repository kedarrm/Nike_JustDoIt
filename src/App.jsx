
import './App.css'
import Features from './components/Features'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'

function App() {

  return (
    <>
      <div className="App">
        <Header />
        <Hero />
        <Products />
        <Features />
        <Footer />
      </div>
    </>
  )
}

export default App
