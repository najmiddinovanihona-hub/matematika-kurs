// 13-dars: Uch miqdor nisbati
export default {
  n: 13,
  title: "Uch miqdor nisbati",
  book: "M6-1, 67–71",
  goals: [
    "Bu darsdan keyin siz a : b : c ko'rinishidagi uch miqdor nisbati nimani bildirishini tushunasiz va uni bo'laklar (tasma) modeli bilan tasvirlay olasiz.",
    "Bu darsdan keyin siz uch hadli nisbatni qisqartira olasiz, kasr va o'nli kasrli nisbatni natural sonlar nisbatiga keltira olasiz.",
    "Bu darsdan keyin siz ikkita nisbatdan (masalan, A : B va B : C dan) umumiy hadni EKUK yordamida tenglashtirib, A : B : C nisbatni topa olasiz.",
    "Bu darsdan keyin siz \"marta katta\", \"qismini tashkil qiladi\" kabi shartlarni nisbatga aylantira olasiz.",
    "Bu darsdan keyin siz miqdorni uch qismga berilgan nisbatda taqsimlash, yig'indi yoki ayirma bo'yicha bo'laklarni topish va yuzlarga doir masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Uch miqdor nisbati — bitta "bo'lak" o'lchovi bilan uchta miqdor</h3>
<p>Oldingi darslarda ikki miqdor nisbatini o'rgandik: masalan, sinfdagi o'g'il bolalar sonining qizlar soniga nisbati $3 : 4$ bo'lsa, o'g'il bolalar 3 bo'lak, qizlar esa xuddi shunday 4 bo'lakni tashkil qiladi. Hayotda esa ko'pincha <b>uchta</b> miqdorni bir vaqtda solishtirishga to'g'ri keladi: palovdagi guruch, go'sht va sabzi; beton tayyorlashdagi sement, qum va shag'al; uch aka-uka o'rtasida taqsimlangan pul; uchburchakning uchta tomoni.</p>
<p>Masalan, savatda yong'oq, bodom va pista bor. Ular sonining nisbati $2 : 3 : 5$ deyilsa, bu quyidagini bildiradi: barcha yong'oqlarni teng "bo'laklar"ga (kichik qopchalarga) ajratsak, yong'oq 2 ta qopchani, bodom xuddi shunday 3 ta qopchani, pista esa 5 ta qopchani egallaydi. Qopchalar <b>bir xil</b> — mana shu eng muhim narsa.</p>
<div class="box def"><b>Ta'rif.</b> Uch miqdor nisbati $a : b : c$ deb yoziladi va "a ning b ga va c ga nisbati" deb o'qiladi. U birinchi miqdor $a$ ta, ikkinchisi $b$ ta, uchinchisi $c$ ta <b>teng bo'lakdan</b> iborat ekanini bildiradi. $a$, $b$, $c$ sonlari nisbatning <b>hadlari</b> deyiladi.</div>
<p>Agar bir bo'lak $k$ ga teng bo'lsa, miqdorlar $a \cdot k$, $b \cdot k$ va $c \cdot k$ bo'ladi, jami esa $(a + b + c) \cdot k$. Bu formulani alohida yodlash shart emas — "bo'laklar" haqida o'ylasangiz, u o'z-o'zidan chiqadi.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Yong'oq, bodom va pista 2:3:5 nisbatda: bir bo'lak 50 ta">
<text x="95" y="58" fill="currentColor" font-size="16" text-anchor="end">yong'oq</text>
<rect x="110" y="30" width="50" height="44" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="160" y="30" width="50" height="44" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<text x="95" y="118" fill="currentColor" font-size="16" text-anchor="end">bodom</text>
<rect x="110" y="90" width="50" height="44" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<rect x="160" y="90" width="50" height="44" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<rect x="210" y="90" width="50" height="44" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<text x="95" y="178" fill="currentColor" font-size="16" text-anchor="end">pista</text>
<rect x="110" y="150" width="50" height="44" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="160" y="150" width="50" height="44" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="210" y="150" width="50" height="44" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="260" y="150" width="50" height="44" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="310" y="150" width="50" height="44" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="135" y="58" fill="#fff" font-size="15" text-anchor="middle">50</text>
<text x="185" y="58" fill="#fff" font-size="15" text-anchor="middle">50</text>
<text x="390" y="58" fill="currentColor" font-size="16">2 bo'lak = 100 ta</text>
<text x="390" y="118" fill="currentColor" font-size="16">3 bo'lak = 150 ta</text>
<text x="390" y="178" fill="currentColor" font-size="16">5 bo'lak = 250 ta</text>
<text x="300" y="214" fill="currentColor" font-size="15" text-anchor="middle">Jami 10 bo'lak = 500 ta, demak 1 bo'lak = 50 ta</text>
</svg><figcaption>Nisbat $2 : 3 : 5$ — uchta tasma, bo'laklar bir xil. Jami 500 ta bo'lsa, bir bo'lak $500 : 10 = 50$ ta.</figcaption></figure>
<p>E'tibor bering: $2 : 3 : 5$ yozuvi miqdorlarning <b>o'zini</b> emas, ularning qanday "taqsimlanganini" bildiradi. Savatda 20, 30, 50 ta yoki 100, 150, 250 ta yong'oq-bodom-pista bo'lishi mumkin — ikkala holda ham nisbat bir xil $2 : 3 : 5$. Miqdorlarni topish uchun yana bitta ma'lumot kerak: jami, birortasining qiymati yoki ikkitasining farqi.</p>
<p>Uch hadli nisbatdan istalgan ikki miqdor nisbatini ham "ko'chirib olish" mumkin: $2 : 3 : 5$ dan yong'oq : pista $= 2 : 5$, bodom : yong'oq $= 3 : 2$, pista : (yong'oq + bodom) $= 5 : 5 = 1 : 1$. Bu degani, pista qolgan ikkalasi birgalikda qancha bo'lsa, shuncha.</p>

<h3>Uch hadli nisbatni qisqartirish va kengaytirish</h3>
<p>Ikki hadli nisbatda bo'lgani kabi, uch hadli nisbatning ham <b>asosiy xossasi</b> bor: hamma hadlarni bir xil songa ko'paytirsak yoki bo'lsak, nisbat o'zgarmaydi. Sababi oddiy: bo'lakni maydaroq yoki yirikroq qilib olamiz, lekin miqdorlarning o'zi o'zgarmaydi.</p>
<div class="box rule"><b>Qoida.</b> $a : b : c = (a \cdot m) : (b \cdot m) : (c \cdot m) = (a : m) : (b : m) : (c : m)$, bu yerda $m \ne 0$. Nisbatni <b>qisqartirish</b> uchun uchala hadni ularning EKUBiga bo'lamiz. Hadlari 1 dan boshqa umumiy bo'luvchiga ega bo'lmagan nisbat <b>qisqarmas nisbat</b> deyiladi.</div>
<div class="box ex"><b>1-misol.</b> $12 : 18 : 30$ nisbatni qisqartiring.
<ol class="steps">
<li>Uchala sonning umumiy bo'luvchilarini qidiramiz: 12, 18 va 30 ning hammasi 2 ga ham, 3 ga ham bo'linadi.</li>
<li>EKUB$(12; 18; 30) = 6$.</li>
<li>Har bir hadni 6 ga bo'lamiz: $12 : 6 = 2$, $18 : 6 = 3$, $30 : 6 = 5$.</li>
</ol>
<p><b>Javob:</b> $12 : 18 : 30 = 2 : 3 : 5$.</p></div>
<p>Agar nisbat hadlari o'nli kasr bo'lsa, avval hamma hadlarni 10, 100, … ga ko'paytirib, natural sonlarga o'tamiz. Oddiy kasrlar bo'lsa — maxrajlarning EKUKiga ko'paytiramiz.</p>
<div class="box ex"><b>2-misol.</b> $0{,}6 : 1{,}5 : 2{,}4$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida yozing.
<ol class="steps">
<li>Hamma hadlarda bitta o'nli xona bor — 10 ga ko'paytiramiz: $6 : 15 : 24$.</li>
<li>EKUB$(6; 15; 24) = 3$. Har bir hadni 3 ga bo'lamiz: $2 : 5 : 8$.</li>
</ol>
<p><b>Javob:</b> $2 : 5 : 8$.</p></div>
<div class="box ex"><b>3-misol.</b> $\frac{1}{2} : \frac{2}{3} : \frac{3}{4}$ nisbatni natural sonlar nisbatiga keltiring.
<ol class="steps">
<li>Maxrajlar 2, 3, 4. Ularning EKUKi: EKUK$(2; 3; 4) = 12$.</li>
<li>Har bir hadni 12 ga ko'paytiramiz: $\frac{1}{2} \cdot 12 = 6$, $\frac{2}{3} \cdot 12 = 8$, $\frac{3}{4} \cdot 12 = 9$.</li>
<li>6, 8, 9 ning umumiy bo'luvchisi faqat 1 — nisbat qisqarmas.</li>
</ol>
<p><b>Javob:</b> $6 : 8 : 9$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat ikkita hadni qisqartirib, uchinchisini unutish: $12 : 18 : 30 \ne 2 : 3 : 30$. Qisqartirish yoki kengaytirish har doim <b>uchala</b> hadga birdaniga qo'llanadi. Yana bir xato — umumiy bo'luvchini faqat ikki son uchun izlash: 12 va 18 ning EKUBi 6, lekin $8 : 12 : 18$ da uchala sonning EKUBi 2 ga teng, natija $4 : 6 : 9$.</div>

<h3>Ikki nisbatdan bitta uch hadli nisbat: umumiy hadni tenglashtiramiz</h3>
<p>Darslikdagi asosiy masala turi quyidagicha. Bezak toshlari orasida sariq toshlar sonining yashil toshlar soniga nisbati $3 : 4$, yashil toshlarning qizil toshlarga nisbati esa $5 : 2$. Sariq, yashil va qizil toshlar sonining nisbatini topish kerak.</p>
<p>Ikkala nisbatda ham <b>yashil</b> toshlar qatnashyapti — bu <b>umumiy had</b>. Ammo birinchi nisbatda yashil toshlar 4 bo'lak, ikkinchisida 5 bo'lak. Bo'laklar har xil o'lchamda! Shuning uchun $3 : 4 : 2$ deb yozib bo'lmaydi. Avval yashil toshlarni ikkala nisbatda ham bir xil sondagi bo'lak bilan ifodalashimiz kerak.</p>
<div class="box rule"><b>Qoida.</b> $A : B$ va $B : C$ nisbatlardan $A : B : C$ ni topish uchun:
<ol>
<li>umumiy had $B$ ning ikki nisbatdagi qiymatlarini topamiz;</li>
<li>ularning EKUKini hisoblaymiz;</li>
<li>har bir nisbatni shunday songa kengaytiramizki, $B$ o'rnida EKUK tursin;</li>
<li>endi $B$ bir xil bo'lgani uchun uchta sonni bitta nisbatga birlashtiramiz.</li>
</ol></div>
<div class="box ex"><b>4-misol.</b> Sariq : yashil $= 3 : 4$, yashil : qizil $= 5 : 2$. Sariq : yashil : qizil ni toping.
<ol class="steps">
<li>Yashil toshlar birinchi nisbatda 4, ikkinchisida 5 bo'lak. EKUK$(4; 5) = 20$.</li>
<li>Birinchi nisbatni 5 ga kengaytiramiz: $3 : 4 = 15 : 20$.</li>
<li>Ikkinchi nisbatni 4 ga kengaytiramiz: $5 : 2 = 20 : 8$.</li>
<li>Yashil toshlar ikkala nisbatda ham 20 bo'lak. Birlashtiramiz: $15 : 20 : 8$.</li>
</ol>
<p><b>Javob:</b> sariq : yashil : qizil $= 15 : 20 : 8$.</p></div>
<figure class="fig"><svg viewBox="0 0 640 250" role="img" aria-label="Sariq 15, yashil 20, qizil 8 kichik bo'lak: yashil tasma ikkala nisbatda bir xil uzunlikda">
<g stroke="var(--line)" stroke-width="1">
<line x1="130" y1="30" x2="130" y2="76"/><line x1="150" y1="30" x2="150" y2="76"/><line x1="170" y1="30" x2="170" y2="76"/><line x1="190" y1="30" x2="190" y2="76"/>
<line x1="230" y1="30" x2="230" y2="76"/><line x1="250" y1="30" x2="250" y2="76"/><line x1="270" y1="30" x2="270" y2="76"/><line x1="290" y1="30" x2="290" y2="76"/>
<line x1="330" y1="30" x2="330" y2="76"/><line x1="350" y1="30" x2="350" y2="76"/><line x1="370" y1="30" x2="370" y2="76"/><line x1="390" y1="30" x2="390" y2="76"/>
</g>
<rect x="110" y="30" width="300" height="46" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<line x1="210" y1="30" x2="210" y2="76" stroke="currentColor" stroke-width="3"/>
<line x1="310" y1="30" x2="310" y2="76" stroke="currentColor" stroke-width="3"/>
<text x="95" y="59" fill="currentColor" font-size="16" text-anchor="end">sariq</text>
<text x="430" y="59" fill="currentColor" font-size="16">3 bo'lak = 15 mayda</text>
<rect x="110" y="100" width="400" height="46" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="210" y1="100" x2="210" y2="123" stroke="currentColor" stroke-width="3"/>
<line x1="310" y1="100" x2="310" y2="123" stroke="currentColor" stroke-width="3"/>
<line x1="410" y1="100" x2="410" y2="123" stroke="currentColor" stroke-width="3"/>
<line x1="190" y1="123" x2="190" y2="146" stroke="var(--red)" stroke-width="3"/>
<line x1="270" y1="123" x2="270" y2="146" stroke="var(--red)" stroke-width="3"/>
<line x1="350" y1="123" x2="350" y2="146" stroke="var(--red)" stroke-width="3"/>
<line x1="430" y1="123" x2="430" y2="146" stroke="var(--red)" stroke-width="3"/>
<text x="95" y="129" fill="currentColor" font-size="16" text-anchor="end">yashil</text>
<text x="525" y="120" fill="currentColor" font-size="15">4 ta yoki 5 ta</text>
<text x="525" y="140" fill="currentColor" font-size="15">bo'lak = 20 mayda</text>
<rect x="110" y="170" width="160" height="46" fill="var(--red)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/>
<line x1="190" y1="170" x2="190" y2="216" stroke="var(--red)" stroke-width="3"/>
<text x="95" y="199" fill="currentColor" font-size="16" text-anchor="end">qizil</text>
<text x="290" y="199" fill="currentColor" font-size="16">2 bo'lak = 8 mayda</text>
<text x="320" y="242" fill="currentColor" font-size="15" text-anchor="middle">Yashil tasma tepada 4 ga, pastda 5 ga bo'lingan; mayda bo'lak — 20 dan biri</text>
</svg><figcaption>Yashil tasma bitta: tepadagi qora chiziqlar uni 4 ga ($3 : 4$ nisbat uchun), pastdagi qizil chiziqlar 5 ga ($5 : 2$ nisbat uchun) bo'ladi. Umumiy mayda bo'lak bilan o'lchasak: $15 : 20 : 8$.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> $X : Y = 2 : 3$ va $Y : Z = 2 : 5$. $X : Y : Z$ ni toping.
<ol class="steps">
<li>Umumiy had $Y$: birinchi nisbatda 3, ikkinchisida 2. EKUK$(3; 2) = 6$.</li>
<li>$X : Y = 2 : 3 = 4 : 6$ (2 ga kengaytirdik).</li>
<li>$Y : Z = 2 : 5 = 6 : 15$ (3 ga kengaytirdik).</li>
<li>Birlashtiramiz: $X : Y : Z = 4 : 6 : 15$.</li>
</ol>
<p><b>Javob:</b> $4 : 6 : 15$. Tekshiruv: $4 : 6 = 2 : 3$ ✓, $6 : 15 = 2 : 5$ ✓.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Natijani har doim tekshiring: uch hadli nisbatdan dastlabki ikki nisbatni qayta "chiqarib oling" va qisqartiring. Ular berilgan nisbatlar bilan mos kelishi kerak. Agar umumiy had ikki nisbatda bir xil bo'lsa (masalan, $2 : 3$ va $3 : 4$), hech narsa kengaytirish shart emas: darhol $2 : 3 : 4$.</div>

<h3>Umumiy had boshqa o'rinda turganda</h3>
<p>Umumiy had har doim ham o'rtada kelmaydi. Ba'zan $A : B$ va $A : C$, ba'zan $A : C$ va $B : C$ beriladi. Usul o'sha-o'sha: qaysi miqdor ikkala nisbatda qatnashsa, o'shani tenglashtiramiz. Faqat javobni yozganda tartibga ehtiyot bo'lish kerak — har bir son o'z miqdorining joyida tursin.</p>
<div class="box ex"><b>6-misol.</b> $A : B = 5 : 7$ va $A : C = 2 : 3$. $A : B : C$ ni toping.
<ol class="steps">
<li>Umumiy had — $A$: birinchi nisbatda 5, ikkinchisida 2. EKUK$(5; 2) = 10$.</li>
<li>$A : B = 5 : 7 = 10 : 14$.</li>
<li>$A : C = 2 : 3 = 10 : 15$.</li>
<li>$A = 10$, $B = 14$, $C = 15$ bo'lak: $A : B : C = 10 : 14 : 15$.</li>
</ol>
<p><b>Javob:</b> $10 : 14 : 15$.</p></div>
<div class="box ex"><b>7-misol.</b> $A : B = 7 : 3$ va $C : B = 5 : 2$. $A : B : C$ ni toping.
<ol class="steps">
<li>Umumiy had — $B$: birinchi nisbatda 3, ikkinchisida 2. EKUK$(3; 2) = 6$.</li>
<li>$A : B = 7 : 3 = 14 : 6$.</li>
<li>$C : B = 5 : 2 = 15 : 6$ — bu yerda $C$ birinchi, $B$ ikkinchi o'rinda turibdi!</li>
<li>Har birini o'z joyiga qo'yamiz: $A = 14$, $B = 6$, $C = 15$.</li>
</ol>
<p><b>Javob:</b> $A : B : C = 14 : 6 : 15$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $C : B = 5 : 2$ ni ko'rib, "$B = 5$, $C = 2$" deb o'qish. Nisbatdagi tartib — miqdorlar yozilgan tartib: birinchi son birinchi aytilgan miqdorga tegishli. Shubha bo'lsa, harflarni sonlar ustiga yozib chiqing: $\overset{C}{5} : \overset{B}{2}$.</div>

<h3>"Marta katta" va "qismini tashkil qiladi" — bu ham nisbat</h3>
<p>Masala shartida nisbat har doim ham ":" belgisi bilan berilmaydi. Quyidagi jumlalarni nisbatga "tarjima" qilishni o'rganing:</p>
<table class="tbl">
<tr><th>Shartdagi jumla</th><th>Nisbat</th></tr>
<tr><td>A soni B dan 5 marta katta (ortiq)</td><td>$A : B = 5 : 1$</td></tr>
<tr><td>C soni B ning $\frac{1}{2}$ qismiga teng</td><td>$C : B = 1 : 2$</td></tr>
<tr><td>O'g'il bolalar soni qizlar sonining $\frac{1}{4}$ qismi</td><td>o'g'il : qiz $= 1 : 4$</td></tr>
<tr><td>Ayollar soni bolalar sonining $\frac{3}{5}$ qismi</td><td>ayol : bola $= 3 : 5$</td></tr>
<tr><td>A soni B ning $\frac{2}{3}$ qismi</td><td>$A : B = 2 : 3$</td></tr>
</table>
<p>Umumiy qoida: "$A$ soni $B$ ning $\frac{m}{n}$ qismi" degani $A = \frac{m}{n} \cdot B$, ya'ni $B$ ni $n$ bo'lakka bo'lsak, $A$ ana shunday $m$ bo'lak. Demak $A : B = m : n$.</p>
<div class="box ex"><b>8-misol.</b> $A$ ning qiymati $B$ ning qiymatidan 5 marta ortiq. $C$ ning qiymati $B$ qiymatining $\frac{1}{2}$ qismiga teng. $A : B : C$ ni toping.
<ol class="steps">
<li>$A : B = 5 : 1$; $B : C = 2 : 1$ (C — B ning yarmi, demak B — C dan 2 marta katta).</li>
<li>Umumiy had $B$: 1 va 2. EKUK $= 2$. $A : B = 5 : 1 = 10 : 2$.</li>
<li>$B : C = 2 : 1$ — o'zgarmaydi.</li>
</ol>
<p><b>Javob:</b> $A : B : C = 10 : 2 : 1$. Tekshiruv: $10 = 5 \cdot 2$ ✓, $1 = \frac{1}{2} \cdot 2$ ✓.</p></div>
<div class="box ex"><b>9-misol.</b> Tasviriy san'at ko'rgazmasida katta yoshlilar sonining o'g'il bolalar soniga nisbati $3 : 2$. O'g'il bolalar soni qizlar sonining $\frac{1}{4}$ qismiga teng. O'g'il bolalar 30 nafar. a) Katta yoshlilar, o'g'il bolalar va qizlar sonining nisbatini toping. b) Ko'rgazmada jami necha kishi bo'lgan?
<ol class="steps">
<li>Katta : o'g'il $= 3 : 2$; o'g'il : qiz $= 1 : 4$.</li>
<li>Umumiy had — o'g'il bolalar: 2 va 1. EKUK $= 2$. O'g'il : qiz $= 1 : 4 = 2 : 8$.</li>
<li>a) Katta : o'g'il : qiz $= 3 : 2 : 8$.</li>
<li>b) O'g'il bolalar 2 bo'lak $= 30$, demak 1 bo'lak $= 30 : 2 = 15$.</li>
<li>Jami $3 + 2 + 8 = 13$ bo'lak: $13 \cdot 15 = 195$.</li>
</ol>
<p><b>Javob:</b> a) $3 : 2 : 8$; b) 195 kishi.</p></div>

