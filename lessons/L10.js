// 10-dars: Kasrlarga doir matnli masalalar
export default {
  n: 10,
  title: "Kasrlarga doir matnli masalalar",
  book: "M6-1, 41–48",
  goals: [
    "Bu darsdan keyin siz masala shartini o'qib, unda sonning qismini topish kerakmi yoki qismiga ko'ra sonning o'zini topish kerakmi — darhol ajrata olasiz.",
    "Bu darsdan keyin siz masalaning chizma-modelini (bo'laklarga bo'lingan to'g'ri to'rtburchak) chizib, \"1 bo'lak\" usuli bilan yecha olasiz.",
    "Bu darsdan keyin siz \"qolganining qismi\" kabi murakkab shartlarda kasrlarni ko'paytirish va ayirishdan to'g'ri foydalana olasiz.",
    "Bu darsdan keyin siz \"nechta bo'lak sig'adi?\" turidagi masalalarni kasrga bo'lish orqali yechib, qoldiqni ham topa olasiz.",
    "Bu darsdan keyin siz bir masalani ikki usulda (bo'laklar va kasr amallari) yechib, javobni tekshira olasiz."
  ],
  theory: String.raw`
<h3>Matnli masala — so'zlar bilan yozilgan kasr amallari</h3>
<p>Oldingi darslarda biz kasrlarni ko'paytirish va bo'lishni, kasrni natural songa va natural sonni kasrga bo'lishni o'rgandik. Endi shu bilimlarning hammasini bir joyga yig'amiz. Hayotda hech kim bizga "$\frac{3}{5} \cdot \frac{2}{3}$ ni hisoblang" demaydi. Aksincha, "pulining $\frac{3}{5}$ qismi qoldi, qolganining $\frac{2}{3}$ qismiga futbolka oldi" deydi. Matnli masala — bu so'zlar ichiga yashiringan kasr amallari. Bizning vazifamiz — so'zlarni amalga "tarjima" qilish.</p>
<p>Har qanday matnli masalani yechishda quyidagi to'rt qadamli reja yordam beradi:</p>
<ol>
<li><b>O'qing va ajrating.</b> Masalani ikki marta o'qing. Nima ma'lum, nima noma'lum? <b>Butun</b> (ya'ni 1) nima: sinfdagi barcha o'quvchilarmi, barcha pulmi, butun idishmi?</li>
<li><b>Chizma-model chizing.</b> Butunni uzun to'g'ri to'rtburchak (chiziqcha) shaklida chizib, uni maxrajga qarab teng bo'laklarga bo'ling. Ma'lum qismlarni bo'yang va imzolang.</li>
<li><b>Amalni tanlang.</b> Sonning qismini topish — ko'paytirish; qismiga ko'ra sonni topish — bo'lish; "nechta sig'adi?" — bo'lish; "qancha qoldi?" — ayirish.</li>
<li><b>Tekshiring.</b> Topilgan javobni shartga qo'yib ko'ring: hamma raqamlar mos keladimi? Javob ma'noga egami (masalan, odamlar soni kasr bo'lmaydi)?</li>
</ol>
<div class="box tip"><b>Eslab qoling.</b> Kasr har doim <b>nimaningdir</b> qismi. "$\frac{2}{3}$ qismi" degan gapni ko'rsangiz, darhol so'rang: "nimaning $\frac{2}{3}$ qismi?" Butunning, qolganining yoki boshqa guruhning? Ko'pchilik xatolar aynan shu savolga e'tibor bermaslikdan kelib chiqadi.</div>

<h3>Sonning qismini topish — songa kasrni ko'paytirish</h3>
<p>Eng sodda tur: butun ma'lum, uning qismini topish kerak. Masalan, "36 ning $\frac{3}{4}$ qismi qancha?" Chizma-modelda 36 ni 4 ta teng bo'lakka bo'lamiz — har bir bo'lak $36 : 4 = 9$. Bunday bo'laklardan 3 tasini olamiz: $3 \cdot 9 = 27$.</p>
<figure class="fig"><svg viewBox="0 0 520 170" role="img" aria-label="36 ni 4 ta teng bo'lakka bo'lingan chizma-model, 3 bo'lagi bo'yalgan"><text x="260" y="26" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">butun: 36</text><line x1="20" y1="36" x2="500" y2="36" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="30" x2="20" y2="42" stroke="currentColor" stroke-width="1.5"/><line x1="500" y1="30" x2="500" y2="42" stroke="currentColor" stroke-width="1.5"/><rect x="20" y="50" width="120" height="50" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="140" y="50" width="120" height="50" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="260" y="50" width="120" height="50" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="380" y="50" width="120" height="50" fill="none" stroke="var(--line)" stroke-width="2"/><text x="80" y="82" text-anchor="middle" fill="currentColor" font-size="18">9</text><text x="200" y="82" text-anchor="middle" fill="currentColor" font-size="18">9</text><text x="320" y="82" text-anchor="middle" fill="currentColor" font-size="18">9</text><text x="440" y="82" text-anchor="middle" fill="currentColor" font-size="18">9</text><line x1="20" y1="114" x2="380" y2="114" stroke="var(--blue2)" stroke-width="2"/><line x1="20" y1="108" x2="20" y2="120" stroke="var(--blue2)" stroke-width="2"/><line x1="380" y1="108" x2="380" y2="120" stroke="var(--blue2)" stroke-width="2"/><text x="200" y="144" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">3/4 qismi: 3 · 9 = 27</text></svg><figcaption>Sonning qismi: butunni maxrajga bo'lamiz, suratga ko'paytiramiz.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> $a$ sonning $\frac{m}{n}$ qismini topish uchun $a$ ni $\frac{m}{n}$ ga ko'paytirish kerak: $$a \cdot \frac{m}{n} = \frac{a \cdot m}{n} = (a : n) \cdot m.$$</div>
<div class="box ex"><b>1-misol.</b> G'afurning 600 000 so'm puli bor edi. U pulining $\frac{1}{5}$ qismini sarfladi va $\frac{3}{10}$ qismini o'zi uchun olib qo'ydi. Qancha pul qoldi?
<ol class="steps">
<li>Sarflangani: $600\,000 \cdot \frac{1}{5} = 120\,000$ so'm.</li>
<li>Olib qo'yilgani: $600\,000 \cdot \frac{3}{10} = 180\,000$ so'm.</li>
<li>Qolgani: $600\,000 - 120\,000 - 180\,000 = 300\,000$ so'm.</li>
<li>Boshqa yo'l: butunning qolgan qismi $1 - \frac{1}{5} - \frac{3}{10} = \frac{10}{10} - \frac{2}{10} - \frac{3}{10} = \frac{5}{10} = \frac{1}{2}$; $600\,000 \cdot \frac{1}{2} = 300\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 300 000 so'm qoldi.</p></div>
<div class="box ex"><b>2-misol.</b> Velosiped yo'lining uzunligi $\frac{9}{2}$ km. Bola uning $\frac{2}{3}$ qismini bosib o'tdi. U necha km yurdi?
<ol class="steps">
<li>"$\frac{9}{2}$ km ning $\frac{2}{3}$ qismi" — ko'paytirish: $\frac{9}{2} \cdot \frac{2}{3}$.</li>
<li>Qisqartiramiz: 9 va 3 ni 3 ga, 2 va 2 ni 2 ga: $\frac{3 \cdot 1}{1 \cdot 1} = 3$.</li>
</ol>
<p><b>Javob:</b> 3 km.</p></div>

<h3>Qismiga ko'ra sonning o'zini topish — kasrga bo'lish</h3>
<p>Endi teskari holat: qism ma'lum, butun noma'lum. "Kitobning $\frac{3}{7}$ qismi 84 bet. Kitob necha bet?" Chizma-modelda kitobni 7 bo'lakka bo'lamiz; 3 bo'lak = 84 bet, demak 1 bo'lak = $84 : 3 = 28$ bet, 7 bo'lak = $7 \cdot 28 = 196$ bet. Xuddi shu natijani bitta bo'lish bilan olish mumkin: $84 : \frac{3}{7} = 84 \cdot \frac{7}{3} = 196$.</p>
<div class="box rule"><b>Qoida.</b> Agar noma'lum sonning $\frac{m}{n}$ qismi $b$ ga teng bo'lsa, sonning o'zi: $$b : \frac{m}{n} = b \cdot \frac{n}{m} = (b : m) \cdot n.$$ Ya'ni ma'lum qismni kasrga bo'lamiz (teskari kasrga ko'paytiramiz).</div>
<p>Darslikdagi konsert masalasini ko'rib chiqamiz. Unda butunning qismi to'g'ridan-to'g'ri berilmagan — uni avval topish kerak.</p>
<figure class="fig"><svg viewBox="0 0 540 190" role="img" aria-label="Tomoshabinlar 12 bo'lakka bo'lingan: 3 bo'lak kattalar, 5 bo'lak qizlar, 4 bo'lak o'g'il bolalar"><text x="80" y="30" text-anchor="middle" fill="currentColor" font-size="15">kattalar 1/4</text><text x="240" y="30" text-anchor="middle" fill="currentColor" font-size="15">qizlar 5/12</text><text x="420" y="30" text-anchor="middle" fill="currentColor" font-size="15">o'g'il bolalar</text><rect x="20" y="44" width="120" height="50" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="140" y="44" width="200" height="50" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><rect x="340" y="44" width="160" height="50" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"><line x1="60" y1="44" x2="60" y2="94"/><line x1="100" y1="44" x2="100" y2="94"/><line x1="180" y1="44" x2="180" y2="94"/><line x1="220" y1="44" x2="220" y2="94"/><line x1="260" y1="44" x2="260" y2="94"/><line x1="300" y1="44" x2="300" y2="94"/><line x1="380" y1="44" x2="380" y2="94"/><line x1="420" y1="44" x2="420" y2="94"/><line x1="460" y1="44" x2="460" y2="94"/></g><text x="420" y="124" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4 bo'lak = 32</text><text x="420" y="148" text-anchor="middle" fill="currentColor" font-size="16">1 bo'lak = 8</text><text x="190" y="140" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">jami: 12 · 8 = 96</text></svg><figcaption>Konsert masalasining chizma-modeli: butun 12 ta teng bo'lakka bo'lingan.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> Konsert zalidagi tomoshabinlarning $\frac{1}{4}$ qismi — kattalar. Yosh tomoshabinlarning $\frac{5}{9}$ qismi — qizlar, qolgani — o'g'il bolalar. Zalda 32 nafar o'g'il bola bor. Jami tomoshabinlar nechta?
<ol class="steps">
<li>Yosh tomoshabinlar: $1 - \frac{1}{4} = \frac{3}{4}$ qism.</li>
<li>Qizlar — yoshlarning $\frac{5}{9}$ qismi, ya'ni butunning $\frac{3}{4} \cdot \frac{5}{9} = \frac{15}{36} = \frac{5}{12}$ qismi.</li>
<li>O'g'il bolalar: $\frac{3}{4} - \frac{5}{12} = \frac{9}{12} - \frac{5}{12} = \frac{4}{12} = \frac{1}{3}$ qism.</li>
<li>Butunning $\frac{1}{3}$ qismi 32 ga teng: $32 : \frac{1}{3} = 32 \cdot 3 = 96$.</li>
<li>Tekshiruv: kattalar $96 : 4 = 24$, yoshlar 72, qizlar $72 \cdot \frac{5}{9} = 40$, o'g'il bolalar $72 - 40 = 32$ ✓.</li>
</ol>
<p><b>Javob:</b> 96 nafar tomoshabin.</p></div>
<div class="box ex"><b>4-misol.</b> Idishning $\frac{5}{8}$ qismi suv bilan to'la edi. Ravshan unga 95 cm³ suv quygach, idishning $\frac{5}{6}$ qismi to'ldi. Idishning hajmini toping.
<ol class="steps">
<li>95 cm³ suv idishning qancha qismini egalladi? $\frac{5}{6} - \frac{5}{8} = \frac{20}{24} - \frac{15}{24} = \frac{5}{24}$.</li>
<li>Butunning $\frac{5}{24}$ qismi = 95 cm³. Bo'laklar usulida: 5 bo'lak = 95, 1 bo'lak = $95 : 5 = 19$, 24 bo'lak = $24 \cdot 19 = 456$.</li>
<li>Kasr usulida: $95 : \frac{5}{24} = 95 \cdot \frac{24}{5} = 19 \cdot 24 = 456$.</li>
</ol>
<p><b>Javob:</b> 456 cm³.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Qismi 84 ga teng sonni toping" degan joyda 84 ni kasrga ko'paytirib yuborish: $84 \cdot \frac{3}{7} = 36$. Mantiqiy tekshiruv yordam beradi: qism butundan kichik bo'ladi, demak butun 84 dan <b>katta</b> bo'lishi kerak. 36 esa kichik — demak, amal noto'g'ri tanlangan.</div>

<h3>Qolganining qismi — kasrni kasrga ko'paytirish</h3>
<p>Ko'p masalalarda "qolganining $\frac{2}{3}$ qismi" kabi gaplar uchraydi. Bu yerda $\frac{2}{3}$ — butunning emas, <b>qolgan qismning</b> ulushi. Uni butunga nisbatan ifodalash uchun ikki kasrni ko'paytiramiz: qismning qismi = kasrlar ko'paytmasi.</p>
<div class="box rule"><b>Qoida.</b> Agar biror qism butunning $\frac{a}{b}$ qismi bo'lsa, uning $\frac{c}{d}$ qismi butunning $\frac{a}{b} \cdot \frac{c}{d}$ qismini tashkil qiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 190" role="img" aria-label="Farruxning puli 5 bo'lakka bo'lingan: 2 bo'lak shim, 2 bo'lak futbolkalar, 1 bo'lak qolgan"><text x="116" y="30" text-anchor="middle" fill="currentColor" font-size="15">shim: 2/5</text><text x="356" y="30" text-anchor="middle" fill="currentColor" font-size="15">qolgani: 3/5</text><rect x="20" y="44" width="192" height="50" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="212" y="44" width="192" height="50" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><rect x="404" y="44" width="96" height="50" fill="none" stroke="currentColor" stroke-width="2"/><line x1="116" y1="44" x2="116" y2="94" stroke="currentColor" stroke-dasharray="3 3"/><line x1="308" y1="44" x2="308" y2="94" stroke="currentColor" stroke-dasharray="3 3"/><text x="260" y="75" text-anchor="middle" fill="currentColor" font-size="15">3</text><text x="356" y="75" text-anchor="middle" fill="currentColor" font-size="15">3</text><text x="308" y="122" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">6 ta futbolka = 2 bo'lak</text><text x="452" y="122" text-anchor="middle" fill="currentColor" font-size="15">1/3</text><text x="260" y="160" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">1 bo'lak = 3 ta, 5 bo'lak = 15 ta futbolka</text></svg><figcaption>Qolgan $\frac{3}{5}$ qism 3 bo'lak; uning $\frac{2}{3}$ qismi — 2 bo'lak, ya'ni butunning $\frac{2}{5}$ qismi.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> Farrux pulining $\frac{2}{5}$ qismiga shim, qolgan pulining $\frac{2}{3}$ qismiga 6 ta futbolka sotib oldi. Agar u hamma puliga futbolka olganida, nechta futbolka olardi?
<ol class="steps">
<li>Qolgan pul: $1 - \frac{2}{5} = \frac{3}{5}$.</li>
<li>Futbolkaga ketgan pul — butunning $\frac{3}{5} \cdot \frac{2}{3} = \frac{2}{5}$ qismi.</li>
<li>Butunning $\frac{2}{5}$ qismiga 6 ta futbolka → butun pulga $6 : \frac{2}{5} = 6 \cdot \frac{5}{2} = 15$ ta.</li>
</ol>
<p><b>Javob:</b> 15 ta futbolka.</p></div>
<div class="box ex"><b>6-misol.</b> Sinfdagi o'quvchilarning $\frac{5}{6}$ qismi o'naqay, qolgani chapaqay. O'naqaylarning $\frac{2}{5}$ qismi va chapaqaylarning $\frac{1}{2}$ qismi — qizlar. Qizlar sinfning qancha qismini tashkil qiladi?
<ol class="steps">
<li>O'naqay qizlar: $\frac{5}{6} \cdot \frac{2}{5} = \frac{10}{30} = \frac{1}{3}$.</li>
<li>Chapaqaylar: $1 - \frac{5}{6} = \frac{1}{6}$; chapaqay qizlar: $\frac{1}{6} \cdot \frac{1}{2} = \frac{1}{12}$.</li>
<li>Barcha qizlar: $\frac{1}{3} + \frac{1}{12} = \frac{4}{12} + \frac{1}{12} = \frac{5}{12}$.</li>
</ol>
<p><b>Javob:</b> sinfning $\frac{5}{12}$ qismi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Turli butunlarning qismlarini to'g'ridan-to'g'ri qo'shish: "$\frac{2}{5} + \frac{1}{2}$ qismi qizlar" deb yozish noto'g'ri, chunki $\frac{2}{5}$ — o'naqaylarning, $\frac{1}{2}$ esa chapaqaylarning qismi. Avval har birini <b>bitta umumiy butunga</b> (butun sinfga) keltiring, keyin qo'shing.</div>

<h3>Nechta bo'lak sig'adi? — kasrga bo'lish va qoldiq</h3>
<p>"12 m arqonni $\frac{3}{4}$ m li bo'laklarga bo'lsak, nechta bo'lak chiqadi?" Bu savol aslida: "12 ning ichida nechta $\frac{3}{4}$ bor?" Bunday savollarga bo'lish javob beradi: $12 : \frac{3}{4} = 12 \cdot \frac{4}{3} = 16$. Sonlar o'qida buni $\frac{3}{4}$ uzunlikdagi sakrashlar bilan ko'rish mumkin.</p>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Sonlar o'qida 0 dan 3 gacha 3/4 uzunlikdagi 4 ta sakrash"><line x1="30" y1="110" x2="535" y2="110" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="40" y1="102" x2="40" y2="118"/><line x1="80" y1="105" x2="80" y2="115"/><line x1="120" y1="105" x2="120" y2="115"/><line x1="160" y1="105" x2="160" y2="115"/><line x1="200" y1="102" x2="200" y2="118"/><line x1="240" y1="105" x2="240" y2="115"/><line x1="280" y1="105" x2="280" y2="115"/><line x1="320" y1="105" x2="320" y2="115"/><line x1="360" y1="102" x2="360" y2="118"/><line x1="400" y1="105" x2="400" y2="115"/><line x1="440" y1="105" x2="440" y2="115"/><line x1="480" y1="105" x2="480" y2="115"/><line x1="520" y1="102" x2="520" y2="118"/></g><g fill="none" stroke="var(--blue2)" stroke-width="3"><path d="M40 108 Q100 40 160 108"/><path d="M160 108 Q220 40 280 108"/><path d="M280 108 Q340 40 400 108"/><path d="M400 108 Q460 40 520 108"/></g><g fill="currentColor" font-size="16" text-anchor="middle" font-weight="700"><text x="100" y="62">1</text><text x="220" y="62">2</text><text x="340" y="62">3</text><text x="460" y="62">4</text></g><g fill="currentColor" font-size="16" text-anchor="middle"><text x="40" y="140">0</text><text x="200" y="140">1</text><text x="360" y="140">2</text><text x="520" y="140">3</text></g></svg><figcaption>3 ning ichida $\frac{3}{4}$ ning 4 tasi bor: $3 : \frac{3}{4} = 4$.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> 12 m arqon har biri $\frac{3}{4}$ m li bo'laklarga bo'lindi. Aziza 3 ta bo'lak oldi. Jamshid 1 ta bo'lak olib, uning $\frac{4}{5}$ qismini quti bog'lashga ishlatdi. a) Nechta bo'lak hosil bo'ldi? b) Aziza necha metr oldi? c) Jamshid necha metr ishlatdi?
<ol class="steps">
<li>a) $12 : \frac{3}{4} = 12 \cdot \frac{4}{3} = 16$ ta bo'lak.</li>
<li>b) $3 \cdot \frac{3}{4} = \frac{9}{4} = 2\frac{1}{4}$ m.</li>
<li>c) $\frac{3}{4}$ m ning $\frac{4}{5}$ qismi: $\frac{3}{4} \cdot \frac{4}{5} = \frac{3}{5}$ m.</li>
</ol>
<p><b>Javob:</b> a) 16 ta; b) $\frac{9}{4}$ m; c) $\frac{3}{5}$ m.</p></div>
<p>Har doim ham bo'lish butun son chiqavermaydi. Shunda masala ma'nosiga qarab javob beramiz: paketlar, avtobuslar, bo'laklar soni faqat <b>butun</b> bo'ladi.</p>
<div class="box ex"><b>8-misol.</b> Sorada $\frac{5}{6}$ kg shakar bor. Uni har biriga $\frac{3}{8}$ kg dan paketlarga soldi. a) Eng ko'pi bilan nechta to'la paket chiqadi? b) Qancha shakar paketlanmay qoladi?
<ol class="steps">
<li>$\frac{5}{6} : \frac{3}{8} = \frac{5}{6} \cdot \frac{8}{3} = \frac{40}{18} = \frac{20}{9} = 2\frac{2}{9}$.</li>
<li>To'la paketlar faqat butun bo'ladi — 2 ta.</li>
<li>2 ta paketga ketgan shakar: $2 \cdot \frac{3}{8} = \frac{3}{4}$ kg.</li>
<li>Qolgani: $\frac{5}{6} - \frac{3}{4} = \frac{10}{12} - \frac{9}{12} = \frac{1}{12}$ kg.</li>
</ol>
<p><b>Javob:</b> a) 2 ta; b) $\frac{1}{12}$ kg.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Qoldiqni topishda $\frac{2}{9}$ ni javob qilib yozmang! $\frac{2}{9}$ — bu <b>paketning</b> qismi, shakarning kilogrammi emas. Qoldiq kilogrammda: $\frac{2}{9} \cdot \frac{3}{8} = \frac{1}{12}$ kg — natija bir xil chiqdi.</div>

<h3>Bo'laklar usuli: avval "1 bo'lak" ni toping</h3>
<p>Murakkab masalalarda kasrlar bilan ishlash o'rniga butunni <b>teng bo'laklar</b> soniga aylantirish qulay. Bo'laklar sonini shunday tanlaymiz-ki, masaladagi barcha qismlar butun sondagi bo'laklar bo'lsin (ko'pincha maxrajlarning EKUKi). So'ng ma'lum miqdorga to'g'ri keladigan bo'laklar sonini topamiz, "1 bo'lak" ni hisoblaymiz va kerakli bo'laklar soniga ko'paytiramiz.</p>
<div class="box ex"><b>9-misol.</b> Laylo 64 ta tugmani ko'ylaklarga, qolganining $\frac{5}{8}$ qismini koftalarga ishlatdi. Shundan so'ng unda barcha tugmalarning $\frac{1}{4}$ qismi qoldi. Laylo hammasi bo'lib nechta tugma ishlatgan?
<ol class="steps">
<li>Ko'ylaklardan keyingi qoldiqning $\frac{5}{8}$ qismi ishlatildi, demak $\frac{3}{8}$ qismi qoldi. Bu qoldiqni 8 bo'lak desak, oxirida 3 bo'lak qoladi.</li>
<li>Oxirida qolgani butunning $\frac{1}{4}$ qismi: 3 bo'lak = $\frac{1}{4}$ butun, demak butun $4 \cdot 3 = 12$ bo'lak.</li>
<li>Ko'ylaklarga ketgan 64 ta tugma: $12 - 8 = 4$ bo'lak. 1 bo'lak = $64 : 4 = 16$ ta.</li>
<li>Koftalarga: 5 bo'lak = $5 \cdot 16 = 80$ ta. Jami ishlatilgan: $64 + 80 = 144$ ta.</li>
<li>Tekshiruv: butun $12 \cdot 16 = 192$, qolgan $3 \cdot 16 = 48 = 192 : 4$ ✓.</li>
</ol>
<p><b>Javob:</b> 144 ta tugma.</p></div>
<div class="box ex"><b>10-misol.</b> Temur akada 510 ta qulupnayli va shokoladli tort bor edi. Ikkala turdan bir xil miqdorda sotgach, qulupnaylining $\frac{2}{5}$ qismi va shokoladlining $\frac{3}{4}$ qismi qoldi. Nechta tort sotilmay qoldi?
<ol class="steps">
<li>Qulupnaylidan $\frac{3}{5}$ qismi, shokoladlidan $\frac{1}{4}$ qismi sotilgan — va bu ikki miqdor teng.</li>
<li>Sotilgan miqdorni 3 bo'lak deylik. Qulupnayli: $\frac{3}{5}$ qismi 3 bo'lak → jami 5 bo'lak, qolgani 2 bo'lak.</li>
<li>Shokoladli: $\frac{1}{4}$ qismi 3 bo'lak → jami 12 bo'lak, qolgani 9 bo'lak.</li>
<li>Hammasi: $5 + 12 = 17$ bo'lak = 510, 1 bo'lak = 30.</li>
<li>Qolgani: $2 + 9 = 11$ bo'lak = $11 \cdot 30 = 330$ ta.</li>
</ol>
<p><b>Javob:</b> 330 ta tort sotilmay qoldi.</p></div>

<h3>Farq usuli: ikki holatni solishtiring</h3>
<p>Ba'zan masalada bitta noma'lum narsa (masalan, idishning o'z massasi) ikki holatda ham ishtirok etadi. Shunda ikki holatning <b>farqiga</b> qaraymiz — noma'lum narsa ayirishda yo'qoladi.</p>
<div class="box ex"><b>11-misol.</b> Idishning $\frac{2}{5}$ qismi suv bilan to'ldirilsa, uning massasi 520 g, yarmi to'ldirilsa — 600 g. a) Suv bilan to'la idish massasini toping. b) Bo'sh idish massasini toping.
<ol class="steps">
<li>Ikki holatning farqi: suv $\frac{1}{2} - \frac{2}{5} = \frac{5}{10} - \frac{4}{10} = \frac{1}{10}$ qismga ko'p, massa $600 - 520 = 80$ g ga ko'p.</li>
<li>Demak, to'la idishdagi suv: $80 : \frac{1}{10} = 800$ g.</li>
<li>Yarim idishdagi suv: $800 : 2 = 400$ g; bo'sh idish: $600 - 400 = 200$ g.</li>
<li>To'la idish: $200 + 800 = 1000$ g.</li>
</ol>
<p><b>Javob:</b> a) 1000 g; b) 200 g.</p></div>
<div class="box ex"><b>12-misol.</b> Dilshoda har kuni bir xil miqdorda atir sepadi. 8-kun oxirida atirning $\frac{1}{3}$ qismi qoldi, 10-kun oxirida esa 100 ml qoldi. Dastlab qancha atir bo'lgan?
<ol class="steps">
<li>8 kunda $1 - \frac{1}{3} = \frac{2}{3}$ qism sarflangan. 1 kunda: $\frac{2}{3} : 8 = \frac{2}{24} = \frac{1}{12}$ qism.</li>
<li>Yana 2 kunda $2 \cdot \frac{1}{12} = \frac{1}{6}$ qism sarflandi; qoldi: $\frac{1}{3} - \frac{1}{6} = \frac{1}{6}$ qism.</li>
<li>$\frac{1}{6}$ qism = 100 ml → butun $100 : \frac{1}{6} = 600$ ml.</li>
</ol>
<p><b>Javob:</b> 600 ml.</p></div>

<h3>Qaysi so'z — qaysi amal: yig'ma jadval</h3>
<table class="tbl">
<tr><th>Masaladagi gap</th><th>Amal</th><th>Misol</th></tr>
<tr><td>"$a$ ning $\frac{m}{n}$ qismi"</td><td>ko'paytirish: $a \cdot \frac{m}{n}$</td><td>40 ning $\frac{3}{8}$ qismi: 15</td></tr>
<tr><td>"$\frac{m}{n}$ qismi $b$ ga teng son"</td><td>bo'lish: $b : \frac{m}{n}$</td><td>$\frac{3}{4}$ qismi 27: son 36</td></tr>
<tr><td>"qancha qismi qoldi?"</td><td>ayirish: $1 - \frac{m}{n}$</td><td>$1 - \frac{3}{8} = \frac{5}{8}$</td></tr>
<tr><td>"qolganining $\frac{c}{d}$ qismi"</td><td>kasrlarni ko'paytirish</td><td>$\frac{3}{5} \cdot \frac{2}{3} = \frac{2}{5}$</td></tr>
<tr><td>"nechta $\frac{m}{n}$ sig'adi?"</td><td>bo'lish, butun qismini olish</td><td>$6 : \frac{3}{4} = 8$</td></tr>
<tr><td>"necha marta ko'p?"</td><td>bo'lish</td><td>$\frac{5}{6} : \frac{5}{12} = 2$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Natijani mantiq bilan tekshiring. Sonning to'g'ri kasr qismi sonning o'zidan <b>kichik</b>; qismiga ko'ra topilgan son qismdan <b>katta</b>; to'g'ri kasrga bo'lganda natija <b>kattalashadi</b>.</div>

<h3>Ko'p uchraydigan xatolar va ularning oldini olish</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Qolganining" so'zini o'tkazib yuborish. "Pulining $\frac{1}{3}$ qismini, so'ng qolganining $\frac{1}{2}$ qismini sarfladi" — bu jami $\frac{1}{3} + \frac{1}{2} = \frac{5}{6}$ emas! To'g'risi: $\frac{1}{3} + \frac{2}{3} \cdot \frac{1}{2} = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}$, qolgani $\frac{1}{3}$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Paketlar sonini kasr bilan yozish. $\frac{5}{6} : \frac{3}{8} = 2\frac{2}{9}$ bo'lsa ham, to'la paketlar soni — 2 ta. Javob doim masala ma'nosiga mos bo'lsin: odamlar, daraxtlar, paketlar butun son bilan sanaladi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Birliklarni aralashtirish. "1 soatning $\frac{3}{4}$ qismi" — 0,75 minut emas, $60 \cdot \frac{3}{4} = 45$ minut. Avval kattalikni kichik birlikka o'tkazing (soat → minut, kg → g, m → cm), keyin kasrni qo'llang.</div>

<h3>Tarixdan va hayotda</h3>
<div class="box fact"><b>Tarixdan.</b> Kasrli matnli masalalar juda qadimiy. Taxminan 3600 yil oldin yozilgan misrlik kotib Axmes papirusida (Rind papirusi) "bir son va uning ettidan biri birgalikda 19 ga teng; son nechaga teng?" kabi masalalar bor. Qadimgi yunon to'plamida esa Diofant haqida mashhur topishmoq saqlangan: uning hayotining $\frac{1}{6}$ qismi bolalikda, $\frac{1}{12}$ qismi yigitlikda o'tgan, yana $\frac{1}{7}$ qismidan keyin uylangan... Bu masalani uyga vazifada o'zingiz yechib ko'rasiz.</div>
<div class="box fact"><b>Hayotda.</b> Chizma-model (bo'laklar modeli) Singapur maktablarida "bar model" nomi bilan keng qo'llanadi va ko'p mamlakatlarda o'quvchilarga matnli masalalarni yechishni o'rgatishning eng samarali usullaridan biri hisoblanadi. Kundalik hayotda ham kasrli masalalar har qadamda: retseptdagi masalliqlarni kamaytirish ("$\frac{3}{4}$ stakan unning yarmi"), chegirmalar, oilaviy byudjetni taqsimlash, bakdagi benzin ("bakning $\frac{1}{4}$ qismi qoldi").</div>

<h3>Xulosa</h3>
<ul>
<li>Avval "butun nima?" degan savolga javob bering va chizma-model chizing.</li>
<li>Sonning qismi: $a \cdot \frac{m}{n}$ (ko'paytirish).</li>
<li>Qismiga ko'ra son: $b : \frac{m}{n} = b \cdot \frac{n}{m}$ (bo'lish).</li>
<li>Qolganining qismi — kasrlar ko'paytmasi: butunning $\frac{a}{b} \cdot \frac{c}{d}$ qismi.</li>
<li>"Nechta sig'adi?" — bo'lish; to'la bo'laklar soni — natijaning butun qismi, qoldiqni ayirish bilan toping.</li>
<li>Bo'laklar usuli: butunni teng bo'laklarga aylantiring, "1 bo'lak" ni toping, keyin ko'paytiring.</li>
<li>Farq usuli: ikki holatni solishtirsangiz, umumiy noma'lum yo'qoladi.</li>
<li>Har doim javobni shartga qo'yib tekshiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Sinfda 48 o'quvchi bor. Ularning $\frac{5}{8}$ qismi qizlar. Sinfda nechta qiz bor?`,
      steps: String.raw`<ol class="steps"><li>"48 ning $\frac{5}{8}$ qismi" — ko'paytirish.</li><li>1 bo'lak: $48 : 8 = 6$.</li><li>5 bo'lak: $5 \cdot 6 = 30$.</li></ol><p>Tekshiruv: o'g'il bolalar $48 - 30 = 18 = 3 \cdot 6$ ✓.</p>`,
      a: String.raw`30 ta qiz`
    },
    {
      q: String.raw`Bola kitobning $\frac{3}{7}$ qismini o'qidi, bu 84 bet. Kitob necha betdan iborat?`,
      steps: String.raw`<ol class="steps"><li>Qism ma'lum, butun noma'lum — bo'lish: $84 : \frac{3}{7}$.</li><li>$84 \cdot \frac{7}{3} = 28 \cdot 7 = 196$.</li></ol><p>Tekshiruv: $196 \cdot \frac{3}{7} = 84$ ✓.</p>`,
      a: String.raw`196 bet`
    },
    {
      q: String.raw`Madina 4 ta pirogni bo'laklarga bo'ldi. Har bir bo'lak bitta pirogning $\frac{1}{6}$ qismi. Jami nechta bo'lak bo'ldi?`,
      steps: String.raw`<ol class="steps"><li>"4 da nechta $\frac{1}{6}$ bor?" — bo'lish.</li><li>$4 : \frac{1}{6} = 4 \cdot 6 = 24$.</li></ol>`,
      a: String.raw`24 ta bo'lak`
    },
    {
      q: String.raw`Lola opa 42 kg un sotib oldi. Unning $\frac{3}{7}$ qismini ishlatdi, qolganini $\frac{4}{5}$ kg dan paketlarga soldi. Necha paket un bo'ldi?`,
      steps: String.raw`<ol class="steps"><li>Qolgan qism: $1 - \frac{3}{7} = \frac{4}{7}$.</li><li>Qolgan un: $42 \cdot \frac{4}{7} = 24$ kg.</li><li>Paketlar: $24 : \frac{4}{5} = 24 \cdot \frac{5}{4} = 30$.</li></ol>`,
      a: String.raw`30 ta paket`
    },
    {
      q: String.raw`Ravshanning onasi pitsaning $\frac{1}{4}$ qismini qo'shnisiga berdi. Qolganini har biri butun pitsaning $\frac{3}{20}$ qismi bo'lgan bo'laklarga bo'ldi. Nechta bo'lak chiqdi?`,
      steps: String.raw`<ol class="steps"><li>Qolgan qism: $1 - \frac{1}{4} = \frac{3}{4}$.</li><li>$\frac{3}{4} : \frac{3}{20} = \frac{3}{4} \cdot \frac{20}{3} = 5$.</li></ol>`,
      a: String.raw`5 ta bo'lak`
    },
    {
      q: String.raw`Zaldagi o'quvchilarning $\frac{5}{8}$ qismi o'g'il bolalar. O'g'il bolalarning $\frac{1}{10}$ qismi ko'zoynak taqadi. 144 nafar o'g'il bola ko'zoynak taqmaydi. Zalda necha nafar o'quvchi bor?`,
      steps: String.raw`<ol class="steps"><li>Ko'zoynak taqmaydigan o'g'il bolalar — o'g'il bolalarning $1 - \frac{1}{10} = \frac{9}{10}$ qismi.</li><li>O'g'il bolalar: $144 : \frac{9}{10} = 144 \cdot \frac{10}{9} = 160$.</li><li>Barcha o'quvchilar: $160 : \frac{5}{8} = 160 \cdot \frac{8}{5} = 256$.</li></ol><p>Tekshiruv: $256 \cdot \frac{5}{8} = 160$, $160 \cdot \frac{1}{10} = 16$, $160 - 16 = 144$ ✓.</p>`,
      a: String.raw`256 nafar`
    },
    {
      q: String.raw`Sitora noklarining $\frac{1}{6}$ qismini Halimaga, qolganining $\frac{4}{5}$ qismini Jamilaga berdi. Halimaga 18 ta nok bergan bo'lsa, Jamilaga nechta nok bergan?`,
      steps: String.raw`<ol class="steps"><li>Barcha noklar: $18 : \frac{1}{6} = 108$.</li><li>Qolgani: $108 - 18 = 90$.</li><li>Jamilaga: $90 \cdot \frac{4}{5} = 72$.</li></ol><p>Kasr usulida: Jamilaga butunning $\frac{5}{6} \cdot \frac{4}{5} = \frac{2}{3}$ qismi, $108 \cdot \frac{2}{3} = 72$ ✓.</p>`,
      a: String.raw`72 ta nok`
    },
    {
      q: String.raw`G'afur 600 000 so'm pulining $\frac{1}{5}$ qismini sarfladi, $\frac{3}{10}$ qismini o'ziga olib qo'ydi. Qolganini bir nechta xayriya tadbiriga ishlatdi: har bir tadbirga qolgan pulining $\frac{1}{6}$ qismini sarfladi. a) Nechta tadbirda qatnashgan? b) Har biriga qancha pul sarflagan?`,
      steps: String.raw`<ol class="steps"><li>Qolgan pul: $1 - \frac{1}{5} - \frac{3}{10} = \frac{1}{2}$, ya'ni $300\,000$ so'm.</li><li>a) Qolgan pulda $\frac{1}{6}$ ning nechtasi bor: $1 : \frac{1}{6} = 6$ ta tadbir.</li><li>b) $300\,000 \cdot \frac{1}{6} = 50\,000$ so'm.</li></ol>`,
      a: String.raw`a) 6 ta; b) 50 000 so'm`
    },
    {
      q: String.raw`Temur akaning 72 m² yerining $\frac{5}{6}$ qismiga mevali daraxtlar ekilgan. Har bir meva turi uchun butun yerning $\frac{5}{18}$ qismi ajratilgan. a) Necha xil mevali daraxt ekilgan? b) Har bir meva turiga necha m² yer ajratilgan?`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{5}{6} : \frac{5}{18} = \frac{5}{6} \cdot \frac{18}{5} = 3$ xil.</li><li>b) $72 \cdot \frac{5}{18} = 4 \cdot 5 = 20$ m².</li></ol><p>Tekshiruv: $3 \cdot 20 = 60 = 72 \cdot \frac{5}{6}$ ✓.</p>`,
      a: String.raw`a) 3 xil; b) 20 m²`
    },
    {
      q: String.raw`Idishning $\frac{2}{5}$ qismi suvga to'lsa, massasi 520 g; yarmi to'lsa, 600 g. Bo'sh idishning massasini toping.`,
      steps: String.raw`<ol class="steps"><li>Farq: $\frac{1}{2} - \frac{2}{5} = \frac{1}{10}$ qism suv = $600 - 520 = 80$ g.</li><li>To'la idishdagi suv: $80 \cdot 10 = 800$ g.</li><li>Yarim idishdagi suv 400 g, bo'sh idish: $600 - 400 = 200$ g.</li></ol>`,
      a: String.raw`200 g`
    },
    {
      q: String.raw`★ Dilshoda har kuni bir xil miqdorda atir sepadi. 8-kun oxirida atirning $\frac{1}{3}$ qismi qoldi, 10-kun oxirida 100 ml qoldi. Dastlab idishda qancha atir bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>8 kunda $\frac{2}{3}$ qism, 1 kunda $\frac{2}{3} : 8 = \frac{1}{12}$ qism sarflanadi.</li><li>10-kun oxirida: $\frac{1}{3} - 2 \cdot \frac{1}{12} = \frac{1}{6}$ qism qoldi.</li><li>$100 : \frac{1}{6} = 600$ ml.</li></ol>`,
      a: String.raw`600 ml`
    }
  ],
  homework: [
    { q: String.raw`40 ning $\frac{3}{8}$ qismini toping.`, a: ["15"] },
    { q: String.raw`90 ning $\frac{7}{10}$ qismini toping.`, a: ["63"] },
    { q: String.raw`$\frac{3}{4}$ qismi 27 ga teng sonni toping.`, a: ["36"], hint: String.raw`Qism ma'lum — kasrga bo'ling.` },
    { q: String.raw`$\frac{2}{5}$ qismi 14 ga teng sonni toping.`, a: ["35"] },
    { q: String.raw`$\frac{3}{5}$ ning $\frac{5}{9}$ qismini toping. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/3"] },
    { q: String.raw`Butunning $\frac{3}{8}$ qismi ishlatildi. Butunning qancha qismi qoldi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/8"] },
    { q: String.raw`6 ning ichida nechta $\frac{3}{4}$ bor?`, a: ["8"] },
    { q: String.raw`$\frac{5}{6}$ soni $\frac{5}{12}$ dan necha marta katta?`, a: ["2"] },
    { q: String.raw`Hisoblang: $\frac{9}{2} : \frac{3}{4}$.`, a: ["6"] },
    { q: String.raw`$\frac{2}{3}$ qismi $\frac{5}{6}$ ga teng sonni toping. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 7/4).`, a: ["5/4"], hint: String.raw`$\frac{5}{6} : \frac{2}{3}$ ni hisoblang.` },
    { q: String.raw`1 soat 30 minutning $\frac{2}{3}$ qismi necha minut?`, a: ["60"], hint: String.raw`Avval vaqtni minutga o'tkazing.` },
    { q: String.raw`1 kg ning $\frac{3}{8}$ qismi necha gramm?`, a: ["375"] },
    { q: String.raw`1 m ning $\frac{4}{5}$ qismi necha santimetr?`, a: ["80"] },
    { q: String.raw`Butunning $\frac{2}{5}$ qismi olindi, so'ng qolganining $\frac{1}{2}$ qismi olindi. Jami butunning qancha qismi olindi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["7/10"] },
    { q: String.raw`Butunning $\frac{1}{4}$ qismi va $\frac{1}{3}$ qismi olindi. Butunning qancha qismi qoldi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/12"] },
    { q: String.raw`Qaysi son katta: 60 ning $\frac{3}{4}$ qismimi yoki $\frac{3}{4}$ qismi 60 ga teng sonmi? Kattasini yozing.`, a: ["80"] },
    { q: String.raw`Hisoblang: $\left(\frac{1}{2} + \frac{1}{3}\right) \cdot \frac{6}{5}$.`, a: ["1"] },
    { q: String.raw`Hisoblang: $\left(\frac{5}{6} - \frac{1}{4}\right) : \frac{7}{8}$. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/3"] },
    { q: String.raw`Sinfda 32 o'quvchi bor. Ularning $\frac{3}{8}$ qismi a'lochilar. Sinfda nechta a'lochi bor?`, a: ["12"] },
    { q: String.raw`Sayohatchi 24 km yo'lning $\frac{5}{6}$ qismini bosib o'tdi. Unga yana necha km yurish qoldi?`, a: ["4"] },
    { q: String.raw`Bakning $\frac{3}{5}$ qismi benzin bilan to'la, bu 45 litr. Bakka jami necha litr benzin sig'adi?`, a: ["75"] },
    { q: String.raw`Aziz kitobning $\frac{2}{9}$ qismini o'qidi, unga yana 70 bet o'qish qoldi. Kitob necha bet?`, a: ["90"], hint: String.raw`70 bet kitobning qancha qismi?` },
    { q: String.raw`15 kg asal $\frac{3}{4}$ kg li bankalarga quyildi. Nechta banka kerak bo'ldi?`, a: ["20"] },
    { q: String.raw`Bitta ko'ylakka $\frac{7}{4}$ m mato ketadi. $\frac{21}{4}$ m matodan nechta ko'ylak tikish mumkin?`, a: ["3"] },
    { q: String.raw`Oilaning 600 000 so'm pulining $\frac{1}{3}$ qismi oziq-ovqatga, qolganining $\frac{3}{4}$ qismi kommunal to'lovlarga sarflandi. Necha so'm qoldi? (Javobni bo'shliqsiz son bilan yozing.)`, a: ["100000"] },
    { q: String.raw`Tomoshabinlarning $\frac{1}{3}$ qismi kattalar, qolganlari bolalar. Bolalarning $\frac{3}{8}$ qismi qizlar, qolganlari o'g'il bolalar. O'g'il bolalar 50 nafar. Jami tomoshabinlar necha nafar?`, a: ["120"] },
    { q: String.raw`Bog'dagi daraxtlarning $\frac{2}{5}$ qismi olma, qolganining $\frac{2}{3}$ qismi o'rik, qolgan 30 tasi gilos. Bog'da jami nechta daraxt bor?`, a: ["150"] },
    { q: String.raw`Idishning $\frac{3}{8}$ qismi suvga to'la edi. Unga 60 ml suv qo'shilgach, $\frac{5}{8}$ qismi to'ldi. Idishning hajmi necha ml?`, a: ["240"] },
    { q: String.raw`Sorada $\frac{5}{6}$ kg shakar bor. Uni $\frac{3}{8}$ kg dan paketlarga solsa, eng ko'pi bilan nechta to'la paket chiqadi?`, a: ["2"] },
    { q: String.raw`Oldingi masalada qancha shakar paketlanmay qoladi? Javobni kilogrammda, qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/12"] },
    { q: String.raw`Farrux lotereyada pul yutdi. Pulining yarmini onasiga berdi, qolganining $\frac{1}{4}$ qismini o'ziga olib qoldi, qolgan pulni 4 nafar jiyaniga teng bo'lib berdi. Har bir jiyani 30 000 so'm oldi. Farrux qancha pul yutgan? (Bo'shliqsiz son bilan yozing.)`, a: ["320000"], hint: String.raw`Oxiridan boshlang: jiyanlarga jami qancha berildi?` },
    { q: String.raw`Sinf o'quvchilarining $\frac{3}{4}$ qismi o'naqay, qolgani chapaqay. O'naqaylarning $\frac{1}{3}$ qismi va chapaqaylarning $\frac{3}{5}$ qismi qizlar. Qizlar sinfning qancha qismini tashkil qiladi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/5"] },
    { q: String.raw`Do'konda jami 280 ta olma va nok bor edi. Ikkala mevadan bir xil miqdorda sotilgach, olmalarning $\frac{1}{3}$ qismi va noklarning $\frac{3}{5}$ qismi qoldi. Nechta meva sotilmay qoldi?`, a: ["140"], hint: String.raw`Sotilgan miqdorni bo'laklar bilan ifodalang.` },
    { q: String.raw`Arqonning $\frac{3}{4}$ m li bo'lagining $\frac{4}{5}$ qismi ishlatildi. Necha metr ishlatildi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/5"] },
    { q: String.raw`Idishning $\frac{1}{4}$ qismi suvga to'lsa, massasi 380 g, $\frac{3}{4}$ qismi to'lsa — 680 g. Suvga to'la idishning massasi necha gramm?`, a: ["830"], hint: String.raw`Ikki holatning farqi suvning qancha qismiga to'g'ri keladi?` },
    { q: String.raw`★ Diofant topishmog'i: uning hayotining $\frac{1}{6}$ qismi bolalikda, $\frac{1}{12}$ qismi yigitlikda o'tdi, yana $\frac{1}{7}$ qismidan keyin uylandi. 5 yildan so'ng o'g'li tug'ildi; o'g'li otasining umrining yarmicha yashadi. O'g'lidan keyin Diofant yana 4 yil yashadi. Diofant necha yil yashagan?`, a: ["84"], hint: String.raw`Barcha kasrlarni qo'shing: qolgan qism $5 + 4 = 9$ yilga teng.` },
    { q: String.raw`★ Pifagordan so'rashibdi: "Maktabingizda nechta o'quvchi bor?" U javob beribdi: "Yarmi matematika, choragi tabiat o'rganadi, ettidan biri jim fikr yuritadi, yana 3 nafar qiz bor." Maktabda nechta o'quvchi bo'lgan?`, a: ["28"] },
    { q: String.raw`★ Zalda jami 151 nafar o'g'il va qiz bola bor. O'g'il bolalarning $\frac{1}{3}$ qismi va qizlarning $\frac{1}{5}$ qismi ko'zoynak taqadi; ko'zoynak taqadiganlar jami 45 nafar. Zalda nechta o'g'il bola bor?`, a: ["111"], hint: String.raw`Agar hamma o'quvchining $\frac{1}{5}$ qismi taqqanda nechta bo'lardi? Farq qayerdan keldi?` },
    { q: String.raw`★ Atir har kuni bir xil miqdorda sarflanadi. 4-kun oxirida atirning $\frac{3}{5}$ qismi qoldi, 7-kun oxirida esa 90 ml qoldi. Dastlab necha ml atir bo'lgan?`, a: ["300"] }
  ],
  test: [
    {
      q: String.raw`45 ning $\frac{2}{5}$ qismini toping.`,
      o: [String.raw`9`, String.raw`18`, String.raw`27`, String.raw`30`],
      c: 1,
      e: String.raw`$45 : 5 = 9$, $9 \cdot 2 = 18$. 9 — faqat bitta bo'lak, 27 — $\frac{3}{5}$ qism.`
    },
    {
      q: String.raw`$\frac{3}{4}$ qismi 24 ga teng sonni toping.`,
      o: [String.raw`18`, String.raw`30`, String.raw`72`, String.raw`32`],
      c: 3,
      e: String.raw`$24 : \frac{3}{4} = 24 \cdot \frac{4}{3} = 32$. 18 — bu 24 ning $\frac{3}{4}$ qismi (noto'g'ri amal).`
    },
    {
      q: String.raw`4 m lentadan $\frac{2}{3}$ m li nechta bo'lak qirqish mumkin?`,
      o: [String.raw`6`, String.raw`8`, String.raw`$\frac{8}{3}$`, String.raw`2`],
      c: 0,
      e: String.raw`$4 : \frac{2}{3} = 4 \cdot \frac{3}{2} = 6$. $\frac{8}{3}$ — ko'paytirib yuborilgan natija.`
    },
    {
      q: String.raw`$\frac{2}{3}$ ning $\frac{3}{4}$ qismi nechaga teng?`,
      o: [String.raw`$\frac{5}{7}$`, String.raw`$\frac{8}{9}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{17}{12}$`],
      c: 2,
      e: String.raw`Qismning qismi — ko'paytirish: $\frac{2}{3} \cdot \frac{3}{4} = \frac{6}{12} = \frac{1}{2}$.`
    },
    {
      q: String.raw`Butunning $\frac{1}{3}$ qismi ishlatildi, so'ng qolganining $\frac{1}{2}$ qismi ishlatildi. Butunning qancha qismi qoldi?`,
      o: [String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{2}{3}$`],
      c: 1,
      e: String.raw`Qoldi $\frac{2}{3}$, uning yarmi ishlatildi: $\frac{2}{3} \cdot \frac{1}{2} = \frac{1}{3}$ qoldi. $\frac{1}{6}$ — "qolganining" so'zini e'tiborsiz qoldirish natijasi.`
    },
    {
      q: String.raw`Kitobning $\frac{3}{8}$ qismi o'qildi, yana 45 bet qoldi. Kitob necha bet?`,
      o: [String.raw`120`, String.raw`27`, String.raw`75`, String.raw`72`],
      c: 3,
      e: String.raw`Qolgan 45 bet — kitobning $\frac{5}{8}$ qismi: $45 : \frac{5}{8} = 72$. 120 — 45 ni $\frac{3}{8}$ ga bo'lishdan chiqadi (noto'g'ri qism).`
    },
    {
      q: String.raw`$\frac{7}{8}$ kg pechene $\frac{1}{4}$ kg li qutilarga solindi. Nechta to'la quti chiqadi?`,
      o: [String.raw`4`, String.raw`2`, String.raw`3`, String.raw`$3\frac{1}{2}$`],
      c: 2,
      e: String.raw`$\frac{7}{8} : \frac{1}{4} = \frac{7}{2} = 3\frac{1}{2}$, lekin to'la qutilar soni butun: 3 ta.`
    },
    {
      q: String.raw`Bog'dagi daraxtlarning $\frac{1}{4}$ qismi olma, qolganining $\frac{2}{3}$ qismi nok, qolgan 20 tasi olcha. Bog'da nechta daraxt bor?`,
      o: [String.raw`80`, String.raw`60`, String.raw`240`, String.raw`48`],
      c: 0,
      e: String.raw`Olchalar: $\frac{3}{4} \cdot \frac{1}{3} = \frac{1}{4}$ qism = 20, butun: $20 \cdot 4 = 80$.`
    },
    {
      q: String.raw`Idishning $\frac{1}{3}$ qismi suvga to'lsa, massasi 500 g; $\frac{2}{3}$ qismi to'lsa — 800 g. Bo'sh idishning massasi qancha?`,
      o: [String.raw`300 g`, String.raw`200 g`, String.raw`100 g`, String.raw`400 g`],
      c: 1,
      e: String.raw`Farq: $\frac{1}{3}$ qism suv = 300 g. Demak $\frac{1}{3}$ idishdagi suv 300 g, bo'sh idish $500 - 300 = 200$ g.`
    },
    {
      q: String.raw`Tomoshabinlarning $\frac{2}{5}$ qismi kattalar. Bolalarning yarmi qizlar, o'g'il bolalar 45 nafar. Jami tomoshabinlar necha nafar?`,
      o: [String.raw`90`, String.raw`75`, String.raw`150`, String.raw`225`],
      c: 2,
      e: String.raw`Bolalar $\frac{3}{5}$, o'g'il bolalar $\frac{3}{5} \cdot \frac{1}{2} = \frac{3}{10}$ qism = 45. Butun: $45 : \frac{3}{10} = 150$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Matnli masalalar\" mavzusi (41–48-betlar).",
    "Matematika darsligi, 1-qism (M6-1) — \"Kasrni natural songa bo'lish\", \"Natural sonni kasrga bo'lish\", \"Kasrni kasrga bo'lish\" mavzulari (28–40-betlar).",
    "Rind (Axmes) matematik papirusi, mil. av. XVI asr — \"aha\" turidagi masalalar (Britaniya muzeyi kolleksiyasi).",
    "\"Yunon antologiyasi\" (Anthologia Graeca), XIV kitob — Diofant umri haqidagi topishmoq.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education."
  ]
};
