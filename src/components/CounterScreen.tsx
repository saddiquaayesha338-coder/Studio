import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useState, type DragEvent, type PointerEvent, type RefObject } from 'react';
import {
  PRODUCTS,
  type CartEntry,
  type Product,
} from '../data/catalog';
import { PinkWireBasket } from './PinkWireBasket';
import { BoutiqueImage, ProductArtwork } from './ProductArtwork';
import { TopNav, type ScreenId } from './TopNav';

interface CounterScreenProps {
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  paddedCount: string;
  scrollY: number;
  dragActive: boolean;
  onOpenDrawer: () => void;
  trackRef: RefObject<HTMLDivElement | null>;
  isPaused: boolean;
  setIsPaused: (fn: (prev: boolean) => boolean) => void;
  isHoveredBelt: boolean;
  setIsHoveredBelt: (val: boolean) => void;
  nudgeBelt: (dir: number) => void;
  onTrayPointerDown: (e: PointerEvent<HTMLButtonElement>, product: Product) => void;
  onTrayClick: (product: Product) => void;
  cart: CartEntry[];
  totalItemsCount: number;
  displayTotal: number;
  isDragOver: boolean;
  setIsDragOver: (val: boolean) => void;
  basketPulse: boolean;
  onDropProduct: (e: DragEvent<HTMLDivElement>) => void;
  addItemToCart: (entry: CartEntry) => void;
  updateQty: (key: string, delta: number) => void;
  onCheckout: () => void;
}

