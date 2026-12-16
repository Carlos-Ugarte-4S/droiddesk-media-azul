# DroidDesk Media Azul

Sitio estático e independiente de consulta. Sus datos viven en `catalog.json`; las imágenes propias del catálogo deben almacenarse bajo `images/` y referenciarse con rutas relativas. El catálogo inicia vacío.

## Servidor local

Con Python 3, desde esta carpeta:

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8080/`. Para simular GitHub Pages, sirve la carpeta desde su directorio padre y visita `/droiddesk-media-azul/`.

## Contrato

`catalog.json` utiliza `schemaVersion`, `title`, `notice`, `featuredId`, `generatedAt`, `categories`, `genres` y `media`. Cada medio admite categorías, géneros, fuentes y rutas de imagen relativas. No contiene datos importados de Verde o Rojo.
