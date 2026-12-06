import type { LandUnit } from './types';

const GUNTHAS_PER_ACRE = 40;
const ACRES_PER_HECTARE = 2.47105;

/**
 * Convert agricultural land measurement into standard acres.
 * - 1 acre = 40 gunthas
 * - 1 hectare = 2.47105 acres
 */
export function convertToAcres(size: number | null | undefined, unit: LandUnit = 'acre'): number | null {
  if (size === null || size === undefined || Number.isNaN(size) || size < 0) {
    return null;
  }

  switch (unit) {
    case 'acre':
      return Number(size.toFixed(4));
    case 'guntha':
      return Number((size / GUNTHAS_PER_ACRE).toFixed(4));
    case 'hectare':
      return Number((size * ACRES_PER_HECTARE).toFixed(4));
    default:
      return Number(size.toFixed(4));
  }
}
