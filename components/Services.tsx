'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Zap, 
  Home, 
  Building, 
  Lightbulb, 
  Shield, 
  Wrench,
  Timer,
  Phone,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    title: 'Residential Electrical',
    description: 'Complete electrical services for your home including installations, repairs, and upgrades.',
    features: ['Outlet Installation', 'Lighting Upgrades', 'Panel Upgrades', 'Safety Inspections'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Building,
    title: 'Commercial Electrical',
    description: 'Professional electrical solutions for businesses, offices, and commercial properties.',
    features: ['Office Wiring', 'Lighting Systems', 'Power Distribution', 'Emergency Systems'],
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Timer,
    title: '24/7 Emergency Repairs',
    description: 'Round-the-clock emergency electrical services when you need them most.',
    features: ['Power Outages', 'Electrical Faults', 'Safety Hazards', 'Urgent Repairs'],
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Lightbulb,
    title: 'Smart Home Installation',
    description: 'Modern smart home solutions including automation and energy-efficient systems.',
    features: ['Smart Switches', 'LED Lighting', 'Home Automation', 'Energy Monitoring'],
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Shield,
    title: 'Safety Inspections',
    description: 'Comprehensive electrical safety inspections and code compliance checks.',
    features: ['Code Compliance', 'Safety Testing', 'Risk Assessment', 'Certification'],
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Wrench,
    title: 'Panel & Wiring Services',
    description: 'Expert electrical panel upgrades and complete rewiring services.',
    features: ['Panel Replacement', 'Rewiring', 'Circuit Installation', 'Breaker Repairs'],
    color: 'from-teal-500 to-teal-600'
  }
];

export default function Services() {
  useEffect(() => {
    gsap.fromTo('.service-card',
      { 
        y: 50, 
        opacity: 0,
        scale: 0.95
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Hover animations
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
      const icon = card.querySelector('.service-icon');
      const button = card.querySelector('.service-button');
      
      card.addEventListener('mouseenter', () => {
        gsap.to(icon, { scale: 1.1, rotation: 5, duration: 0.3 });
        gsap.to(button, { x: 5, duration: 0.3 });
        gsap.to(card, { y: -5, duration: 0.3 });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3 });
        gsap.to(button, { x: 0, duration: 0.3 });
        gsap.to(card, { y: 0, duration: 0.3 });
      });
    });
  }, []);

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <div className="inline-flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="h-4 w-4 mr-2" />
            Our Professional Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Electrical
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From residential repairs to commercial installations, we provide expert electrical services 
            with a focus on safety, quality, and customer satisfaction.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card group relative overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color}`}></div>
              
              <CardHeader className="pb-4">
                <div className={`service-icon inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${service.color} rounded-lg mb-4`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="service-button w-full group-hover:bg-blue-50 group-hover:border-blue-200 transition-all duration-200">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 fade-in">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Emergency Electrical Service?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our certified electricians are available 24/7 for emergency repairs and urgent electrical issues.
            </p>
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-4 rounded-full shadow-xl">
              <Phone className="h-5 w-5 mr-2" />
              Call Emergency: (555) 123-VOLT
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}