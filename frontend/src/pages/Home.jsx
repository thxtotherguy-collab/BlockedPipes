import React, { useState, useEffect } from 'react';
import { Phone, Wrench, Clock, Shield, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel';
import { toast } from 'sonner';
import { saveMockBooking } from '../utils/mock';
import Autoplay from 'embla-carousel-autoplay';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      toast.error('Please fill in all required fields');
      return;
    }
    saveMockBooking(formData);
    toast.success('Booking submitted! We\'ll call you back within 15 minutes.');
    setFormData({ name: '', phone: '', email: '', address: '', service: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const services = [
  {
    icon: <Wrench className="w-12 h-12" />,
    title: 'Drain Jetting',
    description: 'High-pressure water jetting to clear even the toughest blockages in your drainage system.'
  },
  {
    icon: <CheckCircle className="w-12 h-12" />,
    title: 'Drain Maintenance',
    description: 'Regular maintenance services to keep your drains flowing smoothly and prevent future issues.'
  },
  {
    icon: <Wrench className="w-12 h-12" />,
    title: 'System Installation',
    description: 'Professional installation of complete drain and water systems for new constructions and renovations.'
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: 'Emergency Repairs',
    description: '24/7 emergency service for burst pipes, severe blockages, and urgent plumbing issues.'
  },
  {
    icon: <CheckCircle className="w-12 h-12" />,
    title: 'CCTV Inspections',
    description: 'Advanced camera inspections to diagnose drain problems without unnecessary excavation.'
  },
  {
    icon: <Wrench className="w-12 h-12" />,
    title: 'Pipe Repairs',
    description: 'Expert repair and replacement of damaged pipes using the latest techniques and materials.'
  }];


  const testimonials = [
  {
    name: 'Sarah Johnson',
    text: 'Incredibly professional service! They cleared our blocked drain within an hour and explained everything clearly.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    text: 'Called them for an emergency at 10pm. They arrived within 30 minutes and fixed our burst pipe. Highly recommend!',
    rating: 5
  },
  {
    name: 'Emma Williams',
    text: 'Fair pricing, excellent workmanship. The team was courteous and left everything spotless. Will definitely use again.',
    rating: 5
  }];


  const serviceAreas = [
  'Downtown District',
  'North Suburbs',
  'East Valley',
  'West Hills',
  'South Bay',
  'Central Business District',
  'Riverside Area',
  'Airport District'];


  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-5">
              <img 
                src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/zd763sny_Blocked%20Pipes%20symbol%20Logo.png" 
                alt="Blocked Pipes Logo" 
                className="h-24 w-24 object-contain"
              />
              <div className="flex flex-col">
                <h1 className="text-3xl font-black text-gray-900 leading-tight tracking-tight uppercase" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
                  Blocked Pipes
                </h1>
                <p className="text-sm text-red-600 leading-tight font-bold uppercase tracking-wide mt-1">High-Pressure Jetting. Low-Stress Living</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a href="tel:+1234567890" className="hidden md:flex items-center space-x-2 text-gray-900 hover:text-red-600 transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+1 (234) 567-890</span>
              </a>
              <Button
                className="bg-red-600 hover:bg-red-700 text-white font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}>

                Book Now
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full h-full"
          >
            <CarouselContent className="h-full">
              <CarouselItem className="h-full">
                <img
                  src="https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg"
                  alt="Professional Plumber at Work"
                  className="w-full h-full object-cover"
                />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img
                  src="https://images.unsplash.com/photo-1635221798248-8a3452ad07cd"
                  alt="Expert Plumbing Installation"
                  className="w-full h-full object-cover"
                />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img
                  src="https://images.unsplash.com/photo-1624101910729-b4f4371ff265"
                  alt="Professional Service"
                  className="w-full h-full object-cover"
                />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img
                  src="https://images.unsplash.com/photo-1604118600242-e7a6d23ec3a9"
                  alt="Certified Professional"
                  className="w-full h-full object-cover"
                />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img
                  src="https://images.unsplash.com/photo-1581166418878-11f0dde922c2"
                  alt="Professional Equipment"
                  className="w-full h-full object-cover"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl py-20">
            <div className="inline-block mb-6">
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                24/7 Emergency Service
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Expert Drain & Plumbing Solutions
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional drain jetting, maintenance, and installation services. 
              Fast response, trusted by thousands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}>

                Get Instant Quote
              </Button>
              <a href="tel:+1234567890">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold text-lg px-8 py-6 transition-all duration-300">

                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="container mx-auto px-4 relative z-10 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
            { icon: <Clock className="w-8 h-8" />, title: '24/7 Available', subtitle: 'Emergency Response' },
            { icon: <Shield className="w-8 h-8" />, title: 'Certified Experts', subtitle: 'Licensed & Insured' },
            { icon: <CheckCircle className="w-8 h-8" />, title: '5000+ Jobs', subtitle: 'Completed Successfully' }].
            map((stat, index) =>
            <Card key={index} className="bg-white border-2 border-gray-200 hover:border-red-600 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="text-red-600">{stat.icon}</div>
                  <div>
                    <h3 className="text-gray-900 font-bold text-lg">{stat.title}</h3>
                    <p className="text-gray-600 text-sm">{stat.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <section className="bg-red-600 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white text-lg font-semibold">
              Need Emergency Service? We're here 24/7
            </p>
            <div className="flex gap-4">
              <a href="tel:+1234567890">
                <Button variant="outline" className="bg-white text-red-600 hover:bg-gray-100 font-bold">
                  <Phone className="w-4 h-4 mr-2" />
                  Call: +1 (234) 567-890
                </Button>
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="bg-white text-red-600 hover:bg-gray-100 font-bold">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive plumbing and drainage solutions for residential and commercial properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) =>
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-red-600 bg-white">
                <CardContent className="p-8">
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Blocked Pipes?
              </h2>
              <div className="space-y-6">
                {[
                'Licensed and insured professionals',
                'Advanced equipment and techniques',
                'Transparent pricing with no hidden fees',
                'Same-day service available',
                'Satisfaction guaranteed',
                'Free quotes and inspections'].
                map((item, index) =>
                <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">{item}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="relative px-12">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                plugins={[
                  Autoplay({
                    delay: 3000,
                  }),
                ]}
                className="w-full"
              >
                <CarouselContent>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1635221798248-8a3452ad07cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwbHVtYmVyfGVufDB8fHx8MTc3MDg3ODU2OXww&ixlib=rb-4.1.0&q=85"
                        alt="Licensed and insured professionals"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Licensed & Insured Professionals</p>
                      </div>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1454988501794-2992f706932e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxwbHVtYmluZyUyMHRvb2xzfGVufDB8fHx8MTc3MDc2Mzg2OXww&ixlib=rb-4.1.0&q=85"
                        alt="Advanced equipment and techniques"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Advanced Equipment & Techniques</p>
                      </div>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1759310610325-2c7cb621e5e3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxoYW5kc2hha2UlMjB0cnVzdHxlbnwwfHx8fDE3NzA4Nzg1OTF8MA&ixlib=rb-4.1.0&q=85"
                        alt="Transparent pricing"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Transparent Pricing - No Hidden Fees</p>
                      </div>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1742069028920-c2acf52aaa9e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2ODh8MHwxfHNlYXJjaHw0fHxlbWVyZ2VuY3klMjBzZXJ2aWNlfGVufDB8fHx8MTc3MDg3ODU4MXww&ixlib=rb-4.1.0&q=85"
                        alt="Same-day service"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Same-Day Service Available</p>
                      </div>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.pexels.com/photos/8486978/pexels-photo-8486978.jpeg"
                        alt="Satisfaction guaranteed"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Satisfaction Guaranteed</p>
                      </div>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative">
                      <img
                        src="https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg"
                        alt="Free quotes and inspections"
                        className="rounded-lg shadow-2xl border-4 border-gray-100 w-full h-96 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm text-white p-3 rounded">
                        <p className="font-semibold text-sm">Free Quotes & Inspections</p>
                      </div>
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="bg-white hover:bg-gray-100 text-gray-900 border-2 border-red-600" />
                <CarouselNext className="bg-white hover:bg-gray-100 text-gray-900 border-2 border-red-600" />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) =>
            <Card key={index} className="bg-white hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) =>
                  <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                  )}
                  </div>
                  <p className="text-gray-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                  <p className="font-bold text-black">{testimonial.name}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Service Areas Map */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Providing expert plumbing services across the region
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-gray-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {serviceAreas.map((area, index) =>
                <div
                  key={index}
                  className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-300 hover:border-red-500 border-2 border-transparent">

                    <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{area}</span>
                  </div>
                )}
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Don't see your area? <a href="tel:+1234567890" className="text-red-600 font-bold hover:underline">Call us</a> to check if we serve your location
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Book Your Service Now
              </h2>
              <p className="text-xl text-gray-600">We'll call you back within 15 minutes

              </p>
            </div>

            <Card className="bg-white border-2 border-gray-200 shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                      placeholder="Your full name"
                      required />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Phone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                      placeholder="Your phone number"
                      required />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                      placeholder="your.email@example.com" />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Address</label>
                    <Input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                      placeholder="Your service address" />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Service Needed *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 text-gray-900 rounded-md px-3 py-2"
                      required>

                      <option value="">Select a service</option>
                      <option value="drain-jetting">Drain Jetting</option>
                      <option value="drain-maintenance">Drain Maintenance</option>
                      <option value="system-installation">System Installation</option>
                      <option value="emergency-repair">Emergency Repair</option>
                      <option value="cctv-inspection">CCTV Inspection</option>
                      <option value="pipe-repair">Pipe Repair</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Additional Details</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 min-h-24"
                      placeholder="Describe your plumbing issue..." />

                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-6 transition-all duration-300 hover:scale-105">

                    Submit Booking Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-gray-900 py-12 border-t-2 border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/zd763sny_Blocked%20Pipes%20symbol%20Logo.png" 
                  alt="Blocked Pipes Logo" 
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>Blocked Pipes</h3>
                  <p className="text-xs text-red-600 font-bold uppercase tracking-wide">High-Pressure Jetting. Low-Stress Living</p>
                </div>
              </div>
              <p className="text-gray-600">
                Your trusted partner for all plumbing and drainage solutions. Available 24/7 for emergencies.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-gray-900">Quick Links</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-gray-900">Contact Us</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-red-600" />
                  <span>+1 (234) 567-890</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span>Serving Multiple Areas</span>
                </li>
                <li>
                  <Clock className="w-4 h-4 text-red-600 inline mr-2" />
                  <span>24/7 Emergency Service</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-8 text-center text-gray-600">
            <p>&copy; 2024 Blocked Pipes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>);

};

export default Home;