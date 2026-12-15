// 49-dars: Masalalarni tenglama yordamida yechish
export default {
  n: 49,
  title: "Masalalarni tenglama yordamida yechish",
  book: "A7, 104",
  goals: [
    "Bu darsdan keyin siz matnli masalani tenglama yordamida yechishning 6 bosqichini bilasiz va ularni ketma-ket qo'llay olasiz.",
    "Bu darsdan keyin siz \"… ga ko'p\", \"… marta kam\", \"ketma-ket\" kabi so'zlarni harfli ifodaga aylantira olasiz.",
    "Bu darsdan keyin siz sonlar, yosh, harakat, oqim va aralashmaga doir masalalar uchun tenglama tuza olasiz.",
    "Bu darsdan keyin siz kesma (chiziqli) diagramma va jadval yordamida masala shartini tartibga sola olasiz.",
    "Bu darsdan keyin siz topilgan ildizni masala shartiga qo'yib tekshira olasiz va javobning ma'nosini baholay olasiz."
  ],
  theory: String.raw`
<h3>Tenglama — masalaning "matematik tarjimasi"</h3>
<p>Oldingi darslarda biz tenglamalarni yechishni o'rgandik: qavslarni ochdik, o'xshash hadlarni ixchamladik, noma'lum qatnashgan hadlarni bir tomonga, sonlarni ikkinchi tomonga o'tkazdik. Endi eng qiziq qismga keldik: <b>tenglamani o'zimiz tuzamiz</b>. Hayotdagi masalalar hech qachon tayyor tenglama ko'rinishida kelmaydi — ular so'zlar bilan aytiladi: "akasi ukasidan 3 yosh katta", "birinchi qutida ikkinchisidagidan 2 marta ko'p", "qayiq oqim bo'yicha 3 soatda suzdi".</p>
<p>Masalani tenglama yordamida yechish — bu so'zlar tilidan matematika tiliga <b>tarjima qilish</b>. Tarjima to'g'ri bo'lsa, qolgan ish — tenglamani yechish — bizga allaqachon tanish.</p>
<div class="box def"><b>Ta'rif.</b> Masala shartidagi kattaliklar orasidagi bog'lanishni ifodalovchi tenglama masalaning <b>matematik modeli</b> deyiladi.</div>
<p>Nega arifmetik usul (amallarni ketma-ket bajarish) bilan cheklanmaymiz? Oddiy masalalarda arifmetika yetadi. Ammo noma'lum ko'p joyda qatnashsa yoki shart "teskari" aytilgan bo'lsa (natija ma'lum, boshlang'ich qiymat noma'lum), arifmetik mulohaza juda chalkashib ketadi. Tenglama esa noma'lumni xuddi ma'lum sondek ishlatishga imkon beradi: biz uni $x$ deb belgilaymiz va shartni so'zma-so'z yozamiz.</p>
<p>Dars rejasi:</p>
<ol>
<li>Masalani yechishning 6 bosqichi.</li>
<li>So'zlarni harfli ifodaga aylantirish lug'ati.</li>
<li>Kesma diagramma — masalaning "rasmi".</li>
<li>"Oldin — keyin" masalalari va yoshga doir masalalar.</li>
<li>Harakat va oqimga doir masalalar ($s = v \cdot t$).</li>
<li>Aralashma, narx va ballarga doir masalalar.</li>
<li>Sonlarga doir masalalar: ketma-ket sonlar, qoldiqli bo'lish.</li>
<li>Javobni tekshirish va ko'p uchraydigan xatolar.</li>
</ol>

<h3>Masalani yechish 6 bosqichdan iborat</h3>
<p>Darslikda masalani tenglama yordamida yechish jarayoni aniq bosqichlarga bo'lingan. Ularni yod oling — har bir masalada shu "yo'l xaritasi" bo'yicha harakat qilasiz.</p>
<div class="box rule"><b>Qoida.</b> Masalani tenglama yordamida yechish bosqichlari:
<ol>
<li>masala sharti qanday kattaliklar haqida ekanini aniqlash;</li>
<li>bu kattaliklar orasida qanday bog'lanish borligiga e'tibor qaratish;</li>
<li>kattaliklardan qaysilari noma'lum ekanini aniqlash;</li>
<li>noma'lumlardan birini (iloji bo'lsa, kichigini) $x$ harfi bilan belgilash, qolganlarini $x$ orqali ifodalash;</li>
<li>shartdagi bog'lanish asosida tenglama tuzish (bu — masalaning matematik modeli);</li>
<li>tenglamani yechish, so'ng savolga javob berish.</li>
</ol></div>
<p>Oxirgi bosqichga yana bitta odatni qo'shamiz: <b>tekshirish</b>. Topilgan sonni masala <i>shartiga</i> (tenglamaga emas!) qo'yib ko'ramiz — barcha aytilgan gaplar bajarilyaptimi?</p>
<div class="box ex"><b>1-misol.</b> O'ramdan 6 metr ip qirqib olingandan keyin unda dastlabkiga qaraganda 3 marta kam ip qoldi. Dastlab o'ramda necha metr ip bo'lgan?
<ol class="steps">
<li>Kattaliklar: dastlabki ip uzunligi va qolgan ip uzunligi.</li>
<li>Bog'lanish: qolgan ip dastlabkidan 3 marta kam; farqi — qirqilgan 6 metr.</li>
<li>Ikkala uzunlik ham noma'lum. Kichigi — qolgan ip. Uni $x$ metr deb olamiz. Unda dastlab $3x$ metr bo'lgan.</li>
<li>Dastlabki va qolgan ip farqi 6 metr: $3x - x = 6$.</li>
<li>Yechamiz: $2x = 6$, $x = 3$. Dastlab: $3x = 3 \cdot 3 = 9$ metr.</li>
<li>Tekshirish: $9 - 6 = 3$, va $9 : 3 = 3$ — haqiqatan 3 marta kam. ✓</li>
</ol>
<p><b>Javob:</b> 9 metr.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Kichik noma'lumni $x$ deb olish qulay: shunda boshqa kattaliklar $2x$, $3x$, $x + 5$ kabi <i>ko'paytma va yig'indi</i> bo'lib chiqadi, kasrlar ($\frac{x}{3}$) paydo bo'lmaydi.</div>

<h3>So'zlardan harflarga: tarjima lug'ati</h3>
<p>Masaladagi har bir ibora ma'lum bir amalga mos keladi. Quyidagi jadvalda eng ko'p uchraydigan iboralar to'plangan. Bu yerda bir son $x$ ga teng deb olingan.</p>
<table class="tbl">
<tr><th>Masaladagi ibora</th><th>Harfli ifoda</th></tr>
<tr><td>undan 5 ga ko'p (katta, uzun, qimmat)</td><td>$x + 5$</td></tr>
<tr><td>undan 5 ga kam (kichik, qisqa, arzon)</td><td>$x - 5$</td></tr>
<tr><td>undan 3 marta ko'p (katta)</td><td>$3x$</td></tr>
<tr><td>undan 3 marta kam (kichik)</td><td>$\frac{x}{3}$ yoki, $x$ ni kattasiga olsak, kichigi $x$, kattasi $3x$</td></tr>
<tr><td>ikki sonning yig'indisi 40, biri $x$</td><td>ikkinchisi $40 - x$</td></tr>
<tr><td>uchta ketma-ket natural son</td><td>$x$, $x + 1$, $x + 2$</td></tr>
<tr><td>uchta ketma-ket juft (toq) son</td><td>$x$, $x + 2$, $x + 4$</td></tr>
<tr><td>hozir $x$ yosh: $k$ yildan keyin / $k$ yil oldin</td><td>$x + k$ / $x - k$</td></tr>
<tr><td>ikki xonali son: o'nliklar raqami $a$, birliklar raqami $b$</td><td>$10a + b$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Birinchi son ikkinchisidan 4 ta ko'p" degani $x + 4$, "4 marta ko'p" degani esa $4x$. "Ga" — qo'shish yoki ayirish, "marta" — ko'paytirish yoki bo'lish. Bu ikki so'zni adashtirish — eng keng tarqalgan xato.</div>
<div class="box ex"><b>2-misol.</b> Ikki savatda jami 48 ta olma bor. Birinchi savatda ikkinchisidagidan 3 marta ko'p olma bor. Har bir savatda nechtadan olma bor?
<ol class="steps">
<li>Kichigi — ikkinchi savat: unda $x$ ta olma bo'lsin. Birinchisida $3x$ ta.</li>
<li>Jami 48 ta: $x + 3x = 48$.</li>
<li>$4x = 48$, $x = 12$. Birinchisida $3 \cdot 12 = 36$ ta.</li>
<li>Tekshirish: $12 + 36 = 48$ ✓, $36 : 12 = 3$ ✓.</li>
</ol>
<p><b>Javob:</b> 36 ta va 12 ta.</p></div>

<h3>Kesma diagramma — masalaning rasmi</h3>
<p>Shartni tushunishning eng yaxshi usuli — uni chizish. <b>Kesma (chiziqli) diagrammada</b> har bir kattalik to'g'ri to'rtburchak "bo'lak" bilan tasvirlanadi: $x$ — bitta bo'lak, $2x$ — ikkita xuddi shunday bo'lak, $x + 6$ — bitta bo'lak va kichik qo'shimcha. Rasmga qarab tenglamani deyarli "o'qib olish" mumkin.</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Uch guruh ekkan daraxtlar uchun kesma diagramma"><text x="10" y="42" fill="currentColor" font-size="16" font-weight="700">1-guruh</text><rect x="90" y="22" width="90" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="135" y="45" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">x</text><text x="10" y="102" fill="currentColor" font-size="16" font-weight="700">2-guruh</text><rect x="90" y="82" width="90" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="135" y="105" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">x</text><rect x="180" y="82" width="30" height="34" fill="var(--red)" stroke="currentColor" stroke-width="2"/><text x="195" y="105" fill="currentColor" font-size="15" font-weight="800" text-anchor="middle">6</text><text x="10" y="162" fill="currentColor" font-size="16" font-weight="700">3-guruh</text><rect x="90" y="142" width="90" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="135" y="165" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">x</text><rect x="180" y="142" width="90" height="34" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="225" y="165" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">x</text><path d="M300,22 L320,22 L320,176 L300,176" fill="none" stroke="currentColor" stroke-width="2"/><text x="335" y="104" fill="currentColor" font-size="18" font-weight="800">jami 102 ta</text><text x="335" y="132" fill="var(--red)" font-size="17" font-weight="800">4x + 6 = 102</text><text x="90" y="212" fill="currentColor" font-size="15">Ko'k bo'lak — x ta daraxt, qizil bo'lak — 6 ta daraxt</text></svg><figcaption>Kesma diagramma: to'rtta bir xil ko'k bo'lak va bitta qizil bo'lak jami 102 ni tashkil qiladi.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> Uch guruh o'quvchilari jami 102 tup daraxt ekishdi. 2-guruh 1-guruhdan 6 tup ko'p, 3-guruh esa 1-guruhdan 2 marta ko'p daraxt ekdi. Har bir guruh nechtadan daraxt ekkan?
<ol class="steps">
<li>Eng kichigi — 1-guruh: $x$ tup. 2-guruh: $x + 6$, 3-guruh: $2x$.</li>
<li>Jami: $x + (x + 6) + 2x = 102$.</li>
<li>O'xshash hadlar: $4x + 6 = 102$, $4x = 96$, $x = 24$.</li>
<li>2-guruh: $24 + 6 = 30$, 3-guruh: $2 \cdot 24 = 48$.</li>
<li>Tekshirish: $24 + 30 + 48 = 102$ ✓.</li>
</ol>
<p><b>Javob:</b> 24, 30 va 48 tup.</p></div>

<h3>"Oldin — keyin" masalalari: o'zgarishdan keyin tenglik</h3>
<p>Ko'p masalalarda kattaliklar o'zgaradi: biror narsa olinadi, qo'shiladi, bir joydan boshqasiga o'tkaziladi, va shundan keyin ular <b>teng</b> bo'ladi (yoki biri ikkinchisidan necha marta ko'p bo'ladi). Bunday masalalarda kichik jadval tuzish juda foydali: "oldin" va "keyin" ustunlari.</p>
<div class="box ex"><b>4-misol.</b> Birinchi javonda ikkinchisidagidan 2 marta ko'p kitob bor edi. Birinchi javondan ikkinchisiga 12 ta kitob olib qo'yilgach, javonlardagi kitoblar soni tenglashdi. Dastlab har bir javonda nechtadan kitob bo'lgan?
<table class="tbl">
<tr><th></th><th>Oldin</th><th>Keyin</th></tr>
<tr><td>1-javon</td><td>$2x$</td><td>$2x - 12$</td></tr>
<tr><td>2-javon</td><td>$x$</td><td>$x + 12$</td></tr>
</table>
<ol class="steps">
<li>"Keyin" ustunidagi ikki ifoda teng: $2x - 12 = x + 12$.</li>
<li>$x$ li hadlarni chapga, sonlarni o'ngga: $2x - x = 12 + 12$.</li>
<li>$x = 24$. Birinchi javonda $2 \cdot 24 = 48$ ta.</li>
<li>Tekshirish: $48 - 12 = 36$, $24 + 12 = 36$ — teng ✓.</li>
</ol>
<p><b>Javob:</b> 48 ta va 24 ta.</p></div>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Tarozi: 2x minus 12 va x plus 12 muvozanatda"><polygon points="280,60 266,200 294,200" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="80" y1="60" x2="480" y2="60" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="280" cy="60" r="7" fill="var(--red)"/><line x1="120" y1="60" x2="120" y2="110" stroke="currentColor" stroke-width="2"/><line x1="440" y1="60" x2="440" y2="110" stroke="currentColor" stroke-width="2"/><path d="M50,110 L190,110 L175,135 L65,135 Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><path d="M370,110 L510,110 L495,135 L385,135 Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/><text x="120" y="100" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">2x − 12</text><text x="440" y="100" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">x + 12</text><line x1="230" y1="210" x2="330" y2="210" stroke="currentColor" stroke-width="3"/><text x="120" y="170" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">ikki tomonga</text><text x="120" y="190" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">bir xil amal</text><text x="440" y="170" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">muvozanat</text><text x="440" y="190" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">saqlanadi</text></svg><figcaption>Tenglama — muvozanatdagi tarozi. Ikki tomonga 12 qo'shsak va ikki tomondan $x$ ni olsak, tarozi muvozanatda qoladi: $x = 24$.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kitob bir javondan boshqasiga <i>o'tkazilsa</i>, birinchisidan kamayadi <b>va</b> ikkinchisiga qo'shiladi. Faqat bir tomonni o'zgartirib, $2x - 12 = x$ deb yozish — xato.</div>

<h3>Yoshga doir masalalar: ikkala odam ham bir xil qariydi</h3>
<p>Yosh masalalarining siri oddiy: <b>vaqt hamma uchun bir xil o'tadi</b>. Agar hozir ota $40$ yoshda, o'g'li $10$ yoshda bo'lsa, $x$ yildan keyin ular $40 + x$ va $10 + x$ yoshda bo'ladi, $x$ yil oldin esa $40 - x$ va $10 - x$ yoshda bo'lgan. Yosh farqi esa hech qachon o'zgarmaydi: har doim $30$ yil.</p>
<div class="box ex"><b>5-misol.</b> Ota 40 yoshda, o'g'li 10 yoshda. Necha yildan keyin ota o'g'lidan 3 marta katta bo'ladi?
<ol class="steps">
<li>$x$ yildan keyin: ota $40 + x$, o'g'il $10 + x$ yoshda.</li>
<li>Shart: $40 + x = 3(10 + x)$.</li>
<li>Qavsni ochamiz: $40 + x = 30 + 3x$, so'ng $40 - 30 = 3x - x$, $10 = 2x$, $x = 5$.</li>
<li>Tekshirish: 5 yildan keyin ota 45, o'g'il 15 yoshda, $45 = 3 \cdot 15$ ✓.</li>
</ol>
<p><b>Javob:</b> 5 yildan keyin.</p></div>
<div class="box ex"><b>6-misol.</b> Opa singlisidan 6 yosh katta. 3 yil oldin opa singlisidan 2 marta katta bo'lgan. Hozir ular necha yoshda?
<ol class="steps">
<li>Singil hozir $x$ yoshda, opa $x + 6$ yoshda.</li>
<li>3 yil oldin: singil $x - 3$, opa $x + 6 - 3 = x + 3$ yoshda.</li>
<li>Shart: $x + 3 = 2(x - 3)$, ya'ni $x + 3 = 2x - 6$, bundan $x = 9$.</li>
<li>Opa: $9 + 6 = 15$. Tekshirish: 3 yil oldin 12 va 6 yosh, $12 = 2 \cdot 6$ ✓.</li>
</ol>
<p><b>Javob:</b> singil 9 yoshda, opa 15 yoshda.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Yosh masalasida "necha yildan keyin" yoki "necha yil oldin" deb so'ralsa, $x$ — o'tgan yillar soni. "Hozir necha yoshda" deb so'ralsa, $x$ — hozirgi yosh. Javobda nima so'ralganini yana bir bor o'qing.</div>

<h3>Harakatga doir masalalar: $s = v \cdot t$</h3>
<p>Harakat masalalarida uchta kattalik bor: <b>masofa</b> $s$, <b>tezlik</b> $v$ va <b>vaqt</b> $t$. Ular bitta formula bilan bog'langan:</p>
<p>$$s = v \cdot t, \qquad v = s : t, \qquad t = s : v.$$</p>
<p>Ma'lumotlarni jadvalga yozish qulay: har bir harakatlanuvchi uchun bitta qator, ustunlar — $v$, $t$, $s$. Jadvalning ikkita katagi ma'lum bo'lsa, uchinchisi formula bilan to'ldiriladi. Vaqtni doim <b>soatda</b> oling: 36 minut $= \frac{36}{60} = 0{,}6$ soat, 45 minut $= 0{,}75$ soat.</p>
<ul>
<li><b>Qarama-qarshi harakat</b> (uchrashma): bir vaqtda chiqib uchrashsa, ikkalasi bosgan yo'llar yig'indisi = ular orasidagi masofa.</li>
<li><b>Quvib yetish</b>: ikkinchisi birinchisini quvib yetganda, ikkalasi boshlang'ich nuqtadan <b>bir xil</b> masofa bosgan bo'ladi.</li>
<li><b>Bir yo'lni ikki xil tezlikda</b> o'tish: ikki holda ham masofa bir xil — tenglama shundan tuziladi.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Ikki mashinaning qarama-qarshi harakati"><line x1="40" y1="90" x2="520" y2="90" stroke="currentColor" stroke-width="3"/><circle cx="40" cy="90" r="7" fill="currentColor"/><circle cx="520" cy="90" r="7" fill="currentColor"/><text x="40" y="125" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">A</text><text x="520" y="125" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">B</text><line x1="40" y1="60" x2="250" y2="60" stroke="var(--blue2)" stroke-width="5"/><polygon points="250,52 266,60 250,68" fill="var(--blue2)"/><line x1="520" y1="60" x2="282" y2="60" stroke="var(--red)" stroke-width="5"/><polygon points="282,52 266,60 282,68" fill="var(--red)"/><circle cx="266" cy="90" r="8" fill="var(--red)"/><text x="145" y="45" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">1,5x km</text><text x="395" y="45" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">1,5(x + 10) km</text><text x="266" y="125" fill="var(--red)" font-size="15" font-weight="700" text-anchor="middle">uchrashuv</text><text x="280" y="158" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">jami 210 km</text></svg><figcaption>Uchrashguncha ikkala mashina bosgan yo'llar yig'indisi A va B orasidagi masofaga teng.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Orasidagi masofa 210 km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki mashina yo'lga chiqdi. Ikkinchi mashinaning tezligi birinchisinikidan 10 km/h ko'p. Ular 1,5 soatdan keyin uchrashdi. Har bir mashinaning tezligini toping.
<table class="tbl">
<tr><th></th><th>$v$ (km/h)</th><th>$t$ (h)</th><th>$s$ (km)</th></tr>
<tr><td>1-mashina</td><td>$x$</td><td>$1{,}5$</td><td>$1{,}5x$</td></tr>
<tr><td>2-mashina</td><td>$x + 10$</td><td>$1{,}5$</td><td>$1{,}5(x + 10)$</td></tr>
</table>
<ol class="steps">
<li>Yo'llar yig'indisi 210 km: $1{,}5x + 1{,}5(x + 10) = 210$.</li>
<li>Ikkala tomonni $1{,}5$ ga bo'lamiz: $x + x + 10 = 140$, $2x = 130$, $x = 65$.</li>
<li>Ikkinchisi: $65 + 10 = 75$ km/h.</li>
<li>Tekshirish: $1{,}5 \cdot 65 + 1{,}5 \cdot 75 = 97{,}5 + 112{,}5 = 210$ ✓.</li>
</ol>
<p><b>Javob:</b> 65 km/h va 75 km/h.</p></div>

<h3>Oqim bo'yicha va oqimga qarshi: tezliklar qo'shiladi yoki ayriladi</h3>
<p>Daryoda qayiqni suv oqimi ham olib ketadi. Agar qayiqning <b>turg'un suvdagi</b> (xususiy) tezligi $v$, oqim tezligi $u$ bo'lsa:</p>
<table class="tbl">
<tr><th>Harakat</th><th>Tezlik</th></tr>
<tr><td>oqim bo'yicha</td><td>$v + u$</td></tr>
<tr><td>oqimga qarshi</td><td>$v - u$</td></tr>
<tr><td>ko'lda (oqim yo'q)</td><td>$v$</td></tr>
</table>
<div class="box ex"><b>8-misol.</b> Qayiq A dan B ga oqim bo'yicha 3 soatda, B dan A ga oqimga qarshi 5 soatda yetib keldi. Oqim tezligi 2 km/h. Qayiqning turg'un suvdagi tezligini va A, B orasidagi masofani toping.
<ol class="steps">
<li>Qayiqning tezligi $x$ km/h. Oqim bo'yicha: $x + 2$, qarshi: $x - 2$.</li>
<li>Masofa bir xil: $3(x + 2) = 5(x - 2)$.</li>
<li>$3x + 6 = 5x - 10$, $16 = 2x$, $x = 8$ km/h.</li>
<li>Masofa: $3 \cdot (8 + 2) = 30$ km. Tekshirish: $5 \cdot (8 - 2) = 30$ ✓.</li>
</ol>
<p><b>Javob:</b> 8 km/h, 30 km.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Vaqtni minutda qoldirib, tezlikni km/h da olish. "45 minut" ni "45" deb yozsangiz, javob 60 marta xato chiqadi. Avval vaqtni soatga o'tkazing: $45$ min $= \frac{45}{60} = \frac{3}{4}$ soat.</div>

<h3>Aralashma, narx va ballar: "miqdor × narx = qiymat"</h3>
<p>Aralashmaga doir masalalar ham xuddi harakat masalalari kabi uchlik formula bilan yechiladi: <b>miqdor × bir birlik narxi = umumiy qiymat</b>. Bunday masalalarda ham jadval yoki diagramma juda yordam beradi.</p>
<div class="box ex"><b>9-misol.</b> 1 kg kungaboqar urug'i 0,50 ming so'm, 1 kg yorilgan makkajo'xori 0,30 ming so'm turadi. 40 kg qush yemi aralashmasi 16,40 ming so'mga sotiladi. Aralashmada har biridan necha kilogramm bor?
<table class="tbl">
<tr><th></th><th>Massa (kg)</th><th>1 kg narxi</th><th>Qiymati</th></tr>
<tr><td>Kungaboqar</td><td>$x$</td><td>$0{,}50$</td><td>$0{,}50x$</td></tr>
<tr><td>Makkajo'xori</td><td>$40 - x$</td><td>$0{,}30$</td><td>$0{,}30(40 - x)$</td></tr>
<tr><td>Aralashma</td><td>$40$</td><td></td><td>$16{,}40$</td></tr>
</table>
<ol class="steps">
<li>Qiymatlar yig'indisi: $0{,}50x + 0{,}30(40 - x) = 16{,}40$.</li>
<li>Qavsni ochamiz: $0{,}50x + 12 - 0{,}30x = 16{,}40$.</li>
<li>$0{,}20x = 4{,}40$, $x = 22$. Makkajo'xori: $40 - 22 = 18$ kg.</li>
<li>Tekshirish: $0{,}5 \cdot 22 + 0{,}3 \cdot 18 = 11 + 5{,}4 = 16{,}4$ ✓.</li>
</ol>
<p><b>Javob:</b> 22 kg kungaboqar va 18 kg makkajo'xori.</p></div>
<p>Xuddi shu g'oya olimpiada ballari masalalarida ham ishlaydi. Masalan, har bir to'g'ri javob uchun 10 ball qo'shilib, har bir noto'g'ri javob uchun 5 ball ayirilsa va 20 ta savoldan $x$ tasi to'g'ri bo'lsa, umumiy ball $10x - 5(20 - x)$ ga teng bo'ladi. Pullar, tangalar, chiptalar soni haqidagi masalalar ham shu tarzda tuziladi.</p>

<h3>Sonlarga doir masalalar: ketma-ket sonlar va qoldiqli bo'lish</h3>
<p>Ketma-ket natural sonlar bir-biridan 1 ga, ketma-ket juft (yoki toq) sonlar esa 2 ga farq qiladi. Shuning uchun ularni $x$, $x + 1$, $x + 2$, … yoki $x$, $x + 2$, $x + 4$, … deb belgilaymiz.</p>
<div class="box ex"><b>10-misol.</b> Uchta ketma-ket natural sonning yig'indisi 114 ga teng. Shu sonlarni toping.
<ol class="steps">
<li>Sonlar: $x$, $x + 1$, $x + 2$.</li>
<li>$x + (x + 1) + (x + 2) = 114$, $3x + 3 = 114$, $3x = 111$, $x = 37$.</li>
<li>Tekshirish: $37 + 38 + 39 = 114$ ✓.</li>
</ol>
<p><b>Javob:</b> 37, 38, 39.</p></div>
<div class="box tip"><b>Eslab qoling.</b> $a$ sonni $b$ ga bo'lganda bo'linma $q$, qoldiq $r$ bo'lsa: $a = b \cdot q + r$, bunda $0 \le r \lt b$. Masalan, kattasini kichigiga ($x$ ga) bo'lganda bo'linma 3, qoldiq 6 bo'lsa, kattasi $3x + 6$ ga teng.</div>
<p>Ikki xonali son haqidagi masalalarda sonni raqamlari orqali yozamiz: o'nliklar raqami $a$, birliklar raqami $b$ bo'lsa, son $10a + b$ ga teng. Masalan, $87 = 10 \cdot 8 + 7$. Raqamlar o'rni almashsa, $10b + a$ hosil bo'ladi.</p>

<h3>Javobni tekshirish va uning ma'nosi</h3>
<p>Tenglamaning ildizi har doim ham masalaning javobi bo'lavermaydi. Masalan, odamlar soni, olmalar soni, yosh — natural son bo'lishi kerak; tezlik va masofa — musbat son. Agar ildiz $x = 12{,}5$ chiqsa-yu, $x$ — o'quvchilar soni bo'lsa, demak tenglama noto'g'ri tuzilgan (yoki masala shartida xato bor).</p>
<div class="box rule"><b>Qoida.</b> Javobni tenglamaga emas, <b>masala shartiga</b> qo'yib tekshiring. Tenglama noto'g'ri tuzilgan bo'lsa, uning ildizi tenglamani qanoatlantiradi, lekin shartni qanoatlantirmaydi.</div>
<ul>
<li>Masalada nima so'ralganini qayta o'qing: $x$ ni topish — hali javob emas, ko'pincha $2x$, $x + 6$ yoki $40 - x$ ni ham hisoblash kerak.</li>
<li>Javobga birlik yozing: metr, yosh, km/h, ta, kg.</li>
<li>Javobning "aqlga sig'ishini" baholang: piyodaning tezligi 50 km/h bo'lmaydi, o'g'il otasidan katta bo'lmaydi.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat $x$ ni topib to'xtash. Masalan, 4-misolda $x = 24$ — bu ikkinchi javondagi kitoblar soni. Agar savol "birinchi javonda nechta kitob bo'lgan?" bo'lsa, javob 24 emas, $2 \cdot 24 = 48$.</div>

<h3>Tarixdan: tenglamali masalalar ming yillardan beri yechiladi</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misrning Rind papirusida (miloddan avvalgi XVII asr atrofida) "aha" (to'da, miqdor) haqidagi masalalar bor. 24-masala: "Miqdor va uning yettidan biri birgalikda 19 ga teng. Miqdorni toping." Bugungi tilda: $x + \frac{x}{7} = 19$, bundan $\frac{8x}{7} = 19$, $x = \frac{133}{8} = 16\frac{5}{8}$. Misrliklar uni "soxta qiymat" usuli bilan yechishgan: avval $x = 7$ deb sinab ko'rishgan, natija 8 chiqqan, so'ng uni kerakli 19 gacha mos ravishda kattalashtirgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Iskandariyalik Diofant (taxminan III asr) "Arifmetika" asarida noma'lumni maxsus belgi bilan belgilagan — bu harfli algebraga qo'yilgan ilk qadamlardan biri. Uning qabr toshidagi mashhur topishmoq (keyinchalik yunon antologiyasiga kiritilgan) shunday: hayotining $\frac{1}{6}$ qismi bolalikda, $\frac{1}{12}$ qismi yoshlikda o'tdi; yana $\frac{1}{7}$ qismidan keyin uylandi; 5 yildan keyin o'g'il ko'rdi; o'g'li otasi umrining yarmicha yashadi; o'g'lidan keyin Diofant yana 4 yil yashadi. Tenglama: $\frac{x}{6} + \frac{x}{12} + \frac{x}{7} + 5 + \frac{x}{2} + 4 = x$. Umumiy maxraj 84: $14x + 7x + 12x + 42x + 756 = 84x$, ya'ni $75x + 756 = 84x$, $9x = 756$, $x = 84$. Diofant 84 yil yashagan.</div>
<p>IX asrda Bag'dodda ijod qilgan vatandoshimiz Muhammad ibn Muso al-Xorazmiy esa (oldingi darsda tanishdik) tenglamalarni yechish qoidalarini — "al-jabr" va "al-muqobala" ni — tizimga solib, ularni meros taqsimoti, savdo va o'lchash masalalariga qo'llagan. Ya'ni hayotiy masalani tenglamaga aylantirish g'oyasi algebraning tug'ilishi bilan birga paydo bo'lgan.</p>

<h3>Xulosa</h3>
<ul>
<li>Masalani tenglama bilan yechish — shartni matematika tiliga tarjima qilish; tenglama — masalaning matematik modeli.</li>
<li>6 bosqich: kattaliklar → bog'lanish → noma'lumlar → $x$ ni tanlash (kichigini) → tenglama tuzish → yechish va javob berish.</li>
<li>"… ga ko'p/kam" — $x \pm a$; "… marta ko'p" — $a \cdot x$; ketma-ket sonlar — $x$, $x + 1$, $x + 2$; juft/toq — $x$, $x + 2$, $x + 4$.</li>
<li>Kesma diagramma va jadval ("oldin — keyin", $v$, $t$, $s$; miqdor, narx, qiymat) shartni tartibga soladi.</li>
<li>Yosh masalasida yosh farqi o'zgarmaydi; harakat masalasida $s = v \cdot t$, oqim bo'yicha $v + u$, qarshi $v - u$.</li>
<li>Topilgan sonni masala shartiga qo'yib tekshiring va aynan so'ralgan kattalikni birligi bilan yozing.</li>
</ul>
`,
  classwork: [
    { q: String.raw`O'ylangan sonni 4 ga ko'paytirib, ko'paytmadan 9 ni ayirishdi va 31 hosil bo'ldi. Qanday son o'ylangan?`,
      steps: String.raw`<ol class="steps"><li>O'ylangan son $x$. Shart bo'yicha: $4x - 9 = 31$.</li><li>$4x = 31 + 9 = 40$.</li><li>$x = 40 : 4 = 10$.</li><li>Tekshirish: $4 \cdot 10 - 9 = 31$ ✓.</li></ol>`,
      a: String.raw`10` },
    { q: String.raw`Ikki sonning yig'indisi 45 ga teng. Ulardan biri ikkinchisidan 2 marta katta. Shu sonlarni toping.`,
      steps: String.raw`<ol class="steps"><li>Kichigi $x$, kattasi $2x$.</li><li>$x + 2x = 45$, $3x = 45$, $x = 15$.</li><li>Kattasi: $2 \cdot 15 = 30$.</li><li>Tekshirish: $15 + 30 = 45$ ✓.</li></ol>`,
      a: String.raw`15 va 30` },
    { q: String.raw`Sinfda 30 o'quvchi bor. Qizlar o'g'il bolalardan 4 ta ko'p. Sinfda nechta o'g'il bola va nechta qiz bor?`,
      steps: String.raw`<ol class="steps"><li>O'g'il bolalar $x$ ta (kichigi), qizlar $x + 4$ ta.</li><li>$x + (x + 4) = 30$, $2x + 4 = 30$, $2x = 26$, $x = 13$.</li><li>Qizlar: $13 + 4 = 17$.</li><li>Tekshirish: $13 + 17 = 30$ ✓, $17 - 13 = 4$ ✓.</li></ol>`,
      a: String.raw`13 ta o'g'il bola, 17 ta qiz` },
    { q: String.raw`Bochkadan 12 litr suv olingandan keyin unda dastlabkidan 4 marta kam suv qoldi. Dastlab bochkada necha litr suv bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Qolgan suv $x$ litr (kichigi), dastlab $4x$ litr.</li><li>Farqi 12 litr: $4x - x = 12$.</li><li>$3x = 12$, $x = 4$. Dastlab: $4 \cdot 4 = 16$ litr.</li><li>Tekshirish: $16 - 12 = 4$, $16 : 4 = 4$ ✓.</li></ol>`,
      a: String.raw`16 litr` },
    { q: String.raw`Uchburchakning ikkinchi tomoni birinchisidan 3 sm uzun, uchinchi tomoni birinchisidan 2 marta uzun. Perimetri 39 sm. Tomonlarini toping.`,
      steps: String.raw`<ol class="steps"><li>Birinchi tomon $x$ sm, ikkinchisi $x + 3$, uchinchisi $2x$.</li><li>$x + (x + 3) + 2x = 39$, $4x + 3 = 39$, $4x = 36$, $x = 9$.</li><li>Tomonlar: 9 sm, $9 + 3 = 12$ sm, $2 \cdot 9 = 18$ sm.</li><li>Tekshirish: $9 + 12 + 18 = 39$ ✓.</li></ol>`,
      a: String.raw`9 sm, 12 sm, 18 sm` },
    { q: String.raw`Birinchi omborda ikkinchisidagidan 3 marta ko'p un bor edi. Birinchi ombordan 400 kg un olib ketildi, ikkinchisiga 200 kg un keltirildi. Shundan keyin omborlardagi un tenglashdi. Dastlab har bir omborda qancha un bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Oldin: 1-ombor $3x$, 2-ombor $x$ kg.</li><li>Keyin: $3x - 400$ va $x + 200$. Ular teng: $3x - 400 = x + 200$.</li><li>$3x - x = 200 + 400$, $2x = 600$, $x = 300$.</li><li>1-ombor: $3 \cdot 300 = 900$ kg. Tekshirish: $900 - 400 = 500$, $300 + 200 = 500$ ✓.</li></ol>`,
      a: String.raw`900 kg va 300 kg` },
    { q: String.raw`Aka 13 yoshda, ukasi 7 yoshda. Necha yil oldin aka ukasidan 3 marta katta bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>$x$ yil oldin: aka $13 - x$, uka $7 - x$ yoshda.</li><li>$13 - x = 3(7 - x)$, $13 - x = 21 - 3x$.</li><li>$3x - x = 21 - 13$, $2x = 8$, $x = 4$.</li><li>Tekshirish: 4 yil oldin aka 9, uka 3 yoshda, $9 = 3 \cdot 3$ ✓.</li></ol>`,
      a: String.raw`4 yil oldin` },
    { q: String.raw`Velosipedchi 12 km/h tezlik bilan yo'lga chiqdi. 2 soatdan keyin uning ketidan xuddi shu joydan mototsiklchi 36 km/h tezlik bilan yo'lga chiqdi. Mototsiklchi velosipedchini necha soatda quvib yetadi?`,
      steps: String.raw`<ol class="steps"><li>Mototsiklchi $t$ soat yursin. Velosipedchi esa $t + 2$ soat yo'lda bo'ladi.</li><li>Quvib yetganda masofalar teng: $36t = 12(t + 2)$.</li><li>$36t = 12t + 24$, $24t = 24$, $t = 1$.</li><li>Tekshirish: $36 \cdot 1 = 36$ km, $12 \cdot 3 = 36$ km ✓.</li></ol>`,
      a: String.raw`1 soatda` },
    { q: String.raw`1 kg bodom 80 ming so'm, 1 kg yeryong'oq 40 ming so'm turadi. 10 kg bodomga necha kilogramm yeryong'oq qo'shilsa, aralashmaning 1 kg narxi 65 ming so'm bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Yeryong'oq $x$ kg. Aralashma massasi $10 + x$ kg.</li><li>Qiymatlar (ming so'mda): $80 \cdot 10 + 40x = 65(10 + x)$.</li><li>$800 + 40x = 650 + 65x$, $150 = 25x$, $x = 6$.</li><li>Tekshirish: $800 + 240 = 1040$, $65 \cdot 16 = 1040$ ✓.</li></ol>`,
      a: String.raw`6 kg` },
    { q: String.raw`Ikki sonning yig'indisi 242 ga teng. Kattasini kichigiga bo'lganda bo'linma 4 ga, qoldiq 22 ga teng bo'ldi. Shu sonlarni toping.`,
      steps: String.raw`<ol class="steps"><li>Kichigi $x$. Kattasi $4x + 22$ (bo'linma 4, qoldiq 22).</li><li>$x + 4x + 22 = 242$, $5x = 220$, $x = 44$.</li><li>Kattasi: $4 \cdot 44 + 22 = 198$.</li><li>Tekshirish: $44 + 198 = 242$ ✓; $198 = 4 \cdot 44 + 22$ va $22 \lt 44$ ✓.</li></ol>`,
      a: String.raw`44 va 198` }
  ],
  homework: [
    { q: String.raw`Shunday sonni topingki, undan 4 marta katta son 48 ga teng bo'lsin.`, a: ["12"], hint: String.raw`$4x = 48$.` },
    { q: String.raw`Shunday sonni topingki, undan 2 marta kichik son 10 ga teng bo'lsin.`, a: ["20"], hint: String.raw`$x : 2 = 10$.` },
    { q: String.raw`Shunday sonni topingki, undan 15 ga katta son 59 ga teng bo'lsin.`, a: ["44"] },
    { q: String.raw`Shunday sonni topingki, undan 12 ga kichik son 34 ga teng bo'lsin.`, a: ["46"] },
    { q: String.raw`O'ylangan sonni 3 ga ko'paytirib, ko'paytmaga 7 ni qo'shishdi va 34 hosil bo'ldi. Qanday son o'ylangan?`, a: ["9"] },
    { q: String.raw`O'ylangan sonni 5 ga bo'lib, bo'linmadan 4 ni ayirishdi va 6 hosil bo'ldi. Qanday son o'ylangan?`, a: ["50"], hint: String.raw`$x : 5 - 4 = 6$, avval $x : 5$ ni toping.` },
    { q: String.raw`Yig'indisi 20 ga teng bo'lgan ikki sondan biri ikkinchisidan 3 marta katta. Kattasini toping.`, a: ["15"] },
    { q: String.raw`Ikki sonning yig'indisi 64 ga teng, ulardan biri ikkinchisidan 12 ga katta. Kichigini toping.`, a: ["26"] },
    { q: String.raw`Ikki sonning ayirmasi 24 ga teng, kattasi kichigidan 4 marta katta. Kichik sonni toping.`, a: ["8"], hint: String.raw`$4x - x = 24$.` },
    { q: String.raw`Uchta ketma-ket natural sonning yig'indisi 87 ga teng. Ularning eng kichigini toping.`, a: ["28"] },
    { q: String.raw`Beshta ketma-ket natural sonning yig'indisi 350 ga teng. Ularning eng kattasini toping.`, a: ["72"], hint: String.raw`$x + (x + 1) + \ldots + (x + 4) = 5x + 10$.` },
    { q: String.raw`Uchta ketma-ket juft sonning yig'indisi 78 ga teng. O'rtadagi sonni toping.`, a: ["26"] },
    { q: String.raw`To'g'ri to'rtburchakning perimetri 56 sm, bo'yi enidan 6 sm uzun. Enini toping (sm da).`, a: ["11"], hint: String.raw`$P = 2(a + b)$.` },
    { q: String.raw`Uchburchakning tomonlari $x$ sm, $2x$ sm va $(2x + 3)$ sm, perimetri 23 sm. Eng uzun tomonini toping (sm da).`, a: ["11"] },
    { q: String.raw`Teng yonli uchburchakning asosi yon tomonidan 4 sm qisqa, perimetri 32 sm. Yon tomonini toping (sm da).`, a: ["12"] },
    { q: String.raw`Metroning birinchi vagonida ikkinchisiga qaraganda 3 marta ko'p yo'lovchi bor edi. Bekatda birinchi vagondan 30 kishi tushdi, ikkinchi vagonga 10 kishi chiqdi. Shundan keyin vagonlardagi yo'lovchilar soni teng bo'ldi. Dastlab birinchi vagonda nechta yo'lovchi bo'lgan?`, a: ["60"], hint: String.raw`"Oldin — keyin" jadvalini tuzing.` },
    { q: String.raw`Savatdagi olmalar yashikdagiga qaraganda 2 marta kam edi. Savatdan yashikka 10 ta olma olingandan keyin yashikdagi olmalar savatdagidan 5 marta ko'p bo'lib qoldi. Dastlab savatda nechta olma bo'lgan?`, a: ["20"], hint: String.raw`$2x + 10 = 5(x - 10)$ ko'rinishidagi tenglama hosil bo'ladi.` },
    { q: String.raw`Sinfda 32 o'quvchi bor. O'g'il bolalar qizlardan 4 ta kam. Sinfda nechta qiz bor?`, a: ["18"] },
    { q: String.raw`Uch aka-ukaning yoshlari yig'indisi 26 ga teng. O'rtanchasi kenjasidan 4 yosh katta, lekin to'ng'ichidan 3 yosh kichik. To'ng'ichi necha yoshda?`, a: ["12"], hint: String.raw`Kenjasini $x$ deb oling.` },
    { q: String.raw`Komil Umidadan 6 yosh katta. To'qqiz yil oldin Komilning yoshi Umidaning yoshidan ikki baravar katta edi. Komil hozir necha yoshda?`, a: ["21"] },
    { q: String.raw`Otasi 47 yoshda, o'g'li 23 yoshda. Necha yil oldin ota o'g'lidan 3 marta katta bo'lgan?`, a: ["11"] },
    { q: String.raw`Onasi 30 yoshda, qizi 6 yoshda. Necha yildan keyin onaning yoshi qizining yoshidan 4 marta katta bo'ladi?`, a: ["2"] },
    { q: String.raw`Daftar ruchkadan 1 500 so'm qimmat. 4 ta daftar va 2 ta ruchka uchun 18 000 so'm to'landi. Bitta ruchka necha so'm turadi?`, a: ["2000"] },
    { q: String.raw`A va B qishloqlar orasidagi masofa 18 km. Bir vaqtning o'zida A dan B ga qarab velosipedchi, B dan A ga qarab piyoda yo'lga chiqdi. 36 minutdan keyin ular uchrashdi. Shu vaqtda velosipedchi piyodadan 5 marta ko'p yo'l bosgan. Piyodaning tezligini toping (km/h da).`, a: ["5"], hint: String.raw`36 minut $= 0{,}6$ soat.` },
    { q: String.raw`Qayiq oqim bo'yicha 6 soatda bosib o'tgan masofani oqimga qarshi 9 soatda bosib o'tdi. Qayiqning turg'un suvdagi tezligi 15 km/h. Daryo oqimining tezligini toping (km/h da).`, a: ["3"] },
    { q: String.raw`Sayohatchi A qishloqdan B qishloqqa 5 soatda borishi mumkin. Agar u tezligini 1 km/h ga oshirsa, bu masofani 4 soatda bosib o'tadi. Sayohatchining tezligini toping (km/h da).`, a: ["4"] },
    { q: String.raw`Piyoda 6 km/h tezlik bilan yo'lga chiqdi. Yarim soatdan keyin xuddi shu joydan uning ketidan velosipedchi 18 km/h tezlik bilan yo'lga chiqdi. Velosipedchi piyodani necha minutda quvib yetadi?`, a: ["15"], hint: String.raw`Avval soatda toping, so'ng minutga o'tkazing.` },
    { q: String.raw`Orasidagi masofa 300 km bo'lgan ikki qayiq bir vaqtda bir-biriga qarab harakatlana boshladi. Birinchisining tezligi 40 km/h, ikkinchisiniki 60 km/h. Necha soatdan keyin ular uchrashadi?`, a: ["3"] },
    { q: String.raw`1 kg ko'k choy 60 ming so'm, 1 kg qora choy 40 ming so'm turadi. 10 kg aralashma 520 ming so'm turishi uchun unga necha kilogramm ko'k choy qo'shish kerak?`, a: ["6"] },
    { q: String.raw`Olimpiadada har bir to'g'ri javob uchun 10 ball beriladi, har bir noto'g'ri javob uchun umumiy balldan 5 ball ayiriladi. Alisher 20 ta savolning barchasiga javob berib, 155 ball to'pladi. U nechta savolga to'g'ri javob bergan?`, a: ["17"] },
    { q: String.raw`Hamyonda 500 so'mlik va 1 000 so'mlik jami 15 ta pul bor, ularning umumiy qiymati 11 000 so'm. 1 000 so'mlik pullar nechta?`, a: ["7"] },
    { q: String.raw`Zavod 20 kunga rejalashtirilgan ishni har kuni rejadagidan 2 ta ko'p mashina tayyorlab, 18 kunda bajardi. Zavod jami nechta mashina ishlab chiqargan?`, a: ["360"], hint: String.raw`Rejadagi kunlik mahsulot $x$ bo'lsa: $20x = 18(x + 2)$.` },
    { q: String.raw`O'quvchi uch kunda kitobning 190 betini o'qidi. Juma kuni shanba kuniga qaraganda 1,2 marta kam, shanba kuni esa yakshanba kunidagidan 20 bet kam o'qidi. O'quvchi shanba kuni necha bet o'qigan?`, a: ["60"], hint: String.raw`Shanbani $x$ deb oling: juma $\frac{x}{1{,}2}$, yakshanba $x + 20$.` },
    { q: String.raw`Fermer xo'jaligida pomidor, bodring va kartoshkadan jami 425 kg hosil olindi. Pomidor bodringdan 65 kg ko'p, kartoshkadan esa 3 marta kam. Necha kilogramm pomidor terilgan?`, a: ["98"] },
    { q: String.raw`Minora balandligining $\frac{1}{5}$ qismi qora rangga, keyingi 20 metri sariq rangga, qolgan yuqori qismi qizil rangga bo'yalgan. Qizil qism butun minora balandligining $\frac{2}{3}$ qismiga teng. Minoraning balandligini toping (metrda).`, a: ["150"] },
    { q: String.raw`★ Ikki xonali sonning raqamlari yig'indisi 15 ga teng. Uning raqamlari o'rnini almashtirsak, berilganidan 9 ga kichik ikki xonali son hosil bo'ladi. Berilgan sonni toping.`, a: ["87"], hint: String.raw`Son $10a + b$, raqamlari almashgani $10b + a$.` },
    { q: String.raw`★ Ikki natural sonning yig'indisi 90 ga teng. Kattasini kichigiga bo'lsak, bo'linma 3 ga, qoldiq 6 ga teng bo'ladi. Kichik sonni toping.`, a: ["21"] },
    { q: String.raw`★ Uchib ketayotgan g'ozlarga bitta g'oz: "Salom, yuzta g'oz!" — dedi. To'da boshlig'i javob berdi: "Biz yuzta emasmiz. Agar biz qancha bo'lsak, yana shuncha, yana yarmimiz, yana choragimiz va sen qo'shilsang, yuzta bo'lardik." To'dada nechta g'oz bor edi?`, a: ["36"] },
    { q: String.raw`★ To'rtta ketma-ket juft sonning yig'indisi ularning eng kichigidan 5 marta katta. Shu sonlarning o'rta arifmetigini toping.`, a: ["15"] },
    { q: String.raw`★ Ma'lum ishni 20 kishi 17 kunda bajara oladi. 2 kundan so'ng ularga yana 5 kishi qo'shildi. Qolgan ishni ular necha kunda bajarishadi?`, a: ["12"], hint: String.raw`Butun ish $20 \cdot 17$ "kishi-kun"ga teng.` }
  ],
  test: [
    { q: String.raw`O'ylangan sondan 3 marta katta son 51 ga teng. Qanday son o'ylangan?`, o: [String.raw`17`, String.raw`48`, String.raw`54`, String.raw`153`], c: 0, e: String.raw`$3x = 51$, $x = 17$. 48 — ayirish, 54 — qo'shish, 153 — ko'paytirish xatosi.` },
    { q: String.raw`Ikki sondan biri $x$, ikkinchisi undan 5 ga katta. Ularning yig'indisini qaysi ifoda bildiradi?`, o: [String.raw`$x + 5$`, String.raw`$2x + 5$`, String.raw`$5x$`, String.raw`$2x - 5$`], c: 1, e: String.raw`Ikkinchisi $x + 5$, yig'indi $x + (x + 5) = 2x + 5$. $x + 5$ — faqat ikkinchi son.` },
    { q: String.raw`Masalani tenglama bilan yechishda noma'lumlardan qaysi birini $x$ deb olish tavsiya etiladi?`, o: [String.raw`Har doim eng kattasini`, String.raw`Har doim masalada birinchi aytilganini`, String.raw`Iloji bo'lsa, kichigini`, String.raw`Javobda so'ralmaganini`], c: 2, e: String.raw`Kichigini $x$ desak, qolganlari $2x$, $x + 6$ kabi ifodalanadi va kasrlar paydo bo'lmaydi.` },
    { q: String.raw`Ikki sonning yig'indisi 56 ga teng, ulardan biri ikkinchisidan 3 marta katta. Kichik sonni toping.`, o: [String.raw`28`, String.raw`42`, String.raw`19`, String.raw`14`], c: 3, e: String.raw`$x + 3x = 56$, $4x = 56$, $x = 14$. 42 — kattasi, 28 — yig'indining yarmi.` },
    { q: String.raw`Ota 36 yoshda, o'g'li 8 yoshda. Necha yildan keyin ota o'g'lidan 3 marta katta bo'ladi?`, o: [String.raw`4`, String.raw`6`, String.raw`12`, String.raw`20`], c: 1, e: String.raw`$36 + x = 3(8 + x)$, $36 + x = 24 + 3x$, $2x = 12$, $x = 6$. Tekshirish: 42 va 14, $42 = 3 \cdot 14$.` },
    { q: String.raw`Qayiq bir xil masofani oqim bo'yicha 4 soatda, oqimga qarshi 6 soatda bosib o'tdi. Oqim tezligi 2 km/h. Qayiqning turg'un suvdagi tezligi qancha?`, o: [String.raw`8 km/h`, String.raw`12 km/h`, String.raw`10 km/h`, String.raw`20 km/h`], c: 2, e: String.raw`$4(v + 2) = 6(v - 2)$, $4v + 8 = 6v - 12$, $2v = 20$, $v = 10$ km/h. Masofa $4 \cdot 12 = 6 \cdot 8 = 48$ km.` },
    { q: String.raw`Uchta ketma-ket natural sonning yig'indisi 102 ga teng. Ularning eng kattasi qaysi?`, o: [String.raw`35`, String.raw`34`, String.raw`33`, String.raw`36`], c: 0, e: String.raw`$x + (x + 1) + (x + 2) = 102$, $3x = 99$, $x = 33$. Sonlar 33, 34, 35; eng kattasi 35.` },
    { q: String.raw`Birinchi qutida ikkinchisidagidan 4 marta ko'p konfet bor. Birinchi qutidan ikkinchisiga 18 ta konfet o'tkazilsa, qutilardagi konfetlar tenglashadi. Dastlab birinchi qutida nechta konfet bo'lgan?`, o: [String.raw`12`, String.raw`36`, String.raw`60`, String.raw`48`], c: 3, e: String.raw`$4x - 18 = x + 18$, $3x = 36$, $x = 12$; birinchi qutida $4 \cdot 12 = 48$ ta. 12 — ikkinchi qutidagi, 36 — keyingi teng miqdor.` },
    { q: String.raw`Testda 25 ta savol bor. Har bir to'g'ri javob uchun 4 ball qo'shiladi, har bir noto'g'ri javob uchun 1 ball ayiriladi. O'quvchi barcha savollarga javob berib, 70 ball to'pladi. U nechta savolga to'g'ri javob bergan?`, o: [String.raw`18`, String.raw`19`, String.raw`17`, String.raw`20`], c: 1, e: String.raw`$4x - (25 - x) = 70$, $5x - 25 = 70$, $5x = 95$, $x = 19$. Tekshirish: $76 - 6 = 70$.` },
    { q: String.raw`Piyoda 5 km/h tezlik bilan yo'lga chiqdi. 3 soatdan keyin xuddi shu joydan uning ketidan velosipedchi 20 km/h tezlik bilan yo'lga chiqdi. Velosipedchi piyodani boshlang'ich nuqtadan necha km uzoqlikda quvib yetadi?`, o: [String.raw`15 km`, String.raw`25 km`, String.raw`20 km`, String.raw`60 km`], c: 2, e: String.raw`$20t = 5(t + 3)$, $15t = 15$, $t = 1$ soat. Masofa $20 \cdot 1 = 20$ km (piyoda: $5 \cdot 4 = 20$ km). 15 km — piyoda 3 soatda o'tgan yo'l.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Masalalarni tenglama yordamida yechish" mavzusi, 104–110-betlar.`,
    String.raw`Rind papirusi (Ahmes papirusi), miloddan avvalgi XVII asr atrofi — "aha" masalalari (24-masala). Britaniya muzeyi.`,
    String.raw`Diofant. "Arifmetika" (taxminan III asr); "Yunon antologiyasi" (Anthologia Graeca), XIV kitob — Diofant qabr toshidagi topishmoq.`,
    String.raw`Muhammad ibn Muso al-Xorazmiy. "Al-kitob al-muxtasar fi hisob al-jabr val-muqobala", IX asr, Bag'dod.`,
    String.raw`D. Poya. "Masalani qanday yechish kerak" (How to Solve It), 1945.`
  ]
};
