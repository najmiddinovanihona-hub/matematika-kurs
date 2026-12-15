// 52-dars: Birhad: standart shakli, ko'paytirish va bo'lish
export default {
  n: 52,
  title: "Birhad: standart shakli, ko'paytirish va bo'lish",
  book: "A7, 34–36",
  goals: [
    "Bu darsdan keyin siz qaysi algebraik ifoda birhad ekanini aniqlay olasiz va birhadning koeffitsiyenti hamda darajasini topa olasiz.",
    "Bu darsdan keyin siz har qanday birhadni standart shaklga keltira olasiz: koeffitsiyent oldinda, harflar alifbo tartibida, har bir harf bir marta.",
    "Bu darsdan keyin siz birhadlarni ko'paytira va birhadni natural darajaga ko'tara olasiz.",
    "Bu darsdan keyin siz birhadni birhadga bo'la olasiz va natija qachon birhad bo'lmasligini tushuntira olasiz.",
    "Bu darsdan keyin siz birhadning son qiymatini qulay yo'l bilan — avval soddalashtirib, keyin harflar o'rniga son qo'yib — hisoblay olasiz."
  ],
  theory: String.raw`
<h3>Birhad — sonlar va harflarning faqat ko'paytmasidan tuzilgan ifoda</h3>
<p>Oldingi ikki darsda biz <b>daraja</b> bilan tanishdik: $a^n$ — $a$ sonini o'ziga $n$ marta ko'paytirish, va darajalarning xossalarini o'rgandik: $a^m \cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$. Endi bu bilimlarni ishga solamiz. Algebrada eng ko'p uchraydigan «g'isht» — <b>birhad</b>. Undan keyin ko'phadlar quriladi, ko'phadlar bilan esa tenglamalar va formulalar. Shuning uchun birhad bilan ishlashni puxta o'rganish keyingi barcha mavzularning poydevori.</p>
<p>Bir misoldan boshlaylik. Yuk mashinasining yukxonasi to'g'ri burchakli parallelepiped shaklida, uning bo'yi $a$, eni $b$, balandligi $c$. Yukxonaning hajmi</p>
<p>$$V = a \cdot b \cdot c,$$</p>
<p>buni qisqacha $abc$ deb yozamiz. Bu ifodada qo'shish ham, ayirish ham yo'q — faqat <b>ko'paytirish</b>. Xuddi shunday, kvadratning yuzi $a^2$, kubning hajmi $a^3$, to'g'ri to'rtburchakning yuzi $ab$, bir xil narxdagi $5$ ta daftar narxi $5x$ — bularning hammasi birhadlar.</p>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Yukxona: bo'yi a, eni b, balandligi c bo'lgan parallelepiped, hajmi abc"><polygon points="80,100 340,100 420,50 160,50" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><polygon points="340,100 420,50 420,170 340,220" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="80" y="100" width="260" height="120" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="248" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="middle">a</text><text x="398" y="214" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="middle">b</text><text x="60" y="166" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="middle">c</text><text x="210" y="168" fill="var(--red)" font-size="28" font-weight="800" text-anchor="middle">V = abc</text></svg><figcaption>Yukxonaning hajmi $V = abc$ — uchta harfiy ko'paytuvchidan iborat birhad.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Sonlar, harflar va ularning natural darajalarining <b>faqat ko'paytmasidan</b> iborat algebraik ifoda <b>birhad</b> deyiladi.</div>
<p>Masalan, quyidagilar birhadlar:</p>
<p>$$5, \qquad 2a, \qquad \tfrac{7}{9}ab^3, \qquad 5ab \cdot 5c, \qquad -2a, \qquad (-4)bc^2, \qquad x, \qquad -0{,}7xy^2.$$</p>
<p>E'tibor bering: yolg'iz son ($5$) ham, yolg'iz harf ($x$) ham birhad hisoblanadi — bu «bitta ko'paytuvchidan iborat ko'paytma». Quyidagilar esa birhad <b>emas</b>:</p>
<table class="tbl">
<tr><th>Ifoda</th><th>Birhadmi?</th><th>Sababi</th></tr>
<tr><td>$3{,}4x^2y$</td><td>ha</td><td>son va harflar ko'paytmasi</td></tr>
<tr><td>$a \cdot (-0{,}8)$</td><td>ha</td><td>son va harf ko'paytmasi (standart shaklda $-0{,}8a$)</td></tr>
<tr><td>$x^2 \cdot x$</td><td>ha</td><td>harflar ko'paytmasi (standart shaklda $x^3$)</td></tr>
<tr><td>$x^2 + x$</td><td>yo'q</td><td>qo'shish amali bor — bu ikki hadning yig'indisi</td></tr>
<tr><td>$a - b$</td><td>yo'q</td><td>ayirish amali bor</td></tr>
<tr><td>$2(x + y)^2$</td><td>yo'q</td><td>qavs ichida yig'indi bor</td></tr>
<tr><td>$\dfrac{5}{x}$</td><td>yo'q</td><td>harfga bo'lish bor (harf maxrajda)</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> «Birhad» so'zi «bitta had» degani. Ifodada $+$ yoki $-$ bilan ajralgan bir nechta qism bo'lsa, u birhad emas (bunday ifoda keyingi darsda o'rganiladigan <b>ko'phad</b> bo'ladi). Songa bo'lish mumkin: $\frac{a}{2} = \frac{1}{2}a$ — birhad. Harfga bo'lish esa mumkin emas.</div>

<h3>Koeffitsiyent — birhadning sonli ko'paytuvchisi</h3>
<p>Birhadda son ham, harflar ham bor. Ularning har biri o'z nomiga ega.</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Birhad tuzilishi: minus 4 koeffitsiyent, b va c o'zgaruvchilar, 2 daraja ko'rsatkichi"><text x="150" y="130" fill="var(--red)" font-size="64" font-weight="800" text-anchor="middle">−4</text><text x="270" y="130" fill="var(--blue2)" font-size="64" font-weight="800" text-anchor="middle">b</text><text x="345" y="130" fill="var(--blue2)" font-size="64" font-weight="800" text-anchor="middle">c</text><text x="385" y="92" fill="currentColor" font-size="36" font-weight="800" text-anchor="middle">2</text><line x1="150" y1="150" x2="120" y2="190" stroke="var(--red)" stroke-width="2"/><text x="110" y="214" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">koeffitsiyent</text><line x1="270" y1="150" x2="300" y2="190" stroke="var(--blue2)" stroke-width="2"/><line x1="345" y1="150" x2="315" y2="190" stroke="var(--blue2)" stroke-width="2"/><text x="308" y="214" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">o'zgaruvchilar</text><line x1="392" y1="70" x2="440" y2="40" stroke="currentColor" stroke-width="2"/><text x="470" y="34" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">daraja</text><text x="470" y="58" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ko'rsatkichi</text></svg><figcaption>$-4bc^2$ birhadining tuzilishi: koeffitsiyent $-4$, o'zgaruvchilar $b$ va $c$, $c$ ning daraja ko'rsatkichi $2$.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Birhad son va bir nechta harfning ko'paytmasidan iborat bo'lsa, harflar oldida turgan sonli ko'paytuvchi birhadning <b>koeffitsiyenti</b> deyiladi.</div>
<p>Odatda koeffitsiyent harflardan <b>oldin</b> yoziladi va son bilan harflar orasiga ko'paytirish belgisi qo'yilmaydi: $3 \cdot a \cdot b$ emas, $3ab$ deb yozamiz.</p>
<table class="tbl">
<tr><th>Birhad</th><th>Koeffitsiyent</th><th>Izoh</th></tr>
<tr><td>$100n$</td><td>$100$</td><td>oddiy holat</td></tr>
<tr><td>$-3ab$</td><td>$-3$</td><td>ishora koeffitsiyentga kiradi</td></tr>
<tr><td>$\frac{3}{4}a^7b$</td><td>$\frac{3}{4}$</td><td>kasr ham koeffitsiyent bo'la oladi</td></tr>
<tr><td>$px$</td><td>$1$</td><td>$px = 1 \cdot px$, birlik yozilmaydi</td></tr>
<tr><td>$-b$</td><td>$-1$</td><td>$-b = (-1) \cdot b$</td></tr>
<tr><td>$\frac{a}{5}$</td><td>$\frac{1}{5}$</td><td>$\frac{a}{5} = \frac{1}{5}a$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $x^3y$ ning koeffitsiyentini «yo'q» yoki «0» deyish. Aslida koeffitsiyent $1$: $x^3y = 1 \cdot x^3y$. Xuddi shunday $-a^2b$ ning koeffitsiyenti $-1$, nol emas! Agar koeffitsiyent $0$ bo'lganida, butun birhad $0$ ga teng bo'lar edi.</div>

<h3>Standart shakl — har bir birhadning «tartibli kiyimi»</h3>
<p>Bitta birhadni turlicha yozish mumkin: $6a \cdot 2b$, $2 \cdot a \cdot 6 \cdot b$, $b \cdot 12 \cdot a$ — bularning hammasi aslida bitta ifoda. Chalkashlik bo'lmasligi uchun matematiklar «yagona tartibli yozuv»ga kelishgan.</p>
<div class="box def"><b>Ta'rif.</b> Birhad <b>standart shaklda</b> yozilgan deyiladi, agar unda: 1) faqat bitta sonli ko'paytuvchi (koeffitsiyent) bo'lsa va u birinchi o'rinda yozilsa; 2) har bir harf faqat <b>bir marta</b> (daraja ko'rinishida) qatnashsa. Odatda harflar <b>alifbo tartibida</b> yoziladi.</div>
<p>Masalan, $12ab$, $-3a^2x^3y^5$, $\frac{6}{5}a^2b^2c$ — standart shaklda. $6a \cdot 2b$ esa standart shaklda emas (ikkita son bor), $x^2 x$ ham emas ($x$ ikki marta uchraydi), $-bca$ esa standart shaklda, lekin harflar alifbo tartibida emas — uni $-abc$ deb yozish ma'qul.</p>
<div class="box rule"><b>Qoida.</b> Birhadni standart shaklga keltirish uchun: 1) barcha <b>sonli ko'paytuvchilarni</b> bir joyga yig'ib, ko'paytiramiz — bu koeffitsiyent bo'ladi; 2) <b>bir xil harflarni</b> guruhlab, $a^m \cdot a^n = a^{m+n}$ xossasi bilan bitta darajaga aylantiramiz; 3) koeffitsiyentni oldinga, harflarni alifbo tartibida yozamiz.</div>
<p>Bu qoida ko'paytirishning o'rin almashtirish va guruhlash qonunlariga asoslangan: ko'paytuvchilarning o'rnini istalgancha almashtirsak ham, ko'paytma o'zgarmaydi.</p>
<div class="box ex"><b>1-misol.</b> $6a \cdot 2b$ ni standart shaklga keltiring.
<ol class="steps">
<li>Ko'paytuvchilarni qayta tartiblaymiz: $6 \cdot 2 \cdot a \cdot b$.</li>
<li>Sonlarni ko'paytiramiz: $6 \cdot 2 = 12$.</li>
<li>Natija: $12ab$.</li>
</ol>
<p><b>Javob:</b> $12ab$.</p></div>
<div class="box ex"><b>2-misol.</b> $-0{,}1a \cdot (-10b)$ ni standart shaklga keltiring.
<ol class="steps">
<li>Sonlar: $(-0{,}1) \cdot (-10) = 1$ (ikkita manfiy son — ko'paytma musbat).</li>
<li>Harflar: $a \cdot b = ab$.</li>
<li>$1 \cdot ab = ab$ — birlik koeffitsiyent yozilmaydi.</li>
</ol>
<p><b>Javob:</b> $ab$.</p></div>
<div class="box ex"><b>3-misol.</b> $\frac{1}{2}a \cdot \left(-\frac{4}{5}b^2\right) \cdot 3ac$ ni standart shaklga keltiring.
<ol class="steps">
<li>Sonlar: $\frac{1}{2} \cdot \left(-\frac{4}{5}\right) \cdot 3 = -\frac{12}{10} = -\frac{6}{5}$.</li>
<li>$a$ harflari: $a \cdot a = a^2$; $b$: $b^2$; $c$: $c$.</li>
<li>Natija: $-\frac{6}{5}a^2b^2c$.</li>
</ol>
<p><b>Javob:</b> $-\frac{6}{5}a^2b^2c$.</p></div>
<div class="box ex"><b>4-misol.</b> $5ab \cdot 0{,}7bc \cdot 40ac$ ni standart shaklga keltiring.
<ol class="steps">
<li>Sonlar: $5 \cdot 0{,}7 \cdot 40 = 3{,}5 \cdot 40 = 140$.</li>
<li>$a \cdot a = a^2$, $\; b \cdot b = b^2$, $\; c \cdot c = c^2$.</li>
<li>Natija: $140a^2b^2c^2$.</li>
</ol>
<p><b>Javob:</b> $140a^2b^2c^2$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ishorani aniqlashning tez yo'li: manfiy ko'paytuvchilarni sanang. Ularning soni <b>juft</b> bo'lsa koeffitsiyent musbat, <b>toq</b> bo'lsa manfiy.</div>

<h3>Birhadning darajasi — barcha daraja ko'rsatkichlarining yig'indisi</h3>
<div class="box def"><b>Ta'rif.</b> Standart shakldagi birhadning <b>darajasi</b> deb undagi barcha harflar daraja ko'rsatkichlarining yig'indisiga aytiladi. Noldan farqli sonning (harfsiz birhadning) darajasi $0$ ga teng.</div>
<table class="tbl">
<tr><th>Birhad</th><th>Hisob</th><th>Darajasi</th></tr>
<tr><td>$-4bc^2$</td><td>$1 + 2$</td><td>$3$</td></tr>
<tr><td>$7x^2y^5$</td><td>$2 + 5$</td><td>$7$</td></tr>
<tr><td>$12a^3b^5c^4d$</td><td>$3 + 5 + 4 + 1$</td><td>$13$</td></tr>
<tr><td>$5x$</td><td>$1$</td><td>$1$</td></tr>
<tr><td>$-9$</td><td>harf yo'q</td><td>$0$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Daraja ko'rsatkichi yozilmagan harfni sanamaslik. $-4bc^2$ da $b$ ning ko'rsatkichi $1$ ($b = b^1$), shuning uchun darajasi $2$ emas, $3$. Yana bir xato — koeffitsiyentni darajaga qo'shish: $7x^2y^5$ ning darajasi $14$ emas, $7$; koeffitsiyent darajaga ta'sir qilmaydi.</div>
<p>Darajani faqat standart shakldagi birhad uchun hisoblash xavfsiz. Masalan, $x^2 \cdot x$ ni avval $x^3$ ga keltiramiz — darajasi $3$.</p>

<h3>Birhadlarni ko'paytirish: koeffitsiyentlar ko'paytiriladi, ko'rsatkichlar qo'shiladi</h3>
<p>Ikki birhadning ko'paytmasi yana birhad bo'ladi: ikkita «faqat ko'paytma»ni ko'paytirsak, yana «faqat ko'paytma» chiqadi. Demak birhadlarni ko'paytirish — bu oddiygina nostandart birhadni standart shaklga keltirish.</p>
<div class="box rule"><b>Qoida.</b> Birhadlarni ko'paytirish uchun: 1) ularning <b>koeffitsiyentlarini ko'paytiramiz</b>; 2) bir xil harflarning <b>daraja ko'rsatkichlarini qo'shamiz</b>; 3) faqat bitta ko'paytuvchida bor harfni o'zgarishsiz ko'chiramiz.</div>
<p>$$(4a^2bc^3) \cdot (3ab^4cd) = (4 \cdot 3) \cdot a^{2+1} \cdot b^{1+4} \cdot c^{3+1} \cdot d = 12a^3b^5c^4d.$$</p>
<p>Ko'paytirishning geometrik ma'nosini to'g'ri to'rtburchak yordamida ko'rish mumkin. Tomonlari $3a$ va $4b$ bo'lgan to'g'ri to'rtburchakni $a \times b$ o'lchamli kichik to'g'ri to'rtburchaklarga bo'lsak, ular $3 \cdot 4 = 12$ ta chiqadi. Demak yuz $3a \cdot 4b = 12ab$.</p>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Tomonlari 3a va 4b bo'lgan to'g'ri to'rtburchak 12 ta ab bo'lakka bo'lingan"><rect x="100" y="30" width="300" height="220" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="200" y1="30" x2="200" y2="250" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="30" x2="300" y2="250" stroke="currentColor" stroke-width="1.5"/><line x1="100" y1="85" x2="400" y2="85" stroke="currentColor" stroke-width="1.5"/><line x1="100" y1="140" x2="400" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="100" y1="195" x2="400" y2="195" stroke="currentColor" stroke-width="1.5"/><text x="150" y="63" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="250" y="63" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="350" y="63" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="150" y="118" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="250" y="118" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="350" y="118" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="150" y="173" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="250" y="173" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="350" y="173" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="150" y="228" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="250" y="228" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="350" y="228" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="250" y="284" fill="var(--red)" font-size="22" font-weight="800" text-anchor="middle">3a</text><text x="62" y="146" fill="var(--red)" font-size="22" font-weight="800" text-anchor="middle">4b</text><text x="465" y="146" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">= 12ab</text></svg><figcaption>$3a \cdot 4b = 12ab$: to'g'ri to'rtburchak $12$ ta $ab$ bo'lakdan iborat.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> $(-4xy) \cdot (-5x^2y^2)$ ni ko'paytiring.
<ol class="steps">
<li>Koeffitsiyentlar: $(-4) \cdot (-5) = 20$.</li>
<li>$x \cdot x^2 = x^{1+2} = x^3$; $\; y \cdot y^2 = y^3$.</li>
</ol>
<p><b>Javob:</b> $20x^3y^3$.</p></div>
<div class="box ex"><b>6-misol.</b> $(2{,}5a^8) \cdot (-4a^9)$ ni ko'paytiring.
<ol class="steps">
<li>Koeffitsiyentlar: $2{,}5 \cdot (-4) = -10$.</li>
<li>$a^8 \cdot a^9 = a^{17}$.</li>
</ol>
<p><b>Javob:</b> $-10a^{17}$.</p></div>
<div class="box ex"><b>7-misol.</b> $(-5a^4) \cdot (0{,}2b^3) \cdot (-8a^5b^7)$ ni ko'paytiring.
<ol class="steps">
<li>Koeffitsiyentlar: $(-5) \cdot 0{,}2 \cdot (-8) = (-1) \cdot (-8) = 8$.</li>
<li>$a^4 \cdot a^5 = a^9$; $\; b^3 \cdot b^7 = b^{10}$.</li>
</ol>
<p><b>Javob:</b> $8a^9b^{10}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ko'paytirishda daraja ko'rsatkichlarini <b>ko'paytirish</b>: $a^2 \cdot a^3 = a^6$ — xato! $a^2 \cdot a^3 = (a \cdot a)(a \cdot a \cdot a) = a^5$. Ko'rsatkichlar <b>qo'shiladi</b>. Yana bir xato — koeffitsiyentlarni qo'shish: $3a \cdot 4b = 7ab$ — xato, to'g'risi $12ab$.</div>

<h3>Birhadni darajaga ko'tarish: har bir ko'paytuvchi darajaga ko'tariladi</h3>
<p>Birhad ko'paytma bo'lgani uchun uni darajaga ko'tarishda $(ab)^n = a^n b^n$ va $(a^m)^n = a^{mn}$ xossalaridan foydalanamiz.</p>
<div class="box rule"><b>Qoida.</b> Birhadni $n$-darajaga ko'tarish uchun koeffitsiyentni $n$-darajaga ko'taramiz, har bir harfning daraja ko'rsatkichini esa $n$ ga <b>ko'paytiramiz</b>: $(ka^pb^q)^n = k^n a^{pn} b^{qn}$.</div>
<p>Masalan: $(3a^2b)^2 = 9a^4b^2$, $\;(-2x^3)^3 = -8x^9$, $\;(-a)^4 = a^4$, $\;(-a)^5 = -a^5$.</p>
<div class="box ex"><b>8-misol.</b> $(-5a)^3 \cdot (-4a)$ ni soddalashtiring.
<ol class="steps">
<li>Avval darajaga ko'taramiz: $(-5a)^3 = (-5)^3a^3 = -125a^3$ (toq daraja — ishora saqlanadi).</li>
<li>Ko'paytiramiz: $(-125a^3) \cdot (-4a) = 500a^4$.</li>
</ol>
<p><b>Javob:</b> $500a^4$.</p></div>
<div class="box ex"><b>9-misol.</b> $(-2a^2b)^2 \cdot (-2ab^2)^3$ ni soddalashtiring.
<ol class="steps">
<li>$(-2a^2b)^2 = 4a^4b^2$ (juft daraja — natija musbat).</li>
<li>$(-2ab^2)^3 = -8a^3b^6$.</li>
<li>$4a^4b^2 \cdot (-8a^3b^6) = -32a^7b^8$.</li>
</ol>
<p><b>Javob:</b> $-32a^7b^8$.</p></div>
<div class="box ex"><b>10-misol.</b> $25a^8b^{10}$ ni birhadning kvadrati shaklida yozing.
<ol class="steps">
<li>$25 = 5^2$, $\;a^8 = (a^4)^2$, $\;b^{10} = (b^5)^2$.</li>
<li>Demak $25a^8b^{10} = (5a^4b^5)^2$. Tekshiruv: $(5a^4b^5)^2 = 25a^8b^{10}$.</li>
</ol>
<p><b>Javob:</b> $(5a^4b^5)^2$ (yoki $(-5a^4b^5)^2$ ham to'g'ri).</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Darajaga ko'tarishda koeffitsiyentni unutish: $(3a)^2 = 3a^2$ — xato! Qavs ichidagi <b>hamma narsa</b> darajaga ko'tariladi: $(3a)^2 = 9a^2$. Ammo $-a^2$ va $(-a)^2$ ni farqlang: $-a^2$ da faqat $a$ kvadratga ko'tariladi, $(-a)^2 = a^2$.</div>

<h3>Birhadni birhadga bo'lish: koeffitsiyentlar bo'linadi, ko'rsatkichlar ayiriladi</h3>
<p>Bo'lish — ko'paytirishga teskari amal. Agar $12a^3b^5 : 4ab^2$ ni topmoqchi bo'lsak, $4ab^2$ ga ko'paytirganda $12a^3b^5$ beradigan birhadni izlaymiz. Bu $3a^2b^3$, chunki $4ab^2 \cdot 3a^2b^3 = 12a^3b^5$.</p>
<div class="box rule"><b>Qoida.</b> Birhadni birhadga bo'lish uchun: 1) bo'linuvchining koeffitsiyentini bo'luvchining koeffitsiyentiga <b>bo'lamiz</b>; 2) bo'linuvchidagi har bir harfning daraja ko'rsatkichidan bo'luvchidagi shu harfning ko'rsatkichini <b>ayiramiz</b> ($a^m : a^n = a^{m-n}$); 3) bo'luvchida bo'lmagan harflar o'zgarishsiz qoladi. Harflar noldan farqli deb hisoblanadi.</div>
<p>$$(3a^4b^3c) : (2ab^2) = (3 : 2) \cdot (a^4 : a) \cdot (b^3 : b^2) \cdot c = 1{,}5a^3bc = \tfrac{3}{2}a^3bc.$$</p>
<p>Bo'lishni kasr ko'rinishida yozib, qisqartirish ham qulay. Har bir darajani ko'paytuvchilarga yoyib, surat va maxrajdagi bir xil ko'paytuvchilarni qisqartiramiz:</p>
<figure class="fig"><svg viewBox="0 0 620 220" role="img" aria-label="a to'rtinchi daraja b kub c ni a b kvadratga bo'lish: bir xil ko'paytuvchilar qisqaradi"><text x="60" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">3</text><text x="120" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">a</text><text x="142.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="165" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">a</text><text x="187.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="210" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">a</text><text x="232.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="255" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">a</text><text x="277.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="300" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">b</text><text x="322.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="345" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">b</text><text x="367.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="390" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">b</text><text x="412.5" y="70" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="435" y="70" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">c</text><text x="60" y="145" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">2</text><text x="120" y="145" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">a</text><text x="300" y="145" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">b</text><text x="322.5" y="145" fill="var(--line)" font-size="28" font-weight="800" text-anchor="middle">·</text><text x="345" y="145" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">b</text><line x1="40" y1="95" x2="460" y2="95" stroke="currentColor" stroke-width="3"/><line x1="108" y1="78" x2="132" y2="46" stroke="var(--red)" stroke-width="3"/><line x1="108" y1="153" x2="132" y2="121" stroke="var(--red)" stroke-width="3"/><line x1="288" y1="78" x2="312" y2="46" stroke="var(--red)" stroke-width="3"/><line x1="288" y1="153" x2="312" y2="121" stroke="var(--red)" stroke-width="3"/><line x1="333" y1="78" x2="357" y2="46" stroke="var(--red)" stroke-width="3"/><line x1="333" y1="153" x2="357" y2="121" stroke="var(--red)" stroke-width="3"/><text x="475" y="104" fill="var(--blue2)" font-size="26" font-weight="800">= 1,5a³bc</text><text x="280" y="200" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">bir xil ko'paytuvchilar qisqaradi</text></svg><figcaption>Suratdagi to'rtta $a$ dan bittasi, uchta $b$ dan ikkitasi qisqaradi: $a^3$ va $b$ qoladi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> $(36a^7) : (18a^3)$ ni bajaring.
<ol class="steps">
<li>Koeffitsiyentlar: $36 : 18 = 2$.</li>
<li>$a^7 : a^3 = a^{7-3} = a^4$.</li>
</ol>
<p><b>Javob:</b> $2a^4$.</p></div>
<div class="box ex"><b>12-misol.</b> $(1{,}2a^9b^7) : (-0{,}6a^5b^3)$ ni bajaring.
<ol class="steps">
<li>Koeffitsiyentlar: $1{,}2 : (-0{,}6) = -2$.</li>
<li>$a^9 : a^5 = a^4$; $\; b^7 : b^3 = b^4$.</li>
</ol>
<p><b>Javob:</b> $-2a^4b^4$.</p></div>
<div class="box ex"><b>13-misol.</b> $(-6c) : (-4c)$ ni bajaring.
<ol class="steps">
<li>Koeffitsiyentlar: $(-6) : (-4) = 1{,}5$.</li>
<li>$c : c = c^{1-1} = c^0 = 1$ — harf butunlay qisqaradi.</li>
</ol>
<p><b>Javob:</b> $1{,}5$ (ya'ni $\frac{3}{2}$) — natija oddiy son, u ham birhad.</p></div>
<div class="box tip"><b>Izoh.</b> Bo'lish natijasi har doim ham birhad bo'lavermaydi. Agar bo'luvchidagi biror harfning daraja ko'rsatkichi bo'linuvchidagidan <b>katta</b> bo'lsa yoki bo'luvchida bo'linuvchida yo'q harf bo'lsa, natija birhad bo'lmaydi. Masalan, $a^2 : a^5 = \frac{1}{a^3}$ — bu harf maxrajda turgan kasr, birhad emas. $6x : (2y) = \frac{3x}{y}$ ham birhad emas.</div>

<h3>Birhadning son qiymati: avval soddalashtiring, keyin hisoblang</h3>
<p>Birhadning son qiymatini topishda shoshilib harflar o'rniga darhol son qo'yish shart emas. Ancha qulayroq yo'l — avval birhadni <b>standart shaklga</b> keltirib, keyin hisoblash: ko'paytuvchilar kamayadi, xatoga yo'l qolmaydi.</p>
<div class="box ex"><b>14-misol.</b> $\frac{1}{2}a^2 \cdot 4a^3b$ ning $a = 3$, $b = -2$ dagi qiymatini toping.
<ol class="steps">
<li>Soddalashtiramiz: $\frac{1}{2} \cdot 4 = 2$, $\;a^2 \cdot a^3 = a^5$: birhad $2a^5b$.</li>
<li>Qo'yamiz: $2 \cdot 3^5 \cdot (-2) = 2 \cdot 243 \cdot (-2) = -972$.</li>
</ol>
<p><b>Javob:</b> $-972$.</p></div>
<div class="box ex"><b>15-misol.</b> $5a^2 \cdot \frac{8}{25}b^2 \cdot 1\frac{1}{4}ab$ ning $a = 2$, $b = 5$ dagi qiymatini toping.
<ol class="steps">
<li>Koeffitsiyent: $5 \cdot \frac{8}{25} \cdot \frac{5}{4} = \frac{200}{100} = 2$.</li>
<li>Harflar: $a^2 \cdot a = a^3$, $\;b^2 \cdot b = b^3$. Birhad: $2a^3b^3$.</li>
<li>Qo'yamiz: $2 \cdot 2^3 \cdot 5^3 = 2 \cdot 8 \cdot 125 = 2\,000$.</li>
</ol>
<p><b>Javob:</b> $2\,000$.</p></div>
<div class="box ex"><b>16-misol.</b> $0{,}2x^{10}y \cdot 0{,}4x^7y^3$ ning $x = -1$, $y = -5$ dagi qiymatini toping.
<ol class="steps">
<li>Soddalashtiramiz: $0{,}08x^{17}y^4$.</li>
<li>$(-1)^{17} = -1$ (toq daraja), $(-5)^4 = 625$ (juft daraja).</li>
<li>$0{,}08 \cdot (-1) \cdot 625 = -50$.</li>
</ol>
<p><b>Javob:</b> $-50$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Manfiy sonning juft darajasi musbat, toq darajasi manfiy: $(-2)^4 = 16$, $(-2)^5 = -32$. $(-1)$ ning istalgan juft darajasi $1$, toq darajasi $-1$.</div>

<h3>Tarixdan va hayotda: harflar qanday qilib sonlarni almashtirdi</h3>
<div class="box fact"><b>Tarixdan.</b> Uzoq vaqt davomida algebra so'z bilan yozilgan. Noma'lum va ma'lum kattaliklarni <b>harflar</b> bilan belgilashni XVI asrda fransuz matematigi <b>Fransua Viyet</b> (1540–1603) tizimli qo'llay boshladi — shuning uchun uni «algebra harflarining otasi» deyishadi. Darajani hozirgi ko'rinishda — harfning yuqorisiga kichik raqam bilan ($a^3$) — yozishni esa <b>Rene Dekart</b> 1637-yilda chop etilgan «Geometriya» asarida ommalashtirdi.</div>
<p>Harfiy yozuvning kuchi shundaki, bitta birhad cheksiz ko'p hisoblashni o'z ichiga oladi. Masalan, $V = abc$ formulasi istalgan quti, xona yoki akvariumning hajmini beradi — faqat o'lchamlarni qo'yish kifoya.</p>
<div class="box fact"><b>Hayotda.</b> Fizika va texnikadagi ko'plab formulalar birhaddir: doira yuzi $S = \pi r^2$, kub hajmi $V = a^3$, kvadrat yuzi $S = a^2$, Eynshteynning mashhur formulasi $E = mc^2$. Bunday formulalarda bir kattalik necha marta ortsa, natija qanday o'zgarishini darhol ko'rish mumkin: kubning qirrasi $2$ marta ortsa, hajmi $(2a)^3 = 8a^3$, ya'ni $8$ marta ortadi.</div>
<div class="box ex"><b>17-misol.</b> Qutining o'lchamlari $2x$, $3x$ va $4y$. Uning hajmini birhad ko'rinishida yozing va $x = 2$, $y = 5$ da hisoblang.
<ol class="steps">
<li>$V = 2x \cdot 3x \cdot 4y = 24x^2y$.</li>
<li>$V = 24 \cdot 2^2 \cdot 5 = 24 \cdot 4 \cdot 5 = 480$.</li>
</ol>
<p><b>Javob:</b> $24x^2y$; $480$.</p></div>
<div class="box ex"><b>18-misol.</b> To'g'ri to'rtburchakning yuzi $24a^3b^2$, bir tomoni $6a^2b$. Ikkinchi tomonini toping.
<ol class="steps">
<li>Ikkinchi tomon = yuz : birinchi tomon.</li>
<li>$24a^3b^2 : 6a^2b = 4ab$.</li>
<li>Tekshiruv: $6a^2b \cdot 4ab = 24a^3b^2$.</li>
</ol>
<p><b>Javob:</b> $4ab$.</p></div>

<h3>Xulosa</h3>
<ul>
<li><b>Birhad</b> — sonlar, harflar va ularning natural darajalarining faqat ko'paytmasi. Yig'indi, ayirma va harfga bo'lish bo'lsa — birhad emas.</li>
<li><b>Koeffitsiyent</b> — birhadning sonli ko'paytuvchisi: $x^3y$ da $1$, $-b$ da $-1$.</li>
<li><b>Standart shakl:</b> bitta koeffitsiyent oldinda, har bir harf bir marta, alifbo tartibida.</li>
<li><b>Darajasi</b> — harflar daraja ko'rsatkichlarining yig'indisi; noldan farqli sonning darajasi $0$.</li>
<li><b>Ko'paytirish:</b> koeffitsiyentlar ko'paytiriladi, bir xil harflarning ko'rsatkichlari qo'shiladi.</li>
<li><b>Darajaga ko'tarish:</b> $(ka^p)^n = k^n a^{pn}$ — koeffitsiyent darajaga ko'tariladi, ko'rsatkichlar $n$ ga ko'paytiriladi.</li>
<li><b>Bo'lish:</b> koeffitsiyentlar bo'linadi, ko'rsatkichlar ayiriladi; bo'luvchidagi ko'rsatkich katta bo'lsa — natija birhad emas.</li>
<li>Son qiymatini topishda avval standart shaklga keltiring, keyin harflar o'rniga son qo'ying.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Quyidagilardan qaysilari birhad? 1) $3{,}4x^2y$; 2) $-0{,}7xy^2$; 3) $a(-0{,}8)$; 4) $x^2 + x$; 5) $x^2x$; 6) $-\frac{3}{4}n^3pn^2$; 7) $a - b$; 8) $2(x + y)^2$.`,
      steps: String.raw`<ol class="steps"><li>1), 2) — son va harflar ko'paytmasi: birhad.</li><li>3) $a \cdot (-0{,}8) = -0{,}8a$ — birhad.</li><li>4) va 7) — qo'shish yoki ayirish bor: birhad emas.</li><li>5) $x^2x = x^3$ — birhad; 6) $-\frac{3}{4}n^5p$ — birhad.</li><li>8) qavs ichida yig'indi bor — birhad emas.</li></ol>`,
      a: String.raw`1, 2, 3, 5, 6` },
    { q: String.raw`Birhadlarning koeffitsiyenti va darajasini toping: a) $-4bc^2$; b) $x^3y$; c) $-a^2b^5$; d) $\frac{3}{4}a^7b$.`,
      steps: String.raw`<ol class="steps"><li>a) koeffitsiyent $-4$, daraja $1 + 2 = 3$.</li><li>b) koeffitsiyent $1$, daraja $3 + 1 = 4$.</li><li>c) koeffitsiyent $-1$, daraja $2 + 5 = 7$.</li><li>d) koeffitsiyent $\frac{3}{4}$, daraja $7 + 1 = 8$.</li></ol>`,
      a: String.raw`a) $-4$; 3 &nbsp; b) $1$; 4 &nbsp; c) $-1$; 7 &nbsp; d) $\frac{3}{4}$; 8` },
    { q: String.raw`Standart shaklga keltiring: $5ab \cdot 0{,}7bc \cdot 40ac$.`,
      steps: String.raw`<ol class="steps"><li>Sonlar: $5 \cdot 0{,}7 \cdot 40 = 140$.</li><li>$a \cdot a = a^2$, $b \cdot b = b^2$, $c \cdot c = c^2$.</li></ol>`,
      a: String.raw`$140a^2b^2c^2$` },
    { q: String.raw`Standart shaklga keltiring va darajasini toping: $-x^3y \cdot 3a^2y^4$.`,
      steps: String.raw`<ol class="steps"><li>Sonlar: $(-1) \cdot 3 = -3$.</li><li>Harflar alifbo tartibida: $a^2$, $x^3$, $y \cdot y^4 = y^5$.</li><li>Natija: $-3a^2x^3y^5$; darajasi $2 + 3 + 5 = 10$.</li></ol>`,
      a: String.raw`$-3a^2x^3y^5$; daraja 10` },
    { q: String.raw`Ko'paytiring: $(-4xy) \cdot (-5x^2y^2)$.`,
      steps: String.raw`<ol class="steps"><li>Koeffitsiyentlar: $(-4)(-5) = 20$.</li><li>$x \cdot x^2 = x^3$, $y \cdot y^2 = y^3$.</li></ol>`,
      a: String.raw`$20x^3y^3$` },
    { q: String.raw`Soddalashtiring: $(-5a)^3 \cdot (-4a)$.`,
      steps: String.raw`<ol class="steps"><li>$(-5a)^3 = -125a^3$.</li><li>$(-125a^3)(-4a) = 500a^4$.</li></ol>`,
      a: String.raw`$500a^4$` },
    { q: String.raw`Soddalashtiring: $(-2a^2b)^2 \cdot (-2ab^2)^3$.`,
      steps: String.raw`<ol class="steps"><li>$(-2a^2b)^2 = 4a^4b^2$.</li><li>$(-2ab^2)^3 = -8a^3b^6$.</li><li>$4 \cdot (-8) = -32$; $a^{4+3} = a^7$; $b^{2+6} = b^8$.</li></ol>`,
      a: String.raw`$-32a^7b^8$` },
    { q: String.raw`Bo'ling: $(1{,}2a^9b^7) : (-0{,}6a^5b^3)$.`,
      steps: String.raw`<ol class="steps"><li>$1{,}2 : (-0{,}6) = -2$.</li><li>$a^{9-5} = a^4$, $b^{7-3} = b^4$.</li></ol>`,
      a: String.raw`$-2a^4b^4$` },
    { q: String.raw`Bo'ling: $(3a^4b^3c) : (2ab^2)$.`,
      steps: String.raw`<ol class="steps"><li>$3 : 2 = 1{,}5$.</li><li>$a^{4-1} = a^3$, $b^{3-2} = b$, $c$ o'zgarishsiz qoladi.</li></ol>`,
      a: String.raw`$1{,}5a^3bc$` },
    { q: String.raw`$36a^{10}b^{12}c^{16}$ ni birhadning kvadrati shaklida yozing.`,
      steps: String.raw`<ol class="steps"><li>$36 = 6^2$; $a^{10} = (a^5)^2$; $b^{12} = (b^6)^2$; $c^{16} = (c^8)^2$.</li><li>Demak $36a^{10}b^{12}c^{16} = (6a^5b^6c^8)^2$.</li></ol>`,
      a: String.raw`$(6a^5b^6c^8)^2$` },
    { q: String.raw`$5a^2 \cdot \frac{8}{25}b^2 \cdot 1\frac{1}{4}ab$ birhadni standart shaklga keltirib, $a = 2$, $b = 5$ dagi qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>Koeffitsiyent: $5 \cdot \frac{8}{25} \cdot \frac{5}{4} = 2$.</li><li>Birhad: $2a^3b^3$.</li><li>$2 \cdot 8 \cdot 125 = 2\,000$.</li></ol>`,
      a: String.raw`$2\,000$` }
  ],
  homework: [
    { q: String.raw`$-3ab^2c$ birhadning koeffitsiyentini toping.`, a: ["-3"] },
    { q: String.raw`$x^3y$ birhadning koeffitsiyentini toping.`, a: ["1"], hint: String.raw`$x^3y = 1 \cdot x^3y$.` },
    { q: String.raw`$\frac{3}{4}a^7b$ birhadning koeffitsiyentini toping. Javobni kasr (masalan 2/5) yoki o'nli kasr ko'rinishida yozing.`, a: ["3/4", "0.75", "0,75"] },
    { q: String.raw`$-4bc^2$ birhadning darajasini toping.`, a: ["3"], hint: String.raw`$b = b^1$ — uning ko'rsatkichini ham qo'shing.` },
    { q: String.raw`$-9$ birhadning darajasi nechaga teng?`, a: ["0"] },
    { q: String.raw`Qaysi ifoda birhad EMAS? 1) $3{,}4x^2y$; 2) $a \cdot (-0{,}8)$; 3) $x^2 + x$; 4) $x^2 \cdot x$. Raqamini yozing.`, a: ["3"] },
    { q: String.raw`$6a \cdot 2b$ ni standart shaklga keltiring (masalan 5ab ko'rinishida).`, a: ["12ab", "12*a*b"] },
    { q: String.raw`$5ab \cdot 0{,}7bc \cdot 40ac$ ni standart shaklga keltiring. Hosil bo'lgan birhadning koeffitsiyentini yozing.`, a: ["140"] },
    { q: String.raw`$\frac{1}{2}a \cdot \left(-\frac{4}{5}b^2\right) \cdot 3ac$ ni standart shaklga keltiring. Koeffitsiyentini qisqarmas kasr (masalan -7/3) yoki o'nli kasr ko'rinishida yozing.`, a: ["-6/5", "-1.2", "-1,2"] },
    { q: String.raw`$-x^3y \cdot 3a^2y^4$ ni standart shaklga keltiring va hosil bo'lgan birhadning darajasini toping.`, a: ["10"] },
    { q: String.raw`Ko'paytiring: $(-4xy) \cdot (-5x^2y^2)$. Javobni standart shaklda yozing (daraja belgisi ^, masalan 2x^2y^4).`, a: ["20x^3y^3", "20*x^3*y^3"] },
    { q: String.raw`Ko'paytiring: $(2{,}5a^8) \cdot (-4a^9)$. Javobni standart shaklda yozing (daraja belgisi ^, masalan 3a^12).`, a: ["-10a^17", "-10*a^17"] },
    { q: String.raw`Ko'paytiring: $(-5a^4) \cdot (0{,}2b^3) \cdot (-8a^5b^7)$. Javobni standart shaklda yozing (daraja belgisi ^, masalan 3a^2b^12).`, a: ["8a^9b^10", "8*a^9*b^10"] },
    { q: String.raw`Ko'paytiring: $(2a)(3a^2)(4a^3)(5a^4)$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["120a^10", "120*a^10"] },
    { q: String.raw`Soddalashtiring: $(-5a)^3 \cdot (-4a)$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["500a^4", "500*a^4"], hint: String.raw`Avval $(-5a)^3$ ni hisoblang; toq daraja ishorani saqlaydi.` },
    { q: String.raw`Soddalashtiring: $(-a)^5 \cdot (-a)^4$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["-a^9", "-1a^9", "-1*a^9"] },
    { q: String.raw`$(-2a^2b)^2 \cdot (-2ab^2)^3$ ni soddalashtiring. Hosil bo'lgan birhadning koeffitsiyentini yozing.`, a: ["-32"] },
    { q: String.raw`$(2{,}5a^7)^2 \cdot (2a^{11})^4$ ni soddalashtiring. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["100a^58", "100*a^58"], hint: String.raw`$(2{,}5)^2 = 6{,}25$, $2^4 = 16$.` },
    { q: String.raw`$16y^{10}$ ni musbat koeffitsiyentli birhadning kvadrati shaklida yozing: $16y^{10} = (\;?\;)^2$. Qavs ichidagi birhadni yozing (daraja belgisi ^).`, a: ["4y^5", "4*y^5"] },
    { q: String.raw`Bo'ling: $(36a^7) : (18a^3)$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["2a^4", "2*a^4"] },
    { q: String.raw`Bo'ling: $(-6c) : (-4c)$. Javobni o'nli kasr yoki qisqarmas kasr ko'rinishida yozing.`, a: ["1.5", "1,5", "3/2"] },
    { q: String.raw`$(5ab) : (-2a)$ bo'linmaning koeffitsiyentini toping. Javobni o'nli kasr (masalan -1,5) ko'rinishida yozing.`, a: ["-2.5", "-2,5", "-5/2"] },
    { q: String.raw`Bo'ling: $(1{,}2a^9b^7) : (-0{,}6a^5b^3)$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["-2a^4b^4", "-2*a^4*b^4"] },
    { q: String.raw`Tushirib qoldirilgan birhadni toping: $12x^5y^3 : (\;?\;) = 4x^2y$. Javobni standart shaklda yozing (daraja belgisi ^).`, a: ["3x^3y^2", "3*x^3*y^2"], hint: String.raw`Bo'luvchi = bo'linuvchi : bo'linma.` },
    { q: String.raw`$\frac{1}{2}a^2 \cdot 4a^3b$ birhadning $a = 3$, $b = -2$ dagi qiymatini toping.`, a: ["-972"], hint: String.raw`Avval standart shaklga keltiring: $2a^5b$.` },
    { q: String.raw`$0{,}2x^{10}y \cdot 0{,}4x^7y^3$ birhadning $x = -1$, $y = -5$ dagi qiymatini toping.`, a: ["-50"] },
    { q: String.raw`Yukxonaning o'lchamlari $a$, $b$, $c$. Uning hajmi $V = abc$. $a = 2{,}5$, $b = 2$, $c = 1{,}2$ (metr) bo'lsa, hajmni (kub metr) toping.`, a: ["6"] },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $3a$ va $4b$. Uning yuzini $a = 2$, $b = 5$ da toping.`, a: ["120"] },
    { q: String.raw`Kubning qirrasi $2a$. Uning hajmini birhad ko'rinishida yozing va $a = 3$ da hisoblang.`, a: ["216"], hint: String.raw`$(2a)^3 = 8a^3$.` },
    { q: String.raw`Kvadratning tomoni $5x^2$. Uning yuzini birhad ko'rinishida yozing va $x = 2$ da hisoblang.`, a: ["400"] },
    { q: String.raw`Qutining o'lchamlari $2x$, $3x$ va $4y$. Hajmini ifodalovchi birhadning koeffitsiyentini toping.`, a: ["24"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $24a^3b^2$, bir tomoni $6a^2b$. Ikkinchi tomonini toping (standart shaklda, masalan 2ab^2).`, a: ["4ab", "4*a*b"] },
    { q: String.raw`Qutining o'lchamlari $4x$, $3x$, $2x$. Qirrasi $x$ bo'lgan kubchalardan nechtasi qutini to'liq to'ldiradi?`, a: ["24"], hint: String.raw`Qutining hajmini bitta kubchaning hajmiga ($x^3$) bo'ling.` },
    { q: String.raw`Velosipedchi $3y$ soat davomida soatiga $4x$ km tezlik bilan yurdi. Bosib o'tilgan yo'lni ifodalovchi birhadni tuzing va $x = 3$, $y = 2$ da hisoblang (km).`, a: ["72"] },
    { q: String.raw`Bog'ning bo'yi $8a$, eni bo'yining yarmiga teng. Bog' yuzini $a = 5$ da toping.`, a: ["800"] },
    { q: String.raw`Kubning qirrasi $3a$. Uning to'liq sirti (6 ta yog'i yuzlarining yig'indisi) ni ifodalovchi birhadning koeffitsiyentini toping.`, a: ["54"] },
    { q: String.raw`★ $n$ ni toping: $(x^n)^3 \cdot x^4 = x^{19}$.`, a: ["5"] },
    { q: String.raw`★ $A \cdot (-3x^2y)^2 = 18x^7y^3$ bo'lsa, $A$ birhadni toping (standart shaklda, daraja belgisi ^).`, a: ["2x^3y", "2*x^3*y"], hint: String.raw`Avval $(-3x^2y)^2$ ni hisoblang, keyin bo'ling.` },
    { q: String.raw`★ $8a^6b^9$ ni musbat koeffitsiyentli birhadning kubi shaklida yozing: $8a^6b^9 = (\;?\;)^3$. Qavs ichidagi birhadni yozing (daraja belgisi ^).`, a: ["2a^2b^3", "2*a^2*b^3"] },
    { q: String.raw`★ $\left((2a^3)^4 \cdot (-a)^5\right) : \left((4a^6)^2 \cdot a^4\right)$ ifodaning $a = -7$ dagi qiymatini toping.`, a: ["7"], hint: String.raw`Avval butun ifodani soddalashtiring — juda oddiy birhad qoladi.` }
  ],
  test: [
    { q: String.raw`Quyidagilardan qaysi biri birhad?`, o: [String.raw`$a + b$`, String.raw`$-5a^2b$`, String.raw`$\frac{2}{x}$`, String.raw`$2(x + y)$`], c: 1, e: String.raw`$-5a^2b$ — son va harflarning ko'paytmasi. Qolganlarida yig'indi yoki harfga bo'lish bor.` },
    { q: String.raw`$-ab^3$ birhadning koeffitsiyenti nechaga teng?`, o: [String.raw`$1$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$3$`], c: 2, e: String.raw`$-ab^3 = (-1) \cdot ab^3$, demak koeffitsiyent $-1$.` },
    { q: String.raw`$5x^3y^2z$ birhadning darajasi nechaga teng?`, o: [String.raw`$5$`, String.raw`$30$`, String.raw`$11$`, String.raw`$6$`], c: 3, e: String.raw`Ko'rsatkichlar yig'indisi: $3 + 2 + 1 = 6$. Koeffitsiyent $5$ darajaga qo'shilmaydi.` },
    { q: String.raw`$(-3a^2b) \cdot (4ab^3)$ ko'paytmani toping.`, o: [String.raw`$-12a^3b^4$`, String.raw`$-12a^2b^3$`, String.raw`$12a^3b^4$`, String.raw`$-7a^3b^4$`], c: 0, e: String.raw`$(-3) \cdot 4 = -12$; $a^{2+1} = a^3$; $b^{1+3} = b^4$.` },
    { q: String.raw`$(-2x^3)^3$ ni soddalashtiring.`, o: [String.raw`$-6x^9$`, String.raw`$-8x^6$`, String.raw`$-8x^9$`, String.raw`$8x^9$`], c: 2, e: String.raw`$(-2)^3 = -8$, $(x^3)^3 = x^9$. Toq daraja — ishora manfiy qoladi.` },
    { q: String.raw`$(24a^6b^4) : (-8a^2b)$ bo'linmani toping.`, o: [String.raw`$-3a^3b^4$`, String.raw`$3a^4b^3$`, String.raw`$-16a^4b^3$`, String.raw`$-3a^4b^3$`], c: 3, e: String.raw`$24 : (-8) = -3$; $a^{6-2} = a^4$; $b^{4-1} = b^3$.` },
    { q: String.raw`$\frac{1}{3}a^2 \cdot 6ab$ birhadning $a = -2$, $b = 3$ dagi qiymatini toping.`, o: [String.raw`$48$`, String.raw`$-48$`, String.raw`$-24$`, String.raw`$24$`], c: 1, e: String.raw`Birhad $2a^3b$; $2 \cdot (-8) \cdot 3 = -48$.` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $3x^2$ va $5xy$. Uning yuzini toping.`, o: [String.raw`$15x^2y$`, String.raw`$15x^3y$`, String.raw`$8x^3y$`, String.raw`$15x^3y^2$`], c: 1, e: String.raw`$3x^2 \cdot 5xy = 15x^{2+1}y = 15x^3y$.` },
    { q: String.raw`Qutining o'lchamlari $2a$, $3a$ va $4b$. $a = 2$, $b = 5$ bo'lganda uning hajmi nechaga teng?`, o: [String.raw`$240$`, String.raw`$120$`, String.raw`$480$`, String.raw`$960$`], c: 2, e: String.raw`$V = 2a \cdot 3a \cdot 4b = 24a^2b = 24 \cdot 4 \cdot 5 = 480$.` },
    { q: String.raw`$A \cdot (2a^2b)^3 = -40a^8b^5$ bo'lsa, $A$ birhad nimaga teng?`, o: [String.raw`$-5a^2b^2$`, String.raw`$5a^2b^2$`, String.raw`$-5a^2b$`, String.raw`$-32a^2b^2$`], c: 0, e: String.raw`$(2a^2b)^3 = 8a^6b^3$. $A = -40a^8b^5 : 8a^6b^3 = -5a^2b^2$.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Birhad va uning standart shakli" (34–35-betlar) va "Birhadlarni ko'paytirish va bo'lish" (36–37-betlar) mavzulari.`,
    String.raw`A. P. Kiselyov. "Algebra" (boshlang'ich algebra darsligi) — birhadlar va ular ustida amallar bo'limi.`,
    String.raw`F. Viète. "In artem analyticem isagoge" (1591) — harfiy belgilashlarning tizimli qo'llanilishi.`,
    String.raw`R. Descartes. "La Géométrie" (1637) — daraja ko'rsatkichining zamonaviy yozuvi.`,
    String.raw`Encyclopaedia Britannica: "François Viète" va "René Descartes" maqolalari.`
  ]
};
