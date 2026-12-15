// 22-dars: Haqiqiy sonlar ustida amallar
export default {
  n: 22,
  title: "Haqiqiy sonlar ustida amallar",
  book: "M7, 54",
  goals: [
    "Bu darsdan keyin siz manfiy oddiy kasrlar va aralash sonlarni qo'shish, ayirish, ko'paytirish va bo'lishni ishora qoidalari bilan birga bajara olasiz.",
    "Bu darsdan keyin siz manfiy o'nli kasrlar ustida to'rt amalni kalkulyatorsiz, vergulning o'rnini to'g'ri aniqlab bajara olasiz.",
    "Bu darsdan keyin siz bitta misolda oddiy va o'nli kasrlar aralash kelganda qaysi shaklga o'tishni tanlay olasiz.",
    "Bu darsdan keyin siz amallar tartibini (qavs, daraja va ildiz, ko'paytirish va bo'lish, qo'shish va ayirish) manfiy sonlar ishtirokida xatosiz qo'llay olasiz.",
    "Bu darsdan keyin siz irratsional sonlar qatnashgan ifodalarni soddalashtira, taqribiy hisoblay va harorat, chuqurlik, ulushga doir hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Haqiqiy sonlar — bosqichdagi barcha sonlar bitta oilada</h3>
<p>Bu dars "Manfiy va haqiqiy sonlar" bosqichining yakuniy darsi. Oldingi to'rt darsda biz manfiy sonlar va sonlar o'qi bilan tanishdik, butun sonlarni qo'shish, ayirish, ko'paytirish va bo'lishni o'rgandik, so'ngra ratsional, irratsional va haqiqiy sonlarni ajratishni bilib oldik. Endi esa eng muhim savolga javob beramiz: <b>bu sonlarning hammasi ustida amallar qanday bajariladi?</b></p>
<p>Yaxshi xabar shundaki, yangi qoida deyarli yo'q. Butun sonlar uchun o'rgangan ishora qoidalari oddiy kasrlar, o'nli kasrlar va hatto irratsional sonlar uchun ham aynan o'sha holicha ishlaydi. Kasrlar bilan ishlash usullari (umumiy maxraj, teskari kasr, vergulni surish) ham sizga avvaldan tanish. Bu darsda biz ularni birlashtiramiz: bitta misolda manfiy son ham, kasr ham, daraja ham, qavs ham uchraydi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Ratsional son</b> — $\frac{a}{b}$ ko'rinishida yoziladigan son, bu yerda $a$ va $b$ — butun sonlar, $b \ne 0$. Ratsional sonlar chekli yoki davriy o'nli kasr bilan yoziladi. <b>Irratsional son</b> — bunday yozib bo'lmaydigan son; u cheksiz davriy bo'lmagan o'nli kasrdir (masalan, $\sqrt{2}$, $\pi$). Ratsional va irratsional sonlar birgalikda <b>haqiqiy sonlar</b> deyiladi.</div>
<p>Sonlar to'plamlari bir-birining ichiga joylashadi: har bir natural son butun son, har bir butun son ratsional son, har bir ratsional son haqiqiy son. Buni qisqacha $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ deb yozishadi.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Ichma-ich joylashgan to'plamlar: natural, butun, ratsional, haqiqiy sonlar">
<rect x="10" y="10" width="540" height="280" rx="24" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="30" y="40" fill="currentColor" font-size="17" font-weight="700">R — haqiqiy sonlar</text>
<rect x="30" y="55" width="380" height="220" rx="20" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<text x="45" y="80" fill="currentColor" font-size="16" font-weight="700">Q — ratsional</text>
<rect x="50" y="95" width="250" height="165" rx="18" fill="none" stroke="var(--red)" stroke-width="2"/>
<text x="62" y="118" fill="currentColor" font-size="16" font-weight="700">Z — butun</text>
<rect x="70" y="135" width="140" height="110" rx="16" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="82" y="158" fill="currentColor" font-size="16" font-weight="700">N — natural</text>
<text x="90" y="200" fill="currentColor" font-size="16">1; 2; 7; 100</text>
<text x="225" y="175" fill="currentColor" font-size="16">0</text>
<text x="225" y="210" fill="currentColor" font-size="16">−5</text>
<text x="225" y="245" fill="currentColor" font-size="16">−12</text>
<text x="318" y="140" fill="currentColor" font-size="16">−3/4</text>
<text x="318" y="185" fill="currentColor" font-size="16">0,25</text>
<text x="318" y="230" fill="currentColor" font-size="16">1,(3)</text>
<text x="430" y="120" fill="currentColor" font-size="16">√2</text>
<text x="430" y="170" fill="currentColor" font-size="16">π</text>
<text x="430" y="220" fill="currentColor" font-size="16">−√5</text>
<text x="430" y="265" fill="currentColor" font-size="14">irratsional</text>
</svg><figcaption>Sonlar oilasi: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$. Tashqi halqadagi sonlar — irratsional.</figcaption></figure>

<h3>Ishora qoidalari — barcha haqiqiy sonlar uchun bir xil</h3>
<p>Avval butun sonlar uchun o'rgangan qoidalarni eslaymiz. Ular hech qanday o'zgarishsiz kasrlar va irratsional sonlarga ham o'tadi. Sonning <b>moduli</b> $|a|$ — sonlar o'qida shu sondan 0 gacha bo'lgan masofa: $|-2{,}5| = 2{,}5$, $|\frac{3}{4}| = \frac{3}{4}$.</p>
<table class="tbl">
<tr><th>Amal</th><th>Qoida</th><th>Butun son misoli</th><th>Kasr misoli</th></tr>
<tr><td>Bir xil ishorali sonlarni qo'shish</td><td>modullar qo'shiladi, umumiy ishora qo'yiladi</td><td>$(-3) + (-4) = -7$</td><td>$(-1{,}2) + (-0{,}5) = -1{,}7$</td></tr>
<tr><td>Har xil ishorali sonlarni qo'shish</td><td>kattasidan kichigi ayriladi, moduli katta sonning ishorasi olinadi</td><td>$5 + (-8) = -3$</td><td>$\frac{1}{2} + (-\frac{3}{4}) = -\frac{1}{4}$</td></tr>
<tr><td>Ayirish</td><td>ayriluvchiga qarama-qarshi son qo'shiladi</td><td>$8 - (-3) = 8 + 3 = 11$</td><td>$15{,}2 - (-4{,}33) = 19{,}53$</td></tr>
<tr><td>Ko'paytirish, bo'lish</td><td>ishoralar bir xil — musbat, har xil — manfiy</td><td>$(-5) \cdot (-6) = 30$</td><td>$(-\frac{2}{3}) \cdot \frac{3}{4} = -\frac{1}{2}$</td></tr>
</table>
<div class="box rule"><b>Qoida.</b> $a - b = a + (-b)$: ayirish — qarama-qarshi sonni qo'shishdir. Shuning uchun $-(-a) = a$. Ko'paytma va bo'linmada: $(+)\cdot(+) = (+)$, $(-)\cdot(-) = (+)$, $(+)\cdot(-) = (-)$, $(-)\cdot(+) = (-)$. Bo'lish uchun ham xuddi shunday.</div>
<div class="box tip"><b>Eslab qoling.</b> Bir nechta ko'paytuvchi bo'lsa, natijaning ishorasini <b>manfiy ko'paytuvchilar soni</b> hal qiladi: juft bo'lsa — musbat, toq bo'lsa — manfiy. Masalan, $(-1) \cdot (-2) \cdot (-3) = -6$ (uchta minus), $(-\frac{1}{2})^4 = \frac{1}{16}$ (to'rtta minus).</div>

<h3>Oddiy kasrlarni qo'shish va ayirish: umumiy maxraj va ishora qoidasi</h3>
<p>Manfiy kasrlarni qo'shish va ayirishda ikkita tanish ishni ketma-ket bajaramiz: avval ayirishni qarama-qarshi sonni qo'shishga almashtiramiz, keyin kasrlarni umumiy maxrajga keltiramiz. Umumiy maxraj sifatida maxrajlarning EKUKini olish qulay. Aralash son bo'lsa, uni oldindan noto'g'ri kasrga aylantiramiz: $-2\frac{3}{4} = -\frac{11}{4}$ (minus butun aralash songa tegishli!).</p>
<div class="box ex"><b>1-misol.</b> Hisoblang: $-\frac{5}{6} + \frac{3}{8}$.
<ol class="steps">
<li>EKUK$(6; 8) = 24$: $-\frac{5}{6} = -\frac{20}{24}$, $\frac{3}{8} = \frac{9}{24}$.</li>
<li>Ishoralar har xil: modullar ayirmasi $20 - 9 = 11$, moduli kattasi ($-\frac{20}{24}$) manfiy.</li>
<li>$-\frac{20}{24} + \frac{9}{24} = -\frac{11}{24}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{11}{24}$.</p></div>
<figure class="fig"><svg viewBox="0 0 560 130" role="img" aria-label="Sonlar o'qida minus 20/24 dan 9/24 o'ngga sakrash">
<line x1="20" y1="70" x2="540" y2="70" stroke="currentColor" stroke-width="2"/>
<polygon points="540,70 528,64 528,76" fill="currentColor"/>
<line x1="60" y1="62" x2="60" y2="78" stroke="currentColor" stroke-width="2"/><text x="60" y="102" text-anchor="middle" fill="currentColor" font-size="15">−1</text>
<line x1="480" y1="62" x2="480" y2="78" stroke="currentColor" stroke-width="2"/><text x="480" y="102" text-anchor="middle" fill="currentColor" font-size="15">0</text>
<circle cx="130" cy="70" r="7" fill="var(--red)"/><text x="130" y="122" text-anchor="middle" fill="currentColor" font-size="15">−20/24</text>
<circle cx="287.5" cy="70" r="7" fill="var(--blue2)"/><text x="287.5" y="122" text-anchor="middle" fill="currentColor" font-size="15">−11/24</text>
<path d="M130 60 Q208 5 287 60" fill="none" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="208" y="26" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">+9/24</text>
</svg><figcaption>$-\frac{20}{24}$ dan o'ngga $\frac{9}{24}$ qadam: natija hali ham 0 dan chapda, ya'ni manfiy.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> Kalkulyatorsiz hisoblang: $\frac{7}{8} - \left(-2\frac{3}{4}\right) + \left(-\frac{1}{3}\right)$.
<ol class="steps">
<li>Ayirishni qo'shishga almashtiramiz va aralash sonni kasrga aylantiramiz: $\frac{7}{8} + \frac{11}{4} - \frac{1}{3}$.</li>
<li>EKUK$(8; 4; 3) = 24$: $\frac{21}{24} + \frac{66}{24} - \frac{8}{24}$.</li>
<li>$\frac{21 + 66 - 8}{24} = \frac{79}{24} = 3\frac{7}{24}$.</li>
</ol>
<p><b>Javob:</b> $\frac{79}{24} = 3\frac{7}{24}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $-2\frac{3}{4}$ ni $-2 + \frac{3}{4}$ deb o'qish. Aslida $-2\frac{3}{4} = -\left(2 + \frac{3}{4}\right) = -2 - \frac{3}{4} = -\frac{11}{4}$. Minus butun songa ham, kasr qismiga ham tegishli.</div>

<h3>Ko'paytirish va bo'lish: maxrajlar tenglashtirilmaydi</h3>
<p>Kasrlarni ko'paytirishda suratni suratga, maxrajni maxrajga ko'paytiramiz; bo'lishda esa birinchi kasrni ikkinchisining <b>teskarisiga</b> ko'paytiramiz. Natijaning ishorasini oldindan aniqlab, keyin faqat modullar bilan ishlash qulay. Ko'paytirishdan oldin qisqartirish hisobni ancha yengillashtiradi.</p>
<div class="box rule"><b>Qoida.</b> $$\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (b, c, d \ne 0).$$ Kasrlarni ko'paytirish va bo'lish uchun ularni umumiy maxrajga keltirish shart emas.</div>
<div class="box ex"><b>3-misol.</b> Hisoblang: $-2\frac{2}{5} \cdot \frac{3}{4}$.
<ol class="steps">
<li>Ishora: manfiy · musbat = manfiy.</li>
<li>Aralash sonni kasrga aylantiramiz: $-\frac{12}{5} \cdot \frac{3}{4}$.</li>
<li>12 va 4 ni 4 ga qisqartiramiz: $-\frac{3 \cdot 3}{5 \cdot 1} = -\frac{9}{5} = -1\frac{4}{5}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{9}{5} = -1\frac{4}{5}$.</p></div>
<div class="box ex"><b>4-misol.</b> Hisoblang: $1\frac{7}{8} : 1\frac{2}{7}$.
<ol class="steps">
<li>$1\frac{7}{8} = \frac{15}{8}$, $1\frac{2}{7} = \frac{9}{7}$.</li>
<li>$\frac{9}{7}$ ning teskarisiga ko'paytiramiz: $\frac{15}{8} \cdot \frac{7}{9}$.</li>
<li>15 va 9 ni 3 ga qisqartiramiz: $\frac{5 \cdot 7}{8 \cdot 3} = \frac{35}{24} = 1\frac{11}{24}$.</li>
</ol>
<p><b>Javob:</b> $\frac{35}{24} = 1\frac{11}{24}$.</p></div>
<div class="box ex"><b>5-misol.</b> Hisoblang: $-\frac{2}{3} : \left(\frac{1}{2} - \left(-\frac{1}{3}\right)\right)$.
<ol class="steps">
<li>Avval qavs: $\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.</li>
<li>$-\frac{2}{3} : \frac{5}{6} = -\frac{2}{3} \cdot \frac{6}{5}$.</li>
<li>3 va 6 ni 3 ga qisqartiramiz: $-\frac{2 \cdot 2}{1 \cdot 5} = -\frac{4}{5}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{4}{5}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Manfiy sonning teskarisi ham manfiy: $-\frac{3}{5}$ ning teskarisi $-\frac{5}{3}$. Teskari son va qarama-qarshi sonni adashtirmang: $\frac{3}{5}$ ga qarama-qarshi son $-\frac{3}{5}$, teskari son esa $\frac{5}{3}$. Son va unga teskari sonning ko'paytmasi 1 ga, qarama-qarshi sonlarning yig'indisi 0 ga teng.</div>

<h3>O'nli kasrlarni qo'shish va ayirish: vergul tagma-tag</h3>
<p>O'nli kasrlarni ustun usulida qo'shish va ayirishda vergullarni bir ustunga qo'yamiz va kasr qismidagi raqamlar sonini nollar qo'shib tenglashtiramiz. Manfiy sonlar qatnashsa, avval ishora qoidasi bilan amalni aniqlaymiz: qo'shamizmi yoki ayiramizmi, natija qaysi ishorada bo'ladi.</p>
<figure class="fig"><svg viewBox="0 0 520 190" role="img" aria-label="47,300 dan 8,415 ni ustun usulida ayirish">
<text x="40" y="40" fill="currentColor" font-size="17">47,3 + (−8,415) = 47,3 − 8,415</text>
<text x="300" y="85" text-anchor="end" fill="currentColor" font-size="26" font-family="monospace">47,300</text>
<text x="190" y="85" fill="currentColor" font-size="26">−</text>
<text x="300" y="120" text-anchor="end" fill="currentColor" font-size="26" font-family="monospace">8,415</text>
<line x1="190" y1="132" x2="305" y2="132" stroke="currentColor" stroke-width="2"/>
<text x="300" y="165" text-anchor="end" fill="currentColor" font-size="26" font-family="monospace" font-weight="700">38,885</text>
<line x1="236" y1="58" x2="236" y2="172" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/>
<text x="330" y="80" fill="currentColor" font-size="15">ikkita 0 qo'shildi</text>
<text x="330" y="150" fill="currentColor" font-size="15">vergullar bir ustunda</text>
</svg><figcaption>Vergullar bir ustunda: kasr qismidagi xonalar soni nollar bilan tenglashtiriladi.</figcaption></figure>
<div class="box ex"><b>6-misol.</b> Hisoblang: a) $47{,}3 + (-8{,}415)$; b) $15{,}2 - (-4{,}33)$; d) $-6{,}75 - 2{,}5$.
<ol class="steps">
<li>a) Ishoralar har xil: $47{,}3 - 8{,}415 = 38{,}885$, natija musbat (47,3 ning moduli katta).</li>
<li>b) Manfiy sonni ayirish — musbat sonni qo'shish: $15{,}2 + 4{,}33 = 19{,}53$.</li>
<li>d) $-6{,}75 - 2{,}5 = -6{,}75 + (-2{,}5)$ — ikkala son manfiy: $-(6{,}75 + 2{,}5) = -9{,}25$.</li>
</ol>
<p><b>Javob:</b> a) $38{,}885$; b) $19{,}53$; d) $-9{,}25$.</p></div>

