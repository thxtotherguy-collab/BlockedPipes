import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, Clock, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';
import SEO, { ServiceSchema } from '../../components/SEO';

const BlockedDrainsPage = () => {
  const relatedServices = [
    { name: 'Drain Jetting', path: '/services/drain-jetting' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Toilet Repairs', path: '/services/toilet-repairs' }
  ];

  const faqs = [
    {
      question: 'How quickly can you unblock a drain in Johannesburg?',
      answer: 'We aim to respond within 30-60 minutes for emergency blocked drain callouts in Johannesburg. Most blocked drains can be cleared within 1-2 hours depending on the severity.'
    },
    {
      question: 'What causes blocked drains?',
      answer: 'Common causes include tree roots invading pipes, grease and fat buildup, foreign objects, collapsed pipes, and sediment accumulation. Our team can diagnose the exact cause.'
    },
    {
      question: 'Do you use high pressure drain jetting?',
      answer: 'Yes, we use professional high-pressure water jetting equipment which is the most effective method for clearing stubborn blockages and cleaning drain pipes thoroughly.'
    },
    {
      question: 'How much does drain unblocking cost in Johannesburg?',
      answer: 'The cost varies depending on the location and severity of the blockage. We provide upfront quotes before starting work. Contact us for a free assessment and quote.'
    },
    {
      question: 'Do you unblock main sewer lines?',
      answer: 'Yes, we unblock all types of drains including main sewer lines, kitchen sinks, bathroom drains, toilets, and stormwater drains throughout Johannesburg.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Blocked Drain Unblocking Johannesburg"
        description="Fast, professional blocked drain clearing in Johannesburg. 24/7 emergency service. High-pressure jetting, CCTV inspections. Call +27 82 412 0035 for same-day service."
      />
      <ServiceSchema 
        serviceName="Blocked Drain Unblocking Johannesburg"
        serviceDescription="Professional blocked drain clearing services across Johannesburg. We use high-pressure water jetting to clear all types of blockages including toilets, sinks, and main sewer lines."
        serviceUrl="https://blockedpipes.co.za/services/blocked-drains"
      />
      <Navigation />
      <StickyCTA />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="inline-block mb-4">
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                24/7 Emergency Service
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Blocked Drain Unblocking Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Fast, professional blocked drain clearing services across Johannesburg. We unblock all types of drains including toilets, sinks, showers, and main sewer lines using high-pressure jetting equipment.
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

      {/* What's Included */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Blocked Drain Services Include:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Emergency blocked drain callouts',
                'Kitchen sink and basin unblocking',
                'Toilet and bathroom drain clearing',
                'Main sewer line unblocking',
                'Stormwater drain clearing',
                'High-pressure drain jetting',
                'CCTV drain inspections',
                'Root removal from pipes',
                'Grease trap cleaning',
                'Preventative drain maintenance'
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

      {/* Service Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">How We Unblock Your Drains</h2>
            <div className="space-y-6">
              {[
                { title: 'Initial Assessment', desc: 'We inspect the blocked drain to identify the cause and location of the blockage.' },
                { title: 'Quote Provided', desc: 'You receive an upfront quote before we begin any work - no hidden costs.' },
                { title: 'Professional Clearing', desc: 'We use high-pressure jetting or mechanical methods to clear the blockage completely.' },
                { title: 'Testing & Prevention', desc: 'We test the drain flow and provide advice on preventing future blockages.' }
              ].map((step, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-700">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Blocked Drain Services Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              We provide blocked drain unblocking services throughout Johannesburg including Sandton, Randburg, Fourways, 
              Midrand, Bryanston, Roodepoort, Bedfordview, Edenvale, Kempton Park, Germiston, Alberton, and all surrounding areas.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <MapPin className="w-5 h-5 text-red-600" />
              <span>Serving all Johannesburg areas</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Blocked Drains Johannesburg - FAQ</h2>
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

      {/* Testimonial */}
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
                  "Had a severely blocked drain at our Sandton office. Blocked Pipes arrived quickly and cleared it 
                  within an hour using their jetting equipment. Excellent service!"
                </p>
                <p className="font-bold text-gray-900">David Khumalo</p>
                <p className="text-gray-600">Sandton, Johannesburg</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Services */}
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

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Your Drain Unblocked in Johannesburg?</h2>
          <p className="text-xl mb-8">Call us now for fast, professional service</p>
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

export default BlockedDrainsPage;
