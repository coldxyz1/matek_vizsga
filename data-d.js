Q('D1a','Gyök és arcsin közös tartománya','domain',String.raw`f(x)=\sqrt{6x+5}+\arcsin\frac{2x+3}{4}`, [
 S('Két kikötést írunk fel','A gyök alatti kifejezés nemnegatív, az arcsin belseje −1 és 1 közötti.',String.raw`6x+5\geq0,\qquad-1\leq\frac{2x+3}{4}\leq1`),
 S('Mindkettőt megoldjuk','Az arcsin kettős egyenlőtlenségében 4-gyel szorzunk, 3-at kivonunk és 2-vel osztunk.',String.raw`x\geq-\frac56,\qquad-4\leq2x+3\leq4\ \Longrightarrow\ -\frac72\leq x\leq\frac12`),
 S('A feltételek metszetét vesszük','A végpontok mindkét alapfüggvény számára megengedettek.',String.raw`[-5/6,\infty)\cap[-7/2,1/2]=[-5/6,1/2]`)
],String.raw`D_f=[-\frac56,\frac12]`);
Q('D1b','Köbgyökfüggvény inverze','inverse',String.raw`f(x)=\sqrt[3]{3x+7};\quad f^{-1},D_{f^{-1}},R_{f^{-1}}=?`,[
 S('Megadjuk az eredeti tartományt és értékkészletet','A valós köbgyök negatív számon is értelmezett. A függvény szigorúan növekvő, ezért van inverze.',String.raw`D_f=\mathbb R,\qquad R_f=\mathbb R`),
 S('Köbre emelünk és x-et kifejezzük','A köbre emelés és a köbgyökvonás egymást visszafordítják.',String.raw`y=\sqrt[3]{3x+7}\ \Longrightarrow\ y^3=3x+7\ \Longrightarrow\ x=\frac{y^3-7}{3}`),
 S('Felcseréljük a változóneveket','Az inverz tartománya az eredeti értékkészlet, az inverz értékkészlete az eredeti tartomány.',String.raw`f^{-1}(x)=\frac{x^3-7}{3},\qquad D_{f^{-1}}=R_{f^{-1}}=\mathbb R`)
],String.raw`f^{-1}(x)=\frac{x^3-7}{3},\quad D_{f^{-1}}=R_{f^{-1}}=\mathbb R`);
Q('D2a','A legnagyobb alap dominál','sequence',String.raw`a_n=\frac{3^{n+2}-2}{2^n+4^{n-1}}`,[
 S('Azonosítjuk a domináns hatványt','A legnagyobb alap 4, ezért 4ⁿ-nel osztunk. A kitevők állandó eltolásait külön szorzóvá alakítjuk.',String.raw`3^{n+2}=9\cdot3^n,\qquad4^{n-1}=\tfrac14\cdot4^n`),
 S('Minden tagot osztunk 4ⁿ-nel','A kapott exponenciális alapok 0 és 1 közé esnek.',String.raw`a_n=\frac{9(3/4)^n-2/4^n}{(1/2)^n+1/4}`),
 S('Határértéket veszünk','A számláló 0-hoz, a nevező 1/4-hez tart, így a hányados 0.',String.raw`\lim a_n=\frac{0-0}{0+1/4}=0`)
],String.raw`\lim_{n\to\infty}a_n=0`);
Q('D2b','Közös tényező a határértékben','limit',String.raw`\lim_{x\to1}\frac{x^2+2x-3}{x^2+4x-5}`, [
 S('Megvizsgáljuk a típust','Behelyettesítve mindkét polinom nulla, ezért átalakítás szükséges.',String.raw`\frac{1+2-3}{1+4-5}=\frac00`),
 S('Tényezőkre bontunk és egyszerűsítünk','x≠1 mellett elhagyható az x−1 közös szorzótényező. Határértéknél a pont környezetében dolgozunk.',String.raw`\frac{(x-1)(x+3)}{(x-1)(x+5)}=\frac{x+3}{x+5}`),
 S('Behelyettesítünk az egyszerűbb törtbe','Az új nevező már nem nulla.',String.raw`\frac{1+3}{1+5}=\frac46=\frac23`)
],String.raw`\frac23`);
Q('D2c','Két ág és egy függőleges aszimptota','graph',String.raw`D_f=\mathbb R\setminus\{5\},\quad\lim_{x\to-\infty}f=2,\ \lim_{x\to3}f=0,\ \lim_{x\to5^-}f=-\infty,\ \lim_{x\to5^+}f=\infty,\ \lim_{x\to\infty}f=0`,[
 S('Berajzoljuk az aszimptotákat','x=5 függőleges aszimptota; balra y=2, jobbra y=0 vízszintes aszimptota.'),
 S('A bal ágat felrajzoljuk','Balról y=2-höz közelít, átvezethető a (3,0) ponton, majd 5-höz balról közelítve lefelé fut.'),
 S('A jobb ágat külön rajzoljuk','5-től jobbra +∞-ből indul, és jobbra haladva 0-hoz tart. Egy lehetséges képlet:',String.raw`f(x)=\begin{cases}2-\frac4{5-x}&x<5\\\frac1{x-5}&x>5\end{cases}`),
 S('Minden előírt határértéket ellenőrzünk','A példában f(3)=2−4/2=0, és csak az 5 kizárt. A feladat egy megfelelő grafikont kér, a képlet nem kötelező.')
],String.raw`\text{Egy megfelelő grafikon a lenti ábrán.}`,{graph:'D2c'});
Q('D3a','Exponenciális szorzat szinusszal','derivative',String.raw`f(x)=3^x\sin6x`, [
 S('A tényezőket külön deriváljuk','Az exponenciálisnál ln 3, a szinusznál a belső 6-os szorzó jelenik meg.',String.raw`(3^x)'=3^x\ln3,\qquad(\sin6x)'=6\cos6x`),
 S('Szorzatszabályt alkalmazunk','Mindkét tagban kiemelhető a 3ˣ.',String.raw`f'=3^x\ln3\sin6x+6\cdot3^x\cos6x`)
],String.raw`f'(x)=3^x(\ln3\sin6x+6\cos6x)`);
Q('D3b','Gyök és logaritmus hányadosa','derivative',String.raw`g(x)=\frac{\sqrt[5]x-x^3}{\ln x}`, [
 S('Kikötjük a tartományt','ln x csak x>0 mellett létezik, és nevezőként nem lehet nulla. Ezért x=1 is kizárt.',String.raw`D_g=(0,1)\cup(1,\infty)`),
 S('Deriváljuk a számlálót és nevezőt','Az ötödik gyök x¹ᐟ⁵, deriváltja (1/5)x⁻⁴ᐟ⁵.',String.raw`u=x^{1/5}-x^3,\quad u'=\tfrac15x^{-4/5}-3x^2,\qquad v'=1/x`),
 S('Hányadosszabályba helyettesítünk','u′v−uv′ kerül a számlálóba, v² a nevezőbe. Ez már megfelelő kész alak.',String.raw`g'=\frac{(\tfrac15x^{-4/5}-3x^2)\ln x-(x^{1/5}-x^3)/x}{(\ln x)^2}`)
],String.raw`g'=\frac{(\frac15x^{-4/5}-3x^2)\ln x-x^{-4/5}+x^2}{(\ln x)^2},\quad x>0,\ x\ne1`);
Q('D3c','Szinusz és negyedik hatvány','derivative',String.raw`h(x)=\sin(2x+\pi)^4`, [
 S('Egyértelműsítjük a zárójeleket','Az eredeti írásmód kétféleképpen értelmezhető. Először a sin((2x+π)⁴) változatot oldjuk meg.',String.raw`h(x)=\sin\big((2x+\pi)^4\big)`),
 S('A belső hatványt deriváljuk','A 4-es a hatványból, a 2-es a lineáris belső függvényből származik.',String.raw`u=(2x+\pi)^4,\qquad u'=8(2x+\pi)^3`),
 S('Láncszabályt alkalmazunk','A szinusz deriváltja koszinusz; az argumentumot változatlanul hagyjuk.',String.raw`h'=8(2x+\pi)^3\cos((2x+\pi)^4)`),
 S('A másik lehetséges értelmezés','Ha a feladat [sin(2x+π)]⁴-et ért, a negyedik hatvány a legkülső réteg. Ekkor az alábbi derivált tartozik hozzá.',String.raw`\big[\sin^4(2x+\pi)\big]'=8\sin^3(2x+\pi)\cos(2x+\pi)`)
],String.raw`h'=8(2x+\pi)^3\cos((2x+\pi)^4)\quad\text{az argumentum negyedik hatványa esetén}`,{note:'A PDF kétértelmű hatványjelölése miatt mindkét olvasathoz megadjuk a helyes deriváltat. Nem áll rendelkezésre hivatalos vizsgamegoldókulcs.'});
Q('D4','Logaritmus konvexitása','convex',String.raw`f(x)=\ln(x^2+1);\quad\text{konvexitás és inflexiós pontok}`, [
 S('Megadjuk a tartományt','x²+1 minden valós x esetén pozitív, ezért nincs kizárt hely.',String.raw`D_f=\mathbb R`),
 S('Kétszer deriválunk','Először láncszabály, majd hányadosszabály kell.',String.raw`f'=\frac{2x}{x^2+1},\qquad f''=\frac{2(x^2+1)-4x^2}{(x^2+1)^2}=\frac{2(1-x^2)}{(x^2+1)^2}`),
 S('Zérushelyet és előjelet vizsgálunk','A nevező mindig pozitív. 1−x² pozitív −1 és 1 között, negatív azon kívül.',String.raw`f''=0\ \Longleftrightarrow\ x=\pm1`),
 S('Kiolvassuk a konvexitást','f″>0 esetén konvex, f″<0 esetén konkáv. Mindkét zérushelynél előjelváltás van.'),
 S('Koordinátákat számolunk','Az inflexiós pont második koordinátáját az eredeti függvényből kapjuk, nem a deriváltból.',String.raw`f(-1)=f(1)=\ln2`)
],String.raw`\text{Konvex: }(-1,1);\quad\text{konkáv: }(-\infty,-1),(1,\infty);\quad I_1=(-1,\ln2),\ I_2=(1,\ln2)`,{sign:{cuts:['−∞','−1','1','∞'],signs:['−','+','−'],beh:['konkáv','konvex','konkáv'],label:'f″'},graph:'D4'});
Q('D5','Két merőleges érintő','tangent',String.raw`f(x)=x^3-3x^2-7x+5,\qquad x+2y=1`,[
 S('Az egyenesből meredekséget olvasunk ki','y=−x/2+1/2. A rá merőleges érintő meredeksége a negatív reciprok, tehát 2.',String.raw`m_e=-\frac12,\qquad m=-\frac1{m_e}=2`),
 S('A deriváltat egyenlővé tesszük 2-vel','Az érintési helyet nem találgatjuk, hanem az f′(x₀)=m egyenletből számoljuk.',String.raw`3x_0^2-6x_0-7=2\ \Longrightarrow\ x_0^2-2x_0-3=0\ \Longrightarrow\ x_0=-1,3`),
 S('Kiszámoljuk a pontok második koordinátáját','Az eredeti függvénybe helyettesítünk.',String.raw`f(-1)=8,\qquad f(3)=-16`),
 S('Mindkét érintőt felírjuk','Az egyenesek meredeksége azonos, de más ponton mennek át.',String.raw`y=2(x+1)+8,\qquad y=2(x-3)-16`)
],String.raw`y=2x+10\quad\text{és}\quad y=2x-22`);
Q('D6a','Hatodik gyök és reciprok','integral',String.raw`\int x^2\left(4-\sqrt[6]x+\frac2{x^3}\right)dx`,[
 S('Hatványalakot írunk és szorzunk','A hatodik gyök miatt x≥0, a tört miatt x≠0, tehát x>0.',String.raw`x^2(4-x^{1/6}+2x^{-3})=4x^2-x^{13/6}+2x^{-1}`),
 S('Alkalmazzuk az alapintegrálokat','13/6+1=19/6. A reciprokra a logaritmusos kivételszabály kell.',String.raw`4\frac{x^3}{3}-\frac{x^{19/6}}{19/6}+2\ln x+C`),
 S('Rendezzük az együtthatókat','A 19/6-dal osztás 6/19-cel szorzást jelent.')
],String.raw`\frac43x^3-\frac6{19}x^{19/6}+2\ln x+C,\quad x>0`);
Q('D6b','Lineáris belső függvény integrálása','definite',String.raw`\int_1^2(6-4x)^4dx`,[
 S('A külső hatványt integráljuk','A kitevő 5 lesz, 5-tel és a belső függvény −4-es együtthatójával osztunk.',String.raw`F(x)=-\frac{(6-4x)^5}{20}`),
 S('Mindkét határnál értéket számolunk','A felső határnál −2 kerül az ötödik hatványra. A páratlan hatvány megőrzi a negatív előjelet.',String.raw`F(2)=-\frac{(-2)^5}{20}=\frac85,\qquad F(1)=-\frac{2^5}{20}=-\frac85`),
 S('Felső mínusz alsó','Negatív szám kivonásából összeadás lesz. Az eredmény pozitív, ahogy a nemnegatív integrandus alapján várjuk.',String.raw`I=\frac85-\left(-\frac85\right)=\frac{16}{5}`)
],String.raw`\frac{16}{5}`);
Q('D7a','Másodfokú polinom logaritmussal','parts',String.raw`\int(x^2-7)\ln x\,dx`,[
 S('Szerepet osztunk','A logaritmus lesz u, a polinom v′. x>0.',String.raw`u=\ln x,\ u'=1/x,\quad v'=x^2-7,\ v=\frac{x^3}3-7x`),
 S('A parciális szabályba helyettesítünk','Az új integrandus x-szel egyszerűsíthető.',String.raw`\left(\frac{x^3}3-7x\right)\ln x-\int\left(\frac{x^2}3-7\right)dx`),
 S('Befejezzük az alapintegrált','A mínuszjel a teljes második primitív függvényre vonatkozik.',String.raw`\left(\frac{x^3}3-7x\right)\ln x-\left(\frac{x^3}9-7x\right)+C`)
],String.raw`\left(\frac{x^3}3-7x\right)\ln x-\frac{x^3}9+7x+C,\quad x>0`);
Q('D7b','Négyzetgyökös helyettesítés','substitution',String.raw`\int\frac1{x+3\sqrt x}dx`,[
 S('Új változót választunk','A tartomány x>0. A t=√x helyettesítéssel a nevező polinommá válik.',String.raw`t=\sqrt x,\qquad x=t^2,\qquad dx=2t\,dt`),
 S('Átírjuk és egyszerűsítjük az integrált','t>0, ezért t-vel egyszerűsíthetünk.',String.raw`\int\frac{2t}{t^2+3t}dt=2\int\frac1{t+3}dt`),
 S('Integrálunk és visszatérünk x-hez','t+3 pozitív, ezért az abszolútérték elhagyható.',String.raw`2\ln(t+3)+C=2\ln(\sqrt x+3)+C`)
],String.raw`2\ln(\sqrt x+3)+C,\quad x>0`);
Q('D8a','Gyökfüggvényből forgástest','volume',String.raw`f(x)=\sqrt{x+1},\quad x\in[1,9],\quad\text{forgatás az }x\text{-tengely körül}`, [
 S('A sugár négyzetét integráljuk','Nem f(x)-et, hanem f(x)²-et kell integrálni. A gyök eltűnik a négyzetre emeléssel.',String.raw`V=\pi\int_1^9[\sqrt{x+1}]^2dx=\pi\int_1^9(x+1)dx`),
 S('Primitív függvényt keresünk','Az x integrálja x²/2, az 1-é x.',String.raw`V=\pi\left[\frac{x^2}2+x\right]_1^9`),
 S('A két határértéket kivonjuk','A π a teljes különbség szorzója.',String.raw`V=\pi\left[\left(\frac{81}2+9\right)-\left(\frac12+1\right)\right]=48\pi`)
],String.raw`V=48\pi`);
Q('D8b','Simpson-formula negatív integrálra','quadrature',String.raw`\int_{\pi/3}^{\pi}\cos x\,dx\quad\text{közelítése egyszerű Simpson-formulával}`, [
 S('A középpontot kiszámoljuk','A Simpson-formula a két végpontot és a középpontot használja.',String.raw`a=\frac\pi3,\quad b=\pi,\quad m=\frac{a+b}{2}=\frac{2\pi}3`),
 S('A koszinuszértékeket behelyettesítjük','A középső érték négyszeres súllyal szerepel.',String.raw`f(a)=\frac12,\qquad f(m)=-\frac12,\qquad f(b)=-1`),
 S('Elvégezzük a súlyozott összegzést','Az intervallum hossza 2π/3, a zárójel értéke −5/2. Az integrál előjeles mennyiség, lehet negatív.',String.raw`I\approx\frac{2\pi/3}{6}\left(\frac12+4\left(-\frac12\right)-1\right)=-\frac{5\pi}{18}`)
],String.raw`I\approx-\frac{5\pi}{18}\approx-0.872665`);
tasks.sort((a,b)=>a.id.localeCompare(b.id,'hu',{numeric:true}));
