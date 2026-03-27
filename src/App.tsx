import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Menu, X, Check, 
  Phone, Mail, MapPin, ShoppingCart, 
  Plus, Minus, Trash2, Droplets, Sun, Wind, 
  Thermometer, Cpu, Leaf, Heart, Brain, 
  Sparkles, Zap, Shield
} from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';

gsap.registerPlugin(ScrollTrigger);

// Leaf Decoration Component
function LeafDecoration({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute pointer-events-none opacity-20 ${className}`} style={style}>
      <img src="/leaves_decor.png" alt="" className="w-full h-full object-contain" />
    </div>
  );
}

// Floating Leaf Component
function FloatingLeaf({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  return (
    <div 
      className={`absolute pointer-events-none opacity-15 ${className}`}
      style={{
        animation: `float 6s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <Leaf className="w-12 h-12 text-[#4B9B7F]" />
    </div>
  );
}

// Cart Drawer Component
function CartDrawer() {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 bg-gray-50 p-4 rounded-xl">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <p className="text-[#4B9B7F] font-bold">₹{item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
                      >
                        <Plus size={14} />
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => alert('Proceeding to checkout...')}
              className="w-full btn-primary py-4"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[#F5F7F5]/95 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
      }`}>
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <Leaf className="w-6 h-6 text-[#4B9B7F]" />
            GreenSpace
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('tiers')} className="text-sm font-medium hover:text-[#4B9B7F] transition-colors">Tiers</button>
            <button onClick={() => scrollToSection('science')} className="text-sm font-medium hover:text-[#4B9B7F] transition-colors">Science</button>
            <button onClick={() => scrollToSection('shop')} className="text-sm font-medium hover:text-[#4B9B7F] transition-colors">Shop</button>
            <button onClick={() => scrollToSection('designs')} className="text-sm font-medium hover:text-[#4B9B7F] transition-colors">Designs</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-[#4B9B7F] transition-colors">Contact</button>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-white/50 rounded-full transition-colors"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#4B9B7F] text-white text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-30 bg-[#F5F7F5] transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          <button onClick={() => scrollToSection('tiers')} className="text-2xl font-semibold">Tiers</button>
          <button onClick={() => scrollToSection('science')} className="text-2xl font-semibold">Science</button>
          <button onClick={() => scrollToSection('shop')} className="text-2xl font-semibold">Shop</button>
          <button onClick={() => scrollToSection('designs')} className="text-2xl font-semibold">Designs</button>
          <button onClick={() => scrollToSection('contact')} className="text-2xl font-semibold">Contact</button>
        </div>
      </div>
      <CartDrawer />
    </>
  );
}

// Hero Section
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content.children,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-[#F5F7F5] overflow-hidden pt-24 pb-16">
      {/* Decorative Leaves */}
      <FloatingLeaf delay={0} className="top-32 left-10" />
      <FloatingLeaf delay={1} className="top-48 right-20" />
      <FloatingLeaf delay={2} className="bottom-40 left-1/4" />
      <FloatingLeaf delay={1.5} className="top-1/3 right-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4B9B7F]/10 rounded-full">
              <Sparkles className="w-4 h-4 text-[#4B9B7F]" />
              <span className="text-sm font-medium text-[#4B9B7F]">Pune's #1 Vertical Farming</span>
            </div>
            
            <h1 className="text-[clamp(40px,6vw,72px)] font-bold leading-[1.05] tracking-tight">
              Grow Your Own
              <span className="block text-[#4B9B7F]">Fresh Future</span>
            </h1>
            
            <p className="text-lg text-[#6B7A6B] max-w-lg leading-relaxed">
              Transform any corner of your home into a thriving vertical garden. 
              From basic setups to AI-powered luxury systems — we make urban farming effortless.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('tiers')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Explore Tiers
              </button>
              <button 
                onClick={() => document.getElementById('science')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 border-2 border-[#111811] rounded-xl font-medium hover:bg-[#111811] hover:text-white transition-all"
              >
                Learn More
              </button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-[#4B9B7F]">95%</div>
                <div className="text-sm text-[#6B7A6B]">Less Water</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#4B9B7F]">3x</div>
                <div className="text-sm text-[#6B7A6B]">Faster Growth</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#4B9B7F]">0</div>
                <div className="text-sm text-[#6B7A6B]">Pesticides</div>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
              <img 
                src="/hero_corner_garden.jpg" 
                alt="Vertical garden" 
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#4B9B7F]/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[#4B9B7F]" />
                </div>
                <div>
                  <div className="font-semibold">Better Health</div>
                  <div className="text-sm text-[#6B7A6B]">Fresh greens daily</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Tiered Setup Section
function TiersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();

  const tiers = [
    {
      id: 'tier-basic',
      name: 'Sprout Starter',
      subtitle: 'Basic',
      price: 8500,
      image: '/basic_tier.jpg',
      description: 'Perfect for beginners. 3-tier compact system for essential herbs.',
      features: ['3-Tier Setup', 'Drip Tray Included', '3 Seed Packets', 'Basic Guide'],
      color: 'bg-emerald-100',
      badgeColor: 'bg-emerald-500'
    },
    {
      id: 'tier-medium',
      name: 'Garden Pro',
      subtitle: 'Medium',
      price: 18500,
      image: '/medium_tier.jpg',
      description: '5-tier modular system with LED lighting for serious growers.',
      features: ['5-Tier Setup', 'LED Grow Lights', 'Auto-Water System', '10 Seed Packets', 'Nutrient Kit'],
      color: 'bg-[#4B9B7F]/10',
      badgeColor: 'bg-[#4B9B7F]',
      popular: true
    },
    {
      id: 'tier-luxury',
      name: 'Eden Elite',
      subtitle: 'Luxury',
      price: 45000,
      image: '/luxury_tier.jpg',
      description: 'Premium copper & wood design with full automation and AI monitoring.',
      features: ['Full Wall System', 'AI Monitoring', 'Climate Control', 'Premium Materials', 'Lifetime Support'],
      color: 'bg-amber-100',
      badgeColor: 'bg-amber-600'
    }
  ];

  return (
    <section ref={sectionRef} id="tiers" className="relative py-24 bg-[#F5F7F5]">
      <LeafDecoration className="w-64 h-64 -top-20 -right-20" />
      <FloatingLeaf delay={0.5} className="top-20 left-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-mono mb-4 block">Choose Your Setup</span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-4">Three Tiers, Endless Greens</h2>
          <p className="text-[#6B7A6B]">From starter kits to luxury systems — find the perfect vertical garden for your space and lifestyle.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div key={tier.id} className={`relative rounded-3xl overflow-hidden ${tier.color} p-6 flex flex-col`}>
              {tier.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#111811] text-white text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className="relative h-64 mb-6 rounded-2xl overflow-hidden">
                <img src={tier.image} alt={tier.name} className="w-full h-full object-cover" />
                <div className={`absolute top-4 left-4 px-3 py-1 ${tier.badgeColor} text-white text-xs font-bold rounded-full`}>
                  {tier.subtitle}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-[#6B7A6B] text-sm mb-4">{tier.description}</p>
              
              <div className="text-3xl font-bold mb-4">₹{tier.price.toLocaleString()}</div>
              
              <ul className="space-y-2 mb-6 flex-1">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-[#4B9B7F]" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => addToCart({
                  id: tier.id,
                  name: tier.name,
                  price: tier.price,
                  image: tier.image,
                  category: 'Tiers'
                })}
                className="w-full py-3 bg-[#111811] text-white rounded-xl font-medium hover:bg-[#4B9B7F] transition-colors"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Science Section
function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const benefits = [
    {
      icon: Droplets,
      title: '95% Less Water',
      description: 'Our recirculating hydroponic systems use only 5% of the water traditional farming requires.'
    },
    {
      icon: Zap,
      title: '3x Faster Growth',
      description: 'Controlled environment with optimal nutrients means plants grow 3 times faster than soil.'
    },
    {
      icon: Shield,
      title: 'Zero Pesticides',
      description: 'Indoor growing eliminates pests completely. No chemicals needed, ever.'
    },
    {
      icon: Sun,
      title: 'Full Spectrum LED',
      description: 'Custom light recipes mimic perfect sunlight conditions for each plant type.'
    }
  ];

  return (
    <section ref={sectionRef} id="science" className="relative py-24 bg-[#0E2B1E] text-white overflow-hidden">
      <FloatingLeaf delay={0} className="top-20 right-20" />
      <FloatingLeaf delay={1} className="bottom-20 left-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="label-mono text-[#4B9B7F] mb-4 block">The Science</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Why Vertical Farming?
            </h2>
            
            <div className="space-y-6 text-white/80">
              <p className="leading-relaxed">
                Traditional agriculture uses 70% of the world's freshwater and requires vast land areas. 
                Vertical farming revolutionizes this by growing plants in stacked layers, using hydroponics 
                to deliver nutrients directly to roots.
              </p>
              <p className="leading-relaxed">
                Our systems monitor pH levels, nutrient concentration, temperature, and humidity 24/7. 
                The result? Plants that grow faster, healthier, and with zero environmental impact from 
                pesticides or excessive water use.
              </p>
              <p className="leading-relaxed">
                Plus, with our automated pump systems and temperature control, your garden practically 
                maintains itself. Just add water weekly and watch your greens thrive.
              </p>
            </div>
            
            <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <Cpu className="w-5 h-5 text-[#4B9B7F]" />
                <span className="font-semibold">Future: AI Integration</span>
              </div>
              <p className="text-sm text-white/70">
                Coming soon: AI-powered plant monitoring that detects nutrient deficiencies, 
                predicts harvest times, and optimizes growing conditions automatically.
              </p>
            </div>
          </div>
          
          {/* Right Grid */}
          <div className="grid grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <benefit.icon className="w-10 h-10 text-[#4B9B7F] mb-4" />
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-white/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Fresh Produce Banner */}
        <div className="mt-20 relative rounded-3xl overflow-hidden">
          <img src="/fresh_produce.jpg" alt="Fresh produce" className="w-full h-80 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E2B1E]/90 to-transparent flex items-center">
            <div className="p-12 max-w-lg">
              <h3 className="text-3xl font-bold mb-4">Harvest Fresh, Eat Fresh</h3>
              <p className="text-white/80 mb-6">
                From your wall to your plate in seconds. No transportation, no storage — 
                just pure, nutrient-rich greens at their peak freshness.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#4B9B7F]" />
                  <span className="text-sm">More Nutrients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#4B9B7F]" />
                  <span className="text-sm">Better Taste</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Health Benefits Section
function HealthSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const plants = [
    { name: 'Basil', benefit: 'Anti-inflammatory, stress relief', icon: '🌿' },
    { name: 'Mint', benefit: 'Digestion, mental clarity', icon: '🍃' },
    { name: 'Spinach', benefit: 'Iron, vitamins A & K', icon: '🥬' },
    { name: 'Lettuce', benefit: 'Hydration, fiber', icon: '🥗' },
    { name: 'Coriander', benefit: 'Detox, digestion', icon: '🌱' },
    { name: 'Tomatoes', benefit: 'Lycopene, antioxidants', icon: '🍅' },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 bg-[#F5F7F5] overflow-hidden">
      <LeafDecoration className="w-96 h-96 -bottom-48 -left-48" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img src="/mental_health.jpg" alt="Mental wellness" className="w-full h-[500px] object-cover" />
          </div>
          
          {/* Right Content */}
          <div>
            <span className="label-mono mb-4 block">Wellness</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Green Space,<br />Clear Mind
            </h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#4B9B7F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-[#4B9B7F]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Mental Health Boost</h3>
                  <p className="text-[#6B7A6B] text-sm">
                    Studies show that seeing greenery indoors reduces stress by 37% and improves 
                    focus and creativity. Your personal greenspace sanctuary.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#4B9B7F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-[#4B9B7F]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Physical Wellness</h3>
                  <p className="text-[#6B7A6B] text-sm">
                    Fresh herbs and greens in your diet boost immunity, improve digestion, 
                    and provide essential nutrients — all from your living room.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#4B9B7F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-[#4B9B7F]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Cleaner Air</h3>
                  <p className="text-[#6B7A6B] text-sm">
                    Plants naturally purify air by removing toxins and releasing oxygen. 
                    Breathe better, live better.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Plants Grid */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Plants You Can Grow</h4>
              <div className="grid grid-cols-3 gap-3">
                {plants.map((plant, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 text-center shadow-sm">
                    <div className="text-2xl mb-1">{plant.icon}</div>
                    <div className="font-medium text-sm">{plant.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Automated System Section
function AutomatedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const features = [
    { icon: Droplets, title: 'Smart Watering', desc: 'Automated pump system delivers perfect hydration' },
    { icon: Thermometer, title: 'Climate Control', desc: 'Maintains optimal temperature & humidity' },
    { icon: Sun, title: 'LED Grow Lights', desc: 'Full spectrum lighting mimics natural sun' },
    { icon: Cpu, title: 'AI Ready', desc: 'Future-proof with AI monitoring capability' },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 bg-[#F5F7F5]">
      <FloatingLeaf delay={0} className="top-10 right-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="label-mono mb-4 block">Automation</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Set It & Forget It
            </h2>
            <p className="text-[#6B7A6B] text-lg mb-8 leading-relaxed">
              Our automated systems do the hard work for you. Smart pumps, temperature control, 
              and LED grow lights create the perfect environment — you just enjoy the harvest.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm">
                  <feature.icon className="w-8 h-8 text-[#4B9B7F] mb-3" />
                  <h3 className="font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-[#6B7A6B]">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src="/automated_system.jpg" alt="Automated system" className="w-full h-[500px] object-cover" />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#4B9B7F]">24/7</div>
                  <div className="text-xs text-[#6B7A6B]">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#4B9B7F]">90%</div>
                  <div className="text-xs text-[#6B7A6B]">Less Work</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Design Variations Section
function DesignsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const designs = [
    { name: 'Column Rack', image: '/featured_column_rack.jpg', desc: 'Slim freestanding design' },
    { name: 'Hexagonal Wall', image: '/design_hexagonal.jpg', desc: 'Geometric honeycomb pattern' },
    { name: 'Modular System', image: '/modular_wall_garden.jpg', desc: 'Stackable wall-mounted trays' },
    { name: 'Premium Living', image: '/living_room_greens.jpg', desc: 'Full-room integration' },
  ];

  return (
    <section ref={sectionRef} id="designs" className="relative py-24 bg-[#F5F7F5]">
      <LeafDecoration className="w-64 h-64 top-0 right-0" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-mono mb-4 block">Designs</span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-4">Styles for Every Space</h2>
          <p className="text-[#6B7A6B]">From minimalist corners to statement walls — find the design that fits your home.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {designs.map((design, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={design.image} 
                alt={design.name} 
                className="w-full h-80 object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-lg">{design.name}</h3>
                <p className="text-white/70 text-sm">{design.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Shop Section
function ShopSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState('All');

  const products = [
    // Seeds
    { id: 'seeds-1', name: 'Organic Herb Seeds Pack', price: 450, category: 'Seeds', image: '/product_seeds.jpg', desc: 'Coriander, Basil, Mint & more' },
    { id: 'seeds-2', name: 'Vegetable Seeds Bundle', price: 650, category: 'Seeds', image: '/product_leafy_bundle.jpg', desc: 'Lettuce, Spinach, Kale' },
    
    // Racks
    { id: 'rack-1', name: 'Column Rack — Small', price: 9200, category: 'Racks', image: '/product_column_small.jpg', desc: '4-tier compact design' },
    { id: 'rack-2', name: 'Column Rack — Large', price: 14900, category: 'Racks', image: '/product_column_large.jpg', desc: '7-tier premium system' },
    { id: 'rack-3', name: 'Wall Starter Kit', price: 11500, category: 'Racks', image: '/product_wall_kit.jpg', desc: '3-tray modular system' },
    
    // Subscriptions
    { id: 'sub-1', name: 'Herb Subscription (3mo)', price: 2400, category: 'Plants', image: '/product_herb_sub.jpg', desc: 'Monthly fresh herb delivery' },
    
    // Accessories
    { id: 'acc-1', name: 'Reservoir Refill Pack', price: 850, category: 'Care', image: '/product_reservoir.jpg', desc: 'Water system components' },
    { id: 'acc-2', name: 'LED Grow Light Strip', price: 3200, category: 'Care', image: '/medium_tier.jpg', desc: 'Full spectrum lighting' },
  ];

  const filters = ['All', 'Seeds', 'Racks', 'Plants', 'Care'];

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section ref={sectionRef} id="shop" className="relative py-24 bg-[#F5F7F5]">
      <FloatingLeaf delay={0} className="top-20 left-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <span className="label-mono mb-4 block">Shop</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold">Everything You Need</h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter 
                    ? 'bg-[#4B9B7F] text-white' 
                    : 'bg-white hover:bg-gray-100 text-[#111811]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <button 
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    category: product.category
                  })}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#4B9B7F] hover:text-white"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="p-5">
                <span className="text-xs text-[#4B9B7F] font-medium">{product.category}</span>
                <h3 className="font-semibold mt-1">{product.name}</h3>
                <p className="text-sm text-[#6B7A6B] mt-1">{product.desc}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', city: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will get back to you within one business day.');
    setFormData({ name: '', email: '', city: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="relative bg-[#0E2B1E] text-white py-24 overflow-hidden">
      <FloatingLeaf delay={0} className="top-20 right-20" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <div>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Start Your Garden Today
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-12 max-w-md">
              Tell us about your space and we'll recommend the perfect setup. 
              We deliver and install across Pune and surrounding areas.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#4B9B7F]" />
                </div>
                <div>
                  <div className="text-sm text-white/50">Email</div>
                  <div className="text-white">hello@greenspace.in</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#4B9B7F]" />
                </div>
                <div>
                  <div className="text-sm text-white/50">Phone</div>
                  <div className="text-white">+91 20 4012 8844</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#4B9B7F]" />
                </div>
                <div>
                  <div className="text-sm text-white/50">Location</div>
                  <div className="text-white">Pune, Maharashtra, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
            <div className="space-y-5">
              <div>
                <label className="block text-white/60 text-sm mb-2">Name</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#4B9B7F]"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Email</label>
                <input 
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#4B9B7F]"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">City</label>
                <input 
                  type="text"
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#4B9B7F]"
                  placeholder="Your city"
                  required
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Message</label>
                <textarea 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#4B9B7F] h-28 resize-none"
                  placeholder="Tell us about your space..."
                  required
                />
              </div>
              <button type="submit" className="w-full btn-primary py-4">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#0E2B1E] text-white/40 py-8 border-t border-white/10">
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-[#4B9B7F]" />
            <span className="font-semibold text-white">GreenSpace</span>
          </div>
          <p className="text-sm">© 2026 GreenSpace Vertical Farming. Pune, India.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
function AppContent() {
  useEffect(() => {
    // Add floating animation CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(5deg); }
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      <Navigation />
      
      <main>
        <HeroSection />
        <TiersSection />
        <ScienceSection />
        <HealthSection />
        <AutomatedSection />
        <DesignsSection />
        <ShopSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
