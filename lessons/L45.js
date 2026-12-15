// 45-dars: Ifoda qiymatini topish, formulalar
export default {
  n: 45,
  title: "Ifoda qiymatini topish, formulalar",
  book: "M6-1, 13; A7, 17",
  goals: [
    "Bu darsdan keyin siz harflarning qiymati berilganda algebraik ifodaning son qiymatini amallar tartibiga rioya qilib topa olasiz.",
    "Bu darsdan keyin siz harf o'rniga manfiy son yoki kasr qo'yishda qavsdan to'g'ri foydalanasiz va $-x^2$ bilan $(-x)^2$ ni farqlaysiz.",
    "Bu darsdan keyin siz matnli masaladagi miqdorni harf orqali ifodalab, so'ng berilgan qiymatda hisoblay olasiz.",
    "Bu darsdan keyin siz formula nima ekanini bilasiz va yuza, perimetr, hajm, masofa, juft va toq sonlar formulalaridan foydalana olasiz.",
    "Bu darsdan keyin siz formuladan boshqa kattalikni topa olasiz va sonlar ketma-ketligining formulasini tuza olasiz."
  ],
  theory: String.raw`
<h3>Harf o'rniga son qo'ysak — ifoda songa aylanadi</h3>
<p>Oldingi darslarda biz noma'lum yoki o'zgaruvchan miqdorlarni harflar bilan belgilashni va algebraik ifodalarni soddalashtirishni o'rgandik. Masalan, har bir qopchada $k$ tadan koptok bo'lsa, 2 ta qopchada $2k$ ta koptok bor. Bu ifoda "umumiy qoida": $k$ qanday bo'lmasin, koptoklar soni doim $2k$ ga teng. Lekin do'konga borib "menga $2k$ ta koptok bering" deb bo'lmaydi — bizga aniq son kerak. Agar har bir qopchada 5 tadan koptok bo'lsa, harf o'rniga 5 ni qo'yamiz: $2k = 2 \cdot 5 = 10$.</p>
<p>Ana shu ish — harf o'rniga uning qiymatini qo'yib, hisoblash — bugungi darsning asosiy mavzusi.</p>
<div class="box def"><b>Ta'rif.</b> Algebraik ifodadagi harflar o'rniga berilgan sonlar qo'yilib, ko'rsatilgan amallar bajarilsa, hosil bo'lgan son algebraik ifodaning shu qiymatlardagi <b>son qiymati</b> (qisqacha <b>qiymati</b>) deyiladi.</div>
<p>Bitta ifodaning qiymati harfning qiymatiga qarab har xil bo'ladi. Quyidagi jadvalda $2k$ ifodasi (2 ta qopchadagi koptoklar) va $\frac{w}{2}$ ifodasi ($w$ ta pufak 2 bolaga teng bo'linganda bittasiga tegadigani) bir necha qiymat uchun hisoblangan:</p>
<table class="tbl">
<tr><th>Harfning qiymati</th><th>$2k$</th><th>$5k$</th><th>$\frac{w}{2}$</th><th>$\frac{w}{5}$</th></tr>
<tr><td>$k = 5$, $w = 20$</td><td>$2 \cdot 5 = 10$</td><td>$5 \cdot 5 = 25$</td><td>$20 : 2 = 10$</td><td>$20 : 5 = 4$</td></tr>
<tr><td>$k = 8$, $w = 40$</td><td>$2 \cdot 8 = 16$</td><td>$5 \cdot 8 = 40$</td><td>$40 : 2 = 20$</td><td>$40 : 5 = 8$</td></tr>
<tr><td>$k = 12$, $w = 60$</td><td>$2 \cdot 12 = 24$</td><td>$5 \cdot 12 = 60$</td><td>$60 : 2 = 30$</td><td>$60 : 5 = 12$</td></tr>
</table>
<p>Algebraik ifodani <b>"son mashinasi"</b> deb tasavvur qilish qulay: mashinaga son kiritiladi (harfning qiymati), mashina qoidaga ko'ra amallarni bajaradi va natija — ifodaning qiymati chiqadi.</p>
<figure class="fig"><svg viewBox="0 0 520 170" role="img" aria-label="Son mashinasi: kirishga x = 4 beriladi, mashina 3x + 5 qoidasini bajaradi, chiqishda 17 chiqadi"><rect x="20" y="55" width="100" height="60" rx="12" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="70" y="92" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">x = 4</text><line x1="120" y1="85" x2="175" y2="85" stroke="currentColor" stroke-width="3"/><polygon points="175,77 190,85 175,93" fill="currentColor"/><rect x="190" y="35" width="150" height="100" rx="14" fill="var(--blue2)" opacity="0.35" stroke="currentColor" stroke-width="2.5"/><text x="265" y="78" fill="currentColor" font-size="16" text-anchor="middle">qoida</text><text x="265" y="106" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">3x + 5</text><line x1="340" y1="85" x2="395" y2="85" stroke="currentColor" stroke-width="3"/><polygon points="395,77 410,85 395,93" fill="currentColor"/><rect x="410" y="55" width="90" height="60" rx="12" fill="var(--red)" opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="455" y="93" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">17</text><text x="265" y="160" fill="currentColor" font-size="16" text-anchor="middle">3 · 4 + 5 = 12 + 5 = 17</text></svg><figcaption>Son mashinasi: kirish — harfning qiymati, ichida — ifoda (qoida), chiqish — ifodaning qiymati.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $x = 5$ bo'lsa, $\dfrac{x + 1}{x - 2}$ ifodaning qiymatini toping.
<ol class="steps">
<li>Ifodani qayta yozamiz, lekin $x$ o'rniga 5 ni qo'yamiz: $\dfrac{5 + 1}{5 - 2}$.</li>
<li>Surat: $5 + 1 = 6$. Maxraj: $5 - 2 = 3$.</li>
<li>$\dfrac{6}{3} = 2$.</li>
</ol>
<p><b>Javob:</b> 2.</p></div>
<div class="box ex"><b>2-misol.</b> Velosipedchining tezligi 12 km/soat. U $a$ soatda $12a$ km yo'l bosadi. $a = 2$, $a = 3$ va $a = 4{,}5$ bo'lganda masofani toping.
<ol class="steps">
<li>$a = 2$: $12 \cdot 2 = 24$ km.</li>
<li>$a = 3$: $12 \cdot 3 = 36$ km.</li>
<li>$a = 4{,}5$: $12 \cdot 4{,}5 = 54$ km.</li>
</ol>
<p><b>Javob:</b> 24 km, 36 km, 54 km.</p></div>

<h3>Uch qadamli usul: yoz, qo'y, hisobla</h3>
<p>Ifodaning qiymatini topishda adashmaslik uchun har doim bir xil tartibda ishlang:</p>
<ol>
<li><b>Yoz.</b> Ifodani to'liq ko'chirib yozing. Harf va son orasidagi tushirib qoldirilgan ko'paytirish belgisini tiklang: $3z$ — bu $3 \cdot z$.</li>
<li><b>Qo'y.</b> Har bir harf o'rniga uning qiymatini qo'ying. Manfiy son yoki kasr qo'yilsa, uni <b>qavsga oling</b>.</li>
<li><b>Hisobla.</b> Amallarni odatdagi tartibda bajaring: avval qavs ichi, keyin daraja, keyin ko'paytirish va bo'lish (chapdan o'ngga), oxirida qo'shish va ayirish (chapdan o'ngga).</li>
</ol>
<div class="box rule"><b>Qoida.</b> Sonlar ustida amallarning bajarilish tartibi algebraik ifodalarning qiymatini topishda ham to'liq saqlanadi. Harf o'rniga son qo'yish amallar tartibini o'zgartirmaydi.</div>
<div class="box ex"><b>3-misol.</b> $z = 8$ bo'lsa, $5z + 2 - 3z$ ning qiymatini ikki usulda toping.
<ol class="steps">
<li><b>1-usul (to'g'ridan-to'g'ri):</b> $5 \cdot 8 + 2 - 3 \cdot 8 = 40 + 2 - 24 = 18$.</li>
<li><b>2-usul (avval soddalashtirib):</b> o'xshash hadlarni birlashtiramiz: $5z - 3z + 2 = 2z + 2$.</li>
<li>Endi qo'yamiz: $2 \cdot 8 + 2 = 16 + 2 = 18$.</li>
</ol>
<p><b>Javob:</b> 18. Ikkala usul bir xil natija berdi — bu tasodif emas: soddalashtirilgan ifoda dastlabki ifodaga teng.</p></div>
<div class="box ex"><b>4-misol.</b> $z = 8$ bo'lsa, $\dfrac{36 - 4z}{2}$ va $\dfrac{4 + 3z}{4}$ ning qiymatlarini toping.
<ol class="steps">
<li>$\dfrac{36 - 4 \cdot 8}{2} = \dfrac{36 - 32}{2} = \dfrac{4}{2} = 2$.</li>
<li>$\dfrac{4 + 3 \cdot 8}{4} = \dfrac{4 + 24}{4} = \dfrac{28}{4} = 7$.</li>
</ol>
<p><b>Javob:</b> 2 va 7.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ifodani avval soddalashtirish ko'pincha hisoblashni osonlashtiradi, ayniqsa bitta ifodaning qiymatini bir nechta son uchun topish kerak bo'lsa. $5z + 2 - 3z$ ni bir marta $2z + 2$ ga keltirib olsangiz, keyin har bir $z$ uchun bitta ko'paytirish va bitta qo'shish kifoya.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $z = 8$ bo'lganda $3z$ ni "38" deb yozish. $3z$ — bu "3 va $z$ yonma-yon" emas, balki <b>$3$ ko'paytirilgan $z$ ga</b>: $3z = 3 \cdot 8 = 24$. Harf o'rniga son qo'yganda ko'paytirish belgisini albatta tiklang.</div>

<h3>Manfiy son va kasrni qavsga olib qo'yamiz</h3>
<p>Harfning qiymati manfiy son bo'lsa, eng ko'p xato aynan shu yerda bo'ladi. Shuning uchun qoida oddiy: <b>manfiy sonni har doim qavs ichida qo'ying</b>. Ishoralar qoidalarini eslaymiz: ikki manfiy sonning ko'paytmasi musbat, musbat va manfiy sonning ko'paytmasi manfiy.</p>
<div class="box ex"><b>5-misol.</b> $a = 6$, $b = -2$ bo'lsa, $2a - 4b$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $2 \cdot 6 - 4 \cdot (-2)$.</li>
<li>Ko'paytirishlar: $2 \cdot 6 = 12$, $4 \cdot (-2) = -8$.</li>
<li>$12 - (-8) = 12 + 8 = 20$.</li>
</ol>
<p><b>Javob:</b> 20.</p></div>
<p>Daraja bilan ishlaganda qavs ayniqsa muhim. $x = -3$ bo'lsin. Quyidagi uchta ifodani solishtiring:</p>
<table class="tbl">
<tr><th>Ifoda</th><th>Qo'yamiz</th><th>Natija</th><th>Izoh</th></tr>
<tr><td>$x^2$</td><td>$(-3)^2 = (-3) \cdot (-3)$</td><td>$9$</td><td>butun son kvadratga oshiriladi</td></tr>
<tr><td>$-x^2$</td><td>$-(-3)^2 = -9$</td><td>$-9$</td><td>avval daraja, keyin minus</td></tr>
<tr><td>$2x^2$</td><td>$2 \cdot (-3)^2 = 2 \cdot 9$</td><td>$18$</td><td>darajaga faqat $x$ oshiriladi</td></tr>
<tr><td>$(2x)^2$</td><td>$(2 \cdot (-3))^2 = (-6)^2$</td><td>$36$</td><td>qavs ichidagi hammasi kvadratga</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $x = -3$ da $x^2$ ni qavssiz yozib, $-3^2 = -9$ deb hisoblash. To'g'risi: $(-3)^2 = 9$. Qavs bo'lmasa, daraja faqat 3 ga tegishli bo'lib qoladi va minus "yo'qolmaydi".</div>
<div class="box ex"><b>6-misol.</b> $m = 3$, $n = 5$ bo'lsa, $-mn^2$ va $(mn)^2$ ning qiymatlarini toping.
<ol class="steps">
<li>$-mn^2$ da darajaga faqat $n$ oshiriladi: $-3 \cdot 5^2 = -3 \cdot 25 = -75$.</li>
<li>$(mn)^2$ da avval qavs ichi: $3 \cdot 5 = 15$, keyin $15^2 = 225$.</li>
</ol>
<p><b>Javob:</b> $-75$ va $225$.</p></div>
<p>Kasr qiymatlar bilan ham xuddi shunday ishlaymiz — kasrni qavsga olamiz va kasrlar ustida amallar qoidalarini qo'llaymiz.</p>
<div class="box ex"><b>7-misol.</b> $a = \frac{1}{2}$, $b = -\frac{1}{4}$ bo'lsa, $a + 2b$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $\frac{1}{2} + 2 \cdot \left(-\frac{1}{4}\right)$.</li>
<li>$2 \cdot \left(-\frac{1}{4}\right) = -\frac{2}{4} = -\frac{1}{2}$.</li>
<li>$\frac{1}{2} - \frac{1}{2} = 0$.</li>
</ol>
<p><b>Javob:</b> 0.</p></div>

<h3>Bir nechta harf — har biriga o'z qiymati</h3>
<p>Ifodada bir nechta harf bo'lsa, har bir harf o'rniga <b>o'zining</b> qiymati qo'yiladi. Bir xil harf ifodada bir necha marta uchrasa, uning hamma joyiga bir xil son qo'yiladi.</p>
<div class="box ex"><b>8-misol.</b> $a = 5$, $b = 6$ bo'lsa, $\dfrac{a + b}{b - 3}$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $\dfrac{5 + 6}{6 - 3} = \dfrac{11}{3}$.</li>
<li>Noto'g'ri kasrni aralash songa aylantirish mumkin: $\dfrac{11}{3} = 3\dfrac{2}{3}$.</li>
</ol>
<p><b>Javob:</b> $\dfrac{11}{3}$, ya'ni $3\dfrac{2}{3}$.</p></div>
<div class="box ex"><b>9-misol.</b> $x = 2$, $y = -1$ bo'lsa, $2x - xy + 5$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $2 \cdot 2 - 2 \cdot (-1) + 5$.</li>
<li>$4 - (-2) + 5 = 4 + 2 + 5 = 11$.</li>
</ol>
<p><b>Javob:</b> 11.</p></div>
<p>Ba'zan ifodaning qiymati <b>mavjud emas</b>. Masalan, $\dfrac{a}{b}$ ifodasi $b = 0$ bo'lganda ma'noga ega emas, chunki <b>nolga bo'lish mumkin emas</b>. Xuddi shunday, $\dfrac{x + 1}{x - 2}$ ifodasi $x = 2$ da ma'noga ega emas (maxraj $2 - 2 = 0$ bo'lib qoladi).</p>
<div class="box ex"><b>10-misol.</b> $x$ ning $-2, -1, 0, 1, 2, 3$ qiymatlari uchun $x^2$ ning qiymatlar jadvalini tuzing.
<ol class="steps">
<li>$(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$, $1^2 = 1$, $2^2 = 4$, $3^2 = 9$.</li>
<li>Qarama-qarshi sonlarning kvadratlari teng chiqdi: $(-2)^2 = 2^2 = 4$.</li>
</ol>
<p><b>Javob:</b></p>
<table class="tbl"><tr><th>$x$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$x^2$</th><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td><td>9</td></tr></table></div>

<h3>Matnli masala: avval ifoda, keyin qiymat</h3>
<p>Ko'p hayotiy masalalar ikki bosqichda yechiladi: (a) izlanayotgan miqdorni harf orqali <b>ifodalaymiz</b>; (b) harfning berilgan qiymatida ifodaning <b>qiymatini topamiz</b>. Bunda <b>chiziqli (bo'lakli) model</b> — miqdorlarni to'g'ri to'rtburchak bo'laklar bilan tasvirlash — juda yordam beradi.</p>
<figure class="fig"><svg viewBox="0 0 520 190" role="img" aria-label="Bo'lakli model: A qutida x ta, B qutida 3x ta, C qutida 9 ta olma; jami 4x + 9"><text x="10" y="42" fill="currentColor" font-size="17">A</text><rect x="40" y="20" width="70" height="34" fill="var(--blue2)" opacity="0.55" stroke="currentColor" stroke-width="2"/><text x="75" y="43" fill="currentColor" font-size="17" text-anchor="middle">x</text><text x="10" y="92" fill="currentColor" font-size="17">B</text><rect x="40" y="70" width="70" height="34" fill="var(--blue2)" opacity="0.55" stroke="currentColor" stroke-width="2"/><rect x="110" y="70" width="70" height="34" fill="var(--blue2)" opacity="0.55" stroke="currentColor" stroke-width="2"/><rect x="180" y="70" width="70" height="34" fill="var(--blue2)" opacity="0.55" stroke="currentColor" stroke-width="2"/><text x="75" y="93" fill="currentColor" font-size="17" text-anchor="middle">x</text><text x="145" y="93" fill="currentColor" font-size="17" text-anchor="middle">x</text><text x="215" y="93" fill="currentColor" font-size="17" text-anchor="middle">x</text><text x="10" y="142" fill="currentColor" font-size="17">C</text><rect x="40" y="120" width="60" height="34" fill="var(--red)" opacity="0.45" stroke="currentColor" stroke-width="2"/><text x="70" y="143" fill="currentColor" font-size="17" text-anchor="middle">9</text><text x="290" y="60" fill="currentColor" font-size="18">jami: x + 3x + 9</text><text x="290" y="92" fill="currentColor" font-size="18" font-weight="700">= 4x + 9</text><text x="290" y="132" fill="currentColor" font-size="17">x = 15 bo'lsa:</text><text x="290" y="160" fill="currentColor" font-size="17">4 · 15 + 9 = 69</text></svg><figcaption>Bo'lakli model: A qutida $x$ ta, B qutida 3 marta ko'p ($3x$ ta), C qutida 9 ta olma.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> A qutida $x$ dona, B qutida A dagidan 3 marta ko'p, C qutida 9 dona olma bor. (a) Jami olmalar sonini $x$ orqali ifodalang. (b) A qutida 15 dona olma bo'lsa, jami nechta olma bor?
<ol class="steps">
<li>B qutida $3x$ dona. Jami: $x + 3x + 9 = 4x + 9$.</li>
<li>$x = 15$: $4 \cdot 15 + 9 = 60 + 9 = 69$.</li>
</ol>
<p><b>Javob:</b> (a) $4x + 9$; (b) 69 dona.</p></div>
<div class="box ex"><b>12-misol.</b> Jamshidning puli Mahmudnikidan 5 marta ko'p. Ularning jami puli $q$ so'm. (a) Mahmudning pulini $q$ orqali ifodalang. (b) $q = 78\,000$ bo'lsa, Mahmudda qancha pul bor?
<ol class="steps">
<li>Mahmud — 1 bo'lak, Jamshid — 5 bo'lak, jami 6 bo'lak $= q$ so'm.</li>
<li>1 bo'lak $= \dfrac{q}{6}$ so'm — bu Mahmudning puli.</li>
<li>$q = 78\,000$: $78\,000 : 6 = 13\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> (a) $\dfrac{q}{6}$ so'm; (b) 13 000 so'm.</p></div>
<div class="box ex"><b>13-misol.</b> Aziza, Komila va Barno bo'ylarining o'rta arifmetigi $f$ sm. Azizaning bo'yi 100 sm, Barno va Komilaning bo'yi teng. $f = 140$ bo'lsa, Komilaning bo'yi necha sm?
<ol class="steps">
<li>Uchta qizning umumiy bo'yi: $3f$ sm.</li>
<li>Komila va Barnoniki birgalikda: $3f - 100$ sm, bittasiniki: $\dfrac{3f - 100}{2}$ sm.</li>
<li>$f = 140$: $\dfrac{3 \cdot 140 - 100}{2} = \dfrac{420 - 100}{2} = \dfrac{320}{2} = 160$.</li>
</ol>
<p><b>Javob:</b> 160 sm.</p></div>

<h3>Formula — kattaliklar orasidagi bog'lanishning qisqa yozuvi</h3>
<p>Ikkita sonli ifoda "=" belgisi bilan bog'lansa, <b>tenglik</b> hosil bo'ladi; tenglikning ikki tomonidagi ifodalarning qiymatlari teng. Agar tenglik bir kattalikni boshqa kattaliklar orqali qanday hisoblashni ko'rsatsa, uni formula deymiz.</p>
<div class="box def"><b>Ta'rif.</b> <b>Formula</b> — biror kattalikning boshqa kattaliklarga bog'liqligini ifodalovchi algebraik tenglik. Masalan, $S = a \cdot b$ formulasi to'g'ri to'rtburchakning yuzi $S$ uning tomonlari $a$ va $b$ ga qanday bog'liqligini ko'rsatadi.</div>
<p>Formulalarda harf bilan harf va son bilan harf orasidagi ko'paytirish nuqtasi odatda tushirib qoldiriladi: $S = ab$, $P = 2(a + b)$. Siz ko'p formulalarni allaqachon bilasiz — ular faqat so'z bilan emas, harflar bilan yozilgan qoidalar:</p>
<table class="tbl">
<tr><th>Kattalik</th><th>So'z bilan</th><th>Formula</th></tr>
<tr><td>To'g'ri to'rtburchak yuzi</td><td>bo'yi × eni</td><td>$S = ab$</td></tr>
<tr><td>To'g'ri to'rtburchak perimetri</td><td>2 × (bo'yi + eni)</td><td>$P = 2(a + b)$</td></tr>
<tr><td>Kvadrat yuzi</td><td>tomoni × tomoni</td><td>$S = a^2$</td></tr>
<tr><td>Kvadrat perimetri</td><td>4 × tomoni</td><td>$P = 4a$</td></tr>
<tr><td>Kuboid hajmi</td><td>bo'yi × eni × balandligi</td><td>$V = abc$</td></tr>
<tr><td>Kuboid to'la sirti</td><td>uch xil yog' yuzlari yig'indisining 2 hissasi</td><td>$S = 2(ab + bc + ac)$</td></tr>
<tr><td>Kub hajmi</td><td>qirra × qirra × qirra</td><td>$V = a^3$</td></tr>
<tr><td>Kub qirralari yig'indisi</td><td>12 × qirra</td><td>$L = 12a$</td></tr>
<tr><td>Masofa</td><td>tezlik × vaqt</td><td>$S = vt$</td></tr>
<tr><td>Xarid narxi</td><td>bitta narsa narxi × soni</td><td>$C = pn$</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 460 200" role="img" aria-label="To'g'ri to'rtburchak, bo'yi a = 7 sm, eni b = 4 sm; S = 28, P = 22"><rect x="40" y="30" width="245" height="140" fill="var(--blue2)" opacity="0.3" stroke="currentColor" stroke-width="3"/><text x="162" y="22" fill="currentColor" font-size="18" text-anchor="middle">a = 7 sm</text><text x="295" y="105" fill="currentColor" font-size="18">b = 4 sm</text><text x="162" y="108" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">S = ab</text><text x="300" y="150" fill="currentColor" font-size="16">S = 7 · 4 = 28 sm²</text><text x="300" y="178" fill="currentColor" font-size="16">P = 2(7 + 4) = 22 sm</text></svg><figcaption>Formulaga harflarning qiymatini qo'yib, yuza va perimetrni topamiz.</figcaption></figure>
<div class="box ex"><b>14-misol.</b> To'g'ri to'rtburchakning bo'yi $a = 7$ sm, eni $b = 4$ sm. Yuzi va perimetrini toping.
<ol class="steps">
<li>$S = ab = 7 \cdot 4 = 28\ \text{sm}^2$.</li>
<li>$P = 2(a + b) = 2 \cdot (7 + 4) = 2 \cdot 11 = 22$ sm.</li>
</ol>
<p><b>Javob:</b> $28\ \text{sm}^2$ va 22 sm.</p></div>
<div class="box ex"><b>15-misol.</b> Kubning qirrasi 5 sm. Uning hajmini, to'la sirtini va barcha qirralari yig'indisini toping.
<ol class="steps">
<li>$V = a^3 = 5^3 = 125\ \text{sm}^3$.</li>
<li>Kubning 6 ta yog'i bir xil kvadrat: $S = 6a^2 = 6 \cdot 25 = 150\ \text{sm}^2$.</li>
<li>$L = 12a = 12 \cdot 5 = 60$ sm.</li>
</ol>
<p><b>Javob:</b> $125\ \text{sm}^3$, $150\ \text{sm}^2$, 60 sm.</p></div>
<div class="box ex"><b>16-misol.</b> Quti balandligi $H$ sm. Uzunligi balandligidan 3 marta katta, eni esa uzunligidan 7 sm kam. Uzunlik $L$ va enini $B$ balandlik orqali ifodalang va $H = 10$ da hisoblang.
<ol class="steps">
<li>$L = 3H$; $B = L - 7 = 3H - 7$.</li>
<li>$H = 10$: $L = 30$ sm, $B = 3 \cdot 10 - 7 = 23$ sm.</li>
</ol>
<p><b>Javob:</b> $L = 3H$, $B = 3H - 7$; $H = 10$ da 30 sm va 23 sm.</p></div>

<h3>Juft, toq sonlar va ketma-ketliklar formulasi</h3>
<p>Formulalar faqat geometriyada emas. Masalan, barcha juft natural sonlarni bitta formula bilan yozish mumkin. Juft son 2 ga qoldiqsiz bo'linadi, demak u 2 ning karralisi:</p>
<div class="box rule"><b>Qoida.</b> Juft natural sonlar formulasi: $a = 2n$; toq natural sonlar formulasi: $a = 2n - 1$ (yoki $a = 2n + 1$), bunda $n$ — natural son.</div>
<table class="tbl">
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>…</td><td>41</td><td>…</td><td>1000</td></tr>
<tr><th>$2n$ (juft)</th><td>2</td><td>4</td><td>6</td><td>8</td><td>…</td><td>82</td><td>…</td><td>2000</td></tr>
<tr><th>$2n - 1$ (toq)</th><td>1</td><td>3</td><td>5</td><td>7</td><td>…</td><td>81</td><td>…</td><td>1999</td></tr>
</table>
<p>Formulaning kuchi shundaki, 41-juft sonni yoki 1000-toq sonni topish uchun ularning hammasini sanab chiqish shart emas: $n$ o'rniga kerakli tartib raqamini qo'yish kifoya.</p>
<p>Xuddi shunday, bir xil songa ortib boradigan ketma-ketliklar uchun ham formula tuzish mumkin. $7, 9, 11, 13, \dots$ ketma-ketligida har bir keyingi had oldingisidan 2 ga katta. Demak, formulada $2n$ bor. $n = 1$ da $2 \cdot 1 = 2$, lekin birinchi had 7 — demak 5 qo'shish kerak. Formula: $2n + 5$.</p>
<div class="box ex"><b>17-misol.</b> $3, 7, 11, 15, \dots$ ketma-ketligining formulasini tuzing va uning 25-hadini toping.
<ol class="steps">
<li>Har bir had oldingisidan 4 ga katta, demak formulada $4n$ bor.</li>
<li>$n = 1$ da $4 \cdot 1 = 4$, birinchi had esa 3. Demak, 1 ayiramiz: formula $4n - 1$.</li>
<li>Tekshiramiz: $n = 2$: $8 - 1 = 7$ ✓; $n = 3$: $12 - 1 = 11$ ✓.</li>
<li>25-had: $4 \cdot 25 - 1 = 100 - 1 = 99$.</li>
</ol>
<p><b>Javob:</b> $4n - 1$; 25-had 99 ga teng.</p></div>
<div class="box ex"><b>18-misol.</b> Gugurt cho'plaridan bir qatorga kvadratlar terilmoqda. 1 ta kvadratga 4 ta, 2 ta kvadratga 7 ta, 3 ta kvadratga 10 ta cho'p ketadi. $n$ ta kvadrat uchun formula tuzing va 20 ta kvadratga nechta cho'p kerakligini toping.
<ol class="steps">
<li>Ketma-ketlik: $4, 7, 10, \dots$ — har safar 3 taga ortadi, formulada $3n$ bor.</li>
<li>$n = 1$ da $3 \cdot 1 = 3$, kerak 4 — demak $3n + 1$.</li>
<li>$n = 20$: $3 \cdot 20 + 1 = 61$.</li>
</ol>
<p><b>Javob:</b> $3n + 1$; 61 ta cho'p.</p></div>

<h3>Formuladan boshqa kattalikni topish</h3>
<p>Formula bir kattalikni topishga mo'ljallangan bo'lsa ham, undan istalgan boshqa kattalikni topish mumkin. Buning uchun noma'lum ko'paytuvchi, qo'shiluvchi yoki kamayuvchini topish qoidalarini eslaymiz:</p>
<ul>
<li>noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi;</li>
<li>noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi.</li>
</ul>
<table class="tbl">
<tr><th>Asosiy formula</th><th>Undan kelib chiqadigan formulalar</th></tr>
<tr><td>$S = vt$</td><td>$v = S : t$, $\quad t = S : v$</td></tr>
<tr><td>$S = ab$</td><td>$a = S : b$, $\quad b = S : a$</td></tr>
<tr><td>$P = 4a$</td><td>$a = P : 4$</td></tr>
<tr><td>$P = 2(a + b)$</td><td>$a + b = P : 2$, $\quad b = P : 2 - a$</td></tr>
<tr><td>$C = pn$</td><td>$p = C : n$, $\quad n = C : p$</td></tr>
</table>
<div class="box ex"><b>19-misol.</b> Avtomobil 432 km yo'lni 6 soatda bosib o'tdi. Uning tezligini toping.
<ol class="steps">
<li>$S = vt$ dan $v = S : t$.</li>
<li>$v = 432 : 6 = 72$ km/soat.</li>
<li>Tekshirish: $72 \cdot 6 = 432$ ✓.</li>
</ol>
<p><b>Javob:</b> 72 km/soat.</p></div>
<div class="box ex"><b>20-misol.</b> To'g'ri to'rtburchakning perimetri 30 sm, bo'yi 9 sm. Enini toping.
<ol class="steps">
<li>$P = 2(a + b)$ dan $a + b = P : 2 = 30 : 2 = 15$.</li>
<li>$b = 15 - 9 = 6$ sm.</li>
<li>Tekshirish: $2 \cdot (9 + 6) = 30$ ✓.</li>
</ol>
<p><b>Javob:</b> 6 sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Perimetrdan enini topishda $b = P - a$ deb hisoblash: $30 - 9 = 21$. Bu noto'g'ri, chunki perimetrda bo'y ham, en ham <b>ikki martadan</b> qatnashadi. Avval perimetrni 2 ga bo'ling, keyin bo'yni ayiring.</div>

<h3>Hayotda formulalar</h3>
<p>Formulalar kundalik hayotda hamma joyda ishlatiladi — ko'pincha biz buni sezmaymiz ham.</p>
<ul>
<li><b>Taksi narxi.</b> Taksi o'tirgani uchun 6 000 so'm va har bir kilometr uchun 2 500 so'm olsa, $k$ km yo'l narxi $C = 6000 + 2500k$ so'm. 8 km uchun: $6000 + 2500 \cdot 8 = 26\,000$ so'm.</li>
<li><b>Harorat.</b> Ba'zi mamlakatlarda harorat Farengeyt darajasida o'lchanadi. Selsiy bo'yicha $C$ gradusni Farengeytga o'tkazish formulasi: $F = 1{,}8C + 32$. Masalan, $C = 25$ da $F = 1{,}8 \cdot 25 + 32 = 45 + 32 = 77$.</li>
<li><b>Hosil.</b> Bog'da $n$ tup daraxt bo'lib, har biridan o'rtacha 30 kg meva olinsa, jami hosil $M = 30n$ kg. $n = 250$ da $M = 7500$ kg.</li>
<li><b>Yoqilg'i.</b> Avtomobil 100 km ga $a$ litr yoqilg'i sarflasa, $S$ km ga $\dfrac{aS}{100}$ litr sarflaydi. $a = 8$, $S = 700$ da: $\dfrac{8 \cdot 700}{100} = 56$ litr.</li>
</ul>
<p>Elektron jadvallarda (masalan, Excel) ham aynan shu g'oya ishlaydi: katakka formula yoziladi, boshqa katakdagi son o'zgarsa, natija avtomatik qayta hisoblanadi. Dasturchilar ham o'zgaruvchilar va formulalar bilan ishlaydi.</p>
<div class="box fact"><b>Tarixdan.</b> Uzoq vaqt matematik qoidalar faqat so'z bilan yozilgan. Harflarni noma'lum va ma'lum kattaliklarni belgilash uchun muntazam ishlatishni XVI asr oxirida fransuz matematigi <b>Fransua Viyet</b> (1540–1603) boshlagan; shuning uchun uni ko'pincha "harfli algebraning otasi" deyishadi. Keyinroq, 1637 yilda <b>Rene Dekart</b> "Geometriya" asarida noma'lumlarni alifbo oxiridagi $x, y, z$ harflari bilan, ma'lum kattaliklarni esa boshidagi $a, b, c$ harflari bilan belgilashni taklif qildi. Bu odat bugungacha saqlanib qolgan.</div>
<div class="box tip"><b>Eslab qoling.</b> Formuladan foydalanishda birliklarga e'tibor bering: tomonlar sm da bo'lsa, perimetr sm da, yuza $\text{sm}^2$ da, hajm $\text{sm}^3$ da chiqadi. Tezlik km/soat va vaqt soatda bo'lsa, masofa km da chiqadi. Birliklar mos bo'lmasa, avval ularni bir xil qiling.</div>

<h3>Xulosa</h3>
<ul>
<li>Harflar o'rniga sonlar qo'yib, amallarni bajarsak, ifodaning <b>son qiymati</b> hosil bo'ladi.</li>
<li>Usul: <b>yoz → qo'y → hisobla</b>. Tushirib qoldirilgan ko'paytirish belgisini tiklang: $3z = 3 \cdot z$.</li>
<li>Amallar tartibi o'zgarmaydi: qavs, daraja, ko'paytirish/bo'lish, qo'shish/ayirish.</li>
<li>Manfiy son va kasrni <b>qavsga olib</b> qo'ying: $x = -3$ da $x^2 = (-3)^2 = 9$, lekin $-x^2 = -9$.</li>
<li>Maxraj nolga aylansa, ifoda ma'noga ega emas.</li>
<li>Matnli masalada avval miqdorni harf orqali ifodalang, keyin qiymatini toping.</li>
<li><b>Formula</b> — bir kattalikning boshqalarga bog'liqligini ko'rsatuvchi tenglik: $S = ab$, $P = 2(a + b)$, $S = a^2$, $P = 4a$, $V = abc$, $V = a^3$, $S = vt$.</li>
<li>Juft sonlar: $2n$; toq sonlar: $2n - 1$. Ketma-ketlik har safar $d$ ga ortsa, formulasi $dn + (\text{tuzatish})$.</li>
<li>Formuladan boshqa kattalikni topish mumkin: $t = S : v$, $b = P : 2 - a$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$m = 3$ bo'lsa, ifodalarning qiymatini toping: a) $8m + 5$; b) $40 - 3m$; d) $\dfrac{4m}{3}$.`,
      steps: String.raw`<ol class="steps"><li>a) $8 \cdot 3 + 5 = 24 + 5 = 29$.</li><li>b) $40 - 3 \cdot 3 = 40 - 9 = 31$.</li><li>d) $\dfrac{4 \cdot 3}{3} = \dfrac{12}{3} = 4$.</li></ol>`,
      a: String.raw`a) 29; b) 31; d) 4`
    },
    {
      q: String.raw`$y = 5$ bo'lsa, $6y + 2 + 3y$ ning qiymatini ikki usulda toping.`,
      steps: String.raw`<ol class="steps"><li>To'g'ridan-to'g'ri: $6 \cdot 5 + 2 + 3 \cdot 5 = 30 + 2 + 15 = 47$.</li><li>Soddalashtirib: $6y + 3y + 2 = 9y + 2$; $9 \cdot 5 + 2 = 47$.</li></ol><p>Ikkala usulda ham 47.</p>`,
      a: String.raw`47`
    },
    {
      q: String.raw`$y = 5$ bo'lsa, $(15 + y) : 5 - 2$ va $\dfrac{8y - 5}{7}$ ning qiymatlarini toping.`,
      steps: String.raw`<ol class="steps"><li>$(15 + 5) : 5 - 2 = 20 : 5 - 2 = 4 - 2 = 2$.</li><li>$\dfrac{8 \cdot 5 - 5}{7} = \dfrac{40 - 5}{7} = \dfrac{35}{7} = 5$.</li></ol>`,
      a: String.raw`2 va 5`
    },
    {
      q: String.raw`$a = 6$, $b = -2$ bo'lsa, $a + 3b$ va $ab - b^2$ ning qiymatlarini toping.`,
      steps: String.raw`<ol class="steps"><li>$6 + 3 \cdot (-2) = 6 - 6 = 0$.</li><li>$ab = 6 \cdot (-2) = -12$; $b^2 = (-2)^2 = 4$.</li><li>$-12 - 4 = -16$.</li></ol>`,
      a: String.raw`0 va $-16$`
    },
    {
      q: String.raw`$x = -4$ bo'lsa, $x^2$, $-x^2$ va $3x^2 - x$ ning qiymatlarini toping.`,
      steps: String.raw`<ol class="steps"><li>$x^2 = (-4)^2 = 16$.</li><li>$-x^2 = -16$.</li><li>$3x^2 - x = 3 \cdot 16 - (-4) = 48 + 4 = 52$.</li></ol>`,
      a: String.raw`16; $-16$; 52`
    },
    {
      q: String.raw`$a = \frac{1}{2}$, $b = \frac{1}{3}$ bo'lsa, $\dfrac{1}{a} + \dfrac{1}{b}$ va $a - b$ ning qiymatlarini toping.`,
      steps: String.raw`<ol class="steps"><li>$\dfrac{1}{a} = 1 : \frac{1}{2} = 2$; $\dfrac{1}{b} = 1 : \frac{1}{3} = 3$; yig'indi $2 + 3 = 5$.</li><li>$a - b = \frac{1}{2} - \frac{1}{3} = \frac{3}{6} - \frac{2}{6} = \frac{1}{6}$.</li></ol>`,
      a: String.raw`5 va $\frac{1}{6}$`
    },
    {
      q: String.raw`Munira $t$ yoshda, u opasidan 4 yosh kichik. a) Opasining yoshini $t$ orqali ifodalang. b) $t = 8$ bo'lsa, 7 yildan so'ng opasi necha yoshda bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Opasi 4 yosh katta: $t + 4$ yosh.</li><li>7 yildan so'ng: $t + 4 + 7 = t + 11$.</li><li>$t = 8$: $8 + 11 = 19$.</li></ol>`,
      a: String.raw`a) $t + 4$; b) 19 yosh`
    },
    {
      q: String.raw`Ravshan $300q$ so'mdan 8 ta ruchka sotib oldi va sotuvchiga 50 000 so'm berdi. a) Qaytimni $q$ orqali ifodalang. b) $q = 20$ bo'lsa, qaytim qancha?`,
      steps: String.raw`<ol class="steps"><li>Ruchkalar narxi: $8 \cdot 300q = 2400q$ so'm.</li><li>Qaytim: $50\,000 - 2400q$ so'm.</li><li>$q = 20$: $2400 \cdot 20 = 48\,000$; $50\,000 - 48\,000 = 2000$.</li></ol>`,
      a: String.raw`a) $50\,000 - 2400q$; b) 2 000 so'm`
    },
    {
      q: String.raw`To'g'ri to'rtburchakning bo'yi enidan 4 marta uzun, eni $k$ sm. a) Perimetrini $k$ orqali ifodalang. b) $k = 9$ bo'lsa, perimetri va yuzini toping.`,
      steps: String.raw`<ol class="steps"><li>Bo'yi $4k$. $P = 2(4k + k) = 2 \cdot 5k = 10k$.</li><li>$k = 9$: $P = 90$ sm.</li><li>$S = 4k \cdot k = 36 \cdot 9 = 324\ \text{sm}^2$.</li></ol>`,
      a: String.raw`a) $10k$; b) 90 sm, $324\ \text{sm}^2$`
    },
    {
      q: String.raw`Poyezd 3 soatda 255 km yo'l yurdi. Shu tezlik bilan 425 km ni necha soatda bosib o'tadi?`,
      steps: String.raw`<ol class="steps"><li>$v = S : t = 255 : 3 = 85$ km/soat.</li><li>$t = S : v = 425 : 85 = 5$ soat.</li></ol>`,
      a: String.raw`5 soat`
    },
    {
      q: String.raw`$5, 8, 11, 14, \dots$ ketma-ketligining formulasini tuzing va 40-hadini toping.`,
      steps: String.raw`<ol class="steps"><li>Har bir had 3 ga ortadi: formulada $3n$.</li><li>$n = 1$ da $3$, kerak 5: $3n + 2$.</li><li>Tekshirish: $n = 4$: $12 + 2 = 14$ ✓.</li><li>40-had: $3 \cdot 40 + 2 = 122$.</li></ol>`,
      a: String.raw`$3n + 2$; 122`
    },
    {
      q: String.raw`Odil $m$ yoshda. Xolasi undan 5 marta katta, tog'asi xolasidan 6 yosh katta. a) Tog'asining yoshini $m$ orqali ifodalang. b) $m = 10$ bo'lsa, tog'asi necha yoshda?`,
      steps: String.raw`<ol class="steps"><li>Xolasi: $5m$ yosh.</li><li>Tog'asi: $5m + 6$ yosh.</li><li>$m = 10$: $5 \cdot 10 + 6 = 56$.</li></ol>`,
      a: String.raw`a) $5m + 6$; b) 56 yosh`
    }
  ],
  homework: [
    { q: String.raw`$m = 4$ bo'lsa, $8m + 5$ ning qiymatini toping.`, a: ["37"] },
    { q: String.raw`$m = 7$ bo'lsa, $40 - 3m$ ning qiymatini toping.`, a: ["19"] },
    { q: String.raw`$m = 6$ bo'lsa, $\dfrac{4m}{3}$ ning qiymatini toping.`, a: ["8"] },
    { q: String.raw`$y = 10$ bo'lsa, $(15 + y) : 5 - 2$ ning qiymatini toping.`, a: ["3"] },
    { q: String.raw`$y = 11$ bo'lsa, $\dfrac{5y + 11}{6}$ ning qiymatini toping.`, a: ["11"] },
    { q: String.raw`$x = -3$ bo'lsa, $2x^2$ ning qiymatini toping.`, a: ["18"], hint: String.raw`Avval $(-3)^2$ ni hisoblang, keyin 2 ga ko'paytiring.` },
    { q: String.raw`$x = 5$ bo'lsa, $-x^2$ ning qiymatini toping.`, a: ["-25"] },
    { q: String.raw`$a = -3$ bo'lsa, $(2a)^2$ ning qiymatini toping.`, a: ["36"] },
    { q: String.raw`$a = -3$, $b = -5$ bo'lsa, $2a - 4b$ ning qiymatini toping.`, a: ["14"], hint: String.raw`Manfiy sonlarni qavsga olib qo'ying: $2 \cdot (-3) - 4 \cdot (-5)$.` },
    { q: String.raw`$a = 31$, $b = -9$ bo'lsa, $(a - 4) : b$ ning qiymatini toping.`, a: ["-3"] },
    { q: String.raw`$a = 5$, $b = 4$ bo'lsa, $\dfrac{(2a - 1) \cdot b}{a + b}$ ning qiymatini toping.`, a: ["4"] },
    { q: String.raw`$a = 2$, $b = 3$ bo'lsa, $\dfrac{1}{a} + \dfrac{1}{b}$ ning qiymatini toping. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/6"] },
    { q: String.raw`$m = 2$, $n = -3$ bo'lsa, $-mn^2$ ning qiymatini toping.`, a: ["-18"] },
    { q: String.raw`$a = \frac{2}{3}$, $b = \frac{1}{6}$ bo'lsa, $a + 2b$ ning qiymatini toping.`, a: ["1"] },
    { q: String.raw`$a = -7$, $b = 5$ bo'lsa, $a^2 - b^2$ ning qiymatini toping.`, a: ["24"] },
    { q: String.raw`$x = -4$ bo'lsa, $\dfrac{x + 1}{x - 2}$ ning qiymatini toping. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/2", "0.5", "0,5"] },
    { q: String.raw`$x = 4$ bo'lsa, $0{,}5x + 1{,}2$ ning qiymatini toping (o'nli kasr ko'rinishida, masalan 2,5).`, a: ["3.2", "3,2", "16/5"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi 12 sm, eni 7 sm. $P = 2(a + b)$ formulasi bo'yicha perimetrini toping (sm da).`, a: ["38"] },
    { q: String.raw`Kubning qirrasi 6 sm. $V = a^3$ formulasi bo'yicha hajmini toping ($\text{sm}^3$ da).`, a: ["216"] },
    { q: String.raw`Kuboidning o'lchamlari 5 sm, 4 sm va 3 sm. $S = 2(ab + bc + ac)$ formulasi bo'yicha to'la sirtini toping ($\text{sm}^2$ da).`, a: ["94"] },
    { q: String.raw`Kvadratning perimetri 52 sm. Uning tomonini toping (sm da).`, a: ["13"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $96\ \text{sm}^2$, bo'yi 12 sm. Enini toping (sm da).`, a: ["8"] },
    { q: String.raw`To'g'ri to'rtburchakning perimetri 46 sm, bo'yi 15 sm. Enini toping (sm da).`, a: ["8"], hint: String.raw`Avval perimetrni 2 ga bo'ling.` },
    { q: String.raw`Avtomobil 6 soatda 432 km yurdi. $v = S : t$ formulasi bo'yicha tezligini toping (km/soat da).`, a: ["72"] },
    { q: String.raw`$7, 9, 11, 13, \dots$ ketma-ketligining formulasi $2n + 5$. Uning 30-hadini toping.`, a: ["65"] },
    { q: String.raw`Toq natural sonlar formulasi $a = 2n - 1$. 40-toq sonni toping.`, a: ["79"] },
    { q: String.raw`Selsiy darajasini Farengeytga o'tkazish formulasi: $F = 1{,}8C + 32$. $C = 35$ bo'lsa, $F$ ni toping.`, a: ["95"] },
    { q: String.raw`Ikki tasma uzunliklarining farqi $y$ sm, qisqa tasma 15 sm. Uzun tasma uzunligi $(15 + y)$ sm. $y = 9$ bo'lsa, uzun tasma necha sm?`, a: ["24"] },
    { q: String.raw`A qutida $x$ dona, B qutida A dagidan 3 marta ko'p, C qutida 12 dona olma bor. $x = 14$ bo'lsa, uchala qutida jami nechta olma bor?`, a: ["68"] },
    { q: String.raw`Jamshidning puli Mahmudnikidan 4 marta ko'p, ularning jami puli $q$ so'm. $q = 95\,000$ bo'lsa, Mahmudda necha so'm bor? (Javobni faqat son bilan yozing.)`, a: ["19000"] },
    { q: String.raw`Anoraning $x$ sahifali albomi bor. U har bir sahifaga 6 tadan stiker yopishtirdi va yana 5 ta stikeri qoldi. $x = 12$ bo'lsa, unda jami nechta stiker bo'lgan?`, a: ["77"] },
    { q: String.raw`Ravshan $250q$ so'mdan 7 ta daftar sotib olib, 50 000 so'm berdi. $q = 24$ bo'lsa, u necha so'm qaytim oldi? (Javobni faqat son bilan yozing.)`, a: ["8000"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi enidan 3 marta uzun, eni $k$ sm. $k = 8$ bo'lsa, uning perimetrini toping (sm da).`, a: ["64"] },
    { q: String.raw`Odil $m$ yoshda. Xolasi undan 4 marta katta, tog'asi xolasidan 7 yosh katta. $m = 9$ bo'lsa, tog'asi necha yoshda?`, a: ["43"] },
    { q: String.raw`Taksi o'tirgani uchun 6 000 so'm va har bir km uchun 2 500 so'm oladi: $C = 6000 + 2500k$. 10 km yo'l necha so'm turadi? (Javobni faqat son bilan yozing.)`, a: ["31000"] },
    { q: String.raw`Bog'da $n$ tup olma daraxti bor, har biridan o'rtacha 35 kg olma olinadi. $n = 240$ bo'lsa, jami necha kg olma yig'iladi?`, a: ["8400"] },
    { q: String.raw`Gugurt cho'plaridan bir qatorga kvadratlar terilmoqda: 1 ta kvadratga 4 ta, 2 ta kvadratga 7 ta, 3 ta kvadratga 10 ta cho'p ketadi. 50 ta kvadratga nechta cho'p kerak?`, a: ["151"], hint: String.raw`Formulani toping: har bir yangi kvadrat 3 ta cho'p qo'shadi.` },
    { q: String.raw`★ $a + b = 7$ ekani ma'lum. $3a + 3b - 5$ ning qiymatini toping.`, a: ["16"], hint: String.raw`$3a + 3b = 3(a + b)$.` },
    { q: String.raw`★ Kubning barcha qirralari yig'indisi 84 sm. Uning hajmini toping ($\text{sm}^3$ da).`, a: ["343"] },
    { q: String.raw`★ $x - y = 4$ ekani ma'lum. $2x - 2y + (x - y)^2$ ning qiymatini toping.`, a: ["24"] }
  ],
  test: [
    {
      q: String.raw`$a = 4$ bo'lsa, $5a - 7$ ning qiymati nechaga teng?`,
      o: [String.raw`47`, String.raw`13`, String.raw`27`, String.raw`3`],
      c: 1,
      e: String.raw`$5a = 5 \cdot 4 = 20$; $20 - 7 = 13$. 47 — "$5a$" ni 54 deb o'qish xatosi.`
    },
    {
      q: String.raw`Tomoni $a$ bo'lgan kvadratning perimetri formulasi qaysi?`,
      o: [String.raw`$P = a^2$`, String.raw`$P = 2a$`, String.raw`$P = a + 4$`, String.raw`$P = 4a$`],
      c: 3,
      e: String.raw`Kvadratning 4 ta tomoni teng, shuning uchun $P = a + a + a + a = 4a$. $a^2$ — yuza formulasi.`
    },
    {
      q: String.raw`$x = -2$ bo'lsa, $x^2 - x$ ning qiymati nechaga teng?`,
      o: [String.raw`6`, String.raw`2`, String.raw`$-6$`, String.raw`$-2$`],
      c: 0,
      e: String.raw`$(-2)^2 - (-2) = 4 + 2 = 6$.`
    },
    {
      q: String.raw`$a = 7$, $b = 5$ bo'lsa, $\dfrac{a + b}{b - 3}$ ning qiymati nechaga teng?`,
      o: [String.raw`4`, String.raw`$\frac{12}{8}$`, String.raw`6`, String.raw`$\frac{5}{2}$`],
      c: 2,
      e: String.raw`Surat $7 + 5 = 12$, maxraj $5 - 3 = 2$; $12 : 2 = 6$.`
    },
    {
      q: String.raw`Avtobus 360 km yo'lni 90 km/soat tezlik bilan bosib o'tdi. U yo'lda necha soat bo'lgan?`,
      o: [String.raw`4 soat`, String.raw`3 soat`, String.raw`5 soat`, String.raw`270 soat`],
      c: 0,
      e: String.raw`$t = S : v = 360 : 90 = 4$ soat.`
    },
    {
      q: String.raw`To'g'ri to'rtburchakning perimetri 50 sm, bo'yi 16 sm. Uning eni nechaga teng?`,
      o: [String.raw`34 sm`, String.raw`17 sm`, String.raw`18 sm`, String.raw`9 sm`],
      c: 3,
      e: String.raw`$a + b = 50 : 2 = 25$; $b = 25 - 16 = 9$ sm. 34 sm — perimetrni 2 ga bo'lmaslik xatosi.`
    },
    {
      q: String.raw`$1, 5, 9, 13, \dots$ ketma-ketligining 20-hadi nechaga teng?`,
      o: [String.raw`80`, String.raw`77`, String.raw`81`, String.raw`76`],
      c: 1,
      e: String.raw`Har bir had 4 ga ortadi, formula $4n - 3$. $n = 20$: $80 - 3 = 77$.`
    },
    {
      q: String.raw`$m = -1$, $n = 3$ bo'lsa, $m^2 - 2mn$ ning qiymati nechaga teng?`,
      o: [String.raw`$-5$`, String.raw`5`, String.raw`7`, String.raw`$-7$`],
      c: 2,
      e: String.raw`$(-1)^2 - 2 \cdot (-1) \cdot 3 = 1 - (-6) = 1 + 6 = 7$.`
    },
    {
      q: String.raw`Taksi o'tirgani uchun 5 000 so'm va har bir km uchun 1 800 so'm oladi. 15 km yo'l necha so'm turadi?`,
      o: [String.raw`27 000 so'm`, String.raw`102 000 so'm`, String.raw`32 000 so'm`, String.raw`20 000 so'm`],
      c: 2,
      e: String.raw`$C = 5000 + 1800 \cdot 15 = 5000 + 27\,000 = 32\,000$ so'm. 102 000 — avval qo'shib, keyin ko'paytirish xatosi.`
    },
    {
      q: String.raw`Akaning puli ukasinikidan 2 marta ko'p, ularning jami puli $q$ so'm. $q = 8400$ bo'lsa, ukada necha so'm bor?`,
      o: [String.raw`4200 so'm`, String.raw`2800 so'm`, String.raw`5600 so'm`, String.raw`16 800 so'm`],
      c: 1,
      e: String.raw`Uka — 1 bo'lak, aka — 2 bo'lak, jami 3 bo'lak. Uka: $\dfrac{q}{3} = 8400 : 3 = 2800$ so'm.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1) — \"Algebraik ifodalarning qiymatini topish\" mavzusi, 13–18-betlar.",
    "Algebra darsligi (A7) — \"Algebraik ifodalar\" (15–17-betlar) va \"Algebraik tengliklar, formulalar\" (17–19-betlar) mavzulari.",
    "Encyclopaedia Britannica: \"François Viète\" maqolasi.",
    "René Descartes. \"La Géométrie\" (Geometriya), 1637."
  ]
};
