// 50-dars: Natural ko'rsatkichli daraja
export default {
  n: 50,
  title: "Natural ko'rsatkichli daraja",
  book: "A7, 26",
  goals: [
    "Bu darsdan keyin siz bir xil ko'paytuvchilar ko'paytmasini daraja ko'rinishida yoza olasiz va darajaning asosi hamda ko'rsatkichini ajrata olasiz.",
    "Bu darsdan keyin siz natural, manfiy, kasr va o'nli kasr sonlarning darajasini hisoblay olasiz va natija ishorasini oldindan ayta olasiz.",
    "Bu darsdan keyin siz darajasi bor ifodalarda amallar tartibini to'g'ri bajara olasiz: $2 \cdot 5^2 + 4 \cdot 3^3 = 158$.",
    "Bu darsdan keyin siz katta sonlarni standart shaklda ($a \cdot 10^n$, $1 \le a \lt 10$) va xona qo'shiluvchilari yig'indisi shaklida yoza olasiz.",
    "Bu darsdan keyin siz $2^k = 128$ kabi tengliklarda noma'lum ko'rsatkichni topa olasiz va darajaga doir hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Takroriy qo'shishdan ko'paytirishga, takroriy ko'paytirishdan darajaga</h3>
<p>Matematikada yangi amallar "dangasalikdan" tug'iladi: bir xil ishni qayta-qayta yozish zerikarli bo'lsa, uning qisqa yozuvi o'ylab topiladi. Buni siz allaqachon ko'rgansiz. Bir xil sonlarni qo'shish o'rniga ko'paytiramiz:</p>
<p>$$4 + 4 + 4 + 4 + 4 = 4 \cdot 5, \qquad \underbrace{a + a + \ldots + a}_{n\ \text{ta}} = n \cdot a.$$</p>
<p>Endi bir qadam oldinga yuramiz. Agar bir xil sonlar <b>qo'shilmasdan, ko'paytirilsa-chi?</b> Masalan, $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2$ yoki $7 \cdot 7 \cdot 7 \cdot 7 \cdot 7 \cdot 7 \cdot 7 \cdot 7$. Bunday ko'paytmalarni qisqa yozish uchun yangi amal — <b>darajaga ko'tarish</b> kiritiladi:</p>
<p>$$2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 2^5, \qquad \underbrace{7 \cdot 7 \cdot \ldots \cdot 7}_{8\ \text{marta}} = 7^8.$$</p>
<p>Yozuvdagi kichik son yuqorida, o'ng tomonda turadi va "nechta bir xil ko'paytuvchi borligini" aytadi. Shu bilan uzun ko'paytma bitta qisqa belgiga aylanadi. Bu darsda biz shu yangi amalni to'liq o'rganamiz: uni qanday yozish, o'qish, hisoblash, ishorasini aniqlash, amallar tartibidagi o'rni va hayotda qayerda ishlatilishi.</p>
<p>Dars rejasi:</p>
<ol>
<li>Daraja ta'rifi: asos va ko'rsatkich.</li>
<li>Kvadrat va kub — nega shunday nomlangan.</li>
<li>2 ning va 10 ning darajalari — yod olish kerak bo'lgan jadvallar.</li>
<li>Manfiy son, kasr va o'nli kasrning darajasi; 0 va 1 ning darajalari.</li>
<li>Amallar tartibi: daraja — III bosqich amali.</li>
<li>Xona qo'shiluvchilari va sonning standart shakli.</li>
<li>Noma'lum ko'rsatkichni topish.</li>
<li>Ko'p uchraydigan xatolar, tarix va qiziqarli faktlar.</li>
</ol>

<h3>Daraja — bir xil ko'paytuvchilar ko'paytmasining qisqa yozuvi</h3>
<div class="box def"><b>Ta'rif.</b> $a$ sonning $n$ natural ko'rsatkichli <b>darajasi</b> deb har biri $a$ ga teng bo'lgan $n$ ta ko'paytuvchining ko'paytmasiga aytiladi:
$$a^n = \underbrace{a \cdot a \cdot a \cdot \ldots \cdot a}_{n\ \text{marta}}.$$
Bu yerda $a$ — <b>darajaning asosi</b> (qaysi son ko'paytirilyapti), $n$ — <b>daraja ko'rsatkichi</b> (necha marta ko'paytuvchi sifatida olinyapti).</div>
<p>Yozuv $a^n$ "$a$ ning $n$-darajasi" yoki qisqacha "$a$ $n$-darajada" deb o'qiladi. Masalan, $3^4$ — "uchning to'rtinchi darajasi", $5^7$ — "beshning yettinchi darajasi". Bir xil ko'paytuvchilar ko'paytmasini topish amali esa <b>darajaga ko'tarish</b> deyiladi.</p>
<table class="tbl">
<tr><th>Yozuv</th><th>Asos</th><th>Ko'rsatkich</th><th>Ma'nosi</th><th>Qiymati</th></tr>
<tr><td>$2^5$</td><td>2</td><td>5</td><td>$2 \cdot 2 \cdot 2 \cdot 2 \cdot 2$</td><td>32</td></tr>
<tr><td>$4^3$</td><td>4</td><td>3</td><td>$4 \cdot 4 \cdot 4$</td><td>64</td></tr>
<tr><td>$(-3)^2$</td><td>$-3$</td><td>2</td><td>$(-3) \cdot (-3)$</td><td>9</td></tr>
<tr><td>$\left(\frac{1}{2}\right)^3$</td><td>$\frac{1}{2}$</td><td>3</td><td>$\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2}$</td><td>$\frac{1}{8}$</td></tr>
<tr><td>$x^7$</td><td>$x$</td><td>7</td><td>$x \cdot x \cdot x \cdot x \cdot x \cdot x \cdot x$</td><td>—</td></tr>
</table>
<p>Ko'rsatkich <b>natural son</b> bo'lishi kerak: $1, 2, 3, \ldots$ Shuning uchun darsning nomi "natural ko'rsatkichli daraja". Asos esa istalgan son bo'lishi mumkin: natural, butun manfiy, oddiy kasr, o'nli kasr yoki harf.</p>
<div class="box rule"><b>Qoida.</b> Sonning birinchi darajasi shu sonning o'ziga teng: $a^1 = a$. Masalan, $4^1 = 4$, $21^1 = 21$, $\left(\frac{3}{5}\right)^1 = \frac{3}{5}$, $(-0{,}5)^1 = -0{,}5$. Ko'rsatkich 1 ga teng bo'lsa, odatda u yozilmaydi: $a$ va $a^1$ — bir xil narsa.</div>
<div class="box ex"><b>1-misol.</b> Ko'paytmani daraja shaklida yozing: a) $7 \cdot 7 \cdot 7 \cdot 7$; b) $\frac{3}{5} \cdot \frac{3}{5} \cdot \frac{3}{5} \cdot \frac{3}{5} \cdot \frac{3}{5} \cdot \frac{3}{5}$; d) $(-5{,}1) \cdot (-5{,}1) \cdot (-5{,}1) \cdot (-5{,}1) \cdot (-5{,}1)$.
<ol class="steps">
<li>a) Ko'paytuvchi 7, u 4 marta takrorlangan: $7^4$.</li>
<li>b) Ko'paytuvchi $\frac{3}{5}$, u 6 marta takrorlangan. Kasr asos <b>qavsga olinadi</b>: $\left(\frac{3}{5}\right)^6$.</li>
<li>d) Ko'paytuvchi $-5{,}1$ — manfiy son, u ham qavsga olinadi; 5 marta takrorlangan: $(-5{,}1)^5$.</li>
</ol>
<p><b>Javob:</b> $7^4$; $\left(\frac{3}{5}\right)^6$; $(-5{,}1)^5$.</p></div>
<div class="box ex"><b>2-misol.</b> Ko'paytmani darajalar yordamida qisqa yozing: a) $5 \cdot 5 \cdot 4 \cdot 4 \cdot 4$; b) $2 \cdot 2 \cdot a \cdot a \cdot b \cdot b \cdot b \cdot b \cdot b$.
<ol class="steps">
<li>a) Bir xil ko'paytuvchilarni guruhlaymiz: ikkita 5 va uchta 4. Demak, $5^2 \cdot 4^3$.</li>
<li>b) Ikkita 2, ikkita $a$, beshta $b$: $2^2 \cdot a^2 \cdot b^5 = 2^2 a^2 b^5$.</li>
<li>Tekshiruv: a) da $5^2 \cdot 4^3 = 25 \cdot 64 = 1\,600$ va $5 \cdot 5 \cdot 4 \cdot 4 \cdot 4 = 1\,600$ ✓.</li>
</ol>
<p><b>Javob:</b> $5^2 \cdot 4^3$; $2^2 a^2 b^5$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $2^3$ — bu $2 \cdot 3$ emas! $2^3 = 2 \cdot 2 \cdot 2 = 8$, $2 \cdot 3 = 6$. Ko'rsatkich asosga ko'paytirilmaydi — u faqat asosni <b>necha marta</b> ko'paytirish kerakligini bildiradi. Xuddi shunday, $3^2 = 9$, $3 \cdot 2 = 6$; $10^3 = 1\,000$, $10 \cdot 3 = 30$.</div>

