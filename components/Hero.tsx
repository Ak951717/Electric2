'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Clock, Shield, Award, Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo('.hero-title',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo('.hero-subtitle',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-buttons',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-features',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.2'
    );

    // Floating animation for electrical elements
    gsap.to('.float-element', {
      y: -10,
      duration: 2,
      ease: 'power2.inOut',
      repeat: -1,
      yoyo: true,
      stagger: 0.3
    });

    // Lightning bolt animation
    gsap.to('.lightning-bolt', {
      rotation: 360,
      duration: 4,
      ease: 'none',
      repeat: -1
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full float-element opacity-70"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-blue-400 rounded-full float-element opacity-60"></div>
        <div className="absolute bottom-40 left-20 w-8 h-8 bg-yellow-300 rounded-full float-element opacity-50"></div>
        <div className="absolute bottom-60 right-10 lightning-bolt">
          <Zap className="h-12 w-12 text-yellow-400 opacity-30" />
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30 px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                Licensed & Insured Electricians
              </Badge>
              
              <h1 className="hero-title text-5xl lg:text-7xl font-bold text-white leading-tight">
                Professional
                <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Electrical
                </span>
                Services
              </h1>
              
              <p className="hero-subtitle text-xl text-gray-300 leading-relaxed max-w-lg">
                Expert electrical solutions for your home and business. Available 24/7 for emergencies with licensed professionals you can trust.
              </p>
            </div>

            <div className="hero-buttons flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold px-8 py-4 rounded-full shadow-2xl hover:shadow-yellow-400/25 transition-all duration-300 transform hover:scale-105">
                <Phone className="h-5 w-5 mr-2" />
                Call Emergency: (555) 123-VOLT
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full backdrop-blur-sm">
                Get Free Quote
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="hero-features grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3 text-white/90">
                <div className="bg-blue-600/20 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold">24/7 Emergency</p>
                  <p className="text-sm text-gray-400">Available Always</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-white/90">
                <div className="bg-green-600/20 p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold">Licensed & Insured</p>
                  <p className="text-sm text-gray-400">Fully Certified</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-white/90">
                <div className="bg-yellow-600/20 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-yellow-400" />
                </div>
                <div>
                  <p className="font-semibold">10+ Years</p>
                  <p className="text-sm text-gray-400">Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <img 
                src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Professional Electrician at Work"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-black p-4 rounded-full shadow-2xl">
                <Zap className="h-8 w-8" />
              </div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 bg-blue-600 text-white p-4 rounded-xl shadow-2xl float-element">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Projects Done</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-4 rounded-xl shadow-2xl float-element">
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}