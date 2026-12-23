/* Carga datos/tienda.json (lo edita el panel Pages CMS) y lo deja en window.CFG, CATS, P y GAL.
   Las páginas esperan a window.tiendaLista antes de usar esos datos. */
window.tiendaLista = fetch('datos/tienda.json', {cache: 'no-cache'})
  .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(function (d) {
    var a = d.ajustes || {};
    window.CFG = {
      whatsapp: String(a.whatsapp || '').replace(/\D/g, ''),
      email: a.email || '', bizum: a.bizum || '', tarjeta: a.cobroTarjeta === true,
      pedidoMinimo: +a.pedidoMinimo || 0,
      diasAntelacion: a.diasAntelacion == null ? 1 : +a.diasAntelacion,
      legal: {titular: a.titular || '', nif: a.nif || '', domicilio: a.domicilio || ''}
    };
    window.CATS = [['todo', 'Todo']].concat((d.categorias || []).map(function (c) { return [c.id, c.nombre]; }));
    window.P = (d.productos || []).filter(function (p) { return p.id && p.nombre && (p.formatos || []).length; }).map(function (p) {
      return {id: p.id, c: p.categoria, n: p.nombre, d: p.descripcion || '',
        img: p.imagen ? p.imagen.replace(/^\/?imagenes\/productos\//, '').replace(/^\/?imagenes\//, '../') : null,
        ic: p.dibujo || undefined, tag: p.etiqueta || undefined,
        v: p.formatos.map(function (f) { return [f.nombre, +f.precio || 0]; })};
    });
    window.GAL = (d.galeria || []).map(function (g) { return String(g.imagen || '').replace(/^\//, ''); }).filter(Boolean);
  })
  .catch(function () {
    window.CFG = {whatsapp: '34662377879', email: '', bizum: '', pedidoMinimo: 0, diasAntelacion: 1, legal: {}};
    window.CATS = [['todo', 'Todo']]; window.P = []; window.GAL = [];
    window.tiendaError = true;
  });
