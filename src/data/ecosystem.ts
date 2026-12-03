export type AppStatus = 'available' | 'coming_soon';

export interface EcosystemApp {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  status: AppStatus;
  url?: string;
  actionLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TechnicalPillar {
  index: string;
  title: string;
  description: string;
  iconKey: 'standards' | 'simulation' | 'automation' | 'cad';
}

export const CONTACT_INFO = {
  whatsappUrl: 'https://wa.me/qr/YGGEKZ3OM62UO1',
  email: 'anibalmejiacastillo07@gmail.com',
  linkedinUrl: 'https://www.linkedin.com',
  facebookUrl: 'https://www.facebook.com',
} as const;

export const TECHNICAL_PILLARS: TechnicalPillar[] = [
  {
    index: '01',
    title: 'Cálculos y Normativa (RNE / CNE)',
    description:
      'Memorias de cálculo, dimensionamiento eléctrico y selección técnica alineada al Reglamento Nacional de Edificaciones y el Código Nacional de Electricidad.',
    iconKey: 'standards',
  },
  {
    index: '02',
    title: 'Simulación y Entornos 3D',
    description:
      'Visualización espacial en tiempo real para validar niveles de iluminación, distribución de luminarias y comportamiento de espacios arquitectónicos.',
    iconKey: 'simulation',
  },
  {
    index: '03',
    title: 'Automatización y Control Industrial',
    description:
      'Esquemas de mando y fuerza, inversión de giro, arranque estrella-triángulo y lectura práctica de contactores, relés térmicos y temporizadores.',
    iconKey: 'automation',
  },
  {
    index: '04',
    title: 'Diagramas, Esquemas y AutoCAD',
    description:
      'Planos eléctricos, simbología normalizada, esquemas unifilares y documentación visual de referencia para obra y formación académica.',
    iconKey: 'cad',
  },
];

/**
 * Catálogo del Ecosistema de Aplicaciones de MCOA SAC.
 * Para activar una aplicación en desarrollo:
 * 1. Cambia `status` de 'coming_soon' a 'available'
 * 2. Agrega su `url` correspondiente
 * 3. Cambia `actionLabel` a 'Abrir Aplicación'
 */
export const ECOSYSTEM_APPS: EcosystemApp[] = [
  {
    id: 'mundo-3d-electrico',
    index: '01',
    category: 'Simulación Lumínica 3D',
    title: 'Mundo 3D Eléctrico — Visualización de Luminarias',
    description:
      'Entorno interactivo en 3D desarrollado para visualizar en tiempo real el comportamiento y la distribución espacial de cálculos luminotécnicos ya realizados, ideal para prácticas académicas y análisis visual.',
    status: 'available',
    url: 'https://electric3dmca.vercel.app/',
    actionLabel: 'Abrir Aplicación',
    imageSrc: '/src/assets/images/app_mundo_3d_luminarias_1796326607979.jpg',
    imageAlt:
      'Entorno arquitectónico 3D mostrando distribución espacial de luminarias empotradas y haces fotométricos',
  },
  {
    id: 'calculadora-luminica-normativa',
    index: '02',
    category: 'Cálculo Normativo y Proyectos',
    title: 'Calculadora Lumínica y Esquemas Normativos 3D',
    description:
      'Herramienta técnica diseñada para arquitectos, ingenieros y proyectistas. Permite ingresar dimensiones de viviendas, hospitales o edificios para seleccionar luminarias (empotrables, viales, etc.) bajo estándares normativos, generando esquemas detallados y visualización 3D.',
    status: 'available',
    url: 'https://mejiasac.vercel.app',
    actionLabel: 'Abrir Aplicación',
    imageSrc: '/src/assets/images/app_calculadora_luminica_1796326607795.jpg',
    imageAlt:
      'Vista isométrica técnica de edificio y hospital con zonas de cálculo lumínico normativo en 3D',
  },
  {
    id: 'entrenador-automatizacion',
    index: '03',
    category: 'Control y Fuerza Industrial',
    title: 'Entrenador de Diagramas y Automatización Industrial',
    description:
      'Plataforma interactiva para aprender e interpretar planos eléctricos: visualiza componentes reales (contactores, relés, temporizadores) junto a sus esquemas de mando y fuerza (inversión de giro, arranque estrella-triángulo).',
    status: 'available',
    url: 'https://simbologiamcoa.vercel.app/',
    actionLabel: 'Abrir Aplicación',
    imageSrc: '/src/assets/images/app_automatizacion_industrial_1796326608692.jpg',
    imageAlt:
      'Tablero de automatización industrial con contactores, relés térmicos, temporizadores y cableado estructurado',
  },
  {
    id: 'biblioteca-tecnica-autocad',
    index: '04',
    category: 'Planos y Simbología CAD',
    title: 'Biblioteca Técnica, AutoCAD y Esquemas Eléctricos',
    description:
      'Repositorio de planos eléctricos, simbología normalizada, guías de instalaciones industriales y recursos técnicos para proyectos de ingeniería y construcción.',
    status: 'coming_soon',
    actionLabel: 'En Desarrollo',
    imageSrc: '/src/assets/images/app_biblioteca_autocad_1796326608728.jpg',
    imageAlt:
      'Plano eléctrico y diagrama unifilar en formato CAD con simbología normalizada de ingeniería',
  },
];
