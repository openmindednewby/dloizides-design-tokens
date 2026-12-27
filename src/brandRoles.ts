import { contrastRatio } from './contrast';
import { resolveOnBrand } from './onBrand';

/** Two brand colours by job: bright fills carry onBrandBright, strong words and links carry onBrandStrong when filled. */
export interface BrandRoles {
  brandBright: string;
  onBrandBright: string;
  brandStrong: string;
  onBrandStrong: string;
}

/** One measured foreground on background pair. */
export interface BrandRolePair {
  name: string;
  foreground: string;
  background: string;
  ratio: number;
}

/** The two brand roles with the ink derived for each fill. */
export function brandRoles(brandBright: string, brandStrong: string): BrandRoles {
  return {
    brandBright,
    onBrandBright: resolveOnBrand(brandBright),
    brandStrong,
    onBrandStrong: resolveOnBrand(brandStrong),
  };
}

function measured(name: string, foreground: string, background: string): BrandRolePair {
  return { name, foreground, background, ratio: contrastRatio(foreground, background) };
}

/** Every pair the roles create: both fills with their inks, then strong words on each named ground. */
export function brandRolePairs(roles: BrandRoles, grounds: Readonly<Record<string, string>>): BrandRolePair[] {
  const fills = [
    measured('onBrandBright on brandBright', roles.onBrandBright, roles.brandBright),
    measured('onBrandStrong on brandStrong', roles.onBrandStrong, roles.brandStrong),
  ];
  const words = Object.entries(grounds).map(([ground, color]) => measured(`brandStrong on ${ground}`, roles.brandStrong, color));
  return [...fills, ...words];
}