<h3>Miqdorni uch qismga berilgan nisbatda taqsimlash</h3>
<p>Nisbat topilgach, masalaning ikkinchi qismi odatda "bo'laklar usuli" bilan yechiladi. Asosiy savol: <b>qaysi miqdor nechta bo'lakka to'g'ri keladi va u bizga ma'lummi?</b> Uch xil holat bo'ladi.</p>
<ul>
<li><b>Jami ma'lum.</b> Jamini bo'laklar yig'indisiga bo'lamiz — bir bo'lak chiqadi.</li>
<li><b>Bitta miqdor ma'lum.</b> Uni o'z bo'laklar soniga bo'lamiz.</li>
<li><b>Ikki miqdor farqi (yoki yig'indisi) ma'lum.</b> Bo'laklar farqini (yig'indisini) topib, unga bo'lamiz.</li>
</ul>
<div class="box rule"><b>Qoida.</b> 1) Ma'lum miqdor nechta bo'lak ekanini aniqlang. 2) Bir bo'lakni toping: ma'lum qiymat $:$ bo'laklar soni. 3) Kerakli miqdor $=$ bir bo'lak $\cdot$ uning bo'laklar soni.</div>
<div class="box ex"><b>10-misol.</b> 540 ming so'm uch kishi o'rtasida $2 : 3 : 4$ nisbatda taqsimlandi. Har kim qancha oldi?
<ol class="steps">
<li>Jami bo'laklar: $2 + 3 + 4 = 9$.</li>
<li>Bir bo'lak: $540 : 9 = 60$ ming so'm.</li>
<li>Birinchisi: $2 \cdot 60 = 120$, ikkinchisi: $3 \cdot 60 = 180$, uchinchisi: $4 \cdot 60 = 240$ ming so'm.</li>
<li>Tekshiruv: $120 + 180 + 240 = 540$ ✓.</li>
</ol>
<p><b>Javob:</b> 120, 180 va 240 ming so'm.</p></div>
<div class="box ex"><b>11-misol.</b> Uchburchak tomonlari $4 : 5 : 6$ nisbatda. Eng uzun va eng qisqa tomonlar ayirmasi 6 sm. Uchburchak perimetrini toping.
<ol class="steps">
<li>Eng uzun tomon 6 bo'lak, eng qisqasi 4 bo'lak. Ayirma: $6 - 4 = 2$ bo'lak.</li>
<li>2 bo'lak $= 6$ sm, demak 1 bo'lak $= 3$ sm.</li>
<li>Perimetr: $4 + 5 + 6 = 15$ bo'lak, $15 \cdot 3 = 45$ sm.</li>
</ol>
<p><b>Javob:</b> 45 sm (tomonlar 12, 15 va 18 sm).</p></div>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Tomonlar 4, 5, 6 bo'lak; ortiqcha 2 bo'lak 6 sm ga teng">
<text x="85" y="52" fill="currentColor" font-size="16" text-anchor="end">qisqa</text>
<rect x="100" y="30" width="200" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="30" x2="150" y2="66" stroke="currentColor"/><line x1="200" y1="30" x2="200" y2="66" stroke="currentColor"/><line x1="250" y1="30" x2="250" y2="66" stroke="currentColor"/>
<text x="85" y="104" fill="currentColor" font-size="16" text-anchor="end">o'rta</text>
<rect x="100" y="82" width="250" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="82" x2="150" y2="118" stroke="currentColor"/><line x1="200" y1="82" x2="200" y2="118" stroke="currentColor"/><line x1="250" y1="82" x2="250" y2="118" stroke="currentColor"/><line x1="300" y1="82" x2="300" y2="118" stroke="currentColor"/>
<text x="85" y="156" fill="currentColor" font-size="16" text-anchor="end">uzun</text>
<rect x="100" y="134" width="200" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<rect x="300" y="134" width="100" height="36" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="134" x2="150" y2="170" stroke="currentColor"/><line x1="200" y1="134" x2="200" y2="170" stroke="currentColor"/><line x1="250" y1="134" x2="250" y2="170" stroke="currentColor"/><line x1="350" y1="134" x2="350" y2="170" stroke="currentColor"/>
<line x1="300" y1="186" x2="400" y2="186" stroke="var(--red)" stroke-width="3"/>
<line x1="300" y1="178" x2="300" y2="194" stroke="var(--red)" stroke-width="3"/>
<line x1="400" y1="178" x2="400" y2="194" stroke="var(--red)" stroke-width="3"/>
<text x="350" y="214" fill="currentColor" font-size="16" text-anchor="middle">2 bo'lak = 6 sm</text>
<text x="420" y="52" fill="currentColor" font-size="16">4 bo'lak</text>
<text x="420" y="104" fill="currentColor" font-size="16">5 bo'lak</text>
<text x="420" y="156" fill="currentColor" font-size="16">6 bo'lak</text>
</svg><figcaption>Eng uzun tomon eng qisqasidan 2 bo'lakka ortiq — mana shu 2 bo'lak 6 sm ga teng.</figcaption></figure>

