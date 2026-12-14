// 2-dars: EKUB — eng katta umumiy bo'luvchi
export default {
  n: 2,
  title: "EKUB — eng katta umumiy bo'luvchi",
  book: "M7, 9–14",
  goals: [
    "Bu darsdan keyin siz ikki va undan ortiq sonning umumiy bo'luvchilarini topa olasiz va EKUB nima ekanini o'z so'zlaringiz bilan tushuntira olasiz.",
    "Bu darsdan keyin siz EKUBni uch xil usulda topasiz: bo'luvchilar ro'yxati, tub ko'paytuvchilarga ajratish va Evklid algoritmi orqali.",
    "Bu darsdan keyin siz o'zaro tub sonlarni ajrata olasiz va EKUB xossalaridan hisoblashni qisqartirishda foydalanasiz.",
    "Bu darsdan keyin siz kasrlarni EKUB yordamida bir qadamda qisqarmas ko'rinishga keltirasiz.",
    "Bu darsdan keyin siz sovg'a to'plamlari, plitka terish, guruhlarga bo'lish kabi hayotiy masalalarni EKUB yordamida yechasiz."
  ],

  theory: String.raw`
<h3>Eslaylik: bo'luvchi, tub son va tub ko'paytuvchilar</h3>
<p>O'tgan darsda biz sonlarning "ichki tuzilishi" bilan tanishdik. Bugungi mavzu to'liq o'sha bilimlarga tayanadi, shuning uchun asosiy tushunchalarni qisqacha takrorlab olamiz.</p>
<ul>
<li><b>Bo'luvchi.</b> Agar $a$ son $b$ ga qoldiqsiz bo'linsa, $b$ soni $a$ ning bo'luvchisi deyiladi. Masalan, $3$ soni $18$ ning bo'luvchisi, chunki $18 : 3 = 6$ va qoldiq $0$.</li>
<li><b>Tub son</b> — faqat ikkita bo'luvchisi (1 va o'zi) bor natural son: $2, 3, 5, 7, 11, 13, 17, 19, 23, \ldots$</li>
<li><b>Murakkab son</b> — ikkitadan ko'p bo'luvchisi bor son: $4, 6, 8, 9, 10, 12, \ldots$ ($1$ na tub, na murakkab).</li>
<li><b>Tub ko'paytuvchilarga ajratish</b> — sonni faqat tub sonlar ko'paytmasi shaklida yozish: $360 = 2^3 \cdot 3^2 \cdot 5$. Bu yoyilma (ko'paytuvchilarning tartibini hisobga olmaganda) har bir son uchun yagona.</li>
<li><b>Bo'linish belgilari:</b> 2 ga — oxirgi raqam juft; 3 ga — raqamlar yig'indisi 3 ga bo'linadi; 5 ga — oxirgi raqam 0 yoki 5; 9 ga — raqamlar yig'indisi 9 ga bo'linadi; 10 ga — oxirgi raqam 0.</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Har qanday natural sonning eng kichik bo'luvchisi $1$, eng katta bo'luvchisi esa sonning o'zi. Demak, sonning bo'luvchilari hech qachon sonning o'zidan katta bo'lmaydi.</div>

<h3>Umumiy bo'luvchi — ikkala sonni ham qoldiqsiz bo'ladigan son</h3>
<p>Tasavvur qiling: sizda 18 ta olma va 24 ta nok bor. Ularni bir nechta do'stingizga shunday bo'lib bermoqchisizki, har bir do'st bir xil sondagi olma va bir xil sondagi nok olsin, hech narsa ortib qolmasin. Nechta do'stga bo'la olasiz? Do'stlar soni 18 ni ham, 24 ni ham qoldiqsiz bo'lishi kerak. Mana shunday sonlar <b>umumiy bo'luvchilar</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> Berilgan sonlarning har birini qoldiqsiz bo'ladigan natural son shu sonlarning <b>umumiy bo'luvchisi</b> deyiladi.</div>
<p>18 va 24 ning bo'luvchilarini yozib chiqamiz va solishtiramiz:</p>
<table class="tbl">
<tr><th>Son</th><th>Barcha bo'luvchilari</th></tr>
<tr><td>18</td><td><b>1</b>, <b>2</b>, <b>3</b>, <b>6</b>, 9, 18</td></tr>
<tr><td>24</td><td><b>1</b>, <b>2</b>, <b>3</b>, 4, <b>6</b>, 8, 12, 24</td></tr>
<tr><td>Umumiy bo'luvchilar</td><td>1, 2, 3, 6</td></tr>
</table>
<p>Demak, 18 ta olma va 24 ta nokni 1, 2, 3 yoki 6 ta do'stga teng bo'lish mumkin. Masalan, 6 ta do'stga bo'lsak, har biri $18:6=3$ ta olma va $24:6=4$ ta nok oladi. Lekin 4 ta do'stga bo'la olmaymiz: nok bo'linadi, olma esa yo'q ($18:4$ qoldiqli).</p>
<div class="box tip"><b>Eslab qoling.</b> $1$ soni istalgan sonlarning umumiy bo'luvchisi. Shuning uchun har qanday natural sonlar to'plamining kamida bitta umumiy bo'luvchisi bor.</div>
<p>Yana bir muhim kuzatish: umumiy bo'luvchilar ro'yxati har doim <b>chekli</b>, chunki umumiy bo'luvchi berilgan sonlarning eng kichigidan katta bo'la olmaydi. Demak, ular orasida albatta <b>eng kattasi</b> bor.</p>

<h3>EKUB — umumiy bo'luvchilarning eng kattasi</h3>
<div class="box def"><b>Ta'rif.</b> Ikki yoki undan ortiq natural sonning har biri qoldiqsiz bo'linadigan eng katta natural son shu sonlarning <b>eng katta umumiy bo'luvchisi</b> (qisqacha <b>EKUB</b>) deyiladi. U $\text{EKUB}(a;\,b)$ ko'rinishida yoziladi.</div>
<p>Yuqoridagi misolda umumiy bo'luvchilar 1, 2, 3, 6 edi, ularning eng kattasi 6. Demak, $\text{EKUB}(18;\,24) = 6$. Boshqa kitoblarda EKUB "eng katta umumiy ko'paytuvchi" deb ham ataladi, xalqaro adabiyotda esa GCD (greatest common divisor) yoki $\gcd(a, b)$ deb yoziladi.</p>
<p><b>1-usul: bo'luvchilar ro'yxati.</b> Bu eng tushunarli usul: har bir sonning barcha bo'luvchilarini yozamiz, umumiylarini belgilaymiz va eng kattasini tanlaymiz. Kichik sonlar uchun juda qulay.</p>
<div class="box ex"><b>1-misol.</b> $\text{EKUB}(36;\,48)$ ni bo'luvchilar ro'yxati orqali toping.
<ol class="steps">
<li>36 ning bo'luvchilari: 1, 2, 3, 4, 6, 9, 12, 18, 36.</li>
<li>48 ning bo'luvchilari: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.</li>
<li>Ikkala ro'yxatda ham bor sonlar: 1, 2, 3, 4, 6, 12.</li>
<li>Ularning eng kattasi — 12.</li>
</ol>
<p><b>Javob:</b> $\text{EKUB}(36;\,48) = 12$.</p></div>
<div class="box ex"><b>2-misol.</b> $\text{EKUB}(15;\,45)$ ni toping.
<ol class="steps">
<li>15 ning bo'luvchilari: 1, 3, 5, 15.</li>
<li>45 ning bo'luvchilari: 1, 3, 5, 9, 15, 45.</li>
<li>Umumiylari: 1, 3, 5, 15. Eng kattasi — 15, ya'ni kichik sonning o'zi.</li>
<li>Bu tasodif emas: $45 = 15 \cdot 3$, ya'ni 45 son 15 ga bo'linadi. Bunday holda EKUB kichik songa teng bo'ladi.</li>
</ol>
<p><b>Javob:</b> $\text{EKUB}(15;\,45) = 15$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Bo'luvchilarni juft-juft qilib izlash qulay: $36 = 1\cdot36 = 2\cdot18 = 3\cdot12 = 4\cdot9 = 6\cdot6$. Shunda hech bir bo'luvchi tushib qolmaydi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> EKUB hech qachon berilgan sonlarning eng kichigidan katta bo'lmaydi. Agar $\text{EKUB}(12;\,18)$ uchun 36 chiqqan bo'lsa — bu xato: siz EKUB o'rniga umumiy <i>karrali</i>ni topgansiz (u keyingi darsning mavzusi). To'g'ri javob: 6.</div>

<h3>Tub ko'paytuvchilar orqali: umumiy tub ko'paytuvchilarni eng kichik darajada olamiz</h3>
<p>Sonlar kattalashgan sari bo'luvchilar ro'yxati juda uzun bo'lib ketadi (masalan, 720 ning 30 ta bo'luvchisi bor!). Bu holda tub ko'paytuvchilarga ajratish ancha tez ishlaydi.</p>
<div class="box rule"><b>Qoida.</b> Bir nechta sonning EKUBini topish uchun:
<ol>
<li>har bir sonni tub ko'paytuvchilarga ajrating;</li>
<li>barcha sonlarda <b>uchraydigan</b> (umumiy) tub ko'paytuvchilarni tanlang;</li>
<li>har bir umumiy tub ko'paytuvchini u qatnashgan <b>eng kichik daraja</b> bilan oling;</li>
<li>ularni ko'paytiring — natija EKUB bo'ladi.</li>
</ol></div>
<p>Nega eng kichik daraja? Chunki EKUB ikkala sonning ham ichiga "sig'ishi" kerak. Agar 252 da ikkiliklar soni ikkita ($2^2$), 360 da esa uchta ($2^3$) bo'lsa, ikkalasini ham bo'ladigan son ko'pi bilan ikkita ikkilikka ega bo'la oladi.</p>
<figure class="fig"><svg viewBox="0 0 540 300" role="img" aria-label="252 va 360 ning tub ko'paytuvchilari Venn diagrammasida: chapda 7, o'rtada 2, 2, 3, 3, o'ngda 2 va 5">
<circle cx="200" cy="155" r="120" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<circle cx="340" cy="155" r="120" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="130" y="28" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">252</text>
<text x="410" y="28" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">360</text>
<text x="135" y="162" fill="currentColor" font-size="22" text-anchor="middle">7</text>
<text x="270" y="130" fill="var(--red)" font-size="22" text-anchor="middle" font-weight="bold">2 · 2</text>
<text x="270" y="170" fill="var(--red)" font-size="22" text-anchor="middle" font-weight="bold">3 · 3</text>
<text x="270" y="205" fill="currentColor" font-size="14" text-anchor="middle">EKUB = 36</text>
<text x="405" y="145" fill="currentColor" font-size="22" text-anchor="middle">2</text>
<text x="405" y="180" fill="currentColor" font-size="22" text-anchor="middle">5</text>
<text x="270" y="295" fill="currentColor" font-size="14" text-anchor="middle">Kesishmadagi ko'paytuvchilar ikkala sonda ham bor</text>
</svg><figcaption>$252 = 2^2 \cdot 3^2 \cdot 7$ va $360 = 2^3 \cdot 3^2 \cdot 5$. Ikkala doiraning umumiy qismida $2 \cdot 2 \cdot 3 \cdot 3 = 36$ — bu EKUB.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> $\text{EKUB}(252;\,360)$ ni toping.
<ol class="steps">
<li>Ajratamiz: $252 = 2^2 \cdot 3^2 \cdot 7$, $360 = 2^3 \cdot 3^2 \cdot 5$.</li>
<li>Umumiy tub ko'paytuvchilar: 2 va 3 (7 faqat 252 da, 5 faqat 360 da — ular olinmaydi).</li>
<li>Eng kichik darajalar: 2 uchun $\min(2;3)=2$, ya'ni $2^2$; 3 uchun $3^2$.</li>
<li>$\text{EKUB} = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$.</li>
</ol>
<p><b>Javob:</b> 36.</p></div>
<div class="box ex"><b>4-misol.</b> $\text{EKUB}(225;\,750)$ ni toping.
<ol class="steps">
<li>$225 = 3^2 \cdot 5^2$, $750 = 2 \cdot 3 \cdot 5^3$.</li>
<li>Umumiy tub ko'paytuvchilar: 3 va 5.</li>
<li>3 uchun eng kichik daraja: $3^1$ (225 da $3^2$, 750 da $3^1$). 5 uchun: $5^2$ (225 da $5^2$, 750 da $5^3$).</li>
<li>$\text{EKUB} = 3 \cdot 5^2 = 75$.</li>
</ol>
<p><b>Javob:</b> 75. Tekshiramiz: $225 : 75 = 3$, $750 : 75 = 10$, va 3 bilan 10 ning 1 dan boshqa umumiy bo'luvchisi yo'q — demak, kattaroq umumiy bo'luvchi yo'q.</p></div>
<p><b>Qisqa bo'lish (zinapoya) usuli.</b> Ikkala sonni bir vaqtda ularning umumiy tub bo'luvchilariga ketma-ket bo'lib boramiz, toki umumiy tub bo'luvchi qolmaguncha. Chap ustundagi bo'luvchilar ko'paytmasi EKUB bo'ladi.</p>
<table class="tbl">
<tr><th>Umumiy tub bo'luvchi</th><th>225</th><th>750</th></tr>
<tr><td>3</td><td>75</td><td>250</td></tr>
<tr><td>5</td><td>15</td><td>50</td></tr>
<tr><td>5</td><td>3</td><td>10</td></tr>
<tr><td>— (to'xtaymiz)</td><td>3</td><td>10</td></tr>
</table>
<p>$\text{EKUB}(225;\,750) = 3 \cdot 5 \cdot 5 = 75$ — natija bir xil chiqdi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat bitta sonda uchraydigan tub ko'paytuvchini EKUBga qo'shib yuborish. $252 = 2^2\cdot3^2\cdot7$ va $360 = 2^3\cdot3^2\cdot5$ uchun "$2^3 \cdot 3^2 \cdot 5 \cdot 7$" deb yozish — bu EKUB emas. Yana bir xato — eng <i>katta</i> darajani olish: $2^3 \cdot 3^2 = 72$ — 252 ni 72 ga bo'lib bo'lmaydi.</div>

<h3>Uch va undan ortiq sonning EKUBi</h3>
<p>Qoida o'zgarmaydi: tub ko'paytuvchi <b>barcha</b> sonlarda uchrashi kerak, va uni eng kichik daraja bilan olamiz.</p>
<div class="box ex"><b>5-misol.</b> $\text{EKUB}(84;\,126;\,245)$ ni toping.
<ol class="steps">
<li>$84 = 2^2 \cdot 3 \cdot 7$, $126 = 2 \cdot 3^2 \cdot 7$, $245 = 5 \cdot 7^2$.</li>
<li>2 soni 245 da yo'q, 3 soni ham 245 da yo'q — ular tushib qoladi.</li>
<li>Uchala sonda ham faqat 7 bor; eng kichik darajasi $7^1$.</li>
</ol>
<p><b>Javob:</b> $\text{EKUB}(84;\,126;\,245) = 7$.</p></div>
<p>Qiziq: $\text{EKUB}(84;\,126) = 42$, lekin uchinchi son qo'shilgach EKUB 7 gacha kamaydi. Son qo'shilgan sari EKUB kamayishi yoki o'zgarmay qolishi mumkin, lekin hech qachon oshmaydi.</p>
<div class="box rule"><b>Qoida.</b> Uch sonning EKUBini bosqichma-bosqich topish mumkin: $\text{EKUB}(a;\,b;\,c) = \text{EKUB}(\text{EKUB}(a;\,b);\;c)$.</div>
<div class="box ex"><b>6-misol.</b> $\text{EKUB}(60;\,75;\,100)$ ni bosqichma-bosqich toping.
<ol class="steps">
<li>$\text{EKUB}(60;\,75)$: $60 = 2^2\cdot3\cdot5$, $75 = 3\cdot5^2$, demak $3\cdot5 = 15$.</li>
<li>$\text{EKUB}(15;\,100)$: $15 = 3\cdot5$, $100 = 2^2\cdot5^2$, demak $5$.</li>
</ol>
<p><b>Javob:</b> 5.</p></div>

<h3>O'zaro tub sonlar — EKUBi 1 ga teng sonlar</h3>
<div class="box def"><b>Ta'rif.</b> Agar ikki sonning EKUBi 1 ga teng bo'lsa (ya'ni ularning 1 dan boshqa umumiy bo'luvchisi bo'lmasa), bu sonlar <b>o'zaro tub sonlar</b> deyiladi.</div>
<p>Masalan, 15 va 16: $15 = 3 \cdot 5$, $16 = 2^4$ — umumiy tub ko'paytuvchi yo'q, demak $\text{EKUB}(15;\,16) = 1$ va ular o'zaro tub. Diqqat: 15 ham, 16 ham tub son emas! "O'zaro tub" — bu juftlikning xossasi, har bir sonning alohida xossasi emas.</p>
<ul>
<li><b>Ikkita turli tub son</b> har doim o'zaro tub: $\text{EKUB}(7;\,13)=1$.</li>
<li><b>Qo'shni (ketma-ket) natural sonlar</b> har doim o'zaro tub: $\text{EKUB}(n;\,n+1)=1$. Sababi: ikkalasini bo'ladigan son ularning ayirmasi $1$ ni ham bo'lishi kerak.</li>
<li><b>1 soni</b> istalgan son bilan o'zaro tub.</li>
<li><b>Ketma-ket toq sonlar</b> ham o'zaro tub: $\text{EKUB}(35;\,37)=1$ (ayirmasi 2, lekin ular toq, 2 ga bo'linmaydi).</li>
<li>Ikki murakkab son ham o'zaro tub bo'lishi mumkin: $\text{EKUB}(8;\,9)=1$, $\text{EKUB}(25;\,36)=1$.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Uch son o'zaro tub" degan gap ikki xil ma'noda tushunilishi mumkin. 6, 10 va 15 sonlari uchun $\text{EKUB}(6;\,10;\,15) = 1$, lekin har bir juftining EKUBi 1 dan katta: $\text{EKUB}(6;\,10)=2$, $\text{EKUB}(6;\,15)=3$, $\text{EKUB}(10;\,15)=5$. Agar har bir jufti o'zaro tub bo'lsa, sonlar <b>juft-jufti bilan o'zaro tub</b> deyiladi (masalan, 4, 9, 25).</div>
<div class="box ex"><b>7-misol.</b> 51 va 85 o'zaro tubmi?
<ol class="steps">
<li>Kichik tub sonlarni sinaymiz: 2 ga ikkalasi ham bo'linmaydi (toq); 85 son 5 ga bo'linadi, 51 esa yo'q; 51 son 3 ga bo'linadi ($5+1=6$), 85 esa yo'q ($8+5=13$). Demak, kattaroq tub sonlarni tekshirish kerak.</li>
<li>Ajratamiz: $51 = 3 \cdot 17$, $85 = 5 \cdot 17$.</li>
<li>Umumiy ko'paytuvchi: 17. $\text{EKUB}(51;\,85) = 17 \ne 1$.</li>
</ol>
<p><b>Javob:</b> yo'q, o'zaro tub emas.</p></div>
<div class="box ex"><b>8-misol.</b> 27 va 64 o'zaro tubmi?
<ol class="steps">
<li>$27 = 3^3$, $64 = 2^6$.</li>
<li>Umumiy tub ko'paytuvchi yo'q, demak $\text{EKUB} = 1$.</li>
</ol>
<p><b>Javob:</b> ha, o'zaro tub.</p></div>

<h3>Evklid algoritmi — ajratmasdan EKUB topishning qadimiy usuli</h3>
<div class="box fact"><b>Tarixdan.</b> Taxminan miloddan avvalgi 300-yillarda yunon matematigi Evklid "Negizlar" (yunoncha "Stoixeia") nomli 13 kitobdan iborat asar yozgan. Uning VII kitobida ikki sonning eng katta umumiy o'lchovini topish usuli bayon qilingan. Bu usul bugun <b>Evklid algoritmi</b> deb ataladi va dunyodagi eng qadimgi, hozirgacha ishlatiladigan algoritmlardan biri hisoblanadi. Aytgancha, "algoritm" so'zining o'zi buyuk vatandoshimiz Muhammad ibn Muso al-Xorazmiy (IX asr) nomining lotincha talaffuzidan kelib chiqqan.</div>
<p>Asosiy g'oya juda sodda: agar $d$ son $a$ ni ham, $b$ ni ham bo'lsa, u ularning ayirmasini ham bo'ladi. Shuning uchun:</p>
<div class="box rule"><b>Qoida.</b> $a > b$ bo'lsa, $\text{EKUB}(a;\,b) = \text{EKUB}(a - b;\,b)$. Shuningdek, $a$ ni $b$ ga qoldiqli bo'lganda $r$ qoldiq qolsa, $\text{EKUB}(a;\,b) = \text{EKUB}(b;\,r)$.</div>
<p><b>Ayirish ko'rinishi.</b> Kattasidan kichigini ayiramiz va juftlikni yangilaymiz. Sonlar teng bo'lib qolganda — shu son EKUB.</p>
<div class="box ex"><b>9-misol.</b> $\text{EKUB}(48;\,18)$ ni ayirish orqali toping.
<ol class="steps">
<li>$(48;\,18) \to 48 - 18 = 30$, juftlik $(30;\,18)$.</li>
<li>$30 - 18 = 12$, juftlik $(18;\,12)$.</li>
<li>$18 - 12 = 6$, juftlik $(12;\,6)$.</li>
<li>$12 - 6 = 6$, juftlik $(6;\,6)$ — sonlar tenglashdi.</li>
</ol>
<p><b>Javob:</b> $\text{EKUB}(48;\,18) = 6$.</p></div>
<p>Buni geometrik tasavvur qilish mumkin: $48 \times 18$ o'lchamli to'g'ri to'rtburchakdan iloji boricha katta kvadratlarni kesib olamiz. Oxirida qolgan eng kichik kvadratning tomoni — EKUB. Shu kvadrat bilan butun to'rtburchakni qoplash mumkin!</p>
<figure class="fig"><svg viewBox="0 0 440 215" role="img" aria-label="48 ga 18 o'lchamli to'g'ri to'rtburchak ikkita 18 lik, bitta 12 lik va ikkita 6 lik kvadratga bo'lingan">
<rect x="30" y="30" width="144" height="144" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="174" y="30" width="144" height="144" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="318" y="30" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="318" y="126" width="48" height="48" fill="none" stroke="var(--red)" stroke-width="3"/>
<rect x="366" y="126" width="48" height="48" fill="none" stroke="var(--red)" stroke-width="3"/>
<text x="222" y="22" fill="currentColor" font-size="16" text-anchor="middle">48</text>
<text x="16" y="108" fill="currentColor" font-size="16" text-anchor="middle">18</text>
<text x="102" y="108" fill="currentColor" font-size="18" text-anchor="middle">18 × 18</text>
<text x="246" y="108" fill="currentColor" font-size="18" text-anchor="middle">18 × 18</text>
<text x="366" y="84" fill="currentColor" font-size="16" text-anchor="middle">12 × 12</text>
<text x="342" y="156" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="bold">6</text>
<text x="390" y="156" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="bold">6</text>
<text x="222" y="204" fill="currentColor" font-size="14" text-anchor="middle">48 = 2·18 + 12;   18 = 1·12 + 6;   12 = 2·6</text>
</svg><figcaption>Evklid algoritmining "kvadratlar" tasviri: eng kichik kvadratning tomoni $6 = \text{EKUB}(48;\,18)$.</figcaption></figure>
<p><b>Qoldiqli bo'lish ko'rinishi.</b> Bir xil sonni ko'p marta ayirish o'rniga birdaniga qoldiqli bo'lamiz. Qoldiq 0 bo'lgan qadamdagi bo'luvchi — EKUB.</p>
<div class="box ex"><b>10-misol.</b> $\text{EKUB}(1071;\,462)$ ni toping.
<ol class="steps">
<li>$1071 = 2 \cdot 462 + 147$ (qoldiq 147), endi $(462;\,147)$.</li>
<li>$462 = 3 \cdot 147 + 21$ (qoldiq 21), endi $(147;\,21)$.</li>
<li>$147 = 7 \cdot 21 + 0$ (qoldiq 0) — to'xtaymiz.</li>
</ol>
<p><b>Javob:</b> $\text{EKUB}(1071;\,462) = 21$. Atigi uchta qadam! Ajratish usulida esa $1071 = 3^2\cdot7\cdot17$ ni topishning o'zi ancha vaqt oladi.</p></div>
<div class="box ex"><b>11-misol.</b> $\text{EKUB}(391;\,299)$ ni toping.
<ol class="steps">
<li>$391 = 1 \cdot 299 + 92$.</li>
<li>$299 = 3 \cdot 92 + 23$.</li>
<li>$92 = 4 \cdot 23 + 0$.</li>
</ol>
<p><b>Javob:</b> 23. (Haqiqatan, $391 = 17 \cdot 23$, $299 = 13 \cdot 23$.)</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Evklid algoritmi juda tez ishlaydi: hatto yuzlab xonali sonlar uchun ham kompyuter uni bir zumda bajaradi. Shuning uchun u internetdagi xavfsiz aloqa (shifrlash, masalan RSA tizimi) dasturlarining ichida doimo ishlatiladi. Fransuz matematigi Gabriel Lame 1844-yilda algoritmdagi qadamlar soni kichik sonning o'nli raqamlari sonidan besh baravardan ko'p bo'lmasligini isbotlagan.</div>

<h3>EKUB xossalari — hisoblashni qisqartiruvchi qoidalar</h3>
<table class="tbl">
<tr><th>Xossa</th><th>Misol</th></tr>
<tr><td>$\text{EKUB}(a;\,a) = a$</td><td>$\text{EKUB}(17;\,17) = 17$</td></tr>
<tr><td>$\text{EKUB}(a;\,1) = 1$</td><td>$\text{EKUB}(250;\,1) = 1$</td></tr>
<tr><td>Agar $a$ son $b$ ga bo'linsa, $\text{EKUB}(a;\,b) = b$</td><td>$\text{EKUB}(96;\,24) = 24$</td></tr>
<tr><td>$\text{EKUB}(a;\,b) \le$ kichik son</td><td>$\text{EKUB}(40;\,100) = 20 \le 40$</td></tr>
<tr><td>Tartib ahamiyatsiz: $\text{EKUB}(a;\,b) = \text{EKUB}(b;\,a)$</td><td>$\text{EKUB}(12;\,8) = \text{EKUB}(8;\,12) = 4$</td></tr>
<tr><td>$\text{EKUB}(k a;\,k b) = k \cdot \text{EKUB}(a;\,b)$</td><td>$\text{EKUB}(150;\,250) = 10\cdot\text{EKUB}(15;\,25) = 50$</td></tr>
<tr><td>Har qanday umumiy bo'luvchi EKUBning bo'luvchisi</td><td>18 va 24 ning umumiy bo'luvchilari 1, 2, 3, 6 — bular 6 ning bo'luvchilari</td></tr>
<tr><td>Sonlarni EKUBga bo'lsak, o'zaro tub sonlar hosil bo'ladi</td><td>$252:36 = 7$, $360:36 = 10$; $\text{EKUB}(7;\,10)=1$</td></tr>
<tr><td>$\text{EKUB}(a;\,b) = \text{EKUB}(a-b;\,b)$</td><td>$\text{EKUB}(1001;\,1000) = \text{EKUB}(1;\,1000) = 1$</td></tr>
</table>
<p>Oltinchi xossa amaliyotda juda qulay. Masalan, $\text{EKUB}(700;\,1200)$: ikkala sondan 100 ni chiqaramiz, $\text{EKUB}(7;\,12) = 1$, demak javob $100$. Yettinchi xossa esa umumiy bo'luvchilarning hammasini topishga yordam beradi: avval EKUB topiladi, keyin uning bo'luvchilari yoziladi. Masalan, 24 va 36 ning umumiy bo'luvchilari — 12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12 (jami 6 ta).</p>
<div class="box ex"><b>12-misol.</b> Ikki sonning ko'paytmasi 8820 ga, EKUBi 42 ga teng. Sonlarni toping.
<ol class="steps">
<li>Ikkala son 42 ga bo'linadi: $a = 42x$, $b = 42y$, bunda $x$ va $y$ o'zaro tub (8-xossa).</li>
<li>$a \cdot b = 42 \cdot 42 \cdot x y = 1764\, x y = 8820$, demak $x y = 5$.</li>
<li>O'zaro tub juftlik: $x = 1$, $y = 5$.</li>
<li>Sonlar: $42$ va $210$. Tekshiruv: $42 \cdot 210 = 8820$, $\text{EKUB}(42;\,210) = 42$.</li>
</ol>
<p><b>Javob:</b> 42 va 210.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Keyingi darsda EKUK (eng kichik umumiy karrali) bilan tanishamiz. Ular orasida chiroyli bog'lanish bor: $\text{EKUB}(a;\,b) \cdot \text{EKUK}(a;\,b) = a \cdot b$.</div>

<h3>Kasrni bir qadamda qisqartirish uchun surat va maxrajni EKUBga bo'lamiz</h3>
<p>Kasrni qisqartirish — surat va maxrajni bir xil songa bo'lish. Agar bu son EKUB bo'lsa, kasr <b>darhol qisqarmas</b> holga keladi, chunki EKUBga bo'lingan sonlar o'zaro tub.</p>
<div class="box rule"><b>Qoida.</b> $\dfrac{a}{b}$ kasrni qisqarmas ko'rinishga keltirish uchun surat va maxrajni $\text{EKUB}(a;\,b)$ ga bo'ling. Agar $\text{EKUB}(a;\,b) = 1$ bo'lsa, kasr allaqachon qisqarmas.</div>
<div class="box ex"><b>13-misol.</b> $\dfrac{18}{24}$ ni qisqartiring.
<ol class="steps">
<li>$\text{EKUB}(18;\,24) = 6$.</li>
<li>$\dfrac{18}{24} = \dfrac{18:6}{24:6} = \dfrac{3}{4}$.</li>
</ol>
<p><b>Javob:</b> $\dfrac{3}{4}$.</p></div>
<div class="box ex"><b>14-misol.</b> $\dfrac{225}{750}$ ni qisqartiring.
<ol class="steps">
<li>4-misoldan $\text{EKUB}(225;\,750) = 75$.</li>
<li>$\dfrac{225:75}{750:75} = \dfrac{3}{10}$. 3 va 10 o'zaro tub — kasr qisqarmas.</li>
</ol>
<p><b>Javob:</b> $\dfrac{3}{10}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> EKUB emas, ixtiyoriy umumiy bo'luvchiga bo'lib, to'xtab qolish: $\dfrac{84}{126} = \dfrac{42}{63}$ (2 ga bo'lindi) — bu hali qisqarmas emas! $\text{EKUB}(84;\,126)=42$, shuning uchun to'g'ri javob $\dfrac{2}{3}$. Kasrni qisqartirgandan keyin har doim tekshiring: surat va maxraj o'zaro tubmi?</div>

<h3>Hayotda EKUB: teng bo'lish, eng katta o'lcham, eng ko'p guruh</h3>
<p>EKUB kerak bo'ladigan masalalarni so'zlaridan tanish mumkin: "<b>eng ko'p</b> nechta to'plam (savat, guruh, oila)", "<b>eng katta</b> bo'lak (plitka, kvadrat, kub) o'lchami", "hech narsa <b>ortib qolmasin</b>", "<b>teng</b> taqsimlansin". Bunday masalalarda bo'linuvchi miqdorlar beriladi va ularni bir xil qismlarga bo'lish talab qilinadi.</p>
<div class="box ex"><b>15-misol (sovg'a to'plamlari).</b> Kamola 252 ta olma va 360 ta anorni bir xil savatlarga, hech narsa ortib qolmaydigan qilib joylamoqchi. Savatlar ko'pi bilan nechta bo'ladi? Har bir savatda nechtadan meva bo'ladi?
<ol class="steps">
<li>Savatlar soni 252 ni ham, 360 ni ham bo'lishi kerak — bu umumiy bo'luvchi.</li>
<li>Eng ko'p savat — $\text{EKUB}(252;\,360) = 36$ (3-misol).</li>
<li>Har bir savatda: $252 : 36 = 7$ ta olma va $360 : 36 = 10$ ta anor.</li>
</ol>
<p><b>Javob:</b> 36 ta savat; har birida 7 ta olma va 10 ta anor.</p></div>
<div class="box ex"><b>16-misol (eng katta kvadrat plitka).</b> O'lchamlari $20\text{ m} \times 15\text{ m}$ bo'lgan yer maydoni bir xil kvadrat maydonchalarga bo'lindi. Kvadrat tomonining eng katta qiymatini va kvadratlar sonini toping.
<ol class="steps">
<li>Kvadrat tomoni 20 ni ham, 15 ni ham qoldiqsiz bo'lishi kerak, aks holda chetda bo'sh joy qoladi.</li>
<li>$20 = 2^2\cdot5$, $15 = 3\cdot5$, demak $\text{EKUB}(20;\,15) = 5$ m.</li>
<li>Bo'yiga $20:5 = 4$ ta, eniga $15:5 = 3$ ta kvadrat sig'adi.</li>
<li>Jami: $4 \cdot 3 = 12$ ta. Tekshiruv yuzlar orqali: $(20\cdot15):(5\cdot5) = 300:25 = 12$.</li>
</ol>
<p><b>Javob:</b> 5 m; 12 ta kvadrat.</p></div>
<figure class="fig"><svg viewBox="0 0 400 300" role="img" aria-label="20 ga 15 metrli maydon 4 ga 3 panjara shaklida 12 ta 5 metrli kvadratga bo'lingan">
<rect x="40" y="30" width="320" height="240" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="120" y1="30" x2="120" y2="270" stroke="currentColor" stroke-width="1.5"/>
<line x1="200" y1="30" x2="200" y2="270" stroke="currentColor" stroke-width="1.5"/>
<line x1="280" y1="30" x2="280" y2="270" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="110" x2="360" y2="110" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="190" x2="360" y2="190" stroke="currentColor" stroke-width="1.5"/>
<text x="200" y="22" fill="currentColor" font-size="16" text-anchor="middle">20 m</text>
<text x="20" y="155" fill="currentColor" font-size="14" text-anchor="middle">15 m</text>
<text x="80" y="75" fill="currentColor" font-size="20" text-anchor="middle">1</text>
<text x="160" y="75" fill="currentColor" font-size="20" text-anchor="middle">2</text>
<text x="240" y="75" fill="currentColor" font-size="20" text-anchor="middle">3</text>
<text x="320" y="75" fill="currentColor" font-size="20" text-anchor="middle">4</text>
<text x="80" y="155" fill="currentColor" font-size="20" text-anchor="middle">5</text>
<text x="160" y="155" fill="currentColor" font-size="20" text-anchor="middle">6</text>
<text x="240" y="155" fill="currentColor" font-size="20" text-anchor="middle">7</text>
<text x="320" y="155" fill="currentColor" font-size="20" text-anchor="middle">8</text>
<text x="80" y="235" fill="currentColor" font-size="20" text-anchor="middle">9</text>
<text x="160" y="235" fill="currentColor" font-size="20" text-anchor="middle">10</text>
<text x="240" y="235" fill="currentColor" font-size="20" text-anchor="middle">11</text>
<text x="320" y="235" fill="var(--red)" font-size="20" text-anchor="middle">12</text>
<text x="200" y="292" fill="currentColor" font-size="14" text-anchor="middle">4 ta ustun × 3 ta qator = 12 ta kvadrat</text>
</svg><figcaption>Tomoni $\text{EKUB}(20;\,15) = 5$ m bo'lgan kvadratlar maydonni bo'sh joysiz qoplaydi.</figcaption></figure>
<div class="box ex"><b>17-misol (guruhlarga bo'lish).</b> Konsertga raqqoslar guruhidan 48, musiqachilardan 84, xordan 144 kishi keldi. Hammani bir xil tarkibli jamoalarga bo'lmoqchi: har bir jamoada raqqoslar, musiqachilar va xonandalar soni teng bo'lsin. Jamoalar ko'pi bilan nechta bo'ladi va har bir jamoaga har guruhdan nechtadan kishi tushadi?
<ol class="steps">
<li>$48 = 2^4\cdot3$, $84 = 2^2\cdot3\cdot7$, $144 = 2^4\cdot3^2$.</li>
<li>$\text{EKUB} = 2^2 \cdot 3 = 12$ — jamoalarning eng katta soni.</li>
<li>Har bir jamoada: $48:12 = 4$ raqqos, $84:12 = 7$ musiqachi, $144:12 = 12$ xonanda.</li>
</ol>
<p><b>Javob:</b> 12 ta jamoa; har birida 4 raqqos, 7 musiqachi, 12 xonanda.</p></div>
<div class="box tip"><b>Eslab qoling.</b> EKUB masalasida ikkita savol ko'p uchraydi: (1) "nechta to'plam/qanday o'lcham?" — bu EKUBning o'zi; (2) "har birida nechta?" yoki "jami nechta bo'lak?" — buning uchun berilgan sonlarni EKUBga bo'lamiz.</div>
<div class="box fact"><b>Hayotda.</b> Usta plitkachilar, mebel ustalari, tikuvchilar har kuni EKUB bilan ishlaydi: chiqindisiz kesish uchun bo'lak o'lchami barcha tomonlarni qoldiqsiz bo'lishi kerak. Musiqada ham ritmlarni moslashtirishda, tishli g'ildiraklar mexanizmlarida ham EKUB tushunchasi uchraydi.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Umumiy bo'luvchi</b> — berilgan sonlarning har birini qoldiqsiz bo'ladigan son; $1$ har doim umumiy bo'luvchi.</li>
<li><b>EKUB</b> — umumiy bo'luvchilarning eng kattasi; u berilgan sonlarning eng kichigidan katta bo'lmaydi.</li>
<li><b>Bo'luvchilar ro'yxati</b> — kichik sonlar uchun qulay usul.</li>
<li><b>Tub ko'paytuvchilar usuli</b>: faqat barcha sonlarda bor tub ko'paytuvchilarni, eng kichik daraja bilan olib, ko'paytiramiz.</li>
<li>Uch son uchun: $\text{EKUB}(a;\,b;\,c) = \text{EKUB}(\text{EKUB}(a;\,b);\,c)$.</li>
<li><b>O'zaro tub sonlar</b> — EKUBi 1 ga teng sonlar; qo'shni sonlar va turli tub sonlar har doim o'zaro tub.</li>
<li><b>Evklid algoritmi</b>: $\text{EKUB}(a;\,b) = \text{EKUB}(b;\,r)$, bunda $r$ — $a$ ni $b$ ga bo'lgandagi qoldiq; qoldiq 0 bo'lganda oxirgi bo'luvchi — EKUB.</li>
<li><b>Kasrni qisqartirish</b>: surat va maxrajni EKUBga bo'lsak, bir qadamda qisqarmas kasr hosil bo'ladi.</li>
<li><b>Hayotiy masalalar</b>: "eng ko'p teng to'plam", "eng katta bir xil bo'lak" — EKUB; "har birida nechta" — sonlarni EKUBga bo'lamiz.</li>
</ul>
`,

  classwork: [
    {
      q: String.raw`12 va 18 ning barcha umumiy bo'luvchilarini yozing va EKUBini toping.`,
      steps: String.raw`<ol class="steps"><li>12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12.</li><li>18 ning bo'luvchilari: 1, 2, 3, 6, 9, 18.</li><li>Umumiylari: 1, 2, 3, 6.</li><li>Eng kattasi: 6.</li></ol><p>Diqqat: umumiy bo'luvchilarning barchasi 6 ning bo'luvchilari ekanini ko'ring.</p>`,
      a: String.raw`Umumiy bo'luvchilar: 1, 2, 3, 6; EKUB = 6`
    },
    {
      q: String.raw`Tub ko'paytuvchilarga ajratib, $\text{EKUB}(45;\,72)$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$45 = 3^2 \cdot 5$.</li><li>$72 = 2^3 \cdot 3^2$.</li><li>Umumiy tub ko'paytuvchi faqat 3, eng kichik darajasi $3^2$.</li><li>$\text{EKUB} = 3^2 = 9$.</li></ol>`,
      a: String.raw`9`
    },
    {
      q: String.raw`Qisqa bo'lish (zinapoya) usuli bilan $\text{EKUB}(120;\,225)$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Ikkalasi ham 3 ga bo'linadi: $120:3 = 40$, $225:3 = 75$.</li><li>Ikkalasi ham 5 ga bo'linadi: $40:5 = 8$, $75:5 = 15$.</li><li>8 va 15 ning umumiy tub bo'luvchisi yo'q — to'xtaymiz.</li><li>$\text{EKUB} = 3 \cdot 5 = 15$.</li></ol>`,
      a: String.raw`15`
    },
    {
      q: String.raw`$\text{EKUB}(28;\,63;\,91)$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$28 = 2^2 \cdot 7$, $63 = 3^2 \cdot 7$, $91 = 7 \cdot 13$.</li><li>Uchala sonda ham bor tub ko'paytuvchi faqat 7.</li><li>$\text{EKUB} = 7$.</li></ol>`,
      a: String.raw`7`
    },
    {
      q: String.raw`35 va 48 o'zaro tub sonlarmi? 35 va 49 chi?`,
      steps: String.raw`<ol class="steps"><li>$35 = 5 \cdot 7$, $48 = 2^4 \cdot 3$ — umumiy tub ko'paytuvchi yo'q, $\text{EKUB} = 1$, o'zaro tub.</li><li>$49 = 7^2$ — 35 bilan umumiy ko'paytuvchi 7, $\text{EKUB}(35;\,49) = 7$, o'zaro tub emas.</li></ol>`,
      a: String.raw`35 va 48 — ha; 35 va 49 — yo'q`
    },
    {
      q: String.raw`Evklid algoritmi (ayirish ko'rinishi) bilan $\text{EKUB}(56;\,21)$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$(56;\,21) \to 56-21 = 35$: $(35;\,21)$.</li><li>$35 - 21 = 14$: $(21;\,14)$.</li><li>$21 - 14 = 7$: $(14;\,7)$.</li><li>$14 - 7 = 7$: $(7;\,7)$ — tenglashdi.</li></ol><p>Tekshiruv: $56 = 7\cdot8$, $21 = 7\cdot3$, 8 va 3 o'zaro tub.</p>`,
      a: String.raw`7`
    },
    {
      q: String.raw`Evklid algoritmi (qoldiqli bo'lish) bilan $\text{EKUB}(252;\,105)$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$252 = 2 \cdot 105 + 42$.</li><li>$105 = 2 \cdot 42 + 21$.</li><li>$42 = 2 \cdot 21 + 0$ — qoldiq 0.</li><li>Oxirgi bo'luvchi 21.</li></ol>`,
      a: String.raw`21`
    },
    {
      q: String.raw`$\dfrac{84}{126}$ kasrni EKUB yordamida bir qadamda qisqartiring.`,
      steps: String.raw`<ol class="steps"><li>$84 = 2^2\cdot3\cdot7$, $126 = 2\cdot3^2\cdot7$.</li><li>$\text{EKUB} = 2\cdot3\cdot7 = 42$.</li><li>$\dfrac{84:42}{126:42} = \dfrac{2}{3}$.</li></ol><p>2 va 3 o'zaro tub — kasr qisqarmas.</p>`,
      a: String.raw`2/3`
    },
    {
      q: String.raw`Uzunligi 72 cm va 96 cm bo'lgan ikkita sim bir xil uzunlikdagi bo'laklarga, ortiqcha qoldirmasdan kesildi. Bo'lakning eng katta uzunligi qancha va jami nechta bo'lak hosil bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Bo'lak uzunligi 72 ni ham, 96 ni ham bo'lishi kerak.</li><li>$72 = 2^3\cdot3^2$, $96 = 2^5\cdot3$, $\text{EKUB} = 2^3\cdot3 = 24$ cm.</li><li>Bo'laklar: $72:24 = 3$ va $96:24 = 4$, jami $3+4 = 7$.</li></ol>`,
      a: String.raw`24 cm; 7 ta bo'lak`
    },
    {
      q: String.raw`O'lchamlari 360 cm va 280 cm bo'lgan to'g'ri to'rtburchak shaklidagi tunuka bir xil eng katta kvadratlarga bo'lindi. Kvadrat tomoni va kvadratlar sonini toping.`,
      steps: String.raw`<ol class="steps"><li>$360 = 2^3\cdot3^2\cdot5$, $280 = 2^3\cdot5\cdot7$.</li><li>$\text{EKUB} = 2^3\cdot5 = 40$ cm.</li><li>Bo'yiga $360:40 = 9$, eniga $280:40 = 7$ ta kvadrat.</li><li>Jami $9\cdot7 = 63$ ta.</li></ol>`,
      a: String.raw`40 cm; 63 ta kvadrat`
    },
    {
      q: String.raw`171, 255 va 304 sonlari biror songa bo'linganda bir xil qoldiq qoladi. Shunday eng katta sonni toping.`,
      steps: String.raw`<ol class="steps"><li>Agar qoldiqlar teng bo'lsa, sonlarning ayirmalari izlangan songa qoldiqsiz bo'linadi.</li><li>Ayirmalar: $255-171 = 84$, $304-255 = 49$, $304-171 = 133$.</li><li>$84 = 2^2\cdot3\cdot7$, $49 = 7^2$, $133 = 7\cdot19$, demak $\text{EKUB} = 7$.</li><li>Tekshiruv: $171 = 24\cdot7+3$, $255 = 36\cdot7+3$, $304 = 43\cdot7+3$ — qoldiq hammasida 3.</li></ol>`,
      a: String.raw`7`
    },
    {
      q: String.raw`Ikki sonning ko'paytmasi 8820 ga, EKUBi 42 ga teng. Shu sonlardan kattasini toping.`,
      steps: String.raw`<ol class="steps"><li>$a = 42x$, $b = 42y$, $x$ va $y$ o'zaro tub.</li><li>$42\cdot42\cdot xy = 8820$, $1764\,xy = 8820$, $xy = 5$.</li><li>$x=1$, $y=5$: sonlar 42 va 210.</li><li>Tekshiruv: $\text{EKUB}(42;\,210) = 42$, $42\cdot210 = 8820$.</li></ol>`,
      a: String.raw`210`
    }
  ],

  homework: [
    { q: String.raw`$\text{EKUB}(8;\,12)$ ni toping.`, a: ["4"] },
    { q: String.raw`$\text{EKUB}(54;\,180)$ ni toping.`, a: ["18"], hint: String.raw`180 ni 54 ga bo'lib ko'ring yoki ikkalasini tub ko'paytuvchilarga ajrating.` },
    { q: String.raw`$\text{EKUB}(74;\,99)$ ni toping.`, a: ["1"] },
    { q: String.raw`$\text{EKUB}(108;\,240)$ ni toping.`, a: ["12"] },
    { q: String.raw`$\text{EKUB}(385;\,396)$ ni toping.`, a: ["11"], hint: String.raw`Ikkala sonni 11 ga bo'linish nuqtai nazaridan tekshiring.` },
    { q: String.raw`$\text{EKUB}(882;\,945)$ ni toping.`, a: ["63"] },
    { q: String.raw`$\text{EKUB}(60;\,75;\,100)$ ni toping.`, a: ["5"] },
    { q: String.raw`$\text{EKUB}(70;\,210;\,350)$ ni toping.`, a: ["70"] },
    { q: String.raw`$\text{EKUB}(14;\,36;\,175)$ ni toping.`, a: ["1"] },
    { q: String.raw`$\text{EKUB}(77;\,110;\,242)$ ni toping.`, a: ["11"] },
    { q: String.raw`$\text{EKUB}(21;\,108;\,275)$ ni toping.`, a: ["1"] },
    { q: String.raw`$\text{EKUB}(2^4 \cdot 3^2 \cdot 5;\; 2^2 \cdot 3^5 \cdot 7)$ ni tub ko'paytuvchilar ko'rinishida yozing: o'sish tartibida, daraja bilan (masalan 2^3*5).`, a: ["2^2*3^2", "36"] },
    { q: String.raw`Ikki son tub ko'paytuvchilarga ajratilgan: $2^3 \cdot 3^3 \cdot 5^2 \cdot 7$ va $2 \cdot 3^4 \cdot 7^3 \cdot 13$. Bu sonlar bo'linadigan eng katta natural sonni toping (oddiy son ko'rinishida).`, a: ["378"], hint: String.raw`Avval umumiy tub ko'paytuvchilarni eng kichik darajada yozing, so'ng ko'paytiring.` },
    { q: String.raw`Evklid algoritmi bilan $\text{EKUB}(1001;\,143)$ ni toping.`, a: ["143"] },
    { q: String.raw`Evklid algoritmi bilan $\text{EKUB}(391;\,299)$ ni toping.`, a: ["23"] },
    { q: String.raw`Evklid algoritmi bilan $\text{EKUB}(1071;\,1029)$ ni toping.`, a: ["21"], hint: String.raw`Birinchi qadam: 1071 ni 1029 ga qoldiqli bo'ling.` },
    { q: String.raw`$\text{EKUB}(700;\,1200)$ ni toping.`, a: ["100"], hint: String.raw`$\text{EKUB}(ka;\,kb) = k \cdot \text{EKUB}(a;\,b)$ xossasidan foydalaning.` },
    { q: String.raw`27 va 64 o'zaro tub sonlarmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`51 va 85 o'zaro tub sonlarmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`24 va 36 ning umumiy bo'luvchilari nechta?`, a: ["6"], hint: String.raw`Umumiy bo'luvchilar — EKUBning bo'luvchilari.` },
    { q: String.raw`$\dfrac{36}{60}$ kasrni qisqarmas ko'rinishga keltiring (javobni a/b shaklida yozing).`, a: ["3/5"] },
    { q: String.raw`$\dfrac{225}{750}$ kasrni qisqarmas ko'rinishga keltiring (javobni a/b shaklida yozing).`, a: ["3/10"] },
    { q: String.raw`$\dfrac{91}{117}$ kasrni qisqarmas ko'rinishga keltiring (javobni a/b shaklida yozing).`, a: ["7/9"] },
    { q: String.raw`Sardor 132 ta oq va 154 ta qora shokoladni bir xil qutilarga joylamoqchi: har bir qutida oq shokoladlar soni teng va qora shokoladlar soni teng bo'lsin, hech narsa ortib qolmasin. Qutilar ko'pi bilan nechta bo'ladi?`, a: ["22"] },
    { q: String.raw`Oldingi masalada (132 ta oq, 154 ta qora shokolad, qutilar soni eng ko'p) har bir qutida jami nechta shokolad bo'ladi?`, a: ["13"] },
    { q: String.raw`Tuman hokimligi 420 kg guruch, 168 qadoq yog' va 504 dona apelsinni oilalarga teng miqdorda tarqatdi. Oziq-ovqat ko'pi bilan nechta oilaga tarqatilgan?`, a: ["84"] },
    { q: String.raw`Oldingi masaladagi oilalar (eng ko'p son) orasida 250 qadoq sutni teng taqsimlash uchun yana kamida necha qadoq sut kerak?`, a: ["2"], hint: String.raw`250 ga eng yaqin, oilalar soniga bo'linadigan kattaroq sonni toping.` },
    { q: String.raw`O'lchamlari 56 cm, 40 cm va 24 cm bo'lgan kuboid (to'g'ri burchakli parallelepiped) teng kublarga bo'lindi. Kub qirrasining eng katta uzunligini (cm) toping.`, a: ["8"] },
    { q: String.raw`Oldingi masaladagi kuboid qirrasi eng katta bo'lgan kublarga bo'linganda jami nechta kub hosil bo'ladi?`, a: ["105"] },
    { q: String.raw`Xona poli $4\text{ m }20\text{ cm} \times 3\text{ m }60\text{ cm}$. Uni kesilmagan bir xil kvadrat plitkalar bilan qoplash kerak. Plitka tomonining eng katta qiymati necha santimetr?`, a: ["60"] },
    { q: String.raw`Oldingi masalada eng katta plitkalardan nechta kerak bo'ladi?`, a: ["42"] },
    { q: String.raw`Qutilarga bir xil sondagi ruchkalar solingan. Do'konda ikki kunda 1518 va 2254 dona ruchka sotildi (ochilgan qutilar o'sha kuni to'liq sotilgan). Bir qutida ko'pi bilan nechta ruchka bo'lishi mumkin?`, a: ["46"] },
    { q: String.raw`Bayramga 96 ta konfet, 72 ta pechenye va 60 ta mandarindan bir xil sovg'a to'plamlari tayyorlanmoqda, hech narsa ortib qolmasligi kerak. Eng ko'pi bilan nechta sovg'a tayyorlash mumkin?`, a: ["12"] },
    { q: String.raw`Oldingi masaladagi eng ko'p sovg'a to'plamlarining har birida nechta konfet bo'ladi?`, a: ["8"] },
    { q: String.raw`84 m va 126 m uzunlikdagi ikki arqon bir xil, iloji boricha uzun bo'laklarga qoldiqsiz kesildi. Jami nechta bo'lak hosil bo'ldi?`, a: ["5"] },
    { q: String.raw`Sinfda 18 qiz va 24 o'g'il bor. Ularni bir xil tarkibli (qizlar soni teng, o'g'illar soni teng) eng ko'p guruhlarga bo'lishdi. Har bir guruhda jami necha o'quvchi bor?`, a: ["7"] },
    { q: String.raw`★ 100 va 90 sonlarini biror songa bo'lganda mos ravishda 4 va 6 qoldiq qoladi. Shunday eng katta sonni toping.`, a: ["12"], hint: String.raw`Qoldiqlarni ayirib tashlang: hosil bo'lgan sonlar izlangan songa qoldiqsiz bo'linadi.` },
    { q: String.raw`★ Ikki natural sonning yig'indisi 96 ga, EKUBi 12 ga teng. Bunday sonlarning nechta juftligi bor (kichigi birinchi yoziladi deb hisoblang)?`, a: ["2"], hint: String.raw`Sonlarni 12x va 12y ko'rinishida yozing, bunda x va y o'zaro tub.` },
    { q: String.raw`★ $n$ — natural son. $\text{EKUB}(n;\,n+6)$ eng ko'pi bilan nechaga teng bo'lishi mumkin?`, a: ["6"], hint: String.raw`Ikki sonning umumiy bo'luvchisi ularning ayirmasini ham bo'ladi.` },
    { q: String.raw`★ 1 dan 100 gacha bo'lgan natural sonlardan nechtasi 100 bilan o'zaro tub?`, a: ["40"], hint: String.raw`100 bilan o'zaro tub son 2 ga ham, 5 ga ham bo'linmasligi kerak.` }
  ],

  test: [
    {
      q: String.raw`$\text{EKUB}(12;\,18)$ nechaga teng?`,
      o: [String.raw`3`, String.raw`6`, String.raw`36`, String.raw`2`],
      c: 1,
      e: String.raw`Umumiy bo'luvchilar 1, 2, 3, 6; eng kattasi 6. 36 esa umumiy karrali, bo'luvchi emas.`
    },
    {
      q: String.raw`Qaysi juftlik o'zaro tub sonlardan iborat?`,
      o: [String.raw`14 va 21`, String.raw`15 va 25`, String.raw`8 va 15`, String.raw`12 va 9`],
      c: 2,
      e: String.raw`$8 = 2^3$, $15 = 3\cdot5$ — umumiy tub ko'paytuvchi yo'q. Qolganlarida 7, 5, 3 umumiy.`
    },
    {
      q: String.raw`$\dfrac{18}{24}$ kasrning qisqarmas ko'rinishi qaysi?`,
      o: [String.raw`$\dfrac{3}{4}$`, String.raw`$\dfrac{9}{12}$`, String.raw`$\dfrac{6}{8}$`, String.raw`$\dfrac{2}{3}$`],
      c: 0,
      e: String.raw`$\text{EKUB}(18;\,24) = 6$, $18:6 = 3$, $24:6 = 4$. $\dfrac{9}{12}$ va $\dfrac{6}{8}$ hali qisqaradi.`
    },
    {
      q: String.raw`$\text{EKUB}(2^3\cdot3^2\cdot5;\; 2^2\cdot3^4\cdot7)$ ni toping.`,
      o: [String.raw`$2^3\cdot3^4\cdot5\cdot7$`, String.raw`$2^2\cdot3^2\cdot5\cdot7$`, String.raw`$2\cdot3$`, String.raw`$2^2\cdot3^2$`],
      c: 3,
      e: String.raw`Faqat umumiy tub ko'paytuvchilar (2 va 3) eng kichik darajada olinadi: $2^2\cdot3^2 = 36$.`
    },
    {
      q: String.raw`$\text{EKUB}(84;\,126;\,245)$ nechaga teng?`,
      o: [String.raw`14`, String.raw`7`, String.raw`21`, String.raw`42`],
      c: 1,
      e: String.raw`$84 = 2^2\cdot3\cdot7$, $126 = 2\cdot3^2\cdot7$, $245 = 5\cdot7^2$; uchalasida faqat 7 bor. 42 — faqat 84 va 126 ning EKUBi.`
    },
    {
      q: String.raw`Evklid algoritmi: $1071 = 2\cdot462 + 147$, $462 = 3\cdot147 + 21$, $147 = 7\cdot21$. $\text{EKUB}(1071;\,462)$ nechaga teng?`,
      o: [String.raw`7`, String.raw`147`, String.raw`21`, String.raw`3`],
      c: 2,
      e: String.raw`Qoldiq 0 bo'lgan qadamdagi bo'luvchi — 21. 7 esa bo'linma, EKUB emas.`
    },
    {
      q: String.raw`$n$ — istalgan natural son. $\text{EKUB}(n;\,n+1)$ har doim nechaga teng?`,
      o: [String.raw`1`, String.raw`$n$`, String.raw`2`, String.raw`$n+1$`],
      c: 0,
      e: String.raw`Umumiy bo'luvchi ayirmani ham bo'ladi: $(n+1) - n = 1$. Demak, qo'shni sonlar o'zaro tub.`
    },
    {
      q: String.raw`O'lchamlari $20\text{ m}\times15\text{ m}$ bo'lgan maydon iloji boricha katta bir xil kvadratlarga bo'lindi. Nechta kvadrat hosil bo'ldi?`,
      o: [String.raw`5`, String.raw`60`, String.raw`300`, String.raw`12`],
      c: 3,
      e: String.raw`Kvadrat tomoni $\text{EKUB}(20;\,15) = 5$ m; soni $(20:5)\cdot(15:5) = 4\cdot3 = 12$. 5 — tomon uzunligi, kvadratlar soni emas.`
    },
    {
      q: String.raw`48 raqqos, 84 musiqachi va 144 xonandani bir xil tarkibli jamoalarga bo'lishmoqchi. Jamoalar ko'pi bilan nechta bo'ladi?`,
      o: [String.raw`6`, String.raw`12`, String.raw`24`, String.raw`4`],
      c: 1,
      e: String.raw`$\text{EKUB}(48;\,84;\,144) = 2^2\cdot3 = 12$. 24 ham 48 va 144 ni bo'ladi, lekin 84 ni bo'lmaydi.`
    },
    {
      q: String.raw`Ikki sonning ko'paytmasi 8820 ga, EKUBi 42 ga teng. Sonlardan kattasi nechaga teng?`,
      o: [String.raw`84`, String.raw`126`, String.raw`210`, String.raw`420`],
      c: 2,
      e: String.raw`$a = 42x$, $b = 42y$, $xy = 8820:1764 = 5$, demak sonlar 42 va 210. $84\cdot105$ va $126\cdot70$ ham 8820, lekin ularning EKUBi 21 va 14.`
    }
  ],

  sources: [
    "Matematika 7-sinf, 1-qism (darslik), 1.2-mavzu: Eng katta umumiy bo'luvchi (EKUB), 9–14-betlar",
    "Matematika 6-sinf darsligi: bo'linish belgilari, tub va murakkab sonlar",
    "Evklid. Negizlar (Elementlar), VII kitob — eng katta umumiy o'lchovni topish algoritmi",
    "D. Knuth. The Art of Computer Programming, 2-jild: Seminumerical Algorithms (Evklid algoritmi va Lame teoremasi)",
    "I. M. Vinogradov. Sonlar nazariyasi asoslari (EKUB va Evklid algoritmi bo'limi)",
    "O'zbekiston Milliy ensiklopediyasi — 'Evklid' va 'Algoritm' maqolalari"
  ]
};