<h3>O'nli kasrlarni ko'paytirish va bo'lish: xonalarni sanaymiz, vergulni suramiz</h3>
<p><b>Ko'paytirish.</b> O'nli kasrlarni vergulga e'tibor bermay, butun sonlar kabi ko'paytiramiz. So'ng ko'paytmada o'ngdan boshlab shuncha raqamni vergul bilan ajratamiz, ko'paytuvchilarda verguldan keyin jami nechta raqam bo'lsa. Kerak bo'lsa, chapdan nol yozamiz. Ishorani ishora qoidasi bilan alohida qo'yamiz.</p>
<div class="box ex"><b>7-misol.</b> Hisoblang: a) $3{,}2 \cdot 4{,}7$; b) $1{,}348 \cdot (-0{,}02)$.
<ol class="steps">
<li>a) $32 \cdot 47 = 1504$. Verguldan keyin $1 + 1 = 2$ ta raqam: $15{,}04$.</li>
<li>b) Ishora: musbat · manfiy = manfiy. $1348 \cdot 2 = 2696$.</li>
<li>Verguldan keyin $3 + 2 = 5$ ta raqam kerak: $0{,}02696$. Demak, $1{,}348 \cdot (-0{,}02) = -0{,}02696$.</li>
</ol>
<p><b>Javob:</b> a) $15{,}04$; b) $-0{,}02696$.</p></div>
<p><b>Bo'lish.</b> O'nli kasrga bo'lishda bo'luvchini butun songa aylantiramiz: bo'luvchi va bo'linuvchida vergulni <b>bir xil</b> xona o'ngga suramiz (bu ularni 10, 100, 1000, … ga ko'paytirish, bo'linma o'zgarmaydi). Keyin natural songa bo'lgandek bo'lamiz.</p>
<div class="box ex"><b>8-misol.</b> Hisoblang: a) $(-3{,}27) : 0{,}3$; b) $(-0{,}9628) : (-0{,}004)$.
<ol class="steps">
<li>a) Ishora: manfiy : musbat = manfiy. Vergulni 1 xona suramiz: $32{,}7 : 3 = 10{,}9$. Javob: $-10{,}9$.</li>
<li>b) Ishora: manfiy : manfiy = musbat. Vergulni 3 xona suramiz: $0{,}9628 : 0{,}004 = 962{,}8 : 4$.</li>
<li>$962{,}8 : 4 = 240{,}7$.</li>
</ol>
<p><b>Javob:</b> a) $-10{,}9$; b) $240{,}7$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $0{,}3 \cdot 0{,}2 = 0{,}6$ deb yozish. To'g'risi: $3 \cdot 2 = 6$, verguldan keyin $1 + 1 = 2$ ta raqam bo'lishi kerak, ya'ni $0{,}06$. Tekshirish: ikkala son 1 dan kichik, ko'paytma esa har biridan kichik bo'lishi kerak.</div>

