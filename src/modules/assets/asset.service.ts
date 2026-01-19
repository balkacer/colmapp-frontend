import { ASSETS } from './assets.config';

export function getAsset(key: string): string {
  const asset = ASSETS[key];

  if (!asset) {
    console.warn(`[AssetService] Asset not found: ${key}`);
    return '';
  }

  switch (asset.type) {
    case 'url':
      return asset.value;

    case 'local':
      return asset.value;

    default:
      return '';
  }
}