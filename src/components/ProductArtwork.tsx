import { useState } from 'react';
import {
  FALLBACK_BOUTIQUE_IMAGE,
  HERO_IMAGE_URL,
  type Product,
} from '../data/catalog';

export function BoutiqueImage({
  alt,
  className,
}: {
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(HERO_IMAGE_URL);
  const [failedBoth, setFailedBoth] = useState(false);

  if (failedBoth) {
    return (
      <div
        aria-label={alt || undefined}
        className={`bg-gradient-to-br from-warm-cream via-travertine-beige/60 to-blush-pink/35 ${className ?? ''}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== FALLBACK_BOUTIQUE_IMAGE) {
          setSrc(FALLBACK_BOUTIQUE_IMAGE);
        } else {
          setFailedBoth(true);
        }
      }}
      className={className}
    />
  );
}

export function ProductArtwork({
  product,
  size = 'md',
}: {
  product: Product;
  size?: 'xs' | 'md' | 'lg';
}) {
  const dims =
    size === 'lg' ? 'w-44 h-52' : size === 'xs' ? 'w-9 h-10' : 'w-20 h-24';

  if (product.shape === 'tube') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <defs>
          <linearGradient
            id={`tube-${product.id}-${size}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#94AD93" />
            <stop offset="45%" stopColor="#C2D6C1" />
            <stop offset="100%" stopColor="#7C967B" />
          </linearGradient>
        </defs>
        <rect x="26" y="10" width="68" height="10" rx="2" fill="#8FA88E" />
        <path
          d="M26 20 L94 20 L84 106 L36 106 Z"
          fill={`url(#tube-${product.id}-${size})`}
          stroke="#687C68"
          strokeWidth="1"
        />
        <rect
          x="44"
          y="106"
          width="32"
          height="20"
          rx="4"
          fill="#FAF5EE"
          stroke="#D9C5A8"
          strokeWidth="1.2"
        />
        <text
          x="60"
          y="52"
          textAnchor="middle"
          fill="#2D112B"
          fontSize="9.5"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="1.2"
        >
          dasom
        </text>
        <text
          x="60"
          y="65"
          textAnchor="middle"
          fill="#384B3A"
          fontSize="6.5"
          fontFamily="Raleway, sans-serif"
          letterSpacing="0.6"
        >
          cleansing balm
        </text>
        <line
          x1="42"
          y1="78"
          x2="78"
          y2="78"
          stroke="#384B3A"
          strokeWidth="0.6"
          strokeOpacity="0.4"
        />
        <text
          x="60"
          y="90"
          textAnchor="middle"
          fill="#384B3A"
          fontSize="6"
          fontFamily="Spline Sans Mono, monospace"
        >
          120 ml
        </text>
      </svg>
    );
  }

  if (product.shape === 'dropper') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <defs>
          <linearGradient
            id={`drop-${product.id}-${size}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#FCE3EA" />
            <stop offset="55%" stopColor="#E9B8C4" />
            <stop offset="100%" stopColor="#B97A95" />
          </linearGradient>
        </defs>
        <rect
          x="52"
          y="10"
          width="16"
          height="22"
          rx="8"
          fill="#FAF5EE"
          stroke="#D9C5A8"
          strokeWidth="1"
        />
        <rect
          x="44"
          y="28"
          width="32"
          height="12"
          rx="3"
          fill="#D9DCE0"
          stroke="#9DA3AB"
          strokeWidth="1"
        />
        <rect
          x="30"
          y="40"
          width="60"
          height="86"
          rx="18"
          fill={`url(#drop-${product.id}-${size})`}
          stroke="#B97A95"
          strokeWidth="1"
        />
        <rect
          x="38"
          y="54"
          width="44"
          height="52"
          rx="8"
          fill="#FAF5EE"
          fillOpacity="0.88"
        />
        <text
          x="60"
          y="74"
          textAnchor="middle"
          fill="#2D112B"
          fontSize="8.5"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="1.1"
        >
          DASOM
        </text>
        <text
          x="60"
          y="86"
          textAnchor="middle"
          fill="#603D47"
          fontSize="6"
          fontFamily="Raleway, sans-serif"
        >
          PLUM SERUM
        </text>
      </svg>
    );
  }

  if (product.shape === 'jar') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <defs>
          <linearGradient
            id={`jar-${product.id}-${size}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#EAE0D2" />
            <stop offset="50%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#D9C5A8" />
          </linearGradient>
        </defs>
        <rect
          x="24"
          y="48"
          width="72"
          height="18"
          rx="7"
          fill="#D9C5A8"
          stroke="#BBA98D"
          strokeWidth="1"
        />
        <rect
          x="20"
          y="64"
          width="80"
          height="60"
          rx="20"
          fill={`url(#jar-${product.id}-${size})`}
          stroke="#D9C5A8"
          strokeWidth="1"
        />
        <rect
          x="32"
          y="76"
          width="56"
          height="32"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <text
          x="60"
          y="91"
          textAnchor="middle"
          fill="#2D112B"
          fontSize="8"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="1"
        >
          DASOM
        </text>
        <text
          x="60"
          y="101"
          textAnchor="middle"
          fill="#603D47"
          fontSize="5.8"
          fontFamily="Raleway, sans-serif"
        >
          CLOUD VEIL
        </text>
      </svg>
    );
  }

  if (product.shape === 'lipstick') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <path d="M47 22 Q60 8 73 34 L73 56 L47 56 Z" fill="#5B3A57" />
        <path
          d="M51 25 Q59 16 66 28 L60 44 Z"
          fill="#B97A95"
          fillOpacity="0.45"
        />
        <rect
          x="43"
          y="54"
          width="34"
          height="18"
          rx="3"
          fill="#D9DCE0"
          stroke="#9DA3AB"
          strokeWidth="1"
        />
        <rect
          x="39"
          y="72"
          width="42"
          height="54"
          rx="10"
          fill="#E9B8C4"
          stroke="#B97A95"
          strokeWidth="1"
        />
        <text
          x="60"
          y="102"
          textAnchor="middle"
          fill="#2D112B"
          fontSize="7.5"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="1.2"
        >
          DASOM
        </text>
      </svg>
    );
  }

  if (product.shape === 'compact') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <circle
          cx="60"
          cy="82"
          r="42"
          fill="#F4F6F8"
          stroke="#9DA3AB"
          strokeWidth="1.5"
        />
        <circle
          cx="60"
          cy="82"
          r="34"
          fill="#FAF5EE"
          stroke="#D9C5A8"
          strokeWidth="1"
        />
        <circle cx="60" cy="82" r="26" fill="#E9B8C4" />
        <ellipse
          cx="52"
          cy="74"
          rx="10"
          ry="6"
          fill="#FFEBF8"
          fillOpacity="0.55"
          transform="rotate(-25 52 74)"
        />
        <text
          x="60"
          y="112"
          textAnchor="middle"
          fill="#603D47"
          fontSize="6"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="1"
        >
          DASOM
        </text>
      </svg>
    );
  }

  if (product.shape === 'tint') {
    return (
      <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
        <rect x="46" y="18" width="28" height="34" rx="8" fill="#5B3A57" />
        <rect
          x="42"
          y="48"
          width="36"
          height="78"
          rx="14"
          fill="#B97A95"
          stroke="#5B3A57"
          strokeWidth="1"
        />
        <rect
          x="48"
          y="64"
          width="24"
          height="44"
          rx="6"
          fill="#FFEBF8"
          fillOpacity="0.88"
        />
        <text
          x="60"
          y="84"
          textAnchor="middle"
          fill="#2D112B"
          fontSize="7"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
          letterSpacing="0.8"
        >
          DASOM
        </text>
        <text
          x="60"
          y="95"
          textAnchor="middle"
          fill="#603D47"
          fontSize="5.2"
          fontFamily="Raleway, sans-serif"
        >
          JELLY TINT
        </text>
      </svg>
    );
  }

  const isEssence = product.shape === 'essence';
  return (
    <svg viewBox="0 0 120 140" className={dims} aria-hidden="true">
      <defs>
        <linearGradient
          id={`bot-${product.id}-${size}`}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0%" stopColor={isEssence ? '#EFE5D8' : '#C7A97E'} />
          <stop offset="48%" stopColor={isEssence ? '#FFFFFF' : '#E7D1B1'} />
          <stop offset="100%" stopColor={isEssence ? '#D9C5A8' : '#A08560'} />
        </linearGradient>
      </defs>
      <rect
        x="46"
        y="14"
        width="28"
        height="20"
        rx="6"
        fill="#FAF5EE"
        stroke="#D9C5A8"
        strokeWidth="1"
      />
      <path
        d="M46 34 L74 34 L86 52 L86 116 Q86 126 76 126 L44 126 Q34 126 34 116 L34 52 Z"
        fill={`url(#bot-${product.id}-${size})`}
        stroke="#BBA98D"
        strokeWidth="1"
      />
      <rect
        x="40"
        y="62"
        width="40"
        height="44"
        rx="6"
        fill="#FFFDF9"
        fillOpacity="0.9"
      />
      <text
        x="60"
        y="80"
        textAnchor="middle"
        fill="#2D112B"
        fontSize="8"
        fontFamily="Inter Tight, sans-serif"
        fontWeight="600"
        letterSpacing="1"
      >
        DASOM
      </text>
      <text
        x="60"
        y="92"
        textAnchor="middle"
        fill="#603D47"
        fontSize="5.5"
        fontFamily="Raleway, sans-serif"
      >
        {isEssence ? 'RICE MILK' : 'DEW TONER'}
      </text>
    </svg>
  );
}
