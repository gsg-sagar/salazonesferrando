# Publicar la web en GitHub (sin arrastrar archivos)

## Una sola vez, en cada ordenador

1. Instala **Git for Windows** (git-scm.com), con las opciones por defecto.
2. Descomprime esta carpeta donde quieras trabajar.
3. Abre la carpeta principal (la que contiene `index.html`), escribe `cmd` en la barra de direcciones y pulsa Enter.
4. Ejecuta (cambia `TU-USUARIO/TU-REPO` por tu repositorio):

```bat
git config --global user.name "Ginés Saval"
git config --global user.email "tu-correo@ejemplo.com"
git init
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git fetch origin
git branch -M main
git reset origin/main
git status
```

Si el repositorio usa la rama `master`, cambia `main` por `master` en las dos líneas.
En `git status`, lo marcado como `deleted` está en GitHub pero no aquí y se borraría
al publicar; para conservarlo: `git checkout -- nombre-del-archivo`.

5. Doble clic en `herramientas/2-PUBLICAR-EN-GITHUB.bat`. La primera vez se abre el navegador para entrar en GitHub.

## Activar GitHub Pages (solo la primera vez)

En GitHub: repositorio → **Settings → Pages** → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)` → Save.
La web quedará en `https://TU-USUARIO.github.io/TU-REPO/`. Para un dominio propio, añádelo en esa misma pantalla.

## Cada vez que cambies algo

Doble clic en `herramientas/2-PUBLICAR-EN-GITHUB.bat`: sube tus cambios
y GitHub Pages publica en 1–2 minutos.

## En otro ordenador, la forma más sencilla

En vez de copiar esta carpeta, clona el repositorio y trabaja ahí:

```bat
git clone https://github.com/TU-USUARIO/TU-REPO.git "salazonesferrando"
```

Así cada ordenador está siempre al día con `herramientas/2-PUBLICAR-EN-GITHUB.bat` (o `git pull`).

## SEO: poner la direccion real de la web
La web lleva datos para Google y para buscadores con IA (canonical, sitemap, llms.txt, datos estructurados). Contienen un marcador `DOMINIO_PENDIENTE`.
Cuando sepas la direccion final, ejecuta `herramientas\3-PONER-DIRECCION-WEB.bat`, escribe la URL y luego publica. Despues da de alta la web en Google Search Console y envia `sitemap.xml`.
