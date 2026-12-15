// 51-dars: Daraja xossalari
export default {
  n: 51,
  title: "Daraja xossalari",
  book: "A7, 30",
  goals: [
    "Bu darsdan keyin siz natural ko'rsatkichli darajaning beshta xossasini bilasiz va ularni nima uchun to'g'ri ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz bir xil asosli darajalarni ko'paytira, bo'la va darajani darajaga ko'tara olasiz.",
    "Bu darsdan keyin siz ko'paytma va kasrni darajaga ko'tara olasiz hamda bu qoidalarni teskari tomonga qo'llab, hisoblashni qulaylashtira olasiz.",
    "Bu darsdan keyin siz $2^n = 64$ kabi tenglamalarda noma'lum ko'rsatkichni topa olasiz va katta darajalarni taqqoslay olasiz.",
    "Bu darsdan keyin siz darajaning oxirgi raqamini topish va daraja bilan bog'liq hayotiy masalalarni yechishni bilasiz."
  ],
  theory: String.raw`
<h3>Daraja — bir xil ko'paytuvchilarning qisqa yozuvi</h3>
<p>O'tgan darsda biz natural ko'rsatkichli daraja bilan tanishdik. Eslab olamiz: bir xil sonlarni ko'p marta ko'paytirishni qisqa yozish uchun daraja ishlatiladi. Masalan, $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2$ o'rniga $2^5$ deb yozamiz va "ikkining beshinchi darajasi" deb o'qiymiz.</p>
<div class="box def"><b>Ta'rif.</b> $a$ sonining $n$-darajasi ($n$ — natural son, $n \ge 2$) deb har biri $a$ ga teng bo'lgan $n$ ta ko'paytuvchining ko'paytmasiga aytiladi:
$$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ ta}}.$$
$a$ — <b>darajaning asosi</b>, $n$ — <b>daraja ko'rsatkichi</b>. Birinchi daraja: $a^1 = a$.</div>
<p>Bu darsda biz bitta muhim savolga javob izlaymiz: darajalar ustida amal bajarganda har safar ularni uzun ko'paytmaga yoyib o'tirish shartmi? Masalan, $2^{17} \cdot 2^{41}$ ni hisoblash uchun 58 ta ikkini yozib chiqish kerakmi? Yo'q! Darajalarning <b>xossalari</b> bor — ular hisoblashni bir necha soniyaga qisqartiradi. Darslikda beshta xossa keltirilgan. Har birini avval "yoyib" ko'rib, keyin qoida sifatida yozamiz.</p>
<p>Dars rejasi:</p>
<ol>
<li>Darajalar jadvali — tez-tez kerak bo'ladigan qiymatlar.</li>
<li>1-xossa: bir xil asosli darajalarni ko'paytirish.</li>
<li>2-xossa: bir xil asosli darajalarni bo'lish.</li>
<li>3-xossa: darajani darajaga ko'tarish.</li>
<li>4-xossa: ko'paytmani darajaga ko'tarish.</li>
<li>5-xossa: kasrni darajaga ko'tarish.</li>
<li>Xossalarni birga qo'llash, tenglamalar va taqqoslash.</li>
<li>Oxirgi raqam, ko'p uchraydigan xatolar va tarix.</li>
</ol>
<p>Quyidagi jadvaldagi qiymatlarni bilish juda foydali — ular misollarda qayta-qayta uchraydi. Ularni yod olishga harakat qiling, ayniqsa 2 ning darajalarini.</p>
<table class="tbl">
<tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>$2^n$</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1 024</td></tr>
<tr><td>$3^n$</td><td>3</td><td>9</td><td>27</td><td>81</td><td>243</td><td>729</td><td>2 187</td><td>6 561</td><td>19 683</td><td>59 049</td></tr>
<tr><td>$5^n$</td><td>5</td><td>25</td><td>125</td><td>625</td><td>3 125</td><td>15 625</td><td>78 125</td><td>390 625</td><td>1 953 125</td><td>9 765 625</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> $1^n = 1$ (birni necha marta ko'paytirsak ham bir), $0^n = 0$ (masalan, $0^5 = 0 \cdot 0 \cdot 0 \cdot 0 \cdot 0 = 0$), $10^n$ — birdan keyin $n$ ta nol: $10^6 = 1\,000\,000$.</div>

<h3>1-xossa: ko'paytirishda ko'rsatkichlar qo'shiladi</h3>
<p>$a^3 \cdot a^2$ ni yoyib yozamiz. $a^3$ — uchta $a$, $a^2$ — ikkita $a$. Ularni ko'paytirsak, bitta uzun ko'paytma hosil bo'ladi:</p>
<p>$$a^3 \cdot a^2 = (a \cdot a \cdot a) \cdot (a \cdot a) = a \cdot a \cdot a \cdot a \cdot a = a^5.$$</p>
<p>Jami $3 + 2 = 5$ ta ko'paytuvchi. Demak, asos o'zgarmadi, ko'rsatkichlar esa qo'shildi.</p>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="a kub va a kvadrat ko'paytuvchilari birlashib a ning beshinchi darajasini beradi"><text x="20" y="40" fill="currentColor" font-size="18" font-weight="700">a³</text><rect x="70" y="18" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="115" y="18" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="160" y="18" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="90" y="42" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="135" y="42" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="180" y="42" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="230" y="42" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">·</text><text x="262" y="40" fill="currentColor" font-size="18" font-weight="700">a²</text><rect x="300" y="18" width="40" height="34" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="345" y="18" width="40" height="34" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="320" y="42" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="365" y="42" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><path d="M200,62 L200,90 M320,62 L320,90" stroke="currentColor" stroke-width="2"/><text x="20" y="130" fill="currentColor" font-size="18" font-weight="700">a⁵</text><rect x="70" y="108" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="115" y="108" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="160" y="108" width="40" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="205" y="108" width="40" height="34" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="250" y="108" width="40" height="34" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="90" y="132" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="135" y="132" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="180" y="132" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="225" y="132" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="270" y="132" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="320" y="132" fill="currentColor" font-size="18" font-weight="800">3 + 2 = 5 ta ko'paytuvchi</text></svg><figcaption>Ko'paytirishda ko'paytuvchilar bitta qatorga tiziladi: ularning soni qo'shiladi.</figcaption></figure>
<div class="box rule"><b>Qoida (1-xossa).</b> Bir xil asosli darajalarni ko'paytirishda asos o'zgarmasdan qoladi, daraja ko'rsatkichlari esa qo'shiladi:
$$a^m \cdot a^n = a^{m+n}.$$</div>
<p>Bu xossa uch va undan ortiq ko'paytuvchi uchun ham to'g'ri: $a^m \cdot a^n \cdot a^k = a^{m+n+k}$. Unutmang: ko'rsatkichi yozilmagan son yoki harf birinchi darajada turibdi, ya'ni $a = a^1$.</p>
<div class="box ex"><b>1-misol.</b> Ko'paytmani daraja shaklida yozing: a) $5^7 \cdot 5^4$; b) $c^3 \cdot c^4 \cdot c^{10}$; d) $x \cdot x^8$.
<ol class="steps">
<li>a) Asos bir xil (5), ko'rsatkichlarni qo'shamiz: $5^7 \cdot 5^4 = 5^{7+4} = 5^{11}$.</li>
<li>b) Uchta ko'paytuvchi: $c^{3+4+10} = c^{17}$.</li>
<li>d) $x = x^1$, shuning uchun $x^1 \cdot x^8 = x^{9}$.</li>
</ol>
<p><b>Javob:</b> $5^{11}$; $c^{17}$; $x^9$.</p></div>
<div class="box ex"><b>2-misol.</b> Hisoblang: $2^3 \cdot 2^4$.
<ol class="steps">
<li>1-xossa bo'yicha: $2^3 \cdot 2^4 = 2^7$.</li>
<li>Jadvaldan: $2^7 = 128$.</li>
<li>Tekshirish: $2^3 \cdot 2^4 = 8 \cdot 16 = 128$ ✓.</li>
</ol>
<p><b>Javob:</b> 128.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ko'rsatkichlarni ko'paytirib yuborish: $a^3 \cdot a^4 = a^{12}$ — <b>xato</b>! To'g'risi $a^{3+4} = a^7$. Yana bir xato — asoslarni ham ko'paytirish: $2^3 \cdot 2^4 = 4^7$ — xato, asos <b>o'zgarmaydi</b>: $2^7$.</div>

<h3>2-xossa: bo'lishda ko'rsatkichlar ayiriladi</h3>
<p>Endi $a^5 : a^2$ ni ko'raylik ($a \ne 0$). Bo'lishni kasr ko'rinishida yozib, surat va maxrajdagi bir xil ko'paytuvchilarni qisqartiramiz:</p>
<p>$$a^5 : a^2 = \frac{a \cdot a \cdot a \cdot a \cdot a}{a \cdot a} = a \cdot a \cdot a = a^3.$$</p>
<p>Suratdagi 5 ta ko'paytuvchidan 2 tasi qisqardi, $5 - 2 = 3$ tasi qoldi.</p>
<div class="box rule"><b>Qoida (2-xossa).</b> Bir xil asosli darajalarni bo'lishda asos o'zgarmasdan qoladi, daraja ko'rsatkichlari esa ayiriladi:
$$a^m : a^n = a^{m-n}, \qquad m \gt n,\ a \ne 0.$$</div>
<p>Nima uchun $a \ne 0$? Chunki nolga bo'lish mumkin emas. Nima uchun $m \gt n$? Hozircha biz faqat natural ko'rsatkichlarni bilamiz, $m - n$ esa natural son bo'lishi kerak. Agar $m = n$ bo'lsa, bo'linma 1 ga teng: $a^n : a^n = 1$ (sonni o'ziga bo'lsak, 1 chiqadi).</p>
<div class="box ex"><b>3-misol.</b> Hisoblang: a) $8^{15} : 8^{13}$; b) $3^4 : 3$; d) $\dfrac{7^{9} \cdot 7^{13}}{7^{6} \cdot 7^{14}}$.
<ol class="steps">
<li>a) $8^{15-13} = 8^2 = 64$.</li>
<li>b) $3 = 3^1$, shuning uchun $3^{4-1} = 3^3 = 27$.</li>
<li>d) Avval surat va maxrajni 1-xossa bilan soddalashtiramiz: surat $7^{22}$, maxraj $7^{20}$.</li>
<li>So'ng 2-xossa: $7^{22-20} = 7^2 = 49$.</li>
</ol>
<p><b>Javob:</b> 64; 27; 49.</p></div>
<div class="box ex"><b>4-misol.</b> Hisoblang: $\dfrac{2^{17} \cdot 3^{41}}{2^{15} \cdot 3^{39}}$.
<ol class="steps">
<li>Har bir asosni alohida bo'lamiz: $\dfrac{2^{17}}{2^{15}} \cdot \dfrac{3^{41}}{3^{39}}$.</li>
<li>$2^{2} \cdot 3^{2} = 4 \cdot 9 = 36$.</li>
</ol>
<p><b>Javob:</b> 36.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ko'rsatkichlarni bo'lib yuborish: $x^{12} : x^4 = x^3$ — <b>xato</b>, to'g'risi $x^{12-4} = x^8$. Shuningdek, $\dfrac{2^{10}}{2^{5}}$ ni $1^5$ deb yozish ham xato: asos o'zgarmaydi, javob $2^5 = 32$.</div>

<h3>3-xossa: darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi</h3>
<p>$(a^3)^2$ nima degani? Bu $a^3$ ni ikki marta o'ziga ko'paytirish: $(a^3)^2 = a^3 \cdot a^3$. 1-xossa bo'yicha bu $a^{3+3} = a^6$. Umuman, $(a^3)^4 = a^3 \cdot a^3 \cdot a^3 \cdot a^3 = a^{3+3+3+3} = a^{3 \cdot 4} = a^{12}$. Bir xil sonni bir necha marta qo'shish — ko'paytirish demakdir!</p>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="a kub ning kvadrati: ikki qator, har birida uchta a, jami oltita"><text x="20" y="45" fill="currentColor" font-size="18" font-weight="700">a³</text><text x="20" y="100" fill="currentColor" font-size="18" font-weight="700">a³</text><rect x="70" y="22" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="118" y="22" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="166" y="22" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="70" y="77" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="118" y="77" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="166" y="77" width="44" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="92" y="47" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="140" y="47" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="188" y="47" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="92" y="102" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="140" y="102" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><text x="188" y="102" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">a</text><path d="M225,22 L240,22 L240,113 L225,113" fill="none" stroke="currentColor" stroke-width="2"/><text x="255" y="62" fill="currentColor" font-size="17" font-weight="700">2 qator</text><text x="255" y="86" fill="currentColor" font-size="17" font-weight="700">× 3 ta</text><text x="370" y="76" fill="var(--red)" font-size="24" font-weight="800">= a⁶</text><text x="70" y="160" fill="currentColor" font-size="17">(a³)² = a³ · a³ : jadvalda 2 · 3 = 6 ta katak</text></svg><figcaption>$(a^3)^2$: har bir qator — bitta $a^3$, qatorlar soni — tashqi ko'rsatkich. Kataklar soni ko'rsatkichlar ko'paytmasiga teng.</figcaption></figure>
<div class="box rule"><b>Qoida (3-xossa).</b> Darajani darajaga ko'tarishda asos o'zgarmasdan qoladi, daraja ko'rsatkichlari esa ko'paytiriladi:
$$(a^m)^n = a^{mn}.$$</div>
<div class="box ex"><b>5-misol.</b> Ifodani asosi $a$ bo'lgan daraja ko'rinishiga keltiring: a) $(a^7)^8$; b) $(a^2)^4 \cdot a^9$; d) $(a^3)^5 \cdot (a^6)^8$.
<ol class="steps">
<li>a) $(a^7)^8 = a^{7 \cdot 8} = a^{56}$.</li>
<li>b) Avval 3-xossa: $(a^2)^4 = a^8$. So'ng 1-xossa: $a^8 \cdot a^9 = a^{17}$.</li>
<li>d) $a^{15} \cdot a^{48} = a^{63}$.</li>
</ol>
<p><b>Javob:</b> $a^{56}$; $a^{17}$; $a^{63}$.</p></div>
<p>3-xossa sonlarni bir asosdan boshqa asosga o'tkazishda juda qo'l keladi. $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $9 = 3^2$, $27 = 3^3$, $25 = 5^2$ ekanini bilsak, har xil asosli darajalarni bir xil asosga keltirish mumkin.</p>
<div class="box ex"><b>6-misol.</b> $4^5$ va $8^3$ ni asosi 2 bo'lgan daraja shaklida yozing va ularni ko'paytiring.
<ol class="steps">
<li>$4^5 = (2^2)^5 = 2^{10}$.</li>
<li>$8^3 = (2^3)^3 = 2^9$.</li>
<li>$4^5 \cdot 8^3 = 2^{10} \cdot 2^9 = 2^{19}$.</li>
</ol>
<p><b>Javob:</b> $2^{19}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Uchta yozuvni adashtirish:
<ul>
<li>$a^3 \cdot a^2 = a^{5}$ — ko'paytma, ko'rsatkichlar <b>qo'shiladi</b>;</li>
<li>$(a^3)^2 = a^{6}$ — darajaning darajasi, ko'rsatkichlar <b>ko'paytiriladi</b>;</li>
<li>$a^{3^2} = a^{9}$ — bu boshqa narsa: ko'rsatkichning o'zi darajaga ko'tarilgan ($3^2 = 9$).</li>
</ul></div>

<h3>4-xossa: ko'paytmani darajaga ko'tarishda har bir ko'paytuvchi darajaga ko'tariladi</h3>
<p>$(ab)^3$ ni yoyamiz va ko'paytuvchilarning o'rnini almashtiramiz (ko'paytirishning o'rin almashtirish va guruhlash xossalari):</p>
<p>$$(ab)^3 = (ab)(ab)(ab) = (a \cdot a \cdot a)(b \cdot b \cdot b) = a^3 b^3.$$</p>
<div class="box rule"><b>Qoida (4-xossa).</b> Ko'paytmani darajaga ko'tarishda har bir ko'paytuvchi shu darajaga ko'tariladi:
$$(ab)^n = a^n b^n.$$</div>
<p>Buni yuza yordamida ham ko'rish mumkin. Tomoni $2 \cdot 3 = 6$ bo'lgan kvadratning yuzi $(2 \cdot 3)^2 = 36$. Bu kvadratni tomoni 3 bo'lgan $2^2 = 4$ ta kichik kvadratga bo'lish mumkin, har birining yuzi $3^2 = 9$. Jami $2^2 \cdot 3^2 = 4 \cdot 9 = 36$.</p>
<figure class="fig"><svg viewBox="0 0 420 230" role="img" aria-label="6 ga 6 kvadrat to'rtta 3 ga 3 kvadratga bo'lingan"><rect x="20" y="20" width="90" height="90" fill="var(--blue2)"/><rect x="110" y="20" width="90" height="90" fill="var(--soft)"/><rect x="20" y="110" width="90" height="90" fill="var(--soft)"/><rect x="110" y="110" width="90" height="90" fill="var(--blue2)"/><path d="M50,20 V200 M80,20 V200 M140,20 V200 M170,20 V200 M20,50 H200 M20,80 H200 M20,140 H200 M20,170 H200" stroke="var(--line)" stroke-width="1"/><path d="M110,20 V200 M20,110 H200" stroke="var(--red)" stroke-width="4"/><rect x="20" y="20" width="180" height="180" fill="none" stroke="currentColor" stroke-width="3"/><text x="110" y="222" fill="currentColor" font-size="16" text-anchor="middle">tomoni 2 · 3 = 6</text><text x="230" y="70" fill="currentColor" font-size="18" font-weight="700">(2 · 3)² = 36</text><text x="230" y="110" fill="currentColor" font-size="17">2² = 4 ta katta kvadrat,</text><text x="230" y="136" fill="currentColor" font-size="17">har biri 3² = 9 katak</text><text x="230" y="176" fill="var(--red)" font-size="20" font-weight="800">4 · 9 = 36</text></svg><figcaption>$(2 \cdot 3)^2 = 2^2 \cdot 3^2$: katta kvadrat 4 ta kichik kvadratdan, har biri 9 ta katakdan iborat.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Darajaga ko'taring: a) $(5x)^3$; b) $(-3a)^4$; d) $(-2xy)^5$.
<ol class="steps">
<li>a) $(5x)^3 = 5^3 x^3 = 125x^3$.</li>
<li>b) $(-3)^4 = 81$ (juft daraja — musbat), shuning uchun $(-3a)^4 = 81a^4$.</li>
<li>d) $(-2)^5 = -32$ (toq daraja — manfiy), shuning uchun $(-2xy)^5 = -32x^5y^5$.</li>
</ol>
<p><b>Javob:</b> $125x^3$; $81a^4$; $-32x^5y^5$.</p></div>
<p>4-xossani <b>teskari tomonga</b> ham o'qish mumkin: $a^n b^n = (ab)^n$. Bir xil ko'rsatkichli darajalarni ko'paytirishda asoslarni ko'paytirib, ko'rsatkichni saqlab qolamiz. Bu ba'zan hisoblashni sehrli darajada osonlashtiradi.</p>
<div class="box ex"><b>8-misol.</b> Qulay usulda hisoblang: a) $(0{,}5)^4 \cdot 2^4$; b) $25^3 \cdot 4^3$; d) $(-0{,}125)^3 \cdot (-8)^3$.
<ol class="steps">
<li>a) $(0{,}5 \cdot 2)^4 = 1^4 = 1$.</li>
<li>b) $(25 \cdot 4)^3 = 100^3 = 1\,000\,000$.</li>
<li>d) $\bigl((-0{,}125) \cdot (-8)\bigr)^3 = 1^3 = 1$.</li>
</ol>
<p><b>Javob:</b> 1; 1 000 000; 1.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 4-xossa faqat <b>ko'paytma</b> uchun! Yig'indi uchun u noto'g'ri: $(a + b)^2 \ne a^2 + b^2$. Tekshiring: $(1 + 2)^2 = 9$, lekin $1^2 + 2^2 = 5$. Xuddi shunday, $2^3 \cdot 3^2$ ni $6^5$ deb yozib bo'lmaydi: asoslar ham, ko'rsatkichlar ham har xil ($2^3 \cdot 3^2 = 8 \cdot 9 = 72$, $6^5 = 7\,776$).</div>

<h3>5-xossa: kasrni darajaga ko'tarishda surat va maxraj alohida ko'tariladi</h3>
<p>$\left(\dfrac{2}{3}\right)^3 = \dfrac{2}{3} \cdot \dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{2 \cdot 2 \cdot 2}{3 \cdot 3 \cdot 3} = \dfrac{2^3}{3^3} = \dfrac{8}{27}$. Kasrlarni ko'paytirishda suratlar alohida, maxrajlar alohida ko'paytirilgani uchun shunday bo'ladi.</p>
<div class="box rule"><b>Qoida (5-xossa).</b> Kasrni darajaga ko'tarishda uning surati va maxraji shu darajaga ko'tariladi:
$$\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}, \qquad b \ne 0.$$</div>
<figure class="fig"><svg viewBox="0 0 440 220" role="img" aria-label="Birlik kvadrat 3 ga 3 bo'lingan, 2 ga 2 qismi bo'yalgan"><rect x="20" y="20" width="180" height="180" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><rect x="20" y="80" width="120" height="120" fill="var(--blue2)"/><path d="M80,20 V200 M140,20 V200 M20,80 H200 M20,140 H200" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="20" width="180" height="180" fill="none" stroke="currentColor" stroke-width="3"/><text x="80" y="216" fill="currentColor" font-size="15" text-anchor="middle">2/3</text><text x="230" y="60" fill="currentColor" font-size="18" font-weight="700">Tomoni 1 bo'lgan kvadrat</text><text x="230" y="90" fill="currentColor" font-size="17">9 ta teng bo'lak (3²)</text><text x="230" y="120" fill="currentColor" font-size="17">bo'yalgani 4 ta (2²)</text><text x="230" y="165" fill="var(--red)" font-size="22" font-weight="800">(2/3)² = 4/9</text></svg><figcaption>Tomoni $\frac{2}{3}$ bo'lgan kvadratning yuzi $\left(\frac{2}{3}\right)^2 = \frac{2^2}{3^2} = \frac{4}{9}$.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> Kasrni darajaga ko'taring: a) $\left(\dfrac{4}{5}\right)^3$; b) $\left(-\dfrac{1}{2}\right)^6$; d) $\left(\dfrac{a}{b}\right)^{7}$.
<ol class="steps">
<li>a) $\dfrac{4^3}{5^3} = \dfrac{64}{125}$.</li>
<li>b) Juft daraja, ishora musbat: $\dfrac{1^6}{2^6} = \dfrac{1}{64}$.</li>
<li>d) $\dfrac{a^7}{b^7}$, bunda $b \ne 0$.</li>
</ol>
<p><b>Javob:</b> $\frac{64}{125}$; $\frac{1}{64}$; $\frac{a^7}{b^7}$.</p></div>
<div class="box ex"><b>10-misol.</b> Hisoblang: $\left(\dfrac{2}{3}\right)^5 \cdot \left(\dfrac{9}{2}\right)^5$.
<ol class="steps">
<li>Ko'rsatkichlar bir xil — 4-xossani teskari qo'llaymiz: $\left(\dfrac{2}{3} \cdot \dfrac{9}{2}\right)^5$.</li>
<li>Qavs ichida: $\dfrac{2 \cdot 9}{3 \cdot 2} = 3$.</li>
<li>$3^5 = 243$.</li>
</ol>
<p><b>Javob:</b> 243.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat suratni darajaga ko'tarish: $\left(\frac{2}{3}\right)^2 = \frac{4}{3}$ — <b>xato</b>, to'g'risi $\frac{4}{9}$. Yana bir xato — qavsni unutish: $\frac{2^2}{3}$ va $\left(\frac{2}{3}\right)^2$ — har xil sonlar.</div>

<h3>Beshta xossa — bitta jadvalda</h3>
<table class="tbl">
<tr><th>Xossa</th><th>Formula</th><th>Misol</th></tr>
<tr><td>1. Ko'paytirish</td><td>$a^m \cdot a^n = a^{m+n}$</td><td>$x^4 \cdot x^5 = x^9$</td></tr>
<tr><td>2. Bo'lish</td><td>$a^m : a^n = a^{m-n}$, $m \gt n$, $a \ne 0$</td><td>$x^9 : x^5 = x^4$</td></tr>
<tr><td>3. Darajaning darajasi</td><td>$(a^m)^n = a^{mn}$</td><td>$(x^4)^5 = x^{20}$</td></tr>
<tr><td>4. Ko'paytmaning darajasi</td><td>$(ab)^n = a^n b^n$</td><td>$(2x)^5 = 32x^5$</td></tr>
<tr><td>5. Kasrning darajasi</td><td>$\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$, $b \ne 0$</td><td>$\left(\frac{x}{3}\right)^2 = \frac{x^2}{9}$</td></tr>
</table>
<p>Diqqat qiling: 1–3-xossalarda <b>asos bir xil</b> bo'lishi shart. 4–5-xossalarda esa <b>ko'rsatkich bir xil</b>, asoslar har xil bo'lishi mumkin. Har bir xossani chapdan o'ngga ham, o'ngdan chapga ham o'qish mumkin — ikkala yo'nalish ham foydali.</p>

<h3>Xossalarni birga qo'llash: murakkab ifodalar oddiy songa aylanadi</h3>
<p>Ko'p misollarda bir nechta xossani ketma-ket qo'llash kerak. Odatiy reja: (1) barcha sonlarni iloji boricha bir xil asosga keltirish; (2) qavslarni 3- va 4-xossa bilan ochish; (3) surat va maxrajni 1-xossa bilan soddalashtirish; (4) 2-xossa bilan bo'lish.</p>
<div class="box ex"><b>11-misol.</b> Hisoblang: $\dfrac{2^9 \cdot (2^5)^6 \cdot (2^4)^5}{64^9}$.
<ol class="steps">
<li>Qavslarni 3-xossa bilan ochamiz: $(2^5)^6 = 2^{30}$, $(2^4)^5 = 2^{20}$.</li>
<li>Surat: $2^9 \cdot 2^{30} \cdot 2^{20} = 2^{9+30+20} = 2^{59}$.</li>
<li>Maxraj: $64 = 2^6$, shuning uchun $64^9 = (2^6)^9 = 2^{54}$.</li>
<li>$2^{59} : 2^{54} = 2^5 = 32$.</li>
</ol>
<p><b>Javob:</b> 32.</p></div>
<div class="box ex"><b>12-misol.</b> Hisoblang: $\dfrac{3^{8} \cdot 2^{6}}{6^{6}}$.
<ol class="steps">
<li>Maxrajni 4-xossa bilan yoyamiz: $6^6 = (2 \cdot 3)^6 = 2^6 \cdot 3^6$.</li>
<li>$\dfrac{3^8 \cdot 2^6}{2^6 \cdot 3^6} = 3^{8-6} \cdot 1 = 3^2$.</li>
<li>$3^2 = 9$.</li>
</ol>
<p><b>Javob:</b> 9.</p></div>
<div class="box ex"><b>13-misol.</b> Hisoblang: $\dfrac{15^{13}}{5^{11} \cdot 3^{12}}$.
<ol class="steps">
<li>$15^{13} = 5^{13} \cdot 3^{13}$.</li>
<li>$\dfrac{5^{13}}{5^{11}} \cdot \dfrac{3^{13}}{3^{12}} = 5^2 \cdot 3 = 75$.</li>
</ol>
<p><b>Javob:</b> 75.</p></div>
<p>Manfiy asos bilan ishlaganda ishorani alohida kuzatamiz. $(-1)^n$: $n$ juft bo'lsa $1$, toq bo'lsa $-1$. Masalan, $(-1)^9 = -1$, $(-1)^{10} = 1$. Shunga o'xshash, $\dfrac{(-3)^{10}}{(-3)^{7}} = (-3)^3 = -27$.</p>
<p>Ko'rsatkichda harf bo'lsa ham xossalar o'z kuchida: $5^{n+2} \cdot 5^{2n+1} = 5^{(n+2)+(2n+1)} = 5^{3n+3}$ va $3^{2n+6} : 3^{n+8} = 3^{(2n+6)-(n+8)} = 3^{n-2}$ (bunda $n \gt 2$).</p>

<h3>Noma'lum ko'rsatkichni topish</h3>
<p>$2^n = 64$ kabi tenglamalarda noma'lum ko'rsatkichda turibdi. Asosiy g'oya: <b>ikkala tomonni bir xil asosli daraja shaklida yozamiz</b>. Asoslar teng bo'lsa (va asos 0, 1, $-1$ dan farqli bo'lsa), ko'rsatkichlar ham teng bo'lishi kerak.</p>
<div class="box ex"><b>14-misol.</b> $n$ ni toping: a) $2^n = 64$; b) $(3^n)^4 = 3^{20}$; d) $4^3 \cdot 8^4 \cdot 16^5 = 2^n$.
<ol class="steps">
<li>a) $64 = 2^6$, demak $2^n = 2^6$ va $n = 6$.</li>
<li>b) $(3^n)^4 = 3^{4n}$. $4n = 20$, $n = 5$.</li>
<li>d) $4^3 = 2^6$, $8^4 = 2^{12}$, $16^5 = 2^{20}$. Ko'paytma: $2^{6+12+20} = 2^{38}$, demak $n = 38$.</li>
</ol>
<p><b>Javob:</b> 6; 5; 38.</p></div>
<div class="box ex"><b>15-misol.</b> $n$ ni toping: $2^n \cdot 3^n = 216$.
<ol class="steps">
<li>4-xossani teskari qo'llaymiz: $2^n \cdot 3^n = 6^n$.</li>
<li>$216 = 6 \cdot 6 \cdot 6 = 6^3$.</li>
<li>$6^n = 6^3$, demak $n = 3$.</li>
</ol>
<p><b>Javob:</b> $n = 3$.</p></div>

<h3>Katta darajalarni taqqoslash</h3>
<p>$2^{30}$ va $3^{20}$ ning qaysi biri katta? Ularni hisoblash qiyin, lekin xossalar yordam beradi. Ikkala darajani <b>bir xil ko'rsatkichga</b> keltiramiz: $2^{30} = (2^3)^{10} = 8^{10}$, $3^{20} = (3^2)^{10} = 9^{10}$. Ko'rsatkichlar teng bo'lsa, asosi katta (musbat) son katta: $8^{10} \lt 9^{10}$. Demak, $3^{20} \gt 2^{30}$.</p>
<div class="box rule"><b>Qoida.</b> Musbat asoslar uchun: ko'rsatkichlar teng bo'lsa — asosi katta daraja katta; asoslar teng (va 1 dan katta) bo'lsa — ko'rsatkichi katta daraja katta.</div>
<div class="box ex"><b>16-misol.</b> Taqqoslang: a) $5^{10}$ va $10^5$; b) $100^{200}$ va $200^{100}$.
<ol class="steps">
<li>a) $5^{10} = (5^2)^5 = 25^5$. $25^5 \gt 10^5$, demak $5^{10} \gt 10^5$.</li>
<li>b) $100^{200} = (100^2)^{100} = 10\,000^{100}$. $10\,000^{100} \gt 200^{100}$, demak $100^{200} \gt 200^{100}$.</li>
</ol>
<p><b>Javob:</b> $5^{10} \gt 10^5$; $100^{200} \gt 200^{100}$.</p></div>

<h3>Darajaning oxirgi raqami takrorlanadi</h3>
<p>Ko'paytmaning oxirgi raqami faqat ko'paytuvchilarning oxirgi raqamlariga bog'liq. Shuning uchun darajalarning oxirgi raqamlari ma'lum tartibda takrorlanadi. Masalan, 3 ning darajalari: $3, 9, 27, 81, 243, \ldots$ — oxirgi raqamlar $3, 9, 7, 1, 3, 9, 7, 1, \ldots$ — har 4 qadamda takrorlanadi.</p>
<table class="tbl">
<tr><th>Oxirgi raqam</th><th>Darajalarining oxirgi raqamlari</th><th>Davr</th></tr>
<tr><td>0, 1, 5, 6</td><td>o'zgarmaydi</td><td>1</td></tr>
<tr><td>2</td><td>2, 4, 8, 6</td><td>4</td></tr>
<tr><td>3</td><td>3, 9, 7, 1</td><td>4</td></tr>
<tr><td>4</td><td>4, 6</td><td>2</td></tr>
<tr><td>7</td><td>7, 9, 3, 1</td><td>4</td></tr>
<tr><td>8</td><td>8, 4, 2, 6</td><td>4</td></tr>
<tr><td>9</td><td>9, 1</td><td>2</td></tr>
</table>
<div class="box ex"><b>17-misol.</b> $3^{100}$ va $7^{10}$ sonlarining oxirgi raqamini toping.
<ol class="steps">
<li>3 uchun davr 4. $100 = 4 \cdot 25$ — qoldiq 0, ya'ni davrning oxirgi raqami: 1.</li>
<li>Boshqacha: $3^{100} = (3^4)^{25} = 81^{25}$; 1 bilan tugaydigan sonning istalgan darajasi 1 bilan tugaydi.</li>
<li>7 uchun davr 4. $10 = 4 \cdot 2 + 2$ — qoldiq 2, davrning ikkinchi raqami: 9.</li>
</ol>
<p><b>Javob:</b> 1 va 9.</p></div>
<p>Shu kabi, sonning nechta nol bilan tugashini ham xossalar bilan aniqlash mumkin: har bir $2 \cdot 5 = 10$ juftligi bitta nol beradi. Masalan, $2^{10} \cdot 5^{7} = 2^3 \cdot (2 \cdot 5)^7 = 8 \cdot 10^7 = 80\,000\,000$ — 7 ta nol.</p>

<h3>Hayotda: darajalar qayerda uchraydi?</h3>
<ul>
<li><b>Kompyuter xotirasi.</b> 1 kilobayt $= 2^{10} = 1\,024$ bayt, 1 megabayt $= 2^{10}$ kilobayt. 1-xossaga ko'ra 1 megabayt $= 2^{10} \cdot 2^{10} = 2^{20}$ bayt.</li>
<li><b>Bakteriyalar ko'payishi.</b> Bakteriya har 20 minutda ikkiga bo'linsa, 1 soatda 3 marta bo'linadi: 1 ta bakteriyadan 1 soatda $2^3 = 8$ ta, 2 soatda $(2^3)^2 = 2^6 = 64$ ta bakteriya hosil bo'ladi.</li>
<li><b>Kub hajmi.</b> Kubning qirrasi 2 marta uzaytirilsa, uning hajmi $(2a)^3 = 2^3 a^3 = 8a^3$, ya'ni 8 marta ortadi (4-xossa). Kvadratning tomoni 3 marta uzaytirilsa, yuzi $3^2 = 9$ marta ortadi.</li>
<li><b>Qog'ozni buklash.</b> Har buklashda qalinlik 2 marta ortadi. Qalinligi 0,1 mm bo'lgan qog'ozni 10 marta buklasak, qalinlik $0{,}1 \cdot 2^{10} = 102{,}4$ mm bo'ladi.</li>
</ul>
<div class="box fact"><b>Tarixdan.</b> Bugungi $a^3$, $a^4$ kabi yozuvni fransuz olimi Rene Dekart 1637-yilda "Geometriya" asarida keng qo'llagan. Undan oldin matematiklar darajalarni so'z bilan yoki maxsus belgilar bilan yozishgan. Qadimgi yunon olimi Arximed esa "Qum donalarini hisoblash" (Psammit) asarida juda katta sonlar bilan ishlash uchun aslida 1-xossaga teng qoidadan foydalangan: "tartiblari" qo'shiladigan sonlarni ko'paytirish.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> $2^{10} = 1\,024$ soni $1\,000$ ga juda yaqin. Shuning uchun kompyuterda "kilo" old qo'shimchasi 1 000 emas, 1 024 ni bildirib kelgan. Undan foydalanib taxminiy hisoblash qulay: $2^{20} = (2^{10})^2 \approx 1\,000\,000$, $2^{30} \approx 1\,000\,000\,000$.</div>

<h3>Xulosa</h3>
<ul>
<li>1-xossa: $a^m \cdot a^n = a^{m+n}$ — bir xil asosli darajalarni ko'paytirishda ko'rsatkichlar qo'shiladi.</li>
<li>2-xossa: $a^m : a^n = a^{m-n}$ ($m \gt n$, $a \ne 0$) — bo'lishda ko'rsatkichlar ayiriladi.</li>
<li>3-xossa: $(a^m)^n = a^{mn}$ — darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi.</li>
<li>4-xossa: $(ab)^n = a^n b^n$; teskarisi: $a^n b^n = (ab)^n$. Yig'indi uchun bunday qoida yo'q!</li>
<li>5-xossa: $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$, $b \ne 0$.</li>
<li>Murakkab ifodada sonlarni bir xil asosga keltiramiz ($4 = 2^2$, $27 = 3^3$, $6^n = 2^n 3^n$). Tenglamada ikkala tomonni bir asosli darajaga keltirib, ko'rsatkichlarni tenglaymiz. Taqqoslashda bir xil ko'rsatkichga keltiramiz.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Ko'paytmani daraja shaklida yozing: $a^5 \cdot a^7$.`,
      steps: String.raw`<ol class="steps"><li>Asos bir xil ($a$), 1-xossa: ko'rsatkichlarni qo'shamiz.</li><li>$a^{5+7} = a^{12}$.</li></ol>`,
      a: String.raw`$a^{12}$` },
    { q: String.raw`Hisoblang: $7^{12} : 7^{9}$.`,
      steps: String.raw`<ol class="steps"><li>2-xossa: $7^{12-9} = 7^3$.</li><li>$7^3 = 7 \cdot 7 \cdot 7 = 343$.</li></ol>`,
      a: String.raw`343` },
    { q: String.raw`Ifodani daraja shaklida yozing: $(x^4)^5$.`,
      steps: String.raw`<ol class="steps"><li>3-xossa: ko'rsatkichlarni ko'paytiramiz.</li><li>$(x^4)^5 = x^{4 \cdot 5} = x^{20}$.</li></ol>`,
      a: String.raw`$x^{20}$` },
    { q: String.raw`Darajaga ko'taring: $(2a)^5$.`,
      steps: String.raw`<ol class="steps"><li>4-xossa: har bir ko'paytuvchi 5-darajaga ko'tariladi: $2^5 \cdot a^5$.</li><li>$2^5 = 32$, demak $32a^5$.</li></ol>`,
      a: String.raw`$32a^5$` },
    { q: String.raw`Kasrni darajaga ko'taring: $\left(\dfrac{2}{3}\right)^4$.`,
      steps: String.raw`<ol class="steps"><li>5-xossa: $\dfrac{2^4}{3^4}$.</li><li>$2^4 = 16$, $3^4 = 81$.</li></ol>`,
      a: String.raw`$\frac{16}{81}$` },
    { q: String.raw`Qulay usulda hisoblang: $(0{,}25)^3 \cdot 4^3$.`,
      steps: String.raw`<ol class="steps"><li>Ko'rsatkichlar bir xil — 4-xossani teskari qo'llaymiz: $(0{,}25 \cdot 4)^3$.</li><li>$0{,}25 \cdot 4 = 1$, $1^3 = 1$.</li></ol>`,
      a: String.raw`1` },
    { q: String.raw`Hisoblang: $\dfrac{2^{10} \cdot 2^{5}}{2^{12}}$.`,
      steps: String.raw`<ol class="steps"><li>Surat: $2^{10+5} = 2^{15}$.</li><li>$2^{15} : 2^{12} = 2^{3} = 8$.</li></ol>`,
      a: String.raw`8` },
    { q: String.raw`Hisoblang: $\dfrac{3^{8} \cdot 2^{6}}{6^{6}}$.`,
      steps: String.raw`<ol class="steps"><li>$6^6 = (2 \cdot 3)^6 = 2^6 \cdot 3^6$.</li><li>$\dfrac{3^8 \cdot 2^6}{2^6 \cdot 3^6} = 3^{8-6} = 3^2$.</li><li>$3^2 = 9$.</li></ol>`,
      a: String.raw`9` },
    { q: String.raw`$n$ ning qanday qiymatida tenglik bajariladi: $2^n \cdot 3^n = 216$?`,
      steps: String.raw`<ol class="steps"><li>$2^n \cdot 3^n = (2 \cdot 3)^n = 6^n$.</li><li>$216 = 6^3$.</li><li>$6^n = 6^3$, demak $n = 3$.</li></ol>`,
      a: String.raw`$n = 3$` },
    { q: String.raw`Hisoblang: $\dfrac{2^9 \cdot (2^5)^6 \cdot (2^4)^5}{64^9}$.`,
      steps: String.raw`<ol class="steps"><li>$(2^5)^6 = 2^{30}$, $(2^4)^5 = 2^{20}$; surat $2^{9+30+20} = 2^{59}$.</li><li>$64^9 = (2^6)^9 = 2^{54}$.</li><li>$2^{59} : 2^{54} = 2^5 = 32$.</li></ol>`,
      a: String.raw`32` },
    { q: String.raw`Taqqoslang: $2^{30}$ va $3^{20}$.`,
      steps: String.raw`<ol class="steps"><li>Bir xil ko'rsatkichga keltiramiz: $2^{30} = (2^3)^{10} = 8^{10}$.</li><li>$3^{20} = (3^2)^{10} = 9^{10}$.</li><li>$8 \lt 9$, shuning uchun $8^{10} \lt 9^{10}$.</li></ol>`,
      a: String.raw`$2^{30} \lt 3^{20}$` }
  ],
  homework: [
    { q: String.raw`Ko'paytmani $a^k$ ko'rinishida yozing (masalan a^5): $a^4 \cdot a^9$.`, a: ["a^13"], hint: String.raw`Bir xil asosli darajalarni ko'paytirishda ko'rsatkichlar qo'shiladi.` },
    { q: String.raw`$5^7 \cdot 5^4 = 5^k$ bo'lsa, $k$ ni toping.`, a: ["11"] },
    { q: String.raw`Bo'linmani $b^k$ ko'rinishida yozing (masalan b^5): $b^{15} : b^{6}$.`, a: ["b^9"], hint: String.raw`Bo'lishda ko'rsatkichlar ayiriladi.` },
    { q: String.raw`Hisoblang: $8^{15} : 8^{13}$.`, a: ["64"] },
    { q: String.raw`Ifodani $a^k$ ko'rinishida yozing (masalan a^5): $(a^7)^8$.`, a: ["a^56"] },
    { q: String.raw`Ifodani $a^k$ ko'rinishida yozing (masalan a^5): $(a^2)^4 \cdot a^9$.`, a: ["a^17"], hint: String.raw`Avval qavsni oching, so'ng ko'rsatkichlarni qo'shing.` },
    { q: String.raw`$(a^3)^5 \cdot (a^6)^8 = a^k$ bo'lsa, $k$ ni toping.`, a: ["63"] },
    { q: String.raw`Hisoblang: $(2 \cdot 5)^4$.`, a: ["10000"] },
    { q: String.raw`Darajaga ko'taring va standart shaklda yozing (masalan 8a^3): $(3a)^4$.`, a: ["81a^4", "81*a^4"] },
    { q: String.raw`Darajaga ko'taring va standart shaklda yozing (masalan 8x^3): $(-2x)^5$.`, a: ["-32x^5", "-32*x^5"], hint: String.raw`Manfiy sonning toq darajasi manfiy.` },
    { q: String.raw`Kasrni darajaga ko'taring. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4): $\left(\dfrac{4}{5}\right)^3$.`, a: ["64/125"] },
    { q: String.raw`$1\,024 = 2^k$ bo'lsa, $k$ ni toping.`, a: ["10"] },
    { q: String.raw`$2^5 \cdot 16 = 2^k$ bo'lsa, $k$ ni toping.`, a: ["9"], hint: String.raw`$16$ ni 2 ning darajasi shaklida yozing.` },
    { q: String.raw`$16 \cdot 64 \cdot 256 = 2^k$ bo'lsa, $k$ ni toping.`, a: ["18"] },
    { q: String.raw`Hisoblang: $\dfrac{2 \cdot 3^{10}}{3^{7}}$.`, a: ["54"] },
    { q: String.raw`Hisoblang: $\dfrac{3^{6} \cdot 5^{8}}{3^{4} \cdot 5^{7}}$.`, a: ["45"] },
    { q: String.raw`Hisoblang: $\dfrac{2^{17} \cdot 3^{41}}{2^{15} \cdot 3^{39}}$.`, a: ["36"] },
    { q: String.raw`Hisoblang: $\dfrac{6^{8}}{2^{7} \cdot 3^{7}}$.`, a: ["6"], hint: String.raw`$2^7 \cdot 3^7 = 6^7$.` },
    { q: String.raw`Hisoblang: $\dfrac{(-3)^{10}}{(-3)^{7}}$.`, a: ["-27"] },
    { q: String.raw`Qulay usulda hisoblang: $(0{,}5)^4 \cdot 2^4$.`, a: ["1"] },
    { q: String.raw`Hisoblang: $\dfrac{15^{13}}{5^{11} \cdot 3^{12}}$.`, a: ["75"], hint: String.raw`$15^{13} = 5^{13} \cdot 3^{13}$.` },
    { q: String.raw`Hisoblang: $\left(\dfrac{2}{3}\right)^{5} \cdot \left(\dfrac{9}{2}\right)^{5}$.`, a: ["243"] },
    { q: String.raw`$n$ ni toping: $3^n = 243$.`, a: ["5"] },
    { q: String.raw`$n$ ni toping: $(5^2)^n = 5^{18}$.`, a: ["9"] },
    { q: String.raw`$n$ ni toping: $4^3 \cdot 8^4 \cdot 16^5 = 2^n$.`, a: ["38"], hint: String.raw`$4 = 2^2$, $8 = 2^3$, $16 = 2^4$.` },
    { q: String.raw`$5^{n+2} \cdot 5^{2n+1} = 5^{k}$. Ko'rsatkich $k$ ni $n$ orqali yozing (masalan 4n+1).`, a: ["3n+3", "3*n+3", "3(n+1)", "3*(n+1)"] },
    { q: String.raw`Bakteriya har 20 minutda ikkiga bo'linadi. 1 ta bakteriyadan 2 soatda nechta bakteriya hosil bo'ladi?`, a: ["64"], hint: String.raw`2 soatda necha marta bo'linishini toping.` },
    { q: String.raw`Qog'ozning qalinligi 0,1 mm. Uni 7 marta ikki buklasak, qalinligi necha millimetr bo'ladi?`, a: ["12.8", "12,8"] },
    { q: String.raw`1 kilobayt $= 2^{10}$ bayt, 1 megabayt $= 2^{10}$ kilobayt. 1 megabayt $2^k$ baytga teng. $k$ ni toping.`, a: ["20"] },
    { q: String.raw`Kubning qirrasi $2^3$ sm. Uning hajmi necha kub santimetr?`, a: ["512"] },
    { q: String.raw`Kubning qirrasi 3 marta uzaytirildi. Uning hajmi necha marta ortadi?`, a: ["27"] },
    { q: String.raw`Anvar yangilikni 1-kuni 3 ta do'stiga aytdi. Har kuni yangilikni yangi eshitgan har bir kishi ertasi kuni uni yana 3 ta yangi kishiga aytadi. 5-kuni yangilikni nechta yangi kishi eshitadi?`, a: ["243"], hint: String.raw`1-kuni $3$, 2-kuni $3^2$ kishi.` },
    { q: String.raw`Omborda 6 ta xona, har bir xonada 6 ta javon, har bir javonda 6 ta quti, har bir qutida 6 tadan kitob bor. Omborda jami nechta kitob bor?`, a: ["1296"] },
    { q: String.raw`Shaxmat taxtasining 1-katagiga 1 ta bug'doy doni, har bir keyingi katakka oldingisidan 2 marta ko'p don qo'yildi. 20-katakdagi don 15-katakdagidan necha marta ko'p?`, a: ["32"], hint: String.raw`$n$-katakda $2^{n-1}$ ta don bor.` },
    { q: String.raw`Kvadratning tomoni $5^3$ sm. Uning yuzi $5^k$ kvadrat santimetrga teng. $k$ ni toping.`, a: ["6"] },
    { q: String.raw`Birinchi fleshkaning hajmi $2^5$ GB, ikkinchisiniki $2^8$ GB. Ikkinchi fleshkaning hajmi birinchisinikidan necha marta katta?`, a: ["8"] },
    { q: String.raw`★ $3^{100}$ sonining oxirgi raqamini toping.`, a: ["1"], hint: String.raw`3 ning darajalari oxirgi raqamlari 3, 9, 7, 1 tartibda takrorlanadi.` },
    { q: String.raw`★ $2^{10} \cdot 5^{7}$ ko'paytma nechta nol bilan tugaydi?`, a: ["7"], hint: String.raw`$2 \cdot 5 = 10$ juftliklarini sanang.` },
    { q: String.raw`★ $4^5 + 4^5 + 4^5 + 4^5 = 2^k$ bo'lsa, $k$ ni toping.`, a: ["12"], hint: String.raw`To'rtta bir xil qo'shiluvchi — $4 \cdot 4^5$.` },
    { q: String.raw`★ Hisoblang: $\dfrac{9^{3n+4}}{27^{2n+1}}$ (bunda $n$ — natural son).`, a: ["243"], hint: String.raw`$9 = 3^2$, $27 = 3^3$.` }
  ],
  test: [
    { q: String.raw`$a^3 \cdot a^5$ ifoda nimaga teng?`, o: [String.raw`$a^{15}$`, String.raw`$a^{8}$`, String.raw`$2a^{8}$`, String.raw`$a^{2}$`], c: 1, e: String.raw`1-xossa: ko'rsatkichlar qo'shiladi, $3 + 5 = 8$. $a^{15}$ — ko'rsatkichlarni ko'paytirish xatosi.` },
    { q: String.raw`$5^{9} : 5^{3}$ ni daraja shaklida yozing.`, o: [String.raw`$5^{3}$`, String.raw`$1^{6}$`, String.raw`$5^{6}$`, String.raw`$5^{12}$`], c: 2, e: String.raw`2-xossa: ko'rsatkichlar ayiriladi, $9 - 3 = 6$. $5^3$ — ko'rsatkichlarni bo'lish xatosi.` },
    { q: String.raw`$(x^2)^5$ ifoda nimaga teng?`, o: [String.raw`$x^{10}$`, String.raw`$x^{7}$`, String.raw`$x^{32}$`, String.raw`$x^{25}$`], c: 0, e: String.raw`3-xossa: ko'rsatkichlar ko'paytiriladi, $2 \cdot 5 = 10$. $x^7$ — qo'shish xatosi.` },
    { q: String.raw`$(-2a)^4$ ni darajaga ko'taring.`, o: [String.raw`$-8a^4$`, String.raw`$-16a^4$`, String.raw`$8a^4$`, String.raw`$16a^4$`], c: 3, e: String.raw`$(-2)^4 = 16$ (juft daraja — musbat), $(-2a)^4 = 16a^4$.` },
    { q: String.raw`$\left(\dfrac{2}{3}\right)^3$ nimaga teng?`, o: [String.raw`$\frac{8}{9}$`, String.raw`$\frac{6}{9}$`, String.raw`$\frac{8}{27}$`, String.raw`$\frac{2}{27}$`], c: 2, e: String.raw`5-xossa: surat ham, maxraj ham darajaga ko'tariladi: $\frac{2^3}{3^3} = \frac{8}{27}$.` },
    { q: String.raw`Hisoblang: $\dfrac{3^{8} \cdot 2^{8}}{6^{7}}$.`, o: [String.raw`6`, String.raw`1`, String.raw`36`, String.raw`$\frac{1}{6}$`], c: 0, e: String.raw`$3^8 \cdot 2^8 = 6^8$, $6^8 : 6^7 = 6$.` },
    { q: String.raw`$n$ ni toping: $2^n = 2^7 \cdot 4$.`, o: [String.raw`14`, String.raw`9`, String.raw`8`, String.raw`28`], c: 1, e: String.raw`$4 = 2^2$, $2^7 \cdot 2^2 = 2^9$, demak $n = 9$. 28 — ko'rsatkichni 4 ga ko'paytirish xatosi.` },
    { q: String.raw`Hisoblang: $\dfrac{(2^4)^3 \cdot 2^5}{8^6}$.`, o: [String.raw`2`, String.raw`4`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{2}$`], c: 3, e: String.raw`Surat: $2^{12} \cdot 2^5 = 2^{17}$. Maxraj: $8^6 = 2^{18}$. Bo'linma $\frac{2^{17}}{2^{18}} = \frac{1}{2}$.` },
    { q: String.raw`Bakteriya har 30 minutda ikkiga bo'linadi. 1 ta bakteriyadan 4 soatda nechta bakteriya hosil bo'ladi?`, o: [String.raw`64`, String.raw`256`, String.raw`128`, String.raw`512`], c: 1, e: String.raw`4 soatda $8$ marta bo'linadi: $2^8 = 256$. 128 — bo'linishlar sonini 7 deb sanash xatosi.` },
    { q: String.raw`Kubning qirrasi 2 marta uzaytirildi. Uning hajmi necha marta ortadi?`, o: [String.raw`2`, String.raw`4`, String.raw`6`, String.raw`8`], c: 3, e: String.raw`$(2a)^3 = 2^3 a^3 = 8a^3$ — hajm 8 marta ortadi. 4 marta — kvadrat yuzi uchun to'g'ri bo'lardi.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Natural ko'rsatkichli darajaning xossalari" mavzusi, 30–33-betlar.`,
    String.raw`Rene Dekart. "Geometriya" (La Géométrie), 1637 — darajaning zamonaviy yozuvi.`,
    String.raw`Arximed. "Psammit" (Qum donalarini hisoblash), miloddan avvalgi III asr.`,
    String.raw`Sh. A. Alimov va boshq. "Algebra" darsligi — natural ko'rsatkichli daraja va uning xossalari.`
  ]
};
