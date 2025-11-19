import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, X, Star, Heart } from 'lucide-react'

const CarGallery = () => {
  const [selectedCar, setSelectedCar] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [favorites, setFavorites] = useState(new Set())

  const cars = [
    {
      id: 1,
      name: 'Tesla Model S',
      brand: 'TESLA',
      price: '89,990 €',
      image: '/images/istockphoto-1419988769-612x612.jpg',
      description: 'Voiture électrique de luxe avec performance exceptionnelle',
      specs: {
        power: '670 ch',
        acceleration: '2.1s',
        range: '600 km'
      }
    },
    {
      id: 2,
      name: 'Chevrolet Camaro',
      brand: 'CHEVROLET',
      price: '45,000 €',
      image: '/images/istockphoto-1401800610-612x612.jpg',
      description: 'Muscle car américain avec moteur V8 puissant',
      specs: {
        power: '455 ch',
        acceleration: '4.0s',
        range: '450 km'
      }
    },
    {
      id: 3,
      name: 'Ferrari F8',
      brand: 'FERRARI',
      price: '225,000 €',
      image: '/images/istockphoto-1416992549-612x612.jpg',
      description: 'Supercar italienne avec design et performance exceptionnels',
      specs: {
        power: '720 ch',
        acceleration: '2.9s',
        range: '400 km'
      }
    },
    {
      id: 4,
      name: 'Audi RS6',
      brand: 'AUDI',
      price: '125,000 €',
      image: '/images/istockphoto-1446257941-612x612.jpg',
      description: 'Berline sportive allemande avec espace et performance',
      specs: {
        power: '600 ch',
        acceleration: '3.6s',
        range: '500 km'
      }
    },
    {
      id: 5,
      name: 'BMW M3',
      brand: 'BMW',
      price: '95,000 €',
      image: '/images/istockphoto-1502960058-612x612.jpg',
      description: 'Berline sportive allemande avec technologie avancée',
      specs: {
        power: '510 ch',
        acceleration: '3.8s',
        range: '480 km'
      }
    }
  ]

  const toggleFavorite = (carId) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(carId)) {
      newFavorites.delete(carId)
    } else {
      newFavorites.add(carId)
    }
    setFavorites(newFavorites)
  }

  const openModal = (car, index) => {
    setSelectedCar(car)
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setSelectedCar(null)
  }

  const nextCar = () => {
    const nextIndex = (currentIndex + 1) % cars.length
    setCurrentIndex(nextIndex)
    setSelectedCar(cars[nextIndex])
  }

  const prevCar = () => {
    const prevIndex = (currentIndex - 1 + cars.length) % cars.length
    setCurrentIndex(prevIndex)
    setSelectedCar(cars[prevIndex])
  }

  return (
    <section className="py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Notre Collection de Voitures
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Découvrez notre sélection de véhicules premium avec des prix compétitifs
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {cars.map((car, index) => (
            <div 
              key={car.id}
              className="group cursor-pointer"
              onClick={() => openModal(car, index)}
            >
              <div className="relative overflow-hidden rounded-2xl border border-gray-700 hover:border-primary transition-all duration-300 bg-dark-light">
                {/* Car Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm font-medium">Cliquer pour voir</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavorite(car.id)
                          }}
                          className="text-white hover:text-primary transition-colors duration-200"
                        >
                          <Heart 
                            className={`w-5 h-5 ${favorites.has(car.id) ? 'fill-primary text-primary' : ''}`} 
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Car Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-primary text-sm font-semibold">{car.brand}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-accent-yellow fill-current" />
                      <Star className="w-4 h-4 text-accent-yellow fill-current" />
                      <Star className="w-4 h-4 text-accent-yellow fill-current" />
                      <Star className="w-4 h-4 text-accent-yellow fill-current" />
                      <Star className="w-4 h-4 text-accent-yellow fill-current" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{car.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{car.description}</p>
                  
                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{car.specs.power}</div>
                      <div className="text-xs text-gray-400">Puissance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{car.specs.acceleration}</div>
                      <div className="text-xs text-gray-400">0-100 km/h</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{car.specs.range}</div>
                      <div className="text-xs text-gray-400">Autonomie</div>
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">{car.price}</span>
                    <button className="btn-primary text-sm py-2 px-4">
                      Voir Détails
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button className="btn-primary text-lg py-4 px-8">
            Voir Toute la Collection
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedCar && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-dark-lighter hover:bg-dark-lighter/80 text-white p-2 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevCar}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-dark-lighter hover:bg-dark-lighter/80 text-white p-3 rounded-full transition-colors duration-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextCar}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-dark-lighter hover:bg-dark-lighter/80 text-white p-3 rounded-full transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Car Image */}
            <img 
              src={selectedCar.image} 
              alt={selectedCar.name}
              className="w-full h-auto max-h-[60vh] object-contain rounded-lg mb-6"
            />

            {/* Car Details */}
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-2">{selectedCar.name}</h3>
              <p className="text-xl text-primary mb-4">{selectedCar.brand}</p>
              <p className="text-gray-300 mb-6">{selectedCar.description}</p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selectedCar.specs.power}</div>
                  <div className="text-gray-400">Puissance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selectedCar.specs.acceleration}</div>
                  <div className="text-gray-400">0-100 km/h</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selectedCar.specs.range}</div>
                  <div className="text-gray-400">Autonomie</div>
                </div>
              </div>
              
              <div className="text-3xl font-bold text-white mb-4">{selectedCar.price}</div>
              <button className="btn-primary text-lg py-3 px-8">
                Demander un Devis
              </button>
              
              <div className="text-sm text-gray-400 mt-4">
                {currentIndex + 1} / {cars.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CarGallery
