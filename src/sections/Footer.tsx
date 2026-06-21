import { useState } from 'react';
import { Leaf, Mail } from 'lucide-react';
import { toast } from 'sonner';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thanks for subscribing! Check your inbox.');
    setEmail('');
  };

  return (
    <footer className="bg-[var(--brand-forest)] text-white/40 py-10 border-t border-white/5">
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-[var(--brand-green)]/15 rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[var(--brand-green)]" />
            </div>
            <span className="font-bold text-white">GreenSpace</span>
          </div>

          {/* Newsletter */}
          <div className="w-full md:w-auto max-w-md">
            <div className="glass-card-dark rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-[var(--brand-green)]" />
                <span className="text-sm font-semibold text-white">Get Growing Tips</span>
              </div>
              <p className="text-xs text-white/40 mb-3">
                Monthly tips, new plant arrivals, and exclusive offers.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 min-h-[40px] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[var(--brand-green)] focus:bg-white/[0.08] transition-all"
                  aria-label="Email for newsletter"
                />
                <button
                  type="submit"
                  className="btn-gradient whitespace-nowrap text-sm px-5 py-2.5 min-h-[40px]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm shrink-0">
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Privacy policy">Privacy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Terms of service">Terms</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Support page">Support</a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-white/30">
          © 2026 GreenSpace Vertical Farming. Pune, India.
        </div>
      </div>
    </footer>
  );
}
