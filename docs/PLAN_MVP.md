# PLAN_MVP: asesor de progreso para Genshin Impact

Proyecto de fan no oficial. No está afiliado a HoYoverse ni usa arte oficial.

- **Versión del catálogo:** 7.3 (publicada el 16/12/2026)
- **Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Vitest
- **Persistencia:** `localStorage`, un solo usuario
- **Dedicación:** 8–10 h por semana

## 1. Alcance

| Dentro del MVP | Fuera (v2 o más) |
|---|---|
| Perfil: AR, WL, región, filtro anti-spoilers | Backend, login, varios usuarios |
| Inventario de personajes, armas y artefactos | Resina y materiales |
| Equipos por plantillas | Generación automática de equipos |
| Prioridades y evaluación de artefactos y armas | Cálculo de daño |
| Consejos sin spoilers, datos de ejemplo | APIs externas, gachapón, historia |

## 2. Modelo de datos

```ts
// domain/types.ts
export type ID = string;
export type ISODate = string;

export interface BaseEntity {
  id: ID;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export type Element =
  | 'pyro' | 'hydro' | 'anemo' | 'electro' | 'dendro' | 'cryo' | 'geo';
export type WeaponType = 'sword' | 'claymore' | 'polearm' | 'bow' | 'catalyst';
export type Role = 'mainDps' | 'subDps' | 'support' | 'healer';
export type Rarity = 3 | 4 | 5;

// El orden del array define el avance
export const REGIONS = [
  'mondstadt', 'liyue', 'inazuma', 'sumeru',
  'fontaine', 'natlan', 'nodkrai', 'snezhnaya',
] as const;
export type Region = (typeof REGIONS)[number];

export type StatKey =
  | 'atk' | 'hp' | 'def' | 'critRate' | 'critDmg'
  | 'energyRecharge' | 'elementalMastery';
export type SubstatKey = StatKey | 'atkPct' | 'hpPct' | 'defPct';
export type MainStatKey = SubstatKey | 'elementalDmg' | 'physicalDmg' | 'healingBonus';
export type ArtifactSlot = 'flower' | 'plume' | 'sands' | 'goblet' | 'circlet';

/* ---------- Datos del usuario ---------- */

export interface Profile extends BaseEntity {
  adventureRank: number;          // 1–60
  worldLevel: number;             // 0–9
  unlockedRegion: Region;
  hideSpoilers: boolean;
}

export interface OwnedCharacter extends BaseEntity {
  catalogId: ID;
  level: number;                  // 1–100
  constellation: number;          // 0–6
  talentNormal: number;
  talentSkill: number;
  talentBurst: number;
  stats: Partial<Record<StatKey, number>>;
}

export interface OwnedWeapon extends BaseEntity {
  catalogId: ID;
  level: number;                  // 1–90
  refinement: 1 | 2 | 3 | 4 | 5;
  equippedById: ID | null;        // OwnedCharacter.id
}

export interface Substat {
  key: SubstatKey;
  value: number;
  upgrades?: number;              // mejoras además del valor inicial
}

export interface OwnedArtifact extends BaseEntity {
  setId: ID;
  slot: ArtifactSlot;
  rarity: 4 | 5;
  level: number;                  // 0–20
  mainStat: MainStatKey;
  substats: Substat[];            // máx. 4; tabla propia al migrar
  equippedById: ID | null;
}

/* ---------- Catálogo (solo lectura) ---------- */

export interface CatalogCharacter {
  id: ID;
  name: string;
  element: Element;
  weaponType: WeaponType;
  rarity: 4 | 5;
  region: Region;
  roles: Role[];
  usefulStats: SubstatKey[];
  recommendedSetIds: ID[];
  recommendedWeaponIds: ID[];     // de mejor a peor
}

export interface CatalogWeapon {
  id: ID;
  name: string;
  type: WeaponType;
  rarity: Rarity;
  region: Region;
}

export interface CatalogArtifactSet {
  id: ID;
  name: string;
  region: Region;
  twoPiece: string;               // texto propio y breve
  fourPiece: string;
}

export interface Catalog {
  gameVersion: string;
  characters: CatalogCharacter[];
  weapons: CatalogWeapon[];
  artifactSets: CatalogArtifactSet[];
  teams: TeamTemplate[];
  tips: Tip[];
}

export interface TeamSlot {
  role: Role;
  primaryId: ID;
  substituteIds: ID[];
}

export interface TeamTemplate {
  id: ID;
  name: string;
  minAr: number;
  summary: string;                // por qué funciona
  slots: [TeamSlot, TeamSlot, TeamSlot, TeamSlot];
}

export interface Tip {
  id: ID;
  minAr: number;
  region?: Region;
  title: string;
  body: string;
}

/* ---------- Salida del motor ---------- */

export type Verdict = 'now' | 'enough' | 'wait';

export interface Recommendation {
  id: ID;
  target: { kind: 'character' | 'weapon' | 'artifact'; id: ID };
  verdict: Verdict;               // Priorizar ahora / Suficiente / Esperar
  title: string;
  reason: string;                 // siempre visible
  ruleId: string;
  score: number;                  // ordena la lista
}
```

