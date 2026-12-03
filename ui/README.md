# A felület forrásai

A publikált oldal a `vendor` könyvtár előre elkészített fájljait használja, külső CDN nélkül.

- [Web Awesome 3.15.0](https://webawesome.com/docs/): lenyitható megoldási lépések, keresőpárbeszéd, haladássáv és haladásgyűrű. MIT-licenc.
- [Radix Colors 3.0.0](https://www.radix-ui.com/colors/docs/overview/usage): Indigo és Slate színskálák. MIT-licenc.
- [Inter Variable 5.3.0](https://fontsource.org/fonts/inter): helyben tárolt latin és latin-ext betűkészlet. SIL Open Font License.

A licencek a `vendor` könyvtárban találhatók. A felület saját elrendezését és stílusait a gyökérben lévő `redesign.css` tartalmazza.

Újraépítés Node.js környezetben, a repó gyökeréből:

```sh
cd ui
npm ci
npm run build
```

Az újraépítés után a módosított `vendor` fájlokat is commitolni kell. Az oldal futtatásához és a GitHub Pages publikálásához nincs szükség npm-re vagy buildlépésre.
