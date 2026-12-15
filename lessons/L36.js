// 36-dars: Aylana uzunligi; yarim va chorak doira perimetri
export default {
  n: 36,
  title: "Aylana uzunligi; yarim va chorak doira perimetri",
  book: "M6-1, 134–140",
  goals: [
    "Bu darsdan keyin siz aylana uzunligi nima ekanini va uni ip yoki g'ildirakni dumalatib qanday o'lchash mumkinligini tushuntira olasiz.",
    "Bu darsdan keyin siz $\\pi$ soni — aylana uzunligining diametrga nisbati ekanini bilasiz va uning taqribiy qiymatlari $3{,}14$ hamda $\\frac{22}{7}$ dan to'g'ri foydalana olasiz.",
    "Bu darsdan keyin siz $C = \\pi d$ va $C = 2\\pi r$ formulalari bilan aylana uzunligini, teskari yo'l bilan esa diametr va radiusni topa olasiz.",
    "Bu darsdan keyin siz yarim doira, chorak doira va aylananing $\\frac{3}{4}$ qismidan iborat shakl perimetrini topa olasiz.",
    "Bu darsdan keyin siz g'ildirak, soat mili, stadion yo'lagi kabi hayotiy va murakkab shakllarga oid masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Aylana uzunligi — aylanani "to'g'rilab" o'lchangan chiziq uzunligi</h3>
<p>O'tgan darsda doira va aylana bilan tanishdik. Qisqacha eslaylik: <b>aylana</b> — markaz deb ataluvchi O nuqtadan bir xil masofada yotgan barcha nuqtalardan iborat yopiq egri chiziq; <b>doira</b> esa aylana va uning ichidagi barcha nuqtalardan iborat tekis shakl. Markazni aylanadagi nuqta bilan tutashtiruvchi kesma — <b>radius</b> ($r$), markazdan o'tib aylananing ikki nuqtasini tutashtiruvchi kesma — <b>diametr</b> ($d$). Diametr radiusdan ikki marta uzun: $d = 2r$, $r = d : 2$.</p>
<p>Ko'pburchakning perimetrini topish oson: tomonlarni chizg'ich bilan o'lchab, qo'shib chiqamiz. Aylanada esa birorta ham to'g'ri bo'lak yo'q — u butunlay egri. Chizg'ichni egri chiziqqa qo'yib bo'lmaydi. Shunday bo'lsa ham, aylananing ham "uzunligi" bor: agar aylanani ip bilan o'rab, so'ng ipni to'g'rilab chizg'ich ustiga qo'ysak, uning uzunligini o'lchay olamiz.</p>
<div class="box def"><b>Ta'rif.</b> Aylana bo'ylab bir marta to'liq aylanib chiqqandagi chiziq uzunligi <b>aylana uzunligi</b> deyiladi. Aylana uzunligi doiraning <b>perimetri</b> ham hisoblanadi. Odatda u $C$ harfi bilan belgilanadi.</div>
<p>Aylana uzunligini amalda ikki usulda o'lchash mumkin:</p>
<ol>
<li><b>Ip usuli.</b> Doira shaklidagi jismni (stakan, likopcha, CD disk) ip bilan bir marta o'raymiz, ipning uchrashgan joyini belgilaymiz, so'ng ipni to'g'rilab, chizg'ich bilan o'lchaymiz.</li>
<li><b>Dumalatish usuli.</b> Aylanadagi bitta nuqtani belgilaymiz va uni o'lchov tasmasining 0 belgisiga qo'yamiz. Jismni tasma bo'ylab sirpantirmasdan dumalatamiz, belgilangan nuqta yana tasmaga tekkanda ko'rsatkichni o'qiymiz. G'ildirak bir marta to'liq aylanganda bosib o'tgan masofa aynan aylana uzunligiga teng.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="Aylana dumalab, uzunligi to'g'ri chiziqqa yoyiladi: uchta diametr va yana ozgina"><circle cx="90" cy="100" r="60" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="100" x2="150" y2="100" stroke="var(--blue2)" stroke-width="2.5"/><circle cx="90" cy="100" r="4" fill="currentColor"/><text x="90" y="88" fill="var(--blue2)" font-size="16" text-anchor="middle">d</text><circle cx="90" cy="160" r="6" fill="var(--red)"/><line x1="90" y1="185" x2="407" y2="185" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/><line x1="90" y1="176" x2="90" y2="194" stroke="currentColor" stroke-width="2"/><line x1="210" y1="176" x2="210" y2="194" stroke="currentColor" stroke-width="2"/><line x1="330" y1="176" x2="330" y2="194" stroke="currentColor" stroke-width="2"/><line x1="407" y1="176" x2="407" y2="194" stroke="currentColor" stroke-width="2"/><text x="150" y="214" fill="var(--blue2)" font-size="16" text-anchor="middle">d</text><text x="270" y="214" fill="var(--blue2)" font-size="16" text-anchor="middle">d</text><text x="368" y="214" fill="var(--red)" font-size="16" text-anchor="middle">0,14d</text><text x="430" y="190" fill="currentColor" font-size="16">C</text><text x="300" y="140" fill="currentColor" font-size="16" text-anchor="middle">aylanani yoyib chiqamiz →</text><text x="470" y="100" fill="currentColor" font-size="16" text-anchor="middle">C ≈ 3,14 · d</text></svg><figcaption>Diametri $d$ bo'lgan g'ildirak bir marta aylanib, qizil nuqta yana yerga tekkanda bosib o'tilgan yo'l — aylana uzunligi $C$. U uchta diametrdan biroz uzun: $C \approx 3{,}14 \cdot d$.</figcaption></figure>
<p>Rasmdan muhim bir kuzatuv kelib chiqadi: aylana uzunligi diametrdan uch martadan biroz ko'p. Bu tasodifmi yoki har qanday aylanaga xos qonuniyatmi? Buni tajriba bilan tekshiramiz.</p>

<h3>Tajriba: aylana uzunligi diametrdan taxminan 3,14 marta uzun</h3>
<p>Darslikdagi tajribani takrorlaymiz. Bir nechta doira shaklidagi narsalarni olib, har birining aylana uzunligini ip bilan, diametrini esa ikkita uchburchakli chizg'ich orasiga qo'yib o'lchaymiz. Keyin aylana uzunligini diametrga bo'lamiz va natijani yuzdan birlar xonasigacha yaxlitlaymiz.</p>
<table class="tbl"><tr><th>Jism</th><th>Aylana uzunligi $C$</th><th>Diametri $d$</th><th>$C : d$ (yaxlitlangan)</th></tr><tr><td>Tanga</td><td>7,5 sm</td><td>2,4 sm</td><td>3,13</td></tr><tr><td>CD disk</td><td>37,7 sm</td><td>12 sm</td><td>3,14</td></tr><tr><td>Qog'oz likopcha</td><td>72,3 sm</td><td>23 sm</td><td>3,14</td></tr><tr><td>Velosiped g'ildiragi</td><td>220 sm</td><td>70 sm</td><td>3,14</td></tr></table>
<p>Jismlar har xil — mitti tangadan katta g'ildirakkacha, lekin nisbat deyarli bir xil chiqdi! Kichik farqlar (3,13 va 3,14) o'lchash xatoligidan kelib chiqadi: ipni biroz tarang tortish yoki chizg'ichni noaniq qo'yish natijani o'zgartiradi. Jism qanchalik katta va o'lchash qanchalik aniq bo'lsa, nisbat shunchalik bir xil son atrofida to'planadi.</p>
<div class="box rule"><b>Qoida.</b> Har qanday aylana uchun aylana uzunligining diametrga nisbati bir xil son bo'lib, u taqriban $3{,}14$ ga teng. Aylana katta bo'ladimi yoki kichik — bu nisbat o'zgarmaydi.</div>
<p>Bundan yana bir muhim xulosa: aylananing radiusi yoki diametri kattalashgani sari uning uzunligi ham shuncha marta kattalashadi. Diametr 2 marta oshsa — aylana uzunligi ham 2 marta, diametr 3 marta oshsa — 3 marta oshadi. Ya'ni aylana uzunligi diametrga <b>to'g'ri proporsional</b>.</p>

<h3>π soni — aylana uzunligining diametrga nisbati</h3>
<p>Barcha aylanalar uchun bir xil bo'lgan bu nisbat matematikada shunchalik muhimki, unga alohida belgi berilgan — yunon alifbosining $\pi$ harfi ("pi" deb o'qiladi).</p>
<div class="box def"><b>Ta'rif.</b> Aylana uzunligining uning diametriga nisbati $\pi$ soni deyiladi: $$\pi = \frac{C}{d} = C : d.$$</div>
<p>$\pi$ ning aniq qiymati — $3{,}14159265358979\ldots$ Uning kasr qismi cheksiz davom etadi va hech qachon takrorlanib qolmaydi (davriy emas). Shuning uchun hisoblashlarda biz $\pi$ ning <b>taqribiy</b> qiymatlaridan foydalanamiz:</p>
<ul>
<li>$\pi \approx 3{,}14$ — o'nli kasr ko'rinishi, eng ko'p ishlatiladi;</li>
<li>$\pi \approx \frac{22}{7}$ — oddiy kasr ko'rinishi; $22 : 7 = 3{,}142857\ldots$, ya'ni $3{,}14$ ga juda yaqin;</li>
<li>kalkulyatordagi $\pi$ tugmasi esa $3{,}141592654$ kabi ancha aniq qiymatni beradi.</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Masalada qaysi qiymatni olish ko'rsatilgan bo'lsa, faqat o'shandan foydalaning: "$\pi = 3{,}14$ deb oling" yoki "$\pi = \frac{22}{7}$ deb oling". Agar diametr yoki radius 7 ga bo'linsa (7, 14, 21, 35...), odatda $\frac{22}{7}$ qulay — 7 qisqarib ketadi va javob butun son chiqadi.</div>
<figure class="fig"><svg viewBox="0 0 520 200" role="img" aria-label="Aylana uzunligi uchta diametr va yana diametrning taxminan 0,14 qismiga teng"><rect x="30" y="40" width="120" height="26" fill="var(--blue2)" opacity="0.85"/><rect x="150" y="40" width="120" height="26" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="270" y="40" width="120" height="26" fill="var(--blue2)" opacity="0.85"/><rect x="390" y="40" width="17" height="26" fill="var(--red)"/><text x="90" y="58" fill="currentColor" font-size="16" text-anchor="middle">d</text><text x="210" y="58" fill="currentColor" font-size="16" text-anchor="middle">d</text><text x="330" y="58" fill="currentColor" font-size="16" text-anchor="middle">d</text><text x="440" y="58" fill="var(--red)" font-size="16">0,14d</text><line x1="30" y1="100" x2="407" y2="100" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="30" y1="92" x2="30" y2="108" stroke="currentColor" stroke-width="2"/><line x1="407" y1="92" x2="407" y2="108" stroke="currentColor" stroke-width="2"/><text x="218" y="130" fill="currentColor" font-size="16" text-anchor="middle">aylana uzunligi C</text><text x="218" y="170" fill="currentColor" font-size="18" text-anchor="middle">C = 3d + 0,14d = 3,14d</text></svg><figcaption>Aylana uzunligiga uchta diametr to'liq sig'adi, yana diametrning taxminan $0{,}14$ qismi ortib qoladi.</figcaption></figure>

<h3>Aylana uzunligi formulasi: C = πd = 2πr</h3>
<p>$\pi = C : d$ tengligidan aylana uzunligini topish qoidasi bevosita kelib chiqadi: bo'linuvchi = bo'linma $\times$ bo'luvchi.</p>
<div class="box rule"><b>Qoida.</b> Aylana uzunligi $\pi$ ning diametrga ko'paytmasiga teng: $$C = \pi d.$$ Diametr ikki radiusga teng ($d = 2r$) bo'lgani uchun xuddi shu formulani radius orqali ham yozish mumkin: $$C = 2\pi r.$$</div>
<p>Qaysi formulani tanlash shartga bog'liq: diametr berilsa — $C = \pi d$, radius berilsa — $C = 2\pi r$. Ikkalasi ham bir xil natija beradi. Masalan, radius 5 sm bo'lsa, diametr 10 sm, va $2 \cdot 3{,}14 \cdot 5 = 3{,}14 \cdot 10 = 31{,}4$ sm.</p>
<div class="box ex"><b>1-misol.</b> Doira diametri 21 sm. Uning aylana uzunligini toping ($\pi = \frac{22}{7}$ deb oling).
<ol class="steps"><li>Diametr berilgan, shuning uchun $C = \pi d$ formulasini olamiz.</li><li>$C = \frac{22}{7} \cdot 21$. Avval qisqartiramiz: $21 : 7 = 3$.</li><li>$C = 22 \cdot 3 = 66$ sm.</li></ol><p><b>Javob:</b> 66 sm.</p></div>
<div class="box ex"><b>2-misol.</b> Doira radiusi 7 m. Uning aylana uzunligini toping ($\pi = \frac{22}{7}$).
<ol class="steps"><li>Radius berilgan: $C = 2\pi r$.</li><li>$C = 2 \cdot \frac{22}{7} \cdot 7$; $7$ qisqaradi: $C = 2 \cdot 22 = 44$ m.</li></ol><p><b>Javob:</b> 44 m.</p></div>
<div class="box ex"><b>3-misol.</b> Doira shaklidagi idishning diametri 13 sm. Aylana uzunligini toping ($\pi = 3{,}14$).
<ol class="steps"><li>$C = \pi d = 3{,}14 \cdot 13$.</li><li>Ko'paytiramiz: $3{,}14 \cdot 13 = 314 \cdot 13 : 100 = 4082 : 100 = 40{,}82$.</li></ol><p><b>Javob:</b> 40,82 sm.</p></div>
<div class="box ex"><b>4-misol.</b> Radiusi 10 sm bo'lgan doiraning aylana uzunligini toping: a) $\pi = 3{,}14$ deb; b) kalkulyatordagi $\pi$ bilan, javobni yuzdan birlar xonasigacha yaxlitlab.
<ol class="steps"><li>a) $C = 2\pi r = 2 \cdot 3{,}14 \cdot 10 = 62{,}8$ sm.</li><li>b) Kalkulyatorda: $2 \cdot \pi \cdot 10 = 62{,}83185\ldots \approx 62{,}83$ sm.</li><li>Farq juda kichik — atigi $0{,}03$ sm. Shuning uchun $3{,}14$ kundalik hisoblar uchun yetarli aniqlik beradi.</li></ol><p><b>Javob:</b> a) 62,8 sm; b) 62,83 sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Radius berilganda $C = \pi r$ deb hisoblash. Masalan, $r = 5$ sm uchun $3{,}14 \cdot 5 = 15{,}7$ sm — bu yarim aylana uzunligi, butun aylana emas! To'g'ri: $C = 2 \cdot 3{,}14 \cdot 5 = 31{,}4$ sm. Har doim o'zingizdan so'rang: menda diametr bormi yoki radius?</div>

