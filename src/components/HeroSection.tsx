import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, Pipette } from 'lucide-react';
import heroPaintLabImg from '../assets/images/hero_paint_lab_1796258342991.jpg';

const HERO_IMAGE = heroPaintLabImg;

const PRECISION_METRICS = [
  {
    value: 'Delta E < 0.3',
    label: 'Tolerancia espectrofotométrica en lectura multiángulo',
  },
  {
    value: '15 min',
    label: 'Tiempo promedio de igualación OEM, RAL o Pantone',
  },
  {
    value: '+120,000',
    label: 'Fórmulas activas automotrices, industriales y de hogar',
  },
  {
    value: '3 divisiones',
    label: 'Repintado automotriz, recubrimiento industrial y arquitectura',
  },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="bg-[#121417] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left editorial proposition column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-mono tracking-wide text-[#FFB703] mb-4">
                Laboratorio de Colorimetría · Automotriz · Industrial · Hogar
              </p>

              <h1 className="font-display font-bold tracking-tight text-white leading-[1.06] text-[clamp(2.25rem,4.2vw,3.75rem)] max-w-2xl">
                Precisión de color exacta, formulada al momento.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl tracking-[0.005em]">
                Fabricación, igualación computarizada con espectrofotómetro y suministro inmediato de
                pinturas y recubrimientos para repintado automotriz, protección industrial de alto
                desempeño y proyectos de arquitectura y hogar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#lineas-de-color"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#D62839] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Cotizar Fórmula de Color</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#calculadora"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1A1D22] hover:bg-[#22262D] border border-white/20 hover:border-[#FFB703]/70 active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4 text-[#FFB703] shrink-0" aria-hidden="true" />
                  <span>Calcular Pintura</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-400">
              <span>Igualación por código OEM o muestra física</span>
              <span aria-hidden="true">·</span>
              <span>Envasado en galón, cuarto o aerosol 400 ml</span>
              <span aria-hidden="true">·</span>
              <span>Despacho directo a taller y obra</span>
            </div>
          </motion.div>

          {/* Right focal photography frame stretched to match text column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/12 bg-[#1A1D22] min-h-[300px] sm:min-h-[380px] lg:min-h-[450px]"
          >
            {!imgError ? (
              <img
                src={HERO_IMAGE}
                alt="Laboratorio de igualación de color Billy Auto Paint con espectrofotómetro digital y pieza automotriz rojo metálico bajo luz calibrada"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full lg:h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#2B1316] via-[#1A1D22] to-[#121417] text-center">
                <Pipette className="w-10 h-10 text-[#E63946] mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-white">
                  Laboratorio de Igualación Espectrofotométrica
                </p>
                <p className="text-sm text-neutral-400 mt-1">
                  Control de tono bajo iluminante D65 calibrado
                </p>
              </div>
            )}

            {/* Measured bottom contrast scrim for technical caption */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121417]/90 via-[#121417]/45 to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#FFB703] tabular-nums">
                  OEM 46V · Iluminante D65 · Lectura 5 ángulos
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Verificación óptica antes de cada entrega
                </p>
              </div>
              <span className="font-mono text-xs text-neutral-300 tabular-nums">
                Cabina de Igualación #01
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column quantitative proof strip below hero split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PRECISION_METRICS.map((item) => (
            <div key={item.value} className="flex flex-col">
              <span className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-1.5 text-xs sm:text-sm text-neutral-400 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
