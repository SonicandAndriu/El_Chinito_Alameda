# El Chinito Alameda — Landing page

Landing de una sola página para **El Chinito Alameda** (pollería, chifa y pizzería en
Santa Anita, Lima). Hecha en HTML, CSS y JavaScript puro: no necesita instalación,
compilación ni servidor para funcionar.

---

## 1. Cómo verla

- **Rápido:** abre `index.html` con doble clic.
- **Recomendado (para que todo cargue igual que en producción):**

```powershell
py -m http.server 8123
```

Luego abre <http://localhost:8123>.

Para abrir directo las promociones: <http://localhost:8123/#promociones>.

---

## 2. Qué incluye

| Sección | Contenido |
|---|---|
| Portada | Titular, foto principal, precio destacado del pollo entero y sellos de marca. |
| Favoritos | Tres platos destacados con botón para agregarlos al pedido. |
| Promociones y carta | Un solo tablero claro con barra de pestañas: **Ofertas** (4 ofertas «Brasa ofertas» con foto, título, descripción, lo que incluye, precio y botón Agregar) y las categorías **Pollo a la brasa, Chifa, Platos criollos, Platos extra, Pizzas, Alitas y Broaster**. Cada plato lleva su propia foto referencial. |
| Ubicación | Mapa real, dirección, teléfono y horario. |
| Pedido | Carrito que arma el mensaje de WhatsApp con los platos, cantidades y total. |

Detalles de las pestañas de la carta:

- Al entrar, la pestaña activa es **Promociones**.
- Cada categoría muestra su icono, título en rojo, una nota breve y sus grupos separados
  por títulos con línea punteada.
- Los platos con sabores o tamaños (chaufas, pizzas) usan botones de variante
  («Pollo S/ 11», «Mediana S/ 22»…) en lugar de un precio único.
- Los grupos marcados con `promo: true` (por ejemplo **Día pizzero**) salen como grupo
  resaltado con la insignia «Promo» debajo de los demás.
- Los enlaces del pie («Pollo a la brasa», «Chifa», «Pizzas»…) abren directamente su
  pestaña y llevan al tablero.
- Las pestañas se manejan con teclado: `←` `→`, `Inicio` y `Fin`.

El botón flotante, la barra superior y la barra inferior móvil llevan siempre al
WhatsApp **+51 916 702 348** con el mensaje ya escrito.

---

## 3. Archivos

```
index.html                 Estructura y textos de la página
assets/
  css/styles.css           Todo el diseño (colores, tipografía, animaciones)
  js/menu.js               DATOS: platos, precios, promociones y datos del local
  js/app.js                Carrito, pestañas, animaciones y WhatsApp
  img/                     Fotos de los platos y promociones + CREDITS.md
  fonts/                   Tipografías (Anton, Outfit, Yellowtail) locales
  logo.png                 Versión PNG 512×512 del logo completo
  svg/                     Logo vectorial: completo, sin fondo y emblema (personaje)
```

Las secciones de la página se anclan con `#carta` (tablero de promociones y carta),
y `#ubicacion`. El acceso directo a promociones es
`#promociones`.

---

## 4. Cómo editar

### Precios y platos

Todo está en **`assets/js/menu.js`**. Cada plato de la carta se ve así:

```js
{ id: "brasa-pollo-entero",
  img: "assets/img/pollo-brasa.jpg",
  name: "1 Pollo a la brasa",
  desc: "Pollo entero al carbón, papas doradas y ensalada.",
  price: 54 }
```

- `price` es el precio en soles (usa `17.5` para S/ 17.50).
- `img` es la ruta de la foto referencial dentro de `assets/img/`.
- Si un plato tiene tamaños o proteínas, usa `variants` en lugar de `price`:

```js
variants: [
  { label: "Pollo",  price: 11 },
  { label: "Chancho", price: 13 },
  { label: "Carne",  price: 15 }
]
```

- No repitas un `id`: el carrito lo usa para identificar el plato.

