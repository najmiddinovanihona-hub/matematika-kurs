// 60-dars: Teng yonli uchburchak xossalari
export default {
  n: 60,
  title: "Teng yonli uchburchak xossalari",
  book: "G7, 82",
  goals: [
    "Bu darsdan keyin siz teng yonli uchburchakning yon tomonlari, asosi, uchi, asosdagi burchaklari va uchidagi burchagini rasmda ham, yozuvda ham aniq ko'rsata olasiz.",
    "Bu darsdan keyin siz teng yonli uchburchakning asosidagi burchaklari tengligini uchburchaklar tengligining 1-alomati yordamida isbotlay olasiz.",
    "Bu darsdan keyin siz uchidan chiqqan bissektrisa bir vaqtda mediana va balandlik ham bo'lishini tushuntira olasiz.",
    "Bu darsdan keyin siz perimetr, tomonlar va burchaklarga doir masalalarni bu xossalar yordamida yecha olasiz (shu jumladan «qaysi tomon asos?» degan ikki holatni ham).",
    "Bu darsdan keyin siz teng yonli uchburchakni hayotda — uy tomi, narvon, yelkan, ko'prik fermasida — taniy olasiz."
  ],
  theory: String.raw`
<h3>Teng yonli uchburchak — ikkita tomoni teng uchburchak</h3>
<p>O'tgan darslarda biz uchburchaklarni tomonlariga qarab uch turga ajratdik: <b>turli tomonli</b> (hamma tomonlari har xil), <b>teng yonli</b> (ikkita tomoni teng) va <b>teng tomonli</b> (uchala tomoni teng). Shuningdek, uchburchaklar tengligining <b>1-alomati</b>ni (TBT — «tomon, burchak, tomon») o'rgandik: agar bir uchburchakning ikki tomoni va ular orasidagi burchagi ikkinchi uchburchakning ikki tomoni va ular orasidagi burchagiga mos ravishda teng bo'lsa, bu uchburchaklar teng. Bugun shu alomatning birinchi katta «hosilasi» bilan tanishamiz — teng yonli uchburchakning ajoyib xossalarini isbotlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Ikkita tomoni teng bo'lgan uchburchak <b>teng yonli uchburchak</b> deyiladi. Teng tomonlar uning <b>yon tomonlari</b>, uchinchi tomoni esa <b>asosi</b> deyiladi. Asos qarshisida yotgan uch teng yonli uchburchakning <b>uchi</b> deb ataladi.</div>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="Teng yonli uchburchak ABC: yon tomonlari AB va AC, asosi BC, uchi A"><polygon points="230,45 100,250 360,250" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="100" y1="250" x2="360" y2="250" stroke="var(--red)" stroke-width="4"/><line x1="157.4" y1="142.7" x2="172.6" y2="152.3" stroke="currentColor" stroke-width="2"/><line x1="287.4" y1="152.3" x2="302.6" y2="142.7" stroke="currentColor" stroke-width="2"/><path d="M130 250 A30 30 0 0 0 116.1 224.7" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M330 250 A30 30 0 0 1 343.9 224.7" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M215 68.6 A28 28 0 0 0 245 68.6" fill="none" stroke="var(--red)" stroke-width="2"/><text x="230" y="32" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">A</text><text x="82.3" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">B</text><text x="377.7" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">C</text><text x="132" y="185" fill="currentColor" font-size="16" text-anchor="end">yon tomon</text><text x="328" y="185" fill="currentColor" font-size="16" text-anchor="start">yon tomon</text><text x="230" y="285" text-anchor="middle" fill="currentColor" font-size="17" >asos</text><text x="262" y="40" text-anchor="middle" fill="currentColor" font-size="16" >uchi</text></svg><figcaption>$AB = AC$ — yon tomonlar, $BC$ — asos, $A$ — uchi; $\angle B$ va $\angle C$ — asosdagi burchaklar.</figcaption></figure>
<p>Rasmda $\triangle ABC$ da $AB = AC$. Demak:</p>
<ul>
<li>$AB$ va $AC$ — <b>yon tomonlar</b> (rasmda bir xil chiziqcha bilan belgilangan);</li>
<li>$BC$ — <b>asos</b>;</li>
<li>$A$ — teng yonli uchburchakning <b>uchi</b>, $\angle A$ (ya'ni $\angle BAC$) — <b>uchidagi burchak</b>;</li>
<li>$\angle B$ va $\angle C$ — <b>asosdagi burchaklar</b> (ular asosga yopishgan).</li>
</ul>
<p>Diqqat: «asos» so'zi tomonning <b>pastda</b> joylashganini anglatmaydi! Uchburchakni qanday burib qo'ysak ham, asos — bu teng <b>bo'lmagan</b> uchinchi tomon. Masalan, $\triangle MNK$ da $MN = NK$ bo'lsa, teng tomonlarning umumiy uchi $N$ — bu uchburchakning uchi, asos esa $MK$, asosdagi burchaklar $\angle M$ va $\angle K$.</p>
<div class="box tip"><b>Eslab qoling.</b> Asosni topishning oson yo'li: teng tomonlarning <b>umumiy uchini</b> toping — bu teng yonli uchburchakning uchi. Uning qarshisidagi tomon — asos. Masalan, $AB = BC$ bo'lsa, umumiy harf $B$: uchi $B$, asos $AC$, asosdagi burchaklar $\angle A$ va $\angle C$.</div>
<p>Teng tomonli uchburchak ham teng yonli uchburchakning xususiy holi: uning istalgan ikki tomoni teng, shuning uchun istalgan tomonini asos deb olish mumkin.</p>

<h3>Perimetr: ikki yon tomon va asos</h3>
<p>Uchburchakning perimetri — uchala tomoni uzunliklari yig'indisi. Teng yonli uchburchakda ikki tomon bir xil bo'lgani uchun formula ixchamlashadi. Yon tomonni $a$, asosni $b$ bilan belgilasak:</p>
<p>$$P = a + a + b = 2a + b.$$</p>
<p>Bu formuladan teskari masalalar ham chiqadi: perimetr va asos ma'lum bo'lsa, yon tomon $a = (P - b) : 2$; perimetr va yon tomon ma'lum bo'lsa, asos $b = P - 2a$. Teng tomonli uchburchakda esa $P = 3a$, $a = P : 3$.</p>
<div class="box ex"><b>1-misol.</b> Teng yonli uchburchakning yon tomoni $7$ sm, asosi $4$ sm. Perimetrini toping.
<ol class="steps"><li>Yon tomonlar ikkita: $2 \cdot 7 = 14$ sm.</li><li>Asosni qo'shamiz: $14 + 4 = 18$ sm.</li></ol>
<p><b>Javob:</b> $P = 18$ sm.</p></div>
<div class="box ex"><b>2-misol.</b> Teng yonli uchburchakning perimetri $40$ sm, asosi $12$ sm. Yon tomonini toping.
<ol class="steps"><li>Ikki yon tomon birgalikda: $40 - 12 = 28$ sm.</li><li>Bitta yon tomon: $28 : 2 = 14$ sm.</li><li>Tekshiruv: $14 + 14 + 12 = 40$ — to'g'ri.</li></ol>
<p><b>Javob:</b> yon tomon $14$ sm.</p></div>
<div class="box ex"><b>3-misol</b> (darslikdagi masala). Teng yonli uchburchakning asosi yon tomonidan $3$ sm katta, lekin yon tomonlarining yig'indisidan $5$ sm kichik. Uchburchakning tomonlarini toping.
<ol class="steps"><li>Yon tomonni $x$ sm deb olamiz. U holda asos $x + 3$ sm.</li><li>Yon tomonlar yig'indisi $2x$, asos undan $5$ sm kichik: asos $= 2x - 5$.</li><li>Asosning ikki ifodasini tenglaymiz: $x + 3 = 2x - 5$, bundan $x = 8$.</li><li>Asos: $8 + 3 = 11$ sm. Tekshiruv: $2 \cdot 8 - 5 = 11$ — to'g'ri.</li></ol>
<p><b>Javob:</b> tomonlari $8$ sm, $8$ sm va $11$ sm.</p></div>

<h3>Tajriba: qog'ozdan uchburchak kesib, buklab ko'ramiz</h3>
<p>Isbotdan oldin kichik tajriba qilaylik. Qog'ozdan teng yonli uchburchak kesib oling (masalan, yon tomonlari $10$ sm, asosi $6$ sm). Uni shunday buklangki, $B$ uch $C$ uchga tushsin, buklash chizig'i esa $A$ uchdan o'tsin. Nima ko'ramiz?</p>
<ul>
<li>uchburchakning ikki yarmi bir-birining ustiga <b>aynan</b> tushadi;</li>
<li>$\angle B$ burchak $\angle C$ burchak ustiga tushadi — demak, ular teng;</li>
<li>buklash chizig'i asosni teng ikkiga bo'ladi va asos bilan to'g'ri burchak hosil qiladi;</li>
<li>buklash chizig'i $\angle A$ ni ham teng ikkiga bo'ladi.</li>
</ul>
<p>Transportir bilan o'lchab ko'rsangiz ham shunga ishonch hosil qilasiz. Lekin geometriyada bir nechta tajriba hali <b>isbot emas</b>: biz chizgan uchburchaklar ozgina, dunyoda esa teng yonli uchburchaklar cheksiz ko'p. «Barcha teng yonli uchburchaklar uchun ham shundaymi?» degan savolga faqat mantiqiy isbot javob beradi. Quyida aynan shu tajriba natijalarini ikki teorema sifatida isbotlaymiz.</p>

<h3>1-teorema: teng yonli uchburchakning asosidagi burchaklari teng</h3>
<div class="box rule"><b>Teorema.</b> Teng yonli uchburchakning asosidagi burchaklari teng.<br>Berilgan: $\triangle ABC$, $AB = AC$. Isbotlash kerak: $\angle B = \angle C$.</div>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="AL bissektrisa ABC uchburchakni ABL va ACL uchburchaklarga ajratadi"><polygon points="230,45 100,250 230,250" fill="var(--soft)" stroke="none"/><polygon points="230,45 230,250 360,250" fill="var(--blue2)" fill-opacity="0.3" stroke="none"/><polygon points="230,45 100,250 360,250" fill="none" stroke="currentColor" stroke-width="2"/><line x1="230" y1="45" x2="230" y2="250" stroke="var(--red)" stroke-width="2.5"/><line x1="157.4" y1="142.7" x2="172.6" y2="152.3" stroke="currentColor" stroke-width="2"/><line x1="287.4" y1="152.3" x2="302.6" y2="142.7" stroke="currentColor" stroke-width="2"/><path d="M208.6 78.8 A40 40 0 0 0 230 85" fill="none" stroke="currentColor" stroke-width="2"/><path d="M230 91 A46 46 0 0 0 254.6 83.8" fill="none" stroke="currentColor" stroke-width="2"/><text x="212.7" y="110.8" text-anchor="middle" fill="currentColor" font-size="16" >1</text><text x="248.4" y="114.7" text-anchor="middle" fill="currentColor" font-size="16" >2</text><path d="M128 250 A28 28 0 0 0 115 226.4" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M332 250 A28 28 0 0 1 345 226.4" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="230" y="32" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">A</text><text x="82.3" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">B</text><text x="377.7" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">C</text><text x="230" y="276" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">L</text></svg><figcaption>$AB = AC$, $\angle 1 = \angle 2$, $AL$ — umumiy tomon. Demak, $\triangle ABL = \triangle ACL$ va $\angle B = \angle C$.</figcaption></figure>
<p><b>Isbot.</b> Uchburchakning $A$ uchidan $AL$ bissektrisani o'tkazamiz ($L$ — bissektrisaning $BC$ asos bilan kesishgan nuqtasi). Bissektrisa $\angle A$ ni ikkita teng burchakka bo'ladi: $\angle 1 = \angle 2$. Endi $ABL$ va $ACL$ uchburchaklarni taqqoslaymiz:</p>
<ol>
<li>$AB = AC$ — shartga ko'ra (uchburchak teng yonli);</li>
<li>$\angle 1 = \angle 2$ — chunki $AL$ bissektrisa;</li>
<li>$AL$ — ikkala uchburchak uchun <b>umumiy tomon</b>.</li>
</ol>
<p>Demak, $ABL$ uchburchakning ikki tomoni ($AB$, $AL$) va ular orasidagi burchagi ($\angle 1$) $ACL$ uchburchakning ikki tomoni ($AC$, $AL$) va ular orasidagi burchagiga ($\angle 2$) mos ravishda teng. Uchburchaklar tengligining <b>1-alomati</b>ga (TBT) ko'ra $\triangle ABL = \triangle ACL$.</p>
<p>Teng uchburchaklarning mos burchaklari teng. $\angle B$ va $\angle C$ — mos burchaklar (ular teng tomonlar $AL$ qarshisida yotadi). Demak, $\angle B = \angle C$. <b>Teorema isbotlandi.</b></p>
<div class="box tip"><b>Eslab qoling.</b> Teng yonli uchburchakda asosdagi burchaklardan birini bilsangiz, ikkinchisini ham bilasiz: ular teng. Masalan, $AB = AC$ va $\angle B = 47^\circ$ bo'lsa, $\angle C = 47^\circ$. Uchidagi burchak $\angle A$ esa, odatda, ulardan farq qiladi — uni boshqa yo'l bilan topish kerak.</div>
<div class="box ex"><b>4-misol.</b> $\triangle ABC$ da $AB = BC$, $\angle A = 52^\circ$. $\angle C$ ni toping.
<ol class="steps"><li>Teng tomonlar $AB$ va $BC$ ning umumiy uchi — $B$. Demak, $B$ — uchi, $AC$ — asos.</li><li>Asosdagi burchaklar: $\angle A$ va $\angle C$. Teoremaga ko'ra ular teng.</li></ol>
<p><b>Javob:</b> $\angle C = 52^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> $\triangle ABC$ da $AB = AC$, $\angle B = (3x + 10)^\circ$, $\angle C = (5x - 20)^\circ$. $x$ ni va $\angle B$ ni toping.
<ol class="steps"><li>$AB = AC$, demak $\angle B$ va $\angle C$ — asosdagi burchaklar, ular teng: $3x + 10 = 5x - 20$.</li><li>$30 = 2x$, $x = 15$.</li><li>$\angle B = 3 \cdot 15 + 10 = 55^\circ$. Tekshiruv: $\angle C = 5 \cdot 15 - 20 = 55^\circ$.</li></ol>
<p><b>Javob:</b> $x = 15$, $\angle B = 55^\circ$.</p></div>

<h3>Natijalar: teng tomonli uchburchak va tashqi burchaklar</h3>
<p>Isbotlangan teoremadan darhol bir nechta foydali xulosalar kelib chiqadi.</p>
<div class="box rule"><b>1-natija.</b> Teng tomonli uchburchakning barcha burchaklari teng.</div>
<p><b>Isbot.</b> $\triangle ABC$ da $AB = BC = CA$ bo'lsin. $AB = AC$ bo'lgani uchun $BC$ ni asos deb qarasak, $\angle B = \angle C$. $AB = BC$ bo'lgani uchun $AC$ ni asos deb qarasak, $\angle A = \angle C$. Demak, $\angle A = \angle B = \angle C$. (Har bir burchak necha gradus ekanini keyingi darslarda bilib olamiz.)</p>
<p><b>Tashqi burchaklar.</b> Asosni ikki tomonga davom ettiramiz: $B$ dan chapga $D$ nuqtagacha, $C$ dan o'ngga $E$ nuqtagacha. $\angle ABD$ burchak $\angle ABC$ ga <b>qo'shni</b> (ularning yig'indisi $180^\circ$), xuddi shunday $\angle ACE$ burchak $\angle ACB$ ga qo'shni. Bunday burchaklarni uchburchakning <b>tashqi burchaklari</b> deb atashadi.</p>
<figure class="fig"><svg viewBox="0 0 460 290" role="img" aria-label="Teng yonli uchburchakning asosidagi tashqi burchaklari"><line x1="40" y1="230" x2="420" y2="230" stroke="var(--line)" stroke-width="2"/><polygon points="230,25 130,230 330,230" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="171.9" y1="123.5" x2="188.1" y2="131.4" stroke="currentColor" stroke-width="2"/><line x1="271.9" y1="131.4" x2="288.1" y2="123.5" stroke="currentColor" stroke-width="2"/><path d="M156 230 A26 26 0 0 0 141.4 206.6" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M304 230 A26 26 0 0 1 318.6 206.6" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M100 230 A30 30 0 0 1 143.2 203" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M360 230 A30 30 0 0 0 316.8 203" fill="none" stroke="var(--red)" stroke-width="3"/><text x="172.4" y="209.8" text-anchor="middle" fill="currentColor" font-size="15" >64°</text><text x="287.6" y="209.8" text-anchor="middle" fill="currentColor" font-size="15" >64°</text><text x="101.4" y="190.5" text-anchor="middle" font-size="15" fill="var(--red)">116°</text><text x="358.6" y="190.5" text-anchor="middle" fill="var(--red)" font-size="15" >116°</text><text x="230" y="10" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">A</text><text x="134" y="256" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">B</text><text x="326" y="256" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">C</text><text x="40" y="256" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">D</text><text x="420" y="256" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">E</text></svg><figcaption>$\angle ABD$ va $\angle ACE$ — asosdagi tashqi burchaklar. $\angle B = \angle C = 64^\circ$ bo'lsa, ikkalasi ham $180^\circ - 64^\circ = 116^\circ$.</figcaption></figure>
<div class="box rule"><b>2-natija.</b> Teng yonli uchburchakning asosidagi tashqi burchaklari ham teng: $\angle ABD = 180^\circ - \angle B$, $\angle ACE = 180^\circ - \angle C$, va $\angle B = \angle C$ bo'lgani uchun $\angle ABD = \angle ACE$.</div>
<div class="box ex"><b>6-misol.</b> Teng yonli uchburchakning asosidagi burchagi $64^\circ$. Asosdagi tashqi burchaklarni toping.
<ol class="steps"><li>Tashqi burchak ichki burchakka qo'shni: $180^\circ - 64^\circ = 116^\circ$.</li><li>Ikkinchi asos burchagi ham $64^\circ$, uning tashqi burchagi ham $116^\circ$.</li></ol>
<p><b>Javob:</b> ikkala tashqi burchak $116^\circ$ dan.</p></div>
<div class="box ex"><b>7-misol.</b> $\triangle ABC$ da $AB = AC$, $C$ uchdagi tashqi burchak $128^\circ$. $\angle B$ ni toping.
<ol class="steps"><li>Qo'shni burchaklar: $\angle C = 180^\circ - 128^\circ = 52^\circ$.</li><li>Asosdagi burchaklar teng: $\angle B = \angle C = 52^\circ$.</li></ol>
<p><b>Javob:</b> $\angle B = 52^\circ$.</p></div>

<h3>2-teorema: uchidan chiqqan bissektrisa ham mediana, ham balandlik</h3>
<p>Eslatma: uchburchakning <b>medianasi</b> — uchini qarshisidagi tomon o'rtasi bilan tutashtiruvchi kesma; <b>bissektrisasi</b> — burchak bissektrisasining uchburchak ichidagi kesmasi; <b>balandligi</b> — uchidan qarshisidagi tomon yotgan to'g'ri chiziqqa tushirilgan perpendikulyar. Umuman olganda, bu uchta kesma turli xil. Lekin teng yonli uchburchakda mo''jiza yuz beradi.</p>
<div class="box rule"><b>Teorema.</b> Teng yonli uchburchakning asosiga tushirilgan bissektrisasi uning ham medianasi, ham balandligi bo'ladi.<br>Berilgan: $\triangle ABC$, $AB = AC$, $AL$ — bissektrisa. Isbotlash kerak: $AL$ — mediana va balandlik.</div>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="Teng yonli uchburchakda AL bissektrisa ham mediana, ham balandlik"><polygon points="230,45 100,250 360,250" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="230" y1="45" x2="230" y2="250" stroke="var(--red)" stroke-width="2.5"/><line x1="157.4" y1="142.7" x2="172.6" y2="152.3" stroke="currentColor" stroke-width="2"/><line x1="287.4" y1="152.3" x2="302.6" y2="142.7" stroke="currentColor" stroke-width="2"/><line x1="162" y1="259" x2="162" y2="241" stroke="currentColor" stroke-width="2"/><line x1="168" y1="259" x2="168" y2="241" stroke="currentColor" stroke-width="2"/><line x1="292" y1="259" x2="292" y2="241" stroke="currentColor" stroke-width="2"/><line x1="298" y1="259" x2="298" y2="241" stroke="currentColor" stroke-width="2"/><path d="M208.6 78.8 A40 40 0 0 0 230 85" fill="none" stroke="currentColor" stroke-width="2"/><path d="M230 91 A46 46 0 0 0 254.6 83.8" fill="none" stroke="currentColor" stroke-width="2"/><text x="212.7" y="110.8" text-anchor="middle" fill="currentColor" font-size="16" >1</text><text x="248.4" y="114.7" text-anchor="middle" fill="currentColor" font-size="16" >2</text><path d="M230 234 L246 234 L246 250" fill="none" stroke="var(--red)" stroke-width="2"/><text x="212" y="236" text-anchor="middle" fill="currentColor" font-size="16" >3</text><text x="254" y="236" text-anchor="middle" fill="currentColor" font-size="16" >4</text><text x="230" y="32" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">A</text><text x="82.3" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">B</text><text x="377.7" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">C</text><text x="230" y="276" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">L</text></svg><figcaption>$AL$ — bissektrisa ($\angle 1 = \angle 2$), mediana ($BL = LC$) va balandlik ($\angle 3 = \angle 4 = 90^\circ$).</figcaption></figure>
<p><b>Isbot.</b> 1) Yuqorida isbotlaganimizdek, $\triangle ABL = \triangle ACL$ (1-alomat bo'yicha). Teng uchburchaklarning mos tomonlari teng: $BL = LC$. Demak, $L$ — $BC$ ning o'rtasi, ya'ni $AL$ — <b>mediana</b>.</p>
<p>2) Shu tenglikdan mos burchaklar ham teng: $\angle 3 = \angle 4$ (bu yerda $\angle 3 = \angle ALB$, $\angle 4 = \angle ALC$). Ammo $\angle 3$ va $\angle 4$ — qo'shni burchaklar, ularning yig'indisi $180^\circ$. Ikki teng burchakning yig'indisi $180^\circ$ bo'lsa, har biri $180^\circ : 2 = 90^\circ$. Demak, $AL \perp BC$, ya'ni $AL$ — <b>balandlik</b>. <b>Teorema isbotlandi.</b></p>
<div class="box rule"><b>Natija.</b> Teng yonli uchburchakning uchidan chiqarilgan bissektrisasi, medianasi va balandligi <b>ustma-ust tushadi</b> — bu bitta kesma.</div>
<p>Nega natija to'g'ri, ya'ni nega mediana ham, balandlik ham aynan shu kesma? Chunki:</p>
<ul>
<li>$BC$ kesmaning o'rtasi <b>bitta</b>. Bissektrisa $AL$ asosni aynan o'rtasida kesadi. Demak, $A$ dan o'rtaga o'tkazilgan mediana $AL$ ning o'zi.</li>
<li>$A$ nuqtadan $BC$ to'g'ri chiziqqa faqat <b>bitta</b> perpendikulyar tushirish mumkin (buni perpendikulyar to'g'ri chiziqlar mavzusida bilib olganmiz). $AL$ perpendikulyar ekan, balandlik ham $AL$ ning o'zi.</li>
</ul>
<p>Shunday qilib, teng yonli uchburchakda «$A$ uchdan asosga tushirilgan mediana» deyilsa ham, «balandlik» deyilsa ham, «bissektrisa» deyilsa ham, gap bitta kesma haqida ketadi. Uning har biri qolgan ikkala xossaga ega: <b>asosga tushirilgan mediana</b> ham bissektrisa va balandlik bo'ladi, <b>asosga tushirilgan balandlik</b> ham bissektrisa va mediana bo'ladi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bu xossa faqat <b>uchidan asosga</b> tushirilgan kesmaga tegishli! Asosdagi $B$ uchdan $AC$ yon tomonga tushirilgan mediana, bissektrisa va balandlik, umuman olganda, <b>uch xil</b> kesma. Masalan, $B$ dan tushirilgan mediana $\angle B$ ni teng ikkiga bo'lmaydi (agar uchburchak teng tomonli bo'lmasa).</div>
<div class="box ex"><b>8-misol.</b> $\triangle ABC$ da $AB = AC$, $\angle BAC = 64^\circ$, $BC = 18$ sm, $AL$ — bissektrisa. $BL$, $\angle BAL$ va $\angle ALB$ ni toping.
<ol class="steps"><li>$AL$ bissektrisa: $\angle BAL = 64^\circ : 2 = 32^\circ$.</li><li>$AL$ — mediana ham: $BL = 18 : 2 = 9$ sm.</li><li>$AL$ — balandlik ham: $\angle ALB = 90^\circ$.</li></ol>
<p><b>Javob:</b> $BL = 9$ sm, $\angle BAL = 32^\circ$, $\angle ALB = 90^\circ$.</p></div>
<div class="box ex"><b>9-misol.</b> $\triangle ABC$ da $AB = AC$, $AH$ — balandlik, $\angle BAH = 23^\circ$. $\angle BAC$ ni toping.
<ol class="steps"><li>Asosga tushirilgan balandlik bissektrisa ham bo'ladi: $\angle CAH = \angle BAH = 23^\circ$.</li><li>$\angle BAC = 23^\circ + 23^\circ = 46^\circ$.</li></ol>
<p><b>Javob:</b> $\angle BAC = 46^\circ$.</p></div>

<h3>Simmetriya o'qi: teng yonli uchburchak «ko'zgu»da</h3>
<p>Tajribada ko'rgan buklash chizig'i — bu aynan $AL$ kesma yotgan to'g'ri chiziq. U teng yonli uchburchakning <b>simmetriya o'qi</b>: uchburchakning bir yarmi ikkinchi yarmining ko'zgudagi aksidek. Agar o'q bo'ylab buklasak, $B$ uch $C$ ga, $AB$ tomon $AC$ ga, $\angle B$ esa $\angle C$ ga tushadi.</p>
<p>Turli tomonli uchburchakning simmetriya o'qi yo'q. Teng yonli (lekin teng tomonli bo'lmagan) uchburchakda bitta o'q bor. Teng tomonli uchburchakda esa uchta simmetriya o'qi bor — har bir uchidan chiqqan bissektrisa (u ayni paytda mediana va balandlik).</p>
<div class="box fact"><b>Hayotda.</b> Uy tomining old tomoni (frontoni) ko'pincha teng yonli uchburchak shaklida: ikki nishab bir xil uzunlikda, shuning uchun ular yer bilan teng burchak hosil qiladi va yomg'ir suvi ikki tomonga baravar oqadi. Tom cho'qqisidan tushirilgan ustun (balandlik) asosning aynan o'rtasiga tushadi. Ochilgan narvon, chodir (palatka), qayiq yelkani, ko'prik va minoralarning metall fermalari ham teng yonli uchburchaklardan tuzilgan — bunday shakl yukni ikki tomonga teng taqsimlaydi.</div>
<div class="box ex"><b>10-misol.</b> Ochilgan narvonning ikki oyog'i bir xil uzunlikda. Ular pol bilan teng yonli uchburchak hosil qiladi (asos — oyoqlar orasidagi pol kesmasi). Bir oyoq pol bilan $70^\circ$ li burchak hosil qilsa, ikkinchisi-chi?
<ol class="steps"><li>Narvon oyoqlari — yon tomonlar, pol kesmasi — asos.</li><li>Oyoqlarning pol bilan hosil qilgan burchaklari — asosdagi burchaklar, ular teng.</li></ol>
<p><b>Javob:</b> $70^\circ$.</p></div>

<h3>Masalalar yechishning muhim usullari</h3>
<p><b>1-usul: «Qaysi tomon asos?» — ikki holat.</b> Agar masalada faqat «teng yonli uchburchakning ikki tomoni $6$ sm va $10$ sm» deyilsa, qaysi biri yon tomon ekani aytilmagan. Ikkala holatni ham tekshirish kerak:</p>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Ikki holat: tomonlari 6, 6, 10 va 10, 10, 6 bo'lgan teng yonli uchburchaklar"><polygon points="130,153.7 30,220 230,220" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="75" y1="179.3" x2="85" y2="194.3" stroke="currentColor" stroke-width="2"/><line x1="175" y1="194.3" x2="185" y2="179.3" stroke="currentColor" stroke-width="2"/><text x="64.5" y="169.1" text-anchor="middle" fill="currentColor" font-size="16" >6</text><text x="195.5" y="169.1" text-anchor="middle" fill="currentColor" font-size="16" >6</text><text x="130" y="246" text-anchor="middle" fill="currentColor" font-size="16" >10</text><polygon points="390,29.2 330,220 450,220" fill="var(--blue2)" fill-opacity="0.3" stroke="currentColor" stroke-width="2"/><line x1="351.4" y1="121.9" x2="368.6" y2="127.3" stroke="currentColor" stroke-width="2"/><line x1="411.4" y1="127.3" x2="428.6" y2="121.9" stroke="currentColor" stroke-width="2"/><text x="333.3" y="121.8" text-anchor="middle" fill="currentColor" font-size="16" >10</text><text x="446.7" y="121.8" text-anchor="middle" fill="currentColor" font-size="16" >10</text><text x="390" y="246" text-anchor="middle" fill="currentColor" font-size="16" >6</text></svg><figcaption>Yon tomon $6$ sm: $P = 22$ sm. Yon tomon $10$ sm: $P = 26$ sm.</figcaption></figure>
<ul>
<li>yon tomonlar $6$ sm bo'lsa: tomonlar $6;\ 6;\ 10$, $P = 22$ sm;</li>
<li>yon tomonlar $10$ sm bo'lsa: tomonlar $10;\ 10;\ 6$, $P = 26$ sm.</li>
</ul>
<p>Lekin har doim ham ikkala holat mumkin emas! «Kesma» mavzusidan eslang: agar $B$ nuqta $AC$ kesmada yotmasa, $AC &lt; AB + BC$. Uchburchakda uchinchi uch qolgan ikkitasini tutashtiruvchi kesmada yotmaydi, shuning uchun har bir tomon qolgan ikkita tomon yig'indisidan <b>kichik</b> bo'lishi shart. Masalan, ikki tomon $3$ sm va $8$ sm bo'lsa: $3;\ 3;\ 8$ uchburchak bo'lolmaydi ($3 + 3 = 6 &lt; 8$ — ikki qisqa tayoqcha uchlari uchrasha olmaydi). Yagona holat — $8;\ 8;\ 3$, $P = 19$ sm.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ikki tomon berilganda faqat bitta holatni yozib qo'yish yoki aksincha, mavjud bo'lmagan uchburchakni ham javobga qo'shish. Har doim ikkala holatni yozing va har birini «qisqa ikki tomon yig'indisi uzun tomondan kattami?» degan savol bilan tekshiring.</div>
<p><b>2-usul: medianadan hosil bo'lgan uchburchak perimetri.</b> $\triangle ABC$ da $AB = AC$, $AM$ — asosga tushirilgan mediana. U holda $AB + BM$ — perimetrning aynan yarmi, chunki $AB = AC$ va $BM = MC$. Shuning uchun:</p>
<p>$$P_{ABM} = \frac{P_{ABC}}{2} + AM.$$</p>
<div class="box ex"><b>11-misol.</b> $\triangle ABC$ da $AB = AC$, $AM$ — mediana. $P_{ABC} = 32$ sm, $P_{ABM} = 24$ sm. $AM$ ni toping.
<ol class="steps"><li>$AB + BM = 32 : 2 = 16$ sm.</li><li>$AM = P_{ABM} - (AB + BM) = 24 - 16 = 8$ sm.</li></ol>
<p><b>Javob:</b> $AM = 8$ sm.</p></div>
<p><b>3-usul: teng uchburchaklarni topib, 1-alomatni qo'llash.</b> Darslikdagi masala: teng yonli uchburchakning <b>yon tomonlariga</b> tushirilgan medianalar teng.</p>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="Teng yonli uchburchakning yon tomonlariga tushirilgan BD va CE medianalari"><polygon points="230,45 100,250 360,250" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="100" y1="250" x2="295" y2="147.5" stroke="var(--red)" stroke-width="2.5"/><line x1="360" y1="250" x2="165" y2="147.5" stroke="var(--blue2)" stroke-width="2.5"/><line x1="189.9" y1="91.4" x2="205.1" y2="101.1" stroke="currentColor" stroke-width="2"/><line x1="124.9" y1="193.9" x2="140.1" y2="203.6" stroke="currentColor" stroke-width="2"/><line x1="254.9" y1="101.1" x2="270.1" y2="91.4" stroke="currentColor" stroke-width="2"/><line x1="319.9" y1="203.6" x2="335.1" y2="193.9" stroke="currentColor" stroke-width="2"/><path d="M126 250 A26 26 0 0 0 113.9 228" fill="none" stroke="currentColor" stroke-width="2"/><path d="M334 250 A26 26 0 0 1 346.1 228" fill="none" stroke="currentColor" stroke-width="2"/><text x="230" y="32" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">A</text><text x="82.3" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">B</text><text x="377.7" y="266.3" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">C</text><text x="147" y="151.5" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">E</text><text x="313" y="151.5" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">D</text></svg><figcaption>$AE = EB = AD = DC$. $\triangle EBC = \triangle DCB$ (1-alomat), shuning uchun $BD = CE$.</figcaption></figure>
<div class="box ex"><b>12-misol.</b> $\triangle ABC$ da $AB = AC$, $BD$ va $CE$ — medianalar ($D$ — $AC$ ning, $E$ — $AB$ ning o'rtasi). $BD = CE$ ekanini isbotlang.
<ol class="steps"><li>$AB = AC$ bo'lgani uchun ularning yarmlari ham teng: $BE = CD$ (shuningdek $AE = AD$).</li><li>$EBC$ va $DCB$ uchburchaklarda: $BE = CD$; $\angle EBC = \angle DCB$ (asosdagi burchaklar); $BC$ — umumiy tomon.</li><li>1-alomatga ko'ra $\triangle EBC = \triangle DCB$, demak mos tomonlar $CE = BD$.</li></ol>
<p><b>Javob:</b> $BD = CE$ — isbotlandi. Masalan, $BD = 9$ sm bo'lsa, $CE = 9$ sm.</p></div>
<div class="box ex"><b>13-misol.</b> $\triangle ABC$ da $AB = AC$. $AB$ da $D$, $AC$ da $E$ nuqtalar olingan va $AD = AE$. $BE = 11$ sm bo'lsa, $CD$ ni toping.
<ol class="steps"><li>$ABE$ va $ACD$ uchburchaklarda: $AB = AC$, $AE = AD$, $\angle A$ — umumiy burchak (ikkala juft tomon orasida).</li><li>1-alomatga ko'ra $\triangle ABE = \triangle ACD$, demak $BE = CD$.</li></ol>
<p><b>Javob:</b> $CD = 11$ sm.</p></div>

<h3>Tarixdan: «eshaklar ko'prigi»</h3>
<div class="box fact"><b>Tarixdan.</b> Asosdagi burchaklar tengligi haqidagi teorema geometriyaning eng qadimgi isbotlangan teoremalaridan biri. Qadimgi yunon olimi Prokl yozishicha, bu xossani birinchi bo'lib miloddan avvalgi VI asrda yashagan <b>Fales Miletskiy</b> aytgan. Evklidning mashhur «Negizlar» kitobida u I kitobning 5-jumlasi. Evklid isboti uzun va murakkab chizma bilan berilgan; chizma ko'prikka o'xshab ketgani va ko'plab o'quvchilar shu yerda «qoqilib» qolgani uchun O'rta asrlarda bu teoremani lotincha <i>pons asinorum</i> — «eshaklar ko'prigi» deb atashgan: kim bu ko'prikdan o'tsa, geometriyani davom ettira oladi, degan ma'noda. Iskandariyalik <b>Papp</b> esa juda qisqa isbot taklif qilgan: $\triangle ABC$ ni uning «ko'zgudagi aksi» $\triangle ACB$ bilan taqqoslagan ($AB = AC$, $AC = AB$, $\angle A$ umumiy) — 1-alomatga ko'ra ular teng, demak $\angle B = \angle C$. Bizning bissektrisa orqali isbotimiz esa bir yo'la ikkinchi teoremani ham beradi.</div>
<p>Yana bir qiziq fakt: teng yonli uchburchak xossalari qurilishda qadimdan ishlatiladi. Misrlik quruvchilar sirt gorizontal ekanini tekshirish uchun «A» harfiga o'xshash asbob ishlatgan: ikki teng oyoqli ramka, uchidan ip bilan tosh osilgan. Agar ip ko'ndalang reykaning aynan o'rtasidan o'tsa, oyoqlar turgan sirt gorizontal bo'ladi — chunki teng yonli uchburchakda uchidan tushgan tik chiziq asosning o'rtasidan o'tadi.</p>

<h3>Xulosa</h3>
<ul>
<li>Teng yonli uchburchak — ikki tomoni teng uchburchak: teng tomonlar — <b>yon tomonlar</b>, uchinchisi — <b>asos</b>, asos qarshisidagi uch — <b>uchi</b>.</li>
<li>Perimetr: $P = 2a + b$ ($a$ — yon tomon, $b$ — asos); teng tomonli uchburchakda $P = 3a$.</li>
<li><b>1-teorema:</b> asosdagi burchaklar teng ($AB = AC \Rightarrow \angle B = \angle C$). Isbot — bissektrisa va 1-alomat (TBT).</li>
<li>Teng tomonli uchburchakning barcha burchaklari teng; teng yonli uchburchakning asosdagi tashqi burchaklari teng.</li>
<li><b>2-teorema:</b> uchidan asosga tushirilgan bissektrisa — ham mediana, ham balandlik. Uchidan chiqqan bissektrisa, mediana va balandlik ustma-ust tushadi; bu chiziq — simmetriya o'qi.</li>
<li>Bu xossa asosdagi uchlardan chiqqan kesmalarga tegishli emas.</li>
<li>Ikki tomon berilganda ikkala holatni tekshiring: har bir tomon qolgan ikkitasi yig'indisidan kichik bo'lishi shart.</li>
</ul>
`,
  classwork: [
    { q: String.raw`$\triangle ABC$ da $AB = BC$. Uchburchakning uchini, asosini va asosdagi burchaklarini ayting.`,
      steps: String.raw`<ol class="steps"><li>Teng tomonlar: $AB$ va $BC$. Ularning umumiy harfi — $B$.</li><li>Demak, uchi — $B$, asosi — $B$ qarshisidagi tomon $AC$.</li><li>Asosga yopishgan burchaklar: $\angle A$ va $\angle C$. Ular teng.</li></ol>`,
      a: String.raw`Uchi $B$, asosi $AC$, asosdagi burchaklar $\angle A = \angle C$` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = 72^\circ$. $\angle C$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AB = AC$ — uchi $A$, asosi $BC$.</li><li>$\angle B$ va $\angle C$ — asosdagi burchaklar, ular teng.</li></ol>`,
      a: String.raw`$\angle C = 72^\circ$` },
    { q: String.raw`Teng yonli uchburchakning yon tomoni $13$ sm, asosi $10$ sm. Perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>$P = 2a + b = 2 \cdot 13 + 10$.</li><li>$26 + 10 = 36$ sm.</li></ol>`,
      a: String.raw`$36$ sm` },
    { q: String.raw`Teng yonli uchburchakning perimetri $37$ sm, asosi $11$ sm. Yon tomonini toping.`,
      steps: String.raw`<ol class="steps"><li>Ikki yon tomon: $37 - 11 = 26$ sm.</li><li>Bitta yon tomon: $26 : 2 = 13$ sm.</li><li>Tekshiruv: $13 + 13 + 11 = 37$.</li></ol>`,
      a: String.raw`$13$ sm` },
    { q: String.raw`Teng yonli uchburchakning asosidagi burchagi oldidagi tashqi burchak $140^\circ$. Asosdagi burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Tashqi va ichki burchak qo'shni: $180^\circ - 140^\circ = 40^\circ$.</li><li>Asosdagi ikkinchi burchak ham $40^\circ$ (1-teorema).</li></ol>`,
      a: String.raw`$40^\circ$ va $40^\circ$` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle BAC = 64^\circ$, $BC = 18$ sm, $AL$ — bissektrisa. $BL$, $\angle BAL$ va $\angle ALC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle BAL = 64^\circ : 2 = 32^\circ$.</li><li>Asosga tushirilgan bissektrisa — mediana: $BL = 18 : 2 = 9$ sm.</li><li>U balandlik ham: $\angle ALC = 90^\circ$.</li></ol>`,
      a: String.raw`$BL = 9$ sm, $\angle BAL = 32^\circ$, $\angle ALC = 90^\circ$` },
    { q: String.raw`Teng yonli uchburchakning asosi yon tomonidan $3$ sm katta, lekin yon tomonlarining yig'indisidan $5$ sm kichik. Tomonlarini toping.`,
      steps: String.raw`<ol class="steps"><li>Yon tomon $x$, asos $x + 3$.</li><li>Asos $= 2x - 5$. Tenglama: $x + 3 = 2x - 5$, $x = 8$.</li><li>Asos: $11$ sm. Tekshiruv: $16 - 5 = 11$.</li></ol>`,
      a: String.raw`$8$ sm, $8$ sm, $11$ sm` },
    { q: String.raw`Teng yonli uchburchakning ikki tomoni $3$ sm va $8$ sm. Perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>1-holat: yon tomonlar $3$ sm — tomonlar $3;\ 3;\ 8$. Lekin $3 + 3 = 6 &lt; 8$ — bunday uchburchak yo'q.</li><li>2-holat: yon tomonlar $8$ sm — tomonlar $8;\ 8;\ 3$. $8 + 3 &gt; 8$ — mavjud.</li><li>$P = 8 + 8 + 3 = 19$ sm.</li></ol>`,
      a: String.raw`$19$ sm` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana. $P_{ABC} = 32$ sm, $P_{ABM} = 24$ sm. $AM$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AB = AC$ va $BM = MC$, shuning uchun $AB + BM = P_{ABC} : 2 = 16$ sm.</li><li>$AM = 24 - 16 = 8$ sm.</li></ol>`,
      a: String.raw`$AM = 8$ sm` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $BD$ va $CE$ — yon tomonlarga tushirilgan medianalar. $BD = CE$ ekanini isbotlang.`,
      steps: String.raw`<ol class="steps"><li>$BE = \frac{1}{2}AB$, $CD = \frac{1}{2}AC$ va $AB = AC$, demak $BE = CD$.</li><li>$\angle EBC = \angle DCB$ — asosdagi burchaklar.</li><li>$BC$ — umumiy tomon. 1-alomat: $\triangle EBC = \triangle DCB$.</li><li>Mos tomonlar: $CE = BD$.</li></ol>`,
      a: String.raw`$BD = CE$ (1-alomat bo'yicha $\triangle EBC = \triangle DCB$)` }
  ],
  homework: [
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = 47^\circ$. $\angle C$ ni toping (javobni gradusda, faqat son).`, a: ["47"], hint: String.raw`Asosdagi burchaklar teng.` },
    { q: String.raw`$\triangle MNK$ da $MN = NK$, $\angle M = 68^\circ$. $\angle K$ ni toping (gradusda).`, a: ["68"], hint: String.raw`Teng tomonlarning umumiy uchi — $N$; asos $MK$.` },
    { q: String.raw`$\triangle ABC$ da $AB = BC$, $\angle C = 39^\circ$. $\angle A$ ni toping (gradusda).`, a: ["39"] },
    { q: String.raw`$\triangle DEF$ da $DE = DF$, $\angle F = 81^\circ$. $\angle E$ ni toping (gradusda).`, a: ["81"] },
    { q: String.raw`Teng yonli uchburchakning yon tomoni $7$ sm, asosi $4$ sm. Perimetrini toping (sm).`, a: ["18"] },
    { q: String.raw`Teng yonli uchburchakning yon tomoni $12$ sm, asosi $9$ sm. Perimetrini toping (sm).`, a: ["33"] },
    { q: String.raw`Teng yonli uchburchakning perimetri $40$ sm, asosi $12$ sm. Yon tomonini toping (sm).`, a: ["14"], hint: String.raw`Perimetrdan asosni ayiring va ikkiga bo'ling.` },
    { q: String.raw`Teng yonli uchburchakning perimetri $50$ sm, yon tomoni $18$ sm. Asosini toping (sm).`, a: ["14"] },
    { q: String.raw`Teng tomonli uchburchakning tomoni $9$ sm. Perimetrini toping (sm).`, a: ["27"] },
    { q: String.raw`Teng tomonli uchburchakning perimetri $42$ sm. Tomonini toping (sm).`, a: ["14"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AL$ — bissektrisa, $BC = 16$ sm. $BL$ ni toping (sm).`, a: ["8"], hint: String.raw`Asosga tushirilgan bissektrisa mediana ham bo'ladi.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana, $\angle BAC = 74^\circ$. $\angle BAM$ ni toping (gradusda).`, a: ["37"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana. $\angle AMB$ necha gradus?`, a: ["90"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana, $\angle BAM = 29^\circ$. $\angle BAC$ ni toping (gradusda).`, a: ["58"] },
    { q: String.raw`$\triangle ABC$ da $AB = BC$, $BD$ — bissektrisa, $AD = 6{,}5$ sm. $AC$ ni toping (sm).`, a: ["13"], hint: String.raw`Bu yerda uchi $B$, asosi $AC$.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AH$ — balandlik, $BH = 7$ sm. $BC$ ni toping (sm).`, a: ["14"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AH$ — balandlik, $\angle BAH = 23^\circ$. $\angle BAC$ ni toping (gradusda).`, a: ["46"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle BAC = 80^\circ$, $AL$ — bissektrisa. $\angle ALC$ ni toping (gradusda).`, a: ["90"] },
    { q: String.raw`Teng yonli uchburchakning asosidagi burchagi $64^\circ$. Shu burchak oldidagi tashqi burchakni toping (gradusda).`, a: ["116"], hint: String.raw`Tashqi burchak ichki burchakka qo'shni.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $C$ uchdagi tashqi burchak $128^\circ$. $\angle B$ ni toping (gradusda).`, a: ["52"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $B$ uchdagi tashqi burchak $107^\circ$. $C$ uchdagi tashqi burchakni toping (gradusda).`, a: ["107"] },
    { q: String.raw`Teng yonli uchburchakda asosdagi ikki burchakning yig'indisi $130^\circ$. Asosdagi bitta burchakni toping (gradusda).`, a: ["65"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = (3x + 10)^\circ$, $\angle C = (5x - 20)^\circ$. $x$ ni toping (faqat son).`, a: ["15"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = (2x + 25)^\circ$, $\angle C = (4x - 15)^\circ$. $\angle B$ ni toping (gradusda).`, a: ["65"], hint: String.raw`Avval asosdagi burchaklarni tenglab, $x$ ni toping.` },
    { q: String.raw`Teng yonli uchburchakning yon tomoni asosidan $2$ marta uzun, perimetri $45$ sm. Asosini toping (sm).`, a: ["9"] },
    { q: String.raw`Teng yonli uchburchakning asosi yon tomonidan $4$ sm qisqa, perimetri $35$ sm. Yon tomonini toping (sm).`, a: ["13"] },
    { q: String.raw`Teng yonli uchburchakning asosi yon tomonidan $3$ sm katta, lekin yon tomonlari yig'indisidan $5$ sm kichik. Asosini toping (sm).`, a: ["11"] },
    { q: String.raw`Teng yonli uchburchakning ikki tomoni $5$ sm va $12$ sm. Perimetrini toping (sm).`, a: ["29"], hint: String.raw`Ikkala holatni tekshiring: qaysi biri uchburchak bo'la oladi?` },
    { q: String.raw`Teng yonli uchburchakning ikki tomoni $6$ sm va $10$ sm. Barcha mumkin bo'lgan perimetrlarni o'sish tartibida, nuqtali vergul (;) bilan ajratib yozing (masalan 20;24).`, a: ["22;26"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana. $P_{ABC} = 32$ sm, $AB = 10$ sm. $BM$ ni toping (sm).`, a: ["6"] },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AM$ — mediana. $P_{ABC} = 50$ sm, $P_{ABM} = 40$ sm. $AM$ ni toping (sm).`, a: ["15"], hint: String.raw`$AB + BM$ perimetrning yarmiga teng.` },
    { q: String.raw`$\triangle ABC$ da $AB = BC$, $AD$ va $CF$ — yon tomonlarga tushirilgan medianalar, $AD = 9$ sm. $CF$ ni toping (sm).`, a: ["9"] },
    { q: String.raw`Teng tomonli uchburchakning barcha burchaklari tengmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Teng yonli (teng tomonli bo'lmagan) uchburchakda asosdagi uchdan yon tomonga tushirilgan mediana har doim bissektrisa ham bo'ladimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Uy tomining old tomoni teng yonli uchburchak: ikki nishab $5$ m dan, asosi $8$ m. Cho'qqidan tushirilgan tik ustun asosni ikki bo'lakka bo'ladi. Har bir bo'lak necha metr?`, a: ["4"] },
    { q: String.raw`Tom cho'qqisidan asosga tik ustun (balandlik) tushirildi. Ustun asos bilan necha gradusli burchak hosil qiladi?`, a: ["90"] },
    { q: String.raw`Ochilgan narvonning ikki oyog'i teng va pol bilan teng yonli uchburchak hosil qiladi. Bir oyoq pol bilan $70^\circ$ li burchak hosil qiladi. Ikkinchi oyoq pol bilan necha gradusli burchak hosil qiladi?`, a: ["70"] },
    { q: String.raw`Chodirning old tomoni teng yonli uchburchak: yon tomonlari $2{,}5$ m, asosi $3$ m. Old tomon chetini lenta bilan o'rash uchun necha metr lenta kerak?`, a: ["8"] },
    { q: String.raw`$60$ sm simdan asosi $16$ sm bo'lgan teng yonli uchburchak yasaldi (sim to'liq ishlatildi). Yon tomoni necha sm?`, a: ["22"] },
    { q: String.raw`Vimpel (bayroqcha) teng yonli uchburchak shaklida: asosi $30$ sm, yon tomonlari $45$ sm. $10$ ta vimpelning chetini lenta bilan hoshiyalash uchun necha sm lenta kerak?`, a: ["1200"] },
    { q: String.raw`Qayiq yelkani teng yonli uchburchak shaklida, uchidagi burchak $50^\circ$. Uchidan asosga tushirilgan balandlik bilan yon tomon orasidagi burchakni toping (gradusda).`, a: ["25"], hint: String.raw`Balandlik ayni paytda bissektrisa.` },
    { q: String.raw`Yo'l belgisi teng tomonli uchburchak shaklida, perimetri $270$ sm. Belgining tomoni necha sm?`, a: ["90"] },
    { q: String.raw`Usta sirt tekisligini «A» shaklidagi asbob bilan tekshiradi: ikki teng oyoq va ularni tutashtiruvchi $80$ sm li ko'ndalang reyka teng yonli uchburchak hosil qiladi, uchidan shoqul (ip) osilgan. Sirt gorizontal bo'lsa, ip reykani reykaning bir uchidan necha sm masofada kesib o'tadi?`, a: ["40"], hint: String.raw`Uchidan tushgan tik chiziq — balandlik, u mediana ham.` },
    { q: String.raw`Ko'prik fermasi $6$ ta bir xil teng yonli uchburchakdan yig'ilgan (har biri alohida payvandlangan): yon tomonlari $3$ m, asosi $4$ m. Jami necha metr metall to'sin ketgan?`, a: ["60"] },
    { q: String.raw`★ Teng yonli uchburchakning perimetri $29$ sm, bir tomoni $7$ sm. Yon tomonini toping (sm).`, a: ["11"], hint: String.raw`$7$ sm yon tomon bo'la oladimi? Har bir tomon qolgan ikkitasi yig'indisidan kichik bo'lishi kerak.` },
    { q: String.raw`★ Tomonlari butun sonlar (sm) bo'lgan, perimetri $20$ sm bo'lgan nechta turli teng yonli uchburchak bor?`, a: ["4"], hint: String.raw`Yon tomon $a$, asos $20 - 2a$; asos musbat va $2a$ dan kichik bo'lishi kerak.` },
    { q: String.raw`★ $\triangle ABC$ da $AB = AC$. $AB$ tomonda $D$, $AC$ tomonda $E$ nuqtalar olingan, $AD = AE$, $BE = 11$ sm. $CD$ ni toping (sm).`, a: ["11"], hint: String.raw`$ABE$ va $ACD$ uchburchaklarni 1-alomat bilan taqqoslang.` },
    { q: String.raw`★ $\triangle ABC$ da $AB = AC$, $AM$ — mediana, $\angle BAM = (x + 12)^\circ$, $\angle CAM = (3x - 8)^\circ$. $\angle BAC$ ni toping (gradusda).`, a: ["44"], hint: String.raw`Mediana — bissektrisa ham.` }
  ],
  test: [
    { q: String.raw`$\triangle ABC$ da $AB = BC$. Qaysi tenglik albatta to'g'ri?`, o: [String.raw`$\angle A = \angle B$`, String.raw`$\angle B = \angle C$`, String.raw`$\angle A = \angle C$`, String.raw`$\angle A = \angle B = \angle C$`], c: 2, e: String.raw`Teng tomonlarning umumiy uchi $B$, asos $AC$. Asosdagi burchaklar $\angle A$ va $\angle C$ teng.` },
    { q: String.raw`Teng yonli uchburchakning yon tomoni $9$ sm, asosi $6$ sm. Perimetri nechaga teng?`, o: [String.raw`$21$ sm`, String.raw`$24$ sm`, String.raw`$15$ sm`, String.raw`$27$ sm`], c: 1, e: String.raw`$P = 2 \cdot 9 + 6 = 24$ sm.` },
    { q: String.raw`Teng tomonli uchburchakning perimetri $36$ sm. Uning tomoni nechaga teng?`, o: [String.raw`$18$ sm`, String.raw`$9$ sm`, String.raw`$108$ sm`, String.raw`$12$ sm`], c: 3, e: String.raw`$a = P : 3 = 36 : 3 = 12$ sm.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = 58^\circ$. $C$ uchdagi tashqi burchak nechaga teng?`, o: [String.raw`$122^\circ$`, String.raw`$58^\circ$`, String.raw`$32^\circ$`, String.raw`$116^\circ$`], c: 0, e: String.raw`$\angle C = \angle B = 58^\circ$, tashqi burchak $180^\circ - 58^\circ = 122^\circ$.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AL$ — bissektrisa, $BC = 20$ sm. Qaysi tasdiq <b>noto'g'ri</b>?`, o: [String.raw`$BL = 10$ sm`, String.raw`$\angle ALB = 90^\circ$`, String.raw`$\angle BAL = \angle CAL$`, String.raw`$AL = BL$`], c: 3, e: String.raw`$AL$ — mediana ($BL = 10$) va balandlik ($90^\circ$), bissektrisa sifatida esa burchakni teng ikkiga bo'ladi. $AL = BL$ esa umuman olganda to'g'ri emas.` },
    { q: String.raw`Teng yonli uchburchakning perimetri $46$ sm, asosi $12$ sm. Yon tomoni nechaga teng?`, o: [String.raw`$34$ sm`, String.raw`$17$ sm`, String.raw`$23$ sm`, String.raw`$12$ sm`], c: 1, e: String.raw`$(46 - 12) : 2 = 17$ sm.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $\angle B = (2x + 20)^\circ$, $\angle C = (4x - 10)^\circ$. $\angle B$ nechaga teng?`, o: [String.raw`$15^\circ$`, String.raw`$40^\circ$`, String.raw`$50^\circ$`, String.raw`$60^\circ$`], c: 2, e: String.raw`$2x + 20 = 4x - 10 \Rightarrow x = 15$; $\angle B = 2 \cdot 15 + 20 = 50^\circ$.` },
    { q: String.raw`$\triangle ABC$ da $AB = AC$, $AH$ — balandlik, $\angle BAC = 72^\circ$. $\angle CAH$ nechaga teng?`, o: [String.raw`$72^\circ$`, String.raw`$18^\circ$`, String.raw`$90^\circ$`, String.raw`$36^\circ$`], c: 3, e: String.raw`Asosga tushirilgan balandlik bissektrisa ham: $72^\circ : 2 = 36^\circ$.` },
    { q: String.raw`Teng yonli uchburchak shaklidagi gulzorning ikki tomoni $4$ m va $9$ m. Uni o'rab chiqish uchun necha metr panjara kerak?`, o: [String.raw`$17$ m`, String.raw`$22$ m`, String.raw`$17$ m yoki $22$ m`, String.raw`$13$ m`], c: 1, e: String.raw`$4;\ 4;\ 9$ bo'lolmaydi ($4 + 4 &lt; 9$). Faqat $9;\ 9;\ 4$: $P = 22$ m.` },
    { q: String.raw`Teng yonli uchburchak shaklidagi yelkanda uchidan asosga $AM$ mediana-chok tikilgan. Yelkan perimetri $44$ dm, $ABM$ bo'lagi perimetri $31$ dm. Chok $AM$ uzunligi qancha?`, o: [String.raw`$13$ dm`, String.raw`$22$ dm`, String.raw`$9$ dm`, String.raw`$15{,}5$ dm`], c: 2, e: String.raw`$AB + BM = 44 : 2 = 22$ dm, $AM = 31 - 22 = 9$ dm.` }
  ],
  sources: [
    String.raw`Geometriya darsligi (G7), 10-mavzu "Teng yonli uchburchakning xossalari", 82–84-betlar.`,
    String.raw`Evklid. "Negizlar" (Elementlar), I kitob, 4- va 5-jumlalar — uchburchaklar tengligi va teng yonli uchburchak asosidagi burchaklar.`,
    String.raw`Prokl. Evklid "Negizlar"ining I kitobiga sharh — teoremaning Falesga nisbat berilishi va Papp isboti haqida.`,
    String.raw`A. V. Pogorelov. "Geometriya 7–11" darsligi — teng yonli uchburchak xossalari bo'limi.`,
    String.raw`L. S. Atanasyan va boshq. "Geometriya 7–9" darsligi — teng yonli uchburchak va uning xossalari.`
  ]
};
