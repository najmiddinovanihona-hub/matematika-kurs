// 24-dars: Ikki xil tezlikdagi harakat
export default {
  n: 24,
  title: "Ikki xil tezlikdagi harakat",
  book: "M6-2, 12",
  goals: [
    "Bu darsdan keyin siz yo'lni qismlarga ajratib, har bir qism uchun tezlik, vaqt va masofani alohida topa olasiz.",
    "Bu darsdan keyin siz ikki qismli safarning jami masofasini ($s = s_1 + s_2$) va jami vaqtini ($t = t_1 + t_2$) hisoblay olasiz.",
    "Bu darsdan keyin siz yo'lning ulushi (masalan, $\\frac{3}{7}$ qismi) berilgan masalalarni bo'laklar modeli bilan yecha olasiz.",
    "Bu darsdan keyin siz minutlarni soatga (va aksincha) to'g'ri o'girib, borish-qaytish va soat bo'yicha masalalarni yecha olasiz.",
    "Bu darsdan keyin siz tezliklarni qo'shish yoki ularning o'rta qiymatini olish xato ekanini tushuntira olasiz."
  ],
  theory: String.raw`
<h3>Hayotda tezlik deyarli hech qachon bir xil bo'lmaydi</h3>
<p>Oldingi darsda biz harakatning uchta asosiy kattaligi — <b>masofa</b>, <b>tezlik</b> va <b>vaqt</b> bilan tanishdik va ular orasidagi bog'lanishni o'rgandik. U yerda jism butun yo'lni <b>bir xil</b> (o'zgarmas) tezlik bilan bosib o'tardi. Endi hayotga yaqinroq holatni ko'ramiz.</p>
<p>Tasavvur qiling: oilangiz bilan Toshkentdan Samarqandga avtomobilda yo'lga chiqdingiz. Shahar ichida ko'chalar tor, svetoforlar ko'p — mashina sekin yuradi. Shahardan chiqib, katta yo'lga tushgach, tezlik oshadi. Yo'lda dam olish uchun to'xtash ham mumkin. Velosipedchi tepalikka sekin chiqadi, pastga tez tushadi. Piyoda maktabga yarim yo'lni yurib, keyin avtobusga chiqadi. Bularning hammasida yo'l <b>ikki (yoki undan ko'p) qismdan</b> iborat va har bir qismda o'z tezligi bor.</p>
<p>Bunday masalalarni <b>ikki xil tezlikdagi harakatga doir masalalar</b> deymiz. Ularni yechishning siri bitta: <b>har bir qismni alohida masala deb qaraymiz</b>, keyin natijalarni birlashtiramiz. Har bir qism ichida tezlik o'zgarmas, shuning uchun u yerda oldingi darsdagi formulalar to'liq ishlaydi.</p>
<div class="box def"><b>Ta'rif.</b> Agar jism yo'lning bir qismini bitta o'zgarmas tezlik bilan, qolgan qismini boshqa o'zgarmas tezlik bilan bosib o'tsa, bunday harakat <b>ikki xil tezlikdagi harakat</b> deyiladi. Har bir qism uchun o'z masofasi ($s_1$, $s_2$), o'z tezligi ($v_1$, $v_2$) va o'z vaqti ($t_1$, $t_2$) bo'ladi.</div>

<h3>Uchta formula — har bir qism uchun alohida</h3>
<p>Avval asosiy bog'lanishni eslaymiz. Masofa — tezlik va vaqtning ko'paytmasi:</p>
<p>$$s = v \cdot t, \qquad v = s : t, \qquad t = s : v.$$</p>
<p>Bu yerda $s$ — masofa (km, m), $v$ — tezlik (km/soat, m/min, m/s), $t$ — vaqt (soat, minut, sekund). Darslikda "km/soat" o'rniga xalqaro "km/h" belgisi ham ishlatiladi — bu bir xil narsa: "bir soatda necha kilometr".</p>
<p>Ikki qismli yo'lda bu formulalar <b>har bir qism uchun alohida</b> yoziladi:</p>
<p>$$s_1 = v_1 \cdot t_1, \qquad s_2 = v_2 \cdot t_2.$$</p>
<p>Butun yo'l uchun esa ikkita yig'indi qoidasi ishlaydi:</p>
<div class="box rule"><b>Qoida.</b> Jami masofa — qismlar masofalarining yig'indisi, jami vaqt — qismlar vaqtlarining yig'indisi:
$$s = s_1 + s_2, \qquad t = t_1 + t_2.$$
Tezliklar esa <b>qo'shilmaydi</b>: $v \ne v_1 + v_2$.</div>
<figure class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="Ikki qismli yo'l: A dan B gacha birinchi qism, B dan C gacha ikkinchi qism">
<line x1="40" y1="110" x2="600" y2="110" stroke="currentColor" stroke-width="4"/>
<line x1="40" y1="110" x2="260" y2="110" stroke="var(--blue2)" stroke-width="10"/>
<line x1="260" y1="110" x2="600" y2="110" stroke="var(--red)" stroke-width="10"/>
<circle cx="40" cy="110" r="9" fill="currentColor"/>
<circle cx="260" cy="110" r="9" fill="currentColor"/>
<circle cx="600" cy="110" r="9" fill="currentColor"/>
<text x="40" y="145" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">A</text>
<text x="260" y="145" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">B</text>
<text x="600" y="145" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">C</text>
<text x="150" y="60" fill="currentColor" font-size="16" text-anchor="middle">1-qism: v₁, t₁</text>
<text x="150" y="85" fill="currentColor" font-size="16" text-anchor="middle">s₁ = v₁ · t₁</text>
<text x="430" y="60" fill="currentColor" font-size="16" text-anchor="middle">2-qism: v₂, t₂</text>
<text x="430" y="85" fill="currentColor" font-size="16" text-anchor="middle">s₂ = v₂ · t₂</text>
<path d="M40 175 L600 175" stroke="currentColor" stroke-width="1.5"/>
<path d="M40 168 L40 182 M600 168 L600 182" stroke="currentColor" stroke-width="1.5"/>
<text x="320" y="200" fill="currentColor" font-size="16" text-anchor="middle">jami: s = s₁ + s₂,   t = t₁ + t₂</text>
</svg><figcaption>Ikki qismli yo'l sxemasi. Har bir qismda tezlik o'zgarmas, lekin qismlarda turlicha.</figcaption></figure>

<h3>Jadval usuli — masalani tartibga soladi</h3>
<p>Matnli masalada sonlar ko'p bo'ladi va ularni adashtirib yuborish oson. Eng ishonchli yo'l — <b>jadval</b> chizish. Har bir qatorga bitta qism, ustunlarga tezlik, vaqt va masofa yoziladi. Ma'lum sonlarni joyiga qo'yamiz, noma'lumlar o'rniga "?" belgisini qo'yamiz.</p>
<table class="tbl">
<tr><th>Qism</th><th>Tezlik $v$</th><th>Vaqt $t$</th><th>Masofa $s = v \cdot t$</th></tr>
<tr><td>1-qism</td><td>$v_1$</td><td>$t_1$</td><td>$s_1$</td></tr>
<tr><td>2-qism</td><td>$v_2$</td><td>$t_2$</td><td>$s_2$</td></tr>
<tr><td>Butun yo'l</td><td>— (qo'shilmaydi!)</td><td>$t_1 + t_2$</td><td>$s_1 + s_2$</td></tr>
</table>
<p>Jadval to'ldirilgach, har bir <b>qatorda</b> $s = v \cdot t$ ishlaydi, "Vaqt" va "Masofa" <b>ustunlarida</b> esa yig'indi qoidasi ishlaydi. Qaysi katakda ikkita son ma'lum bo'lsa, uchinchisini topamiz — va shu tarzda zanjir bo'ylab "?" belgilarini birma-bir yo'qotamiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Yechishdan oldin 3 ta savolga javob bering: 1) yo'l nechta qismdan iborat? 2) har bir qismda nimalar ma'lum? 3) nimani topish kerak — bitta qismdagi kattalikni yoki butun yo'ldagini?</div>

<h3>1-tur: jami masofani topish</h3>
<p>Eng oddiy holat: har bir qismning tezligi va vaqti ma'lum. Har bir qism masofasini $s = v \cdot t$ bilan topib, ularni qo'shamiz.</p>
<div class="box ex"><b>1-misol.</b> Ravshan velosipedda 27 km/soat tezlik bilan harakatlanib, uyidan kutubxonagacha $\frac{1}{3}$ soatda yetib bordi. So'ng u 25 km/soat tezlikda harakatlanib, kutubxonadan teatrga $\frac{3}{5}$ soatda yetib oldi. Ravshan hammasi bo'lib qancha masofa bosib o'tgan?
<ol class="steps"><li>1-qism (uy → kutubxona): $s_1 = 27 \cdot \frac{1}{3} = 9$ km.</li><li>2-qism (kutubxona → teatr): $s_2 = 25 \cdot \frac{3}{5} = 15$ km.</li><li>Jami masofa: $s = 9 + 15 = 24$ km.</li></ol>
<p><b>Javob:</b> 24 km.</p></div>
<div class="box ex"><b>2-misol.</b> Samolyot A shahardan B shahargacha 900 km/soat tezlik bilan 8 soat uchdi. So'ng 850 km/soat tezlik bilan yana 5 soat uchib, C shaharga yetib keldi. Samolyot hammasi bo'lib qancha masofa uchgan?
<ol class="steps"><li>$s_1 = 900 \cdot 8 = 7200$ km.</li><li>$s_2 = 850 \cdot 5 = 4250$ km.</li><li>$s = 7200 + 4250 = 11\,450$ km.</li></ol>
<p><b>Javob:</b> 11 450 km.</p></div>
<p>E'tibor bering: vaqt kasr bilan berilsa ($\frac{1}{3}$ soat, $\frac{3}{5}$ soat), ko'paytirish kasrlarni ko'paytirish qoidasi bilan bajariladi: $27 \cdot \frac{1}{3} = \frac{27}{3} = 9$. Kasrlar bilan ishlashni biz oldingi bosqichlarda yaxshi o'rgangan edik — endi u harakat masalalarida asqotadi.</p>

<h3>2-tur: jami vaqtni topish</h3>
<p>Ikkinchi holat: qismlarning masofalari va tezliklari (yoki ulardan ba'zilari) ma'lum, umumiy vaqt so'raladi. Har bir qism vaqtini $t = s : v$ bilan topamiz va qo'shamiz. Ba'zan bitta qismning masofasini avval ayirish bilan topishga to'g'ri keladi.</p>
<div class="box ex"><b>3-misol.</b> Sayohatchi avtomobilida A shahardan B shahargacha 96 km masofa bosib o'tdi. U yo'lning birinchi qismida 60 km/soat tezlikda harakatlandi. So'ng yo'lning qolgan 72 km ini 2 soatda bosib o'tdi. U A shahardan B shaharga borish uchun qancha vaqt sarflagan?
<ol class="steps"><li>Birinchi qism masofasi: $s_1 = 96 - 72 = 24$ km.</li><li>Birinchi qism vaqti: $t_1 = 24 : 60 = \frac{24}{60} = \frac{2}{5}$ soat.</li><li>Jami vaqt: $t = \frac{2}{5} + 2 = 2\frac{2}{5}$ soat.</li><li>Minutga o'giramiz: $\frac{2}{5}$ soat $= \frac{2}{5} \cdot 60 = 24$ minut. Demak, 2 soat 24 minut.</li></ol>
<p><b>Javob:</b> $2\frac{2}{5}$ soat, ya'ni 2 soat 24 minut.</p></div>
<div class="box ex"><b>4-misol.</b> Sportchi marafonda avval 10 km/soat tezlik bilan 14 km yugurdi. Qolgan 28 km ni esa 7 km/soat tezlik bilan bosib o'tdi. Sportchi marafonga qancha vaqt sarflagan?
<ol class="steps"><li>$t_1 = 14 : 10 = 1{,}4$ soat.</li><li>$t_2 = 28 : 7 = 4$ soat.</li><li>$t = 1{,}4 + 4 = 5{,}4$ soat. $0{,}4$ soat $= 0{,}4 \cdot 60 = 24$ minut.</li></ol>
<p><b>Javob:</b> 5,4 soat = 5 soat 24 minut.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "5,4 soat = 5 soat 40 minut" deb yozish. Soatda 100 emas, <b>60</b> minut bor! O'nli kasr qismini 60 ga ko'paytirish kerak: $0{,}4 \cdot 60 = 24$ minut. Xuddi shunday, "2 soat 30 minut" — bu $2{,}5$ soat, $2{,}3$ soat emas.</div>

<h3>Minut va soat — tez-tez kerak bo'ladigan jadval</h3>
<p>Tezlik km/soat da berilsa, vaqtni ham <b>soatda</b> olish kerak. Agar vaqt minutda berilsa, uni soatga o'giramiz: minutlar sonini 60 ga bo'lamiz. Teskari o'tish uchun soatni 60 ga ko'paytiramiz.</p>
<p>$$t\ (\text{soat}) = \frac{t\ (\text{minut})}{60}, \qquad t\ (\text{minut}) = t\ (\text{soat}) \cdot 60.$$</p>
<table class="tbl">
<tr><th>Minut</th><th>6</th><th>10</th><th>12</th><th>15</th><th>20</th><th>24</th><th>30</th><th>40</th><th>45</th><th>50</th></tr>
<tr><td>Soat (kasr)</td><td>$\frac{1}{10}$</td><td>$\frac{1}{6}$</td><td>$\frac{1}{5}$</td><td>$\frac{1}{4}$</td><td>$\frac{1}{3}$</td><td>$\frac{2}{5}$</td><td>$\frac{1}{2}$</td><td>$\frac{2}{3}$</td><td>$\frac{3}{4}$</td><td>$\frac{5}{6}$</td></tr>
<tr><td>Soat (o'nli)</td><td>0,1</td><td>0,1(6)</td><td>0,2</td><td>0,25</td><td>0,(3)</td><td>0,4</td><td>0,5</td><td>0,(6)</td><td>0,75</td><td>0,8(3)</td></tr>
</table>
<p>Jadvaldan ko'rinib turibdiki, 20, 40, 10, 50 minut o'nli kasrda davriy kasr bo'ladi. Shuning uchun bunday hollarda <b>oddiy kasr</b> bilan hisoblash qulayroq: $\frac{40}{60} = \frac{2}{3}$ soat.</p>
<div class="box ex"><b>5-misol.</b> Mohira velosipedda 15 km/soat tezlik bilan A shahardan B shaharga 40 minutda yetib bordi. Qaytishda tezligini pasaytirib, 12 km/soat tezlikda harakatlandi. U qaytishga qancha vaqt sarflagan?
<ol class="steps"><li>40 minut $= \frac{40}{60} = \frac{2}{3}$ soat.</li><li>A va B orasidagi masofa: $s = 15 \cdot \frac{2}{3} = 10$ km.</li><li>Qaytish vaqti: $t_2 = 10 : 12 = \frac{5}{6}$ soat.</li><li>$\frac{5}{6} \cdot 60 = 50$ minut.</li></ol>
<p><b>Javob:</b> 50 minut.</p></div>
<p>Bu misolda yo'l <b>bir xil</b> (borish va qaytish masofasi teng), lekin tezlik kamaygan — shuning uchun vaqt oshgan: 40 minut o'rniga 50 minut. Masofa o'zgarmasa, tezlik qancha marta kamaysa, vaqt shuncha marta ortadi: $15 : 12 = \frac{5}{4}$ va $50 : 40 = \frac{5}{4}$. Bu — teskari proporsionallik, uni nisbatlar mavzusida ko'rgan edik.</p>

<h3>3-tur: yo'lning ulushi berilgan masalalar</h3>
<p>Darslikdagi eng qiziq masalalar — yo'lning bir qismi <b>kasr</b> bilan berilganlari: "yo'lning $\frac{3}{7}$ qismi". Bunday masalalarni <b>bo'laklar modeli</b> bilan yechish juda qulay: butun yo'lni teng bo'laklarga bo'lingan uzun to'g'ri to'rtburchak shaklida chizamiz.</p>
<div class="box ex"><b>6-misol.</b> Abdusamad amaki F shahardan N shaharga avtomobilda sayohat qildi. U yo'lning $\frac{3}{7}$ qismini bosib o'tishga 4 soat sarfladi. Qolgan 240 km ni esa 90 km/soat tezlik bilan bosib o'tdi. a) F va N shaharlar orasidagi masofani toping. b) Yo'lning dastlabki $\frac{3}{7}$ qismini qanday tezlik bilan bosib o'tgan?
<ol class="steps"><li>Butun yo'l — 7 ta teng bo'lak. Birinchi qism — 3 bo'lak, qolgan qism — $7 - 3 = 4$ bo'lak, ya'ni yo'lning $\frac{4}{7}$ qismi.</li><li>$\frac{4}{7}$ qism = 240 km, demak bitta bo'lak ($\frac{1}{7}$ qism) $= 240 : 4 = 60$ km.</li><li>Butun yo'l: $7 \cdot 60 = 420$ km.</li><li>Birinchi qism: $3 \cdot 60 = 180$ km.</li><li>Birinchi qismdagi tezlik: $v_1 = 180 : 4 = 45$ km/soat.</li></ol>
<p><b>Javob:</b> a) 420 km; b) 45 km/soat.</p></div>
<figure class="fig"><svg viewBox="0 0 640 190" role="img" aria-label="Bo'laklar modeli: yo'l 7 ta teng bo'lakka bo'lingan, 3 bo'lagi birinchi qism, 4 bo'lagi 240 km">
<g stroke="currentColor" stroke-width="2">
<rect x="40" y="70" width="80" height="50" fill="var(--blue2)"/>
<rect x="120" y="70" width="80" height="50" fill="var(--blue2)"/>
<rect x="200" y="70" width="80" height="50" fill="var(--blue2)"/>
<rect x="280" y="70" width="80" height="50" fill="var(--red)"/>
<rect x="360" y="70" width="80" height="50" fill="var(--red)"/>
<rect x="440" y="70" width="80" height="50" fill="var(--red)"/>
<rect x="520" y="70" width="80" height="50" fill="var(--red)"/>
</g>
<g fill="currentColor" font-size="16" text-anchor="middle">
<text x="160" y="40">3/7 qism: 4 soat, v₁ = ?</text>
<text x="440" y="40">4/7 qism: 240 km, 90 km/soat</text>
<text x="80" y="100" font-weight="700">60</text><text x="160" y="100" font-weight="700">60</text><text x="240" y="100" font-weight="700">60</text>
<text x="320" y="100" font-weight="700">60</text><text x="400" y="100" font-weight="700">60</text><text x="480" y="100" font-weight="700">60</text><text x="560" y="100" font-weight="700">60</text>
<text x="160" y="150">3 · 60 = 180 km</text>
<text x="440" y="150">240 : 4 = 60 km (1 bo'lak)</text>
<text x="320" y="180">butun yo'l: 7 · 60 = 420 km</text>
</g>
</svg><figcaption>Bo'laklar modeli: 4 bo'lak 240 km bo'lsa, 1 bo'lak 60 km, butun yo'l 420 km.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Diyor aka yo'lning $\frac{2}{3}$ qismini mashinada 75 km/soat tezlik bilan bosib o'tdi. Qolgan 180 km ni 3 soatda bosib o'tdi. Safarga hammasi bo'lib qancha vaqt sarflagan?
<ol class="steps"><li>Qolgan qism: $1 - \frac{2}{3} = \frac{1}{3}$ yo'l $= 180$ km.</li><li>Butun yo'l: $3 \cdot 180 = 540$ km; birinchi qism: $540 - 180 = 360$ km.</li><li>Birinchi qism vaqti: $t_1 = 360 : 75 = 4{,}8$ soat.</li><li>Jami: $t = 4{,}8 + 3 = 7{,}8$ soat $= 7$ soat $48$ minut ($0{,}8 \cdot 60 = 48$).</li></ol>
<p><b>Javob:</b> 7,8 soat = 7 soat 48 minut.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Qolgan 240 km — bu yo'lning $\frac{3}{7}$ qismi" deb o'ylash. Shartda $\frac{3}{7}$ — <b>birinchi</b> qism. Qolgan qism — $1 - \frac{3}{7} = \frac{4}{7}$. Har doim avval "qolgan qism necha bo'lak?" degan savolga javob bering.</div>

<h3>Masofa–vaqt grafigi: qiyalik tezlikni ko'rsatadi</h3>
<p>Harakatni grafikda tasvirlash mumkin. Gorizontal o'qqa vaqt (soat), vertikal o'qqa bosib o'tilgan masofa (km) qo'yiladi. O'zgarmas tezlikdagi harakat grafigi — to'g'ri chiziq kesmasi. Ikki xil tezlikdagi harakat grafigi esa <b>ikki bo'g'inli siniq chiziq</b> bo'ladi. Qaysi bo'g'in <b>tikroq</b> bo'lsa, o'sha qismda tezlik <b>kattaroq</b>.</p>
<figure class="fig"><svg viewBox="0 0 560 330" role="img" aria-label="Abdusamad amaki safarining masofa-vaqt grafigi: 4 soatda 180 km, keyin yana 2 soat 40 minutda 240 km">
<line x1="60" y1="290" x2="540" y2="290" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="290" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
<g stroke="var(--line)" stroke-width="1">
<line x1="120" y1="290" x2="120" y2="30"/><line x1="180" y1="290" x2="180" y2="30"/><line x1="240" y1="290" x2="240" y2="30"/><line x1="300" y1="290" x2="300" y2="30"/><line x1="360" y1="290" x2="360" y2="30"/><line x1="420" y1="290" x2="420" y2="30"/><line x1="480" y1="290" x2="480" y2="30"/>
<line x1="60" y1="230" x2="530" y2="230"/><line x1="60" y1="170" x2="530" y2="170"/><line x1="60" y1="110" x2="530" y2="110"/><line x1="60" y1="50" x2="530" y2="50"/>
</g>
<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="60" y="310">0</text><text x="120" y="310">1</text><text x="180" y="310">2</text><text x="240" y="310">3</text><text x="300" y="310">4</text><text x="360" y="310">5</text><text x="420" y="310">6</text><text x="480" y="310">7</text>
<text x="520" y="325">t, soat</text>
</g>
<g fill="currentColor" font-size="14" text-anchor="end">
<text x="52" y="235">100</text><text x="52" y="175">200</text><text x="52" y="115">300</text><text x="52" y="55">400</text>
<text x="100" y="18">s, km</text>
</g>
<polyline points="60,290 300,182 460,38" fill="none" stroke="var(--red)" stroke-width="4"/>
<circle cx="300" cy="182" r="6" fill="var(--blue2)"/>
<circle cx="460" cy="38" r="6" fill="var(--blue2)"/>
<text x="310" y="200" fill="currentColor" font-size="14">(4 soat; 180 km)</text>
<text x="330" y="45" fill="currentColor" font-size="14">(6 soat 40 min; 420 km)</text>
<text x="150" y="215" fill="currentColor" font-size="14">45 km/soat</text>
<text x="390" y="140" fill="currentColor" font-size="14">90 km/soat</text>
</svg><figcaption>6-misoldagi safar grafigi: ikkinchi bo'g'in tikroq — tezlik ikki marta katta. Ikkinchi qism vaqti: $240 : 90 = \frac{8}{3}$ soat = 2 soat 40 minut.</figcaption></figure>

<h3>Soat bo'yicha masalalar: qachon yetib keladi?</h3>
<p>Ba'zi masalalarda yo'lga chiqish vaqti beriladi va yetib kelish vaqtini topish so'raladi (yoki aksincha). Buning uchun avval yo'lda o'tgan jami vaqtni soat va minutda topamiz, so'ng uni chiqish vaqtiga qo'shamiz.</p>
<div class="box ex"><b>8-misol.</b> Jamshid aka X shahardan Z shaharga qarab soat 9:30 da avtomobilda yo'lga chiqdi. Yo'lning $\frac{5}{8}$ qismini 90 km/soat tezlik bilan $\frac{1}{2}$ soatda bosib o'tib, Y shaharga yetdi. Qolgan qismini 54 km/soat tezlikda bosib o'tdi. a) Y dan Z gacha qancha vaqt yurgan? b) Z shaharga soat nechada yetib kelgan?
<ol class="steps"><li>X dan Y gacha: $s_1 = 90 \cdot \frac{1}{2} = 45$ km — bu yo'lning $\frac{5}{8}$ qismi.</li><li>$\frac{1}{8}$ qism $= 45 : 5 = 9$ km; qolgan $\frac{3}{8}$ qism $= 3 \cdot 9 = 27$ km.</li><li>Y dan Z gacha vaqt: $t_2 = 27 : 54 = \frac{1}{2}$ soat $= 30$ minut.</li><li>Jami yo'lda: 30 + 30 = 60 minut. $9{:}30 + 1$ soat $= 10{:}30$.</li></ol>
<p><b>Javob:</b> a) 30 minut; b) soat 10:30 da.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Soatga minut qo'shganda 60 minut to'lsa, u 1 soatga aylanadi: $8{:}50 + 25$ min $= 9{:}15$, chunki $50 + 25 = 75 = 60 + 15$.</div>

<h3>Tezliklarni qo'shish va "o'rtacha"sini olish — xato</h3>
<p>Ko'p o'quvchilar ikki qismli safar haqida "tezlik 60 va 40 bo'lsa, umumiy tezlik 100" yoki "o'rtacha tezlik $(60 + 40) : 2 = 50$" deb o'ylaydi. Ikkalasi ham noto'g'ri. Misolda ko'ramiz.</p>
<div class="box ex"><b>9-misol.</b> Avtomobil A dan B ga 120 km yo'lni 60 km/soat tezlik bilan bordi va xuddi shu yo'l bilan 40 km/soat tezlikda qaytdi. Butun safarda u o'rtacha soatiga necha km yurgan?
<ol class="steps"><li>Borish vaqti: $120 : 60 = 2$ soat. Qaytish vaqti: $120 : 40 = 3$ soat.</li><li>Jami masofa: $120 + 120 = 240$ km; jami vaqt: $2 + 3 = 5$ soat.</li><li>Soatiga o'rtacha: $240 : 5 = 48$ km/soat.</li></ol>
<p><b>Javob:</b> 48 km/soat — 50 emas!</p></div>
<p>Nega 50 chiqmadi? Chunki mashina sekin tezlikda <b>ko'proq vaqt</b> (3 soat) yurdi, tez tezlikda esa kamroq (2 soat). Sekin qism "og'irroq" hisoblanadi, shuning uchun natija 50 dan kichik. Bu mavzuni keyingi darsda — "O'rtacha tezlik" darsida chuqurroq o'rganamiz.</p>
<div class="box rule"><b>Qoida.</b> Butun yo'ldagi o'rtacha tezlik = <b>jami masofa : jami vaqt</b>. Tezliklarni qo'shib ham, ikkiga bo'lib ham bo'lmaydi.</div>

<h3>Teskari masala: noma'lum tezlikni topish</h3>
<p>Ba'zan butun yo'lning masofasi va vaqti ma'lum, birinchi qism haqida to'liq ma'lumot bor, ikkinchi qismning tezligini topish kerak. Bunda yig'indi qoidalarini "teskari" ishlatamiz: ayirish bilan qolgan masofa va qolgan vaqtni topamiz.</p>
<div class="box ex"><b>10-misol.</b> Avtobus 5 soatda 300 km yo'l bosdi. Birinchi 3 soatda u 70 km/soat tezlik bilan yurdi. Qolgan yo'lda qanday tezlik bilan yurgan?
<ol class="steps"><li>Birinchi qism masofasi: $s_1 = 70 \cdot 3 = 210$ km.</li><li>Qolgan masofa: $s_2 = 300 - 210 = 90$ km; qolgan vaqt: $t_2 = 5 - 3 = 2$ soat.</li><li>$v_2 = 90 : 2 = 45$ km/soat.</li></ol>
<p><b>Javob:</b> 45 km/soat.</p></div>
<div class="box ex"><b>11-misol.</b> Turist 7 soatda 50 km yo'l bosdi: bir qismini piyoda 5 km/soat tezlikda, qolganini velosipedda 20 km/soat tezlikda. U necha soat piyoda yurgan?
<ol class="steps"><li>Faraz qilaylik, turist 7 soatning hammasini piyoda yurgan bo'lsin: $5 \cdot 7 = 35$ km. Bu 50 km dan $50 - 35 = 15$ km kam.</li><li>Har bir soatni piyodadan velosipedga almashtirsak, masofa $20 - 5 = 15$ km ga ortadi.</li><li>Demak, velosipedda $15 : 15 = 1$ soat, piyoda $7 - 1 = 6$ soat yurgan. Tekshirish: $5 \cdot 6 + 20 \cdot 1 = 30 + 20 = 50$ km.</li></ol>
<p><b>Javob:</b> 6 soat.</p></div>
<p>Bu "faraz qilish" usuli qadimiy va juda chiroyli: biz avval hammasi bir xil deb hisoblaymiz, keyin farqni tuzatamiz. U tenglama tuzmasdan ham murakkab masalalarni yechishga yordam beradi.</p>
<div class="box fact"><b>Tarixdan.</b> Harakatni miqdor jihatdan o'rganishga katta hissa qo'shgan olimlardan biri — italyan olimi Galileo Galiley (1564–1642). U qiya tekislikdan dumalayotgan sharlar bosib o'tgan yo'l va vaqtni o'lchab, tezlik o'zgaradigan harakat qonuniyatlarini aniqlagan. Aniq soatlar bo'lmagani uchun u vaqtni oqib chiqqan suv miqdori bilan o'lchagan.</div>
<div class="box fact"><b>Hayotda.</b> Telefoningizdagi xarita (navigator) ilovasi yetib borish vaqtini aynan shu darsdagi usul bilan hisoblaydi: yo'lni ko'plab qismlarga bo'ladi, har bir qism uchun o'z tezligini (shahar ichida, katta yo'lda, tirbandlikda) oladi, har birining vaqtini $t = s : v$ bilan topadi va hammasini qo'shadi.</div>

<h3>Xulosa</h3>
<ul>
<li>Ikki xil tezlikdagi harakatda yo'l qismlarga bo'linadi; har bir qismda $s = v \cdot t$, $v = s : t$, $t = s : v$ alohida ishlaydi.</li>
<li>Jami masofa: $s = s_1 + s_2$; jami vaqt: $t = t_1 + t_2$. Tezliklar qo'shilmaydi.</li>
<li>Masalani jadval (qism, tezlik, vaqt, masofa) yoki sxema bilan tartibga soling.</li>
<li>Yo'lning ulushi berilsa — bo'laklar modeli: qolgan qism $1 - \frac{m}{n}$; bitta bo'lakni topib, butun yo'lni toping.</li>
<li>Tezlik km/soat da bo'lsa, vaqt soatda olinadi: minut $: 60$ = soat. 1 soat = 60 minut (100 emas!).</li>
<li>O'rtacha tezlik = jami masofa : jami vaqt; tezliklarning o'rta arifmetigi emas.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Velosipedchi avval 18 km/soat tezlik bilan $\frac{1}{2}$ soat, keyin 12 km/soat tezlik bilan $\frac{3}{4}$ soat yurdi. U hammasi bo'lib qancha masofa bosib o'tgan?`,
      steps: String.raw`<ol class="steps"><li>$s_1 = 18 \cdot \frac{1}{2} = 9$ km.</li><li>$s_2 = 12 \cdot \frac{3}{4} = 9$ km.</li><li>$s = 9 + 9 = 18$ km.</li></ol>`,
      a: "18 km"
    },
    {
      q: String.raw`Avtobus 2 soat 60 km/soat tezlik bilan, keyin 1,5 soat 50 km/soat tezlik bilan yurdi. Avtobus qancha yo'l bosgan?`,
      steps: String.raw`<ol class="steps"><li>$s_1 = 60 \cdot 2 = 120$ km.</li><li>$s_2 = 50 \cdot 1{,}5 = 75$ km.</li><li>$s = 120 + 75 = 195$ km.</li></ol>`,
      a: "195 km"
    },
    {
      q: String.raw`Sportchi marafonda avval 10 km/soat tezlik bilan 14 km yugurdi, qolgan 28 km ni 7 km/soat tezlik bilan bosib o'tdi. Marafonga qancha vaqt sarflagan?`,
      steps: String.raw`<ol class="steps"><li>$t_1 = 14 : 10 = 1{,}4$ soat.</li><li>$t_2 = 28 : 7 = 4$ soat.</li><li>$t = 5{,}4$ soat; $0{,}4 \cdot 60 = 24$ minut.</li></ol>`,
      a: "5,4 soat = 5 soat 24 minut"
    },
    {
      q: String.raw`Sayohatchi yo'lning $\frac{4}{9}$ qismini 2 soatda, qolgan 150 km ni 75 km/soat tezlik bilan bosib o'tdi. a) Butun yo'lni toping. b) Birinchi qismdagi tezlikni toping.`,
      steps: String.raw`<ol class="steps"><li>Qolgan qism: $1 - \frac{4}{9} = \frac{5}{9}$ yo'l $= 150$ km.</li><li>$\frac{1}{9}$ qism $= 150 : 5 = 30$ km; butun yo'l $= 9 \cdot 30 = 270$ km.</li><li>Birinchi qism: $4 \cdot 30 = 120$ km; $v_1 = 120 : 2 = 60$ km/soat.</li></ol>`,
      a: "a) 270 km; b) 60 km/soat"
    },
    {
      q: String.raw`Diyor aka yo'lning $\frac{2}{3}$ qismini 75 km/soat tezlik bilan bosib o'tdi. Qolgan 180 km ni 3 soatda bosib o'tdi. Safarga hammasi bo'lib qancha vaqt sarflagan?`,
      steps: String.raw`<ol class="steps"><li>$\frac{1}{3}$ yo'l $= 180$ km, butun yo'l $= 540$ km, birinchi qism $= 360$ km.</li><li>$t_1 = 360 : 75 = 4{,}8$ soat.</li><li>$t = 4{,}8 + 3 = 7{,}8$ soat $= 7$ soat 48 minut.</li></ol>`,
      a: "7,8 soat = 7 soat 48 minut"
    },
    {
      q: String.raw`Mohira velosipedda 15 km/soat tezlik bilan A dan B ga 40 minutda yetib bordi. Qaytishda 12 km/soat tezlikda yurdi. Qaytishga qancha vaqt sarflagan?`,
      steps: String.raw`<ol class="steps"><li>40 minut $= \frac{2}{3}$ soat; $s = 15 \cdot \frac{2}{3} = 10$ km.</li><li>$t = 10 : 12 = \frac{5}{6}$ soat.</li><li>$\frac{5}{6} \cdot 60 = 50$ minut.</li></ol>`,
      a: "50 minut"
    },
    {
      q: String.raw`Avtobus 5 soatda 300 km yo'l bosdi. Birinchi 3 soatda u 70 km/soat tezlik bilan yurdi. Qolgan yo'lda qanday tezlik bilan yurgan?`,
      steps: String.raw`<ol class="steps"><li>$s_1 = 70 \cdot 3 = 210$ km.</li><li>$s_2 = 300 - 210 = 90$ km, $t_2 = 5 - 3 = 2$ soat.</li><li>$v_2 = 90 : 2 = 45$ km/soat.</li></ol>`,
      a: "45 km/soat"
    },
    {
      q: String.raw`Jamshid aka soat 9:30 da yo'lga chiqdi. Yo'lning $\frac{5}{8}$ qismini 90 km/soat tezlik bilan $\frac{1}{2}$ soatda bosib o'tdi, qolgan qismini 54 km/soat tezlikda yurdi. Ikkinchi qismga qancha vaqt sarflagan va manzilga soat nechada yetgan?`,
      steps: String.raw`<ol class="steps"><li>$s_1 = 90 \cdot \frac{1}{2} = 45$ km $= \frac{5}{8}$ yo'l; $\frac{1}{8}$ yo'l $= 9$ km.</li><li>Qolgan $\frac{3}{8}$ yo'l $= 27$ km; $t_2 = 27 : 54 = \frac{1}{2}$ soat $= 30$ minut.</li><li>Jami 1 soat: $9{:}30 + 1$ soat $= 10{:}30$.</li></ol>`,
      a: "30 minut; soat 10:30 da"
    },
    {
      q: String.raw`Haydovchi soat 8:15 da yo'lga chiqdi. Avval 40 km ni 60 km/soat tezlikda, keyin 30 km ni 45 km/soat tezlikda yurdi. U manzilga soat nechada yetib kelgan?`,
      steps: String.raw`<ol class="steps"><li>$t_1 = 40 : 60 = \frac{2}{3}$ soat $= 40$ minut.</li><li>$t_2 = 30 : 45 = \frac{2}{3}$ soat $= 40$ minut.</li><li>Jami 80 minut $= 1$ soat 20 minut; $8{:}15 + 1{:}20 = 9{:}35$.</li></ol>`,
      a: "soat 9:35 da"
    },
    {
      q: String.raw`Avtomobil 120 km yo'lni 60 km/soat tezlik bilan bordi va shu yo'l bilan 40 km/soat tezlikda qaytdi. Butun safardagi o'rtacha tezlikni toping. Nega u 50 km/soat emas?`,
      steps: String.raw`<ol class="steps"><li>Borish: $120 : 60 = 2$ soat; qaytish: $120 : 40 = 3$ soat.</li><li>Jami: 240 km, 5 soat.</li><li>$v = 240 : 5 = 48$ km/soat. Sekin tezlikda ko'proq vaqt yurilgani uchun natija 50 dan kichik.</li></ol>`,
      a: "48 km/soat"
    }
  ],
  homework: [
    { q: String.raw`Avtomobil 60 km/soat tezlik bilan 3 soat yurdi. U qancha masofa bosib o'tgan? (km da)`, a: ["180", "180 km"] },
    { q: String.raw`Velosipedchi 72 km yo'lni 4 soatda bosib o'tdi. Uning tezligini toping. (km/soat da)`, a: ["18", "18 km/soat"] },
    { q: String.raw`Mototsiklchi 150 km yo'lni 50 km/soat tezlik bilan bosib o'tdi. U yo'lda necha soat bo'lgan?`, a: ["3", "3 soat"] },
    { q: String.raw`40 minut soatning qanday qismini tashkil qiladi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/3"], hint: String.raw`Minutlar sonini 60 ga bo'ling va qisqartiring.` },
    { q: String.raw`45 minutni soatda ifodalang. Javobni qisqarmas kasr ko'rinishida yozing (masalan 1/2).`, a: ["3/4", "0,75"] },
    { q: String.raw`1,2 soat necha minutga teng?`, a: ["72", "72 minut"], hint: String.raw`Soatni 60 ga ko'paytiring.` },
    { q: String.raw`$\frac{2}{5}$ soat necha minutga teng?`, a: ["24", "24 minut"] },
    { q: String.raw`Avtomobil 90 km/soat tezlik bilan 20 minut yurdi. U qancha masofa bosib o'tgan? (km da)`, a: ["30", "30 km"], hint: String.raw`Avval 20 minutni soatga o'giring.` },
    { q: String.raw`Velosipedchi 12 km/soat tezlik bilan 2 km yo'lni necha minutda bosib o'tadi?`, a: ["10", "10 minut"] },
    { q: String.raw`Avtomobil avval 50 km/soat tezlik bilan 2 soat, keyin 80 km/soat tezlik bilan 3 soat yurdi. U jami qancha masofa bosib o'tgan? (km da)`, a: ["340", "340 km"] },
    { q: String.raw`Velosipedchi 15 km/soat tezlik bilan $\frac{2}{3}$ soat, keyin 18 km/soat tezlik bilan $\frac{1}{2}$ soat yurdi. U jami necha km yurgan?`, a: ["19", "19 km"] },
    { q: String.raw`Avtobus 54 km/soat tezlik bilan $\frac{2}{3}$ soat, keyin 48 km/soat tezlik bilan $\frac{1}{4}$ soat yurdi. U jami necha km yurgan?`, a: ["48", "48 km"] },
    { q: String.raw`Aziz maktabga borishda 5 km/soat tezlik bilan $\frac{3}{5}$ soat piyoda yurdi, so'ng 40 km/soat tezlik bilan $\frac{1}{4}$ soat avtobusda yurdi. Uydan maktabgacha necha km?`, a: ["13", "13 km"] },
    { q: String.raw`Avtomobil avval 40 km ni 80 km/soat tezlik bilan, keyin 90 km ni 60 km/soat tezlik bilan bosib o'tdi. U yo'lda jami necha soat bo'lgan?`, a: ["2", "2 soat"] },
    { q: String.raw`Avtomobil 120 km yo'l bosdi: birinchi 45 km ni 90 km/soat tezlik bilan, qolgan qismini 50 km/soat tezlik bilan. Butun yo'lga necha soat sarflangan?`, a: ["2", "2 soat"], hint: String.raw`Qolgan masofani ayirish bilan toping.` },
    { q: String.raw`Velosipedchi 6 km ni 12 km/soat tezlik bilan, keyin 10 km ni 20 km/soat tezlik bilan yurdi. U jami necha minut yo'lda bo'lgan?`, a: ["60", "60 minut"] },
    { q: String.raw`Sportchi 10 km/soat tezlik bilan 14 km, keyin 7 km/soat tezlik bilan 28 km yugurdi. U jami necha soat yugurgan? Javobni o'nli kasr ko'rinishida yozing (masalan 2,5).`, a: ["5,4", "5.4", "27/5"] },
    { q: String.raw`A va B shaharlar orasi 210 km. Sayohatchi yo'lning birinchi qismini 45 km/soat tezlik bilan bosib o'tdi, qolgan 120 km ni 2 soatda o'tdi. U butun yo'lga necha soat sarflagan?`, a: ["4", "4 soat"] },
    { q: String.raw`Poyezd jami 390 km yo'l bosdi. Birinchi 3 soatda u 70 km/soat tezlik bilan yurdi, qolgan yo'lni 2 soatda bosib o'tdi. Ikkinchi qismdagi tezlikni toping. (km/soat da)`, a: ["90", "90 km/soat"] },
    { q: String.raw`Avtomobil 5 soatda 330 km yo'l bosdi. Birinchi 2 soatda u 75 km/soat tezlik bilan yurgan. Qolgan yo'lda qanday tezlik bilan yurgan? (km/soat da)`, a: ["60", "60 km/soat"] },
    { q: String.raw`Yo'lning $\frac{2}{5}$ qismi 120 km. Butun yo'l necha km?`, a: ["300", "300 km"] },
    { q: String.raw`Sayohatchi yo'lning $\frac{3}{8}$ qismini o'tdi, unga yana 150 km qoldi. Butun yo'l necha km?`, a: ["240", "240 km"], hint: String.raw`Qolgan 150 km — yo'lning qaysi qismi?` },
    { q: String.raw`Sayohatchi yo'lning $\frac{3}{8}$ qismini 1,5 soatda o'tdi, unga yana 150 km qoldi. Birinchi qismdagi tezlikni toping. (km/soat da)`, a: ["60", "60 km/soat"] },
    { q: String.raw`Avtomobil yo'lning $\frac{5}{6}$ qismini 75 km/soat tezlik bilan 4 soatda bosib o'tdi. Butun yo'l necha km?`, a: ["360", "360 km"] },
    { q: String.raw`Sayohatchi yo'lning $\frac{2}{7}$ qismini 2 soatda, qolgan 300 km ni 75 km/soat tezlik bilan bosib o'tdi. Birinchi qismdagi tezlikni toping. (km/soat da)`, a: ["60", "60 km/soat"] },
    { q: String.raw`Oldingi masaladagi sayohatchi butun yo'lga jami necha soat sarflagan?`, a: ["6", "6 soat"] },
    { q: String.raw`Avtomobil yo'lning $\frac{3}{4}$ qismini 80 km/soat tezlik bilan 3 soatda bosib o'tdi, qolgan qismini 40 km/soat tezlik bilan yurdi. Butun yo'lga necha soat sarflangan?`, a: ["5", "5 soat"] },
    { q: String.raw`Mashina A dan B ga 60 km/soat tezlik bilan 2 soatda bordi. Qaytishda 40 km/soat tezlik bilan yurdi. Qaytishga necha soat sarflagan?`, a: ["3", "3 soat"] },
    { q: String.raw`Dilnoza velosipedda 12 km/soat tezlik bilan bog'ga 25 minutda yetib bordi. Qaytishda 15 km/soat tezlik bilan yurdi. Qaytishga necha minut sarflagan?`, a: ["20", "20 minut"] },
    { q: String.raw`Ikki shahar orasi 120 km. Avtomobil borishga 3 soat, qaytishga 2 soat sarfladi. Qaytishdagi tezlik borishdagidan necha km/soat katta?`, a: ["20", "20 km/soat"] },
    { q: String.raw`Haydovchi soat 7:40 da yo'lga chiqdi. Avval 30 km ni 45 km/soat tezlikda, keyin 20 km ni 60 km/soat tezlikda yurdi. U soat nechada yetib kelgan? Javobni soat:minut ko'rinishida yozing (masalan 9:05).`, a: ["8:40"], hint: String.raw`Har bir qism vaqtini minutda toping.` },
    { q: String.raw`Avtomobil soat 10:00 da yo'lga chiqdi. Yo'lning $\frac{3}{5}$ qismini 60 km/soat tezlik bilan 2 soatda, qolgan qismini 40 km/soat tezlik bilan bosib o'tdi. U soat nechada yetib kelgan? Javobni soat:minut ko'rinishida yozing (masalan 9:05).`, a: ["14:00"] },
    { q: String.raw`Avtomobil 60 km ni 60 km/soat tezlik bilan, keyingi 60 km ni 30 km/soat tezlik bilan bosib o'tdi. U butun yo'lga necha soat sarflagan?`, a: ["3", "3 soat"] },
    { q: String.raw`Oldingi masaladagi avtomobil butun yo'l davomida o'rtacha soatiga necha km yurgan? (Diqqat: tezliklarning o'rtachasi emas!)`, a: ["40", "40 km/soat"], hint: String.raw`Jami masofani jami vaqtga bo'ling.` },
    { q: String.raw`Manzilga ikki yo'l bor. 1-yo'l: 100 km, tezlik 50 km/soat. 2-yo'l: avval 40 km ni 40 km/soat, keyin 80 km ni 100 km/soat tezlikda. Qaysi yo'l necha minut tezroq? Faqat minutlar sonini yozing.`, a: ["12", "12 minut"], hint: String.raw`Ikkala yo'l vaqtini minutda hisoblang.` },
    { q: String.raw`* Yo'lning uchdan bir qismi 60 km/soat, ikkinchi uchdan bir qismi 40 km/soat, oxirgi uchdan bir qismi 120 km/soat tezlikda bosib o'tildi. Butun yo'lga 3 soat ketdi. Butun yo'l necha km?`, a: ["180", "180 km"], hint: String.raw`Yo'lning uchdan birini $d$ deb oling va uchta vaqtni qo'shing.` },
    { q: String.raw`* Velosipedchi A dan B ga 15 km/soat tezlik bilan bordi va 10 km/soat tezlik bilan qaytdi. Borish-qaytishga jami 5 soat ketdi. A va B orasi necha km?`, a: ["30", "30 km"] },
    { q: String.raw`* Haydovchi yo'lning birinchi yarmini 40 km/soat tezlik bilan bosib o'tdi. Butun yo'ldagi o'rtacha tezlik 60 km/soat bo'lishi uchun ikkinchi yarmini qanday tezlik bilan bosib o'tishi kerak? (km/soat da)`, a: ["120", "120 km/soat"], hint: String.raw`Yo'l uzunligini qulay son, masalan 240 km deb oling.` },
    { q: String.raw`* Turist 7 soatda 50 km yo'l bosdi: bir qismini piyoda 5 km/soat, qolganini velosipedda 20 km/soat tezlikda. U necha soat piyoda yurgan?`, a: ["6", "6 soat"], hint: String.raw`Avval hammasini piyoda yurgan deb faraz qiling.` }
  ],
  test: [
    {
      q: String.raw`Avtomobil 45 km/soat tezlik bilan 2 soat, keyin 60 km/soat tezlik bilan 1 soat yurdi. U jami qancha yo'l bosgan?`,
      o: [String.raw`105 km`, String.raw`165 km`, String.raw`150 km`, String.raw`210 km`],
      c: 2,
      e: String.raw`$45 \cdot 2 + 60 \cdot 1 = 90 + 60 = 150$ km. 105 — tezliklar yig'indisi, 210 — $(45 + 60) \cdot 2$.`
    },
    {
      q: String.raw`30 minut soatning qanday qismi?`,
      o: [String.raw`$\frac{1}{2}$ soat`, String.raw`$\frac{3}{10}$ soat`, String.raw`$\frac{1}{3}$ soat`, String.raw`$0{,}3$ soat`],
      c: 0,
      e: String.raw`$30 : 60 = \frac{1}{2}$ soat. $0{,}3$ va $\frac{3}{10}$ — soatni 100 minut deb hisoblash xatosi.`
    },
    {
      q: String.raw`Ikki qismli safar uchun qaysi tenglik doim to'g'ri?`,
      o: [String.raw`$v = v_1 + v_2$`, String.raw`$v = \frac{v_1 + v_2}{2}$`, String.raw`$s = v_1 \cdot v_2$`, String.raw`$t = t_1 + t_2$`],
      c: 3,
      e: String.raw`Jami vaqt — qismlar vaqtlarining yig'indisi. Tezliklar qo'shilmaydi va ularning o'rta arifmetigi ham umumiy tezlikni bermaydi.`
    },
    {
      q: String.raw`Velosipedchi 20 km ni 40 km/soat, keyin 30 km ni 60 km/soat tezlik bilan yurdi. U jami qancha vaqt yo'lda bo'lgan?`,
      o: [String.raw`50 minut`, String.raw`1 soat`, String.raw`1,5 soat`, String.raw`100 minut`],
      c: 1,
      e: String.raw`$t_1 = 20 : 40 = \frac{1}{2}$ soat, $t_2 = 30 : 60 = \frac{1}{2}$ soat, jami 1 soat.`
    },
    {
      q: String.raw`Yo'lning $\frac{3}{5}$ qismi 180 km. Butun yo'l necha km?`,
      o: [String.raw`108 km`, String.raw`300 km`, String.raw`288 km`, String.raw`450 km`],
      c: 1,
      e: String.raw`$\frac{1}{5}$ qism $= 180 : 3 = 60$ km, butun yo'l $= 5 \cdot 60 = 300$ km. 108 — $180 \cdot \frac{3}{5}$ (teskari amal).`
    },
    {
      q: String.raw`Sayohatchi yo'lning $\frac{3}{5}$ qismini 4 soatda o'tdi, qolgan 160 km ni 80 km/soat tezlik bilan o'tdi. Birinchi qismdagi tezlik qancha?`,
      o: [String.raw`40 km/soat`, String.raw`80 km/soat`, String.raw`48 km/soat`, String.raw`60 km/soat`],
      c: 3,
      e: String.raw`Qolgan $\frac{2}{5}$ qism $= 160$ km, $\frac{1}{5} = 80$ km, birinchi qism $= 240$ km, $v_1 = 240 : 4 = 60$ km/soat.`
    },
    {
      q: String.raw`Mashina A dan B ga 50 km/soat tezlik bilan 3 soatda bordi. Qaytishda 75 km/soat tezlikda yurdi. Qaytishga qancha vaqt ketgan?`,
      o: [String.raw`4,5 soat`, String.raw`2 soat`, String.raw`2,5 soat`, String.raw`3 soat`],
      c: 1,
      e: String.raw`Masofa $50 \cdot 3 = 150$ km; qaytish $150 : 75 = 2$ soat. Tezlik oshdi — vaqt kamaydi.`
    },
    {
      q: String.raw`Haydovchi soat 9:20 da yo'lga chiqdi. Avval 50 km ni 75 km/soat, keyin 45 km ni 54 km/soat tezlikda yurdi. U soat nechada yetib kelgan?`,
      o: [String.raw`10:30 da`, String.raw`11:10 da`, String.raw`10:40 da`, String.raw`10:50 da`],
      c: 3,
      e: String.raw`$t_1 = \frac{50}{75} = \frac{2}{3}$ soat $= 40$ min, $t_2 = \frac{45}{54} = \frac{5}{6}$ soat $= 50$ min. Jami 90 min: $9{:}20 + 1{:}30 = 10{:}50$.`
    },
    {
      q: String.raw`Avtomobil 120 km yo'lni 60 km/soat tezlik bilan bordi va 40 km/soat tezlik bilan qaytdi. Butun safardagi o'rtacha tezlik qancha?`,
      o: [String.raw`50 km/soat`, String.raw`48 km/soat`, String.raw`100 km/soat`, String.raw`45 km/soat`],
      c: 1,
      e: String.raw`Jami 240 km, jami vaqt $2 + 3 = 5$ soat: $240 : 5 = 48$ km/soat. 50 — tezliklarning o'rta arifmetigi (xato).`
    },
    {
      q: String.raw`Avtomobil yo'lning birinchi yarmini 30 km/soat, ikkinchi yarmini 60 km/soat tezlik bilan bosib o'tdi va yo'lga 3 soat sarfladi. Yo'lning uzunligi qancha?`,
      o: [String.raw`135 km`, String.raw`90 km`, String.raw`120 km`, String.raw`180 km`],
      c: 2,
      e: String.raw`Yarim yo'l $d$ bo'lsa: $\frac{d}{30} + \frac{d}{60} = \frac{3d}{60} = \frac{d}{20} = 3$, $d = 60$ km, butun yo'l 120 km. 135 — o'rtacha tezlikni 45 deb olish xatosi.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Ikki xil tezlikdagi harakatga doir matnli masalalar\" mavzusi, 12–14-betlar.",
    "Matematika darsligi, 2-qism (M6-2) — \"Tezlik, masofa, vaqt\" mavzusi, 4–7-betlar.",
    "Ya. I. Perelman. \"Занимательная арифметика\" (\"Qiziqarli arifmetika\").",
    "Galileo Galilei. \"Discorsi e dimostrazioni matematiche intorno a due nuove scienze\" (1638)."
  ]
};
