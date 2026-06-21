import { useRef, useLayoutEffect } from 'react';
import { Droplets, Thermometer, Sun, Cpu, Sparkles } from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AutomatedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.auto-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.auto-content',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.auto-card',
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.auto-card',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.auto-image',
        { opacity: 0, scale: 0.95, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0)',
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.auto-image',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.auto-stats',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          delay: 0.4,
          scrollTrigger: {
            trigger: '.auto-stats',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: Droplets, title: 'Smart Watering', desc: 'Automated pump system delivers perfect hydration' },
    { icon: Thermometer, title: 'Climate Control', desc: 'Maintains optimal temperature & humidity' },
    { icon: Sun, title: 'LED Grow Lights', desc: 'Full spectrum lighting mimics natural sun' },
    { icon: Cpu, title: 'AI Ready', desc: 'Future-proof with AI monitoring capability' },
  ];

  return (
    <section ref={sectionRef} className="relative py-28 bg-[var(--brand-surface)]">
      <FloatingLeaf delay={0} className="top-10 right-10" />
      <FloatingLeaf delay={2} className="bottom-20 left-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="auto-content">
            <span className="label-mono mb-4 block">Automation</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Set It & Forget It
            </h2>
            <p className="text-[var(--brand-text-secondary)] text-lg mb-8 leading-relaxed">
              Our automated systems do the hard work for you. Smart pumps, temperature control, 
              and LED grow lights create the perfect environment — you just enjoy the harvest.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="auto-card group bg-white rounded-2xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 bg-[var(--brand-green)]/10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[var(--brand-green)]/20 transition-all duration-300">
                    <feature.icon className="w-5 h-5 text-[var(--brand-green)]" />
                  </div>
                  <h3 className="font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-[var(--brand-text-secondary)]">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="auto-image rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand-green)]/15 via-transparent to-transparent z-10 pointer-events-none" />
              <picture>
                <source srcSet="/automated_system.webp" type="image/webp" />
                <img src="/automated_system.jpg" alt="GreenSpace automated vertical farming system — smart hydroponic setup with LED grow lights and climate control" loading="lazy" className="w-full h-64 sm:h-[500px] object-cover" />
              </picture>
            </div>
            {/* Stats Overlay - Glass card */}
            <div className="auto-stats absolute -bottom-5 left-4 right-4 sm:left-auto sm:right-auto sm:-left-6 glass-card rounded-2xl p-6 card-shadow-premium">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <Sparkles className="w-5 h-5 text-[var(--brand-green)]" aria-hidden="true" />
                    <div className="stat-number text-2xl">24/7</div>
                  </div>
                  <div className="text-xs text-[var(--brand-text-secondary)] font-medium">Smart Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <Cpu className="w-5 h-5 text-[var(--brand-green)]" aria-hidden="true" />
                    <div className="stat-number text-2xl">90%</div>
                  </div>
                  <div className="text-xs text-[var(--brand-text-secondary)] font-medium">Less Manual Work</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
