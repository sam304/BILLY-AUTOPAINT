import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  AUTO_BRANDS,
  AUTO_FINISH_TYPES,
  AUTO_QUANTITIES,
  HOME_INDUSTRY_FINISHES,
  HOME_INDUSTRY_LINES,
  HOME_INDUSTRY_QUANTITIES,
  HOME_INDUSTRY_SYSTEMS,
  SAMPLE_AUTO_PRESETS,
  buildWhatsAppUrl,
} from '../data/catalog';

export type FormulaTab = 'automotriz' | 'hogar-industria';

export interface FormulaPrefill {
  tab: FormulaTab;
  line?: string;
  quantity?: string;
  notes?: string;
  timestamp: number;
}

interface FormulaRequestToolProps {
  prefill: FormulaPrefill | null;
}

const CODE_LOCATIONS = [
  {
    id: '1',
    title: 'Marco de puerta del conductor (Pilar B)',
    detail: 'Abre la puerta del piloto y busca la etiqueta adhesiva en el marco lateral o en el canto inferior. Busca las siglas C/TR, PAINT, COLOR o EXT PNT.',
    brands: 'Toyota, Honda, Nissan, Ford, Mazda, Kia, Hyundai',
  },
  {
    id: '2',
    title: 'Bajo el cofre / Pared de fuego',
    detail: 'Placa metálica remachada o etiqueta en el cortafuegos, torreta de amortiguador o marco del radiador.',
    brands: 'BMW, Mercedes-Benz, Chevrolet, Subaru, Suzuki',
  },
  {
    id: '3',
    title: 'Cajuela / Compartimento de refacción',
    detail: 'Etiqueta de papel pegada debajo de la alfombra del maletero o junto a la llanta de refacción con códigos tipo LA7W o LY9T.',
    brands: 'Volkswagen, Audi, SEAT, Porsche',
  },
  {
    id: '4',
    title: 'Guantera o manual de garantía',
    detail: 'Calcomanía RPO interior en la tapa de la guantera (código de 4 dígitos precedido por WA o BC/CC) o primera página del carnet de servicio.',
    brands: 'Chevrolet, GMC, Cadillac, Buick, RAM',
  },
];

