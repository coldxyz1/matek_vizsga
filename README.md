# MatekMűhely · matek_vizsga

Magyar nyelvű matematika-vizsgafelkészítő, az alapoktól.

Weboldal: https://coldxyz1.github.io/matek_vizsga/

- 14 tananyagfejezet, képlettár, grafikonok és előjeltáblázatok.
- 64 eredeti részfeladat az A–D mintavizsgákból, 212 magyarázó lépéssel.
- Saját jegyzetek, könyvjelzők, haladáskövetés és próba-vizsga önértékeléssel.
- Reszponzív, kék–fehér felület, lenyitható megoldási lépésekkel és `Ctrl+K` gyorskeresővel.
- Kapcsolható sötét mód: első alkalommal a rendszer beállítását követi, utána megjegyzi a választott megjelenést.
- A tanári gyakorlati megoldásgyűjtemények módszertani források; feladataik nincsenek a gyakorlóban.

## Használat

Az oldal statikus HTML/CSS/JavaScript, fordítás és telepítendő függőségek nélkül.
A teljes repó letöltése után az `index.html` helyben is megnyitható.
Minden szükséges KaTeX-fájl, betűkészlet és a 10 forrás-PDF a repó része.
Az új felület Web Awesome komponenseket, Radix Colors színskálákat és Inter betűkészletet használ, helyi fájlokból. A források, licencek és az opcionális újraépítés leírása: [ui/README.md](ui/README.md).

A GitHub Pages publikálási forrása a `main` ág gyökérkönyvtára. A `.nojekyll` fájl jelzi, hogy nincs szükség Jekyll-feldolgozásra.

A jegyzetek és a haladás az adott böngésző localStorage tárolójában maradnak; nincs készülékek közötti szinkronizálás. Az eredeti ChatGPT Site és a GitHub Pages külön böngészőtárhelyet használ, így a korábbi haladás nem kerül át automatikusan.

## A tananyagról

A levezetések saját kidolgozások, nem hivatalos javítókulcsok. A B3c és D3c eredeti jelölése kétféleképpen olvasható; mindkét értelmezéshez szerepel megoldás. A pontozás és a megoldhatóság jelölése önértékelés.

A mellékelt PDF-ek az eredeti forrásanyagok. A képletmegjelenítést a csomagolt KaTeX biztosítja; a könyvtár licencét a `vendor` könyvtár tartalmazza.
