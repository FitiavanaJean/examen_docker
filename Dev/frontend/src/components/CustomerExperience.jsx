import React from 'react'
import { ArrowRight, Star, Users, Award } from 'lucide-react'

const CustomerExperience = () => {
  const features = [
    {
      icon: Star,
      title: 'Service Premium',
      description: 'Une expérience client exceptionnelle garantie'
    },
    {
      icon: Users,
      title: 'Support 24/7',
      description: 'Notre équipe est disponible à tout moment'
    },
    {
      icon: Award,
      title: 'Qualité Garantie',
      description: 'Tous nos véhicules sont certifiés'
    }
  ]

  return (
    <section className="py-16 bg-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff0000' fill-opacity='0.1'%3E%3Ccircle cx='60' cy='60' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            We are ensuring the best{' '}
            <span className="text-gradient">customer experience</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Avatar and Content */}
          <div className="space-y-8">
            {/* Avatar Section */}
            <div className="flex items-start space-x-6">
              {/* 3D Avatar */}
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-accent-violet to-primary rounded-full flex items-center justify-center text-3xl text-white shadow-glow">
                  👨‍💼
                </div>
                {/* Glow Effect */}
                <div className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-accent-violet/30 to-primary/30 rounded-full blur-xl animate-pulse"></div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">
                  John Smith
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  A car an automobile is a wheeled motor vehicle used for transportation. 
                  Most definitions of cars say that they run primarily on roads, seat one 
                  to eight people, have four wheels, and mainly transport people rather than goods.
                </p>
                <button className="btn-primary inline-flex items-center space-x-2">
                  <span>Learn More</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-dark-lighter rounded-lg flex items-center justify-center mx-auto mb-3 border border-gray-600">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="bg-dark-lighter rounded-xl p-6 border border-gray-700">
              <div className="flex items-center space-x-2 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent-yellow fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic">
                "Otrin'lay'Vaika a transformé mon expérience d'achat de voiture. 
                Leur service est exceptionnel et leurs prédictions de prix sont très précises."
              </p>
              <div className="mt-3 text-sm text-gray-400">
                - Marie Dupont, Client Fidèle
              </div>
            </div>
          </div>

          {/* Right Side - Car Visualization */}
          <div className="relative">
            {/* Main Car Image */}
            <div className="relative z-10">
              <div className="w-full h-80 bg-gradient-to-br from-red-900/20 to-red-600/20 rounded-2xl border border-red-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🚗</div>
                  <div className="text-red-400 font-semibold">Véhicule Premium</div>
                  <div className="text-gray-400 text-sm">Vue de dessus</div>
                </div>
              </div>
            </div>

            {/* Dotted Circles Around Car */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 border-2 border-dashed border-primary/30 rounded-full animate-spin" style={{ animationDuration: '30s' }}></div>
              <div className="absolute w-60 h-60 border-2 border-dashed border-accent-yellow/30 rounded-full animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }}></div>
              <div className="absolute w-40 h-40 border-2 border-dashed border-accent-green/30 rounded-full animate-spin" style={{ animationDuration: '15s' }}></div>
            </div>

            {/* Floating Statistics */}
            <div className="absolute top-8 left-8 bg-primary text-white px-4 py-2 rounded-full text-sm font-bold shadow-glow">
              260 Unique Vehicles
            </div>
            <div className="absolute top-24 right-8 bg-accent-pink text-white px-4 py-2 rounded-full text-sm font-bold">
              180K Annual Visitors
            </div>
            <div className="absolute bottom-24 left-8 bg-accent-violet text-white px-4 py-2 rounded-full text-sm font-bold">
              190K Exhibit Space
            </div>

            {/* Light Effects */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-accent-yellow rounded-full animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-dark-lighter rounded-2xl p-8 border border-gray-700 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Wanna get more special offers?
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter and get exclusive deals, updates, and special offers delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field flex-1 max-w-md"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomerExperience
