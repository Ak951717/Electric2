'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Phone, Zap } from 'lucide-react';

export default function EmergencyButton() {
  useEffect(() => {
    // Floating animation
    gsap.to('.emergency-btn', {
      y: -5,
      duration: 2,
      ease: 'power2.inOut',
      repeat: -1,
      yoyo: true
    });

    // Pulse animation for the icon
    gsap.to('.emergency-icon', {
      scale: 1.1,
      duration: 1,
      ease: 'power2.inOut',
      repeat: -1,
      yoyo: true
    });

    // Entry animation
    gsap.fromTo('.emergency-btn',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)', delay: 2 }
    );
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="tel:5551234567"
        className="emergency-btn group relative bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white p-4 rounded-full shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110 flex items-center space-x-3"
      >
        {/* Ripple effect */}
        <div className="absolute inset-0 bg-red-500/30 rounded-full animate-ping"></div>
        
        <div className="relative flex items-center space-x-3">
          <div className="emergency-icon">
            <Zap className="h-6 w-6" />
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-bold">Emergency</div>
            <div className="text-xs opacity-90">(555) 123-VOLT</div>
          </div>
        </div>

        {/* Tooltip for mobile */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 md:hidden whitespace-nowrap">
          Emergency: (555) 123-VOLT
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      </a>
    </div>
  );
}