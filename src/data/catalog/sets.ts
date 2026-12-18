// Catálogo de sets de artefactos - MVP (12 sets)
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
  {
    id: 'blizzard-strayer',
    name: 'Helada Sobre el Sustrato',
    region: 'inazuma',
    twoPiece: 'DMG contra enemigos con Estado Frío aumenta en 25%.',
    fourPiece:
      'Si el portador inflige Daño Cryo, el Crítico aumenta en 15% y el Crítico de Daño aumenta en 20%. Si el portador inflige Daño Cryo a un enemigo que ya está bajo Estado Frío, el Crítico aumenta en un 25% y el Crítico de Daño aumenta en 40%.',
  },
  {
    id: 'archaic-petra',
    name: 'Piedra Antigua',
    region: 'liyue',
    twoPiece: 'DMG contra enemigos con Elemento cambiado a Geo aumenta en 25%.',
    fourPiece:
      'Al cambiar el Elemento de un enemigo a Geo, el portador obtiene un escudo que absorbe DMG igual al 20% de su HP máximo durante 10s. El escudo tiene una durabilidad de 300%.',
  },
  {
    id: 'viridescent-wicher',
    name: 'Hechicera Verde',
    region: 'sumeru',
    twoPiece: 'DMG de Habilidad aumenta en 8%.',
    fourPiece:
      'Al usar una Habilidad que causa Daño, el enemigo tiene un 50% de probabilidad de ser infligido por el Estado Vegetalación durante 6s. Las habilidades del portador aumentan su DMG en un 25% contra enemigos con Estado Vegetalación.',
  },
  {
    id: 'widsith',
    name: 'El Saber del Viento',
    region: 'mondstadt',
    twoPiece: 'El Daño aumenta en 10% por un tipo de elemento durante 10s al usar una Habilidad.',
    fourPiece:
      'Al usar una Habilidad que inflige Daño, hay un 60% de probabilidad de obtener un buff aleatorio durante 10s: Ataque +12%, Daño del Elemento +15%, Daño de Habilidad +20%, Crítico +12% o Crítico de Daño +24%.',
  },
  {
    id: 'thundersoother',
    name: 'Estado Eléctrico Imperturbable',
    region: 'inazuma',
    twoPiece: 'DMG de Habilidad aumenta en 20%.',
    fourPiece:
      'Si el portador inflige Daño con Habilidad que causa Estado Eléctrico, el Daño de Habilidad aumenta en 35%. Si el portador está bajo Estado Eléctrico, su DMG de Habilidad aumenta en 50%.',
  },
  {
    id: 'nx0x-xingqiu',
    name: 'Xingqiu',
    region: 'liyue',
    twoPiece: '',
    fourPiece: '',
  },
];

export const ARTIFACT_SETS = artifactSets;