<h3>Kvadrat va kub — darajalarning "geometrik" nomlari</h3>
<p>Ikkinchi va uchinchi darajalarning maxsus nomlari bor: $a^2$ ni "$a$ ning <b>kvadrati</b>", $a^3$ ni "$a$ ning <b>kubi</b>" deb o'qiymiz. Bu nomlar tasodifiy emas — ular geometriyadan kelgan.</p>
<ul>
<li>Tomoni $a$ ga teng kvadratning yuzi $S = a \cdot a = a^2$. Tomoni 3 ta birlik bo'lgan kvadrat $3^2 = 9$ ta birlik kvadratchadan tuziladi.</li>
<li>Qirrasi $a$ ga teng kubning hajmi $V = a \cdot a \cdot a = a^3$. Qirrasi 2 ta birlik bo'lgan kub $2^3 = 8$ ta birlik kubikdan tuziladi.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="2 ning kvadrati 4 ta katakdan, 3 ning kvadrati 9 ta katakdan, 2 ning kubi 8 ta kubikdan iborat"><rect x="30" y="90" width="40" height="40" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="70" y="90" width="40" height="40" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="30" y="130" width="40" height="40" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="70" y="130" width="40" height="40" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="70" y="205" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">2² = 4</text><rect x="160" y="50" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="200" y="50" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="240" y="50" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="160" y="90" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="200" y="90" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="240" y="90" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="160" y="130" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="200" y="130" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="240" y="130" width="40" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="220" y="205" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">3² = 9</text><polygon points="380,100 410,70 490,70 460,100" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><polygon points="460,100 490,70 490,150 460,180" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="380" y="100" width="80" height="80" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><line x1="420" y1="100" x2="420" y2="180" stroke="currentColor" stroke-width="2"/><line x1="380" y1="140" x2="460" y2="140" stroke="currentColor" stroke-width="2"/><line x1="420" y1="100" x2="450" y2="70" stroke="currentColor" stroke-width="2"/><line x1="395" y1="85" x2="475" y2="85" stroke="currentColor" stroke-width="2"/><line x1="475" y1="85" x2="475" y2="165" stroke="currentColor" stroke-width="2"/><line x1="460" y1="140" x2="490" y2="110" stroke="currentColor" stroke-width="2"/><text x="435" y="205" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">2³ = 8</text><text x="300" y="25" fill="currentColor" font-size="16" text-anchor="middle">kvadrat — yuz, kub — hajm</text></svg><figcaption>Tomoni 2 va 3 bo'lgan kvadratlar hamda qirrasi 2 bo'lgan kub: $2^2 = 4$, $3^2 = 9$, $2^3 = 8$.</figcaption></figure>
<p>Natural sonlarning kvadratlari va kublarini bilish hisoblashni ancha tezlashtiradi. Quyidagi jadvalni yod olish foydali:</p>
<table class="tbl">
<tr><th>$a$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$a^2$</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td></tr>
<tr><th>$a^3$</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1 000</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> 64 soni ham kvadrat, ham kub: $64 = 8^2 = 4^3$. Undan tashqari $64 = 2^6$. Bitta son turli asos va ko'rsatkichli darajalar shaklida yozilishi mumkin: $16 = 4^2 = 2^4$, $81 = 9^2 = 3^4$.</div>
<div class="box ex"><b>3-misol.</b> Qirrasi 5 sm bo'lgan kub shaklidagi qutining hajmini va bitta yog'ining yuzini toping.
<ol class="steps">
<li>Hajm: $V = 5^3 = 5 \cdot 5 \cdot 5 = 125$ sm³.</li>
<li>Har bir yog' — tomoni 5 sm bo'lgan kvadrat: $S = 5^2 = 25$ sm².</li>
</ol>
<p><b>Javob:</b> 125 sm³ va 25 sm².</p></div>

