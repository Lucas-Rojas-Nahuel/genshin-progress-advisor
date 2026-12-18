// Catálogo de armas - MVP (15 armas base)
// Ids en kebab-case inglés, nombres visibles en español
import type { CatalogWeapon } from '@/domain/types';

export const weapons: CatalogWeapon[] = [
  // Espada 4★
  {
    id: 'favonius-sword',
    name: 'Espada Favonius',
    type: 'sword',
    rarity: 4,
    region: 'mondstadt',
  },
  {
    id: 'sacrificial-sword',
    name: 'Espada Sacrificial',
    type: 'sword',
    rarity: 4,
    region: 'mondstadt',
  },
  {
    id: 'the-flute',
    name: 'El Arpa',
    type: 'sword',
    rarity: 4,
    region: 'mondstadt',
  },
  {
    id: 'harbinger-of-dawn',
    name: 'Portador del Alba',
    type: 'sword',
    rarity: 4,
    region: 'mondstadt',
  },

  // Espada 3★
  {
    id: 'prototype-archaic',
    name: 'Arca Prototipo',
    type: 'sword',
    rarity: 3,
    region: 'liyue',
  },
  {
    id: 'debate-club',
    name: 'Club de Discusión',
    type: 'sword',
    rarity: 3,
    region: 'mondstadt',
  },
  {
    id: 'white-tassel',
    name: 'Moño Blanco',
    type: 'sword',
    rarity: 3,
    region: 'liyue',
  },
  {
    id: 'rainslasher',
    name: 'Cortador de Lluvia',
    type: 'sword',
    rarity: 3,
    region: 'liyue',
  },

  // Espada 5★ (ejemplo para Diluc)
  {
    id: 'serpent-spine',
    name: 'Espina de Serpiente',
    type: 'sword',
    rarity: 5,
    region: 'liyue',
  },
  {
    id: 'whiteblind',
    name: 'Ceguera Blanca',
    type: 'sword',
    rarity: 5,
    region: 'liyue',
  },
  {
    id: 'unforged',
    name: 'No Forjado',
    type: 'sword',
    rarity: 5,
    region: 'inazuma',
  },

  // Lanza 4★
  {
    id: 'favonius-lance',
    name: 'Lanza Favonius',
    type: 'polearm',
    rarity: 4,
    region: 'mondstadt',
  },

  // Lanza 3★
  {
    id: 'prototype-starglitter',
    name: 'Espirituón Prototipo',
    type: 'polearm',
    rarity: 3,
    region: 'liyue',
  },
  {
    id: 'deathmatch',
    name: 'Apuesta de Muerte',
    type: 'polearm',
    rarity: 4,
    region: 'fontaine',
  },
  {
    id: 'fish-claw',
    name: 'Garra de Pez',
    type: 'polearm',
    rarity: 4,
    region: 'fontaine',
  },

  // Arco 4★
  {
    id: 'favonius-warbow',
    name: 'Arco Favonius',
    type: 'bow',
    rarity: 4,
    region: 'mondstadt',
  },
  {
    id: 'sacrificial-bow',
    name: 'Arco Sacrificial',
    type: 'bow',
    rarity: 4,
    region: 'mondstadt',
  },

  // Arco 3★
  {
    id: 'silver-hunter',
    name: 'Cazador Plata',
    type: 'bow',
    rarity: 4,
    region: 'inazuma',
  },

  // Catalizador 4★
  {
    id: 'mappa-mare',
    name: 'Mapa de Mar',
    type: 'catalyst',
    rarity: 4,
    region: 'liyue',
  },
  {
    id: 'sacrificial-catalyst',
    name: 'Catalizador Sacrificial',
    type: 'catalyst',
    rarity: 4,
    region: 'mondstadt',
  },

  // Catalizador 3★
  {
    id: 'prototype-tales',
    name: 'Tales del Viajero',
    type: 'catalyst',
    rarity: 3,
    region: 'mondstadt',
  },
  {
    id: 'violet-tracer',
    name: 'Trazo Violeta',
    type: 'bow',
    rarity: 4,
    region: 'inazuma',
  },
];

export const WEAPONS = weapons;
