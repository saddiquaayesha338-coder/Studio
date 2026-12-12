import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  type CartEntry,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { BoutiqueImage, ProductArtwork } from './ProductArtwork';
import { TopNav, type ScreenId } from './TopNav';

interface ShelfScreenProps {
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  paddedCount: string;
  onOpenDrawer: () => void;
  openProductModal: (product: Product) => void;
  addItemToCart: (entry: CartEntry) => void;
}

type ShelfFilter = 'ALL' | ProductCategory;

export function ShelfScreen({
  activeScreen,
  setActiveScreen,
  paddedCount,
  onOpenDrawer,
  openProductModal,
  addItemToCart,
}: ShelfScreenProps) {
  const [shelfFilter, setShelfFilter] = useState<ShelfFilter>('ALL');

  const filteredShelf = useMemo(() => {
    if (shelfFilter === 'ALL') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === shelfFilter);
  }, [shelfFilter]);

  const skincareCount = PRODUCTS.filter((p) => p.category === 'SKINCARE').length;
  const colourCount = PRODUCTS.filter((p) => p.category === 'COLOUR').length;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative overflow-hidden border-b border-light-outline-variant pb-8">
        <BoutiqueImage
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/85 to-warm-cream" />
        <TopNav
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          onOpenDrawer={onOpenDrawer}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 pt-8 flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-up-1">
          <div>
            <span className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-light-on-surface-variant">
              02. The Shelf
            </span>
            <h1 className="mt-1 font-display text-3xl md:text-[40px] md:leading-[44px] tracking-[-0.02em] font-semibold text-light-on-surface text-balance">
              Every bottle on silver.
            </h1>
            <p className="mt-2 font-body text-sm md:text-base text-light-on-surface-variant max-w-xl">
              Tap any tray to inspect formulas, ingredients, and bundle pricing, or add straight to your basket.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter products by category"
            className="inline-flex items-center gap-2 self-start md:self-auto flex-wrap"
          >
            {[
              { id: 'ALL' as const, label: `All (${PRODUCTS.length})` },
              { id: 'SKINCARE' as const, label: `Skincare (${skincareCount})` },
              { id: 'COLOUR' as const, label: `Colour (${colourCount})` },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setShelfFilter(cat.id)}
                className={`px-4 py-2 rounded-full font-label text-xs font-semibold uppercase tracking-[0.14em] border whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  shelfFilter === cat.id
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container/85 text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredShelf.map((product) => (
          <article
            key={product.id}
            className="group rounded-xl bg-light-surface-container border border-light-outline-variant p-4 flex flex-col justify-between shadow-sm hover:border-light-outline transition-all duration-300"
          >
            <button
              type="button"
              onClick={() => openProductModal(product)}
              className={`w-full rounded-lg bg-gradient-to-br ${product.pastelBg} border border-light-outline-variant/60 py-6 px-4 flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary`}
            >
              <div className="flex w-full items-center justify-between font-mono text-[11px] text-light-on-surface-variant mb-2">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.volume}</span>
              </div>
              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-2">
                <div className="relative z-10 -mb-5 drop-shadow-md flex justify-center">
                  <ProductArtwork product={product} size="md" />
                </div>
                <div className="chrome-tray w-36 h-11 rounded-full border border-chrome-highlight/90 flex items-center justify-center">
                  <div className="w-28 h-5 rounded-full border border-chrome-shadow/25" />
                </div>
              </div>
            </button>

            <div className="pt-4 flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-title text-base font-semibold text-light-on-surface">
                    {product.name}
                  </h2>
                  <span className="font-mono text-sm font-medium text-light-on-surface tabular-nums shrink-0">
                    €{product.price}
                  </span>
                </div>
                <p className="mt-1 font-body text-xs text-light-on-surface-variant line-clamp-2">
                  {product.tagline}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openProductModal(product)}
                  className="flex-1 py-2.5 rounded-full border border-light-outline-variant font-label text-xs font-semibold uppercase tracking-[0.12em] text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Inspect
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItemToCart({
                      key: `${product.id}-single`,
                      product,
                      title: product.name,
                      unitPrice: product.price,
                      qty: 1,
                    })
                  }
                  className="px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  + Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}
