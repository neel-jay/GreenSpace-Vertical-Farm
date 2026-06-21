import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { Sparkles, Heart, Droplets, Zap, Shield } from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const imageRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Split text reveal for headline
      const chars = headline.querySelectorAll('.hero-char');
      gsap.fromTo(chars,
        { opacity: 0, y: 40, rotateX: -20 },
        { 
          opacity: 1, y: 0, rotateX: 0, 
          duration: 0.8, stagger: 0.04, 
          ease: 'power3.out',
          delay: 0.2,
        }
      );

      // Badge
      gsap.fromTo('.hero-badge',
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power2.out' }
      );

      // Paragraph
      gsap.fromTo('.hero-paragraph',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.6, ease: 'power2.out' }
      );

      // Buttons
      gsap.fromTo('.hero-buttons > *',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.8, ease: 'power2.out' }
      );

      // Stats — animate from below
      gsap.fromTo('.hero-stat',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, delay: 1.1, ease: 'power2.out' }
      );

      // Image reveal with clip-path
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0 0)', duration: 1.2, delay: 0.3, ease: 'power3.inOut' }
        );
      }

      // Floating card
      gsap.fromTo('.hero-floating-card',
        { opacity: 0, x: -30, scale: 0.9 },
        { opacity: 1, x: 0, scale: 1, duration: 0.7, delay: 1.0, ease: 'back.out(1.7)' }
      );

      // Floating card hover pulse
      gsap.to('.hero-floating-card', {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const headline = "Grow Your Own Fresh Future";
  const chars = headline.split('');

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-[var(--brand-surface)] overflow-hidden">
      {/* Ambient Leaves */}
      <FloatingLeaf delay={0} className="top-24 left-[8%]" />
      <FloatingLeaf delay={1.5} className="top-32 right-[12%]" />
      <FloatingLeaf delay={3} className="bottom-48 left-[30%]" />
      <FloatingLeaf delay={0.8} className="top-[60%] right-[8%]" />
      <FloatingLeaf delay={2.5} className="bottom-20 left-[60%]" />

      {/* Gradient overlay background element */}
      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-[var(--brand-green)]/8 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-gradient-to-tr from-[var(--brand-amber)]/5 to-transparent pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full px-6 lg:px-12 pt-28 pb-16 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-[var(--brand-green)]/8 rounded-full border border-[var(--brand-green)]/15">
              <Sparkles className="w-4 h-4 text-[var(--brand-green)]" aria-hidden="true" />
              <span className="text-sm font-medium text-[var(--brand-green)]">Pune's #1 Vertical Farming</span>
            </div>
            
            {/* Animated Headline */}
            <h1 
              ref={headlineRef}
              className="text-[clamp(40px,6vw,72px)] font-bold leading-[1.05] tracking-tight"
              aria-label={headline}
            >
              {chars.map((char, i) => (
                <span 
                  key={i} 
                  className={`hero-char inline-block ${char === ' ' ? '' : ''}`}
                  style={{ opacity: 0 }}
                  aria-hidden="true"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <span className="block mt-1 text-gradient">Fresh Future</span>
            </h1>
            
            <p className="hero-paragraph text-lg text-[var(--brand-text-secondary)] max-w-lg leading-relaxed">
              Transform any corner of your home into a thriving vertical garden. 
              From basic setups to AI-powered luxury systems — we make urban farming effortless.
            </p>
            
            <div className="hero-buttons flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('tiers')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary group"
                aria-label="Explore our tier options"
              >
                <span>Explore Tiers</span>
                <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </button>
              <button 
                onClick={() => document.getElementById('science')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 border-2 border-[var(--brand-text)]/15 rounded-xl font-medium text-[var(--brand-text)] hover:bg-[var(--brand-text)] hover:text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                aria-label="Learn more about vertical farming"
              >
                Learn More
              </button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 sm:gap-12 pt-2 flex-wrap">
              {[
                { value: '95%', label: 'Less Water', icon: Droplets },
                { value: '3x', label: 'Faster Growth', icon: Zap },
                { value: '0', label: 'Pesticides', icon: Shield },
              ].map((stat, i) => (
                <div key={i} className="hero-stat" style={{ opacity: 0 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4 text-[var(--brand-green)]" aria-hidden="true" />
                    <div className="stat-number text-3xl">{stat.value}</div>
                  </div>
                  <div className="text-sm text-[var(--brand-text-secondary)] ml-6">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image - Full-bleed style */}
          <div className="relative lg:pl-8">
            <div ref={imageRef} className="relative rounded-[32px] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand-green)]/20 via-transparent to-transparent z-10 pointer-events-none" />
              <img 
                src="/hero_corner_garden.jpg" 
                alt="A lush vertical garden setup in a home corner with multiple tiers of green plants growing under LED lights"
                className="w-full h-[450px] sm:h-[550px] lg:h-[620px] object-cover"
                fetchPriority="high"
              />
            </div>
            
            {/* Floating Glass Card */}
            <div className="hero-floating-card absolute -bottom-5 left-4 sm:-left-5 right-4 sm:right-auto sm:w-auto glass-card rounded-2xl p-5 card-shadow-premium">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[var(--brand-green)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-[var(--brand-green)]" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--brand-text)]">Better Health</div>
                  <div className="text-sm text-[var(--brand-text-secondary)]">Fresh greens daily</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
