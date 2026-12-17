# FIGMA_SPEC: asesor de progreso (proyecto de fan no oficial)

## 1. Dirección visual

Un **menú de juego de fantasía, sereno y legible**: azul noche, filetes dorados y texto crema. El elemento distintivo es el **sello de veredicto**, un rombo con icono que acompaña cada recomendación junto a su motivo. El resto se mantiene sobrio.

Sin logos, retratos, iconos ni fondos del juego. Los personajes se representan con un rombo del color de su elemento y sus iniciales.

### Color

| Token | Hex | Uso |
|---|---|---|
| `bg` | #141A2E | Fondo |
| `surface` | #1F2742 | Tarjetas |
| `surface-raised` | #2A3354 | Modales, hover |
| `line` | #3F496E | Bordes |
| `gold` | #D9B46A | Acción principal, selección, foco |
| `cream` | #F3E9D2 | Texto principal |
| `muted` | #AEB4CB | Texto secundario |
| `now` | #F0806A | Priorizar ahora (rombo lleno) |
| `enough` | #6FCBA0 | Suficiente (rombo con tilde) |
| `wait` | #8FA8D8 | Esperar (rombo con reloj) |
| `danger` | #FF6B7A | Errores y borrado |

Elementos: Pyro #EF7A45, Hydro #4CB8F0, Anemo #6FD6B8, Electro #B58BEA, Dendro #9CCC48, Cryo #A5E3EC, Geo #E5B93C.

El color nunca va solo: siempre lo acompaña texto o icono.

### Tipografía (Google Fonts)

- **Marcellus** para títulos: 32 / 24 / 20 px.
- **Nunito Sans** para interfaz y texto: 16 / 14 / 12 px, con números tabulares en las stats.

### Forma y profundidad

- Espaciado en múltiplos de 4; separación habitual de 16 y 24 px.
- Radio: 4 px en campos, 10 px en tarjetas.
- Tarjetas principales con esquina superior derecha biselada de 12 px y borde de 1 px.
- Elevación por cambio de superficie; sombra solo en modales (`0 12px 32px #00000066`).
- Iconos lineales de 1,5 px (Lucide) y rombos como motivo.
- Contraste AA, foco dorado de 2 px y áreas táctiles de 44 px.

## 2. Layout

- **Escritorio (1440 px):** barra lateral de 240 px y contenido de hasta 1100 px en 12 columnas.
- **Móvil (390 px):** una columna, barra inferior y formularios a pantalla completa.
- **Navegación:** Inicio (equipos y prioridades), Inventario, Consejos, Perfil.

```text
Escritorio                        Móvil
+------+----------------------+   +--------------+
| Nav  | AR 42 · WL 5         |   | AR 42 · WL 5 |
|      | Prioridades | Equipo |   | Prioridades  |
|      |             | sugerido|  | Equipo       |
+------+----------------------+   | [barra nav]  |
                                  +--------------+
```

## 3. Pantallas

### A. Perfil y progreso
- Campo AR (1–60) y WL sugerido, con opción de bajar un nivel.
- Selector de región desbloqueada.
- Interruptor "Ocultar spoilers" con explicación breve.
- Botones "Cargar datos de ejemplo" y "Borrar mis datos", con confirmación.
- Aviso: "Tus datos se guardan solo en este navegador".

### B. Inventario
- Pestañas: Personajes, Armas, Artefactos.
- Filtros por elemento, tipo, set o ranura.
- Tarjetas: nombre, nivel, constelación o refinamiento, y quién lo equipa.
- Formulario en panel lateral (móvil: pantalla completa), por grupos: datos básicos, talentos, stats.
- Artefacto: set, ranura, rareza, nivel, stat principal y 4 filas de substat (tipo, valor, subidas opcionales).
- Estados: vacío, error de validación, guardado.

### C. Inicio: prioridades y equipos
- Encabezado con AR, WL y versión 7.3.
- Lista de prioridades ordenada: sello, título, motivo y acción "Editar".
- Filtro: Todas, Priorizar ahora, Suficiente, Esperar.
- Equipos: 4 casillas con rol, personaje y suplentes. Las faltantes usan borde punteado.
- Detalle de artefacto: substats con barra de subidas equivalentes y veredicto.

### D. Consejos a futuro
- Agrupados en "Ahora" y "Más adelante".
- Cada uno indica su AR mínimo.
- Los ocultos se resumen como "3 consejos ocultos por tu progreso", sin títulos ni regiones.

## 4. Componentes

Navegación, botón (primario, secundario, peligro), campo numérico, selector, interruptor, pestañas, chip de filtro, sello de veredicto, tarjeta de personaje, arma y artefacto, fila de substat, casilla de equipo, tarjeta de consejo, panel lateral, diálogo, estado vacío y toast.

Usá Auto Layout, variables para color y espaciado, y variantes para estados (normal, hover, foco, deshabilitado, error).

## 5. Prompt para la IA de Figma

```text
Diseñá una web app responsive en español llamada "Bitácora de Viajero": un asesor
de progreso de cuenta, proyecto de fan no oficial de Genshin Impact. No uses logos,
personajes dibujados, iconos ni fondos del juego. Representá cada personaje con un
rombo del color de su elemento y sus iniciales.

Estilo: menú de juego de fantasía, sereno y legible. Fondo #141A2E, tarjetas
#1F2742, bordes #3F496E de 1px, dorado #D9B46A para acciones y foco, texto crema
#F3E9D2, secundario #AEB4CB. Títulos en Marcellus, interfaz en Nunito Sans.
Tarjetas de radio 10px con esquina superior derecha biselada. Iconos lineales.
Sin degradados decorativos. Contraste AA y áreas táctiles de 44px.

Elemento distintivo: un sello en forma de rombo en cada recomendación, con texto
y motivo visible: "Priorizar ahora" (#F0806A), "Suficiente por ahora" (#6FCBA0),
"Esperar" (#8FA8D8).

Frames: escritorio 1440px con barra lateral de 240px, y móvil 390px con barra de
navegación inferior. Secciones: Inicio, Inventario, Consejos, Perfil.

1. Inicio: encabezado "AR 42, Nivel de Mundo 5, catálogo 7.3"; lista de
prioridades con filtros y equipo sugerido de 4 casillas con rol y suplentes.
2. Inventario: pestañas Personajes, Armas y Artefactos; tarjetas, filtros y panel
de edición; formulario de artefacto con 4 substats y subidas opcionales.
3. Consejos: grupos "Ahora" y "Más adelante", y aviso de consejos ocultos por
spoilers, sin revelar su contenido.
4. Perfil: AR, WL, región desbloqueada, interruptor "Ocultar spoilers", botones
"Cargar datos de ejemplo" y "Borrar mis datos".

Incluí estados vacíos, errores de formulario y confirmación de borrado. Usá
Auto Layout, variables y componentes con variantes.
```

"Bitácora de Viajero" es un nombre provisional: cambialo si querés.
