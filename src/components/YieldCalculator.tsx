import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Minus, Plus, RotateCcw } from 'lucide-react';
import { SURFACE_PROFILES, type SurfaceProfile } from '../data/catalog';
import type { FormulaPrefill } from './FormulaRequestTool';

interface YieldCalculatorProps {
  onTransferToQuote: (prefill: FormulaPrefill) => void;
}

interface ContainerPlan {
  label: string;
  totalLiters: number;
  suggestedQuoteQuantity: string;
}

const GALLON_LITERS = 3.785;
const SAFETY_MARGIN = 1.1; // +10% technical margin for roller/spray transfer loss

function computeContainerPlan(litersNeeded: number): ContainerPlan {
  if (litersNeeded <= 0) {
    return {
      label: 'Ingresa medidas válidas',
      totalLiters: 0,
      suggestedQuoteQuantity: '1 litro',
    };
  }
  if (litersNeeded <= 0.95) {
    return {
      label: '1 cuarto de galón (0.946 L) o 1 litro',
      totalLiters: 1,
      suggestedQuoteQuantity: '¼ galón (946 ml)',
    };
  }
  if (litersNeeded <= 1.9) {
    return {
      label: '½ galón (1.89 L)',
      totalLiters: 1.89,
      suggestedQuoteQuantity: '½ galón (1.89 L)',
    };
  }
  if (litersNeeded <= 3.8) {
    return {
      label: '1 galón (3.785 L)',
      totalLiters: 3.785,
      suggestedQuoteQuantity: '1 galón (3.785 L)',
    };
  }
  if (litersNeeded <= 15.2) {
    const gallons = Math.ceil(litersNeeded / GALLON_LITERS);
    return {
      label: `${gallons} galones (${(gallons * GALLON_LITERS).toFixed(1)} L)`,
      totalLiters: gallons * GALLON_LITERS,
      suggestedQuoteQuantity: '1 galón (3.785 L)',
    };
  }

  const buckets = Math.floor(litersNeeded / 19);
  const remainder = litersNeeded - buckets * 19;
  const extraGallons = remainder > 0.2 ? Math.ceil(remainder / GALLON_LITERS) : 0;

  if (extraGallons >= 4) {
    const totalBuckets = buckets + 1;
    return {
      label: `${totalBuckets} ${totalBuckets === 1 ? 'cubeta' : 'cubetas'} de 19 L`,
      totalLiters: totalBuckets * 19,
      suggestedQuoteQuantity: 'Cubeta 19 litros',
    };
  }

  const parts = [`${buckets} ${buckets === 1 ? 'cubeta' : 'cubetas'} de 19 L`];
  if (extraGallons > 0) {
    parts.push(`${extraGallons} ${extraGallons === 1 ? 'galón' : 'galones'}`);
  }
  return {
    label: parts.join(' + '),
    totalLiters: buckets * 19 + extraGallons * GALLON_LITERS,
    suggestedQuoteQuantity: 'Cubeta 19 litros',
  };
}

