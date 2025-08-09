'use client';

import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ExternalLink, 
  Calendar, 
  MapPin,
  Zap,
  Filter
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
  {
    id: 1,
    title: 'Modern Home Electrical Upgrade',
    category: 'Residential',
    location: 'Downtown District',
    date: '2024',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete electrical panel upgrade and smart home integration for a luxury residence.',
    tags: ['Panel Upgrade', 'Smart Home', 'LED Installation']
  },
  {
    id: 2,
    title: 'Commercial Office Complex',
    category: 'Commercial',
    location: 'Business Park',
    date: '2024',
    image: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Full electrical infrastructure for a 5-story office building with energy-efficient systems.',
    tags: ['Office Wiring', 'Energy Efficient', 'Security Systems']
  },
  {
    id: 3,
    title: 'Restaurant Kitchen Installation',
    category: 'Commercial',
    location: 'City Center',
    date: '2023',
    image: 'https://images.pexels.com/photos/2116094/pexels-photo-2116094.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Specialized electrical work for commercial kitchen equipment and safety systems.',
    tags: ['Kitchen Equipment', 'Safety Systems', 'Code Compliance']
  },
  {
    id: 4,
    title: 'Luxury Villa Automation',
    category: 'Residential',
    location: 'Hillside Estates',
    date: '2023',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-end home automation and luxury lighting solutions for a premium residence.',
    tags: ['Home Automation', 'Luxury Lighting', 'Control Systems']
  },
  {
    id: 5,
    title: 'Emergency Power System',
    category: 'Industrial',
    location: 'Industrial Zone',
    date: '2023',
    image: 'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Backup generator and emergency power distribution system for manufacturing facility.',
    tags: ['Generator Install', 'Emergency Systems', 'Industrial Grade']
  },
  {
    id: 6,
    title: 'Solar Panel Integration',
    category: 'Green Energy',
    location: 'Suburban Area',
    date: '2023',
    image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Solar panel electrical connections and grid-tie system installation.',
    tags: ['Solar Energy', 'Grid-Tie', 'Sustainable']
  }
];

const categories = ['All', 'Residential', 'Commercial', 'Industrial', 'Green Energy'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredItems, setFilteredItems] = useState(portfolioItems);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredItems(portfolioItems);
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory]);

  useEffect(() => {
    gsap.fromTo('.portfolio-item',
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
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.portfolio-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Hover animations
    const items = document.querySelectorAll('.portfolio-item');
    items.forEach(item => {
      const overlay = item.querySelector('.portfolio-overlay');
      const image = item.querySelector('.portfolio-image');
      
      item.addEventListener('mouseenter', () => {
        gsap.to(overlay, { opacity: 1, duration: 0.3 });
        gsap.to(image, { scale: 1.05, duration: 0.3 });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(overlay, { opacity: 0, duration: 0.3 });
        gsap.to(image, { scale: 1, duration: 0.3 });
      });
    });
  }, [filteredItems]);

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <div className="inline-flex items-center bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="h-4 w-4 mr-2" />
            Our Recent Work
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Project
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our recent electrical projects showcasing our expertise across residential, 
            commercial, and industrial applications.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 fade-in">
          <div className="flex items-center bg-white rounded-full p-1 shadow-lg border">
            <Filter className="h-4 w-4 text-gray-500 ml-3 mr-2" />
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "ghost"}
                size="sm"
                className={`rounded-full px-4 py-2 transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="portfolio-item group overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="portfolio-image w-full h-64 object-cover transition-transform duration-300"
                />
                <div className="portfolio-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <Button size="sm" className="bg-white text-black hover:bg-gray-100 rounded-full">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
                <Badge className="absolute top-4 left-4 bg-white/90 text-gray-900">
                  {item.category}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {item.description}
                </p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {item.date}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 fade-in">
          <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
            View All Projects
            <ExternalLink className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}