'use client';

import Link from 'next/link';
import { Camera, Video, Mail, Phone, MapPin, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Camera className="w-6 h-6 text-white" />
                <Video className="w-6 h-6 text-amber-500" />
              </div>
              <span className="text-xl font-bold">
                Visual<span className="text-amber-500">Studio</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Complete visual storytelling solutions - from capturing your moment to producing your message. One team, one vision, exceptional results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-500 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-500 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Photography Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Camera className="w-5 h-5 text-amber-500" />
              Photography
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Wedding Photography</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Portrait Photography</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Event Photography</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Interior Photography</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Fashion Photography</Link></li>
            </ul>
          </div>

          {/* Video Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Video className="w-5 h-5 text-amber-500" />
              Video Production
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Commercial Videos</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Music Videos</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Documentary Films</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Corporate Videos</Link></li>
              <li><Link href="#services" className="hover:text-amber-500 transition-colors">Event Videos</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Jurija Gagarina 257<br />Belgrade, 11000, Serbia</span>
              </li>
              <li>
                <a href="tel:+381695453366" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                  <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  +381 69 545 3366
                </a>
              </li>
              <li>
                <a href="tel:+381653010101" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                  <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  +381 65 301 0101
                </a>
              </li>
              <li>
                <a href="mailto:info@visualstudio.rs" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                  <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  info@visualstudio.rs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} VisualStudio. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-amber-500 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
