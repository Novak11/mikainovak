'use client';

import { motion } from 'framer-motion';
import { Award, Camera, Video, Users, Calendar, Star, CheckCircle } from 'lucide-react';

const teamMembers = [
  {
    name: 'Photography Director',
    role: 'Lead Photographer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    specialties: ['Weddings', 'Portraits', 'Events'],
    experience: '10+ years',
  },
  {
    name: 'Milos Popovic',
    role: 'Video Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    specialties: ['Commercials', 'Music Videos', 'Documentaries'],
    experience: '15+ years',
    award: 'Zlatni Vitez Award Winner',
  },
];

const achievements = [
  { icon: Award, value: 'Zlatni Vitez', label: 'Award-Winning Director' },
  { icon: Calendar, value: '10+', label: 'Years of Experience' },
  { icon: Users, value: '100+', label: 'Happy Clients' },
  { icon: Star, value: '4.9', label: 'Average Rating' },
];

const clients = [
  'Exit Festival', 'Banca Intesa', 'Avon', 'MK Grupa', 'Local TV Networks'
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet the <span className="text-amber-500">Creative Team</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Award-winning professionals bringing years of experience and artistic vision to every project.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Two Passions, One Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We are a Belgrade-based creative studio combining the art of photography with the power of video production. Our team brings together decades of combined experience, serving clients from intimate weddings to major international brands.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our video director is a recipient of the prestigious &quot;Zlatni Vitez&quot; award, bringing cinematic excellence to every project. From Exit Festival promotions to Avon commercials, our work speaks for itself.
            </p>

            {/* Key Points */}
            <div className="space-y-4 pt-4">
              {[
                'Full-service creative studio - one team, complete solutions',
                'Professional post-production with before/after showcases',
                'Bilingual services in Serbian and English',
                'High-profile portfolio with major brands',
              ].map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex p-3 bg-amber-100 rounded-xl mb-4">
                    <Icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{achievement.value}</div>
                  <div className="text-gray-600 text-sm">{achievement.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">Our Team</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      {member.role.includes('Photo') ? (
                        <Camera className="w-5 h-5 text-amber-400" />
                      ) : (
                        <Video className="w-5 h-5 text-amber-400" />
                      )}
                      <span className="text-amber-400 font-medium text-sm">{member.role}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white">{member.name}</h4>
                  </div>
                </div>
                <div className="p-6">
                  {member.award && (
                    <div className="flex items-center gap-2 text-amber-600 text-sm font-medium mb-3">
                      <Award className="w-4 h-4" />
                      {member.award}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <div className="text-gray-600 text-sm">
                    <strong>{member.experience}</strong> of professional experience
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm mb-6">Trusted by leading brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clients.map((client, index) => (
              <span key={index} className="text-lg font-semibold text-gray-400">
                {client}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
