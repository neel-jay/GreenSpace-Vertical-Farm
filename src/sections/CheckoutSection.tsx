import { useState } from 'react';
import { X, CheckCircle, Package, ChevronRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useCart, type CartItem } from '../context/CartContext';

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

interface FormErrors {
  [key: string]: string;
}

interface OrderSuccess {
  id: string;
  items: CartItem[];
  total: number;
  customer: { name: string; email: string };
}

function validateForm(data: CheckoutForm): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[+]?[\d\s-]{7,15}$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  if (!data.address.trim()) {
    errors.address = 'Address is required';
  }

  if (!data.city.trim()) {
    errors.city = 'City is required';
  }

  if (!data.pincode.trim()) {
    errors.pincode = 'Pincode is required';
  } else if (!/^\d{5,6}$/.test(data.pincode)) {
    errors.pincode = 'Enter a valid 5 or 6 digit pincode';
  }

  return errors;
}

function generateOrderId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'GS-';
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

interface CheckoutSectionProps {
  onClose: () => void;
}

// Confetti component for success state
function Confetti() {
  const colors = ['[var(--brand-green)]', '[var(--brand-green-dark)]', '[var(--brand-amber)]', '[var(--brand-amber-light)]', '[var(--brand-green-light)]', '#FFD700', '#FF6B6B'];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 0.5}s`,
    duration: `${2 + Math.random() * 2}s`,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: `${4 + Math.random() * 8}px`,
    rotation: `${Math.random() * 360}deg`,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {pieces.map(piece => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            top: '-10px',
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            transform: `rotate(${piece.rotation})`,
          }}
        />
      ))}
    </div>
  );
}

export function CheckoutSection({ onClose }: CheckoutSectionProps) {
  const { items, totalPrice, clearCart } = useCart();

  const [formData, setFormData] = useState<CheckoutForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [orderSuccess, setOrderSuccess] = useState<OrderSuccess | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof CheckoutForm, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (touched[field]) {
      const fieldErrors = validateForm(updated);
      setErrors(prev => {
        const next = { ...prev };
        if (fieldErrors[field]) {
          next[field] = fieldErrors[field];
        } else {
          delete next[field];
        }
        return next;
      });
    }
  };

  const handleBlur = (field: keyof CheckoutForm) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(formData);
    setErrors(prev => {
      const next = { ...prev };
      if (fieldErrors[field]) {
        next[field] = fieldErrors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateForm(formData);

    const allTouched: Record<string, boolean> = {};
    Object.keys(formData).forEach(k => { allTouched[k] = true; });
    setTouched(allTouched);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order: OrderSuccess = {
        id: generateOrderId(),
        items: [...items],
        total: totalPrice,
        customer: { name: formData.name, email: formData.email },
      };
      setOrderSuccess(order);
      clearCart();
      setIsSubmitting(false);
      toast.success('Order placed! 🎉', { description: `Order ID: ${order.id}` });
    }, 800);
  };

  const fieldClass = (field: keyof CheckoutForm) =>
    `w-full glass-input rounded-xl px-4 py-3.5 min-h-[44px] text-[var(--brand-text)] placeholder-gray-400 focus:outline-none transition-all ${
      errors[field] && touched[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
        : 'border-transparent focus:border-[var(--brand-green)] focus:ring-2 focus:ring-[var(--brand-green)]/10'
    }`;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-md">
      <div className="glass-panel rounded-3xl shadow-premium w-full max-w-2xl max-h-[90vh] overflow-auto relative">

        {/* Confetti overlay on success */}
        {orderSuccess && <Confetti />}

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/30 sticky top-0 z-10" style={{ backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(24px)' }}>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-[var(--brand-text)]">
              {orderSuccess ? 'Order Confirmed' : 'Checkout'}
            </h2>
            {!orderSuccess && (
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--brand-green)] bg-[var(--brand-green)]/10 px-3 py-1 rounded-full">
                  <Package className="w-3 h-3" />
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-[#F5F5F5] rounded-full transition-all hover:scale-110"
          >
            <X size={20} />
          </button>
        </div>

        {/* Success State */}
        {orderSuccess ? (
          <div className="p-8 sm:p-10 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-[var(--brand-green)]/10 rounded-full flex items-center justify-center animate-scale-in">
              <CheckCircle className="w-14 h-14 text-[var(--brand-green)]" />
            </div>
            <h3 className="text-3xl font-bold mb-2 text-[var(--brand-text)]">Order Placed! 🎉</h3>
            <p className="text-[var(--brand-text-secondary)] mb-6">
              Thank you, <span className="font-semibold text-[var(--brand-text)]">{orderSuccess.customer.name}</span>!
              Your fresh greens will be on their way soon.
            </p>
            
            <div className="glass-card rounded-2xl px-8 py-4 mb-8 inline-block">
              <p className="text-sm text-[var(--brand-text-secondary)] mb-1">Order ID</p>
              <p className="text-2xl font-bold text-[var(--brand-green)] tracking-wider">
                {orderSuccess.id}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 text-left mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-[var(--brand-green)]" />
                <span className="font-semibold text-[var(--brand-text)]">Order Summary</span>
              </div>
              <div className="space-y-3 text-sm">
                {orderSuccess.items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-[var(--brand-text-secondary)]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-[var(--brand-text)]">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/30 mt-4 pt-4 flex justify-between font-bold text-lg">
                <span className="text-[var(--brand-text)]">Total</span>
                <span className="text-[var(--brand-green)]">₹{orderSuccess.total.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-[var(--brand-text-secondary)] text-sm mb-6">
              <Sparkles className="w-4 h-4 inline mr-1 text-[var(--brand-amber)]" />
              A confirmation email will be sent to <span className="font-medium text-[var(--brand-text)]">{orderSuccess.customer.email}</span>
            </p>

            <button 
              onClick={onClose} 
              className="btn-gradient px-10 py-4 group"
            >
              <span className="flex items-center gap-2">
                Continue Shopping
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            {/* Stepper */}
            <div className="flex items-center gap-2 mb-6 px-1">
              {['Cart', 'Checkout', 'Confirmation'].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    i === 1 ? 'bg-[var(--brand-green)] text-white shadow-md shadow-[var(--brand-green)]/20' : 'bg-[var(--brand-surface)] text-[var(--brand-text-secondary)] border border-[var(--brand-border)]'
                  } ${i < 1 ? 'bg-[var(--brand-green)]/10 text-[var(--brand-green)]' : ''}`}>
                    {i + 1}
                  </div>
                  <span className={`text-xs font-medium ${i === 1 ? 'text-[var(--brand-green)]' : 'text-[var(--brand-text-secondary)]'}`}>{step}</span>
                  {i < 2 && <div className="w-6 h-px bg-[var(--brand-border)]" />}
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="glass-card rounded-3xl p-4 mb-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2 text-[var(--brand-text)]">
                <Package className="w-4 h-4 text-[var(--brand-green)]" />
                Order Summary ({items.length} {items.length === 1 ? 'item' : 'items'})
              </h3>
              <div className="space-y-2 text-sm">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-[var(--brand-text-secondary)]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-[var(--brand-text)]">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/30 mt-3 pt-3 flex justify-between font-bold">
                <span className="text-[var(--brand-text)]">Total</span>
                <span className="text-[var(--brand-green)]">₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={formData.name}
                  onChange={e => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  className={fieldClass('name')}
                  placeholder="John Doe"
                />
                {errors.name && touched.name && (
                  <p className="text-red-500 text-xs mt-1" role="alert">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={formData.email}
                  onChange={e => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  className={fieldClass('email')}
                  placeholder="john@example.com"
                />
                {errors.email && touched.email && (
                  <p className="text-red-500 text-xs mt-1" role="alert">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={e => handleChange('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  className={fieldClass('phone')}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && touched.phone && (
                  <p className="text-red-500 text-xs mt-1" role="alert">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={formData.address}
                  onChange={e => handleChange('address', e.target.value)}
                  onBlur={() => handleBlur('address')}
                  className={fieldClass('address')}
                  placeholder="123 Main Street, Apartment 4B"
                />
                {errors.address && touched.address && (
                  <p className="text-red-500 text-xs mt-1" role="alert">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="checkout-city" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={formData.city}
                    onChange={e => handleChange('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={fieldClass('city')}
                    placeholder="Pune"
                  />
                  {errors.city && touched.city && (
                    <p className="text-red-500 text-xs mt-1" role="alert">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-pincode" className="block text-sm font-medium text-[var(--brand-text-secondary)] mb-1.5">
                    Pincode <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    value={formData.pincode}
                    onChange={e => handleChange('pincode', e.target.value)}
                    onBlur={() => handleBlur('pincode')}
                    className={fieldClass('pincode')}
                    placeholder="411001"
                    maxLength={6}
                  />
                  {errors.pincode && touched.pincode && (
                    <p className="text-red-500 text-xs mt-1" role="alert">{errors.pincode}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gradient py-4 mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Place Order — ₹{totalPrice.toLocaleString()}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
