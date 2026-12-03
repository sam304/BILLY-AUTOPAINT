import divAutomotrizImg from '../assets/images/div_automotriz_1796258344673.jpg';
import divIndustrialImg from '../assets/images/div_industrial_1796258345164.jpg';
import divHogarImg from '../assets/images/div_hogar_1796258349311.jpg';

export const WHATSAPP_NUMBER = '18298038911';
export const CONTACT_PHONE_DISPLAY = '+1 (829) 803-8911';
export const CONTACT_PHONE_TEL = 'tel:+18298038911';
export const SHOP_ADDRESS_SHORT = 'Avenida Estados Unidos, Plaza Caney, Local 6';
export const SHOP_ADDRESS_FULL =
  'Avenida Estados Unidos, Plaza Caney, Local 6, Bávaro, Punta Cana, La Altagracia, República Dominicana';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type DivisionId = 'automotriz' | 'industrial' | 'hogar';

export interface DivisionProductSpec {
  name: string;
  detail: string;
  codeHint: string;
}

export interface BusinessDivision {
  id: DivisionId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  fallbackGradient: string;
  accentHex: string;
  defaultTab: 'automotriz' | 'hogar-industria';
  specs: DivisionProductSpec[];
  metricsLine: string;
}

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: 'automotriz',
    index: '01',
    title: 'División Automotriz',
    subtitle: 'Igualación computarizada OEM y sistema de repintado completo',
    description:
      'Formulación exacta para talleres de hojalatería, agencias y restauradores. Lectura multiángulo por espectrofotómetro para igualar perlas, aluminios y tricapas sin diferencias de tono entre paneles.',
    image: divAutomotrizImg,
    imageAlt: 'Aplicación de pintura automotriz rojo metálico bicapa con pistola HVLP en cabina',
    fallbackGradient: 'from-[#2A1215] via-[#1A1D22] to-[#121417]',
    accentHex: '#E63946',
    defaultTab: 'automotriz',
    metricsLine: 'Base poliéster · Poliuretano 2K · Transparentes UHS · Aerosol 400 ml',
    specs: [
      {
        name: 'Bicapas y tricapas OEM',
        detail: 'Pigmentos metálicos y perlados de alto poder cubriente con secado rápido.',
        codeHint: 'OEM / VIN',
      },
      {
        name: 'Poliuretanos monocapa 2K',
        detail: 'Brillo directo de alta resistencia química y retención UV para flotillas y comerciales.',
        codeHint: 'Relación 4:1',
      },
      {
        name: 'Transparentes de alto sólido (HS/UHS)',
        detail: 'Nivelación tipo espejo, pulido ágil y protección contra intemperie.',
        codeHint: '2K UHS',
      },
      {
        name: 'Primers, masillas y spray personalizado',
        detail: 'Rellenadores 2K, promotores de adherencia para plástico y envasado en aerosol con tu color exacto.',
        codeHint: '400 ml / Galón',
      },
    ],
  },
  {
    id: 'industrial',
    index: '02',
    title: 'División Industrial',
    subtitle: 'Recubrimientos de alto desempeño y protección anticorrosiva',
    description:
      'Sistemas diseñados para plantas de manufactura, estructuras metálicas, pisos de tráfico pesado y maquinaria. Formulaciones bajo carta RAL y normas de señalización industrial.',
    image: divIndustrialImg,
    imageAlt: 'Nave industrial con piso epóxico gris satinado, señalización amarilla y estructura de acero protegida',
    fallbackGradient: 'from-[#262010] via-[#1A1D22] to-[#121417]',
    accentHex: '#FFB703',
    defaultTab: 'hogar-industria',
    metricsLine: 'Epóxicos 100% sólidos · Anticorrosivos · Tráfico · Esmaltes poliuretano',
    specs: [
      {
        name: 'Recubrimientos epóxicos para pisos y tanques',
        detail: 'Alta resistencia mecánica a montacargas, aceites hidráulicos y solventes.',
        codeHint: 'RAL 7035 / 7040',
      },
      {
        name: 'Primarios anticorrosivos de alta resistencia',
        detail: 'Ricos en zinc, fosfato de zinc y alquidálicos de secado rápido para acero estructural.',
        codeHint: 'ISO 12944',
      },
      {
        name: 'Pintura de tráfico y señalamiento',
        detail: 'Secado acelerado en vialidades, naves y estacionamientos con opción de microesfera reflejante.',
        codeHint: 'RAL 1023',
      },
    ],
  },
  {
    id: 'hogar',
    index: '03',
    title: 'Hogar y Arquitectura',
    subtitle: 'Miles de tonos preparables al instante en acabados arquitectónicos',
    description:
      'Pinturas de alto rendimiento para proyectos residenciales, remodelaciones y obra comercial. Preparamos cualquier tono de carta arquitectónica, Pantone o muestra física en minutos.',
    image: divHogarImg,
    imageAlt: 'Muro interior con acabado mate arquitectónico, abanico de tonos y rodillo de microfibra',
    fallbackGradient: 'from-[#25272C] via-[#1C1F24] to-[#121417]',
    accentHex: '#121417',
    defaultTab: 'hogar-industria',
    metricsLine: 'Acrílicas lavables · Impermeabilizantes · Esmaltes base agua y solvente',
    specs: [
      {
        name: 'Pinturas acrílicas lavables',
        detail: 'Bajo olor, resistencia a tallado húmedo y cubrimiento uniforme desde la primera mano.',
        codeHint: 'Mate / Satinado',
      },
      {
        name: 'Impermeabilizantes elastoméricos',
        detail: 'Barrera térmica y flexible contra filtraciones en losas, azoteas y muros exteriores.',
        codeHint: '5 a 10 años',
      },
      {
        name: 'Esmaltes arquitectónicos y herrería',
        detail: 'Acabado fino para puertas, barandales, madera y mobiliario metálico con secado al tacto veloz.',
        codeHint: 'Brillante / Semimate',
      },
    ],
  },
];

