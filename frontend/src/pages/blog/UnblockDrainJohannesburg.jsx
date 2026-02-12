import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';
import SEO, { ArticleSchema, BreadcrumbSchema } from '../../components/SEO';

const UnblockDrainJohannesburg = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="How to Unblock a Drain in Johannesburg"
        description="Learn effective DIY methods to clear minor drain blockages and when to call a professional plumber in Johannesburg. Expert tips from local plumbing specialists."
        type="article"
        article={{ publishedTime: '2024-12-10', section: 'DIY Tips' }}
      />
      <ArticleSchema 
        title="How to Unblock a Drain in Johannesburg: DIY Tips & When to Call a Professional"
        description="Learn effective DIY methods to clear minor drain blockages and when to call a professional plumber in Johannesburg."
        datePublished="2024-12-10"
        image="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&q=80"
        url="https://blockedpipes.co.za/blog/unblock-drain-johannesburg"
      />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://blockedpipes.co.za' },
        { name: 'Blog', url: 'https://blockedpipes.co.za/blog' },
        { name: 'How to Unblock a Drain', url: 'https://blockedpipes.co.za/blog/unblock-drain-johannesburg' }
      ]} />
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
                DIY Tips
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>7 min read</span>
              </div>
              <span>December 10, 2024</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              How to Unblock a Drain in Johannesburg: DIY Tips & When to Call a Professional
            </h1>

            {/* Featured Image */}
            <img 
              src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&q=80"
              alt="Drain cleaning in Johannesburg"
              className="w-full rounded-lg mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6">
                A blocked drain is one of the most common plumbing issues Johannesburg homeowners face. Whether it's a slow-draining sink or a completely clogged toilet, knowing how to handle the situation can save you time, money, and stress.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Quick DIY Methods to Try First
              </h2>
              <p className="text-gray-700 mb-4">
                Before calling a plumber, there are several safe methods you can try to clear minor blockages:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                1. Boiling Water Method
              </h3>
              <p className="text-gray-700 mb-4">
                The simplest solution for grease or soap buildup. Boil a full kettle of water and pour it directly down the drain in 2-3 stages, waiting a few seconds between each pour. This works particularly well for kitchen sinks in Johannesburg homes where cooking oil often accumulates.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                2. Baking Soda and Vinegar
              </h3>
              <p className="text-gray-700 mb-4">
                A natural, chemical-free solution that's safe for most pipes:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Pour ½ cup of baking soda down the drain</li>
                <li>Follow with ½ cup of white vinegar</li>
                <li>Cover the drain and wait 15-30 minutes</li>
                <li>Flush with hot water</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                3. Plunger Technique
              </h3>
              <p className="text-gray-700 mb-4">
                A plunger creates pressure that can dislodge blockages. Ensure there's enough water in the sink or toilet to cover the plunger cup, then pump vigorously 15-20 times. This is especially effective for toilet blockages.
              </p>

              <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8">
                <h4 className="font-bold text-gray-900 mb-2">⚠️ Warning</h4>
                <p className="text-gray-700">
                  Never use chemical drain cleaners repeatedly. They can damage your pipes over time and are particularly harmful to older plumbing systems common in many Johannesburg suburbs.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                When to Call a Professional Plumber
              </h2>
              <p className="text-gray-700 mb-4">
                While DIY methods work for minor clogs, certain situations require professional intervention:
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  'Multiple drains are blocked simultaneously',
                  'Water is backing up into other fixtures',
                  'You notice a foul sewage smell',
                  'The blockage keeps returning',
                  'You hear gurgling sounds in pipes',
                  'Water drains extremely slowly despite attempts'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Professional Drain Clearing Methods
              </h2>
              <p className="text-gray-700 mb-4">
                At Blocked Pipes, we use advanced equipment to clear even the most stubborn blockages:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                High-Pressure Drain Jetting
              </h3>
              <p className="text-gray-700 mb-4">
                Our high-pressure water jetting equipment blasts through blockages at pressures up to 4000 PSI. This method is particularly effective for:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Tree root intrusion (common in older Johannesburg suburbs like Parktown and Houghton)</li>
                <li>Heavy grease and fat buildup</li>
                <li>Scale and mineral deposits from Johannesburg's hard water</li>
                <li>Main sewer line blockages</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                CCTV Drain Inspection
              </h3>
              <p className="text-gray-700 mb-4">
                For persistent or recurring blockages, we use CCTV cameras to inspect your pipes and identify the exact cause and location of the problem. This prevents unnecessary digging and ensures we fix the issue correctly the first time.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Preventing Future Blockages
              </h2>
              <p className="text-gray-700 mb-4">
                Prevention is always better than cure. Here are tips to keep your drains flowing freely:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Use drain strainers to catch hair and debris</li>
                <li>Never pour cooking oil or grease down drains</li>
                <li>Run hot water after each use</li>
                <li>Schedule annual drain maintenance</li>
                <li>Be mindful of what goes down the toilet - only flush the 3 P's: pee, poo, and paper</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Service Areas in Johannesburg
              </h2>
              <p className="text-gray-700 mb-4">
                Blocked Pipes provides drain unblocking services across Johannesburg, including Sandton, Randburg, Fourways, Midrand, Bryanston, Roodepoort, Bedfordview, Edenvale, and all surrounding areas. Our response time is typically 30-60 minutes for emergencies.
              </p>
            </div>

            {/* CTA Box */}
            <div className="bg-gray-100 rounded-lg p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Your Drain Unblocked in Johannesburg?
              </h3>
              <p className="text-gray-600 mb-6">
                Available 24/7 for emergency callouts. Fast response, upfront pricing.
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
                  <h4 className="font-semibold text-gray-900">Top 7 Causes of Blocked Drains in Johannesburg</h4>
                  <p className="text-sm text-gray-500 mt-1">Learn what causes most blockages</p>
                </Link>
                <Link to="/blog/drain-jetting-vs-snaking" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Drain Jetting vs Snaking</h4>
                  <p className="text-sm text-gray-500 mt-1">Compare drain clearing methods</p>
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

export default UnblockDrainJohannesburg;