<h3>Teskari masala: aylana uzunligidan diametr va radiusni topish</h3>
<p>Ba'zan aylana uzunligi ma'lum bo'ladi (masalan, daraxt tanasini o'lchov tasmasi bilan o'rab o'lchash oson), diametrni esa bevosita o'lchab bo'lmaydi — daraxtning ichidan chizg'ich o'tkazib bo'lmaydi-ku! Bunda formulani teskari ishlatamiz.</p>
<div class="box rule"><b>Qoida.</b> $$d = C : \pi, \qquad r = C : (2\pi) = d : 2.$$</div>
<div class="box ex"><b>5-misol.</b> Aylana uzunligi 94,2 sm. Diametri va radiusini toping ($\pi = 3{,}14$).
<ol class="steps"><li>$d = C : \pi = 94{,}2 : 3{,}14$.</li><li>Vergulni ikki xona o'ngga suramiz: $9420 : 314 = 30$. Demak, $d = 30$ sm.</li><li>$r = d : 2 = 15$ sm.</li><li>Tekshiramiz: $3{,}14 \cdot 30 = 94{,}2$ ✓.</li></ol><p><b>Javob:</b> $d = 30$ sm, $r = 15$ sm.</p></div>
<div class="box ex"><b>6-misol.</b> Daraxt tanasining aylana uzunligi 88 sm. Tananing diametrini toping ($\pi = \frac{22}{7}$).
<ol class="steps"><li>$d = C : \pi = 88 : \frac{22}{7} = 88 \cdot \frac{7}{22}$.</li><li>$88 : 22 = 4$, $4 \cdot 7 = 28$.</li></ol><p><b>Javob:</b> 28 sm.</p></div>

