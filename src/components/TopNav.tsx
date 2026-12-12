import { ShoppingBasket } from 'lucide-react';

export type ScreenId = 'counter' | 'shelf' | 'rituals' | 'boutique';

interface TopNavProps {
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  paddedCount: string;
  dragActive?: boolean;
  onOpenDrawer: () => void;
}

const TABS: { id: ScreenId; label: string }[] = [
  { id: 'counter', label: 'Counter' },
  { id: 'shelf', label: 'The Shelf' },
  { id: 'rituals', label: 'Rituals' },
  { id: 'boutique', label: 'Boutique' },
];

export function TopNav({
  activeScreen,
  setActiveScreen,
  paddedCount,
  dragActive = false,
  onOpenDrawer,
}: TopNavProps) {
  return (
    <header className="relative z-30 w-full max-w-[1360px] mx-auto px-4 md:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-4 md:gap-8">
      <button
        type="button"
        onClick={() => {
          setActiveScreen('counter');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="font-headline text-xl font-light tracking-[0.28em] uppercase text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm px-1 py-1"
      >
        DASOM
      </button>

      <nav
        aria-label="Boutique screens"
        className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-center"
      >
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container/80 backdrop-blur-md border border-light-outline-variant shadow-sm overflow-x-auto max-w-full no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveScreen(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-4 py-2 rounded-full font-label text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      <button
        type="button"
        onClick={onOpenDrawer}
        data-basket-drop="true"
        className={`order-2 lg:order-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-full backdrop-blur-md border font-label text-sm font-semibold whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-150 ${
          dragActive
            ? 'bg-blush-pink/90 border-light-primary text-light-on-surface scale-105 shadow-md'
            : 'bg-light-surface-container/85 border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
        }`}
      >
        <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="tabular-nums">Basket ({paddedCount})</span>
      </button>
    </header>
  );
}
