# Bitácora de Viajero - Asesor de progreso

Proyecto de **fan no oficial** para [Genshin Impact](https://genshin.hoyoverse.com/). No está afiliado a HoYoverse ni usa arte, logos, retratos, íconos o fondos oficiales del juego.

## Versión del catálogo: 7.3

---

## Stack

- **React** 19 + TypeScript (estricto)
- **Vite** - Build y dev server
- **Tailwind CSS** - Estilos
- **React Router** - Enrutamiento SPA
- **Zustand** - Gestión de estado
- **Vitest** - Tests
- **pnpm** - Gestor de paquetes

## Arquitectura

```
src/
  app/          router y providers
  domain/       tipos y validaciones (sin React)
  engine/       funciones puras de negocio
  data/catalog/ datos de personajes, armas, sets
  repositories/ capa de persistencia (localStorage)
  services/     lógica de aplicación
  stores/       estado de UI con Zustand
  features/     vistas principales (home, inventory, tips, profile)
  components/ui/ componentes UI reutilizables
  seed/         datos de ejemplo
```

## Reglas obligatorias

1. La UI solo interactúa con `stores` y `services`; nunca accede directamente a `localStorage`
2. `domain/` y `engine/` son código puro en TypeScript
3. Las claves de `localStorage` usan el prefijo `gia:v1:` (ej: `gia:v1:characters`)
4. Datos de ejemplo incluidos para probar la aplicación

## Scripts

```bash
pnpm install          # Instalar dependencias
pnpm run dev          # Servidor de desarrollo
pnpm run build        # Build para producción
pnpm run typecheck    # Verificar tipos TypeScript
pnpm run lint         # Lint con ESLint
pnpm run test         # Tests con Vitest
pnpm run preview      # Previsualizar build local
```

## Definición de terminado

- [ ] Los 3 recorridos funcionan en la URL pública, con datos de ejemplo
- [ ] Toda recomendación explica su motivo
- [ ] Versión del catálogo y aviso de fan visibles
- [ ] Tests del motor en verde y build sin errores de tipos
- [ ] Redirección SPA configurada en Netlify
- [ ] README con decisiones, reglas, límites y camino a full-stack

## Deploy

La aplicación está desplegada en Netlify con redirección SPA para React Router.

---

🤖 Generado con [Claude Code](https://claude.com/claude-code)