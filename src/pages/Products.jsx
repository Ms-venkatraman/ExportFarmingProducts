import React, { useState, useMemo } from 'react'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const products = [
    {
      id: 1,
      name: 'Organic Wheat',
      category: 'grains',
      price: 450,
      unit: 'ton',
      image: '🌾',
      description: 'High-quality organic wheat with excellent baking properties',
      origin: 'Punjab, India',
      inStock: true,
      featured: true
    },
    {
      id: 2,
      name: 'Basmati Rice',
      category: 'grains',
      price: 1200,
      unit: 'ton',
      image: '🍚',
      description: 'Premium long-grain basmati rice with aromatic flavor',
      origin: 'Uttar Pradesh, India',
      inStock: true,
      featured: true
    },
    {
      id: 3,
      name: 'Fresh Mangoes',
      category: 'fruits',
      price: 25,
      unit: 'kg',
      image: '🥭',
      description: 'Sweet and juicy Alphonso mangoes, hand-picked at peak ripeness',
      origin: 'Maharashtra, India',
      inStock: false,
      featured: true
    }
  ]

  const categories = ['all', 'grains', 'fruits', 'vegetables', 'beverages']

  // Using ES6 useMemo for optimized filtering and sorting
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter(({ category, name, description }) => {
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          description.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })

    // ES6 array methods for sorting
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'featured':
          return (b.featured === a.featured) ? 0 : b.featured ? 1 : -1
        default:
          return 0
      }
    })
  }, [selectedCategory, searchTerm, sortBy])

  // ES6 destructuring and template literals
  const getCategoryLabel = (category) => {
    const labels = {
      all: 'All Products',
      grains: 'Grains & Cereals',
      fruits: 'Fresh Fruits',
      vegetables: 'Vegetables',
      beverages: 'Beverages'
    }
    return labels[category] || category
  }

  const getPriceDisplay = ({ price, unit }) => {
    return unit === 'custom' ? 'Custom Quote' : `$${price}/${unit}`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Our Products
      </h1>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {getCategoryLabel(category)}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="featured">Sort by Featured</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredAndSortedProducts.length} of {products.length} products
          {selectedCategory !== 'all' && ` in ${getCategoryLabel(selectedCategory)}`}
          {searchTerm && ` matching "${searchTerm}"`}
        </p>
      </div>

      {/* Conditional rendering for empty state */}
      {filteredAndSortedProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="p-6">
                {/* Conditional rendering for featured badge */}
                {product.featured && (
                  <div className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold mb-3">
                    ⭐ Featured
                  </div>
                )}
                
                <div className="text-6xl text-center mb-4">{product.image}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Price:</span>
                    <span className="font-semibold text-primary-700">
                      {getPriceDisplay(product)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Origin:</span>
                    <span className="text-gray-700">{product.origin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Availability:</span>
                    <span className={`font-semibold ${
                      product.inStock ? 'text-primary-600' : 'text-red-600'
                    }`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
                
                <button 
                  className={`w-full mt-4 py-2 rounded-lg font-semibold transition-colors ${
                    product.inStock 
                      ? 'bg-primary-600 text-white hover:bg-primary-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Request Quote' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal with conditional rendering */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{selectedProduct.name}</h2>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="text-8xl text-center mb-4">{selectedProduct.image}</div>
              
              <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-500">Category:</span>
                  <span className="text-gray-700 capitalize">{selectedProduct.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Price:</span>
                  <span className="font-semibold text-primary-700">
                    {getPriceDisplay(selectedProduct)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Origin:</span>
                  <span className="text-gray-700">{selectedProduct.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Availability:</span>
                  <span className={`font-semibold ${
                    selectedProduct.inStock ? 'text-primary-600' : 'text-red-600'
                  }`}>
                    {selectedProduct.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
              
              <button 
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  selectedProduct.inStock 
                    ? 'bg-primary-600 text-white hover:bg-primary-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!selectedProduct.inStock}
              >
                {selectedProduct.inStock ? 'Contact for Bulk Order' : 'Currently Unavailable'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products