<h3>G'ildirak bir aylanganda aylana uzunligicha yo'l bosadi</h3>
<p>Aylana uzunligi hayotda eng ko'p g'ildiraklar bilan bog'liq masalalarda uchraydi. G'ildirak sirpanmasdan bir marta to'liq aylansa, u aylana uzunligiga teng yo'l bosadi. $n$ marta aylansa — $n \cdot C$ yo'l bosadi.</p>
<div class="box rule"><b>Qoida.</b> $$\text{bosilgan yo'l} = \text{aylanishlar soni} \cdot C, \qquad \text{aylanishlar soni} = \text{yo'l} : C.$$</div>
<div class="box ex"><b>7-misol.</b> Aravacha g'ildiragining diametri 0,7 m. G'ildirak 50 marta aylansa, aravacha qancha yo'l bosadi ($\pi = \frac{22}{7}$)?
<ol class="steps"><li>Bir aylanishda: $C = \frac{22}{7} \cdot 0{,}7 = 22 \cdot 0{,}1 = 2{,}2$ m.</li><li>50 aylanishda: $2{,}2 \cdot 50 = 110$ m.</li></ol><p><b>Javob:</b> 110 m.</p></div>
<div class="box ex"><b>8-misol.</b> Soatning minut mili 6 sm. Uning uchi 1 soatda qancha yo'l bosadi ($\pi = 3{,}14$)?
<ol class="steps"><li>1 soatda minut mili bir marta to'liq aylanadi; uning uchi radiusi 6 sm bo'lgan aylana chizadi.</li><li>$C = 2 \cdot 3{,}14 \cdot 6 = 37{,}68$ sm.</li></ol><p><b>Javob:</b> 37,68 sm.</p></div>
<div class="box fact"><b>Hayotda.</b> Velosiped yoki avtomobilning spidometri aslida g'ildirak necha marta aylanganini sanaydi va uni aylana uzunligiga ko'paytiradi. Shuning uchun g'ildirak o'lchami o'zgartirilsa, spidometrni qayta sozlash kerak — aks holda u tezlikni noto'g'ri ko'rsatadi.</div>