export function FormulaRequestTool({ prefill }: FormulaRequestToolProps) {
  const [activeTab, setActiveTab] = useState<FormulaTab>('automotriz');

  // Automotive form state
  const [autoBrand, setAutoBrand] = useState('Mazda');
  const [autoModel, setAutoModel] = useState('');
  const [autoYear, setAutoYear] = useState('2022');
  const [autoCode, setAutoCode] = useState('');
  const [autoFinish, setAutoFinish] = useState(AUTO_FINISH_TYPES[0]);
  const [autoQuantity, setAutoQuantity] = useState(AUTO_QUANTITIES[0]);

  // Home / Industry form state
  const [hiSystem, setHiSystem] = useState(HOME_INDUSTRY_SYSTEMS[0]);
  const [hiCode, setHiCode] = useState('');
  const [hiLine, setHiLine] = useState(HOME_INDUSTRY_LINES[0]);
  const [hiFinish, setHiFinish] = useState(HOME_INDUSTRY_FINISHES[1]);
  const [hiQuantity, setHiQuantity] = useState(HOME_INDUSTRY_QUANTITIES[3]);

  // Shared state
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderReady, setOrderReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setActiveTab(prefill.tab);
    if (prefill.tab === 'hogar-industria') {
      if (prefill.line) setHiLine(prefill.line);
      if (prefill.quantity) setHiQuantity(prefill.quantity);
    } else if (prefill.quantity) {
      setAutoQuantity(prefill.quantity);
    }
    if (prefill.notes) {
      setNotes(prefill.notes);
    }
    setOrderReady(false);
    setFormError(null);
  }, [prefill]);

  useEffect(() => {
    if (!guideOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGuideOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guideOpen]);

  const formattedMessage = useMemo(() => {
    if (activeTab === 'automotriz') {
      const lines = [
        'Hola *Billy Auto Paint*, solicito cotización y preparación de fórmula automotriz:',
        '',
        '• División: Automotriz',
        `• Vehículo: ${autoBrand || 'No especificado'} ${autoModel.trim() || '(modelo por confirmar)'} ${autoYear.trim() || ''}`.trim(),
        `• Código de color: ${autoCode.trim().toUpperCase() || 'Requiere lectura con espectrofotómetro'}`,
        `• Acabado / Sistema: ${autoFinish}`,
        `• Cantidad solicitada: ${autoQuantity}`,
      ];
      if (notes.trim()) {
        lines.push(`• Notas adicionales: ${notes.trim()}`);
      }
      lines.push('', 'Quedo atento al precio y tiempo de entrega en laboratorio.');
      return lines.join('\n');
    }

    const lines = [
      'Hola *Billy Auto Paint*, solicito cotización y preparación de color Hogar / Industria:',
      '',
      '• División: Hogar / Industria',
      `• Sistema de carta: ${hiSystem}`,
      `• Código / Tono: ${hiCode.trim().toUpperCase() || 'Por confirmar con muestra'}`,
      `• Línea de producto: ${hiLine}`,
      `• Acabado: ${hiFinish}`,
      `• Cantidad solicitada: ${hiQuantity}`,
    ];
    if (notes.trim()) {
      lines.push(`• Notas adicionales: ${notes.trim()}`);
    }
    lines.push('', 'Quedo atento a cotización y disponibilidad.');
    return lines.join('\n');
  }, [
    activeTab,
    autoBrand,
    autoModel,
    autoYear,
    autoCode,
    autoFinish,
    autoQuantity,
    hiSystem,
    hiCode,
    hiLine,
    hiFinish,
    hiQuantity,
    notes,
  ]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const handleApplySample = (sample: (typeof SAMPLE_AUTO_PRESETS)[number]) => {
    setActiveTab('automotriz');
    setAutoBrand(sample.brand);
    setAutoModel(sample.model);
    setAutoYear(sample.year);
    setAutoCode(sample.code);
    setAutoFinish(sample.finish);
    setFormError(null);
    setOrderReady(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (activeTab === 'automotriz') {
      if (!autoBrand.trim() || !autoModel.trim()) {
        setFormError('Indica la marca y el modelo del vehículo para identificar la variante exacta.');
        return;
      }
      const parsedYear = Number(autoYear);
      if (!autoYear.trim() || Number.isNaN(parsedYear) || parsedYear < 1950 || parsedYear > 2027) {
        setFormError('Ingresa un año de vehículo válido (ej. 2018 a 2026).');
        return;
      }
      if (!autoCode.trim()) {
        setFormError(
          'Ingresa el código de color OEM (o escribe "Muestra física" si traerás la pieza al laboratorio).'
        );
        return;
      }
    } else {
      if (!hiCode.trim()) {
        setFormError(
          'Ingresa el código RAL, Pantone o nombre de carta (o escribe "Muestra física").'
        );
        return;
      }
    }

    setOrderReady(true);
    // Programmatically trigger the external anchor cleanly without window.open
    setTimeout(() => {
      waAnchorRef.current?.click();
    }, 50);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="lineas-de-color"
      className="bg-[#121417] text-white py-16 lg:py-24 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#FFB703] mb-2">
              Herramienta 01 · Solicitud Express de Fórmula de Color
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Envía tu código directo al laboratorio de igualación
            </h2>
          </div>

          {/* Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Tipo de fórmula de color"
            className="inline-flex p-1 rounded-lg bg-[#1A1D22] border border-white/10 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'automotriz'}
              onClick={() => {
                setActiveTab('automotriz');
                setFormError(null);
                setOrderReady(false);
              }}
              className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'automotriz'
                  ? 'bg-[#E63946] text-white'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Automotriz
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hogar-industria'}
              onClick={() => {
                setActiveTab('hogar-industria');
                setFormError(null);
                setOrderReady(false);
              }}
              className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'hogar-industria'
                  ? 'bg-[#FFB703] text-[#121417]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Hogar / Industria
            </button>
          </div>
        </div>

        {/* Main 2-column Lab Form + Live Formula Preview */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#1A1D22] border border-white/10 rounded-xl p-6 sm:p-8"
          >
            {activeTab === 'automotriz' ? (
              <div className="space-y-6">
                {/* Quick OEM sample buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                  <span className="text-xs text-neutral-400">
                    Ejemplos rápidos de código OEM:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {SAMPLE_AUTO_PRESETS.map((sample) => (
                      <button
                        key={sample.code}
                        type="button"
                        onClick={() => handleApplySample(sample)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#22262D] hover:bg-[#2C313A] border border-white/10 text-xs font-mono text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span
                          aria-hidden="true"
                          className="w-3 h-3 rounded-xs border border-white/25 shrink-0"
                          style={{ backgroundColor: sample.swatchHex }}
                        />
                        <span>{sample.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="auto-brand"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Marca del vehículo
                    </label>
                    <select
                      id="auto-brand"
                      value={autoBrand}
                      onChange={(e) => {
                        setAutoBrand(e.target.value);
                        setOrderReady(false);
                      }}
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                    >
                      {AUTO_BRANDS.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="auto-model"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Modelo
                    </label>
                    <input
                      id="auto-model"
                      type="text"
                      value={autoModel}
                      onChange={(e) => {
                        setAutoModel(e.target.value);
                        setOrderReady(false);
                      }}
                      placeholder="Ej. Civic, Jetta, Hilux"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auto-year"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Año
                    </label>
                    <input
                      id="auto-year"
                      type="number"
                      min={1950}
                      max={2027}
                      value={autoYear}
                      onChange={(e) => {
                        setAutoYear(e.target.value);
                        setOrderReady(false);
                      }}
                      placeholder="2023"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm font-mono tabular-nums text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Color code + Visual Guide trigger */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="auto-code"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Código de color OEM
                    </label>
                    <button
                      type="button"
                      onClick={() => setGuideOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFB703] hover:text-[#FFD059] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>¿Dónde encontrar el código de color de mi auto?</span>
                    </button>
                  </div>
                  <input
                    id="auto-code"
                    type="text"
                    value={autoCode}
                    onChange={(e) => {
                      setAutoCode(e.target.value);
                      setOrderReady(false);
                    }}
                    placeholder="Ej. 46V, NH-731P, LA7W o escribe Muestra física"
                    className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm font-mono uppercase tracking-wider text-white placeholder:normal-case placeholder:tracking-normal placeholder:font-sans placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                  />
                </div>

                {/* Finish select */}
                <div>
                  <label
                    htmlFor="auto-finish"
                    className="block text-xs font-medium text-neutral-300 mb-2"
                  >
                    Tipo de acabado / sistema
                  </label>
                  <select
                    id="auto-finish"
                    value={autoFinish}
                    onChange={(e) => {
                      setAutoFinish(e.target.value);
                      setOrderReady(false);
                    }}
                    className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                  >
                    {AUTO_FINISH_TYPES.map((finish) => (
                      <option key={finish} value={finish}>
                        {finish}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity segmented grid */}
                <div>
                  <span className="block text-xs font-medium text-neutral-300 mb-2">
                    Cantidad requerida
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {AUTO_QUANTITIES.map((qty) => {
                      const selected = autoQuantity === qty;
                      return (
                        <button
                          key={qty}
                          type="button"
                          onClick={() => {
                            setAutoQuantity(qty);
                            setOrderReady(false);
                          }}
                          className={`px-3 py-2.5 text-xs font-medium rounded-md border transition-colors text-center cursor-pointer whitespace-nowrap ${
                            selected
                              ? 'bg-[#E63946] border-[#E63946] text-white'
                              : 'bg-[#121417] border-white/15 text-neutral-300 hover:border-white/35 hover:text-white'
                          }`}
                        >
                          {qty.split(' (')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hi-system"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Sistema o carta de color
                    </label>
                    <select
                      id="hi-system"
                      value={hiSystem}
                      onChange={(e) => {
                        setHiSystem(e.target.value);
                        setOrderReady(false);
                      }}
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                    >
                      {HOME_INDUSTRY_SYSTEMS.map((sys) => (
                        <option key={sys} value={sys}>
                          {sys}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hi-code"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Código Pantone / RAL / Carta
                    </label>
                    <input
                      id="hi-code"
                      type="text"
                      value={hiCode}
                      onChange={(e) => {
                        setHiCode(e.target.value);
                        setOrderReady(false);
                      }}
                      placeholder="Ej. RAL 7035, Pantone 286 C"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm font-mono uppercase tracking-wider text-white placeholder:normal-case placeholder:tracking-normal placeholder:font-sans placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hi-line"
                    className="block text-xs font-medium text-neutral-300 mb-2"
                  >
                    Línea de recubrimiento
                  </label>
                  <select
                    id="hi-line"
                    value={hiLine}
                    onChange={(e) => {
                      setHiLine(e.target.value);
                      setOrderReady(false);
                    }}
                    className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                  >
                    {HOME_INDUSTRY_LINES.map((line) => (
                      <option key={line} value={line}>
                        {line}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-medium text-neutral-300 mb-2">
                      Acabado superficial
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {HOME_INDUSTRY_FINISHES.map((fin) => {
                        const selected = hiFinish === fin;
                        return (
                          <button
                            key={fin}
                            type="button"
                            onClick={() => {
                              setHiFinish(fin);
                              setOrderReady(false);
                            }}
                            className={`h-11 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-[#FFB703] border-[#FFB703] text-[#121417]'
                                : 'bg-[#121417] border-white/15 text-neutral-300 hover:border-white/35 hover:text-white'
                            }`}
                          >
                            {fin}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hi-qty"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Presentación / Cantidad
                    </label>
                    <select
                      id="hi-qty"
                      value={hiQuantity}
                      onChange={(e) => {
                        setHiQuantity(e.target.value);
                        setOrderReady(false);
                      }}
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                    >
                      {HOME_INDUSTRY_QUANTITIES.map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Shared optional notes */}
            <div className="mt-6">
              <label
                htmlFor="formula-notes"
                className="block text-xs font-medium text-neutral-300 mb-2"
              >
                Notas técnicas opcionales (ej. necesito reductor, catalizador o entrega en taller)
              </label>
              <input
                id="formula-notes"
                type="text"
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setOrderReady(false);
                }}
                placeholder="Ej. Incluir 1 L de transparente UHS y 2 lijas 1500"
                className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
              />
            </div>

            {/* Inline error message (never color-only) */}
            {formError && (
              <div
                role="alert"
                className="mt-5 p-3.5 rounded-md bg-[#E63946]/15 border border-[#E63946]/40 text-sm text-red-200"
              >
                <strong className="font-semibold text-white">Falta un dato: </strong>
                {formError}
              </div>
            )}

            {/* Primary Submit Action */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#D62839] active:scale-[0.98] rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar Pedido al Laboratorio</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-medium text-neutral-200 bg-[#121417] hover:bg-[#22262D] border border-white/15 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                    <span>Mensaje copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            {/* Hidden external anchor for clean WhatsApp handoff + visible confirmation banner */}
            <a
              ref={waAnchorRef}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
            >
              Abrir WhatsApp
            </a>

            {orderReady && (
              <div
                role="status"
                className="mt-5 p-4 rounded-lg bg-[#121417] border border-[#FFB703]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-white">
                    Orden lista para WhatsApp del Laboratorio
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Si no se abrió automáticamente la ventana de WhatsApp, usa el botón directo.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#121417] bg-[#FFB703] hover:bg-[#F0AB00] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Abrir en WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.form>

          {/* Right: Live Formula Ticket Preview */}
          <div className="lg:col-span-5 bg-[#1A1D22] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <h3 className="font-display text-lg font-bold text-white">
                  Vista previa de orden de laboratorio
                </h3>
                <span className="font-mono text-xs text-[#FFB703] whitespace-nowrap shrink-0">
                  WhatsApp Directo
                </span>
              </div>

              <dl className="mt-5 divide-y divide-white/8 text-sm">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-400">División</dt>
                  <dd className="font-medium text-white text-right">
                    {activeTab === 'automotriz' ? 'Automotriz OEM' : 'Hogar / Industria'}
                  </dd>
                </div>

                {activeTab === 'automotriz' ? (
                  <>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Vehículo</dt>
                      <dd className="font-medium text-white text-right">
                        {autoBrand} {autoModel || '—'} {autoYear}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Código OEM</dt>
                      <dd className="font-mono font-semibold text-[#FFB703] uppercase text-right">
                        {autoCode.trim() || 'Pendiente'}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Sistema</dt>
                      <dd className="text-neutral-200 text-right">{autoFinish.split(' (')[0]}</dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Presentación</dt>
                      <dd className="font-mono text-white tabular-nums text-right">
                        {autoQuantity}
                      </dd>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Carta</dt>
                      <dd className="text-neutral-200 text-right">{hiSystem}</dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Código / Tono</dt>
                      <dd className="font-mono font-semibold text-[#FFB703] uppercase text-right">
                        {hiCode.trim() || 'Pendiente'}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Línea</dt>
                      <dd className="text-neutral-200 text-right">{hiLine.split(' (')[0]}</dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-400">Acabado y volumen</dt>
                      <dd className="font-mono text-white tabular-nums text-right">
                        {hiFinish} · {hiQuantity.split(' (')[0]}
                      </dd>
                    </div>
                  </>
                )}
              </dl>

              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-xs font-medium text-neutral-400 mb-2">
                  Mensaje formateado para el colorista:
                </p>
                <pre className="p-4 rounded-lg bg-[#121417] border border-white/10 font-mono text-xs text-neutral-300 whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto">
                  {formattedMessage}
                </pre>
              </div>
            </div>

            <p className="mt-5 text-xs text-neutral-400 leading-relaxed">
              Tiempo estimado de preparación al confirmar: <span className="font-mono text-neutral-200">15–25 min</span> en laboratorio. Si requieres ajuste fino por desgaste solar, trae la tapa de combustible.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Guide Modal: Where to find OEM car paint code */}
      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGuideOpen(false);
          }}
        >
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#1A1D22] border border-white/15 text-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="font-mono text-xs text-[#FFB703]">Guía rápida de identificación</p>
                <h3
                  id="guide-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white mt-1"
                >
                  ¿Dónde encontrar el código de color de tu auto?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Cerrar guía"
                className="w-10 h-10 rounded-md inline-flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Clean top-down vector schematic of OEM sticker zones */}
            <div className="mt-6 rounded-lg bg-[#121417] border border-white/10 p-5">
              <svg
                viewBox="0 0 640 220"
                role="img"
                aria-label="Diagrama superior de un automóvil señalando las 4 ubicaciones de la etiqueta de código de color"
                className="w-full h-auto max-h-48 mx-auto"
              >
                {/* Car silhouette top view */}
                <rect
                  x="110"
                  y="45"
                  width="420"
                  height="130"
                  rx="48"
                  fill="#1C2027"
                  stroke="#4B5563"
                  strokeWidth="2"
                />
                {/* Windshield & rear glass */}
                <path
                  d="M225 60 L270 68 L270 152 L225 160 Z"
                  fill="#121417"
                  stroke="#374151"
                  strokeWidth="1.5"
                />
                <path
                  d="M425 64 L390 70 L390 150 L425 156 Z"
                  fill="#121417"
                  stroke="#374151"
                  strokeWidth="1.5"
                />
                {/* Roof */}
                <rect
                  x="276"
                  y="68"
                  width="108"
                  height="84"
                  rx="10"
                  fill="#232831"
                  stroke="#374151"
                  strokeWidth="1.5"
                />
                {/* Direction label */}
                <text
                  x="76"
                  y="114"
                  fill="#9CA3AF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  FRENTE
                </text>
                <text
                  x="566"
                  y="114"
                  fill="#9CA3AF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  CAJUELA
                </text>

                {/* Marker 2: Hood / Firewall */}
                <circle cx="178" cy="110" r="14" fill="#FFB703" />
                <text
                  x="178"
                  y="115"
                  fill="#121417"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  2
                </text>

                {/* Marker 1: Driver Door Pillar B */}
                <circle cx="322" cy="50" r="14" fill="#E63946" />
                <text
                  x="322"
                  y="55"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  1
                </text>

                {/* Marker 4: Glovebox */}
                <circle cx="255" cy="144" r="14" fill="#FFB703" />
                <text
                  x="255"
                  y="149"
                  fill="#121417"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  4
                </text>

                {/* Marker 3: Trunk / Spare Wheel */}
                <circle cx="478" cy="110" r="14" fill="#FFB703" />
                <text
                  x="478"
                  y="115"
                  fill="#121417"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  3
                </text>
              </svg>
              <p className="mt-3 text-center text-xs text-neutral-400">
                El punto <span className="font-mono text-[#E63946] font-semibold">1</span> (marco de puerta del piloto) concentra más del 75% de las etiquetas OEM.
              </p>
            </div>

            {/* 4 locations breakdown */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CODE_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className="p-4 rounded-lg bg-[#121417] border border-white/10"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`font-mono text-xs font-bold ${
                        loc.id === '1' ? 'text-[#E63946]' : 'text-[#FFB703]'
                      }`}
                    >
                      0{loc.id}.
                    </span>
                    <h4 className="text-sm font-semibold text-white">{loc.title}</h4>
                  </div>
                  <p className="mt-2 text-xs text-neutral-300 leading-relaxed">{loc.detail}</p>
                  <p className="mt-2 font-mono text-[11px] text-neutral-400">
                    Frecuente en: {loc.brands}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-neutral-300">
                ¿Tu etiqueta se borró o el auto fue repintado? Escribe <span className="font-mono text-[#FFB703]">Muestra física</span> y lo medimos con espectrofotómetro.
              </p>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="px-5 py-2.5 text-xs font-semibold text-[#121417] bg-[#FFB703] hover:bg-[#F0AB00] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Entendido, volver al formulario
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
