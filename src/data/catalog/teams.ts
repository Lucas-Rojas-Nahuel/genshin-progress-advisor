// Catálogo de plantillas de equipos - MVP (4 equipos base)
// Ids en kebab-case inglés, nombres visibles en español
import type { TeamTemplate } from '@/domain/types';

export const teams: TeamTemplate[] = [
  {
    id: 'initial-team',
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    name: 'Equipo Inicial',
    minAr: 1,
    summary: 'Personajes accesibles para principiantes con roles variados.',
    slots: [
      {
        role: 'mainDps',
        primaryId: 'amber',
        substituteIds: ['diluc'],
      },
      {
        role: 'subDps',
        primaryId: 'kaeya',
        substituteIds: ['xingqiu'],
      },
      {
        role: 'support',
        primaryId: 'lisa',
        substituteIds: ['sucrose'],
      },
      {
        role: 'healer',
        primaryId: 'barbara',
        substituteIds: ['noelle'],
      },
    ],
  },
  {
    id: 'vaporize-team',
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    name: 'Vaporizado',
    minAr: 30,
    summary: 'Equipo de daño con aplicación constante de Estado Vaporize.',
    slots: [
      {
        role: 'mainDps',
        primaryId: 'xiangling',
        substituteIds: ['diluc'],
      },
      {
        role: 'subDps',
        primaryId: 'xingqiu',
        substituteIds: ['kaeya'],
      },
      {
        role: 'support',
        primaryId: 'bennett',
        substituteIds: ['fischl'],
      },
      {
        role: 'healer',
        primaryId: 'sucrose',
        substituteIds: ['barbara'],
      },
    ],
  },
  {
    id: 'electro-team',
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    name: 'Electrocargado',
    minAr: 30,
    summary: 'Equipo de daño con carga eléctrica y reacción.',
    slots: [
      {
        role: 'mainDps',
        primaryId: 'fischl',
        substituteIds: ['beidou'],
      },
      {
        role: 'subDps',
        primaryId: 'beidou',
        substituteIds: ['fischl'],
      },
      {
        role: 'support',
        primaryId: 'xingqiu',
        substituteIds: ['kaeya'],
      },
      {
        role: 'healer',
        primaryId: 'sucrose',
        substituteIds: ['bennett'],
      },
    ],
  },
  {
    id: 'diluc-team',
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    name: 'Diluc',
    minAr: 35,
    summary: 'Equipo de daño Pyro con amplio espectro de contenido.',
    slots: [
      {
        role: 'mainDps',
        primaryId: 'diluc',
        substituteIds: ['xiangling'],
      },
      {
        role: 'subDps',
        primaryId: 'xingqiu',
        substituteIds: ['bennett'],
      },
      {
        role: 'support',
        primaryId: 'bennett',
        substituteIds: ['kaeya'],
      },
      {
        role: 'healer',
        primaryId: 'sucrose',
        substituteIds: ['barbara'],
      },
    ],
  },
];

export const TEAMS = teams;
