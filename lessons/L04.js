// 4-dars: Kvadrat ildiz va kub ildiz
export default {
  n: 4,
  title: "Kvadrat ildiz va kub ildiz",
  book: "M7, 21–26",
  goals: [
    "Bu darsdan keyin siz sonning kvadrati va kubini hisoblaysiz hamda ularning geometrik ma'nosini (kvadrat yuzi, kub hajmi) tushuntira olasiz.",
    "Bu darsdan keyin siz kvadrat ildiz va kub ildiz nima ekanini bilasiz, ularni to'g'ri belgilaysiz va 1–20 gacha kvadratlar hamda 1–10 gacha kublar jadvalidan foydalanasiz.",
    "Bu darsdan keyin siz tub ko'paytuvchilarga ajratish orqali ildiz chiqarasiz va sonning to'liq kvadrat yoki to'liq kub ekanini aniqlaysiz.",
    "Bu darsdan keyin siz to'liq kvadrat bo'lmagan sonning ildizini ikki ketma-ket butun son orasida baholaysiz va kalkulyatorsiz taxminiy qiymatini topasiz.",
    "Bu darsdan keyin siz kvadrat maydon tomoni, kub idish qirrasi, kafel soni kabi hayotiy masalalarni ildiz yordamida yechasiz."
  ],
  theory: String.raw`
<h3>Sonning kvadrati — kvadratning yuzi, sonning kubi — kubning hajmi</h3>
<p>Oldingi darslarda biz darajalar bilan tanishgan edik: $2^3 = 2 \cdot 2 \cdot 2 = 8$, $5^2 = 5 \cdot 5 = 25$. Daraja ko'rsatkichi 2 va 3 bo'lgan darajalar shunchalik ko'p ishlatiladiki, ular alohida nom olgan.</p>
<div class="box def"><b>Ta'rif.</b> Sonni o'ziga o'zini ko'paytirish natijasi shu sonning <b>kvadrati</b> deyiladi: $a^2 = a \cdot a$. Sonni o'ziga uch marta ko'paytirish natijasi shu sonning <b>kubi</b> deyiladi: $a^3 = a \cdot a \cdot a$.</div>
<p>Nega aynan "kvadrat" va "kub"? Javob geometriyada. Tomoni 4 cm bo'lgan kvadratni olaylik. Uni tomoni 1 cm bo'lgan kichik kvadratchalarga bo'lsak, 4 ta qator, har bir qatorda 4 tadan kvadratcha hosil bo'ladi. Jami $4 \cdot 4 = 4^2 = 16$ ta kvadratcha, ya'ni kvadratning yuzi $16\ \text{cm}^2$. Demak, <b>sonning kvadrati — tomoni shu songa teng bo'lgan kvadratning yuzi</b>.</p>
<p>Xuddi shunday, qirrasi 3 cm bo'lgan kubni qirrasi 1 cm bo'lgan kubchalardan yig'sak, har bir qavatda $3 \cdot 3 = 9$ ta kubcha, qavatlar soni 3 ta. Jami $3 \cdot 3 \cdot 3 = 3^3 = 27$ ta kubcha, ya'ni kubning hajmi $27\ \text{cm}^3$. Demak, <b>sonning kubi — qirrasi shu songa teng bo'lgan kubning hajmi</b>.</p>
<figure class="fig"><svg viewBox="0 0 580 270" role="img" aria-label="Chapda tomoni 4 bo'lgan, 16 ta katakchaga bo'lingan kvadrat; o'ngda qirrasi 3 bo'lgan, 27 ta kubchadan iborat kub">
<rect x="40" y="30" width="160" height="160" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="80" y1="30" x2="80" y2="190" stroke="var(--line)"/>
<line x1="120" y1="30" x2="120" y2="190" stroke="var(--line)"/>
<line x1="160" y1="30" x2="160" y2="190" stroke="var(--line)"/>
<line x1="40" y1="70" x2="200" y2="70" stroke="var(--line)"/>
<line x1="40" y1="110" x2="200" y2="110" stroke="var(--line)"/>
<line x1="40" y1="150" x2="200" y2="150" stroke="var(--line)"/>
<text x="120" y="212" fill="currentColor" font-size="16" text-anchor="middle">tomoni = 4</text>
<text x="120" y="240" fill="currentColor" font-size="16" text-anchor="middle">yuzi = 4² = 16</text>
<polygon points="340,90 460,90 500,50 380,50" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<polygon points="460,90 500,50 500,170 460,210" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="340" y="90" width="120" height="120" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="380" y1="90" x2="380" y2="210" stroke="var(--line)"/>
<line x1="420" y1="90" x2="420" y2="210" stroke="var(--line)"/>
<line x1="340" y1="130" x2="460" y2="130" stroke="var(--line)"/>
<line x1="340" y1="170" x2="460" y2="170" stroke="var(--line)"/>
<line x1="380" y1="90" x2="420" y2="50" stroke="var(--line)"/>
<line x1="420" y1="90" x2="460" y2="50" stroke="var(--line)"/>
<line x1="353" y1="77" x2="473" y2="77" stroke="var(--line)"/>
<line x1="367" y1="63" x2="487" y2="63" stroke="var(--line)"/>
<line x1="460" y1="130" x2="500" y2="90" stroke="var(--line)"/>
<line x1="460" y1="170" x2="500" y2="130" stroke="var(--line)"/>
<line x1="473" y1="77" x2="473" y2="197" stroke="var(--line)"/>
<line x1="487" y1="63" x2="487" y2="183" stroke="var(--line)"/>
<text x="400" y="235" fill="currentColor" font-size="16" text-anchor="middle">qirrasi = 3</text>
<text x="400" y="260" fill="currentColor" font-size="16" text-anchor="middle">hajmi = 3³ = 27</text>
</svg><figcaption>Sonning kvadrati — kvadrat yuzi, sonning kubi — kub hajmi.</figcaption></figure>
<p>O'qilishiga e'tibor bering: $7^2$ — "yettining kvadrati" yoki "yetti kvadrat", $7^3$ — "yettining kubi" yoki "yetti kub".</p>
<div class="box ex"><b>1-misol.</b> $12^2$ va $12^3$ ni hisoblang.
<ol class="steps"><li>$12^2 = 12 \cdot 12 = 144$.</li><li>$12^3 = 12^2 \cdot 12 = 144 \cdot 12 = 1728$.</li></ol>
<p><b>Javob:</b> $12^2 = 144$, $12^3 = 1728$.</p></div>
<div class="box ex"><b>2-misol.</b> Kvadrat shaklidagi xona tomoni 6 m. Uning yuzini toping. Qirrasi 6 dm bo'lgan kub shaklidagi idish hajmi qancha?
<ol class="steps"><li>Kvadrat yuzi tomonining kvadratiga teng: $6^2 = 36$, ya'ni $36\ \text{m}^2$.</li><li>Kub hajmi qirrasining kubiga teng: $6^3 = 6 \cdot 6 \cdot 6 = 216$, ya'ni $216\ \text{dm}^3$ (bu 216 litr!).</li></ol>
<p><b>Javob:</b> $36\ \text{m}^2$ va $216\ \text{dm}^3$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $5^2$ ni $5 \cdot 2 = 10$ deb hisoblash. Aslida $5^2 = 5 \cdot 5 = 25$. Xuddi shunday $4^3 \ne 12$, chunki $4^3 = 4 \cdot 4 \cdot 4 = 64$. Daraja ko'rsatkichi — nechta bir xil ko'paytuvchi borligini bildiradi, unga ko'paytirilmaydi.</div>

<h3>To'liq kvadratlar va to'liq kublar — ularni yoddan bilish foydali</h3>
<div class="box def"><b>Ta'rif.</b> Biror butun manfiy bo'lmagan sonning kvadrati bo'lgan son <b>to'liq kvadrat</b> (to'la kvadrat, kvadrat son) deyiladi: $0, 1, 4, 9, 16, 25, \ldots$ Biror butun manfiy bo'lmagan sonning kubi bo'lgan son <b>to'liq kub</b> (kub son) deyiladi: $0, 1, 8, 27, 64, 125, \ldots$</div>
<p>Quyidagi jadvallarni yaxshilab o'rganib chiqing. Ularni yoddan bilsangiz, ildizlarni bir zumda topasiz.</p>
<table class="tbl">
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$n^2$</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td></tr>
<tr><th>$n$</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td></tr>
<tr><th>$n^2$</th><td>121</td><td>144</td><td>169</td><td>196</td><td>225</td><td>256</td><td>289</td><td>324</td><td>361</td><td>400</td></tr>
</table>
<table class="tbl">
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$n^3$</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</table>
<p>Jadvallarda qiziqarli qonuniyatlar bor:</p>
<ul>
<li><b>To'liq kvadratlarning oxirgi raqami</b> faqat 0, 1, 4, 5, 6 yoki 9 bo'ladi. Shuning uchun oxirgi raqami 2, 3, 7 yoki 8 bo'lgan son (masalan, 2023, 1487, 528) hech qachon to'liq kvadrat emas!</li>
<li>Ketma-ket kvadratlar orasidagi farq toq sonlar: $4-1=3$, $9-4=5$, $16-9=7$, $25-16=9$, ... Ya'ni $1+3+5+7+\ldots$ yig'indilari kvadratlardir: $1+3+5+7 = 16 = 4^2$.</li>
<li>Oxiri nol bilan tugagan sonning kvadratida nollar soni ikki barobar ko'payadi: $30^2 = 900$, $200^2 = 40\,000$. Kubda esa uch barobar: $20^3 = 8000$, $100^3 = 1\,000\,000$.</li>
<li>Kublarning oxirgi raqami 0 dan 9 gacha istalgan raqam bo'lishi mumkin, lekin har bir oxirgi raqam faqat bitta asosdan keladi: $2^3$ ning oxiri 8, $8^3$ ning oxiri 2, $3^3$ ning oxiri 7, $7^3$ ning oxiri 3, qolganlarida esa ($0, 1, 4, 5, 6, 9$) asos va kubning oxirgi raqami bir xil.</li>
</ul>
<div class="box fact"><b>Qiziqarli fakt.</b> $1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36 = 6^2$, $1^3 + 2^3 + 3^3 + 4^3 = 100 = 10^2$. Birinchi bir nechta kublar yig'indisi har doim to'liq kvadrat bo'ladi! Tekshirib ko'ring: $1^3+2^3+3^3+4^3+5^3 = 225 = 15^2$.</div>

<h3>Kvadrat ildiz — kvadrati berilgan songa teng bo'lgan son</h3>
<p>Endi teskari savolni beramiz: <i>qaysi sonning kvadrati 49 ga teng?</i> Jadvaldan bilamiz: $7^2 = 49$. Bunday "orqaga qaytish" amali <b>kvadrat ildiz chiqarish</b> deyiladi. Ko'paytirishga bo'lish teskari bo'lgani kabi, kvadratga oshirishga kvadrat ildiz chiqarish teskari amaldir.</p>
<div class="box def"><b>Ta'rif.</b> Manfiy bo'lmagan $a$ sonining <b>arifmetik kvadrat ildizi</b> deb kvadrati $a$ ga teng bo'lgan manfiy bo'lmagan songa aytiladi. U $\sqrt{a}$ ko'rinishda belgilanadi va "$a$ ning kvadrat ildizi" deb o'qiladi. Shunday qilib, $\sqrt{a} = b$ yozuvi $b \ge 0$ va $b^2 = a$ ekanini bildiradi.</div>
<p>$\sqrt{\;}$ belgisi <b>ildiz belgisi</b> (radikal) deyiladi, uning ostidagi son esa <b>ildiz ostidagi son</b> deyiladi. Misollar:</p>
<ul>
<li>$\sqrt{9} = 3$, chunki $3 \ge 0$ va $3^2 = 9$;</li>
<li>$\sqrt{100} = 10$, chunki $10^2 = 100$;</li>
<li>$\sqrt{1} = 1$, chunki $1^2 = 1$;</li>
<li>$\sqrt{0} = 0$, chunki $0^2 = 0$.</li>
</ul>
<p>Nega "arifmetik" va nega "manfiy bo'lmagan" deymiz? Keyinroq manfiy sonlarni o'rganganingizda bilib olasiz: $(-3) \cdot (-3) = 9$ ham bo'ladi. Ya'ni kvadrati 9 ga teng bo'lgan ikkita son bor: $3$ va $-3$. Chalkashlik bo'lmasligi uchun matematiklar kelishib olishgan: $\sqrt{9}$ belgisi <b>faqat manfiy bo'lmaganini</b>, ya'ni 3 ni bildiradi. Shu sababli $\sqrt{9} = 3$, $\sqrt{9} \ne -3$.</p>
<div class="box rule"><b>Qoida.</b> Har qanday manfiy bo'lmagan $n$ son uchun $\sqrt{n^2} = n$ va $\left(\sqrt{a}\right)^2 = a$ (bu yerda $a \ge 0$). Kvadratga oshirish va kvadrat ildiz chiqarish bir-birini "yo'qotadi".</div>
<div class="box ex"><b>3-misol.</b> $\sqrt{64}$, $\sqrt{225}$, $\sqrt{3600}$ ni toping.
<ol class="steps"><li>$8^2 = 64$ bo'lgani uchun $\sqrt{64} = 8$.</li><li>Jadvaldan $15^2 = 225$, demak $\sqrt{225} = 15$.</li><li>$3600 = 36 \cdot 100 = 6^2 \cdot 10^2 = 60^2$, demak $\sqrt{3600} = 60$.</li></ol>
<p><b>Javob:</b> $8$; $15$; $60$.</p></div>
<div class="box ex"><b>4-misol.</b> Kvadrat shaklidagi gilamning yuzi $16\ \text{m}^2$. Uning tomoni necha metr?
<ol class="steps"><li>Kvadrat yuzi $S = a^2$, bu yerda $a$ — tomon. Demak, $a^2 = 16$.</li><li>Tomon uzunligi manfiy bo'lmaydi, shuning uchun $a = \sqrt{16} = 4$.</li></ol>
<p><b>Javob:</b> 4 m.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Kvadrat yuzi ma'lum bo'lsa, tomoni yuzning kvadrat ildiziga teng: $a = \sqrt{S}$. Kalkulyatorda bu amal $\sqrt{\;}$ tugmasi bilan bajariladi, lekin bu darsda biz uni qo'lda bajarishni o'rganamiz.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $\sqrt{16} = 8$ deb yozish (16 ni 2 ga bo'lib yuborish). Ildiz — bu yarmi emas! $8^2 = 64$, $16$ emas. To'g'ri javob: $\sqrt{16} = 4$. Har doim tekshiring: topgan sonni kvadratga oshirsangiz, ildiz ostidagi son chiqishi kerak.</div>

<h3>Kub ildiz — kubi berilgan songa teng bo'lgan son</h3>
<p>Xuddi shunday savol kub uchun ham beriladi: <i>qaysi sonning kubi 125 ga teng?</i> $5^3 = 125$, demak bu son 5.</p>
<div class="box def"><b>Ta'rif.</b> $a$ sonining <b>kub ildizi</b> deb kubi $a$ ga teng bo'lgan songa aytiladi. U $\sqrt[3]{a}$ ko'rinishda belgilanadi va "$a$ ning kub ildizi" deb o'qiladi. Ya'ni $\sqrt[3]{a} = b$ yozuvi $b^3 = a$ ekanini bildiradi.</div>
<p>Ildiz belgisining chap tepasidagi kichik "3" raqami <b>ildiz ko'rsatkichi</b> deyiladi: u kub ildizni kvadrat ildizdan ajratib turadi. Kvadrat ildizda ko'rsatkich 2 bo'lishi kerak edi, lekin u odatda yozilmaydi: $\sqrt{a}$ yozuvi $\sqrt[2]{a}$ ni bildiradi.</p>
<ul>
<li>$\sqrt[3]{8} = 2$, chunki $2^3 = 8$;</li>
<li>$\sqrt[3]{27} = 3$, chunki $3^3 = 27$;</li>
<li>$\sqrt[3]{1000} = 10$, chunki $10^3 = 1000$;</li>
<li>$\sqrt[3]{1} = 1$, $\sqrt[3]{0} = 0$.</li>
</ul>
<div class="box rule"><b>Qoida.</b> Har qanday $n$ son uchun $\sqrt[3]{n^3} = n$ va $\left(\sqrt[3]{a}\right)^3 = a$.</div>
<div class="box ex"><b>5-misol.</b> Kub shaklidagi akvariumning hajmi $343\ \text{dm}^3$. Uning qirrasini toping.
<ol class="steps"><li>Kub hajmi $V = a^3$. Demak, $a^3 = 343$.</li><li>Kublar jadvalidan $7^3 = 343$. Demak, $a = \sqrt[3]{343} = 7$.</li><li>Tekshiramiz: $7 \cdot 7 \cdot 7 = 49 \cdot 7 = 343$. To'g'ri.</li></ol>
<p><b>Javob:</b> 7 dm.</p></div>
<div class="box ex"><b>6-misol.</b> $\sqrt[3]{64\,000}$ ni toping.
<ol class="steps"><li>$64\,000 = 64 \cdot 1000 = 4^3 \cdot 10^3$.</li><li>$4^3 \cdot 10^3 = (4 \cdot 10)^3 = 40^3$.</li><li>Demak, $\sqrt[3]{64\,000} = 40$.</li></ol>
<p><b>Javob:</b> 40.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $\sqrt[3]{27} = 9$ deb yozish (27 ni 3 ga bo'lish). Kub ildiz — uchdan biri emas! $9^3 = 729$. To'g'ri javob: $\sqrt[3]{27} = 3$. Shuningdek, $\sqrt[3]{8}$ va $\sqrt{8}$ ni adashtirmang: $\sqrt[3]{8} = 2$, $\sqrt{8}$ esa butun son emas ($2^2 = 4 < 8 < 9 = 3^2$).</div>

<h3>Tub ko'paytuvchilar yordamida ildiz chiqarish: darajalarni 2 ga yoki 3 ga bo'ling</h3>
<p>Son katta bo'lsa (masalan, 1764 yoki 2744), uni jadvaldan topish qiyin. Bu yerda bizga 1-darsdagi tub ko'paytuvchilarga ajratish va 3-darsdagi darajalar yordam beradi.</p>
<p>G'oya oddiy: <b>to'liq kvadrat sonning tub ko'paytuvchilarini ikkita bir xil guruhga ajratish mumkin</b>. Har bir guruh ko'paytmasi — izlanayotgan kvadrat ildiz. Masalan, 144 ni olaylik:</p>
<p>$$144 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 = (2 \cdot 2 \cdot 3) \cdot (2 \cdot 2 \cdot 3) = 12 \cdot 12 = 12^2.$$</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="144 ning tub ko'paytuvchilari ikki bir xil guruhga ajratilgan: 2, 2, 3 va 2, 2, 3; har bir guruh ko'paytmasi 12">
<text x="280" y="28" fill="currentColor" font-size="18" text-anchor="middle">144 = 2 · 2 · 2 · 2 · 3 · 3</text>
<rect x="40" y="50" width="220" height="80" rx="12" fill="var(--soft)" stroke="var(--line)"/>
<rect x="300" y="50" width="220" height="80" rx="12" fill="var(--soft)" stroke="var(--line)"/>
<circle cx="90" cy="90" r="22" fill="var(--blue2)"/><text x="90" y="96" fill="currentColor" font-size="18" text-anchor="middle">2</text>
<circle cx="150" cy="90" r="22" fill="var(--blue2)"/><text x="150" y="96" fill="currentColor" font-size="18" text-anchor="middle">2</text>
<circle cx="210" cy="90" r="22" fill="var(--red)"/><text x="210" y="96" fill="currentColor" font-size="18" text-anchor="middle">3</text>
<circle cx="350" cy="90" r="22" fill="var(--blue2)"/><text x="350" y="96" fill="currentColor" font-size="18" text-anchor="middle">2</text>
<circle cx="410" cy="90" r="22" fill="var(--blue2)"/><text x="410" y="96" fill="currentColor" font-size="18" text-anchor="middle">2</text>
<circle cx="470" cy="90" r="22" fill="var(--red)"/><text x="470" y="96" fill="currentColor" font-size="18" text-anchor="middle">3</text>
<text x="150" y="160" fill="currentColor" font-size="16" text-anchor="middle">1-guruh: 2 · 2 · 3 = 12</text>
<text x="410" y="160" fill="currentColor" font-size="16" text-anchor="middle">2-guruh: 2 · 2 · 3 = 12</text>
<text x="280" y="205" fill="currentColor" font-size="18" text-anchor="middle">144 = 12 · 12, demak √144 = 12</text>
</svg><figcaption>To'liq kvadratning tub ko'paytuvchilari ikkita teng guruhga bo'linadi.</figcaption></figure>
<p>Daraja ko'rinishida bu yanada qisqa: $144 = 2^4 \cdot 3^2$. Ikkita teng guruhga ajratish — bu har bir daraja ko'rsatkichini 2 ga bo'lish demak: $\sqrt{2^4 \cdot 3^2} = 2^2 \cdot 3^1 = 12$.</p>
<div class="box rule"><b>Qoida.</b> To'liq kvadratning kvadrat ildizini topish uchun: 1) sonni tub ko'paytuvchilarga ajratib, daraja ko'rinishida yozing; 2) har bir daraja ko'rsatkichini <b>2 ga bo'ling</b>; 3) hosil bo'lgan ko'paytmani hisoblang.<br>To'liq kubning kub ildizini topish uchun har bir daraja ko'rsatkichini <b>3 ga bo'ling</b>.</div>
<p>Nega bunday? Chunki darajalar qoidasiga ko'ra $(2^2 \cdot 3)^2 = 2^4 \cdot 3^2$: kvadratga oshirganda ko'rsatkichlar 2 ga ko'payadi, demak ildiz chiqarganda 2 ga bo'linadi. Kubga oshirganda ko'rsatkichlar 3 ga ko'payadi, kub ildizda esa 3 ga bo'linadi.</p>
<div class="box ex"><b>7-misol.</b> $\sqrt{1764}$ ni tub ko'paytuvchilarga ajratish orqali toping.
<ol class="steps"><li>Qisqa bo'lish usuli bilan ajratamiz: $1764 : 2 = 882$, $882 : 2 = 441$, $441 : 3 = 147$, $147 : 3 = 49$, $49 : 7 = 7$, $7 : 7 = 1$.</li><li>Demak, $1764 = 2^2 \cdot 3^2 \cdot 7^2$. Barcha ko'rsatkichlar juft — bu to'liq kvadrat.</li><li>Ko'rsatkichlarni 2 ga bo'lamiz: $\sqrt{1764} = 2 \cdot 3 \cdot 7 = 42$.</li><li>Tekshiruv: $42^2 = 1764$. To'g'ri.</li></ol>
<p><b>Javob:</b> 42.</p></div>
<div class="box ex"><b>8-misol.</b> Kvadrat yuzi $1521\ \text{cm}^2$. Tomonini toping.
<ol class="steps"><li>$1521 : 3 = 507$, $507 : 3 = 169$, $169 : 13 = 13$, $13 : 13 = 1$. Demak $1521 = 3^2 \cdot 13^2$.</li><li>Tomon $= \sqrt{1521} = 3 \cdot 13 = 39$.</li></ol>
<p><b>Javob:</b> 39 cm.</p></div>
<div class="box ex"><b>9-misol.</b> $\sqrt[3]{2744}$ ni toping.
<ol class="steps"><li>$2744 : 2 = 1372$, $1372 : 2 = 686$, $686 : 2 = 343$, $343 : 7 = 49$, $49 : 7 = 7$, $7 : 7 = 1$.</li><li>Demak, $2744 = 2^3 \cdot 7^3$. Ko'rsatkichlar 3 ga bo'linadi — to'liq kub.</li><li>Ko'rsatkichlarni 3 ga bo'lamiz: $\sqrt[3]{2744} = 2 \cdot 7 = 14$.</li></ol>
<p><b>Javob:</b> 14.</p></div>
<div class="box ex"><b>10-misol.</b> $\sqrt[3]{216}$ va $\sqrt[3]{3^{12} \cdot 5^{9}}$ ni toping (ikkinchisini daraja ko'rinishida qoldiring).
<ol class="steps"><li>$216 = 2^3 \cdot 3^3$, demak $\sqrt[3]{216} = 2 \cdot 3 = 6$. Uchta teng guruh: $(2 \cdot 3)(2 \cdot 3)(2 \cdot 3)$.</li><li>$\sqrt[3]{3^{12} \cdot 5^{9}} = 3^{12:3} \cdot 5^{9:3} = 3^4 \cdot 5^3$.</li></ol>
<p><b>Javob:</b> $6$; $3^4 \cdot 5^3$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ildiz chiqarganda ko'rsatkichdan 2 ni <i>ayirish</i>: $\sqrt{2^6} = 2^4$ — noto'g'ri! Ko'rsatkich 2 ga <b>bo'linadi</b>: $\sqrt{2^6} = 2^3 = 8$. Tekshiruv: $8^2 = 64 = 2^6$. Yana bir xato — asosni bo'lish: $\sqrt{6^2} = 3^2$ emas, balki $6$.</div>

<h3>Son to'liq kvadratmi yoki to'liq kubmi — daraja ko'rsatkichlari aytib beradi</h3>
<p>Oldingi bo'limdagi qoidadan muhim xulosa kelib chiqadi:</p>
<div class="box rule"><b>Qoida.</b> Natural son <b>to'liq kvadrat</b> bo'ladi, faqat va faqat uning tub ko'paytuvchilarga yoyilmasidagi <b>barcha</b> daraja ko'rsatkichlari <b>juft</b> bo'lsa (2 ga bo'linsa).<br>Natural son <b>to'liq kub</b> bo'ladi, faqat va faqat barcha daraja ko'rsatkichlari <b>3 ga bo'linsa</b>.<br>Son ham to'liq kvadrat, ham to'liq kub bo'lishi uchun barcha ko'rsatkichlar <b>6 ga bo'linishi</b> kerak (6 = EKUK(2; 3)).</div>
<div class="box ex"><b>11-misol.</b> $N = 2^6 \cdot 3^{12} \cdot 5^{36}$. $N$ to'liq kvadratmi? To'liq kubmi?
<ol class="steps"><li>Ko'rsatkichlar: 6, 12, 36 — hammasi juft, demak $N$ to'liq kvadrat: $\sqrt{N} = 2^3 \cdot 3^6 \cdot 5^{18}$.</li><li>6, 12, 36 — hammasi 3 ga ham bo'linadi, demak $N$ to'liq kub ham: $\sqrt[3]{N} = 2^2 \cdot 3^4 \cdot 5^{12}$.</li></ol>
<p><b>Javob:</b> ham to'liq kvadrat, ham to'liq kub (barcha ko'rsatkichlar 6 ga bo'linadi).</p></div>
<div class="box ex"><b>12-misol.</b> 540 to'liq kvadratmi?
<ol class="steps"><li>$540 = 2^2 \cdot 3^3 \cdot 5$.</li><li>3 ning ko'rsatkichi 3 (toq), 5 ning ko'rsatkichi 1 (toq). Demak 540 to'liq kvadrat emas.</li><li>To'liq kub ham emas: 2 ning ko'rsatkichi 2, u 3 ga bo'linmaydi.</li></ol>
<p><b>Javob:</b> yo'q.</p></div>
<p>Bu qoida yordamida "sonni to'liq kvadrat qilish uchun eng kamida nimaga ko'paytirish kerak?" degan savolga ham javob beramiz: yetishmayotgan tub ko'paytuvchilarni qo'shib, ko'rsatkichlarni juft (yoki 3 ga karrali) qilamiz.</p>
<div class="box ex"><b>13-misol.</b> $40 \cdot n$ to'liq kvadrat bo'ladigan eng kichik natural $n$ ni toping.
<ol class="steps"><li>$40 = 2^3 \cdot 5^1$.</li><li>Ko'rsatkichlarni juft qilish uchun eng kamida bitta 2 va bitta 5 yetishmaydi: $2^3 \cdot 5^1 \cdot (2 \cdot 5) = 2^4 \cdot 5^2$.</li><li>Demak $n = 2 \cdot 5 = 10$. Tekshiruv: $40 \cdot 10 = 400 = 20^2$.</li></ol>
<p><b>Javob:</b> 10.</p></div>
<div class="box ex"><b>14-misol.</b> $540 \cdot m$ to'liq kub bo'ladigan eng kichik natural $m$ ni toping.
<ol class="steps"><li>$540 = 2^2 \cdot 3^3 \cdot 5^1$.</li><li>Ko'rsatkichlar 3 ga bo'linishi kerak: 2 ga yana bitta 2, 5 ga yana ikkita 5 kerak; $3^3$ joyida.</li><li>$m = 2 \cdot 5^2 = 50$. Tekshiruv: $540 \cdot 50 = 27\,000 = 30^3$.</li></ol>
<p><b>Javob:</b> 50.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Tez tekshiruv: agar son 2, 3, 7 yoki 8 raqami bilan tugasa, u to'liq kvadrat emas. Lekin oxirgi raqam 0, 1, 4, 5, 6, 9 bo'lsa, bu hali to'liq kvadrat degani emas (masalan, $11$, $24$, $50$). Ishonchli usul — tub ko'paytuvchilarga ajratish.</div>

<h3>To'liq kvadrat bo'lmagan sonning ildizi ikki butun son orasida yotadi</h3>
<p>$\sqrt{50}$ nechaga teng? 50 jadvalda yo'q: $7^2 = 49$, $8^2 = 64$. Kvadrati 50 ga teng bo'lgan butun son mavjud emas. Lekin ildizni <b>baholash</b> mumkin: $49 < 50 < 64$ bo'lgani uchun $\sqrt{49} < \sqrt{50} < \sqrt{64}$, ya'ni
$$7 < \sqrt{50} < 8.$$</p>
<div class="box rule"><b>Qoida.</b> Agar $n^2 < a < (n+1)^2$ bo'lsa, $n < \sqrt{a} < n+1$ bo'ladi. Ya'ni $\sqrt{a}$ ni baholash uchun $a$ dan kichik eng katta to'liq kvadratni va $a$ dan katta eng kichik to'liq kvadratni toping. Kub ildiz uchun ham xuddi shunday: $n^3 < a < (n+1)^3$ bo'lsa, $n < \sqrt[3]{a} < n+1$.</div>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="6 dan 9 gacha sonlar o'qi; ildiz 50 nuqtasi 7 va 8 orasida, 7 ga juda yaqin">
<rect x="200" y="110" width="160" height="20" fill="var(--soft)"/>
<line x1="20" y1="120" x2="540" y2="120" stroke="currentColor" stroke-width="2"/>
<polygon points="540,120 528,114 528,126" fill="currentColor"/>
<line x1="40" y1="110" x2="40" y2="130" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="110" x2="200" y2="130" stroke="currentColor" stroke-width="2"/>
<line x1="360" y1="110" x2="360" y2="130" stroke="currentColor" stroke-width="2"/>
<line x1="520" y1="110" x2="520" y2="130" stroke="currentColor" stroke-width="2"/>
<text x="40" y="152" fill="currentColor" font-size="16" text-anchor="middle">6</text>
<text x="200" y="152" fill="currentColor" font-size="16" text-anchor="middle">7</text>
<text x="360" y="152" fill="currentColor" font-size="16" text-anchor="middle">8</text>
<text x="520" y="152" fill="currentColor" font-size="16" text-anchor="middle">9</text>
<text x="40" y="180" fill="currentColor" font-size="14" text-anchor="middle">6² = 36</text>
<text x="200" y="180" fill="currentColor" font-size="14" text-anchor="middle">7² = 49</text>
<text x="360" y="180" fill="currentColor" font-size="14" text-anchor="middle">8² = 64</text>
<text x="520" y="180" fill="currentColor" font-size="14" text-anchor="middle">9² = 81</text>
<circle cx="211" cy="120" r="7" fill="var(--red)"/>
<line x1="211" y1="60" x2="211" y2="110" stroke="var(--red)" stroke-width="2"/>
<text x="225" y="50" fill="currentColor" font-size="16">√50 ≈ 7,07 (50 soni 49 ga juda yaqin)</text>
</svg><figcaption>$\sqrt{50}$ 7 va 8 orasida yotadi va 7 ga ancha yaqin.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> $\sqrt{200}$ qaysi ikki ketma-ket butun son orasida yotadi?
<ol class="steps"><li>Kvadratlar jadvalidan: $14^2 = 196$, $15^2 = 225$.</li><li>$196 < 200 < 225$, demak $14 < \sqrt{200} < 15$.</li></ol>
<p><b>Javob:</b> 14 va 15 orasida.</p></div>
<div class="box ex"><b>16-misol.</b> $\sqrt[3]{100}$ qaysi ikki ketma-ket butun son orasida?
<ol class="steps"><li>Kublar jadvalidan: $4^3 = 64$, $5^3 = 125$.</li><li>$64 < 100 < 125$, demak $4 < \sqrt[3]{100} < 5$.</li></ol>
<p><b>Javob:</b> 4 va 5 orasida.</p></div>

<h3>Kalkulyatorsiz taxminiy qiymat: avval baholang, keyin aniqlang</h3>
<p>Ildizning taxminiy qiymatini kalkulyatorsiz ham topish mumkin. Eng oddiy usul — <b>sinab ko'rish</b>:</p>
<ol>
<li>Ildiz qaysi ikki butun son orasida ekanini toping.</li>
<li>Ildiz ostidagi son qaysi to'liq kvadratga yaqinroq bo'lsa, ildiz o'sha butun songa yaqinroq bo'ladi.</li>
<li>O'nli kasrni tanlab, kvadratga oshirib tekshiring.</li>
</ol>
<div class="box ex"><b>17-misol.</b> $\sqrt{50}$ ning taxminiy qiymatini o'ndan birlar aniqligida toping.
<ol class="steps"><li>$7 < \sqrt{50} < 8$. 50 soni 49 ga juda yaqin (farq 1), 64 dan esa uzoq (farq 14). Demak ildiz 7 ga yaqin.</li><li>Sinaymiz: $7{,}1^2 = 50{,}41$ — bu 50 dan biroz katta. $7{,}0^2 = 49$ — kichik. Demak $7{,}0 < \sqrt{50} < 7{,}1$.</li><li>50 soni 49 dan 1 ga, 50,41 dan 0,41 ga farq qiladi, ya'ni 7,1 ga yaqinroq.</li></ol>
<p><b>Javob:</b> $\sqrt{50} \approx 7{,}1$ (aniqrog'i $7{,}07\ldots$).</p></div>
<div class="box ex"><b>18-misol.</b> Kvadrat shaklidagi maydonning yuzi $30\ \text{m}^2$. Uning tomoni taxminan necha metr?
<ol class="steps"><li>$5^2 = 25$, $6^2 = 36$, demak $5 < \sqrt{30} < 6$.</li><li>30 soni 25 va 36 ning deyarli o'rtasida, biroz 25 ga yaqin. $5{,}5^2 = 30{,}25$ — 30 ga juda yaqin!</li><li>$5{,}4^2 = 29{,}16 < 30 < 30{,}25 = 5{,}5^2$. Demak tomoni taxminan $5{,}5$ m (biroz kamroq).</li></ol>
<p><b>Javob:</b> taxminan 5,5 m.</p></div>
<div class="box fact"><b>Hayotda.</b> Qadimgi bobilliklar ishlatgan aqlli usul bor (keyinchalik Iskandariyalik Geron ham tasvirlagan). $\sqrt{50}$ ni topish uchun taxmin qilamiz: 7. Keyin $50 : 7 \approx 7{,}14$ ni hisoblaymiz. Haqiqiy ildiz 7 va 7,14 orasida bo'ladi, shuning uchun ularning o'rta qiymatini olamiz: $(7 + 7{,}14) : 2 = 7{,}07$. Bu juda aniq natija! Usulni takrorlasangiz, natija yanada aniqlashadi.</div>

<h3>Ildizlarni ko'paytirish va bo'lish — oddiy qoidalar</h3>
<p>Ko'paytmaning ildizini olishda qulay qoida bor. Butun ildizlar misolida ko'raylik:</p>
<p>$$\sqrt{4 \cdot 25} = \sqrt{100} = 10, \qquad \sqrt{4} \cdot \sqrt{25} = 2 \cdot 5 = 10.$$</p>
<p>Natijalar bir xil! Bo'lishda ham shunday: $\sqrt{144 : 16} = \sqrt{9} = 3$ va $\sqrt{144} : \sqrt{16} = 12 : 4 = 3$.</p>
<div class="box rule"><b>Qoida.</b> Manfiy bo'lmagan $a$ va $b$ uchun:<br>$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$, $\quad \sqrt{a : b} = \sqrt{a} : \sqrt{b}$ ($b \ne 0$).<br>Kub ildiz uchun ham: $\sqrt[3]{a \cdot b} = \sqrt[3]{a} \cdot \sqrt[3]{b}$.</div>
<div class="box ex"><b>19-misol.</b> $\sqrt{36 \cdot 49}$ va $\sqrt[3]{8 \cdot 125}$ ni hisoblang.
<ol class="steps"><li>$\sqrt{36 \cdot 49} = \sqrt{36} \cdot \sqrt{49} = 6 \cdot 7 = 42$. (Tekshiruv: $36 \cdot 49 = 1764$, yuqorida $\sqrt{1764} = 42$ edi.)</li><li>$\sqrt[3]{8 \cdot 125} = \sqrt[3]{8} \cdot \sqrt[3]{125} = 2 \cdot 5 = 10$.</li></ol>
<p><b>Javob:</b> 42; 10.</p></div>
<div class="box ex"><b>20-misol.</b> $\sqrt{900 : 25}$ ni ikki usulda hisoblang.
<ol class="steps"><li>1-usul: $900 : 25 = 36$, $\sqrt{36} = 6$.</li><li>2-usul: $\sqrt{900} : \sqrt{25} = 30 : 5 = 6$.</li></ol>
<p><b>Javob:</b> 6.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Qo'shish va ayirish uchun bunday qoida <b>yo'q</b>! $\sqrt{9 + 16} \ne \sqrt{9} + \sqrt{16}$. Tekshiring: $\sqrt{9 + 16} = \sqrt{25} = 5$, lekin $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Avval ildiz ostidagi amalni bajaring, keyin ildiz chiqaring.</div>

<h3>Ildizlar hayotda: maydon, idish, kafel</h3>
<p>Ildiz chiqarish yuz yoki hajm ma'lum bo'lib, o'lcham noma'lum bo'lgan har qanday vaziyatda kerak bo'ladi.</p>
<ul>
<li><b>Kvadrat maydon.</b> Fermer $2500\ \text{m}^2$ li kvadrat maydonni o'rab chiqmoqchi. Tomoni $\sqrt{2500} = 50$ m, perimetri $4 \cdot 50 = 200$ m — shuncha panjara kerak.</li>
<li><b>Kub idish.</b> 1 litr $= 1\ \text{dm}^3$. Hajmi 27 litr bo'lgan kub idishning qirrasi $\sqrt[3]{27} = 3$ dm $= 30$ cm.</li>
<li><b>Kafel.</b> 400 ta bir xil kvadrat kafeldan kvadrat pol yotqizilgan. Har bir qatorda $\sqrt{400} = 20$ ta kafel bor.</li>
<li><b>Saf.</b> 196 o'quvchi kvadrat shaklida saf tortsa, har bir qatorda $\sqrt{196} = 14$ kishi bo'ladi.</li>
</ul>
<div class="box ex"><b>21-misol.</b> Kvadrat xona poli tomoni 30 cm bo'lgan 225 ta kvadrat kafel bilan to'liq qoplangan. Xona tomoni necha metr?
<ol class="steps"><li>Bir qatordagi kafellar soni: $\sqrt{225} = 15$.</li><li>Xona tomoni: $15 \cdot 30 = 450$ cm $= 4{,}5$ m.</li></ol>
<p><b>Javob:</b> 4,5 m.</p></div>
<div class="box ex"><b>22-misol.</b> Simdan kub karkasi yasaldi. Kub hajmi $10\,648\ \text{cm}^3$. Qancha sim ishlatilgan?
<ol class="steps"><li>$10\,648 = 2^3 \cdot 11^3$ (chunki $10\,648 : 8 = 1331 = 11^3$).</li><li>Qirra $= \sqrt[3]{10\,648} = 2 \cdot 11 = 22$ cm.</li><li>Kubning 12 ta qirrasi bor: $12 \cdot 22 = 264$ cm.</li></ol>
<p><b>Javob:</b> 264 cm.</p></div>

<h3>Tarixdan: Bobil loy taxtachasidan ildiz belgisigacha</h3>
<div class="box fact"><b>Tarixdan.</b> Hozir AQShning Yel universiteti kolleksiyasida saqlanayotgan <b>YBC 7289</b> raqamli bobil loy taxtachasi taxminan miloddan avvalgi 1800–1600-yillarga oid. Unda kvadrat va uning diagonali chizilgan, diagonal yonida esa oltmishlik sanoq tizimida $\sqrt{2}$ ning qiymati yozilgan: $1;24,51,10$. O'nli kasrga o'girsak, bu $1{,}41421296\ldots$ — haqiqiy qiymat $1{,}41421356\ldots$ ga juda yaqin! Ya'ni bobilliklar 3700 yil oldin ildizni millionning bir necha ulushigacha aniq hisoblay olishgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> $\sqrt{2}$ — tomoni 1 bo'lgan kvadrat diagonalining uzunligi. Qadimgi yunon matematiklari (Pifagor maktabi) $\sqrt{2}$ ni hech qanday kasr ko'rinishida aniq yozib bo'lmasligini isbotlashgan. Afsonaga ko'ra, bu kashfiyot ularni qattiq hayratga solgan, chunki ular "har qanday son butun sonlar nisbati" deb ishonishgan. Bunday sonlar keyinchalik <i>irratsional sonlar</i> deb ataldi — ular bilan kursning keyingi bosqichlarida yana tanishasiz.</div>
<div class="box fact"><b>Tarixdan.</b> "Ildiz" so'zining o'zi ham qiziqarli tarixga ega. Al-Xorazmiy (IX asr) o'z asarlarida noma'lum sonni arabcha "jizr" — "ildiz, tomir" deb atagan. Lotin tiliga tarjimada bu so'z <i>radix</i> (ildiz) bo'lib qoldi, "radikal" so'zi shundan kelib chiqqan. Samarqandda Ulug'bek rasadxonasida ishlagan G'iyosiddin Jamshid al-Koshiy 1427-yilda yozgan "Miftoh al-hisob" ("Hisob kaliti") asarida istalgan darajali ildizni chiqarish usulini batafsil bayon qilgan.</div>
<div class="box fact"><b>Tarixdan.</b> $\sqrt{\;}$ belgisi birdaniga paydo bo'lmagan. O'rta asrlarda Yevropada ildiz <i>radix</i> so'zining bosh harfi "R" bilan belgilangan. Hozirgi belgiga o'xshash ilmoqli belgini nemis matematigi Kristof Rudolf 1525-yilda chop etilgan algebra kitobida ishlatgan; ko'pchilik tarixchilar uni kichik "r" harfining o'zgargan shakli deb hisoblaydi. Ildiz ostidagi ifodani qamrab oluvchi gorizontal chiziqni esa fransuz olimi Rene Dekart 1637-yilda "Geometriya" asarida qo'shgan.</div>

<h3>Ko'p uchraydigan xatolar — bir joyda</h3>
<table class="tbl">
<tr><th>Noto'g'ri</th><th>To'g'ri</th><th>Sababi</th></tr>
<tr><td>$\sqrt{16} = 8$</td><td>$\sqrt{16} = 4$</td><td>Ildiz — yarmi emas: $4^2 = 16$</td></tr>
<tr><td>$\sqrt[3]{27} = 9$</td><td>$\sqrt[3]{27} = 3$</td><td>Kub ildiz — uchdan biri emas: $3^3 = 27$</td></tr>
<tr><td>$\sqrt{9} = -3$</td><td>$\sqrt{9} = 3$</td><td>Arifmetik ildiz manfiy bo'lmaydi</td></tr>
<tr><td>$\sqrt{2^6} = 2^4$</td><td>$\sqrt{2^6} = 2^3$</td><td>Ko'rsatkich 2 ga bo'linadi, ayirilmaydi</td></tr>
<tr><td>$\sqrt{9+16} = 7$</td><td>$\sqrt{9+16} = 5$</td><td>Yig'indining ildizi ildizlar yig'indisiga teng emas</td></tr>
<tr><td>$3^2 = 6$</td><td>$3^2 = 9$</td><td>Kvadrat — o'ziga ko'paytirish, 2 ga emas</td></tr>
<tr><td>$\sqrt{50} = 25$</td><td>$7 < \sqrt{50} < 8$</td><td>50 to'liq kvadrat emas, ildizi butun emas</td></tr>
</table>

<h3>Xulosa</h3>
<ul>
<li>$a^2 = a \cdot a$ — sonning kvadrati (tomoni $a$ bo'lgan kvadrat yuzi); $a^3 = a \cdot a \cdot a$ — sonning kubi (qirrasi $a$ bo'lgan kub hajmi).</li>
<li>To'liq kvadratlar: 0, 1, 4, 9, 16, 25, ..., 400; to'liq kublar: 0, 1, 8, 27, 64, 125, ..., 1000. Jadvallarni yoddan biling.</li>
<li>$\sqrt{a} = b$, agar $b \ge 0$ va $b^2 = a$ bo'lsa (arifmetik kvadrat ildiz). $\sqrt[3]{a} = b$, agar $b^3 = a$ bo'lsa.</li>
<li>Ildiz chiqarish uchun sonni tub ko'paytuvchilarga ajrating va ko'rsatkichlarni kvadrat ildizda 2 ga, kub ildizda 3 ga bo'ling.</li>
<li>Son to'liq kvadrat ⇔ barcha ko'rsatkichlar juft; to'liq kub ⇔ barcha ko'rsatkichlar 3 ga bo'linadi; ikkalasi ham ⇔ 6 ga bo'linadi.</li>
<li>Agar $n^2 < a < (n+1)^2$ bo'lsa, $n < \sqrt{a} < n+1$. Taxminiy qiymatni sinab ko'rish yoki bobil usuli bilan topish mumkin.</li>
<li>$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$, $\sqrt{a : b} = \sqrt{a} : \sqrt{b}$, lekin $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.</li>
<li>Har doim tekshiring: topilgan ildizni kvadratga (kubga) oshirsangiz, berilgan son chiqishi kerak.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt{196}$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$196 : 2 = 98$, $98 : 2 = 49$, $49 : 7 = 7$, $7 : 7 = 1$.</li><li>$196 = 2^2 \cdot 7^2$ — barcha ko'rsatkichlar juft.</li><li>Ko'rsatkichlarni 2 ga bo'lamiz: $\sqrt{196} = 2 \cdot 7 = 14$.</li><li>Tekshiruv: $14^2 = 196$.</li></ol>`,
      a: String.raw`14`
    },
    {
      q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt[3]{343}$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$343 : 7 = 49$, $49 : 7 = 7$, $7 : 7 = 1$.</li><li>$343 = 7^3$.</li><li>Ko'rsatkichni 3 ga bo'lamiz: $\sqrt[3]{343} = 7$.</li></ol>`,
      a: String.raw`7`
    },
    {
      q: String.raw`$\sqrt{2^4 \cdot 3^2 \cdot 5^2}$ ni hisoblang.`,
      steps: String.raw`<ol class="steps"><li>Ko'rsatkichlarni 2 ga bo'lamiz: $2^2 \cdot 3^1 \cdot 5^1$.</li><li>$4 \cdot 3 \cdot 5 = 60$.</li><li>Tekshiruv: $2^4 \cdot 3^2 \cdot 5^2 = 16 \cdot 9 \cdot 25 = 3600 = 60^2$.</li></ol>`,
      a: String.raw`60`
    },
    {
      q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt[3]{1728}$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$1728 : 2 = 864$, $864 : 2 = 432$, $432 : 2 = 216$, $216 : 2 = 108$, $108 : 2 = 54$, $54 : 2 = 27$, $27 : 3 = 9$, $9 : 3 = 3$, $3 : 3 = 1$.</li><li>$1728 = 2^6 \cdot 3^3$.</li><li>Ko'rsatkichlarni 3 ga bo'lamiz: $2^2 \cdot 3 = 12$.</li></ol>`,
      a: String.raw`12`
    },
    {
      q: String.raw`Son tub ko'paytuvchilarga yoyilgan holda berilgan: $2^6 \cdot 3^4 \cdot 5^{12}$. a) U to'liq kvadratmi? b) To'liq kubmi?`,
      steps: String.raw`<ol class="steps"><li>Ko'rsatkichlar: 6, 4, 12 — hammasi juft. Demak, to'liq kvadrat: $\sqrt{N} = 2^3 \cdot 3^2 \cdot 5^6$.</li><li>To'liq kub bo'lishi uchun hamma ko'rsatkichlar 3 ga bo'linishi kerak. 4 soni 3 ga bo'linmaydi, demak to'liq kub emas.</li></ol>`,
      a: String.raw`a) ha; b) yo'q`
    },
    {
      q: String.raw`Kvadratning yuzi $7225\ \text{cm}^2$. Tub ko'paytuvchilar yordamida uning tomonini toping.`,
      steps: String.raw`<ol class="steps"><li>$7225$ 5 bilan tugaydi: $7225 : 5 = 1445$, $1445 : 5 = 289$, $289 : 17 = 17$, $17 : 17 = 1$.</li><li>$7225 = 5^2 \cdot 17^2$.</li><li>Tomon $= \sqrt{7225} = 5 \cdot 17 = 85$ cm.</li></ol>`,
      a: String.raw`85 cm`
    },
    {
      q: String.raw`$\sqrt{50}$ qaysi ikki ketma-ket butun son orasida yotadi? Uning taxminiy qiymatini o'ndan birlar aniqligida toping.`,
      steps: String.raw`<ol class="steps"><li>$7^2 = 49 < 50 < 64 = 8^2$, demak $7 < \sqrt{50} < 8$.</li><li>50 soni 49 ga juda yaqin, demak ildiz 7 ga yaqin.</li><li>$7{,}1^2 = 50{,}41$ — 50 dan biroz katta, $7^2 = 49$ — kichik. 50 soni 50,41 ga yaqinroq.</li></ol><p>Demak $\sqrt{50} \approx 7{,}1$.</p>`,
      a: String.raw`7 va 8 orasida; $\approx 7{,}1$`
    },
    {
      q: String.raw`$24 \cdot k$ to'liq kvadrat bo'ladigan eng kichik natural $k$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$24 = 2^3 \cdot 3^1$.</li><li>Ko'rsatkichlarni juft qilish uchun yana bitta 2 va bitta 3 kerak.</li><li>$k = 2 \cdot 3 = 6$. Tekshiruv: $24 \cdot 6 = 144 = 12^2$.</li></ol>`,
      a: String.raw`6`
    },
    {
      q: String.raw`$600 \cdot k$ to'liq kub bo'ladigan eng kichik natural $k$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$600 = 2^3 \cdot 3^1 \cdot 5^2$.</li><li>Ko'rsatkichlar 3 ga bo'linishi kerak: $2^3$ joyida, 3 ga yana ikkita 3, 5 ga yana bitta 5 kerak.</li><li>$k = 3^2 \cdot 5 = 45$. Tekshiruv: $600 \cdot 45 = 27\,000 = 30^3$.</li></ol>`,
      a: String.raw`45`
    },
    {
      q: String.raw`Hisoblang: a) $\sqrt{16 \cdot 81}$; b) $\sqrt[3]{8 \cdot 125}$; d) $\sqrt{9 + 16}$.`,
      steps: String.raw`<ol class="steps"><li>a) $\sqrt{16 \cdot 81} = \sqrt{16} \cdot \sqrt{81} = 4 \cdot 9 = 36$.</li><li>b) $\sqrt[3]{8 \cdot 125} = 2 \cdot 5 = 10$.</li><li>d) Yig'indi uchun ko'paytma qoidasi ishlamaydi! Avval qo'shamiz: $9 + 16 = 25$, $\sqrt{25} = 5$ (7 emas).</li></ol>`,
      a: String.raw`a) 36; b) 10; d) 5`
    },
    {
      q: String.raw`Simdan kub karkasi yasaldi. Kubning hajmi $3375\ \text{cm}^3$. a) Kub qirrasini toping. b) Qancha sim ishlatilgan?`,
      steps: String.raw`<ol class="steps"><li>$3375 : 5 = 675$, $675 : 5 = 135$, $135 : 5 = 27 = 3^3$. Demak $3375 = 3^3 \cdot 5^3$.</li><li>Qirra $= \sqrt[3]{3375} = 3 \cdot 5 = 15$ cm.</li><li>Kubda 12 ta qirra bor: $12 \cdot 15 = 180$ cm.</li></ol>`,
      a: String.raw`a) 15 cm; b) 180 cm`
    },
    {
      q: String.raw`1575 ning bo'luvchilari orasidan eng kattasi to'liq kvadrat bo'lganini toping.`,
      steps: String.raw`<ol class="steps"><li>$1575 = 3^2 \cdot 5^2 \cdot 7$.</li><li>Bo'luvchi to'liq kvadrat bo'lishi uchun undagi ko'rsatkichlar juft va 1575 dagidan katta bo'lmasligi kerak.</li><li>Eng kattasi: $3^2 \cdot 5^2 = 225$ (7 ni olib bo'lmaydi, uning ko'rsatkichi 1).</li></ol>`,
      a: String.raw`225`
    }
  ],
  homework: [
    { q: String.raw`$\sqrt{81}$ ni toping.`, a: ["9"] },
    { q: String.raw`$\sqrt{169}$ ni toping.`, a: ["13"], hint: String.raw`Kvadratlar jadvalidan foydalaning.` },
    { q: String.raw`$\sqrt[3]{125}$ ni toping.`, a: ["5"] },
    { q: String.raw`$17^2$ ni hisoblang.`, a: ["289"] },
    { q: String.raw`$6^3$ ni hisoblang.`, a: ["216"] },
    { q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt{256}$ ni toping.`, a: ["16"], hint: String.raw`256 ni faqat 2 larga ajrating va ko'rsatkichni 2 ga bo'ling.` },
    { q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt{676}$ ni toping.`, a: ["26"], hint: String.raw`676 ni 2 ga ikki marta bo'ling.` },
    { q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt[3]{512}$ ni toping.`, a: ["8"] },
    { q: String.raw`Tub ko'paytuvchilarga ajratish orqali $\sqrt[3]{1331}$ ni toping.`, a: ["11"] },
    { q: String.raw`$\sqrt{5^4 \cdot 7^2}$ ni hisoblang (javobni son bilan yozing).`, a: ["175"], hint: String.raw`Ko'rsatkichlarni 2 ga bo'ling, keyin hisoblang.` },
    { q: String.raw`$\sqrt{2^6 \cdot 11^{10}}$ ni toping. Javobni daraja ko'rinishida yozing (masalan 2^5*7^3).`, a: ["2^3*11^5"] },
    { q: String.raw`$\sqrt[3]{2^3 \cdot 19^6}$ ni hisoblang (javobni son bilan yozing).`, a: ["722"] },
    { q: String.raw`$\sqrt[3]{3^{12} \cdot 5^9}$ ni toping. Javobni daraja ko'rinishida yozing (masalan 2^5*7^3).`, a: ["3^4*5^3"] },
    { q: String.raw`784 to'liq kvadratmi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`784 ni tub ko'paytuvchilarga ajrating va ko'rsatkichlarga qarang.` },
    { q: String.raw`500 to'liq kvadratmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$7^{12} \cdot 13^9 \cdot 19^3$ to'liq kubmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`63 va 117 ning EKUBini toping, so'ng shu EKUBning kvadrat ildizini yozing.`, a: ["3"], hint: String.raw`Avval EKUBni topib oling (2-dars).` },
    { q: String.raw`24 va 108 ning EKUKini toping, so'ng shu EKUKning kub ildizini yozing.`, a: ["6"], hint: String.raw`EKUK ni tub ko'paytuvchilar yordamida toping (3-dars).` },
    { q: String.raw`$\sqrt{36 \cdot 49}$ ni hisoblang.`, a: ["42"] },
    { q: String.raw`$\sqrt{50}$ qaysi ikki ketma-ket butun son orasida yotadi? Ikki butun son orasini 'a;b' ko'rinishida yozing (masalan 3;4).`, a: ["7;8"] },
    { q: String.raw`$\sqrt[3]{100}$ qaysi ikki ketma-ket butun son orasida yotadi? Ikki butun son orasini 'a;b' ko'rinishida yozing (masalan 3;4).`, a: ["4;5"] },
    { q: String.raw`$\sqrt{80}$ ga eng yaqin butun sonni yozing.`, a: ["9"], hint: String.raw`80 qaysi to'liq kvadratga yaqinroq: 64 gami yoki 81 gami?` },
    { q: String.raw`$2160 \cdot n$ to'liq kvadrat bo'ladigan eng kichik natural $n$ ni toping.`, a: ["15"], hint: String.raw`2160 ni daraja ko'rinishida yozing va toq ko'rsatkichlarni toping.` },
    { q: String.raw`$36 \cdot m$ to'liq kub bo'ladigan eng kichik natural $m$ ni toping.`, a: ["6"] },
    { q: String.raw`Kvadrat shaklidagi yer maydonining yuzi $7056\ \text{m}^2$. Uning tomoni necha metr? (javobni faqat son bilan yozing)`, a: ["84", "84m"], hint: String.raw`7056 ni tub ko'paytuvchilarga ajrating.` },
    { q: String.raw`Kubning hajmi $2197\ \text{cm}^3$. Kub qirrasi necha santimetr? (faqat son bilan yozing)`, a: ["13", "13cm", "13sm"] },
    { q: String.raw`Kvadrat shaklidagi romning yuzi $2601\ \text{cm}^2$. Romning perimetri necha santimetr? (faqat son bilan yozing)`, a: ["204", "204cm", "204sm"], hint: String.raw`Avval tomonni toping, so'ng 4 ga ko'paytiring.` },
    { q: String.raw`Kvadrat shaklidagi bog'ning yuzi $1225\ \text{m}^2$. Uni o'rab chiqish uchun necha metr panjara kerak? (faqat son bilan yozing)`, a: ["140", "140m"] },
    { q: String.raw`Kub shaklidagi akvariumga roppa-rosa 64 litr suv sig'adi (1 litr $= 1\ \text{dm}^3$). Akvarium qirrasi necha santimetr? (faqat son bilan yozing)`, a: ["40", "40cm", "40sm"], hint: String.raw`Avval qirrani dm da toping, keyin 1 dm = 10 cm ekanini eslang.` },
    { q: String.raw`Kvadrat xona poli tomoni 25 cm bo'lgan 324 ta kvadrat kafel bilan to'liq qoplangan. Xonaning tomoni necha metr? (javobni o'nli kasr bilan, faqat son yozing, masalan 3,2)`, a: ["4.5", "4.50"], hint: String.raw`Bir qatorda nechta kafel borligini ildiz yordamida toping.` },
    { q: String.raw`225 o'quvchi kvadrat shaklida saf tortdi. Har bir qatorda nechta o'quvchi bor?`, a: ["15"] },
    { q: String.raw`Katta kub 512 ta bir xil kichik kubchadan yig'ilgan. Katta kubning bitta qirrasi bo'ylab nechta kubcha joylashgan?`, a: ["8"] },
    { q: String.raw`Simdan kub karkasi yasaldi. Kub hajmi $3375\ \text{cm}^3$ bo'lsa, ishlatilgan sim uzunligi necha santimetr? (faqat son bilan yozing)`, a: ["180", "180cm", "180sm"], hint: String.raw`Kubning nechta qirrasi borligini eslang.` },
    { q: String.raw`Kub shaklidagi qutining hajmi $1000\ \text{cm}^3$. Uning to'liq sirti (6 ta yog'i yuzlari yig'indisi) necha $\text{cm}^2$? (faqat son bilan yozing)`, a: ["600"] },
    { q: String.raw`Kvadrat shaklidagi maydonchaning yuzi $50\ \text{m}^2$. Uning tomoni qaysi ikki ketma-ket butun metr qiymati orasida? Ikki butun son orasini 'a;b' ko'rinishida yozing (masalan 3;4).`, a: ["7;8"] },
    { q: String.raw`★ $5\square32$ to'rt xonali son 6 ga bo'linadi va to'liq kub. $\square$ o'rnidagi raqamni toping.`, a: ["8"], hint: String.raw`6 ga bo'linish uchun raqamlar yig'indisi 3 ga bo'linishi kerak; qolgan nomzodlarni kubga tekshiring.` },
    { q: String.raw`★ 1 dan 1000 gacha (1 va 1000 ham kiradi) nechta to'liq kvadrat bor?`, a: ["31"] },
    { q: String.raw`★ 1 dan 1000 gacha nechta son bir vaqtda ham to'liq kvadrat, ham to'liq kub bo'ladi?`, a: ["3"], hint: String.raw`Bunday sonlarda barcha ko'rsatkichlar 6 ga bo'linadi.` },
    { q: String.raw`★ 1 dan 100 gacha bo'lgan sonlardan nechtasining bo'luvchilari soni toq?`, a: ["10"], hint: String.raw`Bo'luvchilarni juft-juft qilib yozing: $d$ va $n : d$. Qachon juftsiz bo'luvchi qoladi?` }
  ],
  test: [
    {
      q: String.raw`$\sqrt{64}$ nechaga teng?`,
      o: [String.raw`32`, String.raw`8`, String.raw`6`, String.raw`16`],
      c: 1,
      e: String.raw`$8^2 = 64$ va $8 \ge 0$, shuning uchun $\sqrt{64} = 8$. 32 — bu 64 ning yarmi, ildiz emas.`
    },
    {
      q: String.raw`$5^3$ nechaga teng?`,
      o: [String.raw`15`, String.raw`25`, String.raw`125`, String.raw`53`],
      c: 2,
      e: String.raw`$5^3 = 5 \cdot 5 \cdot 5 = 125$. 15 — bu $5 \cdot 3$, noto'g'ri.`
    },
    {
      q: String.raw`Quyidagilardan qaysi biri to'liq kub?`,
      o: [String.raw`64`, String.raw`36`, String.raw`100`, String.raw`81`],
      c: 0,
      e: String.raw`$64 = 4^3$. Qolganlari to'liq kvadrat ($6^2$, $10^2$, $9^2$), lekin to'liq kub emas.`
    },
    {
      q: String.raw`$\sqrt{2^4 \cdot 3^2}$ nechaga teng?`,
      o: [String.raw`36`, String.raw`6`, String.raw`72`, String.raw`12`],
      c: 3,
      e: String.raw`Ko'rsatkichlarni 2 ga bo'lamiz: $2^2 \cdot 3 = 12$. Tekshiruv: $12^2 = 144 = 2^4 \cdot 3^2$.`
    },
    {
      q: String.raw`$\sqrt[3]{2^6 \cdot 5^3}$ nechaga teng?`,
      o: [String.raw`20`, String.raw`100`, String.raw`40`, String.raw`10`],
      c: 0,
      e: String.raw`Ko'rsatkichlarni 3 ga bo'lamiz: $2^2 \cdot 5 = 20$. Tekshiruv: $20^3 = 8000 = 2^6 \cdot 5^3$.`
    },
    {
      q: String.raw`$\sqrt{50}$ qaysi ikki butun son orasida yotadi?`,
      o: [String.raw`6 va 7`, String.raw`7 va 8`, String.raw`8 va 9`, String.raw`24 va 26`],
      c: 1,
      e: String.raw`$7^2 = 49 < 50 < 64 = 8^2$, demak $7 < \sqrt{50} < 8$.`
    },
    {
      q: String.raw`$24 \cdot k$ to'liq kvadrat bo'ladigan eng kichik natural $k$ qaysi?`,
      o: [String.raw`2`, String.raw`3`, String.raw`6`, String.raw`24`],
      c: 2,
      e: String.raw`$24 = 2^3 \cdot 3$. Ko'rsatkichlarni juft qilish uchun $2 \cdot 3 = 6$ kerak: $24 \cdot 6 = 144 = 12^2$. 24 ham ishlaydi, lekin u eng kichigi emas.`
    },
    {
      q: String.raw`$N = 2^6 \cdot 3^9 \cdot 5^{12}$ haqida qaysi gap to'g'ri?`,
      o: [String.raw`Faqat to'liq kvadrat`, String.raw`Ham to'liq kvadrat, ham to'liq kub`, String.raw`Hech biri emas`, String.raw`Faqat to'liq kub`],
      c: 3,
      e: String.raw`6, 9, 12 — hammasi 3 ga bo'linadi, demak to'liq kub. 9 toq, demak to'liq kvadrat emas.`
    },
    {
      q: String.raw`Kvadrat shaklidagi maydonning yuzi $1521\ \text{m}^2$. Uni o'rab chiqish uchun necha metr panjara kerak?`,
      o: [String.raw`39 m`, String.raw`78 m`, String.raw`156 m`, String.raw`380 m`],
      c: 2,
      e: String.raw`$1521 = 3^2 \cdot 13^2$, tomon $= 3 \cdot 13 = 39$ m, perimetr $= 4 \cdot 39 = 156$ m. 39 — bu faqat bitta tomon.`
    },
    {
      q: String.raw`Kub shaklidagi qutining hajmi $2744\ \text{cm}^3$. Uning to'liq sirti (6 ta yog'i yuzlari yig'indisi) qancha?`,
      o: [String.raw`$196\ \text{cm}^2$`, String.raw`$1176\ \text{cm}^2$`, String.raw`$84\ \text{cm}^2$`, String.raw`$588\ \text{cm}^2$`],
      c: 1,
      e: String.raw`$2744 = 2^3 \cdot 7^3$, qirra $= 14$ cm. Bitta yog'i yuzi $14^2 = 196\ \text{cm}^2$, 6 ta yog'i: $6 \cdot 196 = 1176\ \text{cm}^2$.`
    }
  ],
  sources: [
    "Matematika 7-sinf, 1-qism (2026), 1.4-bo'lim \"Sonning kvadrat ildizi va kub ildizi\", 21–26-betlar",
    "Algebra 7-sinf (O'zbekiston umumta'lim maktablari uchun darslik)",
    "Florian Cajori. A History of Mathematical Notations (1928–1929) — ildiz belgisi tarixi",
    "Carl B. Boyer, Uta C. Merzbach. A History of Mathematics — Bobil matematikasi va √2",
    "O. Neugebauer, A. Sachs. Mathematical Cuneiform Texts (1945) — YBC 7289 loy taxtachasi",
    "G'iyosiddin Jamshid al-Koshiy. Miftoh al-hisob (Hisob kaliti), 1427",
    "O'zbekiston Milliy ensiklopediyasi — \"Ildiz\", \"Al-Xorazmiy\" maqolalari"
  ]
};
