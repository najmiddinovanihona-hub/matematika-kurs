// 11-dars: Nisbat va kasr
export default {
  n: 11,
  title: "Nisbat va kasr",
  book: "M6-1, 51–62",
  goals: [
    "Bu darsdan keyin siz ikki (va uch) miqdorni nisbat yordamida taqqoslab, uni $a : b$ ko'rinishida to'g'ri tartibda yoza olasiz.",
    "Bu darsdan keyin siz nisbatni qisqarmas ko'rinishga keltira olasiz va teng kuchli nisbatlarni topa olasiz (birliklar turlicha yoki hadlar kasr bo'lsa ham).",
    "Bu darsdan keyin siz nisbatni kasrga va kasrni nisbatga aylantira olasiz: \"$A : B = 3 : 8$\" bilan \"$A$ miqdor $B$ ning $\\frac{3}{8}$ qismi\" bir xil ma'noni bildirishini tushunasiz.",
    "Bu darsdan keyin siz \"qism : qism\" va \"qism : butun\" nisbatlarini ajrata olasiz va bo'laklar (chizma-model) usulida oddiy nisbat masalalarini yecha olasiz."
  ],
  theory: String.raw`
<h3>Nisbat — ikki miqdorni taqqoslash usuli</h3>
<p>Do'konlarda tez-tez shunday yozuvlarni ko'ramiz: "5 quti shokolad sotib olsangiz, yana 2 quti bepul!", "2 ta futbolka — 1 tasining narxida!", "3 ta shim oling — 1 ta kepka sovg'a!". Bu yozuvlarning barchasida ikki miqdor bir-biri bilan <b>taqqoslanmoqda</b>: to'langan qutilar va bepul qutilar, olingan futbolkalar va to'langan futbolkalar. Matematikada bunday taqqoslash <b>nisbat</b> deb ataladi.</p>
<p>Tasavvur qiling, sizda 3 ta olma va 7 ta apelsin bor. Ularni ikki xil taqqoslash mumkin. Birinchisi — <b>ayirish</b> bilan: "apelsin olmadan 4 ta ko'p". Ikkinchisi — <b>bo'lish</b> bilan: "har 3 ta olmaga 7 ta apelsin to'g'ri keladi". Ikkinchi usul nisbatdir. U miqdorlarning bir-biridan qancha ko'p ekanini emas, balki ularning <b>bir-biriga qanday munosabatda</b> ekanini ko'rsatadi.</p>
<div class="box def"><b>Ta'rif.</b> Ikki miqdorning <b>nisbati</b> — bu ularni bo'lish orqali taqqoslash. $a$ ning $b$ ga nisbati $a : b$ ko'rinishida yoziladi va "$a$ ning $b$ ga nisbati" yoki qisqacha "$a$ ga $b$" deb o'qiladi. $a$ va $b$ sonlari nisbatning <b>hadlari</b> deyiladi: $a$ — <b>oldingi had</b>, $b$ — <b>keyingi had</b>.</div>
<p>Olma va apelsin misolida:</p>
<ul>
<li>olmalar sonining apelsinlar soniga nisbati $3 : 7$;</li>
<li>apelsinlar sonining olmalar soniga nisbati $7 : 3$;</li>
<li>olmalar sonining umumiy mevalar soniga nisbati $3 : 10$ (chunki jami $3 + 7 = 10$ ta meva).</li>
</ul>
<figure class="fig"><svg viewBox="0 0 540 200" role="img" aria-label="3 ta olma va 7 ta apelsin, ularning nisbati 3 ga 7"><text x="20" y="40" fill="currentColor" font-size="16" font-weight="700">olma</text><circle cx="110" cy="35" r="16" fill="var(--red)"/><circle cx="150" cy="35" r="16" fill="var(--red)"/><circle cx="190" cy="35" r="16" fill="var(--red)"/><text x="20" y="100" fill="currentColor" font-size="16" font-weight="700">apelsin</text><circle cx="110" cy="95" r="16" fill="var(--blue2)"/><circle cx="150" cy="95" r="16" fill="var(--blue2)"/><circle cx="190" cy="95" r="16" fill="var(--blue2)"/><circle cx="230" cy="95" r="16" fill="var(--blue2)"/><circle cx="270" cy="95" r="16" fill="var(--blue2)"/><circle cx="310" cy="95" r="16" fill="var(--blue2)"/><circle cx="350" cy="95" r="16" fill="var(--blue2)"/><text x="420" y="45" fill="currentColor" font-size="18" font-weight="700">3</text><text x="420" y="105" fill="currentColor" font-size="18" font-weight="700">7</text><text x="270" y="160" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">olma : apelsin = 3 : 7</text><text x="270" y="188" text-anchor="middle" fill="currentColor" font-size="15">apelsin : olma = 7 : 3,  olma : jami = 3 : 10</text></svg><figcaption>Bir xil to'plamdan uch xil nisbat: tartib va "nima bilan taqqoslayapmiz" savoli muhim.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Nisbatda <b>tartib</b> muhim! "Olmaning apelsinga nisbati" $3 : 7$, "apelsinning olmaga nisbati" esa $7 : 3$. Gapda birinchi aytilgan miqdor — oldingi had, "ga" qo'shimchasi qo'shilgan miqdor — keyingi had. $3 : 7$ va $7 : 3$ — butunlay boshqa nisbatlar.</div>
<p>Nisbat ikkitadan ko'p miqdorni ham taqqoslay oladi. Laylada 6 ta ko'k, 4 ta qizil va 5 ta yashil tugma bo'lsa, ko'k, qizil va yashil tugmalar soni mos ravishda $6 : 4 : 5$ nisbatda bo'ladi. Yashil, qizil va jami tugmalar soni esa $5 : 4 : 15$ nisbatda. Uch miqdor nisbatini keyingi darslarda batafsil o'rganamiz.</p>

<h3>Teng kuchli nisbatlar va qisqarmas nisbat</h3>
<p>Kasrlarda bo'lgani kabi, nisbatning ikkala hadini <b>bir xil</b> (noldan farqli) songa ko'paytirsak yoki bo'lsak, nisbatning ma'nosi o'zgarmaydi. Masalan, "har 4 ta qizga 12 ta o'g'il bola" bilan "har 1 ta qizga 3 ta o'g'il bola" bir xil munosabatni bildiradi.</p>
<div class="box rule"><b>Qoida.</b> Nisbatning ikkala hadini bir xil noldan farqli songa ko'paytirish yoki bo'lish natijasida unga <b>teng kuchli</b> nisbat hosil bo'ladi: $$a : b = (a \cdot k) : (b \cdot k) = (a : k) : (b : k).$$ Hadlari 1 dan boshqa umumiy bo'luvchiga ega bo'lmagan nisbat <b>qisqarmas nisbat</b> deyiladi.</div>
<p>Nisbatni qisqarmas ko'rinishga keltirish uchun ikkala hadni ularning EKUBiga bo'lamiz — xuddi kasrni qisqartirgandek. Bir qadamda yoki bosqichma-bosqich qisqartirish mumkin: $4 : 12 = 2 : 6 = 1 : 3$. Bu yerda $4 : 12$, $2 : 6$ va $1 : 3$ — teng kuchli nisbatlar, $1 : 3$ esa ularning qisqarmas ko'rinishi.</p>
<div class="box ex"><b>1-misol.</b> $36 : 48$ nisbatni qisqarmas ko'rinishga keltiring.
<ol class="steps">
<li>Hadlarning EKUBini topamiz: $36 = 2^2 \cdot 3^2$, $48 = 2^4 \cdot 3$, EKUB$(36; 48) = 2^2 \cdot 3 = 12$.</li>
<li>Ikkala hadni 12 ga bo'lamiz: $36 : 12 = 3$, $48 : 12 = 4$.</li>
<li>Tekshiruv: 3 va 4 ning umumiy bo'luvchisi faqat 1.</li>
</ol>
<p><b>Javob:</b> $3 : 4$.</p></div>
<div class="box ex"><b>2-misol.</b> $18 : 27 : 45$ nisbatni qisqarmas ko'rinishga keltiring.
<ol class="steps">
<li>Uchala hadning EKUBi: 18, 27 va 45 ning hammasi 9 ga bo'linadi, 9 dan kattasiga esa yo'q.</li>
<li>Har bir hadni 9 ga bo'lamiz: $18 : 9 = 2$, $27 : 9 = 3$, $45 : 9 = 5$.</li>
</ol>
<p><b>Javob:</b> $2 : 3 : 5$.</p></div>
<p>Teng kuchli nisbatlarning noma'lum hadini topish ham oson: qaysi songa ko'paytirilganini aniqlaymiz. Masalan, $3 : 5 = 12 : x$ bo'lsa, $3$ dan $12$ ga o'tish uchun 4 ga ko'paytirildi, demak $x = 5 \cdot 4 = 20$.</p>

<h3>Birliklar har xil bo'lsa — avval bitta birlikka o'tkazing</h3>
<p>Nisbatda taqqoslanayotgan miqdorlar <b>bir xil birlikda</b> bo'lishi kerak. "50 cm ning 2 m ga nisbati $50 : 2$" deyish — katta xato, chunki 50 cm 2 m dan 25 marta emas, balki 4 marta qisqa. Avval birliklarni tenglashtiramiz: $2 \text{ m} = 200 \text{ cm}$, so'ng $50 : 200 = 1 : 4$.</p>
<div class="box ex"><b>3-misol.</b> 45 minutning 2 soatga nisbatini qisqarmas ko'rinishda yozing.
<ol class="steps">
<li>Birlikni tenglashtiramiz: 2 soat $= 120$ minut.</li>
<li>Nisbat: $45 : 120$.</li>
<li>EKUB$(45; 120) = 15$: $45 : 15 = 3$, $120 : 15 = 8$.</li>
</ol>
<p><b>Javob:</b> $3 : 8$.</p></div>
<div class="box ex"><b>4-misol.</b> 600 g ning 1,5 kg ga nisbatini toping.
<ol class="steps">
<li>$1{,}5 \text{ kg} = 1500 \text{ g}$.</li>
<li>$600 : 1500$; ikkala hadni 300 ga bo'lamiz: $2 : 5$.</li>
</ol>
<p><b>Javob:</b> $2 : 5$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Nisbat — birliksiz son munosabati. Birliklarni tenglashtirgach, ular "qisqarib ketadi": $50 \text{ cm} : 200 \text{ cm} = 1 : 4$ — bu yerda endi santimetr yo'q, faqat "1 ga 4".</div>

<h3>Hadlari kasr yoki o'nli kasr bo'lgan nisbat</h3>
<p>Ba'zan nisbat hadlari kasr bo'ladi: "retseptda $\frac{1}{2}$ piyola shakar va $\frac{1}{3}$ piyola sariyog'". Bunday nisbatni natural sonlar nisbatiga aylantirish uchun ikkala hadni maxrajlarning EKUKiga ko'paytiramiz. O'nli kasrlarda esa 10, 100, ... ga ko'paytiramiz.</p>
<div class="box ex"><b>5-misol.</b> $\frac{1}{2} : \frac{1}{3}$ nisbatni natural sonlar nisbatiga keltiring.
<ol class="steps">
<li>Maxrajlar 2 va 3, ularning EKUKi 6.</li>
<li>Ikkala hadni 6 ga ko'paytiramiz: $\frac{1}{2} \cdot 6 = 3$, $\frac{1}{3} \cdot 6 = 2$.</li>
</ol>
<p><b>Javob:</b> $3 : 2$. Ya'ni shakar sariyog'dan 1,5 marta ko'p.</p></div>
<div class="box ex"><b>6-misol.</b> $1{,}5 : 2{,}5$ nisbatni qisqarmas ko'rinishga keltiring.
<ol class="steps">
<li>Ikkala hadni 10 ga ko'paytiramiz: $15 : 25$.</li>
<li>5 ga bo'lamiz: $3 : 5$.</li>
</ol>
<p><b>Javob:</b> $3 : 5$.</p></div>

<h3>Nisbatlar jadvali va "1 bo'lak" usuli</h3>
<p>Tamara opa ziyofat uchun ichimlik tayyorladi: apelsin qiyomi va suvni $1 : 8$ nisbatda aralashtirdi. Bu "har 1 piyola qiyomga 8 piyola suv" degani. Qiyomni ko'paytirsak, suv ham shuncha marta ko'payadi. Buni <b>nisbatlar jadvali</b> ko'rsatadi:</p>
<table class="tbl">
<tr><th>Apelsin qiyomi (piyola)</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
<tr><th>Suv (piyola)</th><td>8</td><td>16</td><td>24</td><td>32</td><td>40</td><td>48</td></tr>
</table>
<p>Jadvaldagi har bir ustun $1 : 8$ ga teng kuchli nisbat: $2 : 16$, $3 : 24$, $4 : 32$ va hokazo. Ichimlikning ta'mi o'zgarmaydi, chunki nisbat saqlanadi.</p>
<p>Nisbat masalalarini <b>chizma-model</b> (bo'laklar) yordamida yechish ayniqsa qulay. $1 : 8$ nisbatda qiyom 1 bo'lak, suv 8 bo'lak deb chizamiz. Barcha bo'laklar bir xil kattalikda.</p>
<figure class="fig"><svg viewBox="0 0 540 180" role="img" aria-label="Qiyom 1 bo'lak, suv 8 bo'lak; 8 bo'lak 32 piyola, 1 bo'lak 4 piyola"><text x="20" y="50" fill="currentColor" font-size="15" font-weight="700">qiyom</text><rect x="90" y="28" width="48" height="36" fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><text x="114" y="52" text-anchor="middle" fill="currentColor" font-size="15">?</text><text x="20" y="112" fill="currentColor" font-size="15" font-weight="700">suv</text><rect x="90" y="90" width="384" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="138" y1="90" x2="138" y2="126"/><line x1="186" y1="90" x2="186" y2="126"/><line x1="234" y1="90" x2="234" y2="126"/><line x1="282" y1="90" x2="282" y2="126"/><line x1="330" y1="90" x2="330" y2="126"/><line x1="378" y1="90" x2="378" y2="126"/><line x1="426" y1="90" x2="426" y2="126"/></g><line x1="484" y1="90" x2="484" y2="126" stroke="currentColor" stroke-width="2"/><text x="500" y="114" fill="currentColor" font-size="16" font-weight="700">32</text><text x="270" y="160" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">8 bo'lak = 32, 1 bo'lak = 32 : 8 = 4</text></svg><figcaption>Chizma-model: bir xil bo'laklar nisbatni ko'rinarli qiladi.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> a) 32 piyola suvga necha piyola qiyom kerak? b) 6 piyola qiyomga qancha suv kerak?
<ol class="steps">
<li>a) Suv 8 bo'lak = 32 piyola, demak 1 bo'lak $= 32 : 8 = 4$ piyola. Qiyom 1 bo'lak = 4 piyola.</li>
<li>Nisbatlar bilan: $1 : 8 = 4 : 32$ (ikkala had 4 ga ko'paytirildi).</li>
<li>b) Qiyom 1 bo'lak = 6 piyola. Suv 8 bo'lak $= 8 \cdot 6 = 48$ piyola. Nisbatlar bilan: $1 : 8 = 6 : 48$.</li>
</ol>
<p><b>Javob:</b> a) 4 piyola; b) 48 piyola.</p></div>
<div class="box ex"><b>8-misol.</b> Musobaqada qatnashgan o'g'il bolalar sonining qizlar soniga nisbati $6 : 7$. Musobaqada 63 nafar qiz qatnashgan. Jami necha o'quvchi qatnashgan?
<ol class="steps">
<li>Chizma: o'g'il bolalar 6 bo'lak, qizlar 7 bo'lak, jami 13 bo'lak.</li>
<li>7 bo'lak = 63, 1 bo'lak $= 63 : 7 = 9$.</li>
<li>13 bo'lak $= 13 \cdot 9 = 117$.</li>
</ol>
<p><b>Javob:</b> 117 nafar o'quvchi.</p></div>
<div class="box ex"><b>9-misol.</b> 56 m arqon $3 : 1 : 4$ nisbatda uch bo'lakka bo'lindi. a) Eng katta bo'lak uzunligi qancha? b) Eng uzun va eng qisqa bo'laklar farqi qancha?
<ol class="steps">
<li>Jami bo'laklar: $3 + 1 + 4 = 8$. 8 bo'lak = 56 m, 1 bo'lak $= 56 : 8 = 7$ m.</li>
<li>a) Eng katta bo'lak — 4 bo'lak: $4 \cdot 7 = 28$ m.</li>
<li>b) Farq: $4 - 1 = 3$ bo'lak $= 3 \cdot 7 = 21$ m.</li>
</ol>
<p><b>Javob:</b> a) 28 m; b) 21 m.</p></div>

<h3>Nisbat va kasr — bir fikrning ikki xil yozuvi</h3>
<p>Endi darsimizning asosiy g'oyasiga keldik. A tasmaning uzunligi 3 m, B tasmaniki 8 m bo'lsin. B tasmani 8 ta teng bo'lakka bo'lsak, A tasma shunday bo'laklardan 3 tasiga teng bo'ladi. Shuning uchun quyidagi ikki gap aynan bir xil ma'noni bildiradi:</p>
<ul>
<li>A tasma uzunligining B tasma uzunligiga nisbati $3 : 8$;</li>
<li>A tasma uzunligi B tasma uzunligining $\frac{3}{8}$ qismiga teng.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 540 190" role="img" aria-label="A tasma 3 bo'lak, B tasma 8 bo'lak; A ning B ga nisbati 3 ga 8, A B ning uchdan sakkiz qismi"><text x="20" y="48" fill="currentColor" font-size="16" font-weight="700">A</text><rect x="50" y="28" width="165" height="32" fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="105" y1="28" x2="105" y2="60"/><line x1="160" y1="28" x2="160" y2="60"/></g><text x="20" y="108" fill="currentColor" font-size="16" font-weight="700">B</text><rect x="50" y="88" width="440" height="32" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="105" y1="88" x2="105" y2="120"/><line x1="160" y1="88" x2="160" y2="120"/><line x1="215" y1="88" x2="215" y2="120"/><line x1="270" y1="88" x2="270" y2="120"/><line x1="325" y1="88" x2="325" y2="120"/><line x1="380" y1="88" x2="380" y2="120"/><line x1="435" y1="88" x2="435" y2="120"/></g><line x1="215" y1="20" x2="215" y2="128" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 4"/><text x="270" y="155" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">A : B = 3 : 8   ⇔   A = 3/8 · B</text><text x="270" y="180" text-anchor="middle" fill="currentColor" font-size="15">B : A = 8 : 3   ⇔   B = 8/3 · A</text></svg><figcaption>Bir xil bo'laklar: A — 3 ta, B — 8 ta. Nisbat ham, kasr ham shuni aytadi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Agar $A : B = a : b$ bo'lsa, u holda $A$ miqdor $B$ ning $\frac{a}{b}$ qismiga teng, $B$ miqdor esa $A$ ning $\frac{b}{a}$ qismiga teng. Va aksincha: "$A$ miqdor $B$ ning $\frac{a}{b}$ qismi" degan gapni $A : B = a : b$ deb yozish mumkin.</div>
<p>Nisbatni kasr ko'rinishida ham yozish mumkin: $a : b = \frac{a}{b}$. Shuning uchun nisbatni qisqartirish — kasrni qisqartirish bilan bir xil ish. $\frac{a}{b}$ soni <b>nisbatning qiymati</b> deyiladi: u oldingi had keyingi haddan necha marta katta (yoki uning qanday qismi) ekanini ko'rsatadi.</p>
<p>Hadlarning o'rnini almashtirsak, teskari nisbat hosil bo'ladi va kasr ham "ag'dariladi". Jamilaning stikerlari soni Sitoranikining $\frac{1}{2}$ qismi bo'lsa, Jamila : Sitora $= 1 : 2$, Sitora : Jamila $= 2 : 1$, ya'ni Sitoraning stikerlari Jamilanikidan ikki baravar ko'p ($\frac{2}{1} = 2$).</p>
<div class="box ex"><b>10-misol.</b> Do'konda A paket kir yuvish kukuni 2 kg, B paket 5 kg, C paket 10 kg. a) B paket massasi C paketning qanday qismi? b) C paket A paketdan necha marta og'ir? c) B va A massalarini nisbat va kasr ko'rinishida solishtiring.
<ol class="steps">
<li>a) $\frac{5}{10} = \frac{1}{2}$ — B paket C paketning yarmi. Nisbat ko'rinishida B : C $= 1 : 2$.</li>
<li>b) $\frac{10}{2} = 5$ — C paket A dan 5 marta og'ir. C : A $= 5 : 1$.</li>
<li>c) B : A $= 5 : 2$; B paket massasi A paket massasining $\frac{5}{2}$ qismi (ya'ni 2,5 baravari).</li>
</ol>
<p><b>Javob:</b> a) $\frac{1}{2}$; b) 5 marta; c) $5 : 2$ yoki $\frac{5}{2}$.</p></div>
<div class="box ex"><b>11-misol.</b> Do'konda olma va noklar ikkitadan qilib paketlangan. Saida opa 4 paket olma va 6 paket nok sotib oldi. Olmalar sonining noklar soniga nisbatini qisqarmas ko'rinishda yozing. Olmalar noklarning qanday qismini tashkil qiladi?
<ol class="steps">
<li>Olmalar: $4 \cdot 2 = 8$ ta, noklar: $6 \cdot 2 = 12$ ta.</li>
<li>$8 : 12 = 2 : 3$ (4 ga qisqartirdik).</li>
<li>Kasr ko'rinishida: $\frac{8}{12} = \frac{2}{3}$.</li>
</ol>
<p><b>Javob:</b> $2 : 3$; noklarning $\frac{2}{3}$ qismi.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Paketlar sonining nisbati ham $4 : 6 = 2 : 3$ chiqdi — chunki har bir paketda bir xil (2 tadan) meva bor. Agar paketlardagi mevalar soni har xil bo'lganida, paketlar nisbati va mevalar nisbati farq qilardi. Doim aynan <b>nimani</b> taqqoslayotganingizni tekshiring.</div>

<h3>Qism : qism va qism : butun</h3>
<p>Nisbatlar ikki turga bo'linadi. <b>Qism : qism</b> nisbati bir guruhning ikki qismini taqqoslaydi (olmalar : noklar). <b>Qism : butun</b> nisbati bitta qismni butun bilan taqqoslaydi (olmalar : barcha mevalar). Ikkinchisi to'g'ridan-to'g'ri <b>kasrga</b> aylanadi: bu qism butunning qanday ulushi ekanini ko'rsatadi.</p>
<div class="box rule"><b>Qoida.</b> Agar $A : B = a : b$ bo'lsa, jami $a + b$ bo'lak bo'ladi va $$A = \frac{a}{a+b} \text{ (jamining qismi)}, \qquad B = \frac{b}{a+b} \text{ (jamining qismi)}.$$</div>
<figure class="fig"><svg viewBox="0 0 540 170" role="img" aria-label="Madina 3 bo'lak, Sora 5 bo'lak, jami 8 bo'lak"><text x="40" y="34" fill="currentColor" font-size="15" font-weight="700">Madina</text><text x="290" y="34" fill="currentColor" font-size="15" font-weight="700">Sora</text><rect x="30" y="44" width="180" height="40" fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><rect x="210" y="44" width="300" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="90" y1="44" x2="90" y2="84"/><line x1="150" y1="44" x2="150" y2="84"/><line x1="270" y1="44" x2="270" y2="84"/><line x1="330" y1="44" x2="330" y2="84"/><line x1="390" y1="44" x2="390" y2="84"/><line x1="450" y1="44" x2="450" y2="84"/></g><line x1="30" y1="100" x2="510" y2="100" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="94" x2="30" y2="106" stroke="currentColor" stroke-width="1.5"/><line x1="510" y1="94" x2="510" y2="106" stroke="currentColor" stroke-width="1.5"/><text x="270" y="126" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">jami: 3 + 5 = 8 bo'lak</text><text x="270" y="156" text-anchor="middle" fill="currentColor" font-size="15">Madina : Sora = 3 : 5,  Sora = 5/8 jamining,  Madina = 3/8 jamining</text></svg><figcaption>Qism : qism nisbati $3 : 5$, qism : butun nisbatlari $3 : 8$ va $5 : 8$.</figcaption></figure>
<div class="box ex"><b>12-misol.</b> Madinaning puli Soradagi pulning $\frac{3}{5}$ qismini tashkil qiladi. a) Soradagi pulning Madinadagi pulga nisbati qanday? b) Soraning puli ikkalasidagi jami pulning qanday qismi?
<ol class="steps">
<li>"Madina = Sora ning $\frac{3}{5}$ qismi" → Madina : Sora $= 3 : 5$. Madina 3 bo'lak, Sora 5 bo'lak.</li>
<li>a) Hadlar o'rnini almashtiramiz: Sora : Madina $= 5 : 3$.</li>
<li>b) Jami $3 + 5 = 8$ bo'lak, Sora 5 bo'lak: $\frac{5}{8}$ qismi.</li>
</ol>
<p><b>Javob:</b> a) $5 : 3$; b) $\frac{5}{8}$.</p></div>
<div class="box ex"><b>13-misol.</b> Lola opada 5 ta apelsin, 8 ta banan va 15 ta olma bor. a) Apelsinlar olmalarning qanday qismi? b) Bananlar sonining jami mevalar soniga nisbatini kasr ko'rinishida yozing.
<ol class="steps">
<li>a) $\frac{5}{15} = \frac{1}{3}$. Nisbat: apelsin : olma $= 1 : 3$, ya'ni olma apelsindan 3 baravar ko'p.</li>
<li>b) Jami mevalar: $5 + 8 + 15 = 28$. Banan : jami $= 8 : 28 = 2 : 7$, kasr ko'rinishida $\frac{2}{7}$.</li>
</ol>
<p><b>Javob:</b> a) $\frac{1}{3}$; b) $\frac{2}{7}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $A : B = 2 : 3$ bo'lsa, "$A$ jamining $\frac{2}{3}$ qismi" deyish. Yo'q! $\frac{2}{3}$ — bu $A$ ning $B$ ga nisbatan ulushi. Jamiga nisbatan esa $A = \frac{2}{2+3} = \frac{2}{5}$. Chizma-model chizsangiz, bu xato hech qachon bo'lmaydi.</div>
<p>Ba'zan nisbat "har ... ga ... to'g'ri keladi" ko'rinishida beriladi: "konsert zalida har 2 nafar o'g'il bolaga 3 nafar qiz to'g'ri keldi". Demak o'g'il bolalar : qizlar $= 2 : 3$, qizlar esa jami tomoshabinlarning $\frac{3}{5}$ qismi.</p>

<h3>Kasrli munosabatdan nisbatga va aksincha</h3>
<p>Quyidagi jadval kasr va nisbat yozuvlari orasidagi "tarjima"ni ko'rsatadi. Har bir qatorda chap va o'ng ustun aynan bir narsani aytadi.</p>
<table class="tbl">
<tr><th>Kasr orqali</th><th>Nisbat orqali</th></tr>
<tr><td>A — B ning $\frac{1}{4}$ qismi</td><td>A : B $= 1 : 4$</td></tr>
<tr><td>B — A ning $\frac{4}{1}$ qismi (4 baravari)</td><td>B : A $= 4 : 1$</td></tr>
<tr><td>A — B ning $\frac{4}{5}$ qismi</td><td>A : B $= 4 : 5$, B : A $= 5 : 4$</td></tr>
<tr><td>A — B ning $\frac{7}{2}$ qismi</td><td>A : B $= 7 : 2$</td></tr>
<tr><td>A — jamining $\frac{4}{9}$ qismi (A : B $= 4 : 5$)</td><td>A : (A + B) $= 4 : 9$</td></tr>
</table>
<div class="box ex"><b>14-misol.</b> X ko'zadagi suv hajmi Y ko'zadagi suv hajmining $\frac{11}{12}$ qismini tashkil qiladi. a) Y ning X ga nisbati qanday? b) X ko'zadagi suv ikkala ko'zadagi jami suvning qanday qismi? c) Jami suvning X ga nisbati qanday?
<ol class="steps">
<li>X : Y $= 11 : 12$, demak X — 11 bo'lak, Y — 12 bo'lak, jami 23 bo'lak.</li>
<li>a) Y : X $= 12 : 11$.</li>
<li>b) X jamining $\frac{11}{23}$ qismi.</li>
<li>c) Jami : X $= 23 : 11$.</li>
</ol>
<p><b>Javob:</b> a) $12 : 11$; b) $\frac{11}{23}$; c) $23 : 11$.</p></div>
<div class="box ex"><b>15-misol.</b> Jahongir va Alisherning jamg'armalari nisbati $8 : 9$. Alisherning jamg'armasi ikkalasidagi jami jamg'armaning qanday qismi?
<ol class="steps">
<li>Jahongir — 8 bo'lak, Alisher — 9 bo'lak, jami 17 bo'lak.</li>
<li>Alisher jamining $\frac{9}{17}$ qismi.</li>
</ol>
<p><b>Javob:</b> $\frac{9}{17}$.</p></div>

<h3>Nisbat hayotda va tarixda</h3>
<div class="box fact"><b>Tarixdan.</b> Nisbatlar haqidagi ta'limot qadimgi yunon matematikasida juda rivojlangan. Evklidning mashhur "Negizlar" asarining V kitobi butunlay nisbatlar nazariyasiga bag'ishlangan; bu nazariya Evdoksga nisbat beriladi. Lotin tilidagi <i>ratio</i> ("hisob", "munosabat") so'zidan ko'plab tillarda nisbatning nomi kelib chiqqan. Nisbatni ikki nuqta ":" belgisi bilan yozish esa ancha keyin — XVII asrda paydo bo'lgan; nemis olimi G. Leybnits ":" belgisini bo'lish uchun ham qo'llagan, shuning uchun bugun biz $a : b$ ni ham nisbat, ham bo'lish deb o'qiymiz.</div>
<div class="box fact"><b>Hayotda.</b> Nisbatlar har qadamda: televizor va telefon ekranlari $16 : 9$ nisbatda bo'ladi; xaritada $1 : 100\,000$ masshtab "xaritadagi 1 cm — joydagi 100 000 cm (1 km)" degani; beton qorishmasi uchun sement, qum va shag'al taxminan $1 : 2 : 3$ nisbatda olinadi; ovqat retseptlari ham nisbat: 2 ta keks uchun 3 piyola un bo'lsa, 10 ta keks uchun 15 piyola kerak.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> A kvadrat tomonining B kvadrat tomoniga nisbati $1 : 3$ bo'lsa, ularning yuzlari nisbati ham $1 : 3$ bo'ladimi? Yo'q! A ning yuzi $1 \cdot 1 = 1$, B niki $3 \cdot 3 = 9$ kvadrat birlik, ya'ni yuzlar nisbati $1 : 9$. B kvadratga A dan 9 tasi sig'adi. Nisbatlar bilan ishlaganda har doim nimani taqqoslayotganingizni aniq bilib oling.</div>

<h3>Ko'p uchraydigan xatolar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ikkala hadga bir xil son <b>qo'shish</b>. $2 : 3$ va $3 : 4$ teng kuchli emas ($\frac{2}{3} \ne \frac{3}{4}$). Teng kuchli nisbat faqat <b>ko'paytirish</b> yoki <b>bo'lish</b> bilan hosil bo'ladi: $2 : 3 = 4 : 6 = 6 : 9$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat bitta hadni qisqartirish: $12 : 18 = 2 : 18$ deb yozish. Ikkala had ham <b>bir xil</b> songa bo'linishi shart: $12 : 18 = 2 : 3$ (6 ga bo'lindi).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ko'paytuvchini qayta hisoblamasdan noma'lum hadni topish: $3 : 5 = 12 : x$ da "$12 - 3 = 9$, demak $x = 5 + 9 = 14$" deb ayirish/qo'shish ishlatish. To'g'risi — necha marta: $12 : 3 = 4$, $x = 5 \cdot 4 = 20$.</div>

<h3>Xulosa</h3>
<ul>
<li>Nisbat — ikki miqdorni bo'lish orqali taqqoslash: $a : b$; tartib muhim ($3 : 7 \ne 7 : 3$).</li>
<li>Ikkala hadni bir xil noldan farqli songa ko'paytirsak yoki bo'lsak — teng kuchli nisbat hosil bo'ladi.</li>
<li>Qisqarmas nisbat: hadlarni EKUBga bo'lamiz ($36 : 48 = 3 : 4$).</li>
<li>Birliklar bir xil bo'lishi shart: $50 \text{ cm} : 2 \text{ m} = 50 : 200 = 1 : 4$. Kasr hadlarni EKUKga ko'paytirib natural sonlarga keltiramiz.</li>
<li>$A : B = a : b$ ⇔ $A$ — $B$ ning $\frac{a}{b}$ qismi ⇔ $B$ — $A$ ning $\frac{b}{a}$ qismi.</li>
<li>Qism : butun: $A$ jamining $\frac{a}{a+b}$ qismi.</li>
<li>Masalalarda chizma-model chizing: "1 bo'lak" ni toping, keyin kerakli bo'laklar soniga ko'paytiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Sizda 3 ta olma va 7 ta apelsin bor. a) Olmalar sonining apelsinlar soniga nisbati; b) apelsinlarning olmalarga nisbati; c) olmalarning jami mevalarga nisbati qanday?`,
      steps: String.raw`<ol class="steps"><li>a) Birinchi aytilgan — olma (3), "ga" — apelsin (7): $3 : 7$.</li><li>b) Tartib almashdi: $7 : 3$.</li><li>c) Jami mevalar $3 + 7 = 10$: $3 : 10$.</li></ol>`,
      a: String.raw`a) 3 : 7; b) 7 : 3; c) 3 : 10`
    },
    {
      q: String.raw`Nisbatlarni qisqarmas ko'rinishga keltiring: a) $4 : 12$; b) $36 : 48$; c) $18 : 27 : 45$.`,
      steps: String.raw`<ol class="steps"><li>a) EKUB$(4; 12) = 4$: $1 : 3$.</li><li>b) EKUB$(36; 48) = 12$: $3 : 4$.</li><li>c) Uchala hadning EKUBi 9: $2 : 3 : 5$.</li></ol>`,
      a: String.raw`a) 1 : 3; b) 3 : 4; c) 2 : 3 : 5`
    },
    {
      q: String.raw`80 cm ning 2 m ga nisbatini qisqarmas ko'rinishda yozing.`,
      steps: String.raw`<ol class="steps"><li>Birliklarni tenglashtiramiz: 2 m $= 200$ cm.</li><li>$80 : 200$; EKUB $= 40$: $2 : 5$.</li></ol>`,
      a: String.raw`2 : 5`
    },
    {
      q: String.raw`Tamara opa apelsin qiyomi va suvni $1 : 8$ nisbatda aralashtiradi. a) 32 piyola suvga necha piyola qiyom kerak? b) 6 piyola qiyomga necha piyola suv kerak?`,
      steps: String.raw`<ol class="steps"><li>a) Suv 8 bo'lak = 32, 1 bo'lak $= 32 : 8 = 4$ — qiyom 4 piyola.</li><li>b) Qiyom 1 bo'lak = 6, suv 8 bo'lak $= 8 \cdot 6 = 48$ piyola.</li></ol><p>Tekshiruv: $4 : 32 = 1 : 8$ ✓, $6 : 48 = 1 : 8$ ✓.</p>`,
      a: String.raw`a) 4 piyola; b) 48 piyola`
    },
    {
      q: String.raw`A tasmaning uzunligi 3 m, B tasmaniki 8 m. A ning B ga nisbatini yozing. A tasma B tasmaning qanday qismi? B tasma A tasmaning qanday qismi?`,
      steps: String.raw`<ol class="steps"><li>A : B $= 3 : 8$.</li><li>A — B ning $\frac{3}{8}$ qismi.</li><li>B : A $= 8 : 3$, B — A ning $\frac{8}{3}$ qismi.</li></ol>`,
      a: String.raw`3 : 8; $\frac{3}{8}$; $\frac{8}{3}$`
    },
    {
      q: String.raw`Lola opada 5 ta apelsin, 8 ta banan va 15 ta olma bor. a) Apelsinlar soni olmalar sonining qanday qismi? b) Bananlar sonining jami mevalar soniga nisbatini qisqarmas kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{5}{15} = \frac{1}{3}$.</li><li>b) Jami: $5 + 8 + 15 = 28$; $\frac{8}{28} = \frac{2}{7}$.</li></ol>`,
      a: String.raw`a) $\frac{1}{3}$; b) $\frac{2}{7}$`
    },
    {
      q: String.raw`Kir yuvish kukuni: A paket 2 kg, B paket 5 kg, C paket 10 kg. a) B paket C paketning qanday qismi? b) C paket A dan necha marta og'ir? c) B : A nisbati? d) A paket massasining uchala paket jami massasiga nisbati?`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{5}{10} = \frac{1}{2}$.</li><li>b) $10 : 2 = 5$ marta.</li><li>c) $5 : 2$.</li><li>d) Jami $2 + 5 + 10 = 17$ kg: $2 : 17$.</li></ol>`,
      a: String.raw`a) $\frac{1}{2}$; b) 5 marta; c) 5 : 2; d) 2 : 17`
    },
    {
      q: String.raw`Olma va noklar ikkitadan paketlangan. Saida opa 4 paket olma va 6 paket nok oldi. Olmalar sonining noklar soniga nisbatini qisqarmas ko'rinishda yozing. Olmalar noklarning qanday qismi?`,
      steps: String.raw`<ol class="steps"><li>Olmalar $4 \cdot 2 = 8$, noklar $6 \cdot 2 = 12$.</li><li>$8 : 12 = 2 : 3$.</li><li>$\frac{8}{12} = \frac{2}{3}$.</li></ol>`,
      a: String.raw`2 : 3; $\frac{2}{3}$`
    },
    {
      q: String.raw`Madinaning puli Soradagi pulning $\frac{3}{5}$ qismi. a) Soradagi pulning Madinadagi pulga nisbati? b) Soraning puli jami pulning qanday qismi? c) Madinaning puli jami pulning qanday qismi?`,
      steps: String.raw`<ol class="steps"><li>Madina : Sora $= 3 : 5$; chizmada 3 va 5 bo'lak.</li><li>a) Sora : Madina $= 5 : 3$.</li><li>b) Jami 8 bo'lak, Sora — $\frac{5}{8}$.</li><li>c) Madina — $\frac{3}{8}$.</li></ol>`,
      a: String.raw`a) 5 : 3; b) $\frac{5}{8}$; c) $\frac{3}{8}$`
    },
    {
      q: String.raw`Musobaqada o'g'il bolalar sonining qizlar soniga nisbati $6 : 7$. Musobaqada 63 nafar qiz qatnashgan. Jami necha o'quvchi qatnashgan?`,
      steps: String.raw`<ol class="steps"><li>Qizlar 7 bo'lak = 63, 1 bo'lak $= 9$.</li><li>Jami $6 + 7 = 13$ bo'lak $= 13 \cdot 9 = 117$.</li></ol><p>Tekshiruv: o'g'il bolalar $6 \cdot 9 = 54$, $54 : 63 = 6 : 7$ ✓.</p>`,
      a: String.raw`117 nafar`
    },
    {
      q: String.raw`★ 56 m arqon $3 : 1 : 4$ nisbatda uch bo'lakka bo'lindi. a) Eng katta bo'lak uzunligini toping. b) Eng uzun va eng qisqa bo'laklar farqi qancha?`,
      steps: String.raw`<ol class="steps"><li>Jami $3 + 1 + 4 = 8$ bo'lak; 1 bo'lak $= 56 : 8 = 7$ m.</li><li>a) $4 \cdot 7 = 28$ m.</li><li>b) $(4 - 1) \cdot 7 = 21$ m.</li></ol><p>Tekshiruv: $21 + 7 + 28 = 56$ ✓.</p>`,
      a: String.raw`a) 28 m; b) 21 m`
    }
  ],
  homework: [
    { q: String.raw`Savatda 12 ta olma va 18 ta nok bor. Olmalar sonining noklar soniga nisbatini qisqarmas ko'rinishda a:b deb yozing (masalan 3:4).`, a: ["2:3"] },
    { q: String.raw`Oldingi masaladagi noklar sonining olmalar soniga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["3:2"] },
    { q: String.raw`Oldingi masaladagi olmalar sonining jami mevalar soniga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["2:5"], hint: String.raw`Avval jami mevalar sonini toping.` },
    { q: String.raw`$15 : 25$ nisbatni qisqarmas ko'rinishda a:b deb yozing.`, a: ["3:5"] },
    { q: String.raw`$24 : 36$ nisbatni qisqarmas ko'rinishda a:b deb yozing.`, a: ["2:3"] },
    { q: String.raw`$42 : 14$ nisbatni qisqarmas ko'rinishda a:b deb yozing.`, a: ["3:1"] },
    { q: String.raw`$18 : 27 : 45$ nisbatni qisqarmas ko'rinishda a:b:c deb yozing (masalan 2:3:4).`, a: ["2:3:5"], hint: String.raw`Uchala hadning EKUBini toping.` },
    { q: String.raw`$3 : 5 = 12 : x$. $x$ ni toping.`, a: ["20"] },
    { q: String.raw`$7 : 4 = x : 36$. $x$ ni toping.`, a: ["63"], hint: String.raw`4 dan 36 ga o'tish uchun nechaga ko'paytirildi?` },
    { q: String.raw`50 cm ning 2 m ga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["1:4"], hint: String.raw`Avval metrni santimetrga o'tkazing.` },
    { q: String.raw`45 minutning 2 soatga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["3:8"] },
    { q: String.raw`600 g ning 1,5 kg ga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["2:5"] },
    { q: String.raw`$\frac{1}{2} : \frac{1}{3}$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida a:b deb yozing.`, a: ["3:2"], hint: String.raw`Ikkala hadni maxrajlarning EKUKiga ko'paytiring.` },
    { q: String.raw`$1{,}5 : 2{,}5$ nisbatni natural sonlarning qisqarmas nisbati ko'rinishida a:b deb yozing.`, a: ["3:5"] },
    { q: String.raw`$A : B = 3 : 8$. $A$ miqdor $B$ ning qanday qismi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/8"] },
    { q: String.raw`$A : B = 5 : 2$. $B$ miqdor $A$ ning qanday qismi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/5"] },
    { q: String.raw`$A : B = 4 : 5$. $A$ miqdor jami ($A + B$) ning qanday qismi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["4/9"] },
    { q: String.raw`$A$ miqdor $B$ ning $\frac{7}{8}$ qismiga teng. $A : B$ nisbatini a:b deb yozing.`, a: ["7:8"] },
    { q: String.raw`$A$ miqdor $B$ ning $\frac{7}{8}$ qismiga teng. $A$ ning jami ($A + B$) ga nisbatini a:b deb yozing.`, a: ["7:15"] },
    { q: String.raw`$18 : 24$ nisbatni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/4"] },
    { q: String.raw`Madinaning puli Soradagi pulning $\frac{3}{5}$ qismi. Soradagi pulning Madinadagi pulga nisbatini a:b deb yozing.`, a: ["5:3"] },
    { q: String.raw`X ko'zadagi suv Y ko'zadagi suvning $\frac{11}{12}$ qismi. Ikkala ko'zadagi jami suvning X ko'zadagi suvga nisbatini a:b deb yozing.`, a: ["23:11"] },
    { q: String.raw`C paket 10 kg, A paket 2 kg. C paket A paketdan necha marta og'ir?`, a: ["5"] },
    { q: String.raw`Sinfda 35 o'quvchi bor, ulardan 14 nafari qiz. O'g'il bolalar sonining qizlar soniga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["3:2"] },
    { q: String.raw`Konsertda har 2 nafar o'g'il bolaga 3 nafar qiz to'g'ri keldi. Qizlar jami tomoshabinlarning qanday qismini tashkil qildi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/5"] },
    { q: String.raw`Jahongir va Alisherning jamg'armalari nisbati $8 : 9$. Jahongirning jamg'armasi ikkalasining jami jamg'armasining qanday qismi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["8/17"] },
    { q: String.raw`Ichimlik uchun apelsin qiyomi va suv $1 : 8$ nisbatda aralashtiriladi. 40 piyola suvga necha piyola qiyom kerak?`, a: ["5"] },
    { q: String.raw`Xuddi shu $1 : 8$ nisbatda 7 piyola qiyomga necha piyola suv kerak?`, a: ["56"] },
    { q: String.raw`Do'kon aksiyasida to'langan qutilar sonining bepul qutilar soniga nisbati $5 : 2$. Madina 10 quti uchun pul to'ladi. U jami nechta quti shokolad oladi?`, a: ["14"], hint: String.raw`Avval bepul qutilar sonini toping.` },
    { q: String.raw`Musobaqada o'g'il bolalar sonining qizlar soniga nisbati $5 : 7$. Musobaqada 42 nafar qiz qatnashdi. Jami necha o'quvchi qatnashgan?`, a: ["72"] },
    { q: String.raw`72 m arqon $2 : 3 : 4$ nisbatda uch bo'lakka bo'lindi. Eng katta bo'lak necha metr?`, a: ["32"] },
    { q: String.raw`Oldingi masalada eng uzun va eng qisqa bo'laklar farqi necha metr?`, a: ["16"] },
    { q: String.raw`Farruxdagi sharlar soni Ravshandagi sharlar sonining $\frac{3}{7}$ qismi. Farruxda 21 ta shar bor. Ravshanda nechta shar bor?`, a: ["49"], hint: String.raw`Farrux 3 bo'lak, Ravshan 7 bo'lak.` },
    { q: String.raw`Retsept bo'yicha 2 dona keks uchun 3 piyola un kerak. 10 dona keks uchun necha piyola un kerak?`, a: ["15"] },
    { q: String.raw`Retsept bo'yicha 2 dona keks uchun $\frac{2}{3}$ piyola sariyog' kerak. 1 dona keks uchun necha piyola sariyog' kerak? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/3"] },
    { q: String.raw`A kvadratning tomoni 2 cm, B kvadratniki 6 cm. A kvadrat yuzining B kvadrat yuziga nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["1:9"], hint: String.raw`Avval har bir kvadratning yuzini toping.` },
    { q: String.raw`★ $A : B = 2 : 3$ va $B : C = 4 : 5$. $A : C$ nisbatini qisqarmas ko'rinishda a:b deb yozing.`, a: ["8:15"], hint: String.raw`$B$ ning ikkala nisbatdagi hadini bir xil songa keltiring.` },
    { q: String.raw`★ Ikki sonning nisbati $3 : 5$, ularning ayirmasi 18 ga teng. Kattasini toping.`, a: ["45"], hint: String.raw`Ayirma necha bo'lakka to'g'ri keladi?` },
    { q: String.raw`★ Sinfda o'g'il bolalar sonining qizlar soniga nisbati $4 : 5$ edi. Sinfga yana 3 ta o'g'il bola kelgach, o'g'il bolalar va qizlar soni tenglashdi. Sinfda dastlab necha o'quvchi bo'lgan?`, a: ["27"] },
    { q: String.raw`★ Uch sonning nisbati $2 : 3 : 7$, ularning yig'indisi 96 ga teng. Eng kattasini toping.`, a: ["56"] }
  ],
  test: [
    {
      q: String.raw`Qutida 6 ta qalam va 9 ta ruchka bor. Qalamlar sonining ruchkalar soniga qisqarmas nisbati qanday?`,
      o: [String.raw`$3 : 2$`, String.raw`$2 : 3$`, String.raw`$6 : 15$`, String.raw`$1 : 3$`],
      c: 1,
      e: String.raw`$6 : 9$, ikkala hadni 3 ga bo'lamiz: $2 : 3$. $3 : 2$ — tartib teskari.`
    },
    {
      q: String.raw`$20 : 35$ nisbatning qisqarmas ko'rinishi qaysi?`,
      o: [String.raw`$4 : 7$`, String.raw`$7 : 4$`, String.raw`$2 : 7$`, String.raw`$5 : 7$`],
      c: 0,
      e: String.raw`EKUB$(20; 35) = 5$: $20 : 5 = 4$, $35 : 5 = 7$.`
    },
    {
      q: String.raw`$A : B = 2 : 9$. $A$ miqdor $B$ ning qanday qismi?`,
      o: [String.raw`$\frac{9}{2}$`, String.raw`$\frac{2}{11}$`, String.raw`$\frac{2}{9}$`, String.raw`$\frac{7}{9}$`],
      c: 2,
      e: String.raw`$A : B = a : b$ bo'lsa, $A$ — $B$ ning $\frac{a}{b}$ qismi: $\frac{2}{9}$. $\frac{2}{11}$ — $A$ ning jamiga nisbati.`
    },
    {
      q: String.raw`40 cm ning 1 m ga nisbati qanday?`,
      o: [String.raw`$40 : 1$`, String.raw`$4 : 1$`, String.raw`$1 : 40$`, String.raw`$2 : 5$`],
      c: 3,
      e: String.raw`1 m $= 100$ cm: $40 : 100 = 2 : 5$. Birliklarni tenglashtirmasdan $40 : 1$ yozish — xato.`
    },
    {
      q: String.raw`$A$ miqdor $B$ ning $\frac{5}{6}$ qismiga teng. $A$ ning jami ($A + B$) ga nisbati qanday?`,
      o: [String.raw`$5 : 6$`, String.raw`$6 : 5$`, String.raw`$5 : 11$`, String.raw`$11 : 5$`],
      c: 2,
      e: String.raw`$A$ — 5 bo'lak, $B$ — 6 bo'lak, jami 11 bo'lak: $5 : 11$.`
    },
    {
      q: String.raw`$3 : 4 = 15 : x$ bo'lsa, $x$ nechaga teng?`,
      o: [String.raw`16`, String.raw`20`, String.raw`12`, String.raw`60`],
      c: 1,
      e: String.raw`$15 = 3 \cdot 5$, demak $x = 4 \cdot 5 = 20$. 16 — ayirma bo'yicha xato hisob ($15 - 3 = 12$, $4 + 12 = 16$).`
    },
    {
      q: String.raw`Sinfda qizlar sonining o'g'il bolalar soniga nisbati $4 : 3$. Qizlar sinfning qanday qismini tashkil qiladi?`,
      o: [String.raw`$\frac{4}{3}$`, String.raw`$\frac{4}{7}$`, String.raw`$\frac{3}{7}$`, String.raw`$\frac{1}{7}$`],
      c: 1,
      e: String.raw`Qizlar 4 bo'lak, o'g'il bolalar 3 bo'lak, jami 7 bo'lak: $\frac{4}{7}$. $\frac{4}{3}$ — qizlarning o'g'il bolalarga nisbati, jamiga emas.`
    },
    {
      q: String.raw`Ichimlik uchun qiyom va suv $2 : 7$ nisbatda aralashtiriladi. 35 piyola suvga necha piyola qiyom kerak?`,
      o: [String.raw`5`, String.raw`14`, String.raw`45`, String.raw`10`],
      c: 3,
      e: String.raw`Suv 7 bo'lak = 35, 1 bo'lak = 5, qiyom 2 bo'lak = 10 piyola. 5 — faqat bitta bo'lak.`
    },
    {
      q: String.raw`Musobaqada o'g'il bolalar sonining qizlar soniga nisbati $5 : 8$. Qizlar 40 nafar. Jami necha o'quvchi qatnashgan?`,
      o: [String.raw`25`, String.raw`104`, String.raw`65`, String.raw`53`],
      c: 2,
      e: String.raw`8 bo'lak = 40, 1 bo'lak = 5, jami 13 bo'lak $= 65$. 25 — faqat o'g'il bolalar soni.`
    },
    {
      q: String.raw`$A : B = 3 : 4$ va $B : C = 2 : 5$. $A : C$ nisbati qanday?`,
      o: [String.raw`$3 : 5$`, String.raw`$6 : 5$`, String.raw`$2 : 5$`, String.raw`$3 : 10$`],
      c: 3,
      e: String.raw`$B : C = 2 : 5 = 4 : 10$. Endi $A : B : C = 3 : 4 : 10$, demak $A : C = 3 : 10$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Nisbatlar\" bo'limi: \"Nisbat tushunchasi\" va \"Nisbat va kasr\" mavzulari (51–62-betlar).",
    "Evklid. \"Negizlar\" (Elementlar), V kitob — nisbatlar nazariyasi.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education.",
    "Florian Cajori. \"A History of Mathematical Notations\". Open Court, 1928–1929 — nisbat belgisi \":\" tarixi."
  ]
};
