import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Phone, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const DrainJettingVsSnaking = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      {/* Article Header */}
      <article className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link to="/blog" className="hover:text-red-600 flex items-center gap-1">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded font-medium">
                Service Info
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
              <span>December 3, 2024</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Drain Jetting vs Drain Snaking: Which Method is Best?
            </h1>

            {/* Featured Image */}
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80"
              alt="Drain jetting equipment"
              className="w-full rounded-lg mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6">
                When your drain is blocked, a professional plumber typically has two main options: drain jetting (high-pressure water) or drain snaking (mechanical cleaning). Understanding the difference can help you know what to expect and why your plumber recommends a particular method.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                What is Drain Snaking?
              </h2>
              <p className="text-gray-700 mb-4">
                Drain snaking uses a flexible metal cable (also called an auger or snake) that's inserted into the drain. The cable has a coiled tip that breaks through blockages or hooks onto debris so it can be pulled out.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Pros of Drain Snaking
              </h3>
              <div className="space-y-2 mb-6">
                {[
                  'Effective for simple blockages near the drain opening',
                  'Lower cost for minor clogs',
                  'Good for retrieving lost items',
                  'Safe for older, fragile pipes',
                  'Quick solution for hair and soap clogs'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Cons of Drain Snaking
              </h3>
              <div className="space-y-2 mb-6">
                {[
                  'Only creates a hole through the blockage, doesn\'t clean the pipe',
                  'May not remove grease buildup on pipe walls',
                  'Less effective for tree root intrusion',
                  'Limited reach in long drain runs',
                  'Blockages often return quickly'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                What is Drain Jetting?
              </h2>
              <p className="text-gray-700 mb-4">
                High-pressure drain jetting uses specialized equipment to blast water through pipes at pressures ranging from 1,500 to 4,000+ PSI. The water scours the entire interior of the pipe, removing all buildup and debris.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Pros of Drain Jetting
              </h3>
              <div className="space-y-2 mb-6">
                {[
                  'Completely cleans the pipe, not just the blockage',
                  'Removes grease, scale, and mineral buildup',
                  'Cuts through tree roots',
                  'Can clear entire drain system in one session',
                  'Long-lasting results - blockages stay gone longer',
                  'Environmentally friendly - uses only water'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Cons of Drain Jetting
              </h3>
              <div className="space-y-2 mb-6">
                {[
                  'Higher initial cost than snaking',
                  'Not suitable for severely damaged or fragile pipes',
                  'Requires professional equipment and expertise',
                  'May need CCTV inspection first to assess pipe condition'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Comparison Table */}
              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Side-by-Side Comparison
              </h2>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Factor</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Drain Snaking</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Drain Jetting</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 font-medium">Cost</td>
                      <td className="border border-gray-300 px-4 py-3">Lower</td>
                      <td className="border border-gray-300 px-4 py-3">Higher</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-medium">Effectiveness</td>
                      <td className="border border-gray-300 px-4 py-3">Clears blockage only</td>
                      <td className="border border-gray-300 px-4 py-3">Cleans entire pipe</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 font-medium">Tree Roots</td>
                      <td className="border border-gray-300 px-4 py-3">Limited effect</td>
                      <td className="border border-gray-300 px-4 py-3">Excellent</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-medium">Grease/Fat</td>
                      <td className="border border-gray-300 px-4 py-3">Poor</td>
                      <td className="border border-gray-300 px-4 py-3">Excellent</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 font-medium">Long-term Results</td>
                      <td className="border border-gray-300 px-4 py-3">Blockage may return</td>
                      <td className="border border-gray-300 px-4 py-3">Long-lasting</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-medium">Old/Fragile Pipes</td>
                      <td className="border border-gray-300 px-4 py-3">Safe</td>
                      <td className="border border-gray-300 px-4 py-3">May damage</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                When to Use Each Method
              </h2>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Use Drain Snaking For:
              </h3>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Simple blockages close to the drain</li>
                <li>Hair clogs in bathroom drains</li>
                <li>Retrieving dropped items</li>
                <li>Very old or damaged pipes</li>
                <li>Quick, budget-friendly clearing</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Use Drain Jetting For:
              </h3>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Tree root intrusion</li>
                <li>Recurring blockages</li>
                <li>Grease and fat buildup</li>
                <li>Main sewer line cleaning</li>
                <li>Preventative maintenance</li>
                <li>Commercial drain cleaning</li>
              </ul>

              <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8">
                <h4 className="font-bold text-gray-900 mb-2">Our Recommendation</h4>
                <p className="text-gray-700">
                  At Blocked Pipes, we recommend high-pressure drain jetting for most blockages in Johannesburg homes. While it costs more initially, it provides better value by thoroughly cleaning pipes and preventing the blockage from returning quickly. We reserve snaking for minor clogs and older pipe systems that can't handle high pressure.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Our Drain Jetting Service in Johannesburg
              </h2>
              <p className="text-gray-700 mb-4">
                Blocked Pipes uses professional-grade jetting equipment capable of pressures up to 4,000 PSI. Our service includes:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Initial CCTV inspection to assess pipe condition</li>
                <li>High-pressure jetting to clear blockage and clean pipes</li>
                <li>Post-cleaning inspection to confirm results</li>
                <li>Advice on preventing future blockages</li>
              </ul>
              <p className="text-gray-700 mb-4">
                We service all areas of Johannesburg including Sandton, Randburg, Fourways, Midrand, and surrounding suburbs.
              </p>
            </div>

            {/* CTA Box */}
            <div className="bg-gray-100 rounded-lg p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Your Drains Cleared in Johannesburg?
              </h3>
              <p className="text-gray-600 mb-6">
                We'll recommend the best method for your specific situation. Free quotes, no obligation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold"
                  onClick={() => window.location.href = 'tel:+27824120035'}
                  data-testid="article-cta-call"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call: +27 82 412 0035
                </Button>
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold"
                  onClick={() => window.open('https://wa.me/27824120035', '_blank')}
                  data-testid="article-cta-whatsapp"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </Button>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Link to="/blog/causes-of-blocked-drains-johannesburg" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Top 7 Causes of Blocked Drains</h4>
                  <p className="text-sm text-gray-500 mt-1">What's blocking your drains?</p>
                </Link>
                <Link to="/blog/plumber-cost-johannesburg" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Plumber Costs in Johannesburg 2024</h4>
                  <p className="text-sm text-gray-500 mt-1">Know what to expect</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default DrainJettingVsSnaking;
