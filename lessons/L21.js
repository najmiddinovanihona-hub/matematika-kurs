// 21-dars: Ratsional, irratsional va haqiqiy sonlar
export default {
  n: 21,
  title: "Ratsional, irratsional va haqiqiy sonlar",
  book: "M7, 51",
  goals: [
    "Bu darsdan keyin siz ratsional sonni ta'riflab, istalgan butun son, oddiy kasr, aralash son va chekli o'nli kasrni $\\frac{a}{b}$ ko'rinishida yoza olasiz.",
    "Bu darsdan keyin siz oddiy kasrni o'nli kasrga aylantirib, u chekli yoki davriy o'nli kasr bo'lishini oldindan (maxrajiga qarab) ayta olasiz.",
    "Bu darsdan keyin siz chekli va davriy o'nli kasrlarni oddiy kasrga aylantira olasiz.",
    "Bu darsdan keyin siz irratsional sonlarni ($\\sqrt{2}$, $\\pi$ kabi) taniysiz va sonni ratsional yoki irratsional deb asoslab ajrata olasiz.",
    "Bu darsdan keyin siz haqiqiy sonlarni sonlar o'qida tasvirlab, ularni taqqoslay va o'sish yoki kamayish tartibida yoza olasiz."
  ],
  theory: String.raw`
<h3>Sonlar oilasi asta-sekin kengayib borgan</h3>
<p>Odamlar dastlab faqat sanash uchun sonlardan foydalangan: 1, 2, 3, ... Bular <b>natural sonlar</b>. Keyin "hech narsa yo'q" degan ma'noni bildiruvchi <b>nol</b> paydo bo'ldi. Qarz, sovuq harorat, dengiz sathidan pastdagi chuqurlikni yozish uchun <b>manfiy sonlar</b> kerak bo'ldi — oldingi darslarda ular bilan ishladik. Natural sonlar, ularga qarama-qarshi sonlar va nol birgalikda <b>butun sonlar</b>ni tashkil etadi: $\ldots; -3; -2; -1; 0; 1; 2; 3; \ldots$</p>
<p>Ammo butun sonlar ham hamma narsani o'lchashga yetmaydi: nonni uchga bo'lsak, har bir bo'lak $\frac{1}{3}$ ga teng; 2,5 kg olma, $-0{,}4$ °C harorat — bular butun son emas. Shunday qilib <b>kasr sonlar</b> qo'shildi. Butun va kasr sonlar birgalikda <b>ratsional sonlar</b> deyiladi. Bugun biz yana bir qadam qo'yamiz: ratsional sonlar ham yetmay qoladigan holatlarni ko'ramiz va <b>irratsional</b> hamda <b>haqiqiy sonlar</b> bilan tanishamiz.</p>
<p>Har safar oila kengayganda eski sonlar yo'qolmaydi — ular yangi, kattaroq to'plamning ichida qoladi. Buni ichma-ich joylashgan doiralar bilan tasvirlash qulay.</p>
<figure class="fig"><svg viewBox="0 0 560 320" role="img" aria-label="Ichma-ich doiralar: natural sonlar butun sonlar ichida, butun sonlar ratsional sonlar ichida, ratsional sonlar haqiqiy sonlar ichida">
<rect x="10" y="10" width="540" height="300" rx="24" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="30" y="40" fill="currentColor" font-size="18" font-weight="700">Haqiqiy sonlar (R)</text>
<ellipse cx="230" cy="175" rx="200" ry="125" fill="none" stroke="var(--blue2)" stroke-width="3"/>
<text x="120" y="78" fill="currentColor" font-size="17" font-weight="700">Ratsional sonlar (Q)</text>
<ellipse cx="220" cy="195" rx="135" ry="85" fill="none" stroke="var(--red)" stroke-width="3"/>
<text x="150" y="135" fill="currentColor" font-size="16" font-weight="700">Butun sonlar (Z)</text>
<ellipse cx="220" cy="215" rx="70" ry="45" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="220" y="210" fill="currentColor" font-size="15" text-anchor="middle" font-weight="700">Natural (N)</text>
<text x="220" y="232" fill="currentColor" font-size="15" text-anchor="middle">1; 2; 3; ...</text>
<text x="105" y="200" fill="currentColor" font-size="15">0; −5</text>
<text x="300" y="165" fill="currentColor" font-size="15">−17</text>
<text x="60" y="160" fill="currentColor" font-size="15">½</text>
<text x="380" y="205" fill="currentColor" font-size="15">−0,4</text>
<text x="340" y="275" fill="currentColor" font-size="15">0,(3)</text>
<text x="460" y="120" fill="currentColor" font-size="16">√2</text>
<text x="470" y="200" fill="currentColor" font-size="16">π</text>
<text x="445" y="270" fill="currentColor" font-size="15">√5</text>
</svg><figcaption>Har bir to'plam keyingisining ichida: natural ⊂ butun ⊂ ratsional ⊂ haqiqiy. Doiradan tashqaridagi $\sqrt{2}$, $\pi$, $\sqrt{5}$ — irratsional sonlar.</figcaption></figure>

<h3>Ratsional son — ikki butun sonning nisbati</h3>
<div class="box def"><b>Ta'rif.</b> $\frac{a}{b}$ ko'rinishida yozish mumkin bo'lgan sonlar <b>ratsional sonlar</b> deyiladi, bu yerda $a$ va $b$ — butun sonlar va $b \ne 0$.</div>
<p>"Ratsional" so'zi lotincha <i>ratio</i> — "nisbat" so'zidan kelib chiqqan. Haqiqatan, har bir ratsional son ikki butun sonning nisbati (bo'linmasi). Qaysi sonlar ratsional ekanini ko'raylik:</p>
<table class="tbl">
<tr><th>Son turi</th><th>Misol</th><th>$\frac{a}{b}$ ko'rinishi</th></tr>
<tr><td>Nol</td><td>$0$</td><td>$0 = \frac{0}{7}$</td></tr>
<tr><td>Musbat butun son</td><td>$2$</td><td>$2 = \frac{2}{1}$</td></tr>
<tr><td>Manfiy butun son</td><td>$-3$</td><td>$-3 = \frac{-3}{1}$</td></tr>
<tr><td>Aralash son</td><td>$5\frac{2}{7}$</td><td>$5\frac{2}{7} = \frac{37}{7}$</td></tr>
<tr><td>Chekli o'nli kasr</td><td>$0{,}4$</td><td>$0{,}4 = \frac{4}{10} = \frac{2}{5}$</td></tr>
<tr><td>Chekli o'nli kasr</td><td>$7{,}75$</td><td>$7{,}75 = 7\frac{3}{4} = \frac{31}{4}$</td></tr>
<tr><td>Manfiy kasr</td><td>$-\frac{9}{4}$</td><td>$-\frac{9}{4} = \frac{-9}{4}$</td></tr>
</table>
<p>Demak, <b>har qanday butun son ratsional</b>: uni maxraji 1 bo'lgan kasr deb yozish mumkin. Har qanday oddiy kasr, aralash son va chekli o'nli kasr ham ratsional.</p>
<p>Bitta ratsional sonni cheksiz ko'p usulda yozish mumkin: $\frac{1}{2} = \frac{2}{4} = \frac{-3}{-6} = \frac{50}{100} = 0{,}5$. Bular bir xil son, faqat "kiyimi" har xil. Odatda <b>qisqarmas kasr</b> ko'rinishi tanlanadi.</p>
<div class="box ex"><b>1-misol.</b> $-2\frac{1}{7}$ va $1{,}25$ sonlari ratsional ekanini ko'rsating.
<ol class="steps">
<li>Aralash sonni noto'g'ri kasrga aylantiramiz: $2\frac{1}{7} = \frac{2 \cdot 7 + 1}{7} = \frac{15}{7}$, demak $-2\frac{1}{7} = \frac{-15}{7}$. Surat va maxraj butun, maxraj noldan farqli.</li>
<li>O'nli kasrni oddiy kasrga aylantiramiz: $1{,}25 = \frac{125}{100} = \frac{5}{4}$.</li>
</ol>
<p><b>Javob:</b> $-2\frac{1}{7} = \frac{-15}{7}$, $1{,}25 = \frac{5}{4}$ — ikkalasi ham ratsional.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ratsional sonlar oilasi: <b>natural sonlar</b> (1; 2; 3; ...), <b>nol</b>, <b>manfiy butun sonlar</b> va <b>kasrlar</b> (musbat va manfiy). Natural sonlar bilan nol birga "manfiy bo'lmagan butun sonlar" deyiladi.</div>

<h3>Ratsional sonni o'nli kasrga aylantirish: chekli yoki davriy</h3>
<p>Har qanday $\frac{a}{b}$ kasr — bu $a : b$ bo'lish natijasi. Shuning uchun suratni maxrajga burchak usulida bo'lib, kasrni o'nli kasr ko'rinishida yozish mumkin. Bunda ikki xil holat uchraydi.</p>
<div class="box ex"><b>2-misol.</b> $\frac{3}{8}$ ni o'nli kasrga aylantiring.
<ol class="steps">
<li>$3 : 8$: butun qismi 0, qoldiq 3. Nol qo'shamiz: $30 : 8 = 3$, qoldiq 6.</li>
<li>$60 : 8 = 7$, qoldiq 4. $40 : 8 = 5$, qoldiq 0 — bo'lish tugadi.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{8} = 0{,}375$ — raqamlari soni chekli. Bunday kasr <b>chekli o'nli kasr</b> deyiladi.</p></div>
<div class="box ex"><b>3-misol.</b> $\frac{1}{9}$ ni o'nli kasrga aylantiring.
<ol class="steps">
<li>$10 : 9 = 1$, qoldiq 1.</li>
<li>Yana $10 : 9 = 1$, qoldiq 1 ... Qoldiq har safar 1 ga teng bo'lib qolaveradi, shuning uchun bo'linmada 1 raqami cheksiz takrorlanadi.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{9} = 0{,}111\ldots = 0{,}(1)$.</p></div>
<div class="box def"><b>Ta'rif.</b> Verguldan keyin cheksiz ko'p raqamga ega bo'lib, bir raqam yoki raqamlar guruhi bir xil tartibda cheksiz takrorlanadigan o'nli kasr <b>davriy o'nli kasr</b> deyiladi. Takrorlanuvchi guruh <b>davr</b> deb ataladi va qavs ichiga olinadi.</div>
<p>Misollar: $\frac{53}{99} = 0{,}535353\ldots = 0{,}(53)$, $\frac{47}{999} = 0{,}047047\ldots = 0{,}(047)$, $\frac{1}{6} = 0{,}1666\ldots = 0{,}1(6)$, $\frac{9}{11} = 0{,}8181\ldots = 0{,}(81)$, $\frac{7}{22} = 0{,}31818\ldots = 0{,}3(18)$.</p>
<p>$0{,}(53)$ kabi kasrda davr verguldan keyin darhol boshlanadi — bu <b>sof davriy</b> kasr. $0{,}1(6)$ yoki $0{,}3(18)$ kabi kasrlarda davrdan oldin takrorlanmaydigan raqam bor — bu <b>aralash davriy</b> kasr.</p>
<figure class="fig"><svg viewBox="0 0 560 270" role="img" aria-label="1 ni 7 ga bo'lishda qoldiqlar aylanasi: 1, 3, 2, 6, 4, 5 va yana 1">
<circle cx="150" cy="135" r="95" fill="none" stroke="var(--line)" stroke-width="3"/>
<circle cx="150" cy="40" r="22" fill="var(--blue2)"/><text x="150" y="46" fill="#fff" font-size="18" text-anchor="middle" font-weight="700">1</text>
<circle cx="232" cy="88" r="22" fill="var(--soft)" stroke="currentColor"/><text x="232" y="94" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">3</text>
<circle cx="232" cy="182" r="22" fill="var(--soft)" stroke="currentColor"/><text x="232" y="188" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">2</text>
<circle cx="150" cy="230" r="22" fill="var(--soft)" stroke="currentColor"/><text x="150" y="236" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">6</text>
<circle cx="68" cy="182" r="22" fill="var(--soft)" stroke="currentColor"/><text x="68" y="188" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">4</text>
<circle cx="68" cy="88" r="22" fill="var(--soft)" stroke="currentColor"/><text x="68" y="94" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">5</text>
<text x="150" y="130" fill="currentColor" font-size="16" text-anchor="middle">qoldiqlar</text>
<text x="150" y="152" fill="currentColor" font-size="16" text-anchor="middle">aylanasi</text>
<text x="290" y="70" fill="currentColor" font-size="17">10 : 7 = 1, qoldiq 3</text>
<text x="290" y="98" fill="currentColor" font-size="17">30 : 7 = 4, qoldiq 2</text>
<text x="290" y="126" fill="currentColor" font-size="17">20 : 7 = 2, qoldiq 6</text>
<text x="290" y="154" fill="currentColor" font-size="17">60 : 7 = 8, qoldiq 4</text>
<text x="290" y="182" fill="currentColor" font-size="17">40 : 7 = 5, qoldiq 5</text>
<text x="290" y="210" fill="currentColor" font-size="17">50 : 7 = 7, qoldiq 1 ↺</text>
<text x="290" y="245" fill="var(--red)" font-size="18" font-weight="700">1/7 = 0,(142857)</text>
</svg><figcaption>7 ga bo'lishda qoldiq faqat 1, 2, 3, 4, 5, 6 bo'lishi mumkin. Ko'pi bilan 6 qadamdan keyin qoldiq takrorlanadi — va raqamlar ham takrorlana boshlaydi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Har qanday ratsional son o'nli kasr ko'rinishida yozilganda yo <b>chekli</b>, yo <b>davriy</b> o'nli kasr hosil bo'ladi. Sababi: $b$ ga bo'lishda qoldiqlar faqat $0, 1, \ldots, b-1$ bo'lishi mumkin. Qoldiq 0 bo'lsa — bo'lish tugaydi (chekli kasr), aks holda ko'pi bilan $b-1$ qadamdan so'ng qaysidir qoldiq takrorlanadi va undan keyingi raqamlar ham aynan takrorlanadi (davriy kasr).</div>

<h3>Qaysi kasr chekli bo'ladi? Javob maxrajda yashiringan</h3>
<p>Bo'lishni bajarmasdan turib ham javobni oldindan bilish mumkin. Chekli o'nli kasrning maxraji 10, 100, 1000, ... bo'ladi, ular esa faqat 2 va 5 tub ko'paytuvchilardan tuzilgan: $1000 = 2^3 \cdot 5^3$.</p>
<div class="box rule"><b>Qoida.</b> Qisqarmas kasrning maxrajini tub ko'paytuvchilarga ajrating. Agar maxrajda <b>faqat 2 va 5</b> bo'lsa — kasr <b>chekli</b> o'nli kasrga aylanadi. Agar maxrajda 2 va 5 dan boshqa tub ko'paytuvchi (3, 7, 11, ...) bo'lsa — kasr <b>davriy</b> bo'ladi.</div>
<table class="tbl">
<tr><th>Kasr</th><th>Maxraj</th><th>Natija</th></tr>
<tr><td>$\frac{9}{16}$</td><td>$16 = 2^4$</td><td>chekli: $0{,}5625$</td></tr>
<tr><td>$\frac{17}{20}$</td><td>$20 = 2^2 \cdot 5$</td><td>chekli: $0{,}85$</td></tr>
<tr><td>$\frac{1}{6}$</td><td>$6 = 2 \cdot 3$</td><td>davriy: $0{,}1(6)$</td></tr>
<tr><td>$\frac{9}{11}$</td><td>$11$</td><td>davriy: $0{,}(81)$</td></tr>
<tr><td>$\frac{7}{22}$</td><td>$22 = 2 \cdot 11$</td><td>davriy: $0{,}3(18)$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Avval kasrni <b>qisqartirish</b> kerak! Masalan, $\frac{3}{12}$ ning maxrajida 3 bor, lekin $\frac{3}{12} = \frac{1}{4} = 0{,}25$ — chekli. Qoidani faqat qisqarmas kasrga qo'llang.</div>
<div class="box fact"><b>Hayotda.</b> Kalkulyator ekrani faqat 8–12 ta raqam sig'diradi. $1 : 9$ ni hisoblasangiz, ekranda 0,1111111111 ko'rinadi — lekin bu taqribiy qiymat. Davriy kasrning barcha raqamlarini hech bir ekran ko'rsata olmaydi, shuning uchun qavsli yozuv $0{,}(1)$ juda qulay.</div>

<h3>O'nli kasrdan oddiy kasrga qaytish</h3>
<p><b>Chekli o'nli kasr</b>ni oddiy kasrga aylantirish oson: verguldan keyin nechta raqam bo'lsa, maxrajga 1 va shuncha nol yozamiz, keyin qisqartiramiz.</p>
<div class="box ex"><b>4-misol.</b> $0{,}32$; $3{,}45$ va $-8{,}25$ ni qisqarmas oddiy kasr ko'rinishida yozing.
<ol class="steps">
<li>$0{,}32 = \frac{32}{100} = \frac{8}{25}$ (4 ga qisqartirdik).</li>
<li>$3{,}45 = \frac{345}{100} = \frac{69}{20} = 3\frac{9}{20}$ (5 ga qisqartirdik).</li>
<li>$-8{,}25 = -\frac{825}{100} = -\frac{33}{4} = -8\frac{1}{4}$ (25 ga qisqartirdik).</li>
</ol>
<p><b>Javob:</b> $\frac{8}{25}$; $\frac{69}{20}$; $-\frac{33}{4}$.</p></div>
<p><b>Davriy o'nli kasr</b>ni ham oddiy kasrga aylantirish mumkin — demak, u ham ratsional son. Buning uchun "siljitib ayirish" usulidan foydalanamiz: sonni 10, 100, ... ga ko'paytirib, davr ostidagi "dum"ni ayirish orqali yo'qotamiz.</p>
<div class="box ex"><b>5-misol.</b> $0{,}(7)$ ni oddiy kasrga aylantiring.
<ol class="steps">
<li>$x = 0{,}777\ldots$ deb belgilaymiz. Davrda 1 ta raqam, shuning uchun 10 ga ko'paytiramiz: $10x = 7{,}777\ldots$</li>
<li>Ayiramiz: $10x - x = 7{,}777\ldots - 0{,}777\ldots = 7$, ya'ni $9x = 7$.</li>
<li>$x = \frac{7}{9}$.</li>
</ol>
<p><b>Javob:</b> $0{,}(7) = \frac{7}{9}$.</p></div>
<div class="box ex"><b>6-misol.</b> $0{,}(36)$ va $0{,}1(6)$ ni oddiy kasrga aylantiring.
<ol class="steps">
<li>$x = 0{,}3636\ldots$; davrda 2 ta raqam, 100 ga ko'paytiramiz: $100x = 36{,}3636\ldots$; $99x = 36$; $x = \frac{36}{99} = \frac{4}{11}$.</li>
<li>$y = 0{,}1666\ldots$; $10y = 1{,}666\ldots$ va $100y = 16{,}666\ldots$</li>
<li>$100y - 10y = 16 - 1 = 15$, ya'ni $90y = 15$; $y = \frac{15}{90} = \frac{1}{6}$.</li>
</ol>
<p><b>Javob:</b> $0{,}(36) = \frac{4}{11}$, $0{,}1(6) = \frac{1}{6}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Sof davriy kasr uchun qisqa yo'l: suratga davrni, maxrajga davrdagi raqamlar soniga teng 9 larni yozing: $0{,}(7) = \frac{7}{9}$, $0{,}(53) = \frac{53}{99}$, $0{,}(047) = \frac{47}{999}$.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> $0{,}(9) = 0{,}999\ldots$ nimaga teng? Qisqa yo'l bo'yicha $\frac{9}{9} = 1$. Haqiqatan, $\frac{1}{3} = 0{,}(3)$; ikkala tomonni 3 ga ko'paytirsak, $1 = 0{,}(9)$. Bu "1 ga juda yaqin son" emas — aynan 1 ning boshqacha yozuvi.</div>

<h3>Irratsional sonlar — kasr bilan yozib bo'lmaydigan sonlar</h3>
<p>Tomoni 1 ga teng kvadratni olaylik. Uning diagonali ustiga yangi kvadrat qursak, uning yuzi aynan 2 ga teng bo'ladi (bu kvadrat dastlabki kvadratning 4 ta yarmidan iborat). Demak, diagonal uzunligi $d$ uchun $d^2 = 2$, ya'ni $d = \sqrt{2}$. Bu qanday son?</p>
<p>$1^2 = 1 &lt; 2$ va $2^2 = 4 &gt; 2$, demak $1 &lt; \sqrt{2} &lt; 2$. Aniqlashtiramiz: $1{,}4^2 = 1{,}96$, $1{,}5^2 = 2{,}25$, demak $1{,}4 &lt; \sqrt{2} &lt; 1{,}5$. Yana: $1{,}41^2 = 1{,}9881$, $1{,}42^2 = 2{,}0164$, demak $1{,}41 &lt; \sqrt{2} &lt; 1{,}42$. Bu jarayonni cheksiz davom ettirish mumkin:</p>
<p>$$\sqrt{2} = 1{,}41421356237\ldots$$</p>
<p>Raqamlar hech qachon tugamaydi va hech qachon davriy takrorlanmaydi. Matematiklar buni qat'iy isbotlagan: $\sqrt{2}$ ni $\frac{a}{b}$ ko'rinishida yozib bo'lmaydi.</p>
<div class="box def"><b>Ta'rif.</b> $\frac{a}{b}$ ko'rinishida ($a$, $b$ — butun sonlar, $b \ne 0$) yozib bo'lmaydigan sonlar <b>irratsional sonlar</b> deyiladi. Irratsional son o'nli kasr ko'rinishida <b>cheksiz va davriy bo'lmagan</b> kasr bo'ladi.</div>
<p>"Ir-" qo'shimchasi lotin tilida inkorni bildiradi: <i>irratsional</i> — "nisbat bilan ifodalanmaydigan". Irratsional sonlarga misollar:</p>
<ul>
<li>$\sqrt{2} = 1{,}4142\ldots$, $\sqrt{3} = 1{,}7320\ldots$, $\sqrt{5} = 2{,}2360\ldots$ — to'liq kvadrat bo'lmagan natural sonning kvadrat ildizi irratsional;</li>
<li>$\pi = 3{,}14159265\ldots$ — aylana uzunligining diametriga nisbati;</li>
<li>$0{,}101001000100001\ldots$ — har safar birlar orasidagi nollar soni bittaga ortib boradi, shuning uchun takrorlanuvchi davr yo'q;</li>
<li>$\pi + 1$, $-\pi$, $\sqrt{2} + 3$ — irratsional songa ratsional sonni qo'shsak yoki ishorasini o'zgartirsak, yana irratsional son hosil bo'ladi.</li>
</ul>
<div class="box rule"><b>Qoida.</b> $\sqrt{n}$ ($n$ — natural son): agar $n$ to'liq kvadrat bo'lsa (1, 4, 9, 16, 25, ...), $\sqrt{n}$ — natural son, ya'ni ratsional; aks holda $\sqrt{n}$ — irratsional. Kub ildiz uchun ham shunday: $\sqrt[3]{-216} = -6$ — ratsional, $\sqrt[3]{10}$ — irratsional.</div>
<div class="box ex"><b>7-misol.</b> Sonlarni ratsional yoki irratsional ekanini aniqlang: $-\frac{8}{3}$; $\sqrt[3]{-3375}$; $\pi + 1$; $\frac{0{,}(034)}{2}$.
<ol class="steps">
<li>$-\frac{8}{3}$ — ikki butun sonning nisbati: <b>ratsional</b>.</li>
<li>$15^3 = 3375$, demak $\sqrt[3]{-3375} = -15$ — butun son: <b>ratsional</b>.</li>
<li>$\pi + 1 = 4{,}14159\ldots$ — cheksiz, davriy bo'lmagan: <b>irratsional</b>.</li>
<li>$0{,}(034) = \frac{34}{999}$ — davriy kasr, ya'ni ratsional; uni 2 ga bo'lsak, $\frac{17}{999}$ — yana <b>ratsional</b>.</li>
</ol>
<p><b>Javob:</b> faqat $\pi + 1$ irratsional, qolgan uchtasi ratsional.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$\pi = 3{,}14$" yoki "$\pi = \frac{22}{7}$" deb o'ylash. $3{,}14$ va $\frac{22}{7} = 3{,}(142857)$ — ratsional sonlar, ular $\pi$ ning faqat <b>taqribiy</b> qiymatlari: $\pi \approx 3{,}14$, $\pi \approx \frac{22}{7}$. Xuddi shunday, $3{,}1415926$ (chekli kasr!) ratsional, $\pi$ esa irratsional.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Raqamlari ko'p bo'lsa — irratsional". Yo'q! $0{,}31818$ — chekli kasr (5 ta raqam), demak ratsional va davriy ham emas. $0{,}3(18) = 0{,}31818\ldots$ esa davriy, u ham ratsional. Irratsional sonning belgisi — cheksizlik <b>va</b> davr yo'qligi.</div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon matematigi Pifagor maktabi vakillari (miloddan avvalgi V asr) "har qanday ikki kesmaning nisbati butun sonlar nisbatiga teng" deb ishonishgan. Kvadrat diagonali va tomoni nisbati $\sqrt{2}$ butun sonlar nisbati bo'lmasligi kashf etilganda, bu katta hayrat uyg'otgan. Rivoyatga ko'ra, bu sirni oshkor qilgan Gippas ismli shogird jazoga uchragan. Yevklidning "Negizlar" asarining X kitobi butunlay shunday "o'lchovdosh bo'lmagan" kattaliklarga bag'ishlangan. $\pi$ ning irratsionalligini esa 1761-yilda nemis matematigi Iogann Lambert isbotlagan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Nega $\sqrt{2}$ kasr bo'la olmaydi? Faraz qilaylik, $\sqrt{2} = \frac{a}{b}$ — qisqarmas kasr. U holda $a^2 = 2b^2$, demak $a^2$ juft, shuning uchun $a$ ham juft: $a = 2k$. Unda $4k^2 = 2b^2$, ya'ni $b^2 = 2k^2$ — demak $b$ ham juft. Ammo $a$ va $b$ ikkalasi juft bo'lsa, kasr 2 ga qisqaradi — qisqarmas deb olganimizga zid! Demak, faraz noto'g'ri.</div>

<h3>Haqiqiy sonlar — sonlar o'qining barcha nuqtalari</h3>
<div class="box def"><b>Ta'rif.</b> Ratsional va irratsional sonlar birgalikda <b>haqiqiy sonlar</b>ni tashkil etadi.</div>
<p>Haqiqiy sonlar to'plami bir-biri bilan kesishmaydigan ikki qismdan iborat: har bir haqiqiy son yo ratsional, yo irratsional — bir vaqtda ikkalasi ham bo'la olmaydi.</p>
<table class="tbl">
<tr><th></th><th>Ratsional sonlar</th><th>Irratsional sonlar</th></tr>
<tr><td>Ko'rinishi</td><td>$\frac{a}{b}$, $a, b$ — butun, $b \ne 0$</td><td>$\frac{a}{b}$ ko'rinishida yozib bo'lmaydi</td></tr>
<tr><td>O'nli yozuvi</td><td>chekli yoki davriy</td><td>cheksiz, davriy emas</td></tr>
<tr><td>Misollar</td><td>$-2{,}4$; $-\frac{1}{2}$; $-1\frac{3}{8}$; $\frac{5}{11}$; $2\frac{2}{5}$; $0{,}(3)$</td><td>$\sqrt{2}$; $\pi$; $-\sqrt{7}$; $0{,}1010010001\ldots$</td></tr>
</table>
<p>Har qanday haqiqiy son sonlar o'qida bitta nuqta bilan belgilanadi va aksincha, sonlar o'qining har bir nuqtasi bitta haqiqiy sonni ifodalaydi. Ratsional sonlar o'qni "zich" to'ldiradi — ixtiyoriy ikki ratsional son orasida yana ratsional son bor. Lekin ular orasida "teshiklar" qoladi — o'sha teshiklarni irratsional sonlar to'ldiradi.</p>
<p>$\sqrt{2}$ ni sonlar o'qida aniq belgilash mumkin: 0 dan 1 gacha bo'lgan kesma ustiga tomoni 1 ga teng kvadrat quramiz, uning diagonalini sirkul bilan o'qqa "yotqizamiz".</p>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="Birlik kvadrat diagonali sirkul bilan sonlar o'qiga ko'chirilib, ildiz ikki nuqtasi topiladi">
<line x1="20" y1="180" x2="540" y2="180" stroke="currentColor" stroke-width="2"/>
<polygon points="540,180 528,174 528,186" fill="currentColor"/>
<line x1="80" y1="172" x2="80" y2="188" stroke="currentColor" stroke-width="2"/><text x="80" y="210" fill="currentColor" font-size="17" text-anchor="middle">−1</text>
<line x1="200" y1="172" x2="200" y2="188" stroke="currentColor" stroke-width="2"/><text x="200" y="210" fill="currentColor" font-size="17" text-anchor="middle">0</text>
<line x1="320" y1="172" x2="320" y2="188" stroke="currentColor" stroke-width="2"/><text x="320" y="210" fill="currentColor" font-size="17" text-anchor="middle">1</text>
<line x1="440" y1="172" x2="440" y2="188" stroke="currentColor" stroke-width="2"/><text x="440" y="210" fill="currentColor" font-size="17" text-anchor="middle">2</text>
<rect x="200" y="60" width="120" height="120" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/>
<line x1="200" y1="180" x2="320" y2="60" stroke="var(--red)" stroke-width="3"/>
<path d="M320 60 A169.7 169.7 0 0 1 369.7 180" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="369.7" cy="180" r="6" fill="var(--red)"/>
<text x="372" y="160" fill="var(--red)" font-size="18" font-weight="700">√2</text>
<text x="250" y="110" fill="currentColor" font-size="16">d = √2</text>
<text x="260" y="196" fill="currentColor" font-size="14" text-anchor="middle">1</text>
</svg><figcaption>Birlik kvadrat diagonali uzunligi $\sqrt{2}$. Markazi 0 da bo'lgan aylana yoyi diagonalni o'qqa ko'chiradi: nuqta 1 va 2 orasida, taxminan 1,41 da.</figcaption></figure>
<p>$\pi$ ni ham "o'lchab" topish mumkin: diametri 1 ga teng g'ildirakni sonlar o'qi bo'ylab 0 nuqtadan bir marta to'liq aylantirsak, u aynan $\pi \approx 3{,}14$ nuqtada to'xtaydi.</p>

<h3>Haqiqiy sonlarni taqqoslash va tartiblash</h3>
<p>Haqiqiy sonlarni taqqoslash uchun ularni <b>o'nli kasr</b> ko'rinishida yozib, xonama-xona solishtirish qulay. Sonlar o'qida kattaroq son o'ngroqda joylashadi. Manfiy sonlarda moduli katta son kichikroq bo'ladi.</p>
<div class="box ex"><b>8-misol.</b> $\frac{23}{70}$; $0{,}(302)$; $0{,}3(02)$; $0{,}30(2)$; $\frac{1}{3}$ sonlarini o'sish tartibida yozing.
<ol class="steps">
<li>Har birini o'nli kasr ko'rinishida yozamiz (6–7 ta raqamgacha): $\frac{23}{70} = 0{,}328571\ldots$; $0{,}(302) = 0{,}302302\ldots$; $0{,}3(02) = 0{,}302020\ldots$; $0{,}30(2) = 0{,}302222\ldots$; $\frac{1}{3} = 0{,}333333\ldots$</li>
<li>O'ndan birlar xonasida hammasida 3. Yuzdan birlarda: uchtasida 0, $\frac{23}{70}$ da 2, $\frac{1}{3}$ da 3. Demak, eng kattalari $\frac{1}{3}$, undan keyin $\frac{23}{70}$.</li>
<li>Qolgan uchtasida $0{,}302$ bir xil. To'rtinchi raqam: $0{,}3020\ldots$, $0{,}3022\ldots$, $0{,}3023\ldots$</li>
</ol>
<p><b>Javob:</b> $0{,}3(02) &lt; 0{,}30(2) &lt; 0{,}(302) &lt; \frac{23}{70} &lt; \frac{1}{3}$.</p></div>
<div class="box ex"><b>9-misol.</b> $-\sqrt[3]{1331}$; $-5{,}2(34)$; $-\pi$ sonlarini aniqlang va kamayish tartibida yozing.
<ol class="steps">
<li>$11^3 = 1331$, demak $-\sqrt[3]{1331} = -11$ — manfiy butun son, <b>ratsional</b>.</li>
<li>$-5{,}2(34) = -5{,}23434\ldots$ — davriy kasr, <b>ratsional</b>.</li>
<li>$-\pi = -3{,}14159\ldots$ — <b>irratsional</b>.</li>
<li>Sonlar o'qida $-\pi$ eng o'ngda (nolga eng yaqin), keyin $-5{,}2(34)$, eng chapda $-11$.</li>
</ol>
<p><b>Javob:</b> $-\pi &gt; -5{,}2(34) &gt; -\sqrt[3]{1331}$.</p></div>
<div class="box ex"><b>10-misol.</b> $\sqrt{20}$ qaysi ikki ketma-ket butun son orasida joylashgan? Uni o'ndan birgacha yaxlitlang.
<ol class="steps">
<li>$4^2 = 16 &lt; 20 &lt; 25 = 5^2$, demak $4 &lt; \sqrt{20} &lt; 5$.</li>
<li>$4{,}4^2 = 19{,}36$; $4{,}5^2 = 20{,}25$, demak $4{,}4 &lt; \sqrt{20} &lt; 4{,}5$.</li>
<li>Qaysi biriga yaqinroq? $4{,}45^2 = 19{,}8025 &lt; 20$, demak $\sqrt{20} &gt; 4{,}45$ va yaxlitlaganda 4,5 chiqadi ($\sqrt{20} = 4{,}472\ldots$).</li>
</ol>
<p><b>Javob:</b> $4 &lt; \sqrt{20} &lt; 5$; $\sqrt{20} \approx 4{,}5$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ildizli sonni taqqoslashda ikkala sonni kvadratga oshirish ham qulay (agar ikkalasi musbat bo'lsa): $\sqrt{10}$ va $3{,}2$ ni solishtirish uchun $10$ va $3{,}2^2 = 10{,}24$ ni solishtiramiz: $10 &lt; 10{,}24$, demak $\sqrt{10} &lt; 3{,}2$.</div>

<h3>Ko'p uchraydigan xatolar va tekshiruv savollari</h3>
<ul>
<li><b>"Har qanday ildiz irratsional"</b> — noto'g'ri: $\sqrt{49} = 7$, $\sqrt[3]{-216} = -6$ ratsional.</li>
<li><b>"Kasr = ratsional emas, butun son = ratsional emas"</b> — noto'g'ri: butun sonlar ham, kasrlar ham ratsional.</li>
<li><b>"$0{,}(3)$ — irratsional, chunki cheksiz"</b> — noto'g'ri: davriy kasr ratsional, $0{,}(3) = \frac{1}{3}$.</li>
<li><b>"$0{,}(3) = 0{,}33$"</b> — noto'g'ri: $0{,}333\ldots &gt; 0{,}33$, farqi $\frac{1}{300}$.</li>
<li><b>Davrni noto'g'ri qavsga olish:</b> $\frac{1}{6} = 0{,}1666\ldots = 0{,}1(6)$, $0{,}(16)$ emas!</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Sonni aniqlash algoritmi: 1) ildiz bo'lsa, uni hisoblab ko'ring (to'liq kvadrat/kubmi?); 2) kasr bo'lsa — ratsional; 3) o'nli kasr chekli yoki davriy bo'lsa — ratsional; 4) cheksiz va davrsiz bo'lsa (masalan $\pi$, $\sqrt{2}$, ular qatnashgan yig'indi) — irratsional.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Ratsional son</b> — $\frac{a}{b}$ ko'rinishidagi son ($a$, $b$ butun, $b \ne 0$). Butun sonlar, oddiy kasrlar, aralash sonlar, chekli va davriy o'nli kasrlar — ratsional.</li>
<li>Ratsional son o'nli kasrda <b>chekli</b> yoki <b>davriy</b> bo'ladi. Qisqarmas kasr maxrajida faqat 2 va 5 bo'lsa — chekli, aks holda davriy.</li>
<li>Davr qavsga olinadi: $\frac{1}{9} = 0{,}(1)$, $\frac{1}{6} = 0{,}1(6)$. Sof davriy kasr: $0{,}(53) = \frac{53}{99}$.</li>
<li><b>Irratsional son</b> — $\frac{a}{b}$ ko'rinishida yozib bo'lmaydigan son; o'nli yozuvi cheksiz va davriy emas: $\sqrt{2}$, $\sqrt{3}$, $\pi$.</li>
<li><b>Haqiqiy sonlar</b> = ratsional + irratsional sonlar. Ular sonlar o'qining barcha nuqtalarini to'ldiradi: natural ⊂ butun ⊂ ratsional ⊂ haqiqiy.</li>
<li>Haqiqiy sonlarni taqqoslash uchun ularni o'nli kasrga aylantirib, xonama-xona solishtiramiz yoki sonlar o'qida joylashtiramiz.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$\frac{3}{8}$ va $\frac{1}{9}$ ni o'nli kasr ko'rinishida yozing. Qaysi biri chekli, qaysi biri davriy?`,
      steps: String.raw`<ol class="steps"><li>$3 : 8$: $30 : 8 = 3$ (qoldiq 6), $60 : 8 = 7$ (qoldiq 4), $40 : 8 = 5$ (qoldiq 0). $\frac{3}{8} = 0{,}375$ — chekli.</li><li>$1 : 9$: har qadamda $10 : 9 = 1$, qoldiq 1 — cheksiz takrorlanadi. $\frac{1}{9} = 0{,}(1)$ — davriy.</li></ol><p>Maxrajga qarab ham bilish mumkin: $8 = 2^3$ (faqat 2), $9 = 3^2$ (3 bor).</p>`,
      a: String.raw`$0{,}375$ — chekli; $0{,}(1)$ — davriy`
    },
    {
      q: String.raw`$\frac{53}{99}$ va $\frac{47}{999}$ ni davriy o'nli kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>$53 : 99 = 0{,}5353\ldots$ — "53" takrorlanadi: $0{,}(53)$.</li><li>$47 : 999 = 0{,}047047\ldots$ — "047" takrorlanadi: $0{,}(047)$.</li></ol><p>Diqqat: davr "047", nolni ham qavsga olamiz.</p>`,
      a: String.raw`$0{,}(53)$; $0{,}(047)$`
    },
    {
      q: String.raw`$\frac{9}{16}$, $\frac{1}{6}$, $\frac{9}{11}$, $\frac{7}{22}$ ni o'nli kasrga aylantiring va chekli yoki davriy ekanini aniqlang.`,
      steps: String.raw`<ol class="steps"><li>$\frac{9}{16}$: $16 = 2^4$, chekli: $9 : 16 = 0{,}5625$.</li><li>$\frac{1}{6}$: $6 = 2 \cdot 3$, davriy: $0{,}1666\ldots = 0{,}1(6)$.</li><li>$\frac{9}{11}$: davriy: $0{,}8181\ldots = 0{,}(81)$.</li><li>$\frac{7}{22}$: $22 = 2 \cdot 11$, davriy: $0{,}31818\ldots = 0{,}3(18)$.</li></ol>`,
      a: String.raw`$0{,}5625$ (chekli); $0{,}1(6)$, $0{,}(81)$, $0{,}3(18)$ (davriy)`
    },
    {
      q: String.raw`$0{,}32$; $3{,}45$; $-8{,}25$ o'nli kasrlarni qisqarmas oddiy kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>$0{,}32 = \frac{32}{100} = \frac{8}{25}$.</li><li>$3{,}45 = \frac{345}{100} = \frac{69}{20} = 3\frac{9}{20}$.</li><li>$-8{,}25 = -\frac{825}{100} = -\frac{33}{4} = -8\frac{1}{4}$.</li></ol>`,
      a: String.raw`$\frac{8}{25}$; $\frac{69}{20}$; $-\frac{33}{4}$`
    },
    {
      q: String.raw`$0{,}(4)$ va $0{,}(27)$ ni qisqarmas oddiy kasrga aylantiring.`,
      steps: String.raw`<ol class="steps"><li>$x = 0{,}444\ldots$, $10x = 4{,}444\ldots$, $9x = 4$, $x = \frac{4}{9}$.</li><li>$y = 0{,}2727\ldots$, $100y = 27{,}2727\ldots$, $99y = 27$, $y = \frac{27}{99} = \frac{3}{11}$.</li></ol><p>Tekshiruv: $3 : 11 = 0{,}2727\ldots$ ✓.</p>`,
      a: String.raw`$\frac{4}{9}$; $\frac{3}{11}$`
    },
    {
      q: String.raw`Sonlarni ratsional yoki irratsional ekanini aniqlang: $\sqrt{9} - \frac{2}{3}$; $0{,}6666\ldots$; $9{,}(32)$; $\pi - 3$; $3{,}1415926$; $\sqrt[3]{-216}$.`,
      steps: String.raw`<ol class="steps"><li>$\sqrt{9} - \frac{2}{3} = 3 - \frac{2}{3} = \frac{7}{3}$ — ratsional.</li><li>$0{,}6666\ldots = 0{,}(6) = \frac{2}{3}$ — ratsional.</li><li>$9{,}(32)$ — davriy kasr, ratsional.</li><li>$\pi - 3 = 0{,}14159\ldots$ — irratsional.</li><li>$3{,}1415926$ — chekli kasr, ratsional ($\pi$ ga o'xshasa ham!).</li><li>$\sqrt[3]{-216} = -6$ — ratsional.</li></ol>`,
      a: String.raw`Faqat $\pi - 3$ irratsional, qolganlari ratsional`
    },
    {
      q: String.raw`$-\sqrt[3]{1331}$; $-5{,}2(34)$; $-\pi$ sonlarini ratsional yoki irratsional ekanini aniqlang va kamayish tartibida yozing.`,
      steps: String.raw`<ol class="steps"><li>$11^3 = 1331$, demak $-\sqrt[3]{1331} = -11$ — ratsional.</li><li>$-5{,}2(34) = -5{,}23434\ldots$ — davriy, ratsional.</li><li>$-\pi = -3{,}14159\ldots$ — irratsional.</li><li>Manfiy sonlarda moduli kichigi kattaroq: $3{,}14 &lt; 5{,}23 &lt; 11$.</li></ol>`,
      a: String.raw`$-\pi &gt; -5{,}2(34) &gt; -11$`
    },
    {
      q: String.raw`O'sish tartibida yozing: $\frac{23}{70}$; $0{,}(302)$; $0{,}3(02)$; $0{,}30(2)$; $\frac{1}{3}$.`,
      steps: String.raw`<ol class="steps"><li>O'nli yozuvlar: $0{,}328571\ldots$; $0{,}302302\ldots$; $0{,}302020\ldots$; $0{,}302222\ldots$; $0{,}333333\ldots$</li><li>Birinchi uch raqam $0{,}30$ bo'lganlar eng kichik; ularni 4-raqam bo'yicha solishtiramiz: 0, 2, 3.</li><li>Keyin $0{,}3285\ldots$, eng oxirida $0{,}3333\ldots$</li></ol>`,
      a: String.raw`$0{,}3(02) &lt; 0{,}30(2) &lt; 0{,}(302) &lt; \frac{23}{70} &lt; \frac{1}{3}$`
    },
    {
      q: String.raw`$\sqrt{20}$ qaysi ikki ketma-ket butun son orasida? Uni o'ndan birgacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>$16 &lt; 20 &lt; 25$, demak $4 &lt; \sqrt{20} &lt; 5$.</li><li>$4{,}4^2 = 19{,}36$, $4{,}5^2 = 20{,}25$: $4{,}4 &lt; \sqrt{20} &lt; 4{,}5$.</li><li>$4{,}45^2 = 19{,}8025 &lt; 20$, demak $\sqrt{20} &gt; 4{,}45$ va yaxlitlanganda 4,5.</li></ol>`,
      a: String.raw`4 va 5 orasida; $\sqrt{20} \approx 4{,}5$`
    },
    {
      q: String.raw`Faqat "0" va "1" raqamlaridan foydalanib, o'nli kasr ko'rinishidagi irratsional son tuza olasizmi? Faqat "1" raqamidan-chi?`,
      steps: String.raw`<ol class="steps"><li>Ha: $0{,}101001000100001\ldots$ — birlar orasidagi nollar soni har safar bittaga ortadi (1, 2, 3, 4, ...). Takrorlanuvchi davr yo'q, kasr cheksiz — irratsional.</li><li>Faqat "1" dan esa yo'q: $0{,}1$; $0{,}11$; ... — chekli kasrlar, $0{,}111\ldots = 0{,}(1)$ — davriy. Hammasi ratsional.</li></ol>`,
      a: String.raw`0 va 1 dan — ha (masalan $0{,}1010010001\ldots$); faqat 1 dan — yo'q`
    }
  ],
  homework: [
    { q: String.raw`$\frac{3}{4}$ ni o'nli kasr ko'rinishida yozing.`, a: ["0,75"] },
    { q: String.raw`$-1\frac{2}{5}$ ni o'nli kasr ko'rinishida yozing.`, a: ["-1,4"] },
    { q: String.raw`$-\frac{17}{20}$ ni o'nli kasr ko'rinishida yozing.`, a: ["-0,85"] },
    { q: String.raw`$\frac{2}{9}$ o'nli kasrga aylantirilganda chekli yoki davriy kasr hosil bo'ladimi? Bitta so'z bilan yozing: "chekli" yoki "davriy".`, a: ["davriy", "davriy kasr", "davriy o'nli kasr"] },
    { q: String.raw`$\frac{11}{40}$ o'nli kasrga aylantirilganda chekli yoki davriy kasr hosil bo'ladimi? "chekli" yoki "davriy" deb yozing.`, a: ["chekli", "chekli kasr", "chekli o'nli kasr"], hint: String.raw`Maxrajni tub ko'paytuvchilarga ajrating.` },
    { q: String.raw`$\frac{5}{12}$ chekli yoki davriy o'nli kasrga aylanadimi? "chekli" yoki "davriy" deb yozing.`, a: ["davriy", "davriy kasr", "davriy o'nli kasr"] },
    { q: String.raw`$\frac{9}{11}$ ni davriy o'nli kasrga aylantiring. Javobga faqat davrdagi raqamlarni yozing (masalan, $0{,}(45)$ uchun 45 deb).`, a: ["81"] },
    { q: String.raw`$-\frac{13}{11} = -1{,}\ldots$ davriy kasr. Javobga faqat davrdagi raqamlarni yozing (masalan, $0{,}(45)$ uchun 45 deb).`, a: ["18"] },
    { q: String.raw`$\frac{1}{7}$ ni davriy o'nli kasrga aylantirganda davrda nechta raqam bo'ladi?`, a: ["6"], hint: String.raw`Burchak usulida bo'ling va qoldiq qachon takrorlanishini kuzating.` },
    { q: String.raw`$0{,}32$ ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["8/25"] },
    { q: String.raw`$3{,}45$ ni qisqarmas kasr ko'rinishida yozing. Aralash sonni emas, noto'g'ri kasrni yozing (masalan 11/4).`, a: ["69/20"] },
    { q: String.raw`$-8{,}25$ ni qisqarmas kasr ko'rinishida yozing. Noto'g'ri kasr ko'rinishida, minus bilan yozing (masalan -11/4).`, a: ["-33/4"] },
    { q: String.raw`$0{,}666$ (chekli kasr!) ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["333/500"], hint: String.raw`Verguldan keyin 3 ta raqam bor — maxraj 1000.` },
    { q: String.raw`$0{,}(4)$ ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["4/9"] },
    { q: String.raw`$0{,}(27)$ ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/11"], hint: String.raw`Davrda 2 ta raqam: $x$ ni 100 ga ko'paytirib, $x$ ni ayiring.` },
    { q: String.raw`$0{,}1(6)$ ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/6"] },
    { q: String.raw`$2{,}(3)$ ni qisqarmas kasr ko'rinishida yozing. Noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["7/3"] },
    { q: String.raw`$\sqrt{49}$ — ratsional yoki irratsional son? Bitta so'z bilan yozing.`, a: ["ratsional", "ratsional son"] },
    { q: String.raw`$\sqrt{15}$ — ratsional yoki irratsional son? Bitta so'z bilan yozing.`, a: ["irratsional", "irratsional son", "iratsional"] },
    { q: String.raw`$\pi + 1$ — ratsional yoki irratsional son? Bitta so'z bilan yozing.`, a: ["irratsional", "irratsional son", "iratsional"] },
    { q: String.raw`$3{,}1415926$ — ratsional yoki irratsional son? Bitta so'z bilan yozing.`, a: ["ratsional", "ratsional son"], hint: String.raw`Bu $\pi$ emas — raqamlari sanoqli.` },
    { q: String.raw`$\sqrt[3]{-216}$ ni hisoblang.`, a: ["-6"] },
    { q: String.raw`$0{,}1010010001\ldots$ (birlar orasidagi nollar soni har safar bittaga ortadi) — ratsional yoki irratsional son? Bitta so'z bilan yozing.`, a: ["irratsional", "irratsional son", "iratsional"] },
    { q: String.raw`Sonlar berilgan: $-\frac{8}{3}$; $\sqrt{36}$; $\sqrt{7}$; $0{,}(5)$; $\pi$; $-\sqrt[3]{27}$; $1{,}2020020002\ldots$ Ulardan nechtasi irratsional?`, a: ["3"] },
    { q: String.raw`Taqqoslang: $\sqrt{10}$ ? $3{,}2$. Javobga bitta belgi yozing: &gt;, &lt; yoki =.`, a: ["<"], hint: String.raw`$3{,}2$ ni kvadratga oshiring.` },
    { q: String.raw`Taqqoslang: $0{,}(3)$ ? $0{,}33$. Javobga bitta belgi yozing: &gt;, &lt; yoki =.`, a: [">"] },
    { q: String.raw`Taqqoslang: $-\pi$ ? $-3{,}14$. Javobga bitta belgi yozing: &gt;, &lt; yoki =.`, a: ["<"] },
    { q: String.raw`Taqqoslang: $\frac{22}{7}$ ? $\pi$. Javobga bitta belgi yozing: &gt;, &lt; yoki =.`, a: [">"], hint: String.raw`$\frac{22}{7}$ ni o'nli kasrga aylantiring va $\pi = 3{,}14159\ldots$ bilan solishtiring.` },
    { q: String.raw`$\sqrt{40}$ qaysi ikki ketma-ket butun son orasida joylashgan? Ulardan kichigini yozing.`, a: ["6"] },
    { q: String.raw`$\sqrt{10}$ ni o'ndan birgacha yaxlitlang.`, a: ["3,2"] },
    { q: String.raw`Kvadrat shaklidagi gilamning yuzi 2 m². Uning tomoni necha metr? Javobni o'ndan birgacha yaxlitlang.`, a: ["1,4"] },
    { q: String.raw`Kvadrat shaklidagi bog'ning yuzi 196 m². Bog'ning tomoni necha metr?`, a: ["14"] },
    { q: String.raw`Velosiped g'ildiragining diametri 0,7 m. G'ildirak bir marta to'liq aylanganda velosiped necha metr yuradi? $\pi \approx \frac{22}{7}$ deb oling.`, a: ["2,2"], hint: String.raw`Aylana uzunligi $= \pi \cdot d$.` },
    { q: String.raw`Diametri 0,7 m bo'lgan g'ildirak 500 marta aylandi. Velosiped necha metr yo'l bosdi? $\pi \approx \frac{22}{7}$ deb oling.`, a: ["1100"] },
    { q: String.raw`Dumaloq hovuzning diametri 5 m. Hovuz atrofini o'rab chiqish uchun necha metr panjara kerak? $\pi \approx 3{,}14$ deb oling.`, a: ["15,7"] },
    { q: String.raw`10 litr sharbat 3 ta bir xil idishga teng quyildi. Har bir idishda necha litr sharbat bor? Javobni qisqarmas kasr ko'rinishida yozing (masalan 7/2).`, a: ["10/3"] },
    { q: String.raw`3 kg olma 25 000 so'm turadi. 1 kg olma narxi o'nli kasr ko'rinishida yozilsa, chekli yoki davriy kasr chiqadimi? "chekli" yoki "davriy" deb yozing.`, a: ["davriy", "davriy kasr", "davriy o'nli kasr"] },
    { q: String.raw`Kalkulyatorda $2 : 7$ hisoblandi, ekranda 0,2857142857 chiqdi. $\frac{2}{7}$ ning verguldan keyingi 20-raqami qaysi?`, a: ["8"], hint: String.raw`Davr — 285714, unda 6 ta raqam.` },
    { q: String.raw`Bir haftada ertalabki harorat: dushanba $-2{,}5$ °C, seshanba $-2\frac{1}{3}$ °C, chorshanba $-2{,}45$ °C, payshanba $-2{,}(4)$ °C. Eng sovuq harorat qaysi? Sonni yozing.`, a: ["-2,5"] },
    { q: String.raw`Kub shaklidagi idishning hajmi 10 dm³. Uning qirrasi qaysi ikki ketma-ket butun son (dm) orasida? Ulardan kichigini yozing.`, a: ["2"] },
    { q: String.raw`★ $\frac{1}{7}$ ning verguldan keyingi 100-raqami qaysi?`, a: ["8"], hint: String.raw`$\frac{1}{7} = 0{,}(142857)$; 100 ni 6 ga bo'lgandagi qoldiqni toping.` },
    { q: String.raw`★ 1 dan 20 gacha bo'lgan nechta natural $n$ uchun $\frac{1}{n}$ chekli o'nli kasrga aylanadi?`, a: ["8"] },
    { q: String.raw`★ $-\sqrt{50}$ va $\sqrt{30}$ orasida nechta butun son bor?`, a: ["13"] },
    { q: String.raw`★ $0{,}(9)$ ni oddiy kasr yoki butun son ko'rinishida yozing.`, a: ["1"], hint: String.raw`$\frac{1}{3} = 0{,}(3)$ tengligini 3 ga ko'paytiring.` }
  ],
  test: [
    {
      q: String.raw`Quyidagi sonlardan qaysi biri ratsional son <b>emas</b>?`,
      o: [String.raw`$-5$`, String.raw`$0{,}(3)$`, String.raw`$\sqrt{9}$`, String.raw`$\sqrt{5}$`],
      c: 3,
      e: String.raw`$\sqrt{5}$ — 5 to'liq kvadrat emas, shuning uchun irratsional. $-5 = \frac{-5}{1}$, $0{,}(3) = \frac{1}{3}$, $\sqrt{9} = 3$ — ratsional.`
    },
    {
      q: String.raw`$\frac{3}{8}$ ning o'nli kasr ko'rinishi qaysi?`,
      o: [String.raw`$0{,}38$`, String.raw`$0{,}375$`, String.raw`$0{,}(3)$`, String.raw`$2{,}6(6)$`],
      c: 1,
      e: String.raw`$3 : 8 = 0{,}375$. $0{,}38$ — surat va maxrajni "yonma-yon" yozish xatosi, $2{,}6(6)$ — $8 : 3$.`
    },
    {
      q: String.raw`Ratsional sonning to'g'ri ta'rifi qaysi?`,
      o: [String.raw`Faqat musbat kasr ko'rinishidagi son`, String.raw`Verguldan keyin raqamlari cheksiz bo'lgan son`, String.raw`$\frac{a}{b}$ ko'rinishida yozish mumkin bo'lgan son, $a$, $b$ — butun, $b \ne 0$`, String.raw`Butun bo'lmagan har qanday son`],
      c: 2,
      e: String.raw`Ratsional son — ikki butun sonning nisbati. Butun sonlar va manfiy kasrlar ham ratsional; cheksiz davriy kasrlar ham ratsional.`
    },
    {
      q: String.raw`$\frac{7}{22}$ ning o'nli kasr ko'rinishi qaysi?`,
      o: [String.raw`$0{,}3(18)$`, String.raw`$0{,}(318)$`, String.raw`$0{,}318$`, String.raw`$0{,}31(8)$`],
      c: 0,
      e: String.raw`$7 : 22 = 0{,}318181\ldots$: 3 bir marta, keyin "18" takrorlanadi — $0{,}3(18)$.`
    },
    {
      q: String.raw`$0{,}(45)$ davriy kasrni qisqarmas oddiy kasr ko'rinishida yozing.`,
      o: [String.raw`$\frac{9}{20}$`, String.raw`$\frac{4}{9}$`, String.raw`$\frac{5}{11}$`, String.raw`$\frac{45}{100}$`],
      c: 2,
      e: String.raw`$100x - x = 45$, $x = \frac{45}{99} = \frac{5}{11}$. $\frac{9}{20} = 0{,}45$ — bu chekli kasr, davriy emas.`
    },
    {
      q: String.raw`Qaysi kasr <b>chekli</b> o'nli kasrga aylanadi?`,
      o: [String.raw`$\frac{1}{12}$`, String.raw`$\frac{7}{30}$`, String.raw`$\frac{3}{14}$`, String.raw`$\frac{9}{40}$`],
      c: 3,
      e: String.raw`$40 = 2^3 \cdot 5$ — faqat 2 va 5: $\frac{9}{40} = 0{,}225$. Qolganlarining maxrajida 3 yoki 7 bor.`
    },
    {
      q: String.raw`$\sqrt{3}$; $1{,}7$; $\frac{7}{4}$ sonlarining o'sish tartibi qaysi?`,
      o: [String.raw`$\sqrt{3} &lt; 1{,}7 &lt; \frac{7}{4}$`, String.raw`$1{,}7 &lt; \sqrt{3} &lt; \frac{7}{4}$`, String.raw`$1{,}7 &lt; \frac{7}{4} &lt; \sqrt{3}$`, String.raw`$\frac{7}{4} &lt; \sqrt{3} &lt; 1{,}7$`],
      c: 1,
      e: String.raw`$\sqrt{3} = 1{,}732\ldots$, $\frac{7}{4} = 1{,}75$. Tekshiruv: $1{,}7^2 = 2{,}89 &lt; 3 &lt; 3{,}0625 = 1{,}75^2$.`
    },
    {
      q: String.raw`Kvadrat shaklidagi xonaning yuzi 30 m². Xonaning tomoni haqida qaysi gap to'g'ri?`,
      o: [String.raw`Tomoni 15 m`, String.raw`Tomoni 7,5 m — ratsional son`, String.raw`Tomoni 5 m va 6 m orasida, irratsional son`, String.raw`Tomoni 6 m dan katta`],
      c: 2,
      e: String.raw`Tomoni $\sqrt{30}$ m. $25 &lt; 30 &lt; 36$, demak $5 &lt; \sqrt{30} &lt; 6$; 30 to'liq kvadrat emas — irratsional. 15 m — $30 : 2$ xatosi.`
    },
    {
      q: String.raw`$\frac{1}{7} = 0{,}(142857)$. Verguldan keyingi 50-raqam qaysi?`,
      o: [String.raw`1`, String.raw`4`, String.raw`2`, String.raw`7`],
      c: 1,
      e: String.raw`Davr uzunligi 6. $50 = 6 \cdot 8 + 2$, demak 50-raqam davrning 2-raqami — 4.`
    },
    {
      q: String.raw`Velosiped g'ildiragining diametri 0,63 m. G'ildirak 100 marta aylanganda velosiped qancha yo'l bosadi? ($\pi \approx \frac{22}{7}$)`,
      o: [String.raw`19,8 m`, String.raw`63 m`, String.raw`6,3 m`, String.raw`198 m`],
      c: 3,
      e: String.raw`Bir aylanish: $\frac{22}{7} \cdot 0{,}63 = 22 \cdot 0{,}09 = 1{,}98$ m. 100 aylanish: $198$ m. 63 m — $\pi$ ni unutish.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M7, 2026) — \"Ratsional, irratsional va haqiqiy sonlar\" (2.4-mavzu), 51–53-betlar.",
    "Yevklid. \"Negizlar\" (Elementlar), X kitob — o'lchovdosh bo'lmagan kattaliklar haqida.",
    "I. Niven. \"Numbers: Rational and Irrational\". Mathematical Association of America, 1961.",
    "R. Courant, H. Robbins. \"What Is Mathematics?\". Oxford University Press — sonlar tizimi va irratsional sonlar bo'limi."
  ]
};
