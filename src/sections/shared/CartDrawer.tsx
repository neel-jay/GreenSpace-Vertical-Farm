import { useState } from 'react';
import { X, ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../../context/CartContext';
import { CheckoutSection } from '../CheckoutSection';
import { OptimizedImage } from './OptimizedImage';

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isCartOpen) return null;

  if (showCheckout) {
    return (
      <CheckoutSection onClose={() => {
        setShowCheckout(false);
        setIsCartOpen(false);
      }} />
    );
  }

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-md animate-fade-in-up"
        onClick={() => setIsCartOpen(false)}
        role="presentation"
        aria-hidden="true"
      />
      <div 
        className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col animate-slide-in-right glass-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/30">
          <h2 className="text-xl font-bold text-[var(--brand-text)]">Your Cart</h2>
          <button 
            onClick={() => setIsCartOpen(false)} 
            className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-[#F5F5F5] rounded-full transition-all hover:scale-110 active:scale-95"
            aria-label="Close shopping cart"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
          {items.length === 0 ? (
            <div className="text-center py-16 glass-card rounded-3xl mx-2">
              <ShoppingCart className="w-16 h-16 mx-auto text-[var(--brand-amber)]/30 mb-4" aria-hidden="true" />
              <p className="text-[var(--brand-text-secondary)] font-medium">Your cart is empty</p>
              <p className="text-xs text-[var(--brand-text-secondary)] mt-2">Add some products to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 p-4 rounded-2xl glass-card transition-all duration-300 hover:shadow-premium glass-card-hover">
                  <OptimizedImage 
                    src={item.image} 
                    alt={`GreenSpace ${item.name} — ₹${item.price.toLocaleString()}`} 
                    className="w-20 h-20 object-cover rounded-xl flex-shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-[var(--brand-text)] truncate">{item.name}</h3>
                    <p className="text-[var(--brand-green)] font-bold mt-0.5">₹{item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-1 glass-card rounded-xl p-0.5">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[var(--brand-green)]/10 transition-all hover:scale-110 active:scale-95"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold text-[var(--brand-text)]" aria-live="polite" aria-label={`Quantity of ${item.name}: ${item.quantity}`}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[var(--brand-green)]/10 transition-all hover:scale-110 active:scale-95"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <button 
                        onClick={() => {
                          toast.info('Removed from cart', { description: item.name });
                          removeFromCart(item.id);
                        }}
                        className="ml-auto p-2 text-[var(--brand-text-secondary)] hover:text-red-500 rounded-full hover:bg-red-50 transition-all hover:scale-110"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--brand-text-secondary)] mt-2 text-right">
                      Subtotal: <span className="font-semibold text-[var(--brand-text)]">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="border-t border-white/30 p-6 space-y-4 glass-panel rounded-none">
            <div className="flex justify-between text-lg font-bold text-[var(--brand-text)]">
              <span>Total</span>
              <span className="text-[var(--brand-green)]">₹{totalPrice.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => setShowCheckout(true)}
              className="w-full btn-gradient py-4 group"
            >
              <span className="flex items-center justify-center gap-2">
                Proceed to Checkout
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
