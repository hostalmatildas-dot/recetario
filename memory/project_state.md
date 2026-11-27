# Estado del Recetario — 27-nov-2026

## Hecho hoy
- Carpeta «Recetas de Paco Llinares › Recetas para cualquier enfermedad»: 69 recetas (`paco-llinares.js`), cada una con enlace a YouTube o Telegram.
- Verificador de compatibilidad (`verificador.js`): reglas de Paco, sin IA de pago. Pestaña «Verificar» (sustituye a «Perfil»).
- Filtro «Compatibles Paco» en inicio y en la carpeta. Lo guardado desde el verificador va a «Mis comprobaciones» (solo en ese navegador).
- Publicado en https://recetario-liard.vercel.app

## Cómo se trabaja
- Tras tocar `paco-llinares.js` o `verificador.js`: `node construir.js` (lo mete en index.html y guarda el resultado en cada receta).
- Vercel NO publica solo al hacer push: `vercel --prod --yes`.

## Pendiente
- Recetas del grupo privado de Telegram sin enlace directo (hace falta sesión).
- 7 recetas sin ingredientes escritos (sushi, patatas a la riojana, ensalada de verano, bandumi, sobrasada, pastel 0,0, galletas de avena).
- 27-nov: las 3 recetas en desacuerdo se dejan como las escribió Paco, con una nota del arreglo (copos: quitar calabaza; rebozado: huevo → harina de garbanzos; sopa dulce: manzana en zumo).
