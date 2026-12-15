export type CaminoTabRouteName = 'index' | 'mi-camino' | 'diario' | 'biblioteca';

export type CaminoTabSymbolName = {
  ios: string;
  android: string;
  web: string;
};

export type CaminoTabConfig = {
  name: CaminoTabRouteName;
  label: string;
  symbol: CaminoTabSymbolName;
};

/** Orden y copy alineados al mockup Home v1.2 (iconos lineales). */
export const CAMINO_TAB_BAR_ITEMS = [
  {
    name: 'index',
    label: 'Inicio',
    symbol: { ios: 'house', android: 'home', web: 'home' },
  },
  {
    name: 'mi-camino',
    label: 'Mi camino',
    symbol: { ios: 'map', android: 'route', web: 'route' },
  },
  {
    name: 'diario',
    label: 'Diario',
    symbol: { ios: 'square.and.pencil', android: 'edit_note', web: 'edit_note' },
  },
  {
    name: 'biblioteca',
    label: 'Biblioteca',
    symbol: { ios: 'books.vertical', android: 'local_library', web: 'local_library' },
  },
] as const satisfies readonly CaminoTabConfig[];

export const CAMINO_TAB_ROUTE_SET = new Set<string>(CAMINO_TAB_BAR_ITEMS.map((t) => t.name));