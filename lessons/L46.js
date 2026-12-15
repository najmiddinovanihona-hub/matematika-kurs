// 46-dars: Qavslarni ochish, koeffitsiyent, amallar xossalari
export default {
  n: 46,
  title: "Qavslarni ochish, koeffitsiyent, amallar xossalari",
  book: "M7, 106; A7, 20–23",
  goals: [
    "Bu darsdan keyin siz qo'shish va ko'paytirishning o'rin almashtirish, guruhlash va taqsimot xossalarini bilasiz va ular yordamida hisoblashni qulay usulda bajara olasiz.",
    "Bu darsdan keyin siz qavs oldida + yoki − ishorasi turganda qavslarni to'g'ri ocha olasiz va aksincha, qo'shiluvchilarni qavs ichiga ola olasiz.",
    "Bu darsdan keyin siz sonni qavsga ko'paytirib ($a(b+c) = ab + ac$), so'ng o'xshash hadlarni ixchamlab, ifodani $ax + b$ ko'rinishiga keltira olasiz.",
    "Bu darsdan keyin siz harfli ko'paytmaning koeffitsiyentini aniqlay olasiz ($-x$ da u $-1$, $x$ da $1$ ekanini ham).",
    "Bu darsdan keyin siz ifodani avval soddalashtirib, keyin uning qiymatini oson yo'l bilan hisoblay olasiz va hayotiy masalalarda taqsimot xossasidan foydalana olasiz."
  ],
  theory: String.raw`
<h3>Amallar xossalari — algebraning "yo'l harakati qoidalari"</h3>
<p>Oldingi darslarda biz harflar bilan yozilgan ifodalarni tuzdik, o'xshash hadlarni ixchamladik va ifodaning qiymatini topdik. Endi navbat — ifodalarni <b>qayta yozish</b> san'atiga. Bir xil qiymatni turli ko'rinishda yozish mumkin: $7 \cdot 119$ va $7 \cdot 111 + 7 \cdot 8$ — ikkalasi ham 833 ga teng. Qaysi ko'rinish qulayroq? Bu vazifaga bog'liq. Ifodani "buzmasdan" qayta yozish uchun esa <b>amallar xossalari</b>ni bilish kerak. Ular har qanday son uchun — natural, kasr, manfiy — bajariladi, shuning uchun ularni harflar bilan yozamiz.</p>
<p>Avval qo'shish va ko'paytirishning ikki asosiy xossasini eslaymiz.</p>
<table class="tbl">
<tr><th>Xossa</th><th>Qo'shish uchun</th><th>Ko'paytirish uchun</th></tr>
<tr><td>O'rin almashtirish</td><td>$a + b = b + a$</td><td>$a \cdot b = b \cdot a$</td></tr>
<tr><td>Guruhlash</td><td>$(a + b) + c = a + (b + c)$</td><td>$(a \cdot b) \cdot c = a \cdot (b \cdot c)$</td></tr>
</table>
<div class="box def"><b>Ta'rif.</b> <b>O'rin almashtirish xossasi</b>: qo'shiluvchilarning (ko'paytuvchilarning) o'rinlari almashtirilsa, yig'indi (ko'paytma) o'zgarmaydi. <b>Guruhlash xossasi</b>: uchta sonni qo'shishda (ko'paytirishda) avval qaysi ikkitasini birlashtirishimizning farqi yo'q.</div>
<p>Bu ikki xossa birgalikda juda kuchli natija beradi: <b>bir nechta sonni qo'shganda (yoki ko'paytirganda) ularni istalgan tartibda va istalgan guruhlarda hisoblash mumkin.</b> Aqlli hisoblovchi buni "yaxlit son yasash" uchun ishlatadi: yig'indisi 10, 100, 1000 bo'ladigan juftlarni, ko'paytmasi 10, 100, 1000 bo'ladigan juftlarni ($2 \cdot 5$, $4 \cdot 25$, $8 \cdot 125$) qidiradi.</p>
<div class="box ex"><b>1-misol.</b> Qulay usulda hisoblang: $55 + 82 + 45 + 18$.
<ol class="steps">
<li>Yig'indisi yaxlit bo'ladigan juftlarni izlaymiz: $55 + 45 = 100$, $82 + 18 = 100$.</li>
<li>O'rin almashtirib, guruhlaymiz: $(55 + 45) + (82 + 18)$.</li>
<li>Hisoblaymiz: $100 + 100 = 200$.</li>
</ol>
<p><b>Javob:</b> 200.</p></div>
<div class="box ex"><b>2-misol.</b> Qulay usulda hisoblang: $25 \cdot 712 \cdot 4$.
<ol class="steps">
<li>$25 \cdot 4 = 100$ — juda qulay juftlik.</li>
<li>Ko'paytuvchilarni almashtiramiz: $25 \cdot 712 \cdot 4 = (25 \cdot 4) \cdot 712$.</li>
<li>$100 \cdot 712 = 71\,200$.</li>
</ol>
<p><b>Javob:</b> 71 200.</p></div>
<div class="box ex"><b>3-misol.</b> $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9$ yig'indini tez toping.
<ol class="steps">
<li>Chetdagi sonlarni juftlaymiz: $(1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5$.</li>
<li>Har bir juft 10 ga teng: $10 + 10 + 10 + 10 + 5$.</li>
<li>$40 + 5 = 45$.</li>
</ol>
<p><b>Javob:</b> 45.</p></div>

<h3>Ayirish — qarama-qarshi sonni qo'shish, bo'lish — teskari songa ko'paytirish</h3>
<p>O'rin almashtirish xossasi ayirish va bo'lish uchun <b>bajarilmaydi</b>: $10 - 3 = 7$, lekin $3 - 10 = -7$; $12 : 4 = 3$, lekin $4 : 12 = \frac{1}{3}$. Shunday ekan, ayirish va bo'lish qatnashgan ifodalarda sonlarni qanday almashtiramiz? Javob: ayirishni qo'shishga, bo'lishni ko'paytirishga aylantiramiz.</p>
<div class="box rule"><b>Qoida.</b> $a$ sondan $b$ sonni ayirish — $a$ ga $b$ ga qarama-qarshi sonni qo'shish demakdir: $$a - b = a + (-b).$$ $a$ ni $b$ ga ($b \ne 0$) bo'lish — $a$ ni $b$ ga teskari songa ko'paytirish demakdir: $$a : b = a \cdot \frac{1}{b}.$$</div>
<p>Shu tufayli $124 - 42 + 226 - 18$ ifodani "qo'shiluvchilar ro'yxati" deb qarash mumkin: $124$, $-42$, $226$, $-18$. Har bir son o'z <b>ishorasi bilan birga</b> ko'chadi.</p>
<div class="box ex"><b>4-misol.</b> Qulay usulda hisoblang: $124 - 42 + 226 - 18$.
<ol class="steps">
<li>Qo'shiluvchilar: $+124$, $-42$, $+226$, $-18$.</li>
<li>Musbatlarini va manfiylarini guruhlaymiz: $(124 + 226) + (-42 - 18)$.</li>
<li>$350 + (-60) = 290$.</li>
</ol>
<p><b>Javob:</b> 290.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Sonni ko'chirganda uning oldidagi ishorani "unutib qo'yish". $50 - 17 + 7$ ni $50 - (17 + 7) = 26$ deb hisoblash noto'g'ri! To'g'risi: $50 - 17 + 7 = 50 + 7 - 17 = 40$. Minus ishorasi o'zidan keyingi songa "yopishgan" — u faqat 17 ga tegishli.</div>

<h3>Taqsimot xossasi — qavs ichidagi har bir hadga "salom berish"</h3>
<p>Endi eng muhim xossaga o'tamiz. U qo'shish va ko'paytirishni bir-biriga bog'laydi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Ko'paytirishning qo'shishga (ayirishga) nisbatan taqsimot xossasi</b>: sonni yig'indiga ko'paytirish uchun shu sonni har bir qo'shiluvchiga ko'paytirib, natijalarni qo'shish kifoya: $$a(b + c) = ab + ac, \qquad a(b - c) = ab - ac.$$</div>
<p>Nega bu to'g'ri? Eng yaxshi tushuntirish — <b>yuza modeli</b>. Bo'yi $a$, eni $b + c$ bo'lgan to'g'ri to'rtburchakni olaylik. Uning yuzi $a(b + c)$. Uni ikki bo'lakka kesamiz: biri $a \times b$, ikkinchisi $a \times c$. Bo'laklar yuzlarining yig'indisi $ab + ac$. Yuz kesgandan o'zgarmaydi, demak $a(b + c) = ab + ac$.</p>
<figure class="fig"><svg viewBox="0 0 520 230" role="img" aria-label="Taqsimot xossasining yuza modeli: a(b+c) = ab + ac"><rect x="60" y="40" width="260" height="140" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><rect x="320" y="40" width="140" height="140" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="190" y="118" fill="currentColor" font-size="28" text-anchor="middle" font-style="italic">ab</text><text x="390" y="118" fill="currentColor" font-size="28" text-anchor="middle" font-style="italic">ac</text><text x="190" y="28" fill="currentColor" font-size="22" text-anchor="middle" font-style="italic">b</text><text x="390" y="28" fill="currentColor" font-size="22" text-anchor="middle" font-style="italic">c</text><text x="40" y="117" fill="currentColor" font-size="22" text-anchor="middle" font-style="italic">a</text><line x1="60" y1="200" x2="460" y2="200" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="194" x2="60" y2="206" stroke="currentColor" stroke-width="1.5"/><line x1="460" y1="194" x2="460" y2="206" stroke="currentColor" stroke-width="1.5"/><text x="260" y="222" fill="currentColor" font-size="20" text-anchor="middle">eni: b + c</text></svg><figcaption>Katta to'g'ri to'rtburchak yuzi $a(b + c)$ ikki bo'lak yuzlari yig'indisi $ab + ac$ ga teng.</figcaption></figure>
<p>Taqsimot xossasidan ikki yo'nalishda foydalanamiz:</p>
<ul>
<li><b>chapdan o'ngga</b> — qavsni ochish: $7 \cdot (111 + 8) = 7 \cdot 111 + 7 \cdot 8$;</li>
<li><b>o'ngdan chapga</b> — umumiy ko'paytuvchini qavsdan tashqariga chiqarish: $145 \cdot 49 + 145 \cdot 51 = 145 \cdot (49 + 51)$.</li>
</ul>
<div class="box ex"><b>5-misol.</b> Hisoblang: $7 \cdot (111 + 8)$.
<ol class="steps">
<li>Taqsimot xossasi: $7 \cdot 111 + 7 \cdot 8$.</li>
<li>$7 \cdot 111 = 777$, $7 \cdot 8 = 56$.</li>
<li>$777 + 56 = 833$.</li>
</ol>
<p><b>Javob:</b> 833.</p></div>
<div class="box ex"><b>6-misol.</b> Qulay usulda hisoblang: $145 \cdot 49 + 145 \cdot 51$.
<ol class="steps">
<li>Ikkala qo'shiluvchida umumiy ko'paytuvchi bor — 145.</li>
<li>Uni qavsdan tashqariga chiqaramiz: $145 \cdot (49 + 51)$.</li>
<li>$145 \cdot 100 = 14\,500$.</li>
</ol>
<p><b>Javob:</b> 14 500.</p></div>
<div class="box ex"><b>7-misol.</b> Og'zaki hisoblang: $99 \cdot 47$.
<ol class="steps">
<li>$99 = 100 - 1$ deb yozamiz: $(100 - 1) \cdot 47$.</li>
<li>Ayirishga nisbatan taqsimot: $100 \cdot 47 - 1 \cdot 47 = 4700 - 47$.</li>
<li>$4700 - 47 = 4653$.</li>
</ol>
<p><b>Javob:</b> 4 653.</p></div>
<div class="box fact"><b>Hayotda.</b> Do'konda 6 ta daftar (har biri 3 400 so'm) va 6 ta ruchka (har biri 1 600 so'm) oldingiz. Kassir ikki usulda hisoblashi mumkin: $6 \cdot 3400 + 6 \cdot 1600 = 20\,400 + 9600 = 30\,000$ yoki "bir juft daftar + ruchka" narxini topib: $6 \cdot (3400 + 1600) = 6 \cdot 5000 = 30\,000$ so'm. Ikkinchi usul tezroq — bu taqsimot xossasi!</div>

<h3>Koeffitsiyent — harfli ko'paytmaning son qismi</h3>
<p>$3 \cdot x$, $-2 \cdot a \cdot b$, $\frac{1}{2} \cdot y$ kabi ko'paytmalarda bitta son ko'paytuvchi va bir yoki bir nechta harf ko'paytuvchi bor. Ko'paytirish belgisi odatda tushirib qoldiriladi va son harfning <b>oldiga</b> yoziladi: $3x$, $-2ab$, $\frac{1}{2}y$.</p>
<div class="box def"><b>Ta'rif.</b> Harfli ko'paytmadagi son ko'paytuvchi shu ko'paytmaning <b>koeffitsiyenti</b> deyiladi. Masalan, $100n$ ning koeffitsiyenti 100, $-3ab$ ning koeffitsiyenti $-3$.</div>
<p>Agar ko'paytmada bir nechta son bo'lsa, avval ularni ko'paytirib, bitta koeffitsiyentga keltiramiz (o'rin almashtirish va guruhlash xossalari bunga ruxsat beradi): $$2a \cdot (-5) \cdot b \cdot 3 = \big(2 \cdot (-5) \cdot 3\big) \cdot ab = -30ab.$$</p>
<table class="tbl">
<tr><th>Ifoda</th><th>Koeffitsiyent</th><th>Izoh</th></tr>
<tr><td>$7x$</td><td>7</td><td>son harf oldida</td></tr>
<tr><td>$-3ab$</td><td>$-3$</td><td>ishora ham koeffitsiyentga kiradi</td></tr>
<tr><td>$x$</td><td>1</td><td>$x = 1 \cdot x$, 1 yozilmaydi</td></tr>
<tr><td>$-b$</td><td>$-1$</td><td>$-b = (-1) \cdot b$</td></tr>
<tr><td>$\frac{2}{5}y$</td><td>$\frac{2}{5}$</td><td>kasr ham koeffitsiyent bo'la oladi</td></tr>
<tr><td>$4 \cdot x \cdot 2{,}5$</td><td>10</td><td>$4 \cdot 2{,}5 = 10$, ya'ni $10x$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Koeffitsiyent 1 va $-1$ yozilmaydi: $1 \cdot x = x$, $(-1) \cdot x = -x$. Lekin ular "ko'rinmas" bo'lsa ham mavjud! $x$ va $-x$ ning koeffitsiyentlarini so'rashsa, javob 1 va $-1$.</div>
<p>Koeffitsiyent tushunchasi o'xshash hadlarni ixchamlashda kerak: o'xshash hadlarni qo'shganda <b>koeffitsiyentlar qo'shiladi</b>, harfli qism o'zgarmaydi. Masalan, $5x - 8x + x = (5 - 8 + 1)x = -2x$. Bu ham taqsimot xossasining o'ngdan chapga qo'llanishi: $5x - 8x + x = (5 - 8 + 1) \cdot x$.</p>
<div class="box ex"><b>8-misol.</b> $4 \cdot a \cdot (-0{,}5) \cdot b$ ko'paytmani soddalashtiring va koeffitsiyentini ayting.
<ol class="steps">
<li>Sonlarni ajratamiz: $4 \cdot (-0{,}5) = -2$.</li>
<li>Harflarni alifbo tartibida yozamiz: $ab$.</li>
<li>Natija: $-2ab$.</li>
</ol>
<p><b>Javob:</b> $-2ab$, koeffitsiyenti $-2$.</p></div>

<h3>Qavs oldida "+" turgan bo'lsa — ishoralar o'zgarmaydi</h3>
<p>Endi qavslarni ochishga o'tamiz. Qavs — bu "avval shu qismni hisobla" degan belgi. Lekin harfli ifodalarda qavs ichini hisoblab bo'lmaydi ($b - c$ ni bitta son qilib yozolmaymiz), shuning uchun qavsni <b>ochishga</b> to'g'ri keladi: qavssiz, lekin unga teng ifoda yozish.</p>
<div class="box rule"><b>Qoida.</b> Agar qavs oldida <b>+</b> ishorasi tursa, qavsni va uning oldidagi + ni tashlab yuborish mumkin, qavs ichidagi qo'shiluvchilar <b>o'z ishoralari bilan</b> yoziladi: $$a + (b - c) = a + b - c, \qquad a + (b + c) = a + b + c.$$</div>
<p>Qavs ichidagi birinchi had ishorasiz yozilgan bo'lsa, uning oldida + bor deb hisoblaymiz: $(b + c)$ — bu aslida $(+b + c)$. Qavs ifodaning boshida tursa, uning oldidagi + yozilmaydi, lekin u bor: $(5 - x) + 3 = 5 - x + 3$.</p>
<div class="box ex"><b>9-misol.</b> Qavslarni oching va hisoblang: $9 + (-14) + 11 + (-14) + 31 + (-53)$.
<ol class="steps">
<li>Har bir qavs oldida + turibdi — qavs ichidagi sonlar o'z ishorasi bilan yoziladi: $9 - 14 + 11 - 14 + 31 - 53$.</li>
<li>Musbatlari: $9 + 11 + 31 = 51$. Manfiylari: $-14 - 14 - 53 = -81$.</li>
<li>$51 - 81 = -30$.</li>
</ol>
<p><b>Javob:</b> $-30$.</p></div>
<div class="box ex"><b>10-misol.</b> Qavsni oching: $8{,}2 + (4{,}8a + 13)$, so'ng soddalashtiring.
<ol class="steps">
<li>Qavs oldida + : $8{,}2 + 4{,}8a + 13$.</li>
<li>Sonlarni birlashtiramiz: $8{,}2 + 13 = 21{,}2$.</li>
<li>Harfli hadni oldinga yozamiz: $4{,}8a + 21{,}2$.</li>
</ol>
<p><b>Javob:</b> $4{,}8a + 21{,}2$.</p></div>

<h3>Qavs oldida "−" turgan bo'lsa — har bir ishora teskarisiga o'zgaradi</h3>
<p>Bu darsdagi eng muhim (va eng ko'p xato qilinadigan) qoida.</p>
<div class="box rule"><b>Qoida.</b> Agar qavs oldida <b>−</b> ishorasi tursa, qavsni va uning oldidagi − ni tashlab, qavs ichidagi <b>har bir</b> qo'shiluvchining ishorasini qarama-qarshisiga almashtirish kerak: $$a - (b + c) = a - b - c, \qquad a - (b - c) = a - b + c.$$</div>
<p>Nega shunday? Ikkita tushuntirish bor.</p>
<ol>
<li><b>Pul misoli.</b> Hamyoningizda $a$ so'm bor. Siz bir yo'la ikki narsani — $b$ so'mlik non va $c$ so'mlik sut — oldingiz, ya'ni $(b + c)$ so'm sarfladingiz: $a - (b + c)$. Bu avval non uchun $b$ ni, keyin sut uchun $c$ ni to'lash bilan bir xil: $a - b - c$.</li>
<li><b>Taqsimot xossasi.</b> Qavs oldidagi minus — bu $(-1)$ ga ko'paytirish: $-(b - c) = (-1) \cdot (b - c) = (-1) \cdot b - (-1) \cdot c = -b + c$.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="Qavs oldida minus bo'lsa har bir ishora o'zgaradi"><text x="20" y="60" fill="var(--red)" font-size="34" font-weight="bold">−</text><text x="48" y="60" fill="currentColor" font-size="34">(</text><text x="70" y="60" fill="currentColor" font-size="30">+5x</text><text x="155" y="60" fill="currentColor" font-size="30">− 3y</text><text x="245" y="60" fill="currentColor" font-size="30">+ 7</text><text x="300" y="60" fill="currentColor" font-size="34">)</text><path d="M100 72 C 100 110, 100 110, 100 128" stroke="var(--red)" stroke-width="2.5" fill="none"/><path d="M190 72 C 190 110, 190 110, 190 128" stroke="var(--red)" stroke-width="2.5" fill="none"/><path d="M265 72 C 265 110, 265 110, 265 128" stroke="var(--red)" stroke-width="2.5" fill="none"/><polygon points="94,124 106,124 100,136" fill="var(--red)"/><polygon points="184,124 196,124 190,136" fill="var(--red)"/><polygon points="259,124 271,124 265,136" fill="var(--red)"/><text x="70" y="170" fill="var(--blue2)" font-size="30">−5x</text><text x="155" y="170" fill="var(--blue2)" font-size="30">+ 3y</text><text x="245" y="170" fill="var(--blue2)" font-size="30">− 7</text><text x="360" y="60" fill="currentColor" font-size="22">qavs oldida minus</text><text x="360" y="170" fill="currentColor" font-size="22">har bir ishora teskari</text></svg><figcaption>$-(5x - 3y + 7) = -5x + 3y - 7$: uchta hadning uchalasining ham ishorasi o'zgardi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Qavslarni oching va hisoblang: $(119 + 141) - (-59 + 119)$.
<ol class="steps">
<li>Birinchi qavs oldida (yozilmagan) + : $119 + 141$.</li>
<li>Ikkinchi qavs oldida − : ishoralar o'zgaradi: $-(-59 + 119) = +59 - 119$.</li>
<li>Hammasi: $119 + 141 + 59 - 119$. $119$ va $-119$ bir-birini yo'qotadi: $141 + 59 = 200$.</li>
</ol>
<p><b>Javob:</b> 200.</p></div>
<div class="box ex"><b>12-misol.</b> Qavslarni oching: $107 - (-5{,}6a + 6b)$.
<ol class="steps">
<li>Qavs oldida − : $-5{,}6a$ o'rniga $+5{,}6a$, $+6b$ o'rniga $-6b$.</li>
<li>$107 + 5{,}6a - 6b$.</li>
</ol>
<p><b>Javob:</b> $107 + 5{,}6a - 6b$.</p></div>
<div class="box ex"><b>13-misol.</b> Ichma-ich qavslar: $1 - (1 - (1 - 2))$ ni hisoblang.
<ol class="steps">
<li>Ichki qavsdan boshlaymiz: $1 - 2 = -1$.</li>
<li>O'rta qavs: $1 - (-1) = 2$.</li>
<li>Tashqi: $1 - 2 = -1$.</li>
</ol>
<p><b>Javob:</b> $-1$. (Qavslarni tashqaridan ochsak ham shunday chiqadi: $1 - 1 + (1 - 2) = 1 - 1 + 1 - 2 = -1$.)</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat birinchi hadning ishorasini o'zgartirish: $a - (b - c) = a - b - c$ — <b>noto'g'ri!</b> Minus qavsdagi <b>har bir</b> hadga tegishli: $a - (b - c) = a - b + c$. Tekshirish: $10 - (6 - 2) = 10 - 4 = 6$; $10 - 6 + 2 = 6$ ✓, $10 - 6 - 2 = 2$ ✗.</div>

<h3>Sonni qavsga ko'paytirish: $k(x + b) = kx + kb$</h3>
<p>Endi harfli ifodalarga taqsimot xossasini qo'llaymiz. Qavs oldida son (koeffitsiyent) tursa, u qavs ichidagi <b>har bir</b> hadga ko'paytiriladi.</p>
<p>Buni <b>algebra plitkalari</b> bilan ko'rish oson: uzun to'rtburchak — bitta $x$, kichik kvadrat — bitta 1. $x + 4$ — bu bitta uzun plitka va to'rtta kichik kvadrat. $3(x + 4)$ — shunday to'plamdan uchta. Hammasini sanasak: 3 ta uzun plitka va 12 ta kvadrat, ya'ni $3x + 12$.</p>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Algebra plitkalari: 3(x+4) = 3x + 12"><rect x="20" y="20" width="120" height="34" rx="5" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><rect x="150" y="20" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="190" y="20" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="230" y="20" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="270" y="20" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="70" width="120" height="34" rx="5" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><rect x="150" y="70" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="190" y="70" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="230" y="70" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="270" y="70" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="120" width="120" height="34" rx="5" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><rect x="150" y="120" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="190" y="120" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="230" y="120" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><rect x="270" y="120" width="34" height="34" rx="5" fill="var(--red)" fill-opacity="0.6" stroke="currentColor" stroke-width="1.5"/><text x="80" y="43" fill="#fff" font-size="20" text-anchor="middle" font-style="italic">x</text><text x="80" y="93" fill="#fff" font-size="20" text-anchor="middle" font-style="italic">x</text><text x="80" y="143" fill="#fff" font-size="20" text-anchor="middle" font-style="italic">x</text><text x="80" y="188" fill="currentColor" font-size="20" text-anchor="middle">3 ta x</text><text x="227" y="188" fill="currentColor" font-size="20" text-anchor="middle">3 · 4 = 12 ta birlik</text><text x="330" y="95" fill="currentColor" font-size="30">→</text><text x="370" y="96" fill="currentColor" font-size="32" font-weight="bold">3x + 12</text></svg><figcaption>Uchta $(x + 4)$ to'plami: 3 ta $x$ va 12 ta birlik, ya'ni $3(x + 4) = 3x + 12$.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> $k(x + b) = kx + kb$, $\;k(x - b) = kx - kb$. Qavs oldidagi son <b>manfiy</b> bo'lsa, ishoralar qoidasiga e'tibor bering: $-k(x + b) = -kx - kb$, $\;-k(x - b) = -kx + kb$.</div>
<div class="box ex"><b>14-misol.</b> Qavslarni oching: a) $5(2x - 3)$; b) $-2(x - 5)$; d) $-(4 - 3y)$.
<ol class="steps">
<li>a) $5 \cdot 2x - 5 \cdot 3 = 10x - 15$.</li>
<li>b) $(-2) \cdot x - (-2) \cdot 5 = -2x + 10$. Manfiy son ikki marta "ishlaydi": $x$ ni ham, $-5$ ni ham ko'paytiradi.</li>
<li>d) Qavs oldida faqat minus: $-4 + 3y$, ya'ni $3y - 4$.</li>
</ol>
<p><b>Javob:</b> a) $10x - 15$; b) $-2x + 10$; d) $3y - 4$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Sonni faqat birinchi hadga ko'paytirish: $3(x + 4) = 3x + 4$ — <b>noto'g'ri!</b> Tekshiring: $x = 1$ da $3(1 + 4) = 15$, lekin $3 \cdot 1 + 4 = 7$. To'g'risi: $3x + 12$ ($x = 1$ da $15$ ✓).</div>

<h3>Qavslarni ochib, o'xshash hadlarni ixchamlash</h3>
<p>Ko'pincha ifodada bir nechta qavs bo'ladi. Ish tartibi har doim bir xil:</p>
<ol>
<li>har bir qavsni (oldidagi son va ishorani hisobga olib) ochamiz;</li>
<li>o'xshash hadlarni (harfli hadlarni alohida, sonlarni alohida) guruhlaymiz;</li>
<li>koeffitsiyentlarni qo'shib, natijani $ax + b$ ko'rinishida yozamiz: avval harfli had, keyin son.</li>
</ol>
<div class="box ex"><b>15-misol.</b> Soddalashtiring: $2(x + 3) + 4(x - 1)$.
<ol class="steps">
<li>Qavslarni ochamiz: $2x + 6 + 4x - 4$.</li>
<li>Guruhlaymiz: $(2x + 4x) + (6 - 4)$.</li>
<li>$6x + 2$.</li>
</ol>
<p><b>Javob:</b> $6x + 2$.</p></div>
<div class="box ex"><b>16-misol.</b> Soddalashtiring: $5(a + 2) - 3(a - 1)$.
<ol class="steps">
<li>Birinchi qavs: $5a + 10$.</li>
<li>Ikkinchi qavs oldida $-3$: $-3 \cdot a = -3a$, $(-3) \cdot (-1) = +3$. Demak, $-3a + 3$.</li>
<li>Hammasi: $5a + 10 - 3a + 3 = 2a + 13$.</li>
</ol>
<p><b>Javob:</b> $2a + 13$.</p></div>
<div class="box ex"><b>17-misol.</b> Soddalashtiring: $x - (-(5x + 4y) + 8y)$.
<ol class="steps">
<li>Ichki qavs: $-(5x + 4y) = -5x - 4y$. Endi ifoda: $x - (-5x - 4y + 8y)$.</li>
<li>Qavs ichini ixchamlaymiz: $-4y + 8y = 4y$, ya'ni $x - (-5x + 4y)$.</li>
<li>Tashqi qavs oldida − : $x + 5x - 4y = 6x - 4y$.</li>
</ol>
<p><b>Javob:</b> $6x - 4y$.</p></div>

<h3>Qavsga olish — teskari amal</h3>
<p>Ba'zan aksincha — qo'shiluvchilarni qavs ichiga olish kerak bo'ladi. Qoidalar o'sha-o'sha, faqat teskari yo'nalishda:</p>
<ul>
<li>qavs oldiga <b>+</b> qo'yilsa, qavsga olingan hadlar ishorasi <b>o'zgarmaydi</b>: $a + b - c = a + (b - c)$;</li>
<li>qavs oldiga <b>−</b> qo'yilsa, qavsga olingan hadlar ishorasi <b>teskarisiga</b> o'zgaradi: $a + b - c = a - (-b + c)$.</li>
</ul>
<div class="box ex"><b>18-misol.</b> $-54 + 275 - 12$ ni qavs oldiga minus qo'yib qavsga oling va hisoblang.
<ol class="steps">
<li>Har bir hadning ishorasini o'zgartiramiz: $-(54 - 275 + 12)$.</li>
<li>Qavs ichi: $54 - 275 + 12 = -209$.</li>
<li>$-(-209) = 209$.</li>
</ol>
<p><b>Javob:</b> 209. (Tekshiruv: $-54 + 275 - 12 = 209$ ✓.)</p></div>
<p>Umumiy ko'paytuvchini qavsdan tashqariga chiqarish ham qavsga olishning bir turi: $6x + 9 = 3 \cdot 2x + 3 \cdot 3 = 3(2x + 3)$. Tekshirish oson — qavsni qaytadan oching: $3(2x + 3) = 6x + 9$ ✓. Bu usulni keyinroq "ko'paytuvchilarga ajratish" mavzusida chuqur o'rganamiz.</p>

<h3>Avval soddalashtir, keyin hisobla</h3>
<p>Amallar xossalarining eng katta foydasi — ifodaning qiymatini <b>oson yo'l bilan</b> topish. Harf o'rniga noqulay son qo'yishdan oldin ifodani soddalashtirsak, hisoblash ancha qisqaradi.</p>
<div class="box ex"><b>19-misol.</b> $3(x + 4) - 2(x + 5)$ ifodaning $x = 17$ dagi qiymatini toping.
<ol class="steps">
<li>Qavslarni ochamiz: $3x + 12 - 2x - 10$.</li>
<li>Ixchamlaymiz: $x + 2$.</li>
<li>$x = 17$ da: $17 + 2 = 19$.</li>
</ol>
<p><b>Javob:</b> 19. (To'g'ridan-to'g'ri hisoblasak ham: $3 \cdot 21 - 2 \cdot 22 = 63 - 44 = 19$ ✓, lekin ko'proq ish.)</p></div>
<div class="box ex"><b>20-misol.</b> $6(a - 2) - 5(a - 3)$ ifodaning $a = -8$ dagi qiymatini toping.
<ol class="steps">
<li>$6a - 12 - 5a + 15 = a + 3$.</li>
<li>$a = -8$ da: $-8 + 3 = -5$.</li>
</ol>
<p><b>Javob:</b> $-5$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Soddalashtirish to'g'riligini tekshirishning oddiy yo'li: harf o'rniga biror qulay son (masalan, 1 yoki 2) qo'yib, boshlang'ich ifoda va natijaning qiymatlarini solishtiring. Ular teng bo'lishi shart.</div>
<div class="box fact"><b>Tarixdan.</b> Bu xossalardan odamlar ming yillar davomida foydalanib kelgan, lekin ularning bugungi nomlari ancha keyin paydo bo'lgan. "Kommutativ" (o'rin almashtirish) va "distributiv" (taqsimot) atamalarini 1814-yilda fransuz matematigi François-Joseph Servois kiritgan. "Assotsiativ" (guruhlash) atamasi esa XIX asr o'rtalarida irland matematigi William Rowan Hamilton asarlarida paydo bo'lgan.</div>

<h3>Xulosa</h3>
<ul>
<li>O'rin almashtirish: $a + b = b + a$, $ab = ba$. Guruhlash: $(a + b) + c = a + (b + c)$, $(ab)c = a(bc)$.</li>
<li>Ayirish — qarama-qarshi sonni qo'shish: $a - b = a + (-b)$; bo'lish — teskari songa ko'paytirish: $a : b = a \cdot \frac{1}{b}$.</li>
<li>Taqsimot xossasi: $a(b + c) = ab + ac$, $a(b - c) = ab - ac$ — qavsni ochish va umumiy ko'paytuvchini chiqarish uchun.</li>
<li>Koeffitsiyent — harfli ko'paytmaning son ko'paytuvchisi; $x$ da u 1, $-x$ da $-1$.</li>
<li>Qavs oldida + bo'lsa — ishoralar o'zgarmaydi; − bo'lsa — qavsdagi <b>har bir</b> hadning ishorasi teskarisiga o'zgaradi.</li>
<li>$k(x + b) = kx + kb$: son qavsdagi har bir hadga ko'paytiriladi; manfiy son bo'lsa ishoralarni kuzating.</li>
<li>Ish tartibi: qavslarni ochish → o'xshash hadlarni ixchamlash → $ax + b$ ko'rinishi → kerak bo'lsa qiymatini hisoblash.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Qulay usulda hisoblang: $4 \cdot 37 \cdot 25$.`,
      steps: String.raw`<ol class="steps"><li>$4 \cdot 25 = 100$ — qulay juftlik.</li><li>O'rin almashtirish va guruhlash: $(4 \cdot 25) \cdot 37$.</li><li>$100 \cdot 37 = 3700$.</li></ol>`,
      a: String.raw`3700`
    },
    {
      q: String.raw`Taqsimot xossasidan foydalanib hisoblang: $28 \cdot 45 + 28 \cdot 55$.`,
      steps: String.raw`<ol class="steps"><li>Umumiy ko'paytuvchi — 28. Uni qavsdan chiqaramiz: $28 \cdot (45 + 55)$.</li><li>$45 + 55 = 100$.</li><li>$28 \cdot 100 = 2800$.</li></ol>`,
      a: String.raw`2800`
    },
    {
      q: String.raw`Og'zaki hisoblang: $13 \cdot 99$.`,
      steps: String.raw`<ol class="steps"><li>$99 = 100 - 1$: $13 \cdot (100 - 1)$.</li><li>$13 \cdot 100 - 13 \cdot 1 = 1300 - 13$.</li><li>$1300 - 13 = 1287$.</li></ol>`,
      a: String.raw`1287`
    },
    {
      q: String.raw`Ko'paytmani soddalashtiring va koeffitsiyentini ayting: $-3 \cdot x \cdot 2{,}5 \cdot y$.`,
      steps: String.raw`<ol class="steps"><li>Sonlarni ko'paytiramiz: $(-3) \cdot 2{,}5 = -7{,}5$.</li><li>Harflar: $xy$.</li><li>Natija: $-7{,}5xy$.</li></ol>`,
      a: String.raw`$-7{,}5xy$, koeffitsiyent $-7{,}5$`
    },
    {
      q: String.raw`Qavslarni oching va hisoblang: $-(43 + 71) + 71$.`,
      steps: String.raw`<ol class="steps"><li>Qavs oldida − : $-43 - 71 + 71$.</li><li>$-71 + 71 = 0$.</li><li>Qoladi: $-43$.</li></ol>`,
      a: String.raw`$-43$`
    },
    {
      q: String.raw`Qavslarni oching: $a - (-b + 4c - d)$.`,
      steps: String.raw`<ol class="steps"><li>Qavs oldida − : har bir ishora teskarisiga.</li><li>$-b \to +b$, $+4c \to -4c$, $-d \to +d$.</li><li>$a + b - 4c + d$.</li></ol>`,
      a: String.raw`$a + b - 4c + d$`
    },
    {
      q: String.raw`Soddalashtiring: $5m - (2m - 5)$.`,
      steps: String.raw`<ol class="steps"><li>Qavsni ochamiz: $5m - 2m + 5$.</li><li>O'xshash hadlar: $5m - 2m = 3m$.</li><li>$3m + 5$.</li></ol>`,
      a: String.raw`$3m + 5$`
    },
    {
      q: String.raw`Soddalashtiring: $4(2x - 3) - 3(x - 5)$.`,
      steps: String.raw`<ol class="steps"><li>$4(2x - 3) = 8x - 12$.</li><li>$-3(x - 5) = -3x + 15$.</li><li>$8x - 12 - 3x + 15 = 5x + 3$.</li></ol><p>Tekshiruv: $x = 1$ da $4 \cdot (-1) - 3 \cdot (-4) = -4 + 12 = 8$ va $5 + 3 = 8$ ✓.</p>`,
      a: String.raw`$5x + 3$`
    },
    {
      q: String.raw`$2(3y - 1) - (4y - 7)$ ifodaning $y = -2{,}5$ dagi qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>Qavslarni ochamiz: $6y - 2 - 4y + 7$.</li><li>Ixchamlaymiz: $2y + 5$.</li><li>$y = -2{,}5$ da: $2 \cdot (-2{,}5) + 5 = -5 + 5 = 0$.</li></ol>`,
      a: String.raw`0`
    },
    {
      q: String.raw`Sinfda 3 ta guruh bor, har bir guruhda $(x + 2)$ nafar o'quvchi. Bugun 2 nafar o'quvchi kasal bo'lib kelmadi. Darsga kelgan o'quvchilar sonini $ax + b$ ko'rinishda yozing va $x = 8$ da hisoblang.`,
      steps: String.raw`<ol class="steps"><li>Jami o'quvchilar: $3(x + 2)$.</li><li>Kelganlar: $3(x + 2) - 2 = 3x + 6 - 2 = 3x + 4$.</li><li>$x = 8$ da: $3 \cdot 8 + 4 = 28$.</li></ol>`,
      a: String.raw`$3x + 4$; 28 nafar`
    }
  ],
  homework: [
    { q: String.raw`Qulay usulda hisoblang: $37 + 58 + 63$.`, a: ["158"], hint: String.raw`Yig'indisi 100 bo'ladigan juftni toping.` },
    { q: String.raw`Qulay usulda hisoblang: $4 \cdot 19 \cdot 25$.`, a: ["1900"], hint: String.raw`$4 \cdot 25$ ni birinchi hisoblang.` },
    { q: String.raw`Taqsimot xossasi bilan hisoblang: $72 \cdot 139 - 72 \cdot 39$.`, a: ["7200"], hint: String.raw`72 ni qavsdan tashqariga chiqaring.` },
    { q: String.raw`Hisoblang: $2{,}5 \cdot 7{,}2 + 2{,}5 \cdot 2{,}8$.`, a: ["25"] },
    { q: String.raw`Og'zaki hisoblang: $101 \cdot 34$.`, a: ["3434"], hint: String.raw`$101 = 100 + 1$.` },
    { q: String.raw`Qulay usulda hisoblang: $124 - 42 + 226 - 18$.`, a: ["290"] },
    { q: String.raw`Qavsni oching va hisoblang: $0{,}65 - (18 - 0{,}35)$.`, a: ["-17"] },
    { q: String.raw`Hisoblang: $1 - (1 - (1 - 2))$.`, a: ["-1"], hint: String.raw`Ichki qavsdan boshlang.` },
    { q: String.raw`Qavslarni oching va hisoblang: $(-228 - 215) - (-28 + 315)$.`, a: ["-730"] },
    { q: String.raw`$-3ab$ ko'paytmaning koeffitsiyentini yozing.`, a: ["-3"] },
    { q: String.raw`$2a \cdot (-5) \cdot b \cdot 3$ ko'paytmaning koeffitsiyentini toping.`, a: ["-30"] },
    { q: String.raw`$-x$ ning koeffitsiyenti nechaga teng?`, a: ["-1"] },
    { q: String.raw`$\dfrac{2y}{5}$ ning koeffitsiyentini toping (javobni oddiy kasr ko'rinishida yozing, masalan 3/4).`, a: ["2/5", "0.4"] },
    { q: String.raw`Qavsni oching: $3(x + 4)$. Javobni $ax + b$ ko'rinishida yozing (masalan 5x+2).`, a: ["3x+12", "12+3x", "3*x+12"] },
    { q: String.raw`Qavsni oching: $-2(x - 5)$. Javobni $ax + b$ ko'rinishida yozing (masalan -4x+7).`, a: ["-2x+10", "10-2x", "-2*x+10"] },
    { q: String.raw`Soddalashtiring: $5 - (x + 7)$. Javobni $ax + b$ ko'rinishida yozing (masalan -x+3).`, a: ["-x-2", "-1x-2", "-2-x", "-1*x-2"] },
    { q: String.raw`Soddalashtiring: $4(2x - 3) + 5$. Javobni $ax + b$ ko'rinishida yozing.`, a: ["8x-7", "-7+8x", "8*x-7"] },
    { q: String.raw`Soddalashtiring: $2(x + 3) + 4(x - 1)$. Javobni $ax + b$ ko'rinishida yozing.`, a: ["6x+2", "2+6x", "6*x+2"] },
    { q: String.raw`Soddalashtiring: $5(a + 2) - 3(a - 1)$. Javobni $ka + b$ ko'rinishida yozing (masalan 4a+1).`, a: ["2a+13", "13+2a", "2*a+13"] },
    { q: String.raw`Soddalashtiring: $7x - (3x - 8)$. Javobni $ax + b$ ko'rinishida yozing.`, a: ["4x+8", "8+4x", "4*x+8"] },
    { q: String.raw`Soddalashtiring: $-(4 - 3y) + 2(y - 1)$. Javobni $ky + b$ ko'rinishida yozing (masalan 2y-3).`, a: ["5y-6", "-6+5y", "5*y-6"] },
    { q: String.raw`$3(x + 4) - 2(x + 5)$ ifodaning $x = 17$ dagi qiymatini toping.`, a: ["19"], hint: String.raw`Avval soddalashtiring.` },
    { q: String.raw`$6(a - 2) - 5(a - 3)$ ifodaning $a = -8$ dagi qiymatini toping.`, a: ["-5"] },
    { q: String.raw`$0{,}5(4x - 6) + 3$ ifodaning $x = 2{,}5$ dagi qiymatini toping.`, a: ["5"] },
    { q: String.raw`$3(2x - 1) - 4(x + 2)$ ni soddalashtiring. Hosil bo'lgan ifodada $x$ oldidagi koeffitsiyent nechaga teng?`, a: ["2"] },
    { q: String.raw`$2(3x + 5) - (x - 4)$ ni soddalashtiring. Hosil bo'lgan ifodaning ozod hadi (harfsiz son) nechaga teng?`, a: ["14"] },
    { q: String.raw`Do'konda 6 ta daftar (har biri 3 400 so'm) va 6 ta ruchka (har biri 1 600 so'm) olindi. Jami necha so'm to'landi?`, a: ["30000"], hint: String.raw`$6 \cdot (3400 + 1600)$.` },
    { q: String.raw`Bog'da 4 qator daraxt bor. Har bir qatorda $x$ tup olma va 5 tup nok o'sadi. $x = 12$ bo'lsa, bog'da jami necha tup daraxt bor?`, a: ["68"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi 8 sm, eni $(x + 3)$ sm. Uning yuzini $ax + b$ ko'rinishida yozing (masalan 5x+15).`, a: ["8x+24", "24+8x", "8*x+24"] },
    { q: String.raw`Lola $x$ ta konfet oldi, opasi Loladan 3 ta ko'p, ukasi esa Lolaning konfetlari sonining 2 baravaridan 1 ta kam konfet oldi. Uchalasi jami nechta konfet olganini $ax + b$ ko'rinishida yozing.`, a: ["4x+2", "2+4x", "4*x+2"], hint: String.raw`$x + (x + 3) + (2x - 1)$.` },
    { q: String.raw`1 kg olma 12 000 so'm, 1 kg nok 18 000 so'm. 2,5 kg olma va 2,5 kg nok uchun necha so'm to'lanadi?`, a: ["75000"] },
    { q: String.raw`Avtobusda $x$ yo'lovchi bor edi. Bekatda 7 kishi tushdi va 12 kishi chiqdi. $x = 23$ bo'lsa, avtobusda endi nechta yo'lovchi bor?`, a: ["28"] },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $(2x + 1)$ sm va $(x - 3)$ sm. $x = 5$ bo'lganda uning perimetri necha santimetr?`, a: ["26"], hint: String.raw`$P = 2(a + b)$, avval qavs ichini soddalashtiring.` },
    { q: String.raw`Do'konga 102 ta quti keltirildi, har bir qutida 35 tadan qalam bor. Jami nechta qalam keltirilgan?`, a: ["3570"], hint: String.raw`$(100 + 2) \cdot 35$.` },
    { q: String.raw`Muzqaymoq 4 500 so'm, sharbat 5 500 so'm turadi. 8 nafar do'st har biri bittadan muzqaymoq va bittadan sharbat oldi. Jami necha so'm sarflandi?`, a: ["80000"] },
    { q: String.raw`Sayohatchi 3 kun davomida har kuni $(x + 40)$ km yurdi, so'ng orqaga 25 km qaytdi. $x = 60$ bo'lsa, u boshlang'ich nuqtadan necha km uzoqlikda?`, a: ["275"] },
    { q: String.raw`★ Hisoblang: $1 - 2 + 3 - 4 + \ldots + 99 - 100$.`, a: ["-50"], hint: String.raw`Qo'shni hadlarni juftlang: $(1 - 2) + (3 - 4) + \ldots$` },
    { q: String.raw`★ Qulay usulda hisoblang: $37 \cdot 11 + 37 \cdot 22 + 37 \cdot 33 + 37 \cdot 34$.`, a: ["3700"] },
    { q: String.raw`★ $k(x - 2) + 3(x + 1)$ ifodani soddalashtirganda $x$ oldidagi koeffitsiyent 10 ga teng chiqdi. $k$ ni toping.`, a: ["7"] },
    { q: String.raw`★ $a$ ning qanday qiymatida $4(2x - 3) - a(x + 1)$ ifodaning qiymati $x$ ga bog'liq bo'lmaydi?`, a: ["8"], hint: String.raw`Qavslarni ochib, $x$ oldidagi koeffitsiyentni nolga tenglang.` }
  ],
  test: [
    {
      q: String.raw`Qaysi tenglik taqsimot xossasini ifodalaydi?`,
      o: [String.raw`$a + b = b + a$`, String.raw`$(ab)c = a(bc)$`, String.raw`$a(b + c) = ab + ac$`, String.raw`$a - b = a + (-b)$`],
      c: 2,
      e: String.raw`Taqsimot xossasi ko'paytirishni qo'shishga bog'laydi: $a(b + c) = ab + ac$. Qolganlari — o'rin almashtirish, guruhlash va ayirish qoidasi.`
    },
    {
      q: String.raw`$-7xy$ ko'paytmaning koeffitsiyenti nechaga teng?`,
      o: [String.raw`$-7$`, String.raw`7`, String.raw`$-1$`, String.raw`$xy$`],
      c: 0,
      e: String.raw`Koeffitsiyent — son ko'paytuvchi, ishorasi bilan birga: $-7$.`
    },
    {
      q: String.raw`Qavsni oching: $a - (b - c)$.`,
      o: [String.raw`$a - b - c$`, String.raw`$a + b - c$`, String.raw`$a - b + c$`, String.raw`$a + b + c$`],
      c: 2,
      e: String.raw`Qavs oldida minus — har bir hadning ishorasi o'zgaradi: $-b$ va $+c$.`
    },
    {
      q: String.raw`$-3(x - 4)$ qavsni ochilgan ko'rinishi qaysi?`,
      o: [String.raw`$-3x - 12$`, String.raw`$-3x + 12$`, String.raw`$-3x - 4$`, String.raw`$3x - 12$`],
      c: 1,
      e: String.raw`$(-3) \cdot x = -3x$, $(-3) \cdot (-4) = +12$.`
    },
    {
      q: String.raw`Qulay usulda hisoblang: $36 \cdot 17 + 36 \cdot 83$.`,
      o: [String.raw`3 060`, String.raw`360`, String.raw`36 000`, String.raw`3 600`],
      c: 3,
      e: String.raw`$36 \cdot (17 + 83) = 36 \cdot 100 = 3600$.`
    },
    {
      q: String.raw`Soddalashtiring: $3(2x + 1) - (x - 5)$.`,
      o: [String.raw`$5x - 2$`, String.raw`$5x + 8$`, String.raw`$7x + 8$`, String.raw`$5x + 6$`],
      c: 1,
      e: String.raw`$6x + 3 - x + 5 = 5x + 8$. $5x - 2$ — minusni faqat birinchi hadga qo'llash xatosi.`
    },
    {
      q: String.raw`$2x - 5x + x$ ni soddalashtirgandan keyin $x$ oldidagi koeffitsiyent nechaga teng?`,
      o: [String.raw`$-3$`, String.raw`$-2$`, String.raw`2`, String.raw`$-4$`],
      c: 1,
      e: String.raw`$(2 - 5 + 1)x = -2x$. $x$ ning koeffitsiyenti 1, uni unutmang.`
    },
    {
      q: String.raw`$5(a - 3) - 4(a - 2)$ ifodaning $a = 26$ dagi qiymati nechaga teng?`,
      o: [String.raw`3`, String.raw`49`, String.raw`19`, String.raw`33`],
      c: 2,
      e: String.raw`Soddalashtiramiz: $5a - 15 - 4a + 8 = a - 7$. $a = 26$ da $26 - 7 = 19$.`
    },
    {
      q: String.raw`Kitob $x$ so'm, daftar undan 3 000 so'm arzon. 4 ta kitob va 4 ta daftar uchun to'lov qaysi ifoda bilan topiladi?`,
      o: [String.raw`$4x - 3000$`, String.raw`$8x - 3000$`, String.raw`$8x - 12\,000$`, String.raw`$4x + 12\,000$`],
      c: 2,
      e: String.raw`$4(x + (x - 3000)) = 4(2x - 3000) = 8x - 12\,000$.`
    },
    {
      q: String.raw`Bo'yi 6 m, eni $(x + 4)$ m bo'lgan to'g'ri to'rtburchakli maydondan bo'yi 6 m, eni 2 m bo'lgan qism gulzorga ajratildi. Qolgan qismi yuzi $x = 9$ da necha kvadrat metr?`,
      o: [String.raw`78 m²`, String.raw`66 m²`, String.raw`64 m²`, String.raw`54 m²`],
      c: 1,
      e: String.raw`$6(x + 4) - 6 \cdot 2 = 6x + 24 - 12 = 6x + 12$. $x = 9$ da $54 + 12 = 66$ m².`
    }
  ],
  sources: [
    "Algebra: umumiy o'rta ta'lim maktablari uchun darslik — \"Qavslarni ochish qoidasi va koeffitsiyent\", \"Arifmetik amallarning xossalari\" (20–23-betlar).",
    "Matematika. Tadqiqot va kashfiyot, 1-qism: darslik — 4.3-mavzu \"Chiziqli ifodalarda qavslarni ochish\" (106-bet).",
    "F.-J. Servois. \"Essai sur un nouveau mode d'exposition des principes du calcul différentiel\", Annales de Gergonne, 1814 — \"commutatif\" va \"distributif\" atamalari.",
    "Encyclopaedia Britannica: \"Distributive law\", \"Commutative law\", \"Associative law\" maqolalari."
  ]
};
