# CafFolio

Responsive portfolio for Caffen — illustrator, concept artist, game artist and character designer.
"Many styles. One cinematic eye."

Live site: `https://example.com/caffolio/` (replace with the published URL).

## File structure

```
index.html          Homepage: hero, fanned category carousel, shared header/footer
gallery.html        Shared gallery template for all five categories (?c=<slug>)
about.html          About Me / brand story (pending content)
commission.html     Commission information (pending content)
cafdex.html         Coding portfolio (pending content)
404.html            Friendly not-found page (pending content)
styles.css          Design tokens, shared components, responsive rules
transitions.js      Card-to-gallery page transition (native View Transitions + fallback)
gallery.js          Gallery data, filters, grid, filters and piece detail view
assets/
  favicon.svg       C monogram favicon / Open Graph image
  gallery/          Piece images go here (assets/gallery/<category>/<piece>.jpg)
```

## Local preview

Open `index.html` in a browser, or serve the folder with any static server:

```
python -m http.server 8000
```

Then visit `http://localhost:8000/`.