<h3>Yarim doira perimetri — yarim aylana yoyi va diametr yig'indisi</h3>
<p>Doirani diametr bo'ylab teng ikkiga buklasak, ikkita <b>yarim doira</b> hosil bo'ladi. Yarim doirani o'rab turgan chiziq ikki qismdan iborat: egri qism — <b>yarim aylana yoyi</b> va to'g'ri qism — <b>diametr</b>.</p>
<div class="box def"><b>Ta'rif.</b> <b>Yarim aylana yoyi</b> — doira aylanasining yarmiga teng bo'lgan egri chiziq. Uning uzunligi $\frac{1}{2}\pi d$ ga teng. <b>Yoy</b> deb, umuman, aylananing ikki nuqtasi orasidagi bo'lagiga aytiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 240" role="img" aria-label="Yarim doira: yarim aylana yoyi va diametr; chorak doira: chorak yoy va ikki radius"><path d="M40,190 A90 90 0 0 1 220,190" fill="var(--soft)" stroke="var(--red)" stroke-width="4"/><line x1="40" y1="190" x2="220" y2="190" stroke="var(--blue2)" stroke-width="4"/><circle cx="130" cy="190" r="4" fill="currentColor"/><text x="130" y="215" fill="var(--blue2)" font-size="16" text-anchor="middle">diametr d</text><text x="130" y="84" fill="var(--red)" font-size="16" text-anchor="middle">yarim aylana yoyi</text><text x="130" y="150" fill="currentColor" font-size="16" text-anchor="middle">yarim doira</text><path d="M330,190 L470,190 A140 140 0 0 0 330,50 Z" fill="var(--soft)" stroke="none"/><path d="M470,190 A140 140 0 0 0 330,50" fill="none" stroke="var(--red)" stroke-width="4"/><line x1="330" y1="190" x2="470" y2="190" stroke="var(--blue2)" stroke-width="4"/><line x1="330" y1="190" x2="330" y2="50" stroke="var(--blue2)" stroke-width="4"/><path d="M330,174 L346,174 L346,190" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="400" y="215" fill="var(--blue2)" font-size="16" text-anchor="middle">radius r</text><text x="318" y="125" fill="var(--blue2)" font-size="16" text-anchor="end">r</text><text x="455" y="80" fill="var(--red)" font-size="16">yoy</text><text x="385" y="160" fill="currentColor" font-size="16" text-anchor="middle">chorak doira</text></svg><figcaption>Yarim doira chegarasi: yarim aylana yoyi (qizil) + diametr (ko'k). Chorak doira chegarasi: chorak aylana yoyi (qizil) + ikki radius (ko'k), ular orasida to'g'ri burchak.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> $$P_{\text{yarim doira}} = \frac{1}{2}\pi d + d.$$</div>
<div class="box ex"><b>9-misol.</b> Doira diametri 10 sm. Yarim doira perimetrini toping ($\pi = 3{,}14$).
<ol class="steps"><li>Yarim aylana yoyi: $\frac{1}{2} \cdot 3{,}14 \cdot 10 = 15{,}7$ sm.</li><li>Perimetr = yoy + diametr $= 15{,}7 + 10 = 25{,}7$ sm.</li></ol><p><b>Javob:</b> 25,7 sm.</p></div>
<div class="box ex"><b>10-misol.</b> Yarim doiraning diametri 35 sm. Uning perimetrini toping ($\pi = \frac{22}{7}$).
<ol class="steps"><li>Yoy: $\frac{1}{2} \cdot \frac{22}{7} \cdot 35 = 11 \cdot 5 = 55$ sm.</li><li>Perimetr: $55 + 35 = 90$ sm.</li></ol><p><b>Javob:</b> 90 sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yarim doira perimetrini topishda faqat yoyni hisoblab, diametrni qo'shishni unutish. "Perimetr" — shaklni <b>to'liq</b> o'rab turgan chiziq; yarim doirani esa diametr ham o'rab turadi. 9-misolda noto'g'ri javob 15,7 sm, to'g'risi — 25,7 sm.</div>

<h3>Chorak doira perimetri — chorak yoy va ikki radius</h3>
<p>Doirani ikki marta buklasak (avval yarmiga, keyin yana yarmiga), to'rtta bir xil <b>chorak doira</b> hosil bo'ladi. Chorak doira chorak aylana yoyi va <b>ikkita</b> radius bilan chegaralangan. Bu radiuslar orasidagi burchak $90^\circ$ ga teng.</p>
<div class="box rule"><b>Qoida.</b> Chorak aylana yoyi $= \frac{1}{4}\pi d = \frac{1}{4} \cdot 2\pi r = \frac{1}{2}\pi r$. $$P_{\text{chorak doira}} = \frac{1}{4}\pi d + r + r = \frac{1}{4}\pi d + 2r.$$</div>
<div class="box ex"><b>11-misol.</b> Doira diametri 10 sm. Chorak doira perimetrini toping ($\pi = 3{,}14$).
<ol class="steps"><li>Chorak yoy: $\frac{1}{4} \cdot 3{,}14 \cdot 10 = 7{,}85$ sm.</li><li>Radius: $10 : 2 = 5$ sm.</li><li>Perimetr: $7{,}85 + 5 + 5 = 17{,}85$ sm.</li></ol><p><b>Javob:</b> 17,85 sm.</p></div>
<div class="box ex"><b>12-misol.</b> Doira radiusi 7 sm. Chorak doira perimetrini toping ($\pi = \frac{22}{7}$).
<ol class="steps"><li>Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = \frac{44}{4} = 11$ sm.</li><li>Perimetr: $11 + 7 + 7 = 25$ sm.</li></ol><p><b>Javob:</b> 25 sm.</p></div>
<p>Xuddi shu usul bilan aylananing istalgan qismidan iborat shaklni hisoblash mumkin. Masalan, aylananing $\frac{3}{4}$ qismi (doiradan chorak bo'lak kesib olingan shakl — "Pac-Man") ham yoy va ikki radius bilan chegaralangan.</p>
<div class="box ex"><b>13-misol.</b> Shakl radiusi 8 sm bo'lgan doiradan chorak bo'lak kesib olinib hosil qilingan (aylananing $\frac{3}{4}$ qismi). Perimetrini toping ($\pi = 3{,}14$).
<ol class="steps"><li>Yoy: $\frac{3}{4} \cdot 2 \cdot 3{,}14 \cdot 8 = \frac{3}{4} \cdot 50{,}24 = 37{,}68$ sm.</li><li>Perimetr: $37{,}68 + 8 + 8 = 53{,}68$ sm.</li></ol><p><b>Javob:</b> 53,68 sm.</p></div>
<table class="tbl"><tr><th>Shakl</th><th>Yoy uzunligi</th><th>To'g'ri qismlar</th><th>Perimetr</th></tr><tr><td>Doira</td><td>$\pi d$</td><td>yo'q</td><td>$\pi d$</td></tr><tr><td>Yarim doira</td><td>$\frac{1}{2}\pi d$</td><td>diametr $d$</td><td>$\frac{1}{2}\pi d + d$</td></tr><tr><td>Chorak doira</td><td>$\frac{1}{4}\pi d$</td><td>ikki radius $2r$</td><td>$\frac{1}{4}\pi d + 2r$</td></tr><tr><td>$\frac{3}{4}$ doira</td><td>$\frac{3}{4}\pi d$</td><td>ikki radius $2r$</td><td>$\frac{3}{4}\pi d + 2r$</td></tr></table>

<h3>Murakkab shakllar: chegarani bo'laklarga ajratib, yig'amiz</h3>
<p>Ko'p shakllar yarim va chorak doiralardan, to'g'ri to'rtburchak va kvadratlardan tuzilgan bo'ladi. Ularning perimetrini topishning umumiy rejasi:</p>
<ol>
<li>Shaklni <b>o'rab turgan</b> chiziqni aylanib chiqing va uni bo'laklarga ajrating: qaysilari yoy, qaysilari kesma.</li>
<li>Ichkaridagi chiziqlarni (shakl ichida qolgan kesmalarni) hisobga olmang — ular perimetrga kirmaydi.</li>
<li>Har bir yoyning qaysi aylanadan olinganini va uning qanday qismi (yarmi, choragi) ekanini aniqlang.</li>
<li>Barcha bo'laklarni qo'shing.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 440 210" role="img" aria-label="Stadion yo'lagi: ikki to'g'ri qism va ikki uchida yarim aylanalar"><path d="M120,40 L320,40 A70 70 0 0 1 320,180 L120,180 A70 70 0 0 1 120,40 Z" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="120" y1="40" x2="120" y2="180" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 5"/><line x1="320" y1="40" x2="320" y2="180" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 5"/><text x="220" y="30" fill="currentColor" font-size="16" text-anchor="middle">90 m</text><text x="220" y="202" fill="currentColor" font-size="16" text-anchor="middle">90 m</text><text x="128" y="115" fill="var(--blue2)" font-size="16">d = 50 m</text><path d="M120,40 A70 70 0 0 0 120,180" fill="none" stroke="var(--red)" stroke-width="4"/><path d="M320,40 A70 70 0 0 1 320,180" fill="none" stroke="var(--red)" stroke-width="4"/></svg><figcaption>Stadion yo'lagi: ikki to'g'ri qism (90 m dan) va ikki uchida yarim aylanalar (diametri 50 m). Punktir chiziqlar ichkarida — perimetrga kirmaydi.</figcaption></figure>
<div class="box ex"><b>14-misol.</b> Stadion yo'lagi rasmdagidek: to'g'ri qismlar 90 m dan, ikki uchidagi yarim aylanalarning diametri 50 m. Yo'lak uzunligini toping ($\pi = 3{,}14$).
<ol class="steps"><li>Ikki yarim aylana birgalikda bitta to'liq aylana: $3{,}14 \cdot 50 = 157$ m.</li><li>Ikki to'g'ri qism: $2 \cdot 90 = 180$ m.</li><li>Jami: $180 + 157 = 337$ m. Punktir diametrlar qo'shilmaydi — ular yo'lak emas.</li></ol><p><b>Javob:</b> 337 m.</p></div>
<figure class="fig"><svg viewBox="0 0 420 280" role="img" aria-label="Katta yarim aylana va uchta kichik yarim aylana bilan chegaralangan shakl"><path d="M30,140 A180 180 0 0 1 390,140 A60 60 0 0 1 270,140 A60 60 0 0 1 150,140 A60 60 0 0 1 30,140 Z" fill="var(--soft)" stroke="currentColor" stroke-width="3" transform="translate(0,60)"/><text x="90" y="236" fill="var(--blue2)" font-size="16" text-anchor="middle">8 sm</text><text x="210" y="236" fill="var(--blue2)" font-size="16" text-anchor="middle">8 sm</text><text x="330" y="236" fill="var(--blue2)" font-size="16" text-anchor="middle">8 sm</text><line x1="30" y1="200" x2="390" y2="200" stroke="var(--blue2)" stroke-width="1.5" stroke-dasharray="5 5"/></svg><figcaption>Shakl katta yarim aylana (diametri $3 \cdot 8 = 24$ sm) va uchta bir xil kichik yarim aylana (diametri 8 sm) bilan chegaralangan. Punktir — ichki chiziq.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> Rasmdagi shakl katta yarim aylana va 3 ta bir xil kichik yarim aylana bilan chegaralangan; kichik yarim aylanalarning diametri 8 sm. Shakl perimetrini toping ($\pi = 3{,}14$).
<ol class="steps"><li>Bitta kichik yarim aylana: $\frac{1}{2} \cdot 3{,}14 \cdot 8 = 12{,}56$ sm; uchtasi: $3 \cdot 12{,}56 = 37{,}68$ sm.</li><li>Katta aylana diametri: $3 \cdot 8 = 24$ sm; katta yarim aylana: $\frac{1}{2} \cdot 3{,}14 \cdot 24 = 37{,}68$ sm.</li><li>Perimetr: $37{,}68 + 37{,}68 = 75{,}36$ sm.</li></ol><p><b>Javob:</b> 75,36 sm.</p></div>
<div class="box tip"><b>Eslab qoling.</b> 15-misolda qiziq hodisa bor: uchta kichik yarim aylana uzunligi katta yarim aylana uzunligiga teng chiqdi! Bu tasodif emas: kichik diametrlar yig'indisi katta diametrga teng, aylana uzunligi esa diametrga proporsional. Demak, egri chiziq qanchalik "to'lqinli" bo'lmasin, kichik yarim aylanalar yig'indisi o'zgarmaydi.</div>
<div class="box ex"><b>16-misol.</b> Ikkita bir xil chorak doira birlashib, "barg" shaklini hosil qilgan (har biri radiusi 7 sm bo'lgan kvadratning qarama-qarshi uchlaridan chizilgan). Barg perimetrini toping ($\pi = \frac{22}{7}$).
<ol class="steps"><li>Barg ikkita chorak yoy bilan chegaralangan; radiuslar barg ichida qoladi.</li><li>Bitta chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = 11$ sm.</li><li>Perimetr: $2 \cdot 11 = 22$ sm.</li></ol><p><b>Javob:</b> 22 sm.</p></div>

<h3>Yaxlitlash va javobni tekshirish</h3>
<p>$\pi = 3{,}14$ bilan hisoblaganda javob ko'pincha o'nli kasr bo'ladi. Shartda "yuzdan birlar xonasigacha yaxlitlang" deyilgan bo'lsa, vergul ortidan ikkita raqam qoldiriladi; uchinchi raqam 5 yoki undan katta bo'lsa, ikkinchi raqam bittaga oshiriladi. Masalan, $19{,}635 \approx 19{,}64$; $0{,}1592 \approx 0{,}16$.</p>
<p>Javobni "aqlan" tekshirishning oson yo'li: aylana uzunligi diametrning <b>uch baravaridan biroz ko'p</b> bo'lishi kerak. Diametr 20 sm bo'lsa, javob 60 sm dan biroz ko'p (62,8 sm) chiqishi kerak. Agar 31,4 yoki 125,6 chiqsa — radius va diametr adashtirilgan.</p>
<ul>
<li>Yarim doira perimetri: yoy + diametr. Tekshiruv: diametrning taxminan $2{,}57$ baravari.</li>
<li>Chorak doira perimetri: yoy + 2 radius. Tekshiruv: radiusning taxminan $3{,}57$ baravari.</li>
</ul>

<h3>π ning tarixi — Arximeddan al-Koshiygacha</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi bobilliklar va misrliklar aylana uzunligi diametrdan uch martadan biroz ko'p ekanini bilishgan va $3$ yoki $3\frac{1}{8}$ kabi qiymatlardan foydalanishgan. Miloddan avvalgi III asrda yunon olimi <b>Arximed</b> aylanaga ichki va tashqi 96 burchakli muntazam ko'pburchaklar chizib, $\pi$ ning $3\frac{10}{71}$ va $3\frac{1}{7}$ orasida ekanini isbotlagan. Biz ishlatayotgan $\frac{22}{7} = 3\frac{1}{7}$ qiymati aynan Arximeddan qolgan.</div>
<div class="box fact"><b>Tarixdan.</b> V asrda xitoylik olim Szu Chunchji $\pi \approx \frac{355}{113} = 3{,}1415929\ldots$ ni topgan — bu 6 ta o'nli xonagacha to'g'ri. 1424-yilda Samarqandda, Mirzo Ulug'bek rasadxonasida ishlagan buyuk matematik <b>G'iyosiddin Jamshid al-Koshiy</b> "Aylana haqida risola" asarida $2\pi$ ni 16 ta o'nli xonagacha aniq hisoblagan. Bu rekord qariyb 180 yil davomida hech kim tomonidan yangilanmagan!</div>
<div class="box fact"><b>Qiziqarli fakt.</b> $\pi$ belgisini birinchi bo'lib 1706-yilda ingliz matematigi Uilyam Jons ishlatgan, Leonard Eyler esa uni keng ommalashtirgan. Bugun kompyuterlar $\pi$ ning trillionlab raqamini hisoblab chiqqan. Har yili 14-mart (amerikacha yozuvda 3/14) "Pi kuni" sifatida nishonlanadi.</div>

<h3>Xulosa</h3>
<ul>
<li>Aylana uzunligi ($C$) — aylanani to'g'rilab o'lchangan chiziq uzunligi; u doiraning perimetri.</li>
<li>$\pi = C : d \approx 3{,}14 \approx \frac{22}{7}$ — barcha aylanalar uchun bir xil son.</li>
<li>$C = \pi d = 2\pi r$; teskari: $d = C : \pi$, $r = d : 2$.</li>
<li>G'ildirak bir aylanganda $C$ ga teng yo'l bosadi; $n$ aylanishda — $n \cdot C$.</li>
<li>Yarim doira perimetri: $\frac{1}{2}\pi d + d$ (yoyga diametrni qo'shishni unutmang!).</li>
<li>Chorak doira perimetri: $\frac{1}{4}\pi d + 2r$; $\frac{3}{4}$ doira: $\frac{3}{4}\pi d + 2r$.</li>
<li>Murakkab shaklda faqat tashqi chegarani yig'amiz; ichki chiziqlar perimetrga kirmaydi.</li>
<li>Qaysi $\pi$ ni olish shartda aytiladi; radius yoki diametr 7 ga karrali bo'lsa, $\frac{22}{7}$ qulay.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Doira diametri 21 sm. Uning aylana uzunligini toping ($\pi = \frac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>Diametr berilgan: $C = \pi d$.</li><li>$C = \frac{22}{7} \cdot 21 = 22 \cdot 3 = 66$ sm.</li></ol>`,
      a: String.raw`66 sm`
    },
    {
      q: String.raw`Doira radiusi 7 m. Aylana uzunligini toping ($\pi = \frac{22}{7}$).`,
      steps: String.raw`<ol class="steps"><li>Radius berilgan: $C = 2\pi r$.</li><li>$C = 2 \cdot \frac{22}{7} \cdot 7 = 44$ m.</li></ol>`,
      a: String.raw`44 m`
    },
    {
      q: String.raw`Doira shaklidagi idishning diametri 13 sm. Aylana uzunligini toping ($\pi = 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>$C = \pi d = 3{,}14 \cdot 13$.</li><li>$314 \cdot 13 = 4082$, demak $C = 40{,}82$ sm.</li></ol>`,
      a: String.raw`40,82 sm`
    },
    {
      q: String.raw`Radiusi 10 sm bo'lgan doiraning aylana uzunligini toping ($\pi = 3{,}14$). Kalkulyatordagi $\pi$ bilan javob qanday chiqadi (yuzdan birlargacha yaxlitlang)?`,
      steps: String.raw`<ol class="steps"><li>$C = 2\pi r = 2 \cdot 3{,}14 \cdot 10 = 62{,}8$ sm.</li><li>Kalkulyatorda: $2 \cdot \pi \cdot 10 = 62{,}8318\ldots \approx 62{,}83$ sm.</li></ol>`,
      a: String.raw`62,8 sm (kalkulyatorda 62,83 sm)`
    },
    {
      q: String.raw`Aylana uzunligi 94,2 sm. Doiraning diametri va radiusini toping ($\pi = 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>$d = C : \pi = 94{,}2 : 3{,}14 = 9420 : 314 = 30$ sm.</li><li>$r = 30 : 2 = 15$ sm.</li><li>Tekshiruv: $3{,}14 \cdot 30 = 94{,}2$ ✓.</li></ol>`,
      a: String.raw`$d = 30$ sm, $r = 15$ sm`
    },
    {
      q: String.raw`Doira diametri 10 sm. Yarim doira perimetrini toping ($\pi = 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Yarim aylana yoyi: $\frac{1}{2} \cdot 3{,}14 \cdot 10 = 15{,}7$ sm.</li><li>Perimetr = yoy + diametr: $15{,}7 + 10 = 25{,}7$ sm.</li></ol>`,
      a: String.raw`25,7 sm`
    },
    {
      q: String.raw`Doira radiusi 7 sm. Chorak doira perimetrini toping ($\pi = \frac{22}{7}$).`,
      steps: String.raw`<ol class="steps"><li>Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = 11$ sm.</li><li>Perimetr = yoy + 2 radius: $11 + 7 + 7 = 25$ sm.</li></ol>`,
      a: String.raw`25 sm`
    },
    {
      q: String.raw`Shakl radiusi 8 sm bo'lgan aylananing $\frac{3}{4}$ qismi va ikki radiusdan iborat. Perimetrini toping ($\pi = 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>To'liq aylana: $2 \cdot 3{,}14 \cdot 8 = 50{,}24$ sm.</li><li>Uning $\frac{3}{4}$ qismi: $50{,}24 : 4 \cdot 3 = 37{,}68$ sm.</li><li>Perimetr: $37{,}68 + 8 + 8 = 53{,}68$ sm.</li></ol>`,
      a: String.raw`53,68 sm`
    },
    {
      q: String.raw`Shakl katta yarim aylana va 3 ta bir xil kichik yarim aylana bilan chegaralangan; kichik yarim aylanalar diametri 8 sm, ular katta yarim aylana diametri bo'ylab ketma-ket joylashgan. Perimetrini toping ($\pi = 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Kichik yarim aylana: $\frac{1}{2} \cdot 3{,}14 \cdot 8 = 12{,}56$ sm; uchtasi: $37{,}68$ sm.</li><li>Katta diametr: $3 \cdot 8 = 24$ sm; katta yarim aylana: $\frac{1}{2} \cdot 3{,}14 \cdot 24 = 37{,}68$ sm.</li><li>Perimetr: $37{,}68 + 37{,}68 = 75{,}36$ sm.</li></ol>`,
      a: String.raw`75,36 sm`
    },
    {
      q: String.raw`Aravacha g'ildiragining diametri 0,7 m. G'ildirak 50 marta aylansa, aravacha qancha yo'l bosadi ($\pi = \frac{22}{7}$)?`,
      steps: String.raw`<ol class="steps"><li>Bir aylanish: $C = \frac{22}{7} \cdot 0{,}7 = 2{,}2$ m.</li><li>50 aylanish: $2{,}2 \cdot 50 = 110$ m.</li></ol>`,
      a: String.raw`110 m`
    },
    {
      q: String.raw`Ikkita bir xil chorak doira birlashib, "barg" shaklini hosil qilgan; har birining radiusi 7 sm. Bargning (bo'yalgan qismning) perimetrini toping ($\pi = \frac{22}{7}$). Shaklni daftaringizda chizing: tomoni 7 sm kvadratning ikki qarama-qarshi uchidan radiusi 7 sm chorak yoylar chizing.`,
      steps: String.raw`<ol class="steps"><li>Barg faqat ikkita chorak yoy bilan chegaralangan; radiuslar ichkarida.</li><li>Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = 11$ sm.</li><li>Perimetr: $2 \cdot 11 = 22$ sm.</li><li>Tekshiruv chizmada: ikki yoy kvadratning qolgan ikki uchida tutashishi kerak.</li></ol>`,
      a: String.raw`22 sm`
    }
  ],
  homework: [
    { q: String.raw`Doira diametri 10 sm. Aylana uzunligini toping ($\pi = 3{,}14$ deb oling). Javobni santimetrda yozing.`, a: ["31.4", "31,4"] },
    { q: String.raw`Doira radiusi 4 sm. Aylana uzunligini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["25.12", "25,12"], hint: String.raw`Radius berilgan: $C = 2\pi r$.` },
    { q: String.raw`Doira diametri 14 sm. Aylana uzunligini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["44"] },
    { q: String.raw`Doira radiusi 21 m. Aylana uzunligini toping ($\pi = \frac{22}{7}$). Javobni metrda yozing.`, a: ["132"] },
    { q: String.raw`Jismning diametri 35 sm. Aylana uzunligini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["110"] },
    { q: String.raw`Jismning radiusi 40 sm. Aylana uzunligini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["251.2", "251,2"] },
    { q: String.raw`Jismning diametri 20,5 sm. Aylana uzunligini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["64.37", "64,37"] },
    { q: String.raw`Doira radiusi 0,5 m. Aylana uzunligini toping ($\pi = 3{,}14$). Javobni metrda yozing.`, a: ["3.14", "3,14"] },
    { q: String.raw`Doira diametri 2,5 dm. Aylana uzunligini toping ($\pi = 3{,}14$). Javobni detsimetrda yozing.`, a: ["7.85", "7,85"] },
    { q: String.raw`Aylana uzunligi 31,4 sm. Diametrini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["10"] },
    { q: String.raw`Aylana uzunligi 88 sm. Radiusini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["14"], hint: String.raw`Avval diametrni toping: $d = C : \pi$.` },
    { q: String.raw`Aylana uzunligi 62,8 m. Radiusini toping ($\pi = 3{,}14$). Javobni metrda yozing.`, a: ["10"] },
    { q: String.raw`Aylana diametri 2 marta oshirildi. Aylana uzunligi necha marta oshadi? Javobni natural son bilan yozing.`, a: ["2"] },
    { q: String.raw`Aylana radiusi 3 marta oshirildi. Aylana uzunligi necha marta oshadi? Javobni natural son bilan yozing.`, a: ["3"] },
    { q: String.raw`Doira diametri 12 sm. Yarim aylana yoyining uzunligini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["18.84", "18,84"] },
    { q: String.raw`Doira diametri 12 sm. Yarim doira perimetrini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["30.84", "30,84"], hint: String.raw`Perimetr = yarim aylana yoyi + diametr.` },
    { q: String.raw`Yarim doiraning diametri 35 sm. Perimetrini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["90"] },
    { q: String.raw`Yarim doiraning radiusi 22 m. Perimetrini toping ($\pi = 3{,}14$). Javobni metrda yozing.`, a: ["113.08", "113,08"] },
    { q: String.raw`Doira radiusi 14 m. Chorak aylana yoyining uzunligini toping ($\pi = \frac{22}{7}$). Javobni metrda yozing.`, a: ["22"] },
    { q: String.raw`Chorak doiraning radiusi 14 m. Perimetrini toping ($\pi = \frac{22}{7}$). Javobni metrda yozing.`, a: ["50"], hint: String.raw`Chorak doirani yoy va ikkita radius o'rab turadi.` },
    { q: String.raw`Chorak doiraning radiusi 5,5 sm. Perimetrini toping ($\pi = 3{,}14$). Javobni yuzdan birlar xonasigacha yaxlitlab, santimetrda yozing.`, a: ["19.64", "19,64"] },
    { q: String.raw`Shakl radiusi 7 sm bo'lgan aylananing $\frac{3}{4}$ qismi va ikki radiusdan iborat. Perimetrini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["47"] },
    { q: String.raw`Shakl radiusi 10 sm bo'lgan aylananing $\frac{3}{4}$ qismi va ikki radiusdan iborat. Perimetrini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["67.1", "67,1"] },
    { q: String.raw`Yarim doira perimetri 36 sm. Uning diametrini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["14"], hint: String.raw`Perimetr $= \frac{11}{7}d + d = \frac{18}{7}d$.` },
    { q: String.raw`Chorak doira perimetri 50 sm. Uning radiusini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["14"], hint: String.raw`Chorak yoy $= \frac{11}{7}r$, perimetr $= \frac{11}{7}r + 2r$.` },
    { q: String.raw`Ikkita bir xil chorak doira birlashib "barg" shaklini hosil qilgan (barg faqat ikki chorak yoy bilan chegaralangan). Har birining radiusi 14 sm. Barg perimetrini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["44"] },
    { q: String.raw`Tomoni 10 sm bo'lgan kvadratning bir tomoniga tashqi tomondan yarim doira yopishtirilgan (yarim doira diametri shu tomon). Hosil bo'lgan shakl perimetrini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["45.7", "45,7"], hint: String.raw`Kvadratning yopishtirilgan tomoni shakl ichida qoladi.` },
    { q: String.raw`Stadion yo'lagi ikkita 50 m li to'g'ri qism va ikki uchidagi diametri 20 m bo'lgan yarim aylanalardan iborat. Yo'lak uzunligini toping ($\pi = 3{,}14$). Javobni metrda yozing.`, a: ["162.8", "162,8"] },
    { q: String.raw`Velosiped g'ildiragining diametri 70 sm. G'ildirak 100 marta aylansa, velosiped necha metr yo'l bosadi ($\pi = \frac{22}{7}$)? Javobni metrda yozing.`, a: ["220"] },
    { q: String.raw`G'ildirak diametri 0,7 m. 1100 m yo'lni bosib o'tish uchun g'ildirak necha marta aylanadi ($\pi = \frac{22}{7}$)? Javobni natural son bilan yozing.`, a: ["500"] },
    { q: String.raw`Soatning minut mili 6 sm. Uning uchi 1 soatda necha santimetr yo'l bosadi ($\pi = 3{,}14$)? Javobni santimetrda yozing.`, a: ["37.68", "37,68"] },
    { q: String.raw`Soatning minut mili 10 sm. Uning uchi 15 daqiqada necha santimetr yo'l bosadi ($\pi = 3{,}14$)? Javobni santimetrda yozing.`, a: ["15.7", "15,7"], hint: String.raw`15 daqiqa — soatning to'rtdan biri.` },
    { q: String.raw`Diametri 14 m bo'lgan doira shaklidagi gulzor atrofi sim bilan ikki qator qilib o'raldi. Necha metr sim ketgan ($\pi = \frac{22}{7}$)? Javobni metrda yozing.`, a: ["88"] },
    { q: String.raw`Yer ekvatorini radiusi 6400 km bo'lgan aylana deb olaylik. Ekvator uzunligini toping ($\pi = 3{,}14$). Javobni kilometrda yozing.`, a: ["40192"] },
    { q: String.raw`Diametri 21 sm bo'lgan yog'och g'altakka arqon 20 marta o'ralgan. Arqon uzunligi necha metr ($\pi = \frac{22}{7}$)? Javobni metrda, o'nli kasr ko'rinishida yozing.`, a: ["13.2", "13,2"] },
    { q: String.raw`Sportchi radiusi 50 m bo'lgan aylana shaklidagi yo'lakda 3 marta aylanib yugurdi. U necha metr yugurgan ($\pi = 3{,}14$)? Javobni metrda yozing.`, a: ["942"] },
    { q: String.raw`★ Shakl diametri 20 sm bo'lgan katta yarim aylana va diametri 10 sm bo'lgan ikkita kichik yarim aylana bilan chegaralangan (kichik yarim aylanalar katta diametr bo'ylab ketma-ket turadi). Perimetrini toping ($\pi = 3{,}14$). Javobni santimetrda yozing.`, a: ["62.8", "62,8"] },
    { q: String.raw`★ Kvadratning tomoni 14 sm. Uning har bir uchidan radiusi 7 sm bo'lgan chorak yoy kvadrat ichiga chizilgan. Kvadrat ichida to'rtta yoy bilan chegaralangan (yulduzsimon) shaklning perimetrini toping ($\pi = \frac{22}{7}$). Javobni santimetrda yozing.`, a: ["44"], hint: String.raw`To'rtta chorak yoy birgalikda nechta to'liq aylanani tashkil qiladi?` },
    { q: String.raw`★ Yer ekvatori bo'ylab arqon tortilgan. Arqon 1 m uzaytirildi va Yer atrofida bir xil balandlikda ko'tarildi. Arqon yerdan qancha balandlikda turadi ($\pi = 3{,}14$)? Javobni metrda, yuzdan birlar xonasigacha yaxlitlab yozing.`, a: ["0.16", "0,16"], hint: String.raw`Aylana uzunligi 1 m ga oshsa, radius $1 : (2\pi)$ ga oshadi — Yer radiusi kerak emas!` },
    { q: String.raw`★ Arava old g'ildiragining diametri 0,7 m, orqa g'ildiragining diametri 1,4 m. Ma'lum masofada old g'ildirak orqa g'ildirakdan 100 marta ko'p aylandi. Bu masofa necha metr ($\pi = \frac{22}{7}$)? Javobni metrda yozing.`, a: ["440"], hint: String.raw`Old g'ildirak orqasidan 2 marta ko'p aylanadi.` }
  ],
  test: [
    {
      q: String.raw`Radiusi $r$ bo'lgan aylananing uzunligi qaysi formula bilan topiladi?`,
      o: [String.raw`$C = \pi r$`, String.raw`$C = 2\pi r$`, String.raw`$C = \pi r^2$`, String.raw`$C = 2r$`],
      c: 1,
      e: String.raw`$C = \pi d$, $d = 2r$, demak $C = 2\pi r$. $\pi r$ — yarim aylana, $\pi r^2$ — doira yuzi (keyingi dars).`
    },
    {
      q: String.raw`$\pi$ soni nimaga teng?`,
      o: [String.raw`Aylana uzunligining radiusga nisbatiga`, String.raw`Diametrning aylana uzunligiga nisbatiga`, String.raw`Aylana uzunligining diametrga nisbatiga`, String.raw`Radiusning diametrga nisbatiga`],
      c: 2,
      e: String.raw`Ta'rif bo'yicha $\pi = C : d \approx 3{,}14$. Radiusga nisbat $2\pi$ bo'lardi, radiusning diametrga nisbati esa $\frac{1}{2}$.`
    },
    {
      q: String.raw`Doira diametri 10 sm. Aylana uzunligi nechaga teng ($\pi = 3{,}14$)?`,
      o: [String.raw`31,4 sm`, String.raw`15,7 sm`, String.raw`62,8 sm`, String.raw`314 sm`],
      c: 0,
      e: String.raw`$C = \pi d = 3{,}14 \cdot 10 = 31{,}4$ sm. 62,8 — diametrni radius deb olish xatosi.`
    },
    {
      q: String.raw`Doira radiusi 7 sm. Aylana uzunligi nechaga teng ($\pi = \frac{22}{7}$)?`,
      o: [String.raw`22 sm`, String.raw`154 sm`, String.raw`88 sm`, String.raw`44 sm`],
      c: 3,
      e: String.raw`$C = 2 \cdot \frac{22}{7} \cdot 7 = 44$ sm. 22 — ikkiga ko'paytirish unutilgan; 154 — doira yuzi.`
    },
    {
      q: String.raw`Yarim doiraning diametri 14 sm. Uning perimetri nechaga teng ($\pi = \frac{22}{7}$)?`,
      o: [String.raw`22 sm`, String.raw`36 sm`, String.raw`50 sm`, String.raw`58 sm`],
      c: 1,
      e: String.raw`Yoy: $\frac{1}{2} \cdot \frac{22}{7} \cdot 14 = 22$ sm; perimetr $= 22 + 14 = 36$ sm. 22 — diametr qo'shilmagan.`
    },
    {
      q: String.raw`Chorak doiraning radiusi 10 sm. Uning perimetri nechaga teng ($\pi = 3{,}14$)?`,
      o: [String.raw`15,7 sm`, String.raw`25,7 sm`, String.raw`35,7 sm`, String.raw`31,4 sm`],
      c: 2,
      e: String.raw`Chorak yoy: $\frac{1}{4} \cdot 2 \cdot 3{,}14 \cdot 10 = 15{,}7$ sm; perimetr $= 15{,}7 + 10 + 10 = 35{,}7$ sm. 25,7 — faqat bitta radius qo'shilgan.`
    },
    {
      q: String.raw`Aylana uzunligi 125,6 m. Uning radiusi nechaga teng ($\pi = 3{,}14$)?`,
      o: [String.raw`40 m`, String.raw`20 m`, String.raw`10 m`, String.raw`62,8 m`],
      c: 1,
      e: String.raw`$d = 125{,}6 : 3{,}14 = 40$ m, $r = 40 : 2 = 20$ m. 40 — bu diametr.`
    },
    {
      q: String.raw`Aylana radiusi 5 sm ga oshirildi. Aylana uzunligi qanchaga oshadi ($\pi = 3{,}14$)?`,
      o: [String.raw`5 sm`, String.raw`15,7 sm`, String.raw`78,5 sm`, String.raw`31,4 sm`],
      c: 3,
      e: String.raw`$2\pi(r + 5) - 2\pi r = 2\pi \cdot 5 = 31{,}4$ sm — boshlang'ich radiusga bog'liq emas.`
    },
    {
      q: String.raw`G'ildirak diametri 60 sm. G'ildirak 200 marta aylanganda arava qancha yo'l bosadi ($\pi = 3{,}14$)?`,
      o: [String.raw`376,8 m`, String.raw`188,4 m`, String.raw`753,6 m`, String.raw`37,68 m`],
      c: 0,
      e: String.raw`Bir aylanish: $3{,}14 \cdot 60 = 188{,}4$ sm; 200 aylanish: $37\,680$ sm $= 376{,}8$ m. 753,6 — 60 ni radius deb olish xatosi.`
    },
    {
      q: String.raw`Stadion yo'lagi ikkita 80 m li to'g'ri qism va ikki uchidagi diametri 40 m bo'lgan yarim aylanalardan iborat. Yo'lak uzunligi qancha ($\pi = 3{,}14$)?`,
      o: [String.raw`205,6 m`, String.raw`365,6 m`, String.raw`285,6 m`, String.raw`222,8 m`],
      c: 2,
      e: String.raw`Ikki yarim aylana = bitta aylana: $3{,}14 \cdot 40 = 125{,}6$ m; to'g'ri qismlar $160$ m; jami $285{,}6$ m. 365,6 — ichki diametrlar ham qo'shilgan.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1) — \"Aylananing uzunligi\" va \"Yarim va chorak doira perimetri\" mavzulari, 134–144-betlar.",
    "Arximed. \"Doirani o'lchash haqida\" (Measurement of a Circle) — $3\\frac{10}{71} < \\pi < 3\\frac{1}{7}$ bahosi.",
    "G'iyosiddin Jamshid al-Koshiy. \"Aylana haqida risola\" (ar-Risola al-muhitiya), Samarqand, 1424.",
    "Petr Beckmann. \"A History of π\". New York: St. Martin's Press, 1971.",
    "Encyclopaedia Britannica: \"Pi\" maqolasi."
  ]
};