<h3>2 ning darajalari — ikki baravarga ortib boradigan ketma-ketlik</h3>
<p>Har bir keyingi daraja oldingisini asosga ko'paytirib hosil qilinadi: $2^5 = 2^4 \cdot 2 = 16 \cdot 2 = 32$. Shuning uchun 2 ning darajalari har qadamda <b>ikki baravar</b> ortadi. Tabiatda bunday o'sish ko'p uchraydi: bakteriya ikkiga bo'linadi, ikkala yarmi yana ikkiga bo'linadi va hokazo.</p>
<figure class="fig"><svg viewBox="0 0 600 260" role="img" aria-label="Bakteriyaning bo'linish daraxti: 1, 2, 4, 8"><line x1="270" y1="30" x2="150" y2="95" stroke="currentColor" stroke-width="2"/><line x1="270" y1="30" x2="390" y2="95" stroke="currentColor" stroke-width="2"/><line x1="150" y1="95" x2="90" y2="160" stroke="currentColor" stroke-width="2"/><line x1="150" y1="95" x2="210" y2="160" stroke="currentColor" stroke-width="2"/><line x1="390" y1="95" x2="330" y2="160" stroke="currentColor" stroke-width="2"/><line x1="390" y1="95" x2="450" y2="160" stroke="currentColor" stroke-width="2"/><line x1="90" y1="160" x2="60" y2="225" stroke="currentColor" stroke-width="2"/><line x1="90" y1="160" x2="120" y2="225" stroke="currentColor" stroke-width="2"/><line x1="210" y1="160" x2="180" y2="225" stroke="currentColor" stroke-width="2"/><line x1="210" y1="160" x2="240" y2="225" stroke="currentColor" stroke-width="2"/><line x1="330" y1="160" x2="300" y2="225" stroke="currentColor" stroke-width="2"/><line x1="330" y1="160" x2="360" y2="225" stroke="currentColor" stroke-width="2"/><line x1="450" y1="160" x2="420" y2="225" stroke="currentColor" stroke-width="2"/><line x1="450" y1="160" x2="480" y2="225" stroke="currentColor" stroke-width="2"/><circle cx="270" cy="30" r="13" fill="var(--red)"/><circle cx="150" cy="95" r="13" fill="var(--blue2)"/><circle cx="390" cy="95" r="13" fill="var(--blue2)"/><circle cx="90" cy="160" r="13" fill="var(--blue2)"/><circle cx="210" cy="160" r="13" fill="var(--blue2)"/><circle cx="330" cy="160" r="13" fill="var(--blue2)"/><circle cx="450" cy="160" r="13" fill="var(--blue2)"/><circle cx="60" cy="225" r="13" fill="var(--blue2)"/><circle cx="120" cy="225" r="13" fill="var(--blue2)"/><circle cx="180" cy="225" r="13" fill="var(--blue2)"/><circle cx="240" cy="225" r="13" fill="var(--blue2)"/><circle cx="300" cy="225" r="13" fill="var(--blue2)"/><circle cx="360" cy="225" r="13" fill="var(--blue2)"/><circle cx="420" cy="225" r="13" fill="var(--blue2)"/><circle cx="480" cy="225" r="13" fill="var(--blue2)"/><text x="520" y="36" fill="currentColor" font-size="17" font-weight="700">1 ta</text><text x="520" y="101" fill="currentColor" font-size="17" font-weight="700">2 = 2¹</text><text x="520" y="166" fill="currentColor" font-size="17" font-weight="700">4 = 2²</text><text x="520" y="231" fill="currentColor" font-size="17" font-weight="700">8 = 2³</text></svg><figcaption>Har bir bo'linishda bakteriyalar soni 2 marta ortadi: $n$ ta bo'linishdan keyin $2^n$ ta bakteriya.</figcaption></figure>
<table class="tbl">
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$2^n$</th><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1 024</td></tr>
</table>
<div class="box fact"><b>Hayotda.</b> Kompyuter xotirasi 2 ning darajalari bilan o'lchanadi: 1 kilobayt $= 2^{10} = 1\,024$ bayt. Telefon xotirasi 64, 128, 256 GB bo'lishining sababi ham shu — bular $2^6$, $2^7$, $2^8$.</div>
<div class="box ex"><b>4-misol.</b> Bakteriya har 20 minutda ikkiga bo'linadi. Bitta bakteriyadan 2 soatdan keyin nechta bakteriya hosil bo'ladi?
<ol class="steps">
<li>2 soat $= 120$ minut. Bo'linishlar soni: $120 : 20 = 6$.</li>
<li>Har bo'linishda son 2 marta ortadi, demak, $1 \cdot 2^6 = 64$.</li>
</ol>
<p><b>Javob:</b> 64 ta bakteriya.</p></div>

<h3>10 ning darajalari: nollar soni ko'rsatkichga teng</h3>
<p>10 ni o'ziga ko'paytirganda har gal oxiriga bitta nol qo'shiladi. Shuning uchun:</p>
<div class="box rule"><b>Qoida.</b> $10^n$ — bu 1 va undan keyin $n$ ta noldan iborat son: $10^1 = 10$, $10^2 = 100$, $10^3 = 1\,000$, $10^6 = 1\,000\,000$ (million), $10^9 = 1\,000\,000\,000$ (milliard).</div>
<table class="tbl">
<tr><th>Daraja</th><th>Son</th><th>Nomi</th></tr>
<tr><td>$10^2$</td><td>100</td><td>yuz</td></tr>
<tr><td>$10^3$</td><td>1 000</td><td>ming</td></tr>
<tr><td>$10^6$</td><td>1 000 000</td><td>million</td></tr>
<tr><td>$10^9$</td><td>1 000 000 000</td><td>milliard</td></tr>
<tr><td>$10^{12}$</td><td>1 000 000 000 000</td><td>trillion</td></tr>
</table>
<p>10 ning darajalari yordamida istalgan natural sonni <b>xona qo'shiluvchilari yig'indisi</b> shaklida yozish mumkin. Har bir raqam o'z xonasining "og'irligi"ga — 10 ning darajasiga ko'paytiriladi:</p>
<p>$$2\,021 = 2 \cdot 1\,000 + 0 \cdot 100 + 2 \cdot 10 + 1 = 2 \cdot 10^3 + 0 \cdot 10^2 + 2 \cdot 10^1 + 1.$$</p>
<div class="box ex"><b>5-misol.</b> a) 475 064 sonini xona qo'shiluvchilari yig'indisi shaklida yozing. b) $8 \cdot 10^6 + 3 \cdot 10^2 + 1 \cdot 10^1 + 4$ sonini oddiy ko'rinishda yozing.
<ol class="steps">
<li>a) Raqamlar: 4 — yuz minglar ($10^5$), 7 — o'n minglar ($10^4$), 5 — minglar ($10^3$), 0 — yuzlar, 6 — o'nlar, 4 — birlar.</li>
<li>$475\,064 = 4 \cdot 10^5 + 7 \cdot 10^4 + 5 \cdot 10^3 + 0 \cdot 10^2 + 6 \cdot 10 + 4$.</li>
<li>b) $8 \cdot 10^6 = 8\,000\,000$, $3 \cdot 10^2 = 300$, $1 \cdot 10 = 10$, va 4. Yig'amiz: $8\,000\,314$. Bo'sh qolgan xonalarga (yuz minglar, o'n minglar, minglar) nol yoziladi.</li>
</ol>
<p><b>Javob:</b> a) yuqoridagi yig'indi; b) 8 000 314.</p></div>

