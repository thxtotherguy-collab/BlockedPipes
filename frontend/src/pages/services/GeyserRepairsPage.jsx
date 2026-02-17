import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const GeyserRepairsPage = () => {
  const relatedServices = [
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Burst Pipes', path: '/services/burst-pipes' },
    { name: 'Bathroom Plumbing', path: '/services/bathroom-plumbing' }
  ];

  const faqs = [
    {
      question: 'How long does a geyser repair take?',
      answer: 'Most geyser repairs take 1-3 hours depending on the issue. Simple thermostat replacements or element changes are usually completed within 1-2 hours. Complex repairs may take longer.'
    },
    {
      question: 'Should I repair or replace my geyser?',
      answer: 'If your geyser is under 8 years old and the repair cost is less than 50% of replacement cost, repair is usually worthwhile. For older geysers or major issues, replacement may be more cost-effective. We provide honest advice.'
    },
    {
      question: 'What causes geysers to burst?',
      answer: 'Common causes include faulty pressure valves, thermostat failures causing overheating, corrosion, high water pressure, and lack of maintenance. Regular servicing prevents most geyser bursts.'
    },
    {
      question: 'Do you offer emergency geyser repairs?',
      answer: 'Yes! We provide 24/7 emergency geyser repair services across Johannesburg. Call +27 68 377 3507 for immediate assistance with burst or leaking geysers.'
    },
    {
      question: 'How much does geyser repair cost in Johannesburg?',
      answer: 'Costs vary depending on the issue. Element replacement typically costs less than full geyser replacement. We provide upfront quotes before starting work. Contact us for a free assessment.'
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
                Expert Geyser Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Geyser Repairs & Installation Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Professional geyser repair and installation services in Johannesburg. We fix leaking geysers, replace faulty elements and thermostats, and install new geysers quickly and professionally.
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Geyser Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Geyser leak repairs',
                'Burst geyser emergency repairs',
                'Element replacement',
                'Thermostat replacement',
                'Pressure valve repairs',
                'Geyser installation (new)',
                'Geyser replacement services',
                'Drip tray installation',
                'Geyser servicing and maintenance',
                'Solar geyser repairs'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Common Geyser Problems We Fix</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'No Hot Water', desc: 'Usually caused by faulty elements or thermostats - we diagnose and fix quickly' },
                { title: 'Leaking Geyser', desc: 'From dripping valves to tank leaks - we repair or replace as needed' },
                { title: 'Water Not Hot Enough', desc: 'Thermostat issues or sediment buildup - we restore proper temperature' },
                { title: 'Strange Noises', desc: 'Rumbling or popping sounds indicate sediment buildup - we flush and service' }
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Geyser Services Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional geyser repairs and installations throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Geyser Repairs Johannesburg - FAQ</h2>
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
                  "Our geyser was leaking badly. Blocked Pipes came out the same day, replaced the element and fixed the leak. 
                  Professional service and fair pricing. Very happy!"
                </p>
                <p className="font-bold text-gray-900">Thandiwe Mthembu</p>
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
          <h2 className="text-4xl font-bold mb-4">Need Geyser Repair in Johannesburg?</h2>
          <p className="text-xl mb-8">Professional geyser services - Call us today</p>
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

export default GeyserRepairsPage;
