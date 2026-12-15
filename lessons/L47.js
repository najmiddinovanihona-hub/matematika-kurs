// 47-dars: Oddiy tenglamalarni yechish
export default {
  n: 47,
  title: "Oddiy tenglamalarni yechish",
  book: "M6-1, 19; A7, 95",
  goals: [
    "Bu darsdan keyin siz tenglama, noma'lum va tenglamaning ildizi nima ekanini aniq ayta olasiz hamda sonni tenglamaga qo'yib, u ildiz bo'lish-bo'lmasligini tekshira olasiz.",
    "Bu darsdan keyin siz tenglamaning bitta ildizi bo'lishi, umuman ildizi bo'lmasligi yoki cheksiz ko'p ildizi bo'lishi mumkinligini bilasiz va teng kuchli tenglamalarni taniysiz.",
    "Bu darsdan keyin siz noma'lum qo'shiluvchi, kamayuvchi, ayriluvchi, ko'paytuvchi, bo'linuvchi va bo'luvchini topib, bir qadamli tenglamalarni tez yecha olasiz.",
    "Bu darsdan keyin siz \"tarozi qoidasi\" (ikkala tomonga bir xil amal) yordamida $3x + 7 = 31$ kabi ikki qadamli tenglamalarni yechib, javobni tekshira olasiz.",
    "Bu darsdan keyin siz matnli masalani chizma (bo'laklar modeli) yordamida tenglamaga aylantirib, uni yecha olasiz."
  ],
  theory: String.raw`
<h3>Tenglama — ichida noma'lum son yashiringan tenglik</h3>
<p>Oldingi darslarda biz harflar bilan ishlashni o'rgandik: $x + 3$, $2a - 5$, $4p$ kabi ifodalarni yozdik, soddalashtirdik va qiymatini topdik. Ifodada harf o'rniga istalgan sonni qo'yish mumkin edi. Endi yangi vaziyatni ko'ramiz: harf qatnashgan ifoda biror songa <b>teng</b> deb aytilgan. Masalan, "qutida bir nechta tanga bor edi, yana 7 ta qo'shdik va 18 ta bo'ldi". Qutidagi tangalar sonini $x$ desak, $x + 7 = 18$ yoziladi. Bu yozuv — <b>tenglama</b>.</p>
<div class="box def"><b>Ta'rif.</b> Harf bilan belgilangan noma'lum sonni o'z ichiga olgan tenglik <b>tenglama</b> deyiladi. Noma'lum son tenglamaning <b>noma'lumi</b> (yoki <b>o'zgaruvchisi</b>) deyiladi. Odatda noma'lumlar lotin harflari bilan belgilanadi: $x$, $y$, $a$, $m$, $n$, $p$ va hokazo.</div>
<p>Tenglikda "=" belgisi bor va uning ikki tomoni bo'ladi: <b>chap tomoni</b> va <b>o'ng tomoni</b>. $x + 7 = 18$ tenglamada chap tomon $x + 7$, o'ng tomon $18$. Quyidagi uch yozuvni solishtiring:</p>
<table class="tbl">
<tr><th>Yozuv</th><th>Bu nima?</th><th>Nega?</th></tr>
<tr><td>$12 + 7 = 19$</td><td>sonli tenglik</td><td>harf yo'q, faqat sonlar</td></tr>
<tr><td>$x + 7$</td><td>algebraik ifoda</td><td>harf bor, lekin "=" yo'q</td></tr>
<tr><td>$x + 7 = 19$</td><td>tenglama</td><td>harf ham, "=" ham bor</td></tr>
<tr><td>$x + 7 \gt 19$</td><td>tengsizlik (tenglama emas)</td><td>"=" o'rnida "&gt;" turibdi</td></tr>
</table>
<p>Tenglamani <b>muvozanatdagi tarozi</b> deb tasavvur qilish juda qulay. Chap pallada noma'lum og'irlikdagi xalta ($x$) va 3 ta bir kilogrammlik tosh, o'ng pallada 8 ta bir kilogrammlik tosh turibdi. Tarozi teng turibdi, demak $x + 3 = 8$. Xaltada necha kilogramm bor? Ikkala pallidan 3 tadan toshni olsak, tarozi baribir teng turadi: chapda faqat xalta, o'ngda 5 ta tosh. Demak, $x = 5$.</p>
<figure class="fig"><svg viewBox="0 0 560 270" role="img" aria-label="Tarozi: chap pallada x xalta va 3 ta tosh, o'ng pallada 8 ta tosh">
<polygon points="280,150 250,250 310,250" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="90" y1="150" x2="470" y2="150" stroke="currentColor" stroke-width="5"/>
<circle cx="280" cy="150" r="7" fill="var(--red)"/>
<line x1="110" y1="150" x2="110" y2="190" stroke="currentColor" stroke-width="2"/>
<line x1="450" y1="150" x2="450" y2="190" stroke="currentColor" stroke-width="2"/>
<path d="M30,190 L190,190 L170,215 L50,215 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<path d="M370,190 L530,190 L510,215 L390,215 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<path d="M45,188 L45,120 Q75,100 105,120 L105,188 Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<text x="75" y="165" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">x</text>
<rect x="115" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="141" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="128" y="128" width="22" height="28" fill="var(--red)"/>
<rect x="385" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="411" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="437" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="463" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="489" y="160" width="22" height="28" fill="var(--red)"/>
<rect x="398" y="128" width="22" height="28" fill="var(--red)"/>
<rect x="424" y="128" width="22" height="28" fill="var(--red)"/>
<rect x="450" y="128" width="22" height="28" fill="var(--red)"/>
<text x="110" y="245" text-anchor="middle" fill="currentColor" font-size="20">x + 3</text>
<text x="450" y="245" text-anchor="middle" fill="currentColor" font-size="20">8</text>
<text x="280" y="40" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">x + 3 = 8</text>
<text x="280" y="72" text-anchor="middle" fill="currentColor" font-size="16">qizil tosh — 1 kg, ko'k xalta — x kg</text>
</svg><figcaption>Tenglama — muvozanatdagi tarozi: chap tomon og'irligi o'ng tomon og'irligiga teng.</figcaption></figure>

<h3>Tenglamaning ildizi — tenglikni to'g'ri qiladigan son</h3>
<p>$x + 7 = 18$ tenglamada $x$ o'rniga turli sonlarni qo'yib ko'raylik. $x = 10$ bo'lsa, $10 + 7 = 17$, $17 \ne 18$ — noto'g'ri tenglik. $x = 11$ bo'lsa, $11 + 7 = 18$ — to'g'ri tenglik. Demak, 11 soni — bu tenglamaning "kaliti".</p>
<div class="box def"><b>Ta'rif.</b> Noma'lumning tenglamani <b>to'g'ri tenglikka</b> aylantiruvchi qiymati <b>tenglamaning ildizi</b> (yoki <b>yechimi</b>) deyiladi. <b>Tenglamani yechish</b> — uning barcha ildizlarini topish yoki ildizi yo'qligini ko'rsatish demakdir.</div>
<div class="box rule"><b>Qoida.</b> Son tenglamaning ildizi ekanini bilish uchun uni noma'lum o'rniga qo'yib, chap va o'ng tomonlarni <b>alohida-alohida</b> hisoblang. Ikkala tomon bir xil son chiqsa — ildiz, har xil chiqsa — ildiz emas.</div>
<div class="box ex"><b>1-misol.</b> 5 soni quyidagi tenglamalarning qaysilarining ildizi bo'ladi? a) $4x + 1 = 21$; b) $3x - 4 = 10$; d) $2(5x - 4) = 8x + 2$.
<ol class="steps">
<li>a) Chap tomon: $4 \cdot 5 + 1 = 21$. O'ng tomon: $21$. $21 = 21$ — to'g'ri, 5 ildiz.</li>
<li>b) Chap tomon: $3 \cdot 5 - 4 = 11$. O'ng tomon: $10$. $11 \ne 10$ — 5 ildiz emas.</li>
<li>d) Chap tomon: $2 \cdot (5 \cdot 5 - 4) = 2 \cdot 21 = 42$. O'ng tomon: $8 \cdot 5 + 2 = 42$. $42 = 42$ — 5 ildiz.</li>
</ol>
<p><b>Javob:</b> a) va d) tenglamalarning ildizi.</p></div>
<div class="box ex"><b>2-misol.</b> $-2$; $0$; $1$; $2$ sonlaridan qaysi biri $-3(x + 3) = 4x + 5$ tenglamaning ildizi?
<ol class="steps">
<li>$x = -2$: chap $-3 \cdot 1 = -3$, o'ng $4 \cdot (-2) + 5 = -3$. Teng!</li>
<li>$x = 0$: chap $-9$, o'ng $5$ — teng emas.</li>
<li>$x = 1$: chap $-12$, o'ng $9$ — teng emas. $x = 2$: chap $-15$, o'ng $13$ — teng emas.</li>
</ol>
<p><b>Javob:</b> $-2$. Ko'rib turibsizki, ildiz manfiy son ham bo'lishi mumkin.</p></div>
<p>Natijalarni jadval ko'rinishida yozish qulay — bu usul <b>tanlab ko'rish</b> deyiladi. U kichik sonlar uchun yaxshi ishlaydi, lekin ildiz $\frac{7}{3}$ yoki $-41$ bo'lsa, uni tanlab topish qiyin. Shuning uchun bu darsda tenglamani <b>tartibli yechish</b> usullarini o'rganamiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Tenglamani yechib bo'lgach, topilgan sonni boshlang'ich tenglamaga qo'yib <b>tekshirish</b> — eng ishonchli odat. Tekshirish 20 soniya vaqt oladi, lekin xatoni darhol ko'rsatadi.</div>

<h3>Ildizlar nechta bo'ladi: bitta, birorta ham yo'q yoki cheksiz ko'p</h3>
<p>Ko'pchilik tenglamalarning bittadan ildizi bor. Lekin hamma vaqt ham shunday emas. Uchta holatni ko'raylik:</p>
<ul>
<li><b>Bitta ildiz.</b> $5x = 20$ — faqat $x = 4$ da to'g'ri. $7y = y$ — faqat $y = 0$ da to'g'ri ($7 \cdot 0 = 0$), boshqa har qanday sonda chap tomon o'ng tomondan 7 marta katta yoki kichik.</li>
<li><b>Ildizi yo'q.</b> $x + 5 = x$ — biror songa 5 ni qo'shsak, hech qachon o'sha sonning o'zi chiqmaydi. Bunday tenglamaning <b>ildizi yo'q</b>. Shunga o'xshash: $435 - 3y = -3y$, $5x + 2 = 5x + 9$.</li>
<li><b>Cheksiz ko'p ildiz.</b> $x + 4 = 4 + x$ — qo'shishning o'rin almashtirish xossasiga ko'ra istalgan son uchun to'g'ri. Bu tenglamaning ildizi — <b>har qanday son</b>. Shunga o'xshash: $3(x + 2) = 3x + 6$ (qavsni ochsak, ikki tomon bir xil).</li>
</ul>
<div class="box ex"><b>3-misol.</b> $x - 20 = 20 - x$ tenglamaning ildizi bormi?
<ol class="steps">
<li>Bir qarashda "ildizi yo'q"dek ko'rinadi, chunki chap va o'ng tomonda ishoralar teskari. Lekin sinab ko'ramiz.</li>
<li>$x = 20$: chap $20 - 20 = 0$, o'ng $20 - 20 = 0$. Teng!</li>
<li>Boshqa son, masalan $x = 25$: chap $5$, o'ng $-5$ — teng emas. Chap tomon faqat $x = 20$ da o'ng tomonga teng bo'ladi.</li>
</ol>
<p><b>Javob:</b> ildizi bor, u 20 ga teng.</p></div>
<div class="box def"><b>Ta'rif.</b> Bir xil ildizlarga ega bo'lgan tenglamalar <b>teng kuchli tenglamalar</b> deyiladi. Ildizga ega bo'lmagan tenglamalar ham o'zaro teng kuchli hisoblanadi.</div>
<p>Masalan, $x + 3 = 8$ va $2x = 10$ teng kuchli: ikkalasining ham yagona ildizi 5. $4(x - 8) = 16$ va $x - 8 = 4$ ham teng kuchli: ikkalasining ildizi 12. Lekin $3x = 12$ va $x - 4 = 1$ teng kuchli emas: birinchisining ildizi 4, ikkinchisiniki 5. Tenglamani yechish — bu uni qadamma-qadam <b>soddaroq, lekin teng kuchli</b> tenglamaga almashtirib borish, oxirida $x = \text{son}$ ko'rinishiga keltirish demakdir.</p>

<h3>Bir qadamli tenglamalar: noma'lum komponentni topish</h3>
<p>Eng sodda tenglamalarda noma'lum bitta amalning komponenti bo'ladi. Ularni boshlang'ich sinflardan tanish bo'lgan qoidalar bilan yechamiz. Har bir qoida <b>teskari amalga</b> asoslangan: qo'shishni ayirish, ko'paytirishni bo'lish "bekor qiladi".</p>
<table class="tbl">
<tr><th>Tenglama</th><th>Noma'lum nima?</th><th>Qoida</th><th>Misol</th></tr>
<tr><td>$x + a = b$</td><td>qo'shiluvchi</td><td>$x = b - a$</td><td>$x + 26 = 61 \Rightarrow x = 35$</td></tr>
<tr><td>$x - a = b$</td><td>kamayuvchi</td><td>$x = b + a$</td><td>$x - 6 = 14 \Rightarrow x = 20$</td></tr>
<tr><td>$a - x = b$</td><td>ayriluvchi</td><td>$x = a - b$</td><td>$45 - x = 18 \Rightarrow x = 27$</td></tr>
<tr><td>$a \cdot x = b$</td><td>ko'paytuvchi</td><td>$x = b : a$</td><td>$12x = 156 \Rightarrow x = 13$</td></tr>
<tr><td>$x : a = b$</td><td>bo'linuvchi</td><td>$x = b \cdot a$</td><td>$x : 7 = 9 \Rightarrow x = 63$</td></tr>
<tr><td>$a : x = b$</td><td>bo'luvchi</td><td>$x = a : b$</td><td>$96 : x = 8 \Rightarrow x = 12$</td></tr>
</table>
<p>E'tibor bering: <b>kamayuvchi</b> va <b>bo'linuvchi</b> topilganda teskari amal "kattalashtiradi" (qo'shamiz, ko'paytiramiz), <b>ayriluvchi</b> va <b>bo'luvchi</b> topilganda esa yana ayirish va bo'lish bajariladi. Shuni tushunish uchun bitta mantiqiy savol bering: "noma'lum son katta bo'lishi kerakmi yoki kichik?" $x - 6 = 14$ da $x$ dan 6 ni olganda 14 qoldi, demak $x$ 14 dan katta: $x = 20$. $45 - x = 18$ da 45 dan nimadir olinib 18 qoldi, olingan narsa $45 - 18 = 27$.</p>
<div class="box ex"><b>4-misol.</b> Tenglamalarni yeching: a) $m : 7 = 9$; b) $96 : k = 8$; d) $x + 38 = 21$.
<ol class="steps">
<li>a) $m$ — bo'linuvchi. Bo'linuvchi = bo'linma $\cdot$ bo'luvchi: $m = 9 \cdot 7 = 63$. Tekshiruv: $63 : 7 = 9$ ✓.</li>
<li>b) $k$ — bo'luvchi. Bo'luvchi = bo'linuvchi : bo'linma: $k = 96 : 8 = 12$. Tekshiruv: $96 : 12 = 8$ ✓.</li>
<li>d) $x$ — qo'shiluvchi: $x = 21 - 38 = -17$. Tekshiruv: $-17 + 38 = 21$ ✓. Manfiy sonlarni o'rganganimiz uchun bunday tenglama ham bemalol yechiladi.</li>
</ol>
<p><b>Javob:</b> a) 63; b) 12; d) $-17$.</p></div>
<div class="box ex"><b>5-misol.</b> Tenglamalarni yeching: a) $4x = 18$; b) $24x = 57{,}6$; d) $-7x = 56$.
<ol class="steps">
<li>a) $x = 18 : 4 = \frac{18}{4} = \frac{9}{2} = 4{,}5$. Ildiz butun son bo'lishi shart emas!</li>
<li>b) $x = 57{,}6 : 24 = 2{,}4$. Tekshiruv: $24 \cdot 2{,}4 = 57{,}6$ ✓.</li>
<li>d) $x = 56 : (-7) = -8$. Tekshiruv: $-7 \cdot (-8) = 56$ ✓.</li>
</ol>
<p><b>Javob:</b> a) $4{,}5$; b) $2{,}4$; d) $-8$.</p></div>

<h3>Tarozi qoidasi: ikkala tomonga bir xil amal</h3>
<p>Komponentlar jadvali faqat bitta amal bo'lganda qulay. Murakkabroq tenglamalar uchun universal usul kerak — u tarozidan kelib chiqadi. Muvozanatdagi tarozining ikkala pallasiga bir xil yuk qo'shsak yoki ikkalasidan bir xil yuk olsak, u yana muvozanatda qoladi. Ikkala pallaning yukini 2 marta oshirsak yoki teng ikkiga bo'lsak ham muvozanat buzilmaydi.</p>
<div class="box rule"><b>Qoida (tenglamaning asosiy xossalari).</b>
<ol>
<li>Tenglamaning ikkala tomoniga bir xil sonni <b>qo'shish</b> yoki ikkala tomonidan bir xil sonni <b>ayirish</b> mumkin.</li>
<li>Tenglamaning ikkala tomonini <b>noldan farqli</b> bir xil songa <b>ko'paytirish</b> yoki <b>bo'lish</b> mumkin.</li>
</ol>
Bunda berilgan tenglamaga <b>teng kuchli</b> tenglama hosil bo'ladi, ya'ni ildiz o'zgarmaydi.</div>
<p>Nega nol bilan ko'paytirish mumkin emas? $x + 3 = 8$ ning ikkala tomonini 0 ga ko'paytirsak, $0 = 0$ chiqadi — bu har qanday $x$ uchun to'g'ri, ya'ni yangi tenglama asl tenglamaga teng kuchli emas. Nolga bo'lish esa umuman ma'noga ega emas.</p>
<div class="box ex"><b>6-misol.</b> Tarozi qoidasi bilan yeching: $x + 3 = 8$ va $\frac{x}{4} = 6$.
<ol class="steps">
<li>$x + 3 = 8$. Chapda $x$ ga 3 qo'shilgan. Uni yo'qotish uchun ikkala tomondan 3 ni ayiramiz: $x + 3 - 3 = 8 - 3$, ya'ni $x = 5$.</li>
<li>$\frac{x}{4} = 6$. Chapda $x$ 4 ga bo'lingan. Ikkala tomonni 4 ga ko'paytiramiz: $\frac{x}{4} \cdot 4 = 6 \cdot 4$, ya'ni $x = 24$.</li>
</ol>
<p><b>Javob:</b> 5 va 24.</p></div>
<p>Ko'rib turibsizki, tarozi qoidasi komponentlar jadvalidagi barcha qoidalarni o'z ichiga oladi: "qo'shiluvchini topish uchun yig'indidan ma'lum qo'shiluvchini ayiramiz" — bu aynan "ikkala tomondan bir xil sonni ayiramiz" degani.</p>

<h3>Ikki qadamli tenglamalar: teskari tartibda "yechintiramiz"</h3>
<p>$3x + 7 = 31$ tenglamani ko'raylik. Bu yerda $x$ ustida ikkita amal bajarilgan: avval 3 ga ko'paytirilgan, keyin 7 qo'shilgan. Buni <b>son mashinasi</b> deb tasavvur qiling: $x$ kirdi, "$\cdot 3$" va "$+7$" bo'limlaridan o'tdi va 31 chiqdi. Kirgan sonni topish uchun mashinani <b>orqaga</b> yuritamiz: oxirgi amalni birinchi bo'lib bekor qilamiz.</p>
<figure class="fig"><svg viewBox="0 0 620 230" role="img" aria-label="Son mashinasi: x ko'paytir 3, qo'sh 7, natija 31; orqaga 31 ayir 7, bo'l 3, natija 8">
<rect x="20" y="40" width="80" height="54" rx="10" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="60" y="75" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">x</text>
<rect x="170" y="40" width="110" height="54" rx="10" fill="var(--blue2)"/>
<text x="225" y="75" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">· 3</text>
<rect x="350" y="40" width="110" height="54" rx="10" fill="var(--blue2)"/>
<text x="405" y="75" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">+ 7</text>
<rect x="520" y="40" width="80" height="54" rx="10" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="560" y="75" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">31</text>
<line x1="100" y1="67" x2="166" y2="67" stroke="currentColor" stroke-width="2"/>
<polygon points="166,61 176,67 166,73" fill="currentColor"/>
<line x1="280" y1="67" x2="346" y2="67" stroke="currentColor" stroke-width="2"/>
<polygon points="346,61 356,67 346,73" fill="currentColor"/>
<line x1="460" y1="67" x2="516" y2="67" stroke="currentColor" stroke-width="2"/>
<polygon points="516,61 526,67 516,73" fill="currentColor"/>
<text x="310" y="22" text-anchor="middle" fill="currentColor" font-size="16">oldinga: x → 3x → 3x + 7 = 31</text>
<rect x="20" y="140" width="80" height="54" rx="10" fill="var(--soft)" stroke="var(--red)" stroke-width="2.5"/>
<text x="60" y="175" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">8</text>
<rect x="170" y="140" width="110" height="54" rx="10" fill="var(--red)"/>
<text x="225" y="175" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">: 3</text>
<rect x="350" y="140" width="110" height="54" rx="10" fill="var(--red)"/>
<text x="405" y="175" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">− 7</text>
<rect x="520" y="140" width="80" height="54" rx="10" fill="var(--soft)" stroke="var(--red)" stroke-width="2.5"/>
<text x="560" y="175" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">31</text>
<line x1="520" y1="167" x2="464" y2="167" stroke="currentColor" stroke-width="2"/>
<polygon points="464,161 454,167 464,173" fill="currentColor"/>
<line x1="350" y1="167" x2="284" y2="167" stroke="currentColor" stroke-width="2"/>
<polygon points="284,161 274,167 284,173" fill="currentColor"/>
<line x1="170" y1="167" x2="104" y2="167" stroke="currentColor" stroke-width="2"/>
<polygon points="104,161 94,167 104,173" fill="currentColor"/>
<text x="310" y="222" text-anchor="middle" fill="currentColor" font-size="16">orqaga: 31 − 7 = 24, 24 : 3 = 8</text>
</svg><figcaption>Son mashinasi: oldinga — "$\cdot 3$", keyin "$+7$"; orqaga — avval "$-7$", keyin "$:3$".</figcaption></figure>
<p>Bu xuddi kiyinish va yechinishga o'xshaydi: avval paypoq, keyin poyabzal kiyamiz; yechinishda esa avval poyabzalni, keyin paypoqni yechamiz. Tenglamada ham shunday: <b>oxirgi bajarilgan amal birinchi bo'lib bekor qilinadi</b>. Odatda bu "avval qo'shish/ayirishni, keyin ko'paytirish/bo'lishni bekor qilamiz" degani.</p>
<div class="box ex"><b>7-misol.</b> $5x + 10 = 25$ tenglamani yeching.
<ol class="steps">
<li>Ikkala tomondan 10 ni ayiramiz: $5x = 25 - 10$, ya'ni $5x = 15$.</li>
<li>Ikkala tomonni 5 ga bo'lamiz: $x = 15 : 5 = 3$.</li>
<li>Tekshiruv: $5 \cdot 3 + 10 = 15 + 10 = 25$ ✓.</li>
</ol>
<p><b>Javob:</b> $x = 3$.</p></div>
<div class="box ex"><b>8-misol.</b> $120 + 10x = 250$ tenglamani yeching.
<ol class="steps">
<li>$10x$ — noma'lum qo'shiluvchi: $10x = 250 - 120 = 130$.</li>
<li>$x$ — noma'lum ko'paytuvchi: $x = 130 : 10 = 13$.</li>
<li>Tekshiruv: $120 + 10 \cdot 13 = 120 + 130 = 250$ ✓.</li>
</ol>
<p><b>Javob:</b> $x = 13$.</p></div>
<div class="box ex"><b>9-misol.</b> Tenglamalarni yeching: a) $2(x - 5) = 18$; b) $\frac{x}{4} + 6 = 15$; d) $40 - 3x = 13$.
<ol class="steps">
<li>a) Butun qavs 2 ga ko'paytirilgan, shuning uchun avval ikkala tomonni 2 ga bo'lamiz: $x - 5 = 9$. Keyin $x = 9 + 5 = 14$. (Qavsni ochib ham yechish mumkin: $2x - 10 = 18$, $2x = 28$, $x = 14$.)</li>
<li>b) Ikkala tomondan 6 ni ayiramiz: $\frac{x}{4} = 9$. Ikkala tomonni 4 ga ko'paytiramiz: $x = 36$.</li>
<li>d) $3x$ — ayriluvchi: $3x = 40 - 13 = 27$, demak $x = 9$. Tekshiruv: $40 - 27 = 13$ ✓.</li>
</ol>
<p><b>Javob:</b> a) 14; b) 36; d) 9.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Har bir qadamda <b>bitta</b> amalni bekor qiling va yangi tenglamani alohida qatorga yozing. "=" belgilari bir ustunda tursa, yechim chiroyli va tushunarli bo'ladi:
$$\begin{aligned} 3x + 7 &= 31 \\ 3x &= 24 \\ x &= 8 \end{aligned}$$</div>

<h3>Avval soddalashtiramiz, keyin yechamiz</h3>
<p>Ba'zan tenglamaning bir tomonida bir nechta o'xshash had bo'ladi. Oldingi darsda o'rganganimizdek, ularni avval jamlab olamiz, so'ng odatdagidek yechamiz.</p>
<div class="box ex"><b>10-misol.</b> $p + 4p = 50$ tenglamani yeching.
<ol class="steps">
<li>O'xshash hadlarni jamlaymiz: $p + 4p = 5p$. Tenglama: $5p = 50$.</li>
<li>$p = 50 : 5 = 10$.</li>
</ol>
<p><b>Javob:</b> $p = 10$.</p></div>
<div class="box ex"><b>11-misol.</b> $m + (m + 1) + (m + 2) = 66$ tenglamani yeching.
<ol class="steps">
<li>Qavslarni ochamiz va jamlaymiz: $m + m + 1 + m + 2 = 3m + 3$.</li>
<li>$3m + 3 = 66$, $3m = 63$, $m = 21$.</li>
<li>Tekshiruv: $21 + 22 + 23 = 66$ ✓.</li>
</ol>
<p><b>Javob:</b> $m = 21$.</p></div>
<div class="box ex"><b>12-misol.</b> $5a - 2a + 4 = 31$ tenglamani yeching.
<ol class="steps">
<li>$5a - 2a = 3a$, tenglama: $3a + 4 = 31$.</li>
<li>$3a = 27$, $a = 9$.</li>
<li>Tekshiruv: $45 - 18 + 4 = 31$ ✓.</li>
</ol>
<p><b>Javob:</b> $a = 9$.</p></div>
<p>Noma'lum tenglamaning ikkala tomonida ham bo'lishi mumkin, masalan $4x - 15 = x + 15$. Bunday tenglamalarni tartibli yechishni keyingi darsda — chiziqli tenglamalar mavzusida o'rganamiz. Hozircha esa sonni qo'yib, u ildiz ekanini tekshira olamiz: $x = 10$ da $40 - 15 = 25$ va $10 + 15 = 25$ — demak, 10 ildiz.</p>

<h3>Matnli masalalar: chizmadan tenglamaga</h3>
<p>Tenglamaning eng katta kuchi — masalalarni yechishda. Masalani tenglama yordamida yechish uchun to'rt qadamni bajaramiz:</p>
<ol>
<li><b>Belgilash.</b> Noma'lum miqdorni harf bilan belgilaymiz ("o'g'il bolalar soni — $x$").</li>
<li><b>Tenglama tuzish.</b> Masaladagi boshqa miqdorlarni shu harf orqali ifodalaymiz va ikki xil yo'l bilan topilgan bir xil miqdorni tenglashtiramiz. Bunda <b>bo'laklar modeli</b> (to'g'ri to'rtburchak bo'laklardan chizma) juda yordam beradi.</li>
<li><b>Yechish.</b> Tenglamani yechamiz.</li>
<li><b>Tekshirish va javob.</b> Topilgan sonni masala shartiga qo'yib tekshiramiz va savolga to'liq javob yozamiz.</li>
</ol>
<div class="box ex"><b>13-misol.</b> Tasviriy san'at to'garagiga 70 nafar o'quvchi qatnashadi. Qizlar o'g'il bolalardan 14 nafar ko'p. To'garakka necha nafar o'g'il bola qatnashadi?
<ol class="steps">
<li>O'g'il bolalar sonini $x$ deymiz. Qizlar $x + 14$ nafar.</li>
<li>Jami: $x + (x + 14) = 70$, ya'ni $2x + 14 = 70$.</li>
<li>$2x = 70 - 14 = 56$, $x = 56 : 2 = 28$.</li>
<li>Tekshiruv: qizlar $28 + 14 = 42$, jami $28 + 42 = 70$ ✓.</li>
</ol>
<p><b>Javob:</b> 28 nafar o'g'il bola.</p></div>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="Bo'laklar modeli: o'g'il bolalar x, qizlar x va 14, jami 70">
<text x="20" y="52" fill="currentColor" font-size="17">O'g'il bolalar</text>
<rect x="150" y="30" width="160" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/>
<text x="230" y="55" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">x</text>
<text x="20" y="112" fill="currentColor" font-size="17">Qizlar</text>
<rect x="150" y="90" width="160" height="36" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/>
<text x="230" y="115" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">x</text>
<rect x="310" y="90" width="70" height="36" fill="var(--red)" stroke="currentColor" stroke-width="1.5"/>
<text x="345" y="115" text-anchor="middle" fill="#fff" font-size="18" font-weight="700">14</text>
<path d="M400,30 Q420,30 420,50 L420,70 Q420,78 432,78 Q420,78 420,86 L420,106 Q420,126 400,126" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="445" y="85" fill="currentColor" font-size="22" font-weight="700">70</text>
<text x="280" y="172" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">x + x + 14 = 70, ya'ni 2x + 14 = 70</text>
</svg><figcaption>Bo'laklar modeli: ikkita teng ko'k bo'lak va 14 birgalikda 70 ni tashkil qiladi.</figcaption></figure>
<div class="box ex"><b>14-misol.</b> Davron Charosdan 3 yosh katta, Noila esa Charosdan 3 yosh kichik. Uchalasining yoshlari yig'indisi 48 ga teng. Noila necha yoshda?
<ol class="steps">
<li>Noilaning yoshini $h$ deymiz. Charos $h + 3$ yoshda, Davron $h + 6$ yoshda.</li>
<li>$h + (h + 3) + (h + 6) = 48$, ya'ni $3h + 9 = 48$.</li>
<li>$3h = 39$, $h = 13$.</li>
<li>Tekshiruv: $13 + 16 + 19 = 48$ ✓.</li>
</ol>
<p><b>Javob:</b> Noila 13 yoshda.</p></div>
<div class="box ex"><b>15-misol.</b> Ikki sonning yig'indisi 50 ga teng, kattasi kichigidan 4 marta katta. Bu sonlarni toping.
<ol class="steps">
<li>Kichik sonni $p$ deymiz, katta son $4p$.</li>
<li>$p + 4p = 50$, $5p = 50$, $p = 10$.</li>
<li>Katta son: $4 \cdot 10 = 40$ (yoki $50 - 10 = 40$).</li>
</ol>
<p><b>Javob:</b> 10 va 40.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Odatda eng kichik yoki "boshqalar u orqali ifodalanadigan" miqdorni harf bilan belgilash qulay. "4 marta ko'p" — ko'paytirish ($4p$), "14 ta ko'p" — qo'shish ($x + 14$), "3 yosh kichik" — ayirish.</div>

<h3>Ko'p uchraydigan xatolar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Teskari amalni noto'g'ri tanlash. $x - 6 = 14$ dan "$x = 14 - 6 = 8$" deb yozish xato. Tekshiramiz: $8 - 6 = 2 \ne 14$. To'g'risi: ikkala tomonga 6 qo'shamiz, $x = 20$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bo'lishda o'rinlarni almashtirish. $5x = 20$ dan "$x = 5 : 20$" yoki "$x = 20 \cdot 5 = 100$" emas, balki $x = 20 : 5 = 4$. Xuddi shunday, $16 : x = 2$ da $x = 16 : 2 = 8$, "$x = 32$" emas ($16 : 32 \ne 2$).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Amalni faqat bitta tomonga bajarish. $3x + 7 = 31$ da "$3x = 31$" deb yozib, 7 ni shunchaki o'chirib yuborish mumkin emas: chap tomondan 7 olindi, demak o'ng tomondan ham 7 olinishi kerak: $3x = 24$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Tartibni buzish. $3x + 7 = 31$ da avval 3 ga bo'lib, "$x + 7 = \frac{31}{3}$" deb yozish xato — 3 ga <b>butun</b> chap tomon bo'linishi kerak: $x + \frac{7}{3} = \frac{31}{3}$. Bu qiyin yo'l. Avval qo'shishni bekor qilish ancha oson.</div>

<h3>Tarixdan: tenglamalar qanday paydo bo'lgan</h3>
<div class="box fact"><b>Tarixdan.</b> Tenglamaga keladigan masalalar juda qadimiy. Qadimgi Misrning taxminan miloddan avvalgi XVI asrga oid <b>Rind papirusida</b> (uni kotib Ahmes ko'chirgan) "aha" (ya'ni "miqdor", "uyum") haqidagi masalalar bor. Masalan, 24-masalada shunday so'raladi: "Miqdor va uning yettidan biri qo'shilsa, 19 bo'ladi. Miqdor nechaga teng?" Bugun biz buni $x + \frac{x}{7} = 19$ deb yozardik.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Biz ishlatadigan "=" belgisini 1557-yilda ingliz matematigi <b>Robert Rekord</b> "Aql charxi" (The Whetstone of Witte) kitobida taklif qilgan. U ikkita parallel chiziqni tanlagan, chunki "hech bir ikki narsa bundan ko'ra teng bo'lolmaydi". Noma'lumni $x$ harfi bilan belgilash odati esa fransuz olimi <b>Rene Dekart</b>ning 1637-yilda chop etilgan "Geometriya" asaridan keng tarqalgan.</div>
<div class="box fact"><b>Hayotda.</b> Tenglama — hayotda doim ishlatiladigan vosita. Taksi narxi "5 000 so'm chaqiruv + har kilometr uchun 2 000 so'm" bo'lsa va siz 27 000 so'm to'lagan bo'lsangiz, qancha yo'l yurganingizni $5000 + 2000x = 27\,000$ tenglamadan topasiz: $x = 11$ km. Do'konda, oshxonada, sport mashg'ulotida — "noma'lum son"ni topish kerak bo'lgan har bir joyda tenglama yordamga keladi. Tenglamalar haqidagi fan — algebraning paydo bo'lishida buyuk vatandoshimiz al-Xorazmiyning xizmati katta; bu haqida keyingi darsda batafsil gaplashamiz.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Tenglama</b> — noma'lum son harf bilan belgilangan tenglik. <b>Ildiz</b> — tenglamani to'g'ri tenglikka aylantiradigan son.</li>
<li>Son ildizmi yoki yo'qmi — uni qo'yib, chap va o'ng tomonni alohida hisoblab tekshiramiz.</li>
<li>Tenglamaning bitta ildizi bo'lishi ($5x = 20$), ildizi bo'lmasligi ($x + 5 = x$) yoki cheksiz ko'p ildizi bo'lishi ($x + 4 = 4 + x$) mumkin. Bir xil ildizli tenglamalar — <b>teng kuchli</b>.</li>
<li>Bir qadamli tenglamalar komponentlar qoidasi bilan yechiladi: $x + a = b \Rightarrow x = b - a$; $x - a = b \Rightarrow x = b + a$; $a - x = b \Rightarrow x = a - b$; $ax = b \Rightarrow x = b : a$; $x : a = b \Rightarrow x = ab$; $a : x = b \Rightarrow x = a : b$.</li>
<li><b>Tarozi qoidasi:</b> ikkala tomonga bir xil son qo'shish/ayirish, ikkala tomonni noldan farqli bir xil songa ko'paytirish/bo'lish mumkin — ildiz o'zgarmaydi.</li>
<li>Ikki qadamli tenglamada amallar <b>teskari tartibda</b> bekor qilinadi: avval qo'shish/ayirish, keyin ko'paytirish/bo'lish. O'xshash hadlar oldin jamlanadi.</li>
<li>Matnli masala: belgilash → tenglama tuzish (bo'laklar modeli) → yechish → tekshirish va javob.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`5 soni qaysi tenglamalarning ildizi bo'ladi? 1) $4x + 1 = 21$; 2) $(x - 2) + (x + 2) = 15$; 3) $2(5x - 4) = 8x + 2$; 4) $3x - 4 = 10$.`,
      steps: String.raw`<ol class="steps"><li>1) $4 \cdot 5 + 1 = 21$, o'ng tomon 21 — teng ✓.</li><li>2) $3 + 7 = 10 \ne 15$ ✗.</li><li>3) Chap: $2 \cdot 21 = 42$, o'ng: $40 + 2 = 42$ — teng ✓.</li><li>4) $15 - 4 = 11 \ne 10$ ✗.</li></ol>`,
      a: String.raw`1) va 3) tenglamalarning`
    },
    {
      q: String.raw`Tenglamalarni yeching: a) $x + 26 = 61$; b) $45 - y = 18$; d) $z - 39 = 47$.`,
      steps: String.raw`<ol class="steps"><li>a) $x$ — qo'shiluvchi: $x = 61 - 26 = 35$.</li><li>b) $y$ — ayriluvchi: $y = 45 - 18 = 27$. Tekshiruv: $45 - 27 = 18$ ✓.</li><li>d) $z$ — kamayuvchi: $z = 47 + 39 = 86$.</li></ol>`,
      a: String.raw`a) 35; b) 27; d) 86`
    },
    {
      q: String.raw`Tenglamalarni yeching: a) $12x = 156$; b) $m : 7 = 9$; d) $96 : k = 8$.`,
      steps: String.raw`<ol class="steps"><li>a) $x = 156 : 12 = 13$.</li><li>b) $m = 9 \cdot 7 = 63$.</li><li>d) $k = 96 : 8 = 12$. Tekshiruv: $96 : 12 = 8$ ✓.</li></ol>`,
      a: String.raw`a) 13; b) 63; d) 12`
    },
    {
      q: String.raw`Tenglamalarning ildizi bormi? Bo'lsa, toping: a) $5x + 2 = 5x + 9$; b) $7y = y$; d) $x - 20 = 20 - x$; e) $x + 4 = 4 + x$.`,
      steps: String.raw`<ol class="steps"><li>a) Chap tomon har doim o'ng tomondan 7 ga kam — ildizi yo'q.</li><li>b) Faqat $y = 0$ da $0 = 0$ — bitta ildiz: 0.</li><li>d) $x = 20$ da $0 = 0$; boshqa sonlarda tomonlar qarama-qarshi sonlar — bitta ildiz: 20.</li><li>e) O'rin almashtirish xossasi: istalgan son ildiz — cheksiz ko'p ildiz.</li></ol>`,
      a: String.raw`a) yo'q; b) 0; d) 20; e) har qanday son`
    },
    {
      q: String.raw`Tarozi qoidasi bilan yeching: $5x + 10 = 25$.`,
      steps: String.raw`<ol class="steps"><li>Ikkala tomondan 10 ni ayiramiz: $5x = 15$.</li><li>Ikkala tomonni 5 ga bo'lamiz: $x = 3$.</li><li>Tekshiruv: $15 + 10 = 25$ ✓.</li></ol>`,
      a: String.raw`x = 3`
    },
    {
      q: String.raw`Tenglamani yeching: $120 + 10x = 250$.`,
      steps: String.raw`<ol class="steps"><li>$10x = 250 - 120 = 130$.</li><li>$x = 130 : 10 = 13$.</li><li>Tekshiruv: $120 + 130 = 250$ ✓.</li></ol>`,
      a: String.raw`x = 13`
    },
    {
      q: String.raw`Tenglamalarni yeching: a) $2(x + 3) = 22$; b) $\frac{x}{5} - 3 = 4$.`,
      steps: String.raw`<ol class="steps"><li>a) Ikkala tomonni 2 ga bo'lamiz: $x + 3 = 11$, $x = 8$.</li><li>b) Ikkala tomonga 3 qo'shamiz: $\frac{x}{5} = 7$; ikkala tomonni 5 ga ko'paytiramiz: $x = 35$.</li><li>Tekshiruv: $2 \cdot 11 = 22$ ✓; $35 : 5 - 3 = 4$ ✓.</li></ol>`,
      a: String.raw`a) 8; b) 35`
    },
    {
      q: String.raw`Ikki sonning yig'indisi 50 ga teng. Kattasi kichigidan 4 marta katta. Kichik sonni $p$ deb belgilab, ikkala sonni toping.`,
      steps: String.raw`<ol class="steps"><li>Katta son $4p$. Tenglama: $p + 4p = 50$.</li><li>$5p = 50$, $p = 10$.</li><li>Katta son: $4 \cdot 10 = 40$. Tekshiruv: $10 + 40 = 50$ ✓.</li></ol>`,
      a: String.raw`10 va 40`
    },
    {
      q: String.raw`Dastlab qutida $k$ ta sariq tugma bor edi. Tanzila qutiga yana shuncha sariq va 4 ta yashil tugma soldi. Endi qutida 20 ta tugma bor. Dastlab qutida nechta tugma bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Qutida: $k + k + 4 = 2k + 4$ ta tugma.</li><li>$2k + 4 = 20$, $2k = 16$, $k = 8$.</li><li>Tekshiruv: $8 + 8 + 4 = 20$ ✓.</li></ol>`,
      a: String.raw`8 ta`
    },
    {
      q: String.raw`Davron Charosdan 3 yosh katta, Noila Charosdan 3 yosh kichik. Ularning yoshlari yig'indisi 48. Noilaning yoshini $h$ deb belgilab, uchalasining yoshini toping.`,
      steps: String.raw`<ol class="steps"><li>Charos $h + 3$, Davron $h + 6$ yoshda.</li><li>$h + (h + 3) + (h + 6) = 48$, $3h + 9 = 48$.</li><li>$3h = 39$, $h = 13$. Charos 16, Davron 19 yoshda.</li><li>Tekshiruv: $13 + 16 + 19 = 48$ ✓.</li></ol>`,
      a: String.raw`Noila 13, Charos 16, Davron 19 yoshda`
    },
    {
      q: String.raw`Uchta sonning yig'indisi 66 ga teng. Ikkinchi son birinchisidan 1 ga, uchinchisi ikkinchisidan 1 ga katta. Birinchi sonni toping.`,
      steps: String.raw`<ol class="steps"><li>Birinchi son $m$, ikkinchisi $m + 1$, uchinchisi $m + 2$.</li><li>$3m + 3 = 66$, $3m = 63$, $m = 21$.</li><li>Tekshiruv: $21 + 22 + 23 = 66$ ✓.</li></ol>`,
      a: String.raw`21`
    }
  ],
  homework: [
    { q: String.raw`Tenglamani yeching: $x + 17 = 45$.`, a: ["28"], hint: String.raw`Noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi.` },
    { q: String.raw`Tenglamani yeching: $y - 23 = 59$.`, a: ["82"], hint: String.raw`Noma'lum kamayuvchini topish uchun qo'shamiz.` },
    { q: String.raw`Tenglamani yeching: $64 - m = 27$.`, a: ["37"] },
    { q: String.raw`Tenglamani yeching: $9x = 117$.`, a: ["13"] },
    { q: String.raw`Tenglamani yeching: $a : 8 = 15$.`, a: ["120"], hint: String.raw`Bo'linuvchi = bo'linma · bo'luvchi.` },
    { q: String.raw`Tenglamani yeching: $156 : n = 12$.`, a: ["13"] },
    { q: String.raw`Tenglamani yeching: $x + 38 = 21$.`, a: ["-17"], hint: String.raw`Ildiz manfiy bo'lishi mumkin.` },
    { q: String.raw`Tenglamani yeching: $4x = 18$. Javobni o'nli kasr (masalan 2,5) yoki noto'g'ri kasr (masalan 5/2) ko'rinishida yozing.`, a: ["4.5", "4,5", "9/2"] },
    { q: String.raw`Tenglamani yeching: $0{,}6x = 4{,}2$.`, a: ["7"] },
    { q: String.raw`3; 4; 5; 6 sonlaridan qaysi biri $3x - 4 = 11$ tenglamaning ildizi? Shu sonni yozing.`, a: ["5"] },
    { q: String.raw`5 soni $2(x + 1) = 3x - 3$ tenglamaning ildizi bo'ladimi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`Chap va o'ng tomonni alohida hisoblang.` },
    { q: String.raw`$-3$; $-1$; $0$; $2$ sonlaridan qaysi biri $4x + 5 = x - 4$ tenglamaning ildizi? Shu sonni yozing.`, a: ["-3"] },
    { q: String.raw`$x + 9 = x + 2$ tenglamaning ildizi bormi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$3(x + 2) = 3x + 6$ tenglama nechta ildizga ega? Agar ildizi cheksiz ko'p bo'lsa, "cheksiz" deb yozing; bo'lmasa, ildizlar sonini yozing.`, a: ["cheksiz", "cheksizko'p", "cheksizkop"], hint: String.raw`Chap tomondagi qavsni oching.` },
    { q: String.raw`$6y = y$ tenglamaning ildizini toping.`, a: ["0"] },
    { q: String.raw`Tenglamani yeching: $3x + 7 = 31$.`, a: ["8"], hint: String.raw`Avval 7 ni, keyin 3 ga ko'paytirishni bekor qiling.` },
    { q: String.raw`Tenglamani yeching: $5x - 12 = 43$.`, a: ["11"] },
    { q: String.raw`Tenglamani yeching: $\frac{x}{4} + 6 = 15$.`, a: ["36"] },
    { q: String.raw`Tenglamani yeching: $2(x - 5) = 18$.`, a: ["14"] },
    { q: String.raw`Tenglamani yeching: $40 - 3x = 13$.`, a: ["9"], hint: String.raw`$3x$ — noma'lum ayriluvchi.` },
    { q: String.raw`Tenglamani yeching: $7x + 4 = -10$.`, a: ["-2"] },
    { q: String.raw`Tenglamani yeching: $5a - 2a + 4 = 31$.`, a: ["9"] },
    { q: String.raw`Tenglamani yeching: $y + (y + 1) + (y + 2) = 48$.`, a: ["15"] },
    { q: String.raw`Tenglamani yeching: $6x - 5 = 10$. Javobni o'nli kasr (masalan 1,5) yoki noto'g'ri kasr (masalan 3/2) ko'rinishida yozing.`, a: ["2.5", "2,5", "5/2"] },
    { q: String.raw`Tenglamani yeching: $\frac{2x}{3} = 14$.`, a: ["21"], hint: String.raw`Avval ikkala tomonni 3 ga ko'paytiring.` },
    { q: String.raw`Qutida bir nechta qalam bor edi. Unga yana 15 ta qalam solingach, 42 ta bo'ldi. Qutida dastlab nechta qalam bo'lgan?`, a: ["27"] },
    { q: String.raw`Opasida Azizdan 3 marta ko'p kitob bor. Ikkalasida jami 48 ta kitob bor. Azizda nechta kitob bor?`, a: ["12"], hint: String.raw`Azizning kitoblarini $x$ deb oling: $x + 3x = 48$.` },
    { q: String.raw`Ikki sonning yig'indisi 72 ga teng, kattasi kichigidan 5 marta katta. Katta sonni toping.`, a: ["60"] },
    { q: String.raw`Kinoteatrda 84 nafar tomoshabin bor. Kattalar bolalardan 16 nafar kam. Kinoteatrda necha nafar katta yoshli tomoshabin bor?`, a: ["34"], hint: String.raw`Bolalar sonini $x$ desangiz, kattalar $x - 16$.` },
    { q: String.raw`Jamila dushanba kuni bir nechta tort pishirdi, seshanba kuni esa dushanbadagidan 7 ta ko'p tort pishirdi. Ikki kunda jami 31 ta tort pishirgan bo'lsa, dushanba kuni nechta tort pishirgan?`, a: ["12"] },
    { q: String.raw`Ketma-ket kelgan uchta natural sonning yig'indisi 87 ga teng. Ularning eng kattasini toping.`, a: ["30"] },
    { q: String.raw`140 ming so'm Ali, Bobur va Kamolga bo'lib berildi. Bobur Alidan ikki barobar ko'p pul oldi, Kamol esa Boburdan 20 ming so'm kam oldi. Kamol necha ming so'm olgan? (Javobni ming so'mda, faqat son bilan yozing.)`, a: ["44"], hint: String.raw`Alining pulini $x$ deb oling: $x + 2x + (2x - 20) = 140$.` },
    { q: String.raw`Onasi qizidan 3 marta katta, ularning yoshlari farqi 26 yil. Qizi necha yoshda?`, a: ["13"] },
    { q: String.raw`To'g'ri to'rtburchakning perimetri 54 sm, bo'yi enidan 5 sm uzun. Enini toping (sm da, faqat son bilan).`, a: ["11"] },
    { q: String.raw`4 ta bir xil daftar va 3 500 so'mlik ruchka uchun jami 19 500 so'm to'landi. Bitta daftar necha so'm turadi? (Faqat son bilan yozing.)`, a: ["4000"] },
    { q: String.raw`Taksida chaqiruv narxi 5 000 so'm, har bir kilometr uchun yana 2 000 so'm olinadi. Yo'lovchi 27 000 so'm to'lagan bo'lsa, u necha kilometr yurgan?`, a: ["11"] },
    { q: String.raw`★ Ota 41 yoshda, o'g'li 9 yoshda. Necha yildan keyin ota o'g'lidan 3 marta katta bo'ladi?`, a: ["7"], hint: String.raw`$t$ yildan keyin: $41 + t = 3(9 + t)$. Sonlarni qo'yib ko'ring yoki tarozi qoidasini qo'llang.` },
    { q: String.raw`★ Men bir son o'yladim, uni 3 ga ko'paytirdim, natijadan 8 ni ayirdim va hosil bo'lgan sonni 2 ga bo'ldim — 14 chiqdi. Men qaysi sonni o'ylaganman?`, a: ["12"], hint: String.raw`Son mashinasini orqaga yuriting.` },
    { q: String.raw`★ O'quvchi birinchi kuni kitobning $\frac{1}{3}$ qismini, ikkinchi kuni qolgan qismining yarmini o'qidi. O'qilmagan 40 bet qoldi. Kitob necha betdan iborat?`, a: ["120"] },
    { q: String.raw`★ $a$ ning qanday qiymatida $3x + a = 20$ tenglamaning ildizi 4 ga teng bo'ladi?`, a: ["8"], hint: String.raw`$x$ o'rniga 4 ni qo'ying va $a$ ga nisbatan tenglama hosil qiling.` }
  ],
  test: [
    {
      q: String.raw`Quyidagilardan qaysi biri tenglama?`,
      o: [String.raw`$3 + 5 = 8$`, String.raw`$2x + 1$`, String.raw`$x - 4 = 9$`, String.raw`$7 \gt 2$`],
      c: 2,
      e: String.raw`Tenglama — noma'lum (harf) qatnashgan tenglik. $3 + 5 = 8$ — sonli tenglik, $2x + 1$ — ifoda ("=" yo'q), $7 \gt 2$ — tengsizlik.`
    },
    {
      q: String.raw`$x + 15 = 40$ tenglamaning ildizini toping.`,
      o: [String.raw`55`, String.raw`25`, String.raw`35`, String.raw`$-25$`],
      c: 1,
      e: String.raw`Noma'lum qo'shiluvchi: $x = 40 - 15 = 25$. Tekshiruv: $25 + 15 = 40$.`
    },
    {
      q: String.raw`$8x = 72$ tenglamani yeching.`,
      o: [String.raw`9`, String.raw`64`, String.raw`80`, String.raw`576`],
      c: 0,
      e: String.raw`Noma'lum ko'paytuvchi: $x = 72 : 8 = 9$. 576 — bu $72 \cdot 8$, noto'g'ri amal.`
    },
    {
      q: String.raw`Quyidagi sonlardan qaysi biri $3x - 5 = 16$ tenglamaning ildizi?`,
      o: [String.raw`3`, String.raw`5`, String.raw`$\frac{11}{3}$`, String.raw`7`],
      c: 3,
      e: String.raw`$3 \cdot 7 - 5 = 21 - 5 = 16$ — to'g'ri tenglik. $\frac{11}{3}$ — 5 ni ayirib qo'yilganda chiqadigan xato javob.`
    },
    {
      q: String.raw`$4x + 9 = 1$ tenglamani yeching.`,
      o: [String.raw`$2{,}5$`, String.raw`$-2$`, String.raw`$2$`, String.raw`$-2{,}5$`],
      c: 1,
      e: String.raw`$4x = 1 - 9 = -8$, $x = -8 : 4 = -2$. Tekshiruv: $-8 + 9 = 1$.`
    },
    {
      q: String.raw`$84 : m = 4$ tenglamani yeching.`,
      o: [String.raw`336`, String.raw`80`, String.raw`21`, String.raw`88`],
      c: 2,
      e: String.raw`$m$ — noma'lum bo'luvchi: $m = 84 : 4 = 21$. Tekshiruv: $84 : 21 = 4$. 336 — bo'linuvchini topish qoidasini adashtirish natijasi.`
    },
    {
      q: String.raw`Qaysi tenglamaning ildizi yo'q?`,
      o: [String.raw`$2x = 0$`, String.raw`$x + 3 = 3 + x$`, String.raw`$5x = x$`, String.raw`$2x + 3 = 2x + 5$`],
      c: 3,
      e: String.raw`$2x + 3$ har doim $2x + 5$ dan 2 ga kam, ular hech qachon teng bo'lmaydi. $2x = 0$ va $5x = x$ ning ildizi 0, $x + 3 = 3 + x$ ning ildizi — har qanday son.`
    },
    {
      q: String.raw`Ikki sonning yig'indisi 90 ga teng, ulardan biri ikkinchisidan 4 marta katta. Kichik sonni toping.`,
      o: [String.raw`18`, String.raw`$22{,}5$`, String.raw`72`, String.raw`30`],
      c: 0,
      e: String.raw`Kichik son $x$, katta son $4x$: $x + 4x = 90$, $5x = 90$, $x = 18$ (katta son 72). $22{,}5 = 90 : 4$ — $x$ ning o'zini unutib qo'yish xatosi.`
    },
    {
      q: String.raw`4 ta bir xil daftar va 2 000 so'mlik ruchka uchun 14 000 so'm to'landi. Bitta daftar necha so'm?`,
      o: [String.raw`4 000 so'm`, String.raw`3 500 so'm`, String.raw`12 000 so'm`, String.raw`3 000 so'm`],
      c: 3,
      e: String.raw`$4x + 2000 = 14\,000$, $4x = 12\,000$, $x = 3000$. 3 500 — ruchka narxini ayirmasdan $14\,000 : 4$ qilish xatosi.`
    },
    {
      q: String.raw`Qaysi tenglama $3x = 12$ tenglamaga teng kuchli?`,
      o: [String.raw`$x + 4 = 0$`, String.raw`$2x = 8$`, String.raw`$x - 4 = 1$`, String.raw`$3x = 4$`],
      c: 1,
      e: String.raw`$3x = 12$ ning ildizi 4. $2x = 8$ ning ildizi ham 4 — teng kuchli. Qolganlarining ildizlari: $-4$; 5; $\frac{4}{3}$.`
    }
  ],
  sources: [
    "Matematika: umumiy o'rta ta'lim maktablari uchun darslik, 1-qism — \"Tenglamalarni yechish\" mavzusi (19–23-betlar), \"Tenglamadagi noma'lumni topish\".",
    "Algebra: umumiy o'rta ta'lim maktablari uchun darslik — IV bob, 1-mavzu \"Tenglama va uning ildizi\" (95–96-betlar).",
    "The Rhind Mathematical Papyrus (Rind papirusi), Britaniya muzeyi; 24-masala (\"aha\" masalalari).",
    "Robert Recorde. \"The Whetstone of Witte\", London, 1557 — \"=\" belgisining birinchi qo'llanilishi.",
    "Rene Descartes. \"La Geometrie\", 1637.",
    "Encyclopaedia Britannica: \"Equation\", \"Rhind papyrus\", \"Robert Recorde\" maqolalari."
  ]
};