<h3>Manfiy sonning darajasi: ishora ko'rsatkichning juft-toqligiga bog'liq</h3>
<p>Manfiy sonlarni ko'paytirish qoidasini eslaylik: ikkita manfiy sonning ko'paytmasi musbat. Endi $(-2)$ ni ketma-ket ko'paytirib boramiz:</p>
<figure class="fig"><svg viewBox="0 0 600 150" role="img" aria-label="(-2) ning 1-dan 6-gacha darajalari: ishora navbatma-navbat almashadi"><text x="55" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 1</text><text x="150" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 2</text><text x="245" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 3</text><text x="340" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 4</text><text x="435" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 5</text><text x="530" y="30" fill="currentColor" font-size="16" text-anchor="middle">n = 6</text><rect x="15" y="45" width="80" height="50" rx="10" fill="var(--red)"/><rect x="110" y="45" width="80" height="50" rx="10" fill="var(--blue2)"/><rect x="205" y="45" width="80" height="50" rx="10" fill="var(--red)"/><rect x="300" y="45" width="80" height="50" rx="10" fill="var(--blue2)"/><rect x="395" y="45" width="80" height="50" rx="10" fill="var(--red)"/><rect x="490" y="45" width="80" height="50" rx="10" fill="var(--blue2)"/><text x="55" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">−2</text><text x="150" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">4</text><text x="245" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">−8</text><text x="340" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">16</text><text x="435" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">−32</text><text x="530" y="77" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">64</text><text x="55" y="125" fill="currentColor" font-size="15" text-anchor="middle">toq</text><text x="150" y="125" fill="currentColor" font-size="15" text-anchor="middle">juft</text><text x="245" y="125" fill="currentColor" font-size="15" text-anchor="middle">toq</text><text x="340" y="125" fill="currentColor" font-size="15" text-anchor="middle">juft</text><text x="435" y="125" fill="currentColor" font-size="15" text-anchor="middle">toq</text><text x="530" y="125" fill="currentColor" font-size="15" text-anchor="middle">juft</text></svg><figcaption>$(-2)^n$: qizil — manfiy (toq ko'rsatkich), ko'k — musbat (juft ko'rsatkich).</figcaption></figure>
<p>Har bir juft "minus"lar o'zaro yo'qoladi. Agar ko'paytuvchilar soni juft bo'lsa, hammasi juft-juft bo'lib yo'qoladi va natija musbat. Agar toq bo'lsa, bitta "minus" juftsiz qoladi va natija manfiy.</p>
<div class="box rule"><b>Qoida.</b> Manfiy sonning <b>juft</b> darajasi musbat, <b>toq</b> darajasi manfiy son bo'ladi. Musbat sonning har qanday darajasi musbat. Xususan:
$$(-1)^n = \begin{cases} 1, & n \text{ juft},\\ -1, & n \text{ toq}. \end{cases}$$</div>
<div class="box ex"><b>6-misol.</b> Hisoblang: a) $(-3)^4$; b) $(-2)^5$; d) $(-1)^{19} + (-1)^{20} + (-1)^{21}$.
<ol class="steps">
<li>a) Ko'rsatkich 4 — juft, natija musbat: $3^4 = 81$, demak, $(-3)^4 = 81$.</li>
<li>b) Ko'rsatkich 5 — toq, natija manfiy: $2^5 = 32$, demak, $(-2)^5 = -32$.</li>
<li>d) 19 va 21 — toq, 20 — juft: $(-1) + 1 + (-1) = -1$.</li>
</ol>
<p><b>Javob:</b> 81; $-32$; $-1$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $(-5)^2$ va $-5^2$ — turli ifodalar! $(-5)^2 = (-5) \cdot (-5) = 25$: bu yerda asos $-5$. $-5^2 = -(5 \cdot 5) = -25$: bu yerda asos 5, minus esa darajadan <b>keyin</b> qo'yiladi. Qoida: qavs bo'lmasa, daraja faqat o'zidan oldingi songa (yoki harfga) tegishli. Xuddi shunday, $-2^4 = -16$, lekin $(-2)^4 = 16$.</div>

<h3>Kasr, o'nli kasr, 0 va 1 ning darajalari</h3>
<p>Kasrni darajaga ko'tarishda ham ta'rifdan foydalanamiz: kasrni o'ziga ko'paytiramiz. Kasrlarni ko'paytirishda suratlar va maxrajlar alohida ko'paytirilgani uchun:</p>
<p>$$\left(\frac{2}{3}\right)^3 = \frac{2}{3} \cdot \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2 \cdot 2}{3 \cdot 3 \cdot 3} = \frac{8}{27}.$$</p>
<div class="box rule"><b>Qoida.</b> Kasrni darajaga ko'tarish uchun surat va maxrajni alohida shu darajaga ko'tarish yetarli: $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$. Kasr asos albatta qavsga olinadi: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ammo $\frac{2^2}{3} = \frac{4}{3}$.</div>
<figure class="fig"><svg viewBox="0 0 420 220" role="img" aria-label="Birlik kvadratda 2/3 ga 2/3 bo'lak 9 tadan 4 ta katakni egallaydi"><rect x="40" y="20" width="180" height="180" fill="none" stroke="currentColor" stroke-width="3"/><rect x="40" y="20" width="60" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="100" y="20" width="60" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="40" y="80" width="60" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="100" y="80" width="60" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="160" y="20" width="60" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="160" y="80" width="60" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="40" y="140" width="60" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="100" y="140" width="60" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="160" y="140" width="60" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="250" y="90" fill="currentColor" font-size="18" font-weight="700">(2/3)² = 4/9</text><text x="250" y="120" fill="currentColor" font-size="16">9 tadan 4 ta katak</text></svg><figcaption>Tomoni 1 bo'lgan kvadratning tomonlaridan $\frac{2}{3}$ qism olinsa, yuzi $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$ bo'ladi.</figcaption></figure>
<p>E'tibor bering: 1 dan kichik musbat sonni darajaga ko'targanda natija <b>kichrayadi</b>: $\frac{2}{3} \gt \frac{4}{9} \gt \frac{8}{27}$. 1 dan katta sonlar esa darajaga ko'tarilganda kattalashadi.</p>
<p>O'nli kasrni darajaga ko'tarish — oddiy ko'paytirish. Verguldan keyingi raqamlar soni ko'paytuvchilarnikiga qo'shilib boradi:</p>
<p>$$(0{,}3)^3 = 0{,}3 \cdot 0{,}3 \cdot 0{,}3 = 0{,}027, \qquad (2{,}5)^2 = 6{,}25, \qquad (1{,}2)^2 = 1{,}44.$$</p>
<div class="box rule"><b>Qoida.</b> 1 ning har qanday natural darajasi 1 ga teng: $1^n = 1$. 0 ning har qanday natural darajasi 0 ga teng: $0^n = 0$. Masalan, $1^{100} = 1$, $0^{7} = 0$.</div>
<div class="box ex"><b>7-misol.</b> Hisoblang: a) $\left(-\frac{1}{2}\right)^5$; b) $(-0{,}2)^2$; d) $\left(\frac{3}{4}\right)^1$.
<ol class="steps">
<li>a) Ko'rsatkich toq — natija manfiy. $\frac{1^5}{2^5} = \frac{1}{32}$, demak, $-\frac{1}{32}$.</li>
<li>b) Ko'rsatkich juft — natija musbat. $0{,}2 \cdot 0{,}2 = 0{,}04$.</li>
<li>d) Birinchi daraja sonning o'ziga teng: $\frac{3}{4}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{1}{32}$; $0{,}04$; $\frac{3}{4}$.</p></div>

