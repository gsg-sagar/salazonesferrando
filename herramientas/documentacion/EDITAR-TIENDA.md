# Editar la tienda

Todo lo que cambia a menudo (productos, precios, fotos, teléfono, Bizum…) está en **`datos/tienda.json`**.
Se edita desde un panel web, sin tocar código, con **Pages CMS**.

## Entrar al panel

1. Ve a <https://app.pagescms.org> e inicia sesión con la cuenta de GitHub.
2. Elige el repositorio **salazonesferrando**, rama **main**.
3. Abre **Tienda (productos, precios y ajustes)**. Dentro hay tres bloques:
   - **Productos**: nombre, categoría, descripción, foto, etiqueta y formatos con su precio.
   - **Pedidos, contacto y datos legales**: WhatsApp, Bizum, correo, pedido mínimo, días de antelación y datos del titular (Aviso legal).
   - **Galería** de la sección Contacto.
4. Guarda con **Save**. Los cambios se publican solos en 1–2 minutos (a veces hay que recargar la web con Ctrl+F5).

## Cambiar un precio

Abre el producto, cambia el precio del formato (con punto para los decimales: `11.5`) y guarda.

## Añadir un producto

**Add an entry** en Productos. Rellena nombre, categoría, descripción, foto y formatos. En *Identificador* escribe un nombre corto sin espacios ni tildes y que no se repita (`gilda-atun`). No lo cambies después.

## Quitar un producto

Elimina su entrada en la lista y guarda.

## Fotos

Cuadradas, unos 900 × 900 px, JPG. Se suben desde el propio campo de foto y quedan en la carpeta `imagenes/` (la web las encuentra igual). Sin foto se muestra un dibujo.

## A mano (sin panel)

Puedes editar `datos/tienda.json` directamente. Ojo con las comas y las comillas. El panel está definido en `.pages.yml`.

## Si algo no carga

La web lee `datos/tienda.json` al abrirse. Si el archivo tiene un error de formato, la tienda sale vacía con un aviso. Revisa el último cambio en GitHub (pestaña *Commits*) y vuelve atrás.
