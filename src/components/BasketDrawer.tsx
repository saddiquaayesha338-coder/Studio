import { X } from 'lucide-react';
import type { CartEntry } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface BasketDrawerProps {
  cart: CartEntry[];
  paddedCount: string;
  cartTotal: number;
  onClose: () => void;
  onBrowseShelf: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onCheckout: () => void;
}

export function BasketDrawer({
  cart,
  paddedCount,
  cartTotal,
  onClose,
  onBrowseShelf,
  onUpdateQty,
  onCheckout,
}: BasketDrawerProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping basket drawer"
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/35 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="animate-drawer-in w-full max-w-md h-full bg-light-surface-container border-l border-light-outline-variant p-6 md:p-8 flex flex-col justify-between shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
          <div>
            <span className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
              03. The Till
            </span>
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface tabular-nums">
              Your Basket ({paddedCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close basket"
            className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <p className="font-body text-sm md:text-base text-light-on-surface-variant max-w-xs">
                Your wire basket is empty. Pick a tray from the belt or explore The Shelf.
              </p>
              <button
                type="button"
                onClick={onBrowseShelf}
                className="px-6 py-2.5 rounded-full border border-light-outline font-label text-sm font-semibold text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Browse The Shelf
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant">
              {cart.map((item) => (
                <li key={item.key} className="py-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full chrome-tray flex items-center justify-center shrink-0">
                    <ProductArtwork product={item.product} size="xs" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-sm font-semibold text-light-on-surface truncate">
                      {item.title}
                    </p>
                    <p className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      €{item.unitPrice.toFixed(2)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      aria-label={`Decrease ${item.title}`}
                      className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-mono text-xs tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      aria-label={`Increase ${item.title}`}
                      className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-4 border-t border-light-outline-variant space-y-4">
          <div className="rounded-lg bg-light-on-surface text-warm-cream p-4 flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.18em] text-blush-pink uppercase">
              Orders Total
            </span>
            <span className="font-mono text-2xl font-medium tabular-nums">
              €{cartTotal.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={onCheckout}
            className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Print Beauty Receipt ↗
          </button>
        </div>
      </aside>
    </div>
  );
}
