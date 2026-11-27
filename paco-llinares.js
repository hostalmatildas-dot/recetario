// paco-llinares.js — Recetas de Francisco (Paco) Llinares.
// Carpeta: «Recetas de Paco Llinares» › subcarpeta «Recetas para cualquier enfermedad».
// Origen: documentos «Recetas de Francisco Llinares» y «Dieta de Francisco Llinares — recetas compatibles»,
// más las descripciones de cada vídeo de YouTube (ingredientes que él enlaza).
// «segunDoc» = cómo lo clasifica el documento de la dieta. El verificador da su propio resultado aparte.
// Tras editar este fichero: `node construir.js` para meterlo en index.html.
(function (global) {
  const YT = id => ({ tipo: 'youtube', nombre: 'YouTube · Francisco Llinares', url: 'https://www.youtube.com/watch?v=' + id });
  const YT_OTRO = (id, canal) => ({ tipo: 'youtube', nombre: 'YouTube · ' + canal, url: 'https://www.youtube.com/watch?v=' + id });
  const TG = q => ({ tipo: 'telegram', nombre: 'Telegram · Canal Llinares', url: 'https://t.me/s/CanalLlinares?q=' + encodeURIComponent(q) });
  const TG_PRIV = tema => ({ tipo: 'telegram-privado', nombre: 'Telegram · grupo privado Temario Llinares · tema «' + tema + '»', url: null });

  const COLOR = {
    'Platos principales': 'linear-gradient(135deg,#5a6a2a,#2a3214 60%,#7a8a3a)',
    'Crudos, ensaladas y sopas frías': 'linear-gradient(135deg,#a83a28,#4a1a10 60%,#c8603a)',
    'Salsas, untables y quesos sin leche': 'linear-gradient(135deg,#7a8a4a,#3a4220 60%,#a8b060)',
    'Fermentados y germinados': 'linear-gradient(135deg,#8a6a9a,#3a2a48 60%,#b08ac0)',
    'Panes': 'linear-gradient(135deg,#c89858,#6a4818 60%,#e0b878)',
    'Bebidas, zumos y caldos': 'linear-gradient(135deg,#d88a2a,#6a3a08 60%,#f0b050)',
    'Dulces': 'linear-gradient(135deg,#a8586a,#4a2028 60%,#d08090)',
  };

  const DESC = 'Ingredientes sacados de la descripción del vídeo; el paso a paso está en el vídeo.';
  let n = 0;
  const R = (seccion, title, fuente, ingredients, steps = [], extra = {}) => ({
    id: 'paco' + String(++n).padStart(2, '0'),
    title, author: 'Paco Llinares', time: extra.time || '', portions: extra.portions || 1,
    cal: 0, prot: 0, carb: 0, fat: 0,
    tags: [seccion], book: 'Recetas de Paco Llinares', sub: 'Recetas para cualquier enfermedad', seccion,
    img: COLOR[seccion], note: extra.note || (fuente.tipo === 'youtube' && !steps.length ? DESC : ''),
    ingredients: ingredients.map(x => Array.isArray(x) ? x : [x, '']),
    steps, fuente, segunDoc: extra.doc || null, cambio: extra.cambio || null,
  });

  global.PACO_RECIPES = [
    // ── Platos principales ─────────────────────────────────
    R('Platos principales', 'Copos de avena con verduras', TG_PRIV('Recetas sin gluten compatibles'), [
      ['Copos de avena', '160-170 g'], ['Agua destilada', '1 l'], ['Champiñones o setas', 'un puñado'], ['Cebolla', '1 mediana'],
      ['Zanahoria', 'media'], ['Apio', '1 ramita'], ['Nabo blanco', 'medio'], ['Repollo', 'un trocito'], ['Judías verdes', 'unas'],
      ['Acelgas', '2 o 3'], ['Pimiento (rojo o verde)', 'un trozo'], ['Berenjena', 'un trocito'], ['Alcachofas', '2 grandes'],
      ['Coliflor', '5 o 6 trocitos'], ['Calabaza', '2 trocitos'], ['Calabacín', 'unos trocitos'], ['Tomates maduros rallados', '2 o 3'],
      ['Aceite de oliva', 'un chorro'], ['Salmuera', 'al gusto'], ['Ajo crudo picado', '2 dientes'],
    ], [
      'Pon el litro de agua destilada al fuego y ve echando las verduras por este orden: champiñones o setas, cebolla, zanahoria, apio, nabo, repollo y judías verdes.',
      'Añade el aceite de oliva y la salmuera.',
      'Sigue con las acelgas, el pimiento, la berenjena, las alcachofas en mitades, la coliflor, la calabaza, el calabacín y el tomate rallado.',
      'Cuando la verdura esté a medio cocer, prueba de sal y añade los copos. En unos 15 minutos están hechos.',
      'Los copos absorben el caldo: queda como una paella valenciana, con textura aterciopelada. Si faltan 3 verduras de la lista sale bueno igual.',
      'Al servir, pica un par de ajos crudos por encima.',
    ], { doc: 'compatible', note: 'Para que cumpla la dieta: quita la calabaza (los copos y la calabaza no van juntos).', cambio: 'Quita la calabaza (los copos y la calabaza no van juntos).' }),
    R('Platos principales', 'Patatas y verduras al vapor', TG('verduras al vapor'), [
      ['Patatas', ''], ['Alcachofas', ''], ['Verduras variadas (lo más duro abajo)', ''], ['Agua', '1,25 l'], ['Agua de mar', 'para el caldo'],
    ], [
      'Hacen falta 3 ollas apilables para vapor. En la de abajo, litro y cuarto de agua; en las de arriba, con agujeros, los alimentos.',
      'En la olla que va sobre el agua pon lo más duro, para que reciba el vapor directo. Pon todo menos las alcachofas, enciende el fuego y tapa.',
      'Cuando ya hay vapor, pela las alcachofas y añádelas: así no se ponen negras.',
      'Coloca la segunda olla encima y la tapadera sobre todo. Unos 30 minutos, hasta que las verduras estén cocidas y enteras.',
      'En la olla de abajo queda entre un cuarto y medio litro de caldo concentrado: rebájalo, sazónalo con agua de mar y bébelo a sorbos durante la comida.',
      'Se acompaña con mayonesa de aguacate con ajo, fermentados y medio kilo de gazpacho andaluz ampliado.',
    ], { doc: 'compatible' }),
    R('Platos principales', 'Mijo con tomate (sin gluten)', YT('viy_ZZx1rhY'), [
      'Mijo pelado', 'Tomate', 'Aceite de oliva virgen extra', 'Semillas de calabaza, girasol, sésamo y lino dorado', 'Nueces de Brasil', 'Sal del Himalaya',
    ], [], { doc: 'compatible' }),
    R('Platos principales', 'Lentejas para vagos', YT('tIFIV5jjl5k'), ['Lentejas', 'Aceite de oliva virgen extra', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Platos principales', 'Tortilla con harina de garbanzos (sin huevo)', YT('geAsLZ4bVHA'), ['Harina integral de garbanzos', 'Aceite de oliva virgen extra', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Platos principales', 'Crepes 0,0 de harina de garbanzos', YT('IgF4HnnNzGE'), ['Harina integral de garbanzos', 'Aceite de oliva virgen extra', 'Ajo'], [], { doc: 'compatible', note: 'Sin huevo, sin leche y sin gluten. ' + DESC }),
    R('Platos principales', 'Tortilla de lentejas rojas sin huevo (receta de Pilar)', TG('tortilla de lentejas'), [
      ['Lentejas rojas', '1 vaso'], ['Cebollas medianas', '3'], ['Pimientos verdes (o 1 rojo y 2 verdes)', '3'], ['Aceite de oliva', '1 cucharada'],
      ['Sal', ''], ['Salsa tamari', 'un poco'], ['Jengibre en polvo', ''], ['Pimienta', ''], ['Orégano', ''], ['Cúrcuma', '1 cucharadita'],
      ['Perejil', ''], ['Ajo deshidratado', ''], ['Agua o bebida vegetal de almendras', 'para cubrir'],
    ], [
      'La noche anterior, lava las lentejas y déjalas en remojo toda la noche.',
      'Corta la cebolla y los pimientos en medias lunas. Calienta la sartén con el aceite y sofríe primero la cebolla; cuando esté algo hecha, añade el pimiento a fuego medio.',
      'Una vez pochado, salpimienta con jengibre y sal y aparta.',
      'Tira el agua del remojo. En el mismo bol, añade a las lentejas las especias, un poco de tamari y agua hasta cubrirlas sin sobrepasarlas. Licúa hasta hacer crema y únela al sofrito.',
      'Pasa a una sartén con un poco de aceite, a fuego medio-bajo y con tapa. Da la vuelta cuando la parte de arriba esté cuajada: unos 10 minutos por cada lado.',
      'Se acompaña con salmorejo y brócoli al vapor aliñado con vinagre, sal y aceite.',
    ], { doc: 'compatible' }),
    R('Platos principales', 'Patatas fritas igual de sanas que hervidas', YT('1AxTrIIdRmI'), ['Patatas', 'Aceite de oliva virgen extra'], [], { doc: 'compatible', note: 'Se acompañan con mayonesa de aguacate y los 7 magníficos fermentados. ' + DESC }),
    R('Platos principales', 'Berenjenas de toma pan y moja', YT('usxcYXBmtkA'), ['Berenjenas', 'Salmuera de sal del Himalaya'], [], { doc: 'compatible' }),
    R('Platos principales', 'Escalivada', YT_OTRO('vMBiB8Fq6mw', 'Anna Recetas Fáciles'), [
      'Berenjena', 'Pimiento rojo', 'Cebolla', 'Tomate rallado crudo', 'Aceite de oliva', 'Ajos picados', 'Salmuera',
    ], ['Se asan las verduras (en casa, al horno).', 'Se sirve con tomate rallado crudo, aceite, ajos picados y salmuera. Se come con pan.'], { doc: 'compatible' }),
    R('Platos principales', 'Ensaladilla rusa con mayonesa de aguacate', YT('DBJ4Z1OK73M'), ['Patata', 'Verduras variadas', 'Mayonesa de aguacate'], [
      'Se hace con patata, o con arroz integral, o con pasta (uno solo de los tres).', 'La mayonesa se añade en el momento de comer.',
    ], { doc: 'compatible' }),
    R('Platos principales', 'Rebozado sin gluten de trigo sarraceno y espinacas', TG_PRIV('Recetas sin gluten compatibles'), [
      'Harina de trigo sarraceno', 'Huevo', 'Tomate maduro rallado', 'Espinacas crudas', 'Aceite', 'Sal', 'Calabacín, cebolla nueva, alcachofas, coliflor o berenjena',
    ], [
      'Es la misma masa que la de los champiñones rebozados, cambiando la harina por harina de trigo sarraceno y añadiendo un buen puñado de espinacas crudas antes de triturar.',
      'Se usa con calabacín, cebolla nueva, alcachofas, coliflor y berenjena.',
    ], { doc: 'compatible', note: 'Para que cumpla la dieta: cambia el huevo por harina de garbanzos.', cambio: 'Cambia el huevo por harina de garbanzos.' }),
    R('Platos principales', 'Champiñones rebozados', TG_PRIV('Recetas sin gluten compatibles'), [
      'Champiñones', 'Harina', 'Huevo', 'Tomate maduro rallado', 'Aceite', 'Sal',
    ], [
      'Tritura con la batidora harina, huevo, tomate rallado, aceite y sal hasta que la masa quede consistente, para que se pegue y no chorree.',
      'Corta el rabo del champiñón para que quede redondo. Fríelo crudo con abundante aceite a temperatura moderada.',
      'Cuando la masa está dorada por fuera, el champiñón ya está cocido en su propio jugo. Se come con mayonesa de aguacate.',
      'Igual de bien quedan lonchas de calabacín y berenjena, alcachofas en cuartos y rodajas de cebolla nueva de medio centímetro.',
    ], { doc: 'no_cumple' }),
    R('Platos principales', 'Fainá de tomate y «queso» (sin gluten)', YT_OTRO('hk_Us1flWS4', 'Recetas Cantadas'), [
      ['Harina de garbanzos', '100 g'], ['Pimiento rojo', 'medio'], ['Tomates maduros', '3'], ['Sal', ''], ['Aceite de oliva virgen extra', '4 cucharadas'],
    ], [], { doc: 'compatible' }),
    R('Platos principales', 'Macarrones con cebolla y gazpacho', YT('pYCuPAL5OjM'), ['Macarrones', 'Cebolla', 'Gazpacho'], [], { doc: 'no_cumple', note: 'Lleva gluten y él lo advierte. ' + DESC }),
    R('Platos principales', 'Coca alcoyana de tomate, cebolla y harina', YT('zAGVAnzDek8'), ['Harina de trigo', 'Tomate', 'Cebolla'], [], { doc: 'no_cumple', note: 'Lleva gluten y él lo advierte. ' + DESC }),
    R('Platos principales', 'Coca valenciana de verduras', YT('JssM9Fu79yQ'), ['Harina de trigo de fuerza', 'Verduras', 'Aceite de oliva virgen extra', 'Salmuera de sal del Himalaya'], [], { doc: 'pendiente' }),
    R('Platos principales', 'Bollitos de tomate y pimentón rellenos', YT('xD2ReLt8EIU'), ['Harina de trigo', 'Tomate', 'Pimentón'], [], { doc: 'no_cumple', note: 'Lleva gluten y él lo advierte. ' + DESC }),
    R('Platos principales', 'Sushi y kebabs vegetales', YT('YWP4CU6zk44'), [], [], { doc: 'pendiente', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Platos principales', 'Patatas a la riojana', YT('bOv5V2gE1NM'), [], [], { doc: 'pendiente', note: 'El vídeo no trae los ingredientes por escrito.' }),

    // ── Crudos, ensaladas y sopas frías ────────────────────
    R('Crudos, ensaladas y sopas frías', 'Gazpacho andaluz ampliado', YT('52gbOxgqRVg'), ['Gazpacho (tomate y hortalizas)', 'Germinados', 'Col fermentada', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Crudos, ensaladas y sopas frías', 'Salmorejo con pipas (crudivegano)', YT_OTRO('_YfVkj-M7BI', 'Recetas Cantadas'), [
      ['Pipas de girasol', '50-100 g'], ['Tomates', '500 g'], ['Pepino', '1'], ['Pimiento verde', 'medio'], ['Pimiento rojo', 'medio'], ['Ajos', '2'], ['Sal', ''], ['Aceite de oliva virgen extra', '50 g'],
    ], [], { doc: 'compatible' }),
    R('Crudos, ensaladas y sopas frías', 'Sopa cruda de zanahorias', YT('oI-i3dsgtRU'), ['Zanahorias'], [], { doc: 'compatible' }),
    R('Crudos, ensaladas y sopas frías', 'Sopa cruda sin cocinar', YT_OTRO('2k7CsO4_B9E', 'Recetas Cantadas'), [
      ['Tomates maduros', '1 kg'], ['Pepino', '1'], ['Pimiento verde', '1'], ['Pimiento rojo', 'medio'], ['Apio', '3 varitas'], ['Ajo', '1 diente'],
      ['Aceite de oliva virgen extra', '50 g'], ['Semillas de girasol, sésamo y lino dorado', '50-100 g'], ['Sal del Himalaya', ''],
    ], ['Se licúa todo hasta tener 1 litro de zumo. Opcional: té de orégano y comino, más verduras, cebolla, zanahoria.'], { doc: 'compatible' }),
    R('Crudos, ensaladas y sopas frías', 'Sopa dulce', YT_OTRO('gc3O-HwEpwo', 'Recetas Cantadas'), [
      ['Manzanas medianas', '4'], ['Zanahorias', '500 g'], ['Apio', '2 varitas'], ['Lechuga', ''], ['Girasol, sésamo y lino a partes iguales', '100 g'],
    ], [], { doc: 'compatible', note: 'Para que cumpla la dieta: usa las manzanas en zumo.', cambio: 'Usa las manzanas en zumo.' }),
    R('Crudos, ensaladas y sopas frías', 'Ensalada de arroz sin arroz, con coliflor', YT_OTRO('4wO_LsXhiBw', 'Recetas Cantadas'), [
      ['Coliflor', 'media'], ['Aceitunas', '20'], ['Zanahoria', 'media'], ['Pimiento rojo picado', '2 cucharadas'], ['Pipas de girasol', '100 g'],
      ['Aceite de oliva virgen extra', '3 cucharadas'], ['Tomate pequeño maduro', '1'], ['Sal', ''],
    ], [], { doc: 'compatible' }),
    R('Crudos, ensaladas y sopas frías', 'Ensalada de verano y ajo macerado', YT('Bv1JtZB39n8'), [], [], { doc: 'compatible', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Crudos, ensaladas y sopas frías', 'Bandumi', YT('nqSaNiz80ao'), [], [], { doc: 'compatible', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Crudos, ensaladas y sopas frías', 'Bocadillo de aguacate', YT_OTRO('gwOCwQ_IELI', 'Recetas Cantadas'), [
      'Aguacate', 'Cebolla', 'Tomate', 'Aceite de oliva virgen extra', 'Sal', 'Pan sin gluten de trigo sarraceno',
    ], [], { doc: 'compatible' }),

    // ── Salsas, untables y quesos sin leche ────────────────
    R('Salsas, untables y quesos sin leche', 'Mayonesa de aguacate', YT('kLqAuWIR1fc'), ['Aguacate', 'Aceite de girasol', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Alioli casero de pipas de girasol', YT_OTRO('4DrKrQTGGXo', 'Recetas Cantadas'), [
      ['Pipas de girasol', '100 g'], ['Aceite de oliva o de girasol virgen extra', '60 g'], ['Aceitunas', '5'], ['Ajos', ''], ['Sal', 'al gusto'],
    ], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Salsa verde ampliada', YT('bqTTfTzSCo0'), ['Germinados', 'Fermentados', 'Salmuera de sal del Himalaya'], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Tahini con sésamo crudo y sabor a tostado', YT('Iq3e_OcOKUk'), ['Sésamo', 'Aceite de girasol', 'Aceite de oliva virgen extra', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Paté de anacardos', YT('IkIoCGVgqgU'), ['Anacardos'], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Mantequilla de anacardos', TG_PRIV('Recetas sin gluten compatibles'), [
      ['Anacardos', '80 g'], ['Aceite de coco refinado derretido', '120 ml'], ['Sal marina', '3 g'], ['Aceite de oliva', '60 ml'], ['Cúrcuma', '1 g'],
    ], [
      'Deja los anacardos en remojo de 3 a 4 horas.',
      'Mezcla todo en la licuadora y añade agua si hace falta hasta que quede suave. Opcional: un poco de orégano.',
      'Una hora en la nevera y lista.',
    ], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Sobrasada vegetal', YT('sw-8X_PrET4'), [], [], { doc: 'compatible', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Salsas, untables y quesos sin leche', 'Queso crema sin leche', YT_OTRO('hHO3X6YkE1I', 'Recetas Cantadas'), [
      ['Rejuvelac', '1 taza'], ['Anacardos crudos sin tostar', '600 g'], ['Sal sin refinar', '1 o 2 cucharaditas'], ['Miso (opcional)', '2 cucharaditas'], ['Levadura nutricional', '2 cucharadas'],
    ], ['Primero hay que hacer el rejuvelac (ver su receta). El resto de pasos está en el vídeo.'], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Rejuvelac casero', YT_OTRO('886UQncec7c', 'Recetas Cantadas'), [['Lentejas (u otro grano)', '60 g'], ['Agua', '0,5 a 1 l']], [
      'Las burbujas indican que está fermentando. En verano tarda menos: en 2 días puede estar listo.',
      'Huele un poco feo, no está podrido. El sabor no es el mejor: mézclalo con 2 limones u otra bebida.',
      'Con las lentejas ya coladas se puede hacer otra tanda en la mitad de tiempo y de agua, o usarlas en la ensalada.',
    ], { doc: 'compatible', note: 'Es la base de todos los quesos sin leche.' }),
    R('Salsas, untables y quesos sin leche', 'Requesón natural tipo ricota (sin lácteos)', YT_OTRO('MjeHiCJrBr8', 'Recetas Cantadas'), [
      ['Coliflor', '4 tazas'], ['Anacardos', '2 tazas'], ['Aceite', '4 cucharadas'], ['Sal', 'al gusto'],
    ], [], { doc: 'compatible' }),
    R('Salsas, untables y quesos sin leche', 'Parmesano vegano', YT_OTRO('yluCkWDNXBk', 'Recetas Cantadas'), [
      'Sésamo', 'Levadura nutricional', 'Sal', ['Orégano seco (opcional)', '2 cucharadas'], ['Albahaca seca (opcional)', '2 cucharadas'],
      ['Tomillo, romero, mejorana y salvia secos (opcional)', '1 cucharada de cada'],
    ], [], { doc: 'compatible' }),

    // ── Fermentados y germinados ───────────────────────────
    R('Fermentados y germinados', 'Los 7 magníficos fermentados', YT('0TrcJNSVoaI'), ['Verduras fermentadas', 'Agua de mar'], [], { doc: 'compatible' }),
    R('Fermentados y germinados', 'Col fermentada rápida', YT('Eem_pQCwDZg'), ['Col', 'Sal del Himalaya'], [], { doc: 'compatible' }),
    R('Fermentados y germinados', 'Col fermentada con agua de mar', YT('S5BE5hi0Mng'), ['Col', 'Agua de mar'], [], { doc: 'compatible' }),
    R('Fermentados y germinados', 'Zanahorias fermentadas con agua de mar', YT('6WSdJfomQ_I'), ['Zanahorias', 'Agua de mar'], [], { doc: 'compatible' }),
    R('Fermentados y germinados', 'Cómo germinar en casa', YT('5-EumhVqNQg'), ['Semillas para germinar (alfalfa, brócoli, berro)'], [
      'Germinados de cilantro y brócoli: en bandeja de tierra salen entre 5 y 10 veces más que en germinador. El cilantro tarda varios días en brotar.',
    ], { doc: 'compatible' }),

    // ── Panes ──────────────────────────────────────────────
    R('Panes', 'Pan de avena sin gluten amasado con tomate', YT('2eJQm2qYw7o'), [
      'Harina integral de avena sin gluten', 'Harina integral de trigo sarraceno', 'Tomate', 'Aceite de oliva virgen extra', 'Salmuera de sal del Himalaya',
    ], [], { doc: 'compatible' }),
    R('Panes', 'Pan de avena compatible y sin gluten', YT('tGnVFZ4D6E0'), [
      'Harina integral de avena sin gluten', 'Harina integral de trigo sarraceno', 'Lino dorado', 'Aceite de oliva virgen extra', 'Psyllium', 'Sal del Himalaya',
    ], [], { doc: 'compatible' }),
    R('Panes', 'Pan 0,0 sin gluten y sin harina (arroz integral y sarraceno)', YT('TA4qnkBcgKQ'), [
      'Arroz integral', 'Trigo sarraceno', 'Aceite de oliva virgen extra', 'Lino dorado', 'Psyllium', 'Sal del Himalaya',
    ], [], { doc: 'compatible' }),
    R('Panes', 'Pan de masa madre de trigo sarraceno', TG_PRIV('Recetas sin gluten compatibles'), [
      ['Trigo sarraceno en grano', '500 g'], ['Semillas de lino', 'media taza'], ['Agua', '125-200 ml'], ['Sal marina', '1 cucharada'],
      ['Aceite de oliva', '1 cucharada'], ['Psyllium', '1 cucharada'], ['Harina de trigo sarraceno', 'para espolvorear'],
    ], [
      'Deja en remojo el sarraceno y el lino 8 horas.',
      'Sin escurrir, vuélcalo en la licuadora con la sal y el aceite y licúa bien. Añade el psyllium e incorpóralo.',
      'Deja reposar tapado 24 horas.',
      'Vuelca en la placa con harina y da forma con cuidado.',
      'Cocina a 170 grados hasta que esté bien dorado. Deja enfriar y rebana.',
    ], { doc: 'compatible' }),
    R('Panes', 'Pan amasado con tomate rallado', YT('X5xIVVhXNcE'), [
      'Harina integral de trigo', 'Harina blanca de trigo de fuerza', 'Tomate rallado', 'Aceite de oliva virgen extra', 'Sal del Himalaya',
    ], [], { doc: 'no_cumple', note: 'Lleva gluten y él lo advierte. ' + DESC }),
    R('Panes', 'Pan amasado con zumo de naranja (para comidas de fruta)', YT('b8b3UPJS-44'), ['Harina de trigo', 'Zumo de naranja'], [], { doc: 'no_cumple', note: 'Lleva gluten y él lo advierte. ' + DESC }),

    // ── Bebidas, zumos y caldos ────────────────────────────
    R('Bebidas, zumos y caldos', 'Caldo de verduras (aperitivo antes de comer)', TG_PRIV('Recetas sin gluten compatibles'), [
      ['Agua destilada', '5-7 l'], ['Repollo entero con hojas verdes', '2 kg'], ['Cebollas', '1 kg'], ['Zanahorias', '500 g'],
      ['Hojas verdes de apio', 'un puñado grande'], ['Remolacha roja (o sus hojas)', '1 grande'], ['Hojas verdes exteriores de lechuga', ''],
      ['Acelgas, espinacas u hojas de borraja', 'un manojo'], ['Opcional: nabos, puerro, hojas de coliflor y de rabanitos, ortigas, hinojo', ''],
    ], [
      'En una olla grande de acero inoxidable (ideal de 15 litros) pon entre 5 y 7 litros de agua destilada.',
      'Corta las verduras finas para que pasen sus propiedades al caldo. Sin solanáceas.',
      'Pon todo al fuego sin aceite ni sal. Cuando hierva, 50 minutos a fuego medio con la olla tapada.',
      'Cuela apretando bien la verdura. Guarda en tarros de cristal y congela lo que no vayas a tomar en dos días.',
      'Para tomarlo, una hora antes de comer: en una jarra exprime unos 100 g de limón, añade 50-100 g de agua de mar y termina de llenar con caldo tibio.',
    ], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Salmuera de sal del Himalaya', YT('fm5SgMMkXsA'), ['Sal del Himalaya', 'Agua destilada'], [], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Horchata de chufas', YT('q0FZ5Dk0N3A'), [['Chufas', '300 g'], ['Agua', '1 l']], [
      'Remojo: a partir de las 8 horas los azúcares de la chufa pasan al agua. Si se va a tener más tiempo, a las 8 horas tira esa agua y pon la que usarás para la horchata. Todo puede estar en la nevera.',
      'Tritura las chufas con poca agua hasta hacer una pasta, añade el resto hasta el litro y cuela con un colador de tela, apretando con las manos para que la pulpa quede lo más seca posible.',
      'Recién hecha, media hora al congelador y luego al frigorífico. A temperatura ambiente se puede cortar.',
    ], { doc: 'compatible', note: 'Sin endulzar es compatible con todos los alimentos. Él la hace cargada para que esté buena sin endulzar.' }),
    R('Bebidas, zumos y caldos', 'Leche de avena', YT('K3-tT-DVlK8'), [['Copos de avena', '100 g'], ['Agua destilada', '1 l']], [
      'Deja los copos en remojo 8 o 10 horas con agua sin cloro.',
      'Tira el agua del remojo y tritura los copos con un poco de agua destilada hasta hacer una pasta. Añade agua hasta el litro: queda muy densa.',
      'Cuela. Guarda la pulpa en un tarro en el frigorífico para añadirla al pan, a crepes o a tortitas.',
    ], { doc: 'compatible', note: 'Sin endulzar va con verduras o con frutas. Endulzada, solo con frutas. Con verduras va bien añadirle agua de mar.' }),
    R('Bebidas, zumos y caldos', 'Leche de pipas de girasol', YT('-nhJUT0kCkE'), ['Pipas de girasol', 'Agua de mar'], [], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Leche de pipas de calabaza', YT_OTRO('AFePtfP703g', 'Cocina Vegan Fácil'), [['Semillas de calabaza', '100 g'], ['Agua', '1 l']], [
      'La pulpa se añade al pan, a galletas, a crepes, a cualquier puré o al gazpacho.',
    ], { doc: 'compatible', note: 'Él la recomienda para parásitos intestinales y para desinflamar la próstata.' }),
    R('Bebidas, zumos y caldos', 'Sustituto del colacao sin azúcar', YT_OTRO('cJFQxhg2pR4', 'Recetas Cantadas'), [
      ['Manzanas', '1 kg'], ['Zanahorias', '500 g'], ['Harina de algarroba', '1 o 2 cucharadas colmadas'],
    ], ['Se licúan las manzanas y las zanahorias para sacar 1 litro de zumo y se mezcla con la algarroba.'], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Zumo de zanahoria, apio y remolacha', TG('zumo de zanahoria'), ['Zanahoria', 'Apio', 'Remolacha roja cruda'], ['Se licúa todo en crudo.'], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Cóctel de verduras', TG_PRIV('Zumos y leches vegetales'), [
      'Zanahoria', 'Remolacha roja', 'Repollo', 'Rabanitos', 'Apio', 'Pepino', 'Tomate', 'Perejil', 'Cebolla', 'Espinacas', 'Hinojo', 'Escarola',
    ], ['Se licúa todo. Fruta no, salvo manzana, para que sea compatible con las comidas de verdura.'], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Zumo en ayunas', TG('zumo en ayunas'), [['Zumo de naranja o mandarina', '0,5 l']], [
      'Medio litro cada día al levantarse.',
      'De noviembre a febrero, granada y mandarina. De julio a octubre, naranja dulce o melón. El resto del año, naranja.',
    ], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Zumo de trigo verde', TG_PRIV('Zumos y leches vegetales'), [['Trigo verde', 'máx. 30 g al día al empezar']], [
      'No más de 30 gramos al día al empezar, y nunca mezclado con fruta.',
    ], { doc: 'compatible' }),
    R('Bebidas, zumos y caldos', 'Capuchino sin café (receta de Pilar)', TG_PRIV('Zumos y leches vegetales'), [
      ['Agua', '250 ml'], ['Hinojo en grano', '1 cucharadita'], ['Anís en grano', '1 cucharadita'], ['Anís estrellado', '1 estrella'],
      ['Cardamomo machacado', '4 vainas'], ['Clavo', '2'], ['Canela en rama', 'un trozo'], ['Achicoria o malta molida', '1 cucharada'],
      ['Bebida vegetal de avena o arroz', '100 ml'], ['Ghee', '1 cucharadita'], ['Aceite de sésamo', '1 cucharada de postre'],
      ['Azúcar moreno', '1 cucharadita'], ['Canela en polvo', 'para espolvorear'],
    ], [
      'Hierve el agua con las especias y la achicoria 5 minutos a fuego medio, deja reposar 5 minutos y filtra.',
      'A la infusión caliente añade la bebida vegetal, el ghee, el aceite de sésamo y el azúcar.',
      'Bate a máxima velocidad hasta hacer espuma y espolvorea canela.',
    ], { note: 'Receta compartida en el grupo; el documento no la clasifica.' }),

    // ── Dulces ─────────────────────────────────────────────
    R('Dulces', 'Pastelito con la pulpa de la bebida de avena', TG_PRIV('Recetas sin gluten compatibles'), [
      'Pulpa de la bebida de avena', 'Agua', 'Pasas', 'Canela', 'Miel',
    ], [
      'Pon la pulpa en un recipiente con un poco de agua, unas pasas y canela, y mezcla.',
      'Deja toda la noche en reposo mientras las pasas se hidratan.',
      'Al día siguiente, hornea unos 40 minutos a 150-160 grados.',
      'Al sacarlo, extiende miel por encima.',
    ], { doc: 'compatible' }),
    R('Dulces', 'Pastel 0,0 sin azúcar y sin huevo', YT('16zSWFon9C8'), [], [], { doc: 'compatible', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Dulces', 'Galletas de avena', YT('RABiuUSWyTY'), [], [], { doc: 'compatible', note: 'El vídeo no trae los ingredientes por escrito.' }),
    R('Dulces', 'Helados de plátano y algarroba', YT_OTRO('ZQNH_T0nWHg', 'Recetas Cantadas'), ['Plátano', 'Algarroba'], [], { doc: 'compatible' }),
    R('Dulces', 'Polos de horchata', YT('-abaw7wkDIU'), ['Chufas', 'Agua'], [], { doc: 'compatible' }),
    R('Dulces', 'Flan de horchata de chufas', YT_OTRO('yq7V3tfRwb0', 'Recetas Cantadas'), ['Horchata de chufas'], [], { doc: 'compatible', note: 'La descripción solo nombra la horchata; el resto está en el vídeo.' }),
  ];

  global.PACO_FUENTES = {
    youtube: 'https://www.youtube.com/@FranciscoLlinares',
    telegram: 'https://t.me/s/CanalLlinares',
    documentoRecetas: 'https://claude.ai/artifact/1n4x1DmeiBRHeYgcXYrTnC',
    documentoDieta: 'https://claude.ai/artifact/4f54rDYY6uEdK91CAwVZru',
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.PACO_RECIPES;
})(typeof window !== 'undefined' ? window : globalThis);
