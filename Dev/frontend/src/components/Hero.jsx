import React, { useState, useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: "Prédiction de Prix",
      subtitle: "Intelligente",
      description: "Découvrez la valeur réelle de votre véhicule grâce à notre IA de pointe. Estimation précise et instantanée pour tous les modèles.",
      moduleDescription: "Module de prédiction basé sur l'analyse de milliers de données de véhicules. Utilise des algorithmes de machine learning avancés pour fournir des estimations fiables.",
      stats: [
        { number: '95%', label: 'Précision' },
        { number: '10K+', label: 'Véhicules' },
        { number: '24/7', label: 'Disponible' },
        { number: '5min', label: 'Estimation' }
      ],
      cta: "Essai Gratuit",
      secondary: "Voir la Démo",
      theme: "from-red-500 to-orange-500",
      image: "/images/istockphoto-1401800610-612x612.jpg",
      imageAlt: "Chevrolet Camaro - Module Prédiction"
    },
    {
      id: 2,
      title: "Analyse Avancée",
      subtitle: "IA & Machine Learning",
      description: "Notre système utilise les dernières technologies d'intelligence artificielle pour analyser chaque détail de votre véhicule et fournir une estimation ultra-précise.",
      moduleDescription: "Module d'analyse utilisant des réseaux de neurones profonds et des algorithmes de traitement d'image pour évaluer l'état et les caractéristiques du véhicule.",
      stats: [
        { number: '50+', label: 'Critères' },
        { number: '99.9%', label: 'Fiabilité' },
        { number: '1M+', label: 'Données' },
        { number: '0.1s', label: 'Vitesse' }
      ],
      cta: "Commencer Maintenant",
      secondary: "En savoir plus",
      theme: "from-blue-500 to-purple-500",
      image: "/images/istockphoto-1419988769-612x612.jpg",
      imageAlt: "Tesla - Module IA"
    },
    {
      id: 3,
      title: "Expertise Automobile",
      subtitle: "Professionnelle",
      description: "Bénéficiez de l'expertise de nos spécialistes automobiles et de notre base de données complète de véhicules pour des estimations fiables et justes.",
      moduleDescription: "Module d'expertise intégrant les connaissances de mécaniciens certifiés et une base de données complète des marques et modèles du marché.",
      stats: [
        { number: '15+', label: 'Années Exp' },
        { number: '100+', label: 'Marques' },
        { number: '500K+', label: 'Clients' },
        { number: '4.9★', label: 'Note' }
      ],
      cta: "Devenir Expert",
      secondary: "Nos Services",
      theme: "from-green-500 to-teal-500",
      image: "/images/istockphoto-1416992549-612x612.jpg",
      imageAlt: "Ferrari - Module Expertise"
    },
    {
      id: 4,
      title: "Innovation Continue",
      subtitle: "Technologique",
      description: "Nous améliorons constamment nos algorithmes et notre plateforme pour vous offrir la meilleure expérience de prédiction de prix du marché.",
      moduleDescription: "Module d'innovation avec mises à jour automatiques, nouvelles fonctionnalités et améliorations continues basées sur les retours utilisateurs.",
      stats: [
        { number: '2024', label: 'Version' },
        { number: 'AI 2.0', label: 'Technologie' },
        { number: '24/7', label: 'Support' },
        { number: '100%', label: 'Sécurisé' }
      ],
      cta: "Découvrir Plus",
      secondary: "Contactez-nous",
      theme: "from-pink-500 to-red-500",
      image: "/images/istockphoto-1446257941-612x612.jpg",
      imageAlt: "Audi - Module Innovation"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-dark via-dark-light to-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-20"></div>
      
      {/* Single Moving Block Container */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={slide.id} className="w-full flex-shrink-0">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-stretch h-full p-8 lg:p-12">
                  {/* Content Left */}
                  <div className="space-y-6 flex flex-col justify-center">
                    {/* Title Section */}
                    <div className="space-y-6">
                      <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                        <span className="text-white">{slide.title}</span>
                        <br />
                        <span className={`text-gradient bg-gradient-to-r ${slide.theme} bg-clip-text`}>
                          {slide.subtitle}
                        </span>
                      </h1>
                      <p className="text-xl text-gray-300 leading-relaxed">
                        {slide.description}
                      </p>
                    </div>
                  </div>
       
                  {/* Car Image Right */}
                  <div className="relative h-full">
                    <div className="relative z-10 h-full">
                      {/* Car Image for each slide */}
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        className="w-full h-full object-cover rounded-2xl border border-red-500/30"
                      />
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl blur-3xl opacity-50"></div>
                    </div>
                    
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-pattern rounded-2xl"></div>
                    
                    {/* Floating Elements */}
                    <div className="absolute top-4 left-4 bg-dark-lighter rounded-lg px-3 py-2 border border-gray-600">
                      <span className="text-white text-sm font-medium">{slide.id}/{slides.length}</span>
                    </div>
                    
                    {/* Module Badge */}
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-primary/20 to-transparent backdrop-blur-sm rounded-lg px-3 py-2 border border-primary/30">
                      <span className="text-primary text-sm font-medium">Module {slide.id}</span>
                    </div>
                    
                    {/* Light Spots */}
                    <div className="absolute bottom-8 left-8 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
                    <div className="absolute bottom-12 right-12 w-3 h-3 bg-accent-yellow rounded-full animate-pulse-slow"></div>
                    <div className="absolute top-12 right-8 w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slide Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-dark-light/80 hover:bg-dark-light border border-gray-600 rounded-full p-3 text-white hover:text-primary transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-dark-light/80 hover:bg-dark-light border border-gray-600 rounded-full p-3 text-white hover:text-primary transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-primary scale-125' 
                  : 'bg-gray-500 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
