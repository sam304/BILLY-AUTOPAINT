import { useEffect, useState } from 'react';
import { useLogo } from '../context/LogoContext';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const { config } = useLogo();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [config.dataUrl]);

  const iconDimension = size === 'md' ? 'h-9 w-9' : 'h-8 w-8';
  const imgHeight = size === 'md' ? 'h-10' : 'h-9';
  const hasCustomImage = Boolean(config.dataUrl) && !imgFailed;

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {hasCustomImage && config.dataUrl ? (
        <img
          src={config.dataUrl}
          alt="Logo oficial de Billy Auto Paint"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgHeight} w-auto max-w-[170px] object-contain shrink-0`}
        />
      ) : (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={`${iconDimension} shrink-0`}
        >
          <path
            d="M7 4H33L37 8V32L33 36H7L3 32V8L7 4Z"
            fill="#1A1D22"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          <path d="M10 29L17.5 11H23L15.5 29H10Z" fill="#E63946" />
          <path d="M19 29L26.5 11H30.5L23 29H19Z" fill="#FFB703" />
          <circle cx="28.5" cy="26.5" r="2.5" fill="#FFFFFF" />
        </svg>
      )}

      {(!hasCustomImage || config.showWordmark) && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Billy Auto Paint
        </span>
      )}
    </span>
  );
}
