// 41-dars: Konus, silindr, prizma, piramida
export default {
  n: 41,
  title: "Konus, silindr, prizma, piramida",
  book: "M6-2, 75–77",
  goals: [
    "Bu darsdan keyin siz konus, silindr, prizma va piramidani bir-biridan ajrata olasiz va atrofdagi narsalarning shaklini to'g'ri nomlaysiz.",
    "Bu darsdan keyin siz fazoviy jismning yoqlari, qirralari va uchlarini ko'rsata olasiz hamda ularni sanay olasiz.",
    "Bu darsdan keyin siz prizma va piramidani asosiga qarab nomlaysiz (uchburchakli, to'rtburchakli, oltiburchakli ...) va ularning yoq, qirra, uch sonlarini formula bilan topasiz.",
    "Bu darsdan keyin siz Eyler formulasi $U - Q + Y = 2$ yordamida jismning noma'lum elementlar sonini topa olasiz.",
    "Bu darsdan keyin siz sim karkas uzunligi, silindr asosining aylanasi va yon sirti kabi hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Tekis shakldan fazoviy jismga: uchinchi o'lcham qo'shiladi</h3>
<p>Shu paytgacha biz asosan <b>tekis shakllar</b> bilan ishladik: kvadrat, uchburchak, doira, trapetsiya. Ular qog'oz varag'ida to'liq joylashadi — ularning faqat <b>uzunligi</b> va <b>eni</b> bor. Ammo atrofimizdagi narsalar — quti, banka, muzqaymoq noni, chodir — qog'ozga sig'maydi: ularning yana bitta o'lchami, <b>balandligi</b> (yoki qalinligi) bor. Bunday narsalarning matematik nusxasi <b>fazoviy jism</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> Fazoning sirt bilan chegaralangan qismi <b>fazoviy jism</b> deyiladi. Fazoviy jismning uchta o'lchami bor: uzunlik, en va balandlik. Shuning uchun uni ba'zan <b>uch o'lchamli</b> shakl deb ham atashadi.</div>
<p>Oldingi darslarda ikkita fazoviy jism bilan tanishgan edik: <b>kub</b> va <b>kuboid</b> (to'g'ri burchakli parallelepiped). Kubning 6 ta yog'i — teng kvadratlar, kuboidning 6 ta yog'i — to'g'ri to'rtburchaklar (ulardan ikkitasi kvadrat bo'lishi ham mumkin). Bugun yana to'rtta muhim jism bilan tanishamiz: <b>silindr</b>, <b>konus</b>, <b>prizma</b> va <b>piramida</b>.</p>
<p>Jismlarni tasvirlash va solishtirish uchun avval uchta asosiy so'zni o'rganib olamiz. Ular kub misolida juda yaxshi ko'rinadi.</p>
<div class="box def"><b>Ta'rif.</b> Jismni chegaralab turgan yassi ko'pburchaklar uning <b>yoqlari</b> deyiladi. Ikki yoq tutashgan kesma <b>qirra</b> deyiladi. Bir nechta qirra uchrashgan nuqta jismning <b>uchi</b> deyiladi.</div>
<p>Kubda: <b>6 ta yoq</b> (oltita kvadrat), <b>12 ta qirra</b> (pastda 4 ta, tepada 4 ta, tik turgan 4 ta) va <b>8 ta uch</b> (pastda 4 ta, tepada 4 ta). Kuboidda ham xuddi shunday: 6 yoq, 12 qirra, 8 uch. Bu darsda yoqlar sonini $Y$, qirralar sonini $Q$, uchlar sonini $U$ harfi bilan belgilaymiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Yassi yuzalar — <b>yoqlar</b>, ularning "choklari" — <b>qirralar</b>, "burchak nuqtalari" — <b>uchlar</b>. Yoq — bu yuza, qirra — bu kesma, uch — bu nuqta. Ularni chalkashtirmang.</div>
<p>Ba'zi jismlarning sirti yassi emas, balki <b>egri</b> bo'ladi (masalan, bankaning yon tomoni yoki to'p). Egri sirt yoq hisoblanmaydi. Shuning uchun jismlarni ikki katta guruhga ajratish mumkin:</p>
<ul>
<li><b>Ko'pyoqlar</b> — barcha yoqlari yassi ko'pburchak bo'lgan jismlar: kub, kuboid, prizma, piramida.</li>
<li><b>Aylanish jismlari</b> — egri sirtga ega jismlar: silindr, konus, shar. Ularni tekis shaklni o'q atrofida aylantirib hosil qilish mumkin.</li>
</ul>

<h3>Silindr — ikkita doira asos va egri yon sirt</h3>
<p>Konserva bankasi, qalam ushlagich stakan, qahva idishi, quvur bo'lagi, sham, batareyka — bularning barchasi <b>silindr</b> shaklida. Darslikda aytilganidek, silindr <b>ikkita yassi asos va egri yon sirtdan</b> iborat.</p>
<div class="box def"><b>Ta'rif.</b> <b>Silindr</b> — ikkita teng va parallel doira (asoslar) hamda ularni tutashtiruvchi egri yon sirtdan iborat fazoviy jism. Asos doirasining radiusi silindrning <b>radiusi</b> ($r$), asoslar orasidagi masofa silindrning <b>balandligi</b> ($h$) deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Silindr va konus: asoslari, yon sirti, radiusi, balandligi va konus uchi belgilangan">
<ellipse cx="140" cy="60" rx="80" ry="22" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/>
<line x1="60" y1="60" x2="60" y2="230" stroke="currentColor" stroke-width="2.5"/>
<line x1="220" y1="60" x2="220" y2="230" stroke="currentColor" stroke-width="2.5"/>
<path d="M60,230 A80,22 0 0 0 220,230" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M60,230 A80,22 0 0 1 220,230" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="140" y1="230" x2="220" y2="230" stroke="var(--red)" stroke-width="2.5"/>
<circle cx="140" cy="230" r="3.5" fill="var(--red)"/>
<text x="180" y="222" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">r</text>
<line x1="245" y1="60" x2="245" y2="230" stroke="var(--blue2)" stroke-width="2.5"/>
<text x="258" y="150" fill="var(--blue2)" font-size="18" font-weight="700">h</text>
<text x="140" y="66" fill="currentColor" font-size="16" text-anchor="middle">asos</text>
<text x="140" y="150" fill="currentColor" font-size="16" text-anchor="middle">yon sirt</text>
<text x="140" y="280" fill="currentColor" font-size="16" text-anchor="middle">asos (pastki)</text>
<text x="140" y="22" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle">Silindr</text>
<path d="M330,230 L410,50 L490,230" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M330,230 A80,22 0 0 0 490,230" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M330,230 A80,22 0 0 1 490,230" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="410" y1="50" x2="410" y2="230" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="5 5"/>
<line x1="410" y1="230" x2="490" y2="230" stroke="var(--red)" stroke-width="2.5"/>
<circle cx="410" cy="50" r="4.5" fill="var(--red)"/>
<text x="430" y="48" fill="var(--red)" font-size="16" font-weight="700">uchi</text>
<text x="420" y="160" fill="var(--blue2)" font-size="18" font-weight="700">h</text>
<text x="452" y="222" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">r</text>
<text x="486" y="140" fill="currentColor" font-size="16">yon sirt</text>
<text x="410" y="280" fill="currentColor" font-size="16" text-anchor="middle">asos (doira)</text>
<text x="410" y="22" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle">Konus</text>
</svg><figcaption>Chapda — silindr: ikki asos va egri yon sirt. O'ngda — konus: bitta asos, egri yon sirt va uch. Ko'rinmaydigan chiziqlar shtrix bilan chizilgan.</figcaption></figure>
<p>Silindrning muhim xususiyatlari:</p>
<ul>
<li>Uning <b>2 ta yassi asosi</b> bor, ikkalasi ham bir xil doira.</li>
<li><b>Yon sirti egri</b>: silindrni stol ustida yonboshlatib qo'ysangiz, u dumalaydi. Tik qo'ysangiz, qulamay turadi.</li>
<li>Silindrning <b>uchi yo'q</b> va to'g'ri chiziqli qirrasi ham yo'q. Asoslarning chegarasi — ikkita <b>aylana</b>.</li>
<li>Silindrni gorizontal kesib ko'rsangiz (kolbasani kesgandek), har doim asosga teng doira chiqadi.</li>
</ul>
<p>Silindrning <b>yon sirtini</b> qaychi bilan tik chiziq bo'ylab kesib, yoyib yuborsak, u <b>to'g'ri to'rtburchakka</b> aylanadi. Buni konserva bankasining qog'oz yorlig'ida tekshirish oson: yorliqni ochsangiz, to'g'ri to'rtburchak chiqadi. Bu to'rtburchakning bir tomoni silindr balandligiga ($h$), ikkinchi tomoni esa asos <b>aylanasining uzunligiga</b> teng, chunki yorliq bankani bir marta to'liq aylanib chiqadi.</p>
<div class="box rule"><b>Qoida.</b> Silindr yon sirtining yoyilmasi — tomonlari $C = 2\pi r$ va $h$ bo'lgan to'g'ri to'rtburchak. Demak, yon sirt yuzi: $$S_{\text{yon}} = 2\pi r \cdot h.$$</div>
<figure class="fig"><svg viewBox="0 0 560 345" role="img" aria-label="Silindr yoyilmasi: to'g'ri to'rtburchak va ikkita doira">
<circle cx="280" cy="60" r="51" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/>
<rect x="120" y="111" width="320" height="120" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="280" cy="282" r="51" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/>
<line x1="280" y1="60" x2="331" y2="60" stroke="var(--red)" stroke-width="2.5"/>
<text x="305" y="52" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">r</text>
<text x="280" y="176" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">uzunligi 2πr</text>
<text x="458" y="176" fill="var(--blue2)" font-size="20" font-weight="800">h</text>
<text x="60" y="66" fill="currentColor" font-size="16">yuqori asos</text>
<text x="60" y="288" fill="currentColor" font-size="16">pastki asos</text>
<text x="20" y="176" fill="currentColor" font-size="16">yon sirt</text>
</svg><figcaption>Silindrning yoyilmasi: ikkita teng doira va bitta to'g'ri to'rtburchak. To'rtburchakning uzunligi asos aylanasining uzunligiga ($2\pi r$) teng.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> Konserva bankasining asos radiusi 5 sm, balandligi 12 sm. Uning yorlig'i (yon sirti) qanday o'lchamdagi to'g'ri to'rtburchak bo'ladi va uning yuzi qancha? $\pi = 3{,}14$ deb oling.
<ol class="steps">
<li>Yorliqning uzunligi asos aylanasining uzunligiga teng: $C = 2\pi r = 2 \cdot 3{,}14 \cdot 5 = 31{,}4$ sm.</li>
<li>Yorliqning eni bankaning balandligiga teng: $h = 12$ sm.</li>
<li>Yuzi: $S = 31{,}4 \cdot 12 = 376{,}8$ $\text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $31{,}4$ sm $\times$ 12 sm o'lchamli to'g'ri to'rtburchak, yuzi $376{,}8$ $\text{sm}^2$.</p></div>

<h3>Konus — bitta doira asos, egri yon sirt va bitta uch</h3>
<p>Muzqaymoq noni, bayram qalpog'i, yo'l harakati konusi (to'q sariq "tirgak"), voronka — bular <b>konus</b> shaklida. Darslik ta'rificha, konus <b>bitta yassi asos va egri yon sirtdan</b> iborat.</p>
<div class="box def"><b>Ta'rif.</b> <b>Konus</b> — asosi doira bo'lgan, yon sirti egri bo'lib, bitta nuqtada — <b>konus uchida</b> tugaydigan fazoviy jism. Uchdan asos markaziga tushirilgan perpendikulyar kesma konusning <b>balandligi</b> deyiladi.</div>
<ul>
<li>Konusning <b>1 ta yassi asosi</b> (doira) va <b>1 ta egri yon sirti</b> bor.</li>
<li>Konusning <b>1 ta uchi</b> bor. To'g'ri chiziqli qirrasi yo'q; asos chegarasi — aylana.</li>
<li>Konusni gorizontal kesib borsak, kesimlar doira bo'ladi, lekin uchga yaqinlashgan sari ular kichrayadi.</li>
<li>Yonboshlatib qo'yilgan konus to'g'ri chiziq bo'ylab emas, <b>doira bo'ylab</b> dumalaydi — uchi esa joyida qoladi. Uyda qalpoq yoki stakan bilan sinab ko'ring!</li>
</ul>
<p>Konusni to'g'ri burchakli uchburchakni bir kateti atrofida aylantirib hosil qilish mumkin, silindrni esa to'g'ri to'rtburchakni bir tomoni atrofida aylantirib. Shuning uchun ular <b>aylanish jismlari</b> deyiladi.</p>
<div class="box ex"><b>2-misol.</b> Bayram qalpog'ining (konus) asos radiusi 9 sm. Qalpoqning pastki chetiga bezak tasma tikilmoqchi. Necha santimetr tasma kerak? $\pi = 3{,}14$ deb oling.
<ol class="steps">
<li>Qalpoqning cheti — konus asosining aylanasi.</li>
<li>Aylana uzunligi: $C = 2\pi r = 2 \cdot 3{,}14 \cdot 9 = 56{,}52$ sm.</li>
</ol>
<p><b>Javob:</b> $56{,}52$ sm tasma kerak.</p></div>

<h3>Prizma — ikkita teng ko'pburchak asos va to'g'ri to'rtburchak yon yoqlar</h3>
<p>Endi barcha yoqlari yassi bo'lgan jismlarga o'tamiz. Darslikda aytilishicha, <b>prizmaning ikki asosi teng ko'pburchaklardan iborat, prizmaning barcha yoqlari yassi bo'ladi</b>.</p>
<div class="box def"><b>Ta'rif.</b> <b>Prizma</b> — ikkita teng va parallel ko'pburchak (<b>asoslar</b>) hamda ularning mos tomonlarini tutashtiruvchi <b>yon yoqlardan</b> iborat ko'pyoq. Biz o'rganadigan (to'g'ri) prizmalarda yon yoqlar to'g'ri to'rtburchak bo'ladi. Asoslarni tutashtiruvchi qirralar <b>yon qirralar</b> deyiladi.</div>
<p>Prizma <b>asosining shakliga qarab</b> nomlanadi:</p>
<ul>
<li>asosi uchburchak — <b>uchburchakli prizma</b> (masalan, tog' chodiri, Toblerone shokoladi qutisi, ba'zi pishloq bo'laklari);</li>
<li>asosi to'rtburchak — <b>to'rtburchakli prizma</b> (kub va kuboid ham shunday prizmalar!);</li>
<li>asosi beshburchak — <b>beshburchakli prizma</b>;</li>
<li>asosi oltiburchak — <b>oltiburchakli prizma</b> (oddiy qalam, yong'oq kalit uchun gayka, asalari uyasi katakchalari).</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Kub va kuboid — prizma! Ularning har qanday ikki qarama-qarshi yog'ini asos deb olish mumkin: asoslar teng to'rtburchaklar, qolgan to'rtta yoq — to'g'ri to'rtburchaklar. Darslikdagi savolga javob ham shu: "Kub va kuboid ham prizma, chunki ularning ikki qarama-qarshi yog'i teng ko'pburchak, qolgan yoqlari to'g'ri to'rtburchak".</div>
<figure class="fig"><svg viewBox="0 0 560 290" role="img" aria-label="Uchburchakli prizma va to'rtburchakli piramida; yoq, qirra va uch ko'rsatilgan">
<polygon points="60,240 180,240 110,140" fill="var(--soft)" stroke="none"/>
<line x1="60" y1="240" x2="180" y2="240" stroke="currentColor" stroke-width="2.5"/>
<line x1="180" y1="240" x2="110" y2="140" stroke="currentColor" stroke-width="2.5"/>
<line x1="110" y1="140" x2="60" y2="240" stroke="currentColor" stroke-width="2.5"/>
<line x1="110" y1="140" x2="220" y2="90" stroke="currentColor" stroke-width="2.5"/>
<line x1="180" y1="240" x2="290" y2="190" stroke="currentColor" stroke-width="2.5"/>
<line x1="220" y1="90" x2="290" y2="190" stroke="currentColor" stroke-width="2.5"/>
<line x1="60" y1="240" x2="170" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="170" y1="190" x2="290" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="170" y1="190" x2="220" y2="90" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="220" cy="90" r="5" fill="var(--red)"/>
<text x="232" y="84" fill="var(--red)" font-size="16" font-weight="700">uch</text>
<text x="116" y="226" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">asos</text>
<text x="252" y="150" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">qirra</text>
<text x="150" y="275" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">Uchburchakli prizma</text>
<polygon points="340,250 470,250 430,50" fill="var(--soft)" stroke="none"/>
<line x1="340" y1="250" x2="470" y2="250" stroke="currentColor" stroke-width="2.5"/>
<line x1="470" y1="250" x2="520" y2="200" stroke="currentColor" stroke-width="2.5"/>
<line x1="430" y1="50" x2="340" y2="250" stroke="currentColor" stroke-width="2.5"/>
<line x1="430" y1="50" x2="470" y2="250" stroke="currentColor" stroke-width="2.5"/>
<line x1="430" y1="50" x2="520" y2="200" stroke="currentColor" stroke-width="2.5"/>
<line x1="520" y1="200" x2="390" y2="200" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="390" y1="200" x2="340" y2="250" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<line x1="430" y1="50" x2="390" y2="200" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="430" cy="50" r="5" fill="var(--red)"/>
<text x="444" y="44" fill="var(--red)" font-size="16" font-weight="700">uchi</text>
<text x="413" y="200" fill="currentColor" font-size="15" font-weight="700" text-anchor="middle">yon yoq</text>
<text x="430" y="275" fill="currentColor" font-size="17" font-weight="800" text-anchor="middle">To'rtburchakli piramida</text>
</svg><figcaption>Chapda — uchburchakli prizma: ikki asosi teng uchburchak, uchta yon yog'i to'g'ri to'rtburchak. O'ngda — asosi kvadrat bo'lgan piramida: to'rtta yon yog'i uchburchak, ular bitta uchda uchrashadi. Ko'rinmaydigan qirralar shtrix bilan.</figcaption></figure>

<h3>Prizmaning yoq, qirra va uchlarini sanash — formula bilan</h3>
<p>Asosi $n$-burchak bo'lgan prizmani olaylik ($n$ — asosning burchaklari, ya'ni tomonlari soni). Sanashni "qavatma-qavat" bajaramiz:</p>
<ul>
<li><b>Yoqlar:</b> 2 ta asos va har bir asos tomoniga bittadan yon yoq, ya'ni $n$ ta yon yoq. Jami $Y = n + 2$.</li>
<li><b>Qirralar:</b> pastki asosda $n$ ta, yuqori asosda $n$ ta, ularni tutashtiruvchi yon qirralar yana $n$ ta. Jami $Q = 3n$.</li>
<li><b>Uchlar:</b> pastki asosda $n$ ta, yuqorida $n$ ta. Jami $U = 2n$.</li>
</ul>
<div class="box rule"><b>Qoida.</b> Asosi $n$-burchak bo'lgan prizmada: $$Y = n + 2, \qquad Q = 3n, \qquad U = 2n.$$</div>
<p>Kub bilan tekshiramiz: kubning asosi kvadrat, $n = 4$. $Y = 4 + 2 = 6$, $Q = 3 \cdot 4 = 12$, $U = 2 \cdot 4 = 8$. Hammasi to'g'ri!</p>
<div class="box ex"><b>3-misol.</b> Oltiburchakli prizma (qalam shakli) nechta yoq, qirra va uchga ega?
<ol class="steps">
<li>Asos — oltiburchak, demak $n = 6$.</li>
<li>Yoqlar: $Y = 6 + 2 = 8$ (6 ta yon yoq va 2 ta asos).</li>
<li>Qirralar: $Q = 3 \cdot 6 = 18$.</li>
<li>Uchlar: $U = 2 \cdot 6 = 12$.</li>
</ol>
<p><b>Javob:</b> 8 ta yoq, 18 ta qirra, 12 ta uch.</p></div>
<div class="box ex"><b>4-misol.</b> Prizmaning 21 ta qirrasi bor. Uning asosi necha burchakli? Prizmaning nechta yog'i va nechta uchi bor?
<ol class="steps">
<li>Prizmada $Q = 3n$, demak $3n = 21$, $n = 21 : 3 = 7$. Asos — yettiburchak.</li>
<li>Yoqlar: $Y = 7 + 2 = 9$.</li>
<li>Uchlar: $U = 2 \cdot 7 = 14$.</li>
</ol>
<p><b>Javob:</b> yettiburchakli prizma; 9 ta yoq, 14 ta uch.</p></div>

<h3>Piramida — bitta ko'pburchak asos va bitta uchda uchrashuvchi uchburchaklar</h3>
<p>Misrdagi qadimiy piramidalar, Parijdagi Luvr muzeyining shisha piramidasi, ba'zi chodirlar va tom tepalari — <b>piramida</b> shaklida. Darslikdagi ta'rif: piramida <b>bitta yassi asos va uchburchaklardan iborat qiya yoqlardan</b> iborat; barcha uchburchaklarning umumiy uchi <b>piramidaning uchi</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Piramida</b> — bitta ko'pburchak (<b>asos</b>) va umumiy uchga ega bo'lgan uchburchak shaklidagi <b>yon yoqlardan</b> iborat ko'pyoq. Uchni asos uchlari bilan tutashtiruvchi qirralar <b>yon qirralar</b> deyiladi.</div>
<p>Piramida ham <b>asosiga qarab</b> nomlanadi. Darslikda uchta misol bor:</p>
<table class="tbl">
<tr><th>Asosi</th><th>Yon yoqlari</th><th>Nomi</th></tr>
<tr><td>uchburchak</td><td>3 ta uchburchak</td><td>uchburchakli piramida</td></tr>
<tr><td>kvadrat</td><td>4 ta uchburchak</td><td>to'rtburchakli (kvadrat asosli) piramida</td></tr>
<tr><td>trapetsiya</td><td>4 ta uchburchak</td><td>to'rtburchakli piramida</td></tr>
<tr><td>oltiburchak</td><td>6 ta uchburchak</td><td>oltiburchakli piramida</td></tr>
</table>
<p>Piramidaning asosi <b>istalgan ko'pburchak</b> bo'lishi mumkin. Uchburchakli piramidaning qiziq xususiyati bor: uning barcha 4 ta yog'i uchburchak, shuning uchun uni istalgan yog'i bilan stolga qo'yish mumkin — qaysi yoq asos bo'lsa, o'shanisi asos. Bunday piramidaning boshqa nomi — <b>tetraedr</b> ("to'rt yoqli").</p>
<p>Endi asosi $n$-burchak bo'lgan piramidani sanaymiz:</p>
<ul>
<li><b>Yoqlar:</b> 1 ta asos va $n$ ta yon yoq (asosning har bir tomoniga bittadan uchburchak). $Y = n + 1$.</li>
<li><b>Qirralar:</b> asosda $n$ ta, uchdan asos uchlariga $n$ ta yon qirra. $Q = 2n$.</li>
<li><b>Uchlar:</b> asosda $n$ ta va tepada 1 ta. $U = n + 1$.</li>
</ul>
<div class="box rule"><b>Qoida.</b> Asosi $n$-burchak bo'lgan piramidada: $$Y = n + 1, \qquad Q = 2n, \qquad U = n + 1.$$ Piramidada yoqlar soni har doim uchlar soniga teng!</div>
<div class="box ex"><b>5-misol.</b> Misr piramidasi kvadrat asosli. Uning nechta yog'i, qirrasi va uchi bor?
<ol class="steps">
<li>Asos — kvadrat, $n = 4$.</li>
<li>$Y = 4 + 1 = 5$ (1 ta kvadrat asos va 4 ta uchburchak).</li>
<li>$Q = 2 \cdot 4 = 8$ (asosda 4 ta, yon qirralar 4 ta).</li>
<li>$U = 4 + 1 = 5$ (asosda 4 ta va tepada 1 ta).</li>
</ol>
<p><b>Javob:</b> 5 ta yoq, 8 ta qirra, 5 ta uch.</p></div>
<div class="box ex"><b>6-misol.</b> Piramidaning 10 ta yog'i bor. Uning asosi qanday ko'pburchak? Qirralari nechta?
<ol class="steps">
<li>$Y = n + 1 = 10$, demak $n = 9$. Asos — to'qqizburchak.</li>
<li>$Q = 2 \cdot 9 = 18$.</li>
</ol>
<p><b>Javob:</b> to'qqizburchakli piramida, 18 ta qirra.</p></div>

<h3>Prizma va piramida, silindr va konus — o'xshashlik va farqlar</h3>
<p>Darslik sizdan prizma va piramida o'rtasidagi o'xshashlik va farqlarni topishni so'raydi. Keling, barcha jismlarni bitta jadvalda solishtiramiz.</p>
<table class="tbl">
<tr><th>Jism</th><th>Yassi asoslar</th><th>Yon sirt</th><th>Uchi</th><th>Yoq / qirra / uch</th></tr>
<tr><td>Silindr</td><td>2 ta doira</td><td>egri</td><td>yo'q</td><td>yoq va qirra yo'q</td></tr>
<tr><td>Konus</td><td>1 ta doira</td><td>egri</td><td>1 ta</td><td>yoq va qirra yo'q</td></tr>
<tr><td>$n$-burchakli prizma</td><td>2 ta teng ko'pburchak</td><td>$n$ ta to'g'ri to'rtburchak</td><td>—</td><td>$n+2$ / $3n$ / $2n$</td></tr>
<tr><td>$n$-burchakli piramida</td><td>1 ta ko'pburchak</td><td>$n$ ta uchburchak</td><td>1 ta umumiy uch</td><td>$n+1$ / $2n$ / $n+1$</td></tr>
</table>
<ul>
<li><b>Prizma va piramida o'xshashligi:</b> ikkalasining ham barcha yoqlari yassi, ikkalasi ham asosiga qarab nomlanadi, asosi istalgan ko'pburchak bo'lishi mumkin.</li>
<li><b>Farqi:</b> prizmaning 2 ta asosi bor, yon yoqlari to'g'ri to'rtburchak; piramidaning 1 ta asosi bor, yon yoqlari uchburchak va ular bitta uchda uchrashadi.</li>
<li><b>Juftliklar:</b> silindr va prizma — "ikki asosli, tik devorli" jismlar; konus va piramida — "bir asosli, uchli" jismlar. Konusni asosi juda ko'p burchakli piramidaga, silindrni esa asosi juda ko'p burchakli prizmaga o'xshatish mumkin.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Prizmani yon yoqlari soniga qarab yoki "qanday yotganiga" qarab nomlash. Masalan, uchburchakli prizma to'g'ri to'rtburchak yog'i bilan stolda yotsa, ba'zilar uni "to'rtburchakli" deb ataydi. Noto'g'ri! Asos — bir-biriga teng va parallel bo'lgan <b>ikkita</b> yoq; jism qanday yotishidan qat'i nazar, prizma ana shu asos shakli bo'yicha nomlanadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Konusni piramida deb atash (yoki aksincha). Konusning asosi — <b>doira</b>, yon sirti <b>egri</b>; piramidaning asosi — <b>ko'pburchak</b>, yon yoqlari <b>yassi uchburchaklar</b>. Xuddi shunday, silindr prizma emas: uning yon sirti egri.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Qirralarni sanashda bir qirrani ikki marta sanash. Har bir qirra <b>ikkita</b> yoqqa tegishli. Shuning uchun "har bir yoqning tomonlarini qo'shib chiqish" qirralar sonini ikki baravar ko'p beradi: kubda $6 \cdot 4 = 24$, haqiqatda esa $24 : 2 = 12$ ta qirra.</div>

<h3>Eyler formulasi: uchlar − qirralar + yoqlar = 2</h3>
<p>Endi juda chiroyli bir sirni ochamiz. Jadvaldagi sonlarni bir solishtirib ko'ring:</p>
<table class="tbl">
<tr><th>Ko'pyoq</th><th>$U$</th><th>$Q$</th><th>$Y$</th><th>$U - Q + Y$</th></tr>
<tr><td>Kub</td><td>8</td><td>12</td><td>6</td><td>2</td></tr>
<tr><td>Uchburchakli prizma</td><td>6</td><td>9</td><td>5</td><td>2</td></tr>
<tr><td>Oltiburchakli prizma</td><td>12</td><td>18</td><td>8</td><td>2</td></tr>
<tr><td>Uchburchakli piramida</td><td>4</td><td>6</td><td>4</td><td>2</td></tr>
<tr><td>To'rtburchakli piramida</td><td>5</td><td>8</td><td>5</td><td>2</td></tr>
</table>
<div class="box rule"><b>Qoida (Eyler formulasi).</b> Har qanday qavariq ko'pyoqda $$U - Q + Y = 2,$$ ya'ni uchlar soni minus qirralar soni plyus yoqlar soni har doim 2 ga teng.</div>
<p>Formulani prizma uchun umumiy ko'rinishda tekshirish oson: $2n - 3n + (n + 2) = 2$. Piramida uchun: $(n + 1) - 2n + (n + 1) = 2$. Ajoyib!</p>
<div class="box ex"><b>7-misol.</b> Ko'pyoqning 12 ta uchi va 18 ta qirrasi bor. Uning nechta yog'i bor?
<ol class="steps">
<li>Eyler formulasi: $U - Q + Y = 2$.</li>
<li>$12 - 18 + Y = 2$, ya'ni $Y - 6 = 2$.</li>
<li>$Y = 8$.</li>
</ol>
<p><b>Javob:</b> 8 ta yoq (masalan, oltiburchakli prizma).</p></div>
<div class="box fact"><b>Tarixdan.</b> Bu formulani 1750-yillarda shveytsariyalik buyuk matematik <b>Leonard Eyler</b> e'lon qilgan. Undan ancha oldin fransuz olimi Rene Dekart ham shunga yaqin natijaga kelganini keyinroq topilgan qo'lyozmalari ko'rsatdi. Eyler formulasi "topologiya" deb ataladigan butun bir matematika sohasining boshlanishi bo'ldi.</div>

<h3>Hayotiy masalalar: sim karkas va yorliq</h3>
<p>Fazoviy jismlarning modelini ko'pincha simdan yasashadi — bunday model <b>karkas</b> deyiladi. Karkas faqat <b>qirralardan</b> iborat. Demak, karkas uchun kerak bo'ladigan sim uzunligi barcha qirralar uzunliklarining yig'indisiga teng.</p>
<div class="box ex"><b>8-misol.</b> Asosi tomoni 6 sm bo'lgan kvadrat, yon qirralari 9 sm bo'lgan piramida karkasini yasash uchun necha santimetr sim kerak?
<ol class="steps">
<li>Asosda 4 ta qirra, har biri 6 sm: $4 \cdot 6 = 24$ sm.</li>
<li>Yon qirralar 4 ta, har biri 9 sm: $4 \cdot 9 = 36$ sm.</li>
<li>Jami: $24 + 36 = 60$ sm.</li>
</ol>
<p><b>Javob:</b> 60 sm sim.</p></div>
<div class="box ex"><b>9-misol.</b> Uchburchakli prizmaning asosi tomonlari 3 sm, 4 sm va 5 sm bo'lgan uchburchak, yon qirralari 10 sm. Karkas uchun qancha sim kerak?
<ol class="steps">
<li>Bitta asos perimetri: $3 + 4 + 5 = 12$ sm. Ikki asos: $2 \cdot 12 = 24$ sm.</li>
<li>Yon qirralar: $3 \cdot 10 = 30$ sm.</li>
<li>Jami: $24 + 30 = 54$ sm.</li>
</ol>
<p><b>Javob:</b> 54 sm.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Prizma karkasi = 2 ta asos perimetri + (yon qirralar soni) $\times$ (yon qirra uzunligi). Piramida karkasi = asos perimetri + yon qirralar uzunliklari yig'indisi.</div>
<div class="box fact"><b>Hayotda.</b> Nega qalamlar ko'pincha oltiburchakli prizma shaklida? Silindr shaklidagi qalam stoldan oson dumalab tushadi, oltiburchakli esa yoqi ustida turib qoladi, qo'lda ham qulay ushlanadi. Asalarilar esa uyasini oltiburchakli prizma katakchalardan quradi: bunday katakchalar bir-biriga bo'shliqsiz zich joylashadi va eng kam mum sarflanadi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Misrdagi Xeops piramidasi qariyb 4500 yil oldin qurilgan, uning kvadrat asosining tomoni taxminan 230 m. U 3800 yildan ortiq vaqt davomida yer yuzidagi eng baland inshoot bo'lib turgan. Luvr muzeyining shisha piramidasi esa 1989-yilda qurilgan va uning ham asosi kvadrat.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Silindr</b>: 2 ta teng doira asos va egri yon sirt; uchi yo'q. Yon sirt yoyilmasi — $2\pi r \times h$ to'g'ri to'rtburchak.</li>
<li><b>Konus</b>: 1 ta doira asos, egri yon sirt va 1 ta uch.</li>
<li><b>Prizma</b>: 2 ta teng ko'pburchak asos, yon yoqlari to'g'ri to'rtburchaklar; asosi $n$-burchak bo'lsa $Y = n + 2$, $Q = 3n$, $U = 2n$. Kub va kuboid — to'rtburchakli prizmalar.</li>
<li><b>Piramida</b>: 1 ta ko'pburchak asos, yon yoqlari umumiy uchli uchburchaklar; $Y = n + 1$, $Q = 2n$, $U = n + 1$.</li>
<li>Prizma va piramida <b>asosiga qarab</b> nomlanadi.</li>
<li><b>Eyler formulasi:</b> $U - Q + Y = 2$.</li>
<li>Karkas uchun sim uzunligi = barcha qirralar uzunliklari yig'indisi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Quyidagi narsalar qaysi fazoviy jism shaklida? a) oddiy qalam; b) tennis to'plari solinadigan quvursimon quti; c) yo'l harakati konusi; d) Luvr muzeyining shisha binosi.`,
      steps: String.raw`<ol class="steps"><li>a) Qalamning ikki uchi bir xil oltiburchak, yon yoqlari to'g'ri to'rtburchaklar — <b>oltiburchakli prizma</b>.</li><li>b) Ikki asosi doira, yon sirti egri — <b>silindr</b>.</li><li>c) Asosi doira, yuqorida bitta uchga to'planadi — <b>konus</b>.</li><li>d) Asosi kvadrat, yon yoqlari uchburchaklar, bitta uchi bor — <b>to'rtburchakli piramida</b>.</li></ol>`,
      a: String.raw`a) prizma; b) silindr; c) konus; d) piramida`
    },
    {
      q: String.raw`Beshburchakli prizmaning yoqlari, qirralari va uchlari sonini toping.`,
      steps: String.raw`<ol class="steps"><li>$n = 5$.</li><li>$Y = n + 2 = 7$.</li><li>$Q = 3n = 15$.</li><li>$U = 2n = 10$.</li><li>Tekshiruv (Eyler): $10 - 15 + 7 = 2$ ✓.</li></ol>`,
      a: String.raw`7 ta yoq, 15 ta qirra, 10 ta uch`
    },
    {
      q: String.raw`Oltiburchakli piramidaning yoqlari, qirralari va uchlari sonini toping.`,
      steps: String.raw`<ol class="steps"><li>$n = 6$.</li><li>$Y = n + 1 = 7$ (6 ta uchburchak va 1 ta asos).</li><li>$Q = 2n = 12$.</li><li>$U = n + 1 = 7$.</li><li>Tekshiruv: $7 - 12 + 7 = 2$ ✓.</li></ol>`,
      a: String.raw`7 ta yoq, 12 ta qirra, 7 ta uch`
    },
    {
      q: String.raw`Prizmaning 24 ta uchi bor. Uning asosi necha burchakli? Nechta qirrasi va yog'i bor?`,
      steps: String.raw`<ol class="steps"><li>Prizmada $U = 2n$: $2n = 24$, $n = 12$.</li><li>$Q = 3 \cdot 12 = 36$.</li><li>$Y = 12 + 2 = 14$.</li></ol>`,
      a: String.raw`o'n ikki burchakli; 36 ta qirra, 14 ta yoq`
    },
    {
      q: String.raw`Piramidaning 16 ta qirrasi bor. Asosi necha burchakli? Uchlari nechta?`,
      steps: String.raw`<ol class="steps"><li>Piramidada $Q = 2n$: $2n = 16$, $n = 8$.</li><li>Asos — sakkizburchak.</li><li>$U = 8 + 1 = 9$.</li></ol>`,
      a: String.raw`sakkizburchak; 9 ta uch`
    },
    {
      q: String.raw`Konus va piramidaning ikkita o'xshashligini va ikkita farqini ayting.`,
      steps: String.raw`<ol class="steps"><li>O'xshashlik: ikkalasining ham <b>bitta</b> asosi bor.</li><li>O'xshashlik: ikkalasi ham yuqorida <b>bitta uchda</b> tugaydi.</li><li>Farq: konus asosi — doira, piramida asosi — ko'pburchak.</li><li>Farq: konusning yon sirti egri (qirrasi yo'q), piramidaning yon yoqlari yassi uchburchaklar (qirralari bor).</li></ol>`,
      a: String.raw`bitta asos va bitta uch — umumiy; asos (doira / ko'pburchak) va yon sirt (egri / yassi) — farqli`
    },
    {
      q: String.raw`Ko'pyoqning 7 ta yog'i va 15 ta qirrasi bor. Eyler formulasi yordamida uning uchlari sonini toping. Bu qanday jism bo'lishi mumkin?`,
      steps: String.raw`<ol class="steps"><li>$U - Q + Y = 2$: $U - 15 + 7 = 2$.</li><li>$U - 8 = 2$, $U = 10$.</li><li>Prizma uchun: $Q = 3n = 15$ bo'lsa $n = 5$, $U = 10$, $Y = 7$ — mos keladi.</li></ol>`,
      a: String.raw`10 ta uch; masalan, beshburchakli prizma`
    },
    {
      q: String.raw`Asosi tomoni 5 sm bo'lgan kvadrat, yon qirralari 7 sm bo'lgan piramida karkasi uchun necha santimetr sim kerak?`,
      steps: String.raw`<ol class="steps"><li>Asos qirralari: $4 \cdot 5 = 20$ sm.</li><li>Yon qirralar: $4 \cdot 7 = 28$ sm.</li><li>Jami: $20 + 28 = 48$ sm.</li></ol>`,
      a: String.raw`48 sm`
    },
    {
      q: String.raw`Silindrning asos radiusi 3 sm, balandligi 8 sm. Uning yon sirti yoyilmasi qanday to'g'ri to'rtburchak bo'ladi? Yon sirt yuzini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>Uzunligi — asos aylanasi: $2 \cdot 3{,}14 \cdot 3 = 18{,}84$ sm.</li><li>Eni — balandlik: 8 sm.</li><li>Yuzi: $18{,}84 \cdot 8 = 150{,}72$ $\text{sm}^2$.</li></ol>`,
      a: String.raw`$18{,}84$ sm $\times$ 8 sm; $150{,}72$ $\text{sm}^2$`
    },
    {
      q: String.raw`Daftaringizda katakli qog'ozda uchburchakli prizmani chizing: avval old asos uchburchagini, so'ng uni 3 katak o'ngga va 2 katak yuqoriga surib orqa asosni, keyin mos uchlarni tutashtiring. Ko'rinmaydigan qirralarni shtrix bilan chizing.`,
      steps: String.raw`<ol class="steps"><li>Old uchburchakni to'liq (yaxlit chiziq bilan) chizing.</li><li>Orqa uchburchakning uchlarini belgilang (har bir uch 3 katak o'ngga, 2 katak yuqoriga).</li><li>Mos uchlarni tutashtirib, 3 ta yon qirrani chizing.</li><li>Oldingi yoqlar ortida qolgan qirralar (orqa pastki chap uchdan chiquvchi 3 ta qirra) shtrix bo'lsin.</li><li><b>O'zingizni tekshiring:</b> rasmda 6 ta uch va 9 ta qirra bo'lishi kerak; shulardan 3 tasi shtrix.</li></ol>`,
      a: String.raw`6 ta uch, 9 ta qirra (3 tasi shtrix)`
    },
    {
      q: String.raw`Prizma va piramidaning har birida 10 tadan uch bor. Qaysi birining qirralari ko'p va nechtaga?`,
      steps: String.raw`<ol class="steps"><li>Prizma: $2n = 10$, $n = 5$, $Q = 15$.</li><li>Piramida: $n + 1 = 10$, $n = 9$, $Q = 18$.</li><li>Farq: $18 - 15 = 3$.</li></ol>`,
      a: String.raw`piramidaning qirralari 3 taga ko'p (18 va 15)`
    }
  ],
  homework: [
    { q: String.raw`Muzqaymoq noni qaysi fazoviy jism shaklida? Javobni bitta so'z bilan yozing (konus, silindr, prizma yoki piramida).`, a: ["konus"] },
    { q: String.raw`Konserva bankasi qaysi fazoviy jism shaklida? Javobni bitta so'z bilan yozing.`, a: ["silindr", "tsilindr"] },
    { q: String.raw`Asosi kvadrat, to'rtta yon yog'i uchburchak bo'lgan, yuqorida bitta uchga ega jism qanday ataladi? Bitta so'z bilan yozing.`, a: ["piramida"] },
    { q: String.raw`Ikki asosi teng uchburchaklar, uchta yon yog'i to'g'ri to'rtburchaklar bo'lgan jism qanday ataladi? Bitta so'z bilan yozing.`, a: ["prizma"] },
    { q: String.raw`Konusning nechta yassi asosi bor?`, a: ["1", "bitta"] },
    { q: String.raw`Silindrning nechta yassi asosi bor?`, a: ["2", "ikkita"] },
    { q: String.raw`Konusning nechta uchi bor?`, a: ["1", "bitta"] },
    { q: String.raw`Silindrning nechta uchi bor? (Uchi bo'lmasa, 0 deb yozing.)`, a: ["0", "yo'q", "yoq"] },
    { q: String.raw`Kub prizma bo'ladimi? Javob: ha yoki yo'q.`, a: ["ha"] },
    { q: String.raw`Konus piramida bo'ladimi? Javob: ha yoki yo'q.`, a: ["yo'q", "yoq"] },
    { q: String.raw`Uchburchakli prizmaning nechta yog'i bor?`, a: ["5"] },
    { q: String.raw`Uchburchakli prizmaning nechta qirrasi bor?`, a: ["9"] },
    { q: String.raw`Uchburchakli prizmaning nechta uchi bor?`, a: ["6"] },
    { q: String.raw`Kvadrat asosli piramidaning nechta yog'i bor?`, a: ["5"] },
    { q: String.raw`Kvadrat asosli piramidaning nechta qirrasi bor?`, a: ["8"] },
    { q: String.raw`Uchburchakli piramidaning nechta qirrasi bor?`, a: ["6"] },
    { q: String.raw`Oltiburchakli prizmaning nechta qirrasi bor?`, a: ["18"] },
    { q: String.raw`Oltiburchakli prizmaning nechta uchi bor?`, a: ["12"] },
    { q: String.raw`Beshburchakli piramidaning nechta yog'i bor?`, a: ["6"] },
    { q: String.raw`Beshburchakli piramidaning nechta qirrasi bor?`, a: ["10"] },
    { q: String.raw`Sakkizburchakli prizmaning nechta yog'i bor?`, a: ["10"] },
    { q: String.raw`Prizmaning 7 ta yog'i bor. Uning asosi necha burchakli? Faqat sonni yozing.`, a: ["5"] },
    { q: String.raw`Piramidaning 12 ta qirrasi bor. Uning asosi necha burchakli? Faqat sonni yozing.`, a: ["6"] },
    { q: String.raw`Prizmaning 20 ta uchi bor. Uning nechta qirrasi bor?`, a: ["30"] },
    { q: String.raw`Piramidaning 9 ta uchi bor. Uning nechta yog'i bor?`, a: ["9"] },
    { q: String.raw`Ko'pyoqning 8 ta uchi va 12 ta qirrasi bor. Eyler formulasi $U - Q + Y = 2$ dan foydalanib, yoqlari sonini toping.`, a: ["6"] },
    { q: String.raw`Ko'pyoqning 9 ta yog'i va 16 ta qirrasi bor. Uning nechta uchi bor?`, a: ["9"] },
    { q: String.raw`Silindr asosining radiusi 5 sm. Asos aylanasining uzunligini toping ($\pi = 3{,}14$ deb oling). Javobni santimetrda yozing.`, a: ["31.4", "31,4"] },
    { q: String.raw`Konus asosining diametri 10 sm. Asos yuzini toping ($\pi = 3{,}14$ deb oling). Javobni $\text{sm}^2$ da yozing.`, a: ["78.5", "78,5"] },
    { q: String.raw`Sim karkas: qirrasi 7 sm bo'lgan kub karkasi uchun necha santimetr sim kerak?`, a: ["84"] },
    { q: String.raw`Ali asosi tomoni 6 sm bo'lgan kvadrat, yon qirralari 9 sm bo'lgan piramida karkasini yasadi. U necha santimetr sim sarfladi?`, a: ["60"] },
    { q: String.raw`Uchburchakli prizmaning asosi tomonlari 3 sm, 4 sm va 5 sm bo'lgan uchburchak, yon qirralari 10 sm. Karkasi uchun necha santimetr sim kerak?`, a: ["54"] },
    { q: String.raw`Qalam — oltiburchakli prizma: asosining har bir tomoni 4 mm, uzunligi (yon qirrasi) 150 mm. Barcha qirralari uzunliklari yig'indisini millimetrda toping.`, a: ["948"] },
    { q: String.raw`Silindr shaklidagi bankaning asos radiusi 4 sm, balandligi 11 sm. Uning yon sirtini to'liq qoplaydigan yorliq yuzini toping ($\pi = 3{,}14$ deb oling). Javobni $\text{sm}^2$ da yozing.`, a: ["276.32", "276,32"] },
    { q: String.raw`Bayram qalpog'i konus shaklida, asos radiusi 9 sm. Qalpoq chetiga tikiladigan tasma uzunligini toping ($\pi = 3{,}14$ deb oling). Javobni santimetrda yozing.`, a: ["56.52", "56,52"] },
    { q: String.raw`Shokolad qutisi uchburchakli prizma shaklida: asosi tomoni 4 sm bo'lgan teng tomonli uchburchak, qutining uzunligi 20 sm. Uchta yon yog'ining (to'g'ri to'rtburchaklar) yuzlari yig'indisini toping. Javobni $\text{sm}^2$ da yozing.`, a: ["240"] },
    { q: String.raw`Chodir kvadrat asosli piramida shaklida. Pastki ramka tomoni 3 m, to'rtta yon qirrasi 2,5 m dan. Chodir karkasining barcha tayoqlari uzunligi necha metr?`, a: ["22"] },
    { q: String.raw`Misrdagi Xeops piramidasining asosi kvadrat, uning tomonini taxminan 230 m deb oling. Piramida asosining perimetri necha metr?`, a: ["920"] },
    { q: String.raw`⭐ Prizma va piramidaning har birida 18 tadan qirra bor. Ularning yoqlari sonlari yig'indisini toping.`, a: ["18"], hint: String.raw`Avval har birining asosi necha burchakli ekanini toping.` },
    { q: String.raw`⭐ Prizmaning yoqlari, qirralari va uchlari soni yig'indisi 50 ga teng. Uning asosi necha burchakli?`, a: ["8"], hint: String.raw`$(n + 2) + 3n + 2n$ ni soddalashtiring.` },
    { q: String.raw`⭐ Kubning bitta uchini arra bilan kesib tashlashdi; kesim joyida uchburchak yoq hosil bo'ldi. Hosil bo'lgan jismning nechta uchi bor?`, a: ["10"], hint: String.raw`Bitta uch yo'qoladi, kesim uchburchagining nechta uchi paydo bo'ladi?` },
    { q: String.raw`⭐ Ikkita bir xil kvadrat asosli piramidani asoslari bilan bir-biriga yopishtirib, yangi jism yasashdi. Uning nechta yog'i bor?`, a: ["8"], hint: String.raw`Yopishgan asoslar endi tashqarida ko'rinmaydi.` }
  ],
  test: [
    {
      q: String.raw`Bitta yassi doira asos, egri yon sirt va bitta uchga ega jism qaysi?`,
      o: [String.raw`Silindr`, String.raw`Konus`, String.raw`Piramida`, String.raw`Prizma`],
      c: 1,
      e: String.raw`Konusning bitta doira asosi, egri yon sirti va bitta uchi bor. Piramidaning ham uchi bor, lekin asosi ko'pburchak va yon yoqlari yassi.`
    },
    {
      q: String.raw`Silindrning nechta yassi asosi bor?`,
      o: [String.raw`1 ta`, String.raw`3 ta`, String.raw`2 ta`, String.raw`yo'q`],
      c: 2,
      e: String.raw`Silindr ikkita teng doira asos va egri yon sirtdan iborat.`
    },
    {
      q: String.raw`Uchburchakli piramidaning nechta yog'i bor?`,
      o: [String.raw`4 ta`, String.raw`3 ta`, String.raw`5 ta`, String.raw`6 ta`],
      c: 0,
      e: String.raw`$Y = n + 1 = 3 + 1 = 4$: 1 ta asos va 3 ta yon yoq. 3 — asosni unutish, 6 — qirralar soni.`
    },
    {
      q: String.raw`Beshburchakli prizmaning nechta qirrasi bor?`,
      o: [String.raw`10 ta`, String.raw`7 ta`, String.raw`12 ta`, String.raw`15 ta`],
      c: 3,
      e: String.raw`Prizmada $Q = 3n = 3 \cdot 5 = 15$. 10 — uchlar soni, 7 — yoqlar soni.`
    },
    {
      q: String.raw`Piramidaning 7 ta yog'i bor. Uning asosi qanday ko'pburchak?`,
      o: [String.raw`yettiburchak`, String.raw`oltiburchak`, String.raw`beshburchak`, String.raw`sakkizburchak`],
      c: 1,
      e: String.raw`$Y = n + 1 = 7$, demak $n = 6$ — oltiburchak. Yoqlardan biri asosning o'zi.`
    },
    {
      q: String.raw`Qaysi tasdiq <b>noto'g'ri</b>?`,
      o: [String.raw`Kub — to'rtburchakli prizma`, String.raw`Piramidaning yon yoqlari — uchburchaklar`, String.raw`Konusning yon sirti egri`, String.raw`Silindr — prizmaning bir turi`],
      c: 3,
      e: String.raw`Silindrning yon sirti egri, prizmaning barcha yoqlari esa yassi. Shuning uchun silindr prizma emas.`
    },
    {
      q: String.raw`Ko'pyoqning 12 ta uchi va 18 ta qirrasi bor. Uning nechta yog'i bor?`,
      o: [String.raw`6 ta`, String.raw`8 ta`, String.raw`10 ta`, String.raw`32 ta`],
      c: 1,
      e: String.raw`Eyler formulasi: $12 - 18 + Y = 2$, $Y = 8$.`
    },
    {
      q: String.raw`Asosi tomoni 6 sm bo'lgan teng tomonli uchburchak, yon qirralari 10 sm bo'lgan uchburchakli prizma karkasi uchun qancha sim kerak?`,
      o: [String.raw`48 sm`, String.raw`36 sm`, String.raw`66 sm`, String.raw`90 sm`],
      c: 2,
      e: String.raw`Ikki asos: $2 \cdot 3 \cdot 6 = 36$ sm, yon qirralar: $3 \cdot 10 = 30$ sm. Jami $66$ sm. 48 — bitta asosni hisoblash.`
    },
    {
      q: String.raw`Konserva bankasining asos radiusi 5 sm, balandligi 12 sm. Yorliq (yon sirt) yuzi qancha? $\pi = 3{,}14$ deb oling.`,
      o: [String.raw`$188{,}4$ $\text{sm}^2$`, String.raw`$942$ $\text{sm}^2$`, String.raw`$60$ $\text{sm}^2$`, String.raw`$376{,}8$ $\text{sm}^2$`],
      c: 3,
      e: String.raw`Yorliq — to'g'ri to'rtburchak: $2 \cdot 3{,}14 \cdot 5 = 31{,}4$ sm va 12 sm. Yuzi $31{,}4 \cdot 12 = 376{,}8$. 188,4 — 2 ni unutish, 942 — hajm.`
    },
    {
      q: String.raw`Prizma va piramidaning har birida 12 tadan uch bor. Piramidaning qirralari prizmanikidan nechta ko'p?`,
      o: [String.raw`4 ta`, String.raw`0 ta`, String.raw`6 ta`, String.raw`2 ta`],
      c: 0,
      e: String.raw`Prizma: $2n = 12$, $n = 6$, $Q = 18$. Piramida: $n + 1 = 12$, $n = 11$, $Q = 22$. Farq $22 - 18 = 4$.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Konus, silindr, prizma va piramida\" mavzusi, 75–77-betlar; \"Uch o'lchamli panjarada fazoviy jismlarni chizish\", 78–81-betlar.",
    "Matematika darsligi, 1-qism (M6-1) — aylana uzunligi va doira yuzi mavzulari.",
    "L. Euler. \"Elementa doctrinae solidorum\" (1758) — ko'pyoqlar uchun U - Q + Y = 2 formulasi.",
    "A. V. Pogorelov. \"Geometriya 10–11\". Moskva, Prosveshchenie — ko'pyoqlar va aylanish jismlari.",
    "Encyclopaedia Britannica: \"Euler's formula\" va \"Great Pyramid of Giza\" maqolalari."
  ]
};
