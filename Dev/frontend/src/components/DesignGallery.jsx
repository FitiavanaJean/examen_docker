import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const DesignGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const images = [
    {
      src: '/images/original-c68986686e118f1b86ef7d13f7e4b3.jpg',
      alt: 'Design Principal - Interface Otrin\'lay\'Vaika',
      title: 'Interface Principale',
      description: 'Design moderne avec thème sombre et accents rouges'
    },
    {
      src: '/images/original-b060c12e6819f73ed2f26fe9f594ca11.jpg',
      alt: 'Design Secondaire - Section Prédiction',
      title: 'Section Prédiction',
      description: 'Formulaire interactif de prédiction de prix'
    }
  ]

  const openModal = (index) => {
    setSelectedImage(images[index])
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % images.length
    setCurrentIndex(nextIndex)
    setSelectedImage(images[nextIndex])
  }

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length
    setCurrentIndex(prevIndex)
    setSelectedImage(images[prevIndex])
  }

  return (
    <section className="py-16 bg-dark-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Design & Interface
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Découvrez notre approche design moderne et élégante pour une expérience utilisateur exceptionnelle
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {images.map((image, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
              onClick={() => openModal(index)}
            >
              <div className="relative overflow-hidden rounded-2xl border border-gray-700 hover:border-primary transition-all duration-300">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{image.title}</h3>
                    <p className="text-gray-300 text-sm">{image.description}</p>
                    <div className="flex items-center mt-3 text-primary">
                      <span className="text-sm font-medium">Cliquer pour agrandir</span>
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  Design {index + 1}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '🎨',
              title: 'Design Moderne',
              description: 'Interface élégante avec thème sombre et accents rouges'
            },
            {
              icon: '📱',
              title: 'Responsive',
              description: 'Adapté à tous les appareils et tailles d\'écran'
            },
            {
              icon: '⚡',
              title: 'Performance',
              description: 'Optimisé pour une expérience utilisateur fluide'
            }
          ].map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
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
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-dark-lighter hover:bg-dark-lighter/80 text-white p-3 rounded-full transition-colors duration-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-dark-lighter hover:bg-dark-lighter/80 text-white p-3 rounded-full transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />

            {/* Image Info */}
            <div className="mt-4 text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.description}</p>
              <div className="text-sm text-gray-400 mt-2">
                {currentIndex + 1} / {images.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default DesignGallery