<h3>Shakl yuzlarining nisbati</h3>
<p>Darslikda nisbatlar ko'pincha shakl bo'laklarining <b>yuzlari</b> orqali beriladi. Yuz ham miqdor, shuning uchun hamma qoidalar o'z kuchida. Faqat bitta qo'shimcha "ayyorlik" bor: shaklning geometriyasidan kelib chiqadigan tenglik (masalan, ikki yarmi teng) yangi bo'laklarni topishga yordam beradi.</p>
<div class="box ex"><b>12-misol.</b> A soha yuzining B soha yuziga nisbati $5 : 3$, B soha yuzining C soha yuziga nisbati $2 : 9$. $A : B : C$ ni toping.
<ol class="steps">
<li>Umumiy had — B: 3 va 2. EKUK$(3; 2) = 6$.</li>
<li>$A : B = 5 : 3 = 10 : 6$; $B : C = 2 : 9 = 6 : 27$.</li>
</ol>
<p><b>Javob:</b> $A : B : C = 10 : 6 : 27$.</p></div>
<div class="box ex"><b>13-misol.</b> Kvadrat XY kesma bilan ikkita teng yarmga bo'lingan (X va Y — kvadratning qarama-qarshi tomonlari o'rtalari). Chap yarim A va B sohalarga, o'ng yarim C va D sohalarga bo'lingan. $A : B = 1 : 2$, $A : C = 6 : 7$. a) $A : B : C$ ni toping. b) $A : D$ ni toping.
<ol class="steps">
<li>Umumiy had — A: 1 va 6. EKUK $= 6$. $A : B = 1 : 2 = 6 : 12$; $A : C = 6 : 7$.</li>
<li>a) $A : B : C = 6 : 12 : 7$.</li>
<li>b) Ikki yarim teng: $A + B = C + D$, ya'ni $6 + 12 = 7 + D$ (bo'laklarda).</li>
<li>$D = 18 - 7 = 11$ bo'lak.</li>
</ol>
<p><b>Javob:</b> a) $6 : 12 : 7$; b) $A : D = 6 : 11$.</p></div>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Kvadrat XY bilan ikki yarmga bo'lingan: chapda A va B, o'ngda C va D">
<rect x="40" y="20" width="260" height="260" fill="none" stroke="currentColor" stroke-width="3"/>
<rect x="40" y="20" width="130" height="86.7" fill="var(--blue2)" fill-opacity="0.45"/>
<rect x="40" y="106.7" width="130" height="173.3" fill="var(--soft)"/>
<rect x="170" y="20" width="130" height="101.1" fill="var(--red)" fill-opacity="0.4"/>
<rect x="170" y="121.1" width="130" height="158.9" fill="var(--soft)" fill-opacity="0.6"/>
<line x1="170" y1="20" x2="170" y2="280" stroke="currentColor" stroke-width="3"/>
<line x1="40" y1="106.7" x2="170" y2="106.7" stroke="currentColor" stroke-width="2"/>
<line x1="170" y1="121.1" x2="300" y2="121.1" stroke="currentColor" stroke-width="2"/>
<rect x="40" y="20" width="260" height="260" fill="none" stroke="currentColor" stroke-width="3"/>
<text x="170" y="14" fill="currentColor" font-size="16" text-anchor="middle">X</text>
<text x="170" y="298" fill="currentColor" font-size="16" text-anchor="middle">Y</text>
<text x="105" y="70" fill="currentColor" font-size="18" text-anchor="middle">A: 6</text>
<text x="105" y="200" fill="currentColor" font-size="18" text-anchor="middle">B: 12</text>
<text x="235" y="76" fill="currentColor" font-size="18" text-anchor="middle">C: 7</text>
<text x="235" y="206" fill="currentColor" font-size="18" text-anchor="middle">D: ?</text>
<text x="320" y="110" fill="currentColor" font-size="16">A + B = C + D</text>
<text x="320" y="140" fill="currentColor" font-size="16">6 + 12 = 7 + D</text>
<text x="320" y="170" fill="currentColor" font-size="16">D = 11 bo'lak</text>
<text x="320" y="200" fill="var(--red)" font-size="16">A : D = 6 : 11</text>
</svg><figcaption>Chap va o'ng yarimlar teng: $A + B = C + D$. Bo'laklarda $6 + 12 = 7 + D$, demak $D = 11$.</figcaption></figure>