Las recomendaciones **no se guardan**: se calculan a partir del perfil, el inventario y el catálogo.

### Restricciones a validar

- Un personaje equipa una sola arma y una sola pieza por ranura.
- El arma debe coincidir con `weaponType`.
- Un personaje no puede repetirse por `catalogId`; las armas sí.
- El WL se sugiere desde el AR y se puede bajar un nivel a mano.

## 3. Catálogo inicial propuesto

Verificá nombres en español y datos dentro del juego antes de cargarlos.

- **Personajes (12):** Amber, Kaeya, Lisa, Bárbara, Noelle, Fischl, Sacarosa, Bennett, Xiangling, Xingqiu, Beidou, Diluc.
- **Armas (15, nombres en inglés):** Favonius Sword, Sacrificial Sword, The Flute, Harbinger of Dawn, Prototype Archaic, Rainslasher, Debate Club, Favonius Lance, "The Catch", White Tassel, Favonius Warbow, Sacrificial Bow, Sacrificial Fragments, Thrilling Tales of Dragon Slayers, Magic Guide.
- **Sets (5):** Gladiator's Finale, Noblesse Oblige, Crimson Witch of Flames, Emblem of Severed Fate, Instructor.
- **Equipos (4):** Inicial (Amber, Kaeya, Lisa, Bárbara); Vaporizado (Xiangling, Xingqiu, Bennett, Sacarosa); Electrocargado (Fischl, Beidou, Xingqiu, Sacarosa); Diluc (Diluc, Xingqiu, Bennett, Sacarosa).

## 4. Umbrales iniciales (para revisar)

### AR, WL y objetivos

| AR | WL | Nivel máx. personaje | Objetivo DPS / apoyo | Talentos DPS | Foco |
|---|---|---|---|---|---|
| 1–24 | 0–1 | 20 (40 desde AR 15) | 40 / 20–40 | 1–2 | Historia y un DPS |
| 25–29 | 2 | 50 | 50 / 40 | 2 | Personaje y arma |
| 30–34 | 3 | 60 | 60 / 50 | 4 | Primer equipo |
| 35–39 | 4 | 70 | 70 / 60 | 5 | Armas |
| 40–44 | 5 | 80 | 80 / 60–70 | 6 | Talentos |
| 45–49 | 6 | 80 | 80 / 70 | 7 | Empezar artefactos 5★ |
| 50–57 | 7–8 | 90 | 80–90 / 70–80 | 8 | Artefactos del equipo principal |
| 58–60 | 9 | 90 | 90 / 80 | 9 | Optimizar y segundo equipo |

Los niveles 95 y 100 se pueden cargar, pero el MVP nunca los recomienda.

### Reglas de prioridad

| Regla | Condición | Etiqueta |
|---|---|---|
| `char-below` | Nivel a 10 o más del objetivo | Priorizar ahora |
| `char-near` | Cumple el objetivo, o le faltan menos de 10 | Suficiente por ahora |
| `weapon-dps` | Arma del DPS por debajo de su nivel | Priorizar ahora |
| `weapon-temp` | Arma de 3★ con una mejor disponible | Esperar / cambiar |
| `art-early` | AR menor que 45 y pieza por perfeccionar | Esperar |
| `art-4star` | AR 45 o más y pieza de 4★ | Esperar / cambiar |

