import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Líneas de Color', href: '#lineas-de-color' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Talleres B2B', href: '#talleres-b2b' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Hola Billy Auto Paint, quiero cotizar e igualar un color. ¿Me pueden apoyar?'
  );

  return (
    <header className="sticky top-0 z-50 bg-[#121417]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark & emblem */}
        <a
          href="#inicio"
          aria-label="Billy Auto Paint — Inicio"
          className="whitespace-nowrap shrink-0 focus-visible:outline-[#FFB703]"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-neutral-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FFB703] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#E63946] hover:bg-[#D62839] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pedir Color por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-neutral-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#121417] border-t border-white/10 px-4 pt-3 pb-5"
        >
          <nav className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-neutral-200 hover:text-[#FFB703] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#D62839] rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pedir Color por WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
