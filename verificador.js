// verificador.js — Verificador de compatibilidad según la dieta de Francisco (Paco) Llinares.
// Funciona sin internet y sin IA de pago: son las reglas de Paco escritas como un revisor automático.
// Se usa en el navegador (window.Verificador) y en Node (construir.js lo usa para guardar el resultado).
(function (global) {
  'use strict';

  // ── Nombres legibles de cada categoría ─────────────────────
  const NOMBRE_CAT = {
    fruta_dulce: 'fruta dulce', fruta_acida: 'fruta ácida', fruta_desecada: 'fruta desecada',
    verdura: 'verdura', feculento: 'feculento', cereal: 'cereal', legumbre: 'legumbre',
    oleaginoso: 'oleaginoso', grasa: 'grasa', fermentado: 'fermentado', germinado: 'germinado',
    dulce: 'dulce', lacteo: 'lácteo', queso_fresco: 'queso fresco', animal: 'animal',
    bebida_vegetal: 'bebida vegetal', condimento: 'condimento / agua / sal',
    sin_clasificar: 'sin clasificar',
  };

  // ── Diccionario: palabra → categoría ───────────────────────
  // Se busca primero la expresión más larga ("pipas de calabaza" antes que "calabaza").
  // Marcas extra: gluten, platano, acomp (acompañamiento permitido en comida de fruta),
  // miel, azucar, salRefinada, salSinConcretar, aguaSinConcretar, solanacea, manzana, harinaSinConcretar.
  const D = [];
  const add = (cat, palabras, extra = {}) => palabras.forEach(p => D.push({ p, cat, ...extra }));

  // Bebidas y quesos vegetales (antes que "leche" y "queso" para no confundirlos con lácteos)
  add('bebida_vegetal', ['leche de avena', 'bebida de avena', 'bebida vegetal de avena', 'pulpa de avena', 'pulpa de la bebida de avena'], { acomp: 'copos' });
  add('bebida_vegetal', ['horchata de chufa', 'horchata', 'leche de chufa']);
  add('bebida_vegetal', ['leche de arroz', 'bebida de arroz'], { acomp: 'arroz' });
  add('bebida_vegetal', ['leche de pipas', 'leche de pipas de girasol', 'leche de pipas de calabaza', 'leche de semillas de calabaza',
    'leche de almendra', 'bebida vegetal de almendra', 'bebida de almendra', 'leche vegetal', 'bebida vegetal', 'leche de coco'], { oleo: true });
  add('oleaginoso', ['queso crema sin leche', 'queso sin leche', 'queso vegano', 'queso vegetal', 'requeson vegetal', 'requeson sin lacteos',
    'parmesano vegano', 'queso de anacardo', 'mantequilla de anacardo', 'mantequilla de cacahuete', 'pate de anacardo', 'mayonesa de aguacate',
    'mayonesa de pipas', 'alioli de pipas', 'mayonesa vegetal']);
  add('verdura', ['gazpacho', 'salmorejo', 'escalivada', 'caldo de verdura', 'pisto', 'trigo verde', 'hierba de trigo']);

  // Zumos
  add('fruta_dulce', ['zumo de manzana', 'jugo de manzana'], { manzana: true, zumo: true });
  add('verdura', ['zumo de remolacha', 'zumo de zanahoria', 'zumo de tomate', 'jugo de col fermentada', 'jugo de col', 'coctel de verdura']);
  add('fruta_dulce', ['zumo de uva', 'zumo de pera', 'zumo de melon', 'zumo de sandia'], { zumo: true });
  add('fruta_acida', ['zumo de naranja', 'zumo de mandarina', 'zumo de granada', 'zumo de pina', 'zumo de limon', 'zumo de pomelo', 'zumo de fruta'], { zumo: true });

  // Ingredientes que se reconocen pero que las reglas de Paco no clasifican: se avisan, no se asumen.
  add('sin_clasificar', ['harina de algarroba', 'algarroba', 'cacao en polvo', 'cacao', 'cafe', 'te', 'tofu ahumado']);

  // Fruta
  add('fruta_dulce', ['fruta dulce', 'fruta del tiempo', 'fruta'], {});
  add('fruta_dulce', ['platano', 'banana'], { platano: true });
  add('fruta_dulce', ['manzana dulce', 'manzana'], { manzana: true });
  add('fruta_dulce', ['datil', 'higo', 'uva', 'pera', 'melon', 'sandia', 'caqui', 'kaki', 'chirimoya',
    'mango', 'papaya', 'melocoton', 'nectarina', 'albaricoque', 'cereza', 'ciruela', 'nispero']);
  add('fruta_acida', ['naranja', 'mandarina', 'limon', 'lima', 'pomelo', 'pina', 'granada', 'kiwi', 'fresa', 'freson',
    'arandano', 'frambuesa', 'mora', 'grosella', 'maracuya']);
  add('fruta_desecada', ['pasa', 'uvas pasas', 'orejon', 'datil seco', 'higo seco', 'ciruela pasa']);

  // Fermentados y germinados
  add('fermentado', ['col fermentada', 'chucrut', 'zanahoria fermentada', 'verdura fermentada', 'fermentado', 'encurtido',
    'rejuvelac', 'miso', 'tamari', 'salsa tamari', 'kimchi', 'aceituna', 'pepinillo', 'alcaparra']);
  add('germinado', ['germinado', 'brote', 'brotes de alfalfa', 'brotes de brocoli', 'brotes de lenteja', 'brotes de berro',
    'alfalfa', 'semillas para germinar']);

  // Oleaginosos (antes que "calabaza", "girasol", "coco"…)
  add('oleaginoso', ['pipas de calabaza', 'semillas de calabaza', 'pipas de girasol', 'semillas de girasol', 'girasol',
    'nuez', 'nueces', 'nueces de brasil', 'nuez de brasil', 'almendra', 'anacardo', 'avellana', 'pistacho', 'pinon', 'cacahuete', 'macadamia',
    'sesamo', 'ajonjoli', 'chufa', 'aguacate', 'coco', 'lino', 'linaza', 'chia', 'semillas']);

  // Grasas
  add('grasa', ['aceite de oliva', 'aceite de girasol', 'aceite de coco', 'aceite de sesamo', 'aceite', 'mayonesa', 'tahini', 'tahin']);

  // Lácteos y animal
  add('queso_fresco', ['requeson', 'queso fresco', 'queso de burgos', 'ricota', 'cuajada']);
  add('lacteo', ['leche', 'queso', 'nata', 'yogur', 'mantequilla', 'ghee', 'kefir', 'parmesano', 'mozzarella', 'crema de leche', 'lacteo']);
  add('animal', ['carne', 'pollo', 'ternera', 'cerdo', 'cordero', 'pavo', 'jamon', 'chorizo', 'bacon', 'panceta', 'salchicha',
    'pescado', 'atun', 'salmon', 'merluza', 'bacalao', 'sardina', 'anchoa', 'boqueron', 'corvina', 'huevo', 'clara', 'yema',
    'marisco', 'gamba', 'langostino', 'mejillon', 'calamar', 'pulpo', 'sepia', 'almeja', 'caldo de carne', 'caldo de pollo', 'gelatina']);

  // Dulces
  add('dulce', ['miel'], { miel: true });
  add('dulce', ['azucar moreno', 'azucar', 'panela', 'sirope', 'sirope de agave', 'sirope de arce', 'melaza', 'stevia', 'edulcorante',
    'chocolate', 'mermelada'], { azucar: true });

  // Legumbres (antes que verdura: "judía verde" es verdura, "judía" es legumbre)
  add('verdura', ['judia verde', 'judias verdes', 'vaina', 'tirabeque']);
  add('legumbre', ['harina de garbanzo', 'harina integral de garbanzo', 'lenteja roja', 'lenteja', 'garbanzo', 'judia', 'alubia',
    'soja', 'altramuz', 'haba', 'azuki', 'tofu', 'tempeh']);

  // Cereales (con o sin gluten)
  add('cereal', ['harina de trigo sarraceno', 'harina integral de trigo sarraceno', 'trigo sarraceno', 'sarraceno', 'alforfon']);
  add('cereal', ['copos de avena', 'copo', 'harina de avena', 'harina integral de avena', 'avena'], { acomp: 'copos' });
  add('cereal', ['arroz integral', 'arroz'], { acomp: 'arroz' });
  add('cereal', ['mijo', 'quinoa', 'maiz', 'maicena', 'polenta', 'harina de arroz', 'harina de maiz', 'amaranto']);
  add('cereal', ['pan sin gluten', 'pan de trigo sarraceno', 'pan de avena', 'pan de sarraceno', 'pan 0,0'], { acomp: 'pan' });
  add('cereal', ['pan amasado', 'pan', 'pan con tomate', 'sopas de pan', 'pan rallado', 'tostada', 'biscote'], { acomp: 'pan', gluten: true });
  add('cereal', ['harina de trigo', 'harina integral de trigo', 'harina blanca de trigo', 'harina de fuerza', 'trigo', 'centeno',
    'cebada', 'malta', 'espelta', 'kamut', 'seitan', 'cuscus', 'bulgur', 'semola', 'pasta', 'macarron', 'espagueti', 'tallarin',
    'tagliatelle', 'fideo', 'lasana', 'galleta', 'bizcocho', 'masa de hojaldre'], { gluten: true });
  add('cereal', ['harina'], { harinaSinConcretar: true });

  // Feculentos
  add('feculento', ['boniato', 'batata', 'camote'], { acomp: 'boniato' });
  add('feculento', ['castana'], { acomp: 'castanas' });
  add('feculento', ['patata', 'papa'], { solanacea: true });
  add('feculento', ['calabaza', 'guisante', 'yuca', 'chirivia']);

  // Verduras (hortalizas y hojas)
  add('verdura', ['tomate', 'tomate seco', 'pimiento', 'pimiento rojo', 'pimiento verde', 'berenjena', 'guindilla'], { solanacea: true });
  add('verdura', ['pepino', 'calabacin', 'cebolla', 'cebolla nueva', 'cebolleta', 'ajo', 'ajo tierno', 'puerro', 'zanahoria', 'remolacha',
    'apio', 'lechuga', 'espinaca', 'acelga', 'col', 'repollo', 'lombarda', 'coliflor', 'brocoli', 'romanesco', 'kale', 'col rizada',
    'alcachofa', 'nabo', 'rabano', 'rabanito', 'hinojo', 'escarola', 'endibia', 'canonigo', 'rucula', 'berro', 'borraja', 'ortiga',
    'esparrago', 'champinon', 'seta', 'hongo', 'alga', 'okra', 'calcot', 'perejil', 'cilantro', 'albahaca', 'hierbabuena', 'menta',
    'hortaliza', 'verdura', 'hoja verde', 'hojas verdes', 'ensalada', 'chayote', 'jengibre fresco']);

  // Condimentos, agua y sal (no cuentan para ningún tipo de comida)
  add('condimento', ['agua de mar', 'salmuera', 'sal del himalaya', 'sal marina', 'sal sin refinar', 'sal de mar', 'sal gorda', 'flor de sal']);
  add('condimento', ['sal refinada', 'sal de mesa', 'sal fina yodada', 'sal yodada'], { salRefinada: true });
  add('condimento', ['sal'], { salSinConcretar: true });
  add('condimento', ['agua destilada', 'caldo']);
  add('condimento', ['agua'], { aguaSinConcretar: true });
  add('condimento', ['pimienta', 'oregano', 'comino', 'curcuma', 'jengibre', 'canela', 'nuez moscada', 'clavo', 'anis', 'anis estrellado',
    'cardamomo', 'pimenton', 'curry', 'tomillo', 'romero', 'laurel', 'mejorana', 'salvia', 'eneldo', 'vainilla', 'esencia de vainilla',
    'levadura nutricional', 'levadura', 'psyllium', 'vinagre', 'achicoria', 'especia', 'hierbas', 'hierbas provenzales', 'condimento italiano',
    'ajo deshidratado', 'perejil deshidratado', 'cebolla deshidratada']);

  // ── Utilidades de texto ─────────────────────────────────────
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ñ/g, 'n');
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Cada palabra admite plural (s / es) y la "z" final cambia a "c" (nuez → nueces).
  const patron = p => new RegExp('(^|[^a-z])(' + p.split(' ').map(w => {
    const base = w.endsWith('z') ? w.slice(0, -1) + '(?:z|c)' : esc(w);
    return base + '(?:s|es)?';
  }).join(' ') + ')(?![a-z])');
  const DIC = D.map(e => ({ ...e, re: patron(norm(e.p)) })).sort((a, b) => b.p.length - a.p.length);

  const PALABRAS_VACIAS = /^(de|del|la|el|los|las|un|una|unos|unas|y|o|con|sin|al|a|en|para|por|gusto|al gusto|opcional|mas|poco|pizca|trocito|punado|cucharada|cucharadita|cucharadas|taza|tazas|vaso|gramos|gr|g|kg|ml|l|litro|litros|ud|unidad|medio|media|mitad|grande|grandes|pequeno|pequena|mediano|mediana|maduro|maduros|madura|crudo|cruda|crudos|ecologico|ecologica|integral|fresco|fresca|rallado|rallada|picado|picada|cocido|cocida|tierno|bio|eco|varios|varias|diferentes|resto|cada|todo|toda|bien|etc|\W)+$/;

  // Trocea el texto libre en ingredientes sueltos.
  function trocear(texto) {
    // Se trabaja sobre el texto original (con tildes) para poder enseñarlo tal cual.
    return String(texto || '')
      .replace(/\([^)]*\)/g, ' ')
      .split(/[\n,;:•·\/+]|\s-\s|\s(?:y|e|Y|E)\s|\s(?:o|u|O|U)\s(?=[a-záéíóúñA-Z])/)
      .map(s => s.replace(/[0-9]+([.,][0-9]+)?/g, ' ').replace(/[^\p{L}\s',.-]/gu, ' ').replace(/\s+/g, ' ').trim())
      .filter(s => s && !PALABRAS_VACIAS.test(norm(s)));
  }

  // Clasifica un trozo de texto: puede contener varios ingredientes.
  function clasificarTrozo(trozo) {
    const original = ' ' + trozo + ' ';
    let resto = norm(original);
    if (resto.length !== original.length) resto = norm(original).padEnd(original.length).slice(0, original.length);
    const hallados = [];
    // Primero lo que lleva "sin" en el nombre ("pan sin gluten", "queso sin leche");
    // luego se borra cualquier otro "sin X" para que "pan sin aceite" no cuente el aceite.
    const conSin = DIC.filter(e => / sin /.test(' ' + e.p + ' '));
    const resto2 = DIC.filter(e => !conSin.includes(e));
    for (const e of conSin.concat([null], resto2)) {
      if (e === null) { resto = resto.replace(/(^|\s)sin [a-z]+(?: de [a-z]+)?/g, m => ' '.repeat(m.length)); continue; }
      let m;
      while ((m = resto.match(e.re))) {
        const ini = m.index + m[1].length;
        hallados.push({ ...e, texto: original.slice(ini, ini + m[2].length).toLowerCase() || m[2] });
        resto = resto.slice(0, m.index) + m[1] + ' '.repeat(m[2].length) + resto.slice(m.index + m[0].length);
      }
    }
    return hallados.map(h => ({
      texto: h.texto, cat: h.cat,
      gluten: !!h.gluten, platano: !!h.platano, acomp: h.acomp || null, miel: !!h.miel, azucar: !!h.azucar,
      salRefinada: !!h.salRefinada, salSinConcretar: !!h.salSinConcretar, aguaSinConcretar: !!h.aguaSinConcretar,
      solanacea: !!h.solanacea, manzana: !!h.manzana, zumo: !!h.zumo, oleo: !!h.oleo,
      harinaSinConcretar: !!h.harinaSinConcretar,
    }));
  }

  // ── Correcciones mínimas ───────────────────────────────────
  const SUSTITUTO = {
    lacteo: 'cámbialo por queso vegetal de anacardos, leche de avena u horchata',
    animal: 'quítalo; si era para dar cuerpo, harina de garbanzos o una legumbre (en comida de verdura)',
    azucar: 'quítalo; en comida de fruta endulza con miel, dátiles o pasas',
    gluten: 'cámbialo por arroz, mijo, avena, trigo sarraceno o pan sin gluten',
    salRefinada: 'cámbiala por agua de mar o salmuera de sal del Himalaya',
  };

  // ── Verificador principal ──────────────────────────────────
  // entrada: texto libre, o una receta { title, ingredients:[[nombre,cant]], steps:[] }
  // opciones.tipo: 'auto' | 'comida_fruta' | 'comida_verdura'
  function verificar(entrada, opciones = {}) {
    let titulo = '', lineas = [], textoPasos = '';
    if (typeof entrada === 'string') {
      lineas = trocear(entrada);
      titulo = entrada.split('\n')[0];
    } else {
      titulo = entrada.title || '';
      lineas = (entrada.ingredients || []).flatMap(([n]) => trocear(n));
      textoPasos = norm((entrada.steps || []).join(' '));
    }
    const todoTexto = norm(titulo) + ' ' + textoPasos;

    const ingredientes = [];
    const sinClasificar = [];
    for (const l of lineas) {
      const h = clasificarTrozo(l);
      h.filter(x => x.cat === 'sin_clasificar').forEach(x => { if (!sinClasificar.includes(x.texto)) sinClasificar.push(x.texto); });
      if (h.length) {
        // Varias alternativas ("aceite de oliva o girasol") ya vienen troceadas; aquí se suman todas.
        h.forEach(x => { if (!ingredientes.some(y => y.texto === x.texto && y.cat === x.cat)) ingredientes.push(x); });
      } else if (!sinClasificar.includes(l)) {
        sinClasificar.push(l.toLowerCase());
        ingredientes.push({ texto: l.toLowerCase(), cat: 'sin_clasificar' });
      }
    }

    if (!lineas.length) {
      return { estado: 'sin_datos', tipo: null, tipoMotivo: 'No hay ingredientes que revisar.', ingredientes: [],
        incumple: [], avisos: [], correcciones: [], sinClasificar: [], resumen: 'Sin ingredientes: no se puede comprobar.' };
    }

    const es = c => ingredientes.filter(i => i.cat === c);
    const esZumo = /\b(zumo|jugo|licuad|licuar|batido)/.test(todoTexto);
    // Solo es «caldo» si la receta ES un caldo (título o primera línea), no si se nombra de pasada en los pasos.
    const esCaldo = /\bcaldo\b/.test(norm(titulo)) && !/\b(con|y)\b.*\bcaldo\b/.test(norm(titulo));

    // 1) Tipo de comida
    const fruta = ingredientes.filter(i => ['fruta_dulce', 'fruta_acida', 'fruta_desecada', 'queso_fresco'].includes(i.cat) || i.miel);
    const manzanaZumo = i => i.manzana && (i.zumo || esZumo);
    const deVerdura = ingredientes.filter(i => ['verdura', 'grasa', 'oleaginoso', 'fermentado', 'germinado', 'legumbre'].includes(i.cat) || i.oleo);
    const frutaPesa = fruta.filter(i => !manzanaZumo(i)).length;
    let tipo, tipoMotivo;
    if (opciones.tipo && opciones.tipo !== 'auto') {
      tipo = opciones.tipo; tipoMotivo = 'Elegido a mano.';
    } else if (frutaPesa && !deVerdura.length) {
      tipo = 'comida_fruta'; tipoMotivo = 'Lleva fruta y nada de verdura.';
    } else if (deVerdura.length && !frutaPesa) {
      tipo = 'comida_verdura'; tipoMotivo = 'Lleva verdura y nada de fruta.';
    } else if (frutaPesa && deVerdura.length) {
      tipo = frutaPesa > deVerdura.length ? 'comida_fruta' : 'comida_verdura';
      tipoMotivo = 'Mezcla fruta y verdura; gana lo que más hay (' + (tipo === 'comida_fruta' ? 'fruta' : 'verdura') + ').';
    } else {
      tipo = 'comida_verdura'; tipoMotivo = 'No lleva fruta ni verdura clara; se revisa como comida de verdura.';
    }

    const incumple = [];   // { regla, ingrediente, arreglo }
    const avisos = [];     // { regla, ingrediente }
    const falta = (regla, ing, arreglo) => incumple.push({ regla, ingrediente: ing, arreglo });

    // 2) Reglas generales de la dieta
    es('animal').forEach(i => falta('Sin carne, pescado, huevo ni marisco', i.texto, SUSTITUTO.animal));
    es('lacteo').forEach(i => falta('Sin lácteos', i.texto, SUSTITUTO.lacteo));
    ingredientes.filter(i => i.azucar).forEach(i => falta('Sin azúcar ni endulzantes (solo miel, y en comida de fruta)', i.texto, SUSTITUTO.azucar));
    ingredientes.filter(i => i.gluten).forEach(i => falta('Sin gluten', i.texto, SUSTITUTO.gluten));
    ingredientes.filter(i => i.salRefinada).forEach(i => falta('Sal: agua de mar o salmuera, nunca refinada', i.texto, SUSTITUTO.salRefinada));
    if (esCaldo) ingredientes.filter(i => i.solanacea).forEach(i =>
      falta('El caldo de verduras no lleva solanáceas (tomate, pimiento, berenjena, patata)', i.texto, 'quítalo del caldo'));

    // Avisos (no rompen la compatibilidad, pero conviene saberlos)
    ingredientes.filter(i => i.harinaSinConcretar).forEach(i =>
      avisos.push({ regla: 'Harina sin especificar: si es de trigo lleva gluten', ingrediente: i.texto }));
    ingredientes.filter(i => i.salSinConcretar).forEach(i =>
      avisos.push({ regla: 'Que la sal sea agua de mar o salmuera de sal del Himalaya', ingrediente: i.texto }));
    ingredientes.filter(i => i.aguaSinConcretar).forEach(i =>
      avisos.push({ regla: 'Mejor agua destilada', ingrediente: i.texto }));
    const coccion = todoTexto.match(/\b(horno|hornea|hornear|plancha|frei|freir|frito|frita|fritas|asad[oa]s?|tostad[oa]s?)\b/);
    if (coccion) avisos.push({ regla: 'Mejor al vapor o con líquido que al horno, frito o a la plancha', ingrediente: coccion[1] });

    // 3) Reglas según el tipo de comida
    if (tipo === 'comida_fruta') {
      es('verdura').forEach(i => falta('Comida de fruta: sin verdura', i.texto, 'quítalo y déjalo para una comida de verdura'));
      es('grasa').forEach(i => falta('Comida de fruta: sin aceites ni grasas', i.texto, 'quítalo'));
      ingredientes.filter(i => i.cat === 'oleaginoso' || i.oleo).forEach(i =>
        falta('Comida de fruta: sin frutos secos oleaginosos', i.texto, 'quítalo; si buscabas dulzor, usa dátiles o pasas'));
      es('legumbre').forEach(i => falta('Comida de fruta: sin legumbres', i.texto, 'quítalo'));
      es('fermentado').forEach(i => falta('Comida de fruta: sin fermentados', i.texto, 'quítalo'));
      es('germinado').forEach(i => falta('Comida de fruta: sin germinados', i.texto, 'quítalo'));
      // Acompañamiento: como máximo uno (pan, castañas, boniato, arroz o copos)
      const acomp = ingredientes.filter(i => (i.cat === 'cereal' || i.cat === 'feculento' || i.cat === 'bebida_vegetal') && i.acomp);
      const tiposAcomp = [...new Set(acomp.map(i => i.acomp))];
      if (tiposAcomp.length > 1) {
        acomp.filter(i => i.acomp !== tiposAcomp[0]).forEach(i =>
          falta('Comida de fruta: como máximo UN acompañamiento (pan, castañas, boniato, arroz o copos)', i.texto,
            'quítalo y deja solo ' + acomp[0].texto));
      }
      ingredientes.filter(i => (i.cat === 'cereal' || i.cat === 'feculento') && !i.acomp).forEach(i =>
        falta('Comida de fruta: el único acompañamiento posible es pan amasado sin aceite, castañas, boniato, arroz o copos', i.texto,
          'cámbialo por uno de esos'));
      if (ingredientes.some(i => i.platano)) {
        ingredientes.filter(i => i.cat === 'cereal' || i.cat === 'feculento' || (i.cat === 'bebida_vegetal' && i.acomp)).forEach(i =>
          falta('Con plátano no va ningún cereal ni feculento', i.texto, 'quítalo, o cambia el plátano por otra fruta'));
      }
    } else {
      ingredientes.filter(i => ['fruta_dulce', 'fruta_acida', 'fruta_desecada'].includes(i.cat) && !manzanaZumo(i)).forEach(i =>
        falta('Comida de verdura: sin fruta (solo vale la manzana en zumo)', i.texto,
          i.manzana ? 'tómala en zumo o quítala' : 'quítalo y déjalo para la cena de fruta'));
      ingredientes.filter(i => i.miel).forEach(i => falta('Comida de verdura: sin dulces', i.texto, 'quítalo'));
      es('queso_fresco').forEach(i => falta('Comida de verdura: sin lácteos (el queso fresco solo va con fruta)', i.texto,
        'cámbialo por queso vegetal de anacardos'));
      const cereales = es('cereal');
      const legOFec = ingredientes.filter(i => i.cat === 'legumbre' || i.cat === 'feculento');
      if (cereales.length && legOFec.length) {
        // Corrección mínima: quitar el grupo con menos ingredientes
        const quitar = cereales.length <= legOFec.length ? cereales : legOFec;
        quitar.forEach(i => falta('Comida de verdura: cereal y legumbre/feculento juntos no',
          i.texto, 'quítalo (o quita ' + (quitar === cereales ? legOFec : cereales).map(x => x.texto).join(', ') + ')'));
      }
    }

    // 4) Resultado
    const estado = incumple.length ? 'incompatible' : (sinClasificar.length ? 'dudosa' : 'compatible');
    const correcciones = [];
    incumple.forEach(f => { const c = f.ingrediente + ': ' + f.arreglo; if (!correcciones.includes(c)) correcciones.push(c); });
    const resumen = estado === 'compatible' ? 'Cumple los criterios de Paco Llinares.'
      : estado === 'dudosa' ? 'No incumple nada, pero hay ingredientes sin clasificar: ' + sinClasificar.join(', ') + '.'
      : 'No cumple: ' + [...new Set(incumple.map(f => f.regla))].join(' · ') + '.';
    return {
      estado, veredicto: estado === 'incompatible' ? 'INCOMPATIBLE' : estado === 'compatible' ? 'COMPATIBLE' : 'COMPATIBLE (sin confirmar)',
      tipo, tipoMotivo, ingredientes, incumple, avisos, correcciones, sinClasificar, resumen,
    };
  }

  const API = { verificar, clasificarTrozo, trocear, NOMBRE_CAT, version: '1' };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  global.Verificador = API;
})(typeof window !== 'undefined' ? window : globalThis);
