# web-motion-recipes

**[English](README.md)** · [Galería](https://soylepanke.github.io/web-motion-recipes/) · [Hoja de ruta](ROADMAP.md)

14 animaciones web listas para copiar, con el timing de un motion designer. CSS nativo primero, JavaScript solo cuando aporta, y todas respetan el movimiento reducido con una alternativa de verdad.

**El hueco que llena.** La mayoría de los fragmentos de animación que circulan aciertan con el código y fallan con el movimiento: curvas lineales o el `ease` por defecto, duraciones elegidas al azar y nada para quien desactiva el movimiento. Estas recetas usan las curvas y duraciones compartidas de [motion-tokens](https://github.com/soylepanke/motion-tokens), y cada una explica cuándo usarla, cuándo no, qué navegadores la soportan y qué pasa cuando no.

<p align="center"><img src="docs/preview.webp" alt="Cinco recetas en movimiento: text reveal, transición de página, trazado SVG, reveal con clip-path y marquee infinito" width="100%"></p>

**[Abrir la galería →](https://soylepanke.github.io/web-motion-recipes/)** Todas las recetas funcionando en vivo.

## Usa una receta en menos de un minuto

1. Abre la carpeta de la receta, por ejemplo [`recipes/marquee`](recipes/marquee).
2. Copia su `style.css` (y `script.js` si lo tiene) y el HTML de su README.
3. Enlaza los tokens una vez en tu página:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Sin paso de build ni paquetes. Cada `index.html` también se abre directamente desde el disco.

## Recetas

| Receta | Técnica | JavaScript |
| --- | --- | --- |
| [Text reveal](recipes/text-reveal) | GSAP SplitText, máscaras, curvas de tokens | GSAP |
| [Marquee infinito](recipes/marquee) | Animación CSS, pausa con hover/foco | Solo el botón de pausa |
| [Parallax por capas](recipes/layered-parallax) | Scroll-driven `view-timeline` | — |
| [Botón magnético](recipes/magnetic-button) | Atracción del puntero + spring CSS `linear()` | Posición del puntero |
| [Cursor personalizado](recipes/custom-cursor) | Anillo con estela, etiquetas, solo ratón | Sí |
| [Reveal de imagen con clip-path](recipes/clip-path-reveal) | `clip-path` scroll-driven + contra-zoom | — |
| [Contador animado](recipes/counter) | `Intl.NumberFormat`, sin saltos de layout | Sí |
| [Tarjetas escalonadas](recipes/staggered-cards) | Ola diagonal según la rejilla real | Entrada en vista + orden |
| [Sección fija](recipes/pinned-progress) | `position: sticky` + pasos scroll-driven | — |
| [Transición de página](recipes/page-transition) | View Transitions API, el botón atrás funciona | Cambio del DOM |
| [Trazado SVG](recipes/svg-path-draw) | `pathLength="1"` + `stroke-dashoffset` | — |
| [Scroll horizontal](recipes/horizontal-scroll) | Pista scroll-driven, alternativa con swipe | — |
| [Popover con entrada y salida](recipes/popover-entry) | `popover` + `@starting-style` | — |
| [Barra de progreso de lectura](recipes/scroll-progress) | `animation-timeline: scroll()` | — |

Los README de cada receta están en inglés.

## Reglas que cumplen todas

- **El movimiento reducido es un diseño, no un interruptor.** Un fundido en lugar de un desplazamiento, una escena quieta en lugar de parallax, una fila con swipe nativo en lugar de una pista fija.
- **Solo se animan `transform`, `opacity`, `filter` y `clip-path`**, que el navegador compone sin repintar. La única excepción (el `stroke-dashoffset` del SVG) está documentada en su receta.
- **Las curvas y duraciones salen de los tokens**: `--ease-enter` para entradas, `--ease-exit` y duraciones más cortas para salidas, `--ease-move` para desplazamientos, springs para lo que se puede agarrar.
- **El contenido nunca depende de la animación.** Sin JavaScript o sin soporte, el contenido está ahí.
- **Nada parpadea** más de tres veces por segundo.

`npm test` (o `node scripts/check.mjs`) lo comprueba en cada push:
- los archivos y las secciones obligatorias del README;
- que haya alternativa de movimiento reducido;
- que cada token usado exista en motion-tokens;
- que los keyframes y las transiciones solo toquen propiedades permitidas.

## Soporte de navegadores

Cada README de receta tiene sus notas de soporte y su alternativa. Las funciones más nuevas que se usan:

| Función | Chrome / Edge | Firefox | Safari |
| --- | --- | --- | --- |
| Animaciones scroll-driven | 115 | 159 | 26 |
| View Transitions (mismo documento) | 111 | 144 | 18 |
| `@starting-style` | 117 | 129 | 17.5 |
| CSS `linear()` (springs) | 113 | 112 | 17.2 |

Comprobado en MDN y en el web-features explorer el 30 de noviembre de 2026.

## Sobre GSAP

Solo [Text reveal](recipes/text-reveal) usa GSAP: la versión 3.15.1, con SplitText y CustomEase, cargada desde jsDelivr.
- **Gratis:** desde abril de 2025, GSAP y todos sus plugins son gratuitos, también para uso comercial, con la **GSAP Standard «No Charge» License** de Webflow.
- **No es open source:** GSAP mantiene sus propias condiciones. Por ejemplo, no se puede usar en herramientas que compitan con el constructor visual de animaciones de Webflow.
- **La licencia MIT de este repositorio** cubre solo el código escrito aquí, no GSAP.

Condiciones completas: [gsap.com/standard-license](https://gsap.com/standard-license/).

## Parte de un kit de motion

- [motion-tokens](https://github.com/soylepanke/motion-tokens): las curvas, duraciones y springs que se usan aquí
- **web-motion-recipes**: animaciones web listas para copiar (este repo)
- [ae-expressions](https://github.com/soylepanke/ae-expressions): expresiones y scripts de After Effects
- [remotion-motion-kit](https://github.com/soylepanke/remotion-motion-kit): plantillas de motion graphics en código
- [motion-delivery](https://github.com/soylepanke/motion-delivery): exportar vídeo para web y redes sin perder calidad

## Contribuir

Se agradecen recetas nuevas, correcciones e informes de navegadores. Lee [CONTRIBUTING.md](CONTRIBUTING.md) y la [hoja de ruta](ROADMAP.md).

## Créditos

Hecho por Juan Carlos · [lepanke.com](https://lepanke.com) · [Licencia MIT](LICENSE).
- **Tipografías de las demos:** Bricolage Grotesque, Inter y JetBrains Mono (SIL Open Font License), de Google Fonts.
- **Ilustraciones:** todas están hechas con CSS y SVG en este repo.
