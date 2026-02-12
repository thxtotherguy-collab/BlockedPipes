import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || null,
          service: formData.service || null,
          message: formData.message || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking');
      }

      toast.success('Message sent! We\'ll contact you within 15 minutes.');
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error('Failed to send message. Please try calling us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <StickyCTA />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Contact Blocked Pipes Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Get in touch for fast, professional plumbing services in Johannesburg. Available 24/7 for emergencies.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>
                
                <div className="space-y-6 mb-8">
                  <Card>
                    <CardContent className="p-6 flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
                        <a href="tel:+27824120035" className="text-red-600 font-semibold hover:underline">
                          +27 82 412 0035
                        </a>
                        <p className="text-sm text-gray-600 mt-1">Available 24/7 for emergencies</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start space-x-4">
                      <MessageCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
                        <a 
                          href="https://wa.me/27824120035" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-red-600 font-semibold hover:underline"
                        >
                          +27 82 412 0035
                        </a>
                        <p className="text-sm text-gray-600 mt-1">Quick response via WhatsApp</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start space-x-4">
                      <Mail className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                        <a href="mailto:info@blockedpipes.co.za" className="text-red-600 font-semibold hover:underline">
                          info@blockedpipes.co.za
                        </a>
                        <p className="text-sm text-gray-600 mt-1">For quotes and inquiries</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Address</h3>
                        <p className="text-gray-700">
                          47 Outspan Rd<br />
                          Morningside, Sandton<br />
                          2057, Johannesburg
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Hours</h3>
                        <p className="text-gray-700 font-semibold">24/7 Service Available</p>
                        <p className="text-sm text-gray-600 mt-1">Emergency plumbing anytime</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-red-50 border-2 border-red-600 rounded-lg p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <Phone className="w-5 h-5 text-red-600 mr-2" />
                    Emergency? Call Now!
                  </h3>
                  <p className="text-gray-700 mb-4">
                    For urgent plumbing issues, call us immediately for rapid response.
                  </p>
                  <Button 
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold"
                    onClick={() => window.location.href = 'tel:+27824120035'}
                  >
                    Call: +27 82 412 0035
                  </Button>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Send Us a Message</h2>
                <Card>
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-900">Name *</label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                          data-testid="contact-name-input"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-900">Phone *</label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Your phone number"
                          required
                          data-testid="contact-phone-input"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-900">Email</label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          data-testid="contact-email-input"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-900">Service Needed</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                          data-testid="contact-service-select"
                        >
                          <option value="">Select a service</option>
                          <option value="blocked-drains">Blocked Drains</option>
                          <option value="drain-jetting">Drain Jetting</option>
                          <option value="emergency-plumbing">Emergency Plumbing</option>
                          <option value="leak-repairs">Leak Repairs</option>
                          <option value="burst-pipes">Burst Pipes</option>
                          <option value="geyser-repairs">Geyser Repairs</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-900">Message</label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Describe your plumbing issue..."
                          className="min-h-32"
                          data-testid="contact-message-textarea"
                        />
                      </div>

                      <Button 
                        type="submit"
                        size="lg"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-6"
                        disabled={isSubmitting}
                        data-testid="contact-submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </Button>

                      <p className="text-sm text-gray-600 text-center">
                        We'll respond within 15 minutes during business hours
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Serving All Johannesburg Areas</h2>
            <p className="text-gray-600 mb-8">
              Professional plumbing services across Sandton, Randburg, Fourways, Midrand, Bryanston, Roodepoort, 
              Bedfordview, Edenvale, Kempton Park, Germiston, Alberton, Johannesburg South, and Johannesburg CBD.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
