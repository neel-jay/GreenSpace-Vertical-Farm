import { useRef, useLayoutEffect } from 'react';
import { OptimizedImage } from './shared/OptimizedImage';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function DesignsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.designs-header > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.designs-header',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.design-card',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.design-card',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const designs = [
    { name: 'Column Rack', image: '/featured_column_rack.jpg', desc: 'Slim freestanding design' },
    { name: 'Hexagonal Wall', image: '/design_hexagonal.jpg', desc: 'Geometric honeycomb pattern' },
    { name: 'Modular System', image: '/modular_wall_garden.jpg', desc: 'Stackable wall-mounted trays' },
    { name: 'Premium Living', image: '/living_room_greens.jpg', desc: 'Full-room integration' },
  ];

  return (
    <section ref={sectionRef} id="designs" className="relative py-28 bg-[var(--brand-surface)]">
      <div className="w-full px-6 lg:px-12">
        <div className="designs-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-mono mb-4 block">Designs</span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-4">Styles for Every Space</h2>
          <p className="text-[var(--brand-text-secondary)]">From minimalist corners to statement walls — find the design that fits your home.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {designs.map((design, i) => (
            <div key={i} className="design-card group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 opacity-0">
              <OptimizedImage 
                src={design.image} 
                alt={`GreenSpace ${design.name} — ${design.desc}. Vertical garden design for modern homes.`}
                className="w-full h-80 object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white font-bold text-xl mb-1">{design.name}</h3>
                <p className="text-white/60 text-sm">{design.desc}</p>
              </div>
              {/* Hover overlay accent */}
              <div className="absolute inset-0 bg-[var(--brand-green)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