<h3>Oddiy va o'nli kasr bir misolda: bitta shaklga keltiramiz</h3>
<p>Ko'pincha bitta ifodada ham oddiy, ham o'nli kasrlar uchraydi. Bunday holda hammasini bir shaklga keltiramiz. Qaysi shaklni tanlash kerak?</p>
<ul>
<li>Agar oddiy kasrlar maxraji faqat 2 va 5 dan tashkil topgan bo'lsa ($\frac{1}{2}, \frac{3}{4}, \frac{2}{5}, \frac{7}{20}$), ular chekli o'nli kasrga aylanadi — <b>o'nli kasrga</b> o'tish mumkin.</li>
<li>Agar maxrajda 3, 7, 9, 11 kabi ko'paytuvchilar bo'lsa ($\frac{1}{3} = 0{,}(3)$, $\frac{5}{6} = 0{,}8(3)$), o'nli kasr cheksiz davriy bo'ladi — <b>oddiy kasrga</b> o'tamiz.</li>
<li>Ko'paytirish va bo'lishda oddiy kasr ko'pincha qulayroq: qisqartirish mumkin.</li>
</ul>
<table class="tbl">
<tr><th>O'nli kasr</th><th>0,5</th><th>0,25</th><th>0,75</th><th>0,2</th><th>0,4</th><th>0,6</th><th>0,125</th><th>1,25</th></tr>
<tr><td>Oddiy kasr</td><td>$\frac{1}{2}$</td><td>$\frac{1}{4}$</td><td>$\frac{3}{4}$</td><td>$\frac{1}{5}$</td><td>$\frac{2}{5}$</td><td>$\frac{3}{5}$</td><td>$\frac{1}{8}$</td><td>$\frac{5}{4}$</td></tr>
</table>
<div class="box ex"><b>9-misol.</b> Hisoblang: $0{,}6 - \frac{5}{6}$.
<ol class="steps">
<li>$\frac{5}{6} = 0{,}8333\ldots$ — davriy kasr, shuning uchun oddiy kasrga o'tamiz: $0{,}6 = \frac{3}{5}$.</li>
<li>EKUK$(5; 6) = 30$: $\frac{18}{30} - \frac{25}{30} = -\frac{7}{30}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{7}{30}$.</p></div>
<div class="box ex"><b>10-misol.</b> Hisoblang: $1{,}25 \cdot \left(-\frac{4}{5}\right) + 0{,}5$.
<ol class="steps">
<li>$1{,}25 = \frac{5}{4}$, shuning uchun $\frac{5}{4} \cdot \left(-\frac{4}{5}\right) = -1$ (teskari sonlar ko'paytmasi, ishorasi minus).</li>
<li>$-1 + 0{,}5 = -0{,}5$.</li>
</ol>
<p><b>Javob:</b> $-0{,}5$.</p></div>

<h3>Amallar tartibi: qavs, daraja va ildiz, ko'paytirish va bo'lish, qo'shish va ayirish</h3>
<p>Murakkab ifodalarda amallar qat'iy tartibda bajariladi. Bu tartib butun dunyoda bir xil, shuning uchun har kim bir ifodani hisoblasa, bir xil javob oladi.</p>
<ol>
<li><b>Qavslar</b> ichidagi amallar; bir necha qavs bo'lsa, ichkisidan boshlanadi.</li>
<li><b>Daraja va ildizlar.</b></li>
<li><b>Ko'paytirish va bo'lish</b> — chapdan o'ngga, uchragan tartibda.</li>
<li><b>Qo'shish va ayirish</b> — chapdan o'ngga, uchragan tartibda.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Amallar tartibi zinapoyasi: qavs, daraja va ildiz, ko'paytirish va bo'lish, qo'shish va ayirish">
<rect x="20" y="20" width="200" height="40" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)" stroke-width="2"/>
<text x="120" y="46" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">1. ( ) qavslar</text>
<rect x="110" y="70" width="220" height="40" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)" stroke-width="2"/>
<text x="220" y="96" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">2. a², √a daraja, ildiz</text>
<rect x="200" y="120" width="220" height="40" rx="8" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="310" y="146" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">3. · va : (chapdan)</text>
<rect x="290" y="170" width="250" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="415" y="196" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">4. + va − (chapdan)</text>
</svg><figcaption>Zinapoyadan pastga tushamiz: yuqoridagi amal birinchi bajariladi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Hisoblang: $-7 + 3^2 \cdot (5 - 7)$.
<ol class="steps">
<li>Qavs: $5 - 7 = -2$.</li>
<li>Daraja: $3^2 = 9$.</li>
<li>Ko'paytirish: $9 \cdot (-2) = -18$.</li>
<li>Qo'shish: $-7 + (-18) = -25$.</li>
</ol>
<p><b>Javob:</b> $-25$.</p></div>
<div class="box ex"><b>12-misol.</b> Hisoblang: $\dfrac{(-2)^3 + 4 \cdot 1{,}5}{-0{,}5}$.
<ol class="steps">
<li>Kasr chizig'i qavs vazifasini bajaradi: avval surat, keyin bo'lish.</li>
<li>Surat: $(-2)^3 = -8$, $4 \cdot 1{,}5 = 6$, $-8 + 6 = -2$.</li>
<li>$-2 : (-0{,}5) = 4$ (ikkala son manfiy — natija musbat).</li>
</ol>
<p><b>Javob:</b> $4$.</p></div>
<div class="box ex"><b>13-misol.</b> Hisoblang: $-\frac{1}{2} + \left(\frac{1}{3} - \frac{5}{6}\right)^2 : \frac{3}{4}$.
<ol class="steps">
<li>Qavs: $\frac{2}{6} - \frac{5}{6} = -\frac{3}{6} = -\frac{1}{2}$.</li>
<li>Daraja: $\left(-\frac{1}{2}\right)^2 = \frac{1}{4}$ (juft daraja — musbat).</li>
<li>Bo'lish: $\frac{1}{4} : \frac{3}{4} = \frac{1}{4} \cdot \frac{4}{3} = \frac{1}{3}$.</li>
<li>Qo'shish: $-\frac{1}{2} + \frac{1}{3} = -\frac{3}{6} + \frac{2}{6} = -\frac{1}{6}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{1}{6}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $-3^2$ va $(-3)^2$ — har xil sonlar! $-3^2 = -(3 \cdot 3) = -9$, chunki daraja faqat 3 ga tegishli, minus esa keyin qo'yiladi. $(-3)^2 = (-3) \cdot (-3) = 9$. Xuddi shunday, $-\left(\frac{1}{2}\right)^2 = -\frac{1}{4}$, lekin $\left(-\frac{1}{2}\right)^2 = \frac{1}{4}$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $12 : 4 \cdot 3$ ni $12 : 12 = 1$ deb hisoblash. Ko'paytirish va bo'lish bir pog'onada turadi, shuning uchun chapdan o'ngga bajariladi: $12 : 4 = 3$, $3 \cdot 3 = 9$.</div>