export function YieldCalculator({ onTransferToQuote }: YieldCalculatorProps) {
  const [widthStr, setWidthStr] = useState('6.0');
  const [heightStr, setHeightStr] = useState('2.8');
  const [surfacesCount, setSurfacesCount] = useState(1);
  const [openingsStr, setOpeningsStr] = useState('0');
  const [coats, setCoats] = useState(2);
  const [surfaceId, setSurfaceId] = useState<SurfaceProfile['id']>('lisa');

  const selectedSurface = useMemo(
    () => SURFACE_PROFILES.find((s) => s.id === surfaceId) ?? SURFACE_PROFILES[0],
    [surfaceId]
  );

  const metrics = useMemo(() => {
    const width = Math.max(0, parseFloat(widthStr) || 0);
    const height = Math.max(0, parseFloat(heightStr) || 0);
    const openings = Math.max(0, parseFloat(openingsStr) || 0);

    const grossArea = width * height * surfacesCount;
    const netArea = Math.max(0, grossArea - openings);
    const effectiveCoverageArea = netArea * coats;

    const baseLiters =
      effectiveCoverageArea > 0
        ? effectiveCoverageArea / selectedSurface.coverageSqmPerLiter
        : 0;
    const recommendedLiters = baseLiters * SAFETY_MARGIN;
    const recommendedGallons = recommendedLiters / GALLON_LITERS;
    const containerPlan = computeContainerPlan(recommendedLiters);

    return {
      grossArea,
      netArea,
      effectiveCoverageArea,
      baseLiters,
      recommendedLiters,
      recommendedGallons,
      containerPlan,
    };
  }, [widthStr, heightStr, surfacesCount, openingsStr, coats, selectedSurface]);

  const handleReset = () => {
    setWidthStr('6.0');
    setHeightStr('2.8');
    setSurfacesCount(1);
    setOpeningsStr('0');
    setCoats(2);
    setSurfaceId('lisa');
  };

  const handleTransfer = () => {
    const isAutoMetal = surfaceId === 'metal';
    onTransferToQuote({
      tab: isAutoMetal ? 'automotriz' : 'hogar-industria',
      quantity: isAutoMetal
        ? metrics.recommendedLiters <= 0.95
          ? '¼ galón (946 ml)'
          : metrics.recommendedLiters <= 1.9
            ? '½ galón (1.89 L)'
            : '1 galón (3.785 L)'
        : metrics.containerPlan.suggestedQuoteQuantity,
      notes: `Cálculo estimado: ${metrics.netArea.toFixed(1)} m² × ${coats} manos (${selectedSurface.label}) ≈ ${metrics.recommendedLiters.toFixed(2)} L (${metrics.containerPlan.label})`,
      timestamp: Date.now(),
    });
  };

  return (
    <section id="calculadora" className="bg-white text-[#121417] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-neutral-500 mb-2">
              Herramienta 02 · Calculadora de Rendimiento en Tiempo Real
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121417]">
              Calcula exactamente cuántos litros y galones necesitas
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-[#121417] transition-colors self-start lg:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restablecer valores</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Calculator Inputs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 rounded-xl border border-neutral-200 bg-[#F8F9FA] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              {/* Dimensions row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-width"
                    className="block text-xs font-semibold text-neutral-700 mb-2"
                  >
                    Ancho (metros)
                  </label>
                  <div className="relative">
                    <input
                      id="calc-width"
                      type="number"
                      min="0"
                      step="0.1"
                      value={widthStr}
                      onChange={(e) => setWidthStr(e.target.value)}
                      className="w-full h-12 pl-4 pr-10 rounded-md bg-white border border-neutral-300 font-mono text-base tabular-nums text-[#121417] focus:border-[#121417] focus:outline-none"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-neutral-500">
                      m
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="calc-height"
                    className="block text-xs font-semibold text-neutral-700 mb-2"
                  >
                    Alto o largo (metros)
                  </label>
                  <div className="relative">
                    <input
                      id="calc-height"
                      type="number"
                      min="0"
                      step="0.1"
                      value={heightStr}
                      onChange={(e) => setHeightStr(e.target.value)}
                      className="w-full h-12 pl-4 pr-10 rounded-md bg-white border border-neutral-300 font-mono text-base tabular-nums text-[#121417] focus:border-[#121417] focus:outline-none"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-neutral-500">
                      m
                    </span>
                  </div>
                </div>
              </div>

              {/* Number of identical walls/panels + Openings deduction */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-neutral-700 mb-2">
                    Muros o piezas con esta medida
                  </span>
                  <div className="flex items-center h-12 rounded-md bg-white border border-neutral-300 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setSurfacesCount((c) => Math.max(1, c - 1))}
                      aria-label="Reducir cantidad de superficies"
                      className="w-12 h-full inline-flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="flex-1 text-center font-mono text-base font-semibold tabular-nums text-[#121417]">
                      {surfacesCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSurfacesCount((c) => Math.min(50, c + 1))}
                      aria-label="Aumentar cantidad de superficies"
                      className="w-12 h-full inline-flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="calc-openings"
                    className="block text-xs font-semibold text-neutral-700 mb-2"
                  >
                    Descontar puertas / ventanas (m²)
                  </label>
                  <div className="relative">
                    <input
                      id="calc-openings"
                      type="number"
                      min="0"
                      step="0.5"
                      value={openingsStr}
                      onChange={(e) => setOpeningsStr(e.target.value)}
                      className="w-full h-12 pl-4 pr-10 rounded-md bg-white border border-neutral-300 font-mono text-base tabular-nums text-[#121417] focus:border-[#121417] focus:outline-none"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-neutral-500">
                      m²
                    </span>
                  </div>
                </div>
              </div>

              {/* Number of coats */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs font-semibold text-neutral-700">
                    Número de manos (capas)
                  </span>
                  <span className="text-xs text-neutral-500">
                    Recomendado: 2 manos estándar · 3 manos en cambio de color intenso
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {[1, 2, 3, 4].map((num) => {
                    const active = coats === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setCoats(num)}
                        className={`h-11 rounded-md font-mono text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#121417] border-[#121417] text-white'
                            : 'bg-white border-neutral-300 text-neutral-700 hover:border-[#121417]'
                        }`}
                      >
                        {num} {num === 1 ? 'mano' : 'manos'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Surface type */}
              <div>
                <span className="block text-xs font-semibold text-neutral-700 mb-2">
                  Tipo de superficie
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SURFACE_PROFILES.map((profile) => {
                    const selected = surfaceId === profile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => setSurfaceId(profile.id)}
                        className={`p-4 rounded-lg border text-left transition-all duration-150 cursor-pointer ${
                          selected
                            ? 'bg-[#121417] border-[#121417] text-white'
                            : 'bg-white border-neutral-300 text-[#121417] hover:border-neutral-500'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold">{profile.label}</span>
                          <span
                            className={`font-mono text-xs tabular-nums whitespace-nowrap shrink-0 ${
                              selected ? 'text-[#FFB703]' : 'text-neutral-500'
                            }`}
                          >
                            {profile.coverageSqmPerLiter} m²/L
                          </span>
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-snug ${
                            selected ? 'text-neutral-300' : 'text-neutral-600'
                          }`}
                        >
                          {profile.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Live Results Panel */}
          <div className="lg:col-span-5 rounded-xl bg-[#121417] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-white/10">
                <h3 className="font-display text-lg font-bold text-white">
                  Resultado del cálculo técnico
                </h3>
                <span className="font-mono text-xs text-[#FFB703] whitespace-nowrap shrink-0">
                  +10% margen incluido
                </span>
              </div>

              {/* Primary volumetric readout */}
              <div className="mt-6 grid grid-cols-2 gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs text-neutral-400">Litros necesarios</span>
                  <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    {metrics.recommendedLiters.toFixed(2)}{' '}
                    <span className="text-base font-medium text-neutral-400">L</span>
                  </p>
                </div>
                <div>
                  <span className="text-xs text-neutral-400">Equivalente en galones</span>
                  <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-[#FFB703] tabular-nums">
                    {metrics.recommendedGallons.toFixed(2)}{' '}
                    <span className="text-base font-medium text-neutral-400">gal</span>
                  </p>
                </div>
              </div>

              {/* Technical breakdown table */}
              <dl className="mt-5 divide-y divide-white/8 text-sm">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-400">Área neta de superficie</dt>
                  <dd className="font-mono text-white tabular-nums">
                    {metrics.netArea.toFixed(2)} m²
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-400">Área total ({coats} manos)</dt>
                  <dd className="font-mono text-white tabular-nums">
                    {metrics.effectiveCoverageArea.toFixed(2)} m²
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-400">Rendimiento aplicado</dt>
                  <dd className="font-mono text-neutral-200 tabular-nums">
                    {selectedSurface.coverageSqmPerLiter} m² / L
                  </dd>
                </div>
                <div className="py-3 flex flex-col gap-1">
                  <dt className="text-neutral-400">Presentación sugerida</dt>
                  <dd className="font-display text-base font-semibold text-white">
                    {metrics.containerPlan.label}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
                Sistema sugerido para esta superficie:{' '}
                <span className="text-neutral-200">{selectedSurface.recommendedLine}.</span>
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10">
              <button
                type="button"
                onClick={handleTransfer}
                disabled={metrics.recommendedLiters <= 0}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#D62839] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Usar esta cantidad en mi cotización</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
