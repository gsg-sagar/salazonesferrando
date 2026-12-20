# Sustituye el marcador DOMINIO_PENDIENTE por la direccion real de la web
import sys, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
url = (sys.argv[1] if len(sys.argv) > 1 else input("Direccion de la web (ej. https://usuario.github.io/salazonesferrando): ")).strip().rstrip("/")
if not url.startswith("http"):
    sys.exit("La direccion debe empezar por https://")
n = 0
for f in ["index.html", "sitemap.xml", "robots.txt", "llms.txt"]:
    p = raiz / f
    t = p.read_text(encoding="utf-8")
    if "DOMINIO_PENDIENTE" in t:
        p.write_text(t.replace("https://DOMINIO_PENDIENTE", url).replace("DOMINIO_PENDIENTE", url), encoding="utf-8"); n += 1
print("Hecho:", n, "archivos actualizados con", url)
