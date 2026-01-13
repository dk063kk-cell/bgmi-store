import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Award, Users, MessageCircle, CheckCircle, Zap, Lock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'Every account is verified and guaranteed safe. We protect your purchase with secure payment and data encryption.'
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: 'Premium BGMI accounts with verified ranks, skins, and stats. What you see is what you get.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: '2500+ happy gamers trust us. We are committed to providing the best service and support 24/7.'
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Instant account details after payment. No waiting, no delays. Start playing within minutes.'
    }
  ];
  
  const reasons = [
    'Verified & Safe BGMI Accounts',
    '100% Secure Razorpay Payments',
    'Instant Delivery After Payment',
    '24/7 Telegram Support',
    '2500+ Satisfied Customers',
    'Best Prices in India',
    'Genuine Accounts Only',
    'No Ban Guarantee'
  ];
  
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-4">
          <Badge variant="gold" className="mb-4">
            <Shield className="h-4 w-4 mr-1" />
            About Us
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold">
            India's Most <span className="text-gradient-gold">Trusted</span>
            <br />BGMI ID Store
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄 is the most reliable marketplace for premium BGMI gaming accounts. 
            We provide verified IDs with secure payment and instant delivery.
          </p>
        </div>
        
        {/* Logo Display */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-[80px] animate-pulse-gold" />
            <img 
              src="https://customer-assets.emergentagent.com/job_8305fec5-ad1d-4781-a540-bfea05892015/artifacts/jmcv9rer_IMG_20260113_111841_812.jpg"
              alt="Ranga Store Shield"
              className="relative w-64 h-64 object-contain glow-gold-lg"
            />
          </div>
        </div>
        
        {/* Our Story */}
        <div className="max-w-4xl mx-auto mb-20">
          <Card className="card-premium">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-3xl font-bold text-center">
                Our <span className="text-gradient-gold">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄 was founded by passionate BGMI gamers who understood the need for a trustworthy 
                  platform to buy premium gaming accounts. We started with a simple mission: provide genuine, 
                  verified BGMI IDs with complete transparency and security.
                </p>
                <p>
                  Today, we've grown into India's most trusted BGMI ID marketplace, serving over 2500+ happy 
                  customers. Every account we sell is thoroughly verified, and every transaction is protected 
                  by Razorpay's secure payment gateway.
                </p>
                <p>
                  We believe in building trust through quality service. That's why we offer 24/7 support on 
                  Telegram, instant delivery, and a no-ban guarantee on all our accounts. Your gaming success 
                  is our priority!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              What We <span className="text-gradient-gold">Stand For</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="card-premium border-animated hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-6 space-y-4 text-center">
                    <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center glow-gold mx-auto">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Why Choose Us */}
        <div className="mb-20">
          <Card className="card-premium">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">
                  Why Choose <span className="text-gradient-gold">𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄?</span>
                </h2>
                <p className="text-muted-foreground">Here's what makes us the best choice for BGMI accounts</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {reasons.map((reason, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-card/50 hover:bg-card transition-colors">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{reason}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <Card className="card-premium text-center">
            <CardContent className="p-8">
              <div className="text-5xl font-bold text-gradient-gold mb-2">2500+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </CardContent>
          </Card>
          <Card className="card-premium text-center">
            <CardContent className="p-8">
              <div className="text-5xl font-bold text-gradient-gold mb-2">3200+</div>
              <div className="text-muted-foreground">IDs Delivered</div>
            </CardContent>
          </Card>
          <Card className="card-premium text-center">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-2 text-5xl font-bold text-gradient-gold mb-2">
                4.9 <Star className="h-10 w-10 fill-primary text-primary" />
              </div>
              <div className="text-muted-foreground">Customer Rating</div>
            </CardContent>
          </Card>
        </div>
        
        {/* CTA */}
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">
            Ready to Get Your <span className="text-gradient-gold">Premium BGMI ID?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="premium" size="xl" asChild>
              <Link to="/shop">
                Browse Premium IDs
              </Link>
            </Button>
            <Button variant="gaming" size="xl" asChild>
              <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Contact Us on Telegram
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}