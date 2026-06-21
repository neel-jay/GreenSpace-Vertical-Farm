import { useRef, useLayoutEffect } from 'react';
import { Brain, Heart, Wind, BookOpen } from 'lucide-react';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function HealthSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.health-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.health-content',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.health-image',
        { opacity: 0, scale: 0.95, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0)',
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.health-image',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.health-benefit',
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0,
          duration: 0.5,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.health-benefit',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 bg-[var(--brand-surface)] overflow-hidden">
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="health-image relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand-green)]/15 via-transparent to-transparent z-10 pointer-events-none" />
            <picture>
              <source srcSet="/mental_health.webp" type="image/webp" />
              <img src="/mental_health.jpg" alt="GreenSpace indoor vertical garden promoting mental wellness and relaxation in a bright living room" loading="lazy" className="w-full h-72 sm:h-[550px] object-cover" />
            </picture>
          </div>
          
          {/* Right Content */}
          <div className="health-content">
            <span className="label-mono mb-4 block">Wellness</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Green Space,<br />Clear Mind
            </h2>
            
            <div className="space-y-8">
              <div className="health-benefit flex gap-5 group">
                <div className="w-14 h-14 bg-[var(--brand-green)]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-[var(--brand-green)]/15 transition-all duration-300">
                  <Brain className="w-7 h-7 text-[var(--brand-green)]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1 text-lg">Mental Health Boost</h3>
                  <p className="text-[var(--brand-text-secondary)] text-sm leading-relaxed">
                    Studies show that seeing greenery indoors reduces stress by 37% and improves 
                    focus and creativity. Your personal greenspace sanctuary.
                  </p>
                </div>
              </div>
              
              <div className="health-benefit flex gap-5 group">
                <div className="w-14 h-14 bg-[var(--brand-green)]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-[var(--brand-green)]/15 transition-all duration-300">
                  <Heart className="w-7 h-7 text-[var(--brand-green)]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1 text-lg">Physical Wellness</h3>
                  <p className="text-[var(--brand-text-secondary)] text-sm leading-relaxed">
                    Fresh herbs and greens in your diet boost immunity, improve digestion, 
                    and provide essential nutrients — all from your living room.
                  </p>
                </div>
              </div>
              
              <div className="health-benefit flex gap-5 group">
                <div className="w-14 h-14 bg-[var(--brand-green)]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-[var(--brand-green)]/15 transition-all duration-300">
                  <Wind className="w-7 h-7 text-[var(--brand-green)]" />
                </div>
                <div>
                  <h3 className="font-bold mb-1 text-lg">Cleaner Air</h3>
                  <p className="text-[var(--brand-text-secondary)] text-sm leading-relaxed">
                    Plants naturally purify air by removing toxins and releasing oxygen. 
                    Breathe better, live better.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Library CTA */}
            <div className="health-content mt-10 bg-white rounded-2xl p-6 card-shadow card-border hover:card-shadow-hover transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-6 h-6 text-[var(--brand-green)] group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-lg">Explore Our Plant Library</h4>
              </div>
              <p className="text-sm text-[var(--brand-text-secondary)] mb-4 leading-relaxed">
                22 plants across 6 categories. Each with health benefits, growing conditions, 
                recipes, and compatible product recommendations. Find the perfect plants for your wellness goals.
              </p>
              <button 
                onClick={() => document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium text-[var(--brand-green)] hover:text-[#3A7A63] flex items-center gap-1.5 transition-all group-hover:gap-2"
              >
                Browse Plant Library 
                <span className="text-lg transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
