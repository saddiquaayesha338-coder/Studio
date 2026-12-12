import type { ReceiptSnapshot } from '../data/catalog';
import { BoutiqueImage } from './ProductArtwork';
import { TopNav, type ScreenId } from './TopNav';

interface BoutiqueScreenProps {
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  paddedCount: string;
  onOpenDrawer: () => void;
  savedReceipts: ReceiptSnapshot[];
  onViewReceipt: (receipt: ReceiptSnapshot) => void;
}

export function BoutiqueScreen({
  activeScreen,
  setActiveScreen,
  paddedCount,
  onOpenDrawer,
  savedReceipts,
  onViewReceipt,
}: BoutiqueScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        paddedCount={paddedCount}
        onOpenDrawer={onOpenDrawer}
      />

      <main className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-10 space-y-8 animate-fade-up-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Editorial Photo Card */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-sm relative min-h-[380px] lg:min-h-[520px]">
            <BoutiqueImage
              alt="DASOM Seoul Boutique travertine arches and cherry blossom branch"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-light-surface-container/90 backdrop-blur-md border border-light-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
                  Flagship Counter
                </p>
                <p className="font-title text-base font-semibold text-light-on-surface">
                  Itaewon-ro 54-gil, Hannam-dong, Seoul
                </p>
              </div>
              <span className="font-mono text-xs text-light-on-surface-variant">
                Open daily · 11:00–20:00 KST
              </span>
            </div>
          </div>

          {/* Boutique Philosophy & Saved Receipts */}
          <div className="lg:col-span-5 rounded-xl bg-light-surface-container border border-light-outline-variant p-6 md:p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div>
              <span className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-light-on-surface-variant">
                04. The Boutique
              </span>
              <h1 className="mt-2 font-headline text-3xl md:text-[40px] md:leading-[44px] tracking-[-0.02em] font-semibold text-light-on-surface text-balance">
                Travertine, silver, and unhurried skin.
              </h1>
              <p className="mt-3 font-body text-sm md:text-base text-light-on-surface-variant">
                Every bottle at DASOM glides past on brushed chrome so you can test textures at your own pace—like picking small plates at a quiet Seoul counter.
              </p>
            </div>

            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-light-on-surface-variant">
                  Saved Beauty Receipts
                </span>
                <span className="font-mono text-xs text-light-on-surface tabular-nums">
                  {savedReceipts.length}
                </span>
              </div>

              {savedReceipts.length === 0 ? (
                <p className="font-body text-xs md:text-sm text-light-on-surface-variant">
                  Complete a checkout and tap &ldquo;Print / save PDF&rdquo; to archive your beauty receipt here.
                </p>
              ) : (
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {savedReceipts.map((rec) => (
                    <li
                      key={rec.id}
                      className="flex items-center justify-between rounded-md bg-light-surface-container border border-light-outline-variant px-3 py-2 font-mono text-xs"
                    >
                      <div>
                        <span className="font-semibold text-light-on-surface">
                          {rec.id}
                        </span>
                        <span className="text-light-on-surface-variant ml-2">
                          {rec.timestamp}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums">€{rec.total.toFixed(2)}</span>
                        <button
                          type="button"
                          onClick={() => onViewReceipt(rec)}
                          className="text-light-primary underline font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                        >
                          View
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveScreen('counter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Return to Conveyor Counter
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
