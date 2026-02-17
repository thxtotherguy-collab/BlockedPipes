import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, MapPin, Star, Award, Users, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              About Blocked Pipes Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Your trusted plumbing specialists in Johannesburg. Professional, reliable, and affordable plumbing services available 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p className="text-lg leading-relaxed">
                Blocked Pipes has been serving the Johannesburg community with professional plumbing services for years. 
                We started with a simple mission: to provide honest, reliable, and affordable plumbing solutions to 
                residents and businesses across Johannesburg.
              </p>
              <p className="text-lg leading-relaxed">
                What sets us apart is our commitment to customer satisfaction. We understand that plumbing emergencies 
                can be stressful, which is why we offer 24/7 emergency services with rapid response times. Our team of 
                experienced plumbers is equipped with the latest tools and technology to handle any plumbing challenge.
              </p>
              <p className="text-lg leading-relaxed">
                From blocked drains to burst pipes, geyser repairs to complete bathroom renovations, we've built our 
                reputation on quality workmanship and transparent pricing. Every job, big or small, receives the same 
                level of professional attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose Blocked Pipes?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Award className="w-12 h-12" />,
                  title: 'Professional Excellence',
                  desc: 'Licensed plumbers with years of experience. We maintain the highest standards of workmanship.'
                },
                {
                  icon: <Users className="w-12 h-12" />,
                  title: 'Customer Focused',
                  desc: 'Your satisfaction is our priority. We listen, advise, and deliver solutions that work for you.'
                },
                {
                  icon: <Shield className="w-12 h-12" />,
                  title: 'Reliable & Trustworthy',
                  desc: 'Transparent pricing, honest service, and guaranteed workmanship. No hidden costs.'
                },
                {
                  icon: <CheckCircle className="w-12 h-12" />,
                  title: '24/7 Availability',
                  desc: 'Plumbing emergencies don\'t wait. Neither do we. Call us anytime, day or night.'
                },
                {
                  icon: <CheckCircle className="w-12 h-12" />,
                  title: 'Advanced Equipment',
                  desc: 'Latest plumbing technology including high-pressure jetting and leak detection equipment.'
                },
                {
                  icon: <CheckCircle className="w-12 h-12" />,
                  title: 'Johannesburg Experts',
                  desc: 'Deep knowledge of Johannesburg plumbing systems and local requirements.'
                }
              ].map((feature, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-red-600 mb-4 flex justify-center">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-700">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Serving All Johannesburg Areas</h2>
            <p className="text-xl text-gray-600 text-center mb-8">
              We proudly serve residential and commercial clients across Johannesburg and surrounding suburbs:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Sandton', 'Randburg', 'Fourways', 'Midrand', 'Bryanston', 'Roodepoort',
                'Bedfordview', 'Edenvale', 'Kempton Park', 'Germiston', 'Alberton',
                'Johannesburg South', 'Johannesburg CBD'
              ].map((area, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span className="text-gray-800">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'Integrity', desc: 'We do what we say we\'ll do. Honest assessments, fair pricing, and transparent communication.' },
                { title: 'Quality', desc: 'Every job is done right the first time. We use quality materials and proven techniques.' },
                { title: 'Reliability', desc: 'When you call, we answer. When we commit, we deliver. Count on us to be there.' },
                { title: 'Professionalism', desc: 'Respectful, clean, and efficient. We treat your property with care and respect.' }
              ].map((value, index) => (
                <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl mb-8">Experience professional plumbing services in Johannesburg</p>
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
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-bold text-lg px-8 py-6">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
