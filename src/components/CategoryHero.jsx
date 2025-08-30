import React from 'react'

const CategoryHero = ({ title, description, icon: Icon, gradient, examples }) => {
  return (
    <div className={`bg-gradient-to-r ${gradient} py-16 lg:py-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-8">
            <Icon className="h-10 w-10 text-white" />
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            {title}
          </h1>
          
          <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto mb-12">
            {description}
          </p>
          
          {examples && examples.length > 0 && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-lg font-semibold text-white mb-4">
                Contoh Nama yang Bisa Dihasilkan:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {examples.map((example, index) => (
                  <div
                    key={index}
                    className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white font-medium"
                  >
                    {example}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CategoryHero