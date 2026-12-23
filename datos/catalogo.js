/* =====================================================================
   CATÁLOGO Y CONFIGURACIÓN DE LA TIENDA
   Es el único archivo que hay que tocar para cambiar precios, productos,
   teléfono, correo o Bizum. Ver herramientas/documentacion/EDITAR-TIENDA.md
   - img: nombre de la foto dentro de imagenes/productos/ (null = dibujo)
   - v:   formatos ['Nombre', precio en euros]
   ===================================================================== */
/* ========= CONFIGURACIÓN DE LA TIENDA (editar aquí) ========= */
window.CFG = {
  whatsapp: '34662377879',                 // número que recibe los pedidos
  email: '',                               // correo real que recibe pedidos; vacio = muestra 'Correo: proximamente'
  bizum: '662 377 879',                    // CAMBIAR si el Bizum va a otro número
  pedidoMinimo: 0,                         // en euros; 0 = sin mínimo
  diasAntelacion: 1,                       // días mínimos para la recogida
  // Datos del titular (obligatorios en el Aviso legal). Rellenar antes de publicar.
  legal: { titular: '', nif: '', domicilio: '' }
};

/* ========= CATÁLOGO (precios de muestra) ========= */
window.CATS = [['todo','Todo'],['gildas','Gildas y banderillas'],['aceitunas','Aceitunas'],['salazones','Salazones'],['bandejas','Bandejas']];
window.P = [
 {id:'gilda-anchoa',c:'gildas',n:'Gilda clásica de anchoa',d:'Anchoa del Cantábrico, piparra tierna y aceituna manzanilla, en aceite de oliva.',img:'gilda.jpg',tag:'La de siempre',v:[['Caja 6 uds',11.5],['Caja 12 uds',21]]},
 {id:'gilda-boqueron',c:'gildas',n:'Gilda de boquerón',d:'Boquerón en vinagre, piparra y aceituna. Suave y fresca.',img:'gilda-boqueron.jpg',ic:'fish',v:[['Caja 6 uds',9.5],['Caja 12 uds',17.5]]},
 {id:'gilda-queso',c:'gildas',n:'Gilda de queso curado',d:'Dado de queso curado, aceituna y anchoa con un hilo de aceite.',img:'gilda-queso.jpg',v:[['Caja 6 uds',10.5],['Caja 12 uds',19.5]]},
 {id:'gilda-picante',c:'gildas',n:'Gilda picante',d:'Doble piparra y guindilla para los que quieren un punto más.',img:'piparras.jpg',v:[['Caja 6 uds',10.5],['Caja 12 uds',19.5]]},
 {id:'banderilla-marinera',c:'gildas',n:'Banderilla marinera',d:'Langostino, huevo de codorniz, anchoa y aceituna negra.',img:'marinera.jpg',tag:'Novedad',v:[['Caja 6 uds',14],['Caja 12 uds',26]]},
 {id:'hojaldre',c:'gildas',n:'Brochetas de hojaldre',d:'Hojaldre horneado trenzado con aceituna verde y negra. Para servir templado.',img:'hojaldre.jpg',v:[['10 uds',12],['20 uds',22]]},

 {id:'aceituna-casa',c:'aceitunas',n:'Aceituna partida aliñada',d:'Aliño con ajo, tomillo, hinojo y pimiento.',img:'aceitunas.jpg',v:[['500 g',4.5],['1 kg',8.5]]},
 {id:'gordal',c:'aceitunas',n:'Gordal aliñada',d:'Aceituna grande y carnosa, aliñada.',img:'gordal.jpg',v:[['500 g',6],['1 kg',11]]},
 {id:'manzanilla-anchoa',c:'aceitunas',n:'Manzanilla rellena de anchoa',d:'La aceituna de aperitivo por excelencia.',img:'manzanilla-anchoa.jpg',ic:'olive',v:[['500 g',5.5],['1 kg',10]]},
 {id:'negra',c:'aceitunas',n:'Aceituna negra aliñada',d:'Negra natural de sabor intenso con aceite y orégano.',img:'negra.jpg',ic:'olive',v:[['500 g',5],['1 kg',9.5]]},
 {id:'encurtidos',c:'aceitunas',n:'Variado de encurtidos',d:'Cebollitas, pepinillos, piparras, zanahoria y coliflor.',img:'encurtidos.jpg',v:[['500 g',5],['1 kg',9.5]]},

 {id:'mojama',c:'salazones',n:'Mojama de atún extra',d:'Lomo de atún curado en sal. Córtala muy fina con almendra y aceite.',img:'mojama.jpg',tag:'Favorita',v:[['200 g',16],['Taco 500 g',38]]},
 {id:'hueva-maruca',c:'salazones',n:'Hueva de maruca',d:'Curada y prensada, de sabor marino y textura firme.',img:null,ic:'fish',v:[['150 g',11],['300 g',21]]},
 {id:'hueva-atun',c:'salazones',n:'Hueva de atún',d:'La joya de las salazones mediterráneas. En lonchas finas.',img:null,ic:'fish',v:[['100 g',19],['200 g',37]]},
 {id:'tonyina',c:'salazones',n:'Tonyina de sorra',d:'Ventresca de atún en salazón, típica de la Marina. Ideal en ensalada.',img:null,ic:'fish',v:[['200 g',9],['500 g',21]]},
 {id:'bacalao',c:'salazones',n:'Bacalao seco',d:'Para desmigar en ensaladas o con patatas cocidas y aceitunas negras.',img:'bacalao.jpg',v:[['500 g',12],['1 kg',23]]},
 {id:'capellan',c:'salazones',n:'Capellán seco',d:'Bacaladilla secada al sol. Para asar y desmigar con aceite.',img:null,ic:'fish',v:[['100 g',4],['250 g',9.5]]},
 {id:'anchoas',c:'salazones',n:'Anchoas del Cantábrico 00',d:'Filetes grandes en aceite de oliva. Sobre tostada con tomate, sin más.',img:'anchoas.jpg',v:[['Lata 8 filetes',9.5],['Lata 16 filetes',17.5]]},

 {id:'bandeja-gildas',c:'bandejas',n:'Bandeja de gildas variadas',d:'Anchoa, boquerón, queso y picante, montadas el mismo día.',img:'bandeja.jpg',tag:'Para compartir',v:[['24 uds · 8 pax',42],['48 uds · 16 pax',80]]},
 {id:'bandeja-banderillas',c:'bandejas',n:'Bandeja de banderillas',d:'Banderillas marineras y de encurtidos en bandeja lista para servir.',img:'bandeja2.jpg',v:[['24 uds · 8 pax',52],['48 uds · 16 pax',99]]},
 {id:'tabla-salazones',c:'bandejas',n:'Tabla de salazones',d:'Mojama, huevas, tonyina y almendra marcona con aceite de oliva.',img:'tabla-salazones.jpg',ic:'fish',v:[['6–8 pax',45],['12–15 pax',85]]},
 {id:'navidad',c:'bandejas',n:'Lote de Navidad',d:'Mojama, hueva, gildas y aceitunas en caja regalo.',img:'navidad.jpg',tag:'Temporada',v:[['Lote pequeño',39],['Lote grande',69]]}
];
// Galería de la sección Contacto (rutas desde la raíz de la web)
window.GAL = ['imagenes/galeria/mostrador-alinos.jpg','imagenes/productos/cebollitas.jpg','imagenes/galeria/mostrador-aceitunas.jpg','imagenes/productos/marinera.jpg','imagenes/galeria/mostrador-encurtidos.jpg','imagenes/productos/hojaldre.jpg'];

