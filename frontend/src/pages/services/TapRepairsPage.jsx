import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const TapRepairsPage = () => {
  const relatedServices = [
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Kitchen Plumbing', path: '/services/kitchen-plumbing' },
    { name: 'Bathroom Plumbing', path: '/services/bathroom-plumbing' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' }
  ];

  const faqs = [
    {
      question: 'How much does tap repair cost in Johannesburg?',
      answer: 'Tap repair costs vary depending on the issue. Simple washer replacements are affordable, while cartridge or mixer tap repairs may cost more. We provide upfront quotes before starting work.'
    },
    {
      question: 'Can you fix dripping taps?',
      answer: 'Yes, we fix all types of dripping taps including kitchen taps, basin taps, bath taps, and outdoor taps. A dripping tap wastes water and increases bills - we fix it quickly.'
    },
    {
      question: 'Do you install new taps?',
      answer: 'Absolutely! We install all types of taps including kitchen mixer taps, basin taps, bath taps, shower mixers, and outdoor taps. Professional installation with proper sealing.'
    },
    {
      question: 'Why is my tap leaking from the base?',
      answer: 'Base leaks usually indicate worn O-rings or loose connections. We diagnose the exact cause and repair or replace the faulty components to stop the leak.'
    },
    {
      question: 'How long do tap repairs take?',
      answer: 'Most tap repairs take 30 minutes to 1 hour. Simple washer replacements are quick, while mixer tap repairs or installations may take longer. We work efficiently.'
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
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                Expert Tap Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Tap Repairs & Installation Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional tap repair and installation services in Johannesburg. We fix dripping taps, leaking taps, and install new kitchen and bathroom taps quickly and efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Tap Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Dripping tap repairs',
                'Leaking tap repairs',
                'Tap washer replacement',
                'Mixer tap repairs',
                'Cartridge tap repairs',
                'Kitchen tap installation',
                'Bathroom tap installation',
                'Outdoor tap repairs',
                'Tap valve replacement',
                'Emergency tap repairs'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Common Tap Problems We Fix</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'Dripping Tap', desc: 'Constant dripping wastes water and money - we replace washers and cartridges' },
                { title: 'Leaking Base', desc: 'Base leaks indicate worn seals - we fix or replace O-rings and connections' },
                { title: 'Low Water Pressure', desc: 'Blocked aerators or valve issues - we restore proper flow' },
                { title: 'Stiff or Hard to Turn', desc: 'Worn cartridges or mineral buildup - we service or replace components' }
              ].map((problem, index) => (
                <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
                  <p className="text-gray-700">{problem.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tap Repairs Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional tap repair and installation services throughout Johannesburg including Sandton, Randburg, Fourways, 
              Midrand, Bryanston, Roodepoort, and all surrounding areas.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <MapPin className="w-5 h-5 text-red-600" />
              <span>Serving all Johannesburg areas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Tap Repairs FAQ</h2>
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

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gray-50">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-4">
                  "Kitchen tap was dripping constantly. Fixed within 30 minutes. Professional service and very reasonable price. 
                  No more wasted water!"
                </p>
                <p className="font-bold text-gray-900">Linda Jacobs</p>
                <p className="text-gray-600">Midrand, Johannesburg</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Plumbing Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedServices.map((service, index) => (
                <Link 
                  key={index}
                  to={service.path}
                  className="p-4 bg-white rounded-lg text-center hover:bg-red-50 hover:border-red-600 border-2 border-gray-200 transition-all duration-300"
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
          <h2 className="text-4xl font-bold mb-4">Need Tap Repair in Johannesburg?</h2>
          <p className="text-xl mb-8">Fast, professional tap repairs - Call us today</p>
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

export default TapRepairsPage;
