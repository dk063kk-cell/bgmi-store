import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, Lock, MessageCircle, Star, CheckCircle, TrendingUp, Users, Award } from 'lucide-react';

export default function HomePage() {
  const [stats, setStats] = useState({
    customers: 2500,
    deliveries: 3200,
    rating: 4.9
  });
  
  const features = [
    {
      icon: Shield,
      title: 'Verified Accounts',
      description: 'All accounts are verified and safe to use. 100% genuine BGMI IDs.'
    },
    {
      icon: Zap,
      title: 'Instant Delivery',
      description: 'Get your account details within minutes after successful payment.'
    },
    {
      icon: Lock,
      title: 'Secure Payment',
      description: 'Razorpay secured checkout. UPI, Cards, Net Banking supported.'
    },
    {
      icon: MessageCircle,
      title: '24/7 Support',
      description: 'Always here to help. Contact us on Telegram @RANGA_OP anytime.'
    }
  ];
  
  const testimonials = [
    {
      name: 'Rahul K.',
      rating: 5,
      text: 'Best BGMI ID store! Got my Conqueror account in 5 minutes. Highly trusted!',
      verified: true
    },
    {
      name: 'Arjun S.',
      rating: 5,
      text: 'Smooth process, instant delivery. The account was exactly as described. Will buy again!',
      verified: true
    },
    {
      name: 'Vikram M.',
      rating: 5,
      text: 'Most trusted seller! Got my Ace account safely. Support team is very helpful.',
      verified: true
    }
  ];
  
  const howItWorks = [
    { step: 1, title: 'Browse IDs', description: 'Choose from premium BGMI accounts' },
    { step: 2, title: 'Secure Checkout', description: 'Pay safely via Razorpay' },
    { step: 3, title: 'Get Details', description: 'Receive account info instantly' },
    { step: 4, title: 'Start Playing', description: 'Login and dominate BGMI!' }
  ];
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="container relative mx-auto px-4 lg:px-8 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Hero Content */}
            <div className="flex-1 text-center lg:text-left space-y-8">
              <Badge variant="gold" className="inline-flex gap-2 text-sm px-4 py-2">
                <Shield className="h-4 w-4" />
                India's Most Trusted BGMI Store
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight">
                <span className="text-gradient-gold text-shadow-gold">
                  MOST TRUSTED
                </span>
                <br />
                <span className="text-foreground">
                  BGMI ID STORE
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
                Get premium BGMI accounts instantly. Verified IDs, secure payment, 24/7 support. Join 2500+ happy gamers!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="premium" size="xl" asChild className="group">
                  <Link to="/shop">
                    Browse Premium IDs
                    <Zap className="h-5 w-5 ml-2 group-hover:animate-pulse" />
                  </Link>
                </Button>
                <Button variant="gaming" size="xl" asChild>
                  <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" />
                    Telegram Support
                  </a>
                </Button>
              </div>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-8">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-primary">{stats.customers}+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-primary">{stats.deliveries}+</div>
                  <div className="text-sm text-muted-foreground">IDs Delivered</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-primary">{stats.rating}/5</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1 justify-center lg:justify-start">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    Rating
                  </div>
                </div>
              </div>
            </div>
            
            {/* Hero Image/Logo */}
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-[80px] animate-pulse-gold" />
                <img 
                  src="https://customer-assets.emergentagent.com/job_8305fec5-ad1d-4781-a540-bfea05892015/artifacts/jmcv9rer_IMG_20260113_111841_812.jpg"
                  alt="Ranga Store Shield"
                  className="relative w-full max-w-md h-auto object-contain animate-float glow-gold-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">Why Choose Us</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              <span className="text-gradient-gold">Trusted by Thousands</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide the most reliable and secure BGMI ID buying experience in India
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="card-premium border-animated hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center glow-gold">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">Simple Process</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              How It <span className="text-gradient-gold">Works</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-full bg-gradient-gold flex items-center justify-center text-2xl font-bold text-primary-foreground glow-gold-lg">
                      {item.step}
                    </div>
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-gold" style={{ width: 'calc(100% + 2rem)' }} />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">Customer Reviews</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              What <span className="text-gradient-gold">Gamers Say</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-premium border-animated">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    {testimonial.verified && (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="container relative mx-auto px-4 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Ready to <span className="text-gradient-gold">Dominate BGMI?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied gamers. Get your premium BGMI account today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="premium" size="xl" asChild>
              <Link to="/shop">
                Shop Premium IDs Now
                <TrendingUp className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button variant="gaming" size="xl" asChild>
              <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Contact on Telegram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}