<h3>Qulay hisoblash: amallar xossalari ishga tushadi</h3>
<p>Qo'shish va ko'paytirishning o'rin almashtirish, guruhlash va taqsimot xossalari barcha haqiqiy sonlar uchun o'rinli. Ular yordamida ko'p hisoblarni og'zaki bajarish mumkin.</p>
<div class="box rule"><b>Qoida.</b> $a + b = b + a$, $\;a \cdot b = b \cdot a$, $\;(a + b) + c = a + (b + c)$, $\;(a \cdot b) \cdot c = a \cdot (b \cdot c)$, $\;a \cdot (b + c) = a \cdot b + a \cdot c$.</div>
<div class="box ex"><b>14-misol.</b> Qulay usulda hisoblang: a) $0{,}25 \cdot (-37) \cdot 4$; b) $-\frac{3}{7} \cdot 2{,}6 + \left(-\frac{3}{7}\right) \cdot 4{,}4$.
<ol class="steps">
<li>a) O'rin almashtiramiz: $(0{,}25 \cdot 4) \cdot (-37) = 1 \cdot (-37) = -37$.</li>
<li>b) Umumiy ko'paytuvchini qavsdan chiqaramiz: $-\frac{3}{7} \cdot (2{,}6 + 4{,}4) = -\frac{3}{7} \cdot 7 = -3$.</li>
</ol>
<p><b>Javob:</b> a) $-37$; b) $-3$.</p></div>

<h3>Irratsional sonlar ishtirokidagi amallar</h3>
<p>Irratsional sonlarni aniq o'nli kasr bilan yozib bo'lmaydi, shuning uchun ular bilan ikki xil ishlaymiz: yoki <b>aniq</b> (ildiz belgisi bilan) soddalashtiramiz, yoki <b>taqribiy</b> qiymatini olib hisoblaymiz. Masalan, $\sqrt{2} \approx 1{,}414$, $\sqrt{3} \approx 1{,}732$, $\pi \approx 3{,}14$.</p>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Birlik kvadratning diagonali sonlar o'qiga ko'chirilib, ildiz ikki nuqtasi hosil qilinadi">
<line x1="20" y1="170" x2="540" y2="170" stroke="currentColor" stroke-width="2"/>
<polygon points="540,170 528,164 528,176" fill="currentColor"/>
<line x1="100" y1="162" x2="100" y2="178" stroke="currentColor" stroke-width="2"/><text x="100" y="200" text-anchor="middle" fill="currentColor" font-size="16">0</text>
<line x1="260" y1="162" x2="260" y2="178" stroke="currentColor" stroke-width="2"/><text x="260" y="200" text-anchor="middle" fill="currentColor" font-size="16">1</text>
<line x1="420" y1="162" x2="420" y2="178" stroke="currentColor" stroke-width="2"/><text x="420" y="200" text-anchor="middle" fill="currentColor" font-size="16">2</text>
<rect x="100" y="10" width="160" height="160" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/>
<line x1="100" y1="170" x2="260" y2="10" stroke="var(--red)" stroke-width="3"/>
<path d="M260 10 A226 226 0 0 1 326 170" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="326" cy="170" r="7" fill="var(--red)"/>
<text x="326" y="200" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">√2 ≈ 1,414</text>
<text x="170" y="80" fill="currentColor" font-size="16">√2</text>
</svg><figcaption>Tomoni 1 bo'lgan kvadrat diagonali $\sqrt{2}$ ga teng. Sirkul bilan uni sonlar o'qiga ko'chirsak, $\sqrt{2}$ nuqtasi 1 va 2 orasiga tushadi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> $a \ge 0$, $b \ge 0$ bo'lsa: $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$, $\;(\sqrt{a})^2 = a$. Ratsional son bilan irratsional sonning yig'indisi va ayirmasi — irratsional; noldan farqli ratsional son bilan irratsional sonning ko'paytmasi va bo'linmasi ham irratsional.</div>
<div class="box ex"><b>15-misol.</b> a) $\sqrt{3} \cdot \sqrt{12}$; b) $\sqrt{2} + \sqrt{2}$; d) $\sqrt{2} + \sqrt{3}$ ni yuzdan birgacha aniqlikda toping.
<ol class="steps">
<li>a) $\sqrt{3} \cdot \sqrt{12} = \sqrt{36} = 6$ — ikkita irratsional sonning ko'paytmasi ratsional chiqdi!</li>
<li>b) $\sqrt{2} + \sqrt{2} = 2\sqrt{2} \approx 2 \cdot 1{,}414 = 2{,}828 \approx 2{,}83$ — irratsional.</li>
<li>d) $\sqrt{2} + \sqrt{3} \approx 1{,}414 + 1{,}732 = 3{,}146 \approx 3{,}15$.</li>
</ol>
<p><b>Javob:</b> a) $6$; b) $2\sqrt{2} \approx 2{,}83$; d) $\approx 3{,}15$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ikkita irratsional sonning yig'indisi yoki ko'paytmasi ratsional ham bo'lishi mumkin: $\sqrt{2} + (-\sqrt{2}) = 0$, $\sqrt{2} \cdot \sqrt{8} = 4$. Shuning uchun "irratsional + irratsional = irratsional" degan qoida <b>yo'q</b>. Taqribiy hisobda yaxlitlashni eng oxirida bajaring.</div>