Orden: DPS principal, apoyos del equipo activo, resto.

### Evaluación de artefactos (5★)

Se mide cada substat en **subidas equivalentes**: `valor / valor medio por subida`.

| Substat | Media | Substat | Media |
|---|---|---|---|
| Prob. Crítico | 3,3 % | Daño Crítico | 6,6 % |
| ATQ % | 4,96 % | Vida % | 4,96 % |
| DEF % | 6,2 % | Recarga | 5,5 % |
| Maestría | 19,8 | ATQ plano | 16,5 |
| Vida plana | 254 | DEF plana | 19,7 |

Sumá solo las stats de `usefulStats`. Las planas cuentan la mitad.

| Nivel de la pieza | Seguir si las subidas útiles son | Si no |
|---|---|---|
| 0–3 | 2 o más substats útiles | Esperar otra pieza |
| 4–11 | 2,5 o más | Esperar |
| 12–19 | 3,5 o más | Suficiente por ahora |
| 20 | 5 o más es muy buena | Cambiar más adelante |

Si el usuario cargó `upgrades`, se muestra además cuántas fueron a stats útiles. No cambia el veredicto.

## 5. Arquitectura de carpetas

```text
src/
  app/            router, providers, layout
  domain/         tipos y validaciones (sin React)
  engine/         funciones puras
    rules/        characters.ts, weapons.ts, artifacts.ts, teams.ts, tips.ts
    thresholds.ts
  data/catalog/   characters.ts, weapons.ts, sets.ts, teams.ts, tips.ts
  repositories/
    Repository.ts
    localStorage/
  services/       profile, character, weapon, artifact, catalog, demo
  stores/         Zustand: estado de UI sobre los servicios
  features/       profile/, inventory/, advisor/, tips/
  components/ui/  botones, campos, tarjetas, etiquetas
  seed/           datos de ejemplo
```

```ts
export interface Repository<T extends BaseEntity> {
  list(): Promise<T[]>;
  getById(id: ID): Promise<T | null>;
  save(entity: T): Promise<T>;
  remove(id: ID): Promise<void>;
}
```

Reglas de dependencia:

1. La UI usa `stores` y `services`. Nunca toca `localStorage`.
2. `engine` recibe datos y devuelve resultados. No importa React ni repositorios.
3. Claves versionadas: `gia:v1:characters`.
4. Al migrar a Express se cambian los repositorios por clientes HTTP y se suma autenticación y validación en el servidor.

## 6. Hoja de ruta (10 semanas y 1 de margen)

| Semana | Trabajo | Se cierra cuando |
|---|---|---|
| 1 | Vite, TS estricto, Tailwind, ESLint, rutas, primer deploy | Hay una URL pública en Netlify |
| 2 | Tipos, catálogo y validaciones | El catálogo compila y un test valida sus referencias |
| 3 | Repositorios, servicios, stores, `seed` | Los datos sobreviven a recargar y se pueden restaurar |
| 4 | Layout, perfil y personajes | Se puede crear, editar y borrar personajes |
| 5 | Armas y artefactos | Equipar respeta las restricciones |
| 6 | Motor de prioridades | Cada regla tiene tests y muestra su motivo |
| 7 | Equipos con suplentes | Muestra equipos completos y qué falta en los demás |
| 8 | Evaluación de artefactos, consejos, spoilers | Ningún contenido bloqueado aparece |
| 9 | Responsive, accesibilidad, estados vacíos | Los 3 recorridos funcionan a 360 px y con teclado |
| 10 | Tests finales, README, capturas, deploy | Se cumple la definición de terminado |
| 11 | Margen | Correcciones |

Diseñá en Figma durante las semanas 1 a 3, en paralelo.

## 7. Definición de terminado

- [ ] Los 3 recorridos funcionan en la URL pública, con datos de ejemplo.
- [ ] Toda recomendación explica su motivo.
- [ ] Versión del catálogo y aviso de proyecto de fan visibles.
- [ ] Tests del motor en verde y build sin errores de tipos.
- [ ] Redirección SPA configurada en Netlify.
- [ ] README con decisiones, reglas, límites y camino a full-stack.
