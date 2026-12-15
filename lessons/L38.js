// 38-dars: Murakkab shakllarning yuzi va perimetri
export default {
  n: 38,
  title: "Murakkab shakllarning yuzi va perimetri",
  book: "M6-1, 153",
  goals: [
    "Bu darsdan keyin siz murakkab shaklni kvadrat, to'g'ri to'rtburchak, uchburchak, yarim doira va chorak doira kabi oddiy bo'laklarga ajrata olasiz.",
    "Bu darsdan keyin siz murakkab shakl yuzini ikki usulda — bo'laklar yuzlarini qo'shib yoki kattasidan kesib olinganini ayirib — topa olasiz.",
    "Bu darsdan keyin siz murakkab shakl perimetrini faqat tashqi chegara bo'yicha, yoylar va kesmalarni qo'shib hisoblay olasiz.",
    "Bu darsdan keyin siz javobni $\\pi \\approx 3{,}14$ yoki $\\pi \\approx \\frac{22}{7}$ bilan hisoblay olasiz, kerak bo'lsa esa $\\pi$ orqali ifodalab yoza olasiz.",
    "Bu darsdan keyin siz deraza, stadion, gulzor, yo'lka kabi hayotiy masalalarda yuz va perimetrni to'g'ri qo'llay olasiz."
  ],
  theory: String.raw`
<h3>Murakkab shakl — oddiy shakllardan yig'ilgan "konstruktor"</h3>
<p>Atrofingizga qarang: deraza tepasi yarim doira bo'lgan to'g'ri to'rtburchak, stadion — ikki uchi yarim doira bo'lgan to'g'ri to'rtburchak, gulzor — kvadrat ichidagi doira, hovuz — L harfiga o'xshash maydon. Bularning hech biri "toza" kvadrat yoki "toza" doira emas, lekin har biri bir nechta oddiy shakldan yig'ilgan. Bunday shakllarni <b>murakkab shakllar</b> deymiz.</p>
<div class="box def"><b>Ta'rif.</b> Bir nechta oddiy shakl (kvadrat, to'g'ri to'rtburchak, uchburchak, doira, yarim doira, chorak doira) ni bir-biriga yopishtirish yoki biridan ikkinchisini kesib olish natijasida hosil bo'lgan shakl <b>murakkab shakl</b> deyiladi.</div>
<p>Murakkab shakl bilan ishlashning butun siri bitta fikrda: <b>murakkab shaklni o'zimiz formulasini biladigan oddiy bo'laklarga ajratamiz</b>. Xuddi konstruktor detallarini ajratib, har birini alohida sanagandek. Shuning uchun avval oldingi darslarda o'rgangan barcha formulalarni bir joyga yig'ib olaylik.</p>
<figure class="fig"><svg viewBox="0 0 700 175" role="img" aria-label="Oddiy shakllar: kvadrat, to'g'ri to'rtburchak, uchburchak, doira, yarim doira, chorak doira"><rect x="20" y="35" width="80" height="80" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><text x="60" y="140" fill="currentColor" font-size="16" text-anchor="middle">a</text><rect x="130" y="50" width="110" height="65" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><text x="185" y="140" fill="currentColor" font-size="16" text-anchor="middle">a</text><text x="252" y="88" fill="currentColor" font-size="16">b</text><polygon points="275,115 375,115 335,40" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="335" y1="40" x2="335" y2="115" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/><text x="342" y="90" fill="var(--red)" font-size="16">h</text><text x="325" y="140" fill="currentColor" font-size="16" text-anchor="middle">a</text><circle cx="440" cy="75" r="40" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><line x1="440" y1="75" x2="480" y2="75" stroke="var(--red)" stroke-width="2"/><circle cx="440" cy="75" r="3" fill="currentColor"/><text x="458" y="68" fill="var(--red)" font-size="16" text-anchor="middle">r</text><path d="M505,115 A40 40 0 0 1 585,115 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><line x1="545" y1="115" x2="585" y2="115" stroke="var(--red)" stroke-width="2"/><text x="565" y="135" fill="var(--red)" font-size="16" text-anchor="middle">r</text><path d="M615,115 L675,115 A60 60 0 0 0 615,55 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><text x="645" y="135" fill="var(--red)" font-size="16" text-anchor="middle">r</text><text x="60" y="165" fill="currentColor" font-size="14" text-anchor="middle">kvadrat</text><text x="185" y="165" fill="currentColor" font-size="14" text-anchor="middle">to'g'ri to'rtburchak</text><text x="325" y="165" fill="currentColor" font-size="14" text-anchor="middle">uchburchak</text><text x="440" y="165" fill="currentColor" font-size="14" text-anchor="middle">doira</text><text x="545" y="165" fill="currentColor" font-size="14" text-anchor="middle">yarim doira</text><text x="645" y="165" fill="currentColor" font-size="14" text-anchor="middle">chorak doira</text></svg><figcaption>Murakkab shakllarning "detallari": har birining yuzi va chegarasi uzunligini formulasi bilan topa olamiz.</figcaption></figure>
<table class="tbl">
<tr><th>Shakl</th><th>Yuzi</th><th>Chegara uzunligi</th></tr>
<tr><td>Kvadrat (tomoni $a$)</td><td>$S = a \cdot a = a^2$</td><td>$P = 4a$</td></tr>
<tr><td>To'g'ri to'rtburchak ($a$ va $b$)</td><td>$S = a \cdot b$</td><td>$P = 2(a + b)$</td></tr>
<tr><td>Uchburchak (asosi $a$, balandligi $h$)</td><td>$S = \frac{1}{2} \cdot a \cdot h$</td><td>uch tomoni yig'indisi</td></tr>
<tr><td>Doira (radiusi $r$, diametri $d = 2r$)</td><td>$S = \pi r^2$</td><td>$C = 2\pi r = \pi d$</td></tr>
<tr><td>Yarim doira</td><td>$S = \frac{1}{2}\pi r^2$</td><td>yoy: $\frac{1}{2}\pi d = \pi r$; perimetr: $\pi r + 2r$</td></tr>
<tr><td>Chorak doira</td><td>$S = \frac{1}{4}\pi r^2$</td><td>yoy: $\frac{1}{4} \cdot 2\pi r = \frac{1}{2}\pi r$; perimetr: $\frac{1}{2}\pi r + 2r$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Yarim doira perimetri — bu faqat yoy emas! Yarim doirani qog'ozdan qirqib olsangiz, uning chegarasi yoy va <b>diametr</b>dan iborat bo'ladi. Chorak doira chegarasi esa yoy va <b>ikkita radius</b>dan iborat.</div>
<p>Masalalarda $\pi$ ning qaysi taqribiy qiymatidan foydalanish shartda aytiladi: $\pi \approx 3{,}14$ yoki $\pi \approx \frac{22}{7}$. Agar radius yoki diametr 7 ga karrali bo'lsa (7, 14, 21, 28, ...), $\frac{22}{7}$ bilan hisoblash juda qulay — 7 qisqarib ketadi. Agar shartda "$\pi$ orqali ifodalang" deyilsa, $\pi$ ni harf sifatida qoldiramiz: masalan $8\pi$ yoki $4\pi + 8$.</p>

<h3>1-usul: yuzni topish uchun bo'laklar yuzlarini qo'shamiz</h3>
<p>Agar murakkab shakl bir nechta oddiy shaklni bir-biriga <b>yopishtirib</b> hosil qilingan bo'lsa, uni chegara chiziqlari bo'yicha bo'laklarga ajratamiz, har bir bo'lakning yuzini topamiz va natijalarni qo'shamiz.</p>
<div class="box rule"><b>Qoida.</b> Shakl bir-birini bosmaydigan bo'laklardan tuzilgan bo'lsa, uning yuzi bo'laklar yuzlari yig'indisiga teng: $S = S_1 + S_2 + \ldots$</div>
<figure class="fig"><svg viewBox="0 0 420 340" role="img" aria-label="Deraza: to'g'ri to'rtburchak va uning ustidagi yarim doira"><path d="M135,105 A75 75 0 0 1 285,105 Z" fill="var(--red)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><rect x="135" y="105" width="150" height="200" fill="var(--blue2)" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5"/><line x1="135" y1="105" x2="285" y2="105" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="7 5"/><text x="210" y="85" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">I</text><text x="210" y="215" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">II</text><text x="210" y="328" fill="currentColor" font-size="16" text-anchor="middle">60 sm</text><text x="122" y="210" fill="currentColor" font-size="16" text-anchor="end">80 sm</text></svg><figcaption>Deraza oynasi: I — yarim doira (diametri 60 sm), II — to'g'ri to'rtburchak (60 sm × 80 sm). Qizil uzuq chiziq — bo'laklarni ajratuvchi chiziq.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> Deraza oynasi pastki qismi 60 sm × 80 sm o'lchamli to'g'ri to'rtburchak, ustki qismi esa diametri 60 sm bo'lgan yarim doiradan iborat. Oyna yuzini toping ($\pi \approx 3{,}14$).
<ol class="steps">
<li>Shaklni ikki bo'lakka ajratamiz: to'g'ri to'rtburchak va yarim doira.</li>
<li>To'g'ri to'rtburchak yuzi: $60 \cdot 80 = 4800$ $\text{sm}^2$.</li>
<li>Yarim doira radiusi: $r = 60 : 2 = 30$ sm. Yuzi: $\frac{1}{2} \cdot 3{,}14 \cdot 30 \cdot 30 = \frac{1}{2} \cdot 3{,}14 \cdot 900 = 1413$ $\text{sm}^2$.</li>
<li>Qo'shamiz: $4800 + 1413 = 6213$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $6213$ $\text{sm}^2$.</p></div>
<div class="box ex"><b>2-misol.</b> "Uycha" shakli: tomoni 6 sm bo'lgan kvadrat ustiga asosi 6 sm, balandligi 4 sm bo'lgan teng yonli uchburchak qo'yilgan. Uchburchakning yon tomonlari 5 sm dan. Shaklning yuzi va perimetrini toping.
<ol class="steps">
<li>Kvadrat yuzi: $6 \cdot 6 = 36$ $\text{sm}^2$.</li>
<li>Uchburchak yuzi: $\frac{1}{2} \cdot 6 \cdot 4 = 12$ $\text{sm}^2$.</li>
<li>Shakl yuzi: $36 + 12 = 48$ $\text{sm}^2$.</li>
<li>Perimetr — tashqi chegara: kvadratning uchta tomoni ($6 + 6 + 6$) va uchburchakning ikki yon tomoni ($5 + 5$). Kvadrat bilan uchburchakning umumiy tomoni shakl ichida qoladi, u hisoblanmaydi.</li>
<li>$P = 6 + 6 + 6 + 5 + 5 = 28$ sm.</li>
</ol>
<p><b>Javob:</b> $S = 48$ $\text{sm}^2$, $P = 28$ sm.</p></div>

<h3>2-usul: yuzni topish uchun kattasidan kesib olinganini ayiramiz</h3>
<p>Ko'pincha shakl "teshikli" bo'ladi yoki katta shakldan bir qismi kesib olingan bo'ladi: kvadratdan chorak doira, to'g'ri to'rtburchakdan doira, katta doiradan kichik doira. Bunday paytda bo'laklarga ajratish qiyin, lekin ayirish juda oson.</p>
<div class="box rule"><b>Qoida.</b> Agar shakl katta shakldan bir yoki bir nechta bo'lakni kesib olish natijasida hosil bo'lsa: $S = S_{\text{katta}} - S_{\text{kesilgan}}$.</div>
<figure class="fig"><svg viewBox="0 0 300 290" role="img" aria-label="Kvadrat ichidagi chorak doira, kvadratning doiradan tashqari qismi bo'yalgan"><rect x="45" y="30" width="210" height="210" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M255,240 L255,30 L45,30 A210 210 0 0 1 255,240 Z" fill="var(--blue2)" fill-opacity="0.4"/><path d="M45,240 L255,240 A210 210 0 0 0 45,30 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="45" cy="240" r="4" fill="currentColor"/><text x="150" y="265" fill="currentColor" font-size="16" text-anchor="middle">7 sm</text><text x="32" y="140" fill="currentColor" font-size="16" text-anchor="end">7 sm</text></svg><figcaption>Kvadrat (tomoni 7 sm) ichida radiusi 7 sm bo'lgan chorak doira. Bo'yalgan soha = kvadrat − chorak doira.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> Tomoni 7 sm bo'lgan kvadrat ichiga radiusi 7 sm bo'lgan chorak doira joylangan (rasmga qarang). Bo'yalgan soha yuzini toping ($\pi \approx \frac{22}{7}$).
<ol class="steps">
<li>Kvadrat yuzi: $7 \cdot 7 = 49$ $\text{sm}^2$.</li>
<li>Chorak doira yuzi: $\frac{1}{4} \cdot \frac{22}{7} \cdot 7 \cdot 7 = \frac{1}{4} \cdot 154 = \frac{77}{2} = 38{,}5$ $\text{sm}^2$.</li>
<li>Bo'yalgan soha: $49 - 38{,}5 = 10{,}5$ $\text{sm}^2$ (kasr ko'rinishida: $\frac{21}{2}$).</li>
</ol>
<p><b>Javob:</b> $10{,}5$ $\text{sm}^2$.</p></div>
<div class="box ex"><b>4-misol.</b> Radiusi 7 sm bo'lgan chorak doiradan ikki radius va ularning uchlarini tutashtiruvchi kesma hosil qilgan uchburchak kesib olindi. Qolgan qism (uni <i>doira segmenti</i> deyishadi) yuzini toping ($\pi \approx \frac{22}{7}$).
<ol class="steps">
<li>Chorak doira yuzi (3-misoldan): $\frac{77}{2}$ $\text{sm}^2$.</li>
<li>Uchburchak — to'g'ri burchakli, katetlari radiuslar: $\frac{1}{2} \cdot 7 \cdot 7 = \frac{49}{2}$ $\text{sm}^2$.</li>
<li>Qolgan qism: $\frac{77}{2} - \frac{49}{2} = \frac{28}{2} = 14$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $14$ $\text{sm}^2$.</p></div>
<figure class="fig"><svg viewBox="0 0 300 290" role="img" aria-label="Kvadratning to'rt uchida chorak doiralar, o'rtada to'rt burchakli yulduzsimon soha bo'yalgan"><path d="M150,30 A105 105 0 0 0 255,135 A105 105 0 0 0 150,240 A105 105 0 0 0 45,135 A105 105 0 0 0 150,30 Z" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2.5"/><rect x="45" y="30" width="210" height="210" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="150" y="265" fill="currentColor" font-size="16" text-anchor="middle">14 sm</text><line x1="45" y1="30" x2="45" y2="135" stroke="var(--red)" stroke-width="2.5"/><text x="36" y="88" fill="var(--red)" font-size="16" text-anchor="end">7 sm</text></svg><figcaption>Kvadrat (tomoni 14 sm) uchlarida radiusi 7 sm bo'lgan 4 ta chorak doira. To'rtta chorak birgalikda bitta butun doira hosil qiladi.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> Tomoni 14 sm bo'lgan kvadratning har bir uchida markazi shu uchda bo'lgan, radiusi 7 sm li chorak doira chizilgan. Chorak doiralardan tashqaridagi (bo'yalgan) qism yuzini toping ($\pi \approx \frac{22}{7}$).
<ol class="steps">
<li>Kvadrat yuzi: $14 \cdot 14 = 196$ $\text{sm}^2$.</li>
<li>To'rtta bir xil chorak doirani birlashtirsak, radiusi 7 sm bo'lgan <b>bitta butun doira</b> hosil bo'ladi: $\frac{22}{7} \cdot 7 \cdot 7 = 154$ $\text{sm}^2$.</li>
<li>Bo'yalgan qism: $196 - 154 = 42$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $42$ $\text{sm}^2$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> 2 ta bir xil yarim doira = 1 ta butun doira. 4 ta bir xil chorak doira = 1 ta butun doira. Bu kuzatish hisobni ancha qisqartiradi.</div>

<h3>Perimetr — faqat tashqi chegara uzunligi</h3>
<p>Yuz shaklning "ichini", perimetr esa uning "chetini" o'lchaydi. Tasavvur qiling, chumoli shakl chegarasi bo'ylab bir marta aylanib chiqdi. U bosib o'tgan yo'l — perimetr. Chumoli shakl ichidagi yordamchi chiziqlar (biz bo'laklarga ajratish uchun chizgan uzuq chiziqlar) bo'ylab yurmaydi!</p>
<div class="box rule"><b>Qoida.</b> Murakkab shakl perimetrini topish uchun uning chegarasini bo'laklarga — kesmalar va yoylarga ajratamiz, har birining uzunligini topib, qo'shamiz. Shakl ichidagi chiziqlar perimetrga kirmaydi.</div>
<p>Yoy uzunliklari aylana uzunligining qismi sifatida topiladi:</p>
<ul>
<li>yarim aylana yoyi $= \frac{1}{2} \cdot \pi d = \pi r$;</li>
<li>chorak aylana yoyi $= \frac{1}{4} \cdot 2\pi r = \frac{1}{2}\pi r$;</li>
<li>aylananing uchdan bir qismi yoyi $= \frac{1}{3} \cdot 2\pi r$.</li>
</ul>
<div class="box ex"><b>6-misol.</b> 3-misoldagi bo'yalgan soha (kvadratning chorak doiradan tashqari qismi) perimetrini toping ($\pi \approx \frac{22}{7}$).
<ol class="steps">
<li>Chegara uchta bo'lakdan iborat: kvadratning ikki tomoni va chorak aylana yoyi.</li>
<li>Kvadrat tomonlari: $7 + 7 = 14$ sm.</li>
<li>Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = \frac{44}{4} = 11$ sm.</li>
<li>Perimetr: $14 + 11 = 25$ sm.</li>
</ol>
<p><b>Javob:</b> $25$ sm.</p></div>
<div class="box ex"><b>7-misol.</b> 1-misoldagi deraza ramkasining (oyna chegarasining) uzunligini toping ($\pi \approx 3{,}14$).
<ol class="steps">
<li>Chegara: to'g'ri to'rtburchakning uchta tomoni ($80 + 60 + 80$) va yarim aylana yoyi. To'g'ri to'rtburchakning ustki tomoni (uzuq chiziq) — ichki chiziq, u kirmaydi.</li>
<li>Kesmalar: $80 + 60 + 80 = 220$ sm.</li>
<li>Yoy: $\frac{1}{2} \cdot 3{,}14 \cdot 60 = 94{,}2$ sm.</li>
<li>Perimetr: $220 + 94{,}2 = 314{,}2$ sm.</li>
</ol>
<p><b>Javob:</b> $314{,}2$ sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Deraza perimetrini $2(60 + 80) + 94{,}2$ deb hisoblash — xato! Bunda ichki uzuq chiziq (60 sm) ham qo'shilib ketadi. Har doim chegarani barmoq bilan "aylanib chiqib", qaysi bo'laklar haqiqatan chetda ekanini tekshiring.</div>

<h3>Javobni π orqali ifodalash</h3>
<p>Ba'zan shartda "javobni $\pi$ orqali ifodalang" deyiladi. Bu holda $\pi$ o'rniga son qo'ymaymiz, uni harf kabi saqlaymiz. Bunday javob <b>aniq</b> bo'ladi (yaxlitlash yo'q), va keyin istalgan aniqlikda hisoblash mumkin.</p>
<figure class="fig"><svg viewBox="0 0 300 270" role="img" aria-label="Radiusi 8 sm chorak doira, uning vertikal radiusi diametr bo'lgan yarim doira kesib olingan"><path d="M40,230 L240,230 A200 200 0 0 0 40,30 A100 100 0 0 1 40,230 Z" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="30" x2="40" y2="230" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><circle cx="40" cy="230" r="4" fill="currentColor"/><text x="140" y="255" fill="currentColor" font-size="16" text-anchor="middle">8 sm</text><text x="30" y="135" fill="currentColor" font-size="16" text-anchor="end">8 sm</text></svg><figcaption>Radiusi 8 sm bo'lgan chorak doiradan diametri 8 sm bo'lgan yarim doira kesib olingan. Bo'yalgan soha chegarasi: katta chorak yoy, kichik yarim yoy va 8 sm li kesma.</figcaption></figure>
<div class="box ex"><b>8-misol.</b> Rasmdagi bo'yalgan soha perimetrini $\pi$ orqali ifodalang.
<ol class="steps">
<li>Katta chorak yoy: $\frac{1}{4} \cdot 2\pi \cdot 8 = 4\pi$ sm.</li>
<li>Kichik yarim yoy (diametri 8): $\frac{1}{2} \cdot \pi \cdot 8 = 4\pi$ sm.</li>
<li>Pastki kesma (katta doira radiusi): $8$ sm. Chap tomondagi uzuq chiziq chegara emas — u kesib olingan yarim doiraning diametri.</li>
<li>Perimetr: $4\pi + 4\pi + 8 = 8\pi + 8$ sm.</li>
</ol>
<p><b>Javob:</b> $(8\pi + 8)$ sm. Agar $\pi \approx 3{,}14$ desak, $8 \cdot 3{,}14 + 8 = 33{,}12$ sm.</p></div>
<div class="box ex"><b>9-misol.</b> Radiusi 4 sm bo'lgan yarim doira yuzini $\pi$ orqali ifodalang.
<ol class="steps">
<li>$S = \frac{1}{2} \cdot \pi \cdot 4 \cdot 4 = \frac{16\pi}{2} = 8\pi$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $8\pi$ $\text{sm}^2$.</p></div>

<h3>Bitta shakl — ikki xil yo'l, natija bitta</h3>
<p>Ko'p murakkab shakllarni ham qo'shish, ham ayirish usulida yechish mumkin. Ikkala usul bir xil javob berishi kerak — bu ajoyib tekshiruv vositasi! Agar natijalar farq qilsa, qayerdadir xato bor.</p>
<figure class="fig"><svg viewBox="0 0 330 245" role="img" aria-label="L shaklidagi xona: 10 ga 8 to'g'ri to'rtburchakdan 4 ga 3 burchak kesib olingan"><rect x="182" y="34" width="88" height="66" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><path d="M50,210 L270,210 L270,100 L182,100 L182,34 L50,34 Z" fill="var(--blue2)" fill-opacity="0.3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="182" y1="100" x2="182" y2="210" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="160" y="232" fill="currentColor" font-size="16" text-anchor="middle">10 m</text><text x="40" y="127" fill="currentColor" font-size="16" text-anchor="end">8 m</text><text x="226" y="27" fill="var(--red)" font-size="16" text-anchor="middle">4 m</text><text x="280" y="72" fill="var(--red)" font-size="16">3 m</text><text x="116" y="127" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">I</text><text x="226" y="160" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">II</text></svg><figcaption>L shaklidagi xona: 10 m × 8 m to'g'ri to'rtburchakdan 4 m × 3 m burchak kesib olingan. Uzuq chiziq xonani I va II bo'laklarga ajratadi.</figcaption></figure>
<div class="box ex"><b>10-misol.</b> Rasmdagi L shaklidagi xona polining yuzini ikki usulda toping.
<ol class="steps">
<li><b>Ayirish usuli:</b> butun to'g'ri to'rtburchak $10 \cdot 8 = 80$ $\text{m}^2$, kesilgan burchak $4 \cdot 3 = 12$ $\text{m}^2$; $80 - 12 = 68$ $\text{m}^2$.</li>
<li><b>Qo'shish usuli:</b> I bo'lak eni $10 - 4 = 6$ m, bo'yi 8 m: $6 \cdot 8 = 48$ $\text{m}^2$. II bo'lak eni 4 m, bo'yi $8 - 3 = 5$ m: $4 \cdot 5 = 20$ $\text{m}^2$. Jami $48 + 20 = 68$ $\text{m}^2$.</li>
<li>Ikkala usul bir xil natija berdi — demak, javob to'g'ri.</li>
</ol>
<p><b>Javob:</b> $68$ $\text{m}^2$.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> L shaklining perimetri butun to'g'ri to'rtburchakning perimetriga teng: $2(10 + 8) = 36$ m! Sababi: kesib olingan burchakning ikki tomoni (4 m va 3 m) o'rniga ichkariga xuddi shunday uzunlikdagi ikki kesma paydo bo'ldi. Burchakdan to'g'ri to'rtburchak kesilganda yuz kamayadi, perimetr esa o'zgarmaydi. Lekin teshik o'rtada bo'lsa yoki kesilgan qism yon tomon o'rtasidan olinsa, perimetr o'zgaradi — har gal tekshiring.</div>

<h3>Stadion va yugurish yo'lagi — ikki yarim doira bitta doira beradi</h3>
<p>Stadion maydoni — to'g'ri to'rtburchak va uning ikki uchidagi yarim doiralardan iborat. Ikkala yarim doira bir xil, demak birgalikda ular bitta butun doirani tashkil qiladi. Yugurish yo'lagi esa ikki stadion shakli orasidagi "halqa"dir.</p>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Stadion: to'g'ri to'rtburchak maydon va ikki uchida yarim doiralar, atrofida 2 metrli yo'lak"><path d="M130,42 L430,42 A78 78 0 0 1 430,198 L130,198 A78 78 0 0 1 130,42 Z M130,48 L430,48 A72 72 0 0 1 430,192 L130,192 A72 72 0 0 1 130,48 Z" fill="var(--red)" fill-opacity="0.4" fill-rule="evenodd" stroke="currentColor" stroke-width="2"/><path d="M130,48 L430,48 A72 72 0 0 1 430,192 L130,192 A72 72 0 0 1 130,48 Z" fill="var(--blue2)" fill-opacity="0.15"/><line x1="130" y1="48" x2="130" y2="192" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="430" y1="48" x2="430" y2="192" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="280" y="225" fill="currentColor" font-size="16" text-anchor="middle">100 m</text><line x1="150" y1="48" x2="150" y2="192" stroke="currentColor" stroke-width="1.5"/><text x="160" y="125" fill="currentColor" font-size="16">48 m</text><text x="280" y="32" fill="var(--red)" font-size="16" text-anchor="middle">yo'lak eni 2 m</text></svg><figcaption>Maydon: to'g'ri to'rtburchak (100 m × 48 m) va ikkita yarim doira. Qizil soha — kengligi 2 m bo'lgan yugurish yo'lagi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Rasmdagi maydon kengligi 2 m bo'lgan yugurish yo'lagi bilan o'ralgan. Yo'lakning to'g'ri qismlari 100 m dan, maydonning eni 48 m. Yo'lak yuzini toping ($\pi \approx 3{,}14$).
<ol class="steps">
<li>Yo'lakning ikki to'g'ri qismi — eni 2 m, uzunligi 100 m bo'lgan ikki to'g'ri to'rtburchak: $2 \cdot 100 \cdot 2 = 400$ $\text{m}^2$.</li>
<li>Ikki uchdagi yoy qismlarini birlashtirsak, halqa hosil bo'ladi. Katta doira diametri: $48 + 2 + 2 = 52$ m, radiusi 26 m; kichik doira radiusi $48 : 2 = 24$ m.</li>
<li>Katta doira yuzi: $3{,}14 \cdot 26 \cdot 26 = 2122{,}64$ $\text{m}^2$. Kichik doira yuzi: $3{,}14 \cdot 24 \cdot 24 = 1808{,}64$ $\text{m}^2$.</li>
<li>Yoy qismlari: $2122{,}64 - 1808{,}64 = 314$ $\text{m}^2$.</li>
<li>Yo'lak yuzi: $400 + 314 = 714$ $\text{m}^2$.</li>
</ol>
<p><b>Javob:</b> $714$ $\text{m}^2$.</p></div>
<div class="box rule"><b>Qoida.</b> <b>Halqa</b> (ikki markazdosh aylana orasidagi soha) yuzi katta doira va kichik doira yuzlari ayirmasiga teng: $S = \pi R^2 - \pi r^2 = \pi (R^2 - r^2)$. Diqqat: $\pi (R - r)^2$ emas!</div>
<div class="box ex"><b>12-misol.</b> Doiraviy favvora radiusi 3 m, uning atrofida kengligi 1 m bo'lgan yo'lka bor. Yo'lka yuzini toping ($\pi \approx 3{,}14$).
<ol class="steps">
<li>Tashqi radius: $R = 3 + 1 = 4$ m, ichki radius $r = 3$ m.</li>
<li>$R^2 - r^2 = 16 - 9 = 7$.</li>
<li>$S = 3{,}14 \cdot 7 = 21{,}98$ $\text{m}^2$.</li>
</ol>
<p><b>Javob:</b> $21{,}98$ $\text{m}^2$.</p></div>

<h3>Yarim doiralar va uchburchak: Gippokrat oychalari</h3>
<p>Darslikdagi o'yin maydoni masalasini eslaylik: tomonlari 6 m, 8 m va 10 m bo'lgan to'g'ri burchakli uchburchakning har bir tomoniga tashqi tomondan yarim doira yopishtirilgan. Bunday shaklning yuzi uchburchak va uchta yarim doira yuzlari yig'indisiga teng.</p>
<div class="box ex"><b>13-misol.</b> O'yin maydoni katetlari 6 m va 8 m, gipotenuzasi 10 m bo'lgan to'g'ri burchakli uchburchak va uning tomonlariga tashqi tomondan yopishtirilgan uchta yarim doiradan iborat. Maydon yuzi va perimetrini toping ($\pi \approx 3{,}14$).
<ol class="steps">
<li>Uchburchak yuzi (katetlar ko'paytmasining yarmi): $\frac{1}{2} \cdot 6 \cdot 8 = 24$ $\text{m}^2$.</li>
<li>Yarim doiralar radiuslari: 3 m, 4 m, 5 m. Yuzlari: $\frac{1}{2} \cdot 3{,}14 \cdot 9 = 14{,}13$; $\frac{1}{2} \cdot 3{,}14 \cdot 16 = 25{,}12$; $\frac{1}{2} \cdot 3{,}14 \cdot 25 = 39{,}25$ ($\text{m}^2$).</li>
<li>Yuz: $24 + 14{,}13 + 25{,}12 + 39{,}25 = 102{,}5$ $\text{m}^2$.</li>
<li>Perimetr faqat uchta yoydan iborat (uchburchak tomonlari ichkarida qoldi): $\frac{1}{2} \cdot 3{,}14 \cdot (6 + 8 + 10) = 3{,}14 \cdot 12 = 37{,}68$ m.</li>
</ol>
<p><b>Javob:</b> $S = 102{,}5$ $\text{m}^2$, $P = 37{,}68$ m.</p></div>
<p>Hisoblarga qarang: $14{,}13 + 25{,}12 = 39{,}25$! Katetlarga qurilgan ikki yarim doira yuzlari yig'indisi gipotenuzaga qurilgan yarim doira yuziga teng. Bu tasodif emas — bu Pifagor teoremasining natijasi ($6^2 + 8^2 = 10^2$), u bilan keyinroq tanishasiz.</p>
<figure class="fig"><svg viewBox="0 0 370 250" role="img" aria-label="To'g'ri burchakli uchburchak, katetlarga va gipotenuzaga qurilgan yarim doiralar, ikki oycha bo'yalgan"><path d="M60,220 A100 100 0 0 1 220,100 A125 125 0 0 0 60,220 Z" fill="var(--blue2)" fill-opacity="0.45"/><path d="M220,100 A75 75 0 0 1 310,220 A125 125 0 0 0 220,100 Z" fill="var(--blue2)" fill-opacity="0.45"/><path d="M60,220 A125 125 0 0 1 310,220" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M60,220 A100 100 0 0 1 220,100 A75 75 0 0 1 310,220" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="60,220 310,220 220,100" fill="var(--red)" fill-opacity="0.25" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="170" fill="currentColor" font-size="16" text-anchor="middle">8</text><text x="275" y="170" fill="currentColor" font-size="16" text-anchor="middle">6</text><text x="185" y="240" fill="currentColor" font-size="16" text-anchor="middle">10</text></svg><figcaption>Ko'k "oychalar" — katetlardagi yarim doiralarning katta yarim doiradan tashqarida qolgan qismlari. Ularning yuzlari yig'indisi uchburchak yuziga teng!</figcaption></figure>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon matematigi <b>Xiosli Gippokrat</b> (miloddan avvalgi V asr) egri chiziqlar bilan chegaralangan shakl yuzini to'g'ri chiziqli shakl yuziga aniq tenglashtirishni birinchilardan bo'lib ko'rsatgan. Rasmdagi ikki ko'k "oycha" (yunoncha "lunula") yuzlari yig'indisi uchburchak yuziga teng: katetlardagi yarim doiralar + uchburchak − katta yarim doira $= 14{,}13 + 25{,}12 + 24 - 39{,}25 = 24$. Bunda $\pi$ umuman ishtirok etmaydi!</div>

<h3>Murakkab shakl masalasini yechish tartibi</h3>
<ol>
<li><b>Shaklni o'rganing.</b> U qanday oddiy shakllardan tuzilgan? Yopishtirilganmi yoki kesib olinganmi?</li>
<li><b>O'lchamlarni aniqlang.</b> Har bir bo'lakning tomoni, radiusi yoki diametrini toping. Ko'pincha bitta o'lcham bir nechta bo'lakka tegishli bo'ladi (masalan, kvadrat tomoni yarim doira diametri ham).</li>
<li><b>Yuz uchun:</b> qo'shish yoki ayirish usulini tanlang. Ikki yarim doira yoki to'rt chorak doirani bitta doiraga birlashtirishni unutmang.</li>
<li><b>Perimetr uchun:</b> chegarani aylanib chiqing va faqat chetdagi kesma va yoylarni qo'shing.</li>
<li><b>Hisoblang</b> shartda aytilgan $\pi$ qiymati bilan. Oraliq natijalarni yaxlitlamang — faqat oxirida, agar so'ralgan bo'lsa.</li>
<li><b>Birlikni yozing:</b> yuz — $\text{sm}^2$, $\text{m}^2$; perimetr — sm, m.</li>
</ol>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Radius va diametrni chalkashtirish. Kvadrat tomoniga yopishgan yarim doiraning <b>diametri</b> kvadrat tomoniga teng, radiusi esa uning yarmi. Masalan, tomoni 10 sm bo'lgan kvadratdagi yarim doira yuzi $\frac{1}{2} \cdot 3{,}14 \cdot 5^2 = 39{,}25$, $\frac{1}{2} \cdot 3{,}14 \cdot 10^2 = 157$ emas.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yarim doira yoki chorak doira perimetrida to'g'ri kesmalarni unutish. Yarim doira perimetri $= \pi r + 2r$, chorak doiraniki $= \frac{1}{2}\pi r + 2r$. Faqat yoy — bu perimetr emas (agar shakl yopiq bo'lsa).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Birliklarni aralashtirish: yuzga sm, perimetrga $\text{sm}^2$ yozish. Yuz — kvadrat birliklarda, uzunlik — oddiy birliklarda.</div>

<h3>Hayotda murakkab shakllar</h3>
<ul>
<li><b>Qurilish va ta'mir:</b> devorni bo'yash uchun bo'yoq miqdori devor yuzidan eshik va deraza yuzlarini ayirib hisoblanadi. Arkali eshik — to'g'ri to'rtburchak va yarim doira.</li>
<li><b>Bog'dorchilik:</b> gulzor atrofiga qo'yiladigan panjara uzunligi — perimetr; ekiladigan maysa miqdori — yuz.</li>
<li><b>Sport:</b> yengil atletika stadionining yugurish yo'lagi ikki to'g'ri qism va ikki yarim aylanadan iborat. Shuning uchun ichki va tashqi yo'lakdagi sportchilar turli masofa yuguradi va start chizig'i "zinapoya" shaklida qo'yiladi.</li>
<li><b>Tikuvchilik:</b> yubka yoki ro'mol uchun mato yuzi, chetiga tikiladigan jiyak uzunligi — perimetr.</li>
<li><b>Ishlab chiqarish:</b> kvadrat listdan doira shaklidagi detallar kesilganda qancha chiqindi qolishini hisoblash — ayirish usuli.</li>
</ul>
<div class="box ex"><b>14-misol.</b> Tomoni 40 sm bo'lgan kvadrat shaklidagi taxtadan eng katta doira kesib olindi. Qancha chiqindi qoldi ($\pi \approx 3{,}14$)?
<ol class="steps">
<li>Eng katta doira diametri kvadrat tomoniga teng: $d = 40$ sm, $r = 20$ sm.</li>
<li>Kvadrat yuzi: $40 \cdot 40 = 1600$ $\text{sm}^2$; doira yuzi: $3{,}14 \cdot 20 \cdot 20 = 1256$ $\text{sm}^2$.</li>
<li>Chiqindi: $1600 - 1256 = 344$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $344$ $\text{sm}^2$.</p></div>

<h3>Xulosa</h3>
<ul>
<li>Murakkab shakl — oddiy shakllardan (kvadrat, to'g'ri to'rtburchak, uchburchak, doira, yarim va chorak doira) tuzilgan shakl.</li>
<li>Yuz: bo'laklar yuzlarini <b>qo'shamiz</b> yoki katta shakldan kesilgan qismni <b>ayiramiz</b>. Ikkala usul bir xil javob berishi kerak.</li>
<li>2 ta bir xil yarim doira = 1 doira; 4 ta bir xil chorak doira = 1 doira.</li>
<li>Perimetr — faqat tashqi chegara: chetdagi kesmalar va yoylar yig'indisi; ichki chiziqlar kirmaydi.</li>
<li>Yarim yoy $= \pi r$, chorak yoy $= \frac{1}{2}\pi r$; yarim doira perimetri $= \pi r + 2r$, chorak doiraniki $= \frac{1}{2}\pi r + 2r$.</li>
<li>Halqa yuzi: $\pi (R^2 - r^2)$.</li>
<li>$\pi$ qiymati shartda beriladi (3,14 yoki $\frac{22}{7}$); "$\pi$ orqali ifodalang" deyilsa, $\pi$ harf bo'lib qoladi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Tomoni 10 sm bo'lgan kvadratning bir tomoniga tashqi tomondan yarim doira yopishtirilgan (yarim doira diametri — kvadrat tomoni). Shakl yuzini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Kvadrat yuzi: $10 \cdot 10 = 100$ $\text{sm}^2$.</li><li>Yarim doira radiusi $10 : 2 = 5$ sm; yuzi: $\frac{1}{2} \cdot 3{,}14 \cdot 25 = 39{,}25$ $\text{sm}^2$.</li><li>Shakl yuzi: $100 + 39{,}25 = 139{,}25$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$139{,}25$ $\text{sm}^2$`
    },
    {
      q: String.raw`1-topshiriqdagi shaklning perimetrini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Chegara: kvadratning uchta tomoni va yarim aylana yoyi (yarim doira yopishgan tomon ichkarida qoladi).</li><li>Kesmalar: $3 \cdot 10 = 30$ sm.</li><li>Yoy: $\frac{1}{2} \cdot 3{,}14 \cdot 10 = 15{,}7$ sm.</li><li>$P = 30 + 15{,}7 = 45{,}7$ sm.</li></ol>`,
      a: String.raw`$45{,}7$ sm`
    },
    {
      q: String.raw`Tomoni 20 sm bo'lgan kvadrat ichiga unga tegib turadigan doira chizilgan. Kvadratning doiradan tashqaridagi qismi yuzini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Doira diametri kvadrat tomoniga teng: $d = 20$ sm, $r = 10$ sm.</li><li>Kvadrat yuzi: $20 \cdot 20 = 400$ $\text{sm}^2$; doira yuzi: $3{,}14 \cdot 10 \cdot 10 = 314$ $\text{sm}^2$.</li><li>Ayiramiz: $400 - 314 = 86$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$86$ $\text{sm}^2$`
    },
    {
      q: String.raw`Radiusi 14 sm bo'lgan chorak doiraning yuzi va perimetrini toping ($\pi \approx \frac{22}{7}$).`,
      steps: String.raw`<ol class="steps"><li>Yuz: $\frac{1}{4} \cdot \frac{22}{7} \cdot 14 \cdot 14 = \frac{1}{4} \cdot 616 = 154$ $\text{sm}^2$.</li><li>Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 14 = \frac{88}{4} = 22$ sm.</li><li>Perimetr: yoy + ikki radius $= 22 + 14 + 14 = 50$ sm.</li></ol>`,
      a: String.raw`$S = 154$ $\text{sm}^2$, $P = 50$ sm`
    },
    {
      q: String.raw`Diametri 20 sm bo'lgan yarim doira ichiga uchburchak chizilgan: uning asosi — diametr (20 sm), uchi esa yoyning eng yuqori nuqtasida. Yarim doiraning uchburchakdan tashqari (bo'yalgan) qismi yuzini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Radius $r = 10$ sm. Yarim doira yuzi: $\frac{1}{2} \cdot 3{,}14 \cdot 100 = 157$ $\text{sm}^2$.</li><li>Uchburchak balandligi yoyning eng yuqori nuqtasigacha, ya'ni radiusga teng: $h = 10$ sm. Yuzi: $\frac{1}{2} \cdot 20 \cdot 10 = 100$ $\text{sm}^2$.</li><li>Bo'yalgan qism: $157 - 100 = 57$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$57$ $\text{sm}^2$`
    },
    {
      q: String.raw`O'lchamlari 40 sm × 20 sm bo'lgan to'g'ri to'rtburchak ichida radiusi 10 sm bo'lgan ikkita bir xil doira bor: ular bir-biriga va to'g'ri to'rtburchak tomonlariga urinadi. To'g'ri to'rtburchakning doiralardan tashqari qismi yuzini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>To'g'ri to'rtburchak yuzi: $40 \cdot 20 = 800$ $\text{sm}^2$.</li><li>Bitta doira yuzi: $3{,}14 \cdot 10 \cdot 10 = 314$ $\text{sm}^2$; ikkitasi: $628$ $\text{sm}^2$.</li><li>Qolgan qism: $800 - 628 = 172$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$172$ $\text{sm}^2$`
    },
    {
      q: String.raw`12 m × 9 m o'lchamli to'g'ri to'rtburchakning bir burchagidan 5 m × 4 m o'lchamli to'g'ri to'rtburchak kesib olindi (L shakli). Qolgan shaklning yuzini ikki usulda va perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>Ayirish: $12 \cdot 9 - 5 \cdot 4 = 108 - 20 = 88$ $\text{m}^2$.</li><li>Qo'shish: eni $12 - 5 = 7$ m, bo'yi 9 m bo'lgan bo'lak $63$ $\text{m}^2$; eni 5 m, bo'yi $9 - 4 = 5$ m bo'lgan bo'lak $25$ $\text{m}^2$; $63 + 25 = 88$ $\text{m}^2$ ✓.</li><li>Perimetr: burchak kesilganda perimetr o'zgarmaydi: $2(12 + 9) = 42$ m. Tekshiruv: $12 + 5 + 5 + 4 + 7 + 9 = 42$ ✓.</li></ol>`,
      a: String.raw`$S = 88$ $\text{m}^2$, $P = 42$ m`
    },
    {
      q: String.raw`Futbol maydoni 90 m × 60 m o'lchamli to'g'ri to'rtburchak, uning ikki qisqa tomoniga diametri 60 m bo'lgan yarim doiralar yopishtirilgan (stadion shakli). Butun shakl yuzi va perimetrini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>To'g'ri to'rtburchak: $90 \cdot 60 = 5400$ $\text{m}^2$.</li><li>Ikki yarim doira = bitta doira, $r = 30$ m: $3{,}14 \cdot 900 = 2826$ $\text{m}^2$.</li><li>Yuz: $5400 + 2826 = 8226$ $\text{m}^2$.</li><li>Perimetr: ikki uzun tomon $2 \cdot 90 = 180$ m va ikki yarim yoy = bitta aylana: $3{,}14 \cdot 60 = 188{,}4$ m. Jami $368{,}4$ m.</li></ol>`,
      a: String.raw`$S = 8226$ $\text{m}^2$, $P = 368{,}4$ m`
    },
    {
      q: String.raw`Ikki markazdosh aylana orasidagi halqaning tashqi radiusi 14 sm, ichki radiusi 7 sm. Halqa yuzini toping ($\pi \approx \frac{22}{7}$).`,
      steps: String.raw`<ol class="steps"><li>$S = \pi (R^2 - r^2) = \frac{22}{7} \cdot (196 - 49)$.</li><li>$196 - 49 = 147$; $\frac{22}{7} \cdot 147 = 22 \cdot 21 = 462$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$462$ $\text{sm}^2$`
    },
    {
      q: String.raw`Radiusi 9 sm bo'lgan doira markazdan chiqqan uchta radius bilan 3 ta teng bo'lakka bo'lindi. Bitta bo'lakning yuzi va perimetrini toping ($\pi \approx 3{,}14$).`,
      steps: String.raw`<ol class="steps"><li>Doira yuzi: $3{,}14 \cdot 81 = 254{,}34$ $\text{sm}^2$; uchdan biri: $254{,}34 : 3 = 84{,}78$ $\text{sm}^2$.</li><li>Aylana uzunligi: $2 \cdot 3{,}14 \cdot 9 = 56{,}52$ sm; uchdan biri (yoy): $18{,}84$ sm.</li><li>Perimetr: yoy + ikki radius $= 18{,}84 + 9 + 9 = 36{,}84$ sm.</li></ol>`,
      a: String.raw`$S = 84{,}78$ $\text{sm}^2$, $P = 36{,}84$ sm`
    },
    {
      q: String.raw`Ro'molcha tomoni 14 sm bo'lgan kvadrat va uning har bir tomoniga tashqi tomondan yopishtirilgan ikkitadan bir xil yarim doiradan iborat (jami 8 ta yarim doira, har birining diametri 7 sm). Ro'molcha yuzini toping ($\pi \approx \frac{22}{7}$). Shaklni daftaringizda chizing: har bir tomonda ikkita "to'lqin" bo'lishi kerak.`,
      steps: String.raw`<ol class="steps"><li>Kvadrat: $14 \cdot 14 = 196$ $\text{sm}^2$.</li><li>8 ta yarim doira = 4 ta butun doira, har birining radiusi $3{,}5$ sm.</li><li>Bitta doira: $\frac{22}{7} \cdot 3{,}5 \cdot 3{,}5 = 22 \cdot 0{,}5 \cdot 3{,}5 = 38{,}5$ $\text{sm}^2$; to'rttasi: $154$ $\text{sm}^2$.</li><li>Ro'molcha: $196 + 154 = 350$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$350$ $\text{sm}^2$`
    }
  ],
  homework: [
    { q: String.raw`O'lchamlari 8 sm × 5 sm bo'lgan to'g'ri to'rtburchak va uning yoniga yopishtirilgan tomoni 3 sm bo'lgan kvadratdan iborat shaklning yuzini toping ($\text{sm}^2$ da).`, a: ["49"] },
    { q: String.raw`Tomoni 10 sm bo'lgan kvadrat ustiga asosi 10 sm, balandligi 6 sm bo'lgan uchburchak qo'yilgan ("uycha" shakli). Shakl yuzini toping ($\text{sm}^2$ da).`, a: ["130"] },
    { q: String.raw`10 m × 7 m o'lchamli to'g'ri to'rtburchakning bir burchagidan 4 m × 3 m o'lchamli to'g'ri to'rtburchak kesib olindi (L shakli). Qolgan shakl yuzini toping ($\text{m}^2$ da).`, a: ["58"] },
    { q: String.raw`Oldingi masaladagi L shaklning perimetrini toping (m da).`, a: ["34"], hint: "Chegarani aylanib chiqing yoki burchak kesilganda perimetr qanday o'zgarishini eslang." },
    { q: String.raw`Tomoni 12 sm bo'lgan kvadrat kartonning o'rtasidan tomoni 4 sm bo'lgan kvadrat teshik kesib olindi. Qolgan karton yuzini toping ($\text{sm}^2$ da).`, a: ["128"] },
    { q: String.raw`Radiusi 10 sm bo'lgan yarim doira yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["157"] },
    { q: String.raw`Diametri 10 sm bo'lgan yarim doira perimetrini toping (yoy va diametr; $\pi = 3{,}14$ deb oling, sm da). O'nli kasrni vergul bilan yozing.`, a: ["25.7", "25,7"] },
    { q: String.raw`Radiusi 28 sm bo'lgan chorak doira yuzini toping ($\pi = \frac{22}{7}$ deb oling, $\text{sm}^2$ da).`, a: ["616"] },
    { q: String.raw`Radiusi 28 sm bo'lgan chorak doira perimetrini toping ($\pi = \frac{22}{7}$ deb oling, sm da).`, a: ["100"], hint: "Chorak yoyga ikki radiusni qo'shing." },
    { q: String.raw`To'g'ri to'rtburchak tomonlari 12 sm va 8 sm. Uning 8 sm li tomoniga tashqi tomondan diametri 8 sm bo'lgan yarim doira yopishtirilgan. Shakl yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["121.12", "121,12"] },
    { q: String.raw`Oldingi masaladagi shaklning perimetrini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["44.56", "44,56"], hint: "Yarim doira yopishgan tomon perimetrga kirmaydi." },
    { q: String.raw`Tomoni 14 sm bo'lgan kvadratning bir uchini markaz qilib, radiusi 14 sm bo'lgan chorak doira chizilgan. Kvadratning chorak doiradan tashqaridagi qismi yuzini toping ($\pi = \frac{22}{7}$ deb oling, $\text{sm}^2$ da).`, a: ["42"] },
    { q: String.raw`Oldingi masaladagi qismning (kvadratning chorak doiradan tashqari qismi) perimetrini toping ($\pi = \frac{22}{7}$ deb oling, sm da).`, a: ["50"] },
    { q: String.raw`Tomoni 10 sm bo'lgan kvadrat ichiga unga tegib turadigan eng katta doira chizilgan. Kvadratning doiradan tashqaridagi to'rtta burchak qismi yuzlari yig'indisini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["21.5", "21,5"] },
    { q: String.raw`Radiusi 10 sm bo'lgan chorak doiradan ikki radius va ularning uchlarini tutashtiruvchi kesma hosil qilgan uchburchak kesib olindi. Qolgan qism yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["28.5", "28,5"] },
    { q: String.raw`Tomoni 20 sm bo'lgan kvadratning har bir uchida markazi shu uchda bo'lgan, radiusi 10 sm li chorak doira kesib olindi. Qolgan qism yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["86"], hint: "To'rtta chorak doira bitta butun doirani tashkil qiladi." },
    { q: String.raw`Halqaning tashqi radiusi 10 sm, ichki radiusi 6 sm. Halqa yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["200.96", "200,96"] },
    { q: String.raw`O'lchamlari 20 sm × 10 sm bo'lgan to'g'ri to'rtburchakning ikkala qisqa tomoniga tashqi tomondan diametri 10 sm bo'lgan yarim doiralar yopishtirilgan. Shakl yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["278.5", "278,5"] },
    { q: String.raw`Oldingi masaladagi shaklning perimetrini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["71.4", "71,4"] },
    { q: String.raw`O'lchamlari 20 sm × 10 sm bo'lgan to'g'ri to'rtburchakning bir qisqa tomonidan ichkariga diametri 10 sm bo'lgan yarim doira kesib olindi. Qolgan shakl yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["160.75", "160,75"] },
    { q: String.raw`Oldingi masaladagi qolgan shaklning perimetrini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["65.7", "65,7"], hint: "Kesilgan tomon o'rniga yarim aylana yoyi chegaraga aylandi." },
    { q: String.raw`Radiusi 6 sm bo'lgan doira 4 ta teng bo'lakka (chorak doiralarga) bo'lindi. Bitta bo'lakning perimetrini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["21.42", "21,42"] },
    { q: String.raw`Radiusi 4 sm bo'lgan yarim doira yuzini $\pi$ orqali ifodalang ($\text{sm}^2$ da). Javobni masalan $5\pi$ ko'rinishida yozing (π belgisini yoki "pi" ni yozing).`, a: ["8π", "8pi", "8*π", "8*pi", "π8"] },
    { q: String.raw`Radiusi 6 sm bo'lgan chorak doira perimetrini $\pi$ orqali ifodalang (sm da). Javobni masalan $2\pi+8$ ko'rinishida yozing.`, a: ["3π+12", "12+3π", "3pi+12", "12+3pi", "3*π+12", "12+3*π"] },
    { q: String.raw`Katetlari 6 sm va 8 sm, gipotenuzasi 10 sm bo'lgan to'g'ri burchakli uchburchakning gipotenuzasiga tashqi tomondan yarim doira yopishtirilgan. Shakl yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["63.25", "63,25"] },
    { q: String.raw`Deraza oynasi pastki qismi eni 80 sm, bo'yi 120 sm bo'lgan to'g'ri to'rtburchak, ustki qismi esa diametri 80 sm bo'lgan yarim doiradan iborat. Oyna uchun qancha shisha kerak? ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da)`, a: ["12112"] },
    { q: String.raw`Oldingi masaladagi deraza oynasining chetiga zich qistirma (rezina) yopishtiriladi. Qistirma uzunligini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["445.6", "445,6"] },
    { q: String.raw`Sport maydoni 100 m × 60 m to'g'ri to'rtburchak va uning ikki qisqa tomoniga yopishtirilgan diametri 60 m bo'lgan yarim doiralardan iborat. Sportchi maydon chegarasi bo'ylab bir marta aylanib chiqdi. U necha metr yugurdi? ($\pi = 3{,}14$ deb oling)`, a: ["388.4", "388,4"] },
    { q: String.raw`Oldingi masaladagi maydon atrofida kengligi 2 m bo'lgan yugurish yo'lagi bor (yo'lak maydondan tashqarida, uning to'g'ri qismlari 100 m dan). Yo'lak yuzini toping ($\pi = 3{,}14$ deb oling, $\text{m}^2$ da).`, a: ["789.36", "789,36"], hint: "To'g'ri qismlarni alohida, ikki uchdagi yoy qismlarini birgalikda halqa sifatida hisoblang." },
    { q: String.raw`Kvadrat shaklidagi gulzorning tomoni 8 m. Uning har bir burchagiga radiusi 2 m bo'lgan chorak doira shaklida atirgul ekildi, qolgan qismiga maysa. Maysa ekilgan qism yuzini toping ($\pi = 3{,}14$ deb oling, $\text{m}^2$ da).`, a: ["51.44", "51,44"] },
    { q: String.raw`Tomoni 40 sm bo'lgan kvadrat shaklidagi faner taxtadan eng katta doira kesib olindi. Qancha faner chiqindiga chiqdi? ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da)`, a: ["344"] },
    { q: String.raw`Bog' 30 m × 20 m o'lchamli to'g'ri to'rtburchak va uning 20 m li bir tomoniga tashqi tomondan yopishtirilgan yarim doiradan iborat. Bog' atrofiga qancha metr panjara kerak? ($\pi = 3{,}14$ deb oling)`, a: ["111.4", "111,4"] },
    { q: String.raw`Devor 6 m × 3 m o'lchamli. Unda diametri 2 m bo'lgan yarim doira shaklidagi deraza bor. Devorning bo'yaladigan qismi yuzini toping ($\pi = 3{,}14$ deb oling, $\text{m}^2$ da).`, a: ["16.43", "16,43"] },
    { q: String.raw`Maysazor 40 m × 25 m o'lchamli to'g'ri to'rtburchak shaklida, uning o'rtasida radiusi 5 m bo'lgan doiraviy hovuz bor. Maysa bilan qoplangan qism yuzini toping ($\pi = 3{,}14$ deb oling, $\text{m}^2$ da).`, a: ["921.5", "921,5"] },
    { q: String.raw`Radiusi 3 m bo'lgan doiraviy favvora atrofida kengligi 1 m bo'lgan yo'lka qilindi. Yo'lka yuzini toping ($\pi = 3{,}14$ deb oling, $\text{m}^2$ da).`, a: ["21.98", "21,98"] },
    { q: String.raw`Oshxona poli 6 m × 5 m o'lchamli to'g'ri to'rtburchakdan bir burchagi 2 m × 2 m kesilgan L shaklida. Polga 50 sm × 50 sm o'lchamli kafel yotqiziladi. Nechta kafel kerak?`, a: ["104"], hint: "Bitta kafel yuzini kvadrat metrda toping: 0,5 · 0,5." },
    { q: String.raw`★ Katetlari 6 sm va 8 sm, gipotenuzasi 10 sm bo'lgan to'g'ri burchakli uchburchakning katetlariga tashqi tomondan yarim doiralar, gipotenuzasiga esa uchburchakni o'z ichiga oladigan yarim doira qurilgan. Katetlardagi yarim doiralarning katta yarim doiradan tashqarida qolgan ikki qismi ("oychalar") yuzlari yig'indisini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["24"], hint: "Ikki kichik yarim doira + uchburchak − katta yarim doira." },
    { q: String.raw`★ Tomoni 10 sm bo'lgan kvadrat ichiga uning har bir tomonini diametr qilib 4 ta yarim doira chizilgan. Ular kvadrat ichida 4 ta "gulbarg" hosil qiladi. Gulbarglar yuzlari yig'indisini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["57"], hint: "4 ta yarim doira yuzlari yig'indisida har bir gulbarg ikki marta hisoblanadi." },
    { q: String.raw`★ Tomoni 4 sm bo'lgan kvadratning ikki qarama-qarshi uchini markaz qilib, radiusi 4 sm bo'lgan ikkita chorak doira chizilgan. Ular kvadrat ichida "barg" shaklini hosil qiladi (ikkala chorak doiraning umumiy qismi). Barg yuzini toping ($\pi = 3{,}14$ deb oling, $\text{sm}^2$ da).`, a: ["9.12", "9,12"], hint: "Barg kvadrat diagonali bilan ikkita bir xil segmentga bo'linadi: chorak doira − uchburchak." },
    { q: String.raw`★ Diametri 10 sm bo'lgan yarim doira ichida, uning diametrida yotuvchi diametrlari 4 sm va 6 sm bo'lgan ikki yarim doira chizilgan (ular katta yarim doira bilan bir tomonda). Katta yarim doiraning kichik yarim doiralardan tashqari qismi perimetrini toping ($\pi = 3{,}14$ deb oling, sm da).`, a: ["31.4", "31,4"], hint: "Chegara faqat uchta yarim aylana yoyidan iborat." }
  ],
  test: [
    {
      q: String.raw`O'lchamlari 6 sm × 4 sm bo'lgan to'g'ri to'rtburchakka tomoni 2 sm bo'lgan kvadrat yopishtirilgan. Hosil bo'lgan shakl yuzini toping.`,
      o: [String.raw`$24$ $\text{sm}^2$`, String.raw`$28$ $\text{sm}^2$`, String.raw`$32$ $\text{sm}^2$`, String.raw`$20$ $\text{sm}^2$`],
      c: 1,
      e: String.raw`Bo'laklar yuzlarini qo'shamiz: $6 \cdot 4 + 2 \cdot 2 = 24 + 4 = 28$ $\text{sm}^2$. $20$ — ayirib yuborish xatosi.`
    },
    {
      q: String.raw`Murakkab shakl perimetrini topishda bo'laklarni ajratuvchi ichki chiziqlar bilan nima qilinadi?`,
      o: [String.raw`Perimetrga qo'shiladi`, String.raw`Ikki marta qo'shiladi`, String.raw`Hisobga olinmaydi`, String.raw`Perimetrdan ayiriladi`],
      c: 2,
      e: String.raw`Perimetr — faqat tashqi chegara uzunligi. Ichki chiziqlar chegara emas, ular hisobga olinmaydi.`
    },
    {
      q: String.raw`Diametri 10 sm bo'lgan yarim doira yuzini toping ($\pi \approx 3{,}14$).`,
      o: [String.raw`$39{,}25$ $\text{sm}^2$`, String.raw`$78{,}5$ $\text{sm}^2$`, String.raw`$157$ $\text{sm}^2$`, String.raw`$15{,}7$ $\text{sm}^2$`],
      c: 0,
      e: String.raw`$r = 5$ sm: $\frac{1}{2} \cdot 3{,}14 \cdot 25 = 39{,}25$. $78{,}5$ — butun doira, $157$ — diametrni radius deb olish, $15{,}7$ — yoy uzunligi.`
    },
    {
      q: String.raw`Tomoni 6 sm bo'lgan kvadrat ichiga unga tegib turadigan doira chizilgan. Kvadratning doiradan tashqari qismi yuzini toping ($\pi \approx 3{,}14$).`,
      o: [String.raw`$28{,}26$ $\text{sm}^2$`, String.raw`$17{,}16$ $\text{sm}^2$`, String.raw`$26{,}58$ $\text{sm}^2$`, String.raw`$7{,}74$ $\text{sm}^2$`],
      c: 3,
      e: String.raw`$r = 3$ sm, doira yuzi $3{,}14 \cdot 9 = 28{,}26$; $36 - 28{,}26 = 7{,}74$ $\text{sm}^2$. $17{,}16$ — yuz o'rniga aylana uzunligini ayirish xatosi.`
    },
    {
      q: String.raw`Radiusi 21 sm bo'lgan chorak doira perimetrini toping ($\pi \approx \frac{22}{7}$).`,
      o: [String.raw`$33$ sm`, String.raw`$75$ sm`, String.raw`$54$ sm`, String.raw`$132$ sm`],
      c: 1,
      e: String.raw`Chorak yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 21 = 33$ sm, ikki radius $42$ sm: $33 + 42 = 75$ sm. $54$ — bitta radiusni unutish.`
    },
    {
      q: String.raw`8 sm × 6 sm o'lchamli to'g'ri to'rtburchakning bir burchagidan 3 sm × 2 sm to'g'ri to'rtburchak kesib olindi. Qolgan shakl perimetri nechaga teng?`,
      o: [String.raw`$23$ sm`, String.raw`$42$ sm`, String.raw`$28$ sm`, String.raw`$38$ sm`],
      c: 2,
      e: String.raw`Burchakdan kesilganda perimetr o'zgarmaydi: $2(8 + 6) = 28$ sm. $42$ — bu yuz ($48 - 6$), perimetr emas.`
    },
    {
      q: String.raw`Deraza oynasi 60 sm × 100 sm o'lchamli to'g'ri to'rtburchak (eni 60 sm) va uning ustidagi diametri 60 sm bo'lgan yarim doiradan iborat. Oyna chegarasi uzunligini toping ($\pi \approx 3{,}14$).`,
      o: [String.raw`$354{,}2$ sm`, String.raw`$260$ sm`, String.raw`$414{,}2$ sm`, String.raw`$448{,}4$ sm`],
      c: 0,
      e: String.raw`$100 + 60 + 100 = 260$ sm va yarim yoy $\frac{1}{2} \cdot 3{,}14 \cdot 60 = 94{,}2$ sm: $354{,}2$ sm. $414{,}2$ — ichki 60 sm li chiziqni ham qo'shish xatosi.`
    },
    {
      q: String.raw`Halqaning tashqi radiusi 5 sm, ichki radiusi 3 sm. Halqa yuzini toping ($\pi \approx 3{,}14$).`,
      o: [String.raw`$12{,}56$ $\text{sm}^2$`, String.raw`$25{,}12$ $\text{sm}^2$`, String.raw`$106{,}76$ $\text{sm}^2$`, String.raw`$50{,}24$ $\text{sm}^2$`],
      c: 3,
      e: String.raw`$\pi (R^2 - r^2) = 3{,}14 \cdot (25 - 9) = 3{,}14 \cdot 16 = 50{,}24$. $12{,}56$ — $\pi (R - r)^2$ deb hisoblash xatosi.`
    },
    {
      q: String.raw`Stadion maydoni 80 m × 50 m to'g'ri to'rtburchak va ikki qisqa tomoniga yopishtirilgan diametri 50 m bo'lgan yarim doiralardan iborat. Maydon chegarasi bo'ylab bir aylana necha metr? ($\pi \approx 3{,}14$)`,
      o: [String.raw`$260$ m`, String.raw`$238{,}5$ m`, String.raw`$317$ m`, String.raw`$474$ m`],
      c: 2,
      e: String.raw`Ikki to'g'ri qism $2 \cdot 80 = 160$ m, ikki yarim yoy = bitta aylana: $3{,}14 \cdot 50 = 157$ m. Jami $317$ m. $260$ — to'g'ri to'rtburchak perimetri.`
    },
    {
      q: String.raw`Kvadrat plitka tomoni 20 sm. Uning ichiga har bir tomonini diametr qilib 4 ta yarim doira chizilgan, ular 4 ta "gulbarg" hosil qiladi. Gulbarglar yuzlari yig'indisini toping ($\pi \approx 3{,}14$).`,
      o: [String.raw`$314$ $\text{sm}^2$`, String.raw`$228$ $\text{sm}^2$`, String.raw`$86$ $\text{sm}^2$`, String.raw`$628$ $\text{sm}^2$`],
      c: 1,
      e: String.raw`4 ta yarim doira $= 2$ doira $= 2 \cdot 3{,}14 \cdot 100 = 628$; ularda gulbarglar ikki marta sanaladi, shuning uchun kvadrat yuzini ayiramiz: $628 - 400 = 228$ $\text{sm}^2$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1) — \"Murakkab shakllarning yuzi va perimetri\" mavzusi, 153–161-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), XII kitob — doiralar yuzlari diametrlar kvadratlari kabi nisbatda ekani haqidagi 2-taklif.",
    "T. L. Heath. \"A History of Greek Mathematics\", 1-jild (1921) — Xiosli Gippokratning oychalar (lunulalar) haqidagi ishlari.",
    "Encyclopaedia Britannica: \"Hippocrates of Chios\" maqolasi.",
    "Ya. I. Perelman. \"Qiziqarli geometriya\" — amaliy o'lchash va yuz hisoblash masalalari."
  ]
};