<h3>Amallar tartibi: darajaga ko'tarish — III bosqich amali</h3>
<p>Siz bilasiz: qo'shish va ayirish — I bosqich, ko'paytirish va bo'lish — II bosqich amallari. Darajaga ko'tarish — yangi, <b>III bosqich</b> amali va u eng birinchi bajariladi.</p>
<div class="box rule"><b>Qoida.</b> Agar ifodada qavslar bo'lmasa, avval III bosqich (darajaga ko'tarish), keyin II bosqich (ko'paytirish va bo'lish) va nihoyat I bosqich (qo'shish va ayirish) amallari bajariladi. Qavs bo'lsa, avval qavs ichidagi amallar bajariladi.</div>
<div class="box ex"><b>8-misol.</b> Hisoblang: $2 \cdot 5^2 + 4 \cdot 3^3$.
<ol class="steps">
<li>III bosqich: $5^2 = 25$, $3^3 = 27$.</li>
<li>II bosqich: $2 \cdot 25 = 50$, $4 \cdot 27 = 108$.</li>
<li>I bosqich: $50 + 108 = 158$.</li>
</ol>
<p><b>Javob:</b> 158.</p></div>
<div class="box ex"><b>9-misol.</b> Taqqoslang: $(2 \cdot 5)^2$ va $2 \cdot 5^2$.
<ol class="steps">
<li>$(2 \cdot 5)^2$: avval qavs, $2 \cdot 5 = 10$, so'ng $10^2 = 100$.</li>
<li>$2 \cdot 5^2$: avval daraja, $5^2 = 25$, so'ng $2 \cdot 25 = 50$.</li>
<li>$100 \ne 50$ — qavsning o'rni natijani o'zgartiradi.</li>
</ol>
<p><b>Javob:</b> $(2 \cdot 5)^2 = 100 \gt 2 \cdot 5^2 = 50$.</p></div>
<div class="box ex"><b>10-misol.</b> $x^2 - 3x$ ifodaning qiymatini $x = -4$ da toping.
<ol class="steps">
<li>O'rniga qo'yamiz va manfiy sonni qavsga olamiz: $(-4)^2 - 3 \cdot (-4)$.</li>
<li>$(-4)^2 = 16$, $3 \cdot (-4) = -12$.</li>
<li>$16 - (-12) = 16 + 12 = 28$.</li>
</ol>
<p><b>Javob:</b> 28.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Manfiy sonni harf o'rniga qo'yganda qavsni unutish: $x = -4$ da $x^2$ ni $-4^2 = -16$ deb yozish noto'g'ri. To'g'risi: $(-4)^2 = 16$. Harf o'rniga manfiy son qo'yilsa, doimo qavs ichida yozing.</div>

<h3>Sonning standart shakli: $a \cdot 10^n$</h3>
<p>Fizika, kimyo, astronomiyada juda katta sonlar uchraydi. Masalan, Yerning massasi taxminan $5\,974\,200\,000\,000\,000\,000\,000\,000$ kg. Bunday sonni o'qish ham, yozish ham qiyin. Shuning uchun 10 ning darajalaridan foydalaniladi.</p>
<div class="box def"><b>Ta'rif.</b> 10 dan katta har bir sonni $a \cdot 10^n$ shaklida yozish mumkin, bunda $1 \le a \lt 10$ va $n$ — natural son. Bunday yozuv sonning <b>standart shakli</b> deyiladi.</div>
<p>Standart shaklga keltirish uchun vergulni shunday suramizki, undan oldin faqat bitta noldan farqli raqam qolsin. Vergul chapga necha xona surilgan bo'lsa, $n$ shunga teng.</p>
<div class="box ex"><b>11-misol.</b> Standart shaklda yozing: a) 52; b) 625; d) 3 265 400; e) 516,444.
<ol class="steps">
<li>a) $52 = 5{,}2 \cdot 10 = 5{,}2 \cdot 10^1$ (vergul 1 xona chapga).</li>
<li>b) $625 = 6{,}25 \cdot 100 = 6{,}25 \cdot 10^2$ (2 xona).</li>
<li>d) $3\,265\,400 = 3{,}2654 \cdot 10^6$ (6 xona; oxiridagi nollar tashlab yuboriladi).</li>
<li>e) $516{,}444 = 5{,}16444 \cdot 10^2$ (vergul 2 xona chapga).</li>
</ol>
<p><b>Javob:</b> $5{,}2 \cdot 10$; $6{,}25 \cdot 10^2$; $3{,}2654 \cdot 10^6$; $5{,}16444 \cdot 10^2$.</p></div>
<div class="box ex"><b>12-misol.</b> Yerdan Quyoshgacha bo'lgan masofa 150 000 000 km. Uni standart shaklda yozing. Yerning massasini ham standart shaklda yozing.
<ol class="steps">
<li>$150\,000\,000 = 1{,}5 \cdot 100\,000\,000 = 1{,}5 \cdot 10^8$ km.</li>
<li>Yerning massasi: vergulni 24 xona chapga suramiz: $5{,}9742 \cdot 10^{24}$ kg.</li>
</ol>
<p><b>Javob:</b> $1{,}5 \cdot 10^8$ km; $5{,}9742 \cdot 10^{24}$ kg.</p></div>
<p>Teskari amal ham oson: $a \cdot 10^n$ da vergulni $n$ xona o'ngga suramiz (yetmagan joyga nol yozamiz). Masalan, $2{,}5 \cdot 10^2 = 250$, $5{,}567 \cdot 10^3 = 5\,567$, $6 \cdot 10^6 = 6\,000\,000$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $32 \cdot 10^5$ yoki $0{,}8 \cdot 10^3$ — standart shakl emas, chunki $a$ soni $1 \le a \lt 10$ shartni qanoatlantirmaydi. To'g'risi: $3{,}2 \cdot 10^6$ va $8 \cdot 10^2$.</div>

<h3>Noma'lum ko'rsatkichni topish</h3>
<p>Ba'zan asos va natija ma'lum bo'ladi, ko'rsatkich esa noma'lum: "2 ni necha marta o'ziga ko'paytirsak 128 chiqadi?" Buni topish uchun natijani asosga ketma-ket bo'lib boramiz (yoki asosning darajalarini ketma-ket hisoblaymiz) va qadamlarni sanaymiz.</p>
<div class="box ex"><b>13-misol.</b> Noma'lumni toping: a) $10^n = 1\,000$; b) $2^k = 128$; d) $(-5)^p = -125$; e) $30^q = 30$.
<ol class="steps">
<li>a) 1 000 da uchta nol, demak, $n = 3$.</li>
<li>b) $128 : 2 = 64$, $64 : 2 = 32$, $32 : 2 = 16$, $16 : 2 = 8$, $8 : 2 = 4$, $4 : 2 = 2$, $2 : 2 = 1$ — 7 marta bo'lindi: $k = 7$. Tekshiruv: $2^7 = 128$ ✓.</li>
<li>d) $5^3 = 125$; natija manfiy, shuning uchun ko'rsatkich toq bo'lishi kerak, 3 esa toq: $p = 3$. Tekshiruv: $(-5)^3 = -125$ ✓.</li>
<li>e) Birinchi daraja sonning o'ziga teng: $q = 1$.</li>
</ol>
<p><b>Javob:</b> $n = 3$; $k = 7$; $p = 3$; $q = 1$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Agar $(-a)^n$ manfiy chiqsa, $n$ albatta toq; musbat chiqsa, $n$ juft. Masalan, $(-2)^n = 16$ bo'lsa, $n = 4$; $(-2)^n = -16$ tenglik esa hech qanday natural $n$ da bajarilmaydi, chunki $2^4 = 16$ va 4 — juft.</div>

