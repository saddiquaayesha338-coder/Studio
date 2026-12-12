import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type PointerEvent,
} from 'react';
import { BasketDrawer } from './components/BasketDrawer';
import { BoutiqueScreen } from './components/BoutiqueScreen';
import { CounterScreen } from './components/CounterScreen';
import { ProductArtwork } from './components/ProductArtwork';
import { ProductModal, type BundleChoiceId } from './components/ProductModal';
import { ReceiptModal } from './components/ReceiptModal';
import { RitualsScreen } from './components/RitualsScreen';
import { ShelfScreen } from './components/ShelfScreen';
import type { ScreenId } from './components/TopNav';
import {
  PRODUCTS,
  type CartEntry,
  type Product,
  type ReceiptSnapshot,
} from './data/catalog';

interface DragState {
  product: Product;
  startX: number;
  startY: number;
  x: number;
  y: number;
  active: boolean;
}

const CART_STORAGE_KEY = 'dasom_cart_v1';
const RECEIPTS_STORAGE_KEY = 'dasom_receipts_v1';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('counter');
  const [cart, setCart] = useState<CartEntry[]>(() =>
    loadStored<CartEntry[]>(CART_STORAGE_KEY, []),
  );
  const [savedReceipts, setSavedReceipts] = useState<ReceiptSnapshot[]>(() =>
    loadStored<ReceiptSnapshot[]>(RECEIPTS_STORAGE_KEY, []),
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bundleChoice, setBundleChoice] = useState<BundleChoiceId>('single');
  const [showDrawer, setShowDrawer] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptSnapshot, setReceiptSnapshot] =
    useState<ReceiptSnapshot | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredBelt, setIsHoveredBelt] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [basketPulse, setBasketPulse] = useState(false);
  const [displayTotal, setDisplayTotal] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [isOverFloatingBasket, setIsOverFloatingBasket] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const itemWidth = 216;
  const loopWidth = PRODUCTS.length * itemWidth;

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        RECEIPTS_STORAGE_KEY,
        JSON.stringify(savedReceipts),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [savedReceipts]);

  useEffect(() => {
    isPausedRef.current =
      activeScreen !== 'counter' ||
      isPaused ||
      isHoveredBelt ||
      Boolean(selectedProduct) ||
      showReceipt ||
      showDrawer ||
      Boolean(dragState && dragState.active);
  }, [
    activeScreen,
    isPaused,
    isHoveredBelt,
    selectedProduct,
    showReceipt,
    showDrawer,
    dragState,
  ]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerFeedback = useCallback((label: string) => {
    setBasketPulse(true);
    setToastMsg(label);
    window.setTimeout(() => setBasketPulse(false), 450);
    window.setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const addItemToCart = useCallback(
    (entry: CartEntry) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.key === entry.key);
        if (idx > -1) {
          const copy = [...prev];
          copy[idx] = { ...copy[idx], qty: copy[idx].qty + entry.qty };
          return copy;
        }
        return [...prev, entry];
      });
      triggerFeedback(`Added ${entry.title}`);
    },
    [triggerFeedback],
  );

  // Pointer drag & drop from conveyor belt to basket
  useEffect(() => {
    if (!dragState) return;

    const handlePointerMove = (e: globalThis.PointerEvent) => {
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      const movedEnough = dragState.active || Math.hypot(dx, dy) > 8;
      if (movedEnough) {
        suppressClickRef.current = true;
        const el = document.elementFromPoint(e.clientX, e.clientY);
        setIsDragOver(Boolean(el && el.closest('[data-basket-drop="true"]')));
        setIsOverFloatingBasket(
          Boolean(el && el.closest('[data-floating-basket="true"]')),
        );
      }
      setDragState((prev) =>
        prev
          ? { ...prev, x: e.clientX, y: e.clientY, active: movedEnough }
          : null,
      );
    };

    const handlePointerUp = (e: globalThis.PointerEvent) => {
      if (dragState.active) {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const dropTarget =
          el &&
          el.closest('[data-basket-drop="true"], [data-floating-basket="true"]');
        if (dropTarget) {
          const prod = dragState.product;
          addItemToCart({
            key: `${prod.id}-single`,
            product: prod,
            title: prod.name,
            unitPrice: prod.price,
            qty: 1,
          });
        }
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
      setIsDragOver(false);
      setIsOverFloatingBasket(false);
      setDragState(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [dragState, addItemToCart]);

  // Continuous conveyor belt RAF
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      if (!isPausedRef.current && !prefersReduced) {
        offsetRef.current = (offsetRef.current + dt * 0.042) % loopWidth;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [loopWidth]);

  const nudgeBelt = (dir: number) => {
    offsetRef.current =
      (offsetRef.current + dir * itemWidth + loopWidth) % loopWidth;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
    }
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart],
  );
  const totalItemsCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  useEffect(() => {
    const start = displayTotal;
    const end = cartTotal;
    if (Math.abs(start - end) < 0.01) {
      setDisplayTotal(end);
      return;
    }
    const duration = 380;
    const startTime = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayTotal(start + (end - start) * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [cartTotal]);

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setBundleChoice('single');
  };

  const switchProduct = (dir: number) => {
    if (!selectedProduct) return;
    const idx = PRODUCTS.findIndex((p) => p.id === selectedProduct.id);
    const nextIdx = (idx + dir + PRODUCTS.length) % PRODUCTS.length;
    setSelectedProduct(PRODUCTS[nextIdx]);
    setBundleChoice('single');
  };

  const openCheckoutReceipt = (customCart: CartEntry[] | null = null) => {
    const items = customCart || cart;
    if (!items.length) return;
    const total = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const snap: ReceiptSnapshot = {
      id: `DSM-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items,
      total,
    };
    setReceiptSnapshot(snap);
    setShowDrawer(false);
    setShowReceipt(true);
  };

  const saveReceiptAndPrint = () => {
    if (receiptSnapshot) {
      setSavedReceipts((prev) => {
        if (prev.some((r) => r.id === receiptSnapshot.id)) return prev;
        return [receiptSnapshot, ...prev];
      });
    }
    triggerFeedback('Beauty receipt saved to Boutique archive');
    window.setTimeout(() => {
      if (window.print) window.print();
    }, 220);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showReceipt) setShowReceipt(false);
        else if (selectedProduct) setSelectedProduct(null);
        else if (showDrawer) setShowDrawer(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProduct, showReceipt, showDrawer]);

  const handleTrayPointerDown = (
    e: PointerEvent<HTMLButtonElement>,
    product: Product,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setDragState({
      product,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      active: false,
    });
  };

  const handleTrayClick = (product: Product) => {
    if (suppressClickRef.current) return;
    openProductModal(product);
  };

  const handleDropProduct = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const id = e.dataTransfer.getData('text/plain');
    const prod = PRODUCTS.find((p) => p.id === id);
    if (prod) {
      addItemToCart({
        key: `${prod.id}-single`,
        product: prod,
        title: prod.name,
        unitPrice: prod.price,
        qty: 1,
      });
    }
  };

  const paddedCount = String(totalItemsCount).padStart(2, '0');

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {activeScreen === 'counter' && (
        <CounterScreen
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          scrollY={scrollY}
          dragActive={Boolean(dragState?.active)}
          onOpenDrawer={() => setShowDrawer(true)}
          trackRef={trackRef}
          isPaused={isPaused}
          setIsPaused={setIsPaused}
          isHoveredBelt={isHoveredBelt}
          setIsHoveredBelt={setIsHoveredBelt}
          nudgeBelt={nudgeBelt}
          onTrayPointerDown={handleTrayPointerDown}
          onTrayClick={handleTrayClick}
          cart={cart}
          totalItemsCount={totalItemsCount}
          displayTotal={displayTotal}
          isDragOver={isDragOver}
          setIsDragOver={setIsDragOver}
          basketPulse={basketPulse}
          onDropProduct={handleDropProduct}
          addItemToCart={addItemToCart}
          updateQty={updateQty}
          onCheckout={() => openCheckoutReceipt()}
        />
      )}

      {activeScreen === 'shelf' && (
        <ShelfScreen
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          onOpenDrawer={() => setShowDrawer(true)}
          openProductModal={openProductModal}
          addItemToCart={addItemToCart}
        />
      )}

      {activeScreen === 'rituals' && (
        <RitualsScreen
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          onOpenDrawer={() => setShowDrawer(true)}
          openProductModal={openProductModal}
          addItemToCart={addItemToCart}
        />
      )}

      {activeScreen === 'boutique' && (
        <BoutiqueScreen
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          paddedCount={paddedCount}
          onOpenDrawer={() => setShowDrawer(true)}
          savedReceipts={savedReceipts}
          onViewReceipt={(rec) => {
            setReceiptSnapshot(rec);
            setShowReceipt(true);
          }}
        />
      )}

      {/* Floating Basket Drop Dock & Drag Ghost */}
      {dragState && dragState.active && (
        <>
          <div
            data-floating-basket="true"
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-40 rounded-xl px-6 py-4 backdrop-blur-md border shadow-2xl flex items-center gap-4 transition-all duration-150 ${
              isOverFloatingBasket
                ? 'bg-blush-pink/95 border-light-primary scale-105 text-light-on-surface'
                : 'bg-light-surface-container/95 border-light-outline text-light-on-surface'
            }`}
          >
            <div className="w-12 h-10 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 110 75" className="w-12 h-9" aria-hidden="true">
                <path
                  d="M28 24 C28 10, 48 10, 48 24"
                  fill="none"
                  stroke="#B97A95"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M62 24 C62 10, 82 10, 82 24"
                  fill="none"
                  stroke="#B97A95"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="12"
                  y="23"
                  width="86"
                  height="6"
                  rx="3"
                  fill="#E9B8C4"
                  stroke="#B97A95"
                  strokeWidth="1.5"
                />
                <path
                  d="M18 29 L26 64 Q27 68 32 68 L78 68 Q83 68 84 64 L92 29 Z"
                  fill="rgba(233, 184, 196, 0.25)"
                  stroke="#B97A95"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-base font-semibold text-light-on-surface">
                {isOverFloatingBasket
                  ? `Drop ${dragState.product.name} in basket`
                  : 'Drop here to add to basket'}
              </span>
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                {paddedCount} {totalItemsCount === 1 ? 'ITEM' : 'ITEMS'} · €
                {cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <div
            className="fixed z-50 pointer-events-none flex flex-col items-center"
            style={{
              left: `${dragState.x}px`,
              top: `${dragState.y}px`,
              transform: 'translate(-50%, -60%) scale(1.06) rotate(-3deg)',
            }}
          >
            <div className="relative z-10 -mb-4 drop-shadow-xl">
              <ProductArtwork product={dragState.product} size="md" />
            </div>
            <div className="chrome-tray w-32 h-10 rounded-full border border-chrome-highlight/90" />
          </div>
        </>
      )}

      {/* Slide-Over Basket Drawer */}
      {showDrawer && (
        <BasketDrawer
          cart={cart}
          paddedCount={paddedCount}
          cartTotal={cartTotal}
          onClose={() => setShowDrawer(false)}
          onBrowseShelf={() => {
            setShowDrawer(false);
            setActiveScreen('shelf');
          }}
          onUpdateQty={updateQty}
          onCheckout={() => openCheckoutReceipt()}
        />
      )}

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-6 py-2.5 rounded-full bg-light-on-surface text-warm-cream font-label text-sm font-semibold shadow-lg whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          bundleChoice={bundleChoice}
          setBundleChoice={setBundleChoice}
          onClose={() => setSelectedProduct(null)}
          onSwitchProduct={switchProduct}
          onAddToCart={addItemToCart}
          onBuyNow={(entry) => {
            const nextCart = (() => {
              const idx = cart.findIndex((i) => i.key === entry.key);
              if (idx > -1) {
                const copy = [...cart];
                copy[idx] = { ...copy[idx], qty: copy[idx].qty + entry.qty };
                return copy;
              }
              return [...cart, entry];
            })();
            addItemToCart(entry);
            setSelectedProduct(null);
            openCheckoutReceipt(nextCart);
          }}
        />
      )}

      {/* Thermal Beauty Receipt */}
      {showReceipt && receiptSnapshot && (
        <ReceiptModal
          receipt={receiptSnapshot}
          onSaveAndPrint={saveReceiptAndPrint}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
}
