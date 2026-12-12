import { useState } from 'react';
import {
  PRODUCTS,
  RITUALS,
  type CartEntry,
  type Product,
  type Ritual,
} from '../data/catalog';
import { BoutiqueImage, ProductArtwork } from './ProductArtwork';
import { TopNav, type ScreenId } from './TopNav';

interface RitualsScreenProps {
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  paddedCount: string;
  onOpenDrawer: () => void;
  openProductModal: (product: Product) => void;
  addItemToCart: (entry: CartEntry) => void;
}

export function RitualsScreen({
  activeScreen,
  setActiveScreen,
  paddedCount,
  onOpenDrawer,
  openProductModal,
  addItemToCart,
}: RitualsScreenProps) {
  const [selectedMood, setSelectedMood] = useState<Ritual['mood']>('Glass Dew');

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

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 pt-8 animate-fade-up-1">
          <span className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-light-on-surface-variant">
            03. Skin Rituals
          </span>
          <h1 className="mt-1 font-display text-3xl md:text-[40px] md:leading-[44px] tracking-[-0.02em] font-semibold text-light-on-surface text-balance">
            Three-step Seoul edits.
          </h1>
          <p className="mt-2 font-body text-sm md:text-base text-light-on-surface-variant max-w-xl">
            Curated pairings from our Hannam-dong counter—each trio comes with 15% ritual savings and complimentary linen wrapping.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase text-light-on-surface-variant mr-1">
              Skin mood:
            </span>
            {RITUALS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedMood(r.mood)}
                className={`px-4 py-2 rounded-full font-label text-xs font-semibold uppercase tracking-[0.14em] border whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  selectedMood === r.mood
                    ? 'bg-blush-pink/55 border-light-primary text-light-on-surface'
                    : 'bg-light-surface-container/80 border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {r.mood}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-10 space-y-6">
        {RITUALS.map((ritual) => {
          const steps = ritual.stepIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is Product => Boolean(p));
          const origTotal = steps.reduce((s, p) => s + p.price, 0);
          const bundleTotal = Number((origTotal * 0.85).toFixed(2));
          const isHighlighted = selectedMood === ritual.mood;

          return (
            <section
              key={ritual.id}
              className={`rounded-xl bg-light-surface-container border p-6 md:p-8 transition-all duration-300 ${
                isHighlighted
                  ? 'border-light-primary shadow-md ring-1 ring-light-primary/20'
                  : 'border-light-outline-variant shadow-sm'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-2.5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-mauve">
                    Ritual {ritual.number} · {ritual.mood}
                  </span>
                  <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                    {ritual.title}
                  </h2>
                  <p className="font-body text-sm md:text-base text-light-on-surface-variant">
                    {ritual.subtitle}
                  </p>
                  <p className="font-mono text-xs text-light-on-surface-variant pt-1">
                    {ritual.benefit}
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                  {steps.map((prod, idx) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => openProductModal(prod)}
                      className="group rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col items-center text-center hover:border-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="font-mono text-[11px] text-light-on-surface-variant mb-1">
                        STEP 0{idx + 1}
                      </span>
                      <div className="relative z-10 -mb-4">
                        <ProductArtwork product={prod} size="md" />
                      </div>
                      <div className="chrome-tray w-24 h-8 rounded-full border border-chrome-highlight" />
                      <span className="mt-2 font-title text-xs font-semibold text-light-on-surface leading-tight">
                        {prod.name}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-l border-light-outline-variant pt-4 lg:pt-0 lg:pl-6">
                  <div className="lg:text-right">
                    <span className="font-mono text-xs text-light-on-surface-variant line-through mr-2 tabular-nums">
                      €{origTotal.toFixed(2)}
                    </span>
                    <span className="font-mono text-2xl font-medium text-light-on-surface tabular-nums">
                      €{bundleTotal.toFixed(2)}
                    </span>
                    <p className="font-mono text-[11px] text-mauve mt-0.5 uppercase">
                      Save 15% as ritual
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addItemToCart({
                        key: `ritual-${ritual.id}`,
                        product: steps[0],
                        title: `${ritual.title} (3-Piece Set)`,
                        unitPrice: bundleTotal,
                        qty: 1,
                      })
                    }
                    className="w-full lg:w-auto px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    Add Ritual ↗
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
