// Catálogo de sets de artefactos - MVP (5 sets base)
// Ids en kebab-case inglés, nombres visibles en español
import type { CatalogArtifactSet } from '@/domain/types';

export const artifactSets: CatalogArtifactSet[] = [
  {
    id: 'gladiators-return',
    name: 'Retorno del Gladiador',
    region: 'mondstadt',
    twoPiece: 'DMG con armas de espada aumenta en 18%.',
    fourPiece:
      'Si el equipo tiene al menos un personaje con arma de espada, el Daño Crítico aumenta en 20%. La forma de habilidad del personaje cambia al disparar un proyectil.',
  },
  {
    id: 'noblesse-oblige',
    name: 'Noblesse Oblige',
    region: 'mondstadt',
    twoPiece: 'DMG con golpes de habilidad aumenta en 20%.',
    fourPiece:
      'Al usar una Habilidad, todos los compañeros (excluido el portador) obtienen un escudo de 20% de su HP máximo durante 10s. El escudo generado por este conjunto tiene un CD de 20s.',
  },
  {
    id: 'crimson-witch-of-flames',
    name: 'Bruja de las Llamas Carmesí',
    region: 'liyue',
    twoPiece: 'DMG contra enemigos con Estado de Pyro aumenta en 25%.',
    fourPiece:
      'Si el portador inflige Daño Pyro, la DMG contra enemigos afectados por Estado Pyro aumenta en un 35%. Si el portador inflige Daño con Habilidad que causa Estado Pyro, el Estado Pyro se aplica a todos los enemigos en un radio de 5u.',
  },
  {
    id: 'emblem-of-severed-fate',
    name: 'Emblema de Destino Cortado',
    region: 'inazuma',
    twoPiece: 'Recharge energía aumenta en 20%.',
    fourPiece:
      'La energía rotativa se genera cuando se disparan o detienen proyectiles. El daño de Habilidad aumenta en 15% cada 1% de energía rotativa. Hasta 3 stacks, máximo 45% de aumento.',
  },
  {
    id: 'instructor',
    name: 'Instructor',
    region: 'mondstadt',
    twoPiece: 'Maestría aumenta en 15.',
    fourPiece:
      'Al equitar un artefacto, el objetivo obtenido se desbloqueará. Si el objetivo es un arma o artefacto de 3★ o superior, la DMG de Habilidad aumenta en 32%.',
  },
];

export const ARTIFACT_SETS = artifactSets;
