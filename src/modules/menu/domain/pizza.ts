/** Entidad de producto del menú. Sin dependencias de framework. */
export interface Pizza {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly imageUrl: string;
  readonly badge: string;
  readonly note: string;
}

export type PizzaId = 'peperoni' | 'albahaca' | 'champinones-con-pollo' | 'hawaiana';
