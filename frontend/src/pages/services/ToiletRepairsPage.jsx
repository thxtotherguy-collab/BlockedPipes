import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const ToiletRepairsPage = () => {
  const relatedServices = [
    { name: 'Blocked Drains', path: '/services/blocked-drains' },
    { name: 'Bathroom Plumbing', path: '/services/bathroom-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' }
  ];

  const faqs = [
    {
      question: 'How much does toilet repair cost in Johannesburg?',
      answer: 'Toilet repair costs vary depending on the issue. Simple flush mechanism repairs are affordable, while full toilet replacement costs more. We provide upfront quotes before starting work. Contact us for a free assessment.'
    },
    {
      question: 'Can you unblock a badly blocked toilet?',
      answer: 'Yes, we unblock all types of toilet blockages using specialized equipment. From simple clogs to severe blockages, we have the tools and expertise to clear your toilet quickly.'
    },
    {
      question: 'Why does my toilet keep running?',
      answer: 'A constantly running toilet is usually caused by a faulty flush valve, fill valve, or flapper. This wastes water and increases bills. We diagnose and fix the issue quickly.'
    },
    {
      question: 'Do you replace toilet cisterns?',
      answer: 'Yes, we repair and replace toilet cisterns, flush mechanisms, inlet valves, and all toilet components. We work with all toilet brands and models.'
    },
    {
      question: 'How long does a toilet repair take?',
      answer: 'Most toilet repairs take 30 minutes to 2 hours. Simple repairs like flush mechanism replacement are quick, while complete toilet replacements take longer. We work efficiently to minimize disruption.'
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
                Fast Toilet Repairs
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Toilet Repairs Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional toilet repair services in Johannesburg. We fix blocked toilets, running toilets, leaking cisterns, and install new toilets quickly and efficiently.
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Toilet Repair Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Blocked toilet clearing',
                'Running toilet repairs',
                'Leaking toilet repairs',
                'Cistern repairs and replacement',
                'Flush mechanism repairs',
                'Inlet valve replacement',
                'Toilet installation (new)',
                'Toilet seat replacement',
                'Toilet pan replacement',
                'Wax seal replacement'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Common Toilet Problems We Fix</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'Blocked Toilet', desc: 'We clear all types of blockages quickly using professional equipment' },
                { title: 'Running Toilet', desc: 'Fix constantly running toilets that waste water and increase bills' },
                { title: 'Leaking Cistern', desc: 'Repair or replace leaking cisterns and water supply connections' },
                { title: 'Weak Flush', desc: 'Restore proper flushing power by fixing or replacing flush mechanisms' }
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Toilet Repairs Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Fast toilet repair services throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Toilet Repairs FAQ</h2>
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
                  "Toilet was blocked and overflowing. They responded quickly and fixed it within 30 minutes. 
                  Clean, professional work. Very satisfied!"
                </p>
                <p className="font-bold text-gray-900">Marcus Botha</p>
                <p className="text-gray-600">Roodepoort, Johannesburg</p>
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
          <h2 className="text-4xl font-bold mb-4">Need Toilet Repair in Johannesburg?</h2>
          <p className="text-xl mb-8">Fast, professional toilet repairs - Call us today</p>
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

export default ToiletRepairsPage;
