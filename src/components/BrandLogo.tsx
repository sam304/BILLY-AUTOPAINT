import { useEffect, useState } from 'react';
import { useLogo } from '../context/LogoContext';
import projectLogoUrl from '../assets/images/logo-billy-auto-paint.svg';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const { config } = useLogo();
  const [imgFailed, setImgFailed] = useState(false);

  const activeLogoSrc = config.dataUrl ?? projectLogoUrl;

  useEffect(() => {
    setImgFailed(false);
  }, [activeLogoSrc]);

  const imgHeight =
    size === 'md'
      ? 'h-14 sm:h-16 max-w-[280px]'
      : 'h-12 sm:h-14 max-w-[260px]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {!imgFailed ? (
        <img
          src={activeLogoSrc}
          alt="Billy Auto Paint"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgHeight} w-auto object-contain shrink-0`}
        />
      ) : (
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Billy Auto Paint
        </span>
      )}

      {config.showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Billy Auto Paint
        </span>
      )}
    </span>
  );
}
