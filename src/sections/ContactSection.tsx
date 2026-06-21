import { useRef, useState, useLayoutEffect } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', city: '', message: '' });

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.contact-form',
        { opacity: 0, x: 30 },
        {
          opacity: 1, x: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent!', {
      description: 'We will get back to you within one business day.'
    });
    setFormData({ name: '', email: '', city: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="relative bg-[var(--brand-forest)] text-white py-28 overflow-hidden">
      {/* Gradient accent */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-bl from-[var(--brand-green)]/10 to-transparent pointer-events-none" aria-hidden="true" />
      <FloatingLeaf delay={0} className="top-20 right-20" />
      <FloatingLeaf delay={2} className="bottom-20 left-10" />
      
      <div className="w-full px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <div className="contact-content">
            <span className="label-amber mb-4 block">Get In Touch</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-6">
              Start Your Garden Today
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-12 max-w-md">
              Tell us about your space and we'll recommend the perfect setup. 
              We deliver and install across Pune and surrounding areas.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white/[0.08] rounded-2xl flex items-center justify-center group-hover:bg-[var(--brand-green)]/15 transition-all group-hover:scale-110">
                  <Mail className="w-5 h-5 text-[var(--brand-green)]" />
                </div>
                <div>
                  <div className="text-sm text-white/40 font-mono text-xs tracking-wider uppercase">Email</div>
                  <div className="text-white font-medium">hello@greenspace.in</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white/[0.08] rounded-2xl flex items-center justify-center group-hover:bg-[var(--brand-green)]/15 transition-all group-hover:scale-110">
                  <Phone className="w-5 h-5 text-[var(--brand-green)]" />
                </div>
                <div>
                  <div className="text-sm text-white/40 font-mono text-xs tracking-wider uppercase">Phone</div>
                  <div className="text-white font-medium">+91 20 4012 8844</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white/[0.08] rounded-2xl flex items-center justify-center group-hover:bg-[var(--brand-green)]/15 transition-all group-hover:scale-110">
                  <MapPin className="w-5 h-5 text-[var(--brand-green)]" />
                </div>
                <div>
                  <div className="text-sm text-white/40 font-mono text-xs tracking-wider uppercase">Location</div>
                  <div className="text-white font-medium">Pune, Maharashtra, India</div>
                </div>
              </div>
            </div>

            {/* Trust signal */}
            <div className="mt-10 flex items-center gap-3 text-white/40 text-sm">
              <Sparkles className="w-4 h-4 text-[var(--brand-amber)]" />
              <span>Typically responds within 2 hours</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="contact-form glass-card-dark rounded-3xl p-8 shadow-xl">
            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-white/50 text-sm mb-2 font-medium">Name</label>
                <input 
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3.5 min-h-[44px] text-white placeholder-white/25 focus:outline-none focus:border-[var(--brand-green)] focus:bg-white/[0.08] transition-all"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-white/50 text-sm mb-2 font-medium">Email</label>
                <input 
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3.5 min-h-[44px] text-white placeholder-white/25 focus:outline-none focus:border-[var(--brand-green)] focus:bg-white/[0.08] transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-city" className="block text-white/50 text-sm mb-2 font-medium">City</label>
                <input 
                  id="contact-city"
                  type="text"
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3.5 min-h-[44px] text-white placeholder-white/25 focus:outline-none focus:border-[var(--brand-green)] focus:bg-white/[0.08] transition-all"
                  placeholder="Your city"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-white/50 text-sm mb-2 font-medium">Message</label>
                <textarea 
                  id="contact-message"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3.5 min-h-[44px] text-white placeholder-white/25 focus:outline-none focus:border-[var(--brand-green)] focus:bg-white/[0.08] transition-all h-28 resize-none"
                  placeholder="Tell us about your space..."
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full btn-gradient py-4 group"
              >
                <span className="flex items-center justify-center gap-2">
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
