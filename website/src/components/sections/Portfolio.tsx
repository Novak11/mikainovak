'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Video, Play, ExternalLink } from 'lucide-react';

type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  mediaType: 'photo' | 'video';
  image: string;
  client?: string;
};

const portfolioItems: PortfolioItem[] = [
  { id: 1, title: 'Summer Wedding in Belgrade', category: 'weddings', mediaType: 'photo', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop', client: 'Private' },
  { id: 2, title: 'Exit Festival Promo', category: 'events', mediaType: 'video', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop', client: 'Exit Festival' },
  { id: 3, title: 'Corporate Portraits', category: 'portraits', mediaType: 'photo', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop', client: 'Banca Intesa' },
  { id: 4, title: 'Music Video Production', category: 'music-videos', mediaType: 'video', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop', client: 'Local Artist' },
  { id: 5, title: 'Luxury Interior Shoot', category: 'interiors', mediaType: 'photo', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', client: 'Real Estate Agency' },
  { id: 6, title: 'Commercial for Avon', category: 'commercials', mediaType: 'video', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop', client: 'Avon' },
  { id: 7, title: 'Fashion Editorial', category: 'fashion', mediaType: 'photo', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop', client: 'Fashion Magazine' },
  { id: 8, title: 'Documentary Film', category: 'documentaries', mediaType: 'video', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=600&fit=crop', client: 'TV Network' },
  { id: 9, title: 'Birthday Celebration', category: 'events', mediaType: 'photo', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop', client: 'Private' },
];

const categories = [
  { id: 'all', label: 'All Work' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'events', label: 'Events' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'interiors', label: 'Interiors' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'commercials', label: 'Commercials' },
  { id: 'music-videos', label: 'Music Videos' },
  { id: 'documentaries', label: 'Documentaries' },
];

const mediaTypes = [
  { id: 'all', label: 'All Media', icon: null },
  { id: 'photo', label: 'Photography', icon: Camera },
  { id: 'video', label: 'Video', icon: Video },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeMediaType, setActiveMediaType] = useState('all');

  const filteredItems = portfolioItems.filter((item) => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    const mediaMatch = activeMediaType === 'all' || item.mediaType === activeMediaType;
    return categoryMatch && mediaMatch;
  });

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-amber-500">Portfolio</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Browse our collection of award-winning photography and video production work.
          </p>
        </motion.div>

        {/* Media Type Filter */}
        <div className="flex justify-center gap-4 mb-8">
          {mediaTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveMediaType(type.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  activeMediaType === type.id
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {type.label}
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:border-gray-900'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Media Type Badge */}
                <div className="absolute top-4 left-4">
                  <div className={`p-2 rounded-lg ${item.mediaType === 'photo' ? 'bg-gray-900' : 'bg-amber-500'}`}>
                    {item.mediaType === 'photo' ? (
                      <Camera className="w-4 h-4 text-white" />
                    ) : (
                      <Video className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>

                {/* Play Button for Videos */}
                {item.mediaType === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  {item.client && (
                    <p className="text-amber-400 text-sm font-medium mb-3">Client: {item.client}</p>
                  )}
                  <button className="flex items-center gap-2 text-white/80 text-sm hover:text-white transition-colors">
                    View Project <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
            View Full Portfolio
            <ExternalLink className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
