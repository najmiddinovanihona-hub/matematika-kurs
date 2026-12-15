// 56-dars: Ko'phadlarni bo'lish
export default {
  n: 56,
  title: "Ko'phadlarni bo'lish",
  book: "A7, 50",
  goals: [
    "Bu darsdan keyin siz ko'phadni birhadga bo'lish qoidasini bilasiz va uni taqsimot xossasi orqali tushuntira olasiz.",
    "Bu darsdan keyin siz ko'phadning har bir hadini birhadga bo'lib, ishoralar va daraja ko'rsatkichlarini to'g'ri hisoblay olasiz.",
    "Bu darsdan keyin siz bo'lish natijasini ko'paytirish yordamida tekshira olasiz va ko'phad birhadga qachon bo'linishini aniqlay olasiz.",
    "Bu darsdan keyin siz bo'lishdan foydalanib ifodalarni soddalashtira, ularning qiymatini topa va tenglamalar yecha olasiz.",
    "Bu darsdan keyin siz ko'phadni ikkihadga \"burchak\" usulida bo'lishni va qoldiqni topishni bilasiz."
  ],
  theory: String.raw`
<h3>Bo'lish — ko'paytirishga teskari amal</h3>
<p>Oldingi darslarda biz ko'phadlarni qo'shishni, ayirishni va ko'paytirishni o'rgandik. Masalan, birhadni ko'phadga ko'paytirganda taqsimot xossasidan foydalandik: $2x(3x + 5) = 6x^2 + 10x$. Endi teskari savolni beramiz: <b>qanday ko'phadni $2x$ ga ko'paytirsak, $6x^2 + 10x$ hosil bo'ladi?</b> Javob — $3x + 5$. Bu amal <b>ko'phadni birhadga bo'lish</b> deyiladi:</p>
<p>$$(6x^2 + 10x) : 2x = 3x + 5, \quad \text{chunki} \quad 2x \cdot (3x + 5) = 6x^2 + 10x.$$</p>
<p>Sonlar bilan ham xuddi shunday: $56 : 8 = 7$, chunki $8 \cdot 7 = 56$. Bo'lishning ma'nosi o'zgarmaydi — <b>bo'linmani bo'luvchiga ko'paytirsak, bo'linuvchi hosil bo'lishi kerak</b>. Bu oddiy fikr butun darsning asosi bo'ladi: u bilan biz har bir natijani tekshira olamiz.</p>
<div class="box def"><b>Ta'rif.</b> $A$ ko'phadni $B$ birhadga (yoki ko'phadga) bo'lish — shunday $C$ ko'phadni topish demakki, $B \cdot C = A$ bo'lsin. $A$ — <b>bo'linuvchi</b>, $B$ — <b>bo'luvchi</b>, $C$ — <b>bo'linma</b>. Bo'luvchi nolga teng bo'lmasligi kerak.</div>
<p>Dars rejasi:</p>
<ol>
<li>Eslaymiz: birhadni birhadga bo'lish.</li>
<li>Ko'phadni birhadga bo'lish qoidasi va uning sababi.</li>
<li>Manfiy bo'luvchi, kasr koeffitsiyentlar va kasr ko'rinishidagi yozuv.</li>
<li>Natijani ko'paytirish orqali tekshirish.</li>
<li>Ko'phad birhadga qachon bo'linadi?</li>
<li>Yuza modeli: to'g'ri to'rtburchakning noma'lum tomoni.</li>
<li>Soddalashtirish, qiymat hisoblash va tenglamalar.</li>
<li>Ko'phadni ikkihadga "burchak" usulida bo'lish va qoldiq.</li>
<li>Ko'p uchraydigan xatolar va tarixiy ma'lumotlar.</li>
</ol>

<h3>Eslaymiz: birhadni birhadga bo'lish</h3>
<p>Ko'phadni bo'lish birhadlarni bo'lishga keltiriladi, shuning uchun avval shu qoidani takrorlaymiz. Birhadni birhadga bo'lishda uchta ish qilinadi:</p>
<ol>
<li><b>ishora</b> aniqlanadi: bir xil ishorali birhadlarning bo'linmasi musbat, har xil ishoralilarniki manfiy;</li>
<li><b>koeffitsiyentlar</b> bo'linadi: bo'linuvchining koeffitsiyenti bo'luvchining koeffitsiyentiga;</li>
<li><b>bir xil asosli darajalar</b> bo'linadi: asos o'zgarmaydi, daraja ko'rsatkichlari ayiriladi.</li>
</ol>
<div class="box rule"><b>Qoida.</b> $a \ne 0$ va $m \gt n$ bo'lsa: $$a^m : a^n = a^{m - n}, \qquad a^n : a^n = 1.$$</div>
<div class="box ex"><b>1-misol.</b> Bo'lishni bajaring: a) $12x^5 : (-4x^2)$; b) $15a^4b^3 : (5a^2b)$; c) $-8x^3y : (-8x^3)$.
<ol class="steps">
<li>a) Ishoralar har xil — natija manfiy. $12 : 4 = 3$, $x^5 : x^2 = x^{5-2} = x^3$. Natija: $-3x^3$.</li>
<li>b) $15 : 5 = 3$, $a^4 : a^2 = a^2$, $b^3 : b = b^2$. Natija: $3a^2b^2$.</li>
<li>c) Ishoralar bir xil — musbat. $8 : 8 = 1$, $x^3 : x^3 = 1$, $y$ esa bo'luvchida yo'q, u o'zgarmasdan qoladi. Natija: $y$.</li>
</ol>
<p><b>Javob:</b> $-3x^3$; $3a^2b^2$; $y$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Bo'luvchida yo'q bo'lgan harf bo'linmaga o'zgarmasdan o'tadi. Bo'luvchidagi har bir harf esa bo'linuvchida kamida shuncha darajada qatnashishi kerak, aks holda bo'linma birhad bo'lmaydi.</div>

<h3>Ko'phadni birhadga bo'lish: har bir had alohida bo'linadi</h3>
<p>Sonlarni bo'lishda biz bu usuldan ko'p marta foydalanganmiz, hatto buni sezmasdan. Masalan, $4\,824$ ni $4$ ga bo'lish uchun sonni xona qo'shiluvchilariga ajratish mumkin:</p>
<p>$$4\,824 : 4 = (4\,000 + 800 + 20 + 4) : 4 = 1\,000 + 200 + 5 + 1 = 1\,206.$$</p>
<p>Bu yerda <b>yig'indini songa bo'lish xossasi</b> ishladi: yig'indini songa bo'lish uchun har bir qo'shiluvchini shu songa bo'lib, natijalarni qo'shish mumkin:</p>
<p>$$(a + b - c) : d = a : d + b : d - c : d, \quad d \ne 0.$$</p>
<p>Bu xossa taqsimot xossasining "bo'lish varianti"dir: $d$ ga bo'lish — $\frac{1}{d}$ ga ko'paytirish demak, ko'paytirish esa qavs ichidagi har bir hadga taqsimlanadi. Ko'phad — birhadlar yig'indisi bo'lgani uchun, xuddi shu xossa ko'phadlar uchun ham o'rinli.</p>
<div class="box rule"><b>Qoida.</b> Ko'phadni birhadga bo'lish uchun ko'phadning <b>har bir hadini</b> shu birhadga bo'lish va hosil bo'lgan natijalarni qo'shish kerak.</div>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="Bo'luvchi ko'phadning har bir hadiga taqsimlanadi"><rect x="30" y="20" width="500" height="54" rx="12" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="110" y="55" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">4ab²</text><text x="200" y="55" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">−</text><text x="290" y="55" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">2ab</text><text x="420" y="55" fill="var(--red)" font-size="22" font-weight="800" text-anchor="middle">: 2ab</text><path d="M420,78 C400,120 160,110 120,140" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M420,78 C410,120 310,110 295,140" fill="none" stroke="var(--red)" stroke-width="2"/><rect x="60" y="140" width="130" height="46" rx="10" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="125" y="170" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">4ab² : 2ab</text><text x="212" y="170" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">−</text><rect x="235" y="140" width="130" height="46" rx="10" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="300" y="170" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">2ab : 2ab</text><text x="380" y="170" fill="currentColor" font-size="22" font-weight="800">=</text><text x="410" y="170" fill="var(--red)" font-size="24" font-weight="800">2b − 1</text></svg><figcaption>Bo'luvchi ko'phadning har bir hadiga "yetib boradi": har bir had alohida bo'linadi, so'ng natijalar qo'shiladi.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> Bo'lishni bajaring: $(4ab^2 - 2ab) : 2ab$.
<ol class="steps">
<li>Har bir hadni $2ab$ ga bo'lamiz: $(4ab^2) : (2ab) - (2ab) : (2ab)$.</li>
<li>Birinchi had: $4 : 2 = 2$, $a : a = 1$, $b^2 : b = b$. Natija: $2b$.</li>
<li>Ikkinchi had: biror sonni o'ziga bo'lsak 1 chiqadi: $(2ab) : (2ab) = 1$.</li>
<li>Natijalarni birlashtiramiz: $2b - 1$.</li>
</ol>
<p><b>Javob:</b> $2b - 1$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bo'luvchiga teng had bo'linganda $0$ emas, $1$ chiqadi: $2ab : 2ab = 1$. Agar bu hadni "yo'qolib ketdi" deb tashlab yuborsak, $2b - 1$ o'rniga noto'g'ri $2b$ javob hosil bo'ladi. Tekshirish: $2ab \cdot 2b = 4ab^2$ — bo'linuvchining faqat bir qismi, demak $2b$ noto'g'ri.</div>
<div class="box ex"><b>3-misol.</b> Bo'lishni bajaring: $(15x^4 + 10x^3 - 5x^2) : 5x^2$.
<ol class="steps">
<li>$15x^4 : 5x^2 = 3x^2$.</li>
<li>$10x^3 : 5x^2 = 2x$.</li>
<li>$-5x^2 : 5x^2 = -1$.</li>
<li>Natija: $3x^2 + 2x - 1$.</li>
</ol>
<p><b>Javob:</b> $3x^2 + 2x - 1$.</p></div>

<h3>Manfiy bo'luvchi va kasr koeffitsiyentlar: ishoralarga diqqat</h3>
<p>Bo'luvchi manfiy bo'lsa, <b>har bir hadning ishorasi</b> teskarisiga o'zgaradi. Bu ham sonlardagi qoidaning davomi: $(-12) : (-3) = 4$, $12 : (-3) = -4$.</p>
<table class="tbl">
<tr><th>Hadning ishorasi</th><th>Bo'luvchining ishorasi</th><th>Natija ishorasi</th></tr>
<tr><td>$+$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$-$</td><td>$-$</td><td>$+$</td></tr>
</table>
<div class="box ex"><b>4-misol.</b> Bo'lishni bajaring: $(10x^4 - 6x^3 + 2x^2) : (-2x^2)$.
<ol class="steps">
<li>$10x^4 : (-2x^2) = -5x^2$ (musbatni manfiyga — manfiy).</li>
<li>$-6x^3 : (-2x^2) = 3x$ (manfiyni manfiyga — musbat).</li>
<li>$2x^2 : (-2x^2) = -1$.</li>
<li>Natija: $-5x^2 + 3x - 1$.</li>
</ol>
<p><b>Javob:</b> $-5x^2 + 3x - 1$.</p></div>
<p>Bo'lishni <b>kasr ko'rinishida</b> yozish ham qulay: kasr chizig'i — bo'lish belgisi. Ko'phadni birhadga bo'lish qoidasi kasrlar tilida shunday ko'rinadi: $\frac{a + b}{c} = \frac{a}{c} + \frac{b}{c}$.</p>
<div class="box ex"><b>5-misol.</b> Bo'lishni bajaring: $(3{,}6a^2b^2 + 3a^2b + 4a^4b^4) : (-4a^2b)$.
<ol class="steps">
<li>Kasr ko'rinishida yozamiz: $$\frac{3{,}6a^2b^2}{-4a^2b} + \frac{3a^2b}{-4a^2b} + \frac{4a^4b^4}{-4a^2b}.$$</li>
<li>Birinchi kasr: $3{,}6 : (-4) = -0{,}9$, $a^2 : a^2 = 1$, $b^2 : b = b$. Natija: $-0{,}9b$.</li>
<li>Ikkinchi kasr: $3 : (-4) = -0{,}75$, harflar to'liq qisqaradi. Natija: $-0{,}75$.</li>
<li>Uchinchi kasr: $4 : (-4) = -1$, $a^4 : a^2 = a^2$, $b^4 : b = b^3$. Natija: $-a^2b^3$.</li>
</ol>
<p><b>Javob:</b> $-0{,}9b - 0{,}75 - a^2b^3$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Koeffitsiyent o'nli kasr bo'lsa, uni ham oddiy sondek bo'lamiz: $1{,}8 : 0{,}06 = 180 : 6 = 30$. Bo'linmaning koeffitsiyentlari kasr chiqishi mumkin — bu xato emas.</div>

<h3>Tekshirish: bo'linmani bo'luvchiga ko'paytiramiz</h3>
<p>Bo'lish — ko'paytirishga teskari amal bo'lgani uchun har qanday javobni bir daqiqada tekshirish mumkin: <b>bo'linma × bo'luvchi = bo'linuvchi</b> bo'lishi kerak. Bu yerda birhadni ko'phadga ko'paytirish qoidasi ishlaydi: birhadni ko'phadning har bir hadiga ko'paytiramiz.</p>
<div class="box ex"><b>6-misol.</b> $(8y^3 + 4y^2 - 12y) : 4y$ ni bajaring va javobni tekshiring.
<ol class="steps">
<li>$8y^3 : 4y = 2y^2$, $4y^2 : 4y = y$, $-12y : 4y = -3$.</li>
<li>Bo'linma: $2y^2 + y - 3$.</li>
<li>Tekshirish: $4y \cdot (2y^2 + y - 3) = 8y^3 + 4y^2 - 12y$ — bo'linuvchi hosil bo'ldi ✓.</li>
</ol>
<p><b>Javob:</b> $2y^2 + y - 3$.</p></div>
<p>Tekshirishning yana bir tezkor usuli — <b>son qo'yib ko'rish</b>. Masalan, $y = 1$ bo'lsin. Bo'linuvchi: $8 + 4 - 12 = 0$, bo'luvchi: $4$, bo'linma: $2 + 1 - 3 = 0$. Haqiqatan, $0 : 4 = 0$ ✓. Yana $y = 2$: bo'linuvchi $64 + 16 - 24 = 56$, bo'luvchi $8$, bo'linma $8 + 2 - 3 = 7$, va $56 : 8 = 7$ ✓. Agar bir nechta son bilan mos kelsa, javob deyarli aniq to'g'ri.</p>

<h3>Ko'phad birhadga qachon bo'linadi?</h3>
<p>Bo'linma ko'phad bo'lishi uchun bo'linuvchining <b>har bir hadi</b> bo'luvchiga bo'linishi kerak. Bitta had ham "bo'linmasa", bo'linma ko'phad bo'lmaydi (unda kasr ifoda hosil bo'ladi — ular bilan keyingi bobda ishlaymiz).</p>
<div class="box rule"><b>Qoida.</b> Agar ko'phadning har bir hadi biror birhadga bo'linsa, u holda ko'phad shu birhadga bo'linadi. Aksincha, ko'phad birhadga bo'linsa, uning har bir hadi shu birhadga bo'linadi.</div>
<ul>
<li>$6x^3 - 4x^2 + 2x$ ko'phad $2x$ ga bo'linadi: $3x^2 - 2x + 1$.</li>
<li>$ab + ac - abc$ ko'phad $a$ ga bo'linadi: $b + c - bc$. Lekin u $ab$ ga bo'linmaydi: $ac$ hadida $b$ harfi yo'q.</li>
<li>$x^3 + x$ ko'phad $x$ ga bo'linadi ($x^2 + 1$), lekin $x^2$ ga bo'linmaydi: $x : x^2$ — birhad emas.</li>
<li>$x^2 + 5$ ko'phad $x$ ga bo'linmaydi: ozod had $5$ da $x$ yo'q.</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Ko'phadni birhadga bo'lish mumkinligini tekshirish uchun bo'luvchining har bir harfini qarang: u bo'linuvchining <b>barcha</b> hadlarida, kamida bo'luvchidagi darajada qatnashishi kerak. Ozod hadi (harfsiz hadi) noldan farqli ko'phad harfli birhadga hech qachon bo'linmaydi.</div>
<p>Shuni ham yodda tutamiz: $x$ ga bo'lganda $x \ne 0$ deb hisoblanadi, chunki nolga bo'lish mumkin emas. Masalan, $(x^2 + x) : x = x + 1$ tengligi faqat $x \ne 0$ bo'lganda ma'noga ega.</p>

<h3>Yuza modeli: to'g'ri to'rtburchakning noma'lum tomoni</h3>
<p>Ko'paytirishni yuza bilan tasvirlagan edik: tomonlari $3x$ va $2x + 3$ bo'lgan to'g'ri to'rtburchakning yuzi $3x(2x + 3) = 6x^2 + 9x$. Bo'lish — teskari masala: <b>yuza va bitta tomon ma'lum, ikkinchi tomonni topish kerak</b>. To'g'ri to'rtburchak yuzini ma'lum tomonga bo'lamiz.</p>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Yuzi 6x kvadrat plyus 9x, eni 3x bo'lgan to'g'ri to'rtburchak"><rect x="80" y="40" width="300" height="150" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><rect x="380" y="40" width="110" height="150" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="230" y="122" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">6x²</text><text x="435" y="122" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">9x</text><text x="50" y="122" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">3x</text><text x="230" y="225" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">2x</text><text x="435" y="225" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">3</text><text x="285" y="28" fill="currentColor" font-size="17" text-anchor="middle">yuza: 6x² + 9x</text></svg><figcaption>Yuzi $6x^2 + 9x$, eni $3x$. Har bir bo'lakni $3x$ ga bo'lamiz: $6x^2 : 3x = 2x$, $9x : 3x = 3$. Bo'yi $2x + 3$.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> To'g'ri to'rtburchakning yuzi $(6x^2 + 9x)$ sm², eni $3x$ sm. Uning bo'yini toping. $x = 5$ bo'lganda bo'yi necha santimetr?
<ol class="steps">
<li>Bo'y = yuza : en $= (6x^2 + 9x) : 3x = 2x + 3$.</li>
<li>$x = 5$ da: $2 \cdot 5 + 3 = 13$ sm.</li>
<li>Tekshirish: eni $3 \cdot 5 = 15$ sm, yuzi $6 \cdot 25 + 9 \cdot 5 = 195$ sm², va $15 \cdot 13 = 195$ ✓.</li>
</ol>
<p><b>Javob:</b> $(2x + 3)$ sm; $x = 5$ da 13 sm.</p></div>
<p>Xuddi shunday, to'g'ri burchakli parallelepipedning hajmi va asos yuzi ma'lum bo'lsa, balandligi hajmni asos yuziga bo'lib topiladi; masofa va vaqt ma'lum bo'lsa, tezlik masofani vaqtga bo'lib topiladi. Kattaliklar harfli ifodalar bilan berilsa, bu ko'phadni birhadga bo'lish bo'ladi.</p>

<h3>Soddalashtirish, qiymat hisoblash va tenglamalar</h3>
<p>Ko'pincha ifodaning qiymatini to'g'ridan-to'g'ri hisoblashdan ko'ra, avval uni soddalashtirish ancha oson bo'ladi.</p>
<div class="box ex"><b>8-misol.</b> $(9a^4 - 6a^3) : 3a^2$ ifodaning $a = -2$ dagi qiymatini toping.
<ol class="steps">
<li>Soddalashtiramiz: $9a^4 : 3a^2 = 3a^2$, $-6a^3 : 3a^2 = -2a$. Ifoda $3a^2 - 2a$ ga teng.</li>
<li>$a = -2$ ni qo'yamiz: $3 \cdot (-2)^2 - 2 \cdot (-2) = 12 + 4 = 16$.</li>
<li>Tekshirish (to'g'ridan-to'g'ri): $9 \cdot 16 - 6 \cdot (-8) = 144 + 48 = 192$, $3 \cdot 4 = 12$, $192 : 12 = 16$ ✓.</li>
</ol>
<p><b>Javob:</b> 16.</p></div>
<div class="box ex"><b>9-misol.</b> Soddalashtiring: $(8b^3 - 9b^2) : (-2b^2) - (10b^3 - 20b^2) : (-5b^2)$.
<ol class="steps">
<li>Birinchi bo'linma: $8b^3 : (-2b^2) = -4b$, $-9b^2 : (-2b^2) = 4{,}5$. Natija: $-4b + 4{,}5$.</li>
<li>Ikkinchi bo'linma: $10b^3 : (-5b^2) = -2b$, $-20b^2 : (-5b^2) = 4$. Natija: $-2b + 4$.</li>
<li>Ayiramiz (qavs oldida minus — ishoralar o'zgaradi): $-4b + 4{,}5 + 2b - 4 = -2b + 0{,}5$.</li>
</ol>
<p><b>Javob:</b> $-2b + 0{,}5$.</p></div>
<div class="box ex"><b>10-misol.</b> Tenglamani yeching: $(20x^2 - 15x) : 5x = 13$.
<ol class="steps">
<li>Bo'lishni bajaramiz ($x \ne 0$): $4x - 3 = 13$.</li>
<li>Chiziqli tenglama hosil bo'ldi: $4x = 16$, $x = 4$.</li>
<li>Tekshirish: $20 \cdot 16 - 15 \cdot 4 = 260$, $5 \cdot 4 = 20$, $260 : 20 = 13$ ✓.</li>
</ol>
<p><b>Javob:</b> $x = 4$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Tenglamada bo'luvchi $5x$ bo'lsa, $x = 0$ javob bo'la olmaydi — nolga bo'lib bo'lmaydi. Agar soddalashtirilgan tenglamadan $x = 0$ chiqsa, u ildiz emas.</div>

<h3>Ko'phadni ko'phadga bo'lish: "burchak" usuli</h3>
<p>Ko'phadni ikkihadga bo'lish ham mumkin. Buning uchun sonlarni "burchak" usulida (ustun shaklida) bo'lishga juda o'xshash usuldan foydalanamiz. Avval sonlarda eslaylik: $156 : 12$. $15$ da $12$ bir marta bor, $15 - 12 = 3$, $6$ ni tushiramiz — $36$, unda $12$ uch marta bor, qoldiq $0$. Javob: $13$.</p>
<p>Ko'phadlarda ham aynan shu to'rt harakat takrorlanadi: <b>bo'l — ko'paytir — ayir — tushir</b>. Faqat "raqamlar" o'rnida hadlar turadi va ular darajalari kamayib boradigan tartibda yoziladi.</p>
<figure class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="x kvadrat plyus 5x plyus 6 ni x plyus 2 ga burchak usulida bo'lish"><text x="40" y="70" fill="currentColor" font-size="22" font-weight="800">x + 2</text><line x1="120" y1="45" x2="120" y2="80" stroke="currentColor" stroke-width="2"/><line x1="120" y1="45" x2="400" y2="45" stroke="currentColor" stroke-width="2"/><text x="135" y="70" fill="currentColor" font-size="22" font-weight="800">x² + 5x + 6</text><text x="140" y="32" fill="var(--red)" font-size="22" font-weight="800">x + 3</text><text x="112" y="108" fill="currentColor" font-size="22">−</text><text x="135" y="108" fill="var(--blue2)" font-size="22" font-weight="800">x² + 2x</text><line x1="135" y1="120" x2="260" y2="120" stroke="currentColor" stroke-width="2"/><text x="190" y="148" fill="currentColor" font-size="22" font-weight="800">3x + 6</text><text x="170" y="186" fill="currentColor" font-size="22">−</text><text x="190" y="186" fill="var(--blue2)" font-size="22" font-weight="800">3x + 6</text><line x1="190" y1="198" x2="300" y2="198" stroke="currentColor" stroke-width="2"/><text x="275" y="228" fill="currentColor" font-size="22" font-weight="800">0</text><text x="420" y="108" fill="currentColor" font-size="15">x · (x + 2)</text><text x="420" y="186" fill="currentColor" font-size="15">3 · (x + 2)</text><text x="420" y="228" fill="currentColor" font-size="15">qoldiq 0</text></svg><figcaption>$(x^2 + 5x + 6) : (x + 2) = x + 3$. Har qadamda: bo'linuvchining birinchi hadini bo'luvchining birinchi hadiga bo'lamiz, natijani bo'luvchiga ko'paytirib, ayiramiz.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Ko'phadni ko'phadga burchak usulida bo'lish:
<ol>
<li>ikkala ko'phadni darajalari kamayib boradigan tartibda yozamiz;</li>
<li>bo'linuvchining birinchi hadini bo'luvchining birinchi hadiga bo'lamiz — bo'linmaning birinchi hadi chiqadi;</li>
<li>shu hadni butun bo'luvchiga ko'paytiramiz va bo'linuvchidan ayiramiz;</li>
<li>qolgan ko'phad bilan 2–3-qadamlarni takrorlaymiz, toki qoldiqning darajasi bo'luvchining darajasidan kichik bo'lguncha.</li>
</ol></div>
<div class="box ex"><b>11-misol.</b> Bo'lishni bajaring: $(x^2 + 5x + 6) : (x + 2)$.
<ol class="steps">
<li>$x^2 : x = x$ — bo'linmaning birinchi hadi.</li>
<li>$x \cdot (x + 2) = x^2 + 2x$. Ayiramiz: $(x^2 + 5x + 6) - (x^2 + 2x) = 3x + 6$.</li>
<li>$3x : x = 3$ — bo'linmaning ikkinchi hadi.</li>
<li>$3 \cdot (x + 2) = 3x + 6$. Ayiramiz: $(3x + 6) - (3x + 6) = 0$.</li>
<li>Tekshirish: $(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$ ✓.</li>
</ol>
<p><b>Javob:</b> $x + 3$.</p></div>
<div class="box ex"><b>12-misol.</b> Bo'lishni bajaring: $(2x^2 + 7x + 3) : (x + 3)$.
<ol class="steps">
<li>$2x^2 : x = 2x$; $2x(x + 3) = 2x^2 + 6x$; ayiramiz: $x + 3$.</li>
<li>$x : x = 1$; $1 \cdot (x + 3) = x + 3$; ayiramiz: $0$.</li>
<li>Tekshirish: $(x + 3)(2x + 1) = 2x^2 + x + 6x + 3 = 2x^2 + 7x + 3$ ✓.</li>
</ol>
<p><b>Javob:</b> $2x + 1$.</p></div>
<p>Ba'zan bo'linuvchida biror daraja "tushib qolgan" bo'ladi. Masalan, $x^3 - 8$ da $x^2$ va $x$ li hadlar yo'q. Bunday holda ularni <b>nol koeffitsiyent bilan</b> yozib qo'yamiz: $x^3 + 0x^2 + 0x - 8$. Shunda ustunlar adashmaydi.</p>
<div class="box ex"><b>13-misol.</b> Bo'lishni bajaring: $(x^3 - 8) : (x - 2)$.
<ol class="steps">
<li>$x^3 + 0x^2 + 0x - 8$ deb yozamiz. $x^3 : x = x^2$; $x^2(x - 2) = x^3 - 2x^2$; ayiramiz: $2x^2 + 0x - 8$.</li>
<li>$2x^2 : x = 2x$; $2x(x - 2) = 2x^2 - 4x$; ayiramiz: $4x - 8$.</li>
<li>$4x : x = 4$; $4(x - 2) = 4x - 8$; ayiramiz: $0$.</li>
</ol>
<p><b>Javob:</b> $x^2 + 2x + 4$.</p></div>

<h3>Qoldiqli bo'lish: bo'linuvchi = bo'luvchi × bo'linma + qoldiq</h3>
<p>Sonlarda har doim ham qoldiqsiz bo'linmaydi: $47 = 5 \cdot 9 + 2$. Ko'phadlarda ham shunday. Burchak usulida bo'lish qoldiqning darajasi bo'luvchining darajasidan kichik bo'lganda to'xtaydi. Bo'luvchi $x + a$ ko'rinishida (1-darajali) bo'lsa, qoldiq — oddiy son.</p>
<div class="box ex"><b>14-misol.</b> $x^2 + 4x + 7$ ni $x + 2$ ga bo'ling. Bo'linma va qoldiqni toping.
<ol class="steps">
<li>$x^2 : x = x$; $x(x + 2) = x^2 + 2x$; ayiramiz: $2x + 7$.</li>
<li>$2x : x = 2$; $2(x + 2) = 2x + 4$; ayiramiz: $3$.</li>
<li>$3$ da $x$ yo'q — bo'lish tugadi. Bo'linma $x + 2$, qoldiq $3$.</li>
<li>Tekshirish: $(x + 2)(x + 2) + 3 = x^2 + 4x + 4 + 3 = x^2 + 4x + 7$ ✓.</li>
</ol>
<p><b>Javob:</b> bo'linma $x + 2$, qoldiq $3$.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Ko'phadni $x - a$ ga bo'lgandagi qoldiq shu ko'phadning $x = a$ dagi qiymatiga teng (fransuz matematigi Etyen Bezu nomi bilan ataladigan teorema). Masalan, 14-misolda bo'luvchi $x + 2 = x - (-2)$, va $x = -2$ da: $(-2)^2 + 4 \cdot (-2) + 7 = 4 - 8 + 7 = 3$ — haqiqatan qoldiq 3! Bu bilan qoldiqni bo'lmasdan ham topish mumkin. Sababi oddiy: $f(x) = (x - a) \cdot q(x) + r$ tengligiga $x = a$ ni qo'ysak, birinchi qo'shiluvchi nolga aylanadi.</div>

<h3>Ko'p uchraydigan xatolar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat birinchi hadni bo'lish: $(6x^2 + 9x) : 3x = 2x + 9x$ — xato. Bo'luvchi <b>har bir</b> hadga tegishli: $2x + 3$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Daraja ko'rsatkichlarini bo'lish: $x^6 : x^2 = x^3$ — xato. Ko'rsatkichlar <b>ayiriladi</b>: $x^6 : x^2 = x^4$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Manfiy bo'luvchida faqat birinchi hadning ishorasini o'zgartirish: $(4x^2 - 6x) : (-2x) = -2x - 3$ — xato. Har bir hadning ishorasi o'zgaradi: $-2x + 3$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bo'luvchidan "tashqi" hadni qisqartirish: $\frac{x + 6}{x} = 6$ yoki $\frac{x^2 + 5}{x} = x + 5$ — xato. Qisqartirish faqat ko'paytuvchilar uchun mumkin; yig'indida har bir had alohida bo'linadi: $\frac{x^2 + 5}{x} = x + \frac{5}{x}$, bu esa ko'phad emas.</div>
<div class="box tip"><b>Eslab qoling.</b> Har bir bo'lishdan keyin bir soniyalik tekshiruv: <b>bo'linma × bo'luvchi (+ qoldiq) = bo'linuvchi</b>. Shu odat yuqoridagi barcha xatolarni ushlab qoladi.</div>

<h3>Tarixdan: sonlar ham ko'phadlardir</h3>
<div class="box fact"><b>Tarixdan.</b> O'nli sanoq sistemasidagi har qanday son — aslida $10$ ning darajalari bo'yicha yozilgan ko'phad: $4\,824 = 4 \cdot 10^3 + 8 \cdot 10^2 + 2 \cdot 10 + 4$. Shuning uchun ko'phadni burchak usulida bo'lish maktabdagi ustun shaklida bo'lishning "harfli" nusxasidir. Bu o'xshashlikni XII asrda yashagan matematik as-Samav'al al-Mag'ribiy yaxshi tushungan: u "al-Bohir" (Algebra bo'yicha yorqin kitob) asarida ko'phadlarni sonlar kabi jadval ko'rinishida yozib, ularni qo'shish, ko'paytirish va bo'lish usullarini bayon qilgan. Uning ishlari IX asrda al-Xorazmiy boshlab bergan algebra an'analarining davomi edi.</div>
<div class="box fact"><b>Hayotda.</b> Ko'phadlarni bo'lish bugun kompyuterlarda keng qo'llanadi. Masalan, fayl yoki internet orqali yuborilgan ma'lumotdagi xatolarni aniqlash uchun ishlatiladigan "nazorat summasi" (CRC) ma'lumotni maxsus ko'phadga bo'lgandagi <b>qoldiq</b> sifatida hisoblanadi. Agar qabul qilingan ma'lumotdan boshqa qoldiq chiqsa, demak, yo'lda xato yuz bergan.</div>

<h3>Xulosa</h3>
<ul>
<li>Bo'lish — ko'paytirishga teskari amal: bo'linma × bo'luvchi = bo'linuvchi.</li>
<li>Birhadni birhadga bo'lishda ishora aniqlanadi, koeffitsiyentlar bo'linadi, daraja ko'rsatkichlari ayiriladi: $a^m : a^n = a^{m-n}$, $a^n : a^n = 1$.</li>
<li>Ko'phadni birhadga bo'lish uchun uning har bir hadini shu birhadga bo'lib, natijalarni qo'shamiz: $(a + b - c) : d = a : d + b : d - c : d$.</li>
<li>Bo'luvchi manfiy bo'lsa, har bir hadning ishorasi o'zgaradi; bo'luvchiga teng had $1$ ga aylanadi.</li>
<li>Ko'phad birhadga bo'linishi uchun uning har bir hadi shu birhadga bo'linishi kerak.</li>
<li>Ko'phadni ikkihadga burchak usulida bo'lamiz: bo'l — ko'paytir — ayir — tushir; qoldiqli holda bo'linuvchi = bo'luvchi × bo'linma + qoldiq.</li>
<li>Javobni har doim ko'paytirish yoki son qo'yish orqali tekshiring.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Bo'lishni bajaring: $(15a + 10) : 5$.`,
      steps: String.raw`<ol class="steps"><li>Har bir hadni 5 ga bo'lamiz: $15a : 5 = 3a$, $10 : 5 = 2$.</li><li>Natija: $3a + 2$.</li><li>Tekshirish: $5(3a + 2) = 15a + 10$ ✓.</li></ol>`,
      a: String.raw`$3a + 2$` },
    { q: String.raw`Bo'lishni bajaring: $(8a - 16b) : (-4)$.`,
      steps: String.raw`<ol class="steps"><li>$8a : (-4) = -2a$.</li><li>$-16b : (-4) = 4b$ (manfiyni manfiyga — musbat).</li><li>Natija: $-2a + 4b$. Tekshirish: $-4(-2a + 4b) = 8a - 16b$ ✓.</li></ol>`,
      a: String.raw`$-2a + 4b$` },
    { q: String.raw`Bo'lishni bajaring: $(6x^3 - 9x^2 + 3x) : 3x$ va javobni ko'paytirish orqali tekshiring.`,
      steps: String.raw`<ol class="steps"><li>$6x^3 : 3x = 2x^2$, $-9x^2 : 3x = -3x$, $3x : 3x = 1$.</li><li>Bo'linma: $2x^2 - 3x + 1$.</li><li>Tekshirish: $3x(2x^2 - 3x + 1) = 6x^3 - 9x^2 + 3x$ ✓.</li></ol>`,
      a: String.raw`$2x^2 - 3x + 1$` },
    { q: String.raw`Bo'lishni bajaring: $(12a^2 - 9ab + 6a) : (-3a)$.`,
      steps: String.raw`<ol class="steps"><li>$12a^2 : (-3a) = -4a$.</li><li>$-9ab : (-3a) = 3b$.</li><li>$6a : (-3a) = -2$.</li><li>Natija: $-4a + 3b - 2$. Tekshirish: $-3a(-4a + 3b - 2) = 12a^2 - 9ab + 6a$ ✓.</li></ol>`,
      a: String.raw`$-4a + 3b - 2$` },
    { q: String.raw`Bo'lishni bajaring: $(7a^8 - 9a^7 + 6a^5) : (-a^3)$.`,
      steps: String.raw`<ol class="steps"><li>$7a^8 : (-a^3) = -7a^5$.</li><li>$-9a^7 : (-a^3) = 9a^4$.</li><li>$6a^5 : (-a^3) = -6a^2$.</li><li>Natija: $-7a^5 + 9a^4 - 6a^2$.</li></ol>`,
      a: String.raw`$-7a^5 + 9a^4 - 6a^2$` },
    { q: String.raw`Soddalashtiring: $(7a^3 - 8a^2) : a^2 + (15a^2 - 9a) : (-3a)$.`,
      steps: String.raw`<ol class="steps"><li>Birinchi bo'linma: $7a^3 : a^2 - 8a^2 : a^2 = 7a - 8$.</li><li>Ikkinchi bo'linma: $15a^2 : (-3a) - 9a : (-3a) = -5a + 3$.</li><li>Qo'shamiz: $7a - 8 - 5a + 3 = 2a - 5$.</li></ol>`,
      a: String.raw`$2a - 5$` },
    { q: String.raw`$(12x^4 - 8x^3) : 4x^2$ ifodaning $x = -3$ dagi qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>Soddalashtiramiz: $12x^4 : 4x^2 = 3x^2$, $-8x^3 : 4x^2 = -2x$. Ifoda: $3x^2 - 2x$.</li><li>$x = -3$ da: $3 \cdot 9 - 2 \cdot (-3) = 27 + 6 = 33$.</li><li>Tekshirish: $12 \cdot 81 - 8 \cdot (-27) = 972 + 216 = 1\,188$; $4 \cdot 9 = 36$; $1\,188 : 36 = 33$ ✓.</li></ol>`,
      a: String.raw`33` },
    { q: String.raw`Tenglamani yeching: $(18x^2 - 12x) : 6x = 10$.`,
      steps: String.raw`<ol class="steps"><li>Bo'lishni bajaramiz ($x \ne 0$): $3x - 2 = 10$.</li><li>$3x = 12$, $x = 4$.</li><li>Tekshirish: $18 \cdot 16 - 12 \cdot 4 = 240$, $6 \cdot 4 = 24$, $240 : 24 = 10$ ✓.</li></ol>`,
      a: String.raw`$x = 4$` },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $(8x^2 + 12x)$ sm², bo'yi $4x$ sm. Enini toping. $x = 3$ bo'lganda eni necha santimetr?`,
      steps: String.raw`<ol class="steps"><li>En = yuza : bo'y $= (8x^2 + 12x) : 4x = 2x + 3$.</li><li>$x = 3$ da: $2 \cdot 3 + 3 = 9$ sm.</li><li>Tekshirish: bo'yi 12 sm, yuzi $72 + 36 = 108$ sm², $12 \cdot 9 = 108$ ✓.</li></ol>`,
      a: String.raw`$(2x + 3)$ sm; 9 sm` },
    { q: String.raw`Burchak usulida bo'ling: $(x^2 + 7x + 12) : (x + 3)$.`,
      steps: String.raw`<ol class="steps"><li>$x^2 : x = x$; $x(x + 3) = x^2 + 3x$; ayiramiz: $4x + 12$.</li><li>$4x : x = 4$; $4(x + 3) = 4x + 12$; ayiramiz: $0$.</li><li>Tekshirish: $(x + 3)(x + 4) = x^2 + 7x + 12$ ✓.</li></ol>`,
      a: String.raw`$x + 4$` },
    { q: String.raw`$x^2 + 3x + 5$ ni $x + 1$ ga bo'ling. Bo'linma va qoldiqni toping.`,
      steps: String.raw`<ol class="steps"><li>$x^2 : x = x$; $x(x + 1) = x^2 + x$; ayiramiz: $2x + 5$.</li><li>$2x : x = 2$; $2(x + 1) = 2x + 2$; ayiramiz: $3$.</li><li>Bo'linma $x + 2$, qoldiq $3$. Tekshirish: $(x + 1)(x + 2) + 3 = x^2 + 3x + 2 + 3 = x^2 + 3x + 5$ ✓.</li></ol>`,
      a: String.raw`bo'linma $x + 2$, qoldiq 3` }
  ],
  homework: [
    { q: String.raw`Bo'lishni bajaring: $(10x + 15) : 5$. Javobni qavssiz, bo'shliqsiz yozing (yozish namunasi: $4x+7$).`, a: ["2x+3", "3+2x", "2*x+3"] },
    { q: String.raw`Bo'lishni bajaring: $(-21x + 14) : 7$. Javobni qavssiz yozing (yozish namunasi: $-5x+4$).`, a: ["-3x+2", "2-3x", "-3*x+2"] },
    { q: String.raw`Bo'lishni bajaring: $(6a - 9b) : (-3)$. Javobni qavssiz yozing (yozish namunasi: $-5a+7b$).`, a: ["-2a+3b", "3b-2a", "-2*a+3*b"] },
    { q: String.raw`Bo'lishni bajaring: $(6x^3 - 4x^2) : 2x$. Javobni darajalari kamayib boradigan tartibda yozing (masalan $5x^2-7x$; daraja belgisi ^).`, a: ["3x^2-2x", "3*x^2-2*x"] },
    { q: String.raw`Bo'lishni bajaring: $(20x^4 - 8x^3 + 4x^2) : 4x^2$. Javobni darajalari kamayib boradigan tartibda yozing (masalan $3x^2-5x+2$; daraja belgisi ^).`, a: ["5x^2-2x+1", "5*x^2-2*x+1"] },
    { q: String.raw`Bo'lishni bajaring: $(5x^9 - 3x^7 + 2x^4) : (-x^2)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan $-4x^6+x^3-2x$; daraja belgisi ^).`, a: ["-5x^7+3x^5-2x^2", "-5*x^7+3*x^5-2*x^2"] },
    { q: String.raw`Bo'lishni bajaring: $(14ab^2 - 21a^2b) : 7ab$. Javobni qavssiz yozing (yozish namunasi: $5b-4a$).`, a: ["2b-3a", "-3a+2b", "2*b-3*a"] },
    { q: String.raw`Fermer $(6x^2 + 4x)$ kg olmani $2x$ ta yashikka teng qilib joyladi. $x = 7$ bo'lganda har bir yashikda necha kilogramm olma bor?`, a: ["23"] },
    { q: String.raw`$(x^8 - 3x^6 + x^5) : x^3$ bo'linma qanday darajali ko'phad? Darajasini son bilan yozing.`, a: ["5"], hint: String.raw`Har bir hadni bo'lib, eng katta daraja ko'rsatkichini toping.` },
    { q: String.raw`$(6x^3 - 4x^2) : 2x$ ifodaning $x = 3$ dagi qiymatini toping.`, a: ["21"], hint: String.raw`Avval soddalashtiring, so'ng son qo'ying.` },
    { q: String.raw`$(20a^4 - 8a^3) : 4a^2$ ifodaning $a = -1$ dagi qiymatini toping.`, a: ["7"] },
    { q: String.raw`$(a^9 - a^8) : a^7 + (a^6 + a^5) : a^4$ ifodaning $a = 5$ dagi qiymatini toping.`, a: ["50"], hint: String.raw`Soddalashtirgandan keyin faqat bitta had qoladi.` },
    { q: String.raw`$(a^3b^4c^5 + a^5b^4c^3) : (a^3b^3c^3)$ ifodaning $a = 1$, $b = 2$, $c = -1$ dagi qiymatini toping.`, a: ["4"] },
    { q: String.raw`$(x^3y + 6xy^2) : (-xy) + (8x^3y - 8xy^2) : (-2xy)$ ifodaning $x = 2$, $y = -3$ dagi qiymatini toping.`, a: ["-14"] },
    { q: String.raw`$(1{,}8a^9 - 2{,}4a^8 + 3{,}6a^{15}) : 0{,}06a^5$ bo'linmada $a^{10}$ oldidagi koeffitsiyentni toping.`, a: ["60"], hint: String.raw`$3{,}6 : 0{,}06 = 360 : 6$.` },
    { q: String.raw`Soddalashtiring: $(2x^{11} - x^9) : x^7 - (8x^6 + 5x^4) : x^2$. Javobni darajalari kamayib boradigan tartibda yozing (daraja belgisi ^, masalan $-3x^4-2x^2$).`, a: ["-6x^4-6x^2", "-6*x^4-6*x^2"] },
    { q: String.raw`Tenglamani yeching: $(12x^2 - 8x) : 4x = 7$.`, a: ["3", "x=3"] },
    { q: String.raw`Tenglamani yeching: $(15x^3 + 10x^2) : 5x^2 = 17$.`, a: ["5", "x=5"] },
    { q: String.raw`Tenglamani yeching: $(14x^2 - 21x) : (-7x) = 11$.`, a: ["-4", "x=-4"] },
    { q: String.raw`Tenglamani yeching: $(x^5 + 2x^4) : x^4 + (6x^2 - 9x) : 3x = 14$.`, a: ["5", "x=5"] },
    { q: String.raw`$A \cdot 3x = 12x^3 - 6x^2$ tenglik to'g'ri bo'lishi uchun $A$ qanday ko'phad bo'lishi kerak? Javobni darajalari kamayib boradigan tartibda yozing (daraja belgisi ^, masalan $5x^2-3x$).`, a: ["4x^2-2x", "4*x^2-2*x"] },
    { q: String.raw`$6x^3 - 4x^2 + 2x$ ko'phad $2x$ birhadga bo'linadimi? ("ha" yoki "yo'q" deb yozing)`, a: ["ha"] },
    { q: String.raw`$x^2y + xy^2 - y$ ko'phad $xy$ birhadga bo'linadimi? ("ha" yoki "yo'q" deb yozing)`, a: ["yo'q", "yoq"], hint: String.raw`Har bir hadni alohida tekshiring.` },
    { q: String.raw`Burchak usulida bo'ling: $(x^2 - 7x + 10) : (x - 2)$. Javobni qavssiz yozing (yozish namunasi: $x+9$).`, a: ["x-5", "-5+x"] },
    { q: String.raw`Burchak usulida bo'ling: $(3x^2 + 10x + 8) : (x + 2)$. Javobni qavssiz yozing (yozish namunasi: $5x+2$).`, a: ["3x+4", "4+3x", "3*x+4"] },
    { q: String.raw`$(x^3 - 1) : (x - 1)$ bo'linmani toping va uning $x = 2$ dagi qiymatini yozing.`, a: ["7"], hint: String.raw`$x^3 - 1 = x^3 + 0x^2 + 0x - 1$ deb yozing.` },
    { q: String.raw`$x^2 + 2x + 10$ ni $x + 3$ ga bo'lgandagi qoldiqni toping.`, a: ["13"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $(10x^2 + 15x)$ sm², eni $5x$ sm. $x = 4$ bo'lganda uning bo'yi necha santimetr?`, a: ["11"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $(8a^3 + 12a^2)$ m², bo'yi $4a^2$ m. $a = 5$ bo'lganda uning eni necha metr?`, a: ["13"] },
    { q: String.raw`To'g'ri burchakli parallelepipedning hajmi $(10x^3 + 15x^2)$ sm³, asosining yuzi $5x^2$ sm². $x = 2$ bo'lganda uning balandligi necha santimetr?`, a: ["7"], hint: String.raw`Balandlik = hajm : asos yuzi.` },
    { q: String.raw`Avtobus $(12x^2 + 18x)$ km yo'lni $6x$ soatda bosib o'tdi. $x = 10$ bo'lganda uning tezligi necha km/h?`, a: ["23"] },
    { q: String.raw`$(24n^2 + 16n)$ ta konfet $8n$ ta bolaga teng bo'lib berildi. $n = 5$ bo'lganda har bir bola nechta konfet oldi?`, a: ["17"] },
    { q: String.raw`$5x$ ta bir xil daftar uchun $(15x^2 + 25x)$ ming so'm to'landi. $x = 3$ bo'lganda bitta daftar necha ming so'm turadi?`, a: ["14"] },
    { q: String.raw`Sinfdagi $3x$ o'quvchi jami $(9x^2 + 6x)$ tup daraxt ekdi, har biri teng miqdorda. $x = 4$ bo'lganda har bir o'quvchi necha tup daraxt ekkan?`, a: ["14"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $(10x^2 + 4x)$ sm², eni $2x$ sm. $x = 3$ bo'lganda uning perimetri necha santimetr?`, a: ["46"], hint: String.raw`Avval bo'yini toping, so'ng $P = 2(a + b)$.` },
    { q: String.raw`Noldan farqli istalgan $n$ son o'ylang. $(n^3 + 4n^2) : n^2 - n$ ifodani hisoblang. Natija har doim qanday son bo'ladi?`, a: ["4"] },
    { q: String.raw`★ $x^2 + kx + 12$ ko'phad $x + 3$ ga qoldiqsiz bo'linadi. $k$ ni toping.`, a: ["7", "k=7"], hint: String.raw`Burchak usulida bo'lib, qoldiqni nolga tenglang.` },
    { q: String.raw`★ $(2^{10} + 2^9 + 2^8) : 2^8$ ni hisoblang.`, a: ["7"] },
    { q: String.raw`★ $x^4 + x^3 + x^2 + x + 1$ ni $x - 1$ ga bo'lgandagi qoldiqni toping.`, a: ["5"], hint: String.raw`Darsdagi "Qiziqarli fakt"ni eslang.` },
    { q: String.raw`★ $n$ — natural son. $(x^{n+3} + x^{n+1}) : x^n$ ifodaning $x = 2$ dagi qiymatini toping.`, a: ["10"] }
  ],
  test: [
    { q: String.raw`Bo'lishni bajaring: $(12x + 8) : 4$.`, o: [String.raw`$3x + 2$`, String.raw`$3x + 8$`, String.raw`$12x + 2$`, String.raw`$3x$`], c: 0, e: String.raw`Har bir had 4 ga bo'linadi: $12x : 4 = 3x$, $8 : 4 = 2$. $3x + 8$ — ikkinchi hadni bo'lish esdan chiqqan.` },
    { q: String.raw`$(x^5 - x^3) : x^2$ ga teng ifodani toping.`, o: [String.raw`$x^7 - x^5$`, String.raw`$x^3 - x$`, String.raw`$x^3 - 1$`, String.raw`$x^{2{,}5} - x^{1{,}5}$`], c: 1, e: String.raw`Ko'rsatkichlar ayiriladi: $x^5 : x^2 = x^3$, $x^3 : x^2 = x$. Ko'rsatkichlarni qo'shish yoki bo'lish — xato.` },
    { q: String.raw`Ko'phadni birhadga bo'lish uchun nima qilish kerak?`, o: [String.raw`Faqat birinchi hadni birhadga bo'lish`, String.raw`Ko'phad hadlarini qo'shib, so'ng koeffitsiyentlarni bo'lish`, String.raw`Har bir hadni birhadga bo'lib, natijalarni qo'shish`, String.raw`Faqat koeffitsiyentlarni bo'lish, harflarni o'zgartirmaslik`], c: 2, e: String.raw`Qoida: ko'phadning har bir hadi birhadga bo'linadi va natijalar qo'shiladi.` },
    { q: String.raw`Bo'lishni bajaring: $(9a^3 - 6a^2) : (-3a)$.`, o: [String.raw`$-3a^2 - 2a$`, String.raw`$3a^2 - 2a$`, String.raw`$-3a + 2$`, String.raw`$-3a^2 + 2a$`], c: 3, e: String.raw`$9a^3 : (-3a) = -3a^2$, $-6a^2 : (-3a) = 2a$. Manfiy bo'luvchida har bir hadning ishorasi o'zgaradi.` },
    { q: String.raw`Quyidagi ko'phadlardan qaysi biri $x^2$ ga bo'linadi?`, o: [String.raw`$x^3 + x^2$`, String.raw`$x^3 + x$`, String.raw`$x^2 + 1$`, String.raw`$x^4 + 5$`], c: 0, e: String.raw`$(x^3 + x^2) : x^2 = x + 1$. Qolganlarida $x$, $1$, $5$ hadlari $x^2$ ga bo'linmaydi.` },
    { q: String.raw`Tenglamani yeching: $(10x^2 - 15x) : 5x = 9$.`, o: [String.raw`$x = 3$`, String.raw`$x = 6$`, String.raw`$x = 12$`, String.raw`$x = 0$`], c: 1, e: String.raw`$2x - 3 = 9$, $2x = 12$, $x = 6$. $x = 0$ bo'lishi mumkin emas — nolga bo'linmaydi.` },
    { q: String.raw`$(8x^4 - 4x^3) : 4x^2$ ifodaning $x = -2$ dagi qiymatini toping.`, o: [String.raw`$6$`, String.raw`$-10$`, String.raw`$10$`, String.raw`$18$`], c: 2, e: String.raw`Ifoda $2x^2 - x$ ga teng. $x = -2$ da: $8 + 2 = 10$. 6 — $-x$ ning ishorasida xato.` },
    { q: String.raw`Burchak usulida bo'ling: $(x^2 + 8x + 15) : (x + 3)$.`, o: [String.raw`$x + 3$`, String.raw`$x + 8$`, String.raw`$x + 11$`, String.raw`$x + 5$`], c: 3, e: String.raw`$x^2 : x = x$, ayirgandan keyin $5x + 15$; $5x : x = 5$, qoldiq 0. Tekshirish: $(x + 3)(x + 5) = x^2 + 8x + 15$.` },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $(12x^2 + 8x)$ sm², eni $4x$ sm. $x = 5$ bo'lganda uning bo'yi necha santimetr?`, o: [String.raw`17 sm`, String.raw`23 sm`, String.raw`15 sm`, String.raw`340 sm`], c: 0, e: String.raw`Bo'yi $(12x^2 + 8x) : 4x = 3x + 2$; $x = 5$ da $17$ sm. Tekshirish: eni 20 sm, yuzi $300 + 40 = 340$, $20 \cdot 17 = 340$.` },
    { q: String.raw`127 ta konfetni 11 ta bolaga teng bo'lishdi. $127 = 10^2 + 2 \cdot 10 + 7$ va $11 = 10 + 1$ ekanini hisobga olib, $(n^2 + 2n + 7) : (n + 1)$ ni bajaring. Har bir bolaga nechta konfet tegadi va nechta ortib qoladi?`, o: [String.raw`10 ta, 17 ta ortadi`, String.raw`11 ta, 6 ta ortadi`, String.raw`11 ta, 7 ta ortadi`, String.raw`12 ta, qoldiq yo'q`], c: 1, e: String.raw`$n^2 + 2n + 7 = (n + 1)(n + 1) + 6$. $n = 10$ da: $127 = 11 \cdot 11 + 6$. Har biriga 11 ta, 6 ta ortadi.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Ko'phadlarni bo'lish" mavzusi, 50–51-betlar.`,
    String.raw`Muhammad ibn Muso al-Xorazmiy. "Al-kitob al-muxtasar fi hisob al-jabr val-muqobala", IX asr, Bag'dod.`,
    String.raw`As-Samav'al al-Mag'ribiy. "Al-Bohir fi-l-jabr" (Algebra bo'yicha yorqin kitob), XII asr.`,
    String.raw`A. G. Kurosh. "Oliy algebra kursi" — ko'phadlarni bo'lish va Bezu teoremasi.`
  ]
};
