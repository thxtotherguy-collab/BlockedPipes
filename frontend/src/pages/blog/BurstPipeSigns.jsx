import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Phone, MessageCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import StickyCTA from '../../components/StickyCTA';

const BurstPipeSigns = () => {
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
                Emergency Tips
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
              <span>December 8, 2024</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              5 Warning Signs of a Burst Pipe and What to Do
            </h1>

            {/* Featured Image */}
            <img 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80"
              alt="Burst pipe water damage"
              className="w-full rounded-lg mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6">
                A burst pipe can cause thousands of rands in water damage within hours. Knowing the warning signs can help you act quickly and minimize damage to your Johannesburg property.
              </p>

              <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  <h4 className="font-bold text-gray-900 m-0">Emergency?</h4>
                </div>
                <p className="text-gray-700 mb-0">
                  If you have water flooding your property, turn off your main water supply immediately and call us at <a href="tel:+27824120035" className="text-red-600 font-bold">+27 82 412 0035</a>. We're available 24/7 for burst pipe emergencies in Johannesburg.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Sign #1: Unexplained Increase in Water Bill
              </h2>
              <p className="text-gray-700 mb-4">
                If your water bill has suddenly increased without any change in usage, it could indicate a hidden leak or burst pipe. Even a small crack in a pipe can waste thousands of litres of water per month. In Johannesburg, where water costs continue to rise, monitoring your bill is essential.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>What to do:</strong> Compare your current bill to previous months. If you notice a significant increase (more than 20%), schedule a leak detection inspection.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Sign #2: Low or Fluctuating Water Pressure
              </h2>
              <p className="text-gray-700 mb-4">
                When a pipe bursts or develops a significant leak, water escapes before reaching your taps. This results in noticeably lower water pressure throughout your home. If only one area is affected, the leak is likely localized.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>What to do:</strong> Test multiple taps throughout your home. If pressure is consistently low or fluctuates without explanation, call a plumber immediately.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Sign #3: Wet Spots, Stains, or Mold Growth
              </h2>
              <p className="text-gray-700 mb-4">
                Water stains on ceilings, walls, or floors are telltale signs of a hidden leak. In Johannesburg's climate, these wet areas can quickly develop mold and mildew, creating health hazards. Look for:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Discolored patches on walls or ceilings</li>
                <li>Bubbling or peeling paint</li>
                <li>Warped flooring</li>
                <li>Musty odors</li>
                <li>Visible mold growth</li>
              </ul>
              <p className="text-gray-700 mb-4">
                <strong>What to do:</strong> Don't ignore these signs. Even small stains can indicate a larger problem behind walls.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Sign #4: Unusual Sounds in Your Plumbing
              </h2>
              <p className="text-gray-700 mb-4">
                Listen for these sounds that may indicate a burst or leaking pipe:
              </p>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  'Hissing sounds behind walls',
                  'Dripping when no taps are on',
                  'Banging or clanking in pipes',
                  'Running water sounds with taps off',
                  'Gurgling in drains',
                  'Whistling from pipes'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                <strong>What to do:</strong> Walk through your home at night when it's quiet and listen carefully. Any unexplained water sounds warrant investigation.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Sign #5: Discolored or Smelly Water
              </h2>
              <p className="text-gray-700 mb-4">
                If your water appears rusty, brown, or has an unusual smell, it could indicate a corroded pipe that's about to burst. This is particularly common in older Johannesburg homes with galvanized steel pipes.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>What to do:</strong> Stop using the discolored water immediately and call a plumber. This could be a health hazard and indicates pipe damage.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                What to Do If You Have a Burst Pipe
              </h2>
              <p className="text-gray-700 mb-4">
                Take these immediate steps to minimize damage:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-3 text-gray-700">
                <li><strong>Turn off the main water supply</strong> - Usually located at your water meter or where the main line enters your property</li>
                <li><strong>Turn off your geyser</strong> - Prevent damage to your geyser by switching it off at the DB board</li>
                <li><strong>Open taps to drain remaining water</strong> - This reduces pressure and minimizes flooding</li>
                <li><strong>Turn off electricity</strong> if water is near electrical points</li>
                <li><strong>Document the damage</strong> with photos for insurance purposes</li>
                <li><strong>Call an emergency plumber immediately</strong></li>
              </ol>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                Common Causes of Burst Pipes in Johannesburg
              </h2>
              <p className="text-gray-700 mb-4">
                Understanding why pipes burst can help you prevent future incidents:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li><strong>Age and corrosion:</strong> Older pipes in suburbs like Parktown, Melville, and Norwood are prone to deterioration</li>
                <li><strong>High water pressure:</strong> Johannesburg's municipal water pressure can strain pipes</li>
                <li><strong>Tree root intrusion:</strong> Common in suburbs with mature gardens</li>
                <li><strong>Ground movement:</strong> Settlement and expansion can stress underground pipes</li>
                <li><strong>Poor installation:</strong> Substandard work eventually fails</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">
                24/7 Emergency Burst Pipe Repairs in Johannesburg
              </h2>
              <p className="text-gray-700 mb-4">
                Blocked Pipes provides emergency burst pipe repairs across Johannesburg. We typically arrive within 30-60 minutes and carry the equipment needed to fix most burst pipes on the first visit.
              </p>
            </div>

            {/* CTA Box */}
            <div className="bg-red-600 rounded-lg p-8 mt-12 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Emergency Burst Pipe? We're Here 24/7
              </h3>
              <p className="mb-6 text-red-100">
                Don't wait - water damage gets worse every minute. Call now for immediate assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold"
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
                <Link to="/blog/unblock-drain-johannesburg" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">How to Unblock a Drain in Johannesburg</h4>
                  <p className="text-sm text-gray-500 mt-1">DIY tips and when to call a pro</p>
                </Link>
                <Link to="/blog/plumber-cost-johannesburg" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-gray-900">Plumber Costs in Johannesburg 2024</h4>
                  <p className="text-sm text-gray-500 mt-1">What to expect for emergency repairs</p>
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

export default BurstPipeSigns;
