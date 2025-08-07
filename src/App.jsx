import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Menu, X, Star, Phone, Mail, MapPin, Scissors, Palette, Award, Users } from 'lucide-react'
import './App.css'

// Import fabric images
import ankaraFabric1 from './assets/4i4qIqyhoiYo.jpg'
import ankaraFabric2 from './assets/wBcF2ymD0qBN.jpg'
import ankaraFabric3 from './assets/ouSv2aS6pbVu.jpg'
import ankaraFabric4 from './assets/vZllsO5PmDlO.jpg'
import laceFabric1 from './assets/G2QjGC9SJo3b.jpg'
import laceFabric2 from './assets/uTfnS5kcukr0.jpg'
import laceFabric3 from './assets/CIrPtC69e4BN.jpg'
import laceFabric4 from './assets/pHhQGb8OpaTv.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'collections', 'services', 'about', 'contact']
      const scrollPosition = window.scrollY + 100

      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const ankaraFabrics = [
    { id: 1, image: ankaraFabric1, name: "Classic Ankara Wave", description: "Elegant wave patterns in rich burgundy and gold" },
    { id: 2, image: ankaraFabric2, name: "Botanical Ankara", description: "Vibrant leaf patterns in red and green" },
    { id: 3, image: ankaraFabric3, name: "Geometric Ankara", description: "Bold geometric designs in multiple colors" },
    { id: 4, image: ankaraFabric4, name: "Traditional Ankara", description: "Authentic African patterns and motifs" }
  ]

  const laceFabrics = [
    { id: 1, image: laceFabric1, name: "Bridal White Lace", description: "Delicate floral patterns for wedding gowns" },
    { id: 2, image: laceFabric2, name: "Vintage Cream Lace", description: "Retro floral designs with timeless elegance" },
    { id: 3, image: laceFabric3, name: "French Eyelash Lace", description: "Sophisticated lace with intricate details" },
    { id: 4, image: laceFabric4, name: "Stretch Floral Lace", description: "Comfortable and elegant for modern designs" }
  ]

  const testimonials = [
    {
      name: "Adunni Okafor",
      text: "Doxa Clothing transformed my vision into the most beautiful wedding dress. Their attention to detail is unmatched!",
      rating: 5
    },
    {
      name: "Kemi Adebayo",
      text: "The quality of their Ankara fabrics is exceptional. I've been a loyal customer for over 3 years.",
      rating: 5
    },
    {
      name: "Folake Johnson",
      text: "Their custom sewing service is outstanding. They truly understand fashion and craftsmanship.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-playfair font-bold text-primary">
                Doxa Clothing
              </h1>
              <span className="ml-2 text-sm font-dancing text-secondary">D-fabric</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {['home', 'collections', 'services', 'about', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 text-sm font-inter font-medium capitalize transition-colors ${
                      activeSection === item 
                        ? 'text-primary border-b-2 border-primary' 
                        : 'text-gray-700 hover:text-primary'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-primary"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'collections', 'services', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block px-3 py-2 text-base font-inter font-medium text-gray-700 hover:text-primary capitalize w-full text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${ankaraFabric4})` }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 animate-fade-in">
            Doxa Clothing
          </h1>
          <p className="text-xl md:text-2xl font-dancing mb-4 animate-fade-in">
            Crafting Excellence in Every Thread
          </p>
          <p className="text-lg md:text-xl font-inter mb-8 max-w-2xl mx-auto animate-fade-in">
            Specializing in premium fabrics and custom sewing services. We deliver personalized, 
            expertly crafted clothing tailored to your unique style and preferences.
          </p>
          <div className="space-x-4 animate-fade-in">
            <Button 
              onClick={() => scrollToSection('collections')}
              className="bg-secondary hover:bg-secondary/90 text-black font-inter font-semibold px-8 py-3 text-lg"
            >
              Explore Collections
            </Button>
            <Button 
              onClick={() => scrollToSection('services')}
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary font-inter font-semibold px-8 py-3 text-lg"
            >
              Custom Services
            </Button>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
              Our Premium Collections
            </h2>
            <p className="text-lg font-inter text-gray-700 max-w-3xl mx-auto">
              Discover our exceptional range of high-quality fabrics, each carefully selected 
              for its superior craftsmanship and unique beauty.
            </p>
          </div>

          {/* Ankara Collection */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-playfair font-bold text-primary mb-4">
                Ankara Fabric Collection
              </h3>
              <p className="text-lg font-inter text-gray-700 max-w-4xl mx-auto">
                Discover our exceptional Ankara fabric collection, showcasing vibrant colors, 
                intricate designs, and unrivaled quality. Made from 100% premium cotton using 
                the wax-resist dyeing technique, our fabric ensures both comfort and long-lasting vibrancy.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {ankaraFabrics.map((fabric) => (
                <Card key={fabric.id} className="fabric-card overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={fabric.image} 
                      alt={fabric.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                      {fabric.name}
                    </h4>
                    <p className="text-gray-600 font-inter">
                      {fabric.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Lace Collection */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-playfair font-bold text-primary mb-4">
                Lace Fabric Collection
              </h3>
              <p className="text-lg font-inter text-gray-700 max-w-4xl mx-auto">
                With intricate patterns and delicate details, our lace fabric elevates creations 
                to new heights of sophistication. Designed for bridal gowns, dinner dresses, 
                and Owanbe wears, it offers endless possibilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {laceFabrics.map((fabric) => (
                <Card key={fabric.id} className="fabric-card overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={fabric.image} 
                      alt={fabric.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                      {fabric.name}
                    </h4>
                    <p className="text-gray-600 font-inter">
                      {fabric.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
              Custom Sewing Services
            </h2>
            <p className="text-lg font-inter text-gray-700 max-w-3xl mx-auto">
              We provide personalized and expertly crafted clothing tailored to your preferences. 
              Our skilled artisans bring your vision to life with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Scissors className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Custom Tailoring
              </h3>
              <p className="text-gray-600 font-inter">
                Bespoke clothing designed and crafted to your exact measurements and style preferences.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Design Consultation
              </h3>
              <p className="text-gray-600 font-inter">
                Professional styling advice and design consultation to bring your fashion vision to life.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Premium Quality
              </h3>
              <p className="text-gray-600 font-inter">
                Only the finest materials and craftsmanship techniques for exceptional quality garments.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Personal Service
              </h3>
              <p className="text-gray-600 font-inter">
                Dedicated one-on-one service ensuring your complete satisfaction with every piece.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg font-inter text-gray-700">
              Hear from our satisfied customers about their experience with Doxa Clothing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 font-inter mb-6 italic">
                  "{testimonial.text}"
                </p>
                <h4 className="text-lg font-playfair font-semibold text-primary">
                  {testimonial.name}
                </h4>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
                About Doxa Clothing
              </h2>
              <p className="text-lg font-inter text-gray-700 mb-6">
                D-fabric is a clothing line that specializes in selling various fabrics and providing 
                custom sewing services. We offer a wide range of high-quality fabrics, suitable for 
                creating a variety of garments and accessories.
              </p>
              <p className="text-lg font-inter text-gray-700 mb-6">
                D-fabric is dedicated to delivering personalized and expertly crafted clothing 
                tailored to our customers' preferences. Our commitment to quality and craftsmanship 
                ensures that every piece we create meets the highest standards of excellence.
              </p>
              <p className="text-lg font-inter text-gray-700">
                From elegant dresses to stylish skirts, our fabrics allow you to express your 
                unique style while supporting skilled artisans. We believe in creating fashion 
                that is both beautiful and meaningful.
              </p>
            </div>
            <div className="animate-slide-in-right">
              <img 
                src={laceFabric4} 
                alt="About Doxa Clothing" 
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-lg font-inter">
              Ready to create something beautiful? Contact us for a consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-playfair font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-secondary" />
                  <span className="font-inter">+234 (0) 123 456 7890</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 mr-4 text-secondary" />
                  <span className="font-inter">info@doxaclothing.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 mr-4 text-secondary" />
                  <span className="font-inter">Lagos, Nigeria</span>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-xl font-playfair font-semibold mb-4">Business Hours</h4>
                <div className="space-y-2 font-inter">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-playfair font-semibold mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Your Name" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  <Input 
                    type="email" 
                    placeholder="Your Email" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                </div>
                <Input 
                  placeholder="Subject" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                <Textarea 
                  placeholder="Your Message" 
                  rows={5}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                <Button 
                  type="submit" 
                  className="w-full bg-secondary hover:bg-secondary/90 text-black font-inter font-semibold"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-playfair font-bold text-secondary mb-4">
              Doxa Clothing
            </h3>
            <p className="font-dancing text-lg mb-4">Crafting Excellence in Every Thread</p>
            <p className="font-inter text-gray-400">
              © 2025 Doxa Clothing. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

