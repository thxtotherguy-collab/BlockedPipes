import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const BathroomPlumbingPage = () => {
  const relatedServices = [
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' },
    { name: 'Toilet Repairs', path: '/services/toilet-repairs' },
    { name: 'Tap Repairs', path: '/services/tap-repairs' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' }
  ];

  const faqs = [
    {
      question: 'What bathroom plumbing services do you offer?',
      answer: 'We offer complete bathroom plumbing including toilet repairs, basin installation, bath installation, shower installation, tap repairs, drain clearing, and full bathroom renovations.'
    },
    {
      question: 'Can you renovate a complete bathroom?',
      answer: 'Yes, we handle full bathroom renovations including removing old fixtures, installing new plumbing, fitting new toilets, basins, baths, showers, and taps. Professional end-to-end service.'
    },
    {
      question: 'Do you fix shower problems?',
      answer: 'Absolutely! We fix all shower issues including low pressure, leaking shower heads, mixer valve problems, blocked drains, and install new shower systems.'
    },
    {
      question: 'How long does bathroom plumbing work take?',
      answer: 'Small repairs like tap or toilet fixes take 1-2 hours. Full bathroom renovations take 3-7 days depending on complexity. We provide realistic timelines upfront.'
    },
    {
      question: 'Do you provide quotes for bathroom work?',
      answer: 'Yes, we provide free quotes for all bathroom plumbing work. We assess the job, explain options, and give transparent pricing before starting.'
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
                Complete Bathroom Solutions
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Bathroom Plumbing Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional bathroom plumbing services in Johannesburg. From toilet and tap repairs to complete bathroom renovations, we handle all your bathroom plumbing needs.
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Bathroom Plumbing Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Toilet installation and repairs',
                'Basin installation and repairs',
                'Bath installation and repairs',
                'Shower installation and repairs',
                'Tap and mixer installation',
                'Bathroom drain clearing',
                'Bathroom leak repairs',
                'Geyser installation (bathrooms)',
                'Full bathroom renovations',
                'Bathroom maintenance'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Us for Bathroom Plumbing?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Expert Installation', desc: 'Professional fitting of all bathroom fixtures with proper sealing' },
                { title: 'Quality Materials', desc: 'We use quality fixtures and fittings for lasting results' },
                { title: 'Clean Workmanship', desc: 'Tidy work site and thorough cleanup after completion' },
                { title: 'Warranty Included', desc: 'All our bathroom plumbing work comes with warranty' },
                { title: 'Fast Service', desc: 'Efficient work to minimize disruption to your home' },
                { title: 'Free Quotes', desc: 'Transparent pricing with detailed quotes before starting' }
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
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Bathroom Plumbing Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional bathroom plumbing services throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Bathroom Plumbing FAQ</h2>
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
                  "Complete bathroom renovation done professionally. New toilet, basin, shower, and taps all installed perfectly. 
                  Clean work and great results!"
                </p>
                <p className="font-bold text-gray-900">Carol Ndlovu</p>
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
          <h2 className="text-4xl font-bold mb-4">Need Bathroom Plumbing in Johannesburg?</h2>
          <p className="text-xl mb-8">Professional bathroom plumbing services - Get a free quote</p>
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

export default BathroomPlumbingPage;
