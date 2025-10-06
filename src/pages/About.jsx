import React, { useState } from 'react'

const About = () => {
  const [activeTab, setActiveTab] = useState('mission')

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: '👨‍💼',
      description: '20+ years in agricultural exports'
    },
    {
      name: 'Priya Sharma',
      role: 'Export Manager',
      image: '👩‍💼',
      description: 'International trade specialist'
    },
    {
      name: 'Amit Patel',
      role: 'Quality Control',
      image: '👨‍🔬',
      description: 'Agricultural science expert'
    }
  ]

  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "To empower local farmers by providing access to global markets while delivering the finest agricultural products to customers worldwide with uncompromised quality and sustainable practices."
    },
    vision: {
      title: "Our Vision", 
      content: "To become the most trusted agricultural export partner, recognized for quality, reliability, and commitment to farmer welfare and customer satisfaction."
    },
    values: {
      title: "Our Values",
      content: "Quality First, Farmer Empowerment, Sustainable Practices, Customer Satisfaction, Global Excellence"
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        About AgriExport
      </h1>

      {/* Tabbed Content */}
      <div className="mb-12">
        <div className="flex border-b border-gray-200">
          {Object.keys(tabContent).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tabContent[tab].title}
            </button>
          ))}
        </div>
        
        <div className="p-6 bg-white rounded-b-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {tabContent[activeTab].title}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {tabContent[activeTab].content}
          </p>
        </div>
      </div>

      {/* Team Section with conditional rendering for empty state */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Our Team
        </h2>
        
        {team.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-green-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600">Team information coming soon...</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default About