export function CounterScreen({
  activeScreen,
  setActiveScreen,
  paddedCount,
  scrollY,
  dragActive,
  onOpenDrawer,
  trackRef,
  isPaused,
  setIsPaused,
  isHoveredBelt,
  setIsHoveredBelt,
  nudgeBelt,
  onTrayPointerDown,
  onTrayClick,
  cart,
  totalItemsCount,
  displayTotal,
  isDragOver,
  setIsDragOver,
  basketPulse,
  onDropProduct,
  addItemToCart,
  updateQty,
  onCheckout,
}: CounterScreenProps) {
  const [quickPickId, setQuickPickId] = useState(PRODUCTS[1].id);
  const beltItems = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS];
  const quickPickProduct =
    PRODUCTS.find((p) => p.id === quickPickId) || PRODUCTS[1];

  return (
    <>
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden">
        {/* Parallax Boutique Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            transform: `translate3d(0, ${Math.min(scrollY * 0.22, 120)}px, 0) scale(1.06)`,
          }}
        >
          <BoutiqueImage
            alt="Warmly lit DASOM Seoul skincare boutique interior with travertine arches and cherry blossom vase"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/85 via-warm-cream/55 to-warm-cream/92" />
        </div>

        <TopNav
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          dragActive={dragActive}
          onOpenDrawer={onOpenDrawer}
        />

        {/* Centered Hero Headline */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center my-auto py-8 md:py-10">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-light-on-surface-variant mb-2 animate-fade-up-1">
            Seoul Skin &amp; Colour
          </p>
          <h1 className="font-display text-4xl md:text-[64px] md:leading-[68px] tracking-[-0.03em] font-semibold text-light-on-surface text-balance animate-fade-up-1">
            A little more glow.
          </h1>
          <p className="mt-4 font-body text-base md:text-lg text-light-on-surface-variant text-pretty animate-fade-up-2">
            Soft rituals for skin that looks like you.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 animate-fade-up-3">
            <button
              type="button"
              onClick={() => {
                setActiveScreen('shelf');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2.5 rounded-full bg-light-surface-container/90 backdrop-blur-md border border-light-outline-variant font-label text-sm font-semibold text-light-on-surface hover:bg-light-surface-container whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Browse The Shelf
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveScreen('rituals');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:opacity-90 whitespace-nowrap shrink-0 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Explore Rituals ↗
            </button>
          </div>
        </div>

        {/* Bottom Third: Conveyor Belt on Travertine & Steel Counter */}
        <div className="relative z-20 w-full pt-4">
          <div
            className="travertine-counter border-t border-light-outline/80 backdrop-blur-md pt-6 pb-6"
            onMouseEnter={() => setIsHoveredBelt(true)}
            onMouseLeave={() => setIsHoveredBelt(false)}
          >
            <div className="chrome-rail h-2.5 w-full mb-4 opacity-85" aria-hidden="true" />

            <div className="w-full overflow-x-auto md:overflow-hidden no-scrollbar">
              <div
                ref={trackRef}
                className="flex items-end gap-6 px-6 w-max will-change-transform"
              >
                {beltItems.map((product, index) => (
                  <button
                    key={`${product.id}-${index}`}
                    type="button"
                    onPointerDown={(e) => onTrayPointerDown(e, product)}
                    onClick={() => onTrayClick(product)}
                    aria-label={`Inspect or drag ${product.name}, €${product.price}`}
                    className="group flex flex-col items-center w-48 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xl py-2 cursor-grab active:cursor-grabbing select-none touch-none"
                  >
                    <div className="relative flex flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.03]">
                      <div className="relative z-10 -mb-5 drop-shadow-md">
                        <ProductArtwork product={product} size="md" />
                      </div>
                      <div className="chrome-tray w-36 h-12 rounded-full border border-chrome-highlight/90 flex items-center justify-center">
                        <div className="w-28 h-6 rounded-full border border-chrome-shadow/25" />
                      </div>
                    </div>

                    <div className="mt-2 w-44 rounded-md bg-light-surface-container/95 backdrop-blur-sm border border-light-outline-variant px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 group-hover:border-light-primary transition-colors duration-150">
                      <span className="font-title text-[13px] font-semibold text-light-on-surface text-left leading-tight truncate">
                        {product.name}
                      </span>
                      <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums shrink-0">
                        €{product.price}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Belt Status & Controls */}
            <div className="max-w-[1360px] mx-auto px-4 md:px-8 mt-4 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container/85 backdrop-blur-md border border-light-outline-variant">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPaused || isHoveredBelt ? 'bg-mauve' : 'bg-sage-green'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface whitespace-nowrap">
                  {isPaused || isHoveredBelt ? 'Belt paused' : 'Now serving'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => nudgeBelt(-1)}
                  aria-label="Previous tray on belt"
                  className="w-10 h-10 rounded-full bg-light-surface-container/90 backdrop-blur-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Play conveyor belt' : 'Pause conveyor belt'}
                  className="w-10 h-10 rounded-full bg-light-surface-container/90 backdrop-blur-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => nudgeBelt(1)}
                  aria-label="Next tray on belt"
                  className="w-10 h-10 rounded-full bg-light-surface-container/90 backdrop-blur-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TWO-COLUMN STRIP: 02. GOOD PICKS & 03. THE TILL */}
      <main
        id="good-picks"
        className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <section className="rounded-xl bg-light-surface-container/95 backdrop-blur-md border border-light-outline-variant p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6">
            <div>
              <span className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
                02. Good Picks
              </span>
              <h2 className="mt-2 font-headline text-3xl md:text-[40px] md:leading-[44px] tracking-[-0.02em] font-semibold text-light-on-surface text-balance">
                Make it your ritual.
              </h2>
              <p className="mt-2 font-body text-sm md:text-base text-light-on-surface-variant max-w-prose">
                Drag any product from the conveyor belt into your pink wire basket, or pick a favourite below and tap Add.
              </p>
            </div>

            <PinkWireBasket
              itemCount={totalItemsCount}
              isDragOver={isDragOver}
              pulse={basketPulse}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDropProduct={onDropProduct}
            />

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-light-outline-variant">
              <label htmlFor="quick-pick-select" className="sr-only">
                Choose a product to add
              </label>
              <select
                id="quick-pick-select"
                value={quickPickId}
                onChange={(e) => setQuickPickId(e.target.value)}
                className="flex-1 min-w-[200px] rounded-full bg-light-surface-container-low border border-light-outline px-4 py-2.5 font-body text-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — €{p.price}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  addItemToCart({
                    key: `${quickPickProduct.id}-single`,
                    product: quickPickProduct,
                    title: quickPickProduct.name,
                    unitPrice: quickPickProduct.price,
                    qty: 1,
                  })
                }
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Add
              </button>
            </div>
          </section>

          <section className="rounded-xl bg-light-surface-container/95 backdrop-blur-md border border-light-outline-variant p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6">
            <div>
              <span className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
                03. The Till
              </span>
              <div className="mt-4 rounded-lg bg-light-on-surface text-warm-cream p-6 border border-light-outline/30 shadow-inner">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-blush-pink uppercase">
                    Orders Total
                  </span>
                  <span className="font-mono text-xs text-sage-green tabular-nums">
                    QTY {paddedCount}
                  </span>
                </div>
                <div className="mt-2 font-mono text-4xl font-medium text-warm-cream tabular-nums tracking-tight">
                  €{displayTotal.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              {cart.length === 0 ? (
                <p className="font-body text-sm md:text-base text-light-on-surface-variant py-4">
                  Your tray is empty. Select a bottle or balm from the belt to begin your ritual.
                </p>
              ) : (
                <ul className="divide-y divide-light-outline-variant max-h-52 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <li
                      key={item.key}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-title text-sm font-semibold text-light-on-surface truncate">
                          {item.title}
                        </p>
                        <p className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                          €{item.unitPrice.toFixed(2)} each
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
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
                          onClick={() => updateQty(item.key, 1)}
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

            <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
              <span className="font-body text-xs md:text-sm text-light-on-surface-variant">
                Complimentary Seoul gift wrap
              </span>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={onCheckout}
                className="px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Checkout
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