<h3>Tarixdan va qiziqarli faktlar</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon matematiklari $a^2$ va $a^3$ ni "kvadrat" va "kub" deb atashgan, chunki ular kvadrat yuzi va kub hajmini hisoblashda paydo bo'lgan. Hozirgi $a^n$ yozuvini (ko'rsatkich yuqorida, o'ngda) fransuz olimi <b>Rene Dekart</b> 1637-yilda chop etilgan "Geometriya" asarida keng qo'llagan. Undan oldin darajalar so'zlar yoki maxsus qisqartmalar bilan yozilgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Afsonaga ko'ra, shaxmat o'yinini ixtiro qilgan donishmand shohdan mukofot so'radi: shaxmat taxtasining 1-katagiga 1 ta bug'doy doni, 2-katagiga 2 ta, 3-katagiga 4 ta va har bir keyingi katakka oldingisidan 2 marta ko'p. 64-katakka $2^{63}$ ta don to'g'ri keladi, jami esa $2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615$ ta don — bu butun dunyoda yuzlab yillar davomida yetishtiriladigan bug'doydan ham ko'p!</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Qalinligi 0,1 mm bo'lgan qog'ozni (xayolan) 42 marta ikki buklasak, qalinligi $0{,}1 \cdot 2^{42}$ mm $\approx 440\,000$ km bo'ladi — bu Yerdan Oygacha bo'lgan masofadan (taxminan 384 400 km) ham katta. Ikki baravarga o'sish juda tez!</div>
<div class="box fact"><b>Tarixdan.</b> Arximed "Psammit" ("Qum donalarini hisoblash") asarida butun olamni to'ldirish uchun kerak bo'ladigan qum donalari sonini baholagan va u $10^{63}$ dan oshmasligini ko'rsatgan. Buning uchun u katta sonlarni yozishning o'ziga xos usulini — aslida 10 ning darajalariga o'xshash tizimni o'ylab topgan. Bugun esa $10^{100}$ soni "gugol" deb ataladi.</div>

