// 15-dars: Foiz va qismiga ko'ra sonning o'zini topish
export default {
  n: 15,
  title: "Foiz va qismiga ko'ra sonning o'zini topish",
  book: "M6-1, 84–90",
  goals: [
    "Bu darsdan keyin siz foiz nima ekanini (butunning yuzdan bir ulushi) tushuntira olasiz va foizni oddiy kasr hamda o'nli kasr ko'rinishida, kasrni esa foizda yoza olasiz.",
    "Bu darsdan keyin siz bir son ikkinchisining necha foizini tashkil qilishini (o'lchov birliklarini tenglashtirib) hisoblay olasiz.",
    "Bu darsdan keyin siz sonning berilgan foizini topa olasiz va chegirma, QQS, bank omonati kabi hayotiy masalalarni yecha olasiz.",
    "Bu darsdan keyin siz sonning foizi yoki kasr qismi ma'lum bo'lganda sonning o'zini \"1% orqali\" usulida topa olasiz.",
    "Bu darsdan keyin siz masalada qaysi miqdor 100% (butun) ekanini aniqlab, uch xil asosiy foiz masalasini bir-biridan farqlay olasiz."
  ],
  theory: String.raw`
<h3>Foiz — butunning yuzdan bir ulushi</h3>
<p>Do'konda "20% chegirma", telefon ekranida "batareya 64%", yangiliklarda "hosil 15% oshdi" degan yozuvlarni ko'p ko'rasiz. Bularning barchasida bitta so'z bor — <b>foiz</b>. Foiz — bu yangi son emas, balki bizga tanish bo'lgan kasrning maxsus "kiyimi": maxraji 100 bo'lgan kasr.</p>
<div class="box def"><b>Ta'rif.</b> Butunning (sonning) yuzdan bir qismi <b>bir foiz</b> deyiladi va $1\%$ deb yoziladi: $$1\% = \frac{1}{100} = 0{,}01.$$ "$p$ foiz" degani "yuzdan $p$ ulush" degani: $p\% = \dfrac{p}{100}$. Butunning o'zi esa $100\%$ ga teng.</div>
<p>"Foiz" so'zini "yuzdan" so'zi bilan almashtirib o'qish juda foydali: $34\%$ — "yuzdan 34", $5\%$ — "yuzdan 5". Belgi $\%$ ham aynan shuni eslatadi: undagi ikki kichik doiracha va chiziqcha xuddi $\frac{\ }{100}$ ga o'xshaydi.</p>
<p>Foizni ko'rish uchun eng qulay rasm — 100 ta teng katakka bo'lingan kvadrat. Butun kvadrat — $100\%$. Bitta katak — $1\%$. Agar 34 ta katak bo'yalgan bo'lsa, kvadratning $34\%$ i bo'yalgan.</p>
<figure class="fig"><svg viewBox="0 0 460 250" role="img" aria-label="10 ga 10 katakli kvadrat, 34 ta katagi bo'yalgan"><rect x="20" y="20" width="60" height="200" fill="var(--blue2)" fill-opacity="0.55"/><rect x="80" y="20" width="20" height="80" fill="var(--blue2)" fill-opacity="0.55"/><g stroke="currentColor" stroke-width="1"><line x1="20" y1="20" x2="20" y2="220"/><line x1="40" y1="20" x2="40" y2="220"/><line x1="60" y1="20" x2="60" y2="220"/><line x1="80" y1="20" x2="80" y2="220"/><line x1="100" y1="20" x2="100" y2="220"/><line x1="120" y1="20" x2="120" y2="220"/><line x1="140" y1="20" x2="140" y2="220"/><line x1="160" y1="20" x2="160" y2="220"/><line x1="180" y1="20" x2="180" y2="220"/><line x1="200" y1="20" x2="200" y2="220"/><line x1="220" y1="20" x2="220" y2="220"/><line x1="20" y1="20" x2="220" y2="20"/><line x1="20" y1="40" x2="220" y2="40"/><line x1="20" y1="60" x2="220" y2="60"/><line x1="20" y1="80" x2="220" y2="80"/><line x1="20" y1="100" x2="220" y2="100"/><line x1="20" y1="120" x2="220" y2="120"/><line x1="20" y1="140" x2="220" y2="140"/><line x1="20" y1="160" x2="220" y2="160"/><line x1="20" y1="180" x2="220" y2="180"/><line x1="20" y1="200" x2="220" y2="200"/><line x1="20" y1="220" x2="220" y2="220"/></g><text x="250" y="70" fill="currentColor" font-size="18" font-weight="700">100 katak = 100%</text><text x="250" y="105" fill="currentColor" font-size="18">1 katak = 1%</text><text x="250" y="140" fill="var(--blue2)" font-size="18" font-weight="700">bo'yalgan: 34 katak</text><text x="250" y="175" fill="currentColor" font-size="18">34/100 = 0,34 = 34%</text></svg><figcaption>Yuz katakli kvadrat: har bir katak butunning 1% iga teng.</figcaption></figure>
<p>Ba'zan butun 100 ta emas, boshqa sondagi katakka bo'lingan bo'ladi. Masalan, to'g'ri to'rtburchak 50 ta katakka bo'lingan, 17 tasi bo'yalgan. Bo'yalgan qism — $\frac{17}{50}$. Kasrning surat va maxrajini 2 ga ko'paytirsak, $\frac{17}{50} = \frac{34}{100}$ — yana $34\%$. Demak, foiz turli o'lchamdagi butunlarni <b>bir xil o'lchov</b> bilan solishtirish imkonini beradi: har qanday butunni xayolan 100 bo'lakka bo'lamiz.</p>
<div class="box fact"><b>Tarixdan.</b> "Foiz" so'zi arabcha, ko'plab Yevropa tillaridagi "protsent" (percent) esa lotincha <i>per centum</i> — "har yuzdan" iborasidan kelib chiqqan. Qadimgi Rimda imperator Avgust bozordagi savdodan "yuzdan bir" — ya'ni 1% soliq undirgan. O'rta asrlarda italyan savdogarlari "per cento" so'zini qisqartirib yozishgan; qo'lyozmalarda qisqartma asta-sekin hozirgi $\%$ belgisiga aylangan.</div>

<h3>Foiz, oddiy kasr va o'nli kasr — bitta sonning uch xil yozuvi</h3>
<p>Bir xil ulushni uch xil yozish mumkin: foizda, oddiy kasrda va o'nli kasrda. Ular orasida erkin o'ta olish — bugungi darsning asosiy ko'nikmasi.</p>
<div class="box rule"><b>Qoida.</b> <b>Foizni kasrga</b> aylantirish uchun foiz sonini 100 ga bo'lamiz (va kasrni qisqartiramiz): $p\% = \dfrac{p}{100}$. O'nli kasrda bu vergulni ikki xona chapga surish demakdir.<br><b>Kasrni foizga</b> aylantirish uchun uni $100\%$ ga ko'paytiramiz: $\dfrac{a}{b} = \dfrac{a}{b} \cdot 100\%$.</div>
<div class="box ex"><b>1-misol.</b> a) $16\%$ ni oddiy kasr ko'rinishida yozing. b) $45\%$ ni o'nli kasr ko'rinishida yozing.
<ol class="steps">
<li>a) $16\% = \frac{16}{100}$. Surat va maxrajni 4 ga qisqartiramiz: $\frac{16}{100} = \frac{4}{25}$.</li>
<li>b) $45\% = \frac{45}{100} = 0{,}45$ — vergulni 45 sonida ikki xona chapga surdik.</li>
</ol>
<p><b>Javob:</b> a) $\frac{4}{25}$; b) $0{,}45$.</p></div>
<div class="box ex"><b>2-misol.</b> $\frac{3}{8}$ va $\frac{13}{20}$ kasrlarni foizda ifodalang.
<ol class="steps">
<li>$\frac{13}{20}$ ning maxrajini 100 ga yetkazish oson: $20 \cdot 5 = 100$, demak $\frac{13}{20} = \frac{65}{100} = 65\%$.</li>
<li>$\frac{3}{8}$ ning maxrajini 100 ga butun songa ko'paytirib yetkazib bo'lmaydi. Shuning uchun $100\%$ ga ko'paytiramiz: $\frac{3}{8} \cdot 100\% = \frac{300}{8}\% = 37{,}5\%$.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{8} = 37{,}5\%$, $\frac{13}{20} = 65\%$.</p></div>
<p>Quyidagi jadvalni yod olib qo'yish juda foydali — bu foizlar hayotda eng ko'p uchraydi va ular bilan hisoblashni og'zaki bajarish mumkin.</p>
<table class="tbl">
<tr><th>Foiz</th><th>Oddiy kasr</th><th>O'nli kasr</th><th>Og'zaki hisob</th></tr>
<tr><td>$1\%$</td><td>$\frac{1}{100}$</td><td>$0{,}01$</td><td>100 ga bo'lish</td></tr>
<tr><td>$5\%$</td><td>$\frac{1}{20}$</td><td>$0{,}05$</td><td>10% ning yarmi</td></tr>
<tr><td>$10\%$</td><td>$\frac{1}{10}$</td><td>$0{,}1$</td><td>10 ga bo'lish</td></tr>
<tr><td>$20\%$</td><td>$\frac{1}{5}$</td><td>$0{,}2$</td><td>5 ga bo'lish</td></tr>
<tr><td>$25\%$</td><td>$\frac{1}{4}$</td><td>$0{,}25$</td><td>chorak: 4 ga bo'lish</td></tr>
<tr><td>$50\%$</td><td>$\frac{1}{2}$</td><td>$0{,}5$</td><td>yarmi</td></tr>
<tr><td>$75\%$</td><td>$\frac{3}{4}$</td><td>$0{,}75$</td><td>uch chorak</td></tr>
<tr><td>$100\%$</td><td>$1$</td><td>$1$</td><td>butunning o'zi</td></tr>
<tr><td>$150\%$</td><td>$\frac{3}{2}$</td><td>$1{,}5$</td><td>bir yarim barobar</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Foiz 100 dan katta ham bo'lishi mumkin: $150\%$ — butundan bir yarim barobar ko'p, $200\%$ — ikki barobar. Foiz 1 dan kichik ham bo'ladi: $0{,}5\% = \frac{1}{200}$.</div>

<h3>Bir son ikkinchisining necha foizini tashkil qiladi?</h3>
<p>Ko'pincha ikki miqdorni solishtirib, "birinchisi ikkinchisining qancha qismi?" deb so'rashadi. Avval bu qismni kasr ko'rinishida yozamiz, keyin kasrni foizga aylantiramiz.</p>
<div class="box rule"><b>Qoida.</b> $a$ son $b$ sonning necha foizini tashkil qilishini topish uchun $a$ ni $b$ ga bo'lib, natijani $100\%$ ga ko'paytiramiz: $$\frac{a}{b} \cdot 100\%.$$ Bunda $b$ — <b>solishtirilayotgan butun</b> ($100\%$). Ikkala miqdor <b>bir xil o'lchov birligida</b> bo'lishi shart.</div>
<div class="box ex"><b>3-misol.</b> 500 ml 800 ml ning necha foizini tashkil qiladi?
<ol class="steps">
<li>Butun — 800 ml (u "ning" qo'shimchasi bilan keladi). Qism — 500 ml.</li>
<li>Kasr: $\frac{500}{800} = \frac{5}{8}$.</li>
<li>Foizga aylantiramiz: $\frac{5}{8} \cdot 100\% = 62{,}5\%$.</li>
</ol>
<p><b>Javob:</b> $62{,}5\%$.</p></div>
<div class="box ex"><b>4-misol.</b> 700 m 2 km ning necha foizini tashkil qiladi?
<ol class="steps">
<li>Birliklar har xil! Avval tenglashtiramiz: $2 \text{ km} = 2 \cdot 1000 = 2000$ m.</li>
<li>Kasr: $\frac{700}{2000} = \frac{7}{20}$.</li>
<li>Foiz: $\frac{7}{20} \cdot 100\% = 35\%$.</li>
</ol>
<p><b>Javob:</b> $35\%$.</p></div>
<div class="box ex"><b>5-misol.</b> Umida pulining $\frac{13}{20}$ qismini tushlikka ishlatdi. Pulining necha foizini ishlatdi va necha foizi qoldi?
<ol class="steps">
<li>Ishlatgani: $\frac{13}{20} \cdot 100\% = 65\%$.</li>
<li>Butun puli — $100\%$. Qolgani: $100\% - 65\% = 35\%$.</li>
<li>Tekshiruv boshqa yo'l bilan: qolgan kasr $1 - \frac{13}{20} = \frac{7}{20}$, $\frac{7}{20} \cdot 100\% = 35\%$ ✓.</li>
</ol>
<p><b>Javob:</b> $65\%$ ishlatdi, $35\%$ qoldi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "700 m 2 km ning necha foizi" savoliga $\frac{700}{2} \cdot 100\%$ deb hisoblash — butunlay noto'g'ri, chunki metr va kilometr aralashib ketgan. Birlik har doim bir xil bo'lsin: gramm va kilogramm, minut va soat, so'm va ming so'm — avval tenglashtiring!</div>

<h3>Sonning foizini topish — ko'paytirish masalasi</h3>
<p>O'tgan darslarda sonning kasr qismini topishni o'rgangan edingiz: 40 ning $\frac{3}{8}$ qismi $= 40 \cdot \frac{3}{8} = 15$. Foiz ham kasr bo'lgani uchun xuddi shunday ishlaymiz.</p>
<div class="box rule"><b>Qoida.</b> $a$ sonning $p\%$ ini topish uchun $a$ ni $\dfrac{p}{100}$ ga ko'paytiramiz: $$a \text{ ning } p\% \text{ i} = a \cdot \frac{p}{100} = \frac{a \cdot p}{100}.$$ Boshqacha aytganda: avval $1\%$ ini topamiz ($a : 100$), keyin uni $p$ ga ko'paytiramiz.</div>
<div class="box ex"><b>6-misol.</b> Tortning QQSsiz narxi 150 000 so'm. QQS (qo'shilgan qiymat solig'i) narxning $12\%$ ini tashkil qiladi. Tortning QQS bilan narxi qancha?
<ol class="steps">
<li>QQS miqdori — 150 000 ning $12\%$ i: $150\,000 \cdot \frac{12}{100} = 1500 \cdot 12 = 18\,000$ so'm.</li>
<li>QQS bilan narx: $150\,000 + 18\,000 = 168\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 168 000 so'm.</p></div>
<div class="box ex"><b>7-misol.</b> Sumkaning narxi 120 000 so'm. Do'kon $15\%$ chegirma e'lon qildi. Sumkaning yangi narxi qancha? (Ikki usulda.)
<ol class="steps">
<li><i>1-usul.</i> Chegirma miqdori: $120\,000 \cdot \frac{15}{100} = 18\,000$ so'm. Yangi narx: $120\,000 - 18\,000 = 102\,000$ so'm.</li>
<li><i>2-usul.</i> Chegirmadan keyin narxning $100\% - 15\% = 85\%$ i qoladi: $120\,000 \cdot \frac{85}{100} = 102\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 102 000 so'm.</p></div>
<div class="box ex"><b>8-misol.</b> Yulduz opa bankka 2000 dollar omonat qo'ydi. Omonat foizi yiliga $6\%$. Bir yildan keyin uning hisobida qancha pul bo'ladi?
<ol class="steps">
<li>Bir yillik foiz: $2000 \cdot \frac{6}{100} = 120$ dollar.</li>
<li>Hisobda: $2000 + 120 = 2120$ dollar.</li>
</ol>
<p><b>Javob:</b> 2120 dollar.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Og'zaki hisob uchun qulay yo'llar: $10\%$ — sonni 10 ga bo'lish ($360$ ning $10\%$ i $= 36$); $5\%$ — shuning yarmi ($18$); $15\% = 10\% + 5\%$ ($36 + 18 = 54$); $25\%$ — 4 ga bo'lish; $1\%$ — 100 ga bo'lish. Yana bir sir: $a$ ning $p\%$ i $= p$ ning $a\%$ i. Masalan, 50 ning $8\%$ i $= 8$ ning $50\%$ i $= 4$.</div>

<h3>Foiziga ko'ra sonning o'zini topish — "1% orqali" usuli</h3>
<p>Endi teskari masalani ko'ramiz: bizga butun emas, uning bir qismi va bu qism necha foiz ekani ma'lum. Butunning o'zini topish kerak.</p>
<div class="box ex"><b>9-misol.</b> Maktabdagi o'g'il bolalar 220 nafar va ular barcha o'quvchilarning $55\%$ ini tashkil qiladi. Maktabda jami nechta o'quvchi bor?
<ol class="steps">
<li>Ma'lum: $55\% \to 220$ nafar. Noma'lum: $100\% \to ?$</li>
<li>Avval $1\%$ ni topamiz: $220 : 55 = 4$ nafar.</li>
<li>Butun ($100\%$): $4 \cdot 100 = 400$ nafar.</li>
<li>Tekshiruv: 400 ning $55\%$ i $= 400 \cdot \frac{55}{100} = 220$ ✓.</li>
</ol>
<p><b>Javob:</b> 400 nafar o'quvchi.</p></div>
<figure class="fig"><svg viewBox="0 0 520 200" role="img" aria-label="Lenta modeli: 55 foizi 220 ga teng, 100 foizi noma'lum"><text x="260" y="24" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">butun: 100% = ?</text><line x1="20" y1="36" x2="500" y2="36" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="30" x2="20" y2="42" stroke="currentColor" stroke-width="1.5"/><line x1="500" y1="30" x2="500" y2="42" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="50" width="264" height="54" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><rect x="284" y="50" width="216" height="54" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="152" y="84" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">o'g'il bolalar: 220</text><text x="392" y="84" text-anchor="middle" fill="currentColor" font-size="18">qiz bolalar</text><text x="20" y="128" text-anchor="middle" fill="currentColor" font-size="16">0%</text><text x="284" y="128" text-anchor="middle" fill="currentColor" font-size="16">55%</text><text x="500" y="128" text-anchor="middle" fill="currentColor" font-size="16">100%</text><text x="260" y="162" text-anchor="middle" fill="currentColor" font-size="17">1% = 220 : 55 = 4</text><text x="260" y="188" text-anchor="middle" fill="var(--red)" font-size="17" font-weight="700">100% = 4 · 100 = 400</text></svg><figcaption>Lenta modeli: ma'lum qism (55%) dan avval 1% ni, keyin butunni (100%) topamiz.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Agar sonning $p\%$ i $b$ ga teng bo'lsa, sonning o'zi ($100\%$) quyidagicha topiladi: $$1\% = b : p, \qquad 100\% = (b : p) \cdot 100 = b : \frac{p}{100}.$$ Ya'ni ma'lum qismni foizga mos kasrga <b>bo'lamiz</b>.</div>
<div class="box ex"><b>10-misol.</b> Ahmad aka bankka qo'ygan puli uchun bir yilda 240 dollar foiz oldi. Omonat foizi yiliga $6\%$. U bankka qancha pul qo'ygan?
<ol class="steps">
<li>240 dollar — omonatning $6\%$ i (foiz har doim qo'yilgan puldan hisoblanadi).</li>
<li>$1\%$: $240 : 6 = 40$ dollar.</li>
<li>$100\%$: $40 \cdot 100 = 4000$ dollar.</li>
</ol>
<p><b>Javob:</b> 4000 dollar.</p></div>
<div class="box ex"><b>11-misol.</b> Sonning $25\%$ i 120 ga teng. Sonni toping. (Ikki usulda.)
<ol class="steps">
<li><i>1-usul (1% orqali).</i> $1\% = 120 : 25 = 4{,}8$; $100\% = 4{,}8 \cdot 100 = 480$.</li>
<li><i>2-usul (kasr orqali).</i> $25\% = \frac{1}{4}$. Sonning $\frac{1}{4}$ qismi 120 bo'lsa, son $120 : \frac{1}{4} = 120 \cdot 4 = 480$.</li>
</ol>
<p><b>Javob:</b> 480.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Foizi ma'lum qism butundan kichik bo'lsa ($p &lt; 100$), javob ma'lum qismdan <b>katta</b> chiqishi kerak. Agar 220 ning o'zidan kichik son chiqsa — siz bo'lish o'rniga ko'paytirgansiz!</div>

<h3>Qismiga (kasriga) ko'ra sonning o'zini topish</h3>
<p>Foiz — maxraji 100 bo'lgan kasr. Shuning uchun "foiziga ko'ra sonni topish" va "kasr qismiga ko'ra sonni topish" — aslida bitta masala. 10-darsda o'rgangan qoidani eslaymiz:</p>
<div class="box rule"><b>Qoida.</b> Sonning $\dfrac{m}{n}$ qismi $b$ ga teng bo'lsa, son $$b : \frac{m}{n} = b \cdot \frac{n}{m}$$ ga teng. "Bo'laklar" tilida: $b$ ni $m$ ga bo'lib 1 bo'lakni topamiz, keyin $n$ ga ko'paytiramiz.</div>
<div class="box ex"><b>12-misol.</b> Sonning $\frac{3}{5}$ qismi 36 ga teng. Shu sonni toping.
<ol class="steps">
<li>1 bo'lak ($\frac{1}{5}$): $36 : 3 = 12$.</li>
<li>Butun (5 bo'lak): $12 \cdot 5 = 60$.</li>
<li>Foiz tilida xuddi shu: $\frac{3}{5} = 60\%$, $1\% = 36 : 60 = 0{,}6$, $100\% = 60$ ✓.</li>
</ol>
<p><b>Javob:</b> 60.</p></div>
<p>Qaysi usulni tanlash — qulaylik masalasi. Agar foiz "chiroyli" kasrga aylansa ($25\% = \frac{1}{4}$, $20\% = \frac{1}{5}$, $75\% = \frac{3}{4}$), kasr usuli tezroq. Aks holda ($6\%$, $12\%$, $55\%$) "1% orqali" usuli qulayroq.</p>
<div class="box ex"><b>13-misol.</b> Sonning $0{,}3$ qismi 27 ga teng. Sonni toping.
<ol class="steps">
<li>$0{,}3 = \frac{3}{10} = 30\%$.</li>
<li>$27 : 0{,}3 = 270 : 3 = 90$.</li>
</ol>
<p><b>Javob:</b> 90.</p></div>

<h3>Chegirma, QQS va "qolgan qism": avval foizni to'g'ri aniqlang</h3>
<p>Hayotiy masalalarda eng muhim savol: <b>berilgan son butunning necha foiziga mos keladi?</b> Ko'pincha bu foiz shartda to'g'ridan-to'g'ri yozilmagan bo'ladi — uni ayirish yoki qo'shish bilan topish kerak.</p>
<div class="box ex"><b>14-misol.</b> Do'konda kompyuterlar $20\%$ chegirma bilan sotilmoqda. Zulfiya kompyuterni chegirma bilan 6 000 000 so'mga sotib oldi. Chegirmadan oldingi narx qancha bo'lgan?
<ol class="steps">
<li>Diqqat: 6 000 000 so'm — bu $20\%$ emas! Bu chegirmadan keyin <b>qolgan</b> narx: $100\% - 20\% = 80\%$.</li>
<li>$1\%$: $6\,000\,000 : 80 = 75\,000$ so'm.</li>
<li>$100\%$: $75\,000 \cdot 100 = 7\,500\,000$ so'm.</li>
<li>Tekshiruv: 7 500 000 ning $20\%$ i $= 1\,500\,000$; $7\,500\,000 - 1\,500\,000 = 6\,000\,000$ ✓.</li>
</ol>
<p><b>Javob:</b> 7 500 000 so'm.</p></div>
<figure class="fig"><svg viewBox="0 0 520 170" role="img" aria-label="Chegirma lentasi: 80 foizi 6 million so'm, 20 foizi chegirma"><text x="260" y="24" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">eski narx: 100% = ?</text><line x1="20" y1="36" x2="500" y2="36" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="30" x2="20" y2="42" stroke="currentColor" stroke-width="1.5"/><line x1="500" y1="30" x2="500" y2="42" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="50" width="384" height="54" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><rect x="404" y="50" width="96" height="54" fill="var(--red)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/><text x="212" y="84" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">to'langan: 6 000 000 so'm</text><text x="452" y="84" text-anchor="middle" fill="currentColor" font-size="16">chegirma</text><text x="212" y="130" text-anchor="middle" fill="currentColor" font-size="17">80%</text><text x="452" y="130" text-anchor="middle" fill="currentColor" font-size="17">20%</text><text x="260" y="160" text-anchor="middle" fill="var(--red)" font-size="17" font-weight="700">1% = 75 000, 100% = 7 500 000</text></svg><figcaption>Chegirmali narx eski narxning 80% iga to'g'ri keladi.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> Ko'rgazmadagi uy hayvonlarining $\frac{3}{5}$ qismi itlar, $28\%$ i mushuklar, qolgani quyonlar. Quyonlar 36 ta. Jami nechta hayvon bor?
<ol class="steps">
<li>Hammasini bir xil "tilga" o'tkazamiz: $\frac{3}{5} = \frac{60}{100} = 60\%$.</li>
<li>Quyonlar: $100\% - 60\% - 28\% = 12\%$.</li>
<li>$12\% \to 36$; $1\% \to 36 : 12 = 3$; $100\% \to 3 \cdot 100 = 300$.</li>
</ol>
<p><b>Javob:</b> 300 ta hayvon.</p></div>
<div class="box ex"><b>16-misol.</b> Jasurbek poyabzal uchun QQS sifatida 10,5 ming so'm to'ladi. QQS poyabzalning dastlabki (QQSsiz) narxining $12\%$ iga teng. Poyabzalning QQSsiz narxi qancha?
<ol class="steps">
<li>Bu yerda butun ($100\%$) — QQSsiz narx, 10,5 ming so'm esa uning $12\%$ i.</li>
<li>$1\%$: $10{,}5 : 12 = 0{,}875$ ming so'm.</li>
<li>$100\%$: $0{,}875 \cdot 100 = 87{,}5$ ming so'm, ya'ni 87 500 so'm.</li>
<li>Qo'shimcha: QQS bilan narx $87{,}5 + 10{,}5 = 98$ ming so'm — bu dastlabki narxning $112\%$ i.</li>
</ol>
<p><b>Javob:</b> 87 500 so'm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Chegirma masalasida to'langan narxni chegirma foiziga bo'lish: "$6\,000\,000 : 20 \cdot 100 = 30\,000\,000$" — bema'ni javob (chegirma bilan 6 mln bo'lgan kompyuter 30 mln turmaydi!). To'langan narx — chegirmadan <b>keyin qolgan</b> foiz ($80\%$), unga bo'lish kerak.</div>

<h3>Uch asosiy masala turi: qaysi miqdor 100%?</h3>
<p>Foizga doir deyarli barcha masalalar uchta asosiy turdan biriga keltiriladi. Ularni farqlashning kaliti — <b>butunni (100%) topish</b>. Odatda butun — "ning" qo'shimchasi bilan kelgan so'z: "narxning 15% i", "omonatning 6% i", "o'quvchilarning 55% i".</p>
<table class="tbl">
<tr><th>Nima ma'lum?</th><th>Nima topiladi?</th><th>Amal</th><th>Misol</th></tr>
<tr><td>Butun $a$ va foiz $p$</td><td>Qism</td><td>$a \cdot \frac{p}{100}$</td><td>300 ning $15\%$ i $= 45$</td></tr>
<tr><td>Qism $b$ va butun $a$</td><td>Foiz</td><td>$\frac{b}{a} \cdot 100\%$</td><td>45 — 300 ning $15\%$ i</td></tr>
<tr><td>Qism $b$ va foiz $p$</td><td>Butun</td><td>$b : p \cdot 100$</td><td>$15\%$ i 45 bo'lgan son — 300</td></tr>
</table>
<p>E'tibor bering: jadvaldagi uchala misolda bir xil uchta son (300, 15, 45) qatnashadi, faqat har gal boshqasi noma'lum. Bu — bitta tenglikning uch xil o'qilishi: $$\text{qism} = \text{butun} \cdot \frac{\text{foiz}}{100}.$$ Qaysi biri noma'lum bo'lsa, shuni topamiz: qism noma'lum — ko'paytiramiz, butun noma'lum — bo'lamiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Masalani yechishdan oldin o'zingizga uchta savol bering: 1) Butun (100%) nima? 2) Berilgan son butunning necha foiziga mos? 3) Nima so'ralyapti — qismmi, foizmi yoki butunmi? Javobni doim shartga qo'yib tekshiring.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 1) Foizli sonni 100 ga bo'lishni unutish: 80 ning $25\%$ i — $80 \cdot 25 = 2000$ emas, $80 \cdot \frac{25}{100} = 20$. 2) Foizlarni turli butunlardan olib qo'shish: "100 ning $10\%$ i va 200 ning $10\%$ i — jami $20\%$" degan fikr noto'g'ri. 3) Javobga $\%$ belgisini noto'g'ri qo'yish: butun yoki qism — bu so'm, kg, nafar; faqat "necha foiz?" savolining javobi foizda bo'ladi.</div>
<div class="box fact"><b>Hayotda.</b> Bank omonatlari va kreditlari, soliqlar (QQS), do'kon chegirmalari, saylov natijalari, ob-havodagi "yog'ingarchilik ehtimoli 70%", oziq-ovqat yorlig'idagi "yog'liligi 3,2%", sport statistikasi ("to'pni egallash 58%") — bularning hammasi foiz tilida gapiradi. Foizni tushunish — moliyaviy savodxonlikning birinchi qadami.</div>

<h3>Murakkabroq masalalar: farq va bir necha qism</h3>
<p>Ba'zan ma'lum son bitta guruhga emas, ikki guruh orasidagi <b>farqqa</b> mos keladi. Bunday holda avval farqning foizini topamiz.</p>
<div class="box ex"><b>17-misol.</b> Qutichadagi toshchalarning $42\%$ i ko'k, $26\%$ i qizil, qolgani yashil. Ko'k toshchalar yashillardan 150 ta ko'p. Qutichada jami nechta toshcha bor?
<ol class="steps">
<li>Yashil: $100\% - 42\% - 26\% = 32\%$.</li>
<li>Ko'k va yashil farqi: $42\% - 32\% = 10\%$ — bu 150 taga mos keladi.</li>
<li>$1\% = 150 : 10 = 15$; $100\% = 15 \cdot 100 = 1500$.</li>
<li>Tekshiruv: ko'k $630$, yashil $480$, farq $150$ ✓.</li>
</ol>
<p><b>Javob:</b> 1500 ta toshcha.</p></div>
<div class="box ex"><b>18-misol.</b> Aziza xola pulining $\frac{1}{5}$ qismini Sardorga, $35\%$ ini Madinaga berdi va o'zida 22 500 so'm qoldi. Aziza xolada qancha pul bo'lgan?
<ol class="steps">
<li>$\frac{1}{5} = 20\%$. Berilgan pul: $20\% + 35\% = 55\%$.</li>
<li>Qolgani: $100\% - 55\% = 45\%$ — bu 22 500 so'm.</li>
<li>$1\% = 22\,500 : 45 = 500$; $100\% = 50\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 50 000 so'm.</p></div>

<h3>Xulosa</h3>
<ul>
<li>$1\% = \frac{1}{100} = 0{,}01$; butun $= 100\%$; $p\% = \frac{p}{100}$.</li>
<li>Kasrni foizga aylantirish: $\frac{a}{b} \cdot 100\%$. Foizni kasrga: 100 ga bo'lib qisqartirish.</li>
<li>$a$ son $b$ ning necha foizi: $\frac{a}{b} \cdot 100\%$ (birliklar bir xil bo'lsin!).</li>
<li>Sonning foizi: $a \cdot \frac{p}{100}$ (avval $1\%$, keyin $p\%$).</li>
<li>Foiziga ko'ra son: $p\%$ i $b$ bo'lsa, $1\% = b : p$, $100\% = b : p \cdot 100$.</li>
<li>Kasr qismiga ko'ra son: $b : \frac{m}{n}$.</li>
<li>Chegirma, "qolgan qism", farq masalalarida avval berilgan son <b>necha foizga</b> mos kelishini toping.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`100 ta katakli kvadratning 27 ta katagi bo'yalgan. Kvadratning qancha qismi bo'yalgan? Javobni foizda, oddiy kasrda va o'nli kasrda yozing.`,
      steps: String.raw`<ol class="steps"><li>Bitta katak — $1\%$. 27 ta katak — $27\%$.</li><li>Oddiy kasr: $\frac{27}{100}$ (qisqarmaydi, chunki 27 va 100 ning umumiy bo'luvchisi yo'q).</li><li>O'nli kasr: $0{,}27$.</li></ol>`,
      a: String.raw`$27\% = \frac{27}{100} = 0{,}27$`
    },
    {
      q: String.raw`a) $\frac{18}{25}$ ni foizda ifodalang. b) $45\%$ ni qisqarmas oddiy kasr ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>a) $25 \cdot 4 = 100$, shuning uchun $\frac{18}{25} = \frac{72}{100} = 72\%$.</li><li>b) $45\% = \frac{45}{100}$, 5 ga qisqartiramiz: $\frac{9}{20}$.</li></ol>`,
      a: String.raw`a) $72\%$; b) $\frac{9}{20}$`
    },
    {
      q: String.raw`480 ning $35\%$ ini toping.`,
      steps: String.raw`<ol class="steps"><li>$1\%$: $480 : 100 = 4{,}8$.</li><li>$35\%$: $4{,}8 \cdot 35 = 168$.</li></ol><p>Og'zaki: $10\% = 48$, $30\% = 144$, $5\% = 24$, jami $144 + 24 = 168$ ✓.</p>`,
      a: String.raw`168`
    },
    {
      q: String.raw`900 ml 1,2 l ning necha foizini tashkil qiladi?`,
      steps: String.raw`<ol class="steps"><li>Birliklarni tenglashtiramiz: $1{,}2 \text{ l} = 1200$ ml.</li><li>Kasr: $\frac{900}{1200} = \frac{3}{4}$.</li><li>Foiz: $\frac{3}{4} \cdot 100\% = 75\%$.</li></ol>`,
      a: String.raw`$75\%$`
    },
    {
      q: String.raw`Kurtkaning narxi 250 000 so'm. Unga $20\%$ chegirma qilindi. Kurtkaning yangi narxini ikki usulda toping.`,
      steps: String.raw`<ol class="steps"><li>1-usul: chegirma $250\,000 \cdot \frac{20}{100} = 50\,000$; yangi narx $250\,000 - 50\,000 = 200\,000$ so'm.</li><li>2-usul: qoladi $100\% - 20\% = 80\%$; $250\,000 \cdot \frac{80}{100} = 200\,000$ so'm.</li></ol>`,
      a: String.raw`200 000 so'm`
    },
    {
      q: String.raw`Sonning $35\%$ i 140 ga teng. Shu sonni toping.`,
      steps: String.raw`<ol class="steps"><li>$35\% \to 140$.</li><li>$1\% \to 140 : 35 = 4$.</li><li>$100\% \to 4 \cdot 100 = 400$.</li></ol><p>Tekshiruv: 400 ning $35\%$ i $= 140$ ✓.</p>`,
      a: String.raw`400`
    },
    {
      q: String.raw`Sonning $\frac{3}{4}$ qismi 45 ga teng. Sonni toping. Shu sonning $75\%$ i nechaga teng?`,
      steps: String.raw`<ol class="steps"><li>1 bo'lak ($\frac{1}{4}$): $45 : 3 = 15$.</li><li>Butun: $15 \cdot 4 = 60$.</li><li>$75\% = \frac{3}{4}$, shuning uchun 60 ning $75\%$ i ham 45 ga teng — bu bitta ulushning ikki xil yozuvi.</li></ol>`,
      a: String.raw`60; $75\%$ i — 45`
    },
    {
      q: String.raw`Rustam aka kitob sotib olib, $12\%$ QQS sifatida 6000 so'm to'ladi. Kitobning QQSsiz narxi va QQS bilan narxi qancha?`,
      steps: String.raw`<ol class="steps"><li>6000 so'm — QQSsiz narxning $12\%$ i.</li><li>$1\%$: $6000 : 12 = 500$ so'm; $100\%$: $500 \cdot 100 = 50\,000$ so'm.</li><li>QQS bilan: $50\,000 + 6000 = 56\,000$ so'm.</li></ol>`,
      a: String.raw`50 000 so'm va 56 000 so'm`
    },
    {
      q: String.raw`Saodat opa televizorni $15\%$ chegirma bilan 340 000 so'mga sotib oldi. Televizorning chegirmasiz narxini toping.`,
      steps: String.raw`<ol class="steps"><li>To'langan narx — eski narxning $100\% - 15\% = 85\%$ i.</li><li>$1\%$: $340\,000 : 85 = 4000$ so'm.</li><li>$100\%$: $4000 \cdot 100 = 400\,000$ so'm.</li></ol><p>Tekshiruv: $400\,000 \cdot 0{,}85 = 340\,000$ ✓.</p>`,
      a: String.raw`400 000 so'm`
    },
    {
      q: String.raw`Kutubxonadagi kitoblarning $\frac{2}{5}$ qismi badiiy, $35\%$ i ilmiy-ommabop, qolgan 300 tasi darsliklar. Kutubxonada jami nechta kitob bor?`,
      steps: String.raw`<ol class="steps"><li>$\frac{2}{5} = 40\%$.</li><li>Darsliklar: $100\% - 40\% - 35\% = 25\%$.</li><li>$25\% \to 300$; $1\% \to 12$; $100\% \to 1200$.</li></ol><p>Yoki: $25\% = \frac{1}{4}$, $300 \cdot 4 = 1200$.</p>`,
      a: String.raw`1200 ta kitob`
    },
    {
      q: String.raw`Bank omonat foizi yiliga $7\%$. Dilshod aka bir yilda 350 dollar foiz oldi. U bankka qancha pul qo'ygan va yil oxirida hisobida qancha pul bo'ldi?`,
      steps: String.raw`<ol class="steps"><li>350 dollar — omonatning $7\%$ i.</li><li>$1\%$: $350 : 7 = 50$; $100\%$: $50 \cdot 100 = 5000$ dollar.</li><li>Yil oxirida: $5000 + 350 = 5350$ dollar.</li></ol>`,
      a: String.raw`5000 dollar qo'ygan; 5350 dollar bo'ldi`
    }
  ],
  homework: [
    { q: String.raw`$37\%$ ni o'nli kasr ko'rinishida yozing.`, a: ["0.37"] },
    { q: String.raw`$0{,}08$ ni foizda ifodalang. Foiz belgisisiz son yozing.`, a: ["8"] },
    { q: String.raw`$35\%$ ni qisqarmas oddiy kasr ko'rinishida yozing (masalan 3/4).`, a: ["7/20"] },
    { q: String.raw`$\frac{3}{4}$ ni foizda ifodalang. Foiz belgisisiz son yozing.`, a: ["75"] },
    { q: String.raw`$\frac{7}{25}$ ni foizda ifodalang. Foiz belgisisiz son yozing.`, a: ["28"], hint: String.raw`Maxrajni 100 ga yetkazing.` },
    { q: String.raw`$\frac{3}{8}$ ni foizda ifodalang. Foiz belgisisiz son yozing (kerak bo'lsa o'nli kasr bilan).`, a: ["37.5"], hint: String.raw`Kasrni $100\%$ ga ko'paytiring.` },
    { q: String.raw`$120\%$ ni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 7/4).`, a: ["6/5"] },
    { q: String.raw`300 ning $15\%$ ini toping.`, a: ["45"] },
    { q: String.raw`80 ning $25\%$ ini toping.`, a: ["20"] },
    { q: String.raw`2400 ning $1\%$ ini toping.`, a: ["24"] },
    { q: String.raw`650 ning $40\%$ ini toping.`, a: ["260"] },
    { q: String.raw`90 ning $150\%$ ini toping.`, a: ["135"], hint: String.raw`$150\% = 1{,}5$.` },
    { q: String.raw`18 soni 72 ning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["25"] },
    { q: String.raw`45 soni 60 ning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["75"] },
    { q: String.raw`400 g 2 kg ning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["20"], hint: String.raw`Avval kilogrammni grammga o'tkazing.` },
    { q: String.raw`Sonning $25\%$ i 120 ga teng. Sonni toping.`, a: ["480"] },
    { q: String.raw`Sonning $10\%$ i 37 ga teng. Sonni toping.`, a: ["370"] },
    { q: String.raw`Sonning $4\%$ i 18 ga teng. Sonni toping.`, a: ["450"], hint: String.raw`Avval $1\%$ ini toping.` },
    { q: String.raw`Sonning $75\%$ i 81 ga teng. Sonni toping.`, a: ["108"] },
    { q: String.raw`Sonning $120\%$ i 66 ga teng. Sonni toping.`, a: ["55"] },
    { q: String.raw`Sonning $12{,}5\%$ i 9 ga teng. Sonni toping.`, a: ["72"], hint: String.raw`$12{,}5\% = \frac{1}{8}$.` },
    { q: String.raw`Sonning $\frac{3}{5}$ qismi 36 ga teng. Sonni toping.`, a: ["60"] },
    { q: String.raw`Sonning $\frac{7}{8}$ qismi 56 ga teng. Sonni toping.`, a: ["64"] },
    { q: String.raw`Sonning $0{,}3$ qismi 27 ga teng. Sonni toping.`, a: ["90"] },
    { q: String.raw`Malikada 12 ta qizil qalam bor. Bu uning barcha qalamlarining $8\%$ ini tashkil qiladi. Malikada jami nechta qalam bor?`, a: ["150"] },
    { q: String.raw`Kinoteatrda o'rindiqlarning $85\%$ i band. Band o'rindiqlar 170 ta. Kinoteatrda jami nechta o'rindiq bor?`, a: ["200"] },
    { q: String.raw`Olimjon oylik pulidan 30 000 so'm tejadi. Bu unga berilgan pulning $12\%$ i. Olimjonga jami qancha pul berilgan? Javobni so'mda, faqat son bilan yozing.`, a: ["250000"] },
    { q: String.raw`Sardor 18 km yugurib, musobaqa masofasining $45\%$ ini bosib o'tdi. Marragacha yana necha kilometr yugurishi kerak?`, a: ["22"], hint: String.raw`Avval butun masofani toping.` },
    { q: String.raw`Kitob uchun $12\%$ QQS to'landi, QQS 4800 so'm bo'ldi. Kitobning QQSsiz narxi necha so'm? Faqat son yozing.`, a: ["40000"] },
    { q: String.raw`Muzlatgich $25\%$ chegirma bilan 1 200 000 so'mga sotib olindi. Uning chegirmasiz narxi necha so'm? Faqat son yozing.`, a: ["1600000"], hint: String.raw`To'langan narx eski narxning necha foizi?` },
    { q: String.raw`Bank omonat foizi yiliga $8\%$. Mijoz bir yilda 1600 dollar foiz oldi. U bankka necha dollar qo'ygan?`, a: ["20000"] },
    { q: String.raw`Velosipedning narxi 480 000 so'm. Unga $15\%$ chegirma qilindi. Velosipedning yangi narxi necha so'm? Faqat son yozing.`, a: ["408000"] },
    { q: String.raw`Kitob 240 betli. Nodira birinchi kuni kitobning $35\%$ ini o'qidi. Kitobning yana necha beti o'qilmay qoldi?`, a: ["156"] },
    { q: String.raw`Sinfdagi qizlar 12 nafar bo'lib, ular sinf o'quvchilarining $48\%$ ini tashkil qiladi. Sinfda nechta o'g'il bola bor?`, a: ["13"] },
    { q: String.raw`Ona pulining $\frac{1}{4}$ qismini bozorga, $30\%$ ini kiyimga sarfladi va unda 27 000 so'm qoldi. Onada dastlab necha so'm bo'lgan? Faqat son yozing.`, a: ["60000"], hint: String.raw`Kasrni foizga aylantiring va qolgan foizni toping.` },
    { q: String.raw`Bog'dagi daraxtlarning $\frac{2}{5}$ qismi olma, $35\%$ i o'rik, qolgan 50 tasi gilos. Bog'da jami nechta daraxt bor?`, a: ["200"] },
    { q: String.raw`* Qutichadagi toshchalarning $45\%$ i ko'k, $30\%$ i qizil, qolgani yashil. Ko'k toshchalar yashillardan 120 ta ko'p. Qutichada jami nechta toshcha bor?`, a: ["600"], hint: String.raw`Ko'k va yashil foizlari farqi 120 ga mos keladi.` },
    { q: String.raw`* Sonning $30\%$ i shu sonning $\frac{1}{5}$ qismidan 18 ga ko'p. Sonni toping.`, a: ["180"] },
    { q: String.raw`* $A$ sonning $20\%$ i $B$ sonning $30\%$ iga teng. $A = 150$ bo'lsa, $B$ ni toping.`, a: ["100"] },
    { q: String.raw`* Yangi uzilgan 10 kg qovunning $99\%$ i suv. Bir necha kun turgach, undagi suv $98\%$ ga tushdi (quruq modda o'zgarmadi). Endi qovunning massasi necha kilogramm?`, a: ["5"], hint: String.raw`Quruq modda massasi o'zgarmaydi: avval u $1\%$ edi, endi $2\%$.` }
  ],
  test: [
    {
      q: String.raw`$7\%$ ni o'nli kasr ko'rinishida yozing.`,
      o: [String.raw`$0{,}7$`, String.raw`$0{,}07$`, String.raw`$7{,}0$`, String.raw`$0{,}007$`],
      c: 1,
      e: String.raw`$7\% = \frac{7}{100} = 0{,}07$. $0{,}7$ — bu $70\%$.`
    },
    {
      q: String.raw`200 ning $30\%$ ini toping.`,
      o: [String.raw`6`, String.raw`600`, String.raw`60`, String.raw`230`],
      c: 2,
      e: String.raw`$200 \cdot \frac{30}{100} = 60$. 600 — 100 ga bo'lish unutilgan.`
    },
    {
      q: String.raw`$\frac{3}{5}$ kasr necha foizga teng?`,
      o: [String.raw`$60\%$`, String.raw`$35\%$`, String.raw`$53\%$`, String.raw`$30\%$`],
      c: 0,
      e: String.raw`$\frac{3}{5} = \frac{60}{100} = 60\%$.`
    },
    {
      q: String.raw`15 soni 60 ning necha foizini tashkil qiladi?`,
      o: [String.raw`$15\%$`, String.raw`$4\%$`, String.raw`$45\%$`, String.raw`$25\%$`],
      c: 3,
      e: String.raw`$\frac{15}{60} = \frac{1}{4} = 25\%$. $4\%$ — kasr teskari olingan ($60 : 15 = 4$).`
    },
    {
      q: String.raw`Sonning $20\%$ i 50 ga teng. Sonni toping.`,
      o: [String.raw`10`, String.raw`250`, String.raw`70`, String.raw`1000`],
      c: 1,
      e: String.raw`$1\% = 50 : 20 = 2{,}5$, $100\% = 250$. Yoki $20\% = \frac{1}{5}$, $50 \cdot 5 = 250$. 10 — bu 50 ning $20\%$ i (teskari masala).`
    },
    {
      q: String.raw`Sonning $\frac{2}{3}$ qismi 48 ga teng. Sonni toping.`,
      o: [String.raw`32`, String.raw`96`, String.raw`144`, String.raw`72`],
      c: 3,
      e: String.raw`$48 : 2 = 24$ — bir bo'lak, $24 \cdot 3 = 72$. 32 — 48 ning $\frac{2}{3}$ qismi (ko'paytirilgan).`
    },
    {
      q: String.raw`16 kg 0,8 t ning necha foizini tashkil qiladi?`,
      o: [String.raw`$20\%$`, String.raw`$2\%$`, String.raw`$0{,}2\%$`, String.raw`$50\%$`],
      c: 1,
      e: String.raw`$0{,}8 \text{ t} = 800$ kg; $\frac{16}{800} \cdot 100\% = 2\%$. $20\%$ — birliklar noto'g'ri tenglashtirilgan.`
    },
    {
      q: String.raw`Ko'ylak $10\%$ chegirma bilan 45 000 so'mga sotildi. Chegirmasiz narxi qancha edi?`,
      o: [String.raw`49 500 so'm`, String.raw`40 500 so'm`, String.raw`50 000 so'm`, String.raw`55 000 so'm`],
      c: 2,
      e: String.raw`45 000 so'm — eski narxning $90\%$ i. $1\% = 500$, $100\% = 50\,000$. 49 500 — 45 000 ga uning $10\%$ ini qo'shish (noto'g'ri butun).`
    },
    {
      q: String.raw`Sayohatchilarning $\frac{1}{4}$ qismi kattalar, $35\%$ i o'g'il bolalar, qolgan 80 nafari qizlar. Jami nechta sayohatchi bor?`,
      o: [String.raw`200`, String.raw`320`, String.raw`160`, String.raw`240`],
      c: 0,
      e: String.raw`$\frac{1}{4} = 25\%$; qizlar $100\% - 25\% - 35\% = 40\%$. $1\% = 2$, $100\% = 200$.`
    },
    {
      q: String.raw`Sonning $60\%$ i 54 ga teng. Shu sonning $25\%$ i nechaga teng?`,
      o: [String.raw`$13{,}5$`, String.raw`$32{,}4$`, String.raw`$22{,}5$`, String.raw`$90$`],
      c: 2,
      e: String.raw`Son: $54 : 60 \cdot 100 = 90$. Uning $25\%$ i: $90 : 4 = 22{,}5$. 90 — sonning o'zi, $13{,}5$ — 54 ning $25\%$ i.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Foizlar\", \"Foizi va qismiga ko'ra sonning o'zini topish\" mavzulari (84–90-betlar).",
    "D. E. Smith. \"History of Mathematics\", Vol. II. Ginn and Company, 1925 — foiz tushunchasi va % belgisining kelib chiqishi.",
    "N. Ya. Vilenkin va boshq. \"Matematika\" darsligi — \"Foizlar\" bo'limi.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education."
  ]
};
