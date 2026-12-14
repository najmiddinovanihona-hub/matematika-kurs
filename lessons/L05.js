// 5-dars: Sonlarni yaxlitlash: xonagacha va ahamiyatli raqamgacha
export default {
  n: 5,
  title: "Sonlarni yaxlitlash: xonagacha va ahamiyatli raqamgacha",
  book: "M7, 66–77",
  goals: [
    "Bu darsdan keyin siz butun sonlarni o'nlik, yuzlik, minglik va boshqa xonalargacha to'g'ri yaxlitlay olasiz.",
    "Bu darsdan keyin siz o'nli kasrlarni o'ndan, yuzdan, mingdan birlargacha yaxlitlaysiz va 9 raqami «zanjir» hosil qiladigan holatlarda adashmaysiz.",
    "Bu darsdan keyin siz sondagi ahamiyatli raqamlarni aniqlaysiz va sonni berilgan ahamiyatli raqamgacha yaxlitlaysiz.",
    "Bu darsdan keyin siz yaxlitlash xatoligini, yaxlitlangan qiymatning chegaralarini topasiz va ketma-ket yaxlitlash nega noto'g'ri ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz hayotiy masalalarda (narx, aholi soni, o'lchash) qanday aniqlikda yaxlitlash kerakligini o'zingiz tanlay olasiz."
  ],
  theory: String.raw`
<h3>Yaxlitlash — aniq sonni qulay taqribiy son bilan almashtirish</h3>
<p>Do'stingiz «Toshkentda qancha odam yashaydi?» deb so'rasa, siz «3 040 786 nafar» demaysiz. «Taxminan 3 million» deysiz. Bozorda narx 19 850 so'm bo'lsa, «20 ming atrofida» deb o'ylaysiz. Bu — <b>yaxlitlash</b>. Biz uni har kuni, hatto sezmasdan ishlatamiz.</p>
<p>Nega aniq sonni ishlatmaymiz? Sabablar bir nechta:</p>
<ul>
<li><b>Eslab qolish oson.</b> «3 million» ni eslab qolish «3 040 786» dan ancha oson.</li>
<li><b>Aniq son baribir o'zgarib turadi.</b> Shahar aholisi har kuni o'zgaradi: kimdir tug'iladi, kimdir ko'chib keladi. Bugungi «aniq» son ertaga noto'g'ri bo'ladi, yaxlitlangani esa uzoq vaqt to'g'ri bo'lib qoladi.</li>
<li><b>O'lchash asboblari cheksiz aniq emas.</b> Chizg'ich millimetrgacha, tarozi grammgacha, sekundomer sekundning yuzdan bir ulushigacha o'lchaydi. Har qanday o'lchash natijasi aslida allaqachon yaxlitlangan sondir.</li>
<li><b>Hisoblash tezlashadi.</b> Yaxlit sonlar bilan og'zaki hisoblash oson: do'konda xaridingiz pulingizga yetish-yetmasligini darrov bilasiz.</li>
<li><b>Ba'zan aniq son umuman yo'q.</b> Masalan, $1 \div 3 = 0{,}333\ldots$ — cheksiz kasr. Uni qog'ozga yozish uchun albatta biror joyda to'xtatish, ya'ni yaxlitlash kerak.</li>
</ul>
<div class="box def"><b>Ta'rif.</b> <b>Yaxlitlash</b> — sonni berilgan aniqlik darajasida unga eng yaqin bo'lgan «qulayroq» son bilan almashtirish. Hosil bo'lgan son <b>taqribiy qiymat</b> deyiladi. <b>Aniqlik darajasi</b> — qaysi xonagacha (yoki nechta ahamiyatli raqamgacha) yaxlitlanganini ko'rsatadi.</div>
<p>Yaxlitlangan sonni yozishning ikki usuli bor:</p>
<ul>
<li>«Taqriban teng» belgisi bilan: 23 645 $\approx$ 23 650. Bu belgi «aniq teng emas, lekin juda yaqin» degani.</li>
<li>«Teng» belgisi bilan, lekin qavsda aniqlik darajasini albatta ko'rsatib: 23 645 = 23 650 (o'nlar xonasigacha yaxlitlangan).</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> «=» belgisini yaxlitlangan son bilan ishlatsangiz, qavsda aniqlik darajasini yozish shart. Aks holda «23 645 = 23 650» degan yozuv shunchaki noto'g'ri tenglik bo'lib qoladi.</div>
<div class="box fact"><b>Hayotda.</b> 2023-yilgi Osiyo o'yinlarida hamyurtimiz Olga Zabelinskaya 18,3 km velopoygada oltin medal oldi, natija — 24,37 minut. Bu son ham taqribiy: vaqt minutning yuzdan bir ulushigacha yaxlitlangan. Haqiqiy vaqt 24,365 minut ham, 24,374 minut ham bo'lishi mumkin edi — o'lchash asbobi shu qadar aniq ko'rsatdi xolos.</div>

<h3>Har bir raqamning o'z xonasi bor — xonalar jadvali</h3>
<p>Yaxlitlashdan oldin «xona» nimaligini aniq bilib olishimiz kerak. Sonda har bir raqam o'z o'rnida turadi va shu o'rin uning qiymatini belgilaydi. Masalan, 5 472,836 sonidagi 4 raqami aslida 400 ni, 3 raqami esa $0{,}03$ ni bildiradi.</p>
<table class="tbl">
<tr><th>Xona nomi</th><th>Xona birligi</th><th>5 472,836 dagi raqam</th><th>Bu raqamning qiymati</th></tr>
<tr><td>minglar</td><td>1000</td><td>5</td><td>5000</td></tr>
<tr><td>yuzlar</td><td>100</td><td>4</td><td>400</td></tr>
<tr><td>o'nlar</td><td>10</td><td>7</td><td>70</td></tr>
<tr><td>birlar</td><td>1</td><td>2</td><td>2</td></tr>
<tr><td>o'ndan birlar (verguldan keyingi 1-xona)</td><td>0,1</td><td>8</td><td>0,8</td></tr>
<tr><td>yuzdan birlar (verguldan keyingi 2-xona)</td><td>0,01</td><td>3</td><td>0,03</td></tr>
<tr><td>mingdan birlar (verguldan keyingi 3-xona)</td><td>0,001</td><td>6</td><td>0,006</td></tr>
</table>
<p>Katta sonlarda xonalar davom etadi: o'n minglar (10 000), yuz minglar (100 000), millionlar (1 000 000) va hokazo. Kasr qismida ham: o'n mingdan birlar (0,0001), yuz mingdan birlar (0,00001)...</p>
<p>«Verguldan keyingi 2 ta xonagacha yaxlitlang» va «yuzdan birlar xonasigacha yaxlitlang» — bir xil topshiriq. Darsliklarda ikkala ibora ham uchraydi, shuning uchun ikkalasini ham tanib oling:</p>
<table class="tbl">
<tr><th>Ibora</th><th>Unga teng ibora</th><th>Natijada verguldan keyin nechta raqam qoladi</th></tr>
<tr><td>butun songacha (birlargacha)</td><td>—</td><td>0 ta</td></tr>
<tr><td>verguldan keyingi 1 ta xonagacha</td><td>o'ndan birlar xonasigacha</td><td>1 ta</td></tr>
<tr><td>verguldan keyingi 2 ta xonagacha</td><td>yuzdan birlar xonasigacha</td><td>2 ta</td></tr>
<tr><td>verguldan keyingi 3 ta xonagacha</td><td>mingdan birlar xonasigacha</td><td>3 ta</td></tr>
</table>

<h3>Sonlar o'qi yordam beradi: son qaysi qo'shnisiga yaqin bo'lsa, o'shanga yaxlitlanadi</h3>
<p>Yaxlitlash qoidasining ma'nosini sonlar o'qida juda yaxshi ko'rish mumkin. 23 645 ni o'nlar xonasigacha yaxlitlash kerak bo'lsin. Bu son ikkita «yaxlit» o'nlik orasida yotadi: 23 640 va 23 650. Savol bitta: u qaysi biriga yaqinroq?</p>
<figure class="fig"><svg viewBox="0 0 640 200" role="img" aria-label="23 640 dan 23 650 gacha sonlar o'qi, o'rta nuqta 23 645, 23 643 soni chapga, 23 647 soni o'ngga yaxlitlanadi">
<line x1="40" y1="100" x2="600" y2="100" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="88" x2="40" y2="112" stroke="currentColor" stroke-width="3"/>
<line x1="96" y1="94" x2="96" y2="106" stroke="currentColor"/>
<line x1="152" y1="94" x2="152" y2="106" stroke="currentColor"/>
<line x1="208" y1="94" x2="208" y2="106" stroke="currentColor"/>
<line x1="264" y1="94" x2="264" y2="106" stroke="currentColor"/>
<line x1="320" y1="86" x2="320" y2="114" stroke="var(--red)" stroke-width="3"/>
<line x1="376" y1="94" x2="376" y2="106" stroke="currentColor"/>
<line x1="432" y1="94" x2="432" y2="106" stroke="currentColor"/>
<line x1="488" y1="94" x2="488" y2="106" stroke="currentColor"/>
<line x1="544" y1="94" x2="544" y2="106" stroke="currentColor"/>
<line x1="600" y1="88" x2="600" y2="112" stroke="currentColor" stroke-width="3"/>
<text x="40" y="135" text-anchor="middle" fill="currentColor" font-size="15">23 640</text>
<text x="320" y="135" text-anchor="middle" fill="var(--red)" font-size="15">23 645</text>
<text x="600" y="135" text-anchor="middle" fill="currentColor" font-size="15">23 650</text>
<text x="320" y="155" text-anchor="middle" fill="var(--red)" font-size="13">o'rta nuqta → yuqoriga</text>
<circle cx="208" cy="100" r="7" fill="var(--blue2)"/>
<text x="208" y="80" text-anchor="middle" fill="currentColor" font-size="13">23 643</text>
<circle cx="432" cy="100" r="7" fill="var(--blue2)"/>
<text x="432" y="80" text-anchor="middle" fill="currentColor" font-size="13">23 647</text>
<rect x="44" y="20" width="272" height="30" rx="6" fill="var(--soft)"/>
<text x="180" y="40" text-anchor="middle" fill="currentColor" font-size="13">bu yerdagi sonlar → 23 640</text>
<rect x="324" y="20" width="272" height="30" rx="6" fill="var(--soft)"/>
<text x="460" y="40" text-anchor="middle" fill="currentColor" font-size="13">bu yerdagi sonlar → 23 650</text>
<text x="320" y="185" text-anchor="middle" fill="currentColor" font-size="13">23 643 ≈ 23 640 (kami bilan),  23 647 ≈ 23 650 (ko'pi bilan)</text>
</svg><figcaption>O'rta nuqtadan chapdagi sonlar kichik qo'shniga, o'ngdagilar (va o'rta nuqtaning o'zi) katta qo'shniga yaxlitlanadi.</figcaption></figure>
<p>Rasmda ko'rinadiki, 23 640 bilan 23 650 ning o'rtasida 23 645 turibdi. Undan chapdagi sonlar (23 641, 23 642, 23 643, 23 644) 23 640 ga yaqinroq, o'ngdagilar (23 646, ..., 23 649) esa 23 650 ga. O'rta nuqtaning o'zi ikkala qo'shnidan bir xil uzoqlikda — 5 birlikda. Bunday «durang» holatda kelishuv bo'yicha <b>yuqoriga</b> (katta tomonga) yaxlitlanadi.</p>
<div class="box def"><b>Ta'rif.</b> Sonni kattaroq yaxlit songa almashtirish <b>ko'pi bilan yaxlitlash</b> (yuqoriga yaxlitlash), kichikroq yaxlit songa almashtirish esa <b>kami bilan yaxlitlash</b> (pastga yaxlitlash) deyiladi. Ikki qo'shni yaxlit sonning teng o'rtasidagi son <b>o'rta nuqta</b> deyiladi.</div>
<div class="box rule"><b>Qoida.</b> Sonni belgilangan xonagacha yaxlitlash uchun:
<ol>
<li>belgilangan xonadagi raqamni toping (u «saqlanadigan oxirgi raqam»);</li>
<li>undan <b>o'ngdagi bitta</b> raqamga qarang;</li>
<li>agar bu raqam <b>5, 6, 7, 8 yoki 9</b> bo'lsa — belgilangan xonadagi raqamni 1 ga oshiring (ko'pi bilan yaxlitlash);</li>
<li>agar bu raqam <b>0, 1, 2, 3 yoki 4</b> bo'lsa — belgilangan xonadagi raqamni o'zgartirmang (kami bilan yaxlitlash);</li>
<li>butun qismda undan o'ngdagi barcha raqamlarni <b>0</b> bilan almashtiring, kasr qismida esa ularni <b>tashlab yuboring</b>.</li>
</ol></div>
<p>Qisqasi: <b>«5 va undan katta — yuqoriga, 5 dan kichik — pastga»</b>.</p>

<h3>Butun sonlarni o'nlik, yuzlik, minglikkacha yaxlitlash</h3>
<p>Butun sonni yaxlitlaganda xonalar soni kamaymaydi: tashlab yuborilgan raqamlar o'rniga nollar yoziladi. Aks holda son o'n, yuz, ming marta kichrayib qolardi! Bu nollar «o'rin to'ldiruvchilar» deyiladi.</p>
<div class="box ex"><b>1-misol.</b> 23 645 ni eng yaqin a) o'nlikkacha, b) yuzlikkacha, d) minglikkacha yaxlitlang.
<ol class="steps">
<li>a) O'nlar xonasida 4 turibdi. Undan o'ngdagi raqam — 5. «5 va undan katta» bo'lgani uchun 4 ni 5 ga oshiramiz, birlarni 0 qilamiz: 23 645 $\approx$ 23 650.</li>
<li>b) Yuzlar xonasida 6. O'ngdagi raqam — 4 (5 dan kichik). 6 o'zgarmaydi, o'nlar va birlar 0 bo'ladi: 23 645 $\approx$ 23 600.</li>
<li>d) Minglar xonasida 3. O'ngdagi raqam — 6 (5 dan katta). 3 ni 4 ga oshiramiz: 23 645 $\approx$ 24 000.</li>
</ol>
<p><b>Javob:</b> 23 650; 23 600; 24 000.</p></div>
<p>E'tibor bering: b) bandda 23 645 da «45» bor, lekin yuzlikkacha yaxlitlaganda faqat <b>bitta</b> raqam — o'nlar xonasidagi 4 — hal qiluvchi. Undan keyingi 5 ga umuman qaralmaydi.</p>
<div class="box ex"><b>2-misol.</b> 2024-yil yanvarida Toshkent shahri aholisi 3 040 786 nafar edi. Bu sonni a) minglar xonasigacha, b) millionlar xonasigacha yaxlitlang.
<ol class="steps">
<li>a) Sonni uchtalik guruhlarga ajratamiz: 3 | 040 | 786. Minglar xonasi — o'rtadagi guruhning oxirgi raqami, ya'ni 0. Undan o'ngdagi raqam — yuzlar xonasidagi 7.</li>
<li>7 ≥ 5, shuning uchun minglar xonasidagi 0 ni 1 ga oshiramiz, qolganlarni 0 qilamiz: 3 040 786 = 3 041 000 (minglar xonasigacha yaxlitlangan).</li>
<li>b) Millionlar xonasida 3. O'ngdagi raqam — yuz minglar xonasidagi 0 (5 dan kichik). 3 o'zgarmaydi: 3 040 786 = 3 000 000 (millionlar xonasigacha yaxlitlangan).</li>
</ol>
<p><b>Javob:</b> 3 041 000 va 3 000 000.</p></div>
<table class="tbl">
<tr><th>Qaysi xonagacha yaxlitlanadi</th><th>Qaysi raqamga qaraladi</th><th>5–9 bo'lsa</th><th>0–4 bo'lsa</th></tr>
<tr><td>o'nlargacha (10)</td><td>birlar xonasidagi raqam</td><td>ko'pi bilan</td><td>kami bilan</td></tr>
<tr><td>yuzlargacha (100)</td><td>o'nlar xonasidagi raqam</td><td>ko'pi bilan</td><td>kami bilan</td></tr>
<tr><td>minglargacha (1000)</td><td>yuzlar xonasidagi raqam</td><td>ko'pi bilan</td><td>kami bilan</td></tr>
<tr><td>o'n minglargacha</td><td>minglar xonasidagi raqam</td><td>ko'pi bilan</td><td>kami bilan</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 4 738 ni yuzlikkacha yaxlitlab «47» yozish. Bu xato: 47 — umuman boshqa son! To'g'ri javob — 4 700. Butun sonda tashlangan raqamlar o'rniga albatta nol yoziladi.</div>

<h3>O'nli kasrlarni o'ndan, yuzdan, mingdan birgacha yaxlitlash</h3>
<p>O'nli kasrlarda qoida aynan o'sha: belgilangan xonaga qaraymiz, keyin undan o'ngdagi bitta raqamga. Farq bitta: verguldan keyingi ortiqcha raqamlar <b>nolga almashtirilmaydi, balki tashlab yuboriladi</b>. 8,47 ni «8,4700» deb yozish shart emas — kasr qismining oxiridagi raqamlarni olib tashlash sonning qiymatini o'zgartirmaydi.</p>
<div class="box ex"><b>3-misol.</b> 8,4695 ni a) butun songacha, b) o'ndan birgacha, d) yuzdan birgacha, e) mingdan birgacha yaxlitlang.
<ol class="steps">
<li>a) Birlar xonasida 8, o'ngdagi raqam 4 (&lt; 5) → kami bilan: 8,4695 $\approx$ 8.</li>
<li>b) O'ndan birlar xonasida 4, o'ngdagi raqam 6 (≥ 5) → ko'pi bilan: 8,4695 $\approx$ 8,5.</li>
<li>d) Yuzdan birlar xonasida 6, o'ngdagi raqam 9 (≥ 5) → ko'pi bilan: 8,4695 $\approx$ 8,47.</li>
<li>e) Mingdan birlar xonasida 9, o'ngdagi raqam 5 (≥ 5) → ko'pi bilan. Lekin 9 ga 1 qo'shsak 10 bo'ladi! 0 yozib, 1 ni chapga — yuzdan birlar xonasiga o'tkazamiz: 6 → 7. Natija: 8,470.</li>
</ol>
<p><b>Javob:</b> 8; 8,5; 8,47; 8,470.</p></div>
<p>e) banddagi javob 8,470 — oxirida nol bor. Uni 8,47 deb yozish mumkinmi? Qiymati bo'yicha 8,470 = 8,47, lekin <b>ma'nosi</b> boshqa. 8,470 deb yozish «son mingdan birgacha aniq, mingdan birlar xonasida aynan 0 turibdi» degan xabarni beradi. 8,47 esa faqat yuzdan birgacha aniqlikni bildiradi. Shuning uchun mingdan birgacha yaxlitlansa, javob verguldan keyin <b>aynan 3 ta raqam</b> bilan yoziladi.</p>
<div class="box ex"><b>4-misol.</b> 0,7249 ni o'ndan birgacha va yuzdan birgacha yaxlitlang.
<ol class="steps">
<li>O'ndan birgacha: o'ndan birlar xonasida 7, o'ngdagi raqam 2 (&lt; 5). Natija: 0,7.</li>
<li>Yuzdan birgacha: yuzdan birlar xonasida 2, o'ngdagi raqam 4 (&lt; 5). Natija: 0,72.</li>
<li>Diqqat: yuzdan birgacha yaxlitlaganda oxirgi 9 ga qaramaymiz! Faqat 2 dan keyingi bitta raqam — 4 hal qiladi.</li>
</ol>
<p><b>Javob:</b> 0,7 va 0,72.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> «Oxiridan boshlab» yaxlitlash: 0,7249 → 0,725 → 0,73. Bu noto'g'ri! Faqat belgilangan xonadan keyingi <b>bitta</b> raqamga qaraladi. Bu xato haqida quyida alohida bo'lim bor — «ketma-ket yaxlitlash».</div>

<h3>9 ni yaxlitlash — raqamlar «zanjir» bo'lib o'zgaradi</h3>
<p>Eng qiziq va eng ko'p xato qilinadigan holat — belgilangan xonada 9 turgan bo'lsa va ko'pi bilan yaxlitlash kerak bo'lsa. 9 + 1 = 10, bitta xonaga sig'maydi. Shuning uchun xonaga 0 yoziladi, 1 esa chapdagi xonaga «o'tkaziladi» — xuddi ustun shaklida qo'shishdagidek. Agar chapdagi raqam ham 9 bo'lsa, zanjir davom etadi.</p>
<div class="box ex"><b>5-misol.</b> 2,996 ni yuzdan birgacha yaxlitlang.
<ol class="steps">
<li>Yuzdan birlar xonasida 9, o'ngdagi raqam 6 (≥ 5) → ko'pi bilan yaxlitlaymiz, ya'ni 2,99 ga 0,01 qo'shamiz.</li>
<li>2,99 + 0,01 = 3,00. Yuzdan birlar xonasi 9 → 0, o'ndan birlar xonasi 9 → 0, birlar 2 → 3.</li>
<li>Yuzdan birgacha aniqlikni ko'rsatish uchun ikkala nolni ham saqlaymiz.</li>
</ol>
<p><b>Javob:</b> 2,996 $\approx$ 3,00 (3 emas, 3,0 ham emas!).</p></div>
<figure class="fig"><svg viewBox="0 0 640 170" role="img" aria-label="2,990 dan 3,000 gacha sonlar o'qi, 2,996 soni 3,00 ga yaqin">
<line x1="40" y1="90" x2="600" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="78" x2="40" y2="102" stroke="currentColor" stroke-width="3"/>
<line x1="96" y1="84" x2="96" y2="96" stroke="currentColor"/>
<line x1="152" y1="84" x2="152" y2="96" stroke="currentColor"/>
<line x1="208" y1="84" x2="208" y2="96" stroke="currentColor"/>
<line x1="264" y1="84" x2="264" y2="96" stroke="currentColor"/>
<line x1="320" y1="78" x2="320" y2="102" stroke="var(--red)" stroke-width="3"/>
<line x1="376" y1="84" x2="376" y2="96" stroke="currentColor"/>
<line x1="432" y1="84" x2="432" y2="96" stroke="currentColor"/>
<line x1="488" y1="84" x2="488" y2="96" stroke="currentColor"/>
<line x1="544" y1="84" x2="544" y2="96" stroke="currentColor"/>
<line x1="600" y1="78" x2="600" y2="102" stroke="currentColor" stroke-width="3"/>
<text x="40" y="125" text-anchor="middle" fill="currentColor" font-size="15">2,99</text>
<text x="320" y="125" text-anchor="middle" fill="var(--red)" font-size="15">2,995</text>
<text x="600" y="125" text-anchor="middle" fill="currentColor" font-size="15">3,00</text>
<circle cx="376" cy="90" r="8" fill="var(--blue2)"/>
<text x="376" y="65" text-anchor="middle" fill="currentColor" font-size="15">2,996</text>
<line x1="410" y1="58" x2="585" y2="58" stroke="var(--blue2)" stroke-width="3"/>
<polygon points="585,52 597,58 585,64" fill="var(--blue2)"/>
<text x="490" y="40" text-anchor="middle" fill="currentColor" font-size="13">yaqinroq qo'shni — 3,00</text>
<text x="320" y="155" text-anchor="middle" fill="currentColor" font-size="13">2,996 o'rta nuqtadan (2,995) o'ngda → 3,00 ga yaxlitlanadi</text>
</svg><figcaption>2,996 soni 2,99 va 3,00 orasida yotadi va 3,00 ga yaqinroq. «3,00» dagi nollar yuzdan birgacha aniqlikni ko'rsatadi.</figcaption></figure>
<div class="box ex"><b>6-misol.</b> 9 970 ni yuzlikkacha, 0,0997 ni mingdan birgacha yaxlitlang.
<ol class="steps">
<li>9 970: yuzlar xonasida 9, o'ngdagi raqam 7 → ko'pi bilan. 9 900 + 100 = 10 000. Natija besh xonali bo'lib qoldi — bu normal holat.</li>
<li>0,0997: mingdan birlar xonasida 9, o'ngdagi raqam 7 → ko'pi bilan. 0,099 + 0,001 = 0,100.</li>
<li>Mingdan birgacha aniqlikni ko'rsatish uchun javobni 0,100 deb yozamiz (verguldan keyin aynan 3 ta raqam).</li>
</ol>
<p><b>Javob:</b> 10 000 va 0,100.</p></div>
<div class="box tip"><b>Eslab qoling.</b> 9 ni ko'pi bilan yaxlitlaganda: bu xonaga 0 yoziladi, chapdagi raqam 1 ga oshadi. Natijadagi nollar <b>o'chirilmaydi</b> — ular aniqlikni ko'rsatadi: 2,996 $\approx$ 3,00 (yuzdan birgacha), 19,97 $\approx$ 20,0 (o'ndan birgacha), 0,959 $\approx$ 1,0 (o'ndan birgacha).</div>

<h3>Ahamiyatli raqam — sonning haqiqiy ma'lumot tashiydigan raqamlari</h3>
<p>Tasavvur qiling: oyna qalinligi 0,004503 m. Uni «verguldan keyingi 2 ta xonagacha» yaxlitlasak — 0,00 m chiqadi. Ya'ni «oyna qalinligi nolga teng»! Bu bema'ni. Demak, ba'zan «nechta o'nli xonagacha» emas, balki «nechta <b>muhim</b> raqamgacha» yaxlitlash to'g'riroq. Usta uchun «0,0045 m», ya'ni «taxminan 4,5 mm» — juda foydali ma'lumot.</p>
<p>Xuddi shunday, juda katta sonlarda ham: 128 175 200 so'mni «o'ndan birgacha» yaxlitlashning ma'nosi yo'q, «128 million atrofida» deyish kerak. Bunday hollarda <b>ahamiyatli raqamlar</b> ishlatiladi.</p>
<div class="box def"><b>Ta'rif.</b> Sonni chapdan o'ngga o'qiganda <b>noldan farqli birinchi raqam</b> — <b>birinchi ahamiyatli raqam</b> deyiladi. Undan keyingi raqam (u nol bo'lsa ham) — ikkinchi ahamiyatli raqam, keyingisi — uchinchi va hokazo. Qisqacha «a.r.» deb yoziladi.</div>
<p>Masalan, 0,004503 da birinchi a.r. — 4, ikkinchisi — 5, uchinchisi — 0, to'rtinchisi — 3. Boshidagi «0,00» — ahamiyatli emas, ular faqat 4 raqamini to'g'ri xonaga «joylab qo'yadi».</p>
<p>Qaysi raqamlar ahamiyatli ekanini aniqlash uchun beshta qoida bor:</p>
<table class="tbl">
<tr><th>Qoida</th><th>Mazmuni</th><th>Misol</th><th>A.r. soni</th></tr>
<tr><td>1-qoida</td><td>Noldan farqli barcha raqamlar ahamiyatli.</td><td>54 332; 0,16</td><td>5; 2</td></tr>
<tr><td>2-qoida</td><td>Noldan farqli raqamlar <b>orasidagi</b> nollar ahamiyatli.</td><td>100 009; 0,04005</td><td>6; 4</td></tr>
<tr><td>3-qoida</td><td>Butun sonning <b>oxiridagi</b> nollar ahamiyatli bo'lishi ham, bo'lmasligi ham mumkin — qanday yaxlitlanganiga bog'liq.</td><td>500 (yuzlikkacha); 500 (o'nlikkacha)</td><td>1; 2</td></tr>
<tr><td>4-qoida</td><td>O'nli kasrda birinchi noldan farqli raqamdan <b>oldingi</b> nollar ahamiyatli emas.</td><td>0,0008; 0,011</td><td>1; 2</td></tr>
<tr><td>5-qoida</td><td>O'nli kasrda (kasr qismida) noldan farqli raqamdan <b>keyingi</b> nollar ahamiyatli.</td><td>1,60; 0,07000</td><td>3; 4</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 640 190" role="img" aria-label="0,0040300 sonining raqamlari: boshidagi uchta nol ahamiyatsiz, 4, 0, 3, 0, 0 ahamiyatli">
<rect x="40" y="40" width="56" height="56" rx="6" fill="var(--soft)" stroke="var(--line)"/>
<text x="68" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<text x="110" y="80" text-anchor="middle" fill="currentColor" font-size="28">,</text>
<rect x="124" y="40" width="56" height="56" rx="6" fill="var(--soft)" stroke="var(--line)"/>
<text x="152" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<rect x="188" y="40" width="56" height="56" rx="6" fill="var(--soft)" stroke="var(--line)"/>
<text x="216" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<rect x="260" y="40" width="56" height="56" rx="6" fill="var(--blue2)" stroke="var(--line)"/>
<text x="288" y="76" text-anchor="middle" fill="currentColor" font-size="24">4</text>
<rect x="324" y="40" width="56" height="56" rx="6" fill="var(--blue2)" stroke="var(--line)"/>
<text x="352" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<rect x="388" y="40" width="56" height="56" rx="6" fill="var(--blue2)" stroke="var(--line)"/>
<text x="416" y="76" text-anchor="middle" fill="currentColor" font-size="24">3</text>
<rect x="452" y="40" width="56" height="56" rx="6" fill="var(--blue2)" stroke="var(--line)"/>
<text x="480" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<rect x="516" y="40" width="56" height="56" rx="6" fill="var(--blue2)" stroke="var(--line)"/>
<text x="544" y="76" text-anchor="middle" fill="currentColor" font-size="24">0</text>
<text x="288" y="28" text-anchor="middle" fill="currentColor" font-size="13">1-a.r.</text>
<text x="352" y="28" text-anchor="middle" fill="currentColor" font-size="13">2-a.r.</text>
<text x="416" y="28" text-anchor="middle" fill="currentColor" font-size="13">3-a.r.</text>
<text x="480" y="28" text-anchor="middle" fill="currentColor" font-size="13">4-a.r.</text>
<text x="544" y="28" text-anchor="middle" fill="currentColor" font-size="13">5-a.r.</text>
<line x1="40" y1="112" x2="244" y2="112" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="106" x2="40" y2="118" stroke="currentColor" stroke-width="2"/>
<line x1="244" y1="106" x2="244" y2="118" stroke="currentColor" stroke-width="2"/>
<text x="142" y="140" text-anchor="middle" fill="currentColor" font-size="14">boshidagi nollar —</text>
<text x="142" y="160" text-anchor="middle" fill="currentColor" font-size="14">ahamiyatsiz (4-qoida)</text>
<line x1="260" y1="112" x2="572" y2="112" stroke="var(--blue2)" stroke-width="3"/>
<line x1="260" y1="106" x2="260" y2="118" stroke="var(--blue2)" stroke-width="3"/>
<line x1="572" y1="106" x2="572" y2="118" stroke="var(--blue2)" stroke-width="3"/>
<text x="416" y="140" text-anchor="middle" fill="currentColor" font-size="14">5 ta ahamiyatli raqam:</text>
<text x="416" y="160" text-anchor="middle" fill="currentColor" font-size="14">o'rtadagi 0 (2-qoida), oxiridagi 00 (5-qoida)</text>
</svg><figcaption>0,0040300 sonida 5 ta ahamiyatli raqam bor. Boshidagi nollar faqat o'rin ko'rsatadi.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Ahamiyatli raqamlar sonini aniqlang: a) 72 301; b) 5,038; d) 0,0040300; e) 0,60.
<ol class="steps">
<li>a) 72 301: birinchi a.r. — 7. 7, 2, 3, 1 — noldan farqli (1-qoida), ular orasidagi 0 — ahamiyatli (2-qoida). Jami 5 ta.</li>
<li>b) 5,038: 5, 3, 8 ahamiyatli, orasidagi 0 ham (2-qoida). Jami 4 ta.</li>
<li>d) 0,0040300: boshidagi uchta 0 ahamiyatsiz (4-qoida); 4, 3 (1-qoida), ular orasidagi 0 (2-qoida), oxiridagi 00 (5-qoida) ahamiyatli. Jami 5 ta.</li>
<li>e) 0,60: boshidagi 0 ahamiyatsiz, 6 va undan keyingi 0 ahamiyatli. Jami 2 ta.</li>
</ol>
<p><b>Javob:</b> 5; 4; 5; 2.</p></div>
<h3>Oxiridagi nollar — eng nozik joy</h3>
<p>Butun sonning oxiridagi nollar haqida alohida gaplashamiz. 49 000 sonida nechta ahamiyatli raqam bor? Javob: <b>bu son qanday hosil bo'lganiga bog'liq</b>.</p>
<table class="tbl">
<tr><th>Aniq son</th><th>Qanday yaxlitlangan</th><th>Natija</th><th>A.r. soni</th></tr>
<tr><td>49 372</td><td>minglargacha</td><td>49 000</td><td>2</td></tr>
<tr><td>49 016</td><td>yuzlargacha</td><td>49 000</td><td>3</td></tr>
<tr><td>48 996</td><td>o'nlargacha</td><td>49 000</td><td>4</td></tr>
<tr><td>49 000,2</td><td>butun songacha</td><td>49 000</td><td>5</td></tr>
</table>
<p>Ko'rinib turibdiki, yozuv bir xil — 49 000, lekin undagi nollarning «ma'nosi» har xil. Yuzlargacha yaxlitlanganda yuzlar xonasidagi 0 haqiqiy, o'lchab topilgan raqam; o'nlar va birlardagi nollar esa shunchaki o'rin to'ldiruvchi. Shuning uchun «49 000 da nechta a.r. bor?» degan savolga aniqlik darajasi aytilmasa, bir ma'noli javob berib bo'lmaydi.</p>
<p>O'nli kasrda esa vaziyat oddiyroq: <b>kasr qismining oxiridagi nollar doim ahamiyatli</b> (5-qoida). Chunki ularni yozishdan boshqa maqsad yo'q — agar aniqlik bo'lmaganida, ular shunchaki yozilmas edi. 1,60 m deb yozilgan bo'y «santimetrgacha aniq o'lchangan» degani, 1,6 m esa faqat «detsimetrgacha».</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> «Nollar hech qachon ahamiyatli emas» deb o'ylash. Aslida faqat <b>boshidagi</b> nollar doim ahamiyatsiz. O'rtadagi nollar (100 009, 5,038) doim ahamiyatli, kasr oxiridagi nollar (1,60) ham ahamiyatli.</div>

<h3>Ahamiyatli raqamgacha yaxlitlash: katta va kichik sonlar</h3>
<div class="box rule"><b>Qoida.</b> Sonni <i>n</i> ta ahamiyatli raqamgacha yaxlitlash uchun:
<ol>
<li>chapdan noldan farqli birinchi raqamni toping va undan boshlab <i>n</i> ta raqamni sanang — <i>n</i>-ahamiyatli raqam saqlanadigan oxirgi raqam bo'ladi;</li>
<li>undan o'ngdagi bitta raqamga qarang: 5 yoki undan katta bo'lsa — ko'pi bilan, 5 dan kichik bo'lsa — kami bilan yaxlitlang;</li>
<li>butun qismdagi qolgan raqamlar o'rniga nollar yozing (o'rin to'ldiruvchilar), kasr qismidagi qolgan raqamlarni tashlab yuboring.</li>
</ol></div>
<p>Aslida bu — oldingi qoidaning o'zi. Faqat «qaysi xonagacha» degan savolga javobni son o'zi beradi: birinchi a.r. qayerda tursa, sanash o'shandan boshlanadi.</p>
<div class="box ex"><b>8-misol (katta son).</b> Sanjar aka avtomobilni 128 175 200 so'mga sotib oldi. Narxni a) 3 ta a.r. gacha, b) 4 ta a.r. gacha yaxlitlang.
<ol class="steps">
<li>a) 1-a.r. — 1, 2-a.r. — 2, 3-a.r. — 8 (millionlar xonasi). Undan keyingi raqam — 1 (&lt; 5) → kami bilan.</li>
<li>8 o'zgarmaydi, qolgan raqamlar o'rniga nollar: 128 000 000 so'm.</li>
<li>b) 4-a.r. — 1 (yuz minglar xonasi). Undan keyingi raqam — 7 (≥ 5) → ko'pi bilan: 1 → 2. Natija: 128 200 000 so'm.</li>
</ol>
<p><b>Javob:</b> 128 000 000 so'm (3 ta a.r.), 128 200 000 so'm (4 ta a.r.).</p></div>
<div class="box ex"><b>9-misol (kichik son).</b> a) 0,008101 ni 3 ta a.r. gacha; b) 60 220 ni 2 ta a.r. gacha; d) 89,950 ni 3 ta a.r. gacha yaxlitlang.
<ol class="steps">
<li>a) Birinchi a.r. — 8 (mingdan birlar xonasi). 3-a.r. — 0 (yuz mingdan birlar xonasi: 8, 1, 0). Undan keyingi raqam 1 (&lt; 5) → kami bilan. Natija: 0,00810. Oxiridagi 0 — uchinchi a.r., uni tashlamaymiz!</li>
<li>b) 60 220: 1-a.r. — 6, 2-a.r. — 0. Undan keyingi raqam — 2 (&lt; 5). Natija: 60 000. Uchta nol — o'rin to'ldiruvchi (ularsiz son 60 bo'lib qolardi).</li>
<li>d) 89,950: 3-a.r. — 9 (o'ndan birlar xonasi). Keyingi raqam — 5 → ko'pi bilan. 89,9 + 0,1 = 90,0. Natija: 90,0 (uchta a.r.: 9, 0, 0).</li>
</ol>
<p><b>Javob:</b> 0,00810; 60 000; 90,0.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 0,008101 ni 3 ta a.r. gacha yaxlitlab «0,008» yozish. Bu yerda faqat 1 ta a.r. qoldi! Boshidagi nollar sanalmaydi: 0,00<b>810</b> — uchta a.r. Yana bir xato: 60 220 ni 2 ta a.r. gacha yaxlitlab «60» yozish — o'rin to'ldiruvchi nollar unutilgan.</div>
<div class="box ex"><b>10-misol.</b> 2023-yil noyabr oyida Toshkentga 2 472 650 kishi kelib-ketgan. Bir kunda o'rtacha nechta kishi kelib-ketgan? 3 ta a.r. gacha yaxlitlang.
<ol class="steps">
<li>Noyabrda 30 kun bor: 2 472 650 ÷ 30 = 82 421,666...</li>
<li>3-a.r. — 4 (yuzlar xonasi), undan keyingi raqam — 2 (&lt; 5) → kami bilan.</li>
<li>Natija: 82 400.</li>
</ol>
<p><b>Javob:</b> kuniga taxminan 82 400 kishi.</p></div>

<h3>Yaxlitlash xatoligi va aniq qiymatning chegaralari</h3>
<div class="box def"><b>Ta'rif.</b> <b>Yaxlitlash xatoligi</b> — aniq qiymat bilan yaxlitlangan qiymat orasidagi farq (kattasidan kichigini ayiramiz).</div>
<p>Masalan, 4 738 ≈ 4 700 (yuzlikkacha) bo'lsa, xatolik 4 738 − 4 700 = 38. Minglikkacha yaxlitlasak, 4 738 ≈ 5 000, xatolik 5 000 − 4 738 = 262. Aniqlik darajasi qanchalik kichik bo'lsa (yuzlik, o'nlik...), xatolik ham shunchalik kichik bo'ladi.</p>
<div class="box rule"><b>Qoida.</b> Yaxlitlash xatoligi hech qachon aniqlik birligining <b>yarmidan</b> oshmaydi. O'nlikkacha yaxlitlansa — xatolik ko'pi bilan 5, yuzdan birgacha — ko'pi bilan 0,005.</div>
<p>Bu qoidadan muhim natija kelib chiqadi: yaxlitlangan qiymatni bilsak, aniq qiymat qaysi oraliqda yotganini aytib bera olamiz.</p>
<div class="box ex"><b>11-misol.</b> Yusuf qalam diametrini 0,1 mm aniqlikdagi shtangensirkul bilan o'lchab, 6 mm (butun songacha yaxlitlangan) deb yozdi. Shtangensirkuldagi qiymatning a) eng kattasi, b) eng kichigi qancha bo'lishi mumkin?
<ol class="steps">
<li>Butun songacha yaxlitlanganda 6 ga aylanadigan sonlar: 5,5 dan (u ham kiradi) 6,5 gacha (u kirmaydi, chunki 6,5 → 7).</li>
<li>Shtangensirkul verguldan keyin bitta raqam ko'rsatadi: 5,5; 5,6; ...; 6,4.</li>
<li>Eng kattasi 6,4 mm (6,5 bo'lsa 7 ga yaxlitlanardi), eng kichigi 5,5 mm (5,4 bo'lsa 5 ga yaxlitlanardi).</li>
</ol>
<p><b>Javob:</b> a) 6,4 mm; b) 5,5 mm.</p></div>
<div class="box ex"><b>12-misol.</b> 2023-yilda Samarqand shahri aholisi 573 200 nafar (yuzlar xonasigacha yaxlitlangan) edi. Aholi sonining eng katta va eng kichik mumkin qiymatlarini toping.
<ol class="steps">
<li>Yuzlikkacha yaxlitlanganda 573 200 bo'ladigan butun sonlar: 573 150 dan 573 249 gacha.</li>
<li>573 150 → o'nlar raqami 5 → yuqoriga → 573 200 (mos keladi). 573 149 → 573 100 (mos kelmaydi).</li>
<li>573 249 → o'nlar raqami 4 → pastga → 573 200 (mos keladi). 573 250 → 573 300 (mos kelmaydi).</li>
</ol>
<p><b>Javob:</b> eng kattasi 573 249, eng kichigi 573 150.</p></div>
<p>Yaxlitlash xatoliklari hisob-kitobda <b>yig'ilib</b> borishi mumkin. Agar 10 ta mahsulot narxini har birini mingtagacha yaxlitlab qo'shsangiz, har biridagi xatolik 500 so'mgacha bo'ladi va jami xatolik 5 000 so'mgacha yetishi mumkin. Shuning uchun aniq hisob kerak bo'lsa, <b>avval hisoblang, oxirida bir marta yaxlitlang</b>.</p>

<h3>Ketma-ket yaxlitlash — sezilmas, lekin xavfli tuzoq</h3>
<p>Ba'zi o'quvchilar sonni «bosqichma-bosqich» yaxlitlaydi: avval o'nlikkacha, keyin natijani yuzlikkacha, keyin minglikkacha. Bu mantiqli ko'rinadi, lekin ko'pincha <b>noto'g'ri natija</b> beradi.</p>
<div class="box ex"><b>13-misol.</b> O'quvchi 5 610 475 ni minglikkacha shunday yaxlitladi: 5 610 475 → 5 610 480 (o'nlik) → 5 610 500 (yuzlik) → 5 611 000 (minglik). To'g'rimi?
<ol class="steps">
<li>To'g'ri usul: minglar xonasida 0, undan keyingi bitta raqam — yuzlar xonasidagi 4.</li>
<li>4 &lt; 5 → kami bilan: 5 610 475 $\approx$ 5 610 000.</li>
<li>O'quvchining xatosi: birinchi bosqichda 5 «paydo bo'ldi» (75 → 80), keyin u 500 ga, so'ng 1000 ga «surildi». Har bir bosqichda son biroz kattalashdi va oxirida noto'g'ri tomonga o'tib ketdi.</li>
</ol>
<p><b>Javob:</b> yo'q, to'g'ri natija — 5 610 000.</p></div>
<div class="box ex"><b>14-misol.</b> 2,45 ni butun songacha yaxlitlang.
<ol class="steps">
<li>Ketma-ket (noto'g'ri): 2,45 → 2,5 (o'ndan birgacha) → 3 (butun).</li>
<li>To'g'ri: birlar xonasida 2, undan keyingi raqam — 4 (&lt; 5) → kami bilan: 2.</li>
<li>Tekshiruv sonlar o'qida: 2,45 soni 2 ga (0,45 masofa) 3 ga qaraganda (0,55 masofa) yaqinroq. Demak, javob 2.</li>
</ol>
<p><b>Javob:</b> 2.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ketma-ket yaxlitlash. Har doim <b>asl son</b>dan to'g'ridan-to'g'ri kerakli xonagacha bir marta yaxlitlang. Belgilangan xonadan keyingi <b>faqat bitta</b> raqam hal qiladi, qolganlari ahamiyatsiz.</div>

<h3>Hayotda yaxlitlash: qachon yuqoriga, qachon pastga?</h3>
<p>Matematik qoida «5 va undan katta — yuqoriga». Lekin hayotiy masalada ba'zan mazmun boshqacha talab qiladi:</p>
<ul>
<li><b>Avtobuslar, qutilar, idishlar.</b> 1 210 o'quvchi 40 o'rinli avtobuslarga o'tirishi kerak: 1 210 ÷ 40 = 30,25. Qoida bo'yicha 30 chiqadi, lekin 30 ta avtobusga 1 200 kishi sig'adi, 10 kishi qolib ketadi! Javob — <b>31</b> avtobus. Bunday masalalarda doim yuqoriga yaxlitlanadi.</li>
<li><b>Nechta to'liq narsa chiqadi?</b> 100 000 so'mga 30 000 so'mlik kitobdan nechta olish mumkin? 100 000 ÷ 30 000 = 3,33... — 3 ta. Bu yerda «yuqoriga» degan narsa yo'q: to'rtinchisiga pul yetmaydi. Doim pastga yaxlitlanadi.</li>
<li><b>Narxlar.</b> Do'konda narxlar ko'pincha yuz so'mgacha yoki ming so'mgacha yaxlitlanadi. Kassa chekida esa aniq summa turadi.</li>
<li><b>Statistika.</b> Gazetalarda aholi soni, ishlab chiqarish hajmi 2–3 ta ahamiyatli raqam bilan beriladi: «aholi 37,5 million», «hosil 3,2 million tonna».</li>
<li><b>Fan va texnika.</b> O'lchash natijasini yozganda ahamiyatli raqamlar asbobning aniqligini ko'rsatadi. 1,60 m — santimetrgacha o'lchangan, 1,6 m — faqat detsimetrgacha.</li>
<li><b>Tibbiyot.</b> Dori dozasini hisoblashda yaxlitlash juda ehtiyotkorlik bilan bajariladi — xatolik sog'liqqa ta'sir qilishi mumkin.</li>
</ul>
<div class="box ex"><b>15-misol.</b> Lola 8 quti sharbat (har biri 1,08 kg) va 3 qadoq sariyog' (har biri 0,25 kg) sotib oldi. Xaridning umumiy massasini a) kilogrammgacha, b) grammgacha aniqlikda toping.
<ol class="steps">
<li>Avval aniq hisoblaymiz: 8 · 1,08 = 8,64 kg; 3 · 0,25 = 0,75 kg; jami 8,64 + 0,75 = 9,39 kg.</li>
<li>a) Kilogrammgacha: birlar xonasida 9, keyingi raqam 3 (&lt; 5) → 9 kg.</li>
<li>b) Grammgacha: 1 g = 0,001 kg, demak mingdan birgacha: 9,390 kg = 9 390 g.</li>
</ol>
<p><b>Javob:</b> a) 9 kg; b) 9 390 g.</p></div>
<div class="box fact"><b>Tarixdan.</b> Samarqanddagi Mirzo Ulug'bek rasadxonasida ishlagan buyuk olim G'iyosiddin Jamshid al-Koshiy 1424-yilda yozgan «Aylana haqida risola» asarida $\pi$ sonini verguldan keyin 16 ta xonagacha to'g'ri hisoblagan. Bu natija keyingi taxminan 150 yil davomida dunyoda eng aniq hisob bo'lib qoldi. Al-Koshiy hisoblash davomida nechta raqamni saqlash kerakligini, ya'ni yaxlitlash xatoligi oxirgi natijaga ta'sir qilmasligi uchun qanday aniqlikda ishlash zarurligini oldindan aniqlab olgan — bu bugungi «ahamiyatli raqamlar» g'oyasiga juda yaqin.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Kompyuterlarda va ba'zi buxgalteriya hisoblarida o'rta nuqtani yaxlitlashning boshqa usuli ham ishlatiladi — «juftga yaxlitlash»: o'rta nuqta eng yaqin <b>juft</b> raqamga yaxlitlanadi (2,5 → 2, 3,5 → 4). Ko'p sonlar qo'shilganda xatoliklar bir tomonga yig'ilib qolmasligi uchun shunday qilinadi. Maktab matematikasida esa biz doim «5 — yuqoriga» qoidasidan foydalanamiz.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Yaxlitlash</b> — sonni berilgan aniqlik darajasidagi eng yaqin «qulay» son bilan almashtirish. Yozuv: $\approx$ yoki «=» + qavsda aniqlik darajasi.</li>
<li><b>Asosiy qoida:</b> belgilangan xonadan keyingi <b>bitta</b> raqamga qarang: 5–9 → ko'pi bilan (raqam 1 ga oshadi), 0–4 → kami bilan (raqam o'zgarmaydi).</li>
<li>Butun qismda tashlangan raqamlar o'rniga <b>nollar</b> yoziladi, kasr qismida ular <b>tashlab yuboriladi</b>.</li>
<li><b>9 ni yaxlitlash:</b> 9 → 0, chapdagi raqam 1 ga oshadi; natijadagi nollar aniqlikni ko'rsatadi: 2,996 $\approx$ 3,00.</li>
<li><b>Ahamiyatli raqamlar</b> noldan farqli birinchi raqamdan boshlab sanaladi. Boshidagi nollar — ahamiyatsiz; o'rtadagi nollar — ahamiyatli; kasr oxiridagi nollar — ahamiyatli; butun son oxiridagi nollar — yaxlitlashga bog'liq.</li>
<li><b>n ta a.r. gacha yaxlitlash:</b> n-a.r. dan keyingi raqamga qarab, odatdagi qoida qo'llanadi; o'rin to'ldiruvchi nollar unutilmaydi.</li>
<li><b>Yaxlitlash xatoligi</b> aniqlik birligining yarmidan oshmaydi; shundan aniq qiymatning chegaralari topiladi (6 mm butungacha → 5,5 ≤ x &lt; 6,5).</li>
<li><b>Ketma-ket yaxlitlamang!</b> Har doim asl sondan bir marta yaxlitlang: 2,45 ≈ 2, 3 emas.</li>
<li>Hayotiy masalada mazmunga qarang: avtobus, quti kabi masalalarda yuqoriga, «nechta to'liq narsa» masalalarida pastga yaxlitlanadi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`7 386 sonini eng yaqin a) o'nlikkacha, b) yuzlikkacha, d) minglikkacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>a) O'nlar xonasida 8, undan keyingi raqam 6 (≥ 5) → ko'pi bilan: 7 390.</li><li>b) Yuzlar xonasida 3, keyingi raqam 8 (≥ 5) → ko'pi bilan: 7 400.</li><li>d) Minglar xonasida 7, keyingi raqam 3 (&lt; 5) → kami bilan: 7 000.</li></ol><p>Har safar faqat belgilangan xonadan keyingi bitta raqamga qaradik, qolganlari nolga aylandi.</p>`,
      a: String.raw`7 390; 7 400; 7 000`
    },
    {
      q: String.raw`2022-yilda O'zbekistonda 932 192 nafar bola tug'ilgan. Bu sonni a) o'nlargacha, b) yuzlargacha, d) o'n minglargacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>a) O'nlar xonasida 9, keyingi raqam 2 (&lt; 5) → 932 190.</li><li>b) Yuzlar xonasida 1, keyingi raqam 9 (≥ 5) → 1 → 2: 932 200.</li><li>d) O'n minglar xonasida 3, keyingi raqam (minglar) 2 (&lt; 5) → 930 000.</li></ol>`,
      a: String.raw`932 190; 932 200; 930 000`
    },
    {
      q: String.raw`8,4695 ni a) butun songacha, b) o'ndan birgacha, d) yuzdan birgacha, e) mingdan birgacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>a) Birlar: 8, keyingi raqam 4 → 8.</li><li>b) O'ndan birlar: 4, keyingi raqam 6 → 8,5.</li><li>d) Yuzdan birlar: 6, keyingi raqam 9 → 8,47.</li><li>e) Mingdan birlar: 9, keyingi raqam 5 → 9 + 1 = 10: 0 yozamiz, 1 ni chapga o'tkazamiz → 8,470.</li></ol><p>e) bandda oxirgi 0 ni o'chirmaymiz: u mingdan birgacha aniqlikni ko'rsatadi.</p>`,
      a: String.raw`8; 8,5; 8,47; 8,470`
    },
    {
      q: String.raw`a) 2,996 ni yuzdan birgacha; b) 0,0997 ni mingdan birgacha; d) 19,97 ni o'ndan birgacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>a) Yuzdan birlarda 9, keyingi raqam 6 → 2,99 + 0,01 = 3,00.</li><li>b) Mingdan birlarda 9, keyingi raqam 7 → 0,099 + 0,001 = 0,100.</li><li>d) O'ndan birlarda 9, keyingi raqam 7 → 19,9 + 0,1 = 20,0.</li></ol><p>Barcha holatda 9 «zanjir» hosil qildi. Natijadagi nollar aniqlikni ko'rsatadi, ularni tashlab yubormaymiz.</p>`,
      a: String.raw`3,00; 0,100; 20,0`
    },
    {
      q: String.raw`Ahamiyatli raqamlar sonini toping: a) 72 301; b) 5,038; d) 0,0040300; e) 0,60.`,
      steps: String.raw`<ol class="steps"><li>a) 7, 2, 3, 1 va ular orasidagi 0 → 5 ta.</li><li>b) 5, 0, 3, 8 → 4 ta (o'rtadagi 0 ahamiyatli).</li><li>d) Boshidagi 0,00 ahamiyatsiz; 4, 0, 3, 0, 0 → 5 ta.</li><li>e) Boshidagi 0 ahamiyatsiz; 6 va oxiridagi 0 → 2 ta.</li></ol>`,
      a: String.raw`5; 4; 5; 2`
    },
    {
      q: String.raw`Yaxlitlang: a) 60 220 ni 2 ta a.r. gacha; b) 0,008101 ni 3 ta a.r. gacha; d) 89,950 ni 3 ta a.r. gacha.`,
      steps: String.raw`<ol class="steps"><li>a) 2-a.r. — 0 (minglar xonasi), keyingi raqam 2 → kami bilan: 60 000.</li><li>b) 1-a.r. — 8, 3-a.r. — 0; keyingi raqam 1 → kami bilan: 0,00810.</li><li>d) 3-a.r. — 9 (o'ndan birlar), keyingi raqam 5 → ko'pi bilan: 89,9 + 0,1 = 90,0.</li></ol>`,
      a: String.raw`60 000; 0,00810; 90,0`
    },
    {
      q: String.raw`O'quvchi 5 610 475 ni minglikkacha ketma-ket yaxlitladi: 5 610 480 → 5 610 500 → 5 611 000. Natija to'g'rimi? To'g'ri javobni toping.`,
      steps: String.raw`<ol class="steps"><li>Minglar xonasida 0. Undan keyingi bitta raqam — yuzlar xonasidagi 4.</li><li>4 &lt; 5 → kami bilan: 5 610 000.</li><li>O'quvchi ketma-ket yaxlitlab, sonni har safar biroz kattalashtirdi va noto'g'ri natijaga keldi.</li></ol>`,
      a: String.raw`Yo'q; 5 610 000`
    },
    {
      q: String.raw`Tohir soatga 1 734 500 so'm to'ladi. Narxni a) 3 ta a.r. gacha, b) 4 ta a.r. gacha yaxlitlang va har bir holatdagi yaxlitlash xatoligini toping.`,
      steps: String.raw`<ol class="steps"><li>a) 3-a.r. — 3 (o'n minglar), keyingi raqam 4 → kami bilan: 1 730 000. Xatolik: 1 734 500 − 1 730 000 = 4 500 so'm.</li><li>b) 4-a.r. — 4 (minglar), keyingi raqam 5 → ko'pi bilan: 1 735 000. Xatolik: 1 735 000 − 1 734 500 = 500 so'm.</li></ol><p>Ahamiyatli raqamlar ko'p bo'lsa, xatolik kichik bo'ladi.</p>`,
      a: String.raw`1 730 000 (xatolik 4 500); 1 735 000 (xatolik 500)`
    },
    {
      q: String.raw`Jamshid tanga qalinligini 0,01 mm aniqlikdagi mikrometr bilan o'lchab, 1,6 mm (o'ndan birgacha yaxlitlangan) deb yozdi. Mikrometrdagi qiymatning eng kattasi va eng kichigi qancha bo'lishi mumkin?`,
      steps: String.raw`<ol class="steps"><li>O'ndan birgacha yaxlitlanganda 1,6 bo'ladigan sonlar: 1,55 ≤ x &lt; 1,65.</li><li>Mikrometr verguldan keyin 2 ta raqam ko'rsatadi. Eng kattasi 1,64 (1,65 → 1,7 bo'lardi).</li><li>Eng kichigi 1,55 (1,55 → 1,6, 1,54 esa 1,5 bo'lardi).</li></ol>`,
      a: String.raw`eng katta 1,64 mm; eng kichik 1,55 mm`
    },
    {
      q: String.raw`Toshkentga noyabr oyida (30 kun) 2 472 650 kishi kelib-ketgan. Bir kunda o'rtacha nechta kishi kelib-ketgan? 3 ta a.r. gacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>2 472 650 ÷ 30 = 82 421,666...</li><li>3-a.r. — 4 (yuzlar), keyingi raqam 2 → kami bilan.</li><li>Natija: 82 400.</li></ol><p>Avval aniq hisobladik, faqat oxirida bir marta yaxlitladik.</p>`,
      a: String.raw`82 400`
    },
    {
      q: String.raw`Ikki to'g'ri to'rtburchak qog'oz bilan qoplanadi: birinchisi 3,85 dm × 2,07 dm, ikkinchisi 29,90 dm × 0,735 dm. Jami qog'oz yuzini a) dm² gacha, b) cm² gacha aniqlikda toping (1 dm² = 100 cm²).`,
      steps: String.raw`<ol class="steps"><li>3,85 · 2,07 = 7,9695 dm²; 29,90 · 0,735 = 21,9765 dm².</li><li>Jami: 7,9695 + 21,9765 = 29,946 dm².</li><li>a) Butun dm² gacha: birlar xonasida 9, keyingi raqam 9 → 29 + 1 = 30 dm².</li><li>b) 29,946 dm² = 2 994,6 cm² → butun songacha: 2 995 cm².</li></ol>`,
      a: String.raw`30 dm²; 2 995 cm²`
    }
  ],
  homework: [
    { q: String.raw`4 738 ni eng yaqin o'nlikkacha yaxlitlang.`, a: ["4740"], hint: String.raw`Birlar xonasidagi raqamga qarang.` },
    { q: String.raw`4 738 ni eng yaqin yuzlikkacha yaxlitlang.`, a: ["4700"], hint: String.raw`O'nlar xonasidagi raqam hal qiladi.` },
    { q: String.raw`4 738 ni eng yaqin minglikkacha yaxlitlang.`, a: ["5000"] },
    { q: String.raw`932 192 ni eng yaqin o'n minglikkacha yaxlitlang.`, a: ["930000"], hint: String.raw`Minglar xonasidagi raqamga qarang.` },
    { q: String.raw`3 499 ni eng yaqin yuzlikkacha yaxlitlang.`, a: ["3500"], hint: String.raw`Faqat o'nlar xonasidagi bitta raqamga qarang.` },
    { q: String.raw`995 ni eng yaqin o'nlikkacha yaxlitlang.`, a: ["1000"], hint: String.raw`9 ga 1 qo'shilsa, zanjir hosil bo'ladi.` },
    { q: String.raw`23,69 ni o'ndan birgacha yaxlitlang.`, a: ["23.7"] },
    { q: String.raw`10,7543 ni yuzdan birgacha yaxlitlang.`, a: ["10.75"] },
    { q: String.raw`17,92653 ni mingdan birgacha yaxlitlang.`, a: ["17.927"] },
    { q: String.raw`0,04025 ni mingdan birgacha yaxlitlang. Javobni verguldan keyin aynan 3 ta raqam bilan yozing.`, a: ["0.040"], hint: String.raw`Oxiridagi nol aniqlikni ko'rsatadi — uni ham yozing.` },
    { q: String.raw`2,9968 ni yuzdan birgacha yaxlitlang. Javobni verguldan keyin aynan 2 ta raqam bilan yozing.`, a: ["3.00"], hint: String.raw`Ikkita 9 ketma-ket turibdi — zanjirni kuzating.` },
    { q: String.raw`9,00350 ni mingdan birgacha yaxlitlang. Javobni verguldan keyin aynan 3 ta raqam bilan yozing.`, a: ["9.004"] },
    { q: String.raw`18,471984 ni verguldan keyingi 4 ta xonagacha yaxlitlang. Javobni verguldan keyin aynan 4 ta raqam bilan yozing.`, a: ["18.4720"], hint: String.raw`O'n mingdan birlar xonasidagi 9 ga 1 qo'shiladi.` },
    { q: String.raw`4 738 ni yuzlikkacha yaxlitlaganda yaxlitlash xatoligi qancha bo'ladi?`, a: ["38"], hint: String.raw`Aniq son bilan yaxlitlangan son orasidagi farqni toping.` },
    { q: String.raw`0,04005 sonida nechta ahamiyatli raqam bor?`, a: ["4"] },
    { q: String.raw`0,0249080 sonida nechta ahamiyatli raqam bor?`, a: ["6"], hint: String.raw`Boshidagi nollar sanalmaydi, kasr oxiridagi nol sanaladi.` },
    { q: String.raw`301 000 soni yuzlar xonasigacha yaxlitlangan. Unda nechta ahamiyatli raqam bor?`, a: ["4"], hint: String.raw`Yuzlar xonasigacha bo'lgan raqamlar ahamiyatli, undan keyingilar — o'rin to'ldiruvchi.` },
    { q: String.raw`0,0392 ni 1 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["0.04"] },
    { q: String.raw`69 352 ni 3 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["69400"] },
    { q: String.raw`13,047 ni 3 ta ahamiyatli raqamgacha yaxlitlang. Javobni aynan 3 ta ahamiyatli raqam bilan yozing.`, a: ["13.0"], hint: String.raw`3-a.r. o'ndan birlar xonasida turibdi.` },
    { q: String.raw`89,9999 ni 4 ta ahamiyatli raqamgacha yaxlitlang. Javobni aynan 4 ta ahamiyatli raqam bilan yozing.`, a: ["90.00"] },
    { q: String.raw`0,070185 ni 3 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["0.0702"] },
    { q: String.raw`$\frac{6}{7}$ ni o'nli kasrga aylantiring va 4 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["0.8571"] },
    { q: String.raw`$(-13) \cdot [(-17) + (-12)]$ ni hisoblang va javobni eng yaqin o'nlikkacha yaxlitlang.`, a: ["380"] },
    { q: String.raw`$-4{,}937 + (-23{,}025)$ ni hisoblang va javobni 3 ta ahamiyatli raqamgacha yaxlitlang (aynan 3 ta a.r. bilan yozing).`, a: ["-28.0", "−28.0"], hint: String.raw`Avval yig'indini toping, keyin 3-a.r. dan keyingi raqamga qarang.` },
    { q: String.raw`5 610 475 ni minglikkacha to'g'ri (bir martada) yaxlitlang.`, a: ["5610000"], hint: String.raw`Ketma-ket yaxlitlamang: faqat yuzlar xonasidagi raqamga qarang.` },
    { q: String.raw`Suv omborining sig'imi 27 800 000 m³. Bu sig'imni eng yaqin million m³ gacha yaxlitlang (javobni m³ da butun son bilan yozing).`, a: ["28000000"] },
    { q: String.raw`Lola 8 quti sharbat (har biri 1,08 kg) va 3 qadoq sariyog' (har biri 0,25 kg) sotib oldi. Xaridning umumiy massasini kilogrammgacha aniqlikda toping (kg da).`, a: ["9"], hint: String.raw`Avval aniq massani hisoblang, oxirida yaxlitlang.` },
    { q: String.raw`Tohir soatga 1 734 500 so'm sarfladi. Narxni 3 ta ahamiyatli raqamgacha yaxlitlang (so'mda).`, a: ["1730000"] },
    { q: String.raw`Uyning yuzi 84,5 m², narxi 725 000 000 so'm. 1 m² narxini eng yaqin butun so'mgacha yaxlitlang.`, a: ["8579882"], hint: String.raw`Narxni yuzga bo'ling.` },
    { q: String.raw`Jamshid tanga qalinligini 0,01 mm aniqlikdagi mikrometr bilan o'lchab, 1,6 mm (o'ndan birgacha yaxlitlangan) deb yozdi. Mikrometrdagi qiymatning eng kattasi necha mm bo'lishi mumkin?`, a: ["1.64"], hint: String.raw`1,65 qaysi songa yaxlitlanishini tekshiring.` },
    { q: String.raw`2023-yilda Samarqand shahri aholisi 573 200 nafar (yuzlar xonasigacha yaxlitlangan) edi. Aholi sonining eng kichik mumkin qiymatini toping.`, a: ["573150"] },
    { q: String.raw`Xorazm viloyatining maydoni 6050 km², aholisi 1 958 200 nafar. 1 km² ga o'rtacha nechta kishi to'g'ri keladi? Javobni 3 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["324"] },
    { q: String.raw`1 210 nafar o'quvchi sayohatga chiqadi. Har bir avtobusga 40 nafar o'quvchi sig'adi. Eng kamida nechta avtobus kerak?`, a: ["31"], hint: String.raw`Bu masalada mazmunga qarab yaxlitlang: hech kim qolib ketmasligi kerak.` },
    { q: String.raw`2024-yilda Toshkent aholisi 3 040 000 nafar atrofida, shahar maydoni 428,91 km². Aholi zichligini (1 km² dagi odamlar sonini) toping va 2 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["7100"] },
    { q: String.raw`Shaharda shaxsiy avtomobillar soni 2022-yilda 504 160 ta, 2023-yilda 502 187 ta edi. Kamayishni toping va 3 ta ahamiyatli raqamgacha yaxlitlang.`, a: ["1970"] },
    { q: String.raw`★ Natural son o'nlikkacha yaxlitlanganda 3 650, yuzlikkacha yaxlitlanganda 3 700 bo'ladi. Bu sonning eng kichik mumkin qiymatini toping.`, a: ["3650"], hint: String.raw`Ikkala shartni qanoatlantiradigan oraliqlarning umumiy qismini toping.` },
    { q: String.raw`★ Nechta natural son yuzlikkacha yaxlitlanganda 500 ga teng bo'ladi, lekin o'nlikkacha yaxlitlanganda 500 ga teng bo'lmaydi?`, a: ["90"], hint: String.raw`Avval yuzlikkacha 500 bo'ladigan sonlar oralig'ini, keyin o'nlikkacha 500 bo'ladiganlarini toping.` },
    { q: String.raw`★ Nechta natural son to'g'ridan-to'g'ri yuzlikkacha yaxlitlanganda 300 ga teng bo'ladi, lekin avval o'nlikkacha, so'ng natijani yuzlikkacha (ketma-ket) yaxlitlasak 400 ga teng bo'ladi?`, a: ["5"], hint: String.raw`O'nlikkacha yaxlitlangan natija qanday bo'lsa, u keyin 400 ga yaxlitlanadi?` },
    { q: String.raw`★ Son 3 ta ahamiyatli raqamgacha yaxlitlanganda 0,0506 hosil bo'ldi. Agar bu son verguldan keyin aynan 5 ta raqamga ega o'nli kasr bo'lsa, uning eng katta mumkin qiymatini toping.`, a: ["0.05064"], hint: String.raw`0,0506 ga yaxlitlanadigan sonlar qaysi oraliqda yotadi?` }
  ],
  test: [
    {
      q: String.raw`4 562 ni eng yaqin yuzlikkacha yaxlitlang.`,
      o: [String.raw`4 500`, String.raw`4 600`, String.raw`4 560`, String.raw`5 000`],
      c: 1,
      e: String.raw`Yuzlar xonasida 5, keyingi raqam 6 (≥ 5) → ko'pi bilan: 4 600.`
    },
    {
      q: String.raw`7,385 ni o'ndan birgacha yaxlitlang.`,
      o: [String.raw`7,3`, String.raw`7,39`, String.raw`7,4`, String.raw`7,38`],
      c: 2,
      e: String.raw`O'ndan birlarda 3, keyingi raqam 8 (≥ 5) → 7,4. Natijada verguldan keyin faqat 1 ta raqam qoladi.`
    },
    {
      q: String.raw`0,00408 sonida nechta ahamiyatli raqam bor?`,
      o: [String.raw`3`, String.raw`5`, String.raw`2`, String.raw`6`],
      c: 0,
      e: String.raw`Boshidagi nollar ahamiyatsiz; 4, o'rtadagi 0 va 8 — jami 3 ta.`
    },
    {
      q: String.raw`2,997 ni yuzdan birgacha yaxlitlang.`,
      o: [String.raw`2,99`, String.raw`3,0`, String.raw`2,90`, String.raw`3,00`],
      c: 3,
      e: String.raw`Yuzdan birlarda 9, keyingi raqam 7 → 2,99 + 0,01 = 3,00. Yuzdan birgacha aniqlik uchun ikkala nol saqlanadi.`
    },
    {
      q: String.raw`0,070185 ni 3 ta ahamiyatli raqamgacha yaxlitlang.`,
      o: [String.raw`0,070`, String.raw`0,0702`, String.raw`0,0701`, String.raw`0,07019`],
      c: 1,
      e: String.raw`A.r.: 7, 0, 1; keyingi raqam 8 → 1 → 2: 0,0702. «0,070» da faqat 2 ta a.r. bor.`
    },
    {
      q: String.raw`1 449 ni yuzlikkacha to'g'ri yaxlitlang.`,
      o: [String.raw`1 500`, String.raw`1 450`, String.raw`1 400`, String.raw`1 000`],
      c: 2,
      e: String.raw`Faqat o'nlar xonasidagi 4 ga qaraymiz → kami bilan: 1 400. 1 500 — ketma-ket yaxlitlash xatosi (1 449 → 1 450 → 1 500).`
    },
    {
      q: String.raw`49 000 soni yuzlar xonasigacha yaxlitlangan. Unda nechta ahamiyatli raqam bor?`,
      o: [String.raw`2`, String.raw`5`, String.raw`3`, String.raw`1`],
      c: 2,
      e: String.raw`Yuzlar xonasigacha bo'lgan raqamlar — 4, 9, 0 — ahamiyatli; o'nlar va birlardagi nollar o'rin to'ldiruvchi. Jami 3 ta.`
    },
    {
      q: String.raw`2023-yilda Samarqand aholisi 573 200 nafar (yuzlar xonasigacha yaxlitlangan) edi. Aholi sonining eng kichik mumkin qiymati qancha?`,
      o: [String.raw`573 150`, String.raw`573 100`, String.raw`573 155`, String.raw`573 249`],
      c: 0,
      e: String.raw`Yuzlikkacha 573 200 ga yaxlitlanadigan sonlar 573 150 dan 573 249 gacha. Eng kichigi 573 150 (573 249 — eng kattasi).`
    },
    {
      q: String.raw`1 210 nafar o'quvchi 40 o'rinli avtobuslarda sayohatga chiqadi. Eng kamida nechta avtobus kerak?`,
      o: [String.raw`30`, String.raw`29`, String.raw`30,25`, String.raw`31`],
      c: 3,
      e: String.raw`1 210 ÷ 40 = 30,25. 30 ta avtobusga 1 200 kishi sig'adi, 10 kishi qoladi. Shuning uchun yuqoriga yaxlitlanadi: 31.`
    },
    {
      q: String.raw`Xorazm viloyatining maydoni 6050 km², aholisi 1 958 200 nafar. 1 km² ga o'rtacha nechta kishi to'g'ri keladi (3 ta a.r. gacha)?`,
      o: [String.raw`323`, String.raw`320`, String.raw`324`, String.raw`323,7`],
      c: 2,
      e: String.raw`1 958 200 ÷ 6050 = 323,669... 3-a.r. — 3, keyingi raqam 6 → 324.`
    }
  ],
  sources: [
    "Matematika 7-sinf, 1-qism (O'zbekiston umumiy o'rta ta'lim maktablari uchun darslik), 3-bob: 3.1 «Sonlarni belgilangan xonasigacha yaxlitlash», 3.2 «Sonlarni belgilangan ahamiyatli raqamgacha yaxlitlash», 66–77-betlar",
    "Matematika 6-sinf, 1-qism (O'zbekiston umumiy o'rta ta'lim maktablari uchun darslik) — o'nli kasrlar va xona birliklari",
    "G'iyosiddin Jamshid al-Koshiy, «Aylana haqida risola» (Ar-risola al-muhitiya), 1424-yil — π sonini 16 ta o'nli xonagacha hisoblash",
    "IEEE 754 — suzuvchi nuqtali arifmetika standarti (o'rta nuqtani juftga yaxlitlash qoidasi)",
    "O'zbekiston Respublikasi Prezidenti huzuridagi Statistika agentligi ma'lumotlari (aholi soni bo'yicha misollar darslikdan olingan)"
  ]
};
