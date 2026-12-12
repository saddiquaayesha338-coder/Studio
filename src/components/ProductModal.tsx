import { Star, X } from 'lucide-react';
import { useMemo } from 'react';
import {
  PRODUCTS,
  type CartEntry,
  type Product,
} from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

export type BundleChoiceId = 'single' | 'duo' | 'pair' | 'kit';

interface ProductModalProps {
  product: Product;
  bundleChoice: BundleChoiceId;
  setBundleChoice: (choice: BundleChoiceId) => void;
  onClose: () => void;
  onSwitchProduct: (dir: number) => void;
  onAddToCart: (entry: CartEntry) => void;
  onBuyNow: (entry: CartEntry) => void;
}

export function ProductModal({
  product,
  bundleChoice,
  setBundleChoice,
  onClose,
  onSwitchProduct,
  onAddToCart,
  onBuyNow,
}: ProductModalProps) {
  const bundleOptions = useMemo(() => {
    const partner =
      product.id === 'rice-milk-essence'
        ? PRODUCTS.find((p) => p.id === 'soft-melt-balm')!
        : PRODUCTS.find((p) => p.id === 'rice-milk-essence')!;
    const third = PRODUCTS.find((p) => p.id === 'pink-plum-serum')!;
    const pairOrig = product.price + partner.price;
    const kitOrig =
      product.price +
      partner.price +
      (product.id === 'pink-plum-serum' ? 22 : third.price);

    return [
      {
        id: 'single' as const,
        title: 'One product',
        origPrice: null as number | null,
        price: product.price,
        entry: {
          key: `${product.id}-single`,
          product,
          title: product.name,
          unitPrice: product.price,
          qty: 1,
        },
      },
      {
        id: 'duo' as const,
        title: 'Two of this product (save 10%)',
        origPrice: product.price * 2,
        price: Number((product.price * 2 * 0.9).toFixed(2)),
        entry: {
          key: `${product.id}-duo`,
          product,
          title: `${product.name} × 2`,
          unitPrice: Number((product.price * 2 * 0.9).toFixed(2)),
          qty: 1,
        },
      },
      {
        id: 'pair' as const,
        title: `Pair with ${partner.name} (save 10%)`,
        origPrice: pairOrig,
        price: Number((pairOrig * 0.9).toFixed(2)),
        entry: {
          key: `${product.id}-pair`,
          product,
          title: `${product.name} + ${partner.name}`,
          unitPrice: Number((pairOrig * 0.9).toFixed(2)),
          qty: 1,
        },
      },
      {
        id: 'kit' as const,
        title: 'The Daily Glow Kit (save 15%)',
        origPrice: kitOrig,
        price: Number((kitOrig * 0.85).toFixed(2)),
        entry: {
          key: `${product.id}-kit`,
          product,
          title: `Daily Glow Kit (${product.name})`,
          unitPrice: Number((kitOrig * 0.85).toFixed(2)),
          qty: 1,
        },
      },
    ];
  }, [product]);

  const activeBundle =
    bundleOptions.find((b) => b.id === bundleChoice) || bundleOptions[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-light-on-surface/35 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-xl md:rounded-xl bg-light-surface-container border border-light-outline-variant shadow-2xl p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <div
            className={`rounded-lg bg-gradient-to-br ${product.pastelBg} border border-light-outline-variant p-6 flex flex-col items-center justify-between min-h-[300px]`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-light-on-surface-variant self-start">
              01 / Tray View
            </span>
            <div className="my-4 flex flex-col items-center">
              <div className="relative z-10 -mb-7 drop-shadow-lg">
                <ProductArtwork product={product} size="lg" />
              </div>
              <div className="chrome-tray w-56 h-16 rounded-full border border-chrome-highlight/90 flex items-center justify-center">
                <div className="w-44 h-8 rounded-full border border-chrome-shadow/25" />
              </div>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-light-on-surface-variant text-center">
              The DASOM Kit · Served on silver
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
                {product.category} · {product.volume}
              </p>
              <h2
                id="modal-product-title"
                className="mt-1 font-headline text-3xl md:text-[36px] md:leading-[40px] font-semibold text-light-on-surface"
              >
                {product.name}
              </h2>
              <p className="mt-1.5 font-body text-sm md:text-base text-light-on-surface-variant">
                {product.tagline}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-light-on-surface-variant">
                <div className="inline-flex items-center gap-1.5">
                  <Star
                    className="w-4 h-4 text-mauve fill-mauve"
                    aria-hidden="true"
                  />
                  <span className="font-mono font-medium text-light-on-surface tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <span>Sample rating</span>
                </div>
                <span aria-hidden="true">·</span>
                <div className="inline-flex items-center gap-2">
                  <div className="flex -space-x-2" aria-hidden="true">
                    <span className="w-4 h-4 rounded-full bg-blush-pink border border-light-surface-container" />
                    <span className="w-4 h-4 rounded-full bg-sage-green border border-light-surface-container" />
                    <span className="w-4 h-4 rounded-full bg-mauve border border-light-surface-container" />
                  </div>
                  <span>The DASOM community</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-light-on-surface-variant mb-2">
                  Bundle &amp; save
                </p>
                <div
                  className="grid grid-cols-1 gap-2"
                  role="radiogroup"
                  aria-label="Bundle options"
                >
                  {bundleOptions.map((opt) => {
                    const active = opt.id === bundleChoice;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setBundleChoice(opt.id)}
                        className={`w-full text-left rounded-md px-4 py-2.5 border flex items-center justify-between gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          active
                            ? 'bg-light-primary-container/60 border-light-primary'
                            : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-outline'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              active
                                ? 'border-light-primary'
                                : 'border-light-outline'
                            }`}
                          >
                            {active && (
                              <span className="w-2 h-2 rounded-full bg-light-primary" />
                            )}
                          </span>
                          <span className="font-body text-sm font-medium text-light-on-surface">
                            {opt.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums shrink-0">
                          {opt.origPrice !== null && (
                            <span className="line-through text-light-on-surface-variant">
                              €{opt.origPrice.toFixed(2)}
                            </span>
                          )}
                          <span className="font-semibold text-light-on-surface">
                            €{opt.price.toFixed(2)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(activeBundle.entry);
                    onClose();
                  }}
                  className="flex-1 min-w-[140px] py-3 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold whitespace-nowrap hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Add to Cart ↗
                </button>
                <button
                  type="button"
                  onClick={() => onBuyNow(activeBundle.entry)}
                  className="flex-1 min-w-[140px] py-3 px-6 rounded-full bg-light-surface-container border border-light-outline text-light-on-surface font-label text-sm font-semibold whitespace-nowrap hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Buy Now ↗
                </button>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => onSwitchProduct(-1)}
                  className="px-3.5 py-1.5 rounded-full border border-light-outline-variant font-mono text-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchProduct(1)}
                  className="px-3.5 py-1.5 rounded-full border border-light-outline-variant font-mono text-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-light-outline-variant">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant mb-4">
            The beauty notes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4">
              <h3 className="font-title text-base font-semibold text-light-on-surface mb-1">
                Ingredients
              </h3>
              <p className="font-body text-sm text-light-on-surface-variant">
                {product.notes.ingredients}
              </p>
            </div>
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4">
              <h3 className="font-title text-base font-semibold text-light-on-surface mb-1">
                How to use
              </h3>
              <p className="font-body text-sm text-light-on-surface-variant">
                {product.notes.howToUse}
              </p>
            </div>
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4">
              <h3 className="font-title text-base font-semibold text-light-on-surface mb-1">
                Skin type
              </h3>
              <p className="font-body text-sm text-light-on-surface-variant">
                {product.notes.skinType}
              </p>
            </div>
          </div>

          <p className="mt-6 font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant mb-4">
            Sample reviews
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((rev, i) => (
              <blockquote
                key={i}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4"
              >
                <p className="font-body text-sm text-light-on-surface">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-xs text-light-on-surface-variant">
                  — {rev.author}, {rev.city}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
