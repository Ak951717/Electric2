'use client';

import { Zap, Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    'Residential Electrical',
    'Commercial Electrical',
    'Emergency Repairs',
    'Panel Upgrades',
    'Smart Home Installation',
    'Safety Inspections'
  ];

  const quickLinks = [
    'About Us',
    'Our Services',
    'Portfolio',
    'Testimonials',
    'Contact',
    'Emergency Service'
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-yellow-400" />
              </div>
              <span className="text-2xl font-bold">ElectricPro</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Professional electrical services for residential and commercial properties. 
              Licensed, insured, and available 24/7 for all your electrical needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-sky-500 hover:bg-sky-600 p-2 rounded-lg transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-pink-600 hover:bg-pink-700 p-2 rounded-lg transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-blue-700 hover:bg-blue-800 p-2 rounded-lg transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 flex items-center group"
                  >
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 flex items-center group"
                  >
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-600 p-2 rounded-lg">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Emergency 24/7</p>
                  <p className="text-yellow-400 font-bold">(555) 123-VOLT</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Email Us</p>
                  <p className="text-gray-300">info@electricpro.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-purple-600 p-2 rounded-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Visit Our Office</p>
                  <p className="text-gray-300">123 Electric Avenue<br />Downtown District</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-orange-600 p-2 rounded-lg">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-gray-300">Mon-Fri: 7AM-8PM<br />Emergency: 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="py-6 border-t border-gray-700">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 text-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <Zap className="h-6 w-6 text-yellow-400 animate-pulse" />
              <h4 className="text-xl font-bold">Electrical Emergency?</h4>
            </div>
            <p className="text-red-100 mb-3">Don't wait! Call our emergency hotline now for immediate assistance.</p>
            <a 
              href="tel:5551234567" 
              className="inline-flex items-center bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: (555) 123-VOLT
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center justify-center md:justify-start space-x-6 text-sm text-gray-400">
              <span>&copy; {currentYear} ElectricPro. All rights reserved.</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Sitemap</a>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Licensed & Insured</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <span>NECA Member</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <span>Bonded</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}