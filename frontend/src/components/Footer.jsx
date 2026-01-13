import { Link } from 'react-router-dom';
import { Shield, MessageCircle, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-primary/20 bg-card mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_8305fec5-ad1d-4781-a540-bfea05892015/artifacts/jmcv9rer_IMG_20260113_111841_812.jpg" 
                alt="Ranga Store Logo" 
                className="h-12 w-12 rounded-lg object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-gradient-gold">𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄</h3>
                <p className="text-xs text-muted-foreground">Most Trusted BGMI ID Store</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for premium BGMI gaming accounts. Fast delivery, secure transactions, 24/7 support.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="h-1 w-8 bg-gradient-gold rounded" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">Shop IDs</Link></li>
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">Admin</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="h-1 w-8 bg-gradient-gold rounded" />
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Telegram: @RANGA_OP
                </a>
              </li>
              <li className="text-sm text-muted-foreground">24/7 Customer Support</li>
              <li className="text-sm text-muted-foreground">Fast Response Time</li>
              <li className="text-sm text-muted-foreground">Secure Payments</li>
            </ul>
          </div>
          
          {/* Payment & Trust */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="h-1 w-8 bg-gradient-gold rounded" />
              We Accept
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Razorpay Secured
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>✓ UPI Payments</p>
                <p>✓ Credit/Debit Cards</p>
                <p>✓ Net Banking</p>
                <p>✓ 100% Secure Checkout</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} 𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄. All rights reserved. Most Trusted BGMI ID Store in India.
            </p>
            <Button variant="premium" size="sm" asChild>
              <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Join Telegram
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};