import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const DrainJettingPage = () => {
  const relatedServices = [
    { name: 'Blocked Drains', path: '/services/blocked-drains' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Commercial Plumbing', path: '/services/commercial-plumbing' }
  ];

  const faqs = [
    {
      question: 'What is high pressure drain jetting?',
      answer: 'High pressure drain jetting uses powerful water jets (up to 4000 PSI) to clear blockages and clean pipe walls. It\'s the most effective method for clearing stubborn blockages, grease buildup, and tree roots from drain pipes.'
    },
    {
      question: 'Is drain jetting better than drain snaking?',
      answer: 'Yes, drain jetting is more effective as it clears the entire pipe diameter and removes buildup from pipe walls, while snaking only creates a hole through the blockage. Jetting provides longer-lasting results.'
    },
    {
      question: 'Will drain jetting damage my pipes?',
      answer: 'No, when performed by professionals, drain jetting is safe for all pipe types. We adjust pressure levels based on pipe material and condition to ensure safe, effective cleaning.'
    },
    {
      question: 'How much does drain jetting cost in Johannesburg?',
      answer: 'Costs vary depending on the location and severity of the blockage. We provide upfront quotes before starting work. Contact us for a free assessment and competitive pricing.'
    },
    {
      question: 'How often should drains be jetted?',
      answer: 'For preventative maintenance, we recommend drain jetting every 18-24 months for residential properties and more frequently for commercial properties with heavy usage.'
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
                Professional Equipment
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              High Pressure Drain Jetting Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional high-pressure water jetting services for thorough drain cleaning in Johannesburg. We use advanced jetting equipment to clear stubborn blockages and clean drain pipes completely.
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Drain Jetting Services Include:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'High-pressure water jetting (up to 4000 PSI)',
                'Complete drain pipe cleaning',
                'Grease and fat removal',
                'Tree root cutting and removal',
                'Scale and buildup removal',
                'Main sewer line jetting',
                'Stormwater drain jetting',
                'Commercial drain jetting',
                'Preventative maintenance jetting',
                'Pre-sale drain cleaning'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Benefits of Drain Jetting</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'More Effective', desc: 'Clears entire pipe diameter, not just a hole through the blockage' },
                { title: 'Longer Lasting', desc: 'Removes buildup from pipe walls for lasting results' },
                { title: 'Environmentally Safe', desc: 'Uses only water - no harsh chemicals required' },
                { title: 'Versatile', desc: 'Works on all pipe materials and sizes' }
              ].map((benefit, index) => (
                <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-700">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Drain Jetting Services Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional high-pressure drain jetting throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Drain Jetting Johannesburg - FAQ</h2>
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
                  "The drain jetting service was fantastic. They cleared years of buildup from our restaurant drains. 
                  Everything flows perfectly now. Highly professional team!"
                </p>
                <p className="font-bold text-gray-900">Marcus Botha</p>
                <p className="text-gray-600">Fourways, Johannesburg</p>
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
          <h2 className="text-4xl font-bold mb-4">Need Drain Jetting in Johannesburg?</h2>
          <p className="text-xl mb-8">Professional high-pressure jetting services - Contact us today</p>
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

export default DrainJettingPage;
