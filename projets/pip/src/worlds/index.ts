import type { Couche } from './types';
import { DOREE } from './doree';
import { ANIME } from './anime';
import { ARGILE } from './argile';
import { GUERRE } from './guerre';
import { BRIQUE } from './brique';
import { MARINE } from './marine';
import { CROQUIS } from './croquis';
export const MONDES: Record<string, Couche[]> = { doree: DOREE, anime: ANIME, argile: ARGILE, guerre: GUERRE, brique: BRIQUE, marine: MARINE, croquis: CROQUIS };
