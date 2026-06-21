import { useRef, useLayoutEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Check, Zap, Sparkles } from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function TiersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('.tier-card');
      
      cards.forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      });

      // Stagger the cards
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1, y: 0, scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            overwrite: true,
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      id: 'tier-basic',
      name: 'Sprout Starter',
      subtitle: 'Basic',
      price: 8500,
      image: '/basic_tier.jpg',
      description: 'Perfect for beginners. Grow 6 daily-use herbs & greens in a compact 3-tier setup.',
      features: [
        '3-Tier Setup (holds 12 plants)',
        '3 Seed Packets Included',
        'Drip Tray + pH Test Kit',
        'Illustrated Grow Guide (Hindi & English)',
        'Free access to Plant Library (22+ varieties)'
      ],
      color: 'bg-gradient-to-br from-emerald-50 to-emerald-100/50',
      badgeColor: 'bg-emerald-500',
      borderColor: 'border-emerald-200/50'
    },
    {
      id: 'tier-medium',
      name: 'Garden Pro',
      subtitle: 'Medium',
      price: 18500,
      image: '/medium_tier.jpg',
      description: '5-tier modular system with LED lighting. Grow 20+ varieties — herbs, greens & microgreens.',
      features: [
        '5-Tier Setup (holds 30 plants)',
        'Full Spectrum LED Grow Lights',
        'Auto-Water Pump with Timer',
        'Nutrient Kit (Grow + Bloom formula)',
        'pH & TDS Meter Included',
        'Priority Plant Library access + curated recommendations'
      ],
      color: 'bg-gradient-to-br from-[var(--brand-green)]/5 to-[var(--brand-green)]/15',
      badgeColor: 'bg-[var(--brand-green)]',
      borderColor: 'border-[var(--brand-green)]/30 border-glow-animate',
      popular: true
    },
    {
      id: 'tier-luxury',
      name: 'Eden Elite',
      subtitle: 'Luxury',
      price: 45000,
      image: '/luxury_tier.jpg',
      description: 'Full wall system with AI climate control. Grow everyday staples plus exotic rarities — Wasabi, Saffron, Lavender, Medicinal Mushrooms.',
      features: [
        'Full Wall System (holds 60+ plants)',
        'AI Climate Control: Temp, Humidity, CO2',
        'Full Spectrum + UV Supplemental LEDs',
        'Separate Mushroom Grow Chamber',
        'Automated pH Dosing & Nutrient Monitoring',
        'Lifetime Expert Support + Annual Tune-Up',
        'Full Plant Library unlocked — Exotic Rarities included'
      ],
      color: 'bg-gradient-to-br from-amber-50 to-amber-100/50',
      badgeColor: 'bg-amber-600',
      borderColor: 'border-amber-200/50'
    }
  ];

  return (
    <section ref={sectionRef} id="tiers" className="relative py-28 bg-[var(--brand-surface)]">
      <FloatingLeaf delay={0.5} className="top-20 left-10" />
      <FloatingLeaf delay={2} className="bottom-20 right-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-mono mb-4 block">Choose Your Setup</span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-4">Three Tiers, Endless Greens</h2>
          <p className="text-[var(--brand-text-secondary)]">From starter kits to luxury systems — find the perfect vertical garden for your space and lifestyle.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <div key={tier.id} className={`tier-card relative rounded-3xl overflow-hidden ${tier.color} ${tier.borderColor} border p-0 flex flex-col opacity-0`}>
              {/* Premium Badge */}
              {tier.popular && (
                <>
                  <div className="absolute top-0 right-0 z-20">
                    <div className="relative">
                      <svg className="w-24 h-24" viewBox="0 0 96 96" fill="none" aria-hidden="true">
                        <path d="M96 0H72C64 0 58 6 58 14V38C58 46 64 52 72 52H96V0Z" fill="[var(--brand-green-dark)]"/>
                      </svg>
                      <div className="absolute top-2 right-2 rotate-45">
                        <Sparkles className="w-4 h-4 text-[var(--brand-amber)]" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 z-30 px-3 py-1.5 bg-gradient-to-r from-[var(--brand-green-dark)] to-[var(--brand-green)] text-white text-[11px] font-bold rounded-full shadow-lg flex items-center gap-1.5">
                    <Zap className="w-3 h-3" aria-hidden="true" />
                    MOST POPULAR
                  </div>
                </>
              )}
              
              <div className="relative h-56 m-3 rounded-2xl overflow-hidden shadow-inner">
                <img src={tier.image} alt={`${tier.name} — ${tier.description.substring(0, 60)}...`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                <div className={`absolute top-3 left-3 px-3 py-1 ${tier.badgeColor} text-white text-xs font-bold rounded-full shadow-sm`}>
                  {tier.subtitle}
                </div>
              </div>
              
              <div className="px-6 pb-6 flex flex-col flex-1">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="text-2xl font-bold">{tier.name}</h3>
                  <div className="stat-number text-3xl">₹{tier.price.toLocaleString()}</div>
                </div>
                <p className="text-[var(--brand-text-secondary)] text-sm mb-4 line-clamp-2">{tier.description}</p>
                
                <ul className="space-y-2.5 mb-6 flex-1">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <div className="w-5 h-5 mt-0.5 bg-[var(--brand-green)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[var(--brand-green)]" />
                      </div>
                      <span className="text-[#4A5A4A]">{feature}</span>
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
                  className={`w-full py-3.5 min-h-[44px] rounded-xl font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                    tier.popular 
                      ? 'btn-gradient shadow-lg shadow-[var(--brand-green)]/20' 
                      : 'bg-[var(--brand-text)] text-white hover:bg-[var(--brand-green)]'
                  }`}
                >
                  Add to Cart — ₹{tier.price.toLocaleString()}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
