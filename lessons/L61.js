// 61-dars: Uchburchaklar tengligining 2- va 3-alomatlari
export default {
  n: 61,
  title: "Uchburchaklar tengligining 2- va 3-alomatlari",
  book: "G7, 85–87",
  goals: [
    "Bu darsdan keyin siz uchburchaklar tengligining ikkinchi (BTB) alomatini — bir tomon va unga yopishgan ikki burchak bo'yicha — aytib bera olasiz va uning isbotini tushunasiz.",
    "Bu darsdan keyin siz uchburchaklar tengligining uchinchi (TTT) alomatini — uchta tomon bo'yicha — aytib bera olasiz va nima uchun uchburchak \"qattiq\" shakl ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz berilgan ikki uchburchak uchun qaysi alomat (TBT, BTB yoki TTT) ishlashini aniqlay olasiz va alomat bo'lmaydigan to'plamlarni (uchta burchak; ikki tomon va yopishmagan burchak) farqlay olasiz.",
    "Bu darsdan keyin siz kesmaning o'rta perpendikulyari nima ekanini va uning ixtiyoriy nuqtasi kesma uchlaridan teng uzoqlikda yotishini bilasiz.",
    "Bu darsdan keyin siz teng uchburchaklardan foydalanib noma'lum tomon, burchak va perimetrni topa olasiz, hayotiy masalalarni (daryo kengligi, fermalar, varrak) yecha olasiz."
  ],
  theory: String.raw`
<h3>Eslaylik: teng uchburchaklar va birinchi alomat</h3>
<p>Ikki uchburchakni bir-birining ustiga <b>aynan ustma-ust tushadigan</b> qilib qo'yish mumkin bo'lsa, ular <b>teng</b> deyiladi. Bunda bir uchburchakning uchlari, tomonlari va burchaklari ikkinchisining uchlari, tomonlari va burchaklari bilan mos ravishda ustma-ust tushadi. Har bir uchburchakda oltita asosiy element bor: uchta tomon va uchta burchak.</p>
<div class="box def"><b>Ta'rif.</b> $\triangle ABC = \triangle A_1B_1C_1$ yozuvi quyidagini anglatadi: $A$ uch $A_1$ ga, $B$ uch $B_1$ ga, $C$ uch $C_1$ ga mos keladi va
$$AB = A_1B_1,\quad BC = B_1C_1,\quad CA = C_1A_1,\quad \angle A = \angle A_1,\quad \angle B = \angle B_1,\quad \angle C = \angle C_1.$$</div>
<p>Teng uchburchaklarda bir-biriga mos kelgan tomonlar va burchaklar <b>mos elementlar</b> deyiladi. Chizmada teng tomonlar bir xil sondagi chiziqchalar bilan, teng burchaklar esa bir xil sondagi yoychalar bilan belgilanadi.</p>
<p>Oltita elementning hammasini o'lchab, solishtirib o'tirish shart emas ekan. Oldingi darsda <b>birinchi alomatni</b> o'rgandik:</p>
<div class="box rule"><b>Qoida (TBT — 1-alomat).</b> Agar bir uchburchakning ikki tomoni va ular orasidagi burchagi ikkinchi uchburchakning ikki tomoni va ular orasidagi burchagiga mos ravishda teng bo'lsa, bu uchburchaklar teng.</div>
<p>"Alomat" so'zi "belgi" degan ma'noni beradi: alomat — bu shaklning biror xossasini aniqlashga yordam beradigan shartlar haqidagi teorema. Bugun yana ikkita alomatni o'rganamiz. Ularning nomlari ham harflar bilan qisqartiriladi: <b>T</b> — tomon, <b>B</b> — burchak. Harflar tartibi elementlarning joylashuvini ko'rsatadi: TBT da burchak ikki tomon <i>orasida</i>, BTB da esa tomon ikki burchak <i>orasida</i> turadi.</p>
<div class="box tip"><b>Eslab qoling.</b> Teng uchburchaklarni yozishda uchlar tartibi muhim! Agar $\triangle ABC = \triangle KLM$ bo'lsa, $A \leftrightarrow K$, $B \leftrightarrow L$, $C \leftrightarrow M$. Demak, $AB = KL$, $BC = LM$, $AC = KM$, $\angle B = \angle L$ va hokazo.</div>

<h3>Ikkinchi alomat (BTB): bir tomon va unga yopishgan ikki burchak</h3>
<p>Avval bitta atamani aniqlab olaylik. Uchburchakning $AB$ tomoni ikkita uchga ega: $A$ va $B$. Shu uchlardagi burchaklar — $\angle A$ va $\angle B$ — <b>$AB$ tomonga yopishgan burchaklar</b> deyiladi. Uchinchi burchak $\angle C$ esa $AB$ tomon <b>qarshisida</b> yotadi.</p>
<div class="box def"><b>Ta'rif.</b> Uchburchak tomonining uchlaridagi ikki burchak shu tomonga <b>yopishgan burchaklar</b> deyiladi. Masalan, $\triangle ABC$ da $AC$ tomonga $\angle A$ va $\angle C$ yopishgan, $\angle B$ esa $AC$ qarshisida yotadi.</div>
<div class="box rule"><b>Teorema (BTB — 2-alomat).</b> Agar bir uchburchakning bir tomoni va unga yopishgan ikki burchagi ikkinchi uchburchakning bir tomoni va unga yopishgan ikki burchagiga mos ravishda teng bo'lsa, bu uchburchaklar teng bo'ladi.
$$AB = A_1B_1,\ \ \angle A = \angle A_1,\ \ \angle B = \angle B_1 \ \Longrightarrow\ \triangle ABC = \triangle A_1B_1C_1.$$</div>
<figure class="fig"><svg viewBox="0 0 520 210" role="img" aria-label="Bir tomoni va unga yopishgan ikki burchagi mos ravishda teng bo'lgan ikki uchburchak"><path d="M30,175 L220,175 L116.4,51.6 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="30" y1="175" x2="220" y2="175" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/><path d="M56,175 A26,26 0 0 0 44.9,153.7" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M194,175 A26,26 0 0 1 203.3,155.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M188,175 A32,32 0 0 1 199.4,150.5" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="11.7" y="183.2" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="238.4" y="182.8" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="115.2" y="33.6" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><path d="M300,175 L490,175 L386.4,51.6 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="300" y1="175" x2="490" y2="175" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/><path d="M326,175 A26,26 0 0 0 314.9,153.7" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M464,175 A26,26 0 0 1 473.3,155.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M458,175 A32,32 0 0 1 469.4,150.5" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="281.7" y="183.2" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A₁</text><text x="508.4" y="182.8" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B₁</text><text x="385.2" y="33.6" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C₁</text></svg><figcaption>BTB: qizil tomonlar teng ($AB = A_1B_1$), bitta yoycha — $\angle A = \angle A_1$, ikkita yoycha — $\angle B = \angle B_1$.</figcaption></figure>
<p><b>Isbot.</b> $ABC$ uchburchakni $A_1B_1C_1$ uchburchak ustiga shunday qo'yamizki, $A$ uch $A_1$ bilan, $AB$ tomon $A_1B_1$ tomon bilan ustma-ust tushsin ($AB = A_1B_1$ bo'lgani uchun $B$ ham $B_1$ ga tushadi), $C$ va $C_1$ esa $A_1B_1$ to'g'ri chiziqning bir tomonida yotsin.</p>
<ol>
<li>$\angle A = \angle A_1$ bo'lgani uchun $AC$ nur $A_1C_1$ nur ustiga tushadi.</li>
<li>$\angle B = \angle B_1$ bo'lgani uchun $BC$ nur $B_1C_1$ nur ustiga tushadi.</li>
<li>$C$ nuqta $AC$ va $BC$ nurlarning umumiy nuqtasi. Endi u $A_1C_1$ va $B_1C_1$ nurlarning ikkalasida ham yotadi. Ikki nur faqat bitta umumiy nuqtaga ega — bu $C_1$. Demak, $C$ nuqta $C_1$ bilan ustma-ust tushadi.</li>
<li>Natijada $AC$ tomon $A_1C_1$ bilan, $BC$ tomon $B_1C_1$ bilan ustma-ust tushadi. Uchburchaklar aynan ustma-ust tushdi — demak, ular teng.</li>
</ol>
<p>Isbotning "yuragi" — 3-qadam: ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi. Shuning uchun tomon va unga yopishgan ikki burchak berilsa, uchinchi uch "qochib keta olmaydi" — uning o'rni bir qiymatli aniqlanadi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> BTB alomatida tomon aynan <b>ikki burchak orasida</b> (ikkala burchakka yopishgan) bo'lishi kerak. Masalan, $\triangle ABC$ da $AB$ tomon, $\angle A$ va $\angle C$ berilsa — bu BTB emas, chunki $\angle C$ tomon $AB$ ga yopishmagan, u $AB$ qarshisida yotadi.</div>

<h3>BTB alomatini qo'llash: vertikal burchaklar, bissektrisa, teng yonli uchburchak</h3>
<p>Masalalarda ko'pincha uchta tenglikdan bittasi to'g'ridan-to'g'ri berilmaydi — uni o'zimiz topishimiz kerak. Eng ko'p yordam beradiganlari: <b>vertikal burchaklar teng</b>, <b>umumiy tomon</b> ikkala uchburchakka tegishli, <b>bissektrisa</b> burchakni teng ikkiga bo'ladi.</p>
<div class="box ex"><b>1-misol.</b> Chizmada $B$, $O$, $C$ nuqtalar bir to'g'ri chiziqda, $A$, $O$, $D$ nuqtalar ham bir to'g'ri chiziqda yotadi; $BO = OC$ va $\angle ABO = \angle DCO$. $\triangle AOB = \triangle DOC$ ekanini isbotlang. Agar $AB = 7$ sm bo'lsa, $DC$ ni toping.
<figure class="fig"><svg viewBox="0 0 400 220" role="img" aria-label="AB va CD kesmalar emas: AOB va DOC uchburchaklar O nuqtada vertikal burchaklar hosil qiladi"><path d="M120,25 L200,110 L40,150 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M280,195 L200,110 L360,70 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="122.2" y1="138.7" x2="117.8" y2="121.3" stroke="var(--red)" stroke-width="2.5"/><line x1="282.2" y1="98.7" x2="277.8" y2="81.3" stroke="var(--red)" stroke-width="2.5"/><path d="M54,128.1 A26,26 0 0 1 65.2,143.7" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M346,91.9 A26,26 0 0 1 334.8,76.3" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M186.3,95.4 A20,20 0 0 0 180.6,114.9" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M182.2,91.1 A26,26 0 0 0 174.8,116.3" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M213.7,124.6 A20,20 0 0 0 219.4,105.1" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M217.8,128.9 A26,26 0 0 0 225.2,103.7" fill="none" stroke="var(--red)" stroke-width="2"/><text x="120" y="7" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="25.2" y="160.2" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="280" y="213" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">D</text><text x="374.8" y="59.8" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="200" y="84" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">O</text></svg><figcaption>$BO = OC$ (chiziqchalar), $\angle B = \angle C$ (bitta yoycha), $O$ dagi vertikal burchaklar (ikkita yoycha).</figcaption></figure>
<ol class="steps">
<li>$\angle AOB$ va $\angle DOC$ — vertikal burchaklar, shuning uchun $\angle AOB = \angle DOC$.</li>
<li>$AOB$ uchburchakda $BO$ tomonga $\angle ABO$ va $\angle AOB$ yopishgan; $DOC$ uchburchakda $CO$ tomonga $\angle DCO$ va $\angle DOC$ yopishgan.</li>
<li>Tengliklar: $BO = CO$ (shart), $\angle ABO = \angle DCO$ (shart), $\angle AOB = \angle DOC$ (vertikal).</li>
<li>BTB alomatiga ko'ra $\triangle AOB = \triangle DOC$. Mos tomonlar: $AB \leftrightarrow DC$, shuning uchun $DC = AB = 7$ sm.</li>
</ol>
<p><b>Javob:</b> $DC = 7$ sm.</p></div>
<div class="box ex"><b>2-misol.</b> $\angle BAC$ ning bissektrisasida $D$ nuqta olingan, $B$ va $C$ nuqtalar burchakning turli tomonlarida yotadi va $\angle ADB = \angle ADC$. Agar $AB = 12$ sm, $BD = 5$ sm bo'lsa, $AC$ va $CD$ ni toping.
<ol class="steps">
<li>$ABD$ va $ACD$ uchburchaklarni qaraymiz. $AD$ — umumiy tomon.</li>
<li>$\angle BAD = \angle CAD$, chunki $AD$ — bissektrisa. $\angle ADB = \angle ADC$ — shartga ko'ra.</li>
<li>Ikkala burchak ham $AD$ tomonga yopishgan. BTB alomatiga ko'ra $\triangle ABD = \triangle ACD$.</li>
<li>Mos tomonlar: $AC = AB = 12$ sm, $CD = BD = 5$ sm.</li>
</ol>
<p><b>Javob:</b> $AC = 12$ sm, $CD = 5$ sm.</p></div>
<p>BTB alomati yordamida oldingi darsdagi teoremaga <b>teskari</b> tasdiqni ham isbotlash mumkin. Oldin biz "teng yonli uchburchakning asosidagi burchaklari teng" ekanini bilib oldik. Endi teskarisi:</p>
<div class="box rule"><b>Teorema.</b> Agar uchburchakning ikki burchagi teng bo'lsa, u teng yonli bo'ladi: $\angle A = \angle C \Longrightarrow AB = CB$.</div>
<figure class="fig"><svg viewBox="0 0 340 225" role="img" aria-label="Asosidagi ikki burchagi teng uchburchak teng yonli bo'ladi"><path d="M40,190 L170,80.9 L300,190 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M66,190 A26,26 0 0 0 59.9,173.3" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M274,190 A26,26 0 0 1 280.1,173.3" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><line x1="110.8" y1="142.4" x2="99.2" y2="128.6" stroke="var(--red)" stroke-width="2.5"/><line x1="240.8" y1="128.6" x2="229.2" y2="142.4" stroke="var(--red)" stroke-width="2.5"/><text x="20.7" y="195.4" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="319.3" y="195.4" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="170" y="62.9" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text></svg><figcaption>$\angle A = \angle C$ bo'lsa, $AB = CB$ — uchburchak teng yonli.</figcaption></figure>
<p><b>Isbot.</b> Bir xil $ABC$ uchburchakni ikki marta yozamiz: $\triangle ABC$ va $\triangle CBA$ (uchlar tartibi boshqacha!). Ularda: $AC = CA$ (bir xil kesma), $\angle A = \angle C$ va $\angle C = \angle A$ (shart). Har ikkala burchak $AC$ tomonga yopishgan. BTB ga ko'ra $\triangle ABC = \triangle CBA$, demak mos tomonlar $AB$ va $CB$ teng. Isbot tugadi.</p>
<div class="box ex"><b>3-misol.</b> $ABC$ uchburchakda $\angle A = \angle C$, $AB = 13$ sm, $AC = 10$ sm. Perimetrni toping.
<ol class="steps">
<li>$\angle A = \angle C$, demak uchburchak teng yonli: $CB = AB = 13$ sm ($AC$ — asos).</li>
<li>$P = AB + BC + AC = 13 + 13 + 10 = 36$ sm.</li>
</ol>
<p><b>Javob:</b> 36 sm.</p></div>

<h3>Uchinchi alomat (TTT): uchta tomon yetarli</h3>
<p>Endi burchaklarni umuman o'lchamasdan ham uchburchaklar tengligini aniqlash mumkinligini ko'ramiz.</p>
<div class="box rule"><b>Teorema (TTT — 3-alomat).</b> Agar bir uchburchakning uchta tomoni ikkinchi uchburchakning uchta tomoniga mos ravishda teng bo'lsa, bu uchburchaklar teng bo'ladi.
$$AB = A_1B_1,\ \ BC = B_1C_1,\ \ CA = C_1A_1 \ \Longrightarrow\ \triangle ABC = \triangle A_1B_1C_1.$$</div>
<figure class="fig"><svg viewBox="0 0 520 200" role="img" aria-label="Uchta tomoni mos ravishda teng bo'lgan ikki uchburchak"><path d="M30,170 L230,170 L160,40 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130" y1="179" x2="130" y2="161" stroke="var(--red)" stroke-width="2.5"/><line x1="204.3" y1="103.4" x2="188.5" y2="111.9" stroke="var(--red)" stroke-width="2.5"/><line x1="201.5" y1="98.1" x2="185.7" y2="106.6" stroke="var(--red)" stroke-width="2.5"/><line x1="92.9" y1="94.4" x2="105.6" y2="107.1" stroke="var(--red)" stroke-width="2.5"/><line x1="88.6" y1="98.6" x2="101.4" y2="111.4" stroke="var(--red)" stroke-width="2.5"/><line x1="84.4" y1="102.9" x2="97.1" y2="115.6" stroke="var(--red)" stroke-width="2.5"/><text x="11.4" y="177.3" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="248" y="178.7" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="164" y="22.5" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><path d="M490,170 L290,170 L360,40 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="390" y1="161" x2="390" y2="179" stroke="var(--red)" stroke-width="2.5"/><line x1="331.5" y1="111.9" x2="315.7" y2="103.4" stroke="var(--red)" stroke-width="2.5"/><line x1="334.3" y1="106.6" x2="318.5" y2="98.1" stroke="var(--red)" stroke-width="2.5"/><line x1="414.4" y1="107.1" x2="427.1" y2="94.4" stroke="var(--red)" stroke-width="2.5"/><line x1="418.6" y1="111.4" x2="431.4" y2="98.6" stroke="var(--red)" stroke-width="2.5"/><line x1="422.9" y1="115.6" x2="435.6" y2="102.9" stroke="var(--red)" stroke-width="2.5"/><text x="508.6" y="177.3" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A₁</text><text x="272" y="178.7" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B₁</text><text x="356" y="22.5" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C₁</text></svg><figcaption>TTT: bir xil sondagi chiziqchalar bilan belgilangan tomonlar teng. Ikkinchi uchburchak "ko'zgudagi aksi" kabi joylashgan, lekin baribir teng.</figcaption></figure>
<p><b>Isbot.</b> $AB$ — $ABC$ uchburchakning eng katta tomoni bo'lsin. $ABC$ uchburchakni $A_1B_1C_1$ ga shunday qo'yamizki, $AB$ tomon $A_1B_1$ bilan ustma-ust tushsin, $C$ va $C_1$ esa $A_1B_1$ to'g'ri chiziqning <b>turli tomonlarida</b> yotsin. $C$ va $C_1$ ni kesma bilan tutashtiramiz.</p>
<figure class="fig"><svg viewBox="-40 0 420 240" role="img" aria-label="TTT alomatining isboti: ikki uchburchak AB tomon bo'yicha turli tomonga qo'yilgan"><path d="M40,120 L300,120 L195,28 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M40,120 L300,120 L195,212 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="195" y1="28" x2="195" y2="212" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 5"/><line x1="122.1" y1="81.7" x2="112.9" y2="66.3" stroke="var(--red)" stroke-width="2.5"/><line x1="112.9" y1="173.7" x2="122.1" y2="158.3" stroke="var(--red)" stroke-width="2.5"/><line x1="255.7" y1="69.2" x2="243.8" y2="82.7" stroke="var(--red)" stroke-width="2.5"/><line x1="251.2" y1="65.3" x2="239.3" y2="78.8" stroke="var(--red)" stroke-width="2.5"/><line x1="243.8" y1="157.3" x2="255.7" y2="170.8" stroke="var(--red)" stroke-width="2.5"/><line x1="239.3" y1="161.2" x2="251.2" y2="174.7" stroke="var(--red)" stroke-width="2.5"/><text x="181" y="60" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">1</text><text x="209" y="60" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">2</text><text x="181" y="182" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">3</text><text x="209" y="182" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">4</text><text x="14" y="120" text-anchor="end" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A, A₁</text><text x="326" y="120" text-anchor="start" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B, B₁</text><text x="195" y="12" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="195" y="230" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C₁</text></svg><figcaption>$A_1C_1C$ va $B_1C_1C$ — teng yonli uchburchaklar, shuning uchun $\angle 1 = \angle 3$, $\angle 2 = \angle 4$.</figcaption></figure>
<ol>
<li>$AC = A_1C_1$, shuning uchun $A_1CC_1$ uchburchak teng yonli. Teng yonli uchburchakning asosidagi burchaklari teng: $\angle 1 = \angle 3$.</li>
<li>$BC = B_1C_1$, shuning uchun $B_1CC_1$ uchburchak ham teng yonli: $\angle 2 = \angle 4$.</li>
<li>Qo'shamiz: $\angle ACB = \angle 1 + \angle 2 = \angle 3 + \angle 4 = \angle A_1C_1B_1$.</li>
<li>Endi $\triangle ABC$ va $\triangle A_1B_1C_1$ da $AC = A_1C_1$, $BC = B_1C_1$ va ular orasidagi burchaklar teng. TBT alomatiga ko'ra $\triangle ABC = \triangle A_1B_1C_1$.</li>
</ol>
<p>Ko'rib turibsizki, uchinchi alomat birinchi alomat va teng yonli uchburchak xossasiga tayanadi. Geometriyada har bir yangi teorema oldingilariga suyanib quriladi — xuddi g'isht ustiga g'isht qo'yilgandek.</p>
<div class="box tip"><b>Xulosa.</b> Agar ikki uchburchakning uchala tomoni mos ravishda teng bo'lsa, ularning mos burchaklari ham teng bo'ladi. Ya'ni uchburchakning uchta tomoni uning burchaklarini to'liq aniqlab beradi.</div>
<div class="box fact"><b>Hayotda.</b> TTT alomati uchburchakning <b>qattiqligini</b> (bikrligini) tushuntiradi. Uchta tayoqchani uchlaridan bolt bilan biriktirsangiz, hosil bo'lgan uchburchak shaklini o'zgartira olmaysiz: tomonlar uzunligi o'zgarmasa, burchaklar ham o'zgarmaydi. To'rtta tayoqchadan yasalgan to'rtburchak esa osongina qiyshayadi. Shuning uchun ko'priklar, minoralar, tom fermalari, ko'tarma kranlar, velosiped ramalari uchburchaklardan yig'iladi. Darvozaga qo'yilgan qiyshiq taxta ham to'rtburchakni ikkita uchburchakka ajratib, uni mustahkam qiladi.</div>

<h3>TTT alomatini qo'llash</h3>
<div class="box ex"><b>4-misol.</b> $ABCD$ to'rtburchakda $AB = AD$ va $CB = CD$ ("varrak" shakli). $AC$ diagonal o'tkazilgan. $\angle BAC = 28^\circ$ bo'lsa, $\angle BAD$ ni toping. $\angle ABC$ va $\angle ADC$ haqida nima deyish mumkin?
<figure class="fig"><svg viewBox="0 0 420 260" role="img" aria-label="ABCD to'rtburchak: AB = AD, CB = CD, AC — diagonal"><path d="M40,130 L140,40 L380,130 L140,220 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="40" y1="130" x2="380" y2="130" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="7 5"/><line x1="96" y1="91.7" x2="84" y2="78.3" stroke="var(--red)" stroke-width="2.5"/><line x1="84" y1="181.7" x2="96" y2="168.3" stroke="var(--red)" stroke-width="2.5"/><line x1="254" y1="92.4" x2="260.4" y2="75.5" stroke="var(--red)" stroke-width="2.5"/><line x1="259.6" y1="94.5" x2="266" y2="77.6" stroke="var(--red)" stroke-width="2.5"/><line x1="260.4" y1="184.5" x2="254" y2="167.6" stroke="var(--red)" stroke-width="2.5"/><line x1="266" y1="182.4" x2="259.6" y2="165.5" stroke="var(--red)" stroke-width="2.5"/><text x="22" y="130" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="398" y="130" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="140" y="22" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="140" y="240" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">D</text></svg><figcaption>$AB = AD$ (bitta chiziqcha), $CB = CD$ (ikkita chiziqcha), $AC$ — umumiy tomon.</figcaption></figure>
<ol class="steps">
<li>$ABC$ va $ADC$ uchburchaklarda: $AB = AD$, $CB = CD$ (shart), $AC$ — umumiy tomon.</li>
<li>TTT alomatiga ko'ra $\triangle ABC = \triangle ADC$.</li>
<li>Mos burchaklar teng: $\angle DAC = \angle BAC = 28^\circ$, demak $\angle BAD = 28^\circ + 28^\circ = 56^\circ$.</li>
<li>Xuddi shunday, $\angle ABC = \angle ADC$ (ular ham mos burchaklar).</li>
</ol>
<p><b>Javob:</b> $\angle BAD = 56^\circ$; $\angle ABC = \angle ADC$.</p></div>
<div class="box ex"><b>5-misol.</b> $A$, $E$, $F$, $C$ nuqtalar bir to'g'ri chiziqda shu tartibda yotadi; $B$ va $D$ nuqtalar shu to'g'ri chiziqning turli tomonlarida. $AE = FC$, $BE = DF$, $BC = AD$ va $\angle AFD = 70^\circ$. $\angle AEB$ ni toping.
<ol class="steps">
<li>$AF = AE + EF$ va $CE = CF + FE$. $AE = FC$ bo'lgani uchun $AF = CE$.</li>
<li>$AFD$ va $CEB$ uchburchaklarda: $AF = CE$, $FD = EB$, $AD = CB$. TTT alomatiga ko'ra $\triangle AFD = \triangle CEB$.</li>
<li>Mos burchaklar: $\angle CEB = \angle AFD = 70^\circ$.</li>
<li>$\angle AEB$ va $\angle CEB$ — qo'shni burchaklar (ularning $EA$ va $EC$ tomonlari bitta to'g'ri chiziqni tashkil qiladi), yig'indisi $180^\circ$: $\angle AEB = 180^\circ - 70^\circ = 110^\circ$.</li>
</ol>
<p><b>Javob:</b> $110^\circ$.</p></div>
<div class="box ex"><b>6-misol.</b> $\triangle ABC$ va $\triangle KLM$ da $AB = KL = 5$ sm, $BC = LM = 8$ sm, $AC = KM = 7$ sm. $\angle B = 60^\circ$ bo'lsa, $\angle L$ ni toping.
<ol class="steps">
<li>Uchta tomon mos ravishda teng — TTT bo'yicha $\triangle ABC = \triangle KLM$.</li>
<li>$\angle B$ — $AB$ va $BC$ tomonlar orasidagi burchak; unga mos burchak — $KL$ va $LM$ orasidagi $\angle L$.</li>
</ol>
<p><b>Javob:</b> $\angle L = 60^\circ$.</p></div>

<h3>Uchala alomat bir jadvalda va "alomat bo'lmaydigan" to'plamlar</h3>
<table class="tbl">
<tr><th>Alomat</th><th>Nima teng bo'lishi kerak</th><th>Muhim shart</th></tr>
<tr><td>1-alomat (TBT)</td><td>ikki tomon va bitta burchak</td><td>burchak shu ikki tomon <b>orasida</b></td></tr>
<tr><td>2-alomat (BTB)</td><td>bir tomon va ikki burchak</td><td>ikkala burchak shu tomonga <b>yopishgan</b></td></tr>
<tr><td>3-alomat (TTT)</td><td>uchta tomon</td><td>tomonlar mos ravishda teng</td></tr>
</table>
<p>E'tibor bering: har bir alomatda <b>uchta</b> element taqqoslanadi va ularning kamida bittasi — tomon. Lekin har qanday uchta element ham yetarli emas!</p>
<figure class="fig"><svg viewBox="0 0 620 230" role="img" aria-label="Uchta burchagi teng, lekin o'lchami har xil uchburchaklar va ikki tomoni hamda yopishmagan burchagi teng, lekin teng bo'lmagan uchburchaklar"><path d="M20,200 L110,200 L56.7,136.5 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M140,200 L320,200 L213.4,72.9 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M36,200 A16,16 0 0 0 28,186.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M94,200 A16,16 0 0 1 99.7,187.7" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M88,200 A22,22 0 0 1 95.9,183.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M156,200 A16,16 0 0 0 148,186.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M304,200 A16,16 0 0 1 309.7,187.7" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M298,200 A22,22 0 0 1 305.9,183.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="170" y="22" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="17" font-weight="700">BBB — alomat emas</text><line x1="360" y1="200" x2="605.7" y2="27.9" stroke="var(--line)" stroke-width="2"/><path d="M360,200 L560,200 L566.9,55.2 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M360,200 L560,200 L421.6,156.9 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M415,200 A145,145 0 0 1 643.2,81.2" fill="none" stroke="var(--blue2)" stroke-width="1.5" stroke-dasharray="5 5"/><line x1="496.3" y1="170.7" x2="491" y2="187.9" stroke="var(--red)" stroke-width="2.5"/><line x1="490.6" y1="169" x2="485.2" y2="186.2" stroke="var(--red)" stroke-width="2.5"/><line x1="572.3" y1="131" x2="554.3" y2="130.2" stroke="var(--red)" stroke-width="2.5"/><line x1="572.6" y1="125" x2="554.6" y2="124.2" stroke="var(--red)" stroke-width="2.5"/><line x1="460" y1="209" x2="460" y2="191" stroke="var(--red)" stroke-width="2.5"/><path d="M390,200 A30,30 0 0 0 384.6,182.8" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="346" y="206" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="574" y="206" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="409.6" y="142.9" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="566.9" y="39.2" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C₁</text><text x="470" y="22" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="17" font-weight="700">TTB — alomat emas</text></svg><figcaption>Chapda: burchaklari mos ravishda teng, lekin biri ikkinchisidan ikki marta katta. O'ngda: $AB$, $BC = BC_1$ va $\angle A$ umumiy, lekin $ABC$ va $ABC_1$ uchburchaklar teng emas.</figcaption></figure>
<ul>
<li><b>Uchta burchak (BBB) — alomat emas.</b> Burchaklari bir xil, lekin o'lchami har xil uchburchaklar bor: biri ikkinchisining "kattalashtirilgan nusxasi". Masalan, fotosuratni kattalashtirsangiz, undagi uchburchak burchaklari o'zgarmaydi, tomonlari esa uzayadi.</li>
<li><b>Ikki tomon va ular orasida yotmagan burchak (TTB) — alomat emas.</b> Rasmda $A$ uchdagi burchak va $AB$ tomon umumiy, $BC = BC_1$, lekin $C$ va $C_1$ har xil joyda: $B$ markazli aylana $A$ dan chiqqan nurni ikki nuqtada kesib o'tgan.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Uchta element teng, demak uchburchaklar teng" deb shoshilmang. Avval tekshiring: bu elementlar TBT, BTB yoki TTT dagi kabi joylashganmi? Ikkinchi xato — uchlar tartibini aralashtirish: $\triangle ABC = \triangle DEF$ dan $AB = EF$ deb yozib bo'lmaydi, to'g'risi $AB = DE$.</div>

<h3>Kesmaning o'rta perpendikulyari</h3>
<p>Uchburchaklar tengligi alomatlari yangi teoremalarni isbotlash uchun asosiy quroldir. Ana shunday teoremalardan birini ko'ramiz.</p>
<div class="box def"><b>Ta'rif.</b> Kesmaning o'rtasidan o'tuvchi va unga perpendikulyar bo'lgan to'g'ri chiziq kesmaning <b>o'rta perpendikulyari</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 360 240" role="img" aria-label="AB kesmaning o'rta perpendikulyari a va undagi C nuqta"><line x1="180" y1="20" x2="180" y2="232" stroke="var(--blue2)" stroke-width="2.5"/><line x1="40" y1="200" x2="320" y2="200" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="40" y1="200" x2="180" y2="60" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="7 5"/><line x1="320" y1="200" x2="180" y2="60" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="7 5"/><path d="M194,200 L194,186 L180,186" fill="none" stroke="var(--blue2)" stroke-width="2"/><line x1="110" y1="209" x2="110" y2="191" stroke="var(--red)" stroke-width="2.5"/><line x1="250" y1="209" x2="250" y2="191" stroke="var(--red)" stroke-width="2.5"/><line x1="114.2" y1="138.5" x2="101.5" y2="125.8" stroke="var(--red)" stroke-width="2.5"/><line x1="118.5" y1="134.2" x2="105.8" y2="121.5" stroke="var(--red)" stroke-width="2.5"/><line x1="241.5" y1="134.2" x2="254.2" y2="121.5" stroke="var(--red)" stroke-width="2.5"/><line x1="245.8" y1="138.5" x2="258.5" y2="125.8" stroke="var(--red)" stroke-width="2.5"/><text x="22" y="206" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="338" y="206" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="196" y="216" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">O</text><text x="200" y="52" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="194" y="24" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">a</text><circle cx="40" cy="200" r="4" fill="currentColor"/><circle cx="320" cy="200" r="4" fill="currentColor"/><circle cx="180" cy="200" r="4" fill="currentColor"/><circle cx="180" cy="60" r="4" fill="currentColor"/></svg><figcaption>$O$ — $AB$ ning o'rtasi, $a \perp AB$. $a$ dagi har qanday $C$ nuqta uchun $AC = BC$.</figcaption></figure>
<div class="box rule"><b>Teorema.</b> Kesma o'rta perpendikulyarining ixtiyoriy nuqtasi kesma uchlaridan teng uzoqlikda yotadi.</div>
<p><b>Isbot.</b> $C$ — $AB$ kesma o'rta perpendikulyarining ixtiyoriy nuqtasi, $O$ — $AB$ ning o'rtasi bo'lsin. $ACO$ va $BCO$ uchburchaklarda: 1) $OC$ — umumiy tomon; 2) $AO = BO$, chunki $O$ — o'rta nuqta; 3) $\angle AOC = \angle BOC = 90^\circ$. TBT alomatiga ko'ra $\triangle AOC = \triangle BOC$, xususan $AC = BC$. (Agar $C$ nuqta $O$ bilan ustma-ust tushsa, $AC = BC$ ekani ravshan.)</p>
<div class="box ex"><b>7-misol.</b> $ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ tomonni $E$ nuqtada kesadi. $BE = 6$ sm, $AC = 8{,}4$ sm. $AE$ va $CE$ ni toping.
<ol class="steps">
<li>$E$ nuqta $BC$ ning o'rta perpendikulyarida yotadi, demak $CE = BE = 6$ sm.</li>
<li>$E$ nuqta $AC$ kesmada yotadi: $AE + EC = AC$, bundan $AE = 8{,}4 - 6 = 2{,}4$ sm.</li>
</ol>
<p><b>Javob:</b> $AE = 2{,}4$ sm, $CE = 6$ sm.</p></div>
<div class="box ex"><b>8-misol.</b> Teng yonli $ABC$ uchburchakda $AB = BC = 16$ sm. $AB$ tomonga o'tkazilgan o'rta perpendikulyar $BC$ tomonni $D$ nuqtada kesadi. $ADC$ uchburchakning perimetri 24 sm. $AC$ asosni toping.
<ol class="steps">
<li>$D$ nuqta $AB$ ning o'rta perpendikulyarida, demak $AD = BD$.</li>
<li>$P_{ADC} = AD + DC + AC = BD + DC + AC = BC + AC$.</li>
<li>$16 + AC = 24$, bundan $AC = 8$ sm.</li>
</ol>
<p><b>Javob:</b> 8 sm.</p></div>
<div class="box tip"><b>Eslab qoling.</b> O'rta perpendikulyar bilan bog'liq perimetr masalalarida "teng kesmani almashtirish" usuli ishlaydi: $AD$ o'rniga unga teng $BD$ ni yozsangiz, ikki bo'lak bitta butun tomonga birlashadi.</div>

<h3>Hayotda: daryoni kechmasdan uning kengligini o'lchash</h3>
<p>BTB alomati qadimdan masofalarni o'lchashda ishlatilgan. Daryoning narigi qirg'og'ida daraxt ($B$) bor. Daryoni kechib o'tmasdan $AB$ kenglikni qanday topish mumkin?</p>
<figure class="fig"><svg viewBox="0 0 460 320" role="img" aria-label="Daryo kengligini o'lchash: AB = CD"><rect x="0" y="40" width="460" height="130" fill="var(--soft)"/><line x1="0" y1="40" x2="460" y2="40" stroke="var(--blue2)" stroke-width="2"/><line x1="0" y1="170" x2="460" y2="170" stroke="var(--blue2)" stroke-width="2"/><text x="300" y="100" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="18" font-style="italic">daryo</text><line x1="60" y1="170" x2="60" y2="40" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="7 5"/><line x1="60" y1="40" x2="400" y2="300" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="400" y1="170" x2="400" y2="300" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="60" y1="170" x2="400" y2="170" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M72,170 L72,158 L60,158" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M388,170 L388,182 L400,182" fill="none" stroke="var(--red)" stroke-width="2"/><line x1="145" y1="179" x2="145" y2="161" stroke="var(--red)" stroke-width="2.5"/><line x1="315" y1="179" x2="315" y2="161" stroke="var(--red)" stroke-width="2.5"/><path d="M208,170 A22,22 0 0 1 212.5,156.6" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M202,170 A28,28 0 0 1 207.8,153" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M252,170 A22,22 0 0 1 247.5,183.4" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M258,170 A28,28 0 0 1 252.2,187" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><circle cx="60" cy="30" r="12" fill="var(--grn, #2a9d8f)"/><rect x="57" y="34" width="6" height="10" fill="currentColor"/><text x="42" y="52" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">B</text><text x="42" y="186" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">A</text><text x="230" y="192" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">O</text><text x="418" y="160" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">C</text><text x="418" y="306" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700">D</text></svg><figcaption>$\triangle ABO = \triangle CDO$ (BTB), shuning uchun daryo kengligi $AB$ quruqlikdagi $CD$ ga teng.</figcaption></figure>
<ol>
<li>Daraxtning ro'parasida, qirg'oqda $A$ nuqtani belgilaymiz ($AB$ qirg'oqqa perpendikulyar).</li>
<li>Qirg'oq bo'ylab $A$ dan biror masofa yurib, $O$ ga qoziq qoqamiz, yana xuddi shuncha yurib, $C$ ga yetamiz: $AO = OC$.</li>
<li>$C$ dan qirg'oqqa tik yo'nalishda, daryodan uzoqlashib yuramiz va qoziq $O$ hamda daraxt $B$ bir chiziqda ko'ringan $D$ nuqtada to'xtaymiz.</li>
<li>$ABO$ va $CDO$ uchburchaklarda: $AO = CO$, $\angle A = \angle C = 90^\circ$, $\angle AOB = \angle COD$ (vertikal). BTB bo'yicha uchburchaklar teng, demak $AB = CD$.</li>
</ol>
<p>Endi $CD$ ni quruqlikda oddiy ruletka bilan o'lchash kifoya. Masalan, $CD = 37$ m bo'lsa, daryo kengligi ham 37 m.</p>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Proklning yozishicha, ikkinchi alomatni miloddan avvalgi VI asrda yashagan <b>Fales Miletskiy</b> bilgan va undan qirg'oqdan dengizdagi kemagacha bo'lgan masofani aniqlashda foydalangan. Uchala alomat Evklidning "Negizlar" asarining I kitobida isbotlangan: TBT — 4-tasdiq, TTT — 8-tasdiq, BTB — 26-tasdiq. Bu kitob 2300 yildan beri geometriya darsliklarining asosi bo'lib kelmoqda.</div>

<h3>Isbot masalalarini yechish rejasi</h3>
<p>Uchburchaklar tengligiga oid deyarli har bir masalani quyidagi reja bilan yechish mumkin:</p>
<ol>
<li><b>Uchburchaklarni toping.</b> Kerakli kesma yoki burchak qaysi ikki uchburchakning elementi ekanini aniqlang.</li>
<li><b>Uchta tenglikni yozing</b> va har birining sababini ko'rsating: "shartga ko'ra", "umumiy tomon", "vertikal burchaklar", "bissektrisa", "teng yonli uchburchakning asosidagi burchaklari", "o'rta nuqta".</li>
<li><b>Alomatni tanlang:</b> uch tenglik qanday joylashganiga qarang — TBT, BTB yoki TTT.</li>
<li><b>Xulosa chiqaring:</b> uchburchaklar teng, demak ularning qolgan <b>mos</b> elementlari ham teng. Mosliklarni uchlar tartibidan o'qing.</li>
</ol>
<div class="box tip"><b>Eslab qoling.</b> Ko'pincha masala ikki bosqichli bo'ladi: avval bir juft uchburchak tengligidan yangi teng elementni topamiz, so'ng shu element yordamida ikkinchi juft uchburchak tengligini isbotlaymiz (5-misolga qarang: TTT dan burchak, keyin qo'shni burchak).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Chizmaga "ko'z bilan" qarab "bu burchaklar teng ko'rinyapti" deyish isbot emas. Har bir tenglikning sababi bo'lishi shart. Chizma faqat yordamchi vosita.</div>

<h3>Xulosa</h3>
<ul>
<li><b>1-alomat (TBT):</b> ikki tomon va ular orasidagi burchak teng bo'lsa, uchburchaklar teng.</li>
<li><b>2-alomat (BTB):</b> bir tomon va unga yopishgan ikki burchak teng bo'lsa, uchburchaklar teng.</li>
<li><b>3-alomat (TTT):</b> uchta tomon mos ravishda teng bo'lsa, uchburchaklar teng; uchburchak — qattiq shakl.</li>
<li>Uchta burchak (BBB) yoki ikki tomon va ular orasida yotmagan burchak (TTB) — alomat emas.</li>
<li>Ikki burchagi teng uchburchak teng yonli bo'ladi.</li>
<li>Kesma o'rta perpendikulyarining har bir nuqtasi kesma uchlaridan teng uzoqlikda yotadi.</li>
<li>Teng uchburchaklarning mos elementlari teng — mosliklarni uchlar tartibidan o'qing.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$ABC$ va $MNK$ uchburchaklarda $AB = MN$, $\angle A = \angle M$, $\angle B = \angle N$. $BC = 6$ sm, $AC = 8$ sm. Uchburchaklar qaysi alomat bo'yicha teng? $NK$ va $MK$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AB$ tomonga $\angle A$ va $\angle B$ yopishgan, $MN$ tomonga $\angle M$ va $\angle N$ yopishgan.</li><li>Tomon va unga yopishgan ikki burchak mos ravishda teng — BTB alomati: $\triangle ABC = \triangle MNK$.</li><li>Mosliklar: $B \leftrightarrow N$, $C \leftrightarrow K$, $A \leftrightarrow M$. Shuning uchun $NK = BC = 6$ sm, $MK = AC = 8$ sm.</li></ol>`,
      a: String.raw`BTB (2-alomat); $NK = 6$ sm, $MK = 8$ sm`
    },
    {
      q: String.raw`Uchta uchburchak berilgan: $\triangle PQR$ da $PQ = 7$ sm, $\angle P = 40^\circ$, $\angle Q = 75^\circ$; $\triangle LMN$ da $LM = 7$ sm, $\angle L = 40^\circ$, $\angle M = 75^\circ$; $\triangle DEF$ da $DE = 7$ sm, $\angle D = 40^\circ$, $\angle F = 75^\circ$. Qaysi ikkitasi BTB bo'yicha teng?`,
      steps: String.raw`<ol class="steps"><li>$PQR$ da 7 sm li $PQ$ tomonga $40^\circ$ va $75^\circ$ li burchaklar yopishgan.</li><li>$LMN$ da ham 7 sm li $LM$ tomonga $40^\circ$ va $75^\circ$ yopishgan. BTB: $\triangle PQR = \triangle LMN$.</li><li>$DEF$ da $75^\circ$ li $\angle F$ tomon $DE$ ga yopishmagan, u $DE$ qarshisida yotadi. Shuning uchun BTB ni qo'llab bo'lmaydi.</li></ol>`,
      a: String.raw`$\triangle PQR = \triangle LMN$; $DEF$ uchun BTB qo'llanmaydi`
    },
    {
      q: String.raw`$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi. $BO = CO$ va $\angle ACO = \angle DBO$. $AC = 8$ sm, $AO = 5$ sm bo'lsa, $DB$ va $DO$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$ACO$ va $DBO$ uchburchaklarni qaraymiz: $CO = BO$ (shart).</li><li>$\angle ACO = \angle DBO$ (shart), $\angle AOC = \angle DOB$ (vertikal burchaklar). Ikkala burchak $CO$ va $BO$ tomonlarga yopishgan.</li><li>BTB bo'yicha $\triangle ACO = \triangle DBO$: $A \leftrightarrow D$, $C \leftrightarrow B$, $O \leftrightarrow O$.</li><li>$DB = AC = 8$ sm, $DO = AO = 5$ sm.</li></ol>`,
      a: String.raw`$DB = 8$ sm, $DO = 5$ sm`
    },
    {
      q: String.raw`$ABCD$ to'rtburchakda $AC$ diagonal $\angle BAD$ ni ham, $\angle BCD$ ni ham teng ikkiga bo'ladi. $AB = 7$ sm, $BC = 4$ sm. To'rtburchak perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>$ABC$ va $ADC$ uchburchaklarda $AC$ — umumiy tomon.</li><li>$\angle BAC = \angle DAC$ va $\angle BCA = \angle DCA$ (bissektrisa). Bu burchaklar $AC$ ga yopishgan.</li><li>BTB bo'yicha $\triangle ABC = \triangle ADC$, demak $AD = AB = 7$ sm, $DC = BC = 4$ sm.</li><li>$P = 7 + 4 + 4 + 7 = 22$ sm.</li></ol>`,
      a: String.raw`22 sm`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle A = \angle C$, $AB = 8$ sm, perimetr 26 sm. $AC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Ikki burchagi teng uchburchak teng yonli: $\angle A = \angle C$ bo'lgani uchun $CB = AB = 8$ sm.</li><li>$AC = 26 - 8 - 8 = 10$ sm.</li></ol>`,
      a: String.raw`10 sm`
    },
    {
      q: String.raw`$ABCD$ to'rtburchakda $AB = AD$, $CB = CD$, $\angle BAD = 72^\circ$. $AC$ diagonal $\angle BAD$ ni qanday bo'laklarga ajratadi? $\angle BAC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\triangle ABC$ va $\triangle ADC$: $AB = AD$, $CB = CD$, $AC$ — umumiy. TTT bo'yicha teng.</li><li>Mos burchaklar: $\angle BAC = \angle DAC$, ya'ni $AC$ — $\angle BAD$ ning bissektrisasi.</li><li>$\angle BAC = 72^\circ : 2 = 36^\circ$.</li></ol>`,
      a: String.raw`$\angle BAC = 36^\circ$`
    },
    {
      q: String.raw`$ABC$ va $DEF$ uchburchaklarda $AB = DE = 5$ sm, $BC = EF = 7$ sm, ikkala uchburchakning perimetri 18 sm dan. Uchburchaklar tengmi? $DF$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AC = 18 - 5 - 7 = 6$ sm, $DF = 18 - 5 - 7 = 6$ sm.</li><li>Uchta tomon mos ravishda teng: TTT bo'yicha $\triangle ABC = \triangle DEF$.</li></ol>`,
      a: String.raw`Ha, TTT bo'yicha teng; $DF = 6$ sm`
    },
    {
      q: String.raw`$A$, $E$, $F$, $C$ nuqtalar bir to'g'ri chiziqda shu tartibda yotadi, $B$ va $D$ — shu to'g'ri chiziqning turli tomonlarida. $AE = FC$, $BE = DF$, $BC = AD$, $\angle AFD = 58^\circ$. $\angle AEB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AF = AE + EF = FC + EF = CE$.</li><li>$\triangle AFD$ va $\triangle CEB$: $AF = CE$, $FD = EB$, $AD = CB$ — TTT bo'yicha teng.</li><li>$\angle CEB = \angle AFD = 58^\circ$.</li><li>$\angle AEB$ va $\angle CEB$ qo'shni: $\angle AEB = 180^\circ - 58^\circ = 122^\circ$.</li></ol>`,
      a: String.raw`$122^\circ$`
    },
    {
      q: String.raw`$ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ tomonni $E$ nuqtada kesadi. $BE = 5$ sm, $AC = 9$ sm. $AE$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$E$ — $BC$ ning o'rta perpendikulyarida, demak $CE = BE = 5$ sm.</li><li>$AE = AC - CE = 9 - 5 = 4$ sm.</li></ol>`,
      a: String.raw`4 sm`
    },
    {
      q: String.raw`Teng yonli $ABC$ uchburchakda $AB = BC = 15$ sm. $AB$ tomonning o'rta perpendikulyari $BC$ ni $D$ nuqtada kesadi. $ADC$ uchburchakning perimetri 24 sm. $AC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$D$ — $AB$ ning o'rta perpendikulyarida: $AD = BD$.</li><li>$P_{ADC} = AD + DC + AC = BD + DC + AC = BC + AC = 15 + AC$.</li><li>$15 + AC = 24$, $AC = 9$ sm.</li></ol>`,
      a: String.raw`9 sm`
    },
    {
      q: String.raw`Daryo kengligini o'lchash uchun qirg'oqda daraxt $B$ ning ro'parasida $A$ nuqta belgilandi. Qirg'oq bo'ylab $AO = OC = 40$ m o'lchandi, so'ng $C$ dan qirg'oqqa tik, daryodan uzoqlashib, $O$ va $B$ bir chiziqda ko'ringan $D$ nuqtagacha yurildi. $CD = 56$ m. Daryo kengligi $AB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\triangle ABO$ va $\triangle CDO$: $AO = CO$, $\angle A = \angle C = 90^\circ$, $\angle AOB = \angle COD$ (vertikal).</li><li>Har ikkala burchak $AO$ va $CO$ tomonlarga yopishgan — BTB bo'yicha uchburchaklar teng.</li><li>$AB = CD = 56$ m. ($AO = 40$ m ma'lumoti javobga ta'sir qilmaydi.)</li></ol>`,
      a: String.raw`56 m`
    },
    {
      q: String.raw`$ABC$ va $DEF$ — o'zaro teng bo'lgan teng yonli uchburchaklar. $ABC$ da $AC = BC$ va $AB = 2$ sm. $DE = 4$ sm. Har bir uchburchakning perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>Uchburchaklar teng, shuning uchun ularning tomonlari bir xil uzunliklardan iborat: $\{2;\ x;\ x\}$, bu yerda $x = AC = BC$.</li><li>$DE = 4$ sm — shu uzunliklardan biri. $4 \neq 2$, demak $x = 4$ sm.</li><li>Tomonlar: 2, 4, 4 sm. $P = 2 + 4 + 4 = 10$ sm.</li></ol>`,
      a: String.raw`10 sm`
    }
  ],
  homework: [
    { q: String.raw`$ABC$ va $DEF$ uchburchaklarda $AB = DE$, $\angle A = \angle D$, $\angle B = \angle E$. Ular uchburchaklar tengligining qaysi alomati bo'yicha teng? Alomat raqamini yozing (1, 2 yoki 3).`, a: ["2"], hint: String.raw`Tomon va burchaklar qanday joylashganiga qarang.` },
    { q: String.raw`$KLM$ va $PQR$ uchburchaklarda $KL = PQ$, $LM = QR$, $MK = RP$. Qaysi alomat bo'yicha teng? Alomat raqamini yozing (1, 2 yoki 3).`, a: ["3"] },
    { q: String.raw`$ABC$ va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1$, $AC = A_1C_1$, $\angle A = \angle A_1$. Qaysi alomat bo'yicha teng? Alomat raqamini yozing (1, 2 yoki 3).`, a: ["1"], hint: String.raw`Burchak ikki tomon orasidami?` },
    { q: String.raw`$MNK$ va $PQR$ uchburchaklarda $MN = PQ$, $\angle N = \angle Q$, $\angle M = \angle P$. Qaysi alomat bo'yicha teng? Alomat raqamini yozing (1, 2 yoki 3).`, a: ["2"] },
    { q: String.raw`$ABC$ va $DEF$ uchburchaklarda $AB = DE$, $\angle A = \angle D$, $\angle B = \angle E$. $BC = 10$ sm, $AC = 11$ sm. $EF$ ni toping (sm da, faqat son).`, a: ["10"], hint: String.raw`$EF$ qaysi tomonga mos keladi?` },
    { q: String.raw`$MNK$ va $RST$ uchburchaklarda $MN = RS$, $\angle M = \angle R$, $\angle N = \angle S$. $MK = 13$ sm. $RT$ ni toping (sm da, faqat son).`, a: ["13"] },
    { q: String.raw`$ABC$ va $KLM$ uchburchaklarda $AB = KL = 5$ sm, $BC = LM = 8$ sm, $AC = KM = 7$ sm. $\angle B = 60^\circ$. $\angle L$ ni toping (gradusda, faqat son).`, a: ["60"] },
    { q: String.raw`$ABC$ uchburchakda $AB = 3$ sm, $AC = 5$ sm, $BC = 7$ sm va $\angle A = 120^\circ$. $DEF$ uchburchakda $DE = 3$ sm, $DF = 5$ sm, $EF = 7$ sm. $\angle D$ ni toping (gradusda, faqat son).`, a: ["120"] },
    { q: String.raw`$\triangle ABC = \triangle A_1B_1C_1$, $AB = 5$ sm, $BC = 7$ sm, $A_1C_1 = 9$ sm. $ABC$ uchburchakning perimetrini toping (sm da).`, a: ["21"], hint: String.raw`$A_1C_1$ ga $ABC$ ning qaysi tomoni mos?` },
    { q: String.raw`$ABC$ va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1 = 6$ sm, $BC = B_1C_1 = 8$ sm, ikkala perimetr ham 21 sm. $A_1C_1$ ni toping (sm da).`, a: ["7"] },
    { q: String.raw`$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi, $AO = OB$ va $\angle CAO = \angle DBO$. $AC = 9$ sm. $BD$ ni toping (sm da).`, a: ["9"], hint: String.raw`$O$ dagi vertikal burchaklarni unutmang.` },
    { q: String.raw`$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi, $AO = OB$ va $\angle CAO = \angle DBO$. $CO = 4$ sm. $CD$ kesma uzunligini toping (sm da).`, a: ["8"] },
    { q: String.raw`$ABCD$ to'rtburchakda $AC$ diagonal $\angle BAD$ ni ham, $\angle BCD$ ni ham teng ikkiga bo'ladi. $AB = 6$ sm, $BC = 9$ sm. To'rtburchak perimetrini toping (sm da).`, a: ["30"] },
    { q: String.raw`$ABCD$ to'rtburchakda $AB = AD$ va $CB = CD$. $\angle ABC = 110^\circ$. $\angle ADC$ ni toping (gradusda).`, a: ["110"], hint: String.raw`$AC$ diagonalni o'tkazing va TTT ni qo'llang.` },
    { q: String.raw`$ABCD$ to'rtburchakda $AB = AD$ va $CB = CD$. $\angle BAC = 32^\circ$. $\angle BAD$ ni toping (gradusda).`, a: ["64"] },
    { q: String.raw`$ABCD$ to'rtburchakda $AB = AD$ va $CB = CD$. $\angle BCD = 50^\circ$. $\angle BCA$ ni toping (gradusda).`, a: ["25"] },
    { q: String.raw`$C$ nuqta $AB$ kesmaning o'rta perpendikulyarida yotadi, $AC = 13$ sm. $BC$ ni toping (sm da).`, a: ["13"] },
    { q: String.raw`$ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ tomonni $D$ nuqtada kesadi. $BD = 7{,}2$ sm, $AD = 3{,}2$ sm. $AC$ ni toping (sm da, o'nli kasr bilan).`, a: ["10.4", "10,4"] },
    { q: String.raw`$ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ tomonni $E$ nuqtada kesadi. $BE = 6{,}5$ sm, $AC = 10$ sm. $AE$ ni toping (sm da, o'nli kasr bilan).`, a: ["3.5", "3,5"] },
    { q: String.raw`$ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ tomonni $E$ nuqtada kesadi. $ABE$ uchburchakning perimetri 17 sm, $AB = 8$ sm. $AC$ ni toping (sm da).`, a: ["9"], hint: String.raw`$BE$ ni unga teng kesma bilan almashtiring.` },
    { q: String.raw`★ Teng yonli $ABC$ uchburchakda $AB = BC = 16$ sm. $AB$ tomonga o'tkazilgan o'rta perpendikulyar $BC$ tomonni $D$ nuqtada kesadi. $ADC$ uchburchakning perimetri 24 sm. $AC$ asosni toping (sm da).`, a: ["8"] },
    { q: String.raw`$ABC$ uchburchakda $\angle A = \angle C$, $AB = 9$ sm, $AC = 5$ sm. Uchburchak perimetrini toping (sm da).`, a: ["23"], hint: String.raw`Ikki burchagi teng uchburchak qanday uchburchak?` },
    { q: String.raw`$ABC$ uchburchakda $\angle B = \angle C$ va $AB = 11$ sm. $AC$ ni toping (sm da).`, a: ["11"] },
    { q: String.raw`Ikki teng yonli uchburchak shaklidagi bayroqcha o'zaro teng. Birinchisida $AC = BC$ va $AB = 3$ dm. Ikkinchisining bir tomoni $DE = 7$ dm. Bitta bayroqchaning perimetrini toping (dm da).`, a: ["17"], hint: String.raw`Teng uchburchaklarning tomonlari bir xil uzunliklardan iborat.` },
    { q: String.raw`Ikki uchburchakning uchta burchagi mos ravishda teng. Bu uchburchaklar albatta teng bo'ladimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Ikki teng tomonli uchburchakning har bir tomoni 5 sm dan. Bu uchburchaklar tengmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Bir uchburchakning ikki tomoni va ular orasida yotmagan burchagi ikkinchi uchburchakning ikki tomoni va shunday burchagiga mos ravishda teng. Bu uchburchaklar albatta teng bo'ladimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Teng uchburchaklarning perimetrlari albatta teng bo'ladimi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Daryo kengligini o'lchash uchun daraxt $B$ ning ro'parasida qirg'oqda $A$ nuqta olindi. Qirg'oq bo'ylab $AO = OC$ qilib yurildi, so'ng $C$ dan qirg'oqqa tik, daryodan uzoqlashib, $O$ va $B$ bir chiziqda ko'ringan $D$ nuqtagacha borildi. $CD = 42$ m. Daryo kengligi necha metr?`, a: ["42"] },
    { q: String.raw`Yerga tik o'rnatilgan ustunning tagidan ikki tomonga bir to'g'ri chiziq bo'ylab bir xil 3 m masofada ikkita qoziq qoqildi. Ustun uchidan qoziqlarga arqon tortildi. Bitta arqon 5 m. Ikkinchi arqon necha metr?`, a: ["5"], hint: String.raw`Ustun qoziqlar orasidagi kesmaga nisbatan qanday chiziq?` },
    { q: String.raw`Duradgor ikkita uchburchak rom yasadi; ikkalasining tomonlari 60 sm, 80 sm va 100 sm. Birinchi romda 60 va 80 sm li tomonlar orasidagi burchak $90^\circ$. Ikkinchi romda shu burchak necha gradus?`, a: ["90"] },
    { q: String.raw`Uchburchak shaklidagi ikki tomorqaning tomonlari: birinchisiniki 13 m, 14 m, 15 m; ikkinchisiniki 15 m, 13 m, 14 m. Birinchi tomorqaning yuzi 84 m². Ikkinchisining yuzi necha m²?`, a: ["84"], hint: String.raw`Teng shakllarning yuzlari teng.` },
    { q: String.raw`Ikki bir xil tom fermasining har biri uchburchak: asosi 8 m, ikki qiya to'sini 5 m dan. Birinchi fermaning uchidan asosiga tushirilgan tik ustun 3 m. Ikkinchi fermadagi shunday ustun necha metr?`, a: ["3"] },
    { q: String.raw`Ko'prikning ikki yonidagi uchburchak fermalarning pastki to'sinlari teng, ularga yopishgan burchaklar ikkala fermada ham $50^\circ$ va $60^\circ$. Birinchi fermaning qiya to'sinlari 11,1 m va 9,8 m. Ikkinchi fermaning ikki qiya to'sini uzunliklari yig'indisini toping (m da, o'nli kasr bilan).`, a: ["20.9", "20,9"] },
    { q: String.raw`Ikki kuzatuvchi $A$ va $B$ nuqtalardan kemani kuzatadi, boshqa ikki kuzatuvchi $C$ va $D$ nuqtalardan qayiqni kuzatadi. $AB = CD$; kema $K$ uchun $\angle KAB = 50^\circ$, $\angle KBA = 70^\circ$; qayiq $L$ uchun $\angle LCD = 50^\circ$, $\angle LDC = 70^\circ$. $AK = 540$ m. $CL$ necha metr?`, a: ["540"] },
    { q: String.raw`Varrakning chorchupi $ABCD$ to'rtburchak: $AB = AD = 30$ sm, $CB = CD = 50$ sm, $AC$ — bo'ylama tayoqcha. $\angle BAD = 80^\circ$. $\angle BAC$ ni toping (gradusda).`, a: ["40"] },
    { q: String.raw`Ikki uy $A$ va $B$ nuqtalarda joylashgan. Ariq $AB$ kesmaning o'rta perpendikulyari bo'ylab o'tadi. Ariq yonidagi quduqdan $A$ uygacha 37 m. Quduqdan $B$ uygacha necha metr?`, a: ["37"] },
    { q: String.raw`★ Teng yonli $ABC$ uchburchakda $AB = BC$. $AE$ va $CD$ — asosdagi burchaklarning bissektrisalari ($E$ nuqta $BC$ da, $D$ nuqta $AB$ da). $AE = 9$ sm. $CD$ ni toping (sm da).`, a: ["9"], hint: String.raw`$ADC$ va $CEA$ uchburchaklarni BTB bo'yicha solishtiring.` },
    { q: String.raw`★ $A$, $E$, $F$, $C$ nuqtalar bir to'g'ri chiziqda shu tartibda yotadi, $B$ va $D$ — shu to'g'ri chiziqning turli tomonlarida. $AE = FC$, $BE = DF$, $BC = AD$, $\angle AFD = 65^\circ$. $\angle AEB$ ni toping (gradusda).`, a: ["115"] },
    { q: String.raw`★ $AB$ va $CD$ kesmalar $O$ nuqtada kesishadi va har biri shu nuqtada teng ikkiga bo'linadi ($AO = OB$, $CO = OD$); $\angle AOC$ to'g'ri burchak emas va $AB \neq CD$ (umumiy hol). Uchlari $A$, $B$, $C$, $D$, $O$ nuqtalardan olingan uchburchaklar orasida nechta o'zaro teng uchburchaklar jufti bor?`, a: ["4"], hint: String.raw`Kichik uchburchaklar ($O$ uchli) va katta uchburchaklarni alohida sanang.` },
    { q: String.raw`★ $C$ va $D$ nuqtalar $AB$ kesmaning o'rta perpendikulyarida, $AB$ ning turli tomonlarida yotadi. $AC = 10$ sm, $AD = 7$ sm. $ACBD$ to'rtburchakning perimetrini toping (sm da).`, a: ["34"] }
  ],
  test: [
    {
      q: String.raw`Uchburchaklar tengligining BTB alomatida qaysi elementlar taqqoslanadi?`,
      o: [String.raw`Ikki tomon va ular orasidagi burchak`, String.raw`Bir tomon va unga yopishgan ikki burchak`, String.raw`Uchta tomon`, String.raw`Uchta burchak`],
      c: 1,
      e: String.raw`BTB — burchak, tomon, burchak: tomon ikki burchak orasida, ya'ni ikkala burchak tomonga yopishgan.`
    },
    {
      q: String.raw`$KLM$ va $PQR$ uchburchaklarda $KL = PQ$, $LM = QR$, $KM = PR$. Ular qaysi alomat bo'yicha teng?`,
      o: [String.raw`TBT (1-alomat)`, String.raw`BTB (2-alomat)`, String.raw`TTT (3-alomat)`, String.raw`Bu ma'lumot bilan aytib bo'lmaydi`],
      c: 2,
      e: String.raw`Uchta tomon mos ravishda teng — bu 3-alomat (TTT).`
    },
    {
      q: String.raw`Quyidagilardan qaysi biri uchburchaklar tengligi alomati <b>emas</b>?`,
      o: [String.raw`Uchta burchagi mos ravishda teng`, String.raw`Uchta tomoni mos ravishda teng`, String.raw`Bir tomoni va unga yopishgan ikki burchagi teng`, String.raw`Ikki tomoni va ular orasidagi burchagi teng`],
      c: 0,
      e: String.raw`Burchaklari teng uchburchaklar o'lchami bilan farq qilishi mumkin (biri ikkinchisining kattalashtirilgan nusxasi).`
    },
    {
      q: String.raw`$ABC$ va $DEF$ uchburchaklarda $\angle A = \angle D$ va $\angle C = \angle F$. BTB alomatini qo'llash uchun yana qaysi tenglik kerak?`,
      o: [String.raw`$AB = DE$`, String.raw`$BC = EF$`, String.raw`$\angle B = \angle E$`, String.raw`$AC = DF$`],
      c: 3,
      e: String.raw`$\angle A$ va $\angle C$ ikkalasi ham $AC$ tomonga yopishgan, shuning uchun $AC = DF$ kerak.`
    },
    {
      q: String.raw`$ABC$ uchburchakning $BC$ tomoniga o'tkazilgan o'rta perpendikulyar $AC$ ni $E$ nuqtada kesadi. $AB = 6$ sm, $AC = 10$ sm. $ABE$ uchburchakning perimetri nechaga teng?`,
      o: [String.raw`16 sm`, String.raw`22 sm`, String.raw`12 sm`, String.raw`Aniqlab bo'lmaydi`],
      c: 0,
      e: String.raw`$BE = CE$, shuning uchun $P_{ABE} = AB + BE + AE = AB + CE + AE = AB + AC = 6 + 10 = 16$ sm.`
    },
    {
      q: String.raw`$ABCD$ to'rtburchakda $AB = AD$, $CB = CD$, $\angle BCD = 64^\circ$. $\angle BCA$ nechaga teng?`,
      o: [String.raw`$64^\circ$`, String.raw`$128^\circ$`, String.raw`$32^\circ$`, String.raw`$116^\circ$`],
      c: 2,
      e: String.raw`TTT bo'yicha $\triangle ABC = \triangle ADC$, demak $\angle BCA = \angle DCA = 64^\circ : 2 = 32^\circ$.`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle A = \angle B$, $AC = 7$ sm, $AB = 4$ sm. Perimetrni toping.`,
      o: [String.raw`15 sm`, String.raw`18 sm`, String.raw`11 sm`, String.raw`21 sm`],
      c: 1,
      e: String.raw`$\angle A = \angle B$ — uchburchak teng yonli, $AB$ asos: $CB = CA = 7$ sm. $P = 7 + 7 + 4 = 18$ sm.`
    },
    {
      q: String.raw`Daryo kengligini o'lchashda qirg'oq bo'ylab $AO = OC = 25$ m o'lchandi, $C$ dan tik yo'nalishda $D$ nuqtagacha (bu yerda $D$, $O$ va narigi qirg'oqdagi daraxt $B$ bir chiziqda) yurildi: $CD = 34$ m. Daryo kengligi $AB$ qancha?`,
      o: [String.raw`25 m`, String.raw`50 m`, String.raw`59 m`, String.raw`34 m`],
      c: 3,
      e: String.raw`BTB bo'yicha $\triangle ABO = \triangle CDO$ ($AO = CO$, to'g'ri burchaklar, vertikal burchaklar), demak $AB = CD = 34$ m.`
    },
    {
      q: String.raw`Ikki teng yonli uchburchak shaklidagi bir xil (o'zaro teng) yorliq kesildi. Birinchisida $AC = BC$, $AB = 5$ sm; ikkinchisining $DE$ tomoni 9 sm. Bitta yorliqning perimetri qancha?`,
      o: [String.raw`19 sm`, String.raw`23 sm`, String.raw`14 sm`, String.raw`27 sm`],
      c: 1,
      e: String.raw`Teng uchburchaklarning tomonlari bir xil: $\{5;\ x;\ x\}$. $DE = 9 \neq 5$, demak $x = 9$. $P = 5 + 9 + 9 = 23$ sm.`
    },
    {
      q: String.raw`$A$, $E$, $F$, $C$ nuqtalar bir to'g'ri chiziqda shu tartibda yotadi, $B$ va $D$ — uning turli tomonlarida. $AE = FC$, $BE = DF$, $BC = AD$, $\angle AFD = 75^\circ$. $\angle AEB$ ni toping.`,
      o: [String.raw`$75^\circ$`, String.raw`$115^\circ$`, String.raw`$105^\circ$`, String.raw`$150^\circ$`],
      c: 2,
      e: String.raw`$AF = CE$, TTT bo'yicha $\triangle AFD = \triangle CEB$, $\angle CEB = 75^\circ$; qo'shni burchak $\angle AEB = 180^\circ - 75^\circ = 105^\circ$.`
    }
  ],
  sources: [
    "Geometriya: umumiy o'rta ta'lim maktablari uchun darslik (G7), 11- va 12-mavzular: uchburchaklar tengligining ikkinchi va uchinchi alomatlari, kesma o'rta perpendikulyarining xossasi, 85–90-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob: 4-, 8- va 26-tasdiqlar.",
    "Prokl. Evklid \"Negizlar\"ining I kitobiga sharh — Falesning kemagacha masofani o'lchash usuli haqida.",
    "A. V. Pogorelov. \"Geometriya. 7–9\" darsligi — uchburchaklar tengligi alomatlari.",
    "L. S. Atanasyan va boshqalar. \"Geometriya. 7–9\" darsligi — uchburchaklar tengligi alomatlari va o'rta perpendikulyar."
  ]
};
