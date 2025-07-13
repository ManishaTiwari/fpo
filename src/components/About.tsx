'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Shield, Leaf } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower farmers and provide consumers with the highest quality, sustainably grown agricultural products while ensuring fair trade practices.'
    },
    {
      icon: Heart,
      title: 'Community Focus',
      description: 'We believe in building strong relationships with our farming community, supporting their livelihoods and promoting sustainable agricultural practices.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Every product undergoes rigorous quality testing and certification to ensure you receive only the finest, safest agricultural products.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We are committed to environmentally friendly farming practices that preserve our earth for future generations.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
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
            About <span className="text-green-600">Farmers United</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Founded in 2018, Farmers United is a collective of dedicated farmers committed to 
            producing the finest quality agricultural products. We bridge the gap between traditional 
            farming wisdom and modern sustainable practices.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Farmers working together"
              className="rounded-2xl shadow-lg"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900">Our Story</h3>
            <p className="text-gray-600 leading-relaxed">
              What started as a small group of 20 farmers sharing resources and knowledge has grown 
              into a thriving organization of over 500 farming families. Our journey began with a 
              simple belief: that quality products come from quality care.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we continue to honor traditional farming methods while embracing sustainable 
              innovations. From seed to shelf, every step of our process is guided by our commitment 
              to excellence, transparency, and community welfare.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">500+</div>
                <div className="text-sm text-gray-600">Farmer Families</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">5000+</div>
                <div className="text-sm text-gray-600">Acres Cultivated</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <value.icon className="text-green-600" size={32} />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-12">Our Leadership</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Founding President', experience: '25+ years in agriculture' },
              { name: 'Priya Sharma', role: 'Quality Director', experience: 'Agricultural Science Expert' },
              { name: 'Amit Patel', role: 'Operations Head', experience: 'Supply Chain Specialist' }
            ].map((leader, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h4 className="text-xl font-semibold text-gray-900">{leader.name}</h4>
                <p className="text-green-600 font-medium">{leader.role}</p>
                <p className="text-sm text-gray-600 mt-2">{leader.experience}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;