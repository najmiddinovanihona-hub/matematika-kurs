// 12-dars: Nisbatga doir masalalar
export default {
  n: 12,
  title: "Nisbatga doir masalalar",
  book: "M6-1, 63–66",
  goals: [
    "Bu darsdan keyin siz \"A miqdor B ning m/n qismi\" degan gapni darhol A : B = m : n nisbatga va aksincha o'gira olasiz.",
    "Bu darsdan keyin siz nisbatli masalaning chizma-modelini (bo'laklar modelini) chizib, \"1 bo'lak\" qiymatini topa olasiz.",
    "Bu darsdan keyin siz bir miqdor, ikki miqdor yig'indisi yoki ayirmasi ma'lum bo'lgan nisbatli masalalarni yecha olasiz.",
    "Bu darsdan keyin siz \"birining qismi ikkinchisining qismiga teng\" turidagi murakkab masalalarda nisbatni topa olasiz.",
    "Bu darsdan keyin siz retsept va aralashmalardagi miqdorlarni nisbat bo'yicha kattalashtirish va kichraytirishni bilasiz."
  ],
  theory: String.raw`
<h3>Nisbat va kasr — bitta munosabatning ikki xil yozuvi</h3>
<p>Oldingi darsda biz nisbat bilan tanishdik: $a : b$ yozuvi "$a$ miqdor $b$ miqdorga qanday munosabatda" ekanini ko'rsatadi. Bugun bu bilimni matnli masalalarga qo'llaymiz. Avval bitta muhim g'oyani yana bir bor mustahkamlab olaylik: <b>nisbat va kasr — bir xil munosabatni aytishning ikki usuli</b>.</p>
<p>Masalan, Farruxda 3 ta, Ravshanda 7 ta shar bo'lsa, quyidagi gaplarning hammasi bir xil ma'noni bildiradi:</p>
<ul>
<li>Farruxdagi sharlar sonining Ravshandagi sharlar soniga nisbati $3 : 7$.</li>
<li>Farruxdagi sharlar soni Ravshandagi sharlar sonining $\frac{3}{7}$ qismini tashkil qiladi.</li>
<li>Ravshandagi sharlar soni Farruxdagi sharlar sonining $\frac{7}{3}$ qismini tashkil qiladi.</li>
<li>Farruxdagi sharlar ikkalasidagi jami sharlarning $\frac{3}{10}$ qismi, chunki jami $3 + 7 = 10$ bo'lak.</li>
</ul>
<div class="box def"><b>Ta'rif.</b> Agar $A : B = m : n$ bo'lsa, $A$ miqdorni $m$ ta, $B$ miqdorni esa $n$ ta <b>teng bo'lak</b> shaklida tasvirlash mumkin. Bu bo'laklarning har biri bir xil qiymatga ega; bu qiymatni <b>"1 bo'lak"</b> deymiz.</div>
<div class="box rule"><b>Qoida.</b> Quyidagi to'rt tasdiq bir-biriga teng kuchli:
$$A : B = m : n \quad\Longleftrightarrow\quad A = \frac{m}{n} \cdot B \quad\Longleftrightarrow\quad B = \frac{n}{m} \cdot A,$$
$$A \text{ jamining } \frac{m}{m+n} \text{ qismi}, \qquad B \text{ jamining } \frac{n}{m+n} \text{ qismi}.$$</div>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Farruxning sharlari 3 bo'lak, Ravshanniki 7 bo'lak, jami 10 bo'lak"><text x="20" y="52" fill="currentColor" font-size="16" font-weight="700">Farrux</text><rect x="110" y="30" width="40" height="34" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="1.5"/><rect x="150" y="30" width="40" height="34" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="1.5"/><rect x="190" y="30" width="40" height="34" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="1.5"/><text x="20" y="112" fill="currentColor" font-size="16" font-weight="700">Ravshan</text><rect x="110" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="150" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="190" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="230" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="270" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="310" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="350" y="90" width="40" height="34" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><text x="260" y="52" fill="currentColor" font-size="16">3 bo'lak</text><text x="410" y="112" fill="currentColor" font-size="16">7 bo'lak</text><line x1="110" y1="150" x2="390" y2="150" stroke="currentColor" stroke-width="1.5"/><line x1="110" y1="144" x2="110" y2="156" stroke="currentColor" stroke-width="1.5"/><line x1="390" y1="144" x2="390" y2="156" stroke="currentColor" stroke-width="1.5"/><text x="250" y="180" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">Farrux : Ravshan = 3 : 7, Farrux = 3/7 · Ravshan</text></svg><figcaption>Bo'laklar modeli: nisbatdagi har bir son — bir xil uzunlikdagi bo'laklar soni.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$A$ ning $B$ ga nisbati $3 : 7$" degan gapdan "$A$ jamining $\frac{3}{7}$ qismi" degan xulosa chiqarish. Yo'q! $\frac{3}{7}$ — bu $A$ ning $B$ ga nisbatan qismi. Jamiga nisbatan esa $\frac{3}{3+7} = \frac{3}{10}$. Har doim so'rang: <b>"nimaning qismi?"</b></div>

<h3>"1 bo'lak" usuli — nisbatli masalalarning asosiy kaliti</h3>
<p>Nisbatga doir deyarli barcha matnli masalalar bitta usul bilan yechiladi. Uni darslikda chizma-model (bo'laklar modeli) deb atashadi. Usulning g'oyasi oddiy: miqdorlarni teng bo'laklar bilan chizamiz, ma'lum qiymat nechta bo'lakka to'g'ri kelishini aniqlaymiz, so'ng bitta bo'lakning qiymatini topamiz. Bitta bo'lak ma'lum bo'lsa, qolgan hamma narsa ko'paytirish bilan topiladi.</p>
<ol>
<li><b>Nisbatni aniqlang.</b> Agar shartda kasr berilgan bo'lsa ("$A$ — $B$ ning $\frac{3}{7}$ qismi"), uni nisbatga o'giring: $A : B = 3 : 7$.</li>
<li><b>Chizma-model chizing.</b> $A$ uchun 3 ta, $B$ uchun 7 ta bir xil bo'lak chizing.</li>
<li><b>Ma'lum qiymatni joylang.</b> Shartda berilgan son modelning qaysi qismiga mos keladi: $A$ gami, $B$ gami, jamigami yoki farqqami? Bu nechta bo'lak?</li>
<li><b>"1 bo'lak" ni toping:</b> ma'lum qiymatni bo'laklar soniga bo'ling.</li>
<li><b>Keraklisini toping:</b> "1 bo'lak" ni kerakli bo'laklar soniga ko'paytiring.</li>
<li><b>Tekshiring:</b> topilgan sonlar nisbatga va shartga mos keladimi?</li>
</ol>
<div class="box ex"><b>1-misol.</b> Farruxda 21 dona shar bor. Uning sharlari soni Ravshandagi sharlar sonining $\frac{3}{7}$ qismini tashkil qiladi. a) Ravshanda nechta shar bor? b) Ikkalasida jami nechta shar bor?
<ol class="steps">
<li>Nisbat: Farrux : Ravshan $= 3 : 7$. Farrux — 3 bo'lak, Ravshan — 7 bo'lak.</li>
<li>Ma'lum qiymat Farruxga tegishli: 3 bo'lak $= 21$.</li>
<li>1 bo'lak $= 21 : 3 = 7$.</li>
<li>a) Ravshan: 7 bo'lak $= 7 \cdot 7 = 49$ ta shar.</li>
<li>b) 1-usul: jami $3 + 7 = 10$ bo'lak $= 10 \cdot 7 = 70$. 2-usul: $21 + 49 = 70$.</li>
<li>Tekshiruv: $21 : 49 = 3 : 7$ (ikkalasini 7 ga qisqartirdik) ✓.</li>
</ol>
<p><b>Javob:</b> a) 49 ta; b) 70 ta.</p></div>
<div class="box ex"><b>2-misol.</b> Kompyuter to'garagidagi qizlar soni o'g'il bolalar sonining $\frac{7}{9}$ qismini tashkil qiladi. To'garakda 42 nafar qiz bor. a) Qizlar sonining o'g'il bolalar soniga nisbati qanday? b) To'garakda necha nafar o'g'il bola bor?
<ol class="steps">
<li>a) Kasrni nisbatga o'giramiz: qizlar : o'g'il bolalar $= 7 : 9$.</li>
<li>b) Qizlar — 7 bo'lak $= 42$, demak 1 bo'lak $= 42 : 7 = 6$.</li>
<li>O'g'il bolalar — 9 bo'lak $= 9 \cdot 6 = 54$.</li>
<li>Boshqa yo'l (kasr bilan, oldingi darslardagidek): o'g'il bolalar soni $x$ bo'lsin, $\frac{7}{9} x = 42$, $x = 42 : \frac{7}{9} = 42 \cdot \frac{9}{7} = 54$.</li>
</ol>
<p><b>Javob:</b> a) $7 : 9$; b) 54 nafar.</p></div>
<div class="box tip"><b>Eslab qoling.</b> "1 bo'lak" usuli va "qismiga ko'ra sonni topish" (kasrga bo'lish) — aslida bitta amal. $42 : \frac{7}{9}$ ni hisoblaganda ham biz avval 7 ga bo'lamiz (1 bo'lak), keyin 9 ga ko'paytiramiz. Chizma esa nima uchun shunday qilishimizni ko'rsatib turadi.</div>

<h3>Uch xil asosiy holat: bitta miqdor, yig'indi yoki ayirma ma'lum</h3>
<p>Ikki miqdor $A : B = m : n$ nisbatda bo'lsin. Masalada ko'pincha quyidagi uchta ma'lumotdan biri beriladi. Har birida "1 bo'lak" ni topish uchun nechta bo'lakka bo'lishni bilish kifoya.</p>
<table class="tbl">
<tr><th>Nima ma'lum?</th><th>Necha bo'lakka mos?</th><th>1 bo'lak</th></tr>
<tr><td>$A$ ning o'zi</td><td>$m$ bo'lak</td><td>$A : m$</td></tr>
<tr><td>$B$ ning o'zi</td><td>$n$ bo'lak</td><td>$B : n$</td></tr>
<tr><td>yig'indi $A + B$</td><td>$m + n$ bo'lak</td><td>$(A+B) : (m+n)$</td></tr>
<tr><td>ayirma $A - B$ ($m &gt; n$)</td><td>$m - n$ bo'lak</td><td>$(A-B) : (m-n)$</td></tr>
</table>
<p>Yig'indi ma'lum bo'lgan holatni ko'pincha <b>sonni berilgan nisbatda bo'lish</b> deyishadi. Masalan, 56 m arqonni $3 : 4$ nisbatda ikki bo'lakka bo'lish: jami $3 + 4 = 7$ bo'lak, 1 bo'lak $= 56 : 7 = 8$ m, bo'laklar $3 \cdot 8 = 24$ m va $4 \cdot 8 = 32$ m.</p>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="Yig'indi va ayirma ma'lum bo'lgan holatlar uchun bo'laklar modeli"><text x="20" y="22" fill="currentColor" font-size="15" font-weight="700">Yig'indi ma'lum (3 : 4)</text><rect x="20" y="34" width="60" height="30" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="80" y="34" width="60" height="30" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="140" y="34" width="60" height="30" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="200" y="34" width="60" height="30" fill="var(--red)" fill-opacity="0.35" stroke="currentColor"/><rect x="260" y="34" width="60" height="30" fill="var(--red)" fill-opacity="0.35" stroke="currentColor"/><rect x="320" y="34" width="60" height="30" fill="var(--red)" fill-opacity="0.35" stroke="currentColor"/><rect x="380" y="34" width="60" height="30" fill="var(--red)" fill-opacity="0.35" stroke="currentColor"/><line x1="20" y1="78" x2="440" y2="78" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="72" x2="20" y2="84" stroke="currentColor" stroke-width="1.5"/><line x1="440" y1="72" x2="440" y2="84" stroke="currentColor" stroke-width="1.5"/><text x="230" y="100" text-anchor="middle" fill="currentColor" font-size="15">jami: 7 bo'lak = 56 m</text><text x="20" y="132" fill="currentColor" font-size="15" font-weight="700">Ayirma ma'lum (7 : 4)</text><rect x="20" y="142" width="50" height="26" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="70" y="142" width="50" height="26" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="120" y="142" width="50" height="26" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="170" y="142" width="50" height="26" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor"/><rect x="220" y="142" width="50" height="26" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><rect x="270" y="142" width="50" height="26" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><rect x="320" y="142" width="50" height="26" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><rect x="20" y="172" width="50" height="26" fill="var(--blue2)" fill-opacity="0.2" stroke="currentColor"/><rect x="70" y="172" width="50" height="26" fill="var(--blue2)" fill-opacity="0.2" stroke="currentColor"/><rect x="120" y="172" width="50" height="26" fill="var(--blue2)" fill-opacity="0.2" stroke="currentColor"/><rect x="170" y="172" width="50" height="26" fill="var(--blue2)" fill-opacity="0.2" stroke="currentColor"/><text x="390" y="162" fill="currentColor" font-size="15">farq: 3 bo'lak</text></svg><figcaption>Yuqorida: yig'indi barcha bo'laklarga to'g'ri keladi. Pastda: farq faqat ortiqcha bo'laklarga to'g'ri keladi.</figcaption></figure>
<div class="box ex"><b>3-misol (yig'indi ma'lum).</b> Ali va Vali 84 ta konfetni $3 : 4$ nisbatda bo'lishdi. Har biriga nechtadan konfet tegdi?
<ol class="steps">
<li>Jami bo'laklar: $3 + 4 = 7$.</li>
<li>1 bo'lak $= 84 : 7 = 12$.</li>
<li>Ali: $3 \cdot 12 = 36$ ta, Vali: $4 \cdot 12 = 48$ ta.</li>
<li>Tekshiruv: $36 + 48 = 84$ ✓, $36 : 48 = 3 : 4$ ✓.</li>
</ol>
<p><b>Javob:</b> Aliga 36 ta, Valiga 48 ta.</p></div>
<div class="box ex"><b>4-misol (ayirma ma'lum).</b> Nodirning massasi Murod massasining $\frac{5}{4}$ qismini tashkil qiladi. Nodir Muroddan $5{,}5$ kg og'ir. a) Nodir va Murodning massalari nisbati qanday? b) Murodning massasini toping.
<ol class="steps">
<li>a) Nodir : Murod $= 5 : 4$.</li>
<li>b) Nodir 5 bo'lak, Murod 4 bo'lak; farq $5 - 4 = 1$ bo'lak.</li>
<li>Demak, 1 bo'lak $= 5{,}5$ kg.</li>
<li>Murod: 4 bo'lak $= 4 \cdot 5{,}5 = 22$ kg.</li>
<li>Tekshiruv: Nodir $5 \cdot 5{,}5 = 27{,}5$ kg; $27{,}5 - 22 = 5{,}5$ ✓.</li>
</ol>
<p><b>Javob:</b> a) $5 : 4$; b) 22 kg.</p></div>
<div class="box ex"><b>5-misol (ayirma ma'lum, jami so'raladi).</b> Lazizdagi yashil pufaklar soni qizil pufaklar sonining $\frac{4}{9}$ qismini tashkil qiladi. Qizil pufaklar yashillaridan 35 taga ko'p. Lazizda hammasi bo'lib nechta pufak bor?
<ol class="steps">
<li>Yashil : qizil $= 4 : 9$. Farq $9 - 4 = 5$ bo'lak $= 35$.</li>
<li>1 bo'lak $= 35 : 5 = 7$.</li>
<li>Jami: $4 + 9 = 13$ bo'lak $= 13 \cdot 7 = 91$.</li>
<li>Tekshiruv: yashil 28, qizil 63; $63 - 28 = 35$ ✓.</li>
</ol>
<p><b>Javob:</b> 91 ta pufak.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Farq ma'lum bo'lganda uni jami bo'laklar soniga bo'lib yuborish: $35 : 13$. Farq faqat <b>ortiqcha</b> bo'laklarga to'g'ri keladi, ya'ni $9 - 4 = 5$ bo'lakka. Chizma chizsangiz, bu xatoga yo'l qo'ymaysiz.</div>

<h3>Yuzalar va uzunliklar ham nisbatda bo'ladi</h3>
<p>Nisbat faqat narsalar soniga emas, har qanday bir xil turdagi miqdorlarga tegishli: uzunlik, massa, yuza, hajm, pul, vaqt. Muhimi — ikkala miqdor <b>bir xil birlikda</b> o'lchangan bo'lishi kerak.</p>
<div class="box ex"><b>6-misol.</b> Uchburchak ikki qismga bo'lingan. A shakl yuzi B shakl yuzining $\frac{2}{9}$ qismini tashkil qiladi. A shakl yuzi $36 \text{ cm}^2$. A va B shakllar yuzlari orasidagi farqni toping.
<ol class="steps">
<li>A : B $= 2 : 9$. A — 2 bo'lak $= 36 \text{ cm}^2$.</li>
<li>1 bo'lak $= 36 : 2 = 18 \text{ cm}^2$.</li>
<li>Farq: $9 - 2 = 7$ bo'lak $= 7 \cdot 18 = 126 \text{ cm}^2$.</li>
</ol>
<p><b>Javob:</b> $126 \text{ cm}^2$.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Agar kvadrat tomonlari $1 : 3$ nisbatda bo'lsa, ularning yuzlari $1 : 3$ emas, balki $1 : 9$ nisbatda bo'ladi: $1 \cdot 1 = 1$ va $3 \cdot 3 = 9$. Darslikdagi "juftlikda ishlang" topshirig'i aynan shu haqida. Shuning uchun "tomon" va "yuza" nisbatlarini aralashtirib yubormang.</div>

<h3>"Birining qismi ikkinchisining qismiga teng" — nisbatni topishning ayyor usuli</h3>
<p>Ba'zi masalalarda nisbat to'g'ridan-to'g'ri berilmaydi. Masalan: "Ravshandagi markalarning $\frac{2}{3}$ qismi Farruxdagi markalarning $\frac{1}{4}$ qismiga teng". Bu yerdan nisbatni qanday topamiz? Ikki usul bor.</p>
<p><b>1-usul: suratlarni tenglashtirish.</b> Ikkala kasrning suratini bir xil qilamiz: $\frac{2}{3}$ va $\frac{1}{4} = \frac{2}{8}$. Endi gap shunday: "Ravshan markalarining 3 bo'lakdan 2 tasi = Farrux markalarining 8 bo'lakdan 2 tasi". Teng sondagi bo'laklar teng bo'lgani uchun, bo'laklar ham bir xil o'lchamda: Ravshan — 3 bo'lak, Farrux — 8 bo'lak. Demak, Ravshan : Farrux $= 3 : 8$.</p>
<p><b>2-usul: teskari kasrlar.</b> $\frac{2}{3} R = \frac{1}{4} F$ bo'lsa, $R : F = \frac{1}{4} : \frac{2}{3}$. Kasrlarni almashtirib yozganimizga e'tibor bering! Nisbatni butun sonlarga keltirish uchun ikkala hadni umumiy maxraj 12 ga ko'paytiramiz: $\frac{1}{4} \cdot 12 : \frac{2}{3} \cdot 12 = 3 : 8$.</p>
<div class="box rule"><b>Qoida.</b> Agar $X$ ning $\frac{a}{b}$ qismi $Y$ ning $\frac{c}{d}$ qismiga teng bo'lsa, u holda
$$X : Y = \frac{c}{d} : \frac{a}{b}.$$
Ya'ni $X$ ga kichikroq kasr tegishli bo'lsa, $X$ ning o'zi kattaroq bo'ladi. Nisbatni so'ng butun sonlarga keltirib, qisqartiring.</div>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="Ravshanning 3 bo'lagidan 2 tasi Farruxning 8 bo'lagidan 2 tasiga teng"><text x="20" y="48" fill="currentColor" font-size="16" font-weight="700">Ravshan</text><rect x="110" y="28" width="45" height="32" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor"/><rect x="155" y="28" width="45" height="32" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor"/><rect x="200" y="28" width="45" height="32" fill="none" stroke="currentColor"/><text x="260" y="50" fill="currentColor" font-size="15">27 ta = 3 bo'lak</text><text x="20" y="108" fill="currentColor" font-size="16" font-weight="700">Farrux</text><rect x="110" y="88" width="45" height="32" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor"/><rect x="155" y="88" width="45" height="32" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor"/><rect x="200" y="88" width="45" height="32" fill="none" stroke="currentColor"/><rect x="245" y="88" width="45" height="32" fill="none" stroke="currentColor"/><rect x="290" y="88" width="45" height="32" fill="none" stroke="currentColor"/><rect x="335" y="88" width="45" height="32" fill="none" stroke="currentColor"/><rect x="380" y="88" width="45" height="32" fill="none" stroke="currentColor"/><rect x="425" y="88" width="45" height="32" fill="none" stroke="currentColor"/><line x1="110" y1="135" x2="200" y2="135" stroke="var(--red)" stroke-width="2"/><text x="155" y="158" text-anchor="middle" fill="currentColor" font-size="14">2 bo'lak = 2 bo'lak</text><text x="300" y="175" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">Ravshan : Farrux = 3 : 8</text></svg><figcaption>Bo'yalgan qismlar teng: Ravshanning 2 bo'lagi = Farruxning 2 bo'lagi.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Ravshandagi markalarning $\frac{2}{3}$ qismi Farruxdagi markalarning $\frac{1}{4}$ qismiga teng. Ravshanda 27 ta marka bor. a) Ravshan va Farruxdagi markalar sonining nisbatini toping. b) Farruxda nechta marka bor?
<ol class="steps">
<li>a) Suratlarni tenglashtiramiz: $\frac{2}{3}$ va $\frac{2}{8}$. Ravshan : Farrux $= 3 : 8$.</li>
<li>b) Ravshan — 3 bo'lak $= 27$, 1 bo'lak $= 9$.</li>
<li>Farrux — 8 bo'lak $= 8 \cdot 9 = 72$.</li>
<li>Tekshiruv: $27 \cdot \frac{2}{3} = 18$, $72 \cdot \frac{1}{4} = 18$ ✓.</li>
</ol>
<p><b>Javob:</b> a) $3 : 8$; b) 72 ta.</p></div>
<div class="box ex"><b>8-misol.</b> Loladagi stikerlarning $\frac{3}{5}$ qismi Noiladagi stikerlarning ikki baravariga teng. Noilaning stikerlari Lolanikidan 28 taga kam. a) Lola va Noiladagi stikerlar sonining nisbatini toping. b) Noilada nechta stiker bor?
<ol class="steps">
<li>"Ikki baravari" — bu $\frac{2}{1}$ qismi. Qoida bo'yicha: Lola : Noila $= 2 : \frac{3}{5}$.</li>
<li>Ikkala hadni 5 ga ko'paytiramiz: $10 : 3$.</li>
<li>b) Farq: $10 - 3 = 7$ bo'lak $= 28$, 1 bo'lak $= 4$.</li>
<li>Noila: $3 \cdot 4 = 12$ ta. (Lola: $10 \cdot 4 = 40$; tekshiruv: $40 \cdot \frac{3}{5} = 24 = 2 \cdot 12$ ✓.)</li>
</ol>
<p><b>Javob:</b> a) $10 : 3$; b) 12 ta.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$X$ ning $\frac{2}{3}$ qismi $Y$ ning $\frac{1}{4}$ qismiga teng" dan $X : Y = 2 : 3$ yoki $X : Y = \frac{2}{3} : \frac{1}{4}$ deb yozish. Kasrlar <b>almashib</b> keladi: $X : Y = \frac{1}{4} : \frac{2}{3} = 3 : 8$. Tekshirish oson: topilgan sonlarni shartga qo'yib ko'ring.</div>

<h3>Murakkab masalalar: avval nisbat, keyin "1 bo'lak"</h3>
<p>Qiyinroq masalalarda bir nechta qadamni ketma-ket bajarish kerak bo'ladi. Ba'zan noma'lum bo'lakning yoniga ma'lum son ham qo'shilib keladi ("85 taga ortiq"). Bunday hollarda chizma ayniqsa foydali: ma'lum sonlarni alohida "bo'lakcha" qilib chizamiz va jamidan ayiramiz.</p>
<div class="box ex"><b>9-misol.</b> Bekzod va Mansurda jami 700 ta yong'oq bor. Bekzoddagi yong'oqlarning $\frac{1}{4}$ qismi Mansurdagi yong'oqlarning $\frac{1}{5}$ qismidan 85 taga ortiq. Bekzodning yong'oqlari Mansurnikidan nechtaga ortiq?
<ol class="steps">
<li>Mansurning yong'oqlarini 5 ta teng "yashil" bo'lakka bo'lamiz. Bekzodning $\frac{1}{4}$ qismi = 1 yashil bo'lak + 85.</li>
<li>Demak, Bekzod = 4 ta (yashil bo'lak + 85) = 4 yashil bo'lak + $85 \cdot 4 = 4$ yashil bo'lak + 340.</li>
<li>Jami: 9 yashil bo'lak + 340 = 700, ya'ni 9 yashil bo'lak $= 360$.</li>
<li>1 yashil bo'lak $= 360 : 9 = 40$.</li>
<li>Bekzod: $4 \cdot 40 + 340 = 500$, Mansur: $5 \cdot 40 = 200$. Farq: $500 - 200 = 300$.</li>
<li>Qisqaroq yo'l: farq $= (4 \text{ bo'lak} + 340) - 5 \text{ bo'lak} = 340 - 40 = 300$.</li>
</ol>
<p><b>Javob:</b> 300 taga ortiq.</p></div>
<div class="box ex"><b>10-misol.</b> Ma'ruf va Javlonning teng miqdorda puli bor edi, jami 30 000 so'm. Ular birgalikda 8 000 so'm sarfladi. Ma'rufda qolgan pulning $\frac{2}{3}$ qismi Javlonda qolgan pulning $\frac{4}{5}$ qismiga teng. a) Qolgan pullar nisbatini toping. b) Ma'ruf qancha pul sarflagan?
<ol class="steps">
<li>a) Qoida bo'yicha: Ma'ruf : Javlon $= \frac{4}{5} : \frac{2}{3}$. 15 ga ko'paytiramiz: $12 : 10 = 6 : 5$.</li>
<li>Qolgan pul jami: $30\,000 - 8\,000 = 22\,000$ so'm $= 6 + 5 = 11$ bo'lak.</li>
<li>1 bo'lak $= 22\,000 : 11 = 2\,000$ so'm. Ma'rufda qoldi: $6 \cdot 2\,000 = 12\,000$ so'm.</li>
<li>Ma'rufda dastlab $30\,000 : 2 = 15\,000$ so'm bor edi. Sarfladi: $15\,000 - 12\,000 = 3\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> a) $6 : 5$; b) 3 000 so'm.</p></div>

<h3>Retsept va aralashmalar — nisbat oshxonada</h3>
<p>Ovqat retsepti — nisbatning eng yaxshi hayotiy misoli. Retsept 2 dona keks uchun yozilgan bo'lsa-yu, sizga 10 dona kerak bo'lsa, barcha masalliqlarni bir xil songa — 5 ga ko'paytirasiz. Agar 1 dona kerak bo'lsa — hammasini 2 ga bo'lasiz. Masalliqlar orasidagi nisbat o'zgarmaydi, shuning uchun keksning ta'mi ham o'zgarmaydi.</p>
<table class="tbl">
<tr><th>Masalliq</th><th>2 dona uchun</th><th>1 dona uchun</th><th>10 dona uchun</th></tr>
<tr><td>un (piyola)</td><td>3</td><td>$\frac{3}{2}$</td><td>15</td></tr>
<tr><td>banan (dona)</td><td>6</td><td>3</td><td>30</td></tr>
<tr><td>shakar (piyola)</td><td>$\frac{3}{2}$</td><td>$\frac{3}{4}$</td><td>$\frac{15}{2}$</td></tr>
<tr><td>sariyog' (piyola)</td><td>$\frac{2}{3}$</td><td>$\frac{1}{3}$</td><td>$\frac{10}{3}$</td></tr>
</table>
<p>Aralashmalarda ham xuddi shunday. Tamara opa apelsin qiyomi va suvni $1 : 8$ nisbatda aralashtirdi. Bu nisbatga teng kuchli nisbatlar: $2 : 16$, $3 : 24$, $5 : 40$ va hokazo. Agar 45 piyola ichimlik tayyorlash kerak bo'lsa: $1 + 8 = 9$ bo'lak $= 45$ piyola, 1 bo'lak $= 5$, ya'ni 5 piyola qiyom va 40 piyola suv.</p>
<div class="box ex"><b>11-misol.</b> Sharbat konsentrati va suv $2 : 3$ nisbatda aralashtiriladi. 10 litr sharbat tayyorlash uchun necha litr konsentrat kerak?
<ol class="steps">
<li>Jami: $2 + 3 = 5$ bo'lak $= 10$ l.</li>
<li>1 bo'lak $= 10 : 5 = 2$ l.</li>
<li>Konsentrat: $2 \cdot 2 = 4$ l (suv esa $3 \cdot 2 = 6$ l).</li>
</ol>
<p><b>Javob:</b> 4 litr.</p></div>
<div class="box fact"><b>Hayotda.</b> Quruvchilar beton qorishmasini sement, qum va shag'aldan ma'lum nisbatda tayyorlaydi; xaritalarda masshtab ham nisbat ($1 : 100\,000$ — xaritadagi 1 cm joydagi 1 km ga mos); dorixonada dori eritmalari, bo'yoqchilar esa ranglarni nisbatda aralashtiradi. Nisbat noto'g'ri olinsa, beton mo'rt, ovqat sho'r, bo'yoq esa boshqa rangda chiqadi.</div>

<h3>Bo'laklar modelining tarixi va kuchi</h3>
<div class="box fact"><b>Tarixdan.</b> Bo'laklar modeli (inglizcha "bar model") 1980-yillarda Singapurda boshlang'ich maktab darsliklari uchun ishlab chiqilgan. Uning yordamida o'quvchilar algebrani bilmasdan turib ham murakkab masalalarni yecha boshladi. Bugungi kunda bu usul ko'plab mamlakatlar darsliklariga, jumladan bizning darsligimizga ham kirgan. Nisbat g'oyasi esa ancha qadimiy: qadimgi yunon matematigi Evklid "Negizlar" asarining V va VII kitoblarida nisbatlar nazariyasini batafsil bayon qilgan.</div>
<p>Bo'laklar modelining kuchi shundaki, u tenglamani "rasm" ko'rinishida beradi. Keyinroq algebra darslarida siz xuddi shu masalalarni $x$ harfi yordamida yechasiz: "1 bo'lak $= x$" deb olib, $3x + 4x = 84$ tenglamani tuzasiz. Bugungi chizmalar — o'sha tenglamalarning ko'rgazmali shakli.</p>
<div class="box tip"><b>Eslab qoling.</b> Masalani yechib bo'lgach, doim ikki narsani tekshiring: 1) topilgan sonlar berilgan nisbatga mos keladimi; 2) shartdagi yig'indi yoki farq to'g'ri chiqadimi. Odamlar, sharlar, stikerlar soni butun son bo'lishi kerak — agar kasr chiqsa, xato qidiring.</div>

<h3>Xulosa</h3>
<ul>
<li>$A : B = m : n$ ⇔ $A$ miqdor $B$ ning $\frac{m}{n}$ qismi ⇔ $B$ miqdor $A$ ning $\frac{n}{m}$ qismi.</li>
<li>Jamiga nisbatan: $A$ jamining $\frac{m}{m+n}$ qismi, $B$ jamining $\frac{n}{m+n}$ qismi.</li>
<li>Asosiy usul: chizma-model → ma'lum son nechta bo'lak → "1 bo'lak" → kerakli bo'laklar soni.</li>
<li>Yig'indi ma'lum: $m + n$ bo'lakka bo'lamiz; ayirma ma'lum: $m - n$ bo'lakka bo'lamiz.</li>
<li>$X$ ning $\frac{a}{b}$ qismi $= Y$ ning $\frac{c}{d}$ qismi bo'lsa, $X : Y = \frac{c}{d} : \frac{a}{b}$ (yoki suratlarni tenglashtiring).</li>
<li>Retsept va aralashmalarda barcha miqdorlar bir xil songa ko'paytiriladi yoki bo'linadi — nisbat saqlanadi.</li>
<li>Javobni har doim shartga qo'yib tekshiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$A$ va $B$ tasmalar uzunliklari nisbati $A : B = 2 : 5$. a) $A$ tasma $B$ ning qanday qismi? b) $B$ tasma $A$ ning qanday qismi? c) $A$ tasma ikkala tasma jami uzunligining qanday qismi?`,
      steps: String.raw`<ol class="steps"><li>a) $A$ — 2 bo'lak, $B$ — 5 bo'lak: $A = \frac{2}{5} B$.</li><li>b) $B = \frac{5}{2} A$.</li><li>c) Jami $2 + 5 = 7$ bo'lak, $A$ — $\frac{2}{7}$ qism.</li></ol>`,
      a: String.raw`a) $\frac{2}{5}$; b) $\frac{5}{2}$; c) $\frac{2}{7}$`
    },
    {
      q: String.raw`Olimda 24 ta marka bor. Bu Karimdagi markalar sonining $\frac{3}{8}$ qismi. a) Karimda nechta marka bor? b) Ikkalasida jami nechta?`,
      steps: String.raw`<ol class="steps"><li>Olim : Karim $= 3 : 8$. Olim — 3 bo'lak $= 24$.</li><li>1 bo'lak $= 24 : 3 = 8$.</li><li>a) Karim: $8 \cdot 8 = 64$.</li><li>b) Jami: $11 \cdot 8 = 88$ (yoki $24 + 64 = 88$).</li></ol>`,
      a: String.raw`a) 64 ta; b) 88 ta`
    },
    {
      q: String.raw`Ali va Vali 84 ta konfetni $3 : 4$ nisbatda bo'lishdi. Har biriga nechtadan tegdi?`,
      steps: String.raw`<ol class="steps"><li>Jami bo'lak: $3 + 4 = 7$.</li><li>1 bo'lak $= 84 : 7 = 12$.</li><li>Ali $3 \cdot 12 = 36$, Vali $4 \cdot 12 = 48$.</li></ol><p>Tekshiruv: $36 + 48 = 84$ ✓.</p>`,
      a: String.raw`Ali 36 ta, Vali 48 ta`
    },
    {
      q: String.raw`A sumkaning massasi B sumka massasining $\frac{7}{5}$ qismini tashkil qiladi. A sumka B dan 6 kg og'ir. Har bir sumkaning massasini toping.`,
      steps: String.raw`<ol class="steps"><li>A : B $= 7 : 5$. Farq $7 - 5 = 2$ bo'lak $= 6$ kg.</li><li>1 bo'lak $= 3$ kg.</li><li>A: $7 \cdot 3 = 21$ kg, B: $5 \cdot 3 = 15$ kg.</li></ol><p>Tekshiruv: $21 - 15 = 6$ ✓.</p>`,
      a: String.raw`A — 21 kg, B — 15 kg`
    },
    {
      q: String.raw`To'g'ri to'rtburchak ikki qismga bo'lingan. A qism yuzi B qism yuzining $\frac{3}{10}$ qismini tashkil qiladi. A qism yuzi $27 \text{ cm}^2$. A va B qismlar yuzlari orasidagi farqni toping.`,
      steps: String.raw`<ol class="steps"><li>A : B $= 3 : 10$. A — 3 bo'lak $= 27$, 1 bo'lak $= 9 \text{ cm}^2$.</li><li>Farq: $10 - 3 = 7$ bo'lak $= 63 \text{ cm}^2$.</li></ol>`,
      a: String.raw`$63 \text{ cm}^2$`
    },
    {
      q: String.raw`Azizdagi yong'oqlarning $\frac{2}{3}$ qismi Bekdagi yong'oqlarning uch baravariga teng. Azizda Bekdan 35 ta ko'p yong'oq bor. Har birida nechtadan yong'oq bor?`,
      steps: String.raw`<ol class="steps"><li>"Uch baravari" — $\frac{3}{1}$ qismi. Aziz : Bek $= 3 : \frac{2}{3} = 9 : 2$.</li><li>Farq $9 - 2 = 7$ bo'lak $= 35$, 1 bo'lak $= 5$.</li><li>Aziz $9 \cdot 5 = 45$, Bek $2 \cdot 5 = 10$.</li></ol><p>Tekshiruv: $45 \cdot \frac{2}{3} = 30 = 3 \cdot 10$ ✓.</p>`,
      a: String.raw`Aziz 45 ta, Bek 10 ta`
    },
    {
      q: String.raw`Gulnoradagi kitoblarning $\frac{3}{4}$ qismi Shahlodagi kitoblarning $\frac{3}{5}$ qismiga teng. Ikkalasida jami 72 ta kitob bor. Har birida nechta kitob bor?`,
      steps: String.raw`<ol class="steps"><li>Suratlar teng (3): Gulnora — 4 bo'lak, Shahlo — 5 bo'lak. Nisbat $4 : 5$.</li><li>Jami $9$ bo'lak $= 72$, 1 bo'lak $= 8$.</li><li>Gulnora $32$, Shahlo $40$.</li></ol><p>Tekshiruv: $32 \cdot \frac{3}{4} = 24$, $40 \cdot \frac{3}{5} = 24$ ✓.</p>`,
      a: String.raw`Gulnora 32 ta, Shahlo 40 ta`
    },
    {
      q: String.raw`Sharbat konsentrati va suv $2 : 3$ nisbatda aralashtiriladi. 10 litr sharbat uchun necha litr konsentrat kerak?`,
      steps: String.raw`<ol class="steps"><li>Jami $2 + 3 = 5$ bo'lak $= 10$ l.</li><li>1 bo'lak $= 2$ l; konsentrat $2 \cdot 2 = 4$ l.</li></ol>`,
      a: String.raw`4 litr`
    },
    {
      q: String.raw`Bekzod va Mansurda jami 700 ta yong'oq bor. Bekzoddagi yong'oqlarning $\frac{1}{4}$ qismi Mansurdagi yong'oqlarning $\frac{1}{5}$ qismidan 85 taga ortiq. Bekzodning yong'oqlari Mansurnikidan nechtaga ortiq?`,
      steps: String.raw`<ol class="steps"><li>Mansur — 5 bo'lak. Bekzod — 4 ta (1 bo'lak + 85) = 4 bo'lak + 340.</li><li>9 bo'lak $= 700 - 340 = 360$; 1 bo'lak $= 40$.</li><li>Bekzod $500$, Mansur $200$; farq $300$.</li></ol>`,
      a: String.raw`300 taga`
    },
    {
      q: String.raw`Ma'ruf va Javlonning teng miqdorda puli bor edi, jami 30 000 so'm. Ular birgalikda 8 000 so'm sarfladi. Ma'rufda qolgan pulning $\frac{2}{3}$ qismi Javlonda qolgan pulning $\frac{4}{5}$ qismiga teng. a) Qolgan pullar nisbati qanday? b) Ma'ruf qancha sarflagan?`,
      steps: String.raw`<ol class="steps"><li>a) Ma'ruf : Javlon $= \frac{4}{5} : \frac{2}{3} = 12 : 10 = 6 : 5$.</li><li>Qolgan jami $22\,000$ so'm $= 11$ bo'lak; 1 bo'lak $= 2\,000$.</li><li>Ma'rufda qoldi $12\,000$; dastlab $15\,000$ bor edi.</li><li>b) Sarfladi: $15\,000 - 12\,000 = 3\,000$ so'm.</li></ol>`,
      a: String.raw`a) $6 : 5$; b) 3 000 so'm`
    }
  ],
  homework: [
    { q: String.raw`$A$ tasma uzunligining $B$ tasma uzunligiga nisbati $4 : 5$. $A$ tasma $B$ tasmaning qanday qismini tashkil qiladi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["4/5"] },
    { q: String.raw`$A : B = 4 : 5$. $B$ miqdor $A$ ning qanday qismini tashkil qiladi? Javobni noto'g'ri kasr ko'rinishida yozing (masalan 7/4).`, a: ["5/4"] },
    { q: String.raw`Jahongir va Alisherning jamg'armalari nisbati $8 : 9$. Alisherning jamg'armasi ikkalasidagi jami jamg'armaning qanday qismini tashkil qiladi? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["9/17"], hint: String.raw`Jami nechta bo'lak?` },
    { q: String.raw`Jahongir va Alisherning jamg'armalari nisbati $8 : 9$. Jahongirning jamg'armasi jami jamg'armaning qanday qismi? Javobni kasr ko'rinishida yozing.`, a: ["8/17"] },
    { q: String.raw`X ko'zadagi suv hajmi Y ko'zadagi suv hajmining $\frac{11}{12}$ qismini tashkil qiladi. Y ko'zadagi suv hajmining X ko'zadagi suv hajmiga nisbati qanday? Nisbatni a:b ko'rinishida yozing (masalan 3:4).`, a: ["12:11"] },
    { q: String.raw`X ko'zadagi suv hajmi Y ko'zadagi suv hajmining $\frac{11}{12}$ qismi. X ko'zadagi suv ikkala ko'zadagi jami suvning qanday qismi? Javobni kasr ko'rinishida yozing.`, a: ["11/23"] },
    { q: String.raw`X ko'zadagi suv hajmi Y ko'zadagi suv hajmining $\frac{11}{12}$ qismi. Jami suv hajmining X ko'zadagi suv hajmiga nisbati qanday? Nisbatni a:b ko'rinishida yozing.`, a: ["23:11"] },
    { q: String.raw`O'g'il bolalar soni qizlar sonining $\frac{1}{2}$ qismini tashkil qiladi. Qizlar sonining o'g'il bolalar soniga nisbati qanday? Nisbatni a:b ko'rinishida yozing (masalan 3:4).`, a: ["2:1"] },
    { q: String.raw`Konsert zalidagi har 2 nafar o'g'il bolaga 3 nafar qiz to'g'ri keldi. Qizlar jami tomoshabinlarning qanday qismini tashkil qildi? Javobni kasr ko'rinishida yozing.`, a: ["3/5"] },
    { q: String.raw`Boburning massasi Sanjar massasining $\frac{2}{3}$ qismini tashkil qiladi. Sanjar massasining Bobur massasiga nisbati qanday? Nisbatni a:b ko'rinishida yozing.`, a: ["3:2"] },
    { q: String.raw`Javlondagi stikerlar soni Farruxdagi stikerlar sonining $\frac{7}{8}$ qismini tashkil qiladi. Javlondagi stikerlar sonining ikkalasidagi jami stikerlar soniga nisbati qanday? Nisbatni a:b ko'rinishida yozing.`, a: ["7:15"] },
    { q: String.raw`$A : B = 3 : 5$ va $A = 24$. $B$ ni toping.`, a: ["40"], hint: String.raw`Avval 1 bo'lakni toping: $A$ — 3 bo'lak.` },
    { q: String.raw`$A : B = 3 : 5$ va $A + B = 64$. $A$ ni toping.`, a: ["24"] },
    { q: String.raw`$A : B = 7 : 4$ va $A - B = 21$. $B$ ni toping.`, a: ["28"], hint: String.raw`Farq nechta bo'lakka to'g'ri keladi?` },
    { q: String.raw`90 sonini $2 : 7$ nisbatda ikki qismga bo'ling. Katta qismni yozing.`, a: ["70"] },
    { q: String.raw`96 sonini $5 : 3$ nisbatda ikki qismga bo'ling. Kichik qismni yozing.`, a: ["36"] },
    { q: String.raw`Kompyuter to'garagidagi qizlar soni o'g'il bolalar sonining $\frac{7}{9}$ qismini tashkil qiladi. To'garakda 42 nafar qiz bor. To'garakda necha nafar o'g'il bola bor?`, a: ["54"] },
    { q: String.raw`Kompyuter to'garagidagi qizlar soni o'g'il bolalar sonining $\frac{7}{9}$ qismini tashkil qiladi. Qizlar sonining o'g'il bolalar soniga nisbati qanday? Nisbatni a:b ko'rinishida yozing.`, a: ["7:9"] },
    { q: String.raw`Alisherning bo'yi Samandar bo'yining $\frac{7}{6}$ qismini tashkil qiladi. Alisherning bo'yi 140 cm. Samandarning bo'yi necha santimetr?`, a: ["120"] },
    { q: String.raw`Lazizdagi yashil pufaklar soni qizil pufaklar sonining $\frac{4}{9}$ qismini tashkil qiladi. Qizil pufaklar yashillaridan 35 taga ko'p. Lazizda hammasi bo'lib nechta pufak bor?`, a: ["91"], hint: String.raw`Farq $9 - 4$ bo'lakka teng.` },
    { q: String.raw`Lazizdagi yashil pufaklar soni qizil pufaklar sonining $\frac{4}{9}$ qismi. Qizil pufaklar sonining yashil pufaklar soniga nisbati qanday? Nisbatni a:b ko'rinishida yozing.`, a: ["9:4"] },
    { q: String.raw`X soha yuzi Y soha yuzining $\frac{7}{4}$ qismini tashkil qiladi. X soha yuzi $56 \text{ cm}^2$. X va Y sohalar yuzlari orasidagi farqni toping (cm² larda, faqat son yozing).`, a: ["24"] },
    { q: String.raw`Ma'rifatdagi pulning $\frac{1}{2}$ qismi Jamiladagi pulning $\frac{3}{4}$ qismiga teng. Jamilaning puli 64 000 so'm. Ma'rifatning puli qancha? (So'mda, faqat son yozing.)`, a: ["96000"], hint: String.raw`Ma'rifat : Jamila $= \frac{3}{4} : \frac{1}{2}$.` },
    { q: String.raw`Ma'rifatdagi pulning $\frac{1}{2}$ qismi Jamiladagi pulning $\frac{3}{4}$ qismiga teng. Ma'rifat va Jamiladagi pullar nisbati qanday? Nisbatni qisqarmas a:b ko'rinishida yozing.`, a: ["3:2"] },
    { q: String.raw`Apelsin qiyomi va suv $1 : 8$ nisbatda aralashtiriladi. 3 piyola qiyomga necha piyola suv kerak?`, a: ["24"] },
    { q: String.raw`Apelsin qiyomi va suv $1 : 8$ nisbatda aralashtiriladi. 45 piyola ichimlik tayyorlash uchun necha piyola qiyom kerak?`, a: ["5"] },
    { q: String.raw`Sinfda 36 o'quvchi bor. O'g'il bolalar va qizlar soni $4 : 5$ nisbatda. Sinfda nechta qiz bor?`, a: ["20"] },
    { q: String.raw`56 m uzunlikdagi arqon $3 : 4$ nisbatda ikki bo'lakka bo'lindi. Uzun bo'lakning uzunligi necha metr?`, a: ["32"] },
    { q: String.raw`2 dona keks uchun 3 piyola un kerak. 10 dona keks uchun necha piyola un kerak?`, a: ["15"] },
    { q: String.raw`2 dona keks uchun $\frac{3}{2}$ piyola shakar kerak. 1 dona keks uchun necha piyola shakar kerak? Javobni kasr ko'rinishida yozing (masalan 3/4).`, a: ["3/4"] },
    { q: String.raw`Ota va o'g'il yoshlari nisbati $9 : 2$. Ota o'g'lidan 28 yosh katta. O'g'il necha yoshda?`, a: ["8"] },
    { q: String.raw`Ikki sonning nisbati $5 : 8$. Katta son kichigidan 24 ga katta. Bu ikki sonning yig'indisini toping.`, a: ["104"] },
    { q: String.raw`Akmalning puli Boburning pulining $\frac{3}{5}$ qismini tashkil qiladi. Ikkalasida jami 64 000 so'm bor. Boburda qancha pul bor? (So'mda, faqat son yozing.)`, a: ["40000"] },
    { q: String.raw`Dilnozadagi kitoblarning $\frac{2}{3}$ qismi Sevaradagi kitoblarning $\frac{1}{2}$ qismiga teng. Sevarada Dilnozadan 12 ta ko'p kitob bor. Dilnozada nechta kitob bor?`, a: ["36"] },
    { q: String.raw`Anvardagi markalarning $\frac{3}{4}$ qismi Botirdagi markalarning $\frac{1}{2}$ qismiga teng. Anvarda 40 ta marka bor. Botirda nechta marka bor?`, a: ["60"] },
    { q: String.raw`★ A va B da jami 660 ta yong'oq bor. A dagi yong'oqlarning $\frac{1}{4}$ qismi B dagi yong'oqlarning $\frac{1}{5}$ qismidan 30 taga ortiq. A da nechta yong'oq bor?`, a: ["360"], hint: String.raw`B ni 5 bo'lak deb oling; A = 4 bo'lak + 120.` },
    { q: String.raw`★ Ikki do'stning teng miqdorda puli bor edi, jami 40 000 so'm. Ular birgalikda 10 000 so'm sarfladi. Birinchisida qolgan pulning $\frac{3}{4}$ qismi ikkinchisida qolgan pulning $\frac{1}{2}$ qismiga teng. Birinchi do'st qancha pul sarflagan? (So'mda, faqat son yozing.)`, a: ["8000"] },
    { q: String.raw`★ Ikki sonning yig'indisi 132 ga teng. Birinchi sonning $\frac{2}{5}$ qismi ikkinchi sonning $\frac{1}{3}$ qismiga teng. Birinchi sonni toping.`, a: ["60"] },
    { q: String.raw`★ Sinfda qizlar va o'g'il bolalar soni $5 : 4$ nisbatda. Qizlarning yarmi va o'g'il bolalarning $\frac{1}{4}$ qismi shaxmat to'garagiga yozildi — jami 21 nafar. Sinfda nechta o'quvchi bor?`, a: ["54"], hint: String.raw`1 bo'lakni $u$ deb oling: to'garakda $\frac{5}{2}u + u$ o'quvchi.` }
  ],
  test: [
    {
      q: String.raw`$A : B = 3 : 8$. $A$ miqdor $B$ ning qanday qismini tashkil qiladi?`,
      o: [String.raw`$\frac{8}{3}$`, String.raw`$\frac{3}{11}$`, String.raw`$\frac{3}{8}$`, String.raw`$\frac{5}{8}$`],
      c: 2,
      e: String.raw`$A$ — 3 bo'lak, $B$ — 8 bo'lak, demak $A = \frac{3}{8} B$. $\frac{3}{11}$ — bu $A$ ning jamiga nisbatan qismi.`
    },
    {
      q: String.raw`$A : B = 2 : 3$ va $A = 10$. $B$ ni toping.`,
      o: [String.raw`15`, String.raw`25`, String.raw`11`, String.raw`20`],
      c: 0,
      e: String.raw`1 bo'lak $= 10 : 2 = 5$, $B = 3 \cdot 5 = 15$.`
    },
    {
      q: String.raw`40 ni $3 : 5$ nisbatda bo'lganda kichik qism nechaga teng?`,
      o: [String.raw`24`, String.raw`12`, String.raw`8`, String.raw`15`],
      c: 3,
      e: String.raw`Jami 8 bo'lak, 1 bo'lak $= 5$, kichik qism $3 \cdot 5 = 15$.`
    },
    {
      q: String.raw`Sinfdagi qizlar soni o'g'il bolalar sonining $\frac{4}{5}$ qismi. Qizlar butun sinfning qanday qismini tashkil qiladi?`,
      o: [String.raw`$\frac{4}{5}$`, String.raw`$\frac{4}{9}$`, String.raw`$\frac{5}{9}$`, String.raw`$\frac{1}{5}$`],
      c: 1,
      e: String.raw`Qizlar 4 bo'lak, o'g'il bolalar 5 bo'lak, jami 9 bo'lak: $\frac{4}{9}$.`
    },
    {
      q: String.raw`$A : B = 7 : 3$ va $A$ son $B$ dan 20 ga katta. $B$ ni toping.`,
      o: [String.raw`6`, String.raw`35`, String.raw`15`, String.raw`2`],
      c: 2,
      e: String.raw`Farq $7 - 3 = 4$ bo'lak $= 20$, 1 bo'lak $= 5$, $B = 15$. 6 — farqni jami 10 bo'lakka bo'lishdan kelib chiqqan xato natija ($20 : 10 \cdot 3$).`
    },
    {
      q: String.raw`$X$ ning $\frac{1}{2}$ qismi $Y$ ning $\frac{1}{3}$ qismiga teng. $X : Y$ nisbat qanday?`,
      o: [String.raw`$3 : 2$`, String.raw`$1 : 3$`, String.raw`$1 : 2$`, String.raw`$2 : 3$`],
      c: 3,
      e: String.raw`$X : Y = \frac{1}{3} : \frac{1}{2} = 2 : 3$. Tekshiruv: $X = 2$, $Y = 3$ — $1 = 1$ ✓.`
    },
    {
      q: String.raw`Ikki do'stning pullari $5 : 7$ nisbatda, jami 36 000 so'm. Ko'proq pulga ega do'stda qancha pul bor?`,
      o: [String.raw`15 000 so'm`, String.raw`21 000 so'm`, String.raw`25 200 so'm`, String.raw`3 000 so'm`],
      c: 1,
      e: String.raw`Jami 12 bo'lak, 1 bo'lak $= 3\,000$, ko'pi $7 \cdot 3\,000 = 21\,000$ so'm.`
    },
    {
      q: String.raw`Ota va o'g'il yoshlari nisbati $7 : 2$. Ota o'g'lidan 30 yosh katta. O'g'il necha yoshda?`,
      o: [String.raw`12`, String.raw`6`, String.raw`15`, String.raw`42`],
      c: 0,
      e: String.raw`Farq $7 - 2 = 5$ bo'lak $= 30$, 1 bo'lak $= 6$, o'g'il $2 \cdot 6 = 12$ yosh (ota 42).`
    },
    {
      q: String.raw`$A$ sonning $\frac{2}{3}$ qismi $B$ sonning $\frac{4}{5}$ qismiga teng va $A + B = 66$. $A$ ni toping.`,
      o: [String.raw`30`, String.raw`44`, String.raw`36`, String.raw`40`],
      c: 2,
      e: String.raw`$A : B = \frac{4}{5} : \frac{2}{3} = 12 : 10 = 6 : 5$. Jami 11 bo'lak, 1 bo'lak $= 6$, $A = 36$.`
    },
    {
      q: String.raw`Pishiriq uchun un va shakar $5 : 2$ nisbatda olindi. Un shakardan 3 kg ko'p. Jami necha kg un va shakar olingan?`,
      o: [String.raw`5 kg`, String.raw`10 kg`, String.raw`15 kg`, String.raw`7 kg`],
      c: 3,
      e: String.raw`Farq 3 bo'lak $= 3$ kg, 1 bo'lak $= 1$ kg; jami $5 + 2 = 7$ bo'lak $= 7$ kg.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Nisbat va kasr\", \"Matnli masalalar\" mavzulari (55–66-betlar).",
    "Evklid. \"Negizlar\" (Elementlar), V va VII kitoblar — nisbatlar nazariyasi.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education.",
    "Singapur matematikasi darsliklari seriyasi \"Primary Mathematics\" (Marshall Cavendish) — bo'laklar modeli."
  ]
};
