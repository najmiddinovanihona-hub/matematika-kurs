// 53-dars: Ko'phad va o'xshash hadlar
export default {
  n: 53,
  title: "Ko'phad va o'xshash hadlar",
  book: "A7, 38–41",
  goals: [
    "Bu darsdan keyin siz ko'phad nima ekanini, uning hadlari, koeffitsiyentlari va ozod hadini ayta olasiz.",
    "Bu darsdan keyin siz o'xshash hadlarni topib, ularni ixchamlay olasiz.",
    "Bu darsdan keyin siz ko'phadni standart shaklga keltira olasiz va darajasini aniqlay olasiz.",
    "Bu darsdan keyin siz ko'phadning son qiymatini qulay yo'l bilan — avval soddalashtirib, keyin hisoblab — topa olasiz.",
    "Bu darsdan keyin siz hayotiy masalalardagi kattaliklarni (perimetr, yuz, narx) ko'phad bilan ifodalay olasiz."
  ],
  theory: String.raw`
<h3>Birhadlardan ko'phadga — algebraning yangi «qurilish bloki»</h3>
<p>Oldingi darsda biz <b>birhad</b> bilan tanishdik: sonlar, harflar va ularning natural darajalari ko'paytmasidan tuzilgan ifoda. Masalan, $-2a^4b$, $ab^2$, $\frac{1}{3}c$, $7$, $x$ — bularning hammasi birhadlar. Birhadni ko'paytirish va bo'lishni ham o'rgandik: $3a \cdot 2ab = 6a^2b$.</p>
<p>Lekin hayotdagi formulalarning aksariyati bitta birhad emas. To'g'ri to'rtburchakning perimetri $2a + 2b$, kvadrat va ikkita to'g'ri to'rtburchakdan tuzilgan shaklning yuzi $x^2 + 5x$, do'kondagi xaridning narxi $3x + 2y$ — bularning har biri <b>bir nechta birhadning yig'indisi</b>. Bunday ifodalar <b>ko'phad</b> deyiladi. Ko'phad algebradagi eng muhim ifodalardan biri: keyingi darslarda biz ko'phadlarni qo'shamiz, ayiramiz, ko'paytiramiz, bo'lamiz va ko'paytuvchilarga ajratamiz. Bularning hammasi bugungi darsdagi ikki ko'nikmaga tayanadi: <b>ko'phadni tanish</b> va <b>o'xshash hadlarni ixchamlash</b>.</p>
<p>Dars rejasi:</p>
<ol>
<li>Ko'phad, uning hadlari; birhad, ikkihad, uchhad.</li>
<li>Ko'phadni birhadlar yig'indisi ko'rinishida yozish va birhadlardan ko'phad tuzish.</li>
<li>O'xshash hadlar va ularni ixchamlash.</li>
<li>Standart shakldagi ko'phad va ko'phadning darajasi.</li>
<li>Ko'phadning son qiymati: qachon avval soddalashtirish foydali.</li>
<li>Taqsimot xossasi: qavslarni ochish va qavsdan chiqarish; qulay hisoblash.</li>
<li>Hayotiy masalalar, ko'p uchraydigan xatolar va xulosa.</li>
</ol>

<h3>Ko'phad — bir nechta birhadning algebraik yig'indisi</h3>
<div class="box def"><b>Ta'rif.</b> Bir nechta birhadning algebraik yig'indisi <b>ko'phad</b> deyiladi. Ko'phadni tashkil qiluvchi birhadlar shu ko'phadning <b>hadlari</b> deyiladi.</div>
<p>«Algebraik yig'indi» degani — hadlar orasida «+» ham, «−» ham bo'lishi mumkin, chunki ayirishni har doim qarama-qarshi sonni qo'shish deb qarash mumkin: $a - b = a + (-b)$. Masalan,</p>
<p>$$-2a^4b + ab^2 + \frac{1}{3}c$$</p>
<p>ko'phadning hadlari: $-2a^4b$, $\ ab^2$ va $\frac{1}{3}c$. Hadning oldidagi ishora <b>shu hadga tegishli</b>: birinchi hadning koeffitsiyenti $-2$, ikkinchisiniki $1$, uchinchisiniki $\frac{1}{3}$.</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="4x kvadrat plyus 5x plyus 8 ko'phadi uchta hadga ajratilgan"><rect x="140" y="20" width="280" height="56" rx="14" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><text x="280" y="57" fill="currentColor" font-size="26" font-weight="700" text-anchor="middle">4x² + 5x + 8</text><line x1="220" y1="78" x2="100" y2="140" stroke="currentColor" stroke-width="2"/><line x1="280" y1="78" x2="280" y2="140" stroke="currentColor" stroke-width="2"/><line x1="340" y1="78" x2="460" y2="140" stroke="currentColor" stroke-width="2"/><rect x="50" y="140" width="100" height="48" rx="12" fill="var(--blue2)"/><text x="100" y="172" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">4x²</text><rect x="230" y="140" width="100" height="48" rx="12" fill="var(--blue2)"/><text x="280" y="172" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">5x</text><rect x="410" y="140" width="100" height="48" rx="12" fill="var(--red)"/><text x="460" y="172" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">8</text><text x="100" y="215" fill="currentColor" font-size="15" text-anchor="middle">1-had</text><text x="280" y="215" fill="currentColor" font-size="15" text-anchor="middle">2-had</text><text x="460" y="215" fill="currentColor" font-size="15" text-anchor="middle">ozod had</text></svg><figcaption>Ko'phad — birhadlardan «yig'ilgan» ifoda. Harfsiz had (son) ozod had deyiladi.</figcaption></figure>
<p>Hadlar soniga qarab ko'phadlarning maxsus nomlari bor:</p>
<table class="tbl">
<tr><th>Hadlar soni</th><th>Nomi</th><th>Misol</th></tr>
<tr><td>1</td><td>birhad</td><td>$-2x^2$</td></tr>
<tr><td>2</td><td>ikkihad</td><td>$x^2 + 5$</td></tr>
<tr><td>3</td><td>uchhad</td><td>$4x^2 + 5x + 8$</td></tr>
<tr><td>4</td><td>to'rthad</td><td>$7a^2 + 9b - 4b^3 + 8$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Birhad ham ko'phad hisoblanadi — u bitta haddan iborat ko'phad. Ko'phaddagi harfsiz had (masalan, $4x^2 + 5x + 8$ dagi $8$) <b>ozod had</b> deyiladi.</div>
<p>Ko'phadni har doim <b>birhadlar yig'indisi</b> ko'rinishida yozish mumkin — buning uchun har bir «−» belgisini «+ (manfiy had)» ga almashtiramiz:</p>
<div class="box ex"><b>1-misol.</b> $9a^6b^2c - 2a^3bc^4 + 2ab - 5ac$ ko'phadni birhadlar yig'indisi ko'rinishida tasvirlang.
<ol class="steps"><li>Har bir hadni ishorasi bilan birga ajratamiz: $9a^6b^2c$, $\ -2a^3bc^4$, $\ 2ab$, $\ -5ac$.</li><li>Ularni «+» bilan bog'laymiz, manfiy hadlarni qavsga olamiz.</li></ol>
<p><b>Javob:</b> $9a^6b^2c + (-2a^3bc^4) + 2ab + (-5ac)$.</p></div>
<p>Teskari ish — <b>birhadlardan ko'phad tuzish</b> — yanada oson: birhadlarni ketma-ket «+» bilan yozamiz, so'ng «$+ (-\dots)$» ni «$-$» ga almashtiramiz.</p>
<div class="box ex"><b>2-misol.</b> $-5\frac{1}{9}ab^2$; $\ 3a^4$; $\ -a^2bc$; $\ abc$; $\ 3\frac{2}{5}$ birhadlaridan ko'phad tuzing.
<ol class="steps"><li>Yig'indini yozamiz: $-5\frac{1}{9}ab^2 + 3a^4 + (-a^2bc) + abc + 3\frac{2}{5}$.</li><li>Qavsni olib tashlaymiz: $+(-a^2bc) = -a^2bc$.</li></ol>
<p><b>Javob:</b> $-5\frac{1}{9}ab^2 + 3a^4 - a^2bc + abc + 3\frac{2}{5}$.</p></div>
<p>Ba'zan ko'phadni faqat <b>koeffitsiyentlari</b> bilan berishadi. Masalan, «$x$ ning darajalari kamayib borishi tartibida koeffitsiyentlari $1;\ -4;\ 7;\ 0;\ 0;\ 1$ bo'lgan ko'phad» — bu oltita koeffitsiyent $x^5, x^4, x^3, x^2, x^1, x^0$ ga mos keladi:</p>
<p>$$1 \cdot x^5 - 4x^4 + 7x^3 + 0 \cdot x^2 + 0 \cdot x + 1 = x^5 - 4x^4 + 7x^3 + 1.$$</p>
<p>Nol koeffitsiyentli hadlar yozilmaydi, $1$ koeffitsiyent ham yozilmaydi.</p>

<h3>O'xshash hadlar — harfiy qismi bir xil bo'lgan hadlar</h3>
<div class="box def"><b>Ta'rif.</b> Harfiy qismi bir xil (bir xil harflar <b>bir xil darajalarda</b>) bo'lgan, faqat koeffitsiyentlari bilan farq qiladigan hadlar <b>o'xshash hadlar</b> deyiladi. Barcha son (ozod) hadlar ham o'zaro o'xshash.</div>
<p>Hadlarni o'xshash yoki o'xshash emasligini tekshirish uchun har bir hadni <b>standart shaklga</b> keltirib, harfiy qismini solishtirish kerak:</p>
<table class="tbl">
<tr><th>Hadlar</th><th>O'xshashmi?</th><th>Sababi</th></tr>
<tr><td>$3a^2b$ va $-5a^2b$</td><td>ha</td><td>harfiy qismi $a^2b$ — bir xil</td></tr>
<tr><td>$3a^2b$ va $3ab^2$</td><td>yo'q</td><td>$a^2b \ne ab^2$: darajalar boshqa harflarda</td></tr>
<tr><td>$7xy$ va $-2yx$</td><td>ha</td><td>$yx = xy$ — ko'paytuvchilar tartibi muhim emas</td></tr>
<tr><td>$4x^2$ va $4x$</td><td>yo'q</td><td>$x^2$ va $x$ — darajalari har xil</td></tr>
<tr><td>$5$ va $-\frac{1}{2}$</td><td>ha</td><td>ikkalasi ham ozod had</td></tr>
<tr><td>$aba$ va $3a^2b$</td><td>ha</td><td>$aba = a^2b$ (standart shaklga keltirdik)</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Koeffitsiyentlar bir xil bo'lsa, hadlar o'xshash deb o'ylash. $3a^2b$ va $3ab^2$ — koeffitsiyentlari bir xil, lekin <b>o'xshash emas</b>! O'xshashlikni faqat <b>harfiy qism</b> hal qiladi, koeffitsiyent esa har qanday bo'lishi mumkin.</div>
<p>Buni «algebraik plitkalar» bilan tasavvur qilish qulay. Tomoni $x$ bo'lgan kvadrat plitka — $x^2$, o'lchamlari $x$ va $1$ bo'lgan tasma — $x$, tomoni $1$ bo'lgan kichik kvadrat — $1$. Bir xil shakldagi plitkalarni bir guruhga yig'ish mumkin, har xil shakldagilarni esa «bitta plitka» qilib bo'lmaydi.</p>
<figure class="fig"><svg viewBox="0 0 600 250" role="img" aria-label="Algebraik plitkalar: x kvadrat, x va birlik plitkalar guruhlarga yig'ilgan"><text x="20" y="28" fill="currentColor" font-size="17">(2x² + x + 3) + (x² + 2x + 1)</text><rect x="20" y="50" width="70" height="70" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="96" y="50" width="70" height="70" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="172" y="50" width="70" height="70" rx="4" fill="var(--blue2)" stroke="currentColor"/><text x="131" y="145" fill="currentColor" font-size="18" text-anchor="middle">3 ta x² → 3x²</text><rect x="275" y="50" width="20" height="70" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="301" y="50" width="20" height="70" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="327" y="50" width="20" height="70" rx="3" fill="var(--soft)" stroke="currentColor"/><text x="311" y="145" fill="currentColor" font-size="18" text-anchor="middle">3 ta x → 3x</text><rect x="395" y="60" width="20" height="20" rx="3" fill="var(--red)" stroke="currentColor"/><rect x="421" y="60" width="20" height="20" rx="3" fill="var(--red)" stroke="currentColor"/><rect x="395" y="88" width="20" height="20" rx="3" fill="var(--red)" stroke="currentColor"/><rect x="421" y="88" width="20" height="20" rx="3" fill="var(--red)" stroke="currentColor"/><text x="418" y="145" fill="currentColor" font-size="18" text-anchor="middle">4 ta 1 → 4</text><line x1="20" y1="170" x2="580" y2="170" stroke="var(--line)" stroke-width="2"/><text x="300" y="210" fill="currentColor" font-size="24" font-weight="700" text-anchor="middle">Natija: 3x² + 3x + 4</text><text x="300" y="238" fill="currentColor" font-size="15" text-anchor="middle">x² va x plitkalarini bitta plitka qilib bo'lmaydi — ular o'xshash emas</text></svg><figcaption>Bir xil shakldagi plitkalar — o'xshash hadlar. Ular sanab qo'shiladi.</figcaption></figure>

<h3>O'xshash hadlarni ixchamlash — koeffitsiyentlar qo'shiladi, harfiy qism o'zgarmaydi</h3>
<p>$a + b + 3a + b$ ifodaga qaraylik. Qo'shishning o'rin almashtirish xossasiga ko'ra hadlarni guruhlaymiz: $a + 3a + b + b = 4a + 2b$. Bunday soddalashtirish <b>o'xshash hadlarni ixchamlash</b> deyiladi. U ko'paytirishning <b>taqsimot xossasiga</b> asoslanadi:</p>
<p>$$3a + 4a = (3 + 4)a = 7a, \qquad 6x^2 - 9x^2 = (6 - 9)x^2 = -3x^2.$$</p>
<div class="box rule"><b>Qoida.</b> O'xshash hadlarni ixchamlash uchun:<br>1-qadam: o'xshash hadlarning koeffitsiyentlari qo'shiladi (ishoralari bilan!);<br>2-qadam: natija umumiy harfiy qismga ko'paytiriladi.<br>Harflar va ularning darajalari <b>o'zgarmaydi</b>.</div>
<div class="box ex"><b>3-misol.</b> Ixchamlang: $3a - 5b + 6b - 2a + 3b - 7b$.
<ol class="steps"><li>O'xshash hadlarni yonma-yon yozamiz: $3a - 2a - 5b + 6b + 3b - 7b$.</li><li>$a$ li hadlar: $3 - 2 = 1$, ya'ni $1a = a$.</li><li>$b$ li hadlar: $-5 + 6 + 3 - 7 = -3$, ya'ni $-3b$.</li></ol>
<p><b>Javob:</b> $a - 3b$.</p></div>
<div class="box ex"><b>4-misol.</b> Ixchamlang: $6p - 3q + 3 - 4p - 2q$.
<ol class="steps"><li>Guruhlaymiz: $(6p - 4p) + (-3q - 2q) + 3$.</li><li>$6 - 4 = 2$, $\ -3 - 2 = -5$.</li><li>Ozod had $3$ ning o'xshashi yo'q — o'zgarmay qoladi.</li></ol>
<p><b>Javob:</b> $2p - 5q + 3$.</p></div>
<div class="box ex"><b>5-misol.</b> Ixchamlang: $4{,}75x + 5{,}25x$.
<ol class="steps"><li>Koeffitsiyentlarni qo'shamiz: $4{,}75 + 5{,}25 = 10$.</li></ol>
<p><b>Javob:</b> $10x$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Qulay usul: o'xshash hadlarni bir xil chiziq bilan (masalan, $a$ larni bitta chiziq, $b$ larni ikkita chiziq bilan) tagiga chizib oling. Shunda hech bir had «yo'qolib» qolmaydi. Ixchamlangandan keyin hadlar sonini tekshiring: guruhlar soni qancha bo'lsa, javobdagi hadlar ham shuncha (nolga aylangan guruh bundan mustasno).</div>
<p>Agar o'xshash hadlar yig'indisi nolga teng bo'lsa, ular butunlay yo'qoladi: $7{,}5a - 6{,}8b - 7{,}5a - 6{,}8b = -13{,}6b$ — bu yerda $7{,}5a - 7{,}5a = 0$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'xshash bo'lmagan hadlarni qo'shib yuborish: $3x^2 + 2x = 5x^3$ — <b>noto'g'ri!</b> $3x^2$ va $2x$ o'xshash emas, shuning uchun $3x^2 + 2x$ ni soddalashtirib bo'lmaydi. Xuddi shunday $4p + 8q + 3x + 9$ ifodada birorta ham o'xshash hadlar jufti yo'q. Yana bir xato: $a + a = a^2$ deb yozish. To'g'risi: $a + a = 2a$, $\ a \cdot a = a^2$.</div>

<h3>Standart shakldagi ko'phad — hamma hadi standart va o'xshash hadlari yo'q</h3>
<div class="box def"><b>Ta'rif.</b> Agar ko'phadning har bir hadi standart shakldagi birhad bo'lsa va unda o'xshash hadlar bo'lmasa, bunday ko'phad <b>standart shakldagi ko'phad</b> deyiladi.</div>
<p>Ixtiyoriy ko'phadni standart shaklga keltirish mumkin. Buning uchun ikki ish qilinadi:</p>
<ol>
<li>har bir hadni standart shakldagi birhadga keltiramiz (sonlarni ko'paytiramiz, bir xil harflarni daraja ko'rinishida yozamiz);</li>
<li>o'xshash hadlarni ixchamlaymiz.</li>
</ol>
<div class="box ex"><b>6-misol.</b> Ko'phadni soddalashtiring: $3a \cdot 2ab + \frac{1}{4}a^3bc \cdot 2b - 4mn \cdot 2mn^3$.
<ol class="steps"><li>$3a \cdot 2ab = 6a^2b$.</li><li>$\frac{1}{4}a^3bc \cdot 2b = \frac{1}{2}a^3b^2c$.</li><li>$4mn \cdot 2mn^3 = 8m^2n^4$.</li><li>O'xshash hadlar yo'q.</li></ol>
<p><b>Javob:</b> $6a^2b + \frac{1}{2}a^3b^2c - 8m^2n^4$.</p></div>
<div class="box ex"><b>7-misol.</b> Standart shaklga keltiring: $2x \cdot 3xy - x^2 \cdot 4y + 5xy \cdot y$.
<ol class="steps"><li>Har bir hadni standart shaklga keltiramiz: $6x^2y - 4x^2y + 5xy^2$.</li><li>$6x^2y$ va $-4x^2y$ — o'xshash: $6 - 4 = 2$, ya'ni $2x^2y$.</li><li>$5xy^2$ ning o'xshashi yo'q.</li></ol>
<p><b>Javob:</b> $2x^2y + 5xy^2$.</p></div>
<p>Bir o'zgaruvchili ko'phadni odatda <b>darajalari kamayib boradigan tartibda</b> yozish qabul qilingan: avval eng katta darajali had, oxirida ozod had. Masalan, $3x - 5 + 2x^2$ ni $2x^2 + 3x - 5$ deb yozamiz. Bu tartib ko'phadlarni solishtirish va keyingi darslarda ularni bo'lishda juda qulay.</p>

<h3>Ko'phadning darajasi — eng katta darajali hadning darajasi</h3>
<p>Eslatma: birhadning darajasi — undagi barcha harflar daraja ko'rsatkichlarining yig'indisi. Masalan, $-5x^2y^3$ birhadning darajasi $2 + 3 = 5$, $\ 7x$ niki $1$, nolga teng bo'lmagan son (masalan, $8$) niki $0$.</p>
<div class="box def"><b>Ta'rif.</b> Standart shakldagi ko'phadning <b>darajasi</b> deb, uning hadlari darajalarining eng kattasiga aytiladi.</div>
<table class="tbl">
<tr><th>Ko'phad</th><th>Hadlarning darajalari</th><th>Ko'phadning darajasi</th></tr>
<tr><td>$4x^2 + 5x + 8$</td><td>$2;\ 1;\ 0$</td><td>$2$</td></tr>
<tr><td>$3x^4 - 2x + 1$</td><td>$4;\ 1;\ 0$</td><td>$4$</td></tr>
<tr><td>$2x^2y^3 - 5xy + 7$</td><td>$5;\ 2;\ 0$</td><td>$5$</td></tr>
<tr><td>$a^3b - ab^4$</td><td>$4;\ 5$</td><td>$5$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Darajani standart shaklga keltirmasdan aniqlash. Masalan, $x^3 + 2x - x^3 + 4$ ko'phadning darajasi $3$ emas! Ixchamlasak, $x^3 - x^3 = 0$, natija $2x + 4$ — darajasi $1$. Shuning uchun avval ixchamlang, keyin darajani aniqlang.</div>

<h3>Ko'phadning son qiymati — avval soddalashtir, keyin hisobla</h3>
<p>Ko'phaddagi harflar o'rniga sonlar qo'yilsa, son ifoda hosil bo'ladi; uning qiymati ko'phadning <b>son qiymati</b> deyiladi. Hisoblash tartibi odatdagidek: avval darajalar, keyin ko'paytirish, oxirida qo'shish va ayirish.</p>
<div class="box ex"><b>8-misol.</b> $2a^3 + 3ab + b^2$ ko'phadning qiymatini toping, bunda $a = 0{,}5$; $b = \frac{1}{3}$.
<ol class="steps"><li>$2 \cdot (0{,}5)^3 = 2 \cdot 0{,}125 = 0{,}25$.</li><li>$3 \cdot 0{,}5 \cdot \frac{1}{3} = 0{,}5$.</li><li>$\left(\frac{1}{3}\right)^2 = \frac{1}{9}$.</li><li>$0{,}25 + 0{,}5 + \frac{1}{9} = \frac{3}{4} + \frac{1}{9} = \frac{27 + 4}{36} = \frac{31}{36}$.</li></ol>
<p><b>Javob:</b> $\frac{31}{36}$.</p></div>
<p>Ko'pincha ko'phadni <b>avval soddalashtirib</b>, keyin son qo'ysak, hisob ancha qisqaradi. Kitobdagi masalaga qarang:</p>
<div class="box ex"><b>9-misol.</b> $6a^2 - 5ab + b^2 - (3a^2 - 5ab + b^2)$ ning qiymatini toping, bunda $a = -\frac{2}{3}$; $b = -3$.
<ol class="steps"><li>Qavs oldida «−» — qavs ichidagi har bir hadning ishorasi o'zgaradi: $6a^2 - 5ab + b^2 - 3a^2 + 5ab - b^2$.</li><li>Ixchamlaymiz: $6a^2 - 3a^2 = 3a^2$; $\ -5ab + 5ab = 0$; $\ b^2 - b^2 = 0$. Natija: $3a^2$.</li><li>Endi son qo'yamiz: $3 \cdot \left(-\frac{2}{3}\right)^2 = 3 \cdot \frac{4}{9} = \frac{4}{3}$.</li></ol>
<p><b>Javob:</b> $\frac{4}{3}$. E'tibor bering: $b$ ning qiymati umuman kerak bo'lmadi!</p></div>
<div class="box ex"><b>10-misol.</b> $-aba + abab - a^2bab^3$ ni soddalashtiring va $a = 1$, $b = 2$ da qiymatini toping.
<ol class="steps"><li>Har bir hadni standart shaklga keltiramiz: $aba = a^2b$, $\ abab = a^2b^2$, $\ a^2bab^3 = a^3b^4$.</li><li>Ko'phad: $-a^2b + a^2b^2 - a^3b^4$ (o'xshash hadlar yo'q).</li><li>$a = 1$, $b = 2$: $-2 + 4 - 16 = -14$.</li></ol>
<p><b>Javob:</b> $-14$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Manfiy sonni darajaga ko'targanda qavsni unutmang: $a = -3$ bo'lsa, $a^2 = (-3)^2 = 9$, $-a^2 = -9$, $a^3 = -27$. Juft daraja — musbat, toq daraja — manfiy natija.</div>

<h3>Taqsimot xossasi: qavslarni ochish va umumiy ko'paytuvchini chiqarish</h3>
<p>Ixchamlashning «siri» — ko'paytirishning taqsimot xossasi: ixtiyoriy $a$, $b$, $c$ sonlar uchun</p>
<p>$$(a + b) \cdot c = ac + bc.$$</p>
<ul>
<li>$(a + b) \cdot c$ ni $ac + bc$ bilan almashtirish — <b>qavslarni ochish</b>;</li>
<li>$ac + bc$ ni $(a + b) \cdot c$ bilan almashtirish — <b>umumiy ko'paytuvchini qavsdan tashqariga chiqarish</b>.</li>
</ul>
<p>O'xshash hadlarni ixchamlash aslida umumiy harfiy ko'paytuvchini qavsdan chiqarishdir: $4a + 2b$ ni yana $2(2a + b)$ deb yozish ham mumkin.</p>
<div class="box ex"><b>11-misol.</b> Qavslarni oching va o'xshash hadlarni ixchamlang: $(5x - 2y) - (3y - 5x)$.
<ol class="steps"><li>Ikkinchi qavs oldida «−»: $5x - 2y - 3y + 5x$.</li><li>$5x + 5x = 10x$; $\ -2y - 3y = -5y$.</li></ol>
<p><b>Javob:</b> $10x - 5y$.</p></div>
<div class="box ex"><b>12-misol.</b> Qulay usulda hisoblang: $639 \cdot 1\,001$.
<ol class="steps"><li>$1\,001 = 1\,000 + 1$.</li><li>$639 \cdot (1\,000 + 1) = 639\,000 + 639$.</li></ol>
<p><b>Javob:</b> $639\,639$.</p></div>
<div class="box ex"><b>13-misol.</b> Agar kamayuvchi 24 ga, ayriluvchi 36 ga kamaytirilsa, ayirma qanday o'zgaradi?
<ol class="steps"><li>Kamayuvchi $a$, ayriluvchi $b$, ayirma $a - b = c$ bo'lsin.</li><li>Yangi ayirma: $(a - 24) - (b - 36) = a - 24 - b + 36$.</li><li>Ixchamlaymiz: $a - b + 12 = c + 12$.</li></ol>
<p><b>Javob:</b> ayirma 12 ga ortadi.</p></div>

<h3>Hayotda ko'phadlar — perimetr, yuz, narx</h3>
<p>Ko'phad — bu «bir nechta qismdan yig'ilgan kattalik»ning formulasi. Shakl bir necha bo'lakdan iborat bo'lsa, uning yuzi bo'laklar yuzlarining yig'indisi — ko'phad bo'ladi.</p>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="Tomoni x bo'lgan kvadrat va o'lchamlari x va 5 bo'lgan to'g'ri to'rtburchakdan iborat shakl"><rect x="60" y="40" width="150" height="150" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="210" y="40" width="210" height="150" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="135" y="122" fill="currentColor" font-size="26" font-weight="700" text-anchor="middle">x²</text><text x="315" y="122" fill="currentColor" font-size="26" font-weight="700" text-anchor="middle">5x</text><text x="135" y="215" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="315" y="215" fill="currentColor" font-size="20" text-anchor="middle">5</text><text x="40" y="120" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="260" y="242" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">S = x² + 5x</text></svg><figcaption>Kvadrat va to'g'ri to'rtburchakdan yig'ilgan shaklning yuzi — ikkihad $x^2 + 5x$. Masalan, $x = 4$ da $S = 16 + 20 = 36$.</figcaption></figure>
<div class="box fact"><b>Hayotda.</b> Do'konda daftar $x$ so'm, ruchka $y$ so'm tursin. Ali 3 ta daftar va 2 ta ruchka, Vali 5 ta daftar va 1 ta ruchka oldi. Ikkalasi birga $3x + 2y + 5x + y = 8x + 3y$ so'm to'ladi. Narxlar o'zgarsa ham, formula o'zgarmaydi — faqat yangi sonlarni qo'yamiz. Masalan, $x = 4\,000$, $y = 2\,500$ bo'lsa: $32\,000 + 7\,500 = 39\,500$ so'm.</div>
<div class="box fact"><b>Tarixdan.</b> «Polinom» (ko'phad) so'zi yunoncha «poly» — «ko'p» va lotincha «nomen» — «nom», «had» so'zlaridan olingan. Harflarni noma'lum va ma'lum sonlar uchun muntazam ishlatishni XVI asrda fransuz matematigi <b>Fransua Viyet</b> boshlagan. $x^2$, $x^3$ kabi bugungi daraja yozuvi esa <b>Rene Dekartning</b> 1637-yilgi «Geometriya» asaridan keng tarqalgan. Undan oldin olimlar ko'phadlarni uzun so'zlar bilan yozishgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> $1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153$ — son o'z raqamlari kublarining yig'indisiga teng! Bundan ham ajoyibi: $16^3 + 50^3 + 33^3 = 165\,033$, $\ 166^3 + 500^3 + 333^3 = 166\,500\,333$. Qonuniyatni davom ettirsangiz, $1666^3 + 5000^3 + 3333^3 = 166\,650\,003\,333$ ham to'g'ri chiqadi.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Ko'phad</b> — birhadlarning algebraik yig'indisi; birhadlar uning <b>hadlari</b>. Hadning ishorasi o'ziga tegishli. Harfsiz had — <b>ozod had</b>.</li>
<li>Birhad, ikkihad, uchhad — 1, 2, 3 hadli ko'phadlar.</li>
<li><b>O'xshash hadlar</b> — harfiy qismi (harflar va ularning darajalari) bir xil hadlar. Koeffitsiyent o'xshashlikka ta'sir qilmaydi.</li>
<li><b>Ixchamlash:</b> koeffitsiyentlar qo'shiladi, harfiy qism o'zgarmaydi: $3a^2b - 5a^2b = -2a^2b$.</li>
<li><b>Standart shakldagi ko'phad</b>: hamma hadlari standart birhad va o'xshash hadlari yo'q. Odatda darajalari kamayib boradigan tartibda yoziladi.</li>
<li><b>Ko'phadning darajasi</b> — standart shakldagi hadlar darajalarining eng kattasi.</li>
<li>Son qiymatini topishda avval soddalashtirish hisobni qisqartiradi.</li>
<li>Taqsimot xossasi: $(a + b)c = ac + bc$ — qavsni ochish va qavsdan chiqarish.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$-3x^2 + 9x - 5$ ko'phadning hadlarini, koeffitsiyentlarini va ozod hadini ayting.`,
      steps: String.raw`<ol class="steps"><li>Hadlar ishorasi bilan ajratiladi: $-3x^2$, $\ 9x$, $\ -5$.</li><li>Koeffitsiyentlar: $x^2$ oldida $-3$, $x$ oldida $9$.</li><li>Harfsiz had — ozod had: $-5$.</li></ol><p>Bu uchhad (3 ta had).</p>`,
      a: String.raw`hadlar: $-3x^2$, $9x$, $-5$; ozod had $-5$`
    },
    {
      q: String.raw`$6a^4 - 8a^3 + 4a^2 - 5$ ko'phadni birhadlar yig'indisi ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>Har bir «−» ni «+ (manfiy had)» ga almashtiramiz.</li><li>$6a^4 + (-8a^3) + 4a^2 + (-5)$.</li></ol>`,
      a: String.raw`$6a^4 + (-8a^3) + 4a^2 + (-5)$`
    },
    {
      q: String.raw`Qaysi hadlar o'xshash: $4a^2b$; $\ -ab^2$; $\ 7ba^2$; $\ 4ab$; $\ \frac{1}{2}b^2a$?`,
      steps: String.raw`<ol class="steps"><li>Harfiy qismlarni standart ko'rinishda yozamiz: $a^2b$; $\ ab^2$; $\ a^2b$; $\ ab$; $\ ab^2$.</li><li>$4a^2b$ va $7ba^2$ — harfiy qismi $a^2b$.</li><li>$-ab^2$ va $\frac{1}{2}b^2a$ — harfiy qismi $ab^2$.</li><li>$4ab$ ning o'xshashi yo'q.</li></ol>`,
      a: String.raw`$4a^2b$ va $7ba^2$; $\ -ab^2$ va $\frac{1}{2}b^2a$`
    },
    {
      q: String.raw`O'xshash hadlarni ixchamlang: $3a - 5b + 6b - 2a + 3b - 7b$.`,
      steps: String.raw`<ol class="steps"><li>Guruhlaymiz: $(3a - 2a) + (-5b + 6b + 3b - 7b)$.</li><li>$3 - 2 = 1$; $\ -5 + 6 + 3 - 7 = -3$.</li></ol>`,
      a: String.raw`$a - 3b$`
    },
    {
      q: String.raw`O'xshash hadlarni ixchamlang: $2{,}1a - 1{,}7c + 2{,}7a - 2{,}2c$.`,
      steps: String.raw`<ol class="steps"><li>$a$ li hadlar: $2{,}1 + 2{,}7 = 4{,}8$.</li><li>$c$ li hadlar: $-1{,}7 - 2{,}2 = -3{,}9$.</li></ol>`,
      a: String.raw`$4{,}8a - 3{,}9c$`
    },
    {
      q: String.raw`Ko'phadni standart shaklga keltiring: $2x \cdot 3xy - x^2 \cdot 4y + 5xy \cdot y$.`,
      steps: String.raw`<ol class="steps"><li>Hadlarni standart shaklga keltiramiz: $6x^2y - 4x^2y + 5xy^2$.</li><li>$6x^2y - 4x^2y = 2x^2y$.</li></ol>`,
      a: String.raw`$2x^2y + 5xy^2$`
    },
    {
      q: String.raw`Ko'phadning darajasini toping: $4x^3y - 2x^2y^4 + 7$.`,
      steps: String.raw`<ol class="steps"><li>Ko'phad standart shaklda, o'xshash hadlar yo'q.</li><li>Hadlarning darajalari: $3 + 1 = 4$; $\ 2 + 4 = 6$; $\ 0$.</li><li>Eng kattasi $6$.</li></ol>`,
      a: String.raw`$6$`
    },
    {
      q: String.raw`Ko'phadning qiymatini toping: $2a^3 + 3ab + b^2$, bunda $a = 0{,}5$; $b = \frac{1}{3}$.`,
      steps: String.raw`<ol class="steps"><li>$2 \cdot 0{,}125 = 0{,}25$.</li><li>$3 \cdot 0{,}5 \cdot \frac{1}{3} = 0{,}5$.</li><li>$\left(\frac{1}{3}\right)^2 = \frac{1}{9}$.</li><li>$0{,}75 + \frac{1}{9} = \frac{27}{36} + \frac{4}{36} = \frac{31}{36}$.</li></ol>`,
      a: String.raw`$\frac{31}{36}$`
    },
    {
      q: String.raw`Avval soddalashtiring, keyin qiymatini toping: $-8a^2 - 2ax - x^2 - (-4a^2 - 2ax - x^2)$, bunda $a = -\frac{3}{4}$, $x = -2$.`,
      steps: String.raw`<ol class="steps"><li>Qavsni ochamiz: $-8a^2 - 2ax - x^2 + 4a^2 + 2ax + x^2$.</li><li>Ixchamlaymiz: $-8a^2 + 4a^2 = -4a^2$; qolganlari yo'qoladi.</li><li>$-4 \cdot \left(-\frac{3}{4}\right)^2 = -4 \cdot \frac{9}{16} = -\frac{9}{4}$.</li></ol><p>$x$ ning qiymati kerak bo'lmadi.</p>`,
      a: String.raw`$-\frac{9}{4} = -2{,}25$`
    },
    {
      q: String.raw`$x$ ning darajalari kamayib borishi tartibida koeffitsiyentlari $1;\ -4;\ 7;\ 0;\ 0;\ 1$ bo'lgan ko'phadni yozing.`,
      steps: String.raw`<ol class="steps"><li>6 ta koeffitsiyent — $x^5$ dan $x^0$ gacha.</li><li>$1 \cdot x^5 - 4x^4 + 7x^3 + 0 \cdot x^2 + 0 \cdot x + 1$.</li><li>Nol hadlarni tashlaymiz.</li></ol>`,
      a: String.raw`$x^5 - 4x^4 + 7x^3 + 1$`
    },
    {
      q: String.raw`Agar kamayuvchi 4 ga, ayriluvchi esa 16 ga kamaytirilsa, ayirma qanday o'zgaradi?`,
      steps: String.raw`<ol class="steps"><li>$a - b = c$ bo'lsin.</li><li>$(a - 4) - (b - 16) = a - 4 - b + 16 = a - b + 12$.</li><li>$= c + 12$.</li></ol>`,
      a: String.raw`12 ga ortadi`
    },
    {
      q: String.raw`Tomoni $x$ bo'lgan kvadratga o'lchamlari $x$ va $5$ bo'lgan to'g'ri to'rtburchak yopishtirildi. Shaklning yuzini ko'phad ko'rinishida yozing va $x = 4$ da hisoblang.`,
      steps: String.raw`<ol class="steps"><li>Kvadrat yuzi $x^2$, to'g'ri to'rtburchak yuzi $5x$.</li><li>$S = x^2 + 5x$ — ikkihad.</li><li>$x = 4$: $16 + 20 = 36$.</li></ol>`,
      a: String.raw`$S = x^2 + 5x$; $36$`
    }
  ],
  homework: [
    { q: String.raw`$7a^2 + 9b - 4b^3 + 8$ ko'phad nechta haddan iborat?`, a: ["4"] },
    { q: String.raw`$-3x^2 + 9x - 5$ ko'phadda $x$ oldidagi koeffitsiyentni yozing.`, a: ["9"] },
    { q: String.raw`$-3x^2 + 9x - 5$ ko'phadning ozod hadini yozing.`, a: ["-5"], hint: String.raw`Hadning ishorasi o'ziga tegishli.` },
    { q: String.raw`$5x^3 - x^2 + 2$ ko'phadda $x^2$ oldidagi koeffitsiyentni yozing.`, a: ["-1"], hint: String.raw`$-x^2 = (-1) \cdot x^2$.` },
    { q: String.raw`$3a^2b$ va $3ab^2$ o'xshash hadlarmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`Koeffitsiyentga emas, harfiy qismga qarang.` },
    { q: String.raw`$-7xy$ va $2yx$ o'xshash hadlarmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`O'xshash hadlarni ixchamlang: $7n - 5n$. Javobni masalan $3a$ ko'rinishida yozing.`, a: ["2n", "2*n"] },
    { q: String.raw`O'xshash hadlarni ixchamlang: $4a - 5a$. Javobni masalan $-3a$ ko'rinishida yozing.`, a: ["-a", "-1a", "-1*a"] },
    { q: String.raw`Ixchamlang: $5x - 3y - 2x + 7y$. Javobni avval $x$ li, keyin $y$ li had bilan yozing (masalan $2x-5y$).`, a: ["3x+4y", "3*x+4*y"] },
    { q: String.raw`Ixchamlang: $2{,}1a - 1{,}7c + 2{,}7a - 2{,}2c$, so'ng natijada $a$ oldidagi koeffitsiyentni yozing.`, a: ["4.8", "4,8"] },
    { q: String.raw`$3a^2b - 5ab^2 + 4a^2b - ab^2 + 2a^2b$ ni ixchamlang. Natijada $a^2b$ oldidagi koeffitsiyent nechaga teng?`, a: ["9"] },
    { q: String.raw`$3a^2b - 5ab^2 + 4a^2b - ab^2 + 2a^2b$ ni ixchamlang. Natijada $ab^2$ oldidagi koeffitsiyent nechaga teng?`, a: ["-6"] },
    { q: String.raw`Ko'phadni standart shaklga keltiring: $x^2 + 3x - 5 + 2x^2 - x + 1$. Javobni darajalari kamayib boradigan tartibda, daraja belgisi ^ bilan yozing (masalan $4x^2-x+7$ → 4x^2-x+7).`, a: ["3x^2+2x-4", "3*x^2+2*x-4"] },
    { q: String.raw`$3x - 5 + 2x^2$ ko'phadni darajalari kamayib boradigan tartibda yozing (daraja belgisi ^, masalan 4x^2-x+7).`, a: ["2x^2+3x-5", "2*x^2+3*x-5"] },
    { q: String.raw`Standart shaklga keltiring: $2x \cdot 3x - 4x^2 + x \cdot 5$. Javobni darajalari kamayib boradigan tartibda yozing (masalan 4x^2-x).`, a: ["2x^2+5x", "2*x^2+5*x"] },
    { q: String.raw`$3x^4 - 2x + 1$ ko'phadning darajasini toping.`, a: ["4"] },
    { q: String.raw`$2x^2y^3 - 5xy + 7$ ko'phadning darajasini toping.`, a: ["5"], hint: String.raw`Har bir hadda ko'rsatkichlarni qo'shing.` },
    { q: String.raw`$x^3 + 2x - x^3 + 4$ ko'phadning darajasini toping.`, a: ["1"], hint: String.raw`Avval o'xshash hadlarni ixchamlang.` },
    { q: String.raw`$k$ ning qanday qiymatida $kx^2 + 3x^2 - 5x^2$ ifoda nolga teng bo'ladi (ixtiyoriy $x$ da)?`, a: ["2"] },
    { q: String.raw`Ko'phadning qiymatini toping: $x^3 + 2x^2 + 5y + 1$, agar $x = 2$ va $y = 3$ bo'lsa.`, a: ["32"] },
    { q: String.raw`Ko'phadning qiymatini toping: $a^4 - b^4$, agar $a = 4$ va $b = 3$ bo'lsa.`, a: ["175"] },
    { q: String.raw`Soddalashtiring va qiymatini toping: $-aba + abab - a^2bab^3$, bunda $a = 1$, $b = 2$.`, a: ["-14"] },
    { q: String.raw`Soddalashtiring va qiymatini toping: $b^5a^4 \cdot 5 - b^6a^3 \cdot 2 - 2a^4b^7$, bunda $a = -1$, $b = -1$.`, a: ["-1"], hint: String.raw`$(-1)$ ning juft darajasi $1$, toq darajasi $-1$.` },
    { q: String.raw`Ko'phadning qiymatini toping: $12(2 - p) - 29p - 9(p + 1)$, bunda $p = \frac{1}{4}$. Javobni o'nli kasr (masalan 1,5) yoki noto'g'ri kasr (masalan 3/2) ko'rinishida yozing.`, a: ["2.5", "2,5", "5/2"], hint: String.raw`Avval qavslarni ochib ixchamlang: $15 - 50p$.` },
    { q: String.raw`Ko'phadning qiymatini toping: $8x - (3x + 1) \cdot 5x$, bunda $x = -2$.`, a: ["-66"] },
    { q: String.raw`Ko'phadning qiymatini toping: $(c + 2)c - (c + 3)c^2$, bunda $c = -3$.`, a: ["3"] },
    { q: String.raw`Qiymatini toping: $6a^2 - 5ab + b^2 - (3a^2 - 5ab + b^2)$, bunda $a = -\frac{2}{3}$; $b = -3$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 5/3).`, a: ["4/3"], hint: String.raw`Ixchamlagandan keyin faqat $3a^2$ qoladi.` },
    { q: String.raw`Soddalashtiring va qiymatini toping: $5(3x - 7) + 2(1 - x)$, bunda $x = \frac{1}{26}$. Javobni o'nli kasr (masalan -10,5) ko'rinishida yozing.`, a: ["-32.5", "-32,5", "-65/2"] },
    { q: String.raw`Qiymatini toping: $(2c + 5d) - (c + 4d)$, bunda $c = 0{,}4$; $d = 0{,}6$.`, a: ["1"] },
    { q: String.raw`Koeffitsiyentlari $6;\ 0;\ 7;\ 0;\ 4$ bo'lgan ko'phadni ($x$ ning darajalari kamayib borishi tartibida) tuzing va uning $x = -1$ dagi qiymatini toping.`, a: ["17"] },
    { q: String.raw`Qulay usulda hisoblang: $457 \cdot 1\,001$.`, a: ["457457", "457 457"], hint: String.raw`$1\,001 = 1\,000 + 1$.` },
    { q: String.raw`Qulay usulda hisoblang: $4{,}75x + 5{,}25x$, bunda $x = 3{,}7$.`, a: ["37"] },
    { q: String.raw`Agar kamayuvchi 4 ga, ayriluvchi 16 ga kamaytirilsa, ayirma necha birlikka ortadi?`, a: ["12"] },
    { q: String.raw`Agar kamayuvchi 24 ga orttirilsa va ayriluvchi 15 ga kamaytirilsa, ayirma necha birlikka ortadi?`, a: ["39"], hint: String.raw`$(a + 24) - (b - 15)$ ni ixchamlang.` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $3x + 2$ va $x - 1$. Perimetrini ko'phad ko'rinishida yozing va $x = 5$ da hisoblang.`, a: ["42"] },
    { q: String.raw`Daftar $x$ so'm, ruchka $y$ so'm. Ali 3 ta daftar va 2 ta ruchka, Vali 5 ta daftar va 1 ta ruchka oldi. Ikkalasi birga necha so'm to'ladi, agar $x = 4\,000$, $y = 2\,500$ bo'lsa?`, a: ["39500", "39 500"], hint: String.raw`Avval $8x + 3y$ ga ixchamlang.` },
    { q: String.raw`Uchburchakning tomonlari $x$, $\ 2x + 3$ va $3x - 1$ (sm). Perimetri 50 sm bo'lsa, $x$ ni toping.`, a: ["8"], hint: String.raw`Perimetr $6x + 2$.` },
    { q: String.raw`$n$ dan boshlab ketma-ket to'rtta natural sonning yig'indisini ko'phad ko'rinishida yozing va $n = 17$ da hisoblang.`, a: ["74"] },
    { q: String.raw`Shakl tomoni $x$ bo'lgan kvadrat va o'lchamlari $x$ va $5$ bo'lgan to'g'ri to'rtburchakdan iborat. $x = 4$ sm bo'lsa, shaklning yuzi necha sm²?`, a: ["36"] },
    { q: String.raw`Bog'da $x$ ta olma daraxti bor. Nok olmadan 5 ta ko'p, o'rik esa nokdan 2 marta ko'p. Jami daraxtlar sonini ko'phad ko'rinishida yozing va $x = 12$ da hisoblang.`, a: ["63"], hint: String.raw`$x + (x + 5) + 2(x + 5) = 4x + 15$.` },
    { q: String.raw`O'g'il $x$ yoshda, ota undan 3 marta katta. 5 yildan keyin ularning yoshlari yig'indisi qancha bo'ladi, agar $x = 9$ bo'lsa?`, a: ["46"] },
    { q: String.raw`Bir kitob $a$ so'm, jurnal kitobdan 3 000 so'm arzon. 2 ta kitob va 3 ta jurnal narxini ko'phad bilan yozing va $a = 15\,000$ da hisoblang (so'mda).`, a: ["66000", "66 000"], hint: String.raw`$2a + 3(a - 3\,000) = 5a - 9\,000$.` },
    { q: String.raw`(*) $1^3 + 5^3 + 3^3 = 153$, $\ 16^3 + 50^3 + 33^3 = 165\,033$, $\ 166^3 + 500^3 + 333^3 = 166\,500\,333$. Qonuniyat bo'yicha $1666^3 + 5000^3 + 3333^3$ nimaga teng? (Sonni bo'shliqsiz yozing.)`, a: ["166650003333"] },
    { q: String.raw`(*) $a$ ning qanday qiymatida $(a - 2)x^3 + 4x^2 - x$ ko'phadning darajasi 2 ga teng bo'ladi?`, a: ["2"] },
    { q: String.raw`(*) $3x^4 - 5x^3 + 2x^2 - x + 7$ ko'phad koeffitsiyentlarining (ozod had bilan birga) yig'indisini toping.`, a: ["6"], hint: String.raw`Koeffitsiyentlar yig'indisi — ko'phadning $x = 1$ dagi qiymati.` },
    { q: String.raw`(*) $a + b = 7$ ekani ma'lum. $3a + 5b - (a + 3b)$ ifodaning qiymatini toping.`, a: ["14"], hint: String.raw`Ixchamlab, $2$ ni qavsdan chiqaring.` }
  ],
  test: [
    { q: String.raw`$-2a^4b + ab^2 + \frac{1}{3}c$ ko'phad nechta haddan iborat?`, o: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$6$`], c: 1, e: String.raw`Hadlar: $-2a^4b$, $ab^2$, $\frac{1}{3}c$ — uchta. Bu uchhad.` },
    { q: String.raw`Qaysi juftlik o'xshash hadlar?`, o: [String.raw`$5x^2y$ va $5xy^2$`, String.raw`$3ab$ va $3a$`, String.raw`$4x^3$ va $4x^2$`, String.raw`$-6aba$ va $2a^2b$`], c: 3, e: String.raw`$-6aba = -6a^2b$ — harfiy qismi $a^2b$, xuddi $2a^2b$ niki kabi. Qolganlarida harfiy qismlar har xil.` },
    { q: String.raw`Ixchamlang: $7x - 3y - 4x + 5y$.`, o: [String.raw`$3x + 2y$`, String.raw`$11x + 2y$`, String.raw`$3x - 8y$`, String.raw`$5xy$`], c: 0, e: String.raw`$7x - 4x = 3x$, $\ -3y + 5y = 2y$.` },
    { q: String.raw`$5x^3y - 2x^2y^2 + xy^4 - 1$ ko'phadning darajasi nechaga teng?`, o: [String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$12$`], c: 2, e: String.raw`Hadlarning darajalari: $4$, $4$, $5$, $0$. Eng kattasi $5$.` },
    { q: String.raw`$2a \cdot 3b - ab + 4ba$ ning standart shakli:`, o: [String.raw`$5ab$`, String.raw`$9ab$`, String.raw`$7ab$`, String.raw`$10ab$`], c: 1, e: String.raw`$6ab - ab + 4ab = (6 - 1 + 4)ab = 9ab$.` },
    { q: String.raw`$x^2 - 3x + 2$ ko'phadning $x = -2$ dagi qiymati:`, o: [String.raw`$0$`, String.raw`$-8$`, String.raw`$4$`, String.raw`$12$`], c: 3, e: String.raw`$(-2)^2 - 3 \cdot (-2) + 2 = 4 + 6 + 2 = 12$.` },
    { q: String.raw`Soddalashtiring: $3x^2 - 5x + 2 - (x^2 - 5x - 4)$.`, o: [String.raw`$2x^2 - 2$`, String.raw`$2x^2 + 6$`, String.raw`$2x^2 - 10x + 6$`, String.raw`$4x^2 - 10x - 2$`], c: 1, e: String.raw`$3x^2 - 5x + 2 - x^2 + 5x + 4 = 2x^2 + 6$. Qavs oldidagi «−» barcha ishoralarni o'zgartiradi.` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $2x + 1$ va $x + 3$. Uning perimetri:`, o: [String.raw`$3x + 4$`, String.raw`$6x + 8$`, String.raw`$6x + 4$`, String.raw`$2x^2 + 7x + 3$`], c: 1, e: String.raw`$P = 2(2x + 1 + x + 3) = 2(3x + 4) = 6x + 8$. $2x^2 + 7x + 3$ — bu yuz, perimetr emas.` },
    { q: String.raw`Kamayuvchi 10 ga, ayriluvchi 7 ga orttirildi. Ayirma qanday o'zgaradi?`, o: [String.raw`17 ga ortadi`, String.raw`3 ga kamayadi`, String.raw`3 ga ortadi`, String.raw`o'zgarmaydi`], c: 2, e: String.raw`$(a + 10) - (b + 7) = a - b + 3$ — ayirma 3 ga ortadi.` },
    { q: String.raw`$5x^3y^k$ va $-2x^3y^4$ o'xshash hadlar. Ularning yig'indisini toping.`, o: [String.raw`$3x^6y^8$`, String.raw`$7x^3y^4$`, String.raw`$-10x^3y^4$`, String.raw`$3x^3y^4$`], c: 3, e: String.raw`O'xshash bo'lishi uchun $k = 4$. Yig'indi: $(5 - 2)x^3y^4 = 3x^3y^4$. Darajalar qo'shilmaydi!` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Ko'phadlar" (38–40-betlar) va "O'xshash hadlar va ularni ixchamlash" (41–43-betlar) mavzulari.`,
    String.raw`A. P. Kiselyov. "Elementar algebra" — birhad va ko'phadlar, o'xshash hadlarni ixchamlash bo'limlari.`,
    String.raw`Yu. N. Makarichev va boshq. "Algebra" darsligi (rus tilida) — "Ko'phadlar" bobi.`,
    String.raw`Encyclopaedia Britannica: "Polynomial" va "François Viète" maqolalari.`
  ]
};
