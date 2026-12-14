// 3-dars: EKUK — eng kichik umumiy karrali
export default {
  n: 3,
  title: "EKUK — eng kichik umumiy karrali",
  book: "M7, 15–20",
  goals: [
    "Bu darsdan keyin siz sonning karralisi va bir nechta sonning umumiy karralisi nima ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz EKUKni karralilar ro'yxati, tub ko'paytuvchilarga ajratish va qisqa bo'lish usuli bilan topa olasiz (ikki va uch son uchun).",
    "Bu darsdan keyin siz $a\\cdot b = \\text{EKUB}(a,b)\\cdot\\text{EKUK}(a,b)$ formulasidan foydalanib, EKUBni bilgan holda EKUKni tez hisoblay olasiz.",
    "Bu darsdan keyin siz kasrlarni eng kichik umumiy maxrajga keltira olasiz.",
    "Bu darsdan keyin siz masala shartidan EKUB yoki EKUK kerakligini aniqlab, avtobuslar, tishli g'ildiraklar, mayoqlar kabi hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Oldingi darslardan kerakli bilimlar — tub ko'paytuvchilar va EKUB</h3>
<p>Bu dars oldingi ikki darsga to'liq tayanadi, shuning uchun eng muhimlarini qisqacha eslaymiz.</p>
<ul>
<li><b>Tub son</b> — faqat ikkita bo'luvchisi (1 va o'zi) bor natural son: 2, 3, 5, 7, 11, 13, ... 1 soni tub ham, murakkab ham emas.</li>
<li>Har bir murakkab son tub ko'paytuvchilarga <b>yagona</b> usulda ajraladi (tartibini hisobga olmasak). Masalan, $360 = 2^3\cdot 3^2\cdot 5$.</li>
<li><b>EKUB</b> (eng katta umumiy bo'luvchi) — bir nechta sonning har biri bo'linadigan eng katta son. Uni topish uchun <b>umumiy</b> tub ko'paytuvchilarni <b>eng kichik</b> darajalari bilan ko'paytiramiz: $\text{EKUB}(24, 90) = 2\cdot 3 = 6$.</li>
<li>Agar $\text{EKUB}(a,b)=1$ bo'lsa, $a$ va $b$ <b>o'zaro tub</b> sonlar deyiladi (masalan, 8 va 15).</li>
</ul>
<p>EKUB "sonlarni bo'lish" bilan bog'liq edi: u berilgan sonlardan katta bo'la olmaydi. Bugun esa unga qarama-qarshi tushuncha — <b>EKUK</b> bilan tanishamiz. U "sonlarni ko'paytirish", "takrorlanish" bilan bog'liq va berilgan sonlardan kichik bo'la olmaydi. Ikkalasi juda o'xshash usullar bilan topiladi, shuning uchun oldingi darsni yaxshi bilsangiz, bu dars sizga oson bo'ladi.</p>

<h3>Karrali — songa bo'linadigan son</h3>
<div class="box def"><b>Ta'rif.</b> Agar $b$ son $a$ ga qoldiqsiz bo'linsa, $b$ son $a$ ning <b>karralisi</b> deyiladi. Boshqacha aytganda, $a$ ning karralilari — $a$ ni 1, 2, 3, 4, ... natural sonlarga ko'paytirib hosil qilinadigan sonlar: $a,\ 2a,\ 3a,\ 4a,\ \dots$</div>
<p>Masalan, 4 ning karralilari: 4, 8, 12, 16, 20, 24, 28, ... Bular — 4 ga ko'paytirish jadvalining javoblari. 6 ning karralilari: 6, 12, 18, 24, 30, 36, ...</p>
<p>"Bo'luvchi" va "karrali" so'zlari bir-biriga teskari: agar 3 soni 12 ning <b>bo'luvchisi</b> bo'lsa, 12 soni 3 ning <b>karralisi</b> bo'ladi. Bitta munosabatni ikki tomondan aytamiz.</p>
<table class="tbl">
<tr><th>Bo'luvchilar</th><th>Karralilar</th></tr>
<tr><td>Soni chekli (12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12 — jami 6 ta)</td><td>Soni cheksiz (12 ning karralilari: 12, 24, 36, 48, ... — tugamaydi)</td></tr>
<tr><td>Eng kattasi — sonning o'zi</td><td>Eng kichigi — sonning o'zi</td></tr>
<tr><td>Hammasi sondan kichik yoki unga teng</td><td>Hammasi sondan katta yoki unga teng</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Har bir son o'zining ham bo'luvchisi, ham karralisi: $12 = 12\cdot 1$. Karralilar cheksiz ko'p bo'lgani uchun "eng katta karrali" degan tushuncha yo'q — shuning uchun biz doim <b>eng kichik</b> karralini qidiramiz.</div>
<p>Bu darsda faqat natural (musbat) karralilar haqida gapiramiz. 0 ham har bir songa bo'linadi, lekin u EKUKni topishda hisobga olinmaydi.</p>

<h3>Umumiy karrali va EKUK — ikkala songa ham bo'linadigan eng kichik son</h3>
<p>4 va 6 ning karralilarini yonma-yon yozaylik:</p>
<table class="tbl">
<tr><th>4 ning karralilari</th><td>4</td><td>8</td><td><b>12</b></td><td>16</td><td>20</td><td><b>24</b></td><td>28</td><td>32</td><td><b>36</b></td><td>40</td></tr>
<tr><th>6 ning karralilari</th><td>6</td><td><b>12</b></td><td>18</td><td><b>24</b></td><td>30</td><td><b>36</b></td><td>42</td><td>48</td><td>54</td><td>60</td></tr>
</table>
<p>Ikkala qatorda ham uchraydigan sonlar — 12, 24, 36, ... Ular 4 ga ham, 6 ga ham bo'linadi. Bunday sonlar <b>umumiy karralilar</b> deyiladi. Ularning eng kichigi 12.</p>
<div class="box def"><b>Ta'rif.</b> Bir nechta sonning har biriga bo'linadigan son ularning <b>umumiy karralisi</b> deyiladi. Umumiy karralilarning eng kichigi shu sonlarning <b>eng kichik umumiy karralisi (EKUK)</b> deyiladi va $\text{EKUK}(a, b)$ kabi yoziladi. Ba'zi kitoblarda $\text{EKUK}(a; b)$ yoki $[a, b]$ ko'rinishida ham yoziladi.</div>
<p>Demak, $\text{EKUK}(4, 6) = 12$. E'tibor bering: qolgan umumiy karralilar 24, 36, 48, ... — hammasi 12 ning karralilari. Bu tasodif emas.</p>
<div class="box rule"><b>Qoida.</b> Sonlarning har qanday umumiy karralisi ularning EKUKiga bo'linadi. Shuning uchun umumiy karralilar ro'yxati shunday: $\text{EKUK},\ 2\cdot\text{EKUK},\ 3\cdot\text{EKUK},\ \dots$</div>
<p>Buni sonlar o'qida "sakrash" orqali ham ko'rish mumkin. Tasavvur qiling: chigirtka 0 dan boshlab har safar 4 birlikka, qurbaqa esa har safar 6 birlikka sakraydi. Ikkalasi qaysi nuqtalarga birga tushadi? Chigirtka faqat 4 ning karralilariga, qurbaqa faqat 6 ning karralilariga tushadi, demak, umumiy nuqtalar — umumiy karralilar. Birinchi umumiy nuqta EKUK = 12.</p>
<figure class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="Sonlar o'qida 4 lik va 6 lik sakrashlar 12 va 24 da uchrashadi">
<text x="30" y="22" fill="var(--blue2)" font-size="15">— chigirtka: 4 lik sakrash</text>
<text x="330" y="22" fill="var(--red)" font-size="15">— qurbaqa: 6 lik sakrash</text>
<path d="M30 150 Q78 95 126 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M126 150 Q174 95 222 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M222 150 Q270 95 318 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M318 150 Q366 95 414 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M414 150 Q462 95 510 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M510 150 Q558 95 606 150" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M30 150 Q102 45 174 150" fill="none" stroke="var(--red)" stroke-width="2"/>
<path d="M174 150 Q246 45 318 150" fill="none" stroke="var(--red)" stroke-width="2"/>
<path d="M318 150 Q390 45 462 150" fill="none" stroke="var(--red)" stroke-width="2"/>
<path d="M462 150 Q534 45 606 150" fill="none" stroke="var(--red)" stroke-width="2"/>
<line x1="20" y1="150" x2="620" y2="150" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="144" x2="30" y2="156" stroke="currentColor"/>
<line x1="54" y1="146" x2="54" y2="154" stroke="currentColor"/>
<line x1="78" y1="146" x2="78" y2="154" stroke="currentColor"/>
<line x1="102" y1="146" x2="102" y2="154" stroke="currentColor"/>
<line x1="126" y1="144" x2="126" y2="156" stroke="currentColor"/>
<line x1="150" y1="146" x2="150" y2="154" stroke="currentColor"/>
<line x1="174" y1="144" x2="174" y2="156" stroke="currentColor"/>
<line x1="198" y1="146" x2="198" y2="154" stroke="currentColor"/>
<line x1="222" y1="144" x2="222" y2="156" stroke="currentColor"/>
<line x1="246" y1="146" x2="246" y2="154" stroke="currentColor"/>
<line x1="270" y1="146" x2="270" y2="154" stroke="currentColor"/>
<line x1="294" y1="146" x2="294" y2="154" stroke="currentColor"/>
<line x1="318" y1="144" x2="318" y2="156" stroke="currentColor"/>
<line x1="342" y1="146" x2="342" y2="154" stroke="currentColor"/>
<line x1="366" y1="146" x2="366" y2="154" stroke="currentColor"/>
<line x1="390" y1="146" x2="390" y2="154" stroke="currentColor"/>
<line x1="414" y1="144" x2="414" y2="156" stroke="currentColor"/>
<line x1="438" y1="146" x2="438" y2="154" stroke="currentColor"/>
<line x1="462" y1="144" x2="462" y2="156" stroke="currentColor"/>
<line x1="486" y1="146" x2="486" y2="154" stroke="currentColor"/>
<line x1="510" y1="144" x2="510" y2="156" stroke="currentColor"/>
<line x1="534" y1="146" x2="534" y2="154" stroke="currentColor"/>
<line x1="558" y1="146" x2="558" y2="154" stroke="currentColor"/>
<line x1="582" y1="146" x2="582" y2="154" stroke="currentColor"/>
<line x1="606" y1="144" x2="606" y2="156" stroke="currentColor"/>
<circle cx="318" cy="150" r="8" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<circle cx="606" cy="150" r="8" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="30" y="178" fill="currentColor" font-size="14" text-anchor="middle">0</text>
<text x="126" y="178" fill="currentColor" font-size="14" text-anchor="middle">4</text>
<text x="174" y="178" fill="currentColor" font-size="14" text-anchor="middle">6</text>
<text x="222" y="178" fill="currentColor" font-size="14" text-anchor="middle">8</text>
<text x="318" y="178" fill="currentColor" font-size="15" text-anchor="middle" font-weight="bold">12</text>
<text x="414" y="178" fill="currentColor" font-size="14" text-anchor="middle">16</text>
<text x="462" y="178" fill="currentColor" font-size="14" text-anchor="middle">18</text>
<text x="510" y="178" fill="currentColor" font-size="14" text-anchor="middle">20</text>
<text x="606" y="178" fill="currentColor" font-size="15" text-anchor="middle" font-weight="bold">24</text>
<text x="318" y="202" fill="currentColor" font-size="13" text-anchor="middle">EKUK = 12</text>
<text x="606" y="202" fill="currentColor" font-size="13" text-anchor="end">2 · EKUK = 24</text>
</svg><figcaption>Ko'k yoylar — 4 lik sakrashlar, qizil yoylar — 6 lik sakrashlar. Ular birinchi marta 12 da (EKUK), keyin 24 da uchrashadi.</figcaption></figure>

<div class="box ex"><b>1-misol.</b> 6 va 8 ning EKUKini karralilar ro'yxati orqali toping.
<ol class="steps">
<li>Kattaroq son 8 ning karralilarini yozamiz: 8, 16, 24, 32, ...</li>
<li>Har birini 6 ga bo'linadimi deb tekshiramiz: 8 — yo'q, 16 — yo'q, 24 — ha ($24 = 6\cdot 4$).</li>
<li>Birinchi mos kelgan son — EKUK.</li>
</ol><p><b>Javob:</b> $\text{EKUK}(6, 8) = 24$.</p></div>
<div class="box ex"><b>2-misol.</b> 9 va 12 ning EKUKini toping.
<ol class="steps">
<li>12 ning karralilari: 12, 24, 36, 48, ...</li>
<li>9 ga bo'linishini tekshiramiz: 12 — yo'q, 24 — yo'q ($2+4=6$, 9 ga bo'linmaydi), 36 — ha ($3+6=9$).</li>
</ol><p><b>Javob:</b> $\text{EKUK}(9, 12) = 36$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ro'yxat usulida doim <b>kattaroq</b> sonning karralilarini yozing va ularni kichik songa bo'lib tekshiring. Bu ikkala ro'yxatni yozishdan ancha tez.</div>
<p>Ro'yxat usuli kichik sonlar uchun qulay. Lekin, masalan, 24 va 90 uchun 24 ning karralilarini 360 gacha — 15 ta son yozishga to'g'ri keladi. Katta sonlar uchun yanada qulay usul bor.</p>

<h3>Tub ko'paytuvchilar usuli — barcha tub ko'paytuvchilarni eng katta darajasi bilan olamiz</h3>
<p>EKUK har bir berilgan songa bo'linishi kerak. Demak, unda har bir sonning barcha tub ko'paytuvchilari "joylashishi" shart. Lekin eng kichik bo'lishi uchun ortiqcha hech narsa olmaymiz.</p>
<div class="box rule"><b>Qoida.</b> EKUKni topish uchun:
<ol>
<li>har bir sonni tub ko'paytuvchilarga ajrating (daraja ko'rinishida);</li>
<li>uchragan <b>barcha</b> tub ko'paytuvchilarni yozing (hech bo'lmaganda bitta sonda uchrasa ham);</li>
<li>har bir tub ko'paytuvchini <b>eng katta</b> darajasi bilan oling;</li>
<li>ularni ko'paytiring.</li>
</ol></div>
<p>Solishtiring: EKUBda <b>faqat umumiy</b> ko'paytuvchilar <b>eng kichik</b> darajada olinardi; EKUKda <b>barcha</b> ko'paytuvchilar <b>eng katta</b> darajada olinadi.</p>
<div class="box ex"><b>3-misol.</b> 24 va 90 ning EKUKini toping.
<ol class="steps">
<li>Ajratamiz: $24 = 2^3\cdot 3$, $\quad 90 = 2\cdot 3^2\cdot 5$.</li>
<li>Barcha tub ko'paytuvchilar: 2, 3, 5.</li>
<li>Eng katta darajalar: 2 uchun $2^3$ (24 da), 3 uchun $3^2$ (90 da), 5 uchun $5^1$ (90 da).</li>
<li>Ko'paytiramiz: $2^3\cdot 3^2\cdot 5 = 8\cdot 9\cdot 5 = 360$.</li>
<li>Tekshiramiz: $360 : 24 = 15$, $\quad 360 : 90 = 4$ — ikkalasiga ham bo'linadi.</li>
</ol><p><b>Javob:</b> $\text{EKUK}(24, 90) = 360$.</p></div>
<p>Bu jarayonni <b>Venn diagrammasi</b> bilan ko'rsatish juda qulay. Har bir sonning tub ko'paytuvchilari (takrorlanishi bilan) alohida doiraga yoziladi; ikkala sonda bor ko'paytuvchilar doiralar kesishgan joyga tushadi.</p>
<figure class="fig"><svg viewBox="0 0 600 330" role="img" aria-label="24 va 90 ning tub ko'paytuvchilari Venn diagrammasida">
<circle cx="225" cy="150" r="125" fill="none" stroke="var(--blue2)" stroke-width="3"/>
<circle cx="375" cy="150" r="125" fill="none" stroke="var(--red)" stroke-width="3"/>
<text x="150" y="38" fill="var(--blue2)" font-size="20" font-weight="bold" text-anchor="middle">24</text>
<text x="450" y="38" fill="var(--red)" font-size="20" font-weight="bold" text-anchor="middle">90</text>
<text x="165" y="135" fill="currentColor" font-size="24" text-anchor="middle">2</text>
<text x="165" y="180" fill="currentColor" font-size="24" text-anchor="middle">2</text>
<text x="300" y="135" fill="currentColor" font-size="24" text-anchor="middle">2</text>
<text x="300" y="180" fill="currentColor" font-size="24" text-anchor="middle">3</text>
<text x="435" y="135" fill="currentColor" font-size="24" text-anchor="middle">3</text>
<text x="435" y="180" fill="currentColor" font-size="24" text-anchor="middle">5</text>
<text x="165" y="225" fill="currentColor" font-size="13" text-anchor="middle">faqat 24 da</text>
<text x="300" y="225" fill="currentColor" font-size="13" text-anchor="middle">umumiy</text>
<text x="435" y="225" fill="currentColor" font-size="13" text-anchor="middle">faqat 90 da</text>
<text x="300" y="298" fill="currentColor" font-size="16" text-anchor="middle">EKUB = o'rtadagilar: 2 · 3 = 6</text>
<text x="300" y="322" fill="currentColor" font-size="16" text-anchor="middle">EKUK = hammasi: 2 · 2 · 2 · 3 · 3 · 5 = 360</text>
</svg><figcaption>24 = 2·2·2·3 va 90 = 2·3·3·5. Kesishmadagi ko'paytuvchilar ko'paytmasi — EKUB, diagrammadagi barcha ko'paytuvchilar ko'paytmasi — EKUK.</figcaption></figure>
<p>Diagrammadan ko'rinadiki, 360 ichida 24 ning barcha ko'paytuvchilari (chap doira) ham, 90 ning barcha ko'paytuvchilari (o'ng doira) ham bor. Umumiy ko'paytuvchilar <b>bir marta</b> olinadi — ana shu sababli EKUK ko'paytmadan ($24\cdot 90 = 2160$) kichik bo'ladi.</p>
<div class="box ex"><b>4-misol.</b> 40 va 150 ning EKUKini toping.
<ol class="steps">
<li>$40 = 2^3\cdot 5$, $\quad 150 = 2\cdot 3\cdot 5^2$.</li>
<li>Barcha tub ko'paytuvchilar: 2, 3, 5. Eng katta darajalar: $2^3$, $3^1$, $5^2$.</li>
<li>$\text{EKUK} = 2^3\cdot 3\cdot 5^2 = 8\cdot 3\cdot 25 = 600$.</li>
</ol><p><b>Javob:</b> 600.</p></div>
<div class="box ex"><b>5-misol.</b> 63 va 147 ning EKUKini toping.
<ol class="steps">
<li>$63 = 3^2\cdot 7$, $\quad 147 = 3\cdot 7^2$.</li>
<li>Eng katta darajalar: $3^2$ (63 dan) va $7^2$ (147 dan).</li>
<li>$\text{EKUK} = 3^2\cdot 7^2 = 9\cdot 49 = 441$.</li>
</ol><p><b>Javob:</b> 441. Qiziq: bu yerda har bir sondan bittadan "eng katta daraja" olindi.</p></div>
<p>Darajalarni solishtirishda jadval juda yordam beradi. Har bir tub son uchun ustun ochib, darajalarni yozamiz va har ustundagi eng kattasini tanlaymiz:</p>
<table class="tbl">
<tr><th>Son</th><th>2 ning darajasi</th><th>3 ning darajasi</th><th>5 ning darajasi</th></tr>
<tr><td>$24 = 2^3\cdot 3$</td><td>3</td><td>1</td><td>0</td></tr>
<tr><td>$90 = 2\cdot 3^2\cdot 5$</td><td>1</td><td>2</td><td>1</td></tr>
<tr><td><b>EKUK</b> (eng kattasi)</td><td><b>3</b></td><td><b>2</b></td><td><b>1</b></td></tr>
<tr><td>EKUB (eng kichigi)</td><td>1</td><td>1</td><td>0</td></tr>
</table>
<p>Jadvaldan: $\text{EKUK} = 2^3\cdot 3^2\cdot 5^1 = 360$, $\text{EKUB} = 2^1\cdot 3^1\cdot 5^0 = 6$. (Eslatma: $5^0 = 1$, ya'ni 5 EKUBga kirmaydi.)</p>

<h3>Qisqa bo'lish usuli — ustun ko'rinishida tez hisoblash</h3>
<p>Darslikda yana bir qulay usul bor. Sonlarni bir qatorga yozib, ularni <b>umumiy tub bo'luvchilarga</b> ketma-ket bo'lamiz. Umumiy bo'luvchi qolmaganda to'xtaymiz.</p>
<div class="box ex"><b>6-misol.</b> 24 va 90 ning EKUKini qisqa bo'lish usulida toping.
<ol class="steps">
<li>24 va 90 ikkalasi ham 2 ga bo'linadi: $24 : 2 = 12$, $90 : 2 = 45$. Qatorda: 12 va 45.</li>
<li>12 va 45 ikkalasi ham 3 ga bo'linadi: $12 : 3 = 4$, $45 : 3 = 15$. Qatorda: 4 va 15.</li>
<li>4 va 15 ning umumiy bo'luvchisi yo'q (o'zaro tub) — to'xtaymiz.</li>
<li>EKUK = chapdagi bo'luvchilar × oxirgi qatordagi sonlar: $2\cdot 3\cdot 4\cdot 15 = 360$.</li>
</ol><p><b>Javob:</b> 360. Natija tub ko'paytuvchilar usulidagi bilan bir xil.</p></div>
<p>Chapdagi bo'luvchilar ko'paytmasi ($2\cdot 3 = 6$) — bu EKUB! Shuning uchun bu usul bir vaqtning o'zida ham EKUBni, ham EKUKni beradi.</p>
<div class="box ex"><b>7-misol.</b> 20, 24 va 70 ning EKUKini qisqa bo'lish usulida toping.
<ol class="steps">
<li>Uch sonda ham 2 bor: 20, 24, 70 → 10, 12, 35.</li>
<li>Yana 2: 10 va 12 bo'linadi, 35 bo'linmaydi — uni o'zgarishsiz pastga ko'chiramiz: → 5, 6, 35.</li>
<li>5: 5 va 35 bo'linadi, 6 ko'chiriladi: → 1, 6, 7.</li>
<li>Endi hech bir ikki sonning umumiy bo'luvchisi yo'q. EKUK $= 2\cdot 2\cdot 5\cdot 1\cdot 6\cdot 7 = 840$.</li>
</ol><p><b>Javob:</b> 840. Uch son uchun bu usulda kamida <b>ikkita</b> songa umumiy bo'lgan tub bo'luvchilardan foydalaniladi.</p></div>

<h3>Uch va undan ortiq son EKUKi — qoida o'sha-o'sha</h3>
<p>Uch son uchun ham tub ko'paytuvchilar qoidasi o'zgarmaydi: barcha tub ko'paytuvchilarni eng katta darajasi bilan olamiz.</p>
<div class="box ex"><b>8-misol.</b> 20, 24 va 70 ning EKUKini tub ko'paytuvchilar orqali toping.
<ol class="steps">
<li>$20 = 2^2\cdot 5$, $\quad 24 = 2^3\cdot 3$, $\quad 70 = 2\cdot 5\cdot 7$.</li>
<li>Barcha tub ko'paytuvchilar: 2, 3, 5, 7.</li>
<li>Eng katta darajalar: $2^3$ (24 dan), $3$, $5$, $7$.</li>
<li>$\text{EKUK} = 2^3\cdot 3\cdot 5\cdot 7 = 840$.</li>
</ol><p><b>Javob:</b> 840 — qisqa bo'lish usulidagi bilan bir xil.</p></div>
<div class="box ex"><b>9-misol.</b> 9, 12 va 30 ning EKUKini toping.
<ol class="steps">
<li>$9 = 3^2$, $\quad 12 = 2^2\cdot 3$, $\quad 30 = 2\cdot 3\cdot 5$.</li>
<li>Eng katta darajalar: $2^2$, $3^2$, $5$.</li>
<li>$\text{EKUK} = 4\cdot 9\cdot 5 = 180$.</li>
</ol><p><b>Javob:</b> 180.</p></div>
<p>Boshqa yo'l: avval ikkita sonning EKUKini, keyin natija bilan uchinchi sonning EKUKini topish mumkin: $\text{EKUK}(9, 12, 30) = \text{EKUK}(\text{EKUK}(9, 12), 30) = \text{EKUK}(36, 30) = 180$.</p>
<div class="box tip"><b>Eslab qoling.</b> Agar sonlardan biri qolganlarining har biriga bo'linsa, EKUK shu songa teng. Masalan, $\text{EKUK}(4, 6, 12) = 12$, $\text{EKUK}(59, 118) = 118$, chunki $118 = 2\cdot 59$. Shuning uchun doim avval eng katta son qolganlariga bo'linmaydimi deb tekshirib ko'ring.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> 1 dan 10 gacha bo'lgan barcha sonlarga bo'linadigan eng kichik son — 2520. Haqiqatan, $\text{EKUK}(1, 2, \dots, 10) = 2^3\cdot 3^2\cdot 5\cdot 7 = 2520$. Bu sonni hisoblashda 4 va 6 alohida kerak emas: $2^3 = 8$ allaqachon 4 ni "o'z ichiga oladi", $8\cdot 9$ esa 6 ni.</div>

<h3>EKUB va EKUK bog'liqligi — ikki son ko'paytmasi ularning EKUB va EKUKi ko'paytmasiga teng</h3>
<p>Venn diagrammasiga yana qarang. $24\cdot 90$ ko'paytmada chap doiradagi va o'ng doiradagi barcha ko'paytuvchilar qatnashadi, bunda o'rtadagilar <b>ikki marta</b> hisoblanadi. EKUKda esa o'rtadagilar bir marta olingan. "Yetishmagan" bir marta — aynan EKUB. Demak:</p>
<div class="box rule"><b>Qoida.</b> Har qanday ikki natural son $a$ va $b$ uchun $$a\cdot b = \text{EKUB}(a,b)\cdot\text{EKUK}(a,b).$$ Bundan: $$\text{EKUK}(a,b) = \frac{a\cdot b}{\text{EKUB}(a,b)}.$$</div>
<p>Tekshiramiz: $24\cdot 90 = 2160$ va $6\cdot 360 = 2160$. To'g'ri!</p>
<div class="box ex"><b>10-misol.</b> 84 va 120 ning EKUKini EKUB orqali toping.
<ol class="steps">
<li>Avval EKUBni topamiz: $84 = 2^2\cdot 3\cdot 7$, $120 = 2^3\cdot 3\cdot 5$, umumiy: $2^2\cdot 3 = 12$.</li>
<li>Formula bo'yicha: $\text{EKUK} = \dfrac{84\cdot 120}{12} = 7\cdot 120 = 840$.</li>
<li>Hisobni osonlashtirish uchun avval bo'lib, keyin ko'paytiramiz: $84 : 12 = 7$, so'ng $7\cdot 120$.</li>
</ol><p><b>Javob:</b> 840.</p></div>
<div class="box ex"><b>11-misol.</b> Ikki sonning ko'paytmasi 2160 ga, EKUBi 12 ga teng. Ularning EKUKini toping.
<ol class="steps">
<li>$\text{EKUB}\cdot\text{EKUK} = a\cdot b$, ya'ni $12\cdot\text{EKUK} = 2160$.</li>
<li>$\text{EKUK} = 2160 : 12 = 180$.</li>
<li>Bunday sonlar haqiqatan bormi? Masalan, 36 va 60: $36\cdot 60 = 2160$, $\text{EKUB} = 12$, $\text{EKUK} = 180$. Bor.</li>
</ol><p><b>Javob:</b> 180.</p></div>
<p>Yana bir foydali xossa: EKUB doim EKUKning bo'luvchisi, va $\text{EKUB}(a,b) \le a,\,b \le \text{EKUK}(a,b)$. Agar masala javobida EKUK berilgan sonlardan biridan kichik chiqsa — xato bor!</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $a\cdot b = \text{EKUB}\cdot\text{EKUK}$ formulasi <b>faqat ikki son</b> uchun to'g'ri. Uch son uchun u ishlamaydi. Masalan, 4, 6, 8 uchun: $4\cdot 6\cdot 8 = 192$, lekin $\text{EKUB}\cdot\text{EKUK} = 2\cdot 24 = 48$.</div>

<h3>O'zaro tub sonlar EKUKi — oddiy ko'paytma</h3>
<p>Agar ikki son o'zaro tub bo'lsa, ularning umumiy tub ko'paytuvchisi yo'q — Venn diagrammasining o'rtasi bo'sh. Demak, EKUK ikkala sonning barcha ko'paytuvchilari ko'paytmasiga, ya'ni sonlarning o'zlari ko'paytmasiga teng. Formula ham shuni aytadi: $\text{EKUB} = 1$ bo'lsa, $\text{EKUK} = a\cdot b : 1 = a\cdot b$.</p>
<div class="box rule"><b>Qoida.</b> Agar $\text{EKUB}(a,b) = 1$ bo'lsa, $\text{EKUK}(a,b) = a\cdot b$.</div>
<div class="box ex"><b>12-misol.</b> 26 va 99 ning EKUKini toping.
<ol class="steps">
<li>$26 = 2\cdot 13$, $\quad 99 = 3^2\cdot 11$ — umumiy ko'paytuvchi yo'q, sonlar o'zaro tub.</li>
<li>$\text{EKUK} = 26\cdot 99 = 2574$.</li>
</ol><p><b>Javob:</b> 2574.</p></div>
<div class="box ex"><b>13-misol.</b> 8 va 15 ning, shuningdek 14 va 15 ning EKUKini toping.
<ol class="steps">
<li>$8 = 2^3$, $15 = 3\cdot 5$ — o'zaro tub: $\text{EKUK} = 8\cdot 15 = 120$.</li>
<li>14 va 15 — ketma-ket sonlar. Ketma-ket ikki natural son doim o'zaro tub (ularning ayirmasi 1, umumiy bo'luvchi 1 dan boshqa bo'la olmaydi): $\text{EKUK} = 14\cdot 15 = 210$.</li>
</ol><p><b>Javob:</b> 120 va 210.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "EKUK — bu shunchaki ko'paytma" deb o'ylash. Bu faqat o'zaro tub sonlar uchun to'g'ri! Masalan, $\text{EKUK}(6, 9) = 18$, $6\cdot 9 = 54$ emas. Ko'paytma doim umumiy karrali bo'ladi, lekin har doim ham <b>eng kichigi</b> emas.</div>
<p>Shuningdek, ikki <b>tub</b> son (har xil) har doim o'zaro tub: $\text{EKUK}(7, 13) = 91$.</p>

<h3>Kasrlarni umumiy maxrajga keltirish — EKUKning eng ko'p ishlatiladigan joyi</h3>
<p>Maxrajlari har xil kasrlarni qo'shish, ayirish yoki solishtirish uchun ularni bir xil maxrajga keltirish kerak. Umumiy maxraj — maxrajlarning umumiy karralisi. Eng qulay (eng kichik) umumiy maxraj — <b>maxrajlarning EKUKi</b>. Uni olsak, sonlar kichik bo'ladi va javobni qisqartirish kamroq kerak bo'ladi.</p>
<div class="box ex"><b>14-misol.</b> $\dfrac{1}{4} + \dfrac{1}{6}$ ni hisoblang.
<ol class="steps">
<li>$\text{EKUK}(4, 6) = 12$ — umumiy maxraj.</li>
<li>Qo'shimcha ko'paytuvchilar: $12 : 4 = 3$, $12 : 6 = 2$.</li>
<li>$\dfrac{1}{4} = \dfrac{3}{12}$, $\quad \dfrac{1}{6} = \dfrac{2}{12}$.</li>
<li>$\dfrac{3}{12} + \dfrac{2}{12} = \dfrac{5}{12}$.</li>
</ol><p><b>Javob:</b> $\dfrac{5}{12}$.</p></div>
<div class="box ex"><b>15-misol.</b> $\dfrac{5}{12} + \dfrac{7}{18}$ ni hisoblang.
<ol class="steps">
<li>$12 = 2^2\cdot 3$, $18 = 2\cdot 3^2$, $\text{EKUK} = 2^2\cdot 3^2 = 36$.</li>
<li>Qo'shimcha ko'paytuvchilar: $36 : 12 = 3$, $36 : 18 = 2$.</li>
<li>$\dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}$.</li>
</ol><p><b>Javob:</b> $\dfrac{29}{36}$. Agar maxrajlar ko'paytmasini ($12\cdot 18 = 216$) olsak ham to'g'ri javob chiqardi, lekin $\dfrac{174}{216}$ ni keyin 6 ga qisqartirishga to'g'ri kelardi.</p></div>
<div class="box ex"><b>16-misol.</b> Qaysi kasr katta: $\dfrac{5}{6}$ yoki $\dfrac{7}{9}$?
<ol class="steps">
<li>$\text{EKUK}(6, 9) = 18$.</li>
<li>$\dfrac{5}{6} = \dfrac{15}{18}$, $\quad \dfrac{7}{9} = \dfrac{14}{18}$.</li>
<li>$15 > 14$, demak $\dfrac{5}{6} > \dfrac{7}{9}$.</li>
</ol><p><b>Javob:</b> $\dfrac{5}{6}$ katta.</p></div>

<h3>EKUB yoki EKUK? — masala shartidan to'g'ri tanlash</h3>
<p>Matnli masalalarda eng qiyin narsa — qaysi birini hisoblash kerakligini aniqlash. Quyidagi jadval yordam beradi.</p>
<table class="tbl">
<tr><th></th><th>EKUB</th><th>EKUK</th></tr>
<tr><td>Nima qilinadi?</td><td>Narsalar <b>bo'linadi</b>, teng guruhlarga, bo'laklarga ajratiladi</td><td>Narsalar <b>qo'shib boriladi</b>, takrorlanadi, yig'iladi</td></tr>
<tr><td>Kalit so'zlar</td><td>"eng ko'p nechta guruh", "eng katta bo'lak", "eng uzun bo'lak", "qoldiqsiz taqsimlang"</td><td>"yana qachon bir vaqtda", "birinchi marta birga", "eng kichik kvadrat", "eng qisqa masofa", "har ... da takrorlanadi"</td></tr>
<tr><td>Javob qanday?</td><td>Berilgan sonlardan <b>kichik</b> yoki teng</td><td>Berilgan sonlardan <b>katta</b> yoki teng</td></tr>
<tr><td>Misol</td><td>36 qalam va 48 daftardan eng ko'p nechta bir xil sovg'a? → $\text{EKUB} = 12$</td><td>Avtobuslar har 12 va 18 minutda — qachon yana birga? → $\text{EKUK} = 36$ minut</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Javobni "aql bilan" tekshiring: agar "yana birga" bo'lish vaqti avtobuslar oralig'idan kichik chiqsa — siz EKUB hisoblagansiz, lekin EKUK kerak edi. Agar guruh soni har bir narsadan ko'p chiqsa — aksincha.</div>
<div class="box ex"><b>17-misol.</b> Ikki masalani solishtiring.<br>(a) 40 cm va 35 cm o'lchamli plitkalardan yig'ib bo'ladigan <b>eng kichik kvadratning</b> tomonini toping.<br>(b) 40 cm va 35 cm o'lchamli kartondan qirqib olinadigan bir xil <b>eng katta kvadratlarning</b> tomonini toping.
<ol class="steps">
<li>(a) Plitkalar yonma-yon qo'yiladi — kvadrat tomoni 40 ga ham, 35 ga ham karrali bo'lishi kerak: $\text{EKUK}(40, 35) = 2^3\cdot 5\cdot 7 = 280$ cm. Kvadrat yuzi $280\cdot 280 = 78\,400$ cm².</li>
<li>(b) Karton bo'laklarga bo'linadi — kvadrat tomoni 40 ni ham, 35 ni ham qoldiqsiz bo'lishi kerak: $\text{EKUB}(40, 35) = 5$ cm.</li>
</ol><p><b>Javob:</b> (a) 280 cm (EKUK), (b) 5 cm (EKUB).</p></div>

<h3>Hayotiy masalalar — avtobuslar, tishli g'ildiraklar, mayoqlar va sakrashlar</h3>
<p><b>Avtobuslar bir vaqtda jo'nashi.</b> Takrorlanadigan hodisalar qachon yana mos kelishini bilish uchun ularning davrlari EKUKini topamiz.</p>
<div class="box ex"><b>18-misol.</b> A, B va D avtobuslar bekatga mos ravishda har 20, 30 va 45 minutda keladi. Ular soat 08:30 da birga kelgan. Keyingi safar qachon uchalasi birga keladi?
<ol class="steps">
<li>Har bir avtobus kelish vaqtlari — o'z davrining karralilari. Birga kelish — umumiy karrali. Birinchi marta — EKUK.</li>
<li>$20 = 2^2\cdot 5$, $30 = 2\cdot 3\cdot 5$, $45 = 3^2\cdot 5$; $\text{EKUK} = 2^2\cdot 3^2\cdot 5 = 180$ minut.</li>
<li>180 minut = 3 soat. $08{:}30 + 3$ soat $= 11{:}30$.</li>
</ol><p><b>Javob:</b> soat 11:30 da.</p></div>
<figure class="fig"><svg viewBox="0 0 640 230" role="img" aria-label="Uch avtobusning kelish vaqtlari 08:30 dan 11:30 gacha">
<line x1="90" y1="30" x2="90" y2="185" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="600" y1="30" x2="600" y2="185" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>
<text x="20" y="60" fill="currentColor" font-size="15">A (20)</text>
<text x="20" y="110" fill="currentColor" font-size="15">B (30)</text>
<text x="20" y="160" fill="currentColor" font-size="15">D (45)</text>
<line x1="90" y1="55" x2="600" y2="55" stroke="var(--line)"/>
<line x1="90" y1="105" x2="600" y2="105" stroke="var(--line)"/>
<line x1="90" y1="155" x2="600" y2="155" stroke="var(--line)"/>
<circle cx="90" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="146.7" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="203.3" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="260" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="316.7" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="373.3" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="430" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="486.7" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="543.3" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="600" cy="55" r="6" fill="var(--blue2)"/>
<circle cx="90" cy="105" r="6" fill="var(--red)"/>
<circle cx="175" cy="105" r="6" fill="var(--red)"/>
<circle cx="260" cy="105" r="6" fill="var(--red)"/>
<circle cx="345" cy="105" r="6" fill="var(--red)"/>
<circle cx="430" cy="105" r="6" fill="var(--red)"/>
<circle cx="515" cy="105" r="6" fill="var(--red)"/>
<circle cx="600" cy="105" r="6" fill="var(--red)"/>
<circle cx="90" cy="155" r="6" fill="currentColor"/>
<circle cx="217.5" cy="155" r="6" fill="currentColor"/>
<circle cx="345" cy="155" r="6" fill="currentColor"/>
<circle cx="472.5" cy="155" r="6" fill="currentColor"/>
<circle cx="600" cy="155" r="6" fill="currentColor"/>
<line x1="90" y1="185" x2="600" y2="185" stroke="currentColor" stroke-width="2"/>
<text x="90" y="205" fill="currentColor" font-size="14" text-anchor="middle">08:30</text>
<text x="260" y="205" fill="currentColor" font-size="14" text-anchor="middle">09:30</text>
<text x="430" y="205" fill="currentColor" font-size="14" text-anchor="middle">10:30</text>
<text x="600" y="205" fill="currentColor" font-size="14" text-anchor="middle">11:30</text>
<text x="345" y="226" fill="currentColor" font-size="13" text-anchor="middle">uchalasi birga: 08:30 va 180 minutdan keyin — 11:30</text>
</svg><figcaption>Har bir nuqta — avtobusning bekatga kelishi. Uchala qatorda nuqtalar faqat chekkalarda ustma-ust tushadi: EKUK(20, 30, 45) = 180 minut.</figcaption></figure>
<p>Sxemada yana bir narsani ko'ring: A va B 09:30 va 10:30 da ham birga keladi ($\text{EKUK}(20, 30) = 60$), B va D esa 10:00 da ($\text{EKUK}(30, 45) = 90$). Lekin uchalasi faqat 11:30 da uchrashadi.</p>
<p><b>Tishli g'ildiraklar.</b> Ikki tishli g'ildirak bir-biriga ilashganda har bir tegishda ikkalasi ham bittadan tishga suriladi. Belgilangan ikki tish yana uchrashishi uchun o'tgan tishlar soni ikkala g'ildirakdagi tishlar soniga ham karrali bo'lishi kerak.</p>
<div class="box ex"><b>19-misol.</b> Katta g'ildirakda 20 ta, kichigida 16 ta tish bor. Boshida katta g'ildirakdagi X tish kichigidagi Y tish bilan ilashgan. X va Y yana uchrashguncha har bir g'ildirak necha marta aylanadi?
<ol class="steps">
<li>$20 = 2^2\cdot 5$, $16 = 2^4$; $\text{EKUK}(20, 16) = 2^4\cdot 5 = 80$ — shuncha tish tegishi kerak.</li>
<li>Katta g'ildirak: $80 : 20 = 4$ marta aylanadi.</li>
<li>Kichik g'ildirak: $80 : 16 = 5$ marta aylanadi.</li>
</ol><p><b>Javob:</b> katta — 4 marta, kichik — 5 marta.</p></div>
<div class="box fact"><b>Hayotda.</b> Velosiped, soat mexanizmlari va avtomobil uzatmalarida muhandislar tishlar sonini ataylab o'zaro tub qilib tanlashadi (masalan, 15 va 16). Shunda bir juft tish juda kam uchrashadi va g'ildirak tishlari bir tekis yeyiladi — mexanizm uzoqroq xizmat qiladi.</div>
<p><b>Mayoqlar miltillashi.</b></p>
<div class="box ex"><b>20-misol.</b> Birinchi mayoq har 10 sekundda, ikkinchisi har 15 sekundda, uchinchisi har 12 sekundda chaqnaydi. Hozir uchalasi birga chaqnadi. Necha sekunddan keyin yana birga chaqnaydi?
<ol class="steps">
<li>$10 = 2\cdot 5$, $15 = 3\cdot 5$, $12 = 2^2\cdot 3$.</li>
<li>$\text{EKUK} = 2^2\cdot 3\cdot 5 = 60$ sekund.</li>
</ol><p><b>Javob:</b> 60 sekunddan (1 minutdan) keyin. Faqat birinchi ikkitasi esa har $\text{EKUK}(10, 15) = 30$ sekundda birga chaqnaydi.</p></div>
<p><b>Sonlar o'qida sakrash.</b> Yuqoridagi chigirtka va qurbaqa misolini eslang — bunday masalalarda ham EKUK kerak.</p>
<div class="box ex"><b>21-misol.</b> Kenguru 0 dan boshlab o'ngga har safar 6 birlik, quyon esa har safar 9 birlik sakraydi. 0 dan keyin ikkalasi ham tushadigan birinchi nuqtani va 100 gacha bo'lgan oraliqda (100 ham kiradi) bunday nuqtalar sonini toping.
<ol class="steps">
<li>$\text{EKUK}(6, 9) = 18$ — birinchi umumiy nuqta.</li>
<li>Umumiy nuqtalar: 18, 36, 54, 72, 90 (keyingisi 108 &gt; 100).</li>
<li>Ularni sanash: $100 : 18 = 5$ (qoldiq 10), ya'ni 5 ta.</li>
</ol><p><b>Javob:</b> 18; 5 ta nuqta.</p></div>
<div class="box ex"><b>22-misol (qoldiqli masala).</b> Savatdagi olmalarni 3 kishiga teng bo'lsak 2 ta, 5 kishiga teng bo'lsak 4 ta ortadi. Savatda eng kamida nechta olma bor?
<ol class="steps">
<li>Har ikki holatda ham qoldiq bo'luvchidan 1 ta kam. Demak, yana 1 ta olma qo'shsak, son 3 ga ham, 5 ga ham qoldiqsiz bo'linadi.</li>
<li>$n + 1$ — 3 va 5 ning umumiy karralisi. Eng kichigi $\text{EKUK}(3, 5) = 15$.</li>
<li>$n = 15 - 1 = 14$. Tekshiramiz: $14 = 3\cdot 4 + 2$, $14 = 5\cdot 2 + 4$. To'g'ri.</li>
</ol><p><b>Javob:</b> 14 ta.</p></div>

<h3>Tarix va qiziqarli faktlar — EKUK tabiatda va kalendarda</h3>
<div class="box fact"><b>Tarixdan.</b> Karralilar va bo'linish haqidagi ta'limot qadimgi yunon matematigi Evklidning "Negizlar" asarining (miloddan avvalgi III asr) VII kitobida bayon qilingan. U yerda bir nechta sonni o'lchaydigan, ya'ni ularning har biriga bo'linadigan eng kichik sonni topish usuli ko'rsatilgan — bu bizning EKUKimiz.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Shimoliy Amerikada davriy tsikadalar (hasharotlar) yer ostida 13 yoki 17 yil yashab, keyin hammasi birdaniga yer yuziga chiqadi. 13 va 17 — tub sonlar. Ikki tur faqat har $\text{EKUK}(13, 17) = 221$ yilda bir marta birga chiqadi. Olimlar fikricha, tub davrlar ularga davri qisqaroq bo'lgan dushmanlar bilan kamroq to'qnashishga yordam beradi.</div>
<div class="box fact"><b>Hayotda.</b> Qadimgi Xitoy kalendarida 10 ta "osmon belgisi" va 12 ta "yer belgisi" (hayvonlar) juft-juft olinadi. Bir xil juftlik har $\text{EKUK}(10, 12) = 60$ yilda takrorlanadi — shuning uchun bu kalendarda 60 yillik tsikl bor. Bizdagi 12 yillik muchal ham shu hayvonlar tsiklining davomi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Tub ko'paytuvchilarni ko'paytirishda eng <b>kichik</b> darajani olish (bu EKUB qoidasi). Masalan, $24 = 2^3\cdot 3$ va $90 = 2\cdot 3^2\cdot 5$ uchun $2\cdot 3\cdot 5 = 30$ deb yozish noto'g'ri: 30 soni 24 ga bo'linmaydi! Har doim natijani berilgan sonlarga bo'lib tekshiring.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat bitta sonda uchraydigan tub ko'paytuvchini tashlab ketish. EKUKda <b>barcha</b> tub ko'paytuvchilar qatnashadi: $\text{EKUK}(24, 90)$ da 5 ham bor, garchi u 24 da bo'lmasa ham.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Vaqt masalalarida minutlarni soatga o'tkazishni unutish: 180 minut — bu 1 soat 80 minut emas, balki 3 soat.</div>

<h3>Xulosa</h3>
<ul>
<li>$a$ ning <b>karralisi</b> — $a$ ga qoldiqsiz bo'linadigan son: $a, 2a, 3a, \dots$ Karralilar cheksiz ko'p.</li>
<li><b>EKUK</b> — berilgan sonlarning har biriga bo'linadigan eng kichik natural son. Barcha umumiy karralilar EKUKning karralilaridir.</li>
<li><b>Ro'yxat usuli:</b> kattaroq sonning karralilarini yozib, kichigiga bo'linadiganini qidiring (kichik sonlar uchun).</li>
<li><b>Tub ko'paytuvchilar usuli:</b> <b>barcha</b> tub ko'paytuvchilarni <b>eng katta</b> darajasi bilan ko'paytiring. (EKUB: faqat umumiylarini, eng kichik darajada.)</li>
<li><b>Qisqa bo'lish usuli:</b> umumiy tub bo'luvchilarga ketma-ket bo'ling; EKUK = barcha bo'luvchilar × oxirgi qatordagi sonlar.</li>
<li>Uch son uchun qoida o'sha: barcha tub ko'paytuvchilar, eng katta darajalar.</li>
<li>Ikki son uchun: $a\cdot b = \text{EKUB}(a,b)\cdot\text{EKUK}(a,b)$. Uch son uchun bu formula ishlamaydi.</li>
<li>O'zaro tub sonlar EKUKi — ularning ko'paytmasi. Agar bir son ikkinchisiga bo'linsa, EKUK — kattasi.</li>
<li>Kasrlarning eng kichik umumiy maxraji — maxrajlarning EKUKi.</li>
<li>Bo'lish, guruhlash — EKUB (javob kichik); takrorlanish, "yana birga", yig'ish — EKUK (javob katta).</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`8 va 12 ning karralilarini yozib, ularning EKUKini toping.`,
      steps: String.raw`<ol class="steps"><li>Kattaroq son 12 ning karralilari: 12, 24, 36, 48, ...</li><li>8 ga bo'linishini tekshiramiz: 12 — yo'q ($12 : 8$ qoldiq 4), 24 — ha ($24 = 8\cdot 3$).</li><li>Birinchi mos kelgan son — EKUK.</li></ol><p>$\text{EKUK}(8, 12) = 24$.</p>`,
      a: String.raw`24`
    },
    {
      q: String.raw`18 va 24 ning EKUKini tub ko'paytuvchilarga ajratish orqali toping.`,
      steps: String.raw`<ol class="steps"><li>$18 = 2\cdot 3^2$, $\quad 24 = 2^3\cdot 3$.</li><li>Barcha tub ko'paytuvchilar: 2 va 3. Eng katta darajalar: $2^3$ va $3^2$.</li><li>$\text{EKUK} = 8\cdot 9 = 72$.</li><li>Tekshiruv: $72 : 18 = 4$, $72 : 24 = 3$.</li></ol>`,
      a: String.raw`72`
    },
    {
      q: String.raw`40 va 150 ning EKUKini qisqa bo'lish usulida toping.`,
      steps: String.raw`<ol class="steps"><li>40 va 150 ikkalasi ham 2 ga bo'linadi: → 20 va 75.</li><li>20 va 75 ikkalasi ham 5 ga bo'linadi: → 4 va 15.</li><li>4 va 15 o'zaro tub — to'xtaymiz.</li><li>$\text{EKUK} = 2\cdot 5\cdot 4\cdot 15 = 600$.</li></ol><p>Tub ko'paytuvchilar bilan tekshiruv: $40 = 2^3\cdot 5$, $150 = 2\cdot 3\cdot 5^2$, $\text{EKUK} = 2^3\cdot 3\cdot 5^2 = 600$.</p>`,
      a: String.raw`600`
    },
    {
      q: String.raw`12, 15 va 20 ning EKUKini toping.`,
      steps: String.raw`<ol class="steps"><li>$12 = 2^2\cdot 3$, $\quad 15 = 3\cdot 5$, $\quad 20 = 2^2\cdot 5$.</li><li>Barcha tub ko'paytuvchilar: 2, 3, 5. Eng katta darajalar: $2^2$, $3$, $5$.</li><li>$\text{EKUK} = 4\cdot 3\cdot 5 = 60$.</li></ol>`,
      a: String.raw`60`
    },
    {
      q: String.raw`13 va 15 ning EKUKini toping. Nima uchun javob ko'paytmaga teng?`,
      steps: String.raw`<ol class="steps"><li>13 — tub son, $15 = 3\cdot 5$. Umumiy tub ko'paytuvchi yo'q, ya'ni $\text{EKUB}(13, 15) = 1$ — sonlar o'zaro tub.</li><li>O'zaro tub sonlar EKUKi ko'paytmaga teng: $13\cdot 15 = 195$.</li></ol>`,
      a: String.raw`195`
    },
    {
      q: String.raw`$\text{EKUB}(36, 48) = 12$ ekani ma'lum. $\text{EKUK}(36, 48)$ ni formula yordamida toping.`,
      steps: String.raw`<ol class="steps"><li>$\text{EKUK} = \dfrac{36\cdot 48}{\text{EKUB}} = \dfrac{36\cdot 48}{12}$.</li><li>Avval bo'lamiz: $36 : 12 = 3$, so'ng $3\cdot 48 = 144$.</li><li>Tekshiruv: $36 = 2^2\cdot 3^2$, $48 = 2^4\cdot 3$, $\text{EKUK} = 2^4\cdot 3^2 = 144$.</li></ol>`,
      a: String.raw`144`
    },
    {
      q: String.raw`Hisoblang: $\dfrac{1}{6} + \dfrac{3}{10}$. Javobni qisqarmas kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>$\text{EKUK}(6, 10) = 30$ — umumiy maxraj.</li><li>Qo'shimcha ko'paytuvchilar: $30 : 6 = 5$, $30 : 10 = 3$.</li><li>$\dfrac{5}{30} + \dfrac{9}{30} = \dfrac{14}{30}$.</li><li>2 ga qisqartiramiz: $\dfrac{14}{30} = \dfrac{7}{15}$.</li></ol>`,
      a: String.raw`7/15`
    },
    {
      q: String.raw`Ikki natural sonning ko'paytmasi 2160 ga, EKUBi 12 ga teng. Ularning EKUKini toping.`,
      steps: String.raw`<ol class="steps"><li>Ikki son uchun $a\cdot b = \text{EKUB}\cdot\text{EKUK}$.</li><li>$2160 = 12\cdot\text{EKUK}$, demak $\text{EKUK} = 2160 : 12 = 180$.</li><li>Masalan, 36 va 60 sonlari shunday: $36\cdot 60 = 2160$, $\text{EKUB} = 12$, $\text{EKUK} = 180$.</li></ol>`,
      a: String.raw`180`
    },
    {
      q: String.raw`1-yo'nalish avtobusi bekatdan har 12 minutda, 2-yo'nalish avtobusi har 18 minutda jo'naydi. Soat 07:00 da ikkalasi birga jo'nadi. Keyingi safar ular qachon birga jo'naydi?`,
      steps: String.raw`<ol class="steps"><li>"Yana birga" — takrorlanish, demak EKUK kerak.</li><li>$12 = 2^2\cdot 3$, $18 = 2\cdot 3^2$, $\text{EKUK} = 2^2\cdot 3^2 = 36$ minut.</li><li>$07{:}00 + 36$ minut $= 07{:}36$.</li></ol>`,
      a: String.raw`07:36`
    },
    {
      q: String.raw`Ilashgan ikki tishli g'ildirakning birida 24 ta, ikkinchisida 36 ta tish bor. Boshida belgilangan ikki tish bir-biriga tegib turibdi. Ular yana uchrashguncha har bir g'ildirak necha marta aylanadi?`,
      steps: String.raw`<ol class="steps"><li>Tegishlar soni 24 ga ham, 36 ga ham karrali bo'lishi kerak: $\text{EKUK}(24, 36)$.</li><li>$24 = 2^3\cdot 3$, $36 = 2^2\cdot 3^2$, $\text{EKUK} = 2^3\cdot 3^2 = 72$ tish.</li><li>24 tishli g'ildirak: $72 : 24 = 3$ marta; 36 tishli g'ildirak: $72 : 36 = 2$ marta.</li></ol>`,
      a: String.raw`24 tishli — 3 marta, 36 tishli — 2 marta`
    },
    {
      q: String.raw`O'lchamlari 63 cm va 36 cm bo'lgan bir xil to'g'ri to'rtburchak stollar yonma-yon qo'yilib kvadrat hosil qilindi (stollar bir xil holatda turadi). (a) Kvadrat tomonining eng kichik qiymatini toping. (b) Buning uchun nechta stol kerak?`,
      steps: String.raw`<ol class="steps"><li>Kvadrat tomoni 63 ga ham, 36 ga ham karrali: $63 = 3^2\cdot 7$, $36 = 2^2\cdot 3^2$, $\text{EKUK} = 2^2\cdot 3^2\cdot 7 = 252$ cm.</li><li>Bir tomon bo'ylab $252 : 63 = 4$ ta stol, ikkinchi tomon bo'ylab $252 : 36 = 7$ ta stol.</li><li>Jami $4\cdot 7 = 28$ ta stol.</li></ol>`,
      a: String.raw`(a) 252 cm; (b) 28 ta`
    },
    {
      q: String.raw`Savatdagi olmalarni 3 nafar o'quvchiga teng bo'lishsa, 2 ta olma ortadi; 5 nafar o'quvchiga teng bo'lishsa, 4 ta olma ortadi. Savatda eng kamida nechta olma bor?`,
      steps: String.raw`<ol class="steps"><li>Ikkala qoldiq ham bo'luvchidan 1 ta kam (2 = 3 − 1, 4 = 5 − 1).</li><li>Demak, $n + 1$ soni 3 ga ham, 5 ga ham bo'linadi. Eng kichigi: $\text{EKUK}(3, 5) = 15$.</li><li>$n = 15 - 1 = 14$. Tekshiruv: $14 = 3\cdot 4 + 2$, $14 = 5\cdot 2 + 4$.</li></ol>`,
      a: String.raw`14`
    }
  ],
  homework: [
    { q: String.raw`6 va 8 ning EKUKini toping.`, a: ["24"], hint: String.raw`8 ning karralilarini yozib, 6 ga bo'linadiganini qidiring.` },
    { q: String.raw`12 va 15 ning EKUKini toping.`, a: ["60"] },
    { q: String.raw`6 va 28 ning EKUKini toping.`, a: ["84"] },
    { q: String.raw`23 va 32 ning EKUKini toping.`, a: ["736"], hint: String.raw`Sonlar o'zaro tubmi?` },
    { q: String.raw`60 va 75 ning EKUKini toping.`, a: ["300"] },
    { q: String.raw`59 va 118 ning EKUKini toping.`, a: ["118"], hint: String.raw`Katta son kichigiga bo'linmaydimi?` },
    { q: String.raw`65 va 91 ning EKUKini toping.`, a: ["455"] },
    { q: String.raw`9, 12 va 30 ning EKUKini toping.`, a: ["180"] },
    { q: String.raw`13, 14 va 15 ning EKUKini toping.`, a: ["2730"] },
    { q: String.raw`28, 42 va 105 ning EKUKini toping.`, a: ["420"] },
    { q: String.raw`22, 132 va 253 ning EKUKini toping.`, a: ["3036"] },
    { q: String.raw`1 dan 10 gacha bo'lgan barcha natural sonlarga bo'linadigan eng kichik natural sonni toping.`, a: ["2520"] },
    { q: String.raw`$2^3\cdot 3\cdot 5$ va $2\cdot 3^2\cdot 7$ sonlarining EKUKini toping. Javobni tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan 2^3*5).`, a: ["2^3*3^2*5*7"] },
    { q: String.raw`$2^4\cdot 3^5\cdot 5^3\cdot 7^2$ va $2^3\cdot 3^6\cdot 5\cdot 7^8$ sonlarining EKUKini toping. Javobni tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan 2^3*5).`, a: ["2^4*3^6*5^3*7^8"] },
    { q: String.raw`Ikki sonning EKUBi 6 ga, ko'paytmasi 1080 ga teng. Ularning EKUKini toping.`, a: ["180"], hint: String.raw`$a\cdot b = \text{EKUB}\cdot\text{EKUK}$.` },
    { q: String.raw`Ikki sonning EKUBi 21 ga, EKUKi 630 ga teng. Sonlardan biri 105. Ikkinchi sonni toping.`, a: ["126"] },
    { q: String.raw`Ikki o'zaro tub sonning ko'paytmasi 221 ga teng. Ularning EKUKini toping.`, a: ["221"] },
    { q: String.raw`8 va 27 sonlari o'zaro tubmi? (ha yoki yo'q deb yozing)`, a: ["ha"] },
    { q: String.raw`$\dfrac{5}{6}$ va $\dfrac{3}{8}$ kasrlarining eng kichik umumiy maxrajini toping.`, a: ["24"] },
    { q: String.raw`Hisoblang: $\dfrac{7}{12} + \dfrac{5}{18}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/7).`, a: ["31/36"] },
    { q: String.raw`Hisoblang: $\dfrac{3}{10} + \dfrac{4}{15}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/7).`, a: ["17/30"] },
    { q: String.raw`Hisoblang: $\dfrac{5}{8} - \dfrac{1}{6}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/7).`, a: ["11/24"] },
    { q: String.raw`Hisoblang: $\dfrac{1}{4} + \dfrac{1}{6} + \dfrac{1}{9}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/7).`, a: ["19/36"] },
    { q: String.raw`4, 6 va 8 sonlari uchun $4\cdot 6\cdot 8 = \text{EKUB}(4,6,8)\cdot\text{EKUK}(4,6,8)$ tenglik to'g'rimi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"], hint: String.raw`Ikkala tomonni alohida hisoblang.` },
    { q: String.raw`Bir mayoq har 10 sekundda, ikkinchisi har 15 sekundda chaqnaydi. Hozir ular birga chaqnadi. Necha sekunddan keyin yana birga chaqnaydi?`, a: ["30"] },
    { q: String.raw`Durdonaning har 6 kunda musiqa darsi, har 4 kunda suzish darsi, har 8 kunda raqs darsi bor. 1-aprel kuni uchala dars bir kunda bo'ldi. Aprelning qaysi sanasida yana uchalasi bir kunda bo'ladi? (faqat sanani son bilan yozing)`, a: ["25"], hint: String.raw`1-apreldan necha kun o'tishini toping va 1 ga qo'shing.` },
    { q: String.raw`A, B va D avtobuslar bekatga mos ravishda har 20, 30 va 45 minutda keladi. Ular 08:30 da birga kelgan. Keyingi safar qachon uchalasi birga keladi? (soat:minut ko'rinishida, masalan 09:05)`, a: ["11:30", "11.30"] },
    { q: String.raw`Ikki dron aylana bo'ylab bir nuqtadan, bir vaqtda, bir yo'nalishda uchdi. Ular to'liq aylanani mos ravishda 48 va 56 sekundda bosib o'tadi. Necha sekunddan keyin ular boshlang'ich nuqtada birinchi marta birga bo'ladi?`, a: ["336"] },
    { q: String.raw`Biologiya darsligining qalinligi 20 mm, matematika darsligining qalinligi 28 mm. Har bir fan darsliklari alohida taxlanadi va ikkala taxlam balandligi bir xil bo'lishi kerak. Taxlamning eng kichik balandligi necha mm?`, a: ["140"] },
    { q: String.raw`Ilashgan ikki tishli g'ildirakning kattasida 20 ta, kichigida 16 ta tish bor. Belgilangan X va Y tishlar yana uchrashguncha kichik g'ildirak necha marta aylanadi?`, a: ["5"] },
    { q: String.raw`O'lchamlari 56 cm va 42 cm bo'lgan bir xil stollar bir xil holatda yonma-yon qo'yilib, eng kichik kvadrat hosil qilindi. Buning uchun nechta stol kerak bo'ldi?`, a: ["12"], hint: String.raw`Avval kvadrat tomonini toping, so'ng har bir tomonga nechta stol sig'ishini hisoblang.` },
    { q: String.raw`Kenguru sonlar o'qida 0 dan boshlab o'ngga har safar 6 birlik, quyon esa 9 birlik sakraydi. 0 dan keyin ikkalasi ham tushadigan birinchi nuqtani toping.`, a: ["18"] },
    { q: String.raw`Oldingi masaladagi kenguru va quyon 0 dan 100 gacha (100 ham kiradi) sakraydi. 0 dan tashqari nechta nuqtaga ikkalasi ham tushadi?`, a: ["5"] },
    { q: String.raw`Uch g'ildirakli velosiped old g'ildiragi aylanasining uzunligi 60 cm, orqa g'ildiraklariniki 45 cm. Old g'ildirakdagi P nuqta va orqa g'ildirakdagi Q nuqta yerga tegib turibdi. Velosiped kamida necha cm yurganda P va Q yana bir vaqtda yerga tegadi?`, a: ["180"] },
    { q: String.raw`36 ta qalam va 48 ta daftardan eng ko'p nechta bir xil sovg'a tayyorlash mumkinligini topish uchun EKUB yoki EKUK kerakmi? (ekub yoki ekuk deb yozing)`, a: ["ekub"] },
    { q: String.raw`Bir sport zali har 4 kunda, ikkinchisi har 6 kunda tozalanadi. Bugun ikkalasi tozalandi. Qachon yana bir kunda tozalanishini topish uchun EKUB yoki EKUK kerakmi? (ekub yoki ekuk deb yozing)`, a: ["ekuk"] },
    { q: String.raw`★ 15, 20 va 24 ga bir vaqtda bo'linadigan eng katta uch xonali sonni toping.`, a: ["960"], hint: String.raw`Bunday sonlar EKUKning karralilari bo'ladi.` },
    { q: String.raw`★ 1628 ga qo'shilganda yig'indi 4, 5 va 16 ga bo'linadigan eng kichik natural sonni toping.`, a: ["52"] },
    { q: String.raw`★ Natural son 2, 3, 4, 5 va 6 ga bo'linganda har safar 1 qoldiq qoladi, 7 ga esa qoldiqsiz bo'linadi. Bunday eng kichik sonni toping.`, a: ["301"], hint: String.raw`Sondan 1 ni ayirsangiz, u nimaga bo'linadi?` },
    { q: String.raw`★ Ikki natural sonning ko'paytmasi ham, EKUKi ham 30 ga teng. Bu sonlar yig'indisining eng kichik qiymatini toping.`, a: ["11"], hint: String.raw`Ko'paytma EKUKga teng bo'lsa, sonlar qanday bo'ladi?` }
  ],
  test: [
    {
      q: String.raw`6 va 9 ning EKUKi nechaga teng?`,
      o: [String.raw`3`, String.raw`18`, String.raw`54`, String.raw`36`],
      c: 1,
      e: String.raw`$6 = 2\cdot 3$, $9 = 3^2$, $\text{EKUK} = 2\cdot 3^2 = 18$. 3 — bu EKUB, 54 — ko'paytma (sonlar o'zaro tub emas).`
    },
    {
      q: String.raw`Quyidagilardan qaysi biri 8 ning karralisi emas?`,
      o: [String.raw`16`, String.raw`24`, String.raw`36`, String.raw`40`],
      c: 2,
      e: String.raw`$36 : 8 = 4$ (qoldiq 4), ya'ni 36 soni 8 ga bo'linmaydi. Qolganlari: $16 = 8\cdot 2$, $24 = 8\cdot 3$, $40 = 8\cdot 5$.`
    },
    {
      q: String.raw`7 va 9 ning EKUKini toping.`,
      o: [String.raw`63`, String.raw`16`, String.raw`1`, String.raw`126`],
      c: 0,
      e: String.raw`7 va 9 o'zaro tub, shuning uchun EKUK ko'paytmaga teng: $7\cdot 9 = 63$.`
    },
    {
      q: String.raw`$2^3\cdot 3$ va $2\cdot 3^2\cdot 5$ sonlarining EKUKi qaysi?`,
      o: [String.raw`$2\cdot 3$`, String.raw`$2^4\cdot 3^3\cdot 5$`, String.raw`$2\cdot 3\cdot 5$`, String.raw`$2^3\cdot 3^2\cdot 5$`],
      c: 3,
      e: String.raw`Barcha tub ko'paytuvchilar eng katta darajasi bilan olinadi: $2^3$, $3^2$, $5$. $2\cdot 3$ — EKUB, $2^4\cdot 3^3\cdot 5$ — ko'paytma.`
    },
    {
      q: String.raw`Ikki sonning EKUBi 6 ga, ko'paytmasi 432 ga teng. Ularning EKUKi nechaga teng?`,
      o: [String.raw`2592`, String.raw`72`, String.raw`438`, String.raw`12`],
      c: 1,
      e: String.raw`$a\cdot b = \text{EKUB}\cdot\text{EKUK}$, demak $\text{EKUK} = 432 : 6 = 72$.`
    },
    {
      q: String.raw`$\dfrac{5}{12} + \dfrac{7}{18}$ yig'indini hisoblang.`,
      o: [String.raw`$\dfrac{12}{30}$`, String.raw`$\dfrac{12}{36}$`, String.raw`$\dfrac{29}{72}$`, String.raw`$\dfrac{29}{36}$`],
      c: 3,
      e: String.raw`$\text{EKUK}(12, 18) = 36$: $\dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}$. Suratlar va maxrajlarni alohida qo'shish ($\dfrac{12}{30}$) — qo'pol xato.`
    },
    {
      q: String.raw`Qaysi masala EKUK yordamida yechiladi?`,
      o: [String.raw`Ikki chiroq har 8 va 12 sekundda yonadi; qachon yana birga yonadi?`, String.raw`24 ta olma va 36 ta nokni eng ko'p nechta bir xil savatga solish mumkin?`, String.raw`18 m va 30 m arqonni eng uzun teng bo'laklarga qirqing.`, String.raw`40 ta o'g'il va 32 ta qizni eng ko'p nechta teng guruhga ajratish mumkin?`],
      c: 0,
      e: String.raw`"Yana birga" — takrorlanish, bu EKUK. Qolgan uchtasida narsalar teng bo'laklarga bo'linadi — bu EKUB.`
    },
    {
      q: String.raw`Bekatdan bir avtobus har 15 minutda, ikkinchisi har 25 minutda jo'naydi. Soat 09:00 da ikkalasi birga jo'nadi. Keyingi safar qachon birga jo'naydi?`,
      o: [String.raw`09:40`, String.raw`15:15`, String.raw`10:15`, String.raw`09:05`],
      c: 2,
      e: String.raw`$\text{EKUK}(15, 25) = 3\cdot 5^2 = 75$ minut = 1 soat 15 minut. $09{:}00 + 1{:}15 = 10{:}15$. 09:40 — davrlar yig'indisi, 09:05 — EKUB ishlatilgan.`
    },
    {
      q: String.raw`Ilashgan ikki tishli g'ildirakda 18 ta va 24 ta tish bor. Belgilangan ikki tish yana uchrashguncha 18 tishli g'ildirak necha marta aylanadi?`,
      o: [String.raw`3`, String.raw`4`, String.raw`6`, String.raw`72`],
      c: 1,
      e: String.raw`$\text{EKUK}(18, 24) = 72$ tish tegishi kerak. 18 tishli g'ildirak $72 : 18 = 4$ marta, 24 tishli esa $72 : 24 = 3$ marta aylanadi.`
    },
    {
      q: String.raw`$\text{EKUB}(12, x) = 4$ va $\text{EKUK}(12, x) = 60$. $x$ ni toping.`,
      o: [String.raw`5`, String.raw`15`, String.raw`30`, String.raw`20`],
      c: 3,
      e: String.raw`$12\cdot x = 4\cdot 60 = 240$, demak $x = 20$. Tekshiruv: $\text{EKUB}(12, 20) = 4$, $\text{EKUK}(12, 20) = 60$.`
    }
  ],
  sources: [
    "Matematika. 7-sinf, 1-qism (darslik), 1.3-bo'lim \"Eng kichik umumiy karrali (EKUK)\", 15–20-betlar",
    "Matematika. 6-sinf (darslik) — bo'linish belgilari, karralilar va EKUK mavzulari",
    "Evklid. \"Negizlar\" (Elementlar), VII kitob — sonlarning eng kichik umumiy karralisi haqidagi takliflar",
    "Vilenkin N. Ya. va boshq. Matematika. 6-sinf darsligi — \"Eng kichik umumiy karrali\" bo'limi",
    "Encyclopaedia Britannica — \"Least common multiple\" va \"Periodical cicada\" maqolalari"
  ]
};
