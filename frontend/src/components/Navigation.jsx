import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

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

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-5">
            <img 
              src="https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/zd763sny_Blocked%20Pipes%20symbol%20Logo.png" 
              alt="Blocked Pipes Logo" 
              className="h-24 w-24 object-contain"
            />
            <div className="flex flex-col">
              <h1 className="text-3xl font-black text-gray-900 leading-tight tracking-tight uppercase" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
                Blocked Pipes
              </h1>
              <p className="text-sm text-red-600 leading-tight font-bold uppercase tracking-wide mt-1">
                High-Pressure Jetting. Low-Stress Living
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-semibold transition-colors ${isActive('/') ? 'text-red-600' : 'text-gray-900 hover:text-red-600'}`}
            >
              Home
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button 
                className="font-semibold text-gray-900 hover:text-red-600 transition-colors flex items-center space-x-1"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {servicesOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl border border-gray-200 rounded-lg py-2 z-50"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/about" 
              className={`font-semibold transition-colors ${isActive('/about') ? 'text-red-600' : 'text-gray-900 hover:text-red-600'}`}
            >
              About
            </Link>
            <Link 
              to="/blog" 
              className={`font-semibold transition-colors ${isActive('/blog') ? 'text-red-600' : 'text-gray-900 hover:text-red-600'}`}
            >
              Blog
            </Link>
            <Link 
              to="/reviews" 
              className={`font-semibold transition-colors ${isActive('/reviews') ? 'text-red-600' : 'text-gray-900 hover:text-red-600'}`}
            >
              Reviews
            </Link>
            <Link 
              to="/contact" 
              className={`font-semibold transition-colors ${isActive('/contact') ? 'text-red-600' : 'text-gray-900 hover:text-red-600'}`}
            >
              Contact
            </Link>
            
            <a href="tel:+27683773507" className="flex items-center space-x-2 text-gray-900 hover:text-red-600 transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">+27 68 377 3507</span>
            </a>
            
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white font-semibold"
              onClick={() => window.location.href = 'tel:+27683773507'}
            >
              Call Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="font-semibold text-gray-900 hover:text-red-600" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              
              <div>
                <button 
                  className="font-semibold text-gray-900 hover:text-red-600 flex items-center space-x-1 w-full"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {servicesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block text-gray-700 hover:text-red-600"
                        onClick={() => setIsOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/about" className="font-semibold text-gray-900 hover:text-red-600" onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link to="/blog" className="font-semibold text-gray-900 hover:text-red-600" onClick={() => setIsOpen(false)}>
                Blog
              </Link>
              <Link to="/reviews" className="font-semibold text-gray-900 hover:text-red-600" onClick={() => setIsOpen(false)}>
                Reviews
              </Link>
              <Link to="/contact" className="font-semibold text-gray-900 hover:text-red-600" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white font-semibold w-full"
                onClick={() => window.location.href = 'tel:+27683773507'}
              >
                Call Now: +27 68 377 3507
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;
