# FREEZY — Tienda web estática

Versión de FREEZY preparada para publicarse en **GitHub Pages**, sin PHP, Laravel ni servidor propio.

## Tecnologías
- HTML5
- CSS3
- JavaScript

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub.
2. Sube `index.html`, `styles.css`, `app.js` y `.nojekyll` a la raíz del repositorio.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. La URL aparecerá en esa misma sección.

## Configurar WhatsApp
Antes de publicar, abre `app.js` y busca:

```js
const WHATSAPP_NUMBER = "591XXXXXXXXX";
```

Reemplaza el valor por el número real de WhatsApp, incluyendo el código de país y sin `+`, espacios ni guiones. Para Bolivia, el prefijo es `591`.

## Editar productos
Los productos de ejemplo están al inicio de `app.js`, dentro del arreglo `products`. Cambia nombres, descripciones, precios, unidades e iconos según tu catálogo.

## Limitaciones de GitHub Pages
GitHub Pages solo aloja archivos estáticos. Esta versión muestra el catálogo y permite armar el carrito, pero **no guarda pedidos en una base de datos ni tiene panel administrativo**. El botón de pedido prepara el mensaje y lo abre en WhatsApp; el cliente debe enviarlo desde WhatsApp.

Si luego necesitas guardar pedidos, administrar inventario o tener un panel privado, habrá que conectar un backend y alojarlo en un servicio compatible (por ejemplo, Node.js en un hosting aparte). No publiques credenciales ni archivos `.env` en GitHub.
