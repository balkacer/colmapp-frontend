export type AssetSource =
  | { type: 'url'; value: string }
  | { type: 'local'; value: string };

const icons: Record<`icons.${string}`, AssetSource> = {
  'icons.search': {
    type: 'local',
    value: '/assets/icons/search.svg',
  },
  'icons.list': {
    type: 'local',
    value: '/assets/icons/list.svg',
  },
  'icons.grid': {
    type: 'local',
    value: '/assets/icons/grid.svg',
  },
  'icons.x': {
    type: 'local',
    value: '/assets/icons/x.svg',
  },
  'icons.sale': {
    type: 'local',
    value: '/assets/icons/sale.svg',
  },
  'icons.products': {
    type: 'local',
    value: '/assets/icons/products.svg',
  },
  'icons.reports': {
    type: 'local',
    value: '/assets/icons/reports.svg',
  },
  'icons.settings': {
    type: 'local',
    value: '/assets/icons/settings.svg',
  },
};

export const ASSETS: Record<string, AssetSource> = {
  'app.logo': {
    type: 'local',
    value: '/assets/brand/colmapp_logo_w.svg',
  },
  'brand.logo': {
    type: 'local',
    value: '/assets/brand/colmapp_logo.png',
  },
  'product.placeholder': {
    type: 'local',
    value: '/assets/placeholders/product.jpg',
  },
  'product.image': {
    type: 'local',
    value: '/assets/placeholders/product.jpg',
  },
  ...icons,
};