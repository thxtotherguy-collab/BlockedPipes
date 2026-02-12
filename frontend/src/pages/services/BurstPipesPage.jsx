import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const BurstPipesPage = () => {
  const relatedServices = [
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' },
    { name: 'Tap Repairs', path: '/services/tap-repairs' }
  ];

  const faqs = [
    {
      question: 'What causes pipes to burst?',
      answer: 'Common causes include freezing temperatures, high water pressure, old corroded pipes, tree root damage, ground movement, and physical damage. Age and poor installation can also lead to burst pipes.'
    },
    {
      question: 'What should I do if a pipe bursts?',
      answer: 'Turn off the main water supply immediately, turn off electricity if water is near electrical outlets, move valuables away from water, and call us immediately at +27 82 412 0035 for emergency repair.'
    },
    {
      question: 'How quickly can you repair a burst pipe?',
      answer: 'We respond to burst pipe emergencies within 30-60 minutes in Johannesburg. Most burst pipes can be repaired within 2-4 hours depending on accessibility and severity.'
    },
    {
      question: 'Will you clean up the water damage?',
      answer: 'We focus on repairing the burst pipe to stop further damage. For water damage restoration, we can recommend professional water damage specialists.'
    },
    {
      question: 'Can burst pipes be prevented?',
      answer: 'Yes, through regular maintenance, proper insulation in cold areas, monitoring water pressure, and replacing old pipes. We offer preventative plumbing inspections.'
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
              <span className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                Emergency Response 24/7
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Burst Pipe Repair Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Fast emergency burst pipe repairs in Johannesburg. We respond immediately to burst pipe emergencies, stopping water damage and restoring your plumbing system quickly and professionally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6"
                onClick={() => window.location.href = 'tel:+27824120035'}>
                <Phone className="w-5 h-5 mr-2" />
                Emergency Call
              </Button>
              <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/27824120035', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Emergency
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Burst Pipe Services:</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Emergency burst pipe repairs',
                'Main water line burst repairs',
                'Frozen pipe burst repairs',
                'Geyser pipe burst repairs',
                'Underground pipe burst repairs',
                'Copper pipe burst repairs',
                'PVC pipe burst repairs',
                'Water supply line repairs',
                'Pipe replacement services',
                'Preventative pipe inspections'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Emergency Response Process</h2>
            <div className="space-y-6">
              {[
                { title: 'Immediate Response', desc: 'Call us and we dispatch a team immediately - 30-60 minute response time' },
                { title: 'Stop the Water', desc: 'We locate and shut off water supply to stop flooding and damage' },
                { title: 'Assess Damage', desc: 'Quick assessment of the burst pipe and provide upfront quote' },
                { title: 'Professional Repair', desc: 'Expert repair or replacement using quality materials' }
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

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Burst Pipe Repairs Across Johannesburg</h2>
            <p className="text-xl text-gray-600 mb-8">
              24/7 emergency burst pipe repair services throughout Johannesburg including Sandton, Randburg, Fourways, 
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
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Burst Pipe Repairs FAQ</h2>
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
                  "Burst pipe disaster at 11pm! Blocked Pipes came out immediately and fixed it within 2 hours. 
                  Saved us from major water damage. Cannot thank them enough!"
                </p>
                <p className="font-bold text-gray-900">Andrew Pieterse</p>
                <p className="text-gray-600">Randburg, Johannesburg</p>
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
          <h2 className="text-4xl font-bold mb-4">Burst Pipe Emergency? Call Now!</h2>
          <p className="text-xl mb-8">24/7 Emergency burst pipe repairs - Immediate response</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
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

export default BurstPipesPage;
