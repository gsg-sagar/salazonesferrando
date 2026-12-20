@echo off
chcp 65001 >nul
cd /d "%~dp0.."
title Poner direccion de la web (SEO)
echo Sustituye la direccion provisional por la real en index.html, sitemap, robots y llms.
echo Ejecutalo cuando sepas la direccion final (GitHub Pages, Netlify o dominio propio).
echo.
py -3 herramientas\poner_dominio.py 2^>nul ^|^| python herramientas\poner_dominio.py
echo.
pause
