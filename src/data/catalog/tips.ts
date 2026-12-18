// Catálogo de consejos - MVP
// Consejos sin spoilers, con filtros por AR mínimo
// Ids en kebab-case inglés, títulos y cuerpos en español
import type { Tip } from '@/domain/types';

export const tips: Tip[] = [
  // Consejos para principiantes (AR 1-30)
  {
    id: 'story-guide',
    minAr: 1,
    title: 'Comienza la historia',
    body: 'Completa la misión de bienvenida y abre la primera zona de Mondstadt. Esto te dará una base sólida y contará con personajes gratuitos.',
  },
  {
    id: 'first-dps',
    minAr: 1,
    title: 'Tu primer DPS',
    body: 'Invierte todos tus recursos en un único personaje DPS. Sin un DPS potente, será difícil completar el contenido principal.',
  },
  {
    id: 'free-weapons',
    minAr: 1,
    title: 'Armas gratis',
    body: 'Al equitar ciertos personajes o completar misiones, ganarás armas de 3★ o 4★. Equipa el mejor arma disponible a tu DPS.',
  },
  {
    id: 'resin-intro',
    minAr: 15,
    title: 'Resina original',
    body: 'La resina original (Original Resin) regenera cada 8 horas. Úsala en domínios de artefactos y expediciones recomendadas.',
  },
  {
    id: 'artifact-basics',
    minAr: 20,
    title: 'Artefactos básicos',
    body: 'Los artefactos de 4★ son excelentes para principios. Enfócate en los stats principales adecuados para tu personaje.',
  },

  // Consejos para AR 30+ (equipo 1)
  {
    id: 'first-team-2',
    minAr: 30,
    title: 'Tu primer equipo',
    body: 'Crea un equipo de 4 personajes con roles definidos: un DPS principal, un sub-DPS, un soporte y un curandero.',
  },
  {
    id: 'weapon-farming',
    minAr: 30,
    title: 'Farmear armas',
    body: 'Prioriza armas de 4★ con buenas estadísticas para tu DPS. Usa el material de refinamiento para mejorar.',
  },
  {
    id: 'elemental-reaction',
    minAr: 35,
    title: 'Reacciones elementales',
    body: 'Aprende a usar Vaporizado, Sobrecarga y Otros para maximizar el daño. La sincronización de habilidades es clave.',
  },

  // Consejos para AR 45+
  {
    id: '5star-artifacts',
    minAr: 45,
    title: 'Artefactos 5★',
    body: 'A partir de AR 45, los artefactos 5★ son prioritarios. Enfócate en builds optimizadas para tu DPS principal.',
  },
  {
    id: 'talent-priority',
    minAr: 45,
    title: 'Prioriza tus talentos',
    body: 'Siempre sube la habilidad principal de tu DPS antes que los demás. Las habilidades de soporte también son importantes.',
  },

  // Consejos para AR 50+
  {
    id: 'second-team',
    minAr: 50,
    title: 'Segundo equipo',
    body: 'Desarrolla un segundo equipo para contenido de tipo abisales o para variar en exploración.',
  },
  {
    id: 'artifact-optimization',
    minAr: 58,
    title: 'Optimización de artefactos',
    body: 'Con AR 58+ puedes empezar a reemplazar artefactos 4★ por 5★ con substats óptimos según la meta de tu build.',
  },
];

export const TIPS = tips;
