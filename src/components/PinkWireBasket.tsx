import type { DragEvent } from 'react';

interface PinkWireBasketProps {
  itemCount: number;
  isDragOver: boolean;
  pulse: boolean;
  onDropProduct: (e: DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
}

export function PinkWireBasket({
  itemCount,
  isDragOver,
  pulse,
  onDropProduct,
  onDragOver,
  onDragLeave,
}: PinkWireBasketProps) {
  return (
    <div
      data-basket-drop="true"
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDropProduct}
      className={`relative flex flex-col items-center justify-center rounded-xl p-6 border transition-all duration-150 ${
        isDragOver
          ? 'border-light-primary bg-blush-pink/25 scale-[1.02]'
          : 'border-light-outline-variant bg-light-surface-container-low/80'
      } ${pulse ? 'animate-basket-pulse' : ''}`}
      aria-label="Shopping basket drop zone"
    >
      <svg viewBox="0 0 220 140" className="w-48 h-32" aria-hidden="true">
        <path
          d="M55 44 C55 18, 95 18, 95 44"
          fill="none"
          stroke="#B97A95"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M125 44 C125 18, 165 18, 165 44"
          fill="none"
          stroke="#B97A95"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="22"
          y="42"
          width="176"
          height="10"
          rx="5"
          fill="#E9B8C4"
          stroke="#B97A95"
          strokeWidth="2"
        />
        <path
          d="M32 52 L48 122 Q50 128 58 128 L162 128 Q170 128 172 122 L188 52 Z"
          fill="rgba(233, 184, 196, 0.16)"
          stroke="#B97A95"
          strokeWidth="2.4"
        />
        <line x1="64" y1="52" x2="72" y2="128" stroke="#E9B8C4" strokeWidth="2" />
        <line x1="94" y1="52" x2="98" y2="128" stroke="#E9B8C4" strokeWidth="2" />
        <line x1="126" y1="52" x2="122" y2="128" stroke="#E9B8C4" strokeWidth="2" />
        <line x1="156" y1="52" x2="148" y2="128" stroke="#E9B8C4" strokeWidth="2" />
        <line x1="38" y1="78" x2="182" y2="78" stroke="#E9B8C4" strokeWidth="2" />
        <line x1="43" y1="104" x2="177" y2="104" stroke="#E9B8C4" strokeWidth="2" />
      </svg>
      <span className="mt-1 font-mono text-xs uppercase tracking-wider text-light-on-surface-variant tabular-nums">
        {isDragOver
          ? 'Drop to add to ritual'
          : itemCount === 0
            ? 'Drag a tray here or tap Add'
            : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in basket`}
      </span>
    </div>
  );
}
