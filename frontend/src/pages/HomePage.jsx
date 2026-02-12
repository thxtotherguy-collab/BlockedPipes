import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, Shield, CheckCircle, MapPin, Star, Wrench, MessageCircle, TrendingUp, Award, Users, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from '../components/ui/carousel';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import Autoplay from 'embla-carousel-autoplay';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';
import SEO, { LocalBusinessSchema } from '../components/SEO';

const HomePage = () => {
  const services = [
    {
      title: 'Blocked Drain Unblocking Johannesburg',
      description: 'Fast, professional drain unblocking services. We clear blockages quickly using advanced equipment.',
      icon: <Wrench className="w-12 h-12" />,
      path: '/services/blocked-drains'
    },
    {
      title: 'Emergency Plumbing Johannesburg',
      description: '24/7 emergency plumbing callouts. Burst pipes, leaks, and urgent repairs attended to immediately.',
      icon: <Zap className="w-12 h-12" />,
      path: '/services/emergency-plumbing'
    },
    {
      title: 'Burst Pipe Repair Johannesburg',
      description: 'Rapid response to burst pipes. We locate and repair burst pipes to prevent water damage.',
      icon: <CheckCircle className="w-12 h-12" />,
      path: '/services/burst-pipes'
    },
    {
      title: 'High Pressure Drain Jetting Johannesburg',
      description: 'Professional high-pressure jetting to clear stubborn blockages and clean drains thoroughly.',
      icon: <TrendingUp className="w-12 h-12" />,
      path: '/services/drain-jetting'
    },
    {
      title: 'Geyser Repairs Johannesburg',
      description: 'Expert geyser repairs and installations. We fix leaking geysers and replace faulty units.',
      icon: <Award className="w-12 h-12" />,
      path: '/services/geyser-repairs'
    },
    {
      title: 'Leak Detection Johannesburg',
      description: 'Advanced leak detection services. We find hidden leaks and provide permanent solutions.',
      icon: <Users className="w-12 h-12" />,
      path: '/services/leak-repairs'
    }
  ];

  const allServices = [
    { name: 'Blocked Drains', path: '/services/blocked-drains' },
    { name: 'Drain Jetting', path: '/services/drain-jetting' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Burst Pipes', path: '/services/burst-pipes' },
    { name: 'Toilet Repairs', path: '/services/toilet-repairs' },
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' },
    { name: 'Tap Repairs', path: '/services/tap-repairs' },
    { name: 'Bathroom Plumbing', path: '/services/bathroom-plumbing' },
    { name: 'Kitchen Plumbing', path: '/services/kitchen-plumbing' },
    { name: 'Commercial Plumbing', path: '/services/commercial-plumbing' }
  ];

  const serviceAreas = [
    'Sandton', 'Randburg', 'Fourways', 'Midrand', 'Bryanston', 'Roodepoort',
    'Bedfordview', 'Edenvale', 'Kempton Park', 'Germiston', 'Alberton',
    'Johannesburg South', 'Johannesburg CBD'
  ];

  const testimonials = [
    {
      name: 'Sarah Naidoo',
      text: 'Blocked Pipes saved the day! Had a major blocked drain in Sandton and they arrived within 30 minutes. Professional service and fair pricing.',
      rating: 5,
      area: 'Sandton'
    },
    {
      name: 'Michael van der Merwe',
      text: 'Best plumber in Johannesburg! Fixed our burst pipe emergency at 2am. Highly recommend their 24/7 service.',
      rating: 5,
      area: 'Randburg'
    },
    {
      name: 'Thandiwe Mthembu',
      text: 'Excellent geyser repair service in Fourways. Fast, efficient, and the pricing was upfront with no hidden costs.',
      rating: 5,
      area: 'Fourways'
    }
  ];

  const faqs = [
    {
      question: 'How much does a plumber cost in Johannesburg?',
      answer: 'Plumbing costs in Johannesburg vary depending on the type of work required. At Blocked Pipes, we provide upfront quotes before starting any work. Contact us for a free quote on your specific plumbing needs.'
    },
    {
      question: 'Do you offer emergency plumbing callouts in Johannesburg?',
      answer: 'Yes! We offer 24/7 emergency plumbing services across all Johannesburg areas including Sandton, Randburg, Fourways, and Midrand. Call +27 82 412 0035 anytime for urgent plumbing assistance.'
    },
    {
      question: 'Do you unblock toilets and drains?',
      answer: 'Absolutely. We specialize in unblocking all types of drains including toilets, sinks, showers, and main sewer lines. We use high-pressure drain jetting for stubborn blockages.'
    },
    {
      question: 'What causes blocked drains in Johannesburg?',
      answer: 'Common causes include tree roots, grease buildup, foreign objects, collapsed pipes, and sediment accumulation. Our team can diagnose and fix any blockage issue quickly.'
    },
    {
      question: 'Do you use high pressure drain jetting?',
      answer: 'Yes, we use professional high-pressure drain jetting equipment to clear stubborn blockages and clean pipes thoroughly. This is the most effective method for clearing drains.'
    },
    {
      question: 'Do you repair geysers?',
      answer: 'Yes, we repair and replace geysers throughout Johannesburg. Whether it\'s a leaking geyser, thermostat issue, or complete replacement, we handle all geyser services.'
    },
    {
      question: 'Which Johannesburg areas do you service?',
      answer: 'We service all Johannesburg areas including Sandton, Randburg, Fourways, Midrand, Bryanston, Roodepoort, Bedfordview, Edenvale, Kempton Park, Germiston, Alberton, Johannesburg South, and Johannesburg CBD.'
    },
    {
      question: 'How quickly can you respond?',
      answer: 'We aim to respond to emergency callouts within 30-60 minutes depending on your location in Johannesburg. For scheduled appointments, we offer same-day service where possible.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Professional Plumbing Services Johannesburg"
        description="Fast, affordable plumbing services in Johannesburg. 24/7 emergency plumber for blocked drains, burst pipes, geyser repairs & more. Call +27 82 412 0035 for same-day service."
      />
      <LocalBusinessSchema />
      <Navigation />
      <StickyCTA />

      {/* SECTION 1: HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 4000 })]}
            className="w-full h-full"
          >
            <CarouselContent className="h-full">
              <CarouselItem className="h-full">
                <img src="https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg" alt="Professional Plumbing Johannesburg" className="w-full h-full object-cover" />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img src="https://images.unsplash.com/photo-1635221798248-8a3452ad07cd" alt="Plumber Johannesburg" className="w-full h-full object-cover" />
              </CarouselItem>
              <CarouselItem className="h-full">
                <img src="https://images.unsplash.com/photo-1581166418878-11f0dde922c2" alt="Plumbing Equipment" className="w-full h-full object-cover" />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl py-16">
            <div className="inline-block mb-6">
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                24/7 Emergency Plumbing Service
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
              Plumbing Johannesburg – Blocked Pipes
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed font-semibold">
              Fast, Affordable Plumbing & Blocked Drain Specialists in Johannesburg
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6"
                onClick={() => window.location.href = 'tel:+27824120035'}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/27824120035', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>

            {/* Trust Icons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-3 rounded-lg">
                <Zap className="w-5 h-5 text-red-600" />
                <span className="text-sm font-semibold text-gray-900">Fast Response</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-3 rounded-lg">
                <TrendingUp className="w-5 h-5 text-red-600" />
                <span className="text-sm font-semibold text-gray-900">Affordable Pricing</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-3 rounded-lg">
                <Award className="w-5 h-5 text-red-600" />
                <span className="text-sm font-semibold text-gray-900">Experienced Plumbers</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-3 rounded-lg">
                <Users className="w-5 h-5 text-red-600" />
                <span className="text-sm font-semibold text-gray-900">Residential & Commercial</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: QUICK SERVICE HIGHLIGHTS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Plumbing Services in Johannesburg</h2>
            <p className="text-xl text-gray-600">Professional plumbing solutions for homes and businesses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-red-600">
                <CardContent className="p-6">
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link to={service.path}>
                    <Button variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE BLOCKED PIPES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Why Choose Blocked Pipes for Plumbing in Johannesburg?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Same-day plumbing callouts (where possible)',
                'Honest pricing and upfront quotes',
                'Professional plumbing workmanship',
                'Fast response times',
                'High pressure jetting equipment',
                'Experienced team',
                'Residential and commercial plumbing',
                'Johannesburg-wide coverage'
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICE AREAS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Plumbing Services Across Johannesburg
          </h2>
          <p className="text-xl text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            Blocked Pipes provides professional plumbing services throughout Johannesburg and surrounding areas. 
            Whether you're in Sandton, Randburg, Fourways, or anywhere else in Johannesburg, our expert plumbers 
            are ready to help with blocked drains, emergency plumbing, and all your plumbing needs.
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {serviceAreas.map((area, index) => (
                <div 
                  key={index} 
                  className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-300 hover:border-red-500 border-2 border-transparent"
                >
                  <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: POPULAR SERVICES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Our Plumbing Services in Johannesburg
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {allServices.map((service, index) => (
              <Link 
                key={index}
                to={service.path}
                className="p-4 bg-gray-50 rounded-lg text-center hover:bg-red-50 hover:border-red-600 border-2 border-transparent transition-all duration-300"
              >
                <span className="font-semibold text-gray-900">{service.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PROCESS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            How Our Plumbing Service Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: '1', title: 'Call or WhatsApp Us', desc: 'Contact us anytime on +27 82 412 0035' },
              { step: '2', title: 'We Assess the Problem', desc: 'Our plumber evaluates and provides a quote' },
              { step: '3', title: 'We Fix It Fast', desc: 'Professional repair with quality workmanship' },
              { step: '4', title: 'Clean & Professional Finish', desc: 'We leave your property clean and tidy' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: REVIEWS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Trusted Plumber in Johannesburg
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">See what our customers say about our plumbing services</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.area}, Johannesburg</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/reviews">
              <Button size="lg" variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
                Read More Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Plumbing Johannesburg – Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">Common questions about our plumbing services</p>
          
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold text-gray-900">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Need a Plumber in Johannesburg Today?
          </h2>
          <p className="text-xl mb-8">Call us now for fast, professional plumbing services</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
              onClick={() => window.location.href = 'tel:+27824120035'}>
              <Phone className="w-5 h-5 mr-2" />
              Call: +27 82 412 0035
            </Button>
            <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/27824120035', '_blank')}>
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
