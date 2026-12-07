/**
 * Oferta de inauguración mostrada en el modal de bienvenida.
 * Contenido tomado de los flyers oficiales en `public/promos/`.
 */
export const inaugurationOffer = {
  id: 'inauguracion',
  title: 'Gran inauguración',
  description: 'Tu primera pizza con domicilio gratis.',
  price: 19999,
  coverage: 'Mosquera · Funza · Madrid',
  desktopImage: '/promos/inauguracion-desktop.webp',
  desktopImageWidth: 1920,
  desktopImageHeight: 1072,
  desktopImageAlt:
    'Flyer de gran inauguración: tu primera pizza con domicilio gratis por $19.999, cobertura en Mosquera, Funza y Madrid.',
  mobileImage: '/promos/inauguracion-mobile.webp',
  mobileImageWidth: 1080,
  mobileImageHeight: 1342,
  mobileImageAlt:
    'Flyer de gran inauguración: tu primera pizza con domicilio gratis por $19.999, cobertura en Mosquera, Funza y Madrid.',
  whatsappMessage:
    'Hola, quiero aprovechar la oferta de inauguración: mi primera pizza con domicilio gratis por $19.999.',
} as const;

export type InaugurationOffer = typeof inaugurationOffer;
