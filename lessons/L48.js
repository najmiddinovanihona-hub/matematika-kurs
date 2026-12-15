// 48-dars: Chiziqli tenglama, al-Xorazmiy usuli
export default {
  n: 48,
  title: "Chiziqli tenglama, al-Xorazmiy usuli",
  book: "A7, 97–101",
  goals: [
    "Bu darsdan keyin siz qaysi tenglama chiziqli ekanini aniqlay olasiz va uni $ax = b$ ko'rinishga keltira olasiz.",
    "Bu darsdan keyin siz to'g'ri tenglikning ikki xossasidan foydalanib, chiziqli tenglamani qadam-baqadam yecha olasiz.",
    "Bu darsdan keyin siz al-Xorazmiyning ikki amali — «al-jabr» (hadni qarama-qarshi ishora bilan o'tkazish) va «val-muqobala» (teng hadlarni tashlab yuborish) ni qo'llay olasiz.",
    "Bu darsdan keyin siz chiziqli tenglamaning bitta ildizi bormi, ildizi yo'qmi yoki cheksiz ko'p ildizi bormi — aniqlay olasiz.",
    "Bu darsdan keyin siz oddiy matnli masalani chiziqli tenglama orqali yecha olasiz."
  ],
  theory: String.raw`
<h3>Tenglamalarning eng muhim oilasi — chiziqli tenglamalar</h3>
<p>Oldingi darsda biz oddiy tenglamalarni yechdik: $x + 7 = 12$, $3x = 21$, $x - 5 = 9$ kabi. Ularda noma'lum son faqat bir joyda turardi va uni topish uchun bitta amal yetardi. Endi esa noma'lum tenglamaning <b>ikkala tomonida</b> ham, <b>qavs ichida</b> ham, <b>kasr</b> bilan ham uchrashi mumkin bo'lgan tenglamalarni o'rganamiz. Masalan:</p>
<p>$$4x + 1 = 21, \qquad 3x - 4 = 10, \qquad (x - 2) + (x + 2) = 15, \qquad 2(5x - 4) = 8x + 2.$$</p>
<p>Bular tashqi ko'rinishi turlicha bo'lsa ham, bitta oilaga tegishli: ularni soddalashtirsak, oxirida hammasi <b>«son $\cdot\, x$ = son»</b> ko'rinishiga keladi. Bunday tenglamalar <b>chiziqli tenglamalar</b> deyiladi. Bu nom tasodifiy emas: keyinchalik siz $y = ax + b$ grafigi <b>to'g'ri chiziq</b> ekanini ko'rasiz.</p>
<p>Bu darsning yana bir qahramoni bor — yurtdoshimiz, buyuk matematik <b>Muhammad ibn Muso al-Xorazmiy</b>. Aynan u bundan qariyb 1200 yil oldin tenglamalarni yechishning umumiy usulini yozib qoldirgan, va bu usulning nomi — «al-jabr» — butun bir fanga, <b>algebraga</b> nom bo'lgan. Bugun biz uning usulini zamonaviy yozuvda o'rganamiz.</p>
<p>Dars rejasi:</p>
<ol>
<li>Chiziqli tenglama nima: $ax = b$ ko'rinishi, $a$ va $b$ koeffitsiyentlar.</li>
<li>To'g'ri tenglikning ikki xossasi — tarozi g'oyasi.</li>
<li>$ax = b$ ni yechish va ildizlar soni: bitta, yo'q yoki cheksiz ko'p.</li>
<li>Al-Xorazmiy usuli: «al-jabr» va «val-muqobala».</li>
<li>Umumiy algoritm: qavslar, kasrlar, o'nli kasrlar bilan tenglamalar.</li>
<li>Teng kuchli tenglamalar, ko'p uchraydigan xatolar va masalalar.</li>
</ol>

<h3>Chiziqli tenglama — soddalashtirilganda $ax = b$ ko'rinishga keladigan tenglama</h3>
<div class="box def"><b>Ta'rif.</b> $ax = b$ ko'rinishidagi tenglama <b>bir noma'lumli chiziqli tenglama</b> deyiladi. Bu yerda $x$ — noma'lum, $a$ va $b$ — berilgan sonlar. $a$ — <b>noma'lum oldidagi koeffitsiyent</b>, $b$ — <b>ozod had</b> (noma'lumsiz son).</div>
<p>Masalan, $5x = 7$ tenglamada $a = 5$, $b = 7$; $-x = 9{,}1$ tenglamada $a = -1$ (chunki $-x = -1 \cdot x$), $b = 9{,}1$; $0{,}2x = 12$ tenglamada $a = 0{,}2$, $b = 12$. Hatto $0x = 12$ ham shu ko'rinishda: $a = 0$, $b = 12$ — bunday «g'alati» holatlarni pastda alohida ko'rib chiqamiz.</p>
<p>Amalda tenglama ko'pincha darhol $ax = b$ ko'rinishida bo'lmaydi. Masalan, $4x + 1 = 21$ tenglamada chap tomonda qo'shimcha $+1$ bor. Lekin uni bir-ikki qadamda $4x = 20$ ko'rinishga keltirish mumkin. Shuning uchun keng ma'noda <b>chiziqli tenglama</b> deb, qavslarni ochib, o'xshash hadlarni ixchamlagandan so'ng $ax = b$ ko'rinishga keladigan har qanday tenglamani aytamiz.</p>
<div class="box rule"><b>Qoida.</b> Tenglama chiziqli bo'lishi uchun noma'lum faqat <b>birinchi darajada</b> qatnashishi kerak: $x^2$, $x \cdot x$, $x^3$ bo'lmasligi, va noma'lum <b>maxrajda</b> turmasligi kerak (masalan, $\frac{4}{x}$ bo'lmasin).</div>
<table class="tbl">
<tr><th>Tenglama</th><th>Chiziqlimi?</th><th>Sababi</th></tr>
<tr><td>$5x = 7$</td><td>ha</td><td>tayyor $ax = b$ ko'rinish: $a = 5$, $b = 7$</td></tr>
<tr><td>$0{,}7x - 5 = 0$</td><td>ha</td><td>$0{,}7x = 5$ ga keladi</td></tr>
<tr><td>$-5{,}8 = 4{,}4x$</td><td>ha</td><td>tomonlarni almashtirsak $4{,}4x = -5{,}8$</td></tr>
<tr><td>$2(5x - 4) = 8x + 2$</td><td>ha</td><td>$10x - 8 = 8x + 2 \Rightarrow 2x = 10$</td></tr>
<tr><td>$\frac{4}{x} = 2x$</td><td>yo'q</td><td>noma'lum maxrajda</td></tr>
<tr><td>$x^2 = 9$</td><td>yo'q</td><td>noma'lum ikkinchi darajada</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Tenglamaning <b>ildizi</b> (yechimi) — tenglamaga qo'yilganda uni to'g'ri tenglikka aylantiradigan son. <b>Tenglamani yechish</b> — uning barcha ildizlarini topish yoki ildizi yo'qligini ko'rsatish.</div>

<h3>To'g'ri tenglikning ikki xossasi — tenglama bu muvozanatdagi tarozi</h3>
<p>Tenglamani pallali tarozi deb tasavvur qiling. Chap pallada — tenglamaning chap qismi, o'ng pallada — o'ng qismi. Tenglik to'g'ri bo'lsa, tarozi muvozanatda. Agar ikkala pallaga bir xil yuk qo'shsak yoki ikkalasidan bir xil yuk olsak, tarozi yana muvozanatda qoladi. Agar ikkala palladagi yukni bir xil marta ko'paytirsak yoki teng bo'laklarga bo'lsak ham, muvozanat buzilmaydi.</p>
<figure class="fig"><svg viewBox="0 0 560 280" role="img" aria-label="Tarozi: chapda ikkita x quti va uchta birlik, o'ngda yettita birlik"><polygon points="280,120 250,250 310,250" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="200" y1="250" x2="360" y2="250" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="120" x2="490" y2="120" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="280" cy="120" r="8" fill="var(--red)"/><line x1="90" y1="120" x2="70" y2="190" stroke="currentColor" stroke-width="2"/><line x1="190" y1="120" x2="210" y2="190" stroke="currentColor" stroke-width="2"/><line x1="370" y1="120" x2="350" y2="190" stroke="currentColor" stroke-width="2"/><line x1="470" y1="120" x2="490" y2="190" stroke="currentColor" stroke-width="2"/><path d="M50,190 L230,190 L215,205 L65,205 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><path d="M330,190 L510,190 L495,205 L345,205 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="62" y="142" width="40" height="46" rx="6" fill="var(--blue2)"/><text x="82" y="166" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle" dominant-baseline="middle">x</text><rect x="108" y="142" width="40" height="46" rx="6" fill="var(--blue2)"/><text x="128" y="166" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle" dominant-baseline="middle">x</text><circle cx="166" cy="176" r="12" fill="var(--red)"/><circle cx="192" cy="176" r="12" fill="var(--red)"/><circle cx="218" cy="176" r="12" fill="var(--red)"/><circle cx="350" cy="176" r="12" fill="var(--red)"/><circle cx="376" cy="176" r="12" fill="var(--red)"/><circle cx="402" cy="176" r="12" fill="var(--red)"/><circle cx="428" cy="176" r="12" fill="var(--red)"/><circle cx="454" cy="176" r="12" fill="var(--red)"/><circle cx="480" cy="176" r="12" fill="var(--red)"/><circle cx="415" cy="152" r="12" fill="var(--red)"/><text x="140" y="40" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">2x + 3</text><text x="280" y="40" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">=</text><text x="420" y="40" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">7</text></svg><figcaption>$2x + 3 = 7$: ko'k quti — noma'lum $x$, qizil doira — 1 birlik. Ikkala palladan 3 tadan doira olsak, $2x = 4$ qoladi; har bir pallani teng ikkiga bo'lsak, $x = 2$.</figcaption></figure>
<table class="tbl">
<tr><th>Xossa so'z bilan</th><th>Umumiy ko'rinishda</th><th>Misol</th></tr>
<tr><td>1. To'g'ri tenglikning ikkala qismiga bir xil son qo'shilsa yoki ikkala qismidan bir xil son ayrilsa, yana to'g'ri tenglik hosil bo'ladi.</td><td>$a = b$ bo'lsa, $a + c = b + c$ va $a - c = b - c$</td><td>$15 = 15$<br>$15 + 9 = 15 + 9$<br>$15 - 9 = 15 - 9$</td></tr>
<tr><td>2. To'g'ri tenglikning ikkala qismi noldan farqli bir xil songa ko'paytirilsa yoki bo'linsa, yana to'g'ri tenglik hosil bo'ladi.</td><td>$a = b$ va $c \ne 0$ bo'lsa, $a \cdot c = b \cdot c$ va $a : c = b : c$</td><td>$15 = 15$<br>$15 \cdot 5 = 15 \cdot 5$<br>$15 : 5 = 15 : 5$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Nolga ko'paytirish «taqiqlangan» emas, lekin foydasiz: $x = 3$ ni ikkala tomonini $0$ ga ko'paytirsak $0 = 0$ chiqadi va ildiz haqidagi ma'lumot yo'qoladi. Nolga bo'lish esa umuman mumkin emas. Shuning uchun xossada $c \ne 0$ sharti bor.</div>
<p>Shu ikki xossa tenglamani yechishning butun «texnikasi»dir. Har bir qadamda biz ikkala tomonga bir xil amal bajaramiz va tarozining muvozanatini saqlaymiz — natijada ildiz o'zgarmaydi.</p>
<div class="box ex"><b>1-misol.</b> $3(3x + 2) = 42$ tenglamani yeching.
<ol class="steps">
<li>Qavsni ochamiz: $9x + 6 = 42$.</li>
<li>Ikkala qismidan $6$ ni ayiramiz (1-xossa): $9x = 36$.</li>
<li>Ikkala qismini $9$ ga bo'lamiz (2-xossa): $x = 4$.</li>
<li>Tekshiramiz: $3(3 \cdot 4 + 2) = 3 \cdot 14 = 42$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> $x = 4$.</p></div>
<div class="box ex"><b>2-misol.</b> $3(2x + 1) = 4x + 7$ tenglamani yeching.
<ol class="steps">
<li>Qavsni ochamiz: $6x + 3 = 4x + 7$.</li>
<li>Ikkala qismidan $4x$ ni ayiramiz: $2x + 3 = 7$.</li>
<li>Ikkala qismidan $3$ ni ayiramiz: $2x = 4$.</li>
<li>Ikkala qismini $2$ ga bo'lamiz: $x = 2$.</li>
<li>Tekshiruv: chapda $3(2 \cdot 2 + 1) = 15$, o'ngda $4 \cdot 2 + 7 = 15$ — teng.</li>
</ol>
<p><b>Javob:</b> $x = 2$.</p></div>

<h3>$ax = b$ ni yechish: $a \ne 0$ bo'lsa, ikkala qismni $a$ ga bo'lamiz</h3>
<p>Agar $a \ne 0$ bo'lsa, $ax = b$ tenglamaning ikkala qismini $a$ ga bo'lamiz va yagona ildizni olamiz:</p>
<p>$$ax = b \quad \Rightarrow \quad x = \frac{b}{a} \qquad (a \ne 0).$$</p>
<p>Bu yerda manfiy sonlarga bo'lish qoidalari (18–22-darslar) juda kerak bo'ladi: ishoralari bir xil bo'lsa bo'linma musbat, har xil bo'lsa manfiy.</p>
<table class="tbl">
<tr><th>Tenglama</th><th>Amal</th><th>Ildiz</th></tr>
<tr><td>$5x = 20$</td><td>$20 : 5$</td><td>$x = 4$</td></tr>
<tr><td>$-10x = 110$</td><td>$110 : (-10)$</td><td>$x = -11$</td></tr>
<tr><td>$-6x = -18$</td><td>$(-18) : (-6)$</td><td>$x = 3$</td></tr>
<tr><td>$5x = 0$</td><td>$0 : 5$</td><td>$x = 0$</td></tr>
<tr><td>$2x = 7$</td><td>$7 : 2$</td><td>$x = \frac{7}{2} = 3{,}5$</td></tr>
<tr><td>$0{,}04x = 0{,}4$</td><td>$0{,}4 : 0{,}04$</td><td>$x = 10$</td></tr>
<tr><td>$\frac{1}{4}x = -7$</td><td>$-7 : \frac{1}{4} = -7 \cdot 4$</td><td>$x = -28$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Kasr koeffitsiyentga bo'lish — unga teskari songa ko'paytirish: $\frac{2}{3}x = \frac{2}{3}$ bo'lsa, $x = \frac{2}{3} \cdot \frac{3}{2} = 1$. $\frac{1}{7}y = \frac{1}{2}$ bo'lsa, $y = \frac{1}{2} \cdot 7 = \frac{7}{2}$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $5x = 0$ ni ko'rib «ildiz yo'q» deyish. Aslida $x = 0 : 5 = 0$ — ildiz bor va u nolga teng. «Ildiz yo'q» holati boshqacha — u faqat $a = 0$ bo'lganda yuz beradi.</div>

<h3>Ildizlar soni: bitta, umuman yo'q yoki cheksiz ko'p</h3>
<p>Endi $a = 0$ bo'lgan holatlarni ko'raylik. Unda tenglama $0 \cdot x = b$ ko'rinishida bo'ladi. Nolga bo'lib bo'lmaydi, shuning uchun mulohaza qilamiz: $0 \cdot x$ har doim $0$ ga teng, $x$ qanday bo'lishidan qat'i nazar.</p>
<ul>
<li>Agar $b \ne 0$ bo'lsa, $0 \cdot x = b$ hech qachon to'g'ri bo'lmaydi: chap tomonda doim $0$, o'ngda esa noldan farqli son. <b>Ildiz yo'q.</b></li>
<li>Agar $b = 0$ bo'lsa, $0 \cdot x = 0$ istalgan $x$ da to'g'ri. <b>Har qanday son ildiz</b> — ildizlar cheksiz ko'p.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 600 250" role="img" aria-label="ax = b tenglamaning uch holati sxemasi"><rect x="230" y="10" width="140" height="50" rx="12" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="300" y="36" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle" dominant-baseline="middle">ax = b</text><line x1="300" y1="60" x2="100" y2="130" stroke="currentColor" stroke-width="2"/><line x1="300" y1="60" x2="300" y2="130" stroke="currentColor" stroke-width="2"/><line x1="300" y1="60" x2="500" y2="130" stroke="currentColor" stroke-width="2"/><text x="170" y="88" fill="var(--blue2)" font-size="16" font-weight="800" text-anchor="middle">a ≠ 0</text><text x="335" y="100" fill="var(--red)" font-size="16" font-weight="800" text-anchor="start">a = 0, b ≠ 0</text><text x="440" y="82" fill="currentColor" font-size="16" font-weight="800" text-anchor="start">a = 0, b = 0</text><rect x="20" y="130" width="160" height="100" rx="12" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="100" y="160" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle">bitta ildiz</text><text x="100" y="200" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">x = b : a</text><rect x="220" y="130" width="160" height="100" rx="12" fill="none" stroke="var(--red)" stroke-width="3"/><text x="300" y="160" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle">ildiz yo'q</text><text x="300" y="200" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">0 · x = 5 ✗</text><rect x="420" y="130" width="160" height="100" rx="12" fill="none" stroke="currentColor" stroke-width="3"/><text x="500" y="160" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle">cheksiz ko'p</text><text x="500" y="200" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">0 · x = 0 ✓</text></svg><figcaption>Bir noma'lumli chiziqli tenglama ildizlar soniga qarab uch xil bo'ladi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> $ax = b$ chiziqli tenglamada:<br>1) $a \ne 0$ bo'lsa — <b>yagona ildiz</b> $x = \frac{b}{a}$;<br>2) $a = 0$, $b \ne 0$ bo'lsa — <b>ildiz yo'q</b>;<br>3) $a = 0$, $b = 0$ bo'lsa — <b>cheksiz ko'p ildiz</b> ($x$ ning har qanday qiymati ildiz).</div>
<div class="box ex"><b>3-misol.</b> Uchta tenglamaning ildizlar sonini aniqlang: a) $3(x - 2) = 12$; b) $x + 5 = x$; c) $2(x - 1) = 2(x - 7) + 12$.
<ol class="steps">
<li>a) $3x - 6 = 12 \Rightarrow 3x = 18 \Rightarrow x = 6$. Bitta ildiz.</li>
<li>b) Ikkala qismidan $x$ ni ayiramiz: $5 = 0$, ya'ni $0 \cdot x = -5$. Bu hech qachon to'g'ri emas — ildiz yo'q.</li>
<li>c) Qavslarni ochamiz: $2x - 2 = 2x - 14 + 12$, ya'ni $2x - 2 = 2x - 2$. Ikkala qismidan $2x$ ni ayirsak $-2 = -2$, ya'ni $0 \cdot x = 0$ — istalgan $x$ ildiz.</li>
</ol>
<p><b>Javob:</b> a) bitta ildiz $x = 6$; b) ildiz yo'q; c) cheksiz ko'p ildiz.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Agar yechish davomida $x$ butunlay «yo'qolib», noto'g'ri tenglik ($5 = 0$, $-1 = 3$) qolsa — ildiz yo'q. To'g'ri tenglik ($-2 = -2$, $0 = 0$) qolsa — ildizlar cheksiz ko'p. Ikki tomonda ham $x$ oldidagi koeffitsiyent bir xil bo'lsa, shunday hol yuz beradi.</div>

<h3>Al-Xorazmiy usuli: «al-jabr» — hadni qarama-qarshi ishora bilan boshqa tomonga o'tkazish</h3>
<p>Al-Xorazmiy tenglamani soddalashtirish uchun ikkita asosiy amalni ta'riflagan. Birinchisi — <b>«al-jabr»</b>. Arabcha bu so'z «to'ldirish», «tiklash» degan ma'noni beradi. Al-Xorazmiy davrida manfiy sonlar hali qabul qilinmagan edi, shuning uchun tenglamada «ayirilgan» (kamaytiruvchi) had bo'lsa, u ikkala tomonga shu hadni qo'shib, kamchilikni «to'ldirar» edi. Natijada ayirilgan had yo'qolib, boshqa tomonda qo'shiluvchi bo'lib paydo bo'lardi.</p>
<p>Zamonaviy tilda bu shunday qoidaga aylanadi:</p>
<div class="box rule"><b>Qoida (al-jabr).</b> Tenglamaning istalgan hadini bir qismidan ikkinchi qismiga <b>qarama-qarshi ishora bilan</b> o'tkazish mumkin: $+$ bo'lsa $-$ bo'lib, $-$ bo'lsa $+$ bo'lib o'tadi. Tenglamaning ildizlari bundan o'zgarmaydi.</div>
<p>Nega bu to'g'ri? Chunki bu aslida 1-xossaning qisqa yozuvi. $5x - 4 = 3x + 8$ da $-4$ ni o'ngga o'tkazish — ikkala tomonga $4$ ni qo'shish demak: $5x = 3x + 12$. $3x$ ni chapga o'tkazish — ikkala tomondan $3x$ ni ayirish demak: $5x - 3x = 12$.</p>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Al-jabr: 3x chapga minus 3x bo'lib, minus 4 o'ngga plyus 4 bo'lib o'tadi"><text x="80" y="110" fill="currentColor" font-size="34" font-weight="800" text-anchor="middle">5x</text><text x="160" y="110" fill="var(--red)" font-size="34" font-weight="800" text-anchor="middle">− 4</text><text x="250" y="110" fill="currentColor" font-size="34" font-weight="800" text-anchor="middle">=</text><text x="340" y="110" fill="var(--blue2)" font-size="34" font-weight="800" text-anchor="middle">3x</text><text x="440" y="110" fill="currentColor" font-size="34" font-weight="800" text-anchor="middle">+ 8</text><path d="M340,75 C320,15 150,15 120,62" fill="none" stroke="var(--blue2)" stroke-width="3"/><polygon points="120,62 112,46 130,50" fill="var(--blue2)"/><text x="230" y="22" fill="var(--blue2)" font-size="18" font-weight="800" text-anchor="middle">chapga −3x bo'lib</text><path d="M160,125 C190,195 420,195 470,128" fill="none" stroke="var(--red)" stroke-width="3"/><polygon points="470,128 474,146 458,138" fill="var(--red)"/><text x="315" y="205" fill="var(--red)" font-size="18" font-weight="800" text-anchor="middle">o'ngga +4 bo'lib</text></svg><figcaption>$5x - 4 = 3x + 8 \;\Rightarrow\; 5x - 3x = 8 + 4 \;\Rightarrow\; 2x = 12 \;\Rightarrow\; x = 6$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> $5x - 4 = 3x + 8$ tenglamani al-jabr yordamida yeching.
<ol class="steps">
<li>Noma'lumli hadlarni chapga, sonlarni o'ngga yig'amiz: $3x$ chapga $-3x$ bo'lib, $-4$ o'ngga $+4$ bo'lib o'tadi: $5x - 3x = 8 + 4$.</li>
<li>O'xshash hadlarni ixchamlaymiz: $2x = 12$.</li>
<li>Ikkala qismni $2$ ga bo'lamiz: $x = 6$.</li>
<li>Tekshiruv: $5 \cdot 6 - 4 = 26$, $3 \cdot 6 + 8 = 26$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> $x = 6$.</p></div>

<h3>«Val-muqobala» — ikkala tomondagi teng hadlarni tashlab yuborish</h3>
<p>Ikkinchi amal — <b>«val-muqobala»</b>, ya'ni «ro'para qo'yish», «qarama-qarshi qo'yish». Tenglamaning ikki tomonini bir-biriga ro'para qo'yib, ikkalasida ham bor bo'lgan bir xil hadlarni olib tashlaymiz (yoki ikkala tomondagi o'xshash hadlardan kichigini ayiramiz). Bu ham 1-xossaning natijasi: ikkala tomondan bir xil narsani ayirsak, tenglik saqlanadi.</p>
<div class="box rule"><b>Qoida (val-muqobala).</b> Agar tenglamaning ikkala qismida bir xil had bo'lsa, uni ikkala qismdan ham tashlab yuborish mumkin. Agar ikkala qismda o'xshash hadlar bo'lsa, katta tomondan kichigini ayirib, kichik tomonda uni yo'qotamiz.</div>
<div class="box ex"><b>5-misol.</b> $11x - 7 + 3x = 9 + 11x - 7$ tenglamani yeching.
<ol class="steps">
<li>Ikkala qismda ham $11x$ va $-7$ bor. Val-muqobala: ular bilan «xayrlashamiz» — ikkala qismdan tashlab yuboramiz.</li>
<li>Qoladi: $3x = 9$.</li>
<li>$x = 9 : 3 = 3$.</li>
<li>Tekshiruv: chapda $33 - 7 + 9 = 35$, o'ngda $9 + 33 - 7 = 35$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> $x = 3$.</p></div>
<div class="box ex"><b>6-misol.</b> $7x + 10 = 4x + 25$ tenglamani val-muqobala yordamida yeching.
<ol class="steps">
<li>Ikkala qismda ham $x$ li had bor: chapda $7x$, o'ngda $4x$. Ikkala qismdan $4x$ ni ayiramiz: $3x + 10 = 25$.</li>
<li>Ikkala qismda son bor: $10$ va $25$. Ikkala qismdan $10$ ni ayiramiz: $3x = 15$.</li>
<li>$x = 5$.</li>
</ol>
<p><b>Javob:</b> $x = 5$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Al-jabr — ayirilgan hadni «to'ldirib», ishorasini o'zgartirib boshqa tomonga o'tkazish. Val-muqobala — ikki tomondagi bir xil hadlarni qisqartirish. Ikkalasi ham tarozining muvozanatini saqlaydi.</div>

<h3>Tarixdan: Bag'doddagi kitob va «algebra» so'zining tug'ilishi</h3>
<div class="box fact"><b>Tarixdan.</b> Abu Abdulloh Muhammad ibn Muso al-Xorazmiy taxminan 783-yilda Xorazmda tug'ilgan va 850-yil atrofida Bag'dodda vafot etgan. IX asrda u Bag'doddagi «Bayt ul-hikma» («Donishmandlik uyi») deb atalgan ilmiy markazda xalifa al-Ma'mun davrida ishlagan. U yozgan algebraik risolaning to'liq nomi — <b>«Al-kitob al-muxtasar fi hisob al-jabr val-muqobala»</b> («Al-jabr va al-muqobala hisobi haqida qisqacha kitob»).</div>
<p>Bu risola uch qismdan iborat: algebraik qism (oxirida savdo muomalalari haqidagi bob bilan), o'lchashga oid geometrik qism va meros taqsimlashga oid «Vasiyatlar kitobi». Ya'ni al-Xorazmiy algebrani savdo, meros, yer o'lchash, me'morchilik va sug'orish kabi hayotiy masalalarni hal qilish uchun yaratgan.</p>
<p>Qiziq tomoni shundaki, al-Xorazmiy kitobida <b>hech qanday belgi yo'q</b> — barcha tenglamalar so'z bilan yozilgan. Noma'lumni u «shay» (narsa) deb, uning kvadratini «mol» deb, oddiy sonni «dirham» deb atagan. Masalan, bizning $2x + 3 = 7$ tenglamamiz uning tilida taxminan shunday eshitilardi: «ikki narsa va uch dirham yetti dirhamga teng». Harflar va $=$ belgisi Yevropada ancha keyin, XVI–XVII asrlarda paydo bo'ldi.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> Kitob nomidagi «al-jabr» so'zi lotin tilida «algebra» bo'lib, yangi fanning nomiga aylandi. Al-Xorazmiyning hind raqamlari va hisob haqidagi boshqa asari lotinchaga «Dixit Algorizmi» («Al-Xorazmiy shunday deydi») so'zlari bilan boshlangan — shundan <b>«algoritm»</b> so'zi kelib chiqqan. Bugun har bir kompyuter dasturi algoritm asosida ishlaydi, ya'ni har safar kompyuterni ishlatganingizda yurtdoshimizning ismini eslaysiz!</div>

<h3>Umumiy algoritm: qavslar → al-jabr → val-muqobala → bo'lish → tekshiruv</h3>
<p>Endi barcha qadamlarni bitta tartibga keltiramiz. Ko'pchilik chiziqli tenglamalarni shu yo'l bilan yechish mumkin:</p>
<ol>
<li>Kasr maxrajlari bo'lsa, ikkala qismni maxrajlarning umumiy karralisiga ko'paytirib, kasrlardan qutulamiz.</li>
<li>Qavslarni ochamiz (o'tgan darsdagi taqsimot qonuni: $a(b + c) = ab + ac$, qavs oldida minus bo'lsa ichidagi ishoralar o'zgaradi).</li>
<li><b>Al-jabr:</b> noma'lumli hadlarni bir tomonga, sonlarni ikkinchi tomonga qarama-qarshi ishora bilan o'tkazamiz.</li>
<li><b>Val-muqobala</b> va ixchamlash: o'xshash hadlarni qo'shamiz, teng hadlarni tashlab yuboramiz. $ax = b$ hosil bo'ladi.</li>
<li>$a \ne 0$ bo'lsa, $x = b : a$. $a = 0$ bo'lsa, ildizlar sonini qoidaga ko'ra aniqlaymiz.</li>
<li><b>Tekshiruv:</b> topilgan sonni dastlabki tenglamaga qo'yamiz.</li>
</ol>
<div class="box ex"><b>7-misol.</b> $9(x + 5) = 6(x + 9)$ tenglamani yeching.
<ol class="steps">
<li>Qavslarni ochamiz: $9x + 45 = 6x + 54$.</li>
<li>Al-jabr: $9x - 6x = 54 - 45$.</li>
<li>Ixchamlaymiz: $3x = 9$.</li>
<li>$x = 3$. Tekshiruv: $9 \cdot 8 = 72$, $6 \cdot 12 = 72$.</li>
</ol>
<p><b>Javob:</b> $x = 3$.</p></div>
<div class="box ex"><b>8-misol.</b> $0{,}8x + 14 = 2 - 1{,}6x$ tenglamani yeching.
<ol class="steps">
<li>Al-jabr: $-1{,}6x$ chapga $+1{,}6x$ bo'lib, $14$ o'ngga $-14$ bo'lib o'tadi: $0{,}8x + 1{,}6x = 2 - 14$.</li>
<li>Ixchamlaymiz: $2{,}4x = -12$.</li>
<li>$x = -12 : 2{,}4 = -5$.</li>
<li>Tekshiruv: $0{,}8 \cdot (-5) + 14 = 10$, $2 - 1{,}6 \cdot (-5) = 2 + 8 = 10$.</li>
</ol>
<p><b>Javob:</b> $x = -5$.</p></div>
<div class="box ex"><b>9-misol.</b> $\frac{x}{3} + \frac{x}{4} = 14$ tenglamani yeching.
<ol class="steps">
<li>3 va 4 ning eng kichik umumiy karralisi — $12$. Ikkala qismni $12$ ga ko'paytiramiz: $4x + 3x = 168$.</li>
<li>Ixchamlaymiz: $7x = 168$.</li>
<li>$x = 24$. Tekshiruv: $24 : 3 + 24 : 4 = 8 + 6 = 14$.</li>
</ol>
<p><b>Javob:</b> $x = 24$.</p></div>
<div class="box ex"><b>10-misol.</b> $(4x + 15) - (15 - 3x) = 120 - x$ tenglamani yeching.
<ol class="steps">
<li>Qavslarni ochamiz; ikkinchi qavs oldida minus bor, shuning uchun ichidagi ishoralar o'zgaradi: $4x + 15 - 15 + 3x = 120 - x$.</li>
<li>Ixchamlaymiz: $7x = 120 - x$.</li>
<li>Al-jabr: $7x + x = 120$, ya'ni $8x = 120$.</li>
<li>$x = 15$. Tekshiruv: $(60 + 15) - (15 - 45) = 75 + 30 = 105$; $120 - 15 = 105$.</li>
</ol>
<p><b>Javob:</b> $x = 15$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kasrdan qutulishda faqat kasrli hadni ko'paytirib, boshqa hadlarni unutib qo'yish. $\frac{x}{2} + 3 = 5$ ni $2$ ga ko'paytirsak, $x + 6 = 10$ bo'ladi, $x + 3 = 10$ emas! Ikkala qismning <b>har bir hadi</b> ko'paytiriladi.</div>

<h3>Teng kuchli tenglamalar — ildizlari bir xil bo'lgan tenglamalar</h3>
<div class="box def"><b>Ta'rif.</b> Ildizlari bir xil bo'lgan tenglamalar <b>teng kuchli</b> tenglamalar deyiladi. Ildizi yo'q tenglamalar ham o'zaro teng kuchli hisoblanadi.</div>
<p>Tenglamani yechishdagi har bir to'g'ri qadam (qavs ochish, al-jabr, val-muqobala, nolga teng bo'lmagan songa ko'paytirish yoki bo'lish) berilgan tenglamani unga <b>teng kuchli</b> tenglamaga almashtiradi. Shuning uchun oxirgi oddiy tenglama $x = 6$ ning ildizi dastlabki murakkab tenglamaning ham ildizi bo'ladi.</p>
<p>Masalan, $3x - 4 = 0$ va $3x = 4$ teng kuchli (ikkalasining ildizi $\frac{4}{3}$). $-5x = 35$ va $x = -7$ ham teng kuchli. Lekin $0{,}1x = 9$ va $x = 0{,}9$ teng kuchli emas: birinchisining ildizi $90$, ikkinchisiniki $0{,}9$.</p>
<div class="box ex"><b>11-misol.</b> $x - 2 = 3 - 2x$ tenglamaga teng kuchli tenglamani toping: a) $2 - x = 2x - 3$; b) $x - 2x = 3 - 2$.
<ol class="steps">
<li>Berilgan tenglama: $x + 2x = 3 + 2$, $3x = 5$, $x = \frac{5}{3}$.</li>
<li>a) $2 + 3 = 2x + x$, $3x = 5$, $x = \frac{5}{3}$ — teng kuchli (aslida bu berilgan tenglamaning ikkala qismini $-1$ ga ko'paytirish).</li>
<li>b) $-x = 1$, $x = -1$ — teng kuchli emas (al-jabrda ishoralar noto'g'ri o'tkazilgan).</li>
</ol>
<p><b>Javob:</b> a) teng kuchli; b) teng kuchli emas.</p></div>

<h3>Ko'p uchraydigan xatolar — oldindan bilib qo'ying</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Hadni boshqa tomonga o'tkazganda ishorasini o'zgartirmaslik: $3x + 5 = 20 \Rightarrow 3x = 20 + 5$ — <b>xato</b>. To'g'risi: $3x = 20 - 5 = 15$, $x = 5$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Koeffitsiyentni «ayirish»: $4x = 12 \Rightarrow x = 12 - 4 = 8$ — xato. $4x$ — bu $4$ marta $x$, shuning uchun bo'lamiz: $x = 12 : 4 = 3$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Manfiy koeffitsiyentga bo'lishda ishorani yo'qotish: $-3x = 12 \Rightarrow x = 4$ — xato. To'g'risi: $x = 12 : (-3) = -4$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Qavs oldidagi sonni faqat birinchi hadga ko'paytirish: $2(x + 6) = 2x + 6$ — xato. To'g'risi: $2x + 12$.</div>
<p>Bu xatolardan qochishning eng yaxshi yo'li — har doim <b>tekshiruv</b> qilish: topilgan ildizni dastlabki tenglamaga qo'yib, chap va o'ng qismni alohida hisoblash. Agar ular teng chiqmasa — qayerdadir xato bor.</p>

<h3>Hayotda: masalani tenglama tiliga o'girish</h3>
<p>Al-Xorazmiy algebrani aynan hayotiy masalalar uchun yaratgan edi. Tenglama tuzishda uch qadam bor: 1) noma'lumni harf bilan belgilaymiz; 2) shartdagi bog'lanishni tenglik ko'rinishida yozamiz; 3) tenglamani yechib, javobni shart bo'yicha tekshiramiz. Bu mavzuni keyingi darsda batafsil o'rganamiz, hozir esa ikkita namuna.</p>
<div class="box ex"><b>12-misol.</b> Ota 40 yoshda, o'g'li 12 yoshda. Necha yildan keyin ota o'g'lidan 2 marta katta bo'ladi?
<ol class="steps">
<li>$t$ yildan keyin otaning yoshi $40 + t$, o'g'liniki $12 + t$ bo'ladi.</li>
<li>Shart: $40 + t = 2(12 + t)$.</li>
<li>$40 + t = 24 + 2t$; al-jabr: $40 - 24 = 2t - t$; $t = 16$.</li>
<li>Tekshiruv: 16 yildan keyin ota $56$, o'g'li $28$ yoshda; $56 = 2 \cdot 28$.</li>
</ol>
<p><b>Javob:</b> 16 yildan keyin.</p></div>
<div class="box ex"><b>13-misol</b> (al-Xorazmiy uslubida). Bir kishi pulining uchdan birini va to'rtdan birini sarfladi, unda 10 dirham qoldi. Dastlab unda necha dirham bor edi?
<ol class="steps">
<li>Dastlabki pul — $x$ dirham. Sarflangan: $\frac{x}{3} + \frac{x}{4}$.</li>
<li>Tenglama: $x - \frac{x}{3} - \frac{x}{4} = 10$.</li>
<li>$12$ ga ko'paytiramiz: $12x - 4x - 3x = 120$, ya'ni $5x = 120$.</li>
<li>$x = 24$. Tekshiruv: $24 - 8 - 6 = 10$.</li>
</ol>
<p><b>Javob:</b> 24 dirham.</p></div>

<h3>Xulosa</h3>
<ul>
<li>$ax = b$ — bir noma'lumli chiziqli tenglama; $a$ — koeffitsiyent, $b$ — ozod had. Soddalashtirilganda shu ko'rinishga keladigan tenglamalar ham chiziqli.</li>
<li>To'g'ri tenglikning ikkala qismiga bir xil son qo'shish/ayirish, ikkala qismini noldan farqli songa ko'paytirish/bo'lish mumkin — ildiz o'zgarmaydi.</li>
<li>$a \ne 0$: bitta ildiz $x = \frac{b}{a}$; $a = 0, b \ne 0$: ildiz yo'q; $a = 0, b = 0$: cheksiz ko'p ildiz.</li>
<li><b>Al-jabr</b> — hadni boshqa tomonga qarama-qarshi ishora bilan o'tkazish. <b>Val-muqobala</b> — ikkala tomondagi teng hadlarni tashlab yuborish.</li>
<li>Algoritm: kasrdan qutulish → qavslarni ochish → al-jabr → ixchamlash → $a$ ga bo'lish → tekshiruv.</li>
<li>Ildizlari bir xil tenglamalar teng kuchli. «Algebra» va «algoritm» so'zlari al-Xorazmiy nomi va asari bilan bog'liq.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Quyidagilardan qaysilari chiziqli tenglama? 1) $5x = 7$; 2) $\frac{4}{x} = 2x$; 3) $0{,}7x - 5 = 0$; 4) $x^2 = 9$; 5) $-5{,}8 = 4{,}4x$.`,
      steps: String.raw`<ol class="steps"><li>1) $5x = 7$ — tayyor $ax = b$ ko'rinish: chiziqli.</li><li>2) noma'lum maxrajda — chiziqli emas.</li><li>3) $0{,}7x = 5$ ga keladi — chiziqli.</li><li>4) $x$ ikkinchi darajada — chiziqli emas.</li><li>5) $4{,}4x = -5{,}8$ — chiziqli.</li></ol>`,
      a: String.raw`1, 3 va 5` },
    { q: String.raw`Tenglamani yeching: $-9x = 36$.`,
      steps: String.raw`<ol class="steps"><li>Ikkala qismni $-9$ ga bo'lamiz: $x = 36 : (-9)$.</li><li>Ishoralar har xil — bo'linma manfiy: $x = -4$.</li><li>Tekshiruv: $-9 \cdot (-4) = 36$.</li></ol>`,
      a: String.raw`$x = -4$` },
    { q: String.raw`Tenglamani yeching: $3(x - 2) = 12$.`,
      steps: String.raw`<ol class="steps"><li>Qavsni ochamiz: $3x - 6 = 12$.</li><li>Al-jabr: $3x = 12 + 6 = 18$.</li><li>$x = 18 : 3 = 6$.</li><li>Tekshiruv: $3 \cdot (6 - 2) = 12$.</li></ol>`,
      a: String.raw`$x = 6$` },
    { q: String.raw`Al-jabr yordamida yeching: $5x + 49 = x + 1$.`,
      steps: String.raw`<ol class="steps"><li>$x$ ni chapga $-x$ bo'lib, $49$ ni o'ngga $-49$ bo'lib o'tkazamiz: $5x - x = 1 - 49$.</li><li>$4x = -48$.</li><li>$x = -12$.</li><li>Tekshiruv: $5 \cdot (-12) + 49 = -11$, $-12 + 1 = -11$.</li></ol>`,
      a: String.raw`$x = -12$` },
    { q: String.raw`Val-muqobala yordamida yeching: $11x - 7 + 3x = 9 + 11x - 7$.`,
      steps: String.raw`<ol class="steps"><li>Ikkala qismda $11x$ va $-7$ bor — ularni tashlab yuboramiz.</li><li>$3x = 9$.</li><li>$x = 3$.</li></ol>`,
      a: String.raw`$x = 3$` },
    { q: String.raw`Tenglamani yeching: $15x - 24 = 10x - 18$.`,
      steps: String.raw`<ol class="steps"><li>Al-jabr: $15x - 10x = -18 + 24$.</li><li>$5x = 6$.</li><li>$x = \frac{6}{5} = 1{,}2$.</li><li>Tekshiruv: $15 \cdot 1{,}2 - 24 = 18 - 24 = -6$; $10 \cdot 1{,}2 - 18 = 12 - 18 = -6$.</li></ol>`,
      a: String.raw`$x = 1{,}2$` },
    { q: String.raw`Har bir tenglamaning nechta ildizi bor? a) $4x + 1 + x = 4 + 5x$; b) $2(x + 3) = 2x + 6$; c) $7y = -9y$.`,
      steps: String.raw`<ol class="steps"><li>a) $5x + 1 = 5x + 4$; val-muqobala: $1 = 4$ — noto'g'ri. Ildiz yo'q.</li><li>b) $2x + 6 = 2x + 6$; $0 = 0$ — to'g'ri. Cheksiz ko'p ildiz.</li><li>c) $7y + 9y = 0$, $16y = 0$, $y = 0$. Bitta ildiz (nol ham ildiz!).</li></ol>`,
      a: String.raw`a) ildiz yo'q; b) cheksiz ko'p; c) bitta: $y = 0$` },
    { q: String.raw`Tenglamani yeching: $\frac{x}{2} - \frac{x}{5} = 6$.`,
      steps: String.raw`<ol class="steps"><li>2 va 5 ning umumiy karralisi $10$. Ikkala qismni $10$ ga ko'paytiramiz: $5x - 2x = 60$.</li><li>$3x = 60$.</li><li>$x = 20$. Tekshiruv: $10 - 4 = 6$.</li></ol>`,
      a: String.raw`$x = 20$` },
    { q: String.raw`Ikki sonning yig'indisi 64 ga teng. Ulardan biri ikkinchisidan 3 marta katta. Shu sonlarni toping.`,
      steps: String.raw`<ol class="steps"><li>Kichik son — $x$, katta son — $3x$.</li><li>Tenglama: $x + 3x = 64$.</li><li>$4x = 64$, $x = 16$.</li><li>Katta son: $3 \cdot 16 = 48$. Tekshiruv: $16 + 48 = 64$.</li></ol>`,
      a: String.raw`16 va 48` },
    { q: String.raw`Onasi 35 yoshda, qizi 11 yoshda. Necha yil oldin ona qizidan 4 marta katta bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>$t$ yil oldin onaning yoshi $35 - t$, qiziniki $11 - t$.</li><li>Tenglama: $35 - t = 4(11 - t)$.</li><li>$35 - t = 44 - 4t$; al-jabr: $4t - t = 44 - 35$; $3t = 9$; $t = 3$.</li><li>Tekshiruv: 3 yil oldin ona $32$, qizi $8$ yoshda; $32 = 4 \cdot 8$.</li></ol>`,
      a: String.raw`3 yil oldin` }
  ],
  homework: [
    { q: String.raw`Tenglamani yeching: $6x = 72$.`, a: ["12"] },
    { q: String.raw`Tenglamani yeching: $-10x = 110$.`, a: ["-11"], hint: String.raw`Ishoralari har xil sonlarning bo'linmasi manfiy.` },
    { q: String.raw`Tenglamani yeching: $0{,}5x = -42$.`, a: ["-84"] },
    { q: String.raw`Tenglamani yeching: $\frac{1}{4}x = -7$.`, a: ["-28"], hint: String.raw`$\frac{1}{4}$ ga bo'lish — $4$ ga ko'paytirish.` },
    { q: String.raw`Tenglamani yeching: $2x = 7$. Javobni o'nli kasr (masalan 2,5) yoki noto'g'ri kasr (masalan 5/2) ko'rinishida yozing.`, a: ["3.5", "3,5", "7/2"] },
    { q: String.raw`Tenglamani yeching: $-17x = 0$.`, a: ["0"] },
    { q: String.raw`$-x = 9{,}1$ tenglamada noma'lum oldidagi koeffitsiyent $a$ nimaga teng?`, a: ["-1"], hint: String.raw`$-x = (-1) \cdot x$.` },
    { q: String.raw`Tenglamani yeching: $3x - 120 = 0$.`, a: ["40"] },
    { q: String.raw`Tenglamani yeching: $2x + 9 = 15 - x$.`, a: ["2"] },
    { q: String.raw`Tenglamani yeching: $3x - 8 = x + 6$.`, a: ["7"] },
    { q: String.raw`Tenglamani yeching: $14 - x = 19 - 11x$. Javobni o'nli kasr yoki oddiy kasr (masalan 3/4) ko'rinishida yozing.`, a: ["0.5", "0,5", "1/2"] },
    { q: String.raw`Tenglamani yeching: $0{,}5x + 11 = 4 - 3x$.`, a: ["-2"] },
    { q: String.raw`Tenglamani yeching: $6(x - 1) = 4(x - 3)$.`, a: ["-3"], hint: String.raw`Avval ikkala qavsni oching.` },
    { q: String.raw`Tenglamani yeching: $3(x + 2) = 6(x + 7)$.`, a: ["-12"] },
    { q: String.raw`Tenglamani yeching: $(7x - 24) - 11x = 16$.`, a: ["-10"] },
    { q: String.raw`Tenglamani yeching: $4x - 9 = 3(2x - 5)$.`, a: ["3"] },
    { q: String.raw`Tenglamani yeching: $3x - (x - 14) = 5$. Javobni o'nli kasr (masalan -2,5) yoki noto'g'ri kasr ko'rinishida yozing.`, a: ["-4.5", "-4,5", "-9/2"], hint: String.raw`Qavs oldida minus — ichidagi ishoralar o'zgaradi.` },
    { q: String.raw`Tenglamani yeching: $0{,}6x - 0{,}7 = 0{,}8x$. Javobni o'nli kasr ko'rinishida yozing.`, a: ["-3.5", "-3,5", "-7/2"] },
    { q: String.raw`Tenglamani yeching: $15 - x = \frac{1}{3}x - 1$.`, a: ["12"], hint: String.raw`Ikkala qismni $3$ ga ko'paytirib, kasrdan qutuling.` },
    { q: String.raw`Tenglamani yeching: $\frac{x}{2} + \frac{x}{5} = 21$.`, a: ["30"] },
    { q: String.raw`$7x - 5 = 3x + 11$ tenglamada al-jabr va val-muqobaladan keyin $4x = b$ hosil bo'ladi. $b$ nimaga teng?`, a: ["16"] },
    { q: String.raw`$3(2x - 1) = 4x + 7$ tenglamada qavsni ochib, noma'lumli hadlarni chapga, sonlarni o'ngga o'tkazib ixchamlang ($ax = b$ ko'rinishiga, hech narsaga ko'paytirmay va bo'lmay). $b$ nimaga teng?`, a: ["10"] },
    { q: String.raw`$-3$ soni $5(x - 2) + 1 = 4x$ tenglamaning ildizi bo'ladimi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"], hint: String.raw`$x = -3$ ni qo'yib, chap va o'ng qismni alohida hisoblang.` },
    { q: String.raw`$x + 5 = x$ tenglama nechta ildizga ega? (ildiz yo'q bo'lsa 0, cheksiz ko'p bo'lsa «cheksiz» deb yozing)`, a: ["0"] },
    { q: String.raw`$2(x - 1) = 2(x - 7) + 12$ tenglama nechta ildizga ega? (ildiz yo'q bo'lsa 0, cheksiz ko'p bo'lsa «cheksiz» deb yozing)`, a: ["cheksiz", "cheksizko'p", "cheksizkop"] },
    { q: String.raw`$36 + 4x = 13x + 11 - 9x + 24$ tenglama nechta ildizga ega? (ildiz yo'q bo'lsa 0, cheksiz ko'p bo'lsa «cheksiz» deb yozing)`, a: ["0"] },
    { q: String.raw`Qandaydir sonni 3 ga ko'paytirib, natijaga 7 ni qo'shsak, 52 hosil bo'ladi. Shu sonni toping.`, a: ["15"] },
    { q: String.raw`$y$ va 15 sonlari yig'indisining ikkilangani 50 ga teng. $y$ ni toping.`, a: ["10"] },
    { q: String.raw`$x$ va 9 sonlari ayirmasining uchlangani $x$ va 11 sonlari yig'indisining ikkilanganiga teng. $x$ ni toping.`, a: ["49"] },
    { q: String.raw`Daftar $x$ so'm, ruchka esa daftardan 1 500 so'm qimmat. 3 ta daftar va 2 ta ruchka uchun 23 000 so'm to'landi. Bitta daftar necha so'm turadi?`, a: ["4000"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi enidan 5 sm uzun, perimetri esa 46 sm. To'g'ri to'rtburchakning enini (sm) toping.`, a: ["9"] },
    { q: String.raw`Ikki shahar orasidagi masofa 330 km. Bir vaqtda bir-biriga qarab avtobus (60 km/soat) va yuk mashinasi yo'lga chiqdi va 3 soatdan keyin uchrashdi. Yuk mashinasining tezligini (km/soat) toping.`, a: ["50"] },
    { q: String.raw`Birinchi savatda ikkinchisidagidan 3 marta ko'p olma bor. Birinchi savatdan 20 ta olmani ikkinchisiga olib solinsa, savatlardagi olmalar teng bo'ladi. Dastlab ikkinchi savatda nechta olma bor edi?`, a: ["20"] },
    { q: String.raw`Uchta ketma-ket natural sonning yig'indisi 72 ga teng. Ularning eng kichigini toping.`, a: ["23"] },
    { q: String.raw`Sinfda 30 o'quvchi bor. Qizlar o'g'il bolalardan 4 ta ko'p. Sinfda nechta o'g'il bola bor?`, a: ["13"] },
    { q: String.raw`Ota 40 yoshda, o'g'li 12 yoshda. Necha yildan keyin ota o'g'lidan 3 marta katta bo'ladi?`, a: ["2"], hint: String.raw`$40 + t = 3(12 + t)$.` },
    { q: String.raw`★ $a$ ning qanday qiymatida $(a - 2)x = 5$ tenglama ildizga ega bo'lmaydi?`, a: ["2"], hint: String.raw`Ildiz yo'q bo'lishi uchun $x$ oldidagi koeffitsiyent nolga teng bo'lishi kerak.` },
    { q: String.raw`★ $a$ ning qanday qiymatida $2(x + a) = 2x + 8$ tenglama cheksiz ko'p ildizga ega bo'ladi?`, a: ["4"] },
    { q: String.raw`★ Tenglamani yeching: $\frac{x + 1}{2} - \frac{x - 2}{3} = 2$.`, a: ["5"], hint: String.raw`Ikkala qismni $6$ ga ko'paytiring; ikkinchi kasr oldidagi minusni unutmang.` },
    { q: String.raw`★ (Al-Xorazmiy uslubida) Bir kishi pulining uchdan birini, so'ng beshdan birini sarfladi. Unda 21 dirham qoldi. Dastlab unda necha dirham bor edi?`, a: ["45"] }
  ],
  test: [
    { q: String.raw`Quyidagilardan qaysi biri chiziqli tenglama?`, o: [String.raw`$x^2 = 4$`, String.raw`$\frac{3}{x} = 1$`, String.raw`$0{,}3x - 2 = 7$`, String.raw`$x \cdot x = 5x$`], c: 2, e: String.raw`$0{,}3x - 2 = 7$ tenglama $0{,}3x = 9$ ko'rinishga keladi. Qolganlarida $x$ ikkinchi darajada yoki maxrajda turibdi.` },
    { q: String.raw`$-7x = 42$ tenglamaning ildizini toping.`, o: [String.raw`$6$`, String.raw`$-6$`, String.raw`$35$`, String.raw`$49$`], c: 1, e: String.raw`$x = 42 : (-7) = -6$. Ishoralar har xil — bo'linma manfiy.` },
    { q: String.raw`$4x - 3 = 2x + 9$ tenglamada al-jabrni to'g'ri bajaring.`, o: [String.raw`$4x - 2x = 9 + 3$`, String.raw`$4x + 2x = 9 - 3$`, String.raw`$4x - 2x = 9 - 3$`, String.raw`$4x + 2x = 9 + 3$`], c: 0, e: String.raw`$2x$ chapga $-2x$ bo'lib, $-3$ o'ngga $+3$ bo'lib o'tadi: $4x - 2x = 9 + 3$, ya'ni $2x = 12$.` },
    { q: String.raw`$5(x - 3) = 2x + 6$ tenglamaning ildizini toping.`, o: [String.raw`$3$`, String.raw`$1$`, String.raw`$-7$`, String.raw`$7$`], c: 3, e: String.raw`$5x - 15 = 2x + 6 \Rightarrow 3x = 21 \Rightarrow x = 7$. $x = 3$ qavs ochishda $-15$ o'rniga $-3$ yozilsa chiqadi.` },
    { q: String.raw`$3(x + 2) = 3x + 6$ tenglama nechta ildizga ega?`, o: [String.raw`Bitta`, String.raw`Ildizi yo'q`, String.raw`Cheksiz ko'p`, String.raw`Ikkita`], c: 2, e: String.raw`Qavsni ochsak $3x + 6 = 3x + 6$, ya'ni $0 \cdot x = 0$ — istalgan $x$ ildiz.` },
    { q: String.raw`$0{,}4x + 1{,}2 = 0{,}1x - 0{,}3$ tenglamani yeching.`, o: [String.raw`$-5$`, String.raw`$5$`, String.raw`$-3$`, String.raw`$-0{,}5$`], c: 0, e: String.raw`$0{,}4x - 0{,}1x = -0{,}3 - 1{,}2 \Rightarrow 0{,}3x = -1{,}5 \Rightarrow x = -5$.` },
    { q: String.raw`Qaysi tenglama $3x - 4 = 0$ tenglamaga teng kuchli EMAS?`, o: [String.raw`$3x = 4$`, String.raw`$6x - 8 = 0$`, String.raw`$x = \frac{4}{3}$`, String.raw`$x = \frac{3}{4}$`], c: 3, e: String.raw`$3x - 4 = 0$ ning ildizi $\frac{4}{3}$. $6x - 8 = 0$ — ikkala qism 2 ga ko'paytirilgan, ildizi ham $\frac{4}{3}$. Faqat $x = \frac{3}{4}$ ning ildizi boshqa.` },
    { q: String.raw`Uchta ketma-ket juft sonning yig'indisi 78 ga teng. Ularning eng kattasini toping.`, o: [String.raw`$24$`, String.raw`$26$`, String.raw`$28$`, String.raw`$22$`], c: 2, e: String.raw`$x + (x + 2) + (x + 4) = 78 \Rightarrow 3x + 6 = 78 \Rightarrow x = 24$. Sonlar 24, 26, 28; eng kattasi 28.` },
    { q: String.raw`$a$ ning qanday qiymatida $(a + 3)x = 7$ tenglama ildizga ega emas?`, o: [String.raw`$3$`, String.raw`$-3$`, String.raw`$7$`, String.raw`$0$`], c: 1, e: String.raw`Ildiz yo'q bo'lishi uchun koeffitsiyent nol, ozod had esa noldan farqli bo'lishi kerak: $a + 3 = 0$, $a = -3$; unda $0 \cdot x = 7$.` },
    { q: String.raw`(Al-Xorazmiy uslubida) Bir kishi molining uchdan birini va beshdan birini sotdi, unda 14 ta qo'y qoldi. Dastlab nechta qo'y bor edi?`, o: [String.raw`$21$`, String.raw`$45$`, String.raw`$35$`, String.raw`$30$`], c: 3, e: String.raw`$x - \frac{x}{3} - \frac{x}{5} = 14$; $15$ ga ko'paytiramiz: $15x - 5x - 3x = 210$, $7x = 210$, $x = 30$. Tekshiruv: $30 - 10 - 6 = 14$.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Chiziqli tenglamalar" bobi: "Bir noma'lumli chiziqli tenglamalar" va "Tenglamalar yechishning al-Xorazmiy usuli" mavzulari, 97–103-betlar; al-Xorazmiy haqidagi kirish sahifasi, 5-bet.`,
    String.raw`Muhammad ibn Muso al-Xorazmiy. "Al-kitob al-muxtasar fi hisob al-jabr val-muqobala" (IX asr, Bag'dod).`,
    String.raw`Encyclopaedia Britannica: "al-Khwarizmi" maqolasi.`,
    String.raw`J. J. O'Connor, E. F. Robertson. MacTutor History of Mathematics: "Abu Ja'far Muhammad ibn Musa Al-Khwarizmi".`
  ]
};
