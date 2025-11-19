import React from 'react'
import { ArrowRight } from 'lucide-react'

const Partners = () => {
  const partners = [
    {
      name: 'TESLA',
      description: 'Electric vehicles and clean energy',
      image: '/images/istockphoto-1419988769-612x612.jpg',
      featured: true
    },
    {
      name: 'CHEVROLET',
      description: 'American automotive excellence',
      image: '/images/istockphoto-1401800610-612x612.jpg',
      featured: false
    },
    {
      name: 'FERRARI',
      description: 'Italian luxury and performance',
      image: '/images/istockphoto-1416992549-612x612.jpg',
      featured: false
    },
    {
      name: 'AUDI',
      description: 'German engineering precision',
      image: '/images/istockphoto-1446257941-612x612.jpg',
      featured: false
    }
  ]

  return (
    <section className="py-16 bg-dark-light relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            We are working with{' '}
            <span className="text-gradient">130+ top class partner</span>{' '}
            around the world
          </h2>
          <button className="btn-primary inline-flex items-center space-x-2">
            <span>Explore Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`card text-center hover:scale-105 transition-all duration-300 ${
                partner.featured ? 'ring-2 ring-primary ring-opacity-50' : ''
              }`}
            >
              {/* Car Image */}
              <div className={`w-20 h-20 mx-auto mb-4 rounded-xl overflow-hidden ${
                partner.featured ? 'ring-2 ring-primary ring-opacity-50' : ''
              }`}>
                <img 
                  src={partner.image} 
                  alt={partner.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Name */}
              <h3 className={`text-xl font-bold mb-2 ${
                partner.featured ? 'text-primary' : 'text-white'
              }`}>
                {partner.name}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {partner.description}
              </p>

              {/* Featured Badge */}
              {partner.featured && (
                <div className="mt-4">
                  <span className="inline-block bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                    Featured Partner
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-green mb-2">50+</div>
              <div className="text-gray-400">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-yellow mb-2">1M+</div>
              <div className="text-gray-400">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partners
