# CLAUDE.md — Asesor de progreso para Genshin Impact

## Identidad y alcance
- Proyecto de **fan no oficial**. No está afiliado a HoYoverse ni usa arte, logos, retratos, íconos o fondos oficiales del juego[cite: 1, 2].
- Versión del catálogo fijada en **7.3** (debe mostrarse de forma visible en la app)[cite: 1, 2].
- Dedicación estimada: **8–10 horas por semana** (hoja de ruta de 10 semanas + 1 de margen).
- Dentro del MVP: perfil (AR, WL, región, filtro anti-spoilers), inventario de personajes/armas/artefactos con persistencia en `localStorage` (un solo usuario), equipos por plantillas con suplentes, prioridades y evaluación de artefactos/armas, consejos sin spoilers y datos de ejemplo[cite: 1].
- Fuera del MVP (v2+): backend, login, varios usuarios, resina y materiales, generación automática de equipos, cálculo de daño, APIs externas, gachapón o historia[cite: 1].

## Stack y arquitectura
- Usar únicamente pnpm como gestor de paquetes (pnpm install, pnpm run ...). Nunca usar npm ni generar package-lock.json.
- Stack: React, TypeScript (estricto), Vite, Tailwind CSS, React Router, Zustand, Vitest[cite: 1].
- Documentación de referencia: `docs/PLAN_MVP.md` y `docs/FIGMA_SPEC.md`[cite: 2, 3, 4].
- Estructura en `src/`: `app/`, `domain/`, `engine/` (`rules/`, `thresholds.ts`), `data/catalog/`, `repositories/` (`Repository.ts`, `localStorage/`), `services/`, `stores/`, `features/`, `components/ui/`, `seed/`[cite: 1].

## Reglas obligatorias
1. La UI (`features/`, `components/ui/`, `app/`) solo interactúa con `stores` y `services`; nunca accede directamente a `localStorage`[cite: 1].
2. `domain/` y `engine/` son código puro en TypeScript: no importan React ni repositorios, y las recomendaciones se calculan en memoria sin guardarse[cite: 1].
3. Las claves de `localStorage` van versionadas con el prefijo `gia:v1:` (por ejemplo, `gia:v1:characters`)[cite: 1].
4. Mantener la capa de repositorios/servicios desacoplada para facilitar una futura migración a clientes HTTP con Node.js/Express[cite: 1].
5. Respetar los lineamientos visuales de `docs/FIGMA_SPEC.md` (paleta, tipografías `Marcellus` y `Nunito Sans`, rombos elementales/iniciales, accesibilidad y contraste)[cite: 2, 3].

## Flujo de trabajo con Claude Code
- Antes de editar múltiples archivos o iniciar una semana del plan, proponer el plan concreto y esperar confirmación.
- Al cerrar una tarea o semana, ejecutar verificaciones de tipos, tests (`Vitest`) y build según corresponda[cite: 1].