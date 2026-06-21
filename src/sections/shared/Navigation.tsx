import { useEffect, useState } from 'react';
import { Leaf, ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartDrawer } from './CartDrawer';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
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

  const navItems = [
    { id: 'tiers', label: 'Tiers' },
    { id: 'science', label: 'Science' },
    { id: 'shop', label: 'Shop' },
    { id: 'library', label: 'Library' },
    { id: 'designs', label: 'Designs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'bg-[var(--brand-surface)]/80 backdrop-blur-xl shadow-[0_1px_0_rgba(229,231,229,0.5)] py-3' 
            : 'bg-transparent py-5'
        }`} 
        aria-label="Main navigation"
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <a 
            href="#main-content" 
            className="text-xl font-bold tracking-tight flex items-center gap-2.5 group"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('main-content')?.focus();
            }}
          >
            <div className="relative">
              <Leaf className="w-6 h-6 text-[var(--brand-green)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" aria-hidden="true" />
            </div>
            <span className="text-[var(--brand-text)]">Green<span className="text-[var(--brand-green)]">Space</span></span>
          </a>
          
          <div className="hidden md:flex items-center gap-1" role="list">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)} 
                className="px-4 py-2 text-sm font-medium text-[var(--brand-text-secondary)] hover:text-[var(--brand-text)] transition-all duration-200 rounded-xl hover:bg-[var(--brand-green)]/5 hover:scale-105 active:scale-95" 
                role="listitem"
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 hover:bg-black/5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 group"
              aria-label={`Shopping cart${totalItems > 0 ? `, ${totalItems} items` : ''}`}
            >
              <ShoppingCart size={20} aria-hidden="true" className="text-[var(--brand-text)] group-hover:text-[var(--brand-green)] transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[var(--brand-green)] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm animate-scale-in">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2.5 rounded-xl hover:bg-black/5 transition-colors" 
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-30 bg-[var(--brand-surface)] transition-all duration-400 ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pt-16">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => scrollToSection(item.id)} 
              className="text-2xl font-semibold text-[var(--brand-text-secondary)] hover:text-[var(--brand-text)] transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <CartDrawer />
    </>
  );
}
