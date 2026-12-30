export interface Product {
  id: string;
  handle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  price: number;
  color: string;
  colorHex: string;
  fit: string;
  fabric: string;
  description: string;
  details: string[];
  images: string[];
  sizes: ('S' | 'M' | 'L' | 'XL')[];
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'less-but-better-white-tee',
    handle: 'less-but-better-white-tee',
    title: 'LESS, BUT BETTER. — White Tee',
    shortTitle: 'LESS, BUT BETTER.',
    subtitle: 'White Tee',
    price: 55,
    color: 'Blanco',
    colorHex: '#F7F6F2',
    fit: 'Boxy Oversize',
    fabric: '100% Algodón Pima Peruano · 250 GSM Heavyweight',
    description:
      'Minimalismo arquitectónico llevado a una silueta boxy oversize. Confeccionada en algodón heavyweight de alto gramaje con cuello rib grueso de 3 cm y estampado frontal tipográfico en azul klein.',
    details: [
      'Corte boxy oversize con hombros caídos',
      'Cuello redondo rib reforzado de 3 cm que no se deforma',
      'Serigrafía de alta densidad resistente al lavado',
      'Pre-encogida para mantener el fit desde el primer uso',
    ],
    images: ['/images/less-but-better-1.png', '/images/less-but-better-2.png'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
  },
  {
    id: 'travis-black-tee',
    handle: 'travis-black-tee',
    title: 'TRAVIS — Black Tee',
    shortTitle: 'TRAVIS',
    subtitle: 'Black Tee',
    price: 55,
    color: 'Negro',
    colorHex: '#181818',
    fit: 'Boxy Oversize',
    fabric: '100% Algodón Pima Peruano · 250 GSM Heavyweight',
    description:
      'Gráfica editorial After Hours en tono sepia sobre base negra profunda. Estructura sólida de algodón pesado diseñada para caer con volumen natural.',
    details: [
      'Estampado halftone vintage de alto detalle',
      'Silueta amplia con caída estructurada',
      'Etiqueta tejida MOVA® en cuello interior',
      'Costuras dobles en mangas y basta inferior',
    ],
    images: ['/images/travis-1.png', '/images/travis-2.png'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Drop 01',
  },
  {
    id: 'all-in-due-time-grey-tee',
    handle: 'all-in-due-time-grey-tee',
    title: 'ALL IN DUE TIME — Grey Tee',
    shortTitle: 'ALL IN DUE TIME',
    subtitle: 'Grey Tee',
    price: 55,
    color: 'Gris',
    colorHex: '#8E8C88',
    fit: 'Boxy Oversize',
    fabric: '100% Algodón Pima Peruano · 250 GSM Heavyweight',
    description:
      'Tono gris cemento lavado con tipografía limpia y presencia atemporal. Pensada para el uso diario con actitud streetwear sin esfuerzo.',
    details: [
      'Teñido reactivo gris cemento de acabado mate',
      'Fit boxy equilibrado en pecho y hombros',
      'Algodón peinado suave al tacto y de gran cuerpo',
      'Ideal para layering o como pieza principal',
    ],
    images: ['/images/all-in-due-time-1.png', '/images/all-in-due-time-2.png'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'good-company-heavyweight-white-tee',
    handle: 'good-company-heavyweight-white-tee',
    title: 'GOOD COMPANY — Heavyweight White Tee',
    shortTitle: 'GOOD COMPANY',
    subtitle: 'Heavyweight White Tee',
    price: 55,
    color: 'Blanco',
    colorHex: '#F3F0EA',
    fit: 'Boxy Oversize',
    fabric: '100% Algodón Pima Peruano · 260 GSM Extra Heavy',
    description:
      'Nuestra prenda más pesada de la colección. Algodón extra heavyweight de 260 GSM que mantiene una silueta geométrica impecable todo el día.',
    details: [
      'Gramaje superior 260 GSM de caída rígida y limpia',
      'Cuello alto ceñido estilo vintage',
      'Gráfica minimalista frontal y detalle posterior',
      'Producción limitada en Lima, Perú',
    ],
    images: ['/images/good-company-1.png', '/images/good-company-2.png'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Heavy 260g',
  },
  {
    id: 'rare-by-nature-black-tee',
    handle: 'rare-by-nature-black-tee',
    title: 'RARE BY NATURE — Black Tee',
    shortTitle: 'RARE BY NATURE',
    subtitle: 'Black Tee',
    price: 55,
    color: 'Negro',
    colorHex: '#141414',
    fit: 'Boxy Oversize',
    fabric: '100% Algodón Pima Peruano · 250 GSM Heavyweight',
    description:
      'Identidad pura de MOVA®: Always In Motion. Base negra sólida con gráfica contrastada que destaca tanto de día como de noche.',
    details: [
      'Algodón heavyweight 250 GSM respirable',
      'Hombro caído y manga amplia al codo',
      'Acabado antipilling de larga duración',
      'Disponible en tallas S, M, L y XL',
    ],
    images: ['/images/rare-by-nature-1.png', '/images/rare-by-nature-2.png'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

export const SIZE_GUIDE = [
  { size: 'S', ancho: '55 cm', largo: '70 cm', manga: '23 cm' },
  { size: 'M', ancho: '58 cm', largo: '72 cm', manga: '24 cm' },
  { size: 'L', ancho: '61 cm', largo: '75 cm', manga: '25 cm' },
  { size: 'XL', ancho: '64 cm', largo: '78 cm', manga: '26 cm' },
];

export const BRAND_NAME = 'MOVA®';
export const BRAND_TAGLINE = 'Always In Motion.';
export const BRAND_LOGO_BG = '/images/mova-logo-bg.png';
export const BRAND_LOGO_TRANSPARENT = '/images/mova-logo-transparent.png';
export const WHATSAPP_URL = 'https://wa.me/barbhomet?s=p';
export const WHATSAPP_LABEL = 'wa.me/barbhomet?s=p';
export const CONTACT_EMAIL = 'contacto@mova.pe';
