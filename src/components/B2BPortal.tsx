import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Send } from 'lucide-react';
import { B2B_TESTIMONIALS, buildWhatsAppUrl } from '../data/catalog';

const B2B_ADVANTAGES = [
  {
    index: '01',
    title: 'Tarifa mayorista escalonada',
    detail: 'Descuentos directos en bicapas, transparentes UHS, primers, abrasivos y cubetas industriales según consumo mensual.',
  },
  {
    index: '02',
    title: 'Entregas programadas al taller u obra',
    detail: 'Dos rutas diarias de reparto local para que tu cabina o cuadrilla no detenga producción por falta de material.',
  },
  {
    index: '03',
    title: 'Archivo digital de fórmulas propias',
    detail: 'Guardamos tus igualaciones personalizadas y variantes de flotilla bajo folio para repetir lotes idénticos en minutos.',
  },
  {
    index: '04',
    title: 'Soporte técnico y préstamo de cartas',
    detail: 'Asesoría de aplicación HVLP, relación de catalizado, fichas técnicas y acceso a cartas OEM, RAL y NCS.',
  },
];

const SECTORS = [
  'Taller de hojalatería y pintura',
  'Contratista / Mantenimiento industrial',
  'Pintor arquitectónico / Obra',
  'Flotilla comercial o agencia',
];

const VOLUMES = [
  '20 a 60 litros mensuales',
  '60 a 150 litros mensuales',
  '150 a 400 litros mensuales',
  'Más de 400 litros mensuales',
];

export function B2BPortal() {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState(SECTORS[0]);
  const [volume, setVolume] = useState(VOLUMES[1]);
  const [needs, setNeeds] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!company.trim() || !contactName.trim()) {
      setErrorMsg('Ingresa el nombre del taller o empresa y la persona de contacto.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Ingresa un número de teléfono o WhatsApp válido de al menos 10 dígitos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Ingresa un correo electrónico válido para enviarte la lista de precios B2B.');
      return;
    }

    setSubmitted(true);
  };

  const b2bWhatsAppUrl = buildWhatsAppUrl(
    [
      'Hola *Billy Auto Paint (Atención B2B)*, solicito alta de cuenta mayorista y entregas programadas:',
      '',
      `• Taller / Empresa: ${company.trim()}`,
      `• Contacto: ${contactName.trim()}`,
      `• Teléfono: ${phone.trim()}`,
      `• Correo: ${email.trim()}`,
      `• Giro: ${sector}`,
      `• Consumo estimado: ${volume}`,
      needs.trim() ? `• Requerimientos: ${needs.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section
      id="talleres-b2b"
      className="bg-[#121417] text-white py-16 lg:py-24 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl pb-10 border-b border-white/10">
          <p className="font-mono text-xs text-[#FFB703] mb-2">
            Portal B2B · Talleres de Hojalatería, Contratistas y Flotillas
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Suministro continuo, precios mayoristas y entregas programadas
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Operamos como extensión de tu cabina de pintura o cuadrilla de mantenimiento. Activa tu
            cuenta profesional para recibir tarifas por volumen y respaldo técnico directo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: B2B Benefits + Adjacent Quantified Proof Testimonials */}
          <div className="lg:col-span-6 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
              {B2B_ADVANTAGES.map((adv) => (
                <div key={adv.index} className="pt-4 border-t border-white/12">
                  <span className="font-mono text-xs font-semibold text-[#FFB703]">
                    {adv.index}.
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">{adv.detail}</p>
                </div>
              ))}
            </div>

            {/* Adjacent proof: attributable workshop testimonials */}
            <div className="pt-8 border-t border-white/10">
              <p className="font-mono text-xs text-neutral-400 mb-5">
                Resultados verificados en talleres y contratistas aliados
              </p>
              <div className="space-y-5">
                {B2B_TESTIMONIALS.map((item) => (
                  <motion.blockquote
                    key={item.author}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.3 }}
                    className="p-5 rounded-xl bg-[#1A1D22] border border-white/10"
                  >
                    <p className="font-mono text-xs font-semibold text-[#FFB703] tabular-nums">
                      {item.outcome}
                    </p>
                    <p className="mt-2.5 text-sm text-neutral-200 leading-relaxed">
                      “{item.quote}”
                    </p>
                    <footer className="mt-4 pt-3 border-t border-white/8 text-xs text-neutral-400">
                      <span className="font-semibold text-white">{item.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.role}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.company}</span>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* Right: B2B Application Form */}
          <div className="lg:col-span-6 bg-[#1A1D22] border border-white/10 rounded-xl p-6 sm:p-8">
            <div className="pb-5 border-b border-white/10">
              <h3 className="font-display text-xl font-bold text-white">
                Solicitar lista de precios mayoristas
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                Un asesor técnico B2B te contacta el mismo día hábil con tu tabulador y ruta de
                entrega.
              </p>
            </div>

            {submitted ? (
              <div role="status" className="mt-6 space-y-5">
                <div className="p-5 rounded-lg bg-[#121417] border border-[#FFB703]/40">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#FFB703] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-base font-bold text-white">
                        Solicitud mayorista registrada para {company}
                      </h4>
                      <p className="mt-1 text-sm text-neutral-300 leading-relaxed">
                        Enviaremos el catálogo técnico y lista de descuentos a{' '}
                        <span className="font-mono text-white">{email}</span>. Si deseas agilizar tu
                        primer pedido hoy mismo, comparte esta ficha directo con el escritorio B2B.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={b2bWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#121417] bg-[#FFB703] hover:bg-[#F0AB00] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Enviar ficha a WhatsApp B2B</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCompany('');
                      setContactName('');
                      setPhone('');
                      setEmail('');
                      setNeeds('');
                    }}
                    className="px-4 py-3 text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Registrar otra empresa
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-company"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Nombre del taller o empresa *
                    </label>
                    <input
                      id="b2b-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ej. Hojalatería Automotriz Sur"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="b2b-contact"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Contacto responsable *
                    </label>
                    <input
                      id="b2b-contact"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Nombre y apellido"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-phone"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      id="b2b-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (829) 803-8911"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm font-mono tabular-nums text-white placeholder:font-sans placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="b2b-email"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="b2b-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="compras@tutaller.com"
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-sector"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Sector principal
                    </label>
                    <select
                      id="b2b-sector"
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                    >
                      {SECTORS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="b2b-volume"
                      className="block text-xs font-medium text-neutral-300 mb-1.5"
                    >
                      Consumo mensual estimado
                    </label>
                    <select
                      id="b2b-volume"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white focus:border-[#FFB703] focus:outline-none"
                    >
                      {VOLUMES.map((vol) => (
                        <option key={vol} value={vol}>
                          {vol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="b2b-needs"
                    className="block text-xs font-medium text-neutral-300 mb-1.5"
                  >
                    Líneas de interés o frecuencia de entrega (opcional)
                  </label>
                  <textarea
                    id="b2b-needs"
                    rows={3}
                    value={needs}
                    onChange={(e) => setNeeds(e.target.value)}
                    placeholder="Ej. Igualación diaria de bicapas OEM, transparentes UHS y entregas lunes y jueves por la mañana."
                    className="w-full p-3.5 rounded-md bg-[#121417] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFB703] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-[#E63946]/15 border border-[#E63946]/40 text-xs sm:text-sm text-red-200"
                  >
                    <strong className="font-semibold text-white">Revisa tus datos: </strong>
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E63946] hover:bg-[#D62839] active:scale-[0.98] rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Solicitar Cuenta Mayorista B2B</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
