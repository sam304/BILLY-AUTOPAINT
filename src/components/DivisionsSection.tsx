import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { BUSINESS_DIVISIONS, type BusinessDivision, type DivisionId } from '../data/catalog';

interface DivisionsSectionProps {
  onSelectDivisionForQuote: (division: BusinessDivision) => void;
}

export function DivisionsSection({ onSelectDivisionForQuote }: DivisionsSectionProps) {
  const [activeSpecByDivision, setActiveSpecByDivision] = useState<Record<DivisionId, number>>({
    automotriz: 0,
    industrial: 0,
    hogar: 0,
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const automotive = BUSINESS_DIVISIONS[0];
  const industrial = BUSINESS_DIVISIONS[1];
  const home = BUSINESS_DIVISIONS[2];

  const handleSpecSelect = (divisionId: DivisionId, index: number) => {
    setActiveSpecByDivision((prev) => ({ ...prev, [divisionId]: index }));
  };

  const renderImageBlock = (division: BusinessDivision, heightClass: string) => {
    const failed = failedImages[division.id];
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#121417]`}>
        {!failed ? (
          <img
            src={division.image}
            alt={division.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setFailedImages((prev) => ({ ...prev, [division.id]: true }))}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${division.fallbackGradient} flex flex-col items-center justify-center p-6 text-center`}
          >
            <Layers className="w-8 h-8 text-[#FFB703] mb-2" aria-hidden="true" />
            <span className="font-display text-base font-semibold text-white">
              {division.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"
        />
        <p className="absolute bottom-3 left-4 right-4 font-mono text-xs text-neutral-100 truncate">
          {division.metricsLine}
        </p>
      </div>
    );
  };

  const renderInteractiveSpecs = (division: BusinessDivision) => {
    const selectedIdx = activeSpecByDivision[division.id] ?? 0;
    const selectedSpec = division.specs[selectedIdx];

    return (
      <div className="mt-5 pt-5 border-t border-neutral-200">
        <div
          role="tablist"
          aria-label={`Líneas de ${division.title}`}
          className="flex flex-wrap gap-1.5"
        >
          {division.specs.map((spec, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={spec.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSpecSelect(division.id, idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#121417] text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-[#121417]'
                }`}
              >
                {spec.name.split(' ')[0] === 'Recubrimientos'
                  ? 'Epóxicos'
                  : spec.name.split(' ')[0] === 'Primarios'
                    ? 'Anticorrosivos'
                    : spec.name.split(' ')[0] === 'Pintura' || spec.name.split(' ')[0] === 'Pinturas'
                      ? spec.name.split(' ').slice(1, 3).join(' ')
                      : spec.name.split(' ').slice(0, 2).join(' ')}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-sm font-semibold text-[#121417]">{selectedSpec.name}</h4>
            <p className="mt-1 text-sm text-neutral-600 leading-relaxed">{selectedSpec.detail}</p>
          </div>
          <span className="font-mono text-xs font-medium text-neutral-500 whitespace-nowrap shrink-0">
            {selectedSpec.codeHint}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="servicios" className="bg-white text-[#121417] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-neutral-500 mb-2">
              Tres divisiones especializadas · Un solo laboratorio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121417]">
              Recubrimientos formulados para cada exigencia técnica
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
            Selecciona una línea técnica dentro de cada división para revisar especificaciones o
            iniciar directamente tu cotización con el laboratorio.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 7/5 top row + full-width split bottom row */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Automotriz (Flagship col-span-7) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 flex flex-col rounded-xl overflow-hidden border border-neutral-200 bg-white hover:border-neutral-300 transition-colors"
          >
            {renderImageBlock(automotive, 'h-60 sm:h-72')}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-[#121417]">
                    {automotive.index}. {automotive.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#E63946] whitespace-nowrap shrink-0">
                    OEM &amp; Espectrofotómetro
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {automotive.description}
                </p>
                {renderInteractiveSpecs(automotive)}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  Entrega en cuarto, medio, galón o aerosol 400 ml
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDivisionForQuote(automotive)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E63946] hover:text-[#D62839] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Cotizar color automotriz</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* 02. Industrial (col-span-5) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-5 flex flex-col rounded-xl overflow-hidden border border-neutral-200 bg-white hover:border-neutral-300 transition-colors"
          >
            {renderImageBlock(industrial, 'h-60 sm:h-72')}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-[#121417]">
                    {industrial.index}. {industrial.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#B47D00] whitespace-nowrap shrink-0">
                    Carta RAL
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {industrial.description}
                </p>
                {renderInteractiveSpecs(industrial)}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  Galón, kit 2K y cubeta de 19 L
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDivisionForQuote(industrial)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121417] hover:text-[#E63946] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Cotizar industrial</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* 03. Hogar y Arquitectura (Full-width horizontal split col-span-12) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F9FA] hover:border-neutral-300 transition-colors items-stretch"
          >
            <div className="lg:col-span-5">
              {renderImageBlock(home, 'h-64 lg:h-full min-h-[260px]')}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-[#121417]">
                    {home.index}. {home.title}
                  </h3>
                  <span className="font-mono text-xs font-medium text-neutral-600 whitespace-nowrap shrink-0">
                    +3,500 tonos arquitectónicos al instante
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                  {home.description}
                </p>
                {renderInteractiveSpecs(home)}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-neutral-500">
                  Acabados mate, satinado y brillante · Preparación en mostrador
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDivisionForQuote(home)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121417] hover:text-[#E63946] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Cotizar color hogar</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
