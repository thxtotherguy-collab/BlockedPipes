import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';

const ReviewsPage = () => {
  const reviews = [
    {
      name: 'Sarah Naidoo',
      area: 'Sandton',
      rating: 5,
      date: 'November 2024',
      text: 'Blocked Pipes saved the day! Had a major blocked drain and they arrived within 30 minutes. The plumber was professional, explained everything clearly, and fixed it quickly. Fair pricing with no hidden costs. Highly recommend for anyone in Sandton needing plumbing services.'
    },
    {
      name: 'Michael van der Merwe',
      area: 'Randburg',
      rating: 5,
      date: 'November 2024',
      text: 'Best plumber in Johannesburg! We had a burst pipe emergency at 2am and they responded immediately. Fixed the problem within 2 hours and prevented major water damage. Professional, efficient, and reasonably priced. Will definitely use again.'
    },
    {
      name: 'Thandiwe Mthembu',
      area: 'Fourways',
      rating: 5,
      date: 'October 2024',
      text: 'Excellent geyser repair service. Our geyser was leaking badly and they came out the same day. Fixed it properly and gave great advice on maintenance. Very happy with the service and pricing was upfront with no surprises.'
    },
    {
      name: 'David Khumalo',
      area: 'Midrand',
      rating: 5,
      date: 'October 2024',
      text: 'Professional drain jetting service for our restaurant. They cleared years of grease buildup from our drains using high-pressure jetting. Everything flows perfectly now. Great team, great service!'
    },
    {
      name: 'Jennifer Oosthuizen',
      area: 'Bryanston',
      rating: 5,
      date: 'September 2024',
      text: 'Called them for a burst pipe emergency at 3am. They arrived in 40 minutes and fixed it completely. Professional, courteous, and saved us from major water damage. Cannot recommend enough! Thank you Blocked Pipes!'
    },
    {
      name: 'Marcus Botha',
      area: 'Roodepoort',
      rating: 5,
      date: 'September 2024',
      text: 'Fantastic service! Toilet was blocked and overflowing. They responded quickly and fixed it within 30 minutes. Clean, professional work. Pricing was transparent. Very satisfied customer!'
    },
    {
      name: 'Patricia Mkhize',
      area: 'Edenvale',
      rating: 5,
      date: 'August 2024',
      text: 'We had a mysterious leak causing our water bill to skyrocket. Blocked Pipes found it within an hour using their leak detection equipment. Fixed the same day and explained everything. Excellent professional service!'
    },
    {
      name: 'Andrew Pieterse',
      area: 'Bedfordview',
      rating: 5,
      date: 'August 2024',
      text: 'Burst pipe disaster at 11pm! Blocked Pipes came out immediately and fixed it within 2 hours. Saved us from major water damage and expense. Professional, fast, and fair pricing. Five stars!'
    },
    {
      name: 'Lindiwe Dlamini',
      area: 'Kempton Park',
      rating: 5,
      date: 'July 2024',
      text: 'Needed our main sewer line jetted. They did an excellent job with their high-pressure jetting equipment. No more blockages! Professional team and very reasonable rates. Highly recommended.'
    },
    {
      name: 'Johan Pretorius',
      area: 'Germiston',
      rating: 5,
      date: 'July 2024',
      text: 'Outstanding plumbing service! Fixed multiple leaks in our office building. Professional assessment, upfront quote, and quality repairs. The team was courteous and cleaned up perfectly. Will use again!'
    },
    {
      name: 'Nomsa Sithole',
      area: 'Sandton',
      rating: 5,
      date: 'June 2024',
      text: 'Called them for a geyser installation. Excellent work from start to finish. Professional installation, tested everything thoroughly, and explained the warranty. Very happy with the service!'
    },
    {
      name: 'Peter Williams',
      area: 'Johannesburg CBD',
      rating: 5,
      date: 'June 2024',
      text: 'Emergency plumbing service for our shop. Drain was backing up and causing issues. They responded within the hour and fixed it completely. Professional, efficient, and reasonably priced. Thank you!'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Customer Reviews - Blocked Pipes Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              See what our satisfied customers across Johannesburg say about our plumbing services
            </p>
            <div className="flex items-center justify-center space-x-2 mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-red-600 text-red-600" />
                ))}
              </div>
              <span className="text-xl font-bold text-gray-900">5.0 Average Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-red-600 text-red-600" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed italic">"{review.text}"</p>
                    <div className="border-t pt-4">
                      <p className="font-bold text-gray-900">{review.name}</p>
                      <div className="flex items-center space-x-1 text-gray-600 text-sm">
                        <MapPin className="w-3 h-3" />
                        <span>{review.area}, Johannesburg</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Leave Us a Review</h2>
            <p className="text-xl text-gray-600 mb-8">
              Had a great experience with Blocked Pipes? We'd love to hear from you! 
              Your feedback helps us improve and helps others find reliable plumbing services in Johannesburg.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-6"
                onClick={() => window.location.href = 'tel:+27824120035'}
              >
                Call: +27 82 412 0035
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold text-lg px-8 py-6"
                onClick={() => window.open('https://wa.me/27824120035', '_blank')}
              >
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Plumbing Services in Johannesburg?</h2>
          <p className="text-xl mb-8">Join our hundreds of satisfied customers - Call us today!</p>
          <Button 
            size="lg"
            className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
            onClick={() => window.location.href = 'tel:+27824120035'}
          >
            Get Started: +27 82 412 0035
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ReviewsPage;
