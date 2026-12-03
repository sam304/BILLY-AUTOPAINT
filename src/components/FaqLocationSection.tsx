import { useState } from 'react';
import { ChevronDown, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_HOURS, FAQ_ITEMS, buildWhatsAppUrl } from '../data/catalog';

export function FaqLocationSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const directionsUrl =
    'https://www.openstreetmap.org/?mlat=19.4488&mlon=-99.1674#map=16/19.4488/-99.1674';

  const whatsappContactUrl = buildWhatsAppUrl(
    'Hola Billy Auto Paint, necesito confirmar disponibilidad en mostrador y ubicación.'
  );

  return (
    <section id="ubicacion" className="bg-white text-[#121417] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Technical FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-neutral-500 mb-2">
              Preguntas frecuentes · Laboratorio y Logística
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#121417]">
              Dudas técnicas sobre igualación y envíos
            </h2>

            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base font-semibold text-[#121417] group-hover:text-[#E63946] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E63946]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div id={`faq-panel-${idx}`} className="pb-5 pr-6">
                        <p className="text-sm text-neutral-600 leading-relaxed">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Location Map, Hours & Pickup Details */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-neutral-500 mb-2">
              Sucursal Matriz y Laboratorio de Color
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#121417]">
              Horarios de atención y ubicación
            </h2>

            {/* Embedded interactive map */}
            <div className="mt-8 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <div className="relative w-full h-64 sm:h-72">
                <iframe
                  title="Ubicación de laboratorio y tienda Billy Auto Paint"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-99.1765%2C19.4435%2C-99.1583%2C19.4541&layer=mapnik&marker=19.4488%2C-99.1674"
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>

              <div className="p-5 sm:p-6 bg-[#F8F9FA] border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#121417]">
                      Calzada Industrial Norte 482, Zona Talleres
                    </p>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      Acceso directo para carga de cubetas y estacionamiento frontal para lectura de
                      espectrofotómetro en tu vehículo.
                    </p>
                  </div>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#121417] hover:bg-[#22262D] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Cómo llegar</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hours & Direct Contact Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-neutral-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121417] mb-3">
                  <Clock className="w-4 h-4 text-[#E63946]" aria-hidden="true" />
                  <span>Horario de laboratorio y mostrador</span>
                </div>
                <dl className="space-y-2 text-sm">
                  {BUSINESS_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4 text-neutral-700"
                    >
                      <dt>{row.days}</dt>
                      <dd className="font-mono text-xs font-medium text-[#121417] tabular-nums">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121417] mb-3">
                  <Phone className="w-4 h-4 text-[#E63946]" aria-hidden="true" />
                  <span>Contacto directo</span>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  <li>
                    <a
                      href={whatsappContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-semibold text-[#E63946] hover:underline tabular-nums"
                    >
                      WhatsApp Lab: +52 55 4890 2100
                    </a>
                  </li>
                  <li className="font-mono text-xs text-neutral-600 tabular-nums">
                    Mostrador: +52 55 4890 2105
                  </li>
                  <li className="flex items-center gap-2 text-xs text-neutral-600">
                    <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
                    <span>laboratorio@billyautopaint.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
