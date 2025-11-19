import React from 'react'
import { TrendingUp, Users, MapPin } from 'lucide-react'

const Statistics = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: '260',
      label: 'Unique Vehicles',
      color: 'accent-green',
      description: 'Véhicules uniques disponibles'
    },
    {
      icon: Users,
      value: '180K',
      label: 'Annual Visitors',
      color: 'accent-pink',
      description: 'Visiteurs annuels'
    },
    {
      icon: MapPin,
      value: '190K',
      label: 'Exhibit Space',
      color: 'accent-violet',
      description: 'Espace d\'exposition'
    }
  ]

  return (
    <section className="py-16 bg-dark-light relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff0000' fill-opacity='0.1'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Statistiques <span className="text-gradient">Impressionnantes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Découvrez les chiffres qui font d'Otrin'lay'Vaika le leader du marché
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="relative">
              {/* Main Stat Card */}
              <div className="card text-center hover:scale-105 transition-all duration-300">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl bg-${stat.color}/20 text-${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                
                <div className={`text-4xl font-bold text-${stat.color} mb-2`}>
                  {stat.value}
                </div>
                
                <div className="text-white font-semibold text-lg mb-2">
                  {stat.label}
                </div>
                
                <div className="text-gray-400 text-sm">
                  {stat.description}
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-accent-yellow rounded-full animate-pulse-slow"></div>
            </div>
          ))}
        </div>

        {/* Additional Visual Elements */}
        <div className="mt-16 relative">
          {/* Central Car Visualization */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Car Icon */}
              <div className="w-24 h-24 bg-dark-lighter rounded-full flex items-center justify-center border-2 border-gray-600">
                <span className="text-4xl">🚗</span>
              </div>
              
              {/* Dotted Circles */}
              <div className="absolute inset-0 w-24 h-24 border-2 border-dashed border-primary/30 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
              <div className="absolute inset-0 w-32 h-32 border-2 border-dashed border-accent-yellow/30 rounded-full animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}></div>
              <div className="absolute inset-0 w-40 h-40 border-2 border-dashed border-accent-green/30 rounded-full animate-spin" style={{ animationDuration: '40s' }}></div>
              
              {/* Floating Numbers */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                260
              </div>
              <div className="absolute -right-8 top-1/2 transform translate-y-1/2 bg-accent-pink text-white px-3 py-1 rounded-full text-sm font-bold">
                180K
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-accent-violet text-white px-3 py-1 rounded-full text-sm font-bold">
                190K
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-2">15+</div>
            <div className="text-gray-400">Années d'expérience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-green mb-2">50+</div>
            <div className="text-gray-400">Pays desservis</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-yellow mb-2">1M+</div>
            <div className="text-gray-400">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-violet mb-2">24/7</div>
            <div className="text-gray-400">Support client</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Statistics
