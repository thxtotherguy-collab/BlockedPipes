import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star, Building } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const CommercialPlumbingPage = () => {
  const relatedServices = [
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Drain Jetting', path: '/services/drain-jetting' },
    { name: 'Blocked Drains', path: '/services/blocked-drains' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' }
  ];

  const faqs = [
    {
      question: 'What commercial properties do you service?',
      answer: 'We service all commercial properties including offices, retail stores, restaurants, hotels, schools, medical facilities, warehouses, and industrial buildings throughout Johannesburg.'
    },
    {
      question: 'Do you offer maintenance contracts?',
      answer: 'Yes, we offer commercial plumbing maintenance contracts with scheduled servicing to prevent issues and ensure compliance. Contact us for customized maintenance plans.'
    },
    {
      question: 'Can you work after hours?',
      answer: 'Absolutely! We understand businesses need minimal disruption. We offer after-hours and weekend services to avoid impacting your operations during business hours.'
    },
    {
      question: 'Do you handle plumbing emergencies for businesses?',
      answer: 'Yes, we provide 24/7 emergency commercial plumbing services. Call +27 68 377 3507 for immediate assistance with burst pipes, major leaks, or blocked drains.'
    },
    {
      question: 'Are you licensed for commercial work?',
      answer: 'Yes, we are fully licensed and insured for all commercial plumbing work in Johannesburg. We comply with all building codes and safety regulations.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="inline-block mb-4">
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                <Building className="w-4 h-4" />
                Commercial Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Commercial Plumbing Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional commercial plumbing services for businesses in Johannesburg. From office buildings to restaurants, we provide reliable plumbing solutions with minimal disruption to your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6"
                onClick={() => window.location.href = 'tel:+27683773507'}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/27683773507', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Commercial Plumbing Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Commercial drain clearing and jetting',
                'Toilet and bathroom maintenance',
                'Kitchen and restaurant plumbing',
                'Emergency commercial repairs',
                'Preventative maintenance programs',
                'Leak detection and repair',
                'Pipe repairs and replacement',
                'Water pressure optimization',
                'Compliance inspections',
                'New construction plumbing'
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

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Businesses Choose Blocked Pipes</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Minimal Disruption', desc: 'After-hours and weekend work to avoid disrupting your business' },
                { title: 'Fast Response', desc: '24/7 emergency service - we understand downtime costs money' },
                { title: 'Qualified Team', desc: 'Licensed commercial plumbers with extensive experience' },
                { title: 'Maintenance Plans', desc: 'Scheduled servicing to prevent costly emergencies' },
                { title: 'Transparent Pricing', desc: 'Upfront quotes and competitive commercial rates' },
                { title: 'Compliance Focused', desc: 'All work meets building codes and regulations' }
              ].map((feature, index) => (
                <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-700">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Industries We Serve</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Office Buildings',
                'Retail Stores',
                'Restaurants & Cafes',
                'Hotels & Guest Houses',
                'Schools & Universities',
                'Medical Facilities',
                'Warehouses',
                'Industrial Buildings',
                'Shopping Centers',
                'Apartment Complexes',
                'Gyms & Spas',
                'Government Buildings'
              ].map((industry, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg text-center border-2 border-gray-200">
                  <span className="font-semibold text-gray-900">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Commercial Plumbing Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Serving businesses throughout Johannesburg including Sandton CBD, Randburg, Fourways, 
              Midrand, Bryanston, Roodepoort, Johannesburg CBD, and all commercial areas.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <MapPin className="w-5 h-5 text-red-600" />
              <span>Citywide commercial service</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Commercial Plumbing FAQ</h2>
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

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white border-2 border-gray-200">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-4">
                  "Blocked Pipes handles all plumbing maintenance for our Sandton office complex. Professional, reliable, 
                  and always responsive. Excellent commercial plumbing partner!"
                </p>
                <p className="font-bold text-gray-900">David Khumalo</p>
                <p className="text-gray-600">Facilities Manager, Sandton</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedServices.map((service, index) => (
                <Link 
                  key={index}
                  to={service.path}
                  className="p-4 bg-gray-50 rounded-lg text-center hover:bg-red-50 hover:border-red-600 border-2 border-gray-200 transition-all duration-300"
                >
                  <span className="font-semibold text-gray-900">{service.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Commercial Plumbing in Johannesburg?</h2>
          <p className="text-xl mb-8">Reliable business plumbing services - Get a free quote</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
              onClick={() => window.location.href = 'tel:+27683773507'}>
              <Phone className="w-5 h-5 mr-2" />
              Call: +27 68 377 3507
            </Button>
            <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/27683773507', '_blank')}>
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

export default CommercialPlumbingPage;
