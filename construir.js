// construir.js — Mete el verificador y las recetas de Paco Llinares dentro de index.html.
// La app tiene que ser UN solo fichero (el navegador no carga ficheros sueltos desde el disco).
// Además GUARDA en cada receta de Paco el resultado del verificador (campo «compat»).
// Uso: node construir.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const V = require(path.join(dir, 'verificador.js'));
const recetas = require(path.join(dir, 'paco-llinares.js'));
const verificadorSrc = fs.readFileSync(path.join(dir, 'verificador.js'), 'utf8');

const conResultado = recetas.map(r => ({ ...r, compat: V.verificar(r) }));
const fuentes = {
  youtube: 'https://www.youtube.com/@FranciscoLlinares',
  telegram: 'https://t.me/s/CanalLlinares',
};

const bloque = [
  '<!-- PACO:INICIO — generado por construir.js, no editar a mano -->',
  '<script>',
  verificadorSrc.replace(/<\/script/gi, '<\\/script'),
  '</script>',
  '<script>',
  '// Recetas de Paco Llinares con el resultado del verificador ya guardado (campo compat).',
  'window.PACO_FUENTES = ' + JSON.stringify(fuentes) + ';',
  'window.PACO_RECIPES = ' + JSON.stringify(conResultado, null, 1).replace(/<\/script/gi, '<\\/script') + ';',
  '</script>',
  '<!-- PACO:FIN -->',
].join('\n');

const indexPath = path.join(dir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const re = /<!-- PACO:INICIO[\s\S]*?<!-- PACO:FIN -->/;
if (re.test(html)) html = html.replace(re, () => bloque);
else {
  const ancla = '<script type="text/babel">';
  const i = html.indexOf(ancla);
  if (i < 0) throw new Error('No encuentro dónde meter el bloque en index.html');
  html = html.slice(0, i) + bloque + '\n\n' + html.slice(i);
}
fs.writeFileSync(indexPath, html);

const cuenta = conResultado.reduce((a, r) => (a[r.compat.estado] = (a[r.compat.estado] || 0) + 1, a), {});
console.log('Listo:', conResultado.length, 'recetas de Paco ·', JSON.stringify(cuenta));
