'use client';

import { motion } from 'framer-motion';
import { Camera, Video, Heart, Users, Home, Shirt, Clapperboard, Music, Film, Building, PartyPopper, Tv } from 'lucide-react';

const photographyServices = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description: 'Capturing your special day with artistry and emotion. From intimate ceremonies to grand celebrations.',
    price: 'From 80',
  },
  {
    icon: Users,
    title: 'Portrait Photography',
    description: 'Professional studio and outdoor portraits that capture your personality and essence.',
    price: 'From 50',
  },
  {
    icon: PartyPopper,
    title: 'Event Photography',
    description: 'Birthdays, baptisms, and celebrations documented with style and precision.',
    price: 'From 100',
  },
  {
    icon: Home,
    title: 'Interior Photography',
    description: 'Stunning real estate and architectural photography that sells properties.',
    price: 'From 120',
  },
  {
    icon: Shirt,
    title: 'Fashion Photography',
    description: 'Editorial and commercial fashion shoots that make your brand stand out.',
    price: 'Custom',
  },
];

const videoServices = [
  {
    icon: Clapperboard,
    title: 'Commercial Videos',
    description: 'High-impact advertising content that drives results for your brand.',
    price: 'From 500',
  },
  {
    icon: Music,
    title: 'Music Videos',
    description: 'Creative music video production that brings your sound to visual life.',
    price: 'From 1,000',
  },
  {
    icon: Film,
    title: 'Documentary Films',
    description: 'Award-winning documentary production that tells compelling stories.',
    price: 'From 2,000',
  },
  {
    icon: Building,
    title: 'Corporate Videos',
    description: 'Professional corporate content, training videos, and company profiles.',
    price: 'From 800',
  },
  {
    icon: Tv,
    title: 'TV Production',
    description: 'Broadcast-quality content and TV program direction services.',
    price: 'Custom',
  },
];

const ServiceCard = ({ service, index, type }: { service: typeof photographyServices[0]; index: number; type: 'photo' | 'video' }) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
    >
      <div className={`inline-flex p-3 rounded-xl mb-4 ${type === 'photo' ? 'bg-gray-900' : 'bg-gradient-to-r from-amber-500 to-amber-600'}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{service.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-amber-600 font-semibold">{service.price}</span>
        <button className="text-sm font-medium text-gray-500 hover:text-amber-600 transition-colors">
          Learn more &rarr;
        </button>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Full-Service <span className="text-amber-500">Creative Studio</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            One-stop solution for all your visual content needs. From stunning photography to cinematic video production.
          </p>
        </motion.div>

        {/* Photography Services */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="p-2 bg-gray-900 rounded-lg">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Photography Services</h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {photographyServices.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} type="photo" />
            ))}
          </div>
        </div>

        {/* Video Production Services */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="p-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Video Production</h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {videoServices.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} type="video" />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Need a custom package? We create tailored solutions for your specific needs.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
          >
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
