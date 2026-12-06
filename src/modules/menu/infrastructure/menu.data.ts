import type { Pizza } from '../domain/pizza';

/**
 * Catálogo de especialidades con fotografías propias en `public/pizzas/`.
 * Cuando exista CMS o API, esta implementación se reemplaza sin tocar la UI.
 */
export const specialties: readonly Pizza[] = [
  {
    id: 'peperoni',
    name: 'Peperoni',
    description:
      'Salsa pomodoro rústica de San Marzano, mozzarella fior di latte fundida y lonchas generosas de pepperoni curado que se curvan en copas crujientes al salir del horno, terminadas con orégano y aceite de oliva virgen extra.',
    price: 35000,
    imageUrl: '/pizzas/peperoni.webp',
    badge: 'Clásica Irresistible',
    note: 'Pepperoni Ahumado',
  },
  {
    id: 'albahaca',
    name: 'Albahaca',
    description:
      'Pomodoro de San Marzano, mozzarella fior di latte fresca y hojas de albahaca cortadas al momento, con aceite de oliva virgen extra y sal marina. La receta napolitana en su forma más pura.',
    price: 35000,
    imageUrl: '/pizzas/albahaca.webp',
    badge: 'Fresca de Autor',
    note: 'Albahaca del Huerto',
  },
  {
    id: 'champinones-con-pollo',
    name: 'Champiñones con Pollo',
    description:
      'Base bianca de crema de leche y ajo, pechuga de pollo salteada, champiñones frescos laminados, mozzarella fior di latte y Parmigiano Reggiano, con un toque de tomillo.',
    price: 35000,
    imageUrl: '/pizzas/pollo-champinon.webp',
    badge: 'Crema de la Casa',
    note: 'Pollo & Champiñón',
  },
  {
    id: 'hawaiana',
    name: 'Hawaiana',
    description:
      'Salsa pomodoro de San Marzano, mozzarella fior di latte, jamón cocido artesanal y piña dorada caramelizada, con el clásico contraste dulce y salado.',
    price: 35000,
    imageUrl: '/pizzas/hawaiana.webp',
    badge: 'Dulce & Salada',
    note: 'Piña Caramelizada',
  },
];
