# Editar la tienda

Todo lo que cambia a menudo está en **`datos/catalogo.js`**. Ábrelo con el Bloc de notas o VS Code.

## Datos de contacto y pedidos (arriba del archivo)

```js
whatsapp: '34662377879',                 // número que recibe los pedidos (con 34 delante, sin espacios)
email: 'pedidos@salazonesferrando.es',   // CAMBIAR por el correo real
bizum: '662 377 879',                    // número de Bizum que se muestra al cliente
pedidoMinimo: 0,                         // en euros; 0 = sin mínimo (la prueba anterior tenía 100)
diasAntelacion: 1                        // días mínimos entre el pedido y la recogida
```

## Cambiar un precio

Cada producto tiene sus formatos en `v`, con el nombre y el precio en euros:

```js
v:[['Caja 6 uds',11.5],['Caja 12 uds',21]]
```

Usa punto para los decimales (11.5, no 11,5).

## Añadir un producto

Copia una línea entera de otro producto de la misma categoría y cambia:

- `id`: un nombre corto sin espacios ni tildes, que no se repita (`gilda-atun`).
- `c`: categoría: `gildas`, `aceitunas`, `salazones` o `bandejas`.
- `n`: nombre, `d`: descripción.
- `img`: nombre de la foto dentro de `imagenes/productos/` (o `null` para mostrar un dibujo).
- `ic`: dibujo si no hay foto: `'olive'`, `'fish'` o `'pepper'`.
- `tag` (opcional): etiqueta morada, por ejemplo `'Novedad'`.

Para quitar un producto, borra su línea completa.

## Fotos

Cuadradas, de unos 900 × 900 px y en JPG. Ponlas en `imagenes/productos/` con un nombre sin espacios ni tildes.

## Comprobar y publicar

1. `herramientas/1-VER-WEB-LOCAL.bat` → se abre http://localhost:8020
2. Si todo está bien: `herramientas/2-PUBLICAR-EN-GITHUB.bat`
