import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-dark-light border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Logo and Description */}
        <div className="text-center mb-12">
          <span className="text-gradient-vivid font-display font-bold text-2xl">
            Otrin'lay'Vaika
          </span>
        </div>

        {/* Interactive Presentation Section */}
        <div className="mb-12">
          <div className="flex justify-center">
            <div className="relative group transform transition-all duration-500 hover:scale-110 hover:z-50">
              <iframe 
                src="https://gamma.app/embed/wp60o67v654kewa" 
                style={{width: '700px', maxWidth: '100%', height: '450px'}} 
                allow="fullscreen; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title="📚 Otrin'lay'Vaika"
                className="rounded-lg border border-gray-600 shadow-lg group-hover:border-primary transition-all duration-500 cursor-pointer group-hover:shadow-2xl"
                frameBorder="0"
                scrolling="no"
              />
              
              {/* Modal overlay effect on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-lg flex items-center justify-center pointer-events-none">
                <div className="text-center text-white">
                  <div className="text-4xl mb-2">📚</div>
                  <div className="text-lg font-bold mb-1">Présentation Interactive</div>
                  <div className="text-sm opacity-90">Cliquez pour explorer</div>
                </div>
              </div>
              
              {/* Enhanced shadow effect */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-accent-yellow/20 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl scale-110"></div>
            </div>
          </div>
          
          {/* Alternative link for fullscreen */}
          <div className="text-center mt-4">
            <a 
              href="https://gamma.app/embed/wp60o67v654kewa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-primary hover:text-primary-light transition-colors duration-200"
            >
              <span>📚 Ouvrir la présentation en plein écran</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>

        {/* Final Description */}
        <div className="text-center">
          <p className="text-gray-400">
            Votre partenaire de confiance pour la prédiction de prix de voitures
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
