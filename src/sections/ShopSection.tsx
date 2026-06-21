import { useRef, useState, useLayoutEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Plus, Sprout, Search } from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { OptimizedImage } from './shared/OptimizedImage';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ShopSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name-asc'>('default');

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.shop-header > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.shop-header',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.shop-product-card',
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.shop-product-card',
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const products = [
    { id: 'rack-1', name: 'Column Rack — Small', price: 9200, category: 'Racks', image: '/product_column_small.jpg', desc: '4-tier compact design, holds 16 plants' },
    { id: 'rack-2', name: 'Column Rack — Large', price: 14900, category: 'Racks', image: '/product_column_large.jpg', desc: '7-tier premium system, holds 42 plants' },
    { id: 'rack-3', name: 'Wall Starter Kit', price: 11500, category: 'Racks', image: '/product_wall_kit.jpg', desc: '3-tray modular wall system with drip irrigation' },
    { id: 'sub-1', name: 'Herb Subscription (3mo)', price: 2400, category: 'Plants', image: '/product_herb_sub.jpg', desc: 'Monthly delivery: Coriander, Mint, Basil, Curry Leaves' },
    { id: 'sub-2', name: 'Salad Box Weekly', price: 3600, category: 'Plants', image: '/product_leafy_bundle.jpg', desc: '3-month weekly harvest box: 5 lettuce & green varieties' },
    { id: 'sub-3', name: 'Microgreen Subscription', price: 1800, category: 'Plants', image: '/product_herb_sub.jpg', desc: '3-month biweekly: rotating radish, broccoli, pea, sunflower' },
    { id: 'sub-4', name: 'Exotic Plant of the Month', price: 4500, category: 'Plants', image: '/luxury_tier.jpg', desc: '3-month: Wasabi, Lavender, Stevia, Saffron (one per month)' },
    { id: 'acc-1', name: 'Hydroponic Nutrient Kit', price: 850, category: 'Care', image: '/product_reservoir.jpg', desc: 'Grow + Bloom formula, 1L each, 6-month supply' },
    { id: 'acc-2', name: 'LED Grow Light Strip', price: 3200, category: 'Care', image: '/medium_tier.jpg', desc: 'Full spectrum, 60W, dimmable, daisy-chainable' },
    { id: 'acc-3', name: 'pH & TDS Meter Combo', price: 1200, category: 'Care', image: '/product_reservoir.jpg', desc: 'Digital pH meter + TDS/EC meter with calibration solutions' },
    { id: 'acc-4', name: 'Growing Media Pack', price: 600, category: 'Care', image: '/product_reservoir.jpg', desc: '50 coco coir pucks + 2L clay pebbles + perlite' },
  ];

  const filters = ['All', 'Racks', 'Plants', 'Care'];

  const filteredProducts = products.filter(p => {
    const matchesFilter = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    return 0;
  });

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-asc', label: 'Price: Low → High' },
    { value: 'price-desc', label: 'Price: High → Low' },
    { value: 'name-asc', label: 'Name: A → Z' },
  ] as const;

  return (
    <section ref={sectionRef} id="shop" className="relative py-28 bg-[var(--brand-surface)]">
      <FloatingLeaf delay={0} className="top-20 left-10" />
      <FloatingLeaf delay={2} className="bottom-20 right-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="shop-header flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <span className="label-mono mb-4 block">Shop</span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-bold">Everything You Need</h2>
          </div>
          
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--brand-text-secondary)]" aria-hidden="true" />
              <input
                id="shop-search"
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-[var(--brand-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--brand-green)] focus:ring-2 focus:ring-[var(--brand-green)]/10 transition-all w-full sm:w-48"
              />
              <label htmlFor="shop-search" className="sr-only">Search products</label>
            </div>
            
            {/* Sort */}
            <div className="relative">
              <select
                id="shop-sort"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-[var(--brand-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--brand-green)] focus:ring-2 focus:ring-[var(--brand-green)]/10 transition-all cursor-pointer"
                aria-label="Sort products"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--brand-text-secondary)]">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <label htmlFor="shop-sort" className="sr-only">Sort products</label>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeFilter === filter 
                      ? 'bg-[var(--brand-green)] text-white shadow-md shadow-[var(--brand-green)]/20 scale-105' 
                      : 'bg-white hover:bg-gray-100 text-[var(--brand-text)] border border-[var(--brand-border)] hover:border-[var(--brand-green)]/30'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Library Banner */}
        <div className="mb-8 p-5 bg-gradient-to-r from-[var(--brand-green)]/5 to-[var(--brand-green)]/10 rounded-2xl border border-[var(--brand-green)]/20 flex flex-col sm:flex-row items-center gap-4 hover:shadow-md transition-all group">
          <Sprout className="w-10 h-10 text-[var(--brand-green)] flex-shrink-0 group-hover:scale-110 transition-transform" />
          <div className="flex-1 text-center sm:text-left">
            <p className="font-medium text-sm">Looking for seeds?</p>
            <p className="text-xs text-[var(--brand-text-secondary)]">Browse 22 plants with growing guides, recipes & health benefits in our Plant Library.</p>
          </div>
          <button 
            onClick={() => document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-[var(--brand-green)] hover:text-[#3A7A63] flex items-center gap-1.5 whitespace-nowrap transition-all hover:gap-2"
          >
            Go to Library <span className="text-lg">&rarr;</span>
          </button>
        </div>

        {/* Product count */}
        {searchQuery && (
          <div className="mb-6">
            <p className="text-sm text-[var(--brand-text-secondary)]">
              {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''} found
            </p>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <div 
              key={product.id}
              className="shop-product-card group bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="aspect-square overflow-hidden relative">
                <OptimizedImage 
                  src={product.image} 
                  alt={`GreenSpace ${product.name} — ${product.desc} — ₹${product.price.toLocaleString()}`}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button 
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    category: product.category
                  })}
                  className="absolute bottom-4 right-4 w-11 h-11 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[var(--brand-green)] hover:text-white hover:scale-110 active:scale-95 focus:opacity-100"
                  aria-label={`Add ${product.name} to cart — ₹${product.price.toLocaleString()}`}
                >
                  <Plus size={20} aria-hidden="true" />
                </button>
                {/* Category tag */}
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/80 backdrop-blur-sm rounded-full text-[10px] font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider">
                  {product.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold mt-1 text-[var(--brand-text)]">{product.name}</h3>
                <p className="text-sm text-[var(--brand-text-secondary)] mt-1.5 leading-relaxed">{product.desc}</p>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--brand-border)]">
                  <span className="text-lg font-bold text-[var(--brand-text)]">₹{product.price.toLocaleString()}</span>
                  <button
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      category: product.category
                    })}
                    className="px-4 py-2 bg-[var(--brand-green)] text-white rounded-xl text-sm font-medium hover:bg-[var(--brand-green-dark)] transition-all hover:scale-105 active:scale-95"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[var(--brand-text-secondary)]">No products found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}