<h3>Kalkulyator — tekshiruvchi yordamchi</h3>
<p>Uzun hisoblarni kalkulyatorda tekshirish foydali. Ilmiy kalkulyatorda manfiy son uchun alohida $(-)$ tugmasi bor (ayirish tugmasidan farq qiladi), $x^2$, $x^3$ va $\sqrt{\ }$ tugmalari, kasr kiritish tugmasi hamda S⇔D tugmasi bor. S⇔D tugmasi javobni oddiy kasr va o'nli kasr ko'rinishlari orasida almashtiradi.</p>
<div class="box ex"><b>16-misol.</b> Kalkulyatorda hisoblang: $(-8) \cdot (-3) : (-6)^2$.
<ol class="steps">
<li>Tugmalar: ( (−) 8 ) × ( (−) 3 ) ÷ ( (−) 6 ) $x^2$ =.</li>
<li>Ekranda $\frac{2}{3}$; S⇔D bosilsa — $0{,}6666666667$.</li>
<li>Qo'lda tekshiramiz: $(-8) \cdot (-3) = 24$, $(-6)^2 = 36$, $24 : 36 = \frac{2}{3}$ ✓.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{3} \approx 0{,}667$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kalkulyatorga $-6^2$ deb kiritish: kalkulyator ham amallar tartibiga bo'ysunadi va $-36$ chiqaradi. Manfiy sonni darajaga ko'tarishda uni qavsga oling: $(-6)^2 = 36$.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Odatiy maktab kalkulyatori $10^{100}$ dan katta sonlarni ko'rsata olmaydi. $3^{200} \approx 2{,}66 \cdot 10^{95}$ ni u hali ko'rsatadi, $3^{300}$ ni hisoblashda esa xato (Math ERROR) beradi. Kalkulyator ham cheksiz emas — matematik qoidalarni bilish shuning uchun kerak.</div>

<h3>Hayotiy masalalar: harorat, chuqurlik, ulush</h3>
<p>Manfiy sonlar va kasrlar kundalik hayotda doim birga keladi: harorat, dengiz sathiga nisbatan balandlik, bankdagi balans va qarz, umumiy ishning ulushlari.</p>
<div class="box ex"><b>17-misol.</b> Ertalab termometr $-2{,}5\ ^\circ$C ni ko'rsatdi. Har soatda harorat $1{,}5\ ^\circ$C ga ko'tarildi. 4 soatdan keyin harorat qancha bo'ldi?
<ol class="steps">
<li>4 soatda ko'tarilish: $4 \cdot 1{,}5 = 6\ ^\circ$C.</li>
<li>$-2{,}5 + 6 = 3{,}5\ ^\circ$C.</li>
</ol>
<p><b>Javob:</b> $3{,}5\ ^\circ$C.</p></div>
<div class="box ex"><b>18-misol.</b> Samolyot dengiz sathidan $2{,}4$ km balandlikda, suv osti kemasi esa $-0{,}35$ km da (dengiz sathidan 0,35 km pastda). Ular orasidagi masofa (balandliklar farqi) qancha?
<ol class="steps">
<li>Farq — kattadan kichikni ayirish: $2{,}4 - (-0{,}35)$.</li>
<li>$2{,}4 + 0{,}35 = 2{,}75$ km.</li>
</ol>
<p><b>Javob:</b> $2{,}75$ km.</p></div>
<div class="box ex"><b>19-misol.</b> Konferensiya ishtirokchilarining $\frac{1}{4}$ qismi 15 yoshdan kichik, $\frac{1}{5}$ qismi 20 yoshdan katta. 20 yoshdan kattalarning $\frac{4}{7}$ qismi ayollar. a) 15 va 20 yosh oralig'idagilar ulushini; b) 20 yoshdan katta erkaklar ulushini toping.
<ol class="steps">
<li>a) Butun — 1: $1 - \frac{1}{4} - \frac{1}{5} = \frac{20 - 5 - 4}{20} = \frac{11}{20}$.</li>
<li>b) 20 yoshdan kattalar ichida erkaklar: $1 - \frac{4}{7} = \frac{3}{7}$.</li>
<li>Butun ishtirokchilarga nisbatan: $\frac{1}{5} \cdot \frac{3}{7} = \frac{3}{35}$.</li>
</ol>
<p><b>Javob:</b> a) $\frac{11}{20}$; b) $\frac{3}{35}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> "Qismining qismi" — ko'paytirish: $\frac{1}{5}$ ning $\frac{3}{7}$ qismi $= \frac{1}{5} \cdot \frac{3}{7}$. "Qolgan qism" — 1 dan ayirish. Harorat yoki balandlik "farqi" — kattasidan kichigini ayirish, manfiy son ayrilsa, modullar qo'shiladi.</div>

