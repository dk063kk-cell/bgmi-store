import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Shield, ShoppingCart, User, MessageCircle } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  
  const isActive = (path) => location.pathname === path;
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop IDs' },
    { path: '/about', label: 'About' },
  ];
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-gaming">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src="https://customer-assets.emergentagent.com/job_8305fec5-ad1d-4781-a540-bfea05892015/artifacts/jmcv9rer_IMG_20260113_111841_812.jpg" 
                alt="Ranga Store Logo" 
                className="h-10 w-10 rounded-lg object-contain transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gradient-gold tracking-wider">𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Trusted BGMI Store</span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors relative group ${
                  isActive(link.path) 
                    ? 'text-primary' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-gold" />
                )}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-gold transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="gap-2"
            >
              <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Support
              </a>
            </Button>
            <Button variant="premium" size="sm" asChild>
              <Link to="/shop">Browse IDs</Link>
            </Button>
          </div>
          
          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      isActive(link.path) 
                        ? 'text-primary' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <hr className="border-border" />
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  asChild
                >
                  <a href="https://t.me/RANGA_OP" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Telegram Support
                  </a>
                </Button>
                <Button variant="premium" className="w-full" asChild>
                  <Link to="/shop" onClick={() => setIsOpen(false)}>Browse IDs</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};