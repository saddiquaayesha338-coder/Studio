import type { ReceiptSnapshot } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface ReceiptModalProps {
  receipt: ReceiptSnapshot;
  onSaveAndPrint: () => void;
  onClose: () => void;
}

const BARCODE_WIDTHS = [
  4, 2, 6, 2, 3, 5, 2, 4, 2, 7, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 4, 2, 3, 6, 2, 4,
  2, 5, 3, 2, 4,
];

export function ReceiptModal({
  receipt,
  onSaveAndPrint,
  onClose,
}: ReceiptModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-heading"
      className="fixed inset-0 z-50 flex flex-col items-center justify-start pt-10 md:pt-14 px-4 bg-light-on-surface/40 backdrop-blur-md overflow-y-auto pb-12"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative z-20 w-full max-w-md printer-slot rounded-full h-8 px-6 flex items-center justify-between border border-chrome-highlight">
        <span className="w-2 h-2 rounded-full bg-sage-green" aria-hidden="true" />
        <div className="w-4/5 h-2 rounded-full bg-light-on-surface/80" />
        <span className="font-mono text-xs text-light-on-surface">OK</span>
      </div>

      <div
        id="printable-receipt"
        className="relative z-10 w-full max-w-sm -mt-3 overflow-hidden"
      >
        <div className="animate-receipt-feed receipt-paper px-6 pt-8 pb-6 border-x border-light-outline-variant">
          <div className="text-center border-b border-dashed border-light-outline pb-4">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.26em] text-light-on-surface-variant">
              DASOM
            </p>
            <h2
              id="receipt-heading"
              className="mt-1 font-mono text-xl font-semibold tracking-wider text-light-on-surface"
            >
              BEAUTY RECEIPT
            </h2>
            <p className="mt-1 font-mono text-[11px] text-light-on-surface-variant">
              TILL #03 · {receipt.id} · {receipt.timestamp}
            </p>
          </div>

          <ul className="py-4 space-y-3 border-b border-dashed border-light-outline">
            {receipt.items.map((item) => (
              <li
                key={item.key}
                className="flex items-center gap-2 font-mono text-xs"
              >
                <div className="w-10 h-10 rounded-full chrome-tray flex items-center justify-center shrink-0">
                  <ProductArtwork product={item.product} size="xs" />
                </div>
                <div className="flex-1 min-w-0 flex items-baseline gap-1">
                  <span className="truncate text-light-on-surface">
                    {item.qty}× {item.title}
                  </span>
                  <span className="flex-1 border-b border-dotted border-light-outline mx-1" />
                  <span className="tabular-nums text-light-on-surface shrink-0">
                    €{(item.unitPrice * item.qty).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="py-4 border-b border-dashed border-light-outline flex items-center justify-between font-mono">
            <span className="text-base font-semibold text-light-on-surface">
              TOTAL
            </span>
            <span className="text-2xl font-semibold text-light-on-surface tabular-nums">
              €{receipt.total.toFixed(2)}
            </span>
          </div>

          <div className="py-4 flex flex-col items-center gap-2">
            <svg
              viewBox="0 0 220 44"
              className="w-52 h-11"
              aria-label="Receipt barcode"
            >
              {BARCODE_WIDTHS.map((w, idx) => {
                const x = BARCODE_WIDTHS.slice(0, idx).reduce(
                  (a, b) => a + b + 2,
                  6,
                );
                return idx % 2 === 0 ? (
                  <rect key={idx} x={x} y="2" width={w} height="36" fill="#2D112B" />
                ) : null;
              })}
            </svg>
            <p className="font-mono text-[11px] tracking-[0.22em] text-light-on-surface-variant">
              A LITTLE GLOW, TO GO
            </p>
          </div>

          <div className="mt-2 flex flex-col gap-2">
            <button
              type="button"
              onClick={onSaveAndPrint}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Print / save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 rounded-full font-mono text-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Return to boutique
            </button>
          </div>
        </div>
        <div className="h-3 w-full receipt-serrated-bottom" aria-hidden="true" />
      </div>
    </div>
  );
}
