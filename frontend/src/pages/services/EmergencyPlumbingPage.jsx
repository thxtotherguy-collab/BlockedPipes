import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star, Clock } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const EmergencyPlumbingPage = () => {
  const relatedServices = [
    { name: 'Burst Pipes', path: '/services/burst-pipes' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' },
    { name: 'Blocked Drains', path: '/services/blocked-drains' }
  ];

  const faqs = [
    {
      question: 'Do you offer 24/7 emergency plumbing in Johannesburg?',
      answer: 'Yes! We provide 24/7 emergency plumbing services across all Johannesburg areas. Call +27 82 412 0035 anytime, day or night, for urgent plumbing assistance.'
    },
    {
      question: 'How quickly can you respond to an emergency?',
      answer: 'We aim to respond within 30-60 minutes for emergency callouts in Johannesburg, depending on your location and traffic conditions. Our team is ready to help 24/7.'
    },
    {
      question: 'What qualifies as a plumbing emergency?',
      answer: 'Burst pipes, major leaks, sewage backups, no water supply, geyser bursts, severe blocked drains causing flooding, and gas leaks are all plumbing emergencies requiring immediate attention.'
    },
    {
      question: 'Do you charge extra for emergency callouts?',
      answer: 'We provide transparent upfront quotes. While emergency callouts may have different rates, we always inform you of costs before starting work. No hidden fees.'
    },
    {
      question: 'Can you fix the problem immediately?',
      answer: 'In most cases, yes. Our emergency vehicles carry a wide range of parts and equipment, allowing us to complete repairs on the first visit.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-red-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="inline-block mb-4">
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider animate-pulse">
                24/7 EMERGENCY SERVICE
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Emergency Plumbing Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              24/7 emergency plumbing services in Johannesburg. Burst pipes, major leaks, geyser bursts, and urgent plumbing repairs attended to immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6 animate-pulse"
                onClick={() => window.location.href = 'tel:+27824120035'}>
                <Phone className="w-5 h-5 mr-2" />
                Emergency Call Now
              </Button>
              <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/27824120035', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Emergency
              </Button>
            </div>
            <div className="mt-6 flex items-center space-x-2 text-gray-700">
              <Clock className="w-5 h-5 text-red-600" />
              <span className="font-bold">Response Time: 30-60 minutes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Emergency Plumbing Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Burst pipe repairs',
                'Major leak repairs',
                'Geyser burst repairs',
                'No water supply issues',
                'Sewage backup and overflow',
                'Severe blocked drains',
                'Water main repairs',
                'Toilet overflow repairs',
                'Emergency valve repairs',
                'Gas leak detection and repair'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Us for Emergency Plumbing?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: '24/7 Availability', desc: 'We never close - call us anytime' },
                { title: 'Fast Response', desc: '30-60 minute response time' },
                { title: 'Fully Equipped', desc: 'Emergency vehicles stocked with parts' },
                { title: 'Experienced Team', desc: 'Skilled emergency plumbers' },
                { title: 'Upfront Pricing', desc: 'No hidden emergency fees' },
                { title: 'Quality Repairs', desc: 'Permanent solutions, not band-aids' }
              ].map((item, index) => (
                <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Emergency Plumbing Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              24/7 emergency plumbing services throughout Johannesburg including Sandton, Randburg, Fourways, 
              Midrand, Bryanston, Roodepoort, Bedfordview, and all surrounding areas.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <MapPin className="w-5 h-5 text-red-600" />
              <span>Rapid response across all Johannesburg areas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Emergency Plumbing FAQ</h2>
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
                  "Burst pipe emergency at 3am. Blocked Pipes arrived in 40 minutes and fixed it completely. 
                  Professional, fast, and saved us from major water damage. Thank you!"
                </p>
                <p className="font-bold text-gray-900">Jennifer Oosthuizen</p>
                <p className="text-gray-600">Bryanston, Johannesburg</p>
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
          <h2 className="text-4xl font-bold mb-4">Plumbing Emergency? Call Now!</h2>
          <p className="text-xl mb-8">24/7 Emergency Service - We're here to help anytime</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6 animate-pulse"
              onClick={() => window.location.href = 'tel:+27824120035'}>
              <Phone className="w-5 h-5 mr-2" />
              Emergency: +27 82 412 0035
            </Button>
            <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/27824120035', '_blank')}>
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Emergency
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmergencyPlumbingPage;
