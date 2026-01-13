import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Shield, CreditCard, CheckCircle, Lock, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    telegram: ''
  });
  const [loading, setLoading] = useState(false);
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="card-premium max-w-md w-full mx-4">
          <CardContent className="p-8 text-center space-y-4">
            <Shield className="h-16 w-16 text-muted-foreground mx-auto" />
            <h3 className="text-2xl font-bold">No Product Selected</h3>
            <p className="text-muted-foreground">Please select a product from the shop</p>
            <Button variant="premium" onClick={() => navigate('/shop')}>
              Browse IDs
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleCheckout = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill all required fields');
      return;
    }
    
    try {
      setLoading(true);
      
      // Create order
      const orderResponse = await axios.post(`${API}/orders/create`, {
        productId: product._id,
        customerDetails: formData,
        amount: product.price
      });
      
      const { razorpayOrderId, amount } = orderResponse.data;
      
      // Initialize Razorpay
      const options = {
        key: orderResponse.data.razorpayKey, // This will come from backend
        amount: amount,
        currency: 'INR',
        name: '𝐑𝐀𝐍𝐆𝐀 𝐒𝐓𝐎𝐑𝐄',
        description: product.title,
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
            // Verify payment
            const verifyResponse = await axios.post(`${API}/orders/verify`, {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              productId: product._id
            });
            
            if (verifyResponse.data.success) {
              toast.success('Payment successful! Redirecting to Telegram...');
              // Redirect to Telegram after successful payment
              setTimeout(() => {
                window.open('https://t.me/RANGA_OP', '_blank');
                navigate('/shop');
              }, 2000);
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            toast.error('Payment verification failed. Contact support.');
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: '#EFBF04'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            toast.error('Payment cancelled');
          }
        }
      };
      
      const razorpay = new window.Razorpay(options);
      razorpay.open();
      
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to initialize payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge variant="gold" className="mb-4">
            <Lock className="h-4 w-4 mr-1" />
            Secure Checkout
          </Badge>
          <h1 className="text-3xl lg:text-5xl font-bold">
            Complete Your <span className="text-gradient-gold">Purchase</span>
          </h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Customer Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCheckout} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="telegram">Telegram Username (Optional)</Label>
                    <Input
                      id="telegram"
                      name="telegram"
                      placeholder="@yourusername"
                      value={formData.telegram}
                      onChange={handleInputChange}
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll send account details here for faster delivery
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Shield className="h-4 w-4 text-primary" />
                      <span>Secured by Razorpay - UPI, Cards, Net Banking</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Instant delivery after payment verification</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MessageCircle className="h-4 w-4 text-primary" />
                      <span>24/7 support on Telegram @RANGA_OP</span>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    variant="premium" 
                    size="lg" 
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : `Pay ₹${product.price.toLocaleString()} Now`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="card-premium sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={product.image || 'https://via.placeholder.com/400x300?text=BGMI+ID'}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=BGMI+ID';
                    }}
                  />
                </div>
                
                <div>
                  <h3 className="font-bold text-lg text-foreground">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-semibold">₹{product.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing Fee</span>
                    <span className="font-semibold text-success">₹0</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="text-2xl font-bold text-gradient-gold">
                      ₹{product.price.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <Badge variant="gold" className="w-full justify-center">
                  <Shield className="h-4 w-4 mr-1" />
                  100% Secure Payment
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}