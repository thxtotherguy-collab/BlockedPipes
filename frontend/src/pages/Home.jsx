import React, { useState } from 'react';
import { Phone, Wrench, Clock, Shield, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';
import { saveMockBooking } from '../utils/mock';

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
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-red-900/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/m9te9eee_Blocked%20Pipes%20symbol%20Logo.jpg" 
                alt="Blocked Pipes Logo" 
                className="h-24 w-24 object-contain"
              />
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold text-white leading-tight">Blocked Pipes</h1>
                <p className="text-sm text-gray-300 leading-tight">High-Pressure Jetting. Low-Stress Living</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a href="tel:+1234567890" className="hidden md:flex items-center space-x-2 text-white hover:text-red-500 transition-colors">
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
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1635221798248-8a3452ad07cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwbHVtYmVyfGVufDB8fHx8MTc3MDc5NDk0NXww&ixlib=rb-4.1.0&q=85"
            alt="Professional Plumbing"
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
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
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black font-bold text-lg px-8 py-6 transition-all duration-300">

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
            <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-300">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="text-red-500">{stat.icon}</div>
                  <div>
                    <h3 className="text-white font-bold text-lg">{stat.title}</h3>
                    <p className="text-gray-300 text-sm">{stat.subtitle}</p>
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
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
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
                    <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    <span className="text-lg">{item}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1584516080914-2282ead7a02c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBwbHVtYmVyfGVufDB8fHx8MTc3MDc5NDk0NXww&ixlib=rb-4.1.0&q=85"
                alt="Professional Service"
                className="rounded-lg shadow-2xl" />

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
      <section id="booking" className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Book Your Service Now
              </h2>
              <p className="text-xl text-gray-300">We'll call you back

              </p>
            </div>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      placeholder="Your full name"
                      required />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Phone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      placeholder="Your phone number"
                      required />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      placeholder="your.email@example.com" />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Address</label>
                    <Input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      placeholder="Your service address" />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Service Needed *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
                      required>

                      <option value="" className="bg-gray-900">Select a service</option>
                      <option value="drain-jetting" className="bg-gray-900">Drain Jetting</option>
                      <option value="drain-maintenance" className="bg-gray-900">Drain Maintenance</option>
                      <option value="system-installation" className="bg-gray-900">System Installation</option>
                      <option value="emergency-repair" className="bg-gray-900">Emergency Repair</option>
                      <option value="cctv-inspection" className="bg-gray-900">CCTV Inspection</option>
                      <option value="pipe-repair" className="bg-gray-900">Pipe Repair</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">Additional Details</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 min-h-24"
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
      <footer className="bg-black text-white py-12 border-t border-red-900/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/m9te9eee_Blocked%20Pipes%20symbol%20Logo.jpg" 
                  alt="Blocked Pipes Logo" 
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <h3 className="text-xl font-bold">Blocked Pipes</h3>
                  <p className="text-xs text-gray-400">High-Pressure Jetting. Low-Stress Living</p>
                </div>
              </div>
              <p className="text-gray-400">
                Your trusted partner for all plumbing and drainage solutions. Available 24/7 for emergencies.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-gray-400">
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

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Blocked Pipes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>);

};

export default Home;