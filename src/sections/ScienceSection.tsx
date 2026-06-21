import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { Droplets, Zap, Shield, Sun, Cpu, Check, Sprout } from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (prefersReducedMotion) {
            setCount(value);
            return;
          }
          // Animate from 0 to value
          const duration = 1500;
          const startTime = performance.now();
          const step = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * value));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-bold text-[var(--brand-green)] mb-1 font-mono">
        {count}{suffix}
      </div>
      <div className="text-sm text-white/60">{label}</div>
    </div>
  );
}

export function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Content entrance
      gsap.fromTo('.science-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.science-content',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Benefit cards stagger
      gsap.fromTo('.science-benefit-card',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.science-benefit-card',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Banner parallax
      if (bannerRef.current) {
        gsap.to(bannerRef.current, {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        });
      }

      // Banner overlay content entrance
      gsap.fromTo('.banner-content',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: '.banner-content',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Stats row entrance
      gsap.fromTo('.science-stats > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.5,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.science-stats',
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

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
    <section ref={sectionRef} id="science" className="relative bg-[var(--brand-forest)] text-white overflow-hidden">
      <FloatingLeaf delay={0} className="top-20 right-20" />
      <FloatingLeaf delay={1.5} className="bottom-20 left-10" />
      
      <div className="w-full px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="science-content">
            <span className="label-amber mb-4 block">The Science</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Why Vertical Farming?
            </h2>
            
            <div className="space-y-5 text-white/75">
              <p className="leading-relaxed text-lg">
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
            
            {/* Stats Row */}
            <div className="science-stats grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-white/10">
              <AnimatedStat value={95} suffix="%" label="Less Water" />
              <AnimatedStat value={3} suffix="x" label="Faster Growth" />
              <AnimatedStat value={0} suffix="" label="Pesticides" />
              <AnimatedStat value={24} suffix="/7" label="Monitoring" />
            </div>
            
            {/* AI Card */}
            <div className="mt-8 p-6 bg-white/[0.06] rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/[0.09] transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <Cpu className="w-5 h-5 text-[var(--brand-amber)]" />
                <span className="font-semibold">Eden AI: Plant Intelligence</span>
              </div>
              <p className="text-sm text-white/65">
                Our Eden Elite AI monitors NPK levels, pH, EC, temperature, humidity, and CO2 in real time.
                It identifies 40+ plant species by leaf pattern, detects nutrient deficiencies before they show,
                predicts harvest windows to the day, and auto-adjusts light recipes per plant type. For rare
                crops like Wasabi and Saffron, it replicates their native microclimates.
              </p>
            </div>
          </div>
          
          {/* Right Grid - Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="science-benefit-card bg-white/[0.06] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/[0.12] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group">
                <div className="w-12 h-12 bg-[var(--brand-green)]/15 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-[var(--brand-green)]" />
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-white/65">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Parallax Banner */}
        <div className="mt-20 relative rounded-3xl overflow-hidden shadow-2xl">
          <div ref={bannerRef} className="relative">
            <picture>
              <source srcSet="/fresh_produce.webp" type="image/webp" />
              <img src="/fresh_produce.jpg" alt="GreenSpace fresh hydroponic produce — vibrant leafy greens harvested directly from the vertical farm system" loading="lazy" className="w-full h-72 sm:h-96 object-cover scale-110" />
            </picture>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-forest)]/95 via-[var(--brand-forest)]/70 to-transparent flex items-center">
            <div className="banner-content p-6 sm:p-8 lg:p-12 max-w-lg">
              <Sprout className="w-8 h-8 text-[var(--brand-green)] mb-4" aria-hidden="true" />
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">Harvest Fresh, Eat Fresh</h3>
              <p className="text-white/75 mb-6 leading-relaxed">
                From your wall to your plate in seconds. No transportation, no storage — 
                just pure, nutrient-rich greens at their peak freshness.
              </p>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[var(--brand-green)]" />
                  <span className="text-sm font-medium">More Nutrients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[var(--brand-green)]" />
                  <span className="text-sm font-medium">Better Taste</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