<h3>Ko'p uchraydigan xatolar ro'yxati</h3>
<ul>
<li>$-2\frac{1}{3}$ ni $-2 + \frac{1}{3}$ deb o'qish (to'g'risi: $-\frac{7}{3}$).</li>
<li>$-3^2 = 9$ deb yozish (to'g'risi: $-9$; $(-3)^2 = 9$).</li>
<li>Ko'paytmada vergulni noto'g'ri qo'yish: $0{,}3 \cdot 0{,}2 = 0{,}06$, $0{,}6$ emas.</li>
<li>Bo'lishda vergulni faqat bo'luvchida surish (bo'linuvchida ham shuncha xona surish kerak).</li>
<li>Ko'paytirish va bo'lishda maxrajlarni keraksiz tenglashtirish yoki qo'shishda surat va maxrajlarni alohida qo'shish: $\frac{1}{2} + \frac{1}{3} \ne \frac{2}{5}$.</li>
<li>Ko'paytirish va bo'lishni chapdan o'ngga emas, "ko'paytirish birinchi" deb bajarish.</li>
<li>Manfiy ko'paytuvchilar sonini sanamay, ishorani yo'qotish.</li>
</ul>

<h3>Xulosa</h3>
<ul>
<li>Butun sonlar uchun ishora qoidalari barcha haqiqiy sonlar (oddiy kasr, o'nli kasr, irratsional son) uchun ham o'rinli.</li>
<li>Qo'shish va ayirish: ayirishni qarama-qarshi sonni qo'shishga almashtiring, kasrlarni umumiy maxrajga (EKUK) keltiring.</li>
<li>Ko'paytirish va bo'lish: avval ishorani aniqlang, $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$, maxrajlar tenglashtirilmaydi, oldin qisqartiring.</li>
<li>O'nli kasrlar: qo'shishda vergul tagma-tag; ko'paytirishda verguldan keyingi raqamlar sanaladi; bo'lishda vergul ikkala sonda bir xil xona suriladi.</li>
<li>Oddiy va o'nli kasr aralashsa — bitta shaklga o'ting; davriy kasr chiqsa, oddiy kasrni tanlang.</li>
<li>Amallar tartibi: qavs → daraja va ildiz → ko'paytirish va bo'lish (chapdan o'ngga) → qo'shish va ayirish (chapdan o'ngga). $-a^2 \ne (-a)^2$.</li>
<li>Irratsional sonlar: $\sqrt{a} \cdot \sqrt{b} = \sqrt{ab}$, $(\sqrt{a})^2 = a$; taqribiy hisobda yaxlitlash eng oxirida.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Hisoblang: $-\frac{2}{3} + \frac{3}{4}$.`,
      steps: String.raw`<ol class="steps"><li>EKUK$(3; 4) = 12$: $-\frac{8}{12} + \frac{9}{12}$.</li><li>Ishoralar har xil, moduli kattasi musbat: $\frac{9 - 8}{12} = \frac{1}{12}$.</li></ol>`,
      a: String.raw`$\frac{1}{12}$`
    },
    {
      q: String.raw`Hisoblang: $\frac{5}{6} - \left(-1\frac{1}{2}\right) + \left(-\frac{3}{4}\right)$.`,
      steps: String.raw`<ol class="steps"><li>Ayirishni qo'shishga almashtiramiz: $\frac{5}{6} + \frac{3}{2} - \frac{3}{4}$.</li><li>EKUK$(6; 2; 4) = 12$: $\frac{10}{12} + \frac{18}{12} - \frac{9}{12}$.</li><li>$\frac{10 + 18 - 9}{12} = \frac{19}{12} = 1\frac{7}{12}$.</li></ol>`,
      a: String.raw`$\frac{19}{12} = 1\frac{7}{12}$`
    },
    {
      q: String.raw`Hisoblang: $-2\frac{2}{5} \cdot \frac{5}{8}$.`,
      steps: String.raw`<ol class="steps"><li>Ishora: manfiy · musbat = manfiy.</li><li>$-\frac{12}{5} \cdot \frac{5}{8}$: 5 va 5 ni, 12 va 8 ni 4 ga qisqartiramiz.</li><li>$-\frac{3 \cdot 1}{1 \cdot 2} = -\frac{3}{2} = -1\frac{1}{2}$.</li></ol>`,
      a: String.raw`$-\frac{3}{2} = -1{,}5$`
    },
    {
      q: String.raw`Hisoblang: $1\frac{1}{5} : \left(-2\frac{2}{5}\right)$.`,
      steps: String.raw`<ol class="steps"><li>Ishora: musbat : manfiy = manfiy.</li><li>$\frac{6}{5} : \frac{12}{5} = \frac{6}{5} \cdot \frac{5}{12} = \frac{6}{12} = \frac{1}{2}$.</li><li>Javob: $-\frac{1}{2}$.</li></ol>`,
      a: String.raw`$-\frac{1}{2}$`
    },
    {
      q: String.raw`Hisoblang: $25{,}6 + (-9{,}375)$.`,
      steps: String.raw`<ol class="steps"><li>Ishoralar har xil, moduli kattasi musbat: $25{,}6 - 9{,}375$.</li><li>Vergullar tagma-tag: $25{,}600 - 9{,}375 = 16{,}225$.</li></ol>`,
      a: String.raw`$16{,}225$`
    },
    {
      q: String.raw`Hisoblang: $(-1{,}25) \cdot 0{,}08$.`,
      steps: String.raw`<ol class="steps"><li>Ishora: manfiy.</li><li>$125 \cdot 8 = 1000$; verguldan keyin $2 + 2 = 4$ ta raqam: $0{,}1000 = 0{,}1$.</li><li>Javob: $-0{,}1$.</li></ol>`,
      a: String.raw`$-0{,}1$`
    },
    {
      q: String.raw`Hisoblang: $(-0{,}756) : (-0{,}012)$.`,
      steps: String.raw`<ol class="steps"><li>Ishora: manfiy : manfiy = musbat.</li><li>Vergulni ikkala sonda 3 xona suramiz: $756 : 12$.</li><li>$756 : 12 = 63$.</li></ol>`,
      a: String.raw`$63$`
    },
    {
      q: String.raw`Hisoblang: $-5 + 2^3 \cdot (4 - 6)$.`,
      steps: String.raw`<ol class="steps"><li>Qavs: $4 - 6 = -2$.</li><li>Daraja: $2^3 = 8$.</li><li>Ko'paytirish: $8 \cdot (-2) = -16$.</li><li>Qo'shish: $-5 + (-16) = -21$.</li></ol>`,
      a: String.raw`$-21$`
    },
    {
      q: String.raw`Hisoblang: $0{,}5 - \frac{2}{3} \cdot (-1{,}5)^2$.`,
      steps: String.raw`<ol class="steps"><li>Daraja: $(-1{,}5)^2 = 2{,}25 = \frac{9}{4}$.</li><li>Ko'paytirish: $\frac{2}{3} \cdot \frac{9}{4} = \frac{18}{12} = \frac{3}{2}$.</li><li>Ayirish: $\frac{1}{2} - \frac{3}{2} = -1$.</li></ol>`,
      a: String.raw`$-1$`
    },
    {
      q: String.raw`Qulay usulda hisoblang: $-\frac{5}{9} \cdot 3{,}7 + \left(-\frac{5}{9}\right) \cdot 5{,}3$.`,
      steps: String.raw`<ol class="steps"><li>Umumiy ko'paytuvchini qavsdan chiqaramiz: $-\frac{5}{9} \cdot (3{,}7 + 5{,}3)$.</li><li>$3{,}7 + 5{,}3 = 9$.</li><li>$-\frac{5}{9} \cdot 9 = -5$.</li></ol>`,
      a: String.raw`$-5$`
    },
    {
      q: String.raw`Ertalab harorat $-3{,}8\ ^\circ$C edi. Tushgacha $6{,}5\ ^\circ$C ga ko'tarildi, kechga esa $4{,}2\ ^\circ$C ga pasaydi. Kechki harorat qancha?`,
      steps: String.raw`<ol class="steps"><li>Tush: $-3{,}8 + 6{,}5 = 2{,}7\ ^\circ$C.</li><li>Kech: $2{,}7 - 4{,}2 = -1{,}5\ ^\circ$C.</li></ol>`,
      a: String.raw`$-1{,}5\ ^\circ$C`
    },
    {
      q: String.raw`Kutubxonadagi kitoblarning $\frac{2}{5}$ qismi badiiy, $\frac{1}{3}$ qismi ilmiy, qolgani darsliklar. Badiiy kitoblarning $\frac{3}{8}$ qismi o'zbek tilida. a) Darsliklar ulushini; b) o'zbek tilidagi badiiy kitoblarning barcha kitoblardagi ulushini toping.`,
      steps: String.raw`<ol class="steps"><li>a) $1 - \frac{2}{5} - \frac{1}{3} = \frac{15 - 6 - 5}{15} = \frac{4}{15}$.</li><li>b) "Qismining qismi" — ko'paytiramiz: $\frac{2}{5} \cdot \frac{3}{8} = \frac{6}{40} = \frac{3}{20}$.</li></ol>`,
      a: String.raw`a) $\frac{4}{15}$; b) $\frac{3}{20}$`
    }
  ],
  homework: [
    { q: String.raw`Hisoblang: $-\frac{3}{4} + \frac{5}{6}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/12"] },
    { q: String.raw`Hisoblang: $\frac{2}{5} - \frac{7}{10}$. Javobni qisqarmas kasr ko'rinishida yozing (manfiy bo'lsa, minus bilan: masalan -3/4).`, a: ["-3/10", "-0,3"] },
    { q: String.raw`Hisoblang: $1\frac{1}{3} - \left(-2\frac{1}{4}\right)$. Javobni noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["43/12"], hint: String.raw`Manfiy sonni ayirish — musbat sonni qo'shish.` },
    { q: String.raw`Hisoblang: $-2\frac{1}{2} + 1\frac{5}{6}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["-2/3"] },
    { q: String.raw`Hisoblang: $-\frac{6}{7} \cdot \frac{14}{9}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["-4/3"], hint: String.raw`Ko'paytirishdan oldin qisqartiring.` },
    { q: String.raw`Hisoblang: $\left(-1\frac{1}{5}\right) \cdot \left(-2\frac{1}{2}\right)$.`, a: ["3"] },
    { q: String.raw`Hisoblang: $-\frac{5}{8} : \frac{15}{16}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["-2/3"] },
    { q: String.raw`Hisoblang: $\left(-3\frac{1}{3}\right) : \left(-1\frac{1}{9}\right)$.`, a: ["3"] },
    { q: String.raw`Hisoblang: $\left(-\frac{1}{2}\right)^3$. Javobni kasr ko'rinishida yozing.`, a: ["-1/8", "-0,125"], hint: String.raw`Toq darajada manfiy sonning ishorasi saqlanadi.` },
    { q: String.raw`Hisoblang: $-4{,}7 + 2{,}35$.`, a: ["-2,35"] },
    { q: String.raw`Hisoblang: $3{,}2 - (-5{,}08)$.`, a: ["8,28"] },
    { q: String.raw`Hisoblang: $(-0{,}6) \cdot 0{,}15$.`, a: ["-0,09"], hint: String.raw`Verguldan keyingi raqamlarni sanang: 1 + 2.` },
    { q: String.raw`Hisoblang: $(-7{,}2) : 0{,}09$.`, a: ["-80"] },
    { q: String.raw`Hisoblang: $(-2{,}4) \cdot (-0{,}05)$.`, a: ["0,12"] },
    { q: String.raw`Hisoblang: $0{,}75 - \frac{5}{6}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["-1/12"], hint: String.raw`$\frac{5}{6}$ davriy o'nli kasr bo'ladi, shuning uchun 0,75 ni oddiy kasrga aylantiring.` },
    { q: String.raw`Hisoblang: $\frac{3}{8} : (-0{,}25)$. Javobni qisqarmas kasr yoki o'nli kasr ko'rinishida yozing.`, a: ["-3/2", "-1,5"] },
    { q: String.raw`Hisoblang: $-6 + 4 \cdot (-3)$.`, a: ["-18"] },
    { q: String.raw`Hisoblang: $(-2)^3 - 3^2$.`, a: ["-17"] },
    { q: String.raw`Hisoblang: $-3^2 + (-3)^2$.`, a: ["0"], hint: String.raw`$-3^2$ da daraja faqat 3 ga tegishli.` },
    { q: String.raw`Hisoblang: $\left(\frac{1}{2} - \frac{5}{6}\right) : \left(-\frac{2}{3}\right)$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/2", "0,5"] },
    { q: String.raw`Hisoblang: $-\frac{3}{4} + \frac{1}{2} \cdot \left(-\frac{1}{3}\right)^2$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["-25/36"], hint: String.raw`Tartib: daraja, ko'paytirish, keyin qo'shish.` },
    { q: String.raw`Hisoblang: $2{,}5 - 4 \cdot (0{,}3 - 1{,}1)$.`, a: ["5,7"] },
    { q: String.raw`Hisoblang: $\sqrt{49} - 2 \cdot (-1{,}5)^2$.`, a: ["2,5", "5/2"] },
    { q: String.raw`Hisoblang: $(-12) : 4 \cdot (-2) - 1$.`, a: ["5"], hint: String.raw`Bo'lish va ko'paytirish — chapdan o'ngga.` },
    { q: String.raw`Hisoblang: $\sqrt{2} \cdot \sqrt{8}$.`, a: ["4"] },
    { q: String.raw`$\sqrt{3} + 1$ soni ratsionalmi yoki irratsional? Bitta so'z bilan yozing: ratsional yoki irratsional.`, a: ["irratsional", "irrasional", "irratsional son"] },
    { q: String.raw`$\sqrt{2} \approx 1{,}414$ deb olib, $3\sqrt{2} - 1$ ning qiymatini toping va o'ndan birgacha yaxlitlang.`, a: ["3,2"] },
    { q: String.raw`Ertalab harorat $-4{,}5\ ^\circ$C edi. Kunduzi $7{,}3\ ^\circ$C ga isidi, kechqurun esa $9{,}6\ ^\circ$C ga soviydi. Kechqurun harorat necha gradus bo'ldi? Faqat sonni yozing.`, a: ["-6,8"] },
    { q: String.raw`Oyda kunduzi harorat $+127\ ^\circ$C gacha ko'tariladi, tunda esa $-173\ ^\circ$C gacha tushadi. Kunduzgi va tungi harorat farqi necha gradus? Faqat sonni yozing.`, a: ["300"] },
    { q: String.raw`Bank kartasida 150 000 so'm bor edi. Undan 3 marta 120 000 so'mdan to'lov qilindi (karta qarzga ishlashga ruxsat beradi), keyin kartaga 90 000 so'm tushdi. Karta balansi qancha bo'ldi? Qarz bo'lsa, manfiy son bilan yozing (so'mda).`, a: ["-120000"] },
    { q: String.raw`Sinf o'quvchilarining $\frac{1}{3}$ qismi futbol, $\frac{2}{7}$ qismi shaxmat to'garagiga, qolganlari suzishga qatnashadi. Suzishga qatnashuvchilar ulushini qisqarmas kasr ko'rinishida yozing.`, a: ["8/21"] },
    { q: String.raw`Akmal pulining $\frac{3}{5}$ qismini sarfladi, qolgan pulining $\frac{1}{4}$ qismini ukasiga berdi. Ukasiga butun pulining qancha qismi berildi? Qisqarmas kasr ko'rinishida yozing.`, a: ["1/10", "0,1"] },
    { q: String.raw`Maryamda 0,75 kg un bor. Retsept bo'yicha har biri $\frac{1}{4}$ kg dan bo'lgan $2\frac{1}{2}$ piyola un kerak. Tort pishirilgach qancha kilogramm un qoladi? O'nli kasr ko'rinishida yozing.`, a: ["0,125", "1/8"] },
    { q: String.raw`G'avvos dengiz sathidan $12{,}6$ m chuqurlikda edi ($-12{,}6$ m). U $4{,}8$ m yuqoriga ko'tarildi, keyin yana $7{,}5$ m pastga tushdi. G'avvos endi qanday chuqurlikda? Javobni manfiy son bilan yozing (metrda).`, a: ["-15,3"] },
    { q: String.raw`Do'konning 5 kunlik foyda va zarari (mln so'm): $+2{,}4$; $-1{,}8$; $+0{,}6$; $-3{,}1$; $+1{,}5$. 5 kunlik umumiy natija qancha mln so'm? Zarar bo'lsa, manfiy son bilan yozing.`, a: ["-0,4"] },
    { q: String.raw`Bir haftalik tungi haroratlar: $-3$, $-5$, $2$, $0$, $-4$, $1$, $-5\ ^\circ$C. O'rtacha tungi harorat necha gradus?`, a: ["-2"], hint: String.raw`O'rtacha = yig'indi : soni.` },
    { q: String.raw`Idishdagi 1,5 l sharbatning $\frac{2}{5}$ qismi ichildi. Qolgan sharbat 0,3 l li stakanlarga quyildi. Nechta stakan to'ldi?`, a: ["3"] },
    { q: String.raw`To'garakdagi bolalarning $\frac{5}{12}$ qismi qizlar, qizlarning $\frac{3}{5}$ qismi rasm chizadi. Rasm chizadigan qizlar butun to'garakning qancha qismini tashkil qiladi? Qisqarmas kasr ko'rinishida yozing.`, a: ["1/4", "0,25"] },
    { q: String.raw`★ Hisoblang: $\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \ldots + \frac{1}{9 \cdot 10}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["9/10", "0,9"], hint: String.raw`$\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$.` },
    { q: String.raw`★ Hisoblang: $\left(1 - \frac{1}{2}\right) \cdot \left(1 - \frac{1}{3}\right) \cdot \left(1 - \frac{1}{4}\right) \cdot \ldots \cdot \left(1 - \frac{1}{10}\right)$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/10", "0,1"], hint: String.raw`Har bir qavsni kasr ko'rinishida yozib, qisqartirishlarni kuzating.` },
    { q: String.raw`★ Hisoblang: $(-1) + 2 + (-3) + 4 + (-5) + 6 + \ldots + (-99) + 100$.`, a: ["50"], hint: String.raw`Qo'shiluvchilarni juft-juft guruhlang.` },
    { q: String.raw`★ Ikkita bir xil A va B idish bor. A idishning $\frac{1}{4}$ qismi, B idishning $\frac{3}{4}$ qismi suv bilan to'la. Suv hajmlari teng bo'lishi uchun B idishdagi suvning qancha qismini A ga quyish kerak? Qisqarmas kasr ko'rinishida yozing.`, a: ["1/3"], hint: String.raw`Avval idish sig'imining qancha qismini quyish kerakligini toping.` }
  ],
  test: [
    {
      q: String.raw`Hisoblang: $-\frac{1}{2} + \frac{1}{3}$.`,
      o: [String.raw`$\frac{1}{6}$`, String.raw`$-\frac{2}{5}$`, String.raw`$-\frac{1}{6}$`, String.raw`$-\frac{5}{6}$`],
      c: 2,
      e: String.raw`$-\frac{3}{6} + \frac{2}{6} = -\frac{1}{6}$. $-\frac{2}{5}$ — suratlar va maxrajlarni alohida qo'shish xatosi, $-\frac{5}{6}$ — ikkala sonni manfiy deb olish.`
    },
    {
      q: String.raw`Hisoblang: $(-0{,}4) \cdot (-0{,}5)$.`,
      o: [String.raw`$0{,}2$`, String.raw`$-0{,}2$`, String.raw`$2$`, String.raw`$0{,}02$`],
      c: 0,
      e: String.raw`Ikkala ko'paytuvchi manfiy — natija musbat. $4 \cdot 5 = 20$, verguldan keyin 2 ta raqam: $0{,}20 = 0{,}2$.`
    },
    {
      q: String.raw`Quyidagi sonlardan qaysi biri irratsional?`,
      o: [String.raw`$0{,}(3)$`, String.raw`$\sqrt{16}$`, String.raw`$-\frac{2}{3}$`, String.raw`$\sqrt{7}$`],
      c: 3,
      e: String.raw`$0{,}(3) = \frac{1}{3}$, $\sqrt{16} = 4$, $-\frac{2}{3}$ — ratsional. 7 hech bir butun sonning kvadrati emas, shuning uchun $\sqrt{7}$ irratsional.`
    },
    {
      q: String.raw`Hisoblang: $-1\frac{1}{2} : \frac{3}{4}$.`,
      o: [String.raw`$-\frac{9}{8}$`, String.raw`$-2$`, String.raw`$2$`, String.raw`$-\frac{1}{2}$`],
      c: 1,
      e: String.raw`$-\frac{3}{2} \cdot \frac{4}{3} = -2$. $-\frac{9}{8}$ — bo'lish o'rniga ko'paytirish, $2$ — ishorani yo'qotish.`
    },
    {
      q: String.raw`Hisoblang: $(-1{,}44) : 0{,}12$.`,
      o: [String.raw`$-1{,}2$`, String.raw`$12$`, String.raw`$-12$`, String.raw`$-120$`],
      c: 2,
      e: String.raw`Vergulni ikkala sonda 2 xona suramiz: $144 : 12 = 12$. Manfiy : musbat = manfiy, javob $-12$.`
    },
    {
      q: String.raw`Hisoblang: $0{,}2 - \frac{3}{4}$.`,
      o: [String.raw`$-0{,}55$`, String.raw`$0{,}55$`, String.raw`$-0{,}5$`, String.raw`$-0{,}95$`],
      c: 0,
      e: String.raw`$\frac{3}{4} = 0{,}75$; $0{,}2 - 0{,}75 = -0{,}55$. $-0{,}95$ — ikkala sonni qo'shib minus qo'yish xatosi.`
    },
    {
      q: String.raw`Hisoblang: $5 - 3 \cdot (-2)^2$.`,
      o: [String.raw`$8$`, String.raw`$17$`, String.raw`$-1$`, String.raw`$-7$`],
      c: 3,
      e: String.raw`Daraja: $(-2)^2 = 4$; ko'paytirish: $3 \cdot 4 = 12$; ayirish: $5 - 12 = -7$. $8$ — avval $5 - 3$ ni hisoblash xatosi.`
    },
    {
      q: String.raw`Hisoblang: $\left(-\frac{2}{3}\right)^2 : \left(-1\frac{1}{3}\right) - 0{,}5$.`,
      o: [String.raw`$\frac{1}{6}$`, String.raw`$-\frac{5}{6}$`, String.raw`$-\frac{1}{6}$`, String.raw`$-\frac{7}{6}$`],
      c: 1,
      e: String.raw`$\frac{4}{9} : \left(-\frac{4}{3}\right) = \frac{4}{9} \cdot \left(-\frac{3}{4}\right) = -\frac{1}{3}$; $-\frac{1}{3} - \frac{1}{2} = -\frac{5}{6}$.`
    },
    {
      q: String.raw`Ertalab harorat $-6{,}4\ ^\circ$C edi. Tushgacha $9{,}1\ ^\circ$C ga ko'tarildi, kechga $5{,}3\ ^\circ$C ga pasaydi. Kechki harorat qancha?`,
      o: [String.raw`$2{,}6\ ^\circ$C`, String.raw`$-10{,}2\ ^\circ$C`, String.raw`$-2{,}6\ ^\circ$C`, String.raw`$8\ ^\circ$C`],
      c: 2,
      e: String.raw`$-6{,}4 + 9{,}1 = 2{,}7$; $2{,}7 - 5{,}3 = -2{,}6\ ^\circ$C.`
    },
    {
      q: String.raw`Dilshod pulining $\frac{3}{4}$ qismini kitobga, qolgan pulining $\frac{2}{5}$ qismini daftarga sarfladi. Pulining qancha qismi qoldi?`,
      o: [String.raw`$\frac{1}{10}$`, String.raw`$\frac{3}{20}$`, String.raw`$\frac{3}{5}$`, String.raw`$\frac{7}{20}$`],
      c: 1,
      e: String.raw`Kitobdan keyin $\frac{1}{4}$ qoldi; uning $\frac{3}{5}$ qismi saqlandi: $\frac{1}{4} \cdot \frac{3}{5} = \frac{3}{20}$. $\frac{1}{10}$ — daftarga sarflangan qism.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M7, 2026) — 2.5 \"Haqiqiy sonlar ustida amallar\" mavzusi va 2-bob bo'yicha asosiy ma'lumotlar, 54–62-betlar.",
    "Matematika darsligi, 1-qism (M7, 2026) — 2.1–2.4 mavzulari: manfiy sonlar, butun sonlar ustida amallar, ratsional va irratsional sonlar.",
    "I. Niven. \"Numbers: Rational and Irrational\". Mathematical Association of America, 1961.",
    "R. Courant, H. Robbins. \"What Is Mathematics?\". Oxford University Press."
  ]
};
