import { Leaf } from 'lucide-react';

export function FloatingLeaf({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  const sizes = ['w-10 h-10', 'w-14 h-14', 'w-8 h-8', 'w-16 h-16'];
  const sizeIndex = className.length % sizes.length;
  const size = sizes[sizeIndex];
  
  return (
    <div 
      className={`absolute pointer-events-none opacity-[0.08] leaf-float ${size} ${className}`}
      style={{
        animationDuration: `${6 + (className.length % 4) * 1.5}s`,
        animationDelay: `${delay}s`,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      }}
      aria-hidden="true"
    >
      <Leaf className="w-full h-full text-[var(--brand-green)]" />
    </div>
  );
}
