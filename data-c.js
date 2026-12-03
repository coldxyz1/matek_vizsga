Q('C1a','Gyök a számlálóban, kizárt nevező','domain',String.raw`f(x)=\frac{\sqrt{x^2-1}}{x+2}`, [
 S('Külön kezeljük a gyököt és a nevezőt','Csak a számláló áll a gyök alatt. A gyök belseje nemnegatív, a nevező nem nulla.',String.raw`x^2-1\geq0,\qquad x+2\ne0`),
 S('Megoldjuk a másodfokú egyenlőtlenséget','x²≥1 pontosan akkor teljesül, ha |x|≥1. A −1 és 1 is megengedett.',String.raw`x\leq-1\quad\text{vagy}\quad x\geq1`),
 S('Kivesszük a nevező zérushelyét','A −2 ugyan megfelel a gyök feltételének, de nullával osztást okozna.',String.raw`D_f=\big(( -\infty,-1]\cup[1,\infty)\big)\setminus\{-2\}`)
],String.raw`D_f=(-\infty,-2)\cup(-2,-1]\cup[1,\infty)`);
Q('C1b','Gyökfüggvény eltolása és tükrözése','transform',String.raw`f(x)=-2\sqrt{x+1}+4;\quad R_f=?;\quad f(x)=0?`,[
 S('Az alapfüggvényből indulunk','Az alapgrafikon y=√x, kezdőpontja (0,0). Az x+1 a grafikont 1 egységgel balra tolja.'),
 S('Függőleges változtatásokat végzünk','A −2 az x-tengelyre tükröz és függőlegesen kétszeresére nyújt; a +4 ezután 4 egységgel felfelé tol.'),
 S('Leolvassuk a tartományt és értékkészletet','A kezdőpont (−1,4). Onnan jobbra haladva az értékek korlátlanul csökkennek.',String.raw`D_f=[-1,\infty),\qquad R_f=(-\infty,4]`),
 S('Kiszámoljuk a zérushelyet','Először a gyököt hagyjuk egyedül, aztán négyzetre emelünk. A kapott x=3 megfelel a tartománynak.',String.raw`-2\sqrt{x+1}+4=0\ \Longrightarrow\ \sqrt{x+1}=2\ \Longrightarrow\ x+1=4\ \Longrightarrow\ x=3`)
],String.raw`R_f=(-\infty,4],\qquad x_{\text{zérus}}=3`,{graph:'C1b'});
Q('C2a','Exponenciális és polinom összevetése','sequence',String.raw`a_n=\frac{1-3^n}{2n^2+\sqrt{n^2+1}}`,[
 S('Pontosan olvassuk a számlálót','Az eredeti feladatban 3ⁿ áll, nem 3n. Az exponenciális növekedés gyorsabb bármely rögzített fokú polinoménál.'),
 S('Osztunk n²-tel','A gyökből n-et emelünk ki, mivel n pozitív.',String.raw`a_n=\frac{1/n^2-3^n/n^2}{2+\frac1n\sqrt{1+1/n^2}}`),
 S('A tagok határértékét vizsgáljuk','3ⁿ/n² → +∞, így a számláló −∞-hez, a nevező 2-höz tart. Az exponenciális dominanciát hányadossal is ellenőrizhetjük.',String.raw`b_n=\frac{3^n}{n^2},\quad\frac{b_{n+1}}{b_n}=3\left(\frac n{n+1}\right)^2\to3>1`),
 S('Következtetünk','A pozitív, véges nevező nem változtatja meg a negatív végtelen irányt. A sorozatnak nincs véges határértéke.')
],String.raw`\lim_{n\to\infty}a_n=-\infty`);
Q('C2b','Exponenciális nevező előjele','limit',String.raw`\lim_{x\to2^-}\frac{3x-5}{2^x-4}`, [
 S('Behelyettesítéssel kezdünk','A számláló 1-hez tart, a nevező 0-hoz. Az előjelet kell eldönteni, nem egyszerűsíteni.',String.raw`3\cdot2-5=1,\qquad2^2-4=0`),
 S('Ábrázoljuk a nevezőt','A 2ˣ−4 szigorúan növekvő exponenciális függvény, x=2-nél metszi az x-tengelyt. Ettől balra negatív.'),
 S('Az egyoldali közelítést követjük','x→2⁻ esetén a nevező 0⁻, míg a számláló pozitív.',String.raw`\frac1{0^-}\longrightarrow-\infty`)
],String.raw`-\infty`,{graph:'C2b',instruction:'Az indokláshoz a 2ˣ−4 nevező grafikonját is rajzold fel!'});
Q('C3a','Egymásba ágyazott gyökök','derivative',String.raw`f(x)=\frac3{\sqrt[3]{x\sqrt x}}`, [
 S('Tartományt állapítunk meg','A négyzetgyök miatt x≥0, a nevező miatt x≠0; tehát x>0.'),
 S('Egyetlen hatvánnyá alakítunk','A szorzásnál összeadjuk, a hatvány hatványánál összeszorozzuk a kitevőket.',String.raw`\sqrt[3]{x\sqrt x}=(x\cdot x^{1/2})^{1/3}=x^{1/2}\quad\Longrightarrow\quad f=3x^{-1/2}`),
 S('Hatványszabállyal deriválunk','A kitevővel szorzunk, majd a kitevőt eggyel csökkentjük.',String.raw`f'=3\left(-\frac12\right)x^{-3/2}`)
],String.raw`f'(x)=-\frac3{2x^{3/2}},\quad x>0`);
Q('C3b','Exponenciális és tangens szorzata','derivative',String.raw`g(x)=e^{2x}(\operatorname{tg}x-\pi)`, [
 S('A szorzat két tényezőjét választjuk','A π konstans, deriváltja nulla. A tangens ott értelmezett, ahol cos x≠0.'),
 S('Deriváljuk a tényezőket','Az e²ˣ-nél a belső derivált 2. A tangens deriváltja 1/cos²x.',String.raw`u'=2e^{2x},\qquad v'=\frac1{\cos^2x}`),
 S('Szorzatszabály és kiemelés','Az e²ˣ közös tényezőként kiemelhető.',String.raw`g'=2e^{2x}(\operatorname{tg}x-\pi)+\frac{e^{2x}}{\cos^2x}`)
],String.raw`g'=e^{2x}\left[2(\operatorname{tg}x-\pi)+\frac1{\cos^2x}\right]`);
Q('C3c','Logaritmus négyzete','derivative',String.raw`h(x)=\log_2^2x^2=[\log_2(x^2)]^2`, [
 S('Felbontjuk a rétegeket','Kívül négyzet, középen 2 alapú logaritmus, belül x². A logaritmus miatt x²>0, azaz x≠0.'),
 S('Deriváljuk a logaritmust','A log₂ u deriváltja u′/(u ln 2). A ln 2 nem hagyható el.',String.raw`[\log_2(x^2)]'=\frac{2x}{x^2\ln2}=\frac2{x\ln2}`),
 S('A külső négyzetet is figyelembe vesszük','A 2 log₂(x²) szorzót a külső négyzet deriváltja adja.',String.raw`h'=2\log_2(x^2)\cdot\frac2{x\ln2}`)
],String.raw`h'(x)=\frac{4\log_2(x^2)}{x\ln2},\quad x\ne0`);
Q('C4','Racionális függvény monotonitása','monotonic',String.raw`f(x)=\frac{x^2}{(x-1)^2}`, [
 S('Kikötjük a tartományt','Az 1 kizárt; a vizsgálat nem mehet keresztül rajta egyetlen intervallumként.',String.raw`D_f=\mathbb R\setminus\{1\}`),
 S('Hányadosszabállyal deriválunk','A számlálóban 2x(x−1) emelhető ki, majd egyszerűsítünk.',String.raw`f'=\frac{2x(x-1)^2-2x^2(x-1)}{(x-1)^4}=-\frac{2x}{(x-1)^3}`),
 S('A derivált zérushelyét keressük','x=0 megengedett hely. A 0 és 1 három intervallumot ad.',String.raw`f'=0\ \Longleftrightarrow\ x=0`),
 S('Előjelet vizsgálunk','0 előtt negatív, 0 és 1 között pozitív, 1 után negatív a derivált. Így 0-ban lokális minimum van.'),
 S('Szélsőértéket adunk meg','f(0)=0. Mivel a tört nemnegatív, ez egyben abszolút minimum is. Maximum nincs.',String.raw`P_{\min}=(0,0)`)
],String.raw`\text{Csökken: }(-\infty,0),(1,\infty);\quad\text{nő: }(0,1);\quad\min f=0\text{ az }x=0\text{ helyen}`,{sign:{cuts:['−∞','0','1','∞'],signs:['−','+','−'],beh:['csökken','nő','csökken'],label:'f′'}});
Q('C5','Merőleges érintő gyökfüggvényhez','tangent',String.raw`f(x)=\sqrt{1-x},\qquad8x-2y=3`,[
 S('Megkeressük a kívánt meredekséget','A megadott egyenes meredeksége 4. Merőleges érintőnél a meredekségek szorzata −1.',String.raw`y=4x-\frac32,\qquad m_{\text{érintő}}=-\frac14`),
 S('Deriválunk és egyenletet oldunk','Az 1−x belső függvény deriváltja −1. A derivált x<1-nél használható.',String.raw`f'=-\frac1{2\sqrt{1-x}},\qquad-\frac1{2\sqrt{1-x_0}}=-\frac14`),
 S('Meghatározzuk az érintési pontot','A rendezés után √(1−x₀)=2, ezért x₀=−3. Az eredeti függvény értéke 2.',String.raw`1-x_0=4\ \Longrightarrow\ x_0=-3,\qquad f(-3)=2`),
 S('Behelyettesítünk az érintőképletbe','Az x−x₀ itt x+3.',String.raw`y=-\frac14(x+3)+2`)
],String.raw`y=-\frac14x+\frac54`);
Q('C6a','Gyökös tag és reciprok integrálja','integral',String.raw`\int x\left(\frac4{x^2}-\frac{\sqrt[4]x}{3}\right)dx`,[
 S('Felbontjuk a szorzatot','A negyedik gyök miatt x≥0, a nevező miatt x≠0, tehát x>0.',String.raw`x\left(4x^{-2}-\frac13x^{1/4}\right)=4x^{-1}-\frac13x^{5/4}`),
 S('Tagonként integrálunk','A reciprok logaritmust ad. Az 5/4 kitevőből 9/4 lesz.',String.raw`4\ln x-\frac13\frac{x^{9/4}}{9/4}+C`),
 S('Egyszerűsítjük az együtthatót','(1/3)·(4/9)=4/27. x>0 miatt ln x-et írhatunk abszolútérték nélkül.')
],String.raw`4\ln x-\frac4{27}x^{9/4}+C,\quad x>0`);
Q('C6b','Koszinusz határozott integrálja','definite',String.raw`\int_0^{\pi/6}\cos\left(3x+\frac\pi6\right)dx`,[
 S('Primitív függvényt keresünk','A koszinusz integrálja szinusz. A belső függvény 3-as együtthatójával osztunk.',String.raw`F(x)=\frac13\sin\left(3x+\frac\pi6\right)`),
 S('Kiszámoljuk az argumentumokat','x=π/6-nál 2π/3, x=0-nál π/6 az argumentum.',String.raw`I=\frac13\left[\sin\frac{2\pi}3-\sin\frac\pi6\right]`),
 S('Pontos szögfüggvényértékeket írunk','sin(2π/3)=√3/2 és sin(π/6)=1/2.',String.raw`I=\frac13\left(\frac{\sqrt3}2-\frac12\right)`)
],String.raw`\frac{\sqrt3-1}{6}`);
Q('C7a','Kétszeri parciális integrálás','parts',String.raw`\int3^x\sin x\,dx`,[
 S('Elnevezzük az integrált','Itt 3ˣ áll, nem 3x. Kétszeri parciális integrálás után az eredeti integrál tér vissza.',String.raw`I=\int3^x\sin x\,dx,\qquad a=\ln3`),
 S('Először parciálisan integrálunk','Legyen u=3ˣ és v′=sin x. Ekkor u′=a·3ˣ és v=−cos x.',String.raw`I=-3^x\cos x+a\int3^x\cos x\,dx`),
 S('A maradék integrált is parciálisan kezeljük','Ismét az exponenciális tényezőt deriváljuk, hogy visszakapjuk I-t.',String.raw`J=\int3^x\cos x\,dx=3^x\sin x-aI`),
 S('Visszaírunk és rendezzük az egyenletet','I=−3ˣcos x+a(3ˣsin x−aI). Az a²I tagot a bal oldalra visszük.',String.raw`(1+a^2)I=3^x(a\sin x-\cos x)+C`),
 S('Osztunk és visszaírjuk a-t','Az integrálási konstans az osztás után is tetszőleges, ezért ismét C-vel jelölhető.')
],String.raw`\frac{3^x(\ln3\sin x-\cos x)}{1+(\ln3)^2}+C`);
Q('C7b','Exponenciális belső függvény','substitution',String.raw`\int e^x\sin(e^x)\,dx`,[
 S('Új változót vezetünk be','A szinusz argumentuma eˣ; ennek deriváltja a szorzat másik tényezője.',String.raw`t=e^x,\qquad dt=e^x dx`),
 S('Alapintegrált kapunk','A szinusz integrálja −cos.',String.raw`\int\sin t\,dt=-\cos t+C`),
 S('Visszahelyettesítünk','Ellenőrzés: −cos(eˣ) deriváltja sin(eˣ)·eˣ.',String.raw`-\cos(e^x)+C`)
],String.raw`-\cos(e^x)+C`);
Q('C8a','Parabola és egyenes közti terület','area',String.raw`f(x)=(x-1)^2-1,\qquad g(x)=\frac49-2x`,[
 S('Kifejtjük és egyenlővé tesszük a függvényeket','f=x²−2x. A −2x mindkét oldalon kiesik.',String.raw`x^2-2x=\frac49-2x\ \Longrightarrow\ x^2=\frac49\ \Longrightarrow\ x=\pm\frac23`),
 S('Vázlatot készítünk és meghatározzuk a sorrendet','0-ban f(0)=0 és g(0)=4/9, tehát az egyenes van felül. A két metszéspont koordinátája (−2/3,16/9) és (2/3,−8/9).'),
 S('A felső és alsó függvény különbségét integráljuk','A −2x tagok itt is kiesnek. A területet a beszínezett tartomány mutatja.',String.raw`T=\int_{-2/3}^{2/3}\left(\frac49-x^2\right)dx=\left[\frac49x-\frac{x^3}{3}\right]_{-2/3}^{2/3}`),
 S('Behelyettesítjük a határokat','A primitív függvény páratlan, ezért a felső határ értékének kétszeresét is vehetjük.',String.raw`T=2\left(\frac8{27}-\frac8{81}\right)=\frac{32}{81}`)
],String.raw`T=\frac{32}{81}\approx0.395062`,{graph:'C8a',instruction:'A vizsgán a két görbe és a közrezárt tartomány vázlatát is készítsd el!'});
Q('C8b','Egyszerű érintőformula','quadrature',String.raw`\int_1^3\frac2{x+4}dx\quad\text{közelítése egyszerű érintőformulával}`, [
 S('Felírjuk a középponti formulát','Az egyszerű érintőformula az intervallum közepén vett értékkel számol. A középpontban húzott érintő integrálja ugyanezt adja.',String.raw`E=(b-a)f\left(\frac{a+b}{2}\right)`),
 S('Kiszámoljuk a középpontot és a függvényértéket','A középpont 2, az intervallum hossza 2.',String.raw`m=\frac{1+3}{2}=2,\qquad f(2)=\frac2{2+4}=\frac13`),
 S('Behelyettesítünk','A formula nem a két végpont értékét használja; az a trapézformula lenne.',String.raw`I\approx(3-1)\frac13=\frac23`)
],String.raw`I\approx\frac23\approx0.666667`);
