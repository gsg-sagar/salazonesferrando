@echo off
chcp 65001 >nul
cd /d "%~dp0.."
title Publicar web de Salazones Ferrando
where git >nul 2>nul
if errorlevel 1 goto sin_git
if exist ".git" goto subir

echo Primera vez: se enlaza esta carpeta con su repositorio de GitHub.
set /p REPO=Pegue la URL del repositorio (https://github.com/usuario/repositorio.git): 
git init -b main
git remote add origin %REPO%
git fetch origin
if errorlevel 1 goto repo_vacio
set RAMA=main
git ls-remote --exit-code --heads origin main >nul 2>nul
if errorlevel 1 set RAMA=master
git ls-remote --exit-code --heads origin %RAMA% >nul 2>nul
if errorlevel 1 goto repo_vacio
git branch -M %RAMA%
git reset --soft origin/%RAMA%
goto identidad

:repo_vacio
set RAMA=main
goto identidad

:subir
for /f "delims=" %%B in ('git rev-parse --abbrev-ref HEAD') do set RAMA=%%B

:identidad
for /f "delims=" %%A in ('git config user.email') do set GEMAIL=%%A
if defined GEMAIL goto identidad_ok
echo Falta configurar su identidad de Git (solo una vez).
set /p GN=Su nombre: 
set /p GE=Su email (el de GitHub): 
git config --global user.name "%GN%"
git config --global user.email "%GE%"
:identidad_ok

findstr /m "DOMINIO_PENDIENTE" ..\index.html >nul 2>&1 && (echo.& echo AVISO: aun no has puesto la direccion real de la web ^(SEO^). Ejecuta 3-PONER-DIRECCION-WEB.bat cuando la sepas.& echo.)
findstr /c:"\"titular\": \"\"" ..\datos\tienda.json >nul 2>&1 && (echo.& echo AVISO: faltan los datos del titular para el Aviso legal ^(panel de edicion, apartado Pedidos y datos legales^).& echo.)
git add -A
git diff --cached --quiet
if not errorlevel 1 goto sin_cambios
echo.
echo Cambios que se van a publicar:
git status --short
echo.
set /p MSG=Descripcion del cambio (Enter = Actualizacion de la web): 
if "%MSG%"=="" set MSG=Actualizacion de la web
git commit -m "%MSG%"
if errorlevel 1 goto error
goto traer

:sin_cambios
echo.
echo No hay cambios nuevos en esta carpeta. Se comprueba si hay algo por subir o por traer...

:traer
git ls-remote --exit-code --heads origin %RAMA% >nul 2>nul
if errorlevel 1 goto empujar
echo.
echo Trayendo los cambios que haya en GitHub...
git pull --rebase origin %RAMA%
if errorlevel 1 goto conflicto
:empujar
git push -u origin %RAMA%
if errorlevel 1 goto error
echo.
echo Hecho. GitHub Pages publicara la web en 1-2 minutos.
pause
exit /b 0

:conflicto
echo.
echo *** Conflicto al traer los cambios de GitHub. No se ha publicado nada. ***
echo Copie el texto de arriba y envieselo a Claude.
git rebase --abort >nul 2>nul
pause
exit /b 1

:error
echo.
echo *** Algo ha fallado. Copie el texto de arriba y envieselo a Claude. ***
pause
exit /b 1

:sin_git
echo Git no esta instalado. Abra PowerShell y ejecute:
echo     winget install --id Git.Git -e
echo Despues cierre esa ventana y ejecute de nuevo este archivo.
pause
exit /b 1