### Categorías y pestañas

- Las categorías están en `MENU`, en el mismo orden en que aparecen como pestañas.
  Cada una lleva `id`, `label`, `icon`, `kicker`, `note` y `groups`.
- El icono es un `id` de símbolo SVG de `index.html` (`i-flame`, `i-wok`, `i-bowl`,
  `i-plus`, `i-pizza`, `i-drumstick`, `i-gear`…).
- Cada grupo tiene `title` e `items`; si añades `promo: true`, el grupo sale como
  franja «Promo» destacada al final de la categoría.
- La primera pestaña (**Promociones**) se arma con `PROMO_PANEL`.

### Promociones (combos)

Están en `COMBOS`, dentro de `menu.js`:

```js
{ id: "oferta-medio-chaufa",
  name: "1/2 pollo + arroz chaufa",
  tag: "Brasa oferta",
  img: "assets/img/oferta-medio-chaufa.jpg",
  imgAlt: "Oferta 1/2 pollo a la brasa con arroz chaufa, papas fritas y ensalada",
  desc: "Media brasa con arroz chaufa, papas fritas y ensalada fresca.",
  includes: ["1/2 pollo a la brasa", "Arroz chaufa", "Papas fritas", "Ensalada fresca"],
  price: 38 }
```

- `img` es el collage de la promo (1000 × 750 px, 4:3).
- `tag` es la etiqueta pequeña superior; `includes` es la lista con viñetas «+».
- Añade `featured: true` para mostrar la cinta dorada «Recomendado».
- Los destacados de la portada están en `FAVORITES`.

### Teléfono

Está escrito en varias partes. La forma segura de cambiarlo es buscar y reemplazar
**`51916702348`** (sin espacios) y **`+51 916 702 348`** (visible) en todo el proyecto.
También en `RESTAURANT.phone` dentro de `menu.js`.

### Logo

El logo es vectorial, trazado a partir del original:

- `assets/svg/logo-el-chinito.svg` — logo completo con fondo negro.
- `assets/svg/logo-el-chinito-transparente.svg` — sin fondo; pensado para fondos oscuros
  (las zonas blancas y negras son parte del diseño).
- `assets/svg/logo-emblem.svg` — solo el personaje; es el que se usa en el encabezado y el pie.
- `assets/logo.png` — versión PNG de 512×512 del logo completo.

Para cambiar el logo del encabezado y del pie, reemplaza `assets/svg/logo-emblem.svg`
(o cambia el `src` de las dos etiquetas `img.brand__img` en `index.html`).

### Fotos

Cada plato y cada promoción tiene su propia imagen en `assets/img/`:

| Archivos | Dónde se usa |
|---|---|
| `oferta-medio-chaufa.jpg`, `oferta-medio-chicha.jpg`, `oferta-pollo-cuarto.jpg`, `oferta-dos-pollos.jpg` | Tarjetas de la pestaña **Ofertas** (recortes del afiche «Brasa ofertas», 1000 × 750). |
| `pollo-brasa.jpg`, `brasa-medio.jpg`, `brasa-cuarto.jpg`, `brasa-cuarto-chicha.jpg`, `mostrito.jpg`, `mostrazo.jpg`, `mostrito-selvatico.jpg`, `mostrazo-selvatico.jpg` | Pestaña **Pollo a la brasa** (y portada/favoritos/galería las fotos originales). |
| `chaufa.jpg`, `chaufa-aeropuerto.jpg`, `chaufa-salvaje.jpg`, `chifa-combinado.jpg`, `tallarin.jpg` | Pestaña **Chifa**. |
| `lomo-saltado.jpg`, `pollo-saltado.jpg`, `tallarin-saltado.jpg`, `chaufa-amazonico.jpg` | Pestaña **Platos criollos**. |
| `pollo-enrollado.jpg`, `pollo-verduras.jpg`, `pollo-pina.jpg`, `pollo-durazno.jpg`, `pollo-chijaukay.jpg`, `pollo-tipakay.jpg`, `tortilla-chaufa.jpg`, `chaufa-chinito.jpg`, `sopa-wantan.jpg`, `sopa-kion.jpg` | Pestaña **Platos extra**. |
| `pizza-americana.jpg`, `pizza-hawaiana.jpg`, `pizza-pepperoni.jpg`, `pizza-primavera.jpg`, `pizza-tropical.jpg`, `pizza-brava.jpg` | Pestaña **Pizzas**. |
| `pizza-dia-1.jpg`, `pizza-dia-2.jpg` | Grupo **Día pizzero** (collages 1000 × 750). |
| `alitas-bbq.jpg`, `alitas-acevichadas.jpg`, `salchipapa-clasica.jpg`, `salchipapa-especial.jpg` | Pestaña **Alitas**. |
| `broaster-alita.jpg`, `broaster-pierna.jpg`, `broaster-pecho.jpg`, `broaster-six.jpg` | Pestaña **Broaster**. |
| `pizza.jpg`, `alitas.jpg`, `salchipapa.jpg`, `interior.jpg`, `chifa-pollo.jpg` | Galería e historia («La casa»). |