<h3>Xulosa</h3>
<ul>
<li>$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{marta}}$; $a$ — asos, $n$ — ko'rsatkich (natural son). $a^1 = a$.</li>
<li>$a^2$ — kvadrat (kvadrat yuzi), $a^3$ — kub (kub hajmi).</li>
<li>$10^n$ — 1 va $n$ ta nol. $2^{10} = 1\,024$.</li>
<li>Manfiy sonning juft darajasi musbat, toq darajasi manfiy. $(-1)^n = \pm 1$.</li>
<li>$(-a)^n$ va $-a^n$ — turli ifodalar: $(-3)^2 = 9$, $-3^2 = -9$.</li>
<li>$\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$; $1^n = 1$; $0^n = 0$.</li>
<li>Amallar tartibi: qavs → daraja (III) → ko'paytirish/bo'lish (II) → qo'shish/ayirish (I).</li>
<li>Standart shakl: $a \cdot 10^n$, $1 \le a \lt 10$.</li>
<li>Noma'lum ko'rsatkichni natijani asosga ketma-ket bo'lib topamiz.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Ko'paytmani daraja shaklida yozing: a) $x \cdot x \cdot x \cdot x \cdot x \cdot x \cdot x$; b) $\frac{3a}{4} \cdot \frac{3a}{4} \cdot \frac{3a}{4} \cdot \frac{3a}{4} \cdot \frac{3a}{4}$; d) $(a - 2b) \cdot (a - 2b)$.`,
      steps: String.raw`<ol class="steps"><li>a) $x$ ko'paytuvchi 7 marta: $x^7$.</li><li>b) $\frac{3a}{4}$ ko'paytuvchi 5 marta, kasr qavsga olinadi: $\left(\frac{3a}{4}\right)^5$.</li><li>d) Ko'paytuvchi — butun ifoda $(a - 2b)$, u 2 marta: $(a - 2b)^2$.</li></ol>`,
      a: String.raw`$x^7$; $\left(\frac{3a}{4}\right)^5$; $(a - 2b)^2$` },
    { q: String.raw`Hisoblang: a) $2^5$; b) $3^3$; d) $6^3$; e) $10^4$.`,
      steps: String.raw`<ol class="steps"><li>a) $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.</li><li>b) $3 \cdot 3 \cdot 3 = 27$.</li><li>d) $6 \cdot 6 = 36$, $36 \cdot 6 = 216$.</li><li>e) 1 va 4 ta nol: $10\,000$.</li></ol>`,
      a: String.raw`32; 27; 216; 10 000` },
    { q: String.raw`Darajaning asosi va ko'rsatkichini ayting: a) $(-0{,}5)^7$; b) $a^{12}$; d) $\left(\frac{2}{7}\right)^3$; e) $-4^6$.`,
      steps: String.raw`<ol class="steps"><li>a) Asos $-0{,}5$, ko'rsatkich 7.</li><li>b) Asos $a$, ko'rsatkich 12.</li><li>d) Asos $\frac{2}{7}$, ko'rsatkich 3.</li><li>e) Qavs yo'q! Asos 4, ko'rsatkich 6; minus darajaning oldida turibdi: $-4^6 = -(4^6)$.</li></ol>`,
      a: String.raw`$-0{,}5$ va 7; $a$ va 12; $\frac{2}{7}$ va 3; 4 va 6` },
    { q: String.raw`Hisoblang: a) $(-2)^4$; b) $-2^4$; d) $(-2)^5$; e) $-(-2)^5$.`,
      steps: String.raw`<ol class="steps"><li>a) Juft ko'rsatkich: $(-2)^4 = 16$.</li><li>b) Avval daraja, keyin minus: $-2^4 = -16$.</li><li>d) Toq ko'rsatkich: $(-2)^5 = -32$.</li><li>e) $-(-32) = 32$.</li></ol>`,
      a: String.raw`16; −16; −32; 32` },
    { q: String.raw`Hisoblang: $(-1)^{2021} - (-1)^{2022} + (-1)^{2023}$.`,
      steps: String.raw`<ol class="steps"><li>2021 va 2023 — toq: $(-1)^{2021} = (-1)^{2023} = -1$.</li><li>2022 — juft: $(-1)^{2022} = 1$.</li><li>$-1 - 1 + (-1) = -3$.</li></ol>`,
      a: String.raw`−3` },
    { q: String.raw`Hisoblang: a) $\left(\frac{2}{3}\right)^3$; b) $\left(-\frac{3}{4}\right)^2$; d) $(0{,}3)^3$; e) $(2{,}5)^2$.`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{2^3}{3^3} = \frac{8}{27}$.</li><li>b) Juft ko'rsatkich — musbat: $\frac{9}{16}$.</li><li>d) $0{,}3 \cdot 0{,}3 = 0{,}09$, $0{,}09 \cdot 0{,}3 = 0{,}027$.</li><li>e) $2{,}5 \cdot 2{,}5 = 6{,}25$.</li></ol>`,
      a: String.raw`$\frac{8}{27}$; $\frac{9}{16}$; $0{,}027$; $6{,}25$` },
    { q: String.raw`Hisoblang: a) $2 \cdot 5^2 + 4 \cdot 3^3$; b) $-\frac{3}{5} \cdot (-5)^3$.`,
      steps: String.raw`<ol class="steps"><li>a) Daraja: $5^2 = 25$, $3^3 = 27$. Ko'paytirish: $50$ va $108$. Qo'shish: $158$.</li><li>b) Daraja: $(-5)^3 = -125$.</li><li>Ko'paytirish: $-\frac{3}{5} \cdot (-125) = \frac{3 \cdot 125}{5} = 3 \cdot 25 = 75$ (minus · minus = plyus).</li></ol>`,
      a: String.raw`158; 75` },
    { q: String.raw`$x^2$ ifodaning qiymatini $x = -3, -2, -1, 0, 1, 2, 3, 4, 5$ uchun hisoblab, jadvalni to'ldiring. Qanday qonuniyatni ko'rasiz?`,
      steps: String.raw`<ol class="steps"><li>$(-3)^2 = 9$, $(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$.</li><li>$1^2 = 1$, $2^2 = 4$, $3^2 = 9$, $4^2 = 16$, $5^2 = 25$.</li><li>Qonuniyat: qarama-qarshi sonlarning kvadratlari teng ($(-3)^2 = 3^2$), va kvadrat hech qachon manfiy bo'lmaydi.</li></ol>`,
      a: String.raw`9, 4, 1, 0, 1, 4, 9, 16, 25` },
    { q: String.raw`Sonlarni standart shaklda yozing: a) 128; b) 12 000 000; d) 74,28; e) 128 000 000 000.`,
      steps: String.raw`<ol class="steps"><li>a) Vergul 2 xona chapga: $1{,}28 \cdot 10^2$.</li><li>b) 7 xona: $1{,}2 \cdot 10^7$.</li><li>d) 1 xona: $7{,}428 \cdot 10$.</li><li>e) 11 xona: $1{,}28 \cdot 10^{11}$.</li></ol>`,
      a: String.raw`$1{,}28 \cdot 10^2$; $1{,}2 \cdot 10^7$; $7{,}428 \cdot 10$; $1{,}28 \cdot 10^{11}$` },
    { q: String.raw`Noma'lumlarni toping: a) $10^n = 1\,000$; b) $2^k = 128$; d) $(-5)^p = -125$; e) $30^q = 30$.`,
      steps: String.raw`<ol class="steps"><li>a) Uchta nol: $n = 3$.</li><li>b) 128 ni 2 ga 7 marta bo'lsak 1 qoladi: $k = 7$.</li><li>d) $5^3 = 125$, natija manfiy — ko'rsatkich toq: $p = 3$.</li><li>e) $a^1 = a$: $q = 1$.</li></ol>`,
      a: String.raw`$n = 3$; $k = 7$; $p = 3$; $q = 1$` },
    { q: String.raw`475 064 sonini xona qo'shiluvchilari yig'indisi shaklida yozing, so'ng $9 \cdot 10^6 + 9$ sonini oddiy ko'rinishda yozing.`,
      steps: String.raw`<ol class="steps"><li>$475\,064 = 4 \cdot 10^5 + 7 \cdot 10^4 + 5 \cdot 10^3 + 0 \cdot 10^2 + 6 \cdot 10 + 4$.</li><li>$9 \cdot 10^6 = 9\,000\,000$; unga 9 ni qo'shamiz: $9\,000\,009$ (oradagi 5 ta xonada nol).</li></ol>`,
      a: String.raw`$4 \cdot 10^5 + 7 \cdot 10^4 + 5 \cdot 10^3 + 0 \cdot 10^2 + 6 \cdot 10 + 4$; 9 000 009` }
  ],
  homework: [
    { q: String.raw`Hisoblang: $2^6$.`, a: ["64"] },
    { q: String.raw`Hisoblang: $3^4$.`, a: ["81"] },
    { q: String.raw`Hisoblang: $5^3$.`, a: ["125"] },
    { q: String.raw`Hisoblang: $10^5$.`, a: ["100000"], hint: String.raw`1 dan keyin nechta nol bo'ladi?` },
    { q: String.raw`Hisoblang: $0^7$.`, a: ["0"] },
    { q: String.raw`Hisoblang: $(-2)^5$.`, a: ["-32"], hint: String.raw`Ko'rsatkich toq — natija ishorasi qanday?` },
    { q: String.raw`Hisoblang: $-2^4$.`, a: ["-16"], hint: String.raw`Qavs yo'q: avval $2^4$, so'ng minus.` },
    { q: String.raw`Hisoblang: $(-3)^4$.`, a: ["81"] },
    { q: String.raw`Hisoblang: $(-1)^{2023}$.`, a: ["-1"] },
    { q: String.raw`Hisoblang: $\left(\frac{2}{3}\right)^3$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["8/27"] },
    { q: String.raw`Hisoblang: $(0{,}3)^3$. Javobni o'nli kasr ko'rinishida yozing.`, a: ["0.027", "0,027"] },
    { q: String.raw`Hisoblang: $\left(-\frac{1}{2}\right)^5$. Javobni kasr ko'rinishida yozing (masalan -3/4).`, a: ["-1/32"] },
    { q: String.raw`$7 \cdot 7 \cdot 7 \cdot 7$ ko'paytmani daraja ko'rinishida yozing (masalan 5^3).`, a: ["7^4"] },
    { q: String.raw`$(-4) \cdot (-4) \cdot (-4)$ ko'paytmani daraja ko'rinishida yozing (masalan (-2)^5; daraja belgisi ^).`, a: ["(-4)^3"] },
    { q: String.raw`$x \cdot x \cdot x \cdot x \cdot x \cdot y \cdot y$ ko'paytmani darajalar yordamida yozing (masalan a^3b^4; daraja belgisi ^).`, a: ["x^5y^2", "x^5*y^2", "y^2x^5", "y^2*x^5"] },
    { q: String.raw`Hisoblang: $3 \cdot 2^4 - 5^2$.`, a: ["23"], hint: String.raw`Avval darajalar, keyin ko'paytirish, oxirida ayirish.` },
    { q: String.raw`Hisoblang: $(2 \cdot 5)^2 - 2 \cdot 5^2$.`, a: ["50"] },
    { q: String.raw`Hisoblang: $(-1)^{19} + (-1)^{20} + (-1)^{21}$.`, a: ["-1"] },
    { q: String.raw`Hisoblang: $(-2)^3 \cdot \frac{3}{8}$.`, a: ["-3"] },
    { q: String.raw`$x^2 - 3x$ ifodaning qiymatini $x = -4$ da toping.`, a: ["28"], hint: String.raw`$-4$ ni qavs bilan qo'ying: $(-4)^2$.` },
    { q: String.raw`$x$ ni toping: $2^x = 64$.`, a: ["6"] },
    { q: String.raw`$n$ ni toping: $3^n = 243$.`, a: ["5"] },
    { q: String.raw`$n$ ni toping: $10^n = 1\,000\,000$.`, a: ["6"] },
    { q: String.raw`$p$ ni toping: $(-5)^p = -125$.`, a: ["3"] },
    { q: String.raw`3 265 400 sonini standart shaklda $a \cdot 10^n$ ko'rinishida yozganda $n$ nechaga teng bo'ladi?`, a: ["6"] },
    { q: String.raw`$4{,}07 \cdot 10^5$ sonini oddiy (to'liq) ko'rinishda yozing.`, a: ["407000"] },
    { q: String.raw`Xona qo'shiluvchilari yig'indisi shaklida berilgan sonni yozing: $7 \cdot 10^4 + 6 \cdot 10^3 + 5 \cdot 10 + 7$.`, a: ["76057"], hint: String.raw`Yuzlar xonasi berilmagan — u yerda 0 turadi.` },
    { q: String.raw`Bakteriya har 20 minutda ikkiga bo'linadi. Bitta bakteriyadan 2 soatdan keyin nechta bakteriya hosil bo'ladi?`, a: ["64"], hint: String.raw`2 soatda nechta 20 minut bor?` },
    { q: String.raw`Qog'oz varag'ini ketma-ket 7 marta ikki buklashdi. Buklangan qog'ozda necha qatlam bo'ladi?`, a: ["128"] },
    { q: String.raw`Kub shaklidagi qutining qirrasi 4 sm. Uning hajmini toping (sm³ da).`, a: ["64"] },
    { q: String.raw`Kvadrat shaklidagi bog'ning tomoni 15 metr. Bog'ning yuzini toping (m² da).`, a: ["225"] },
    { q: String.raw`Anvar yangilikni birinchi kuni 3 ta do'stiga aytdi. Har bir yangilikni eshitgan kishi ertasi kuni uni yana 3 ta yangi kishiga aytadi. 4-kuni yangilikni nechta yangi kishi eshitadi?`, a: ["81"], hint: String.raw`1-kuni 3 kishi, 2-kuni $3^2$ kishi, ...` },
    { q: String.raw`Shaxmat taxtasining 1-katagiga 1 ta don, 2-katagiga 2 ta, 3-katagiga 4 ta va har bir keyingi katakka oldingisidan 2 marta ko'p don qo'yildi. 10-katakda nechta don bor?`, a: ["512"], hint: String.raw`$k$-katakda $2^{k-1}$ ta don.` },
    { q: String.raw`Yerdan Quyoshgacha bo'lgan masofa 150 000 000 km. Uni $1{,}5 \cdot 10^n$ km ko'rinishida yozganda $n$ nechaga teng?`, a: ["8"] },
    { q: String.raw`Kub shaklidagi idishning ichki qirrasi 3 dm. Unga necha litr suv sig'adi? (1 dm³ = 1 litr)`, a: ["27"] },
    { q: String.raw`Tarmoqda virusli fayl tarqalmoqda: har soatda zararlangan kompyuterlar soni 3 marta ortadi. Dastlab 2 ta kompyuter zararlangan edi. 4 soatdan keyin nechta kompyuter zararlangan bo'ladi?`, a: ["162"] },
    { q: String.raw`★ $3^{2023}$ sonining oxirgi raqamini toping.`, a: ["7"], hint: String.raw`$3^1, 3^2, 3^3, 3^4, 3^5$ ning oxirgi raqamlarini yozib, takrorlanishni toping.` },
    { q: String.raw`★ $2^{100}$ sonining oxirgi raqamini toping.`, a: ["6"] },
    { q: String.raw`★ Yig'indini hisoblang: $1 + 2 + 2^2 + 2^3 + \ldots + 2^9$.`, a: ["1023"], hint: String.raw`$1 + 2 = 3$, $1 + 2 + 4 = 7$, $1 + 2 + 4 + 8 = 15$ — qonuniyatni toping.` },
    { q: String.raw`★ Qirrasi 5 sm bo'lgan yog'och kubning barcha sirti bo'yaldi, so'ng u qirrasi 1 sm bo'lgan kubchalarga arralandi. Nechta kubchaning birorta ham tomoni bo'yalmagan?`, a: ["27"], hint: String.raw`Bo'yalmagan kubchalar ichkarida, kichikroq kub hosil qiladi.` }
  ],
  test: [
    { q: String.raw`$3^4$ ning qiymati nechaga teng?`, o: [String.raw`12`, String.raw`81`, String.raw`64`, String.raw`7`], c: 1, e: String.raw`$3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81$. 12 — $3 \cdot 4$ (xato), 7 — $3 + 4$ (xato).` },
    { q: String.raw`$(-7)^5$ darajaning asosi qaysi son?`, o: [String.raw`5`, String.raw`7`, String.raw`$-35$`, String.raw`$-7$`], c: 3, e: String.raw`Qavs ichidagi son — asos: $-7$. 5 — ko'rsatkich.` },
    { q: String.raw`$10^6$ ga teng sonni toping.`, o: [String.raw`60`, String.raw`100 000`, String.raw`1 000 000`, String.raw`10 000 000`], c: 2, e: String.raw`$10^6$ — 1 va 6 ta nol: 1 000 000 (million).` },
    { q: String.raw`$-3^2 + (-3)^2$ ifodaning qiymatini toping.`, o: [String.raw`0`, String.raw`$-18$`, String.raw`18`, String.raw`9`], c: 0, e: String.raw`$-3^2 = -9$, $(-3)^2 = 9$; $-9 + 9 = 0$.` },
    { q: String.raw`$\left(\frac{2}{5}\right)^3$ ni hisoblang.`, o: [String.raw`$\frac{6}{15}$`, String.raw`$\frac{8}{15}$`, String.raw`$\frac{6}{125}$`, String.raw`$\frac{8}{125}$`], c: 3, e: String.raw`Surat va maxraj alohida darajaga ko'tariladi: $\frac{2^3}{5^3} = \frac{8}{125}$.` },
    { q: String.raw`$2^x = 256$ bo'lsa, $x$ nechaga teng?`, o: [String.raw`7`, String.raw`8`, String.raw`128`, String.raw`16`], c: 1, e: String.raw`$2^8 = 256$ (256 ni 2 ga 8 marta bo'lsak 1 qoladi). 128 — $256 : 2$, 16 — $16^2 = 256$.` },
    { q: String.raw`$3{,}6 \cdot 10^5$ standart shakldagi sonni to'liq yozing.`, o: [String.raw`36 000`, String.raw`3 600 000`, String.raw`360 000`, String.raw`36 000 000`], c: 2, e: String.raw`Vergulni 5 xona o'ngga suramiz: $3{,}6 \to 360\,000$.` },
    { q: String.raw`Hisoblang: $5^3 - 2 \cdot 3^4 + (-2)^5$.`, o: [String.raw`$-69$`, String.raw`$-5$`, String.raw`95`, String.raw`$-37$`], c: 0, e: String.raw`$125 - 2 \cdot 81 + (-32) = 125 - 162 - 32 = -69$. $-5$ chiqsa, $(-2)^5$ ning ishorasi xato olingan.` },
    { q: String.raw`Bakteriya har 30 minutda ikkiga bo'linadi. Bitta bakteriyadan 4 soatdan keyin nechta bakteriya hosil bo'ladi?`, o: [String.raw`8`, String.raw`16`, String.raw`128`, String.raw`256`], c: 3, e: String.raw`4 soatda $240 : 30 = 8$ ta bo'linish: $2^8 = 256$. 8 — bo'linishlar soni, 16 — $2^4$ (soatlar bilan adashish).` },
    { q: String.raw`Kubning qirrasi 3 marta uzaytirildi. Uning hajmi necha marta ortadi?`, o: [String.raw`3 marta`, String.raw`9 marta`, String.raw`27 marta`, String.raw`6 marta`], c: 2, e: String.raw`Yangi hajm $(3a)^3 = 27a^3$ — 27 marta. 9 marta — bu yog' yuzi qancha ortishi.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Natural ko'rsatkichli daraja" mavzusi, 26–29-betlar.`,
    String.raw`Rene Dekart. "Geometriya" (La Géométrie), 1637 — darajaning hozirgi yozuvi.`,
    String.raw`Arximed. "Psammit" ("Qum donalarini hisoblash"), miloddan avvalgi III asr.`,
    String.raw`E. Kasner, J. Newman. "Mathematics and the Imagination", 1940 — "gugol" ($10^{100}$) atamasi.`,
    String.raw`Ya. I. Perelman. "Qiziqarli arifmetika" — shaxmat taxtasidagi bug'doy donlari haqidagi masala.`
  ]
};
