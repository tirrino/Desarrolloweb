# Mini catálogo (sin frameworks)

Pequeña página estática que muestra un catálogo con búsqueda, filtros, detalle en modal y favoritos persistidos en `localStorage`.

## Estructura
- `index.html` – Layout semántico, modal accesible.
- `styles.css` – Grid responsivo 1/2/3/4 columnas.
- `app.js` – Lógica: render, búsqueda en tiempo real, filtro por categoría, modal y favoritos.
- `assets/` – Aquí van las imágenes de los productos (ej. product1.jpg ...).

## Cómo usar
1. Coloca la carpeta `catalogo` en tu servidor o ábrela localmente con Live Server.
2. Asegúrate de que `assets/` contenga las imágenes referenciadas en `app.js`.

## Decisiones y justificación
- **Semántica:** Uso de `header`, `main`, `section`, `article` y roles (`list`, `listitem`, `dialog`) para mejorar el SEO y la accesibilidad.
- **Accesibilidad (a11y):** Modal con `role="dialog"`, `aria-modal`, `aria-labelledby` y `aria-describedby`. Control de foco al abrir/cerrar y `:focus` visible. Todos los `img` tienen `alt`.
- **Performance:** Imágenes con `loading="lazy"`, `width`/`height` definidos en HTML, CSS simple sin frameworks para minimizar peso. Datos embebidos (pequeños) para evitar petición adicional.
- **Persistencia:** Favoritos en `localStorage` para mantener estado entre sesiones sin backend.

## Requisitos cubiertos
- US1: Listado en grid con imagen, nombre, precio y botón "Ver".
- US2: Búsqueda en tiempo real (case-insensitive).
- US3: Filtro por categoría (select) dinámico.
- US4: Modal accesible con título, descripción, imagen, precio y stock; se cierra con Esc y click en backdrop.
- US5: Favoritos con persistencia en `localStorage`.
- US6: Responsive: 1/2/3-4 columnas según viewport mediante CSS Grid.
- US7: Accesibilidad: focus visible, alt, roles y `aria-*` en el modal.