<h3>Hayotda uch miqdor nisbati</h3>
<p>Uch hadli nisbatlar retseptlar, qurilish va kimyoda juda ko'p uchraydi:</p>
<ul>
<li><b>Beton.</b> Oddiy beton uchun sement, qum va shag'al ko'pincha $1 : 2 : 4$ nisbatda olinadi. 350 kg quruq aralashma kerak bo'lsa: $1 + 2 + 4 = 7$ bo'lak, bir bo'lak $350 : 7 = 50$ kg. Demak sement 50 kg, qum 100 kg, shag'al 200 kg.</li>
<li><b>O'g'it.</b> Mineral o'g'it qoplarida "N–P–K" degan uchta son yoziladi — azot, fosfor va kaliy miqdorlari. Masalan, 10–20–10 yozuvi bu moddalar $1 : 2 : 1$ nisbatda ekanini bildiradi.</li>
<li><b>Ranglar.</b> Rassom yashil-zangori rang uchun ko'k, sariq va oq bo'yoqni, masalan, $3 : 2 : 1$ nisbatda aralashtiradi. Ko'proq bo'yoq kerak bo'lsa, hammasini bir xil marta oshiradi — rang o'zgarmaydi. Bu nisbatning asosiy xossasining o'zi!</li>
<li><b>Palov.</b> Guruch, sabzi va go'sht nisbati oshpazning "siri". 1 kg guruchga 1 kg sabzi va 0,5 kg go'sht qo'yilsa, nisbat $1 : 1 : 0{,}5 = 2 : 2 : 1$.</li>
</ul>
<div class="box fact"><b>Tarixdan.</b> Miqdorni berilgan nisbatda taqsimlash masalalari juda qadimiy. Qadimgi Xitoyning "Matematika to'qqiz bobda" (Jiuzhang suanshu) kitobining uchinchi bobi butunlay "nisbatda taqsimlash"ga bag'ishlangan: unda, masalan, turli darajadagi amaldorlar o'rtasida ovni yoki soliqni nisbatda bo'lish masalalari bor. Qadimgi yunon olimi Evklid esa "Negizlar" asarining V kitobida nisbatlar nazariyasini qat'iy isbotlar bilan bayon qilgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Qora porox (o'q-dori)ning klassik tarkibi: selitra, ko'mir va oltingugurt taxminan $75 : 15 : 10$ nisbatda, ya'ni qisqartirilganda $15 : 3 : 2$. Bu nisbat bir necha asr davomida deyarli o'zgarmagan.</div>

<h3>Masala yechish rejasi va tipik xatolar</h3>
<ol>
<li>Shartdagi har bir ma'lumotni ikki miqdor nisbatiga aylantiring ("marta", "qismi" — ham nisbat).</li>
<li>Ikki nisbatda qatnashgan umumiy miqdorni toping.</li>
<li>Uning hadlarini EKUK yordamida tenglashtiring va uch hadli nisbatni yozing.</li>
<li>Kerak bo'lsa, qisqartiring va tekshiring.</li>
<li>Ma'lum qiymat qaysi bo'laklarga to'g'ri kelishini aniqlab, bir bo'lakni toping.</li>
<li>Kerakli miqdorni hisoblang va javobni shartga qo'yib tekshiring.</li>
</ol>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $A : B = 3 : 4$ va $B : C = 5 : 2$ dan "$3 : 4 : 5 : 2$" yoki "$3 : 4 : 2$" deb yozish. Birinchisi to'rt hadli bo'lib qoladi, ikkinchisida esa $B$ ikki xil o'lchamdagi bo'laklarda olingan. To'g'ri javob — umumiy hadni tenglashtirib, $15 : 20 : 8$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Jami bo'laklar o'rniga bitta miqdorning bo'laklariga bo'lish. Masalan, 540 ni $2 : 3 : 4$ nisbatda bo'lganda $540 : 4$ deb hisoblash. Jami miqdor <b>barcha</b> bo'laklarga to'g'ri keladi: $540 : 9$.</div>
<div class="box tip"><b>Eslab qoling.</b> Uch hadli nisbat ham kasr emas, "bo'laklar xaritasi". Uni o'qishda har doim o'zingizga savol bering: "Bir bo'lak nimaga teng?"</div>

<h3>Xulosa</h3>
<ul>
<li>$a : b : c$ — uchta miqdor mos ravishda $a$, $b$, $c$ ta <b>teng bo'lakdan</b> iborat.</li>
<li>Uchala hadni bir xil songa ko'paytirsak yoki bo'lsak, nisbat o'zgarmaydi; qisqartirish uchun uchala hadni EKUBga bo'lamiz.</li>
<li>Kasrli hadlarni natural songa o'tkazish: o'nli kasrda 10, 100, … ga, oddiy kasrda maxrajlar EKUKiga ko'paytiramiz.</li>
<li>Ikki nisbatni birlashtirish: umumiy hadni EKUK bilan tenglashtiramiz, keyin uchta sonni bitta nisbatga yozamiz.</li>
<li>"A — B dan $n$ marta katta" $\Rightarrow A : B = n : 1$; "A — B ning $\frac{m}{n}$ qismi" $\Rightarrow A : B = m : n$.</li>
<li>Taqsimlash: ma'lum qiymat $:$ uning bo'laklar soni $=$ bir bo'lak; kerakli miqdor $=$ bir bo'lak $\cdot$ bo'laklar soni.</li>
<li>Javobni har doim tekshiring: nisbatdan dastlabki shartlarni qayta oling.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$6 : 9 : 15$ nisbatni qisqartiring.`,
      steps: String.raw`<ol class="steps"><li>6, 9, 15 ning hammasi 3 ga bo'linadi: EKUB$(6; 9; 15) = 3$.</li><li>$6 : 3 = 2$, $9 : 3 = 3$, $15 : 3 = 5$.</li></ol><p>2, 3, 5 ning umumiy bo'luvchisi yo'q — nisbat qisqarmas.</p>`,
      a: String.raw`$2 : 3 : 5$`
    },
    {
      q: String.raw`$1{,}2 : 0{,}8 : 2$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>10 ga ko'paytiramiz: $12 : 8 : 20$.</li><li>EKUB$(12; 8; 20) = 4$. Bo'lamiz: $3 : 2 : 5$.</li></ol>`,
      a: String.raw`$3 : 2 : 5$`
    },
    {
      q: String.raw`Sariq va yashil bezak toshlari sonining nisbati $3 : 4$, yashil va qizil toshlarniki $5 : 2$. Sariq, yashil va qizil toshlar sonining nisbatini toping.`,
      steps: String.raw`<ol class="steps"><li>Umumiy had — yashil: 4 va 5. EKUK$(4; 5) = 20$.</li><li>$3 : 4 = 15 : 20$ (5 ga kengaytirdik).</li><li>$5 : 2 = 20 : 8$ (4 ga kengaytirdik).</li><li>Birlashtiramiz: $15 : 20 : 8$.</li></ol>`,
      a: String.raw`$15 : 20 : 8$`
    },
    {
      q: String.raw`$X : Y = 2 : 3$ va $Y : Z = 2 : 5$. $X : Y : Z$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Umumiy had $Y$: 3 va 2, EKUK $= 6$.</li><li>$X : Y = 4 : 6$, $Y : Z = 6 : 15$.</li><li>$X : Y : Z = 4 : 6 : 15$.</li></ol><p>Tekshiruv: $4 : 6 = 2 : 3$ ✓, $6 : 15 = 2 : 5$ ✓.</p>`,
      a: String.raw`$4 : 6 : 15$`
    },
    {
      q: String.raw`$A : B = 1 : 2$ va $A : C = 6 : 7$. $A : B : C$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Umumiy had $A$: 1 va 6. EKUK $= 6$.</li><li>$A : B = 1 : 2 = 6 : 12$.</li><li>$A : C = 6 : 7$ — o'zgarmaydi.</li><li>$A : B : C = 6 : 12 : 7$.</li></ol>`,
      a: String.raw`$6 : 12 : 7$`
    },
    {
      q: String.raw`$A$ soni $B$ dan 4 marta katta, $C$ soni esa $B$ ning $\frac{1}{3}$ qismiga teng. $A : B : C$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$A : B = 4 : 1$; $C : B = 1 : 3$, ya'ni $B : C = 3 : 1$.</li><li>Umumiy had $B$: 1 va 3. EKUK $= 3$. $A : B = 12 : 3$.</li><li>$A : B : C = 12 : 3 : 1$.</li></ol><p>Tekshiruv: $12 = 4 \cdot 3$ ✓, $1 = \frac{1}{3} \cdot 3$ ✓.</p>`,
      a: String.raw`$12 : 3 : 1$`
    },
    {
      q: String.raw`270 ta daftar uch sinfga $2 : 3 : 4$ nisbatda taqsimlandi. Har bir sinf nechta daftar oldi?`,
      steps: String.raw`<ol class="steps"><li>Jami bo'laklar: $2 + 3 + 4 = 9$.</li><li>Bir bo'lak: $270 : 9 = 30$.</li><li>$2 \cdot 30 = 60$, $3 \cdot 30 = 90$, $4 \cdot 30 = 120$.</li></ol><p>Tekshiruv: $60 + 90 + 120 = 270$ ✓.</p>`,
      a: String.raw`60, 90 va 120 ta`
    },
    {
      q: String.raw`Uchburchak tomonlari $3 : 5 : 7$ nisbatda. Eng uzun va eng qisqa tomonlari ayirmasi 24 sm. Uchburchak perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>Ayirma: $7 - 3 = 4$ bo'lak $= 24$ sm.</li><li>1 bo'lak $= 24 : 4 = 6$ sm.</li><li>Perimetr: $3 + 5 + 7 = 15$ bo'lak, $15 \cdot 6 = 90$ sm.</li></ol><p>Tomonlar: 18, 30, 42 sm; $42 - 18 = 24$ ✓.</p>`,
      a: String.raw`90 sm`
    },
    {
      q: String.raw`Ko'rgazmadagi katta yoshlilar sonining o'g'il bolalar soniga nisbati $3 : 2$. O'g'il bolalar soni qizlar sonining $\frac{1}{4}$ qismiga teng, o'g'il bolalar 30 nafar. Ko'rgazmada jami necha kishi bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Katta : o'g'il $= 3 : 2$; o'g'il : qiz $= 1 : 4 = 2 : 8$.</li><li>Katta : o'g'il : qiz $= 3 : 2 : 8$.</li><li>2 bo'lak $= 30$, 1 bo'lak $= 15$.</li><li>Jami: $13 \cdot 15 = 195$.</li></ol>`,
      a: String.raw`195 kishi`
    },
    {
      q: String.raw`★ Anora va Barno stikerlarini $3 : 1$ nisbatda bo'lishdi. Anoradagi stikerlar Charosdagi stikerlarning $\frac{2}{3}$ qismini tashkil qiladi. Charosning stikerlari Barnonikidan 21 taga ko'p. a) $A : B : C$ ni toping. b) Qizlarda jami nechta stiker bor?`,
      steps: String.raw`<ol class="steps"><li>$A : B = 3 : 1$; $A : C = 2 : 3$.</li><li>Umumiy had $A$: 3 va 2, EKUK $= 6$. $A : B = 6 : 2$, $A : C = 6 : 9$.</li><li>a) $A : B : C = 6 : 2 : 9$.</li><li>$C - B = 9 - 2 = 7$ bo'lak $= 21$, demak 1 bo'lak $= 3$.</li><li>b) Jami: $6 + 2 + 9 = 17$ bo'lak, $17 \cdot 3 = 51$.</li></ol><p>Tekshiruv: Anora 18, Barno 6, Charos 27. $18 : 6 = 3 : 1$ ✓, $18 = \frac{2}{3} \cdot 27$ ✓, $27 - 6 = 21$ ✓.</p>`,
      a: String.raw`a) $6 : 2 : 9$; b) 51 ta`
    }
  ],
  homework: [
    { q: String.raw`$4 : 6 : 10$ nisbatni qisqartiring. Javobni a:b:c ko'rinishida yozing (masalan 1:2:3).`, a: ["2:3:5"] },
    { q: String.raw`$12 : 18 : 24$ nisbatni qisqartiring. Javobni a:b:c ko'rinishida yozing.`, a: ["2:3:4"] },
    { q: String.raw`$15 : 25 : 40$ nisbatni qisqartiring. Javobni a:b:c ko'rinishida yozing.`, a: ["3:5:8"] },
    { q: String.raw`$0{,}5 : 1{,}5 : 2$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida yozing (a:b:c).`, a: ["1:3:4"], hint: String.raw`Avval hamma hadlarni 10 ga ko'paytiring.` },
    { q: String.raw`$\frac{1}{2} : \frac{1}{3} : \frac{1}{4}$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida yozing (a:b:c).`, a: ["6:4:3"], hint: String.raw`Maxrajlarning EKUKiga ko'paytiring.` },
    { q: String.raw`$A : B = 2 : 3$ va $B : C = 3 : 4$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["2:3:4"] },
    { q: String.raw`$X : Y = 1 : 2$ va $Y : Z = 4 : 3$. $X : Y : Z$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["2:4:3"] },
    { q: String.raw`$A : B = 3 : 4$ va $B : C = 6 : 5$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["9:12:10"], hint: String.raw`EKUK$(4; 6)$ ni toping.` },
    { q: String.raw`$A : B = 5 : 2$ va $B : C = 3 : 7$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["15:6:14"] },
    { q: String.raw`$A : B = 3 : 1$ va $B : C = 2 : 5$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["6:2:5"] },
    { q: String.raw`$A : B = 2 : 5$ va $A : C = 3 : 4$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["6:15:8"], hint: String.raw`Bu yerda umumiy had — $A$.` },
    { q: String.raw`$A : C = 4 : 9$ va $B : C = 2 : 3$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["4:6:9"] },
    { q: String.raw`$A : B = 7 : 3$ va $C : B = 5 : 2$. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["14:6:15"], hint: String.raw`Ikkinchi nisbatda $C$ birinchi o'rinda turibdi.` },
    { q: String.raw`$A$ soni $B$ dan 3 marta katta, $C$ soni $B$ ning yarmiga teng. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["6:2:1"] },
    { q: String.raw`$A$ soni $B$ ning $\frac{2}{3}$ qismiga teng, $C$ soni $B$ dan 2 marta katta. $A : B : C$ ni qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["2:3:6"] },
    { q: String.raw`$A : B : C = 4 : 5 : 6$. $(A + C) : B$ nisbatni qisqarmas ko'rinishda a:b deb yozing.`, a: ["2:1"] },
    { q: String.raw`120 ni $2 : 3 : 5$ nisbatda uch qismga bo'ling. Eng katta qismni toping.`, a: ["60"] },
    { q: String.raw`84 ni $1 : 2 : 4$ nisbatda uch qismga bo'ling. O'rtadagi (ikkinchi) qismni toping.`, a: ["24"] },
    { q: String.raw`$A : B : C = 3 : 4 : 5$ va $A = 27$. $C$ ni toping.`, a: ["45"] },
    { q: String.raw`$A : B : C = 2 : 5 : 6$ va $C - A = 20$. $B$ ni toping.`, a: ["25"], hint: String.raw`$C - A$ nechta bo'lak?` },
    { q: String.raw`$A : B = 3 : 4$, $B : C = 2 : 3$ va $A + B + C = 260$. $C$ ni toping.`, a: ["120"] },
    { q: String.raw`Uchburchak tomonlari $2 : 3 : 4$ nisbatda, perimetri 36 sm. Eng uzun tomonini toping (sm da, faqat son).`, a: ["16"] },
    { q: String.raw`Uchburchak tomonlari $4 : 5 : 6$ nisbatda. Eng uzun va eng qisqa tomonlari ayirmasi 10 sm. Perimetrini toping (sm da, faqat son).`, a: ["75"] },
    { q: String.raw`Uchburchak burchaklari $1 : 2 : 3$ nisbatda. Eng katta burchagini toping (gradusda, faqat son). Uchburchak burchaklari yig'indisi $180^\circ$.`, a: ["90"] },
    { q: String.raw`Uchburchak burchaklari $2 : 3 : 4$ nisbatda. Eng kichik burchagini toping (gradusda, faqat son).`, a: ["40"] },
    { q: String.raw`Beton uchun sement, qum va shag'al $1 : 2 : 4$ nisbatda olinadi. 350 kg aralashmada necha kg qum bor?`, a: ["100"] },
    { q: String.raw`Uch aka-uka 72 000 so'mni $2 : 3 : 4$ nisbatda bo'lishdi. O'rtancha aka-uka (3 bo'lak oluvchi) necha so'm oldi? Faqat sonni yozing.`, a: ["24000"] },
    { q: String.raw`Sariq va yashil sharlar sonining nisbati $2 : 3$, yashil va qizil sharlarniki $4 : 5$. Jami 105 ta shar bor. Nechta qizil shar bor?`, a: ["45"] },
    { q: String.raw`Kutubxonada badiiy kitoblar sonining ilmiy kitoblar soniga nisbati $5 : 3$, ilmiy kitoblarning lug'atlarga nisbati $2 : 1$. Ilmiy kitoblar 60 ta. Uch turdagi kitoblar jami nechta?`, a: ["190"] },
    { q: String.raw`Tadbirdagi erkaklar sonining ayollar soniga nisbati $3 : 4$. Ayollar soni bolalar sonining $\frac{2}{3}$ qismini tashkil qiladi. Kattalar (erkak va ayollar) 140 nafar. Tadbirda necha nafar bola qatnashgan?`, a: ["120"] },
    { q: String.raw`Choy aralashmasida qora choy, ko'k choy va yalpiz $5 : 3 : 2$ nisbatda. Aralashmada 300 g ko'k choy bor. Aralashmaning umumiy massasini toping (grammda, faqat son).`, a: ["1000"] },
    { q: String.raw`Porox tarkibida selitra, ko'mir va oltingugurt $15 : 3 : 2$ nisbatda. 60 kg poroxda necha kg selitra bor?`, a: ["45"] },
    { q: String.raw`Sharbatda olma, uzum va anor sharbatlari $3 : 2 : 1$ nisbatda aralashtirilgan. Anor sharbati 4 litr bo'lsa, jami necha litr sharbat tayyorlangan?`, a: ["24"] },
    { q: String.raw`Ali, Vali va Sami pullarining nisbati: Ali : Vali $= 5 : 4$, Vali : Sami $= 3 : 2$. Alining puli Samining pulidan 14 000 so'm ko'p. Uchalasida jami necha so'm bor? Faqat sonni yozing.`, a: ["70000"] },
    { q: String.raw`Uchburchakda $\angle A : \angle B = 1 : 3$, $\angle B : \angle C = 3 : 5$. Eng katta burchakni toping (gradusda, faqat son).`, a: ["100"] },
    { q: String.raw`A soha yuzining B soha yuziga nisbati $3 : 2$, B soha yuzining C soha yuziga nisbati $4 : 7$. A, B, C sohalar yuzlari nisbatini qisqarmas ko'rinishda a:b:c deb yozing.`, a: ["6:4:7"] },
    { q: String.raw`★ Kvadrat XY kesma bilan ikkita teng yarmga bo'lingan. Chap yarim A va B sohalarga, o'ng yarim C va D sohalarga bo'lingan ($A + B = C + D$). $A : B = 1 : 3$, $A : C = 2 : 5$. $A : D$ nisbatni qisqarmas ko'rinishda a:b deb yozing.`, a: ["2:3"], hint: String.raw`Avval $A : B : C$ ni toping, keyin $D = (A + B) - C$.` },
    { q: String.raw`★ Uchta sonning nisbati: $A : B = 2 : 3$, $B : C = 4 : 5$. $A$ va $C$ ning yig'indisi 69 ga teng. $B$ ni toping.`, a: ["36"] },
    { q: String.raw`★ Uch do'stning yoshlari $3 : 4 : 5$ nisbatda. 6 yildan keyin ularning yoshlari $5 : 6 : 7$ nisbatda bo'ladi. Eng kattasi hozir necha yoshda?`, a: ["15"], hint: String.raw`Hozirgi yoshlarni $3k$, $4k$, $5k$ deb oling va har biriga 6 qo'shing.` },
    { q: String.raw`★ Uch qutidagi olmalar soni $3 : 4 : 5$ nisbatda edi. Birinchi qutidan ikkinchisiga 10 ta olma o'tkazilgach, nisbat $2 : 5 : 5$ bo'ldi. Qutilarda jami nechta olma bor?`, a: ["120"], hint: String.raw`Olmalar o'tkazilganda uchinchi quti o'zgarmaydi, jami ham o'zgarmaydi.` }
  ],
  test: [
    {
      q: String.raw`$8 : 12 : 20$ nisbatning qisqarmas ko'rinishi qaysi?`,
      o: [String.raw`$4 : 6 : 10$`, String.raw`$2 : 3 : 5$`, String.raw`$2 : 3 : 20$`, String.raw`$1 : 2 : 3$`],
      c: 1,
      e: String.raw`EKUB$(8; 12; 20) = 4$. Uchala hadni 4 ga bo'lamiz: $2 : 3 : 5$. $4 : 6 : 10$ hali qisqaradi.`
    },
    {
      q: String.raw`$A : B : C = 2 : 3 : 4$ va $B = 15$. $A$ nechaga teng?`,
      o: [String.raw`5`, String.raw`20`, String.raw`30`, String.raw`10`],
      c: 3,
      e: String.raw`$B$ — 3 bo'lak $= 15$, 1 bo'lak $= 5$. $A = 2 \cdot 5 = 10$.`
    },
    {
      q: String.raw`$A : B = 3 : 4$ va $B : C = 4 : 7$ bo'lsa, $A : B : C$ = ?`,
      o: [String.raw`$3 : 4 : 7$`, String.raw`$3 : 8 : 7$`, String.raw`$12 : 16 : 7$`, String.raw`$3 : 4 : 4 : 7$`],
      c: 0,
      e: String.raw`Umumiy had $B$ ikkala nisbatda ham 4 — tenglashtirish shart emas: $3 : 4 : 7$.`
    },
    {
      q: String.raw`$A : B = 2 : 3$ va $B : C = 5 : 4$. $A : B : C$ ni toping.`,
      o: [String.raw`$2 : 3 : 4$`, String.raw`$2 : 15 : 4$`, String.raw`$10 : 15 : 12$`, String.raw`$10 : 15 : 4$`],
      c: 2,
      e: String.raw`EKUK$(3; 5) = 15$. $2 : 3 = 10 : 15$, $5 : 4 = 15 : 12$. Natija $10 : 15 : 12$.`
    },
    {
      q: String.raw`360 ni $3 : 4 : 5$ nisbatda bo'lganda eng katta qism nechaga teng?`,
      o: [String.raw`120`, String.raw`72`, String.raw`150`, String.raw`180`],
      c: 2,
      e: String.raw`$3 + 4 + 5 = 12$ bo'lak, 1 bo'lak $= 360 : 12 = 30$. Eng katta: $5 \cdot 30 = 150$.`
    },
    {
      q: String.raw`$A : B = 3 : 5$ va $A : C = 2 : 7$. $A : B : C$ ni toping.`,
      o: [String.raw`$3 : 5 : 7$`, String.raw`$6 : 10 : 21$`, String.raw`$6 : 10 : 14$`, String.raw`$2 : 5 : 7$`],
      c: 1,
      e: String.raw`Umumiy had $A$: 3 va 2, EKUK $= 6$. $A : B = 6 : 10$, $A : C = 6 : 21$. Natija $6 : 10 : 21$.`
    },
    {
      q: String.raw`Uchburchak burchaklari $2 : 3 : 7$ nisbatda. Eng katta burchak necha gradus?`,
      o: [String.raw`$70^\circ$`, String.raw`$84^\circ$`, String.raw`$126^\circ$`, String.raw`$105^\circ$`],
      c: 3,
      e: String.raw`$2 + 3 + 7 = 12$ bo'lak $= 180^\circ$, 1 bo'lak $= 15^\circ$. Eng katta: $7 \cdot 15^\circ = 105^\circ$.`
    },
    {
      q: String.raw`$A$ soni $B$ dan 3 marta katta, $C$ esa $B$ ning $\frac{1}{4}$ qismiga teng. $A : B : C$ = ?`,
      o: [String.raw`$12 : 4 : 1$`, String.raw`$3 : 1 : 4$`, String.raw`$3 : 1 : 1$`, String.raw`$12 : 1 : 4$`],
      c: 0,
      e: String.raw`$A : B = 3 : 1 = 12 : 4$, $B : C = 4 : 1$. Natija $12 : 4 : 1$.`
    },
    {
      q: String.raw`Qizil va ko'k qalamlar sonining nisbati $2 : 3$, ko'k va yashil qalamlarniki $4 : 5$. Jami 70 ta qalam bo'lsa, nechta yashil qalam bor?`,
      o: [String.raw`25`, String.raw`30`, String.raw`35`, String.raw`24`],
      c: 1,
      e: String.raw`EKUK$(3; 4) = 12$: qizil : ko'k : yashil $= 8 : 12 : 15$. Jami 35 bo'lak $= 70$, 1 bo'lak $= 2$. Yashil: $15 \cdot 2 = 30$.`
    },
    {
      q: String.raw`Uchburchak tomonlari $5 : 6 : 8$ nisbatda. Eng uzun va eng qisqa tomonlar ayirmasi 12 sm. Perimetr nechaga teng?`,
      o: [String.raw`57 sm`, String.raw`64 sm`, String.raw`76 sm`, String.raw`228 sm`],
      c: 2,
      e: String.raw`$8 - 5 = 3$ bo'lak $= 12$ sm, 1 bo'lak $= 4$ sm. Perimetr: $19 \cdot 4 = 76$ sm.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Uch miqdor nisbati\" mavzusi (67–71-betlar).",
    "Matematika darsligi, 1-qism (M6-1) — \"Nisbat va kasr\", \"Nisbatga doir masalalar\" mavzulari (55–66-betlar).",
    "Evklid. \"Negizlar\" (Elementlar), V kitob — nisbatlar nazariyasi.",
    "\"Matematika to'qqiz bobda\" (Jiuzhang suanshu), III bob — miqdorlarni nisbatda taqsimlash masalalari.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education."
  ]
};
