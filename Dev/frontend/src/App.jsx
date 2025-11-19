import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import PricePrediction from './components/PricePrediction'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="prediction">
          <PricePrediction />
        </section>
        <section id="about">
          <Footer />
        </section>
      </main>
    </div>
  )
}

export default App
