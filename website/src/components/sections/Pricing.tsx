'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Check, Star, ArrowRight } from 'lucide-react';

const photographyPackages = [
  {
    name: 'Basic',
    price: '80',
    description: 'Perfect for small events and short sessions',
    features: [
      '4 hours coverage',
      '200+ edited photos',
      'Professional editing',
      'Online gallery',
      'Digital delivery',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    price: '150',
    description: 'Ideal for weddings and full-day events',
    features: [
      '8-10 hours coverage',
      '500+ edited photos',
      'Advanced retouching',
      'Online gallery + USB',
      'Premium album included',
      'Engagement shoot',
      'Second photographer option',
    ],
    popular: true,
  },
  {
    name: 'Luxury',
    price: '300',
    description: 'Complete coverage for the most special days',
    features: [
      '12+ hours coverage',
      '800+ edited photos',
      'Cinema-quality editing',
      'Multiple albums',
      'Drone photography',
      'Same-day preview',
      'Team of photographers',
    ],
    popular: false,
  },
];

const videoPackages = [
  {
    name: 'Startup',
    price: '500',
    description: 'Great for small businesses starting out',
    features: [
      'Concept development',
      '1 day shoot',
      '30-second commercial',
      'Professional editing',
      '2 revision rounds',
      'Social media formats',
    ],
    popular: false,
  },
  {
    name: 'Business',
    price: '1,500',
    description: 'Full production for growing brands',
    features: [
      'Full script development',
      '2 day shoot',
      '60-90 second commercial',
      'Cinema-grade equipment',
      'Professional actors (opt)',
      'Color grading',
      'Multiple format exports',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '5,000',
    description: 'Enterprise-level productions',
    features: [
      'Full production crew',
      'Multiple location shoots',
      'Multiple deliverables',
      'Motion graphics/VFX',
      'Music composition',
      'Campaign strategy',
      'Unlimited revisions',
    ],
    popular: false,
  },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<'photo' | 'video'>('photo');

  const packages = activeTab === 'photo' ? photographyPackages : videoPackages;

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Transparent <span className="text-amber-500">Pricing</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Choose the package that fits your needs. Custom packages available for unique requirements.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-gray-100 rounded-xl">
            <button
              onClick={() => setActiveTab('photo')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'photo'
                  ? 'bg-gray-900 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Camera className="w-5 h-5" />
              Photography
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'video'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Video className="w-5 h-5" />
              Video Production
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                pkg.popular
                  ? 'bg-gray-900 text-white ring-4 ring-amber-500/50'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold rounded-full shadow-lg">
                    <Star className="w-4 h-4 fill-white" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Info */}
              <div className="text-center mb-8">
                <h3 className={`text-xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${pkg.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                  {pkg.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-5xl font-bold ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                    {pkg.price}
                  </span>
                  <span className={pkg.popular ? 'text-gray-300' : 'text-gray-500'}>+</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${pkg.popular ? 'text-amber-400' : 'text-amber-500'}`} />
                    <span className={pkg.popular ? 'text-gray-200' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:from-amber-600 hover:to-amber-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Custom Package CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gray-50 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Need a Custom Package?
          </h3>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Every project is unique. Let us create a tailored solution that perfectly fits your needs and budget.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
          >
            Request Custom Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
