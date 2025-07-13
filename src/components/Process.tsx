'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, Sun, Droplets, Package, Truck, Home } from 'lucide-react';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      icon: Sprout,
      title: 'Seed Selection',
      description: 'We start with carefully selected, high-quality seeds from certified sources',
      details: 'Our agricultural experts choose only the finest seeds that are disease-resistant and yield the best quality produce. Each variety is selected based on soil conditions, climate, and nutritional value.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Sun,
      title: 'Organic Farming',
      description: 'Sustainable farming practices without harmful chemicals or pesticides',
      details: 'We employ traditional and modern organic farming techniques, using natural fertilizers and pest control methods. Our farmers are trained in sustainable practices that protect both the environment and crop quality.',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Droplets,
      title: 'Natural Irrigation',
      description: 'Efficient water management using natural and sustainable methods',
      details: 'We use drip irrigation and rainwater harvesting to ensure optimal water usage. Our irrigation systems are designed to conserve water while providing crops with the exact amount of moisture they need.',
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Package,
      title: 'Processing & Packaging',
      description: 'State-of-the-art processing facilities maintaining nutritional value',
      details: 'Our modern processing facilities use advanced technology to clean, process, and package products while preserving their natural nutrients and flavor. Every step is monitored for quality control.',
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Truck,
      title: 'Quality Control',
      description: 'Rigorous testing and quality assurance at every stage',
      details: 'Multiple quality checks ensure that only the finest products reach our customers. We test for purity, freshness, nutritional content, and adherence to organic standards.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Home,
      title: 'Direct to You',
      description: 'Fresh products delivered directly from our farms to your doorstep',
      details: 'Our efficient supply chain ensures that products reach customers quickly while maintaining freshness. We package products in eco-friendly materials and track delivery to ensure quality.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <section id="process" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-green-600">Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From seed to shelf, follow the journey of our products through our 
            transparent and sustainable farming and processing methods.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="max-w-6xl mx-auto">
          {/* Step Navigation */}
          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {processSteps.map((step, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveStep(index)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-green-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 shadow-md'
                }`}
              >
                <step.icon size={24} />
                <span className="hidden sm:block">{step.title}</span>
              </motion.button>
            ))}
          </div>

          {/* Active Step Content */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <processSteps[activeStep].icon className="text-green-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {processSteps[activeStep].title}
                    </h3>
                    <p className="text-green-600 font-medium">Step {activeStep + 1} of {processSteps.length}</p>
                  </div>
                </div>
                
                <p className="text-xl text-gray-600 mb-6">
                  {processSteps[activeStep].description}
                </p>
                
                <p className="text-gray-600 leading-relaxed mb-8">
                  {processSteps[activeStep].details}
                </p>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Process Completion</span>
                    <span>{Math.round(((activeStep + 1) / processSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((activeStep + 1) / processSteps.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="bg-green-600 h-2 rounded-full"
                    ></motion.div>
                  </div>
                </div>
              </div>
              
              <div className="relative h-64 lg:h-auto">
                <img
                  src={processSteps[activeStep].image}
                  alt={processSteps[activeStep].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Arrows */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeStep === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
              }`}
            >
              ← Previous
            </button>
            
            <button
              onClick={() => setActiveStep(Math.min(processSteps.length - 1, activeStep + 1))}
              disabled={activeStep === processSteps.length - 1}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeStep === processSteps.length - 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-md'
              }`}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Certifications</h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              'Organic Certified',
              'ISO 9001:2015',
              'FSSAI Licensed',
              'Fair Trade Certified'
            ].map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                </div>
                <h4 className="font-semibold text-gray-900">{cert}</h4>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;