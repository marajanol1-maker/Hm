import React, { useEffect, useState } from 'react';
import { HouseProfile } from '../types/quiz';

interface HouseCrestProps {
  kind: HouseProfile['crestKind'];
  imageSrc?: string;
  alt?: string;
  crestStyle?: HouseProfile['crestStyle'];
  crestScale?: number;
  crestInvert?: boolean;
  accent: string;
  secondary?: string;
  size?: number;
  variant?: 'hero' | 'thumb';
}

export const HouseCrest: React.FC<HouseCrestProps> = ({
  kind,
  imageSrc,
  alt = '',
  crestStyle = 'transparent',
  crestScale = 1,
  crestInvert = false,
  accent,
  secondary = '#e8dfd1',
  size = 112,
  variant = 'hero',
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  if (imageSrc && !imgError) {
    const isBanner = crestStyle === 'banner';
    const isTransparent = crestStyle === 'transparent';
    const isHero = variant === 'hero';
    const width = size;
    const height = isBanner ? Math.round(size * 1.48) : Math.round(size * (isHero ? 1.08 : 1));

    if (isTransparent) {
      const filters = [
        crestInvert ? 'invert(1) brightness(1.06)' : '',
        isHero
          ? `drop-shadow(0 18px 34px rgba(0,0,0,0.72)) drop-shadow(0 0 28px ${accent}3a)`
          : `drop-shadow(0 6px 12px rgba(0,0,0,0.65))`,
      ]
        .filter(Boolean)
        .join(' ');

      return (
        <div
          className="relative flex items-center justify-center shrink-0 overflow-visible transition-transform duration-300"
          style={{ width, height }}
        >
          <img
            src={imageSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{
              transform: crestScale !== 1 ? `scale(${crestScale})` : undefined,
              filter: filters,
            }}
            className="h-full w-full object-contain select-none"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 ${
          isBanner
            ? isHero
              ? 'rounded-xl border border-white/18 bg-[#0b0d12] shadow-[0_22px_50px_rgba(0,0,0,0.62)]'
              : 'rounded-md border border-white/15 bg-[#0b0d12]'
            : isHero
              ? 'rounded-2xl border border-white/25 bg-white p-1.5 sm:p-2 shadow-[0_22px_50px_rgba(0,0,0,0.5)]'
              : 'rounded-lg border border-white/20 bg-white p-0.5'
        }`}
        style={{ width, height }}
      >
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={crestScale !== 1 ? { transform: `scale(${crestScale})` } : undefined}
          className="h-full w-full object-contain select-none"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M60 10L98 22V56C98 81 80 99 60 110C40 99 22 81 22 56V22L60 10Z"
          fill={accent}
          fillOpacity="0.12"
          stroke={accent}
          strokeWidth="1.5"
        />
        <path
          d="M60 18L90 27.5V55C90 75 75.5 90 60 99.5C44.5 90 30 75 30 55V27.5L60 18Z"
          stroke={secondary}
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <path
          d="M60 35L74 56L60 77L46 56L60 35Z"
          fill={accent}
          fillOpacity="0.22"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="56" r="4" fill={secondary} data-kind={kind} />
      </svg>
    </div>
  );
};
