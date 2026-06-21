import { useRef, useState, useLayoutEffect } from 'react';
import { useCart } from '../context/CartContext';
import { 
  Search, Clock, ChefHat, BookOpen, FlaskConical, Thermometer, Droplets, 
  Sun, ShoppingCart, Plus, Check, Heart, Sprout, AlertCircle
} from 'lucide-react';
import { FloatingLeaf } from './shared/FloatingLeaf';
import { OptimizedImage } from './shared/OptimizedImage';
import { gsap } from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { plants, categories, difficultyColors, difficultyDotColors, PRODUCT_MAP, getProductName } from './plantData';

export function PlantLibrary() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedPlant, setExpandedPlant] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.library-header > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.library-header',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      gsap.fromTo('.library-card',
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.library-card',
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const filteredPlants = plants.filter(p => {
    const matchesSearch = search === '' || 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.hindiName && p.hindiName.toLowerCase().includes(search.toLowerCase())) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.benefits.some(b => b.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const expandedData = plants.find(p => p.id === expandedPlant);

  return (
    <section ref={sectionRef} id="library" className="relative py-28 bg-[var(--brand-surface)]">
      <FloatingLeaf delay={0} className="top-20 right-20" />
      <FloatingLeaf delay={2} className="bottom-20 left-10" />
      
      <div className="w-full px-6 lg:px-12">
        <div className="library-header text-center max-w-2xl mx-auto mb-12">
          <span className="label-mono mb-4 block">Plant Library</span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-bold mb-4">Know What You Grow</h2>
          <p className="text-[var(--brand-text-secondary)]">
            Browse 22 plants with complete growing guides, health benefits, recipes, and compatible products. 
            Find the perfect plants for your space and skill level.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-text-secondary)] transition-colors group-focus-within:text-[var(--brand-green)]" aria-hidden="true" />
            <input
              id="plant-search"
              type="text"
              placeholder="Search by name, benefit, or category..."
              value={search}
              onChange={e => { setSearch(e.target.value); setExpandedPlant(null); }}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-[var(--brand-border)] rounded-2xl text-sm focus:outline-none focus:border-[var(--brand-green)] focus:ring-2 focus:ring-[var(--brand-green)]/10 transition-all shadow-sm"
            />
            <label htmlFor="plant-search" className="sr-only">Search plants by name, benefit, or category</label>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setExpandedPlant(null); }}
                className={`px-4 py-2 min-h-[44px] flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[var(--brand-text)] text-white shadow-md'
                    : 'bg-white border border-[var(--brand-border)] text-[var(--brand-text-secondary)] hover:border-[var(--brand-green)]/30 hover:text-[var(--brand-green)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="max-w-4xl mx-auto mb-6">
          <p className="text-sm text-[var(--brand-text-secondary)]">
            {filteredPlants.length} plant{filteredPlants.length !== 1 ? 's' : ''} found
            {activeCategory !== 'All' && <span> in <span className="font-medium text-[var(--brand-text)]">{activeCategory}</span></span>}
            {search && <span> for "<span className="font-medium text-[var(--brand-text)]">{search}</span>"</span>}
          </p>
        </div>

        {/* Plant Cards Grid */}
        <div ref={gridRef} className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredPlants.map((plant) => (
            <button
              key={plant.id}
              onClick={() => setExpandedPlant(expandedPlant === plant.id ? null : plant.id)}
              className={`library-card text-left bg-white rounded-2xl overflow-hidden card-shadow border transition-all duration-300 hover:-translate-y-1.5 group ${
                expandedPlant === plant.id 
                  ? 'border-[var(--brand-green)] ring-2 ring-[var(--brand-green)]/20 shadow-premium' 
                  : 'border-[var(--brand-border)] hover:card-shadow-hover'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <OptimizedImage 
                  src={plant.image} 
                  alt={`GreenSpace ${plant.name}${plant.hindiName ? ` (${plant.hindiName})` : ''} — ${plant.category}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${difficultyColors[plant.difficulty]} shadow-sm`}>
                    {plant.difficulty}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/80 backdrop-blur-sm text-[var(--brand-text)] shadow-sm">
                    <Clock className="w-3 h-3 inline mr-1" />{plant.cycleWeeks}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[var(--brand-text)]">{plant.name}</h3>
                    {plant.hindiName && <p className="text-sm text-[var(--brand-text-secondary)]">{plant.hindiName}</p>}
                  </div>
                  <span className="text-[10px] text-[var(--brand-green)] font-medium bg-[var(--brand-green)]/8 px-2 py-1 rounded-full">{plant.category}</span>
                </div>
                <p className="text-sm text-[var(--brand-text-secondary)] mt-2 line-clamp-2 leading-relaxed">{plant.description}</p>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--brand-border)]">
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart({ id: `seed-${plant.id}`, name: `${plant.name} Seeds`, price: 150, image: plant.image, category: 'Seeds' }); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--brand-green)]/10 rounded-full text-xs font-medium text-[var(--brand-green)] hover:bg-[var(--brand-green)]/20 transition-all hover:scale-105 active:scale-95"
                    aria-label={`Add ${plant.name} seeds to cart — ₹150`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" /> Add Seeds (₹150)
                  </button>
                  <span className="text-xs text-[var(--brand-text-secondary)]">•</span>
                  <span className="text-xs text-[var(--brand-text-secondary)]">{expandedPlant === plant.id ? 'Hide details' : 'View details'}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filteredPlants.length === 0 && (
          <div className="text-center py-16 max-w-md mx-auto">
            <AlertCircle className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <h3 className="font-semibold text-lg mb-2">No plants found</h3>
            <p className="text-[var(--brand-text-secondary)] text-sm">Try a different search term or category. We're adding new plants to the library regularly.</p>
          </div>
        )}

        {/* Expanded Detail Panel */}
        {expandedData && (
          <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[var(--brand-border)] shadow-premium overflow-hidden animate-fade-in-up">
            <div className="p-5 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-[var(--brand-text)]">{expandedData.name}</h3>
                  {expandedData.hindiName && <p className="text-[var(--brand-text-secondary)]">{expandedData.hindiName}</p>}
                </div>
                <div className="flex gap-2 items-center">
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[expandedData.difficulty]}`}>
                    <span className={`w-2 h-2 rounded-full ${difficultyDotColors[expandedData.difficulty]}`} />
                    {expandedData.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-[var(--brand-text)]">
                    {expandedData.category}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                {/* Left column */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-2">About</h4>
                    <p className="text-[var(--brand-text)] leading-relaxed">{expandedData.description}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-400" /> Health Benefits
                    </h4>
                    <ul className="space-y-1.5">
                      {expandedData.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[var(--brand-text)]">
                          <Check className="w-4 h-4 text-[var(--brand-green)] mt-0.5 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <ChefHat className="w-4 h-4 text-amber-500" /> Culinary Uses
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {expandedData.usage.map((u, i) => (
                        <span key={i} className="inline-block bg-amber-50 border border-amber-200 rounded-full px-3 py-1 text-xs text-amber-800">
                          {u}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <FlaskConical className="w-4 h-4 text-blue-500" /> Growing Conditions
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <Thermometer className="w-4 h-4 text-red-400" />
                          <span className="text-xs text-[var(--brand-text-secondary)]">Temperature</span>
                        </div>
                        <p className="font-semibold text-sm">{expandedData.temp}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <Droplets className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-[var(--brand-text-secondary)]">Humidity</span>
                        </div>
                        <p className="font-semibold text-sm">{expandedData.humidity}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <Sun className="w-4 h-4 text-amber-400" />
                          <span className="text-xs text-[var(--brand-text-secondary)]">Light</span>
                        </div>
                        <p className="font-semibold text-sm">{expandedData.light}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-[var(--brand-text-secondary)]">Harvest Cycle</span>
                        </div>
                        <p className="font-semibold text-sm">{expandedData.cycleWeeks}</p>
                      </div>
                    </div>
                  </div>

                  {expandedData.recipes.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-purple-500" /> Recipes to Try
                      </h4>
                      <div className="space-y-3">
                        {expandedData.recipes.map((r, i) => (
                          <div key={i} className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 hover:bg-purple-50 transition-colors">
                            <p className="font-semibold text-sm text-purple-900">{r.name}</p>
                            <p className="text-xs text-purple-700/70 mt-1">{r.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Suggested Products */}
              <div className="mt-8 pt-8 border-t border-[var(--brand-border)]">
                <h4 className="text-sm font-semibold text-[var(--brand-text-secondary)] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-[var(--brand-green)]" /> Recommended Products
                </h4>
                <div className="flex flex-wrap gap-3">
                  {expandedData.suggestedProductIds.map((pid) => (
                    <button
                      key={pid}
                      onClick={() => {
                        if (pid.startsWith('seeds-') || pid.startsWith('sub-')) {
                          const name = getProductName(pid);
                          const price = PRODUCT_MAP[pid]?.price ?? 0;
                          addToCart({ id: pid, name, price, image: expandedData.image, category: 'Plants' });
                        } else if (pid.startsWith('tier-')) {
                          const tierEl = document.getElementById('tiers');
                          tierEl?.scrollIntoView({ behavior: 'smooth' });
                        } else if (pid.startsWith('acc-')) {
                          const shopEl = document.getElementById('shop');
                          shopEl?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-[var(--brand-border)] bg-white hover:border-[var(--brand-green)] hover:bg-[var(--brand-green)]/5 transition-all text-sm font-medium group"
                    >
                      <Plus className="w-4 h-4 text-[var(--brand-green)] group-hover:scale-110 transition-transform" />
                      {getProductName(pid)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart CTA */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => addToCart({ id: `seed-${expandedData.id}`, name: `${expandedData.name} Seeds`, price: 150, image: expandedData.image, category: 'Seeds' })}
                  className="btn-primary flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> Add Seeds (₹150)
                </button>
                <button
                  onClick={() => setExpandedPlant(null)}
                  className="px-4 py-3 text-sm text-[var(--brand-text-secondary)] hover:text-[var(--brand-text)] transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