export const AUTO_BRANDS = [
  'Audi',
  'BMW',
  'Chevrolet',
  'Ford',
  'Honda',
  'Hyundai',
  'Jeep',
  'Kia',
  'Mazda',
  'Mercedes-Benz',
  'Nissan',
  'RAM',
  'Renault',
  'SEAT',
  'Subaru',
  'Suzuki',
  'Toyota',
  'Volkswagen',
  'Otra marca',
];

export const AUTO_FINISH_TYPES = [
  'Bicapa / Base Color (requiere transparente)',
  'Poliuretano Monocapa 2K (brillo directo)',
  'Tricapa / Perlado Especial',
  'Aerosol Personalizado 400 ml (listo para aplicar)',
  'Kit completo (Base + Transparente UHS + Catalizador)',
];

export const AUTO_QUANTITIES = [
  '¼ galón (946 ml)',
  '½ galón (1.89 L)',
  '1 galón (3.785 L)',
  'Aerosol 400 ml',
];

export const HOME_INDUSTRY_SYSTEMS = [
  'Carta RAL Classic',
  'Pantone Solid / Coated',
  'Carta Arquitectónica / NCS',
  'Igualación por muestra física',
];

export const HOME_INDUSTRY_LINES = [
  'Acrílica Lavable (Interior / Exterior)',
  'Esmalte Alquidálico / Herrería',
  'Epóxico Industrial 2K (Pisos y Acero)',
  'Anticorrosivo de Alta Resistencia',
  'Impermeabilizante Elastomérico',
  'Pintura de Tráfico',
];

export const HOME_INDUSTRY_FINISHES = ['Mate', 'Satinado', 'Brillante'];

export const HOME_INDUSTRY_QUANTITIES = [
  '1 litro',
  '¼ galón (946 ml)',
  '½ galón (1.89 L)',
  '1 galón (3.785 L)',
  'Cubeta 19 litros',
];

export interface SampleFormulaPreset {
  label: string;
  brand: string;
  model: string;
  year: string;
  code: string;
  finish: string;
  swatchHex: string;
}

export const SAMPLE_AUTO_PRESETS: SampleFormulaPreset[] = [
  {
    label: 'Mazda 46V',
    brand: 'Mazda',
    model: 'Mazda 3',
    year: '2023',
    code: '46V',
    finish: 'Tricapa / Perlado Especial',
    swatchHex: '#A61C28',
  },
  {
    label: 'Toyota 070',
    brand: 'Toyota',
    model: 'Corolla',
    year: '2022',
    code: '070',
    finish: 'Tricapa / Perlado Especial',
    swatchHex: '#ECEEF0',
  },
  {
    label: 'VW LA7W',
    brand: 'Volkswagen',
    model: 'Jetta',
    year: '2021',
    code: 'LA7W',
    finish: 'Bicapa / Base Color (requiere transparente)',
    swatchHex: '#9BA3AC',
  },
];

