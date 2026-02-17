import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const CausesOfBlockedDrains = () => {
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
                Prevention
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>6 min read</span>
              </div>
              <span>December 5, 2024</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Top 7 Causes of Blocked Drains in Johannesburg Homes
            </h1>

            {/* Featured Image */}
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
              alt="Blocked drain plumbing"
              className="w-full rounded-lg mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6">
                Blocked drains are a common headache for Johannesburg homeowners. Understanding what causes these blockages can help you prevent them and avoid costly emergency plumbing calls. Here are the top 7 causes we encounter in homes across Johannesburg.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                1. Tree Root Intrusion
              </h2>
              <p className="text-gray-700 mb-4">
                This is the #1 cause of severe drain blockages in Johannesburg, especially in suburbs with mature trees like Parktown, Houghton, Saxonwold, and Hyde Park. Tree roots naturally seek out moisture and nutrients, and your drain pipes provide both.
              </p>
              <p className="text-gray-700 mb-4">
                Roots can enter through tiny cracks or joints in pipes and grow rapidly, eventually blocking the entire pipe. Signs include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Slow draining throughout the house</li>
                <li>Gurgling sounds in multiple drains</li>
                <li>Recurring blockages in the same location</li>
                <li>Sewage backup during rainy weather</li>
              </ul>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Have your drains inspected annually with CCTV, especially if you have large trees near your sewer lines.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                2. Grease and Fat Buildup
              </h2>
              <p className="text-gray-700 mb-4">
                Pouring cooking oil, butter, and fat down your kitchen sink is one of the worst things you can do for your drains. While it may be liquid when hot, fat solidifies as it cools, coating the inside of pipes and gradually reducing the diameter.
              </p>
              <p className="text-gray-700 mb-4">
                Over time, this buildup catches other debris and creates stubborn blockages that are difficult to clear. This is particularly common in households that do a lot of cooking.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Never pour oil or grease down the drain. Instead, let it cool and dispose of it in your regular garbage.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                3. Hair Accumulation
              </h2>
              <p className="text-gray-700 mb-4">
                Hair is a major culprit in bathroom drain blockages. It binds with soap scum and other debris to form stubborn clogs that progressively slow your drainage.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Install drain covers or hair catchers in showers and bathtubs. Clean these regularly and never wash hair directly down the drain.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                4. Foreign Objects and "Flushable" Products
              </h2>
              <p className="text-gray-700 mb-4">
                Many products marketed as "flushable" are anything but. These include:
              </p>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  'Wet wipes (even "flushable" ones)',
                  'Cotton buds and balls',
                  'Sanitary products',
                  'Dental floss',
                  'Nappies/diapers',
                  'Paper towels',
                  'Cat litter',
                  'Food scraps'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Only flush the three P's: pee, poo, and (toilet) paper. Everything else goes in the bin.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                5. Mineral Buildup from Hard Water
              </h2>
              <p className="text-gray-700 mb-4">
                Johannesburg's water supply contains high levels of dissolved minerals, particularly calcium and magnesium. Over time, these minerals deposit on the inside of pipes, reducing flow and providing a rough surface for other debris to catch on.
              </p>
              <p className="text-gray-700 mb-4">
                You may notice white scale buildup on taps and showerheads - the same thing is happening inside your pipes.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Regular professional drain cleaning can remove mineral buildup. Consider a water softener for severely hard water areas.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                6. Broken or Collapsed Pipes
              </h2>
              <p className="text-gray-700 mb-4">
                Older homes in Johannesburg, particularly those built before the 1980s, often have clay or cast iron pipes that deteriorate over time. Ground movement, tree roots, and age can cause pipes to crack, break, or collapse entirely.
              </p>
              <p className="text-gray-700 mb-4">
                Signs of a broken pipe include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Sewage smell in the garden</li>
                <li>Unexplained wet patches in the lawn</li>
                <li>Sinkholes forming near the sewer line</li>
                <li>Persistent slow drainage despite clearing</li>
              </ul>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> CCTV inspection can identify pipe damage before it becomes a major problem.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                7. Poor Pipe Installation or Incorrect Fall
              </h2>
              <p className="text-gray-700 mb-4">
                Drains rely on gravity to flow. If pipes weren't installed with the correct fall (slope), water and waste won't drain properly. This is often seen in DIY renovations or work done by unqualified plumbers.
              </p>
              <p className="text-gray-700 mb-4">
                Signs include water pooling in pipes, frequent blockages in the same location, and slow drainage even after clearing.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Prevention:</strong> Always use registered, qualified plumbers for plumbing installations and renovations.
              </p>

              <div className="bg-gray-100 rounded-lg p-6 my-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Prevention Checklist</h3>
                <div className="space-y-2">
                  {[
                    'Install drain strainers in all sinks and showers',
                    'Never pour grease or oil down drains',
                    'Only flush toilet paper',
                    'Run hot water after using sinks',
                    'Schedule annual professional drain cleaning',
                    'Have a CCTV inspection if you have mature trees nearby'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-gray-100 rounded-lg p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Blocked Drain in Johannesburg?
              </h3>
              <p className="text-gray-600 mb-6">
                We clear all types of blocked drains using high-pressure jetting. Available 24/7 for emergencies.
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
                <Link to="/blog/unblock-drain-johannesburg" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">How to Unblock a Drain in Johannesburg</h4>
                  <p className="text-sm text-gray-500 mt-1">DIY tips and when to call a pro</p>
                </Link>
                <Link to="/blog/drain-jetting-vs-snaking" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Drain Jetting vs Snaking</h4>
                  <p className="text-sm text-gray-500 mt-1">Which method is best for your blockage?</p>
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

export default CausesOfBlockedDrains;
