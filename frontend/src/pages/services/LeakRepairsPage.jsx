import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const LeakRepairsPage = () => {
  const relatedServices = [
    { name: 'Burst Pipes', path: '/services/burst-pipes' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Tap Repairs', path: '/services/tap-repairs' },
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' }
  ];

  const faqs = [
    {
      question: 'How do I know if I have a water leak?',
      answer: 'Signs include unexplained high water bills, damp patches on walls or ceilings, running water sounds when taps are off, low water pressure, and musty smells. We offer professional leak detection services.'
    },
    {
      question: 'Can you find hidden leaks?',
      answer: 'Yes, we use advanced leak detection equipment including acoustic sensors and thermal imaging to locate hidden leaks behind walls, under floors, and underground without causing damage.'
    },
    {
      question: 'How quickly should a leak be repaired?',
      answer: 'Leaks should be repaired as soon as possible to prevent water damage, mold growth, and high water bills. We offer same-day repairs for urgent leaks in Johannesburg.'
    },
    {
      question: 'Do you repair slab leaks?',
      answer: 'Yes, we repair all types of leaks including slab leaks (under concrete floors), pipe leaks, toilet leaks, geyser leaks, and tap leaks throughout Johannesburg.'
    },
    {
      question: 'Will you repair the damage caused by the leak?',
      answer: 'We focus on plumbing repairs. For structural damage, we can recommend trusted contractors. Our priority is fixing the leak to prevent further damage.'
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
                Professional Leak Detection
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Leak Detection & Repair Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Expert leak detection and repair services in Johannesburg. We find and fix hidden leaks quickly using advanced detection equipment to prevent water damage and save on water bills.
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Leak Detection & Repair Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Advanced leak detection equipment',
                'Hidden leak location services',
                'Pipe leak repairs',
                'Slab leak detection and repair',
                'Toilet leak repairs',
                'Tap and faucet leak repairs',
                'Geyser leak repairs',
                'Underground pipe leak detection',
                'Wall and ceiling leak repairs',
                'Water meter leak testing'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Leaks Need Immediate Attention</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'Prevent Water Damage', desc: 'Stop structural damage to your property before it worsens' },
                { title: 'Save Money', desc: 'Reduce water bills - even small leaks waste thousands of liters' },
                { title: 'Avoid Mold', desc: 'Prevent mold and mildew growth that affects health' },
                { title: 'Protect Property Value', desc: 'Water damage reduces property value significantly' }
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leak Repairs Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional leak detection and repair services throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Leak Detection Johannesburg - FAQ</h2>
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
                  "We had a mysterious leak causing our water bill to skyrocket. Blocked Pipes found it within an hour 
                  using their detection equipment. Fixed the same day. Excellent service!"
                </p>
                <p className="font-bold text-gray-900">Patricia Mkhize</p>
                <p className="text-gray-600">Edenvale, Johannesburg</p>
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
          <h2 className="text-4xl font-bold mb-4">Suspect a Leak in Johannesburg?</h2>
          <p className="text-xl mb-8">Professional leak detection and repair - Call us today</p>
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

export default LeakRepairsPage;
