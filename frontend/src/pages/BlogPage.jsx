import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';
import SEO from '../components/SEO';

const BlogPage = () => {
  const blogPosts = [
    {
      slug: 'unblock-drain-johannesburg',
      title: 'How to Unblock a Drain in Johannesburg: DIY Tips & When to Call a Professional',
      excerpt: 'Learn effective methods to clear minor blockages yourself and when it\'s time to call a professional plumber in Johannesburg. Expert advice from local plumbing specialists.',
      date: 'December 10, 2024',
      readTime: '7 min read',
      category: 'DIY Tips',
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80'
    },
    {
      slug: 'burst-pipe-signs',
      title: '5 Warning Signs of a Burst Pipe and What to Do',
      excerpt: 'Don\'t ignore these critical warning signs that indicate a burst pipe. Quick action can prevent major water damage and expensive repairs to your Johannesburg property.',
      date: 'December 8, 2024',
      readTime: '5 min read',
      category: 'Emergency Tips',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80'
    },
    {
      slug: 'causes-of-blocked-drains-johannesburg',
      title: 'Top 7 Causes of Blocked Drains in Johannesburg Homes',
      excerpt: 'Discover the most common reasons drains get blocked in Johannesburg homes and learn how to prevent costly plumbing emergencies with these expert tips.',
      date: 'December 5, 2024',
      readTime: '6 min read',
      category: 'Prevention',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
    },
    {
      slug: 'drain-jetting-vs-snaking',
      title: 'Drain Jetting vs Drain Snaking: Which Method is Best?',
      excerpt: 'Compare the two most popular drain clearing methods. Learn when high-pressure jetting is the better choice and when traditional snaking works best.',
      date: 'December 3, 2024',
      readTime: '5 min read',
      category: 'Service Info',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80'
    },
    {
      slug: 'plumber-cost-johannesburg',
      title: 'How Much Does a Plumber Cost in Johannesburg? 2024 Price Guide',
      excerpt: 'Get a clear understanding of plumbing costs in Johannesburg. From emergency callouts to blocked drain clearing - know what to expect before you hire.',
      date: 'December 1, 2024',
      readTime: '8 min read',
      category: 'Pricing',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Plumbing Tips & Advice"
        description="Expert plumbing guides, DIY tips, and industry insights from Johannesburg's trusted plumbing specialists. Learn how to prevent blocked drains and when to call a professional."
      />
      <Navigation />
      <StickyCTA />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Plumbing Tips & Advice Johannesburg
            </h1>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Expert plumbing guides, maintenance tips, and industry insights from Johannesburg's trusted plumbing specialists. Stay informed and prevent costly repairs.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-gray-200" data-testid={`blog-card-${post.slug}`}>
                <Link to={`/blog/${post.slug}`}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-red-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Need a Plumber in Johannesburg?</h2>
          <p className="text-xl mb-8">Don't wait - call us now for fast, professional service</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold text-lg px-8 py-6"
              onClick={() => window.location.href = 'tel:+27824120035'}
              data-testid="blog-cta-call"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call: +27 82 412 0035
            </Button>
            <Button size="lg" variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-0 font-bold text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/27824120035', '_blank')}
              data-testid="blog-cta-whatsapp"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
