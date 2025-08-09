'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Award, 
  Users, 
  Clock, 
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: '500+', label: 'Projects Completed', icon: CheckCircle },
  { number: '10+', label: 'Years Experience', icon: Clock },
  { number: '50+', label: 'Happy Customers', icon: Users },
  { number: '24/7', label: 'Emergency Service', icon: Shield }
];

const certifications = [
  'Licensed Electrical Contractor',
  'NECA Member',
  'Insured & Bonded',
  'Safety Certified',
  'Code Compliant',
  'Warranty Backed'
];

export default function About() {
  useEffect(() => {
    gsap.fromTo('.about-content',
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.about-image',
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.stat-item',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Number counting animation
    const countNumbers = () => {
      document.querySelectorAll('.count-number').forEach(el => {
        const target = parseInt(el.textContent?.replace(/\D/g, '') || '0');
        const suffix = el.textContent?.replace(/\d/g, '') || '';
        
        gsap.to(el, {
          innerHTML: target,
          duration: 2,
          ease: 'power2.out',
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          onUpdate: function() {
            el.innerHTML = Math.ceil(this.targets()[0].innerHTML) + suffix;
          }
        });
      });
    };

    countNumbers();
  }, []);

  return (
    <section id="about" className="about-section py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="about-content space-y-8">
            <div>
              <Badge className="bg-blue-100 text-blue-600 border-blue-200 px-4 py-2 mb-4">
                <Award className="h-4 w-4 mr-2" />
                About ElectricPro
              </Badge>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Your Trusted
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Electrical Partner
                </span>
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                With over a decade of experience, ElectricPro has been serving the community with 
                reliable, safe, and efficient electrical services. Our team of certified electricians 
                brings expertise and professionalism to every project.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                From simple repairs to complex installations, we're committed to delivering 
                exceptional service that exceeds expectations. Your safety and satisfaction 
                are our top priorities.
              </p>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Our Certifications & Guarantees</h3>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
              Get Free Consultation
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>

          {/* Right Column - Image & Stats */}
          <div className="about-image space-y-8">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Professional Electrician Team"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black p-6 rounded-xl shadow-2xl">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                </div>
                <div className="text-sm font-semibold">5-Star Rated</div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <stat.icon className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="count-number text-3xl font-bold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}