// 31-dars: Burchak: taqqoslash va o'lchash
export default {
  n: 31,
  title: "Burchak: taqqoslash va o'lchash",
  book: "G7, 29",
  goals: [
    "Bu darsdan keyin siz burchak, uning uchi va tomonlarini, yoyiq burchakni ta'riflab, burchakni to'g'ri belgilay (∠AOB — uch o'rtada) olasiz.",
    "Bu darsdan keyin siz burchaklarni ustma-ust qo'yib yoki gradus o'lchovi orqali taqqoslay olasiz va bissektrisa nima ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz transportir bilan burchakni o'lchay va berilgan gradusli burchakni yasay olasiz.",
    "Bu darsdan keyin siz ∠AOB = ∠AOC + ∠COB qoidasi va bissektrisa yordamida noma'lum burchaklarni hisoblay olasiz.",
    "Bu darsdan keyin siz gradus, minut va sekundlarni qo'shib-ayira va soat millari orasidagi burchakni topa olasiz."
  ],
  theory: String.raw`
<h3>Burchak — bir nuqtadan chiquvchi ikki nur</h3>
<p>Qaychining ikki tig'i, ochiq kitobning ikki muqovasi, soat millari, eshik va devor — bularning hammasida bitta umumiy narsa bor: bir nuqtadan ikki tomonga "tarqalgan" ikkita chiziq. Geometriyada bunday shakl <b>burchak</b> deyiladi. Oldingi darslarda siz nuqta, to'g'ri chiziq, nur va kesma bilan tanishdingiz. Endi shu nurlardan yangi shakl yasaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Bir nuqtadan chiquvchi ikki nurdan iborat shakl <b>burchak</b> deb ataladi. Shu nurlar burchakning <b>tomonlari</b>, ularning umumiy boshlang'ich nuqtasi esa burchakning <b>uchi</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="AOB burchak: uchi O, tomonlari OA va OB nurlar">
<line x1="70" y1="200" x2="470" y2="200" stroke="currentColor" stroke-width="2.5"/><path d="M458.95 204.67 L470 200 L458.95 195.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="200" x2="270.74" y2="-22.94" stroke="currentColor" stroke-width="2.5"/><path d="M266.82 -11.6 L270.74 -22.94 L259.87 -17.85" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M120 200 A50 50 0 0 0 103.46 162.84" fill="none" stroke="var(--red)" stroke-width="3"/><circle cx="70" cy="200" r="4" fill="currentColor"/><circle cx="370" cy="200" r="4" fill="currentColor"/><circle cx="230.59" cy="21.65" r="4" fill="currentColor"/><text x="48" y="224" fill="currentColor" font-size="17" font-weight="700">O</text><text x="364" y="226" fill="currentColor" font-size="17" font-weight="700">A</text><text x="204.59" y="15.649999999999999" fill="currentColor" font-size="17" font-weight="700">B</text><text x="144.91" y="172.65" text-anchor="middle" fill="var(--red)" font-size="16" font-weight="700">∠AOB</text><text x="20" y="245" fill="currentColor" font-size="16">uchi — O nuqta</text><text x="250" y="245" fill="currentColor" font-size="16">tomonlari — OA va OB nurlar</text><text x="63.75" y="71.67" fill="currentColor" font-size="16">OB tomon</text>
</svg><figcaption>Burchak — bir nuqtadan chiquvchi ikki nur. Yoycha burchakni ajratib ko'rsatadi.</figcaption></figure>
<p>Burchak belgisi — $\angle$. Uchi $O$, tomonlari $OA$ va $OB$ bo'lgan burchak $\angle AOB$ yoki $\angle BOA$ deb yoziladi va "AOB burchak" deb o'qiladi. Bunday yozuvda <b>burchakning uchi har doim o'rtada</b> turadi, chetdagi harflar esa tomonlarda olingan nuqtalarni bildiradi. Agar chizmada $O$ uchli bitta burchak bo'lsa, qisqacha $\angle O$ deb ham yozish mumkin.</p>
<p>Chizmada burchakni ajratib ko'rsatish uchun uning tomonlari orasiga kichik <b>yoycha</b> chiziladi. Yoycha burchakning "qaysi tomonga ochilganini" ko'rsatadi.</p>
<div class="box ex"><b>1-misol.</b> Uchi $K$ nuqtada, tomonlarida $M$ va $N$ nuqtalar olingan burchakni ikki xil yozing. $\angle MNK$ yozuvi to'g'rimi?
<ol class="steps">
<li>Uch o'rtada turishi kerak: $\angle MKN$ yoki $\angle NKM$.</li>
<li>Qisqa yozuv ham mumkin: $\angle K$ (agar $K$ uchli boshqa burchak bo'lmasa).</li>
<li>$\angle MNK$ da o'rtada $N$ turibdi — bu uchi $N$ nuqtada bo'lgan <b>boshqa</b> burchak.</li>
</ol>
<p><b>Javob:</b> $\angle MKN = \angle NKM$; $\angle MNK$ yozuvi bu burchak uchun noto'g'ri.</p></div>
<div class="box ex"><b>2-misol.</b> $O$ nuqtadan $OA$, $OB$ va $OC$ nurlar chiqqan, $OC$ nur $OA$ va $OB$ orasida. Chizmada nechta burchak bor? Ularni yozing.
<ol class="steps">
<li>Har bir burchak ikkita nurdan hosil bo'ladi. Nurlarni juftlab olamiz: $(OA, OC)$, $(OC, OB)$, $(OA, OB)$.</li>
<li>Burchaklar: $\angle AOC$, $\angle COB$, $\angle AOB$.</li>
</ol>
<p><b>Javob:</b> 3 ta burchak. E'tibor bering: bunday chizmada $\angle O$ deb yozib bo'lmaydi — qaysi burchak nazarda tutilgani noma'lum bo'lib qoladi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Burchak tomonlari — <b>nurlar</b>, ular cheksiz davom etadi. Shuning uchun chizmada tomonlarni uzunroq yoki qisqaroq chizish burchakni kattalashtirmaydi ham, kichraytirmaydi ham. Burchakning kattaligi tomonlar uzunligiga emas, ular orasidagi <b>ochilishga</b> bog'liq.</div>

<h3>Yoyiq burchak — tomonlari bitta to'g'ri chiziq hosil qiladi</h3>
<p>Burchakning tomonlarini asta-sekin bir-biridan uzoqlashtirib, "ochib" boraylik. Bir paytda ikkala nur bir to'g'ri chiziqda, qarama-qarshi tomonlarga qarab yotib qoladi. Bunday nurlar bir-birini <b>to'ldiruvchi</b> nurlar deyiladi: birgalikda ular butun to'g'ri chiziqni beradi.</p>
<div class="box def"><b>Ta'rif.</b> Tomonlari bir-birini to'ldiruvchi nurlardan iborat burchak <b>yoyiq burchak</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 160" role="img" aria-label="Yoyiq burchak AOB: OA va OB nurlar bir to'g'ri chiziqda, qarama-qarshi tomonga yo'nalgan">
<line x1="30" y1="110" x2="490" y2="110" stroke="currentColor" stroke-width="2.5"/><path d="M478.95 114.67 L490 110 L478.95 105.33" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M41.05 105.33 L30 110 L41.05 114.67" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M305 110 A45 45 0 0 0 215 110" fill="none" stroke="var(--red)" stroke-width="3"/><circle cx="260" cy="110" r="4" fill="currentColor"/><circle cx="110" cy="110" r="4" fill="currentColor"/><circle cx="410" cy="110" r="4" fill="currentColor"/><text x="103" y="138" fill="currentColor" font-size="17" font-weight="700">A</text><text x="253" y="138" fill="currentColor" font-size="17" font-weight="700">O</text><text x="403" y="138" fill="currentColor" font-size="17" font-weight="700">B</text><text x="260" y="48" text-anchor="middle" fill="var(--red)" font-size="17" font-weight="700">180°</text>
</svg><figcaption>Yoyiq burchak: OA va OB — bir-birini to'ldiruvchi nurlar, birgalikda bitta to'g'ri chiziq hosil qiladi.</figcaption></figure>
<p>Kundalik hayotda yoyiq burchakni to'liq ochilgan kitobda, "soat 6:00" dagi soat millarida yoki tekis yo'lda ko'rasiz. Keyinroq bilib olamizki, yoyiq burchak roppa-rosa $180^\circ$ ga teng. Odatda biz <b>yoyiq bo'lmagan</b> burchaklar bilan ishlaymiz — quyidagi ta'riflarning ko'pi shular uchun.</p>

<h3>Burchakning ichki va tashqi sohasi</h3>
<p>Har qanday burchak tekislikni ikki bo'lakka ajratadi. Yoyiq bo'lmagan burchak uchun ulardan biri "tor" — tomonlar orasidagi qism, ikkinchisi esa qolgan hamma joy.</p>
<p>Uchlari burchak tomonlarida yotgan biror $AB$ kesmani olaylik. Burchak uchidan chiquvchi $OC$ nur shu $AB$ kesmani kesib o'tsa, $OC$ nur <b>burchak tomonlari orasidan o'tadi</b> deyiladi. Bunday nur burchakni ikkita burchakka ajratadi: $\angle AOC$ va $\angle COB$.</p>
<div class="box def"><b>Ta'rif.</b> Tekislikning burchak tomonlari orasidan o'tuvchi nurlar yotgan bo'lagi burchakning <b>ichki sohasi</b>, ikkinchi bo'lagi esa <b>tashqi sohasi</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 280" role="img" aria-label="AOB burchakning ichki sohasi bo'yalgan; OC nur AB kesmani kesib o'tadi">
<path d="M150 225 L400 225 A250 250 0 0 0 255.65 -1.58 Z" fill="var(--blue2)" fill-opacity="0.18" stroke="none"/><line x1="150" y1="225" x2="500" y2="225" stroke="currentColor" stroke-width="2.5"/><path d="M488.95 229.67 L500 225 L488.95 220.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="150" y1="225" x2="255.65" y2="-1.58" stroke="currentColor" stroke-width="2.5"/><path d="M255.21 10.41 L255.65 -1.58 L246.74 6.46" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="150" y1="225" x2="435.79" y2="60" stroke="var(--red)" stroke-width="2.5"/><path d="M428.55 69.57 L435.79 60 L423.88 61.48" fill="none" stroke="var(--red)" stroke-width="2.5"/><line x1="410" y1="225" x2="242.98" y2="25.61" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><circle cx="150" cy="225" r="4" fill="currentColor"/><circle cx="410" cy="225" r="4" fill="currentColor"/><circle cx="242.98" cy="25.61" r="4" fill="currentColor"/><circle cx="325.25" cy="123.82" r="4" fill="var(--red)"/><text x="128" y="247" fill="currentColor" font-size="17" font-weight="700">O</text><text x="406" y="249" fill="currentColor" font-size="17" font-weight="700">A</text><text x="216.98" y="23.61" fill="currentColor" font-size="17" font-weight="700">B</text><text x="431.79" y="48" fill="var(--red)" font-size="17" font-weight="700">C</text><text x="227.13" y="139.07" text-anchor="middle" fill="currentColor" font-size="16">ichki soha</text><text x="30" y="90" fill="currentColor" font-size="16">tashqi soha</text><text x="330" y="262" fill="currentColor" font-size="16">tashqi soha</text>
</svg><figcaption>Bo'yalgan qism — burchakning ichki sohasi. OC nur AB kesmani kesib o'tadi, demak u burchak tomonlari orasidan o'tadi.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Burchakni bo'yaganda biz uning ichki sohasini bo'yaymiz. Burchakning ichida yotgan nuqtadan uchga o'tkazilgan nur doim tomonlar orasidan o'tadi.</div>

<h3>Burchakni nurdan yarimtekislikka qo'yish</h3>
<p>Kesmalarni taqqoslash uchun ularni bitta nurga, bir uchidan boshlab qo'ygan edik. Burchaklar bilan ham xuddi shunday ish qilamiz. Avval bitta muhim tushunchani eslaylik: istalgan to'g'ri chiziq tekislikni ikkita <b>yarimtekislikka</b> ajratadi (masalan, daftar varag'ini chizilgan chiziq "yuqori" va "pastki" qismlarga bo'ladi).</p>
<p>$OB$ nur va yoyiq bo'lmagan $\angle A$ berilgan bo'lsin. $\angle A$ ni shunday ko'chirish mumkinki, uning uchi $O$ nuqtaga, bir tomoni $OB$ nurga tushsin. Bunda ikkinchi tomon $OB$ to'g'ri chizig'ining <b>yuqorisida</b> yoki <b>pastida</b> bo'lishi mumkin — ya'ni burchakni ikki xil usulda qo'yish mumkin. Bu amal <b>burchakni nurdan yarimtekislikka qo'yish</b> deyiladi.</p>
<div class="box rule"><b>Qoida (asosiy xossa).</b> Istalgan nurdan tanlangan yarimtekislikka berilgan yoyiq bo'lmagan burchakka teng <b>yagona</b> burchakni qo'yish mumkin.</div>
<p>Demak, bitta $OB$ nurdan $50^\circ$ li burchakni ikki marta qo'yish mumkin: bittasini yuqori yarimtekislikka ($\angle A_1OB$), bittasini pastki yarimtekislikka ($\angle A_2OB$). Ikkalasi ham $50^\circ$: $\angle A_1OB = \angle A_2OB = 50^\circ$. Ammo bitta yarimtekislikning o'zida bunday burchak faqat bitta.</p>

<h3>Burchaklarni taqqoslash: ustma-ust qo'yamiz</h3>
<p>Ikki burchakdan qaysi biri katta ekanini bilish uchun ularni bitta nurdan <b>bir xil</b> yarimtekislikka qo'yamiz: uchlari ustma-ust, bittadan tomonlari bir nurda. Endi $\angle ABC$ va $\angle A_1B_1C_1$ ning $BC$ va $B_1C_1$ tomonlari ustma-ust tushgan bo'lsin. Uch hol bo'lishi mumkin:</p>
<ol>
<li>$BA$ tomon $B_1A_1$ tomon bilan ham ustma-ust tushdi. U holda burchaklar <b>teng</b>: $\angle ABC = \angle A_1B_1C_1$.</li>
<li>$B_1A_1$ tomon $\angle ABC$ ning ichki sohasida yotibdi. U holda $\angle ABC$ <b>katta</b>: $\angle ABC > \angle A_1B_1C_1$.</li>
<li>$BA$ tomon $\angle A_1B_1C_1$ ning ichki sohasida yotibdi. U holda $\angle ABC$ <b>kichik</b>: $\angle ABC < \angle A_1B_1C_1$.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="Ikki burchak bitta nurga qo'yilgan: B1A1 tomon ABC burchak ichida yotadi">
<line x1="70" y1="215" x2="470" y2="215" stroke="currentColor" stroke-width="2.5"/><path d="M458.95 219.67 L470 215 L458.95 210.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="215" x2="262.84" y2="-14.81" stroke="var(--red)" stroke-width="2.5"/><path d="M259.31 -3.34 L262.84 -14.81 L252.16 -9.35" fill="none" stroke="var(--red)" stroke-width="2.5"/><line x1="70" y1="215" x2="355.79" y2="50" stroke="var(--blue2)" stroke-width="2.5"/><path d="M348.55 59.57 L355.79 50 L343.88 51.48" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M130 215 A60 60 0 0 0 108.57 169.04" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M165 215 A95 95 0 0 0 152.27 167.5" fill="none" stroke="var(--blue2)" stroke-width="3"/><circle cx="70" cy="215" r="4" fill="currentColor"/><text x="20" y="239" fill="currentColor" font-size="17" font-weight="700">B(B₁)</text><text x="400" y="240" fill="currentColor" font-size="17" font-weight="700">C(C₁)</text><text x="270.84" y="-10.81" fill="var(--red)" font-size="17" font-weight="700">A</text><text x="357.79" y="40" fill="var(--blue2)" font-size="17" font-weight="700">A₁</text><text x="300" y="40" fill="currentColor" font-size="18" font-weight="700">∠ABC > ∠A₁B₁C₁</text>
</svg><figcaption>Ikkala burchak BC nurga bir yarimtekislikda qo'yildi. B₁A₁ tomon ABC burchakning ichida yotibdi, demak ABC burchak katta.</figcaption></figure>
<p>Chizmada teng burchaklar <b>bir xil sondagi yoychalar</b> bilan belgilanadi: bitta yoychali ikki burchak teng, ikki yoychali ikki burchak ham o'zaro teng va hokazo.</p>
<div class="box fact"><b>Hayotda.</b> Doskadagi ikki burchakni qanday taqqoslash mumkin? Bitta burchakni kalka (shaffof qog'oz) ga ko'chirib, ikkinchisining ustiga qo'yish kifoya. Duradgorlar esa "malka" degan asbobdan foydalanadi: uning ikki tilini burchak tomonlariga moslab qotirib, boshqa joyga olib borishadi.</div>

<h3>Bissektrisa — burchakni teng ikkiga bo'luvchi nur</h3>
<div class="box def"><b>Ta'rif.</b> Burchak uchidan chiqib, uni teng ikki burchakka ajratuvchi nur burchakning <b>bissektrisasi</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 420 260" role="img" aria-label="OC nur 80 gradusli AOB burchakning bissektrisasi: ikkala bo'lak 40 gradusdan">
<line x1="70" y1="230" x2="400" y2="230" stroke="currentColor" stroke-width="2.5"/><path d="M388.95 234.67 L400 230 L388.95 225.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="230" x2="108.2" y2="13.34" stroke="currentColor" stroke-width="2.5"/><path d="M110.88 25.04 L108.2 13.34 L101.68 23.41" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="230" x2="299.81" y2="37.16" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="8 5"/><path d="M294.35 47.84 L299.81 37.16 L288.34 40.69" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="8 5"/><path d="M130 230 A60 60 0 0 0 115.96 191.43" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M115.96 191.43 A60 60 0 0 0 80.42 170.91" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="152.69" y="205.9" text-anchor="middle" fill="var(--blue2)" font-size="16" font-weight="700">40°</text><text x="114" y="159.79" text-anchor="middle" fill="var(--blue2)" font-size="16" font-weight="700">40°</text><circle cx="70" cy="230" r="4" fill="currentColor"/><text x="48" y="252" fill="currentColor" font-size="17" font-weight="700">O</text><text x="390" y="256" fill="currentColor" font-size="17" font-weight="700">A</text><text x="120.2" y="19.34" fill="currentColor" font-size="17" font-weight="700">B</text><text x="303.81" y="29.159999999999997" fill="var(--red)" font-size="17" font-weight="700">C</text>
</svg><figcaption>OC — AOB burchakning bissektrisasi: $\angle AOC = \angle COB = 40^\circ$. Teng burchaklar bir xil yoycha bilan belgilanadi.</figcaption></figure>
<p>$OC$ nur $\angle AOB$ ning bissektrisasi bo'lsa, $\angle AOC = \angle COB$, har biri butun burchakning yarmiga teng. "Bissektrisa" so'zi lotincha <i>bi</i> — "ikki" va <i>sectio</i> — "kesish" so'zlaridan olingan, ya'ni "ikkiga kesuvchi".</p>
<div class="box rule"><b>Qoida.</b> $OC$ — $\angle AOB$ ning bissektrisasi bo'lsa: $$\angle AOC = \angle COB = \angle AOB : 2, \qquad \angle AOB = 2 \cdot \angle AOC.$$</div>
<div class="box ex"><b>3-misol.</b> $\angle AOB = 124^\circ$, $OC$ — uning bissektrisasi. $\angle AOC$ ni toping. Agar $\angle MON$ ning bissektrisasi $OK$ bo'lib, $\angle MOK = 37^\circ$ bo'lsa, $\angle MON$ ni toping.
<ol class="steps">
<li>$\angle AOC = 124^\circ : 2 = 62^\circ$.</li>
<li>$\angle MON = 2 \cdot 37^\circ = 74^\circ$.</li>
</ol>
<p><b>Javob:</b> $62^\circ$; $74^\circ$.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Bissektrisani transportirsiz ham topish mumkin: burchak chizilgan qog'ozni uning uchidan shunday bukingki, ikki tomon ustma-ust tushsin. Buklangan chiziq — bissektrisa! Shu usulda burchakni 4, 8, ... teng bo'lakka ham bo'lish mumkin.</div>

<h3>Gradus — burchakni o'lchash birligi</h3>
<p>Kesmalarni o'lchash uchun birlik kesma (santimetr, millimetr) tanlagan edik. Burchaklar uchun ham birlik kerak. Yoyiq burchakni uchidan chiquvchi nurlar bilan <b>180 ta teng</b> burchakka bo'laylik. Shunday kichkina burchaklardan biri o'lchov birligi sifatida olinadi.</p>
<div class="box def"><b>Ta'rif.</b> Yoyiq burchakning $\frac{1}{180}$ qismiga teng burchakning kattaligi <b>bir gradus</b> deyiladi va $1^\circ$ deb belgilanadi. Burchakning <b>gradus o'lchovi</b> uning ichki sohasiga nechta birlik burchak (va uning qismlari) joylashishini ko'rsatadi.</div>
<p>Masalan, ichki sohasiga 15 ta birlik burchak sig'adigan burchak $15^\circ$ ga teng. Gradus o'lchovining asosiy xossalari:</p>
<ul>
<li>Har qanday burchak tayin gradus o'lchoviga ega va u <b>musbat</b> son bilan ifodalanadi.</li>
<li><b>Yoyiq burchak $180^\circ$ ga teng.</b></li>
<li>Teng burchaklarning gradus o'lchovlari teng, va aksincha: gradus o'lchovlari teng burchaklar teng.</li>
<li>Katta burchakning gradus o'lchovi ham katta, va aksincha.</li>
</ul>
<p>Oxirgi ikki xossa juda qulay: burchaklarni ustma-ust qo'yib o'tirmasdan, ularning gradus o'lchovini solishtirish kifoya. Masalan, $\angle P = 47^\circ$, $\angle Q = 52^\circ$ bo'lsa, darhol $\angle P < \angle Q$.</p>
<p>Gradus o'lchovi $90^\circ$ ga teng burchak — yoyiq burchakning yarmi — <b>to'g'ri burchak</b> deyiladi. Uni daftar katagining burchagida, kitob burchagida ko'rasiz. Burchak turlarini keyingi darsda batafsil o'rganamiz.</p>
<div class="box fact"><b>Tarixdan.</b> Nega aynan 360 va 180? Qadimgi Bobil olimlari 60 lik sanoq sistemasidan foydalanishgan va to'liq aylanishni 360 qismga bo'lishgan. Bunga yilning taxminan 360 kunligi ham sabab bo'lgan deb taxmin qilinadi: Quyosh osmonda har kuni taxminan "bir qadam" — bir gradus siljiydi. 360 soni 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, ... ga qoldiqsiz bo'linadi — shuning uchun hisoblash juda qulay.</div>

<h3>Transportir bilan burchakni o'lchash va yasash</h3>
<p>Burchaklar <b>transportir</b> yordamida o'lchanadi. Uning yarim doira shaklidagi shkalasi 180 ta teng bo'lakka bo'lingan, har bir bo'lak — $1^\circ$. Transportirda ikki qator son bor: tashqi shkala va ichki shkala. Ular qarama-qarshi tomondan sanaladi: biri o'ngdan $0, 10, 20, \dots$, ikkinchisi chapdan.</p>
<figure class="fig"><svg viewBox="0 0 520 275" role="img" aria-label="Transportir bilan AOB burchakni o'lchash: OB nur 60 belgisidan o'tadi">
<path d="M460 235 A200 200 0 0 0 60 235 Z" fill="var(--soft)" fill-opacity="0.6" stroke="currentColor" stroke-width="2"/><line x1="460" y1="235" x2="444" y2="235" stroke="currentColor" stroke-width="1.3"/><line x1="459.24" y1="217.57" x2="451.27" y2="218.27" stroke="currentColor" stroke-width="1.3"/><line x1="456.96" y1="200.27" x2="441.2" y2="203.05" stroke="currentColor" stroke-width="1.3"/><line x1="453.19" y1="183.24" x2="445.46" y2="185.31" stroke="currentColor" stroke-width="1.3"/><line x1="447.94" y1="166.6" x2="432.9" y2="172.07" stroke="currentColor" stroke-width="1.3"/><line x1="441.26" y1="150.48" x2="434.01" y2="153.86" stroke="currentColor" stroke-width="1.3"/><line x1="433.21" y1="135" x2="419.35" y2="143" stroke="currentColor" stroke-width="1.3"/><line x1="423.83" y1="120.28" x2="417.28" y2="124.87" stroke="currentColor" stroke-width="1.3"/><line x1="413.21" y1="106.44" x2="400.95" y2="116.73" stroke="currentColor" stroke-width="1.3"/><line x1="401.42" y1="93.58" x2="395.76" y2="99.24" stroke="currentColor" stroke-width="1.3"/><line x1="388.56" y1="81.79" x2="378.27" y2="94.05" stroke="currentColor" stroke-width="1.3"/><line x1="374.72" y1="71.17" x2="370.13" y2="77.72" stroke="currentColor" stroke-width="1.3"/><line x1="360" y1="61.79" x2="352" y2="75.65" stroke="currentColor" stroke-width="1.3"/><line x1="344.52" y1="53.74" x2="341.14" y2="60.99" stroke="currentColor" stroke-width="1.3"/><line x1="328.4" y1="47.06" x2="322.93" y2="62.1" stroke="currentColor" stroke-width="1.3"/><line x1="311.76" y1="41.81" x2="309.69" y2="49.54" stroke="currentColor" stroke-width="1.3"/><line x1="294.73" y1="38.04" x2="291.95" y2="53.8" stroke="currentColor" stroke-width="1.3"/><line x1="277.43" y1="35.76" x2="276.73" y2="43.73" stroke="currentColor" stroke-width="1.3"/><line x1="260" y1="35" x2="260" y2="51" stroke="currentColor" stroke-width="1.3"/><line x1="242.57" y1="35.76" x2="243.27" y2="43.73" stroke="currentColor" stroke-width="1.3"/><line x1="225.27" y1="38.04" x2="228.05" y2="53.8" stroke="currentColor" stroke-width="1.3"/><line x1="208.24" y1="41.81" x2="210.31" y2="49.54" stroke="currentColor" stroke-width="1.3"/><line x1="191.6" y1="47.06" x2="197.07" y2="62.1" stroke="currentColor" stroke-width="1.3"/><line x1="175.48" y1="53.74" x2="178.86" y2="60.99" stroke="currentColor" stroke-width="1.3"/><line x1="160" y1="61.79" x2="168" y2="75.65" stroke="currentColor" stroke-width="1.3"/><line x1="145.28" y1="71.17" x2="149.87" y2="77.72" stroke="currentColor" stroke-width="1.3"/><line x1="131.44" y1="81.79" x2="141.73" y2="94.05" stroke="currentColor" stroke-width="1.3"/><line x1="118.58" y1="93.58" x2="124.24" y2="99.24" stroke="currentColor" stroke-width="1.3"/><line x1="106.79" y1="106.44" x2="119.05" y2="116.73" stroke="currentColor" stroke-width="1.3"/><line x1="96.17" y1="120.28" x2="102.72" y2="124.87" stroke="currentColor" stroke-width="1.3"/><line x1="86.79" y1="135" x2="100.65" y2="143" stroke="currentColor" stroke-width="1.3"/><line x1="78.74" y1="150.48" x2="85.99" y2="153.86" stroke="currentColor" stroke-width="1.3"/><line x1="72.06" y1="166.6" x2="87.1" y2="172.07" stroke="currentColor" stroke-width="1.3"/><line x1="66.81" y1="183.24" x2="74.54" y2="185.31" stroke="currentColor" stroke-width="1.3"/><line x1="63.04" y1="200.27" x2="78.8" y2="203.05" stroke="currentColor" stroke-width="1.3"/><line x1="60.76" y1="217.57" x2="68.73" y2="218.27" stroke="currentColor" stroke-width="1.3"/><line x1="60" y1="235" x2="76" y2="235" stroke="currentColor" stroke-width="1.3"/><text x="428" y="241" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">0</text><text x="404" y="241" text-anchor="middle" fill="var(--blue2)" font-size="12">180</text><text x="405.49" y="157" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">30</text><text x="384.71" y="169" text-anchor="middle" fill="var(--blue2)" font-size="12">150</text><text x="344" y="95.51" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">60</text><text x="332" y="116.29" text-anchor="middle" fill="var(--blue2)" font-size="12">120</text><text x="260" y="73" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">90</text><text x="260" y="97" text-anchor="middle" fill="var(--blue2)" font-size="12">90</text><text x="176" y="95.51" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">120</text><text x="188" y="116.29" text-anchor="middle" fill="var(--blue2)" font-size="12">60</text><text x="114.51" y="157" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">150</text><text x="135.29" y="169" text-anchor="middle" fill="var(--blue2)" font-size="12">30</text><text x="92" y="241" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">180</text><text x="116" y="241" text-anchor="middle" fill="var(--blue2)" font-size="12">0</text><line x1="40" y1="235" x2="490" y2="235" stroke="var(--red)" stroke-width="3"/><line x1="260" y1="235" x2="375" y2="35.81" stroke="var(--red)" stroke-width="3"/><path d="M330 235 A70 70 0 0 0 295 174.38" fill="none" stroke="var(--red)" stroke-width="3"/><text x="346.6" y="191" text-anchor="middle" fill="var(--red)" font-size="17" font-weight="700">60°</text><circle cx="260" cy="235" r="5" fill="var(--red)"/><text x="252" y="261" fill="currentColor" font-size="17" font-weight="700">O</text><text x="480" y="261" fill="currentColor" font-size="17" font-weight="700">A</text><text x="383" y="35.81" fill="currentColor" font-size="17" font-weight="700">B</text><text x="20" y="262" fill="currentColor" font-size="15">transportir markazi O nuqtaga, asosi OA nurga qo'yiladi</text>
</svg><figcaption>OA nur tashqi shkalaning 0 belgisidan o'tyapti, shuning uchun OB ni ham tashqi shkaladan o'qiymiz: $\angle AOB = 60^\circ$. Ichki shkala (ko'k) shu joyda 120 ni ko'rsatadi — u boshqa burchak uchun.</figcaption></figure>
<div class="box rule"><b>Qoida (burchakni o'lchash).</b>
<ol>
<li>Transportir markazini burchak uchiga qo'ying.</li>
<li>Transportir asosini (0 chizig'ini) burchakning bir tomoni bo'ylab yo'naltiring.</li>
<li>Shu tomon qaysi shkalaning <b>0</b> belgisidan o'tayotganini aniqlang.</li>
<li>Ikkinchi tomon shu shkalaning qaysi belgisidan o'tganini o'qing — bu burchakning gradus o'lchovi.</li>
</ol></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Noto'g'ri shkaladan o'qish. Yuqoridagi chizmada OB nur ro'parasida 60 va 120 yozilgan. Agar burchak tor (yoyiq burchakning yarmidan kichik) ko'rinsa, u $120^\circ$ bo'la olmaydi! O'lchagandan keyin doim ko'z bilan tekshiring: burchak "to'g'ri burchakdan kichikmi yoki kattami?"</div>
<p>Agar burchak tomoni transportir shkalasigacha yetmasa, uni chizg'ich bilan uzaytiring — burchak bundan o'zgarmaydi (tomonlar nur ekanini eslang). Bundan tashqari, tomonlardan biri 0 dan emas, masalan, 20 belgisidan o'tsa ham o'lchash mumkin: ikkinchi tomon 95 belgisidan o'tsa, burchak $95^\circ - 20^\circ = 75^\circ$.</p>
<p><b>Berilgan gradusli burchakni nurga qo'yish (yasash)</b> ham shu asbob bilan bajariladi:</p>
<ol>
<li>$OA$ nurni chizing.</li>
<li>Transportir asosini $OA$ nur bo'ylab, markazini $O$ nuqtaga qo'ying.</li>
<li>Kerakli shkaladan berilgan sonni (masalan, 50) toping va ro'parasiga $B$ nuqta qo'ying.</li>
<li>$O$ va $B$ orqali nur o'tkazing. $\angle AOB = 50^\circ$ tayyor.</li>
</ol>
<p>Transportirni ag'darib, nurning ikkinchi tomoniga ham qo'yish mumkin — shunda boshqa yarimtekislikda ikkinchi $50^\circ$ li burchak hosil bo'ladi.</p>

<h3>Burchaklarni qo'shish: butun — bo'laklar yig'indisi</h3>
<p>Kesmalar uchun "nuqta kesmani ikki bo'lakka ajratsa, butun kesma bo'laklar yig'indisiga teng" degan xossa bor edi. Burchaklar uchun ham xuddi shunday xossa o'rinli.</p>
<div class="box rule"><b>Qoida.</b> Burchakning gradus o'lchovi uning tomonlari orasidan o'tuvchi ixtiyoriy nur ajratgan burchaklar gradus o'lchovlarining yig'indisiga teng: $$\angle AOB = \angle AOC + \angle COB.$$</div>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="OC nur 108 gradusli AOB burchakni 40 va 68 gradusli burchaklarga ajratadi">
<line x1="200" y1="225" x2="490" y2="225" stroke="currentColor" stroke-width="2.5"/><path d="M478.95 229.67 L490 225 L478.95 220.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="200" y1="225" x2="128.93" y2="6.26" stroke="currentColor" stroke-width="2.5"/><path d="M136.79 15.33 L128.93 6.26 L127.9 18.22" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="200" y1="225" x2="414.49" y2="45.02" stroke="var(--red)" stroke-width="2.5"/><path d="M409.03 55.7 L414.49 45.02 L403.02 48.54" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M260 225 A60 60 0 0 0 245.96 186.43" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M261.28 173.58 A80 80 0 0 0 175.28 148.92" fill="none" stroke="var(--red)" stroke-width="3"/><text x="287.5" y="202.57" text-anchor="middle" fill="var(--blue2)" font-size="16" font-weight="700">40°</text><text x="226.61" y="124.27" text-anchor="middle" fill="var(--red)" font-size="16" font-weight="700">68°</text><circle cx="200" cy="225" r="4" fill="currentColor"/><text x="192" y="251" fill="currentColor" font-size="17" font-weight="700">O</text><text x="480" y="251" fill="currentColor" font-size="17" font-weight="700">A</text><text x="104.93" y="14.26" fill="currentColor" font-size="17" font-weight="700">B</text><text x="420.49" y="41.02" fill="var(--red)" font-size="17" font-weight="700">C</text><text x="20" y="40" fill="currentColor" font-size="17" font-weight="700">∠AOB = 40° + 68° = 108°</text>
</svg><figcaption>Butun burchak bo'laklari yig'indisiga teng: $\angle AOB = \angle AOC + \angle COB$.</figcaption></figure>
<p>Bu qoidadan ikki tomonlama foydalaniladi: bo'laklar ma'lum bo'lsa — qo'shamiz, butun va bitta bo'lak ma'lum bo'lsa — <b>ayiramiz</b>: $\angle COB = \angle AOB - \angle AOC$.</p>
<div class="box ex"><b>4-misol.</b> $OC$ nur $\angle AOB$ tomonlari orasidan o'tadi. $\angle AOB = 108^\circ$, $\angle BOC = 68^\circ$. $\angle AOC$ ni toping.
<ol class="steps">
<li>Qoida: $\angle AOB = \angle AOC + \angle COB$.</li>
<li>Demak, $\angle AOC = \angle AOB - \angle COB = 108^\circ - 68^\circ = 40^\circ$.</li>
<li>Tekshiruv: $40^\circ + 68^\circ = 108^\circ$.</li>
</ol>
<p><b>Javob:</b> $\angle AOC = 40^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> Yoyiq burchak $AOB$ ning tomonlari orasidan $OC$ nur o'tkazilgan. $\angle AOC$ burchak $\angle COB$ dan $3$ marta katta. Ikkala burchakni toping.
<ol class="steps">
<li>$\angle COB = x$ desak, $\angle AOC = 3x$.</li>
<li>Yig'indi yoyiq burchakka teng: $3x + x = 180^\circ$, $4x = 180^\circ$, $x = 45^\circ$.</li>
<li>$\angle AOC = 3 \cdot 45^\circ = 135^\circ$.</li>
</ol>
<p><b>Javob:</b> $\angle COB = 45^\circ$, $\angle AOC = 135^\circ$.</p></div>
<div class="box ex"><b>6-misol (isbotlash).</b> Chizmada $\angle ABC = \angle DBE$. $\angle ABD = \angle CBE$ ekanini ko'rsating.
<ol class="steps">
<li>Berilgan tenglikning ikkala tomoniga $\angle CBD$ ni qo'shamiz: $\angle ABC + \angle CBD = \angle CBD + \angle DBE$.</li>
<li>Qo'shish qoidasiga ko'ra $\angle ABC + \angle CBD = \angle ABD$ va $\angle CBD + \angle DBE = \angle CBE$.</li>
<li>Demak, $\angle ABD = \angle CBE$.</li>
</ol>
<p><b>Javob:</b> isbotlandi.</p></div>
<figure class="fig"><svg viewBox="0 0 480 250" role="img" aria-label="BA, BC, BD, BE nurlar; ABC va DBE burchaklar teng">
<line x1="220" y1="225" x2="470" y2="225" stroke="currentColor" stroke-width="2.5"/><path d="M458.95 229.67 L470 225 L458.95 220.33" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="225" x2="424.79" y2="81.61" stroke="currentColor" stroke-width="2.5"/><path d="M418.42 91.78 L424.79 81.61 L413.06 84.12" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="225" x2="237.43" y2="25.76" stroke="currentColor" stroke-width="2.5"/><path d="M241.12 37.18 L237.43 25.76 L231.81 36.36" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="225" x2="105" y2="25.81" stroke="currentColor" stroke-width="2.5"/><path d="M114.57 33.05 L105 25.81 L106.48 37.72" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M280 225 A60 60 0 0 0 269.15 190.59" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M225.23 165.23 A60 60 0 0 0 190 173.04" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M293.72 173.38 A90 90 0 0 0 227.84 135.34" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="5 4"/><circle cx="220" cy="225" r="4" fill="currentColor"/><text x="212" y="251" fill="currentColor" font-size="17" font-weight="700">B</text><text x="460" y="251" fill="currentColor" font-size="17" font-weight="700">A</text><text x="428.79" y="75.61" fill="currentColor" font-size="17" font-weight="700">C</text><text x="247.43" y="33.760000000000005" fill="currentColor" font-size="17" font-weight="700">D</text><text x="81" y="29.81" fill="currentColor" font-size="17" font-weight="700">E</text>
</svg><figcaption>$\angle ABC = \angle DBE$ (ko'k yoychalar). Ikkalasiga ham o'rtadagi $\angle CBD$ ni qo'shsak, $\angle ABD = \angle CBE$ chiqadi.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Agar $\angle AOC + \angle COB$ yig'indisi $\angle AOB$ ga teng bo'lmasa, demak $OC$ nur $\angle AOB$ tomonlari orasidan o'tmaydi. Masalan, $\angle AOE = 80^\circ$, $\angle EOB = 120^\circ$ bo'lsa, yig'indi $200^\circ$ — bu yoyiq burchakdan ham katta, demak $OE$ nur $\angle AOB$ ichida yotishi mumkin emas.</div>

<h3>Minut va sekund — gradusning ulushlari</h3>
<p>Aniq o'lchashlarda (astronomiya, geodeziya, dengizchilik) gradusning bo'laklari ham kerak bo'ladi. Soatdagi kabi bu yerda ham 60 lik bo'linish ishlatiladi.</p>
<div class="box def"><b>Ta'rif.</b> $1^\circ$ ning $\frac{1}{60}$ qismi <b>minut</b> ($1'$), $\frac{1}{3600}$ qismi <b>sekund</b> ($1''$) deyiladi: $$1^\circ = 60', \qquad 1' = 60'', \qquad 1^\circ = 3600''.$$</div>
<p>Masalan, 45 gradus 38 minut 59 sekundli burchak $45^\circ 38' 59''$ deb yoziladi.</p>
<table class="tbl">
<tr><th>Gradusda</th><th>Gradus va minutda</th><th>Minutda</th></tr>
<tr><td>$0{,}5^\circ$</td><td>$30'$</td><td>$30'$</td></tr>
<tr><td>$0{,}25^\circ$</td><td>$15'$</td><td>$15'$</td></tr>
<tr><td>$1{,}5^\circ$</td><td>$1^\circ 30'$</td><td>$90'$</td></tr>
<tr><td>$2{,}5^\circ$</td><td>$2^\circ 30'$</td><td>$150'$</td></tr>
<tr><td>$37{,}5^\circ$</td><td>$37^\circ 30'$</td><td>$2250'$</td></tr>
</table>
<div class="box rule"><b>Qoida (qo'shish va ayirish).</b> Graduslarni graduslarga, minutlarni minutlarga, sekundlarni sekundlarga qo'shamiz (ayiramiz). Yig'indida $60'$ yoki undan ko'p chiqsa, $60' = 1^\circ$ ni graduslarga o'tkazamiz. Ayirishda minut yetmasa, $1^\circ$ ni "qarz" olib, $60'$ ga aylantiramiz.</div>
<div class="box ex"><b>7-misol.</b> Hisoblang: $34^\circ 18' + 53^\circ 38'$.
<ol class="steps">
<li>Graduslar: $34^\circ + 53^\circ = 87^\circ$.</li>
<li>Minutlar: $18' + 38' = 56'$ (60 dan kichik, o'tkazish shart emas).</li>
</ol>
<p><b>Javob:</b> $87^\circ 56'$.</p></div>
<div class="box ex"><b>8-misol.</b> Hisoblang: $115^\circ 8' 38'' - 113^\circ 21' 9''$.
<ol class="steps">
<li>Sekundlar: $38'' - 9'' = 29''$.</li>
<li>Minutlar: $8' - 21'$ — yetmaydi. $1^\circ$ qarz olamiz: $115^\circ 8' = 114^\circ 68'$. $68' - 21' = 47'$.</li>
<li>Graduslar: $114^\circ - 113^\circ = 1^\circ$.</li>
</ol>
<p><b>Javob:</b> $1^\circ 47' 29''$.</p></div>
<div class="box ex"><b>9-misol.</b> $\angle AOB = 120^\circ 38'$, $OC$ — uning bissektrisasi. $\angle AOC$ ni toping.
<ol class="steps">
<li>$120^\circ 38' : 2$ — graduslarni ikkiga bo'lamiz: $120^\circ : 2 = 60^\circ$.</li>
<li>Minutlarni ikkiga bo'lamiz: $38' : 2 = 19'$.</li>
</ol>
<p><b>Javob:</b> $60^\circ 19'$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $2{,}5^\circ$ ni "2 gradus 5 minut" deb o'qish. Aslida $0{,}5^\circ = 30'$, shuning uchun $2{,}5^\circ = 2^\circ 30'$. Minutlar o'nli kasr emas — ular 60 tadan sanaladi!</div>

<h3>Soat millari orasidagi burchak</h3>
<p>Burchak o'lchashni mashq qilish uchun eng yaxshi "asbob" — strelkali soat. Siferblat aylanasi ($360^\circ$) 12 ta teng bo'lakka bo'lingan, shuning uchun qo'shni ikki raqam orasidagi burchak $360^\circ : 12 = 30^\circ$.</p>
<figure class="fig"><svg viewBox="0 0 460 260" role="img" aria-label="Soat 5:00 da millar orasidagi burchak 150 gradus">
<circle cx="130" cy="130" r="105" fill="var(--soft)" fill-opacity="0.6" stroke="currentColor" stroke-width="3"/><line x1="182.5" y1="39.07" x2="176.5" y2="49.46" stroke="currentColor" stroke-width="2"/><text x="169" y="68.45" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">1</text><line x1="220.93" y1="77.5" x2="210.54" y2="83.5" stroke="currentColor" stroke-width="2"/><text x="197.55" y="97" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">2</text><line x1="235" y1="130" x2="223" y2="130" stroke="currentColor" stroke-width="2"/><text x="208" y="136" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">3</text><line x1="220.93" y1="182.5" x2="210.54" y2="176.5" stroke="currentColor" stroke-width="2"/><text x="197.55" y="175" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">4</text><line x1="182.5" y1="220.93" x2="176.5" y2="210.54" stroke="currentColor" stroke-width="2"/><text x="169" y="203.55" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">5</text><line x1="130" y1="235" x2="130" y2="223" stroke="currentColor" stroke-width="2"/><text x="130" y="214" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">6</text><line x1="77.5" y1="220.93" x2="83.5" y2="210.54" stroke="currentColor" stroke-width="2"/><text x="91" y="203.55" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">7</text><line x1="39.07" y1="182.5" x2="49.46" y2="176.5" stroke="currentColor" stroke-width="2"/><text x="62.45" y="175" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">8</text><line x1="25" y1="130" x2="37" y2="130" stroke="currentColor" stroke-width="2"/><text x="52" y="136" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">9</text><line x1="39.07" y1="77.5" x2="49.46" y2="83.5" stroke="currentColor" stroke-width="2"/><text x="62.45" y="97" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">10</text><line x1="77.5" y1="39.07" x2="83.5" y2="49.46" stroke="currentColor" stroke-width="2"/><text x="91" y="68.45" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">11</text><line x1="130" y1="25" x2="130" y2="37" stroke="currentColor" stroke-width="2"/><text x="130" y="58" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">12</text><path d="M130 130 L152.5 168.97 A45 45 0 0 0 130 85 Z" fill="var(--red)" fill-opacity="0.25" stroke="none"/><line x1="130" y1="130" x2="130" y2="45" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="130" y1="130" x2="160" y2="181.96" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><circle cx="130" cy="130" r="5" fill="currentColor"/><text x="158.98" y="128.24" text-anchor="middle" fill="var(--red)" font-size="14" font-weight="700">150°</text><text x="265" y="80" fill="currentColor" font-size="16">12 bo'lak → 360°</text><text x="265" y="115" fill="currentColor" font-size="16">1 bo'lak = 360° : 12 = 30°</text><text x="265" y="150" fill="currentColor" font-size="16">5:00 → 5 bo'lak</text><text x="265" y="185" fill="currentColor" font-size="17" font-weight="700">5 · 30° = 150°</text>
</svg><figcaption>Siferblatdagi qo'shni raqamlar orasidagi burchak $30^\circ$. Soat 5:00 da millar orasida 5 ta shunday bo'lak bor.</figcaption></figure>
<ul>
<li>Minut mili 60 minutda to'liq aylanadi: har minutda $360^\circ : 60 = 6^\circ$ buriladi.</li>
<li>Soat mili 12 soatda to'liq aylanadi: har soatda $30^\circ$, har minutda $30^\circ : 60 = 0{,}5^\circ$ buriladi.</li>
</ul>
<div class="box ex"><b>10-misol.</b> Soat millari orasidagi burchakni toping: a) 3:00; b) 6:00; c) 2:30.
<ol class="steps">
<li>a) 3:00 da millar orasida 3 ta bo'lak: $3 \cdot 30^\circ = 90^\circ$ (to'g'ri burchak).</li>
<li>b) 6:00 da 6 ta bo'lak: $6 \cdot 30^\circ = 180^\circ$ — yoyiq burchak.</li>
<li>c) 2:30 da minut mili 6 raqamida ($180^\circ$ da), soat mili esa 2 va 3 ning o'rtasida: $2 \cdot 30^\circ + 30 \cdot 0{,}5^\circ = 75^\circ$. Farq: $180^\circ - 75^\circ = 105^\circ$.</li>
</ol>
<p><b>Javob:</b> $90^\circ$; $180^\circ$; $105^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 2:30 da soat milini 2 raqamida deb hisoblash. Soat mili ham doim yurib turadi: yarim soatda u $15^\circ$ siljiydi.</div>

<h3>Burchak o'lchash asboblari tarixi</h3>
<div class="box fact"><b>Tarixdan.</b> Usturlob (astrolyabiya) — yulduzlar balandligini o'lchaydigan qadimiy burchak o'lchagich. Uning ixtirosi miloddan avvalgi II asrda yashagan yunon astronomi Gipparx nomi bilan bog'lanadi. Samarqanddagi Mirzo Ulug'bek rasadxonasida ulkan o'lchov asbobi — Faxriy sekstanti qurilgan edi; uning yer ostidagi qismi bugungacha saqlanib qolgan. Ulug'bek va uning shogirdlari 1018 ta yulduzning o'rnini katta aniqlikda o'lchab, "Ziji jadidi Ko'ragoniy" asarida keltirishgan.</div>
<p>Bugungi kunda yer o'lchovchilar <b>teodolit</b> deb ataladigan asbob bilan burchaklarni sekundgacha aniqlikda o'lchaydi. Kemalar va samolyotlar yo'nalishni gradusda belgilaydi: shimol — $0^\circ$, sharq — $90^\circ$, janub — $180^\circ$, g'arb — $270^\circ$. Telefonlardagi qiyalikni o'lchaydigan ilovalar ham burchakni gradusda ko'rsatadi.</p>

<h3>Xulosa</h3>
<ul>
<li><b>Burchak</b> — bir nuqtadan (uchdan) chiquvchi ikki nur (tomonlar). Yozuv: $\angle AOB$ — uch o'rtada.</li>
<li><b>Yoyiq burchak</b> — tomonlari bir-birini to'ldiruvchi nurlar; u $180^\circ$ ga teng.</li>
<li>Burchak tekislikni <b>ichki</b> va <b>tashqi</b> sohaga ajratadi.</li>
<li>Nurdan tanlangan yarimtekislikka berilgan burchakka teng <b>yagona</b> burchak qo'yish mumkin.</li>
<li>Burchaklar ustma-ust qo'yib yoki gradus o'lchovi orqali <b>taqqoslanadi</b>; teng burchaklar bir xil yoychalar bilan belgilanadi.</li>
<li><b>Bissektrisa</b> burchakni teng ikkiga bo'ladi: har bir bo'lak butun burchakning yarmi.</li>
<li>$1^\circ$ — yoyiq burchakning $\frac{1}{180}$ qismi; $1^\circ = 60'$, $1' = 60''$.</li>
<li>Burchak <b>transportir</b> bilan o'lchanadi: markaz — uchga, 0 — bir tomonga, to'g'ri shkalani tanlang.</li>
<li>$\angle AOB = \angle AOC + \angle COB$, agar $OC$ tomonlar orasidan o'tsa.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Uchi $P$ nuqtada bo'lgan, tomonlarida $R$ va $S$ nuqtalar olingan burchakni ikki xil yozing. $\angle PRS$ yozuvi shu burchakni bildiradimi?`,
      steps: String.raw`<ol class="steps"><li>Burchak yozuvida uch o'rtada turadi: $\angle RPS$ yoki $\angle SPR$.</li><li>$\angle PRS$ da o'rtada $R$ — bu uchi $R$ nuqtadagi boshqa burchak.</li></ol>`,
      a: String.raw`$\angle RPS = \angle SPR$; $\angle PRS$ — boshqa burchak` },
    { q: "$O$ nuqtadan $OA$, $OB$, $OC$, $OD$ nurlar shu tartibda chiqqan (barchasi bitta yoyiq burchak ichida). Chizmada nechta burchak bor? Ularni yozing.",
      steps: String.raw`<ol class="steps"><li>Har bir burchak — ikki nur jufti. 4 ta nurdan juftlar: $OA$ bilan — 3 ta, $OB$ bilan (yangi) — 2 ta, $OC$ bilan — 1 ta.</li><li>$3 + 2 + 1 = 6$: $\angle AOB$, $\angle AOC$, $\angle AOD$, $\angle BOC$, $\angle BOD$, $\angle COD$.</li></ol>`,
      a: "6 ta burchak" },
    { q: String.raw`Quyidagi tengliklar ma'noga egami? a) $\angle AOB = \angle BOA$; b) $\angle AOB = \angle ABO$.`,
      steps: String.raw`<ol class="steps"><li>a) $\angle AOB$ va $\angle BOA$ — bitta burchakning ikki xil yozuvi (uchi $O$, tomonlari $OA$, $OB$). Tenglik doim to'g'ri.</li><li>b) $\angle ABO$ ning uchi $B$ — bu butunlay boshqa burchak. Ular faqat tasodifan teng bo'lishi mumkin, umumiy holda bu tenglik to'g'ri emas.</li></ol>`,
      a: "a) ha, doim; b) yo'q (boshqa burchak)" },
    { q: String.raw`$\angle AOB = 120^\circ$, $OC$ — uning bissektrisasi. $\angle AOC$ ni toping. $OM$ — $\angle AOC$ ning bissektrisasi bo'lsa, $\angle MOB$ nechaga teng?`,
      steps: String.raw`<ol class="steps"><li>$\angle AOC = 120^\circ : 2 = 60^\circ$.</li><li>$\angle AOM = \angle MOC = 60^\circ : 2 = 30^\circ$.</li><li>$OC$ nur $\angle MOB$ ichida: $\angle MOB = \angle MOC + \angle COB = 30^\circ + 60^\circ = 90^\circ$.</li></ol>`,
      a: String.raw`$60^\circ$; $90^\circ$` },
    { q: String.raw`$OC$ nur $\angle AOB$ tomonlari orasidan o'tadi. $\angle AOB = 108^\circ$, $\angle BOC = 68^\circ$. $\angle AOC$ ni toping va bu burchaklarni daftaringizda transportir bilan chizing.`,
      steps: String.raw`<ol class="steps"><li>$\angle AOC = \angle AOB - \angle BOC = 108^\circ - 68^\circ = 40^\circ$.</li><li>Chizish: $OA$ nurni chizing, transportir bilan $40^\circ$ ni o'lchab $OC$ ni, so'ng $OA$ dan $108^\circ$ ni o'lchab $OB$ ni o'tkazing.</li><li>Tekshiruv: transportirni $OC$ ga qo'ysangiz, $\angle COB$ $68^\circ$ chiqishi kerak.</li></ol>`,
      a: String.raw`$\angle AOC = 40^\circ$` },
    { q: String.raw`$\angle AOD = 105^\circ 45'$. $OB$ va $OC$ nurlar uning ichida ($OA$, $OB$, $OC$, $OD$ tartibda), $\angle AOB = 25^\circ$, $\angle COD = 30^\circ$. $\angle BOC = x$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Qo'shish qoidasi: $25^\circ + x + 30^\circ = 105^\circ 45'$.</li><li>$x = 105^\circ 45' - 55^\circ = 50^\circ 45'$.</li></ol>`,
      a: String.raw`$x = 50^\circ 45'$` },
    { q: String.raw`Hisoblang: a) $34^\circ 18' + 53^\circ 38'$; b) $15^\circ 8' 38'' + 113^\circ 21' 9''$; c) $115^\circ 8' 38'' - 113^\circ 21' 9''$.`,
      steps: String.raw`<ol class="steps"><li>a) $87^\circ 56'$.</li><li>b) Sekundlar: $38'' + 9'' = 47''$; minutlar: $8' + 21' = 29'$; graduslar: $15^\circ + 113^\circ = 128^\circ$. Natija: $128^\circ 29' 47''$.</li><li>c) $38'' - 9'' = 29''$; $8' - 21'$ yetmaydi, $1^\circ$ qarz: $68' - 21' = 47'$; $114^\circ - 113^\circ = 1^\circ$. Natija: $1^\circ 47' 29''$.</li></ol>`,
      a: String.raw`a) $87^\circ 56'$; b) $128^\circ 29' 47''$; c) $1^\circ 47' 29''$` },
    { q: String.raw`Agar a) $\angle AOE = 20^\circ$, $\angle EOB = 40^\circ$, $\angle AOB = 60^\circ$; b) $\angle AOE = 80^\circ$, $\angle EOB = 120^\circ$; c) $\angle AOE > \angle AOB$ bo'lsa, $OE$ nur $\angle AOB$ tomonlari orasidan o'tishi mumkinmi?`,
      steps: String.raw`<ol class="steps"><li>a) $20^\circ + 40^\circ = 60^\circ = \angle AOB$ — qo'shish qoidasi bajariladi, $OE$ tomonlar orasidan o'tishi mumkin (ha).</li><li>b) $OE$ ichida bo'lsa, $\angle AOB = 80^\circ + 120^\circ = 200^\circ$ bo'lardi, bu esa yoyiq burchakdan ($180^\circ$) katta — mumkin emas (yo'q).</li><li>c) Ichki nur ajratgan bo'lak butun burchakdan kichik bo'ladi. $\angle AOE > \angle AOB$ bo'lsa, $OE$ ichida emas (yo'q).</li></ol>`,
      a: "a) ha; b) yo'q; c) yo'q" },
    { q: String.raw`Chizmada $\angle ABC = \angle DBE$ ($BA$, $BC$, $BD$, $BE$ nurlar shu tartibda). $\angle ABD = \angle CBE$ ekanini isbotlang. $\angle ABC = 35^\circ$, $\angle CBD = 50^\circ$ bo'lsa, $\angle CBE$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle ABD = \angle ABC + \angle CBD$, $\angle CBE = \angle CBD + \angle DBE$.</li><li>$\angle ABC = \angle DBE$ bo'lgani uchun o'ng tomonlar teng, demak $\angle ABD = \angle CBE$.</li><li>$\angle CBE = 50^\circ + 35^\circ = 85^\circ$.</li></ol>`,
      a: String.raw`$\angle CBE = 85^\circ$` },
    { q: "Soat millari orasidagi burchakni toping: a) 5:00; b) 9:00; c) 4:30.",
      steps: String.raw`<ol class="steps"><li>Qo'shni raqamlar orasi $30^\circ$. a) 5:00 — 5 bo'lak: $150^\circ$.</li><li>b) 9:00 — 9 bo'lak, ya'ni $270^\circ$; kichik burchak $360^\circ - 270^\circ = 90^\circ$.</li><li>c) Minut mili 6 da ($180^\circ$), soat mili $4 \cdot 30^\circ + 30 \cdot 0{,}5^\circ = 135^\circ$ da. Farq: $180^\circ - 135^\circ = 45^\circ$.</li></ol>`,
      a: String.raw`a) $150^\circ$; b) $90^\circ$; c) $45^\circ$` },
    { q: String.raw`Daftaringizda $OB$ nur chizing va unga ikki xil yarimtekislikka $50^\circ$ li burchak qo'ying. Nechta shunday burchak hosil bo'ldi? Ular orasidagi $\angle A_1OA_2$ nechaga teng?`,
      steps: String.raw`<ol class="steps"><li>Transportir asosini $OB$ ga, markazini $O$ ga qo'yib, 50 belgisiga $A_1$ nuqta qo'yamiz va $OA_1$ nurni o'tkazamiz.</li><li>Transportirni ag'darib (pastki yarimtekislikka) xuddi shunday $OA_2$ ni o'tkazamiz.</li><li>Har bir yarimtekislikda bittadan — jami 2 ta burchak: $\angle A_1OB = \angle A_2OB = 50^\circ$.</li><li>$OB$ nur $\angle A_1OA_2$ ichida, shuning uchun $\angle A_1OA_2 = 50^\circ + 50^\circ = 100^\circ$.</li></ol>`,
      a: String.raw`2 ta burchak; $\angle A_1OA_2 = 100^\circ$` }
  ],
  homework: [
    { q: "Yoyiq burchak necha gradusga teng?", a: ["180", "180°"] },
    { q: String.raw`$1^\circ$ necha minutga teng?`, a: ["60", "60'"] },
    { q: "$1'$ (bir minut) necha sekundga teng?", a: ["60", "60''"] },
    { q: String.raw`$1^\circ$ necha sekundga teng?`, a: ["3600"], hint: "Avval gradusni minutga, keyin minutni sekundga aylantiring." },
    { q: String.raw`$2^\circ 15'$ necha minut?`, a: ["135"] },
    { q: "$150'$ necha gradus? Javobni o'nli kasr bilan yozing (masalan 1,5).", a: ["2.5", "2,5", "5/2"] },
    { q: String.raw`$0{,}25^\circ$ necha minut?`, a: ["15"] },
    { q: String.raw`$\angle AOB = 86^\circ$, $OC$ — uning bissektrisasi. $\angle AOC$ necha gradus?`, a: ["43", "43°"] },
    { q: String.raw`$OK$ — $\angle MON$ ning bissektrisasi, $\angle MOK = 37^\circ$. $\angle MON$ necha gradus?`, a: ["74", "74°"] },
    { q: String.raw`$OC$ nur $\angle AOB$ tomonlari orasidan o'tadi, $\angle AOC = 45^\circ$, $\angle COB = 30^\circ$. $\angle AOB$ ni toping.`, a: ["75", "75°"] },
    { q: String.raw`$OC$ nur $\angle AOB$ ichida, $\angle AOB = 130^\circ$, $\angle AOC = 85^\circ$. $\angle COB$ ni toping.`, a: ["45", "45°"] },
    { q: String.raw`$OT$ nur $\angle ROS$ tomonlari orasidan o'tadi. $\angle ROT = 37^\circ$, $\angle ROS = 98^\circ$. $\angle TOS$ ni toping.`, a: ["61", "61°"] },
    { q: String.raw`$AOB$ — yoyiq burchak, $OC$ nur uning ichida, $\angle AOC = 64^\circ$. $\angle COB$ ni toping.`, a: ["116", "116°"], hint: "Yoyiq burchak necha gradus ekanini eslang." },
    { q: "Transportirda burchakning bir tomoni 20 belgisidan, ikkinchisi shu shkalaning 95 belgisidan o'tadi. Burchak necha gradus?", a: ["75", "75°"] },
    { q: String.raw`Hisoblang: $34^\circ 18' + 53^\circ 38'$. Javobni gradus va minutni nuqtali vergul bilan ajratib yozing (masalan $12^\circ 5'$ uchun: 12;5).`, a: ["87;56", "87°56'", "87°56′"] },
    { q: String.raw`Hisoblang: $47^\circ 35' + 22^\circ 40'$. Javobni "gradus;minut" ko'rinishida yozing (masalan 12;5).`, a: ["70;15", "70°15'", "70°15′"], hint: "Minutlar yig'indisi 60 dan oshsa, 60 minutni 1 gradusga aylantiring." },
    { q: String.raw`Hisoblang: $90^\circ - 37^\circ 25'$. Javobni "gradus;minut" ko'rinishida yozing (masalan 12;5).`, a: ["52;35", "52°35'", "52°35′"], hint: String.raw`$90^\circ = 89^\circ 60'$ deb yozib oling.` },
    { q: String.raw`$75^\circ$ li burchakning bissektrisasi uni qanday burchaklarga ajratadi? Bitta bo'lakni "gradus;minut" ko'rinishida yozing (masalan 12;5).`, a: ["37;30", "37°30'", "37°30′", "37.5"] },
    { q: String.raw`$OC$ — $\angle AOB$ ning bissektrisasi, $\angle AOC = 38^\circ 45'$. $\angle AOB$ ni "gradus;minut" ko'rinishida yozing (masalan 12;5).`, a: ["77;30", "77°30'", "77°30′"] },
    { q: String.raw`$\angle P = 0{,}5^\circ$, $\angle Q = 30'$. Bu burchaklar tengmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`$OA$, $OB$, $OC$, $OD$ nurlar shu tartibda joylashgan: $\angle AOB = 20^\circ$, $\angle BOC = 35^\circ$, $\angle COD = 40^\circ$. $\angle AOD$ ni toping.`, a: ["95", "95°"] },
    { q: String.raw`$BA$, $BC$, $BD$, $BE$ nurlar shu tartibda, $\angle ABC = \angle DBE = 35^\circ$, $\angle CBD = 50^\circ$. $\angle ABE$ ni toping.`, a: ["120", "120°"] },
    { q: String.raw`Yoyiq burchak $AOB$ ichidan $OC$ nur o'tkazilgan, $\angle AOC : \angle COB = 2 : 3$. Kichik burchakni toping.`, a: ["72", "72°"], hint: "Yoyiq burchakni $2 + 3 = 5$ ta teng bo'lakka bo'ling." },
    { q: String.raw`$OC$ nur $\angle AOB$ ichida, $\angle AOB = 130^\circ$, $\angle AOC$ burchak $\angle COB$ dan $40^\circ$ katta. $\angle COB$ ni toping.`, a: ["45", "45°"] },
    { q: String.raw`$\angle AOE = 80^\circ$, $\angle EOB = 120^\circ$, $\angle AOB = 40^\circ$. $OE$ nur $\angle AOB$ tomonlari orasidan o'tadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: "Strelkali soat 2:00 ni ko'rsatmoqda. Soat va minut millari orasidagi burchak necha gradus?", a: ["60", "60°"] },
    { q: "Soat 11:00 da soat va minut millari orasidagi (kichik) burchak necha gradus?", a: ["30", "30°"] },
    { q: "Minut mili 20 minutda necha gradusga buriladi?", a: ["120", "120°"], hint: String.raw`Minut mili 60 minutda $360^\circ$ ga buriladi.` },
    { q: "Soat mili 20 minutda necha gradusga buriladi?", a: ["10", "10°"], hint: String.raw`Soat mili 1 soatda $30^\circ$ ga buriladi.` },
    { q: String.raw`Yer o'z o'qi atrofida 24 soatda $360^\circ$ ga aylanadi. 8 soatda necha gradusga aylanadi?`, a: ["120", "120°"] },
    { q: String.raw`Yer o'z o'qi atrofida 24 soatda $360^\circ$ ga aylanadi. Necha soatda u $90^\circ$ ga buriladi?`, a: ["6", "6 soat"] },
    { q: "Pitsa markazidan o'tuvchi to'g'ri kesimlar bilan 8 ta teng bo'lakka bo'lindi. Har bir bo'lakning uchidagi burchak necha gradus?", a: ["45", "45°"] },
    { q: "Charxpalakda 10 ta kabina bir xil oraliqda joylashgan. Markazdan qo'shni ikki kabinaga o'tkazilgan nurlar orasidagi burchak necha gradus?", a: ["36", "36°"] },
    { q: String.raw`Mayoq chirog'i 15 sekundda to'liq ($360^\circ$) aylanadi. U 1 sekundda necha gradusga buriladi?`, a: ["24", "24°"] },
    { q: String.raw`Robot har buyruqda o'ngga $45^\circ$ buriladi. Boshlang'ich yo'nalishiga birinchi marta qaytishi uchun nechta buyruq kerak?`, a: ["8", "8 ta"] },
    { q: "* Soat 2:30 da soat va minut millari orasidagi burchak necha gradus?", a: ["105", "105°"], hint: String.raw`Soat mili ham yurib turadi: yarim soatda u $15^\circ$ siljiydi.` },
    { q: "* Soat 7:20 da soat va minut millari orasidagi burchak necha gradus?", a: ["100", "100°"] },
    { q: String.raw`* $\angle AOB = 140^\circ$, $OC$ nur uning ichida. $OM$ — $\angle AOC$ ning, $ON$ — $\angle COB$ ning bissektrisasi. $\angle MON$ ni toping.`, a: ["70", "70°"], hint: String.raw`$\angle MOC$ va $\angle CON$ — mos burchaklarning yarmlari.` },
    { q: "* Yoyiq burchakning uchidan uning ichiga 4 ta nur o'tkazildi va natijada yoyiq burchak teng burchaklarga bo'lindi. Shu teng burchaklardan biri necha gradus?", a: ["36", "36°"] },
    { q: "* Bir nuqtadan bitta yarimtekislikda 6 ta nur chiqqan (ikkitasi bir to'g'ri chiziqda yotuvchi to'ldiruvchi nurlar, qolgan 4 tasi ular orasida). Jami nechta burchak hosil bo'ladi (yoyiq burchak bilan birga)?", a: ["15", "15 ta"], hint: "Har bir burchak — ikkita nur jufti. Juftlarni sanang." }
  ],
  test: [
    { q: "Uchi $O$ nuqtada, tomonlari $OA$ va $OB$ bo'lgan burchakning to'g'ri yozuvi qaysi?", o: [String.raw`$\angle OAB$`, String.raw`$\angle ABO$`, String.raw`$\angle AOB$`, String.raw`$\angle OBA$`], c: 2, e: String.raw`Burchak yozuvida uch har doim o'rtada turadi: $\angle AOB$ (yoki $\angle BOA$).` },
    { q: "Yoyiq burchak necha gradusga teng?", o: [String.raw`$180^\circ$`, String.raw`$90^\circ$`, String.raw`$360^\circ$`, String.raw`$100^\circ$`], c: 0, e: String.raw`Yoyiq burchakning tomonlari bitta to'g'ri chiziqni hosil qiladi; u $180^\circ$ ga teng. $1^\circ$ — uning $\frac{1}{180}$ qismi.` },
    { q: String.raw`$1^\circ$ necha minutga teng?`, o: ["$100'$", "$60'$", "$10'$", "$3600'$"], c: 1, e: String.raw`$1^\circ = 60'$, $1' = 60''$. $3600$ — bu $1^\circ$ dagi sekundlar soni.` },
    { q: String.raw`$\angle AOB = 96^\circ$, $OC$ — uning bissektrisasi. $\angle AOC$ = ?`, o: [String.raw`$192^\circ$`, String.raw`$46^\circ$`, String.raw`$84^\circ$`, String.raw`$48^\circ$`], c: 3, e: String.raw`Bissektrisa burchakni teng ikkiga bo'ladi: $96^\circ : 2 = 48^\circ$.` },
    { q: String.raw`$OC$ nur $\angle AOB$ tomonlari orasidan o'tadi. $\angle AOB = 115^\circ$, $\angle AOC = 70^\circ$. $\angle COB$ = ?`, o: [String.raw`$45^\circ$`, String.raw`$185^\circ$`, String.raw`$55^\circ$`, String.raw`$35^\circ$`], c: 0, e: String.raw`$\angle COB = \angle AOB - \angle AOC = 115^\circ - 70^\circ = 45^\circ$.` },
    { q: String.raw`Hisoblang: $25^\circ 40' + 34^\circ 35'$.`, o: [String.raw`$59^\circ 75'$`, String.raw`$60^\circ 15'$`, String.raw`$60^\circ 75'$`, String.raw`$59^\circ 15'$`], c: 1, e: String.raw`$25^\circ + 34^\circ = 59^\circ$, $40' + 35' = 75' = 1^\circ 15'$. Jami: $60^\circ 15'$.` },
    { q: "Transportirda burchakning bir tomoni 30 belgisidan, ikkinchisi o'sha shkalaning 110 belgisidan o'tadi. Burchak necha gradus?", o: [String.raw`$140^\circ$`, String.raw`$110^\circ$`, String.raw`$80^\circ$`, String.raw`$70^\circ$`], c: 2, e: String.raw`Burchak — ikki belgi orasidagi farq: $110^\circ - 30^\circ = 80^\circ$.` },
    { q: "Soat 8:00 ni ko'rsatmoqda. Soat va minut millari orasidagi (kichik) burchak necha gradus?", o: [String.raw`$240^\circ$`, String.raw`$80^\circ$`, String.raw`$160^\circ$`, String.raw`$120^\circ$`], c: 3, e: String.raw`8 bo'lak $\cdot\ 30^\circ = 240^\circ$, kichik burchak esa $360^\circ - 240^\circ = 120^\circ$ (8 dan 12 gacha 4 bo'lak).` },
    { q: String.raw`Yer o'z o'qi atrofida 24 soatda $360^\circ$ ga aylanadi. 5 soatda necha gradusga aylanadi?`, o: [String.raw`$72^\circ$`, String.raw`$75^\circ$`, String.raw`$60^\circ$`, String.raw`$120^\circ$`], c: 1, e: String.raw`1 soatda $360^\circ : 24 = 15^\circ$, 5 soatda $5 \cdot 15^\circ = 75^\circ$.` },
    { q: String.raw`$OC$ nur $\angle AOB = 150^\circ$ ichida, $\angle AOC : \angle COB = 2 : 3$. $\angle AOC$ = ?`, o: [String.raw`$90^\circ$`, String.raw`$75^\circ$`, String.raw`$60^\circ$`, String.raw`$50^\circ$`], c: 2, e: String.raw`$2 + 3 = 5$ bo'lak, 1 bo'lak $= 150^\circ : 5 = 30^\circ$; $\angle AOC = 2 \cdot 30^\circ = 60^\circ$.` }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Burchak. Burchaklarni taqqoslash va o'lchash\" mavzusi, 29–37-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — burchak ta'rifi.",
    "A. V. Pogorelov. \"Geometriya 7–9\" darsligi — burchaklarni o'lchash va qo'yish aksiomalari.",
    "Britannica ensiklopediyasi — \"Astrolabe\", \"Ulugh Beg\" va \"Degree (angle)\" maqolalari."
  ]
};
