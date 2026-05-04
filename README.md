# Estratigrafía y Paleontología — material de estudio

Web estática para repasar los conceptos de estratigrafía, datación y los
fósiles vistos en clase. Cinco modos de estudio:

- **Teoría** — apuntes organizados (estrato, principios, fósiles, datación, eras).
- **Flashcards** — tarjetas que se voltean. Mazos: todo / conceptos / fósiles / eras.
- **Test fósiles** — identifica el fósil por la imagen (rota entre 4 imágenes por fósil
  para no memorizar la foto). Escribe nombre y período/era.
- **Test teoría** — preguntas abiertas con corrección por palabras clave.
- **Línea del tiempo** — eras a escala con los fósiles agrupados.

## Cómo ejecutar localmente

Cualquier servidor estático sirve. Por ejemplo:

```bash
python3 -m http.server 8765
# y abre http://localhost:8765
```

## Estructura

- `index.html` — estructura de la página
- `styles.css` — estilos
- `data.js` — fósiles, conceptos, eras y flashcards
- `app.js` — lógica de los modos
- `images/` — imágenes de los fósiles (4 variantes por fósil)

## Créditos de las imágenes

Las imágenes de fósiles provienen de [Wikimedia Commons](https://commons.wikimedia.org/)
bajo distintas licencias libres (Creative Commons / dominio público). Se usan
con fines educativos.
