// 55-dars: Ko'phadlarni ko'paytirish
export default {
  n: 55,
  title: "Ko'phadlarni ko'paytirish",
  book: "A7, 46–49",
  goals: [
    "Bu darsdan keyin siz taqsimot qonuni yordamida birhadni ko'phadga ko'paytira olasiz va natijani standart shaklda yoza olasiz.",
    "Bu darsdan keyin siz qavslarni ochib, o'xshash hadlarni ixchamlab, $2(2x - 5) - 3(-2x + 1)$ kabi ifodalarni soddalashtira olasiz.",
    "Bu darsdan keyin siz ko'phadni ko'phadga «har bir hadni har bir hadga» qoidasi bilan ko'paytira olasiz va natijani yuzalar modeli orqali tushuntira olasiz.",
    "Bu darsdan keyin siz uch hadli ko'phadni ko'paytirishda «ustun» usulidan foydalana olasiz va ko'paytmadagi hadlar sonini oldindan ayta olasiz.",
    "Bu darsdan keyin siz ko'paytirish yordamida tenglamalarni yecha olasiz va yuzaga doir hayotiy masalalarni hal qila olasiz."
  ],
  theory: String.raw`
<h3>Ko'phadni ko'paytirish — taqsimot qonunining davomi</h3>
<p>Oldingi darslarda biz birhadlarni ko'paytirishni ($3a^2 \cdot 4a^3 = 12a^5$) va ko'phadlarni qo'shish-ayirishni o'rgandik. Endi navbat eng ko'p ishlatiladigan amalga — <b>ko'phadlarni ko'paytirishga</b> keldi. Bu amalsiz keyingi mavzular — qisqa ko'paytirish formulalari, ko'paytuvchilarga ajratish, kvadrat tenglamalar — umuman mumkin emas.</p>
<p>Yaxshi xabar: bu yerda hech qanday yangi «sehr» yo'q. Hammasi siz ancha oldindan bilgan bitta qonunga tayanadi — <b>ko'paytirishning qo'shishga nisbatan taqsimot qonuniga</b>:</p>
<p>$$a(b + c) = ab + ac.$$</p>
<p>Masalan, $7 \cdot 13$ ni og'zaki hisoblaganda biz beixtiyor shunday qilamiz: $7 \cdot 13 = 7 \cdot (10 + 3) = 70 + 21 = 91$. Xuddi shu fikr harflar bilan ham ishlaydi: $7 \cdot (x + 3) = 7x + 21$. Faqat endi $x$ ning qiymati noma'lum bo'lgani uchun $7x$ va $21$ ni bitta songa qo'shib bo'lmaydi — natija <b>ko'phad</b> bo'lib qoladi.</p>
<p>Dars rejasi:</p>
<ol>
<li>Birhadni ko'phadga ko'paytirish va ishoralar.</li>
<li>Qavslarni ochib, ifodalarni soddalashtirish va qiymatini topish.</li>
<li>Ko'phadni ko'phadga ko'paytirish: «har bir had — har bir hadga».</li>
<li>Yuzalar modeli: ko'paytirishni rasmda ko'rish.</li>
<li>Uch hadli ko'phadlar va «ustun» usuli.</li>
<li>Tenglamalar, og'zaki hisob fokuslari, hayotiy masalalar va ko'p uchraydigan xatolar.</li>
</ol>

<h3>Birhadni ko'phadga ko'paytirish — birhad har bir hadga «tashrif buyuradi»</h3>
<div class="box rule"><b>Qoida.</b> Ko'phadni birhadga ko'paytirish uchun ko'phadning <b>har bir hadini</b> shu birhadga ko'paytirish va hosil bo'lgan ko'paytmalarni qo'shish kerak:
$$a\,(b + c - d) = ab + ac - ad.$$</div>
<p>Natija yana ko'phad bo'ladi. Uning har bir hadini <b>standart shaklda</b> yozish kerak: avval son ko'paytuvchi (koeffitsiyent), keyin harflar alifbo tartibida, bir xil harflarning darajalari qo'shilgan holda. Eslatamiz: birhadlarni ko'paytirishda koeffitsiyentlar ko'paytiriladi, bir xil asosli darajalarning <b>ko'rsatkichlari qo'shiladi</b>: $a^4 \cdot a = a^5$, $b^2 \cdot b^3 = b^5$.</p>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Balandligi a, eni b, c va d bo'laklardan iborat to'g'ri to'rtburchak: yuzi ab + ac + ad"><rect x="80" y="50" width="160" height="130" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="240" y="50" width="120" height="130" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="360" y="50" width="140" height="130" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="160" y="122" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle">ab</text><text x="300" y="122" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle">ac</text><text x="430" y="122" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle">ad</text><text x="160" y="36" fill="currentColor" font-size="22" text-anchor="middle">b</text><text x="300" y="36" fill="currentColor" font-size="22" text-anchor="middle">c</text><text x="430" y="36" fill="currentColor" font-size="22" text-anchor="middle">d</text><text x="56" y="122" fill="currentColor" font-size="22" text-anchor="middle">a</text><text x="290" y="225" fill="currentColor" font-size="22" text-anchor="middle">a(b + c + d) = ab + ac + ad</text></svg><figcaption>Balandligi $a$, eni $b + c + d$ bo'lgan to'g'ri to'rtburchakning yuzi uchta bo'lak yuzalarining yig'indisiga teng.</figcaption></figure>
<p>Rasm qoidaning ma'nosini juda aniq ko'rsatadi: katta to'g'ri to'rtburchakni bir martada hisoblasak — $a(b + c + d)$, bo'laklarga ajratib hisoblasak — $ab + ac + ad$. Yuz o'zgarmaydi, demak ikki ifoda teng.</p>
<div class="box ex"><b>1-misol.</b> $3x\,(2x^2 - 5x + 4)$ ko'paytmani ko'phad shaklida yozing.
<ol class="steps">
<li>Birhad $3x$ ni har bir hadga ko'paytiramiz: $3x \cdot 2x^2 + 3x \cdot (-5x) + 3x \cdot 4$.</li>
<li>Har bir ko'paytmani standart shaklga keltiramiz: $6x^3$, $-15x^2$, $12x$.</li>
<li>Yig'amiz: $6x^3 - 15x^2 + 12x$.</li>
</ol>
<p><b>Javob:</b> $6x^3 - 15x^2 + 12x$.</p></div>
<div class="box ex"><b>2-misol.</b> $(-2a^4)\cdot(14ab + 2{,}5b)$ ni soddalashtiring.
<ol class="steps">
<li>$(-2a^4) \cdot 14ab = -28a^5b$: koeffitsiyentlar $(-2) \cdot 14 = -28$, $a^4 \cdot a = a^5$.</li>
<li>$(-2a^4) \cdot 2{,}5b = -5a^4b$: $(-2) \cdot 2{,}5 = -5$.</li>
<li>Natijani yozamiz.</li>
</ol>
<p><b>Javob:</b> $-28a^5b - 5a^4b$.</p></div>
<div class="box ex"><b>3-misol.</b> $ab^2\,(ab - bc + 2a)$ ni ko'phad shaklida yozing.
<ol class="steps">
<li>$ab^2 \cdot ab = a^2b^3$.</li>
<li>$ab^2 \cdot (-bc) = -ab^3c$.</li>
<li>$ab^2 \cdot 2a = 2a^2b^2$.</li>
</ol>
<p><b>Javob:</b> $a^2b^3 - ab^3c + 2a^2b^2$.</p></div>
<h3>Ishoralar — eng ko'p xato qilinadigan joy</h3>
<p>Ko'paytirishda ishoralar qoidasi butun sonlardagidek: bir xil ishoralilar ko'paytmasi musbat, har xil ishoralilar ko'paytmasi manfiy. Qavs oldida <b>manfiy</b> birhad turgan bo'lsa, qavs ichidagi <b>har bir</b> hadning ishorasi teskarisiga o'zgaradi.</p>
<table class="tbl">
<tr><th>Ifoda</th><th>Qavs ochilgandan keyin</th><th>Izoh</th></tr>
<tr><td>$-2(6 - a)$</td><td>$-12 + 2a$</td><td>$(-2)\cdot(-a) = +2a$</td></tr>
<tr><td>$(-2x + 5y)\cdot(-4)$</td><td>$8x - 20y$</td><td>ikkala had ishorasi almashdi</td></tr>
<tr><td>$-4x(5x - 7y)$</td><td>$-20x^2 + 28xy$</td><td>$(-4x)\cdot(-7y) = +28xy$</td></tr>
<tr><td>$-0{,}3(-0{,}9 - c)$</td><td>$0{,}27 + 0{,}3c$</td><td>ikki manfiyning ko'paytmasi musbat</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $-3(-2x + 1) = 6x + 3$ deb yozish. To'g'risi: $-3 \cdot 1 = -3$, demak $-3(-2x + 1) = 6x - 3$. Minus ishorali birhad faqat birinchi hadga emas, <b>barcha</b> hadlarga ko'paytiriladi.</div>
<p>Kitobdagi murakkabroq misol: kasr koeffitsiyentlar bilan ham qoida o'zgarmaydi.</p>
<div class="box ex"><b>4-misol.</b> $\left(-mn^3 - 2mnp + \frac{2}{3}qr\right) \cdot 1\frac{1}{2}mp^2$ ni soddalashtiring.
<ol class="steps">
<li>$1\frac{1}{2} = \frac{3}{2}$ deb olamiz.</li>
<li>$(-mn^3)\cdot \frac{3}{2}mp^2 = -\frac{3}{2}m^2n^3p^2 = -1\frac{1}{2}m^2n^3p^2$.</li>
<li>$(-2mnp) \cdot \frac{3}{2}mp^2 = -3m^2np^3$.</li>
<li>$\frac{2}{3}qr \cdot \frac{3}{2}mp^2 = mp^2qr$, chunki $\frac{2}{3} \cdot \frac{3}{2} = 1$.</li>
</ol>
<p><b>Javob:</b> $-1\frac{1}{2}m^2n^3p^2 - 3m^2np^3 + mp^2qr$.</p></div>

<h3>Qavslarni ochib soddalashtirish — avval ochamiz, keyin ixchamlaymiz</h3>
<p>Ko'pincha ifodada bir nechta «birhad $\times$ ko'phad» ko'paytmasi bo'ladi. Ish tartibi doim bir xil:</p>
<ol>
<li>Har bir qavsni alohida ochamiz (ishoralarga e'tibor!).</li>
<li>O'xshash hadlarni guruhlaymiz.</li>
<li>Ixchamlaymiz va javobni standart shaklda, darajalari kamayib boradigan tartibda yozamiz.</li>
</ol>
<div class="box ex"><b>5-misol.</b> $2(2x - 5) - 3(-2x + 1)$ ni soddalashtiring.
<ol class="steps">
<li>Birinchi qavs: $2(2x - 5) = 4x - 10$.</li>
<li>Ikkinchi qavs: $-3(-2x + 1) = 6x - 3$.</li>
<li>Yig'amiz: $4x - 10 + 6x - 3 = 10x - 13$.</li>
</ol>
<p><b>Javob:</b> $10x - 13$.</p></div>
<div class="box ex"><b>6-misol.</b> $5a(a + 1) + 2a(3a - 1) - 4a(2a - 5)$ ni soddalashtiring.
<ol class="steps">
<li>$5a(a + 1) = 5a^2 + 5a$.</li>
<li>$2a(3a - 1) = 6a^2 - 2a$.</li>
<li>$-4a(2a - 5) = -8a^2 + 20a$.</li>
<li>$a^2$ li hadlar: $5 + 6 - 8 = 3$, ya'ni $3a^2$; $a$ li hadlar: $5 - 2 + 20 = 23$, ya'ni $23a$.</li>
</ol>
<p><b>Javob:</b> $3a^2 + 23a$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ifodaning qiymatini topishdan oldin uni <b>soddalashtirish</b> foydali: hisob kamayadi va xato qilish ehtimoli kamayadi. Masalan, $5a^2(4a - 3) - 7a^2(2a + 1) = 20a^3 - 15a^2 - 14a^3 - 7a^2 = 6a^3 - 22a^2$. $a = 2$ da: $6 \cdot 8 - 22 \cdot 4 = 48 - 88 = -40$. Tekshiruv (soddalashtirmasdan): $5 \cdot 4 \cdot 5 - 7 \cdot 4 \cdot 5 = 100 - 140 = -40$.</div>

<h3>Ko'phadni ko'phadga ko'paytirish — har bir had har bir hadga</h3>
<p>Endi ikkala ko'paytuvchi ham ko'phad bo'lsin, masalan $(a + b)(c + d)$. Birinchi qavsni vaqtincha bitta «blok» deb qaraymiz va taqsimot qonunini ikki marta qo'llaymiz:</p>
<p>$$(a + b)(c + d) = (a + b)\,c + (a + b)\,d = ac + bc + ad + bd.$$</p>
<p>Ko'rinib turibdiki, birinchi ko'phadning <b>har bir hadi</b> ikkinchi ko'phadning <b>har bir hadiga</b> ko'paytirildi: $a$ — $c$ ga va $d$ ga, $b$ — $c$ ga va $d$ ga. Jami $2 \cdot 2 = 4$ ta ko'paytma.</p>
<div class="box rule"><b>Qoida.</b> Ko'phadni ko'phadga ko'paytirish algoritmi:
<ol>
<li>bir ko'phadning har bir hadini ikkinchi ko'phadning har bir hadiga ko'paytiring;</li>
<li>olingan ko'paytmalarni qo'shing;</li>
<li>hosil bo'lgan ko'phadni standart shaklga keltiring (o'xshash hadlarni ixchamlang).</li>
</ol>
$$(a + b)(c + d) = ac + ad + bc + bd.$$</div>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="(a + b)(c + d) ifodasida har bir hadni har bir hadga bog'lovchi to'rtta yoy"><text x="110" y="150" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">(a</text><text x="160" y="150" fill="currentColor" font-size="40" text-anchor="middle">+</text><text x="210" y="150" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">b)</text><text x="320" y="150" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">(c</text><text x="370" y="150" fill="currentColor" font-size="40" text-anchor="middle">+</text><text x="420" y="150" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">d)</text><path d="M120,110 C160,30 290,30 325,110" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M120,110 C180,0 390,0 425,110" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M205,165 C240,200 300,200 325,165" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M205,165 C260,215 400,215 425,165" fill="none" stroke="var(--red)" stroke-width="3"/><text x="500" y="70" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="middle">ac, ad</text><text x="500" y="190" fill="var(--red)" font-size="22" font-weight="800" text-anchor="middle">bc, bd</text></svg><figcaption>Ko'k yoylar: $a$ ikkinchi qavsdagi har bir hadga ko'paytiriladi. Qizil yoylar: $b$ ham har bir hadga. Jami 4 ta ko'paytma.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> $(x + 2)(x + 3)$ ni ko'phad shaklida yozing.
<ol class="steps">
<li>$x \cdot x = x^2$, $\;x \cdot 3 = 3x$.</li>
<li>$2 \cdot x = 2x$, $\;2 \cdot 3 = 6$.</li>
<li>Qo'shamiz: $x^2 + 3x + 2x + 6$.</li>
<li>O'xshash hadlar: $3x + 2x = 5x$.</li>
</ol>
<p><b>Javob:</b> $x^2 + 5x + 6$.</p></div>
<div class="box ex"><b>8-misol.</b> $(2a + 9)(3a - 7)$ ni soddalashtiring.
<ol class="steps">
<li>$2a \cdot 3a = 6a^2$, $\;2a \cdot (-7) = -14a$.</li>
<li>$9 \cdot 3a = 27a$, $\;9 \cdot (-7) = -63$.</li>
<li>$6a^2 - 14a + 27a - 63 = 6a^2 + 13a - 63$.</li>
</ol>
<p><b>Javob:</b> $6a^2 + 13a - 63$.</p></div>
<div class="box ex"><b>9-misol.</b> $(-c - 5)(-2c + 1)$ ni soddalashtiring.
<ol class="steps">
<li>$(-c)\cdot(-2c) = 2c^2$, $\;(-c)\cdot 1 = -c$.</li>
<li>$(-5)\cdot(-2c) = 10c$, $\;(-5) \cdot 1 = -5$.</li>
<li>$2c^2 - c + 10c - 5 = 2c^2 + 9c - 5$.</li>
</ol>
<p><b>Javob:</b> $2c^2 + 9c - 5$.</p></div>
<p>Ba'zan ko'paytmada o'xshash hadlar bo'lmaydi, masalan $(a + 2)(b - 3) = ab - 3a + 2b - 6$ — to'rtala had har xil, ixchamlaydigan narsa yo'q.</p>

<h3>Yuzalar modeli — ko'paytirishni rasmda ko'ramiz</h3>
<p>$(x + 2)(x + 3)$ ni tomonlari $x + 3$ va $x + 2$ bo'lgan to'g'ri to'rtburchakning yuzi deb tasavvur qilaylik. Uni bo'laklarga ajratamiz: bitta katta kvadrat $x \times x$, tomonlari $x$ va $1$ bo'lgan «tasmalar» va $1 \times 1$ li kichik kvadratchalar.</p>
<figure class="fig"><svg viewBox="0 0 460 330" role="img" aria-label="(x + 2)(x + 3) yuzalar modeli: bitta x kvadrat, beshta x tasma va oltita birlik kvadrat"><rect x="80" y="40" width="160" height="160" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="160" y="128" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">x²</text><rect x="240" y="40" width="40" height="160" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="280" y="40" width="40" height="160" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="320" y="40" width="40" height="160" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="260" y="128" fill="currentColor" font-size="18" text-anchor="middle">x</text><text x="300" y="128" fill="currentColor" font-size="18" text-anchor="middle">x</text><text x="340" y="128" fill="currentColor" font-size="18" text-anchor="middle">x</text><rect x="80" y="200" width="160" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="80" y="240" width="160" height="40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="160" y="226" fill="currentColor" font-size="18" text-anchor="middle">x</text><text x="160" y="266" fill="currentColor" font-size="18" text-anchor="middle">x</text><rect x="240" y="200" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="280" y="200" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="320" y="200" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="240" y="240" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="280" y="240" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="320" y="240" width="40" height="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="160" y="28" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="260" y="28" fill="currentColor" font-size="20" text-anchor="middle">1</text><text x="300" y="28" fill="currentColor" font-size="20" text-anchor="middle">1</text><text x="340" y="28" fill="currentColor" font-size="20" text-anchor="middle">1</text><text x="62" y="128" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="62" y="226" fill="currentColor" font-size="20" text-anchor="middle">1</text><text x="62" y="266" fill="currentColor" font-size="20" text-anchor="middle">1</text><text x="220" y="315" fill="currentColor" font-size="20" text-anchor="middle">x² + 3x + 2x + 6 = x² + 5x + 6</text></svg><figcaption>Bitta $x^2$, uchta vertikal va ikkita gorizontal tasma ($5x$) hamda oltita birlik kvadrat ($6$): $(x + 2)(x + 3) = x^2 + 5x + 6$.</figcaption></figure>
<p>Model bir nechta muhim narsani ko'rsatadi:</p>
<ul>
<li>Bo'laklar soni $2 \cdot 2 = 4$ guruh — har bir guruh bitta ko'paytmaga mos ($x \cdot x$, $x \cdot 3$, $2 \cdot x$, $2 \cdot 3$).</li>
<li>Tasmalar bir xil ($x \times 1$) — shuning uchun $3x$ va $2x$ o'xshash hadlar va ularni qo'shish mumkin.</li>
<li>$x^2$ ni hech qachon $x$ bilan qo'shib bo'lmaydi: kvadrat va tasma — har xil shakllar.</li>
</ul>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon matematiklari algebrani aynan shunday — kesmalar va to'g'ri to'rtburchaklar tilida yozishgan. Evklidning «Negizlar» asarining II kitobidagi birinchi jumla mazmunan shuni aytadi: agar ikki kesmadan biri bir necha bo'lakka bo'linsa, ular hosil qilgan to'g'ri to'rtburchak har bir bo'lak va ikkinchi kesma hosil qilgan to'g'ri to'rtburchaklar yig'indisiga teng. Bu — bugungi $a(b + c + d) = ab + ac + ad$ ning o'zi. Harfli yozuv esa ancha keyin, XVI–XVII asrlarda (Viet, Dekart) paydo bo'lgan.</div>

<h3>Uch hadli ko'phadlar va «ustun» usuli</h3>
<p>Qoida har qanday ko'phadlar uchun bir xil. Agar birinchi ko'phadda $p$ ta, ikkinchisida $q$ ta had bo'lsa, ixchamlashdan oldin <b>$p \cdot q$ ta</b> ko'paytma hosil bo'ladi. Masalan, $(a + b + c)(x + y)$ da $3 \cdot 2 = 6$ ta had: $ax + ay + bx + by + cx + cy$.</p>
<div class="box ex"><b>10-misol.</b> $(x^2 - 3x + 2)(x + 4)$ ni ko'paytiring.
<ol class="steps">
<li>$x^2 \cdot x = x^3$, $\;x^2 \cdot 4 = 4x^2$.</li>
<li>$(-3x)\cdot x = -3x^2$, $\;(-3x)\cdot 4 = -12x$.</li>
<li>$2 \cdot x = 2x$, $\;2 \cdot 4 = 8$.</li>
<li>Ixchamlaymiz: $x^3 + (4 - 3)x^2 + (-12 + 2)x + 8$.</li>
</ol>
<p><b>Javob:</b> $x^3 + x^2 - 10x + 8$.</p></div>
<p>Bir o'zgaruvchili ko'phadlarni sonlar kabi <b>ustun</b> shaklida ko'paytirish qulay: o'xshash hadlar avtomatik ravishda bir ustunga tushadi.</p>
<table class="tbl">
<tr><th></th><th>$x^3$</th><th>$x^2$</th><th>$x$</th><th>$1$</th></tr>
<tr><td>1-ko'paytuvchi</td><td></td><td>$x^2$</td><td>$-3x$</td><td>$+2$</td></tr>
<tr><td>2-ko'paytuvchi</td><td></td><td></td><td>$x$</td><td>$+4$</td></tr>
<tr><td>$\cdot 4$</td><td></td><td>$4x^2$</td><td>$-12x$</td><td>$+8$</td></tr>
<tr><td>$\cdot x$</td><td>$x^3$</td><td>$-3x^2$</td><td>$+2x$</td><td></td></tr>
<tr><td><b>Yig'indi</b></td><td>$x^3$</td><td>$+x^2$</td><td>$-10x$</td><td>$+8$</td></tr>
</table>
<p>Avval yuqori ko'phadni $4$ ga ko'paytirdik, keyin $x$ ga ko'paytirib, natijani bir ustunga chapga surib yozdik — xuddi $123 \cdot 45$ ni ustunda hisoblagandek. Keyin ustunlar bo'yicha qo'shdik.</p>
<div class="box ex"><b>11-misol.</b> $(x + 1)(x + 2)(x + 3)$ ni ko'phad shaklida yozing.
<ol class="steps">
<li>Avval ikkitasini ko'paytiramiz: $(x + 1)(x + 2) = x^2 + 3x + 2$.</li>
<li>Natijani uchinchisiga: $(x^2 + 3x + 2)(x + 3) = x^3 + 3x^2 + 3x^2 + 9x + 2x + 6$.</li>
<li>Ixchamlaymiz: $x^3 + 6x^2 + 11x + 6$.</li>
<li>Tekshiruv $x = 1$ da: $2 \cdot 3 \cdot 4 = 24$ va $1 + 6 + 11 + 6 = 24$.</li>
</ol>
<p><b>Javob:</b> $x^3 + 6x^2 + 11x + 6$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Natijani tekshirishning tez usuli — o'zgaruvchi o'rniga biror son (masalan $1$ yoki $2$) qo'yib, ko'paytma va javobning qiymatlarini solishtirish. Ular teng chiqmasa — xato bor. (Ko'phadda $x = 1$ desak, barcha koeffitsiyentlar yig'indisi chiqadi.)</div>

<h3>Ikki muhim ko'paytma va og'zaki hisob</h3>
<p>Ba'zi ko'paytmalar shunchalik ko'p uchraydiki, ularni keyingi darslarda alohida formulalar sifatida o'rganamiz. Hozircha ularni oddiy ko'paytirish bilan keltirib chiqaramiz:</p>
<p>$$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2,$$</p>
<p>$$(a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2.$$</p>
<p>Ikkinchisida o'rtadagi hadlar bir-birini yo'qotadi! Bu og'zaki hisobda juda qo'l keladi:</p>
<ul>
<li>$21 \cdot 19 = (20 + 1)(20 - 1) = 400 - 1 = 399$;</li>
<li>$102 \cdot 98 = (100 + 2)(100 - 2) = 10\,000 - 4 = 9\,996$;</li>
<li>$23 \cdot 27 = (25 - 2)(25 + 2) = 625 - 4 = 621$.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $(x + 3)^2 = x^2 + 9$ deb yozish. Darajani qavs ichidagi har bir hadga «tarqatib» bo'lmaydi! $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 6x + 9$. Tekshiruv: $x = 1$ da $(1 + 3)^2 = 16$, $1 + 6 + 9 = 16$, lekin $1 + 9 = 10$.</div>

<h3>Ko'paytirish yordamida tenglama yechamiz</h3>
<p>Ko'p tenglamalarda qavslarni ochgandan keyin $x^2$ li hadlar bir-birini yo'qotadi va oddiy chiziqli tenglama qoladi.</p>
<div class="box ex"><b>12-misol.</b> $(x + 3)(x + 2) - x(x + 4) = 18$ tenglamani yeching.
<ol class="steps">
<li>$(x + 3)(x + 2) = x^2 + 5x + 6$.</li>
<li>$x(x + 4) = x^2 + 4x$.</li>
<li>Ayiramiz: $x^2 + 5x + 6 - x^2 - 4x = x + 6$.</li>
<li>$x + 6 = 18$, demak $x = 12$.</li>
<li>Tekshiruv: $15 \cdot 14 - 12 \cdot 16 = 210 - 192 = 18$.</li>
</ol>
<p><b>Javob:</b> $x = 12$.</p></div>
<div class="box ex"><b>13-misol.</b> $(x - 4)(x + 1) = (x + 2)(x - 3)$ tenglamani yeching.
<ol class="steps">
<li>Chap tomon: $x^2 + x - 4x - 4 = x^2 - 3x - 4$.</li>
<li>O'ng tomon: $x^2 - 3x + 2x - 6 = x^2 - x - 6$.</li>
<li>$x^2$ ni ikkala tomondan tashlaymiz: $-3x - 4 = -x - 6$.</li>
<li>$-2x = -2$, $x = 1$.</li>
</ol>
<p><b>Javob:</b> $x = 1$.</p></div>

<h3>Hayotda: yuzalar, ramkalar va yo'lkalar</h3>
<p>Ko'phadlarni ko'paytirish uy, bog' yoki xona o'lchamlari o'zgarganda yuzaning qanday o'zgarishini oldindan hisoblashga imkon beradi.</p>
<div class="box ex"><b>14-misol.</b> Tomonlari $5$ va $3x + 2$ bo'lgan to'g'ri to'rtburchakdan tomonlari $3$ va $2x - 1$ bo'lgan to'g'ri to'rtburchak kesib olindi. Qolgan shaklning yuzini toping.
<ol class="steps">
<li>Katta to'rtburchak yuzi: $5(3x + 2) = 15x + 10$.</li>
<li>Kesilgan qism yuzi: $3(2x - 1) = 6x - 3$.</li>
<li>Qolgan qism: $15x + 10 - (6x - 3) = 15x + 10 - 6x + 3 = 9x + 13$.</li>
</ol>
<p><b>Javob:</b> $9x + 13$.</p></div>
<div class="box ex"><b>15-misol.</b> To'g'ri to'rtburchak shaklidagi bog'ning o'lchamlari $x$ m va $(x + 10)$ m. Uning atrofida (tashqarisida) kengligi $2$ m bo'lgan yo'lka qilindi. Yo'lkaning yuzini toping.
<ol class="steps">
<li>Yo'lka bilan birga o'lchamlar: $(x + 4)$ va $(x + 14)$ m.</li>
<li>Katta yuz: $(x + 4)(x + 14) = x^2 + 18x + 56$.</li>
<li>Yo'lka yuzi: $x^2 + 18x + 56 - x(x + 10) = 8x + 56$.</li>
<li>Masalan, $x = 20$ bo'lsa: $8 \cdot 20 + 56 = 216$ m².</li>
</ol>
<p><b>Javob:</b> $(8x + 56)$ m²; $x = 20$ da $216$ m².</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Kvadratning bir tomonini $3$ ga uzaytirib, ikkinchisini $3$ ga qisqartirsak, yuzi har doim aynan $9$ ga kamayadi: $(x + 3)(x - 3) = x^2 - 9$. Kvadrat qanday katta bo'lmasin — $10$ sm ham, $1$ km ham — farq o'zgarmaydi! Shuning uchun perimetri bir xil to'rtburchaklar orasida kvadratning yuzi eng katta.</div>

<h3>Ko'p uchraydigan xatolar va ularni tekshirish</h3>
<table class="tbl">
<tr><th>Xato</th><th>To'g'risi</th></tr>
<tr><td>$(a + b)(c + d) = ac + bd$</td><td>$ac + ad + bc + bd$ — 4 ta had</td></tr>
<tr><td>$-3(x - 2) = -3x - 6$</td><td>$-3x + 6$</td></tr>
<tr><td>$x^2 \cdot x^3 = x^6$</td><td>$x^5$ — ko'rsatkichlar qo'shiladi</td></tr>
<tr><td>$(x + 3)^2 = x^2 + 9$</td><td>$x^2 + 6x + 9$</td></tr>
<tr><td>$x^2 + 5x = 6x^3$</td><td>$x^2$ va $5x$ o'xshash emas — qo'shilmaydi</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Ikki tekshiruv usuli: 1) hadlar sonini sanang — ixchamlashdan oldin $p \cdot q$ ta bo'lishi kerak; 2) o'zgaruvchiga son qo'yib, ikkala ifodaning qiymatini solishtiring.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Birhad $\times$ ko'phad:</b> birhad ko'phadning har bir hadiga ko'paytiriladi: $a(b + c - d) = ab + ac - ad$.</li>
<li>Qavs oldidagi minus — qavs ichidagi <b>barcha</b> hadlarning ishorasini o'zgartiradi.</li>
<li><b>Ko'phad $\times$ ko'phad:</b> har bir had har bir hadga: $(a + b)(c + d) = ac + ad + bc + bd$; keyin o'xshash hadlar ixchamlanadi.</li>
<li>$p$ hadli va $q$ hadli ko'phadlar ko'paytmasida ixchamlashdan oldin $p \cdot q$ ta had bo'ladi.</li>
<li>Yuzalar modeli: ko'paytma — to'g'ri to'rtburchak yuzi, hadlar — uning bo'laklari.</li>
<li>Bir o'zgaruvchili ko'phadlarni ustun shaklida ko'paytirish qulay.</li>
<li>$(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)(a + b) = a^2 - b^2$.</li>
<li>Natijani son qo'yib tekshiring.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Ko'paytmani ko'phad shaklida yozing: $6a(-3b + 4c)$.`,
      steps: String.raw`<ol class="steps"><li>$6a \cdot (-3b) = -18ab$.</li><li>$6a \cdot 4c = 24ac$.</li></ol><p>Natija: $-18ab + 24ac$.</p>`,
      a: String.raw`$-18ab + 24ac$` },
    { q: String.raw`Ko'paytmani ko'phad shaklida yozing: $(x^7 - x^6 + x^4)\cdot x^3$.`,
      steps: String.raw`<ol class="steps"><li>Har bir hadni $x^3$ ga ko'paytiramiz, ko'rsatkichlar qo'shiladi.</li><li>$x^7 \cdot x^3 = x^{10}$, $\;-x^6 \cdot x^3 = -x^9$, $\;x^4 \cdot x^3 = x^7$.</li></ol>`,
      a: String.raw`$x^{10} - x^9 + x^7$` },
    { q: String.raw`Soddalashtiring: $-2ab^3(-3a^7b^6 + 8a^5b^2 - 9a^4b^{11})$.`,
      steps: String.raw`<ol class="steps"><li>$(-2ab^3)(-3a^7b^6) = 6a^8b^9$.</li><li>$(-2ab^3)(8a^5b^2) = -16a^6b^5$.</li><li>$(-2ab^3)(-9a^4b^{11}) = 18a^5b^{14}$.</li></ol>`,
      a: String.raw`$6a^8b^9 - 16a^6b^5 + 18a^5b^{14}$` },
    { q: String.raw`Ifodani soddalashtiring: $2(2x - 5) - 3(-2x + 1)$.`,
      steps: String.raw`<ol class="steps"><li>$2(2x - 5) = 4x - 10$.</li><li>$-3(-2x + 1) = 6x - 3$ (ikkala ishora o'zgardi).</li><li>$4x - 10 + 6x - 3 = 10x - 13$.</li></ol>`,
      a: String.raw`$10x - 13$` },
    { q: String.raw`Ifodani soddalashtiring: $5a(a + 1) + 2a(3a - 1) - 4a(2a - 5)$.`,
      steps: String.raw`<ol class="steps"><li>$5a^2 + 5a + 6a^2 - 2a - 8a^2 + 20a$.</li><li>$a^2$ li hadlar: $5 + 6 - 8 = 3$.</li><li>$a$ li hadlar: $5 - 2 + 20 = 23$.</li></ol>`,
      a: String.raw`$3a^2 + 23a$` },
    { q: String.raw`Ifodaning qiymatini toping: $5a^2(4a - 3) - 7a^2(2a + 1)$, bunda $a = 2$.`,
      steps: String.raw`<ol class="steps"><li>Soddalashtiramiz: $20a^3 - 15a^2 - 14a^3 - 7a^2 = 6a^3 - 22a^2$.</li><li>$a = 2$: $6 \cdot 8 - 22 \cdot 4 = 48 - 88 = -40$.</li></ol>`,
      a: String.raw`$-40$` },
    { q: String.raw`Ko'paytiring: $(a + 2)(b - 3)$.`,
      steps: String.raw`<ol class="steps"><li>$a \cdot b = ab$, $\;a \cdot (-3) = -3a$.</li><li>$2 \cdot b = 2b$, $\;2 \cdot (-3) = -6$.</li><li>O'xshash hadlar yo'q.</li></ol>`,
      a: String.raw`$ab - 3a + 2b - 6$` },
    { q: String.raw`Ko'paytiring: $(-c - 5)(-2c + 1)$.`,
      steps: String.raw`<ol class="steps"><li>$(-c)(-2c) = 2c^2$, $\;(-c)\cdot 1 = -c$.</li><li>$(-5)(-2c) = 10c$, $\;(-5)\cdot 1 = -5$.</li><li>$2c^2 - c + 10c - 5 = 2c^2 + 9c - 5$.</li></ol>`,
      a: String.raw`$2c^2 + 9c - 5$` },
    { q: String.raw`Ustun usulida ko'paytiring: $(2x^2 + x - 3)(x - 2)$.`,
      steps: String.raw`<ol class="steps"><li>$-2$ ga ko'paytiramiz: $-4x^2 - 2x + 6$.</li><li>$x$ ga ko'paytiramiz: $2x^3 + x^2 - 3x$.</li><li>Ustunlar bo'yicha qo'shamiz: $2x^3 + (1 - 4)x^2 + (-3 - 2)x + 6$.</li></ol><p>Tekshiruv $x = 1$: $0 \cdot (-1) = 0$ va $2 - 3 - 5 + 6 = 0$.</p>`,
      a: String.raw`$2x^3 - 3x^2 - 5x + 6$` },
    { q: String.raw`Tenglamani yeching: $(x + 4)(x - 1) - x(x + 2) = 8$.`,
      steps: String.raw`<ol class="steps"><li>$(x + 4)(x - 1) = x^2 + 3x - 4$.</li><li>$x(x + 2) = x^2 + 2x$.</li><li>Ayirma: $x - 4 = 8$, $x = 12$.</li><li>Tekshiruv: $16 \cdot 11 - 12 \cdot 14 = 176 - 168 = 8$.</li></ol>`,
      a: String.raw`$x = 12$` },
    { q: String.raw`Tomonlari $5$ va $3x + 2$ bo'lgan to'g'ri to'rtburchakdan tomonlari $3$ va $2x - 1$ bo'lgan to'g'ri to'rtburchak kesib olindi. Qolgan shakl yuzini toping va $x = 4$ dagi qiymatini hisoblang.`,
      steps: String.raw`<ol class="steps"><li>$5(3x + 2) - 3(2x - 1) = 15x + 10 - 6x + 3 = 9x + 13$.</li><li>$x = 4$: $36 + 13 = 49$.</li><li>Tekshiruv: $5 \cdot 14 - 3 \cdot 7 = 70 - 21 = 49$.</li></ol>`,
      a: String.raw`$9x + 13$; $x = 4$ da $49$` }
  ],
  homework: [
    { q: String.raw`Ko'paytmani ko'phad shaklida yozing: $-2(6 - a)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan 3a-5).`, a: ["2a-12", "2*a-12"], hint: String.raw`$(-2)\cdot(-a) = +2a$.` },
    { q: String.raw`Ko'paytmani standart shaklda yozing: $-4x(5x - 7y)$. Daraja belgisi ^ (masalan -3x^2+5xy).`, a: ["-20x^2+28xy", "-20*x^2+28*x*y", "-20x^2+28x*y"] },
    { q: String.raw`$(2x^4 - 5x^6 + 7x^{11}) \cdot 0{,}1x^5$ ko'paytmada eng katta darajali hadning koeffitsiyentini toping.`, a: ["0.7", "0,7"], hint: String.raw`Eng katta daraja $x^{11} \cdot x^5$ dan chiqadi.` },
    { q: String.raw`$7xy(x + y - 3xy)$ ko'paytmada $x^2y^2$ oldidagi koeffitsiyentni toping.`, a: ["-21"] },
    { q: String.raw`$ab^3(a^3b - a^4b^5 + a^7b^{11})$ ko'paytmani soddalashtiring. Hosil bo'lgan ko'phadning eng katta darajali hadining darajasini toping.`, a: ["22"], hint: String.raw`Birhadning darajasi — barcha harflar ko'rsatkichlarining yig'indisi.` },
    { q: String.raw`Soddalashtiring: $-3(5 - 4x) + 6(3x + 4)$. Javobni masalan 2x+7 ko'rinishida yozing.`, a: ["30x+9", "30*x+9"] },
    { q: String.raw`Soddalashtiring: $-2(7 - 2x) - 5(-2x + 9)$. Javobni masalan 2x-7 ko'rinishida yozing.`, a: ["14x-59", "14*x-59"] },
    { q: String.raw`Soddalashtiring: $4(5x - 11) + 8(-7x - 3)$. Javobni masalan -2x-7 ko'rinishida yozing.`, a: ["-36x-68", "-36*x-68"] },
    { q: String.raw`Soddalashtiring: $1{,}2(2a - 3b) - 1{,}8(3a + 2b)$. Hosil bo'lgan ifodada $b$ oldidagi koeffitsiyentni toping.`, a: ["-7.2", "-7,2"] },
    { q: String.raw`Ifodaning qiymatini toping: $3(8a + 7) - 9(3a - 1)$, bunda $a = -2$.`, a: ["36"], hint: String.raw`Avval soddalashtiring: $-3a + 30$.` },
    { q: String.raw`Ifodaning qiymatini toping: $-2(3a - 7) + 4(5a - 8)$, bunda $a = -1$.`, a: ["-32"] },
    { q: String.raw`Ifodaning qiymatini toping: $6(-2a + 9) - 7(3a - 9)$, bunda $a = 3$.`, a: ["18"] },
    { q: String.raw`Ko'paytiring: $(x + 5)(x + 3)$. Javobni standart shaklda, darajalari kamayib boradigan tartibda yozing (masalan x^2+4x+3; daraja belgisi ^).`, a: ["x^2+8x+15", "x*x+8x+15", "x^2+8*x+15"] },
    { q: String.raw`Ko'paytiring: $(x - 2)(x + 7)$. Javobni standart shaklda yozing (masalan x^2+4x-3).`, a: ["x^2+5x-14", "x^2+5*x-14", "x*x+5x-14"] },
    { q: String.raw`Ko'paytiring: $(x - 9)(x - 11)$. Javobni standart shaklda yozing (masalan x^2-4x+3).`, a: ["x^2-20x+99", "x^2-20*x+99", "x*x-20x+99"], hint: String.raw`$(-9)\cdot(-11) = +99$.` },
    { q: String.raw`Ko'paytiring: $(a + 6)(4 - a)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan -a^2+3a+5).`, a: ["-a^2-2a+24", "-a^2-2*a+24", "-a*a-2a+24"] },
    { q: String.raw`Ko'paytiring: $(-5a + 1)(-4a + 5)$. Javobni standart shaklda yozing (masalan 3a^2-4a+1).`, a: ["20a^2-29a+5", "20*a^2-29*a+5"] },
    { q: String.raw`$(5x - 9y)(8x + y)$ ko'paytmani standart shaklga keltiring. $xy$ oldidagi koeffitsiyentni toping.`, a: ["-67"], hint: String.raw`$xy$ li hadlar ikkita: $5x \cdot y$ va $(-9y)\cdot 8x$.` },
    { q: String.raw`$(9 - x)(y + 5)$ ko'paytmada $xy$ oldidagi koeffitsiyentni toping.`, a: ["-1"] },
    { q: String.raw`$(x^2 + 2x - 5)(x - 3)$ ko'paytmani standart shaklga keltiring. $x$ oldidagi koeffitsiyentni toping.`, a: ["-11"], hint: String.raw`$x$ li hadlar: $2x \cdot (-3)$ va $(-5)\cdot x$.` },
    { q: String.raw`$(x + 1)(x + 2)(x + 3)$ ko'paytmada $x$ oldidagi koeffitsiyentni toping.`, a: ["11"] },
    { q: String.raw`$(a + b + c)(x + y + z + k)$ ko'paytmada qavslar ochilgach (ixchamlashdan oldin) nechta had hosil bo'ladi?`, a: ["12"] },
    { q: String.raw`$(x + 4)^2$ ni ko'phad shaklida yozing (masalan x^2+2x+1).`, a: ["x^2+8x+16", "x^2+8*x+16", "x*x+8x+16"], hint: String.raw`$(x + 4)^2 = (x + 4)(x + 4)$.` },
    { q: String.raw`Soddalashtiring: $(x + 3)(x + 5) - x(x + 8)$.`, a: ["15"] },
    { q: String.raw`Tenglamani yeching: $(x + 2)(x + 5) - x(x + 3) = 22$.`, a: ["3"], hint: String.raw`$x^2$ li hadlar yo'qoladi.` },
    { q: String.raw`Tenglamani yeching: $(x - 4)(x + 1) = (x + 2)(x - 3)$.`, a: ["1"] },
    { q: String.raw`Ikki ketma-ket natural sonning ko'paytmasi ularning kichigining kvadratidan $17$ ga katta. Kichik sonni toping.`, a: ["17"], hint: String.raw`$n(n + 1) - n^2 = 17$.` },
    { q: String.raw`Uchta ketma-ket natural son olindi. O'rtadagi sonning kvadrati chetki ikki sonning ko'paytmasidan nechaga katta?`, a: ["1"], hint: String.raw`$n^2 - (n - 1)(n + 1)$ ni soddalashtiring.` },
    { q: String.raw`Tomonlari $5$ sm va $(3x + 2)$ sm bo'lgan to'g'ri to'rtburchakdan tomonlari $3$ sm va $(2x - 1)$ sm bo'lgan to'g'ri to'rtburchak kesib olindi. $x = 4$ bo'lsa, qolgan shaklning yuzi necha sm²?`, a: ["49"] },
    { q: String.raw`Tomoni $x$ sm bo'lgan kvadratning bir tomoni $7$ sm ga, ikkinchi tomoni $2$ sm ga uzaytirildi. $x = 6$ bo'lsa, yuz necha sm² ga ortdi?`, a: ["68"], hint: String.raw`$(x + 7)(x + 2) - x^2$.` },
    { q: String.raw`Kvadratning bir tomoni $3$ sm ga uzaytirildi, ikkinchisi esa $3$ sm ga qisqartirildi. Hosil bo'lgan to'g'ri to'rtburchakning yuzi kvadrat yuzidan necha sm² ga kam?`, a: ["9"] },
    { q: String.raw`O'lchamlari $x$ m va $(x + 10)$ m bo'lgan bog' atrofida (tashqarisida) kengligi $2$ m li yo'lka qilindi. $x = 20$ bo'lsa, yo'lkaning yuzi necha m²?`, a: ["216"], hint: String.raw`Yo'lka bilan birga o'lchamlar $(x + 4)$ va $(x + 14)$.` },
    { q: String.raw`Kinoteatr zalida $(n + 5)$ ta qator, har bir qatorda $(n - 2)$ ta o'rin bor. $n = 15$ bo'lsa, zalda nechta o'rin bor?`, a: ["260"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi enidan $3$ sm uzun. Ikkala tomoni $2$ sm dan uzaytirilsa, yuzi $30$ sm² ga ortadi. To'g'ri to'rtburchakning enini toping (sm).`, a: ["5"], hint: String.raw`$(x + 2)(x + 5) - x(x + 3) = 30$.` },
    { q: String.raw`Kvadratning bir tomoni $4$ sm ga uzaytirilib, ikkinchisi $2$ sm ga qisqartirilsa, yuzi $16$ sm² ga ortadi. Kvadratning tomonini toping (sm).`, a: ["12"] },
    { q: String.raw`O'lchamlari $10$ sm va $15$ sm bo'lgan surat atrofiga kengligi $x$ sm li ramka qilindi. $x = 2$ bo'lsa, ramkaning (faqat ramka qismining) yuzi necha sm²?`, a: ["116"], hint: String.raw`$(10 + 2x)(15 + 2x) - 150$.` },
    { q: String.raw`(*) $a$ ning qanday qiymatida $(x + a)(x - 3)$ ko'paytmada $x$ li had bo'lmaydi?`, a: ["3"] },
    { q: String.raw`(*) $a$ ning qanday qiymatida $(x^2 + ax + 1)(x - 2)$ ko'paytmada $x^2$ li had bo'lmaydi?`, a: ["2"] },
    { q: String.raw`(*) Kalkulyatorsiz hisoblang: $2021 \cdot 2019 - 2020^2$.`, a: ["-1"], hint: String.raw`$2021 = 2020 + 1$, $2019 = 2020 - 1$.` },
    { q: String.raw`(*) Soddalashtiring: $(x + 1)(x^2 - x + 1)$. Javobni masalan x^3-2 ko'rinishida yozing.`, a: ["x^3+1", "x*x*x+1"] }
  ],
  test: [
    { q: String.raw`$3x(2x - 5)$ ko'paytma nimaga teng?`, o: [String.raw`$6x - 15x$`, String.raw`$5x^2 - 15x$`, String.raw`$6x^2 - 15x$`, String.raw`$6x^2 - 5$`], c: 2, e: String.raw`$3x \cdot 2x = 6x^2$, $3x \cdot (-5) = -15x$. Birhad har bir hadga ko'paytiriladi.` },
    { q: String.raw`$-2a(a - 4)$ ni soddalashtiring.`, o: [String.raw`$-2a^2 + 8a$`, String.raw`$-2a^2 - 8a$`, String.raw`$2a^2 - 8a$`, String.raw`$-2a + 8a$`], c: 0, e: String.raw`$(-2a)\cdot a = -2a^2$, $(-2a)\cdot(-4) = +8a$.` },
    { q: String.raw`$(x + 4)(x + 2)$ ko'paytma nimaga teng?`, o: [String.raw`$x^2 + 8$`, String.raw`$x^2 + 6x + 8$`, String.raw`$x^2 + 6x + 6$`, String.raw`$x^2 + 8x + 6$`], c: 1, e: String.raw`$x^2 + 2x + 4x + 8 = x^2 + 6x + 8$. $x^2 + 8$ — o'rtadagi hadlar unutilgan.` },
    { q: String.raw`$(2x - 3)(x + 5)$ ko'paytmani toping.`, o: [String.raw`$2x^2 + 13x - 15$`, String.raw`$2x^2 - 15$`, String.raw`$2x^2 + 7x + 15$`, String.raw`$2x^2 + 7x - 15$`], c: 3, e: String.raw`$2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$.` },
    { q: String.raw`$4(x - 2) - 2(x - 5)$ ni soddalashtiring.`, o: [String.raw`$2x - 18$`, String.raw`$2x - 2$`, String.raw`$2x + 2$`, String.raw`$6x + 2$`], c: 2, e: String.raw`$4x - 8 - 2x + 10 = 2x + 2$. $-2 \cdot (-5) = +10$ ga e'tibor bering.` },
    { q: String.raw`$(a + b)(x + y + z)$ ko'paytmada qavslar ochilgach (ixchamlashdan oldin) nechta had bo'ladi?`, o: [String.raw`$6$`, String.raw`$5$`, String.raw`$3$`, String.raw`$9$`], c: 0, e: String.raw`Har bir had har bir hadga ko'paytiriladi: $2 \cdot 3 = 6$ ta had.` },
    { q: String.raw`$(x^2 - 2x + 3)(x + 1)$ ko'paytmada $x$ oldidagi koeffitsiyent nechaga teng?`, o: [String.raw`$-2$`, String.raw`$1$`, String.raw`$3$`, String.raw`$-1$`], c: 1, e: String.raw`$x$ li hadlar: $(-2x)\cdot 1 = -2x$ va $3 \cdot x = 3x$; jami $x$. Ko'paytma: $x^3 - x^2 + x + 3$.` },
    { q: String.raw`$(x + 3)(x - 2) - x(x + 4) = -9$ tenglamani yeching.`, o: [String.raw`$-1$`, String.raw`$5$`, String.raw`$3$`, String.raw`$1$`], c: 3, e: String.raw`$x^2 + x - 6 - x^2 - 4x = -3x - 6$; $-3x - 6 = -9$, $x = 1$.` },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi enidan $4$ sm uzun. Enini $3$ sm ga uzaytirib, bo'yini $1$ sm ga qisqartirsak, yuzi $25$ sm² ga ortadi. Eni necha sm?`, o: [String.raw`$8$`, String.raw`$6$`, String.raw`$12$`, String.raw`$16$`], c: 0, e: String.raw`Eni $x$: $(x + 3)(x + 3) - x(x + 4) = 2x + 9 = 25$, $x = 8$. Tekshiruv: $11 \cdot 11 - 8 \cdot 12 = 121 - 96 = 25$.` },
    { q: String.raw`O'lchamlari $20$ sm va $30$ sm bo'lgan surat atrofiga kengligi $x$ sm li ramka qilindi. Ramka qismining yuzi qaysi ifodaga teng?`, o: [String.raw`$4x^2 + 50x$`, String.raw`$2x^2 + 50x$`, String.raw`$4x^2 + 100x$`, String.raw`$4x^2 + 100x + 600$`], c: 2, e: String.raw`$(20 + 2x)(30 + 2x) - 600 = 600 + 40x + 60x + 4x^2 - 600 = 4x^2 + 100x$.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Ko'phadlarni ko'paytirish" mavzusi: birhadni ko'phadga va ko'phadni ko'phadga ko'paytirish, mashqlar, 46–49-betlar.`,
    String.raw`Evklid. "Negizlar" (Elementlar), II kitob, 1-jumla — to'g'ri to'rtburchakni bo'laklarga ajratish (geometrik algebra).`,
    String.raw`A. P. Kiselyov. "Algebra" (boshlang'ich kurs) — ko'phadlar ustida amallar bo'limi.`,
    String.raw`Yu. N. Makarichev va boshq. "Algebra 7" — "Ko'phadlarni ko'paytirish" paragrafi.`
  ]
};
