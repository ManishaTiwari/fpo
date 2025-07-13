'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Eye, Filter } from 'lucide-react';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'grains', name: 'Grains' },
    { id: 'pulses', name: 'Pulses' },
    { id: 'spices', name: 'Spices' },
    { id: 'oils', name: 'Oils' },
  ];

  const products = [
    {
      id: 1,
      name: 'Organic Basmati Rice',
      category: 'grains',
      price: '₹120/kg',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Premium quality organic basmati rice with aromatic fragrance',
      features: ['Organic Certified', '100% Natural', 'Aged 2 Years']
    },
    {
      id: 2,
      name: 'Pure Turmeric Powder',
      category: 'spices',
      price: '₹200/500g',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Fresh ground turmeric powder with high curcumin content',
      features: ['Lab Tested', 'No Additives', 'Fresh Ground']
    },
    {
      id: 3,
      name: 'Black Gram (Urad Dal)',
      category: 'pulses',
      price: '₹150/kg',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1599909533540-b2ca0b6481b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Premium quality black gram, perfect for dal and dosa',
      features: ['Premium Grade', 'Machine Cleaned', 'High Protein']
    },
    {
      id: 4,
      name: 'Cold Pressed Mustard Oil',
      category: 'oils',
      price: '₹180/L',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Traditional cold pressed mustard oil with natural nutrients',
      features: ['Cold Pressed', 'Chemical Free', 'Traditional Method']
    },
    {
      id: 5,
      name: 'Organic Brown Rice',
      category: 'grains',
      price: '₹100/kg',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Nutritious organic brown rice with natural fiber',
      features: ['High Fiber', 'Organic', 'Unpolished']
    },
    {
      id: 6,
      name: 'Red Chili Powder',
      category: 'spices',
      price: '₹160/500g',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1583554412259-6b5b8eab19bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Spicy red chili powder with authentic flavor',
      features: ['Sun Dried', 'Pure Spice', 'No Color Added']
    }
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(product => product.category === activeFilter);

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-green-600">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our wide range of premium agricultural products, carefully cultivated 
            and processed to bring you the best of nature's bounty.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-50">
                    <Eye size={20} className="text-gray-600" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">{product.price}</span>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2">
                    <ShoppingCart size={16} />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quality Assurance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Quality Guarantee</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every product comes with our quality guarantee. We ensure freshness, 
              purity, and nutritional value in every package.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Lab Tested', description: 'All products undergo rigorous lab testing' },
              { title: 'Freshness Guaranteed', description: 'Direct from farm to ensure maximum freshness' },
              { title: 'Money Back Guarantee', description: '100% satisfaction or your money back' }
            ].map((guarantee, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <div className="w-6 h-6 bg-green-600 rounded-full"></div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{guarantee.title}</h4>
                <p className="text-sm text-gray-600">{guarantee.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;