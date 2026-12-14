// 1-dars: Tub sonlar va tub ko'paytuvchilarga ajratish
export default {
  n: 1,
  title: "Tub sonlar va tub ko'paytuvchilarga ajratish",
  book: "M7, 2–8",
  goals: [
    "Bu darsdan keyin siz sonning bo'luvchilari va karralilarini topa olasiz hamda bo'linish belgilaridan (2, 3, 4, 5, 9, 10, 25) tez foydalana olasiz.",
    "Bu darsdan keyin siz tub va murakkab sonlarni farqlay olasiz, Eratosfen g'alviri yordamida 100 gacha tub sonlarni topa olasiz.",
    "Bu darsdan keyin siz natural ko'rsatkichli darajani (asos, ko'rsatkich, kvadrat, kub) o'qiy, yoza va hisoblay olasiz.",
    "Bu darsdan keyin siz har qanday murakkab sonni ko'paytuvchilar daraxti va ketma-ket bo'lish usuli bilan tub ko'paytuvchilarga ajratib, natijani daraja shaklida yoza olasiz.",
    "Bu darsdan keyin siz arifmetikaning asosiy teoremasini tushunasiz va tub sonlarning hayotdagi (shifrlash) ahamiyatini bilasiz."
  ],
  theory: String.raw`
<h3>Bo'luvchi va karrali — bitta tenglikning ikki tomoni</h3>
<p>Bu bobda "son" deganda natural sonlarni (1, 2, 3, 4, …) va nolni nazarda tutamiz. Keling, oddiy tenglikdan boshlaymiz: $12 = 3 \cdot 4$. Bu bitta tenglik bizga ikki xil gapni aytadi:</p>
<ul>
<li>3 va 4 — <b>12 ning bo'luvchilari</b> (12 ularning har biriga qoldiqsiz bo'linadi);</li>
<li>12 — <b>3 ning ham, 4 ning ham karralisi</b> (12 ni 3 ni yoki 4 ni natural songa ko'paytirib hosil qilish mumkin).</li>
</ul>
<div class="box def"><b>Ta'rif.</b> Agar $a$ natural son $b$ natural songa qoldiqsiz bo'linsa, $b$ soni $a$ ning <b>bo'luvchisi</b> (yoki <b>ko'paytuvchisi</b>), $a$ soni esa $b$ ning <b>karralisi</b> deyiladi. Masalan, $35 : 7 = 5$ qoldiqsiz, demak 7 — 35 ning bo'luvchisi, 35 esa 7 ning karralisi.</div>
<p>Sonning karralilarini topish juda oson: uni ketma-ket 1, 2, 3, 4, … ga ko'paytiramiz. 3 ning karralilari: $3, 6, 9, 12, 15, 18, \dots$ Bu ro'yxat hech qachon tugamaydi — <b>har bir sonning karralilari cheksiz ko'p</b>.</p>
<p>Bo'luvchilar esa boshqacha: ular <b>chekli</b>, chunki sonning bo'luvchisi o'sha sondan katta bo'la olmaydi. Bo'luvchilarni adashmasdan topishning eng yaxshi yo'li — ularni <b>juft-juft</b> qilib izlash: sonni ikki natural sonning ko'paytmasi shaklida barcha usullarda yozamiz.</p>
<div class="box ex"><b>1-misol.</b> 36 ning barcha bo'luvchilarini toping.
<ol class="steps">
<li>36 ni ko'paytma shaklida yozamiz, chap ko'paytuvchini 1 dan boshlab oshirib boramiz: $36 = 1 \cdot 36 = 2 \cdot 18 = 3 \cdot 12 = 4 \cdot 9 = 6 \cdot 6$.</li>
<li>5 ga 36 bo'linmaydi, shuning uchun $5 \cdot ?$ jufti yo'q.</li>
<li>Chap ko'paytuvchi o'ng ko'paytuvchiga yetib keldi ($6 \cdot 6$) — demak, barcha juftlar topildi, keyingilari takrorlanadi ($9 \cdot 4$, $12 \cdot 3$, …).</li>
<li>Juftlardagi barcha sonlarni o'sish tartibida yozamiz (6 ni bir marta yozamiz).</li>
</ol>
<p><b>Javob:</b> 1, 2, 3, 4, 6, 9, 12, 18, 36 — jami 9 ta bo'luvchi.</p></div>
<div class="box ex"><b>2-misol.</b> 7 ning 40 dan katta va 80 dan kichik karralilarini yozing.
<ol class="steps">
<li>40 ga yaqin karralini topamiz: $7 \cdot 5 = 35 \lt 40$, $7 \cdot 6 = 42 \gt 40$. Demak, birinchisi 42.</li>
<li>Har safar 7 qo'shib boramiz: 42, 49, 56, 63, 70, 77.</li>
<li>Keyingisi $77 + 7 = 84 \gt 80$ — to'xtaymiz.</li>
</ol>
<p><b>Javob:</b> 42, 49, 56, 63, 70, 77.</p></div>
<div class="box tip"><b>Eslab qoling.</b> 1 — har qanday natural sonning bo'luvchisi. Har bir son o'zining ham bo'luvchisi, ham karralisi. 0 esa har qanday natural sonning karralisi ($0 = 5 \cdot 0$), lekin 0 ga bo'lish mumkin emas.</div>

<h3>Bo'linish belgilari — bo'lmasdan turib bo'linishni bilish</h3>
<p>Katta sonni har safar bo'lib ko'rish ko'p vaqt oladi. Lekin ko'p hollarda faqat sonning raqamlariga qarab javob berish mumkin. Bular <b>bo'linish belgilari</b> deyiladi. Ularning ko'pini oldin ham uchratgansiz; bu yerda hammasini bir jadvalga yig'amiz.</p>
<table class="tbl">
<tr><th>Bo'luvchi</th><th>Belgi (qoida)</th><th>Misol</th></tr>
<tr><td>2</td><td>Oxirgi raqami juft: 0, 2, 4, 6, 8</td><td>3 578 — ha; 4 091 — yo'q</td></tr>
<tr><td>3</td><td>Raqamlari yig'indisi 3 ga bo'linadi</td><td>5 241: $5+2+4+1=12$ — ha</td></tr>
<tr><td>4</td><td>Oxirgi ikki raqamidan tuzilgan son 4 ga bo'linadi (yoki 00)</td><td>7 316: 16 — ha; 5 422: 22 — yo'q</td></tr>
<tr><td>5</td><td>Oxirgi raqami 0 yoki 5</td><td>8 435 — ha</td></tr>
<tr><td>9</td><td>Raqamlari yig'indisi 9 ga bo'linadi</td><td>4 572: $4+5+7+2=18$ — ha</td></tr>
<tr><td>10</td><td>Oxirgi raqami 0</td><td>9 120 — ha</td></tr>
<tr><td>25</td><td>Oxirgi ikki raqami 00, 25, 50 yoki 75</td><td>3 175 — ha; 2 340 — yo'q</td></tr>
</table>
<p>Nega bu belgilar ishlaydi? Masalan, 4 ga bo'linish belgisini olaylik. Har qanday sonni "yuzlar + oxirgi ikki raqam" shaklida yozish mumkin: $7316 = 7300 + 16$. 100 soni 4 ga bo'linadi ($100 = 4 \cdot 25$), demak 7300 ham 4 ga bo'linadi. Shuning uchun butun son 4 ga bo'linishi faqat oxirgi ikki raqamga (16 ga) bog'liq. 25 uchun ham xuddi shunday, chunki $100 = 25 \cdot 4$.</p>
<p>3 va 9 belgilari esa $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$ ekanidan kelib chiqadi: har bir xona birligi 9 ga bo'linadigan sondan bittaga ko'p, shuning uchun sonning 9 ga (yoki 3 ga) bo'lingandagi qoldig'i raqamlar yig'indisining qoldig'i bilan bir xil.</p>
<div class="box ex"><b>3-misol.</b> 2 340 soni 2, 3, 4, 5, 9, 10, 25 sonlarining qaysilariga bo'linadi?
<ol class="steps">
<li>Oxirgi raqam 0 — juft, demak <b>2 ga</b>, <b>5 ga</b> va <b>10 ga</b> bo'linadi.</li>
<li>Raqamlar yig'indisi: $2 + 3 + 4 + 0 = 9$. 9 soni 3 ga ham, 9 ga ham bo'linadi — demak <b>3 ga</b> va <b>9 ga</b> bo'linadi.</li>
<li>Oxirgi ikki raqam: 40. $40 : 4 = 10$ — <b>4 ga</b> bo'linadi.</li>
<li>Oxirgi ikki raqam 40 — bu 00, 25, 50, 75 dan biri emas, demak 25 ga bo'linmaydi.</li>
</ol>
<p><b>Javob:</b> 2, 3, 4, 5, 9, 10 ga bo'linadi; 25 ga bo'linmaydi.</p></div>
<div class="box ex"><b>4-misol.</b> 7 315 soni 3 ga bo'linadimi? 5 ga-chi?
<ol class="steps">
<li>Raqamlar yig'indisi: $7 + 3 + 1 + 5 = 16$. 16 soni 3 ga bo'linmaydi — demak 7 315 ham 3 ga bo'linmaydi.</li>
<li>Oxirgi raqam 5 — demak 5 ga bo'linadi: $7315 : 5 = 1463$.</li>
</ol>
<p><b>Javob:</b> 3 ga bo'linmaydi, 5 ga bo'linadi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 3 ga bo'linishni oxirgi raqamga qarab aniqlash. 13 ning oxirgi raqami 3, lekin 13 soni 3 ga bo'linmaydi; 27 ning oxirgi raqami 7, lekin u 3 ga bo'linadi. 3 va 9 uchun doim <b>raqamlar yig'indisiga</b> qarang! Shuningdek, 9 ga bo'linadigan son albatta 3 ga ham bo'linadi, lekin aksincha emas: 12 soni 3 ga bo'linadi, 9 ga bo'linmaydi.</div>

<h3>Tub son — faqat ikkita bo'luvchisi bor son</h3>
<p>Endi 2 dan 12 gacha sonlarning bo'luvchilarini jadvalga yozib, ularni bo'luvchilari soniga qarab guruhlaymiz.</p>
<table class="tbl">
<tr><th>Son</th><th>Bo'luvchilari</th><th>Soni</th><th>Son</th><th>Bo'luvchilari</th><th>Soni</th></tr>
<tr><td>2</td><td>1, 2</td><td>2</td><td>8</td><td>1, 2, 4, 8</td><td>4</td></tr>
<tr><td>3</td><td>1, 3</td><td>2</td><td>9</td><td>1, 3, 9</td><td>3</td></tr>
<tr><td>4</td><td>1, 2, 4</td><td>3</td><td>10</td><td>1, 2, 5, 10</td><td>4</td></tr>
<tr><td>5</td><td>1, 5</td><td>2</td><td>11</td><td>1, 11</td><td>2</td></tr>
<tr><td>6</td><td>1, 2, 3, 6</td><td>4</td><td>12</td><td>1, 2, 3, 4, 6, 12</td><td>6</td></tr>
<tr><td>7</td><td>1, 7</td><td>2</td><td></td><td></td><td></td></tr>
</table>
<p>Ko'rinib turibdiki, 2, 3, 5, 7, 11 sonlarining faqat ikkitadan bo'luvchisi bor: 1 va sonning o'zi. Qolganlarida bo'luvchi ko'proq.</p>
<div class="box def"><b>Ta'rif.</b> Faqat ikkita bo'luvchiga — 1 ga va o'ziga — ega bo'lgan natural son <b>tub son</b> deyiladi. Ikkitadan ortiq bo'luvchiga ega natural son <b>murakkab son</b> deyiladi.</div>
<div class="box rule"><b>Qoida.</b> 1 soni <b>tub ham, murakkab ham emas</b>: uning bor-yo'g'i bitta bo'luvchisi bor (o'zi). 0 ham tub ham, murakkab ham emas. 1 dan katta har bir natural son yo tub, yo murakkab bo'ladi — uchinchi holat yo'q, ikkalasi bir vaqtda ham bo'lmaydi.</div>
<p>Nega 1 ni tub sonlarga qo'shmaymiz? Agar 1 tub bo'lganda, quyida o'rganadigan "tub ko'paytuvchilarga ajratish yagona" degan muhim qoida buzilar edi: $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$ — cheksiz ko'p "ajratish" paydo bo'lardi. Matematiklar shu sababli 1 ni alohida, maxsus son deb kelishib olgan.</p>
<div class="box tip"><b>Eslab qoling.</b> 2 — <b>yagona juft tub son</b>. 2 dan katta har qanday juft son 2 ga bo'linadi, demak uning kamida uchta bo'luvchisi bor (1, 2 va o'zi) — u murakkab. Shuningdek, 5 dan katta va 5 bilan tugaydigan son ham murakkab.</div>
<p><b>Sonning tub ekanini qanday tekshiramiz?</b> Uni o'zidan kichik tub sonlarga — 2, 3, 5, 7, 11, 13, … ga — bo'lib ko'ramiz. Agar birortasiga bo'linsa, son murakkab. Lekin hamma tub sonlarni tekshirish shart emas! Agar $n = a \cdot b$ bo'lsa, $a$ va $b$ dan biri albatta "kichik" bo'ladi: ikkalasi ham $\sqrt{n}$ dan katta bo'lsa, ko'paytma $n$ dan oshib ketardi. Shuning uchun quyidagi qoida o'rinli.</p>
<div class="box rule"><b>Qoida.</b> $n$ sonining tub ekanini bilish uchun uni faqat <b>kvadrati $n$ dan oshmaydigan</b> tub sonlarga ($p \cdot p \le n$) bo'lib ko'rish yetarli. Agar ularning hech biriga bo'linmasa, $n$ — tub son.</div>
<div class="box ex"><b>5-misol.</b> 143 tub sonmi?
<ol class="steps">
<li>Qaysi tub sonlargacha tekshiramiz: $11 \cdot 11 = 121 \le 143$, $13 \cdot 13 = 169 \gt 143$. Demak, 2, 3, 5, 7, 11 ni tekshirish yetarli.</li>
<li>2 ga: oxirgi raqam 3 — toq, bo'linmaydi. 3 ga: $1+4+3=8$ — bo'linmaydi. 5 ga: oxiri 0 yoki 5 emas — bo'linmaydi.</li>
<li>7 ga: $7 \cdot 20 = 140$, qoldiq 3 — bo'linmaydi.</li>
<li>11 ga: $11 \cdot 13 = 143$ — bo'linadi!</li>
</ol>
<p><b>Javob:</b> 143 — murakkab son, uning bo'luvchilari: 1, 11, 13, 143.</p></div>
<div class="box ex"><b>6-misol.</b> 97 tub sonmi?
<ol class="steps">
<li>$7 \cdot 7 = 49 \le 97$, $11 \cdot 11 = 121 \gt 97$. Demak, faqat 2, 3, 5, 7 ni tekshiramiz.</li>
<li>2 ga — toq son, yo'q. 3 ga — $9 + 7 = 16$, yo'q. 5 ga — oxiri 7, yo'q.</li>
<li>7 ga: $7 \cdot 13 = 91$, $7 \cdot 14 = 98$ — 97 ular orasida, bo'linmaydi.</li>
</ol>
<p><b>Javob:</b> 97 — tub son.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Toq son — demak tub" deb o'ylash. 9, 15, 21, 27, 33, 49, 51, 57, 87, 91 — bularning hammasi toq, lekin murakkab: $51 = 3 \cdot 17$, $57 = 3 \cdot 19$, $91 = 7 \cdot 13$. Ayniqsa 51, 57 va 91 ko'p adashtiradi — ularni yodda tuting.</div>

<h3>Eratosfen g'alviri — tub sonlarni "elab" ajratish</h3>
<p>Ko'p sonlarni birma-bir tekshirish zerikarli. Qadimgi yunon olimi Eratosfen bir vaqtning o'zida barcha tub sonlarni topadigan aqlli usul o'ylab topgan. U <b>Eratosfen g'alviri</b> deyiladi: xuddi g'alvir unni kepakdan ajratganidek, bu usul murakkab sonlarni "elab tashlaydi", g'alvirda faqat tub sonlar qoladi.</p>
<div class="box rule"><b>Qoida.</b> 1 dan 100 gacha tub sonlarni topish tartibi:
<ol>
<li>1 dan 100 gacha sonlarni 10 tadan qatorlab jadvalga yozing. 1 ni o'chiring — u tub emas.</li>
<li>2 ni aylana ichiga oling (tub). 2 dan keyingi barcha 2 ning karralilarini o'chiring: 4, 6, 8, …, 100.</li>
<li>O'chirilmagan keyingi son — 3. Uni aylanaga oling va 3 ning hali o'chirilmagan karralilarini o'chiring: 9, 15, 21, …</li>
<li>Keyingi o'chirilmagan son — 5. Aylanaga oling, 5 ning karralilarini o'chiring: 25, 35, 55, 65, 85, 95.</li>
<li>Keyingisi — 7. Aylanaga oling, 7 ning karralilarini o'chiring: 49, 77, 91.</li>
<li>Keyingi son 11, lekin $11 \cdot 11 = 121 \gt 100$ — endi o'chiradigan narsa qolmadi. O'chirilmagan barcha sonlar — tub sonlar!</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 520 600" role="img" aria-label="Eratosfen g'alviri: 1 dan 100 gacha sonlar, tub sonlar ajratilgan"><rect x="23" y="23" width="42" height="42" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/><text x="44" y="50" text-anchor="middle" fill="currentColor" font-size="16">1</text><rect x="71" y="23" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="92" y="50" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">2</text><rect x="119" y="23" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="50" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">3</text><rect x="167" y="23" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="50" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">4</text><line x1="174" y1="58" x2="202" y2="30" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="23" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="236" y="50" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">5</text><rect x="263" y="23" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="50" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">6</text><line x1="270" y1="58" x2="298" y2="30" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="23" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="50" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">7</text><rect x="359" y="23" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="50" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">8</text><line x1="366" y1="58" x2="394" y2="30" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="23" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="428" y="50" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">9</text><line x1="414" y1="58" x2="442" y2="30" stroke="var(--red)" stroke-width="1.5"/><rect x="455" y="23" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="50" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">10</text><line x1="462" y1="58" x2="490" y2="30" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="71" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="44" y="98" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">11</text><rect x="71" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">12</text><line x1="78" y1="106" x2="106" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="71" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="98" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">13</text><rect x="167" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">14</text><line x1="174" y1="106" x2="202" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">15</text><line x1="222" y1="106" x2="250" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">16</text><line x1="270" y1="106" x2="298" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="71" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="98" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">17</text><rect x="359" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">18</text><line x1="366" y1="106" x2="394" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="71" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="428" y="98" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">19</text><rect x="455" y="71" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="98" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">20</text><line x1="462" y1="106" x2="490" y2="78" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="44" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">21</text><line x1="30" y1="154" x2="58" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="71" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">22</text><line x1="78" y1="154" x2="106" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="119" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="146" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">23</text><rect x="167" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">24</text><line x1="174" y1="154" x2="202" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">25</text><line x1="222" y1="154" x2="250" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">26</text><line x1="270" y1="154" x2="298" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="332" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">27</text><line x1="318" y1="154" x2="346" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="359" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">28</text><line x1="366" y1="154" x2="394" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="119" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="428" y="146" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">29</text><rect x="455" y="119" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="146" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">30</text><line x1="462" y1="154" x2="490" y2="126" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="167" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="44" y="194" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">31</text><rect x="71" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">32</text><line x1="78" y1="202" x2="106" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="140" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">33</text><line x1="126" y1="202" x2="154" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="167" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">34</text><line x1="174" y1="202" x2="202" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">35</text><line x1="222" y1="202" x2="250" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">36</text><line x1="270" y1="202" x2="298" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="167" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="194" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">37</text><rect x="359" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">38</text><line x1="366" y1="202" x2="394" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="428" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">39</text><line x1="414" y1="202" x2="442" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="455" y="167" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="194" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">40</text><line x1="462" y1="202" x2="490" y2="174" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="215" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="44" y="242" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">41</text><rect x="71" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">42</text><line x1="78" y1="250" x2="106" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="215" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="242" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">43</text><rect x="167" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">44</text><line x1="174" y1="250" x2="202" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">45</text><line x1="222" y1="250" x2="250" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">46</text><line x1="270" y1="250" x2="298" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="215" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="242" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">47</text><rect x="359" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">48</text><line x1="366" y1="250" x2="394" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="428" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">49</text><line x1="414" y1="250" x2="442" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="455" y="215" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="242" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">50</text><line x1="462" y1="250" x2="490" y2="222" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="44" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">51</text><line x1="30" y1="298" x2="58" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="71" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">52</text><line x1="78" y1="298" x2="106" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="263" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="290" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">53</text><rect x="167" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">54</text><line x1="174" y1="298" x2="202" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">55</text><line x1="222" y1="298" x2="250" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">56</text><line x1="270" y1="298" x2="298" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="332" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">57</text><line x1="318" y1="298" x2="346" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="359" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">58</text><line x1="366" y1="298" x2="394" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="263" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="428" y="290" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">59</text><rect x="455" y="263" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="290" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">60</text><line x1="462" y1="298" x2="490" y2="270" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="311" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="44" y="338" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">61</text><rect x="71" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">62</text><line x1="78" y1="346" x2="106" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="140" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">63</text><line x1="126" y1="346" x2="154" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="167" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">64</text><line x1="174" y1="346" x2="202" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">65</text><line x1="222" y1="346" x2="250" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">66</text><line x1="270" y1="346" x2="298" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="311" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="338" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">67</text><rect x="359" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">68</text><line x1="366" y1="346" x2="394" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="428" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">69</text><line x1="414" y1="346" x2="442" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="455" y="311" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="338" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">70</text><line x1="462" y1="346" x2="490" y2="318" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="359" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="44" y="386" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">71</text><rect x="71" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">72</text><line x1="78" y1="394" x2="106" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="359" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="386" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">73</text><rect x="167" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">74</text><line x1="174" y1="394" x2="202" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">75</text><line x1="222" y1="394" x2="250" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">76</text><line x1="270" y1="394" x2="298" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="332" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">77</text><line x1="318" y1="394" x2="346" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="359" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">78</text><line x1="366" y1="394" x2="394" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="359" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="428" y="386" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">79</text><rect x="455" y="359" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="386" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">80</text><line x1="462" y1="394" x2="490" y2="366" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="44" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">81</text><line x1="30" y1="442" x2="58" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="71" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">82</text><line x1="78" y1="442" x2="106" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="407" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="140" y="434" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">83</text><rect x="167" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">84</text><line x1="174" y1="442" x2="202" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">85</text><line x1="222" y1="442" x2="250" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">86</text><line x1="270" y1="442" x2="298" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="332" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">87</text><line x1="318" y1="442" x2="346" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="359" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">88</text><line x1="366" y1="442" x2="394" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="407" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="428" y="434" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">89</text><rect x="455" y="407" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="434" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">90</text><line x1="462" y1="442" x2="490" y2="414" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="44" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">91</text><line x1="30" y1="490" x2="58" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="71" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="92" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">92</text><line x1="78" y1="490" x2="106" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="119" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="140" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">93</text><line x1="126" y1="490" x2="154" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="167" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="188" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">94</text><line x1="174" y1="490" x2="202" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="215" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="236" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">95</text><line x1="222" y1="490" x2="250" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="263" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="284" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">96</text><line x1="270" y1="490" x2="298" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="311" y="455" width="42" height="42" rx="6" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="332" y="482" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">97</text><rect x="359" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="380" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">98</text><line x1="366" y1="490" x2="394" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="407" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="428" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">99</text><line x1="414" y1="490" x2="442" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="455" y="455" width="42" height="42" rx="6" fill="none" stroke="var(--line)" stroke-width="1"/><text x="476" y="482" text-anchor="middle" fill="currentColor" font-size="16" opacity="0.5">100</text><line x1="462" y1="490" x2="490" y2="462" stroke="var(--red)" stroke-width="1.5"/><rect x="23" y="523" width="30" height="30" rx="5" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><text x="62" y="544" fill="currentColor" font-size="15">tub son</text><rect x="153" y="523" width="30" height="30" rx="5" fill="none" stroke="var(--line)" stroke-width="1"/><line x1="159" y1="548" x2="178" y2="528" stroke="var(--red)" stroke-width="1.5"/><text x="192" y="544" fill="currentColor" font-size="15">o'chirilgan (murakkab)</text><rect x="373" y="523" width="30" height="30" rx="5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/><text x="412" y="544" fill="currentColor" font-size="15">1 — alohida</text><text x="20" y="585" fill="currentColor" font-size="15">O'chirish tartibi: 2 ning, 3 ning, 5 ning, 7 ning karralilari.</text></svg><figcaption>Eratosfen g'alviri: ko'k ramkadagi sonlar — tub sonlar (jami 25 ta), qizil chiziq bilan o'chirilganlar — murakkab sonlar, punktir ramkadagi 1 — na tub, na murakkab.</figcaption></figure>
<p>Nega 7 dan keyin to'xtash mumkin? Chunki 100 gacha bo'lgan har bir murakkab sonning kamida bitta tub bo'luvchisi 10 dan kichik (yuqoridagi $p \cdot p \le n$ qoidasi). 10 dan kichik tub sonlar esa faqat 2, 3, 5, 7. Ularning karralilari o'chirilgach, murakkab sonlar qolmaydi.</p>
<div class="box tip"><b>Eslab qoling.</b> Har bir yangi tub son $p$ uchun o'chirishni $p \cdot p$ dan boshlash mumkin: masalan, 7 uchun 14, 21, 28, 35, 42 allaqachon o'chirilgan (ular 2, 3 yoki 5 ga ham bo'linadi), birinchi yangi o'chiriladigan son — $7 \cdot 7 = 49$.</div>
<div class="box fact"><b>Tarixdan.</b> Eratosfen (taxminan miloddan avvalgi 276–194-yillar) Kirena shahrida tug'ilgan va mashhur Iskandariya kutubxonasining mudiri bo'lgan. U faqat tub sonlar bilan emas, balki Yer aylanasining uzunligini hisoblagani bilan ham mashhur: ikki shahardagi quyosh soyalari farqidan foydalanib, Yer aylanasini hayratlanarli darajada aniq topgan. Uning g'alvir usuli 2000 yildan ortiq vaqt o'tsa ham kompyuter dasturlarida hali ham qo'llanadi.</div>

<h3>100 gacha bo'lgan 25 ta tub son</h3>
<p>G'alvir natijasini o'nliklar bo'yicha jadvalga joylaymiz. Bu jadvalni yod olish shart emas, lekin 50 gacha tub sonlarni tez tanib olish juda foydali.</p>
<table class="tbl">
<tr><th>Oraliq</th><th>Tub sonlar</th><th>Soni</th></tr>
<tr><td>1–10</td><td>2, 3, 5, 7</td><td>4</td></tr>
<tr><td>11–20</td><td>11, 13, 17, 19</td><td>4</td></tr>
<tr><td>21–30</td><td>23, 29</td><td>2</td></tr>
<tr><td>31–40</td><td>31, 37</td><td>2</td></tr>
<tr><td>41–50</td><td>41, 43, 47</td><td>3</td></tr>
<tr><td>51–60</td><td>53, 59</td><td>2</td></tr>
<tr><td>61–70</td><td>61, 67</td><td>2</td></tr>
<tr><td>71–80</td><td>71, 73, 79</td><td>3</td></tr>
<tr><td>81–90</td><td>83, 89</td><td>2</td></tr>
<tr><td>91–100</td><td>97</td><td>1</td></tr>
</table>
<p>Jadvaldan bir nechta qiziq kuzatuvlar:</p>
<ul>
<li>Tub sonlar 1–50 oralig'ida 15 ta, 51–100 oralig'ida esa faqat 10 ta. Sonlar kattalashgan sari tub sonlar <b>siyraklashadi</b>, lekin hech qachon tugamaydi (buni keyinroq isbotlaymiz).</li>
<li>2 va 5 dan boshqa barcha tub sonlar 1, 3, 7 yoki 9 raqami bilan tugaydi.</li>
<li>Farqi 2 ga teng tub sonlar juftlari ko'p uchraydi: (3; 5), (5; 7), (11; 13), (17; 19), (29; 31), (41; 43), (59; 61), (71; 73). Ular <b>egizak tub sonlar</b> deyiladi. Egizak tub sonlar cheksiz ko'pmi — bu hali hech kim yecha olmagan mashhur muammo!</li>
<li>Ketma-ket kelgan ikkita natural son ikkalasi ham tub bo'lgan yagona juftlik — (2; 3). Boshqa har qanday ikki ketma-ket sondan biri juft va 2 dan katta, demak murakkab.</li>
</ul>

<h3>Daraja — bir xil ko'paytuvchilarni qisqa yozish</h3>
<p>Tub ko'paytuvchilarga ajratganda ko'pincha bir xil son bir necha marta takrorlanadi: $280 = 2 \cdot 2 \cdot 2 \cdot 5 \cdot 7$. Bir xil ko'paytuvchilarni qisqa yozish uchun <b>daraja</b> belgisidan foydalanamiz: $2 \cdot 2 \cdot 2 = 2^3$. Shunda $280 = 2^3 \cdot 5 \cdot 7$.</p>
<div class="box def"><b>Ta'rif.</b> $a$ sonining $n$-<b>darajasi</b> deb $n$ ta $a$ ning ko'paytmasiga aytiladi: $$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ ta}}$$ Bu yerda $a$ — <b>daraja asosi</b>, $n$ — <b>daraja ko'rsatkichi</b> (natural son). Ko'rsatkich asos o'z-o'ziga necha marta ko'paytuvchi bo'lib kelishini bildiradi. Kelishuvga ko'ra $a^1 = a$.</div>
<figure class="fig"><svg viewBox="0 0 640 190" role="img" aria-label="2 ning 5-darajasi: asos 2, ko'rsatkich 5, qiymati 32">
<text x="175" y="125" fill="currentColor" font-size="84" font-weight="700">2</text>
<text x="226" y="72" fill="var(--red)" font-size="44" font-weight="700">5</text>
<line x1="150" y1="160" x2="185" y2="128" stroke="currentColor" stroke-width="1.5"/>
<text x="20" y="178" fill="currentColor" font-size="16">daraja asosi</text>
<line x1="300" y1="38" x2="258" y2="48" stroke="var(--red)" stroke-width="1.5"/>
<text x="305" y="40" fill="var(--red)" font-size="16">daraja ko'rsatkichi</text>
<text x="290" y="112" fill="currentColor" font-size="28">= 2 · 2 · 2 · 2 · 2 = 32</text>
<text x="300" y="150" fill="currentColor" font-size="16">5 ta ikki o'zaro ko'paytiriladi</text>
</svg><figcaption>$2^5$ yozuvi "ikkining beshinchi darajasi" deb o'qiladi: asos 2, ko'rsatkich 5, qiymat 32.</figcaption></figure>
<p>Ikkinchi va uchinchi darajalarning maxsus nomlari bor:</p>
<ul>
<li>$a^2$ — <b>$a$ ning kvadrati</b>. Masalan, $7^2 = 49$ — "yettining kvadrati". Tomoni 7 sm bo'lgan kvadratning yuzi aynan $7^2 = 49$ sm² — nomi shundan.</li>
<li>$a^3$ — <b>$a$ ning kubi</b>. Masalan, $4^3 = 64$ — "to'rtning kubi". Qirrasi 4 sm bo'lgan kubning hajmi $4^3 = 64$ sm³.</li>
</ul>
<table class="tbl">
<tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>$2^n$</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1024</td></tr>
<tr><td>$3^n$</td><td>3</td><td>9</td><td>27</td><td>81</td><td>243</td><td>729</td><td></td><td></td><td></td><td></td></tr>
<tr><td>$5^n$</td><td>5</td><td>25</td><td>125</td><td>625</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>$10^n$</td><td>10</td><td>100</td><td>1000</td><td>10 000</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</table>
<div class="box ex"><b>7-misol.</b> Hisoblang: a) $3^4$; b) $2^3 \cdot 5^2$.
<ol class="steps">
<li>a) $3^4 = 3 \cdot 3 \cdot 3 \cdot 3$. Ketma-ket: $3 \cdot 3 = 9$, $9 \cdot 3 = 27$, $27 \cdot 3 = 81$.</li>
<li>b) Avval darajalarni hisoblaymiz: $2^3 = 8$, $5^2 = 25$.</li>
<li>Keyin ko'paytiramiz: $8 \cdot 25 = 200$.</li>
</ol>
<p><b>Javob:</b> a) 81; b) 200.</p></div>
<div class="box ex"><b>8-misol.</b> Daraja shaklida yozing: $5 \cdot 5 \cdot 13 \cdot 5 \cdot 13 \cdot 37$.
<ol class="steps">
<li>Bir xil ko'paytuvchilarni yonma-yon qo'yamiz (ko'paytuvchilar o'rnini almashtirish mumkin): $5 \cdot 5 \cdot 5 \cdot 13 \cdot 13 \cdot 37$.</li>
<li>Har bir son necha marta qatnashganini sanaymiz: 5 — uch marta, 13 — ikki marta, 37 — bir marta.</li>
</ol>
<p><b>Javob:</b> $5^3 \cdot 13^2 \cdot 37$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Darajani ko'paytirish bilan adashtirish: $2^4 \ne 2 \cdot 4$! To'g'risi: $2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16$, $2 \cdot 4$ esa 8. Xuddi shunday, $3^2 = 9$, $3 \cdot 2 = 6$ emas. Yana bir xato: $1^{100}$ ni 100 deb yozish — aslida $1^{100} = 1$.</div>
<div class="box tip"><b>Eslab qoling.</b> Ifodada daraja bo'lsa, avval daraja hisoblanadi, keyin ko'paytirish va bo'lish, eng oxirida qo'shish va ayirish: $2 + 3^2 = 2 + 9 = 11$ (25 emas!).</div>

<h3>Ko'paytuvchilar daraxti — sonni "shoxlarga" bo'lib, tub sonlarga yetish</h3>
<p>Murakkab sonni ikki ko'paytuvchiga ajratish mumkin. Ularning har birini, agar murakkab bo'lsa, yana ajratamiz. Va hokazo — toki barcha "barglar" tub son bo'lguncha.</p>
<div class="box def"><b>Ta'rif.</b> Murakkab sonni tub ko'paytuvchilarning ko'paytmasi shaklida yozish <b>tub ko'paytuvchilarga ajratish</b> (yoyish) deyiladi. Masalan, $30 = 2 \cdot 3 \cdot 5$; 2, 3 va 5 — 30 ning <b>tub ko'paytuvchilari</b>.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "30 ning ko'paytuvchilari" va "30 ning tub ko'paytuvchilari" — har xil narsalar. 30 ning ko'paytuvchilari: 1, 2, 3, 5, 6, 10, 15, 30. Tub ko'paytuvchilari esa faqat 2, 3, 5. Masalan, 6 — 30 ning ko'paytuvchisi, lekin tub ko'paytuvchisi emas, chunki 6 tub son emas. $30 = 5 \cdot 6$ yozuvi ham tub ko'paytuvchilarga ajratish emas!</div>
<figure class="fig"><svg viewBox="0 0 560 330" role="img" aria-label="360 sonining ko'paytuvchilar daraxti: 360 = 36 · 10, 36 = 6 · 6, 6 = 2 · 3, 10 = 2 · 5">
<line x1="280" y1="52" x2="178" y2="100" stroke="currentColor" stroke-width="1.5"/>
<line x1="280" y1="52" x2="392" y2="100" stroke="currentColor" stroke-width="1.5"/>
<line x1="170" y1="132" x2="106" y2="180" stroke="currentColor" stroke-width="1.5"/>
<line x1="170" y1="132" x2="234" y2="180" stroke="currentColor" stroke-width="1.5"/>
<line x1="400" y1="132" x2="356" y2="180" stroke="currentColor" stroke-width="1.5"/>
<line x1="400" y1="132" x2="444" y2="180" stroke="currentColor" stroke-width="1.5"/>
<line x1="100" y1="212" x2="66" y2="260" stroke="currentColor" stroke-width="1.5"/>
<line x1="100" y1="212" x2="134" y2="260" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="212" x2="206" y2="260" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="212" x2="274" y2="260" stroke="currentColor" stroke-width="1.5"/>
<text x="280" y="47" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">360</text>
<text x="170" y="127" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">36</text>
<text x="400" y="127" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">10</text>
<text x="100" y="207" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">6</text>
<text x="240" y="207" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">6</text>
<circle cx="350" cy="200" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="350" y="207" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">2</text>
<circle cx="450" cy="200" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="450" y="207" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">5</text>
<circle cx="60" cy="280" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="60" y="287" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">2</text>
<circle cx="140" cy="280" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="140" y="287" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">3</text>
<circle cx="200" cy="280" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="200" y="287" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">2</text>
<circle cx="280" cy="280" r="20" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="280" y="287" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">3</text>
<text x="330" y="270" fill="currentColor" font-size="15">Tub barglar: 2, 3, 2, 3, 2, 5</text>
<text x="330" y="302" fill="var(--blue2)" font-size="20" font-weight="700">360 = 2³ · 3² · 5</text>
</svg><figcaption>360 ning ko'paytuvchilar daraxti. Aylanadagi sonlar — tub ko'paytuvchilar (daraxtning "barglari").</figcaption></figure>
<div class="box ex"><b>9-misol.</b> 126 ni ko'paytuvchilar daraxti yordamida tub ko'paytuvchilarga ajrating.
<ol class="steps">
<li>126 juft, shuning uchun $126 = 2 \cdot 63$. 2 — tub, uni aylanaga olamiz; bu shox tugadi.</li>
<li>63 ni ajratamiz: raqamlar yig'indisi $6 + 3 = 9$, demak 3 ga bo'linadi: $63 = 3 \cdot 21$. 3 — tub.</li>
<li>21 ni ajratamiz: $21 = 3 \cdot 7$. Ikkalasi ham tub — daraxt tugadi.</li>
<li>Barcha barglarni ko'paytma shaklida yozamiz: $126 = 2 \cdot 3 \cdot 3 \cdot 7$.</li>
</ol>
<p><b>Javob:</b> $126 = 2 \cdot 3^2 \cdot 7$.</p></div>
<div class="box ex"><b>10-misol.</b> 720 ni tub ko'paytuvchilarga ajrating va daraja shaklida yozing.
<ol class="steps">
<li>720 oxiri 0 bilan tugaydi: $720 = 72 \cdot 10$.</li>
<li>$10 = 2 \cdot 5$ — ikkalasi tub.</li>
<li>$72 = 8 \cdot 9$; $8 = 2 \cdot 4 = 2 \cdot 2 \cdot 2$; $9 = 3 \cdot 3$.</li>
<li>Barglar: 2, 5, 2, 2, 2, 3, 3. Tartiblaymiz: $2 \cdot 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5$.</li>
<li>Tekshiruv: $16 \cdot 9 = 144$, $144 \cdot 5 = 720$ ✓.</li>
</ol>
<p><b>Javob:</b> $720 = 2^4 \cdot 3^2 \cdot 5$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Daraxtni istalgan juftlikdan boshlash mumkin — o'zingizga qulayini tanlang. 0 bilan tugaydigan sondan $10 = 2 \cdot 5$ ni ajratish, juft sondan 2 ni ajratish eng oson start.</div>

<h3>Ketma-ket bo'lish (ustun) usuli — eng kichik tub sondan boshlab</h3>
<p>Ikkinchi usul tartibliroq va katta sonlar uchun qulayroq. Sonni vertikal chiziqning chap tomoniga yozamiz va uni eng kichik tub bo'luvchisiga bo'lamiz; bo'luvchini chiziqning o'ng tomoniga, bo'linmani esa pastga yozamiz. Bo'linma 1 ga teng bo'lguncha davom etamiz.</p>
<figure class="fig"><svg viewBox="0 0 480 300" role="img" aria-label="360 ni ketma-ket bo'lish usulida tub ko'paytuvchilarga ajratish">
<line x1="140" y1="15" x2="140" y2="245" stroke="currentColor" stroke-width="2"/>
<text x="128" y="40" text-anchor="end" fill="currentColor" font-size="22">360</text>
<text x="152" y="40" fill="var(--blue2)" font-size="22" font-weight="700">2</text>
<text x="128" y="78" text-anchor="end" fill="currentColor" font-size="22">180</text>
<text x="152" y="78" fill="var(--blue2)" font-size="22" font-weight="700">2</text>
<text x="128" y="116" text-anchor="end" fill="currentColor" font-size="22">90</text>
<text x="152" y="116" fill="var(--blue2)" font-size="22" font-weight="700">2</text>
<text x="128" y="154" text-anchor="end" fill="currentColor" font-size="22">45</text>
<text x="152" y="154" fill="var(--blue2)" font-size="22" font-weight="700">3</text>
<text x="128" y="192" text-anchor="end" fill="currentColor" font-size="22">15</text>
<text x="152" y="192" fill="var(--blue2)" font-size="22" font-weight="700">3</text>
<text x="128" y="230" text-anchor="end" fill="currentColor" font-size="22">5</text>
<text x="152" y="230" fill="var(--blue2)" font-size="22" font-weight="700">5</text>
<text x="128" y="268" text-anchor="end" fill="var(--red)" font-size="22" font-weight="700">1</text>
<text x="160" y="268" fill="var(--red)" font-size="15">← bo'linma 1 ga teng: to'xtaymiz</text>
<text x="210" y="90" fill="currentColor" font-size="15">O'ng ustunda — tub bo'luvchilar:</text>
<text x="210" y="116" fill="currentColor" font-size="15">2, 2, 2, 3, 3, 5</text>
<text x="210" y="160" fill="var(--blue2)" font-size="20" font-weight="700">360 = 2³ · 3² · 5</text>
</svg><figcaption>Ketma-ket bo'lish usuli: chap ustunda bo'linmalar, o'ng ustunda tub bo'luvchilar.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> 1 350 ni ketma-ket bo'lish usulida tub ko'paytuvchilarga ajrating.
<ol class="steps">
<li>1 350 juft: $1350 : 2 = 675$. O'ng ustunga 2 yozamiz.</li>
<li>675 toq, 2 ga bo'linmaydi. Raqamlar yig'indisi $6+7+5=18$ — 3 ga bo'linadi: $675 : 3 = 225$.</li>
<li>225: $2+2+5=9$ — yana 3 ga: $225 : 3 = 75$.</li>
<li>75: $7+5=12$ — yana 3 ga: $75 : 3 = 25$.</li>
<li>25 endi 3 ga bo'linmaydi, 5 ga bo'linadi: $25 : 5 = 5$, $5 : 5 = 1$. To'xtaymiz.</li>
<li>O'ng ustun: 2, 3, 3, 3, 5, 5.</li>
</ol>
<p><b>Javob:</b> $1350 = 2 \cdot 3^3 \cdot 5^2$.</p></div>
<div class="box ex"><b>12-misol.</b> 4 851 ni tub ko'paytuvchilarga ajrating.
<ol class="steps">
<li>4 851 toq — 2 ga bo'linmaydi. $4+8+5+1=18$ — 3 ga (va hatto 9 ga) bo'linadi: $4851 : 3 = 1617$.</li>
<li>1617: $1+6+1+7=15$ — 3 ga bo'linadi: $1617 : 3 = 539$.</li>
<li>539: $5+3+9=17$ — 3 ga bo'linmaydi; oxiri 9 — 5 ga bo'linmaydi. 7 ga sinaymiz: $539 : 7 = 77$ ✓.</li>
<li>$77 : 7 = 11$, $11 : 11 = 1$.</li>
<li>O'ng ustun: 3, 3, 7, 7, 11.</li>
</ol>
<p><b>Javob:</b> $4851 = 3^2 \cdot 7^2 \cdot 11$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ketma-ket bo'lishda doim <b>eng kichik tub sondan</b> boshlang va unga bo'linmay qolguncha bo'laverib, keyin navbatdagi tub songa o'ting: 2 → 3 → 5 → 7 → 11 → 13 … Shunda tub ko'paytuvchilar o'z-o'zidan o'sish tartibida chiqadi va hech biri tushib qolmaydi. Agar bo'linma $p \cdot p$ dan kichik bo'lib qolsa (masalan, 4851 da 11 qoldi va $11 \lt 11 \cdot 11$), u o'zi tub son.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'ng ustunga murakkab son yozib qo'yish, masalan, 360 ni darhol 4 ga yoki 10 ga bo'lish. Shunda natijada "$360 = 4 \cdot 9 \cdot 10$" kabi yozuv chiqadi — bu tub ko'paytuvchilarga ajratish emas! O'ng ustundagi har bir son tub bo'lishi shart.</div>

<h3>Arifmetikaning asosiy teoremasi — ajratish yagona</h3>
<p>Endi muhim savol: agar ikki o'quvchi bitta sonni har xil daraxt bilan ajratsa, javoblar har xil chiqmaydimi? 280 sonini ikki xil usulda ajratib ko'ramiz.</p>
<figure class="fig"><svg viewBox="0 0 720 340" role="img" aria-label="280 sonining ikki xil ko'paytuvchilar daraxti, ikkalasi ham 2 kub · 5 · 7 ga olib keladi">
<line x1="360" y1="15" x2="360" y2="320" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/>
<line x1="160" y1="52" x2="98" y2="92" stroke="currentColor" stroke-width="1.5"/>
<line x1="160" y1="52" x2="232" y2="92" stroke="currentColor" stroke-width="1.5"/>
<line x1="90" y1="122" x2="56" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="90" y1="122" x2="124" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="122" x2="206" y2="162" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="122" x2="274" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="200" y1="192" x2="174" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="200" y1="192" x2="226" y2="230" stroke="currentColor" stroke-width="1.5"/>
<text x="160" y="47" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">280</text>
<text x="90" y="117" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">10</text>
<text x="240" y="117" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">28</text>
<circle cx="50" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="50" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<circle cx="130" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="130" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">5</text>
<text x="200" y="187" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">4</text>
<circle cx="280" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="280" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">7</text>
<circle cx="170" cy="250" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="170" y="257" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<circle cx="230" cy="250" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="230" y="257" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<text x="160" y="312" text-anchor="middle" fill="var(--blue2)" font-size="20" font-weight="700">280 = 2³ · 5 · 7</text>
<line x1="530" y1="52" x2="458" y2="92" stroke="currentColor" stroke-width="1.5"/>
<line x1="530" y1="52" x2="602" y2="92" stroke="currentColor" stroke-width="1.5"/>
<line x1="450" y1="122" x2="416" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="450" y1="122" x2="484" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="610" y1="122" x2="576" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="610" y1="122" x2="644" y2="162" stroke="currentColor" stroke-width="1.5"/>
<line x1="650" y1="192" x2="616" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="650" y1="192" x2="684" y2="230" stroke="currentColor" stroke-width="1.5"/>
<text x="530" y="47" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">280</text>
<text x="450" y="117" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">4</text>
<text x="610" y="117" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">70</text>
<circle cx="410" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="410" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<circle cx="490" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="490" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<circle cx="570" cy="180" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="570" y="187" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">7</text>
<text x="650" y="187" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">10</text>
<circle cx="610" cy="250" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="610" y="257" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">2</text>
<circle cx="690" cy="250" r="19" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="690" y="257" text-anchor="middle" fill="currentColor" font-size="19" font-weight="700">5</text>
<text x="545" y="312" text-anchor="middle" fill="var(--blue2)" font-size="20" font-weight="700">280 = 2³ · 5 · 7</text>
</svg><figcaption>Chapda $280 = 10 \cdot 28$, o'ngda $280 = 4 \cdot 70$ dan boshlandi — daraxtlar har xil, lekin barglar bir xil: uchta 2, bitta 5, bitta 7.</figcaption></figure>
<p>Bu tasodif emas. Qaysi juftlikdan boshlamang, qaysi usulni tanlamang, oxirida bir xil tub ko'paytuvchilar to'plami chiqadi. Faqat ularning yozilish tartibi farq qilishi mumkin, ko'paytmada esa tartib muhim emas.</p>
<div class="box rule"><b>Qoida.</b> <b>Arifmetikaning asosiy teoremasi.</b> 1 dan katta har qanday natural son yo tub son, yo tub sonlarning ko'paytmasi shaklida yoziladi, va bu ajratish <b>yagona</b> (ko'paytuvchilarning tartibini hisobga olmaganda).</div>
<p>Bu teorema nima uchun shunchalik "asosiy"? Chunki tub sonlar — bu sonlarning "atomlari" yoki "g'ishtchalari". Kimyoda har bir modda atomlardan tuzilgani kabi, har bir natural son tub sonlardan ko'paytirish yo'li bilan "quriladi" va har bir son o'zining yagona "formulasi"ga ega. Masalan, $360 = 2^3 \cdot 3^2 \cdot 5$ yozuvi 360 sonining "pasporti" desa bo'ladi.</p>
<p>Yagonalikdan amaliy foyda:</p>
<ul>
<li><b>Bo'linishni tekshirish.</b> $2^3 \cdot 3^2 \cdot 5 = 360$ soni 7 ga bo'linmaydi, chunki uning "pasporti"da 7 yo'q. 12 ga esa bo'linadi, chunki $12 = 2^2 \cdot 3$ va 360 da kamida ikkita 2 va bitta 3 bor.</li>
<li><b>Bo'luvchilarni sanash.</b> 360 ning har bir bo'luvchisi $2^a \cdot 3^b \cdot 5^c$ ko'rinishida, bunda $a$ — 0 dan 3 gacha (4 imkoniyat), $b$ — 0 dan 2 gacha (3 imkoniyat), $c$ — 0 yoki 1 (2 imkoniyat). Jami $4 \cdot 3 \cdot 2 = 24$ ta bo'luvchi.</li>
<li><b>Keyingi darslar uchun.</b> EKUB, EKUK, kasrlarni qisqartirish, kvadrat va kub ildiz topish — hammasi aynan tub ko'paytuvchilarga ajratishga tayanadi.</li>
</ul>
<div class="box fact"><b>Qiziqarli fakt.</b> Bo'luvchilar sonini topish qoidasi: agar $n = p^a \cdot q^b \cdot r^c$ bo'lsa (bu yerda $p, q, r$ — har xil tub sonlar), $n$ ning bo'luvchilari soni $(a+1)(b+1)(c+1)$ ga teng. Masalan, $72 = 2^3 \cdot 3^2$ ning bo'luvchilari soni $4 \cdot 3 = 12$. Tekshirib ko'ring: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72.</div>
<div class="box ex"><b>13-misol.</b> $2^4 \cdot 3 \cdot 5^2$ ko'rinishida yozilgan sonni toping va u 9 ga bo'linadimi, aniqlang.
<ol class="steps">
<li>$2^4 = 16$, $5^2 = 25$. Qulay tartibda ko'paytiramiz: $16 \cdot 25 = 400$, $400 \cdot 3 = 1200$.</li>
<li>$9 = 3^2$ — ya'ni bo'linish uchun ikkita 3 kerak. Sonning ajratilishida 3 bor-yo'g'i bir marta.</li>
<li>Tekshiruv: $1 + 2 + 0 + 0 = 3$ — 9 ga bo'linmaydi ✓.</li>
</ol>
<p><b>Javob:</b> son 1 200 ga teng, u 9 ga bo'linmaydi.</p></div>

<h3>Tub sonlar cheksiz ko'p — Evklidning chiroyli isboti</h3>
<p>Jadvalda tub sonlar siyraklashib borayotganini ko'rdik. Balki qaysidir joyda ular butunlay tugar? Yo'q! Buni bundan 2300 yil oldin yunon matematigi Evklid isbotlagan. Uning fikrini sodda qilib aytib beramiz.</p>
<ol>
<li>Faraz qilaylik, tub sonlar chekli bo'lsin va biz ularning hammasini bilamiz: masalan, faqat 2, 3, 5.</li>
<li>Ularning hammasini ko'paytirib, 1 qo'shamiz: $N = 2 \cdot 3 \cdot 5 + 1 = 31$.</li>
<li>$N$ ni 2 ga, 3 ga yoki 5 ga bo'lsak, doim qoldiq 1 chiqadi. Demak, $N$ ro'yxatdagi tub sonlarning hech biriga bo'linmaydi.</li>
<li>Lekin $N$ ning (asosiy teoremaga ko'ra) albatta tub bo'luvchisi bor. Demak, ro'yxatda yo'q yangi tub son mavjud! (Bu misolda 31 ning o'zi tub.)</li>
<li>Ro'yxat qancha uzun bo'lmasin, bu usul doim yangi tub son beradi. Demak, tub sonlar <b>cheksiz ko'p</b>.</li>
</ol>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$2 \cdot 3 \cdot 5 \cdot \ldots + 1$ doim tub son bo'ladi" deb o'ylash. Bu to'g'ri emas: $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \cdot 509$. Lekin 59 ham, 509 ham ro'yxatda yo'q yangi tub sonlar — Evklid isboti baribir ishlaydi.</div>
<div class="box fact"><b>Tarixdan.</b> Evklid (taxminan miloddan avvalgi III asr) Iskandariyada yashagan. Uning 13 kitobdan iborat "Negizlar" ("Elementlar") asari ikki ming yil davomida asosiy geometriya va arifmetika darsligi bo'lib xizmat qilgan. Tub sonlar cheksizligi haqidagi tasdiq uning IX kitobida keltirilgan. Arifmetikaning asosiy teoremasini to'liq va qat'iy ko'rinishda nemis matematigi Karl Fridrix Gauss 1801-yilda nashr etgan "Arifmetik tadqiqotlar" kitobida bayon qilgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Hozirgacha ma'lum eng katta tub sonlar $2^n - 1$ ko'rinishida bo'lib, ular <b>Mersenn sonlari</b> deyiladi (masalan, $2^5 - 1 = 31$, $2^7 - 1 = 127$ — tub). 2024-yil oktabrida topilgan $2^{136279841} - 1$ tub sonining yozuvi 41 milliondan ortiq raqamdan iborat — uni oddiy daftarga yozish uchun minglab varaq kerak bo'lardi! Bunday sonlarni dunyo bo'ylab ko'ngillilarning kompyuterlari birgalikda qidiradi (GIMPS loyihasi).</div>

<h3>Tub sonlar hayotda — internetdagi sirlarni qo'riqlaydi</h3>
<p>Tub sonlar faqat matematiklarning o'yinchog'i emas. Siz har kuni ulardan foydalanasiz — telefon orqali to'lov qilganingizda, ijtimoiy tarmoqqa parol bilan kirganingizda, mobil bank ilovasini ochganingizda.</p>
<div class="box fact"><b>Hayotda.</b> <b>RSA shifrlash</b> (1977-yilda R. Rivest, A. Shamir va L. Adleman taklif qilgan) quyidagi oddiy kuzatuvga asoslanadi: ikkita tub sonni ko'paytirish juda oson, lekin ko'paytmani qaytadan tub ko'paytuvchilarga ajratish juda qiyin. Masalan, $13 \cdot 17 = 221$ ni bir zumda hisoblaysiz. Ammo "221 qaysi ikki tub sonning ko'paytmasi?" degan savolga javob berish uchun bir nechta tub sonni sinab ko'rishga to'g'ri keladi. Endi tasavvur qiling: har biri yuzlab raqamli ikki tub sonning ko'paytmasi berilgan. Uni eng tez kompyuterlar ham amalda ajrata olmaydi. Bank "qulf"ni ana shu ko'paytma bilan yopadi, "kalit" esa — tub ko'paytuvchilarni biladigan odamda.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Shimoliy Amerikada yashaydigan ba'zi tsikada (chirildoq) turlari yer ostida rosa 13 yoki 17 yil yashab, keyin birdaniga millionlab bo'lib yer yuziga chiqadi. Olimlar bu tub sonlar tasodif emas, deb taxmin qiladi: tsikl tub son yil bo'lsa, ularni ovlaydigan, masalan, har 2, 3 yoki 4 yilda ko'payadigan yirtqichlar bilan "uchrashuv" juda kam bo'ladi. 13 va 17 yillik turlar esa bir vaqtda faqat har $13 \cdot 17 = 221$ yilda bir marta chiqadi.</div>
<ul>
<li><b>Kompyuterlar va xeshlash.</b> Dasturchilar ma'lumotlarni jadvalda tez topish uchun ko'pincha jadval o'lchamini tub son qilib tanlaydi — shunda ma'lumotlar teng taqsimlanadi.</li>
<li><b>Shtrix-kodlar va karta raqamlari.</b> Ulardagi nazorat raqamlari bo'linish va qoldiqlarga asoslanadi: noto'g'ri terilgan raqamni tezda aniqlash imkonini beradi.</li>
<li><b>Kundalik hayotda.</b> 60 daqiqa yoki 360 gradusning bo'luvchilari ko'p ($60 = 2^2 \cdot 3 \cdot 5$ — 12 ta bo'luvchi). Shuning uchun soatni va doirani yarimga, uchga, to'rtga, oltiga teng bo'lish qulay. Bu ham tub ko'paytuvchilarning sovg'asi!</li>
</ul>

<h3>Xulosa</h3>
<ul>
<li>Agar $a$ son $b$ ga qoldiqsiz bo'linsa, $b$ — $a$ ning bo'luvchisi, $a$ — $b$ ning karralisi. Bo'luvchilar chekli, karralilar cheksiz. Bo'luvchilarni juft-juft qilib izlang.</li>
<li>Bo'linish belgilari: 2 — oxirgi raqam juft; 5 — oxiri 0 yoki 5; 10 — oxiri 0; 4 — oxirgi ikki raqam 4 ga bo'linadi; 25 — oxiri 00, 25, 50, 75; 3 va 9 — raqamlar yig'indisi 3 ga (9 ga) bo'linadi.</li>
<li>Tub son — faqat ikkita bo'luvchisi (1 va o'zi) bor son; murakkab son — ikkitadan ko'p bo'luvchisi bor son; 1 — na tub, na murakkab. 2 — yagona juft tub son.</li>
<li>$n$ ning tubligini tekshirish uchun $p \cdot p \le n$ bo'lgan tub sonlarga bo'lib ko'rish yetarli.</li>
<li>Eratosfen g'alviri: 2, 3, 5, 7 ning karralilarini o'chirib, 100 gacha 25 ta tub sonni topamiz.</li>
<li>$a^n$ — $n$ ta $a$ ning ko'paytmasi; $a$ — asos, $n$ — ko'rsatkich; $a^2$ — kvadrat, $a^3$ — kub. $2^4 \ne 2 \cdot 4$.</li>
<li>Tub ko'paytuvchilarga ajratish: ko'paytuvchilar daraxti yoki ketma-ket bo'lish (eng kichik tub sondan boshlab). Natijani o'sish tartibida daraja bilan yozing: $360 = 2^3 \cdot 3^2 \cdot 5$.</li>
<li>Arifmetikaning asosiy teoremasi: har bir 1 dan katta sonning tub ko'paytuvchilarga ajratilishi yagona.</li>
<li>Tub sonlar cheksiz ko'p (Evklid). Ular zamonaviy shifrlashning (RSA) asosi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`48 sonining barcha bo'luvchilarini toping. Ular nechta?`,
      steps: String.raw`<ol class="steps"><li>Juftlarni yozamiz: $48 = 1 \cdot 48 = 2 \cdot 24 = 3 \cdot 16 = 4 \cdot 12 = 6 \cdot 8$.</li><li>5 ga 48 bo'linmaydi; 7 ga ham bo'linmaydi; keyingisi $8 \cdot 6$ — takrorlanish boshlandi, to'xtaymiz.</li><li>O'sish tartibida: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.</li></ol><p>Tekshiruv: $48 = 2^4 \cdot 3$, bo'luvchilar soni $(4+1)(1+1) = 10$ ✓.</p>`,
      a: String.raw`1, 2, 3, 4, 6, 8, 12, 16, 24, 48 — 10 ta`
    },
    {
      q: String.raw`9 ning 50 dan katta va 100 dan kichik barcha karralilarini yozing.`,
      steps: String.raw`<ol class="steps"><li>$9 \cdot 5 = 45 \lt 50$, $9 \cdot 6 = 54 \gt 50$ — birinchi karrali 54.</li><li>Har safar 9 qo'shamiz: 54, 63, 72, 81, 90, 99.</li><li>$99 + 9 = 108 \gt 100$ — to'xtaymiz.</li></ol>`,
      a: String.raw`54, 63, 72, 81, 90, 99`
    },
    {
      q: String.raw`5 175 soni 2, 3, 4, 5, 9, 10, 25 sonlarining qaysilariga bo'linadi?`,
      steps: String.raw`<ol class="steps"><li>Oxirgi raqam 5 — toq: 2 ga, 4 ga, 10 ga bo'linmaydi; 5 ga bo'linadi.</li><li>Raqamlar yig'indisi: $5+1+7+5 = 18$ — 3 ga ham, 9 ga ham bo'linadi.</li><li>Oxirgi ikki raqam 75 — 25 ga bo'linadi.</li><li>Tekshiruv: $5175 = 9 \cdot 575 = 25 \cdot 207$ ✓.</li></ol>`,
      a: String.raw`3, 5, 9, 25 ga bo'linadi; 2, 4, 10 ga bo'linmaydi`
    },
    {
      q: String.raw`91 va 89 sonlarining har biri tub yoki murakkab ekanini aniqlang.`,
      steps: String.raw`<ol class="steps"><li>Ikkala son uchun ham $p \cdot p \le n$ bo'lgan tub sonlar: 2, 3, 5, 7 ($11 \cdot 11 = 121$ katta).</li><li>91: toq, $9+1=10$ — 3 ga emas, oxiri 1 — 5 ga emas. 7 ga: $7 \cdot 13 = 91$ — bo'linadi! Demak, 91 murakkab.</li><li>89: toq, $8+9=17$ — 3 ga emas, 5 ga emas. 7 ga: $7 \cdot 12 = 84$, $7 \cdot 13 = 91$ — bo'linmaydi. Demak, 89 tub.</li></ol>`,
      a: String.raw`91 — murakkab ($7 \cdot 13$), 89 — tub`
    },
    {
      q: String.raw`Eratosfen g'alviridan foydalanib 50 dan 70 gacha bo'lgan tub sonlarni toping.`,
      steps: String.raw`<ol class="steps"><li>50–70 oralig'idagi sonlardan juftlarini (2 ning karralilarini) o'chiramiz. Qoladi: 51, 53, 55, 57, 59, 61, 63, 65, 67, 69.</li><li>3 ning karralilarini o'chiramiz: 51, 57, 63, 69. Qoladi: 53, 55, 59, 61, 65, 67.</li><li>5 ning karralilari: 55, 65. Qoladi: 53, 59, 61, 67.</li><li>7 ning karralilari (49, 56, 63, 70) orasida qolganlari yo'q. $11 \cdot 11 = 121 \gt 70$ — to'xtaymiz.</li></ol>`,
      a: String.raw`53, 59, 61, 67`
    },
    {
      q: String.raw`Hisoblang: a) $2^6$; b) $3^4$; d) $10^3$; e) $2^3 \cdot 3^2$.`,
      steps: String.raw`<ol class="steps"><li>a) $2^6 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 64$.</li><li>b) $3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81$.</li><li>d) $10^3 = 10 \cdot 10 \cdot 10 = 1000$ (1 dan keyin 3 ta nol).</li><li>e) $2^3 = 8$, $3^2 = 9$, $8 \cdot 9 = 72$.</li></ol>`,
      a: String.raw`a) 64; b) 81; d) 1000; e) 72`
    },
    {
      q: String.raw`Daraja shaklida yozing: $2 \cdot 3 \cdot 11 \cdot 11 \cdot 11 \cdot 3 \cdot 2 \cdot 2$.`,
      steps: String.raw`<ol class="steps"><li>Bir xil ko'paytuvchilarni guruhlaymiz: $2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 11 \cdot 11 \cdot 11$.</li><li>Sanaymiz: 2 — 3 marta, 3 — 2 marta, 11 — 3 marta.</li></ol>`,
      a: String.raw`$2^3 \cdot 3^2 \cdot 11^3$`
    },
    {
      q: String.raw`Ko'paytuvchilar daraxti yordamida 600 ni tub ko'paytuvchilarga ajrating va daraja shaklida yozing.`,
      steps: String.raw`<ol class="steps"><li>$600 = 6 \cdot 100$.</li><li>$6 = 2 \cdot 3$ — ikkalasi tub.</li><li>$100 = 10 \cdot 10$, har bir $10 = 2 \cdot 5$.</li><li>Barglar: 2, 3, 2, 5, 2, 5. Tartiblaymiz: $2 \cdot 2 \cdot 2 \cdot 3 \cdot 5 \cdot 5$.</li><li>Tekshiruv: $8 \cdot 3 \cdot 25 = 600$ ✓.</li></ol>`,
      a: String.raw`$600 = 2^3 \cdot 3 \cdot 5^2$`
    },
    {
      q: String.raw`Ketma-ket bo'lish usulida 2 156 ni tub ko'paytuvchilarga ajrating.`,
      steps: String.raw`<ol class="steps"><li>$2156 : 2 = 1078$, $1078 : 2 = 539$.</li><li>539 toq; $5+3+9 = 17$ — 3 ga emas; 5 ga emas. 7 ga: $539 : 7 = 77$.</li><li>$77 : 7 = 11$, $11 : 11 = 1$.</li><li>O'ng ustun: 2, 2, 7, 7, 11.</li><li>Tekshiruv: $4 \cdot 49 \cdot 11 = 196 \cdot 11 = 2156$ ✓.</li></ol>`,
      a: String.raw`$2156 = 2^2 \cdot 7^2 \cdot 11$`
    },
    {
      q: String.raw`1 001 sonini tub ko'paytuvchilarga ajrating.`,
      steps: String.raw`<ol class="steps"><li>1 001 toq — 2 ga emas. $1+0+0+1 = 2$ — 3 ga emas. Oxiri 1 — 5 ga emas.</li><li>7 ga: $1001 : 7 = 143$.</li><li>143 ni 7 ga: qoldiq bor. 11 ga: $143 : 11 = 13$.</li><li>13 — tub. To'xtaymiz.</li></ol><p>Qiziq: $1001 = 7 \cdot 11 \cdot 13$ bo'lgani uchun istalgan uch xonali sonni 1001 ga ko'paytirsangiz, u ikki marta takrorlanadi: $253 \cdot 1001 = 253253$.</p>`,
      a: String.raw`$1001 = 7 \cdot 11 \cdot 13$`
    },
    {
      q: String.raw`$2^2 \cdot 3^3 \cdot 5$ ko'rinishida yozilgan son qaysi son? U 18 ga bo'linadimi?`,
      steps: String.raw`<ol class="steps"><li>$2^2 = 4$, $3^3 = 27$. $4 \cdot 5 = 20$, $20 \cdot 27 = 540$.</li><li>$18 = 2 \cdot 3^2$. Bo'linish uchun bitta 2 va ikkita 3 kerak.</li><li>540 ning ajratilishida ikkita 2 va uchta 3 bor — yetarli. Demak, bo'linadi: $540 : 18 = 30$.</li></ol>`,
      a: String.raw`540; ha, 18 ga bo'linadi ($540 : 18 = 30$)`
    },
    {
      q: String.raw`504 ni tub ko'paytuvchilarga ajrating va uning nechta bo'luvchisi borligini toping.`,
      steps: String.raw`<ol class="steps"><li>$504 : 2 = 252$, $252 : 2 = 126$, $126 : 2 = 63$.</li><li>$63 : 3 = 21$, $21 : 3 = 7$, $7 : 7 = 1$.</li><li>$504 = 2^3 \cdot 3^2 \cdot 7$.</li><li>Bo'luvchilar soni: har bir ko'rsatkichga 1 qo'shib ko'paytiramiz: $(3+1)(2+1)(1+1) = 4 \cdot 3 \cdot 2 = 24$.</li></ol>`,
      a: String.raw`$504 = 2^3 \cdot 3^2 \cdot 7$; 24 ta bo'luvchi`
    }
  ],
  homework: [
    { q: String.raw`24 ning barcha bo'luvchilarini o'sish tartibida, nuqtali vergul (;) bilan ajratib yozing.`, a: ["1;2;3;4;6;8;12;24"], hint: String.raw`Juftlarni yozing: 1 · 24, 2 · 12, …` },
    { q: String.raw`6 ning 30 dan katta va 50 dan kichik karralilarini o'sish tartibida, nuqtali vergul (;) bilan yozing.`, a: ["36;42;48"] },
    { q: String.raw`4 572 soni 9 ga bo'linadimi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`Raqamlar yig'indisini toping.` },
    { q: String.raw`7 315 soni 3 ga bo'linadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`3 575, 2 340, 1 225, 9 050 sonlaridan qaysi biri 25 ga bo'linmaydi? Shu sonni yozing.`, a: ["2340"] },
    { q: String.raw`1 dan 20 gacha bo'lgan barcha tub sonlarni o'sish tartibida, nuqtali vergul (;) bilan yozing.`, a: ["2;3;5;7;11;13;17;19"] },
    { q: String.raw`87 soni tub yoki murakkab? Javobga "tub" yoki "murakkab" deb yozing.`, a: ["murakkab"], hint: String.raw`Raqamlar yig'indisiga qarang.` },
    { q: String.raw`83 soni tub yoki murakkab? Javobga "tub" yoki "murakkab" deb yozing.`, a: ["tub"] },
    { q: String.raw`323 soni tub yoki murakkab? Javobga "tub" yoki "murakkab" deb yozing.`, a: ["murakkab"], hint: String.raw`17 gacha bo'lgan tub sonlarni tekshiring.` },
    { q: String.raw`Hisoblang: $2^7$.`, a: ["128"] },
    { q: String.raw`Hisoblang: $5^3$.`, a: ["125"] },
    { q: String.raw`Daraja shaklida yozing: $7 \cdot 7 \cdot 7 \cdot 11 \cdot 11$ (masalan, 2^3*5 ko'rinishida).`, a: ["7^3*11^2"] },
    { q: String.raw`Daraja shaklida yozing: $5 \cdot 2 \cdot 3 \cdot 2 \cdot 5 \cdot 2$. Asoslarni o'sish tartibida yozing (masalan, 2^3*5).`, a: ["2^3*3*5^2"] },
    { q: String.raw`84 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2^2*3*7"] },
    { q: String.raw`90 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2*3^2*5"] },
    { q: String.raw`180 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2^2*3^2*5"] },
    { q: String.raw`616 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2^3*7*11"] },
    { q: String.raw`735 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["3*5*7^2"] },
    { q: String.raw`784 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2^4*7^2"] },
    { q: String.raw`702 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2*3^3*13"] },
    { q: String.raw`6 125 ni tub ko'paytuvchilarga ajrating. Tub ko'paytuvchilarni o'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["5^3*7^2"] },
    { q: String.raw`1 024 ni tub ko'paytuvchilarga ajrating va daraja shaklida yozing (masalan, 2^3*5).`, a: ["2^10"] },
    { q: String.raw`$2^3 \cdot 3 \cdot 5$ ko'rinishida yozilgan sonni toping.`, a: ["120"] },
    { q: String.raw`377 ning eng kichik tub bo'luvchisini toping.`, a: ["13"], hint: String.raw`2, 3, 5, 7, 11, 13 … ga ketma-ket bo'lib ko'ring.` },
    { q: String.raw`Ikki natural sonning ko'paytmasi 37 ga teng. Ularning yig'indisi nechaga teng?`, a: ["38"], hint: String.raw`37 tub sonmi?` },
    { q: String.raw`O'qituvchi 60 nafar o'quvchini teng guruhlarga bo'ldi. Har bir guruhda 2 nafardan ko'p, lekin 8 nafardan kam o'quvchi bor. Guruhlarga bo'lishning nechta usuli bor?`, a: ["4"], hint: String.raw`60 ning 3 dan 7 gacha bo'lgan bo'luvchilarini toping.` },
    { q: String.raw`Usta to'g'ri to'rtburchak shaklidagi devorni 18 ta bir xil kvadrat plitka bilan qoplamoqchi (plitkalar qatorlarga to'liq teriladi). Nechta har xil o'lchamli to'g'ri to'rtburchak hosil qilish mumkin? ($2 \times 9$ va $9 \times 2$ bir xil hisoblanadi.)`, a: ["3"] },
    { q: String.raw`Xuddi shunday, 41 ta plitka bilan nechta har xil o'lchamli to'g'ri to'rtburchak hosil qilish mumkin?`, a: ["1"], hint: String.raw`41 ning bo'luvchilari nechta?` },
    { q: String.raw`Qulf kodi — ikki xonali tub son. U 50 dan katta va raqamlari yig'indisi 10 ga teng. Kodni toping.`, a: ["73"] },
    { q: String.raw`Dilnozada 84 ta konfet bor. U ularni bir nechta (kamida 2 ta) do'stiga teng bo'lib bermoqchi, har biriga kamida 2 tadan tegsin va konfet ortib qolmasin. Do'stlar sonini necha xil tanlash mumkin?`, a: ["10"], hint: String.raw`84 ning 1 va 84 dan boshqa bo'luvchilari.` },
    { q: String.raw`Bitta bakteriya har soatda ikkiga bo'linadi. 10 soatdan keyin nechta bakteriya bo'ladi?`, a: ["1024"] },
    { q: String.raw`Kub shaklidagi quti qirrasining uzunligi 6 sm. Uning hajmini (sm³ da) toping.`, a: ["216"] },
    { q: String.raw`Xabar zanjiri: 1-bosqichda 3 kishi xabar oladi, keyingi har bosqichda har bir xabar olgan kishi uni yana 3 ta yangi kishiga yuboradi. 4-bosqichda nechta yangi kishi xabar oladi?`, a: ["81"], hint: String.raw`Har bosqichda son 3 marta ortadi.` },
    { q: String.raw`Shifrlash o'yinida "ochiq kalit" 221 — u ikkita tub sonning ko'paytmasi. Shu ikki tub sondan kichigini toping.`, a: ["13"] },
    { q: String.raw`Ikki xil tsikada turidan biri har 13 yilda, ikkinchisi har 17 yilda yer yuziga chiqadi. Bu yil ikkalasi birga chiqdi. Eng kamida necha yildan keyin ular yana birga chiqadi?`, a: ["221"], hint: String.raw`13 ga ham, 17 ga ham bo'linadigan eng kichik natural son.` },
    { q: String.raw`Do'konga keltirilgan daftarlar soni uch xonali son bo'lib, ularni 2 tadan, 3 tadan va 5 tadan qilib ham qoldiqsiz bog'lash mumkin. Daftarlar soni eng kamida nechta?`, a: ["120"], hint: String.raw`Son 2 ga, 3 ga va 5 ga bo'linishi kerak.` },
    { q: String.raw`★ $2^a \cdot 3^b = 72$ bo'lsa, $a + b$ ni toping.`, a: ["5"] },
    { q: String.raw`★ $2^4 \cdot 3^2 \cdot 5$ sonining nechta bo'luvchisi bor?`, a: ["30"] },
    { q: String.raw`★ 100 dan kichik, aynan 3 ta bo'luvchisi bor barcha natural sonlarning yig'indisini toping.`, a: ["87"], hint: String.raw`Bunday son qanday tub sonning kvadrati bo'lishi kerak?` },
    { q: String.raw`★ $1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \cdot 7 \cdot 8 \cdot 9 \cdot 10$ ko'paytmani tub ko'paytuvchilarga ajrating. O'sish tartibida, daraja bilan yozing (masalan, 2^3*5).`, a: ["2^8*3^4*5^2*7"], hint: String.raw`Har bir ko'paytuvchini alohida ajratib, ko'rsatkichlarni qo'shing.` }
  ],
  test: [
    {
      q: String.raw`Quyidagi sonlardan qaysi biri tub son?`,
      o: [String.raw`51`, String.raw`57`, String.raw`59`, String.raw`87`],
      c: 2,
      e: String.raw`59 hech qanday 2, 3, 5, 7 ga bo'linmaydi. Qolganlari 3 ga bo'linadi: $51 = 3 \cdot 17$, $57 = 3 \cdot 19$, $87 = 3 \cdot 29$.`
    },
    {
      q: String.raw`$2^4$ nechaga teng?`,
      o: [String.raw`8`, String.raw`16`, String.raw`6`, String.raw`24`],
      c: 1,
      e: String.raw`$2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16$. 8 — bu $2 \cdot 4$, darajani ko'paytirish bilan adashtirmang.`
    },
    {
      q: String.raw`1 soni haqida qaysi gap to'g'ri?`,
      o: [String.raw`Na tub, na murakkab son`, String.raw`Tub son`, String.raw`Murakkab son`, String.raw`Eng kichik tub son`],
      c: 0,
      e: String.raw`1 ning faqat bitta bo'luvchisi bor, tub son esa aynan ikkita bo'luvchiga ega bo'lishi kerak. Eng kichik tub son — 2.`
    },
    {
      q: String.raw`Quyidagi sonlardan qaysi biri 9 ga bo'linadi?`,
      o: [String.raw`4 521`, String.raw`7 344`, String.raw`6 125`, String.raw`8 103`],
      c: 1,
      e: String.raw`$7+3+4+4 = 18$ — 9 ga bo'linadi. 4 521 va 8 103 ning raqamlari yig'indisi 12 — ular faqat 3 ga bo'linadi.`
    },
    {
      q: String.raw`360 ning tub ko'paytuvchilarga to'g'ri ajratilishini toping.`,
      o: [String.raw`$2^3 \cdot 3^2 \cdot 5^2$`, String.raw`$2^2 \cdot 3^2 \cdot 10$`, String.raw`$2^3 \cdot 3 \cdot 15$`, String.raw`$2^3 \cdot 3^2 \cdot 5$`],
      c: 3,
      e: String.raw`$360 = 8 \cdot 9 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$. 10 va 15 tub emas, $2^3 \cdot 3^2 \cdot 5^2 = 1800$.`
    },
    {
      q: String.raw`$2^3 \cdot 3^2 \cdot 7$ ko'rinishida yozilgan son qaysi?`,
      o: [String.raw`252`, String.raw`378`, String.raw`504`, String.raw`1008`],
      c: 2,
      e: String.raw`$8 \cdot 9 = 72$, $72 \cdot 7 = 504$.`
    },
    {
      q: String.raw`1 dan 50 gacha nechta tub son bor?`,
      o: [String.raw`14`, String.raw`15`, String.raw`16`, String.raw`25`],
      c: 1,
      e: String.raw`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 — jami 15 ta. 25 ta — bu 100 gacha bo'lgan tub sonlar soni.`
    },
    {
      q: String.raw`Seyf kodi — ikki xonali tub son. U 60 dan katta, raqamlari yig'indisi esa 13 ga teng. Kod qaysi?`,
      o: [String.raw`67`, String.raw`76`, String.raw`85`, String.raw`49`],
      c: 0,
      e: String.raw`60 dan katta, raqamlari yig'indisi 13: 67, 76, 85, 94. Ulardan faqat 67 tub ($76$ va $94$ juft, $85 = 5 \cdot 17$). 49 esa 60 dan kichik va $7^2$.`
    },
    {
      q: String.raw`72 ta daftarni bir nechta (kamida 2 ta) o'quvchiga teng taqsimlash kerak, har biriga kamida 2 ta daftar tegishi va daftar ortib qolmasligi kerak. O'quvchilar sonini necha xil tanlash mumkin?`,
      o: [String.raw`12`, String.raw`8`, String.raw`6`, String.raw`10`],
      c: 3,
      e: String.raw`$72 = 2^3 \cdot 3^2$ ning bo'luvchilari $4 \cdot 3 = 12$ ta. 1 (bitta o'quvchi) va 72 (har biriga 1 ta) mos emas: $12 - 2 = 10$.`
    },
    {
      q: String.raw`$2^4 \cdot 3^2 \cdot 5$ sonining nechta bo'luvchisi bor?`,
      o: [String.raw`7`, String.raw`40`, String.raw`30`, String.raw`24`],
      c: 2,
      e: String.raw`Ko'rsatkichlarga 1 qo'shib ko'paytiramiz: $(4+1)(2+1)(1+1) = 5 \cdot 3 \cdot 2 = 30$.`
    }
  ],
  sources: [
    "Matematika. 7-sinf, 1-qism: umumiy o'rta ta'lim maktablari uchun darslik — 1.1-mavzu \"Tub sonlar, tub ko'paytuvchilarga ajratish va daraja\" (2–8-betlar).",
    "Matematika. 6-sinf, 1-qism: umumiy o'rta ta'lim maktablari uchun darslik — bo'linish belgilari.",
    "Evklid. \"Negizlar\" (Elementlar), IX kitob, 20-tasdiq — tub sonlarning cheksizligi.",
    "C. F. Gauss. \"Disquisitiones Arithmeticae\" (Arifmetik tadqiqotlar), 1801.",
    "G. H. Hardy, E. M. Wright. \"An Introduction to the Theory of Numbers\". Oxford University Press.",
    "Encyclopaedia Britannica: \"Prime number\", \"Sieve of Eratosthenes\", \"Eratosthenes\" maqolalari.",
    "Great Internet Mersenne Prime Search (GIMPS) — https://www.mersenne.org"
  ]
};