- Platos: **800 × 600 px** (4:3), JPEG progresivo.
- Promociones y Día pizzero: **1000 × 750 px** (4:3).
- Las fotos actuales son **imágenes referenciales** con licencias libres (Openverse:
  Flickr y Wikimedia Commons) o fotos originales del proyecto. Los autores, licencias y
  enlaces de cada una están en **[`assets/img/CREDITS.md`](assets/img/CREDITS.md)**.
- Reemplázalas por fotos reales del local y de sus platos manteniendo el mismo nombre de
  archivo y proporción: es lo que más va a subir las ventas. Si cambias una foto,
  actualiza también su fila en `CREDITS.md`.

### Horario y dirección

En `index.html` (bloque "Ubicación" y pie de página). El horario actual
**12:00 p. m. – 11:00 p. m. todos los días** es un valor de partida: confírmalo o
cámbialo por el real. El mapa usa las coordenadas del local:
`-12.0293579, -76.9465811` (Calle 16, Santa Anita).

### Redes sociales

No se agregaron Instagram/Facebook porque no se proporcionaron las cuentas.
Cuando las tengas, agrégalas en el pie de página.

---

## 5. Publicar

Al ser un sitio estático, cualquiera de estas opciones funciona en minutos:

1. **Netlify Drop** — entra a <https://app.netlify.com/drop> y arrastra la carpeta completa.
2. **GitHub Pages** — sube el proyecto a un repositorio y activa Pages en la rama principal.
3. **Vercel** — importa el repositorio y publica sin configuración.
4. **Hosting tradicional** — sube `index.html` y la carpeta `assets/` por FTP.

No olvides contratar o apuntar un dominio (ej. `elchinitoalameda.pe`) cuando esté listo.

---

## 6. Detalles técnicos

- Sin dependencias externas: tipografías, fotos y estilos son locales (carga rápida y
  funciona sin internet, salvo el mapa de Google).
- Diseño adaptable a celular, tablet y escritorio; la barra de pestañas se desliza en
  horizontal en pantallas pequeñas.
- Pestañas accesibles (`role="tablist"`, `role="tab"`, `role="tabpanel"`,
  `aria-selected`, navegación con flechas).
- Carrito guardado en `localStorage`: si el cliente cierra la página, su pedido sigue ahí.
- Respeta `prefers-reduced-motion` (menos animaciones para quien lo necesita).
- SEO básico: título, descripción, Open Graph y datos estructurados `Restaurant`.
- El mensaje de WhatsApp no se envía solo: abre el chat con el pedido escrito para que
  el cliente lo confirme. Nadie paga nada desde la web.
- Imágenes: `assets/img/CREDITS.md` documenta la procedencia y licencia de cada foto.
