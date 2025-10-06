import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % features.length)
    }, 4000)

    return () => clearInterval(interval)
  },[])

  const features = [
    {
      icon: '🌱',
      title: 'Organic Farming',
      description: '100% natural farming methods without chemicals'
    },
    {
      icon: '🌍',
      title: 'Global Export',
      description: 'Shipping to 50+ countries worldwide'
    },
    {
      icon: '⭐',
      title: 'Premium Quality',
      description: 'Certified quality standards and fresh products'
    }
  ]

  const stats = [
    { number: '500+', label: 'Farm Partners' },
    { number: '50+', label: 'Countries' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '15+', label: 'Years Experience' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white min-h-screen flex items-center justify-center">
        <div className={`max-w-7xl mx-auto px-4 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Premium Farming Products
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Exporting high-quality agricultural products from local farms to international markets.
          </p>
          <div className="space-x-4">
            <Link
              to="/products"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-block"
            >
              View Products
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-colors inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose AgriExport?
          </h2>
          
          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden">
            <div className="text-center p-6 rounded-lg bg-primary-50 border border-primary-200">
              <div className="text-4xl mb-4">{features[currentFeature]?.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {features[currentFeature]?.title}
              </h3>
              <p className="text-gray-600">{features[currentFeature]?.description}</p>
              <div className="flex justify-center space-x-2 mt-4">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeature(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentFeature ? 'bg-primary-600' : 'bg-primary-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection stats={stats} />
    </div>
  )
}

// Separate component with counting animation
const StatsSection = ({ stats }) => {
  const [countedStats, setCountedStats] = useState(stats.map(() => 0))
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          stats.forEach((stat, index) => {
            const target = parseInt(stat.number)
            const duration = 2000
            const steps = 60
            const step = target / steps
            let current = 0

            const timer = setInterval(() => {
              current += step
              if (current >= target) {
                current = target
                clearInterval(timer)
              }
              setCountedStats(prev => {
                const newStats = [...prev]
                newStats[index] = Math.floor(current)
                return newStats
              })
            }, duration / steps)
          })
        }
      },
      { threshold: 0.5 }
    )

    const element = document.getElementById('stats-section')
    element && observer.observe(element)

    return () => observer.disconnect()
  }, [stats, hasAnimated])

  return (
    <section id="stats-section" className="py-16 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-primary-700 mb-2">
                {hasAnimated ? countedStats[index] : 0}{stat.number.includes('+') && '+'}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home