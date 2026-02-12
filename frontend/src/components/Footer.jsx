import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const services = [
    { name: 'Blocked Drains', path: '/services/blocked-drains' },
    { name: 'Drain Jetting', path: '/services/drain-jetting' },
    { name: 'Emergency Plumbing', path: '/services/emergency-plumbing' },
    { name: 'Leak Repairs', path: '/services/leak-repairs' },
    { name: 'Burst Pipes', path: '/services/burst-pipes' },
    { name: 'Toilet Repairs', path: '/services/toilet-repairs' },
    { name: 'Geyser Repairs', path: '/services/geyser-repairs' },
    { name: 'Tap Repairs', path: '/services/tap-repairs' },
    { name: 'Bathroom Plumbing', path: '/services/bathroom-plumbing' },
    { name: 'Kitchen Plumbing', path: '/services/kitchen-plumbing' },
    { name: 'Commercial Plumbing', path: '/services/commercial-plumbing' }
  ];

  const serviceAreas = [
    'Sandton', 'Randburg', 'Fourways', 'Midrand', 'Bryanston', 'Roodepoort',
    'Bedfordview', 'Edenvale', 'Kempton Park', 'Germiston', 'Alberton',
    'Johannesburg South', 'Johannesburg CBD'
  ];

  return (
    <footer className="bg-white text-gray-900 py-12 border-t-2 border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/zd763sny_Blocked%20Pipes%20symbol%20Logo.png" 
                alt="Blocked Pipes Logo" 
                className="h-16 w-16 object-contain"
              />
              <div>
                <h3 className="text-2xl font-black text-gray-900 uppercase" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
                  Blocked Pipes
                </h3>
                <p className="text-xs text-red-600 font-bold uppercase tracking-wide">
                  Plumbing Johannesburg
                </p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              Professional plumbing and drainage solutions across Johannesburg. Available 24/7 for emergencies.
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-red-600" />
                <a href="tel:+27824120035" className="hover:text-red-600">+27 82 412 0035</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-red-600" />
                <a href="mailto:info@blockedpipes.co.za" className="hover:text-red-600">info@blockedpipes.co.za</a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-red-600 mt-1" />
                <span>47 Outspan Rd, Morningside, Sandton, 2057</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-red-600" />
                <span>24/7 Emergency Service</span>
              </div>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-900">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.path}>
                  <Link to={service.path} className="text-gray-600 hover:text-red-600 transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-900">More Services</h4>
            <ul className="space-y-2 text-sm">
              {services.slice(6).map((service) => (
                <li key={service.path}>
                  <Link to={service.path} className="text-gray-600 hover:text-red-600 transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-900">Service Areas</h4>
            <p className="text-sm text-gray-600 mb-3">Plumbing services across Johannesburg:</p>
            <ul className="space-y-1 text-sm text-gray-600">
              {serviceAreas.map((area) => (
                <li key={area}>• {area}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-600">
              &copy; 2024 Blocked Pipes. All rights reserved. | Professional Plumbing Services Johannesburg
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/about" className="text-gray-600 hover:text-red-600">About Us</Link>
              <Link to="/contact" className="text-gray-600 hover:text-red-600">Contact</Link>
              <Link to="/reviews" className="text-gray-600 hover:text-red-600">Reviews</Link>
              <Link to="/blog" className="text-gray-600 hover:text-red-600">Blog</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