export interface SurfaceProfile {
  id: 'lisa' | 'rugosa' | 'metal';
  label: string;
  description: string;
  coverageSqmPerLiter: number;
  recommendedLine: string;
}

export const SURFACE_PROFILES: SurfaceProfile[] = [
  {
    id: 'lisa',
    label: 'Superficie lisa',
    description: 'Yeso sellado, tablaroca, concreto pulido o muros previamente pintados.',
    coverageSqmPerLiter: 10,
    recommendedLine: 'Acrílica lavable o esmalte base agua',
  },
  {
    id: 'rugosa',
    label: 'Superficie rugosa',
    description: 'Aplanado fino/rústico, block aparente, tirol o concreto poroso.',
    coverageSqmPerLiter: 6.5,
    recommendedLine: 'Sellador vinílico + acrílica de alto cubrimiento',
  },
  {
    id: 'metal',
    label: 'Metal / Automotriz',
    description: 'Lámina automotriz fondeada, herrería, acero estructural o maquinaria.',
    coverageSqmPerLiter: 12,
    recommendedLine: 'Primario anticorrosivo + poliuretano 2K o bicapa',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const B2B_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Antes perdíamos hasta medio día esperando igualaciones de tricapas Mazda y Honda que llegaban fuera de tono. Con el laboratorio de Billy Auto Paint recibimos la fórmula exacta en el taller y eliminamos los retrabajos de difuminado.',
    author: 'Carlos Morales Vega',
    role: 'Jefe de Cabina y Colorimetría',
    company: 'Hojalatería y Pintura Morales',
    outcome: '-68% tiempo de espera en igualación por orden de trabajo',
  },
  {
    quote:
      'Suministraron 420 litros de epóxico RAL 7035 y amarillo tráfico RAL 1023 para tres naves logísticas en entregas escalonadas. La consistencia de lote entre cubetas nos permitió cerrar la obra dos días antes del calendario.',
    author: 'Ing. Alejandra Ríos Salgado',
    role: 'Directora de Mantenimiento Industrial',
    company: 'Estructuras y Pisos Del Norte',
    outcome: '420 L entregados en ruta programada sin variación de lote',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cuánto tiempo tarda la igualación y entrega de un color?',
    answer:
      'Las fórmulas por código OEM automotriz, carta RAL o Pantone se preparan en un promedio de 15 a 25 minutos en mostrador. Si realizas tu pedido por WhatsApp antes de venir, lo tenemos mezclado y verificado para entrega inmediata o envío el mismo día.',
  },
  {
    question: '¿Pueden igualar un color si no tengo el código pero llevo una muestra física?',
    answer:
      'Sí. Contamos con espectrofotómetro digital multiángulo de 5 geometrías que escanea directamente la tapa de gasolina, fascia, moldura metálica o fragmento de muro. El equipo detecta el tono base, tamaño de partícula metálica y efecto perlado para formular la mezcla exacta.',
  },
  {
    question: '¿Envasan el color exacto de mi auto en lata de aerosol (spray)?',
    answer:
      'Sí. Envasamos cualquier código automotriz bicapa o monocapa en aerosoles de 400 ml con válvula de abanico profesional tipo pistola. Es ideal para retoques de defensas, espejos, rines y piezas pequeñas sin necesidad de compresor.',
  },
  {
    question: '¿Cuál es la diferencia entre pintura bicapa y poliuretano monocapa?',
    answer:
      'El sistema bicapa consta de una base color mate que requiere obligatoriamente transparente automotriz (clearcoat) para dar brillo y protección UV; es el estándar en autos modernos, metálicos y perlados. El poliuretano 2K monocapa ofrece brillo directo con catalizador y es preferido para colores sólidos, flotillas, maquinaria y uso industrial.',
  },
  {
    question: '¿Hacen envíos a talleres, obras o a domicilio?',
    answer:
      'Contamos con ruta de reparto local diaria sin mínimo elevado para talleres registrados B2B y entregas programadas en obra para cubetas industriales. También realizamos envíos foráneos empacados bajo norma de seguridad en 24 a 72 horas hábiles.',
  },
];

export const BUSINESS_HOURS = [
  { days: 'Lunes a Viernes', hours: '08:00 — 18:30' },
  { days: 'Sábados', hours: '08:30 — 14:30' },
  { days: 'Domingos', hours: '08:30 — 12:00 (mediodía)' },
];
