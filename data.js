/* Az eredeti vizsgasorok részfeladatai. A megoldások saját, ellenőrzött levezetések. */
const tasks=[];
const S=(title,why,math='')=>({title,why,math});
const Q=(id,title,topic,prompt,steps,result,extra={})=>tasks.push({id,paper:id[0],number:id.slice(1),title,topic,prompt,steps,result,...extra});
Q('A1a','Mikor értelmezhető a függvény?','domain',String.raw`f(x)=\arcsin\frac{2x-3}{7}-\sqrt{4-3x}`, [
 S('Két feltételt írunk fel','Az arcsin bemenete −1 és 1 között lehet, a négyzetgyök alatti kifejezés nem lehet negatív.',String.raw`-1\leq\frac{2x-3}{7}\leq1,\qquad4-3x\geq0`),
 S('Megoldjuk az első egyenlőtlenséget','A 7 pozitív, ezért a szorzás nem fordítja meg az egyenlőtlenséget. Ezután 3-at adunk hozzá, majd 2-vel osztunk.',String.raw`-7\leq2x-3\leq7\ \Longrightarrow\ -4\leq2x\leq10\ \Longrightarrow\ -2\leq x\leq5`),
 S('Megoldjuk a gyök feltételét','Negatív számmal osztva megfordul az egyenlőtlenség.',String.raw`-3x\geq-4\ \Longrightarrow\ x\leq\frac43`),
 S('Metszetet veszünk','Ugyanannak az x-nek egyszerre kell teljesítenie mindkét feltételt. A végpontok megengedettek.',String.raw`[-2,5]\cap(-\infty,4/3]=[-2,4/3]`)
],String.raw`D_f=[-2,\frac43]`);
Q('A1b','Az exponenciális függvény inverze','inverse',String.raw`f(x)=e^{2x-7}+5`,[
 S('Bevezetjük az y-t','Az inverz a kimenetből állítja vissza a bemenetet, ezért x-et fejezzük ki.',String.raw`y=e^{2x-7}+5\ \Longrightarrow\ y-5=e^{2x-7}`),
 S('Logaritmust veszünk','Az ln és az exponenciális függvény egymás inverzei. Az y−5-nek pozitívnak kell lennie.',String.raw`\ln(y-5)=2x-7\ \Longrightarrow\ x=\frac{\ln(y-5)+7}{2}`),
 S('Felcseréljük a változóneveket','Az inverz bemenetét ismét x-szel jelöljük. Az eredeti függvény értékkészlete az inverz értelmezési tartománya.',String.raw`D_{f^{-1}}=(5,\infty),\qquad R_{f^{-1}}=\mathbb R`)
],String.raw`f^{-1}(x)=\frac{\ln(x-5)+7}{2},\quad x>5`);
Q('A2a','Azonos alapra írt hatványok','sequence',String.raw`a_n=\frac{2^{2n+3}-5}{3^{n-1}-4^{n+2}}`,[
 S('Megkeressük a domináns hatványt','A számlálóban 2²ⁿ = 4ⁿ, a nevezőben is 4ⁿ növekszik a leggyorsabban.',String.raw`2^{2n+3}=8\cdot4^n,\qquad3^{n-1}=\tfrac13 3^n,\qquad4^{n+2}=16\cdot4^n`),
 S('Osztunk 4ⁿ-nel','A számláló és a nevező minden tagját osztjuk, nem csak egy-egy tagot.',String.raw`a_n=\frac{8-5/4^n}{\frac13(3/4)^n-16}`),
 S('Határértéket veszünk','A 0 és 1 közötti alap n-edik hatványa nullához tart. A nevező határértéke nem nulla, így oszthatunk.',String.raw`\lim a_n=\frac{8-0}{0-16}=-\frac12`)
],String.raw`\lim_{n\to\infty}a_n=-\frac12`);
Q('A2b','Bal oldali végtelen határérték','limit',String.raw`\lim_{x\to1^-}\frac{x^2+3x-2}{x^2+3x-4}`, [
 S('Behelyettesítéssel megvizsgáljuk a típust','A számláló 2-höz, a nevező 0-hoz tart. Ez nem 0/0 típus, ezért az előjelet vizsgáljuk.',String.raw`1+3-2=2,\qquad1+3-4=0`),
 S('Felbontjuk és ábrázoljuk a nevezőt','A nevező felfelé nyíló parabola, zérushelyei −4 és 1. Közöttük negatív.',String.raw`x^2+3x-4=(x+4)(x-1)`),
 S('Balról közelítünk 1-hez','Az x+4 pozitív, az x−1 negatív és nullához tart. Így a nevező 0⁻, a számláló pozitív.',String.raw`\frac{2}{0^-}\longrightarrow-\infty`)
],String.raw`-\infty`,{graph:'A2b',instruction:'Az indokláshoz ábrázold a nevezőt is!'});
Q('A2c','Grafikon határértékekből','graph',String.raw`D_f=\mathbb R\setminus\{-1,2\},\quad\lim_{x\to-\infty}f=2,\ \lim_{x\to-1}f=1,\ \lim_{x\to2^-}f=-\infty,\ \lim_{x\to2^+}f=\infty,\ \lim_{x\to\infty}f=\infty`,[
 S('Megjelöljük a kizárt helyeket','Az x=−1 és az x=2 nem része a tartománynak. A −1-nél 1 a kétoldali határérték, tehát ott lyuk kerül a grafikonra.',String.raw`(-1,1)\text{ üres kör}`),
 S('Berajzoljuk a viszonyítási egyeneseket','Balra y=2 vízszintes aszimptota, x=2 függőleges aszimptota. Utóbbinál a bal ág lefelé, a jobb ág felfelé fut.'),
 S('Összekötjük az ágakat','A rajz nem egyértelmű. Egy lehetséges, minden előírást teljesítő képlet alább látható; a vizsgán egy megfelelő vázlat is elég.',String.raw`f(x)=\begin{cases}2-e^{x+1}&x<-1\\1-\frac{x+1}{2-x}&-1<x<2\\x+\frac1{x-2}&x>2\end{cases}`),
 S('Egyenként ellenőrizzük a feltételeket','A középső ág −1-nél 1-hez, 2-nél −∞-hez tart. A jobb ág 2-nél és a végtelenben is +∞-hez tart.')
],String.raw`\text{Egy megfelelő grafikon a lenti ábrán.}`,{graph:'A2c'});
Q('A3a','Szorzat és láncszabály','derivative',String.raw`f(x)=\sqrt[5]{x}\cos3x`,[
 S('Hatványalakot írunk','A gyök így könnyen deriválható. A szorzatot a szorzatszabállyal kezeljük.',String.raw`f(x)=x^{1/5}\cos3x,\qquad(uv)'=u'v+uv'`),
 S('Külön deriváljuk a tényezőket','A koszinusz deriváltja −sin, a belső 3x deriváltja 3.',String.raw`u'=\frac15x^{-4/5},\qquad v'=-3\sin3x`),
 S('Összeállítjuk a deriváltat','Mindkét tag kell. Az eredeti függvény 0-ban értelmezett, de ott nincs véges deriváltja.',String.raw`f'(x)=\frac{\cos3x}{5x^{4/5}}-3x^{1/5}\sin3x,\quad x\ne0`)
],String.raw`f'(x)=\frac{\cos3x}{5x^{4/5}}-3x^{1/5}\sin3x`);
Q('A3b','Hányados exponenciális nevezővel','derivative',String.raw`g(x)=\frac{x^2-\ln x}{2^x}`, [
 S('Kikötjük a tartományt és szerepet osztunk','Az ln miatt x>0. A 2ˣ mindig pozitív.',String.raw`u=x^2-\ln x,\quad v=2^x`),
 S('Kiszámoljuk a részderiváltakat','Az aˣ deriválásakor ln a szorzó jelenik meg.',String.raw`u'=2x-\frac1x,\qquad v'=2^x\ln2`),
 S('Alkalmazzuk a hányadosszabályt','A nevező négyzete után egy 2ˣ tényezővel egyszerűsíthetünk.',String.raw`g'=\frac{(2x-1/x)2^x-(x^2-\ln x)2^x\ln2}{(2^x)^2}`)
],String.raw`g'(x)=\frac{2x-1/x-(x^2-\ln x)\ln2}{2^x},\quad x>0`);
Q('A3c','Három egymásba ágyazott művelet','derivative',String.raw`h(x)=\sin^4(3-2x)`,[
 S('Egyértelműsítjük a negyedik hatványt','Itt a szinusz értékét emeljük negyedikre.',String.raw`h(x)=[\sin(3-2x)]^4`),
 S('Kívülről befelé deriválunk','A külső negyedik hatvány deriváltja 4·(belső)³. Ezt szorozzuk a szinusz, majd a 3−2x deriváltjával.',String.raw`h'=4\sin^3(3-2x)\cos(3-2x)\cdot(-2)`)
],String.raw`h'(x)=-8\sin^3(3-2x)\cos(3-2x)`);
Q('A4','Monotonitás exponenciális törtnél','monotonic',String.raw`f(x)=\frac{e^{-2x}}{x^2}`, [
 S('Megadjuk az értelmezési tartományt','A nevező nem lehet nulla. A 0 az előjeltáblázatban is külön határ.',String.raw`D_f=\mathbb R\setminus\{0\}`),
 S('Deriválunk és szorzattá alakítunk','Az egyszerűsített alakból könnyű kiolvasni az előjelet.',String.raw`f'=\frac{-2e^{-2x}x^2-2xe^{-2x}}{x^4}=-\frac{2e^{-2x}(x+1)}{x^3}`),
 S('Zérushelyet keresünk','Az exponenciális tényező soha nem nulla. Csak az x+1 lehet nulla.',String.raw`f'(x)=0\ \Longleftrightarrow\ x=-1`),
 S('Előjelet vizsgálunk','−1 előtt f′ negatív, −1 és 0 között pozitív, 0 után negatív. Próbapontnak −2, −1/2 és 1 választható.'),
 S('Következtetünk és értéket számolunk','−1-nél csökkenésből növekedésbe vált a függvény, tehát lokális minimum van. A 0 nem szélsőértékhely, mert nem része a tartománynak.',String.raw`f(-1)=e^2`)
],String.raw`\text{Csökken: }(-\infty,-1),(0,\infty);\quad\text{nő: }(-1,0);\quad\text{lokális minimum: }(-1,e^2)`,{sign:{cuts:['−∞','−1','0','∞'],signs:['−','+','−'],beh:['csökken','nő','csökken'],label:'f′'}});
Q('A5','Párhuzamos érintők','tangent',String.raw`f(x)=x^3-3x^2-11x+8,\qquad2x+y=1`,[
 S('Kiolvassuk az előírt meredekséget','Rendezzük az egyenest y-ra. Párhuzamos egyenesek meredeksége azonos.',String.raw`y=-2x+1\ \Longrightarrow\ m=-2`),
 S('Megoldjuk a deriváltegyenletet','Az érintő meredeksége f′(x₀).',String.raw`f'=3x^2-6x-11,\qquad3x_0^2-6x_0-11=-2\ \Longrightarrow\ (x_0-3)(x_0+1)=0`),
 S('Meghatározzuk az érintési pontokat','A kapott helyeket az eredeti függvénybe helyettesítjük.',String.raw`x_1=-1,\ f(-1)=15;\qquad x_2=3,\ f(3)=-25`),
 S('Felírjuk mindkét érintőt','Mindkét helyhez külön egyenes tartozik.',String.raw`y=-2(x+1)+15,\qquad y=-2(x-3)-25`)
],String.raw`y=-2x+13\quad\text{és}\quad y=-2x-19`);
Q('A6a','Tört tagonkénti integrálása','integral',String.raw`\int\frac{4x-\sqrt[3]{x}+3}{x^2}\,dx`,[
 S('Szétosztjuk a nevezőt','Minden számlálóbeli tagot osztunk x²-tel, a köbgyök helyére x¹ᐟ³ kerül.',String.raw`\frac{4x-\sqrt[3]x+3}{x^2}=4x^{-1}-x^{-5/3}+3x^{-2},\quad x\ne0`),
 S('Tagonként integrálunk','Az x⁻¹ kivétel: az integrálja ln|x|. A többi hatványnál eggyel növeljük a kitevőt és az új kitevővel osztunk.',String.raw`4\ln|x|-\frac{x^{-2/3}}{-2/3}+3\frac{x^{-1}}{-1}+C`),
 S('Egyszerűsítünk','A primitív függvény deriválásával visszakapjuk az integrandust. A C különbözhet a tartomány két intervallumán.')
],String.raw`4\ln|x|+\frac32x^{-2/3}-\frac3x+C`);
Q('A6b','Exponenciális határozott integrál','definite',String.raw`\int_0^1 2^{3x-1}\,dx`,[
 S('Primitív függvényt keresünk','A 2ᵘ integrálásánál ln 2-vel, a lineáris belső függvény miatt további 3-mal osztunk.',String.raw`F(x)=\frac{2^{3x-1}}{3\ln2}`),
 S('A felső és alsó határt helyettesítjük','A Newton–Leibniz-szabály szerint F(1)−F(0) a keresett szám.',String.raw`\left[\frac{2^{3x-1}}{3\ln2}\right]_0^1=\frac{2^2-2^{-1}}{3\ln2}=\frac{4-1/2}{3\ln2}`)
],String.raw`\frac7{6\ln2}`);
Q('A7a','Parciális integrálás koszinusszal','parts',String.raw`\int(3x+7)\cos x\,dx`,[
 S('Szerepet osztunk','A polinomot deriváljuk, mert így egyszerűbb lesz. A koszinuszt könnyű integrálni.',String.raw`u=3x+7,\quad u'=3,\quad v'=\cos x,\quad v=\sin x`),
 S('Behelyettesítünk a szabályba','A szabályban mínusz áll a visszamaradó integrál előtt.',String.raw`\int uv'=uv-\int u'v=(3x+7)\sin x-3\int\sin x\,dx`),
 S('Elvégezzük az alapintegrált','A szinusz integrálja −cos x, ezért itt plusz 3 cos x keletkezik.',String.raw`(3x+7)\sin x-3(-\cos x)+C`)
],String.raw`(3x+7)\sin x+3\cos x+C`);
Q('A7b','Köbgyökös helyettesítés','substitution',String.raw`\int\frac1{x-(\sqrt[3]x)^2}\,dx`,[
 S('Kikötünk és új változót választunk','A nevező 0 x=0 és x=1 esetén. Köbgyökös kifejezésnél t=∛x eltünteti a törtkitevőket.',String.raw`t=\sqrt[3]x,\quad x=t^3,\quad dx=3t^2dt`),
 S('Mindent átírunk t-re','A dx-et is át kell írni. A t²-t egyszerűsíthetjük, mert az eredeti tartományban x≠0.',String.raw`\int\frac{3t^2}{t^3-t^2}dt=3\int\frac1{t-1}dt`),
 S('Integrálunk és visszahelyettesítünk','A primitív függvényt az eredeti x változóval adjuk meg.',String.raw`3\ln|t-1|+C=3\ln|\sqrt[3]x-1|+C`)
],String.raw`3\ln|\sqrt[3]x-1|+C,\quad x\ne0,1`);
Q('A8a','Forgástest térfogata','volume',String.raw`f(x)=\frac2{\sqrt[3]{2x-1}},\quad x\in[1,14],\quad\text{forgatás az }x\text{-tengely körül}`, [
 S('A térfogatképletbe helyettesítünk','A keresztmetszet egy kör: sugara f(x), területe πf(x)².',String.raw`V=\pi\int_1^{14}f(x)^2dx=4\pi\int_1^{14}(2x-1)^{-2/3}dx`),
 S('Integrálunk','A kitevő −2/3-ról 1/3-ra nő; ezzel és a belső függvény 2-es együtthatójával osztunk.',String.raw`V=6\pi\left[(2x-1)^{1/3}\right]_1^{14}`),
 S('Behelyettesítünk','A felső határnál 27, az alsónál 1 áll a köbgyök alatt.',String.raw`V=6\pi(\sqrt[3]{27}-\sqrt[3]1)=6\pi(3-1)`)
],String.raw`V=12\pi`);
Q('A8b','Egyszerű trapézformula','quadrature',String.raw`\int_0^{\pi/6}\sin x\,dx\quad\text{közelítése trapézformulával}`, [
 S('Felírjuk az egyszerű formulát','Egyetlen trapéz területével közelítünk; csak a két végpont értéke kell.',String.raw`T=\frac{b-a}{2}\,[f(a)+f(b)]`),
 S('Kiszámoljuk a végpontértékeket','A szögeket radiánban értjük.',String.raw`a=0,\ b=\pi/6,\quad\sin0=0,\quad\sin(\pi/6)=1/2`),
 S('Behelyettesítünk','Ez közelítő érték, ezért ≈ jelet írunk. Nem az egzakt integrált kérik.',String.raw`I\approx\frac{\pi/6}{2}\left(0+\frac12\right)=\frac\pi{24}\approx0.130900`)
],String.raw`I\approx\frac\pi{24}\approx0.130900`);
Q('B1a','Logaritmus és arkuszkoszinusz','domain',String.raw`f(x)=\ln(5x+6)+\arccos\frac{3x+2}{8}`, [
 S('Felírjuk az összes kikötést','A logaritmus belseje szigorúan pozitív. Az arccos argumentuma a zárt [−1,1] intervallumba esik.',String.raw`5x+6>0,\qquad-1\leq\frac{3x+2}{8}\leq1`),
 S('Megoldjuk a feltételeket','Az elsőből x>−6/5. A másodiknál 8-cal szorzunk, 2-t kivonunk, majd 3-mal osztunk.',String.raw`x>-\frac65,\qquad-8\leq3x+2\leq8\ \Longrightarrow\ -\frac{10}{3}\leq x\leq2`),
 S('Metszetet veszünk','A −6/5 végpont kizárt, mert ott ln 0 keletkezne. A 2 megengedett.',String.raw`(-6/5,\infty)\cap[-10/3,2]=(-6/5,2]`)
],String.raw`D_f=(-\frac65,2]`);
Q('B1b','Logaritmusfüggvény inverze','inverse',String.raw`f(x)=\log_5(4x+3)-2`,[
 S('Rendezünk a logaritmusra','Az eredeti függvénynél 4x+3>0, azaz x>−3/4.',String.raw`y+2=\log_5(4x+3)`),
 S('Hatványalakot írunk','A logaritmus definíciója szerint log₅ A = B pontosan akkor, ha A = 5ᴮ.',String.raw`5^{y+2}=4x+3\ \Longrightarrow\ x=\frac{5^{y+2}-3}{4}`),
 S('Megadjuk az inverzet','A változóneveket felcseréljük. Az exponenciális kifejezés minden valós bemenetre létezik.',String.raw`D_{f^{-1}}=\mathbb R,\qquad R_{f^{-1}}=(-3/4,\infty)`)
],String.raw`f^{-1}(x)=\frac{5^{x+2}-3}{4}`);
Q('B2a','Gyökös sorozat növekedési rendje','sequence',String.raw`a_n=\frac{\sqrt{2n^3+4n-1}}{7n+10}`, [
 S('Kiemelünk a gyök alól','n pozitív természetes szám, ezért √n³ = n³ᐟ².',String.raw`\sqrt{2n^3+4n-1}=n^{3/2}\sqrt{2+4/n^2-1/n^3}`),
 S('A nevezőből n-et emelünk ki','A számláló n³ᐟ² rendben, a nevező n rendben nő, tehát marad egy √n tényező.',String.raw`a_n=\sqrt n\cdot\frac{\sqrt{2+4/n^2-1/n^3}}{7+10/n}`),
 S('Következtetünk','A tört √2/7 pozitív számhoz, √n pedig +∞-hez tart. A szorzat ezért +∞-hez tart.')
],String.raw`\lim_{n\to\infty}a_n=+\infty`);
Q('B2b','0/0 típus és egyszerűsítés','limit',String.raw`\lim_{x\to1}\frac{x^2-3x+2}{x^2+3x-4}`, [
 S('Behelyettesítünk','Mindkét polinom értéke nulla. Ez határozatlan alak, nem kész eredmény.',String.raw`\frac{1-3+2}{1+3-4}=\frac00`),
 S('Tényezőkre bontunk','A közös x−1 tényezővel a lyukas környezetben, x≠1 mellett egyszerűsítünk.',String.raw`\frac{(x-1)(x-2)}{(x-1)(x+4)}=\frac{x-2}{x+4}`),
 S('Az egyszerűsített alakba helyettesítünk','Az új nevező 1-nél 5, tehát már nem nulla.',String.raw`\lim_{x\to1}\frac{x-2}{x+4}=\frac{1-2}{1+4}=-\frac15`)
],String.raw`-\frac15`);
Q('B2c','Eltérő egyoldali határértékek','graph',String.raw`D_f=\mathbb R\setminus\{-1\},\quad\lim_{x\to-\infty}f=-2,\ \lim_{x\to-1^-}f=\infty,\ \lim_{x\to-1^+}f=0,\ \lim_{x\to2}f=1,\ \lim_{x\to\infty}f=-\infty`,[
 S('Külön bal és jobb ágat rajzolunk','−1-nél a két egyoldali határérték eltér, így kétoldali határérték nincs. Balról az ág felfelé fut, jobbról a (−1,0) lyukhoz tart.'),
 S('A távoli viselkedést is feltüntetjük','Balra y=−2 vízszintes aszimptota. Jobbra az ág végül −∞-hez tart, közben x=2-nél 1-hez közelít.'),
 S('Egy lehetséges megvalósítás','Ez nem az egyetlen jó megoldás. A jobb oldali polinom folytonos, így a 2-nél előírt határértéket behelyettesítéssel ellenőrizhetjük.',String.raw`f(x)=\begin{cases}-2+\frac1{(x+1)^2}&x<-1\\\frac{x+1}{3}-(x+1)(x-2)^2&x>-1\end{cases}`),
 S('Ellenőrizzük a tartományt','Csak −1 legyen kizárva; x=2 része a tartománynak. A megadott példa ott az 1 értéket veszi fel.')
],String.raw`\text{Egy megfelelő grafikon a lenti ábrán.}`,{graph:'B2c'});
Q('B3a','Arkusztangens gyökös nevezővel','derivative',String.raw`f(x)=\frac{\operatorname{arctg}x}{\sqrt[3]x}`, [
 S('Szorzatalakra váltunk','Így a gyök a hatványszabállyal kezelhető. A nevező miatt x≠0.',String.raw`f(x)=x^{-1/3}\operatorname{arctg}x`),
 S('Deriváljuk a két tényezőt','Az arctg alapderiváltja 1/(1+x²).',String.raw`(x^{-1/3})'=-\frac13x^{-4/3},\qquad(\operatorname{arctg}x)'=\frac1{1+x^2}`),
 S('Szorzatszabályt alkalmazunk','Mindkét tényezőt egyszer deriváljuk, és a két tagot összeadjuk.',String.raw`f'=-\frac13x^{-4/3}\operatorname{arctg}x+\frac{x^{-1/3}}{1+x^2}`)
],String.raw`f'(x)=\frac1{\sqrt[3]x(1+x^2)}-\frac{\operatorname{arctg}x}{3x^{4/3}},\quad x\ne0`);
Q('B3b','Szinuszban lévő szorzat','derivative',String.raw`g(x)=\sin(x^2\ln x)`, [
 S('Felismerjük a külső és belső függvényt','A külső sin, a belső x² ln x. A logaritmus miatt x>0.',String.raw`u(x)=x^2\ln x,\qquad g=\sin u`),
 S('A belső szorzatot deriváljuk','A szorzatszabály második tagjában x²·(1/x)=x.',String.raw`u'=2x\ln x+x^2\frac1x=2x\ln x+x`),
 S('Láncszabályt alkalmazunk','A külső derivált cos u, ezt szorozzuk a belső deriváltjával.',String.raw`g'=\cos(x^2\ln x)(2x\ln x+x)`)
],String.raw`g'(x)=(2x\ln x+x)\cos(x^2\ln x),\quad x>0`);
Q('B3c','A negyedik hatvány helye számít','derivative',String.raw`h(x)=\operatorname{tg}(5x-2)^4`, [
 S('Egyértelmű zárójeleket írunk','Az eredeti jelölés kétféleképpen olvasható. Először azt az értelmezést vezetjük le, amikor a tangens argumentuma a negyedik hatvány.',String.raw`h(x)=\operatorname{tg}\big((5x-2)^4\big)`),
 S('A belső függvényt deriváljuk','A (5x−2)⁴ deriváltjánál a 4-es és az 5-ös szorzó is kell.',String.raw`u=(5x-2)^4,\qquad u'=20(5x-2)^3`),
 S('A tangens deriváltját alkalmazzuk','A cos² a teljes argumentumra vonatkozik. Ott értelmezett a derivált, ahol a koszinusz nem nulla.',String.raw`h'(x)=\frac{20(5x-2)^3}{\cos^2((5x-2)^4)}`),
 S('A másik lehetséges olvasat','Ha a feladat [tg(5x−2)]⁴-et ért, a negyedik hatvány a legkülső művelet. Ennek más a deriváltja; vizsgán érdemes egyértelműsíteni a zárójelezést.',String.raw`\big[\operatorname{tg}^4(5x-2)\big]'=\frac{20\operatorname{tg}^3(5x-2)}{\cos^2(5x-2)}`)
],String.raw`h'=\frac{20(5x-2)^3}{\cos^2((5x-2)^4)}\quad\text{az argumentum negyedik hatványa esetén}`,{note:'Az eredeti PDF hatványjelölése nem egyértelmű. A két értelmezést külön zárójelekkel és külön deriválttal mutatjuk.'});
Q('B4','Konvexitás és kizárt hely','convex',String.raw`f(x)=x^2-\frac1x`, [
 S('Tartományt adunk meg','A 0 kizárt. Egy kizárt helyen nem lehet inflexiós pont.',String.raw`D_f=\mathbb R\setminus\{0\}`),
 S('Kétszer deriválunk','A −1/x tagot −x⁻¹-ként írva könnyű deriválni.',String.raw`f'=2x+x^{-2},\qquad f''=2-2x^{-3}=\frac{2(x^3-1)}{x^3}`),
 S('Zérushelyet és intervallumokat keresünk','A második derivált csak x=1-nél nulla. A 0-t szintén határként vesszük fel.',String.raw`f''=0\ \Longleftrightarrow\ x^3=1\ \Longleftrightarrow\ x=1`),
 S('Előjelet vizsgálunk','x<0 esetén számláló és nevező is negatív, tehát f″ pozitív. 0<x<1 esetén negatív, x>1 esetén pozitív.'),
 S('Megadjuk az inflexiós pontot','1-nél a második derivált előjelet vált, a függvény ott folytonos. A pont második koordinátáját az eredeti függvény adja.',String.raw`f(1)=1-1=0`)
],String.raw`\text{Konvex: }(-\infty,0),(1,\infty);\quad\text{konkáv: }(0,1);\quad I=(1,0)`,{sign:{cuts:['−∞','0','1','∞'],signs:['+','−','+'],beh:['konvex','konkáv','konvex'],label:'f″'}});
Q('B5a','Harmadfokú Taylor-polinom','taylor',String.raw`f(x)=\sqrt{x-1},\quad x_0=2,\quad T_3(x)=?`,[
 S('Felírjuk a harmadfokú alakot','A középpont 2, ezért minden hatvány alapja x−2. A 2! és 3! osztók fontosak.',String.raw`T_3=f(2)+f'(2)(x-2)+\frac{f''(2)}{2!}(x-2)^2+\frac{f'''(2)}{3!}(x-2)^3`),
 S('Előállítjuk a deriváltakat','A belső x−1 deriváltja 1, így nincs további szorzó.',String.raw`f'=\tfrac12(x-1)^{-1/2},\quad f''=-\tfrac14(x-1)^{-3/2},\quad f'''=\tfrac38(x-1)^{-5/2}`),
 S('Behelyettesítjük a középpontot','2−1=1, így a hatványok értéke 1.',String.raw`f(2)=1,\quad f'(2)=\frac12,\quad f''(2)=-\frac14,\quad f'''(2)=\frac38`),
 S('Egyszerűsítjük az együtthatókat','−(1/4)/2=−1/8 és (3/8)/6=1/16. A polinomot nem szükséges teljesen felbontani.')
],String.raw`T_3(x)=1+\frac12(x-2)-\frac18(x-2)^2+\frac1{16}(x-2)^3`);
Q('B5b','Derivált közelítése táblázatból','numericDerivative',String.raw`f(0)=33,\ f(0.5)=25,\ f(1)=19,\ f(1.5)=14,\ f(2)=10;\quad f'(0.5),f'(2)\approx?`,[
 S('Kiolvassuk a lépésközt','A szomszédos x értékek különbsége 0,5, tehát h=0,5. Nincs szükség a függvény képletére.'),
 S('Centrális sémát használunk 0,5-nél','A pont két oldaláról, azonos távolságból veszünk értéket. A nevező 2h, nem h.',String.raw`f'(0.5)\approx\frac{f(0.5+h)-f(0.5-h)}{2h}=\frac{19-33}{1}=-14`),
 S('Visszalépő sémát használunk 2-nél','A jobb szélső ponthoz csak bal oldali szomszédunk van. Az elsőrendű visszalépő séma a legutolsó két adatot használja.',String.raw`f'(2)\approx\frac{f(2)-f(2-h)}h=\frac{10-14}{0.5}=-8`)
],String.raw`f'(0.5)\approx-14,\qquad f'(2)\approx-8`);
Q('B6a','Négyzet felbontása integrálás előtt','integral',String.raw`\int\left(x^2-\frac3{\sqrt x}\right)^2dx`,[
 S('Felbontjuk a négyzetet','Az (a−b)² = a²−2ab+b² szabályt használjuk; a középső tagot nem hagyhatjuk el. x>0.',String.raw`(x^2-3x^{-1/2})^2=x^4-6x^{3/2}+9x^{-1}`),
 S('Tagonként integrálunk','A 3/2 kitevőből 5/2 lesz; −6/(5/2)=−12/5. Az utolsó tag logaritmust ad.',String.raw`\frac{x^5}{5}-6\frac{x^{5/2}}{5/2}+9\ln x+C`)
],String.raw`\frac{x^5}{5}-\frac{12}{5}x^{5/2}+9\ln x+C,\quad x>0`);
Q('B6b','Szinusz integrálja eltolt argumentummal','definite',String.raw`\int_{-\pi/6}^0\sin(2x+\pi)\,dx`,[
 S('Primitív függvényt írunk','A szinusz integrálja −cos. A belső függvény 2-es együtthatójával osztunk.',String.raw`F(x)=-\tfrac12\cos(2x+\pi)`),
 S('Behelyettesítjük a határokat','Az alsó határhoz 2π/3 argumentum tartozik.',String.raw`F(0)=\frac12,\qquad F(-\pi/6)=-\frac12\cos(2\pi/3)=\frac14`),
 S('Kivonjuk az alsó értéket','Felső mínusz alsó; a végeredmény egy szám.',String.raw`I=\frac12-\frac14=\frac14`)
],String.raw`\frac14`);
Q('B7a','Parciális integrálás logaritmussal','parts',String.raw`\int(6x-7)\ln x\,dx`,[
 S('A logaritmust deriváljuk','Az ln x deriváltja egyszerű 1/x, ezért ő legyen u. A polinomot integráljuk.',String.raw`u=\ln x,\ u'=1/x,\quad v'=6x-7,\ v=3x^2-7x`),
 S('Behelyettesítünk','Az új integrandus egyszerűsíthető x-szel; a tartomány x>0.',String.raw`(3x^2-7x)\ln x-\int\frac{3x^2-7x}{x}dx=(3x^2-7x)\ln x-\int(3x-7)dx`),
 S('Elvégezzük az integrálást','A kivonás a teljes primitív függvényre vonatkozik.',String.raw`(3x^2-7x)\ln x-\left(\frac32x^2-7x\right)+C`)
],String.raw`(3x^2-7x)\ln x-\frac32x^2+7x+C,\quad x>0`);
Q('B7b','A belső függvény deriváltja ott áll','substitution',String.raw`\int\frac{e^x}{(e^x+2)^2}dx`,[
 S('Kiválasztjuk a belső függvényt','A nevezőben álló eˣ+2 deriváltja pontosan a számláló.',String.raw`t=e^x+2,\qquad dt=e^x dx`),
 S('Átírjuk és integráljuk','t mindig pozitív. A −2 kitevőből −1 lesz, és −1-gyel osztunk.',String.raw`\int t^{-2}dt=-t^{-1}+C`),
 S('Visszahelyettesítünk','Az eredmény deriváltja +eˣ/(eˣ+2)², ami ellenőrzi a mínuszjelet.',String.raw`-\frac1{e^x+2}+C`)
],String.raw`-\frac1{e^x+2}+C`);
Q('B8a','Hiperbola és egyenes közti terület','area',String.raw`f(x)=\frac8x,\qquad g(x)=5-\frac x2`,[
 S('Megkeressük a metszéspontokat','x≠0. Egyenlővé tesszük a két függvényt, és 2x-szel szorzunk.',String.raw`\frac8x=5-\frac x2\ \Longrightarrow\ x^2-10x+16=0\ \Longrightarrow\ x=2,8`),
 S('Eldöntjük, melyik grafikon van felül','x=4-nél g(4)=3 és f(4)=2, ezért a metszéspontok között g−f-et integrálunk.'),
 S('Felírjuk a terület integrálját','A két metszéspont között nem vált sorrendet a két függvény.',String.raw`T=\int_2^8\left(5-\frac x2-\frac8x\right)dx=\left[5x-\frac{x^2}4-8\ln x\right]_2^8`),
 S('Behelyettesítünk és rendezünk','A logaritmusok különbsége ln 8−ln 2=ln 4.',String.raw`T=(24-8\ln8)-(9-8\ln2)=15-8\ln4`)
],String.raw`T=15-8\ln4\approx3.909645`,{graph:'B8a'});
Q('B8b','Simpson-formula exponenciálisra','quadrature',String.raw`\int_{-2}^0\left(\frac12\right)^x dx\quad\text{közelítése egyszerű Simpson-formulával}`, [
 S('Felírjuk a hárompontos formulát','A középső pont súlya 4; az intervallum hosszát 6-tal osztjuk.',String.raw`S=\frac{b-a}{6}\left[f(a)+4f\left(\frac{a+b}{2}\right)+f(b)\right]`),
 S('Kiszámoljuk a három értéket','A középpont −1. Negatív kitevőnél reciprokot veszünk.',String.raw`f(-2)=4,\quad f(-1)=2,\quad f(0)=1`),
 S('Behelyettesítünk','Ez egyetlen Simpson-panel, nem összetett formula.',String.raw`I\approx\frac26(4+4\cdot2+1)=\frac{13}{3}`)
],String.raw`I\approx\frac{13}{3}\approx4.333333`);
