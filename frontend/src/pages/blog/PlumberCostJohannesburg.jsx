import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const PlumberCostJohannesburg = () => {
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
                Pricing
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>8 min read</span>
              </div>
              <span>December 1, 2024</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              How Much Does a Plumber Cost in Johannesburg? 2024 Price Guide
            </h1>

            {/* Featured Image */}
            <img 
              src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1200&q=80"
              alt="Professional plumber at work"
              className="w-full rounded-lg mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6">
                Understanding plumbing costs in Johannesburg helps you budget appropriately and avoid overpaying. This comprehensive guide covers typical prices for common plumbing services in 2024, what affects pricing, and how to get the best value.
              </p>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8">
                <h4 className="font-bold text-gray-900 mb-2">Disclaimer</h4>
                <p className="text-gray-700 mb-0">
                  Prices listed are general estimates based on typical Johannesburg rates in 2024. Actual costs vary based on location, complexity, parts required, and time of service. Always get a written quote before work begins.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Plumber Callout Fees in Johannesburg
              </h2>
              <p className="text-gray-700 mb-4">
                Most Johannesburg plumbers charge a callout fee to cover travel time and initial assessment:
              </p>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Service Type</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Standard callout (business hours)</td>
                      <td className="border border-gray-300 px-4 py-3">R350 - R650</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">After-hours callout</td>
                      <td className="border border-gray-300 px-4 py-3">R550 - R950</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Weekend/public holiday callout</td>
                      <td className="border border-gray-300 px-4 py-3">R650 - R1,200</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Emergency callout (24/7)</td>
                      <td className="border border-gray-300 px-4 py-3">R750 - R1,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 mb-4">
                Note: Callout fees are often deducted from the final bill if you proceed with the work.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Blocked Drain Clearing Costs
              </h2>
              <p className="text-gray-700 mb-4">
                Drain clearing is one of the most common plumbing services. Prices depend on the method used and blockage severity:
              </p>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Service</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Basic drain snake (hand auger)</td>
                      <td className="border border-gray-300 px-4 py-3">R450 - R850</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Electric drain snake</td>
                      <td className="border border-gray-300 px-4 py-3">R650 - R1,200</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">High-pressure jetting</td>
                      <td className="border border-gray-300 px-4 py-3">R1,200 - R3,500</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Main sewer line clearing</td>
                      <td className="border border-gray-300 px-4 py-3">R1,800 - R5,000</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">CCTV drain inspection</td>
                      <td className="border border-gray-300 px-4 py-3">R1,500 - R3,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Burst Pipe & Leak Repair Costs
              </h2>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Service</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Minor leak repair</td>
                      <td className="border border-gray-300 px-4 py-3">R450 - R950</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Pipe section replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R850 - R2,500</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Burst pipe repair (exposed)</td>
                      <td className="border border-gray-300 px-4 py-3">R1,200 - R3,500</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Burst pipe repair (underground)</td>
                      <td className="border border-gray-300 px-4 py-3">R3,000 - R15,000+</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Leak detection service</td>
                      <td className="border border-gray-300 px-4 py-3">R1,200 - R2,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Geyser Services Pricing
              </h2>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Service</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Geyser element replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R1,200 - R2,000</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Geyser thermostat replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R850 - R1,500</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Geyser valve replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R650 - R1,200</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">New geyser installation (150L)</td>
                      <td className="border border-gray-300 px-4 py-3">R8,000 - R15,000</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">New geyser installation (200L)</td>
                      <td className="border border-gray-300 px-4 py-3">R10,000 - R18,000</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Solar geyser installation</td>
                      <td className="border border-gray-300 px-4 py-3">R25,000 - R45,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Toilet & Tap Repairs
              </h2>
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Service</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Toilet unblocking</td>
                      <td className="border border-gray-300 px-4 py-3">R450 - R950</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Toilet mechanism replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R650 - R1,200</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Toilet installation</td>
                      <td className="border border-gray-300 px-4 py-3">R1,500 - R3,500</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">Tap washer replacement</td>
                      <td className="border border-gray-300 px-4 py-3">R350 - R650</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Mixer tap repair</td>
                      <td className="border border-gray-300 px-4 py-3">R550 - R1,000</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">New tap installation</td>
                      <td className="border border-gray-300 px-4 py-3">R450 - R950 (+ tap cost)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Factors That Affect Plumbing Costs
              </h2>
              <p className="text-gray-700 mb-4">
                Several factors can increase or decrease your final bill:
              </p>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  'Time of service (emergency/after-hours costs more)',
                  'Location and accessibility of the problem',
                  'Age of your plumbing system',
                  'Parts and materials required',
                  'Complexity of the repair',
                  'Travel distance to your property',
                  'Whether walls/floors need opening',
                  'Insurance or compliance requirements'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                How to Get the Best Value
              </h2>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li><strong>Get multiple quotes:</strong> For non-emergencies, get at least 2-3 quotes</li>
                <li><strong>Ask for a breakdown:</strong> Labour, parts, and callout should be itemized</li>
                <li><strong>Check qualifications:</strong> Ensure the plumber is registered with PIRB</li>
                <li><strong>Request a warranty:</strong> Reputable plumbers guarantee their work</li>
                <li><strong>Address issues early:</strong> Small problems become expensive emergencies</li>
                <li><strong>Schedule during business hours:</strong> Avoid after-hours premiums when possible</li>
              </ul>

              <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8">
                <h4 className="font-bold text-gray-900 mb-2">Warning Signs of Overcharging</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• No written quote before starting work</li>
                  <li>• Significantly higher than average prices without explanation</li>
                  <li>• Pressure to approve unnecessary additional work</li>
                  <li>• Cash-only payments with no receipt</li>
                  <li>• Unwillingness to explain what work is needed</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Our Pricing Approach at Blocked Pipes
              </h2>
              <p className="text-gray-700 mb-4">
                At Blocked Pipes, we believe in transparent, fair pricing:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Free quotes for all work before we start</li>
                <li>No hidden fees or surprise charges</li>
                <li>Clear explanation of what work is needed and why</li>
                <li>Competitive rates for Johannesburg</li>
                <li>Guarantee on all our work</li>
              </ul>
            </div>

            {/* CTA Box */}
            <div className="bg-gray-100 rounded-lg p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need a Quote for Plumbing Work?
              </h3>
              <p className="text-gray-600 mb-6">
                Contact us for a free, no-obligation quote. We'll explain exactly what's needed and provide upfront pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold"
                  onClick={() => window.location.href = 'tel:+27683773507'}
                  data-testid="article-cta-call"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call: +27 68 377 3507
                </Button>
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold"
                  onClick={() => window.open('https://wa.me/27683773507', '_blank')}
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
                <Link to="/blog/drain-jetting-vs-snaking" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Drain Jetting vs Snaking</h4>
                  <p className="text-sm text-gray-500 mt-1">Compare drain clearing methods</p>
                </Link>
                <Link to="/blog/burst-pipe-signs" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">5 Warning Signs of a Burst Pipe</h4>
                  <p className="text-sm text-gray-500 mt-1">Know when to call for help</p>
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

export default PlumberCostJohannesburg;
