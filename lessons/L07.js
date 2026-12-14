// 7-dars: Kasrni natural songa bo'lish
export default {
  n: 7,
  title: "Kasrni natural songa bo'lish",
  book: "M6-1, 28–32",
  goals: [
    "Bu darsdan keyin siz kasrni natural songa bo'lishni \"teng taqsimlash\" sifatida tushunasiz va uni doira, tasma va sonlar o'qi yordamida tasvirlay olasiz.",
    "Bu darsdan keyin siz \"$\\frac{a}{b}$ ni $n$ ga bo'lish\" va \"$\\frac{a}{b}$ ning $\\frac{1}{n}$ qismini topish\" bir xil ekanini bilasiz va bo'lishni ko'paytirishga almashtira olasiz.",
    "Bu darsdan keyin siz $\\frac{a}{b} : n = \\frac{a}{b \\cdot n}$ qoidasi bilan hisoblaysiz, surat $n$ ga bo'linganda esa qisqa yo'l — suratni bo'lishdan foydalanasiz.",
    "Bu darsdan keyin siz natijani qisqarmas kasr ko'rinishida yozasiz, aralash sonni natural songa bo'la olasiz va javobni ko'paytirish orqali tekshirasiz.",
    "Bu darsdan keyin siz kasrni natural songa bo'lishga doir hayotiy masalalarni (sharbat, tasma, pitsa, yer maydoni) yecha olasiz."
  ],
  theory: String.raw`
<h3>Kasrni natural songa bo'lish — bu uni teng bo'laklarga taqsimlash</h3>
<p>Natural sonlarni bo'lishni yaxshi bilasiz: 12 ta olmani 3 bolaga teng taqsimlasak, har biriga $12 : 3 = 4$ tadan olma tegadi. Endi butun narsa emas, uning <b>bir qismi</b> taqsimlanadigan holatni ko'raylik.</p>
<p>Stol ustida pitsaning yarmi, ya'ni $\frac{1}{2}$ qismi qoldi. Uni ikki bola teng bo'lishmoqchi. Har bir bolaga pitsaning qancha qismi tegadi? Yarim pitsani o'rtasidan kessak, ikkita bir xil bo'lak hosil bo'ladi. Butun pitsaga qarasak, bunday bo'laklardan 4 tasi butun pitsani tashkil qiladi — demak har bir bo'lak pitsaning $\frac{1}{4}$ qismi.</p>
<figure class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="Pitsaning yarmi ikki teng bo'lakka bo'lingan: har biri chorak">
<circle cx="130" cy="130" r="105" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<path d="M130 130 L130 25 A105 105 0 0 0 25 130 Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<path d="M130 130 L25 130 A105 105 0 0 0 130 235 Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<text x="88" y="98" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">1/4</text>
<text x="88" y="178" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">1/4</text>
<text x="185" y="135" fill="currentColor" font-size="16" text-anchor="middle">bo'sh</text>
<line x1="265" y1="130" x2="315" y2="130" stroke="currentColor" stroke-width="3"/>
<path d="M315 122 L330 130 L315 138 Z" fill="currentColor"/>
<text x="445" y="95" fill="currentColor" font-size="20" text-anchor="middle">1/2 : 2 = 1/4</text>
<text x="445" y="135" fill="currentColor" font-size="16" text-anchor="middle">1-bola: ko'k bo'lak</text>
<text x="445" y="165" fill="currentColor" font-size="16" text-anchor="middle">2-bola: qizil bo'lak</text>
<text x="445" y="200" fill="currentColor" font-size="16" text-anchor="middle">har biri pitsaning 1/4 qismi</text>
</svg><figcaption>Yarim pitsa ikki bolaga teng taqsimlandi: $\frac{1}{2} : 2 = \frac{1}{4}$.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Kasrni $n$ natural songa <b>bo'lish</b> — bu shu kasr bilan ifodalangan miqdorni $n$ ta <b>teng</b> qismga ajratib, bitta qism qanchaga teng ekanini topish demakdir. Yozuvda $\frac{a}{b} : n$ (darsliklarda $\frac{a}{b} \div n$ ham uchraydi; ikkala belgi bir xil ma'noni beradi).</div>
<p>Bo'lish natijasini <b>bo'linma</b>, bo'linayotgan kasrni <b>bo'linuvchi</b>, $n$ sonini <b>bo'luvchi</b> deymiz — natural sonlardagi atamalar bu yerda ham o'z kuchida qoladi. Muhimi: 1 dan katta natural songa bo'lganda natija har doim <b>kichrayadi</b>, chunki bitta ulush butun miqdordan kichik.</p>

<h3>Bo'lish va "qismini topish" — bitta amalning ikki nomi</h3>
<p>Yarim pitsani ikki bolaga bo'lganimizda har bir bola yarim pitsaning <b>yarmini</b> oldi. "Yarmi" — bu $\frac{1}{2}$ qismi. Demak:</p>
<p>$$\frac{1}{2} : 2 \quad \text{va} \quad \frac{1}{2} \text{ ning } \frac{1}{2} \text{ qismi}$$ — bir xil narsa.</p>
<p>Oldingi mavzudan bilasizki, sonning qismini topish uchun uni shu kasrga ko'paytiramiz: $\frac{1}{2}$ ning $\frac{1}{2}$ qismi $= \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$. Xuddi shu javobni pitsa rasmida ham ko'rdik.</p>
<p>Uch kishiga bo'lsak-chi? Har biri miqdorning uchdan birini, ya'ni $\frac{1}{3}$ qismini oladi. To'rt kishiga — $\frac{1}{4}$ qismini. Umuman:</p>
<div class="box rule"><b>Qoida.</b> Kasrni $n$ natural songa bo'lish — shu kasrning $\frac{1}{n}$ qismini topish demakdir. Shuning uchun bo'lishni ko'paytirish bilan almashtirish mumkin:
$$\frac{a}{b} : n = \frac{a}{b} \cdot \frac{1}{n}.$$</div>
<p>$\frac{1}{n}$ soni $n$ ning <b>teskari soni</b> deyiladi: ularning ko'paytmasi 1 ga teng ($n \cdot \frac{1}{n} = 1$). Masalan, 2 ning teskarisi $\frac{1}{2}$, 5 ning teskarisi $\frac{1}{5}$, 9 ning teskarisi $\frac{1}{9}$.</p>
<div class="box ex"><b>1-misol.</b> Pitsaning $\frac{1}{4}$ qismi 2 bolaga teng taqsimlandi. Har bir bola pitsaning qancha qismini oladi?
<ol class="steps">
<li>Bo'lish yozamiz: $\frac{1}{4} : 2$.</li>
<li>2 ga bo'lish — $\frac{1}{2}$ qismini olish: $\frac{1}{4} : 2 = \frac{1}{4} \cdot \frac{1}{2}$.</li>
<li>Kasrlarni ko'paytiramiz (surat suratga, maxraj maxrajga): $\frac{1 \cdot 1}{4 \cdot 2} = \frac{1}{8}$.</li>
</ol>
<p><b>Javob:</b> har bir bola pitsaning $\frac{1}{8}$ qismini oladi.</p></div>
<div class="box ex"><b>2-misol.</b> Pitsaning $\frac{4}{5}$ qismi 4 bolaga teng taqsimlandi. Har biriga qancha tegadi?
<ol class="steps">
<li>$\frac{4}{5} : 4 = \frac{4}{5} \cdot \frac{1}{4}$.</li>
<li>Ko'paytiramiz: $\frac{4 \cdot 1}{5 \cdot 4} = \frac{4}{20}$.</li>
<li>Qisqartiramiz (surat va maxrajni 4 ga bo'lamiz): $\frac{4}{20} = \frac{1}{5}$.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{5}$ qism. Rasmda ham shunday: $\frac{4}{5}$ — bu to'rtta beshdan bir bo'lak, to'rt bolaning har biri bittadan bo'lak oladi.</p></div>

<h3>Uch qadamli qoida: bo'lishni ko'paytirishga aylantiramiz</h3>
<p>Yuqoridagi fikrni har safar takrorlamaslik uchun uni uch qadamga keltiramiz. Bu qoidani yod olib qo'ying — keyingi darslarda kasrni kasrga bo'lishda ham aynan shu yo'l ishlaydi.</p>
<table class="tbl">
<tr><th>Qadam</th><th>Nima qilamiz</th><th>$\frac{3}{4} : 2$ misolida</th></tr>
<tr><td>1</td><td>Bo'linuvchi kasrni <b>o'z holicha</b> qoldiramiz</td><td>$\frac{3}{4}$</td></tr>
<tr><td>2</td><td>Bo'lish belgisini ":" <b>ko'paytirish</b> "·" belgisiga almashtiramiz</td><td>$\frac{3}{4} \cdot$</td></tr>
<tr><td>3</td><td>Bo'luvchi sonni uning <b>teskarisiga</b> almashtiramiz</td><td>$\frac{3}{4} \cdot \frac{1}{2} = \frac{3}{8}$</td></tr>
</table>
<p>Ko'paytirishni bajarganda surat o'zgarmaydi ($a \cdot 1 = a$), maxraj esa $n$ ga ko'payadi. Shunday qilib qisqa formula hosil bo'ladi:</p>
<div class="box rule"><b>Qoida.</b> Kasrni natural songa bo'lish uchun kasrning <b>suratini o'zgarishsiz</b> qoldirib, <b>maxrajini shu songa ko'paytirish</b> kerak:
$$\frac{a}{b} : n = \frac{a}{b \cdot n}.$$
Natijani iloji boricha qisqartiring.</div>
<p>Nega maxraj ko'payadi? Chunki har bir bo'lakni yana $n$ ta mayda bo'lakka kesamiz — butun ham $n$ marta ko'p mayda bo'lakdan iborat bo'lib qoladi. Quyidagi to'rtburchak modelida buni aniq ko'rish mumkin: $\frac{3}{4}$ ni 2 ga bo'lish uchun har bir chorakni gorizontal chiziq bilan ikkiga bo'ldik. Endi butun kvadrat $4 \cdot 2 = 8$ ta katakdan iborat, bitta ulush esa 3 ta katak.</p>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Kvadratning to'rtdan uch qismi ikkiga bo'linib, sakkizdan uch qismi hosil bo'lgani">
<rect x="20" y="20" width="200" height="200" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="20" y="20" width="150" height="200" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/>
<line x1="70" y1="20" x2="70" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="120" y1="20" x2="120" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="170" y1="20" x2="170" y2="220" stroke="currentColor" stroke-width="2"/>
<text x="120" y="245" fill="currentColor" font-size="16" text-anchor="middle">3/4 bo'yalgan</text>
<line x1="235" y1="120" x2="285" y2="120" stroke="currentColor" stroke-width="3"/>
<path d="M285 112 L300 120 L285 128 Z" fill="currentColor"/>
<text x="262" y="105" fill="currentColor" font-size="16" text-anchor="middle">: 2</text>
<rect x="320" y="20" width="200" height="200" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="320" y="20" width="150" height="100" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<rect x="320" y="120" width="150" height="100" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/>
<line x1="370" y1="20" x2="370" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="420" y1="20" x2="420" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="470" y1="20" x2="470" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="320" y1="120" x2="520" y2="120" stroke="currentColor" stroke-width="2"/>
<text x="420" y="245" fill="currentColor" font-size="16" text-anchor="middle">qizil: 3 katak 8 tadan = 3/8</text>
</svg><figcaption>$\frac{3}{4} : 2 = \frac{3}{8}$: surat 3 o'zgarmadi, maxraj $4 \cdot 2 = 8$ bo'ldi.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> $\frac{1}{3} : 4$ ni hisoblang.
<ol class="steps">
<li>Surat o'zgarmaydi: 1.</li>
<li>Maxrajni 4 ga ko'paytiramiz: $3 \cdot 4 = 12$.</li>
<li>$\frac{1}{3} : 4 = \frac{1}{12}$ — qisqarmaydi.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{12}$.</p></div>
<div class="box ex"><b>4-misol.</b> $\frac{3}{5} : 6$ ni hisoblang va javobni qisqarmas kasr ko'rinishida yozing.
<ol class="steps">
<li>$\frac{3}{5} : 6 = \frac{3}{5 \cdot 6} = \frac{3}{30}$.</li>
<li>3 va 30 ning EKUBi 3. Qisqartiramiz: $\frac{3}{30} = \frac{1}{10}$.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{10}$.</p></div>

<h3>Qisqartirishni ko'paytirishdan oldin bajarish qulayroq</h3>
<p>4-misolda avval katta maxraj (30) hosil qilib, keyin qisqartirdik. Sonlar kattaroq bo'lsa, bu noqulay. Shuning uchun <b>ko'paytirishdan oldin</b> qisqartirgan ma'qul: kasr chizig'i ustida turgan surat bilan pastdagi ko'paytuvchilardan birini umumiy bo'luvchiga bo'lamiz.</p>
<div class="box ex"><b>5-misol.</b> $\frac{9}{10} : 6$ ni hisoblang.
<ol class="steps">
<li>Ko'paytmaga aylantiramiz: $\frac{9}{10} : 6 = \frac{9}{10 \cdot 6}$.</li>
<li>Surat 9 va ko'paytuvchi 6 ning umumiy bo'luvchisi 3: $9 : 3 = 3$, $6 : 3 = 2$.</li>
<li>$\frac{3}{10 \cdot 2} = \frac{3}{20}$.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{20}$. Tekshiruv: avval ko'paytirsak $\frac{9}{60}$, qisqartirsak ham $\frac{3}{20}$ — javob bir xil, faqat hisob og'irroq.</p></div>
<div class="box ex"><b>6-misol.</b> $\frac{12}{13} : 18$ ni hisoblang.
<ol class="steps">
<li>$\frac{12}{13} : 18 = \frac{12}{13 \cdot 18}$.</li>
<li>12 va 18 ning EKUBi 6: $12 : 6 = 2$, $18 : 6 = 3$.</li>
<li>$\frac{2}{13 \cdot 3} = \frac{2}{39}$.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{39}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Faqat <b>surat</b> bilan <b>maxrajdagi</b> son qisqartiriladi. Maxrajdagi ikki son ($13$ va $18$) bir-biri bilan qisqartirilmaydi — ular ikkalasi ham pastda.</div>

<h3>Qisqa yo'l: surat bo'luvchiga bo'linsa, suratni bo'lamiz</h3>
<p>Ba'zan bundan ham tezroq yo'l bor. $\frac{6}{7}$ ni 3 ga bo'laylik. $\frac{6}{7}$ — bu oltita "yettidan bir" bo'lak. Oltita bo'lakni uch kishiga bo'lsak, har biriga ikkitadan bo'lak tegadi, ya'ni $\frac{2}{7}$.</p>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="Tasma 7 bo'lakka bo'lingan, 6 tasi uch guruhga ikkitadan ajratilgan">
<rect x="35" y="60" width="490" height="60" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="35" y="60" width="140" height="60" fill="var(--blue2)"/>
<rect x="175" y="60" width="140" height="60" fill="var(--red)"/>
<rect x="315" y="60" width="140" height="60" fill="var(--soft)"/>
<line x1="105" y1="60" x2="105" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="175" y1="60" x2="175" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="245" y1="60" x2="245" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="315" y1="60" x2="315" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="385" y1="60" x2="385" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="455" y1="60" x2="455" y2="120" stroke="currentColor" stroke-width="2"/>
<rect x="35" y="60" width="490" height="60" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="105" y="45" fill="currentColor" font-size="16" text-anchor="middle">1-ulush: 2/7</text>
<text x="245" y="45" fill="currentColor" font-size="16" text-anchor="middle">2-ulush: 2/7</text>
<text x="385" y="45" fill="currentColor" font-size="16" text-anchor="middle">3-ulush: 2/7</text>
<text x="490" y="45" fill="currentColor" font-size="16" text-anchor="middle">bo'sh</text>
<text x="280" y="160" fill="currentColor" font-size="18" text-anchor="middle">6/7 : 3 = (6 : 3)/7 = 2/7</text>
</svg><figcaption>Tasma modeli: oltita yettidan bir bo'lak uch ulushga ikkitadan bo'lindi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Agar kasrning surati $n$ ga qoldiqsiz bo'linsa, suratni $n$ ga bo'lib, maxrajni o'z holicha qoldirish mumkin:
$$\frac{a}{b} : n = \frac{a : n}{b}.$$</div>
<p>Ikkala yo'l ham bir xil javob beradi: $\frac{6}{7} : 3 = \frac{6}{21} = \frac{2}{7}$. Ikkinchi yo'lda faqat qisqartirish avtomatik ravishda bajarilgan bo'ladi.</p>
<div class="box ex"><b>7-misol.</b> $\frac{8}{9} : 4$ ni ikki usulda hisoblang.
<ol class="steps">
<li>1-usul (maxrajni ko'paytirish): $\frac{8}{9 \cdot 4} = \frac{8}{36} = \frac{2}{9}$.</li>
<li>2-usul (suratni bo'lish): $8 : 4 = 2$, demak $\frac{2}{9}$.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{9}$ — ikkala usulda ham.</p></div>
<div class="box ex"><b>8-misol.</b> $\frac{10}{11} : 5$ ni hisoblang.
<ol class="steps">
<li>Surat 10 soni 5 ga bo'linadi: $10 : 5 = 2$.</li>
<li>Maxraj o'zgarmaydi: $\frac{2}{11}$.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{11}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Suratni emas, <b>maxrajni</b> bo'lib yuborish: $\frac{3}{4} : 2 = \frac{3}{2}$ — noto'g'ri! Maxrajni bo'lsak, bo'laklar kattalashadi va natija ham kattalashadi, vaholanki bo'lganda natija kichrayishi kerak edi. To'g'risi: $\frac{3}{4} : 2 = \frac{3}{8}$. Esda tuting: bo'lishda <b>surat bo'linadi</b> yoki <b>maxraj ko'paytiriladi</b> — boshqa yo'l yo'q.</div>

<h3>Sonlar o'qida bo'lish: kesmani teng qismlarga ajratamiz</h3>
<p>Kasrni natural songa bo'lish uzunliklar bilan ishlaganda ayniqsa tabiiy ko'rinadi. Darslikdagi masalani ko'raylik: uzunligi $\frac{3}{4}$ m bo'lgan sim 5 ta teng bo'lakka bo'lindi. Har bir bo'lak qancha?</p>
<figure class="fig"><svg viewBox="0 0 600 170" role="img" aria-label="0 dan 1 metrgacha sonlar o'qi, 3/4 metr besh teng bo'lakka bo'lingan">
<line x1="40" y1="90" x2="560" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="78" x2="40" y2="102" stroke="currentColor" stroke-width="2"/>
<line x1="160" y1="80" x2="160" y2="100" stroke="currentColor" stroke-width="2"/>
<line x1="280" y1="80" x2="280" y2="100" stroke="currentColor" stroke-width="2"/>
<line x1="400" y1="78" x2="400" y2="102" stroke="currentColor" stroke-width="2"/>
<line x1="520" y1="78" x2="520" y2="102" stroke="currentColor" stroke-width="2"/>
<text x="40" y="60" fill="currentColor" font-size="16" text-anchor="middle">0</text>
<text x="160" y="60" fill="currentColor" font-size="16" text-anchor="middle">1/4</text>
<text x="280" y="60" fill="currentColor" font-size="16" text-anchor="middle">2/4</text>
<text x="400" y="60" fill="currentColor" font-size="16" text-anchor="middle">3/4</text>
<text x="520" y="60" fill="currentColor" font-size="16" text-anchor="middle">1 m</text>
<line x1="40" y1="90" x2="400" y2="90" stroke="var(--red)" stroke-width="6"/>
<line x1="112" y1="82" x2="112" y2="98" stroke="var(--blue2)" stroke-width="3"/>
<line x1="184" y1="82" x2="184" y2="98" stroke="var(--blue2)" stroke-width="3"/>
<line x1="256" y1="82" x2="256" y2="98" stroke="var(--blue2)" stroke-width="3"/>
<line x1="328" y1="82" x2="328" y2="98" stroke="var(--blue2)" stroke-width="3"/>
<path d="M40 112 Q76 135 112 112" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<text x="76" y="150" fill="currentColor" font-size="16" text-anchor="middle">3/20 m</text>
<text x="300" y="150" fill="currentColor" font-size="16" text-anchor="middle">5 ta teng bo'lak, har biri 3/20 m</text>
</svg><figcaption>Qizil kesma — $\frac{3}{4}$ m sim; ko'k belgilar uni 5 ta teng bo'lakka ajratadi.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> Uzunligi $\frac{3}{4}$ m bo'lgan sim 5 ta teng bo'lakka bo'lindi. Har bir bo'lakning uzunligini toping.
<ol class="steps">
<li>Bitta bo'lak — butun simning beshdan biri: $\frac{3}{4} : 5$.</li>
<li>Maxrajni 5 ga ko'paytiramiz: $\frac{3}{4 \cdot 5} = \frac{3}{20}$.</li>
<li>Tekshiruv: $\frac{3}{20} \cdot 5 = \frac{15}{20} = \frac{3}{4}$ ✓.</li>
</ol>
<p><b>Javob:</b> har bir bo'lak $\frac{3}{20}$ m (ya'ni 15 sm).</p></div>
<p>Javobni santimetrda tekshirib ko'rish ham foydali: $\frac{3}{4}$ m $= 75$ sm, $75 : 5 = 15$ sm, $\frac{3}{20}$ m $= 100 \cdot 3 : 20 = 15$ sm. Ikki yo'l bir xil natija berdi.</p>

<h3>Aralash son va noto'g'ri kasrni bo'lish</h3>
<p>Qoida faqat to'g'ri kasrlar uchun emas, <b>noto'g'ri kasrlar</b> uchun ham ishlaydi. Aralash sonni bo'lishdan oldin esa uni albatta noto'g'ri kasrga aylantirish kerak: $c\frac{a}{b} = \frac{c \cdot b + a}{b}$.</p>
<div class="box ex"><b>10-misol.</b> $2\frac{1}{4} : 3$ ni hisoblang.
<ol class="steps">
<li>Noto'g'ri kasrga aylantiramiz: $2\frac{1}{4} = \frac{2 \cdot 4 + 1}{4} = \frac{9}{4}$.</li>
<li>Surat 9 soni 3 ga bo'linadi: $\frac{9}{4} : 3 = \frac{9 : 3}{4} = \frac{3}{4}$.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{4}$.</p></div>
<div class="box ex"><b>11-misol.</b> $7\frac{1}{2} : 5$ ni hisoblang. Javobni noto'g'ri kasr va aralash son ko'rinishida yozing.
<ol class="steps">
<li>$7\frac{1}{2} = \frac{15}{2}$.</li>
<li>$\frac{15}{2} : 5 = \frac{15 : 5}{2} = \frac{3}{2}$.</li>
<li>Aralash son ko'rinishida: $\frac{3}{2} = 1\frac{1}{2}$.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{2} = 1\frac{1}{2}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Aralash sonda faqat butun qismni bo'lish: $2\frac{1}{4} : 3 \ne$ "$\frac{2}{3}$ va $\frac{1}{4}$". Butun qism va kasr qism birgalikda bitta son — ularni ajratib, faqat bittasini bo'lib bo'lmaydi. Avval noto'g'ri kasrga aylantiring!</div>
<p>Butun qism bo'luvchiga bo'linsa, aralash sonni qismlab bo'lish ham mumkin, lekin bunda <b>ikkala</b> qismni bo'lish shart: $6\frac{3}{5} : 3 = 2 + \frac{1}{5} = 2\frac{1}{5}$, chunki $6 : 3 = 2$ va $\frac{3}{5} : 3 = \frac{1}{5}$. Noto'g'ri kasr orqali tekshiramiz: $\frac{33}{5} : 3 = \frac{11}{5} = 2\frac{1}{5}$ ✓.</p>

<h3>Javobni ko'paytirish orqali tekshirish va noma'lumni topish</h3>
<p>Natural sonlarda bo'lishni ko'paytirish bilan tekshirar edik: $12 : 3 = 4$, chunki $4 \cdot 3 = 12$. Kasrlarda ham xuddi shunday:</p>
<div class="box rule"><b>Qoida.</b> Agar $\frac{a}{b} : n = \frac{c}{d}$ bo'lsa, u holda $\frac{c}{d} \cdot n = \frac{a}{b}$. Bo'linmani bo'luvchiga ko'paytirsak, bo'linuvchi hosil bo'lishi kerak.</div>
<p>Bu qoidadan noma'lum ko'paytuvchini topishda ham foydalanamiz: $x \cdot n = \frac{a}{b}$ bo'lsa, $x = \frac{a}{b} : n$.</p>
<div class="box ex"><b>12-misol.</b> Tenglamani yeching: $x \cdot 6 = \frac{4}{5}$.
<ol class="steps">
<li>Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi: $x = \frac{4}{5} : 6$.</li>
<li>$\frac{4}{5 \cdot 6}$; 4 va 6 ni 2 ga qisqartiramiz: $\frac{2}{5 \cdot 3} = \frac{2}{15}$.</li>
<li>Tekshiruv: $\frac{2}{15} \cdot 6 = \frac{12}{15} = \frac{4}{5}$ ✓.</li>
</ol>
<p><b>Javob:</b> $x = \frac{2}{15}$.</p></div>
<div class="box ex"><b>13-misol.</b> Qaysi kasrni 5 ga bo'lganda $\frac{2}{15}$ hosil bo'ladi?
<ol class="steps">
<li>$\square : 5 = \frac{2}{15}$ bo'lsa, $\square = \frac{2}{15} \cdot 5$.</li>
<li>$\frac{2 \cdot 5}{15} = \frac{10}{15} = \frac{2}{3}$.</li>
<li>Tekshiruv: $\frac{2}{3} : 5 = \frac{2}{15}$ ✓.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{3}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> 1 dan katta natural songa bo'lganda natija <b>har doim kichrayadi</b>. Agar bo'lishdan keyin kasr kattalashib ketsa (masalan $\frac{3}{4} : 2 = \frac{3}{2}$ chiqsa), demak xato qilgansiz — maxrajni bo'lib yuborgansiz. 1 ga bo'lganda esa kasr o'zgarmaydi: $\frac{a}{b} : 1 = \frac{a}{b}$.</div>

<h3>Ketma-ket bo'lish va ifodalar</h3>
<p>Kasrni bir necha marta ketma-ket bo'lish mumkin. Har bir bo'lishda maxraj yana ko'payadi, shuning uchun bo'luvchilarni oldindan ko'paytirib olish ham mumkin:</p>
<p>$$\frac{2}{3} : 4 : 2 = \frac{2}{3 \cdot 4} : 2 = \frac{2}{3 \cdot 4 \cdot 2} = \frac{2}{24} = \frac{1}{12}.$$</p>
<p>Bu $\frac{2}{3} : (4 \cdot 2) = \frac{2}{3} : 8$ bilan bir xil: avval 4 ga, keyin 2 ga bo'lish — 8 ga bo'lishning o'zi.</p>
<div class="box ex"><b>14-misol.</b> Ifodaning qiymatini toping: $\frac{3}{4} : 3 + \frac{1}{8}$.
<ol class="steps">
<li>Amallar tartibi: avval bo'lish. $\frac{3}{4} : 3 = \frac{3 : 3}{4} = \frac{1}{4}$.</li>
<li>Keyin qo'shish: $\frac{1}{4} + \frac{1}{8} = \frac{2}{8} + \frac{1}{8} = \frac{3}{8}$.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{8}$.</p></div>
<div class="box ex"><b>15-misol.</b> Qaysi biri katta: $\frac{5}{6} : 5$ yoki $\frac{4}{5} : 4$?
<ol class="steps">
<li>$\frac{5}{6} : 5 = \frac{1}{6}$; $\frac{4}{5} : 4 = \frac{1}{5}$.</li>
<li>Suratlari teng kasrlardan maxraji kichigi katta: $\frac{1}{5} \gt \frac{1}{6}$.</li>
</ol>
<p><b>Javob:</b> $\frac{4}{5} : 4$ katta.</p></div>

<h3>Hayotiy masalalar: teng taqsimlashni bo'lish orqali yechamiz</h3>
<p>"Teng taqsimlandi", "teng bo'lakka bo'lindi", "har biriga qanchadan", "bir kunda o'rtacha" degan so'zlarni ko'rsangiz — bu bo'lish masalasi. Bo'linuvchi — taqsimlanayotgan miqdor (kasr), bo'luvchi — necha qismga bo'linayotgani (natural son).</p>
<div class="box ex"><b>16-misol.</b> $\frac{3}{5}$ l apelsin sharbati 3 ta stakanga teng quyildi. Har bir stakanda necha litr sharbat bor?
<ol class="steps">
<li>$\frac{3}{5} : 3$ — surat 3 ga bo'linadi.</li>
<li>$\frac{3 : 3}{5} = \frac{1}{5}$.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{5}$ l (200 ml).</p></div>
<div class="box ex"><b>17-misol.</b> $\frac{7}{8}$ kg yeryong'oq 5 ta qutiga teng qadoqlandi. Har bir qutida necha kilogramm yeryong'oq bor?
<ol class="steps">
<li>$\frac{7}{8} : 5$ — surat 7 soni 5 ga bo'linmaydi, maxrajni ko'paytiramiz.</li>
<li>$\frac{7}{8 \cdot 5} = \frac{7}{40}$ — qisqarmaydi.</li>
</ol>
<p><b>Javob:</b> $\frac{7}{40}$ kg (175 g).</p></div>
<div class="box ex"><b>18-misol.</b> Dehqon yerning $\frac{9}{10}$ qismini 3 xil ekin uchun teng bo'ldi. Yer maydoni 60 gektar. Har bir ekinga necha gektar ajratilgan?
<ol class="steps">
<li>Bitta ekinga yerning $\frac{9}{10} : 3 = \frac{3}{10}$ qismi to'g'ri keladi.</li>
<li>60 gektarning $\frac{3}{10}$ qismi: $60 \cdot \frac{3}{10} = 18$ gektar.</li>
<li>Tekshiruv: $3 \cdot 18 = 54$ gektar, $60 \cdot \frac{9}{10} = 54$ ✓.</li>
</ol>
<p><b>Javob:</b> 18 gektar.</p></div>
<div class="box fact"><b>Hayotda.</b> Oshpazlar retseptlarni doimo kasrlarga bo'lishadi. Agar 6 kishilik palov uchun $\frac{3}{4}$ kg sabzi kerak bo'lsa, bir kishilik ulush $\frac{3}{4} : 6 = \frac{1}{8}$ kg, ya'ni 125 g. Dorixonada ham shunday: shifokor kuniga $\frac{1}{2}$ tabletka buyursa va uni ertalab va kechqurun ikkiga bo'lib ichish kerak bo'lsa, har safar $\frac{1}{2} : 2 = \frac{1}{4}$ tabletka ichiladi.</div>

<h3>Kasrlarni bo'lish tarixidan</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misrliklar kasrlarni asosan surati 1 ga teng kasrlar ("birlik kasrlar") yig'indisi shaklida yozishgan. Miloddan avvalgi XVII asrga oid <b>Rind papirusi</b>da (kotib Axmes ko'chirgan) $2$ ni toq sonlarga bo'lish natijalari jadvali bor — ya'ni ular ham "bir miqdorni teng bo'laklarga bo'lish" masalasini juda ko'p yechishgan.</div>
<div class="box fact"><b>Tarixdan.</b> Hind matematiklari kasrni songa bo'lishni hozirgidek qoidaga keltirishgan: bo'luvchini teskarisiga almashtirib, ko'paytirish. IX asrda yashagan <b>Mahavira</b> o'z asarida shu qoidani bayon qilgan. Samarqandda Ulug'bek rasadxonasida ishlagan <b>G'iyosiddin Jamshid al-Koshiy</b> esa 1427-yilda yozgan "Miftoh al-hisob" ("Hisob kaliti") kitobida oddiy va o'nli kasrlar ustida amallarni batafsil tushuntirgan.</div>

<h3>Xulosa</h3>
<ul>
<li>Kasrni $n$ natural songa bo'lish — kasr ifodalagan miqdorni $n$ ta teng qismga ajratish, ya'ni uning $\frac{1}{n}$ qismini topish.</li>
<li>Uch qadam: kasrni o'z holicha qoldiring, ":" ni "·" ga almashtiring, sonni teskarisiga ($\frac{1}{n}$ ga) almashtiring.</li>
<li>Asosiy formula: $\frac{a}{b} : n = \frac{a}{b \cdot n}$ — surat o'zgarmaydi, maxraj $n$ ga ko'payadi.</li>
<li>Surat $n$ ga bo'linsa, qisqa yo'l: $\frac{a}{b} : n = \frac{a : n}{b}$.</li>
<li>Ko'paytirishdan oldin qisqartiring; javobni qisqarmas kasr ko'rinishida yozing.</li>
<li>Aralash sonni avval noto'g'ri kasrga aylantiring, so'ng bo'ling.</li>
<li>Tekshiruv: bo'linma $\cdot$ bo'luvchi = bo'linuvchi. 1 dan katta songa bo'lganda natija kichrayadi.</li>
<li>Maxrajni bo'lmang! $\frac{3}{4} : 2 = \frac{3}{8}$, $\frac{3}{2}$ emas.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Pitsaning $\frac{1}{2}$ qismi 3 bolaga teng taqsimlandi. Har bir bola pitsaning qancha qismini oladi?`,
      steps: String.raw`<ol class="steps"><li>Teng taqsimlash — bo'lish: $\frac{1}{2} : 3$.</li><li>3 ga bo'lish — $\frac{1}{3}$ qismini olish: $\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6}$.</li><li>Tekshiruv: $\frac{1}{6} \cdot 3 = \frac{3}{6} = \frac{1}{2}$ ✓.</li></ol>`,
      a: String.raw`$\frac{1}{6}$ qism`
    },
    {
      q: String.raw`Pitsaning $\frac{1}{4}$ qismi 4 bolaga teng taqsimlandi. Har biriga qancha tegadi?`,
      steps: String.raw`<ol class="steps"><li>$\frac{1}{4} : 4 = \frac{1}{4 \cdot 4}$.</li><li>$= \frac{1}{16}$.</li></ol><p>Rasmda: chorak pitsani yana 4 ga kesamiz — butun pitsa 16 bo'lakka bo'lingandek bo'ladi.</p>`,
      a: String.raw`$\frac{1}{16}$ qism`
    },
    {
      q: String.raw`$\frac{3}{4} : 2$ ni uch qadamli qoida bilan hisoblang.`,
      steps: String.raw`<ol class="steps"><li>Kasrni qoldiramiz: $\frac{3}{4}$.</li><li>":" ni "·" ga almashtiramiz.</li><li>2 ni teskarisi $\frac{1}{2}$ ga almashtiramiz: $\frac{3}{4} \cdot \frac{1}{2} = \frac{3}{8}$.</li></ol>`,
      a: String.raw`$\frac{3}{8}$`
    },
    {
      q: String.raw`$\frac{6}{7} : 3$ ni ikki usulda hisoblang.`,
      steps: String.raw`<ol class="steps"><li>1-usul: $\frac{6}{7 \cdot 3} = \frac{6}{21} = \frac{2}{7}$.</li><li>2-usul: surat 6 soni 3 ga bo'linadi, $\frac{6 : 3}{7} = \frac{2}{7}$.</li></ol><p>Ikkinchi usulda qisqartirish kerak bo'lmadi.</p>`,
      a: String.raw`$\frac{2}{7}$`
    },
    {
      q: String.raw`$\frac{5}{8} : 10$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>$\frac{5}{8} : 10 = \frac{5}{8 \cdot 10}$.</li><li>5 va 10 ni 5 ga qisqartiramiz: $\frac{1}{8 \cdot 2} = \frac{1}{16}$.</li></ol>`,
      a: String.raw`$\frac{1}{16}$`
    },
    {
      q: String.raw`$\frac{15}{16} : 10$ ni hisoblang.`,
      steps: String.raw`<ol class="steps"><li>$\frac{15}{16 \cdot 10}$.</li><li>15 va 10 ning EKUBi 5: $\frac{3}{16 \cdot 2} = \frac{3}{32}$.</li></ol>`,
      a: String.raw`$\frac{3}{32}$`
    },
    {
      q: String.raw`$3\frac{1}{3} : 5$ ni hisoblang.`,
      steps: String.raw`<ol class="steps"><li>Noto'g'ri kasrga aylantiramiz: $3\frac{1}{3} = \frac{10}{3}$.</li><li>Surat 10 soni 5 ga bo'linadi: $\frac{10 : 5}{3} = \frac{2}{3}$.</li><li>Tekshiruv: $\frac{2}{3} \cdot 5 = \frac{10}{3} = 3\frac{1}{3}$ ✓.</li></ol>`,
      a: String.raw`$\frac{2}{3}$`
    },
    {
      q: String.raw`Onam $1\frac{1}{2}$ kg go'shtni 4 kunga teng taqsimladi. Har kuni necha kilogramm go'sht ishlatiladi?`,
      steps: String.raw`<ol class="steps"><li>$1\frac{1}{2} = \frac{3}{2}$.</li><li>$\frac{3}{2} : 4 = \frac{3}{2 \cdot 4} = \frac{3}{8}$.</li><li>Grammda: $1500 : 4 = 375$ g, $\frac{3}{8}$ kg $= 375$ g ✓.</li></ol>`,
      a: String.raw`$\frac{3}{8}$ kg (375 g)`
    },
    {
      q: String.raw`$\frac{9}{10}$ m tasma 6 ta teng bo'lakka bo'lindi. Har bir bo'lakning uzunligini toping.`,
      steps: String.raw`<ol class="steps"><li>$\frac{9}{10} : 6 = \frac{9}{10 \cdot 6}$.</li><li>9 va 6 ni 3 ga qisqartiramiz: $\frac{3}{10 \cdot 2} = \frac{3}{20}$.</li><li>Santimetrda: $90 : 6 = 15$ sm ✓.</li></ol>`,
      a: String.raw`$\frac{3}{20}$ m (15 sm)`
    },
    {
      q: String.raw`Tenglamani yeching: $x \cdot 4 = \frac{2}{3}$.`,
      steps: String.raw`<ol class="steps"><li>$x = \frac{2}{3} : 4 = \frac{2}{3 \cdot 4}$.</li><li>2 va 4 ni 2 ga qisqartiramiz: $\frac{1}{3 \cdot 2} = \frac{1}{6}$.</li><li>Tekshiruv: $\frac{1}{6} \cdot 4 = \frac{4}{6} = \frac{2}{3}$ ✓.</li></ol>`,
      a: String.raw`$x = \frac{1}{6}$`
    },
    {
      q: String.raw`Qaysi biri katta: $\frac{2}{3} : 4$ yoki $\frac{3}{4} : 6$?`,
      steps: String.raw`<ol class="steps"><li>$\frac{2}{3} : 4 = \frac{2}{12} = \frac{1}{6}$.</li><li>$\frac{3}{4} : 6 = \frac{3}{24} = \frac{1}{8}$.</li><li>$\frac{1}{6} \gt \frac{1}{8}$, chunki suratlar teng, maxraji kichigi katta.</li></ol>`,
      a: String.raw`$\frac{2}{3} : 4$ katta`
    }
  ],
  homework: [
    { q: String.raw`$\frac{1}{3} : 4$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/12"], hint: String.raw`Surat o'zgarmaydi, maxrajni 4 ga ko'paytiring.` },
    { q: String.raw`$\frac{3}{5} : 2$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/10"] },
    { q: String.raw`$\frac{2}{3} : 3$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/9"] },
    { q: String.raw`$\frac{3}{5} : 6$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/10"], hint: String.raw`Natijani qisqartirishni unutmang.` },
    { q: String.raw`$\frac{5}{9} : 5$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/9"] },
    { q: String.raw`$\frac{3}{8} : 6$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/16"] },
    { q: String.raw`$\frac{4}{7} : 2$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/7"], hint: String.raw`Surat 2 ga bo'linadi — qisqa yo'ldan foydalaning.` },
    { q: String.raw`$\frac{2}{3} : 8$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/12"] },
    { q: String.raw`$\frac{8}{9} : 4$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/9"] },
    { q: String.raw`$\frac{10}{11} : 5$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/11"] },
    { q: String.raw`$\frac{6}{7} : 9$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/21"], hint: String.raw`6 va 9 ni ko'paytirishdan oldin 3 ga qisqartiring.` },
    { q: String.raw`$\frac{15}{16} : 10$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/32"] },
    { q: String.raw`$\frac{12}{13} : 18$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/39"], hint: String.raw`12 va 18 ning EKUBi 6.` },
    { q: String.raw`$\frac{9}{4} : 3$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/4"] },
    { q: String.raw`$3\frac{1}{3} : 5$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/3"], hint: String.raw`Avval aralash sonni noto'g'ri kasrga aylantiring.` },
    { q: String.raw`$4\frac{1}{2} : 6$ ni hisoblang. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/4"] },
    { q: String.raw`$7\frac{1}{2} : 5$ ni hisoblang. Javobni aralash son emas, qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 7/4).`, a: ["3/2"] },
    { q: String.raw`Bo'sh katakdagi natural sonni toping: $\frac{3}{4} : \square = \frac{3}{28}$.`, a: ["7"] },
    { q: String.raw`Qaysi kasrni 5 ga bo'lganda $\frac{2}{15}$ hosil bo'ladi? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/3"], hint: String.raw`Bo'linuvchi = bo'linma · bo'luvchi.` },
    { q: String.raw`$\frac{5}{6} : 5$ va $\frac{4}{5} : 4$ ni hisoblang. Ikki natijadan kattasini qisqarmas kasr ko'rinishida yozing.`, a: ["1/5"] },
    { q: String.raw`Ifodaning qiymatini toping: $\frac{3}{4} : 3 + \frac{1}{8}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/8"], hint: String.raw`Avval bo'lish, keyin qo'shish.` },
    { q: String.raw`Ifodaning qiymatini toping: $\frac{2}{3} : 4 : 2$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/12"] },
    { q: String.raw`Ifodaning qiymatini toping: $\frac{5}{8} : 5 - \frac{1}{16}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/16"] },
    { q: String.raw`Tenglamani yeching: $x \cdot 6 = \frac{4}{5}$. $x$ ni qisqarmas kasr ko'rinishida yozing.`, a: ["2/15", "x=2/15"] },
    { q: String.raw`Tenglamani yeching: $3 \cdot x = \frac{9}{10}$. $x$ ni qisqarmas kasr ko'rinishida yozing.`, a: ["3/10", "x=3/10"] },
    { q: String.raw`$\frac{3}{5}$ l apelsin sharbati 3 ta stakanga teng quyildi. Har bir stakanda necha litr sharbat bor? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/5"] },
    { q: String.raw`$\frac{9}{10}$ m tasma 6 ta teng bo'lakka bo'lindi. Har bir bo'lak necha metr? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/20"] },
    { q: String.raw`$\frac{7}{8}$ kg yeryong'oq 5 ta qutiga teng qadoqlandi. Har bir qutida necha kilogramm yeryong'oq bor? Javobni kasr ko'rinishida yozing.`, a: ["7/40"] },
    { q: String.raw`Pitsaning $\frac{3}{4}$ qismi 6 bolaga teng bo'lindi. Har bir bola pitsaning qancha qismini oldi? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/8"] },
    { q: String.raw`$2\frac{2}{5}$ kg olma 4 ta xaltaga teng solindi. Har bir xaltada necha kilogramm olma bor? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/5"], hint: String.raw`$2\frac{2}{5}$ ni noto'g'ri kasrga aylantiring.` },
    { q: String.raw`Uzunligi $4\frac{3}{4}$ m bo'lgan ip 3 ta teng bo'lakka kesildi. Har bir bo'lak necha metr? Javobni aralash son emas, qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 7/4).`, a: ["19/12"] },
    { q: String.raw`Madina kitobning $\frac{5}{8}$ qismini 5 kunda, har kuni teng miqdorda o'qidi. U bir kunda kitobning qancha qismini o'qigan? Javobni kasr ko'rinishida yozing.`, a: ["1/8"] },
    { q: String.raw`Dehqon yerning $\frac{9}{10}$ qismini 3 xil ekin uchun teng bo'ldi. Bitta ekinga yerning qancha qismi ajratilgan? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["3/10"] },
    { q: String.raw`Oldingi masaladagi yer maydoni 60 gektar. Bitta ekinga necha gektar ajratilgan? Javob — natural son.`, a: ["18"], hint: String.raw`60 ning $\frac{3}{10}$ qismini toping.` },
    { q: String.raw`Hovuzning $\frac{2}{3}$ qismi 4 soatda bir xil tezlikda suvga to'ldi. Butun hovuz necha soatda to'ladi? Javob — natural son.`, a: ["6"], hint: String.raw`Avval 1 soatda hovuzning qancha qismi to'lishini toping.` },
    { q: String.raw`8 kishilik pirog uchun $\frac{2}{3}$ stakan shakar kerak. Bir kishilik ulushga qancha shakar to'g'ri keladi? Javobni stakanlarda, qisqarmas kasr ko'rinishida yozing.`, a: ["1/12"] },
    { q: String.raw`★ Ali shokoladning $\frac{2}{3}$ qismini o'zi va 3 do'sti bilan teng bo'ldi. Do'stlaridan biri o'z ulushini ikki ukasiga teng bo'lib berdi (o'ziga qoldirmadi). Har bir uka shokoladning qancha qismini oldi? Javobni kasr ko'rinishida yozing.`, a: ["1/12"], hint: String.raw`Ali bilan birga 4 kishi.` },
    { q: String.raw`★ $\frac{4}{5} : n = \frac{2}{15}$ bo'lsa, $n$ natural sonni toping.`, a: ["6", "n=6"] },
    { q: String.raw`★ Hisoblang: $\frac{1}{2} : 2 : 2 : 2 : 2 : 2$ (2 ga besh marta bo'lingan). Javobni kasr ko'rinishida yozing.`, a: ["1/64"] },
    { q: String.raw`★ Hisoblang: $1 : 2 + \frac{1}{2} : 3 + \frac{1}{3} : 4 + \frac{1}{4} : 5$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["4/5"], hint: String.raw`Har bir qo'shiluvchini $\frac{1}{k} - \frac{1}{k+1}$ ko'rinishida yozib ko'ring.` }
  ],
  test: [
    {
      q: String.raw`$\frac{1}{3} : 2$ nimaga teng?`,
      o: [String.raw`$\frac{2}{3}$`, String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{5}$`, String.raw`$\frac{3}{2}$`],
      c: 1,
      e: String.raw`Surat o'zgarmaydi, maxraj 2 ga ko'payadi: $\frac{1}{3 \cdot 2} = \frac{1}{6}$.`
    },
    {
      q: String.raw`$\frac{a}{b} : n$ qaysi ifodaga teng?`,
      o: [String.raw`$\frac{a}{b} \cdot n$`, String.raw`$\frac{a \cdot n}{b}$`, String.raw`$\frac{a}{b} \cdot \frac{1}{n}$`, String.raw`$\frac{a}{b : n}$`],
      c: 2,
      e: String.raw`$n$ ga bo'lish — $\frac{1}{n}$ ga ko'paytirish (sonning teskarisiga).`
    },
    {
      q: String.raw`$\frac{4}{9} : 4$ ni hisoblang.`,
      o: [String.raw`$\frac{1}{9}$`, String.raw`$\frac{16}{9}$`, String.raw`$\frac{4}{13}$`, String.raw`$1$`],
      c: 0,
      e: String.raw`Surat 4 ga bo'linadi: $\frac{4 : 4}{9} = \frac{1}{9}$. $\frac{16}{9}$ — ko'paytirib yuborilgan, $\frac{4}{13}$ — maxrajga qo'shib yuborilgan.`
    },
    {
      q: String.raw`$\frac{9}{10} : 3$ ning qisqarmas ko'rinishi qaysi?`,
      o: [String.raw`$\frac{27}{10}$`, String.raw`$\frac{3}{30}$`, String.raw`$\frac{1}{10}$`, String.raw`$\frac{3}{10}$`],
      c: 3,
      e: String.raw`$9 : 3 = 3$, maxraj o'zgarmaydi: $\frac{3}{10}$.`
    },
    {
      q: String.raw`$2\frac{1}{2} : 5$ ni hisoblang.`,
      o: [String.raw`$2\frac{1}{10}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{2}{5}$`, String.raw`$12\frac{1}{2}$`],
      c: 1,
      e: String.raw`$2\frac{1}{2} = \frac{5}{2}$; $\frac{5}{2} : 5 = \frac{1}{2}$. Faqat kasr qismini bo'lish ($2\frac{1}{10}$) — xato.`
    },
    {
      q: String.raw`$x \cdot 3 = \frac{5}{8}$ tenglamaning yechimi qaysi?`,
      o: [String.raw`$\frac{15}{8}$`, String.raw`$\frac{5}{24}$`, String.raw`$\frac{5}{11}$`, String.raw`$\frac{8}{15}$`],
      c: 1,
      e: String.raw`$x = \frac{5}{8} : 3 = \frac{5}{24}$. Tekshiruv: $\frac{5}{24} \cdot 3 = \frac{15}{24} = \frac{5}{8}$.`
    },
    {
      q: String.raw`Qaysi tenglik <b>noto'g'ri</b>?`,
      o: [String.raw`$\frac{6}{7} : 2 = \frac{3}{7}$`, String.raw`$\frac{2}{5} : 4 = \frac{1}{10}$`, String.raw`$\frac{3}{4} : 2 = \frac{3}{2}$`, String.raw`$\frac{8}{9} : 8 = \frac{1}{9}$`],
      c: 2,
      e: String.raw`Bu yerda maxraj bo'lib yuborilgan. To'g'risi: $\frac{3}{4} : 2 = \frac{3}{8}$. Bo'lganda natija kichrayishi kerak.`
    },
    {
      q: String.raw`$\frac{5}{6}$ l sut 10 ta stakanga teng quyildi. Har bir stakanda necha litr sut bor?`,
      o: [String.raw`$\frac{1}{12}$ l`, String.raw`$\frac{1}{2}$ l`, String.raw`$\frac{5}{16}$ l`, String.raw`$8\frac{1}{3}$ l`],
      c: 0,
      e: String.raw`$\frac{5}{6} : 10 = \frac{5}{60} = \frac{1}{12}$ l.`
    },
    {
      q: String.raw`Arqonning $\frac{3}{4}$ qismi 6 ta teng bo'lakka kesildi. Har bir bo'lak 2 m bo'lsa, butun arqon necha metr?`,
      o: [String.raw`9 m`, String.raw`12 m`, String.raw`$\frac{1}{4}$ m`, String.raw`16 m`],
      c: 3,
      e: String.raw`Bitta bo'lak — arqonning $\frac{3}{4} : 6 = \frac{1}{8}$ qismi. $\frac{1}{8}$ qism 2 m bo'lsa, butun arqon $2 \cdot 8 = 16$ m.`
    },
    {
      q: String.raw`$\frac{7}{8} : 7 : 2$ ni hisoblang.`,
      o: [String.raw`$\frac{1}{4}$`, String.raw`$\frac{7}{16}$`, String.raw`$\frac{1}{16}$`, String.raw`$\frac{2}{8}$`],
      c: 2,
      e: String.raw`$\frac{7}{8} : 7 = \frac{1}{8}$, so'ng $\frac{1}{8} : 2 = \frac{1}{16}$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1): \"To'g'ri kasrni natural songa bo'lish\" mavzusi (28–32-betlar) va \"Eslang: kasrlarni ko'paytirish\" (26–27-betlar).",
    "Rind (Axmes) papirusi, miloddan avvalgi XVII asr — Britaniya muzeyi to'plami; 2/n jadvali.",
    "Mahavira. \"Ganita-sara-sangraha\" (IX asr) — kasrlar ustida amallar.",
    "G'iyosiddin Jamshid al-Koshiy. \"Miftoh al-hisob\" (Hisob kaliti), 1427.",
    "Encyclopaedia Britannica: \"Fraction\", \"Rhind papyrus\" maqolalari."
  ]
};
