import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  SHOP_ADDRESS_FULL,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useLogo } from '../context/LogoContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { openModal } = useLogo();
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    'Hola Billy Auto Paint, me gustaría solicitar asesoría sobre un recubrimiento.'
  );

  return (
    <footer className="bg-[#121417] text-neutral-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#inicio" aria-label="Billy Auto Paint — Inicio">
              <BrandLogo size="md" />
            </a>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-sm">
              Fabricación, igualación exacta con espectrofotómetro y suministro especializado de
              recubrimientos automotrices, industriales y arquitectónicos.
            </p>
            <p className="mt-4 font-mono text-xs text-neutral-500">
              OEM · RAL Classic · Pantone · NCS
            </p>
          </div>

          {/* Site links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Navegación</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a href="#servicios" className="text-neutral-400 hover:text-white transition-colors">
                  Divisiones y Servicios
                </a>
              </li>
              <li>
                <a
                  href="#lineas-de-color"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Solicitud Express de Color
                </a>
              </li>
              <li>
                <a
                  href="#calculadora"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Calculadora de Rendimiento
                </a>
              </li>
              <li>
                <a
                  href="#talleres-b2b"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Portal Mayorista B2B
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="text-neutral-400 hover:text-white transition-colors">
                  Preguntas Frecuentes y Ubicación
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Laboratorio y Pedidos</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-400">
              <li>{SHOP_ADDRESS_FULL}</li>
              <li className="font-mono text-xs text-neutral-300 tabular-nums">
                Lun–Vie 08:00–18:30 · Sáb 08:30–14:30 · Dom 08:30–12:00
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFB703] hover:text-[#FFD059] font-medium transition-colors font-mono text-xs tabular-nums"
                >
                  WhatsApp: {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_PHONE_TEL}
                  className="text-neutral-300 hover:text-white transition-colors font-mono text-xs tabular-nums"
                >
                  Teléfono: {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>laboratorio@billyautopaint.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {year} Billy Auto Paint. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Igualación automotriz, industrial y hogar</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={openModal}
              className="text-neutral-400 hover:text-[#FFB703] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cambiar logo del taller
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
