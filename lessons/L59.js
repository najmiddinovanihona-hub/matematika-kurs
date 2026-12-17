// 59-dars: Uchburchaklar tengligining 1-alomati
export default {
  n: 59,
  title: "Uchburchaklar tengligining 1-alomati",
  book: "G7, 79",
  goals: [
    String.raw`Bu darsdan keyin siz qanday uchburchaklar teng deyilishini tushuntira olasiz va $\triangle ABC = \triangle A_1B_1C_1$ yozuvidan mos uchlar, mos tomonlar va mos burchaklarni to'g'ri o'qiy olasiz.`,
    String.raw`Bu darsdan keyin siz chizmada teng tomonlar chiziqchalar, teng burchaklar yoychalar bilan qanday belgilanishini bilasiz.`,
    String.raw`Bu darsdan keyin siz uchburchaklar tengligining TBT (tomon–burchak–tomon) alomatini ayta olasiz, uning isbotini tushuntira olasiz va burchak aynan ikki tomon orasida bo'lishi shartligini bilasiz.`,
    String.raw`Bu darsdan keyin siz TBT alomati yordamida uchburchaklar tengligini isbotlay olasiz va undan noma'lum kesma, burchak va perimetrni topishda foydalana olasiz.`,
    String.raw`Bu darsdan keyin siz bevosita o'lchab bo'lmaydigan masofani (masalan, ko'lning ikki cheti orasini) teng uchburchaklar yordamida topa olasiz.`
  ],
  theory: String.raw`
<h3>Ikki shakl teng — agar ularni aynan ustma-ust qo'yish mumkin bo'lsa</h3>
<p>O'tgan darsda biz uchburchak, uning uchlari, tomonlari, burchaklari, medianasi, bissektrisasi va balandligi bilan tanishdik. Endi geometriyaning eng muhim savollaridan biriga o'tamiz: <b>ikki uchburchak qachon teng bo'ladi?</b></p>
<p>Kundalik hayotda "teng" so'zini ko'p ishlatamiz: ikki bir xil daftar varag'i, ikki bir xil plitka, bir xil qolipdan chiqqan ikki g'isht. Ularning umumiy jihati shundaki, birini olib ikkinchisining ustiga qo'ysak, ular <b>to'la ustma-ust tushadi</b> — hech bir joyi chiqib qolmaydi. Geometriyada ham tenglik xuddi shu g'oyaga asoslanadi.</p>
<div class="box def"><b>Ta'rif.</b> Agar ikki geometrik shakldan birini ko'chirib (surib, burib yoki ag'darib) ikkinchisi bilan <b>to'la ustma-ust tushirish</b> mumkin bo'lsa, bunday shakllar <b>teng shakllar</b> deyiladi.</div>
<p>Ko'chirishda shaklning o'lchamlari o'zgarmaydi: kesmalar cho'zilmaydi ham, qisqarmaydi ham, burchaklar ochilmaydi ham, yopilmaydi ham. Shuning uchun teng shakllarning mos qismlari ham teng bo'ladi. Ikki kesma teng — agar ularning uzunliklari teng bo'lsa; ikki burchak teng — agar ularning gradus o'lchovlari teng bo'lsa. Bularni siz avvalgi darslardan bilasiz.</p>
<div class="box def"><b>Ta'rif.</b> Ikki uchburchakdan birini ikkinchisiga aynan ustma-ust tushadigan qilib qo'yish mumkin bo'lsa, bunday uchburchaklar <b>teng uchburchaklar</b> deyiladi. ABC va $A_1B_1C_1$ uchburchaklarning tengligi bunday yoziladi:
$$\triangle ABC = \triangle A_1B_1C_1.$$</div>
<p>Uchburchaklar ustma-ust tushganda bir uchburchakning uchta uchi ikkinchisining uchta uchi bilan, uchta tomoni uchta tomoni bilan, uchta burchagi uchta burchagi bilan ustma-ust tushadi. Demak, teng uchburchaklarda <b>oltita</b> juft element teng: uch juft tomon va uch juft burchak.</p>
<figure class="fig"><svg viewBox="0 0 620 250" role="img" aria-label="Ikkita teng uchburchak ABC va A1B1C1: mos tomonlari bir xil chiziqchalar, mos burchaklari bir xil yoychalar bilan belgilangan"><path d="M50 190 L242 190 L110 86.08 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M394.82 224.26 L577.42 164.93 L419.77 106.88 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><g><line x1="146" y1="183" x2="146" y2="197" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="72.44" y1="137.14" x2="84.56" y2="144.14" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="75.44" y1="131.94" x2="87.56" y2="138.94" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="176.38" y1="147.25" x2="185.04" y2="136.25" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="171.67" y1="143.54" x2="180.33" y2="132.54" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="166.96" y1="139.83" x2="175.62" y2="128.83" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M74 190 A24 24 0 0 0 62 169.22" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M224.71 176.39 A22 22 0 0 0 220 190" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M220.79 173.3 A27 27 0 0 0 215 190" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M101 101.67 A18 18 0 0 0 124.14 97.21" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M98.5 106 A23 23 0 0 0 128.07 100.3" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M96 110.33 A28 28 0 0 0 132 103.4" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><line x1="483.95" y1="187.94" x2="488.28" y2="201.25" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="399.82" y1="167.05" x2="413.51" y2="169.96" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="401.07" y1="161.18" x2="414.76" y2="164.09" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="501.8" y1="144.55" x2="506.64" y2="131.41" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="496.17" y1="142.48" x2="501.01" y2="129.34" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="490.54" y1="140.4" x2="495.38" y2="127.27" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M417.64 216.85 A24 24 0 0 0 399.81 200.79" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M556.77 157.33 A22 22 0 0 0 556.5 171.73" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M552.08 155.6 A27 27 0 0 0 551.74 173.27" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M416.02 124.49 A18 18 0 0 0 436.66 113.1" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M414.98 129.38 A23 23 0 0 0 441.35 114.83" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M413.94 134.27 A28 28 0 0 0 446.04 116.56" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><text x="33.36" y="196.86" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="259.14" y="195.5" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="104.11" y="69.07" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C</text><text x="379.59" y="237.23" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A<tspan font-size="0.7em" dy="4">1</tspan></text><text x="597.42" y="164.86" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B<tspan font-size="0.7em" dy="4">1</tspan></text><text x="407.7" y="90.93" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C<tspan font-size="0.7em" dy="4">1</tspan></text></svg><figcaption>Teng uchburchaklar ABC va $A_1B_1C_1$. Teng tomonlar bir xil sondagi chiziqchalar bilan, teng burchaklar bir xil sondagi yoychalar bilan belgilangan.</figcaption></figure>
<table class="tbl">
<tr><th colspan="2">$\triangle ABC = \triangle A_1B_1C_1$ bo'lsa</th></tr>
<tr><th>Uchta mos tomon teng</th><th>Uchta mos burchak teng</th></tr>
<tr><td>$AB = A_1B_1$</td><td>$\angle A = \angle A_1$ (ya'ni $\angle BAC = \angle B_1A_1C_1$)</td></tr>
<tr><td>$BC = B_1C_1$</td><td>$\angle B = \angle B_1$ (ya'ni $\angle ABC = \angle A_1B_1C_1$)</td></tr>
<tr><td>$CA = C_1A_1$</td><td>$\angle C = \angle C_1$ (ya'ni $\angle ACB = \angle A_1C_1B_1$)</td></tr>
</table>
<p>Uchburchak ko'chirilganda u boshqa joyda, boshqacha burilgan holda turishi mumkin — lekin bu uning <b>o'lchamlarini</b> o'zgartirmaydi. Shuning uchun chizmada bir uchburchak "yotgan", ikkinchisi "qiyshaygan" bo'lsa ham, ular teng bo'lishi mumkin. Tenglikni ko'z bilan emas, o'lchamlar bilan aniqlaymiz.</p>

<h3>Yozuvdagi harflar tartibi mos elementlarni ko'rsatadi</h3>
<p>$\triangle ABC = \triangle DEF$ yozuvi juda ko'p ma'lumot beradi. Bu yerda harflar <b>tartibi</b> muhim: birinchi o'rindagi harflar bir-biriga mos ($A \leftrightarrow D$), ikkinchi o'rindagilar mos ($B \leftrightarrow E$), uchinchilar mos ($C \leftrightarrow F$). Ya'ni A uch D uchga, B uch E uchga, C uch F uchga tushadi.</p>
<div class="box rule"><b>Qoida.</b> $\triangle ABC = \triangle DEF$ yozuvidan mos elementlarni topish uchun harflarni o'rni bo'yicha juftlang:
<ul>
<li>tomonlar: $AB = DE$ (1- va 2-harflar), $BC = EF$ (2- va 3-harflar), $AC = DF$ (1- va 3-harflar);</li>
<li>burchaklar: $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$.</li>
</ul></div>
<div class="box ex"><b>1-misol.</b> $\triangle ABC = \triangle LMN$. $AB = 5$, $MN = 8$, $AC = 9$. Ikkala uchburchakning qolgan tomonlarini toping.
<ol class="steps">
<li>Mos uchlar: $A \leftrightarrow L$, $B \leftrightarrow M$, $C \leftrightarrow N$.</li>
<li>$AB$ ga $LM$ mos: $LM = AB = 5$.</li>
<li>$MN$ ga $BC$ mos: $BC = MN = 8$.</li>
<li>$AC$ ga $LN$ mos: $LN = AC = 9$.</li>
</ol>
<p><b>Javob:</b> $BC = 8$, $LM = 5$, $LN = 9$.</p></div>
<div class="box ex"><b>2-misol.</b> $\triangle ABC = \triangle DEF$. $\angle A = 52^\circ$, $\angle E = 80^\circ$, $\angle C = 48^\circ$. Qolgan burchaklarni toping.
<ol class="steps">
<li>$\angle D = \angle A = 52^\circ$ (birinchi harflar).</li>
<li>$\angle B = \angle E = 80^\circ$ (ikkinchi harflar).</li>
<li>$\angle F = \angle C = 48^\circ$ (uchinchi harflar).</li>
</ol>
<p><b>Javob:</b> $\angle B = 80^\circ$, $\angle D = 52^\circ$, $\angle F = 48^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $\triangle ABC = \triangle DEF$ ni ko'rib, "$AB = EF$" deb yozish — xato! $AB$ birinchi va ikkinchi harflardan tuzilgan, shuning uchun unga ham birinchi va ikkinchi harflar — $DE$ mos. Harflarni "chamalab" emas, <b>o'rni bo'yicha</b> juftlang. Xuddi shu sababdan $\triangle ABC = \triangle DEF$ va $\triangle ABC = \triangle EDF$ — boshqa-boshqa da'volar.</div>
<p>Harflar tartibi ba'zan qiziq xulosalarga olib keladi. Masalan, $\triangle ABC = \triangle BAC$ deyilgan bo'lsin. Bu bitta uchburchakning o'zi, faqat harflari boshqacha tartibda yozilgan. Mosliklar: $A \leftrightarrow B$, $B \leftrightarrow A$, $C \leftrightarrow C$. Unda $AC$ tomonga (1- va 3-harflar) $BC$ tomon mos keladi, ya'ni $AC = BC$. Shunday qilib, yozuvning o'zidan uchburchakning ikki tomoni tengligini bilib oldik!</p>

<h3>Chizmada teng elementlar chiziqcha va yoychalar bilan belgilanadi</h3>
<p>Chizmada har safar "$AB = A_1B_1$" deb yozib o'tirmaslik uchun maxsus belgilar ishlatiladi:</p>
<ul>
<li><b>teng tomonlar</b> — kesma o'rtasiga qo'yilgan bir xil sondagi kichik chiziqchalar bilan (bitta, ikkita yoki uchta chiziqcha);</li>
<li><b>teng burchaklar</b> — burchak uchida chizilgan bir xil sondagi yoychalar bilan (bitta, ikkita yoki uchta yoycha);</li>
<li><b>to'g'ri burchak</b> — kichik kvadratcha bilan (buni avvalgi darslardan bilasiz).</li>
</ul>
<p>Bitta chizmada turli juftliklar turlicha belgilanadi: masalan, bir chiziqchali tomonlar o'zaro teng, ikki chiziqchali tomonlar o'zaro teng, lekin bir chiziqchali tomon ikki chiziqchali tomonga teng bo'lishi shart emas. Yuqoridagi rasmda aynan shunday: $AB$ va $A_1B_1$ — bitta, $AC$ va $A_1C_1$ — ikkita, $BC$ va $B_1C_1$ — uchta chiziqcha bilan belgilangan.</p>
<div class="box tip"><b>Eslab qoling.</b> Chizmadagi belgilar — "jim" ma'lumot. Masala shartini o'qiganingizdan keyin, chizmaga darhol teng elementlarni belgilab chiqing: shunda qaysi uchburchaklarni solishtirish kerakligi ko'rinib qoladi.</div>

<h3>Alomat — tenglikni ustma-ust qo'ymasdan aniqlash usuli</h3>
<p>Tasavvur qiling: dalada uchburchak shaklidagi ikki yer maydoni bor. Ular tengmi? Birini ko'chirib, ikkinchisining ustiga qo'yib bo'lmaydi-ku! Ikkala uchburchakning oltita elementini — uchta tomoni va uchta burchagini — o'lchab chiqish ham ko'p mehnat talab qiladi.</p>
<p>Ma'lum bo'lishicha, bunga hojat yo'q: uchburchaklar tengligini <b>faqat uchta</b> elementini solishtirib aniqlash mumkin, agar ular to'g'ri tanlangan bo'lsa. Buni aytib beradigan teoremalar <b>uchburchaklar tengligining alomatlari</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> Geometriyada <b>alomat</b> — shaklning biror xossaga ega ekanini aniqlashga imkon beradigan shartlar haqidagi teorema. Uchburchaklar tengligi alomati: "agar falon elementlar teng bo'lsa, uchburchaklar teng".</div>
<p>"Alomat" so'zi kundalik tilda ham shu ma'noda ishlatiladi: shifokor bemorning harorati, yo'tali kabi alomatlarga qarab kasallikni aniqlaydi. Geometriyada ham biz bir nechta "belgi"ga qarab xulosa chiqaramiz. Bu darsda birinchi alomat — <b>TBT alomati</b> bilan tanishamiz. TBT — "tomon", "burchak", "tomon" so'zlarining bosh harflari; harflar tartibi burchak ikki tomon <b>orasida</b> yotishini ham eslatib turadi.</p>

<h3>TBT alomati: ikki tomon va ular orasidagi burchak teng bo'lsa, uchburchaklar teng</h3>
<div class="box rule"><b>Teorema (TBT alomati).</b> Agar bir uchburchakning ikki tomoni va ular orasidagi burchagi ikkinchi uchburchakning ikki tomoni va ular orasidagi burchagiga mos ravishda teng bo'lsa, bunday uchburchaklar teng bo'ladi.
$$AB = A_1B_1,\quad AC = A_1C_1,\quad \angle A = \angle A_1 \ \Rightarrow\ \triangle ABC = \triangle A_1B_1C_1.$$</div>
<figure class="fig"><svg viewBox="0 0 620 240" role="img" aria-label="TBT alomati: ikki tomon va ular orasidagi burchak mos ravishda teng"><line x1="40" y1="185" x2="235" y2="185" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="185" x2="92" y2="94.93" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="235" y1="185" x2="92" y2="94.93" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6" stroke-linecap="round"/><g><line x1="137.5" y1="178" x2="137.5" y2="192" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="58.44" y1="139.06" x2="70.56" y2="146.06" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="61.44" y1="133.87" x2="73.56" y2="140.87" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M40 185 L66 185 A26 26 0 0 0 53 162.48 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="none"/><path d="M66 185 A26 26 0 0 0 53 162.48" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><text x="23.09" y="191.17" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="252.39" y="189.63" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="83.88" y="78.87" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C</text><line x1="355.56" y1="167.23" x2="546.3" y2="207.77" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="355.56" y1="167.23" x2="425.15" y2="89.94" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="546.3" y1="207.77" x2="425.15" y2="89.94" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6" stroke-linecap="round"/><g><line x1="452.38" y1="180.65" x2="449.47" y2="194.34" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="383.14" y1="126.13" x2="393.55" y2="135.5" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="387.16" y1="121.67" x2="397.56" y2="131.04" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M355.56 167.23 L380.99 172.63 A26 26 0 0 0 372.95 147.9 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="none"/><path d="M380.99 172.63 A26 26 0 0 0 372.95 147.9" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><text x="337.73" y="169.74" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A<tspan font-size="0.7em" dy="4">1</tspan></text><text x="562.35" y="215.92" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B<tspan font-size="0.7em" dy="4">1</tspan></text><text x="420.55" y="72.54" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C<tspan font-size="0.7em" dy="4">1</tspan></text></svg><figcaption>TBT alomati: $AB = A_1B_1$ (bitta chiziqcha), $AC = A_1C_1$ (ikkita chiziqcha), $\angle A = \angle A_1$ (yoycha). Uchinchi tomonlar (shtrix) haqida hech narsa aytilmagan — ularning tengligi teoremadan kelib chiqadi.</figcaption></figure>
<p>Teoremada ikki qism bor. <b>Sharti</b> — nima berilgan: ikki juft tomon va ular orasidagi bir juft burchak teng. <b>Xulosasi</b> — nimani isbotlaymiz: uchburchaklar teng. Endi buni isbotlaymiz.</p>
<div class="box ex"><b>Isbot.</b> ABC va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1$, $AC = A_1C_1$, $\angle A = \angle A_1$ bo'lsin.
<ol class="steps">
<li>$\angle A = \angle A_1$ bo'lgani uchun ABC uchburchakni $A_1B_1C_1$ uchburchakka shunday qo'yish mumkinki, A uch $A_1$ uchga tushadi, AB va AC nurlar esa mos ravishda $A_1B_1$ va $A_1C_1$ nurlar ustiga tushadi (teng burchaklar ustma-ust tushadi).</li>
<li>$AB = A_1B_1$ bo'lgani uchun AB kesma $A_1B_1$ kesma bilan ustma-ust tushadi; xususan, B nuqta $B_1$ nuqtaga tushadi.</li>
<li>$AC = A_1C_1$ bo'lgani uchun C nuqta $C_1$ nuqtaga tushadi.</li>
<li>Ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi, shuning uchun BC tomon $B_1C_1$ tomon bilan ustma-ust tushadi.</li>
<li>Natijada uchburchaklarning uchala uchi (va uchala tomoni) ustma-ust tushdi. Demak, $\triangle ABC = \triangle A_1B_1C_1$.</li>
</ol>
<p><b>Teorema isbotlandi.</b></p></div>
<p>Teoremaning eng qimmatli tomoni — uning <b>natijasi</b>: uchburchaklar teng ekanini bilganimizdan keyin, <b>qolgan uchta</b> elementning ham tengligini bilib olamiz. Masalan, yuqoridagi rasmda $BC = B_1C_1$, $\angle B = \angle B_1$, $\angle C = \angle C_1$ — ularni hech kim o'lchamagan bo'lsa ham!</p>
<div class="box tip"><b>Eslab qoling.</b> Ikki tomon va ular orasidagi burchak uchburchakni <b>to'liq aniqlaydi</b>. Ikki tayoqchani bir uchidan sharnir bilan biriktirib, ularni ma'lum burchakka ochib qotirsak, erkin uchlar orasidagi masofa endi o'zgarmaydi — uchinchi tomon "o'z-o'zidan" aniqlanadi.</div>

<h3>Burchak aynan ikki tomon orasida bo'lishi shart</h3>
<p>TBT alomatidagi eng nozik joy — burchakning o'rni. Burchak berilgan ikki tomon <b>orasida</b> yotishi kerak: AB va AC tomonlar uchun bu — A uchdagi burchak, AB va BC uchun — B uchdagi burchak, BC va AC uchun — C uchdagi burchak. Agar teng burchak boshqa joyda bo'lsa, uchburchaklar teng bo'lmasligi mumkin.</p>
<div class="box ex"><b>3-misol (aksincha misol).</b> $\angle A = 30^\circ$, $AB = 10$, $BC = 6$ bo'lgan uchburchakni yasaymiz. Bu yerda $30^\circ$ li burchak AB va BC tomonlar orasida <b>emas</b>.
<ol class="steps">
<li>A uchdan ikki nur chiqaramiz, ular orasidagi burchak $30^\circ$. Bir nurda $AB = 10$ ni qo'yamiz.</li>
<li>B nuqtadan 6 ga teng masofadagi nuqtalarni ikkinchi nurdan qidiramiz (sirkul ochig'ini 6 qilib, markazini B ga qo'yib yoy chizamiz).</li>
<li>Yoy nurni <b>ikki</b> nuqtada kesadi: $C_1$ va $C_2$. Ikkala uchburchak $ABC_1$ va $ABC_2$ da $AB = 10$, $BC = 6$, $\angle A = 30^\circ$.</li>
<li>Lekin bu uchburchaklar teng emas: $ABC_2$ ning $AC_2$ tomoni $AC_1$ dan ancha uzun, biri ikkinchisining ichiga to'la sig'ib ketadi.</li>
</ol>
<p><b>Xulosa:</b> "ikki tomon va bitta burchak" yetarli emas — burchak albatta shu ikki tomon orasida bo'lishi kerak.</p></div>
<figure class="fig"><svg viewBox="0 0 460 225" role="img" aria-label="AB = 10, BC = 6, burchak A = 30 gradus bo'lgan ikki xil uchburchak ABC1 va ABC2"><path d="M190.31 190 A180 180 0 0 0 389.31 190" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 6"/><path d="M30 190 L289.81 40 L389.31 190 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="30" y1="190" x2="419.31" y2="190" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="289.81" y1="40" x2="190.31" y2="190" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="289.81" y1="40" x2="389.31" y2="190" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="30" y1="190" x2="289.81" y2="40" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><g><line x1="245.89" y1="118.87" x2="234.22" y2="111.13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="345.39" y1="111.13" x2="333.72" y2="118.87" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M70 190 A40 40 0 0 0 64.64 170" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><text x="89.89" y="173.95" fill="currentColor" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">30°</text><text x="152.9" y="102.88" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">10</text><text x="251.72" y="122.74" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">6</text><text x="351.22" y="107.26" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">6</text><text x="14.45" y="193.77" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="289.81" y="24" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="190.31" y="210" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C<tspan font-size="0.7em" dy="4">1</tspan></text><text x="389.31" y="210" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C<tspan font-size="0.7em" dy="4">2</tspan></text><circle cx="190.31" cy="190" r="3.5" fill="currentColor"/><circle cx="389.31" cy="190" r="3.5" fill="currentColor"/></svg><figcaption>$AB = 10$, $BC = 6$, $\angle A = 30^\circ$ — lekin $ABC_1$ va $ABC_2$ uchburchaklar teng emas. Sabab: $30^\circ$ li burchak AB va BC tomonlar orasida yotmaydi.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$AB = A_1B_1$, $BC = B_1C_1$, $\angle A = \angle A_1$, demak TBT bo'yicha uchburchaklar teng" — xato! AB va BC tomonlar orasidagi burchak — $\angle B$, $\angle A$ emas. TBT ni qo'llashdan oldin har doim tekshiring: teng burchakning uchi ikkala teng tomonning <b>umumiy uchi</b>mi?</div>

<h3>Isbotlash masalalarini yechish tartibi</h3>
<p>Uchburchaklar tengligiga doir masalalar odatda bitta reja bo'yicha yechiladi. Uni o'rganib olsangiz, ko'pchilik masalalar oson bo'lib qoladi.</p>
<div class="box rule"><b>Qoida (reja).</b>
<ol>
<li>Chizmada qaysi ikki uchburchakni solishtirish kerakligini aniqlang (izlanayotgan kesma yoki burchak qaysi uchburchaklarda bor?).</li>
<li>Bu uchburchaklarda uchta teng juftlikni toping va har birining <b>sababini</b> yozing: "shartga ko'ra", "umumiy tomon", "vertikal burchaklar", "qo'shni burchaklar yig'indisi $180^\circ$" va hokazo.</li>
<li>Burchak ikki tomon orasida ekanini tekshiring va xulosa yozing: "TBT alomatiga ko'ra $\triangle \ldots = \triangle \ldots$".</li>
<li>Uchburchaklar tengligidan kerakli mos elementlarning tengligini yozing.</li>
</ol></div>
<p>Masalalarda eng ko'p uchraydigan "yashirin" teng juftliklar:</p>
<ul>
<li><b>umumiy tomon</b> — ikkala uchburchakka tegishli kesma o'z-o'ziga teng;</li>
<li><b>vertikal burchaklar</b> — ikki to'g'ri chiziq kesishganda hosil bo'lgan qarama-qarshi burchaklar teng;</li>
<li><b>o'rtasi</b> — "O nuqta AB ning o'rtasi" degani $AO = OB$;</li>
<li><b>perpendikulyar</b> — $90^\circ$ li burchaklar o'zaro teng.</li>
</ul>
<div class="box ex"><b>4-misol (umumiy tomon).</b> ADB va CDB uchburchaklarda $AD = DC$, $\angle ADB = \angle CDB$, $AB = 12$. BC ni toping.
<ol class="steps">
<li>ADB va CDB uchburchaklarni solishtiramiz.</li>
<li>$AD = DC$ — shartga ko'ra; $\angle ADB = \angle CDB$ — shartga ko'ra; $DB$ — umumiy tomon.</li>
<li>Burchaklar D uchida, ya'ni AD va DB (hamda CD va DB) tomonlar orasida. TBT alomatiga ko'ra $\triangle ADB = \triangle CDB$.</li>
<li>Mos tomonlar teng: $CB = AB = 12$.</li>
</ol>
<p><b>Javob:</b> $BC = 12$.</p></div>
<figure class="fig"><svg viewBox="0 0 400 268" role="img" aria-label="ADB va CDB uchburchaklar: AD = DC, ADB va CDB burchaklar teng, BD umumiy tomon, AB = 12"><path d="M40 130 L129.99 22.75 L344.7 130 L129.99 237.25 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="40" y1="130" x2="344.7" y2="130" stroke="var(--blue2)" stroke-width="3" stroke-linecap="round"/><g><line x1="79.63" y1="71.88" x2="90.36" y2="80.88" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="90.36" y1="179.12" x2="79.63" y2="188.12" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M55.43 111.61 A24 24 0 0 1 64 130" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M64 130 A24 24 0 0 1 55.43 148.39" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><text x="244.05" y="62.96" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">12</text><text x="244.05" y="197.04" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">?</text><text x="125.52" y="7.39" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="360.7" y="130" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="125.52" y="252.61" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C</text><text x="24" y="130" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">D</text></svg><figcaption>4-misol: $AD = DC$, $\angle ADB = \angle CDB$, $BD$ — umumiy tomon. Demak, $\triangle ADB = \triangle CDB$ va $CB = AB = 12$.</figcaption></figure>
<div class="box ex"><b>5-misol (vertikal burchaklar).</b> AD va BC kesmalar O nuqtada kesishadi va bu nuqtada teng ikkiga bo'linadi. $\angle OAB = 35^\circ$, $\angle OBA = 62^\circ$, $AB = 9$ sm. $DC$, $\angle ODC$ va $\angle OCD$ ni toping.
<ol class="steps">
<li>AOB va DOC uchburchaklarni solishtiramiz.</li>
<li>$AO = OD$ va $BO = OC$ — shartga ko'ra (O — ikkala kesmaning o'rtasi).</li>
<li>$\angle AOB = \angle DOC$ — vertikal burchaklar. Bu burchak AO va OB tomonlar (hamda DO va OC tomonlar) orasida.</li>
<li>TBT alomatiga ko'ra $\triangle AOB = \triangle DOC$; mosliklar: $A \leftrightarrow D$, $O \leftrightarrow O$, $B \leftrightarrow C$.</li>
<li>Demak, $DC = AB = 9$ sm, $\angle ODC = \angle OAB = 35^\circ$, $\angle OCD = \angle OBA = 62^\circ$.</li>
</ol>
<p><b>Javob:</b> $9$ sm; $35^\circ$; $62^\circ$.</p></div>
<div class="box ex"><b>6-misol (perpendikulyar).</b> O nuqta AB kesmaning o'rtasi. O nuqtadan AB ga perpendikulyar to'g'ri chiziq o'tkazilgan va unda C nuqta olingan. $CA = 17$ sm. CB ni toping.
<ol class="steps">
<li>AOC va BOC uchburchaklarni solishtiramiz.</li>
<li>$AO = OB$ — O kesmaning o'rtasi; $\angle AOC = \angle BOC = 90^\circ$ — perpendikulyar; $OC$ — umumiy tomon.</li>
<li>To'g'ri burchak AO va OC (hamda BO va OC) tomonlar orasida. TBT alomatiga ko'ra $\triangle AOC = \triangle BOC$.</li>
<li>Demak, $CB = CA = 17$ sm.</li>
</ol>
<p><b>Javob:</b> $17$ sm.</p></div>
<figure class="fig"><svg viewBox="0 0 320 240" role="img" aria-label="AB kesmaning o'rtasi O dan o'tkazilgan perpendikulyarda yotgan C nuqta: CA = CB = 17"><path d="M80 200 L240 200 L160 50 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="160" y1="200" x2="160" y2="50" stroke="var(--blue2)" stroke-width="3" stroke-linecap="round"/><path d="M174 200 L174 186 L160 186" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M146 200 L146 186 L160 186" fill="none" stroke="var(--red)" stroke-width="2.5"/><g><line x1="120" y1="193" x2="120" y2="207" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="200" y1="193" x2="200" y2="207" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><text x="106.76" y="117.94" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">17</text><text x="213.24" y="117.94" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">?</text><text x="66" y="204" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="254" y="204" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="160" y="34" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C</text><text x="160" y="218" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">O</text><text x="120" y="230" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">8</text><text x="200" y="230" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">8</text><text x="178" y="130" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">15</text></svg><figcaption>6-misol: $AO = OB = 8$, $OC = 15$, $OC \perp AB$. TBT alomatiga ko'ra $\triangle AOC = \triangle BOC$, shuning uchun $CB = CA = 17$.</figcaption></figure>
<p>Oxirgi misoldan muhim xulosa chiqadi: kesma o'rtasidan unga o'tkazilgan perpendikulyarning <b>har bir</b> nuqtasi kesma uchlaridan bir xil uzoqlikda yotadi. C nuqtani perpendikulyar bo'ylab qayerga olmaylik, AOC va BOC uchburchaklar TBT bo'yicha teng bo'laveradi.</p>

<h3>Teng uchburchaklarning perimetrlari teng, lekin aksi har doim ham to'g'ri emas</h3>
<p>Teng uchburchaklarning mos tomonlari teng, shuning uchun ularning <b>perimetrlari ham teng</b>. Masalan, $\triangle ABC = \triangle DEF$ va $AB = 5$, $BC = 8$, $AC = 9$ bo'lsa, $DE = 5$, $EF = 8$, $DF = 9$ va $P_{DEF} = 5 + 8 + 9 = 22$.</p>
<p>Ammo perimetrlar tengligidan uchburchaklar tengligi kelib chiqmaydi. Tomonlari 3, 4, 5 sm bo'lgan va tomonlari 4, 4, 4 sm bo'lgan uchburchaklarning perimetri bir xil — 12 sm, lekin ular teng emas: birinchisining eng uzun tomoni 5 sm, ikkinchisida bunday tomon yo'q.</p>
<div class="box ex"><b>7-misol.</b> $\triangle ABC = \triangle CDA$ (ABCD to'rtburchakni AC kesma ikki uchburchakka ajratadi). $AB = 8$ sm, $BC = 5$ sm. ABCD to'rtburchakning perimetrini toping.
<ol class="steps">
<li>Mosliklar: $A \leftrightarrow C$, $B \leftrightarrow D$, $C \leftrightarrow A$.</li>
<li>$AB$ ga $CD$ mos: $CD = 8$ sm. $BC$ ga $DA$ mos: $DA = 5$ sm.</li>
<li>$P = AB + BC + CD + DA = 8 + 5 + 8 + 5 = 26$ sm.</li>
</ol>
<p><b>Javob:</b> $26$ sm.</p></div>

<h3>Hayotda: o'lchab bo'lmaydigan masofani teng uchburchak yordamida topamiz</h3>
<p>Ko'lning ikki chetidagi A va B nuqtalar orasidagi masofani topish kerak, lekin to'g'ridan-to'g'ri o'lchab bo'lmaydi — o'rtada suv. TBT alomati bu muammoni oson hal qiladi:</p>
<ol>
<li>Quruqlikda ikkala nuqtaga ham borib bo'ladigan O nuqtani tanlaymiz.</li>
<li>AO masofani o'lchaymiz va AO to'g'ri chizig'ini O dan narida davom ettirib, $OD = AO$ bo'ladigan D nuqtani belgilaymiz.</li>
<li>Xuddi shunday BO ni davom ettirib, $OC = BO$ bo'ladigan C nuqtani belgilaymiz.</li>
<li>Endi CD masofani o'lchaymiz — u quruqlikda.</li>
</ol>
<p>AOB va DOC uchburchaklarda $AO = OD$, $BO = OC$ va $\angle AOB = \angle DOC$ (vertikal burchaklar). TBT alomatiga ko'ra $\triangle AOB = \triangle DOC$, demak $AB = DC$. Masalan, $AO = OD = 40$ m, $BO = OC = 30$ m bo'lib, $CD = 45$ m chiqsa, ko'lning eni bo'yicha $AB = 45$ m.</p>
<figure class="fig"><svg viewBox="0 0 460 302" role="img" aria-label="Ko'lning ikki chetidagi A va B nuqtalar orasidagi masofani O nuqta orqali o'lchash: AO = OD, BO = OC, demak AB = CD"><ellipse cx="171.14" cy="52.91" rx="59.01" ry="24.8" transform="rotate(-13.47 171.14 52.91)" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)" stroke-width="2"/><line x1="91.44" y1="72" x2="250.84" y2="33.82" stroke="currentColor" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round"/><line x1="91.44" y1="72" x2="368.56" y2="232" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="250.84" y1="33.82" x2="209.16" y2="270.18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="209.16" y1="270.18" x2="368.56" y2="232" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><g><line x1="164.22" y1="105.94" x2="157.22" y2="118.06" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="302.78" y1="185.94" x2="295.78" y2="198.06" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="247.83" y1="91.17" x2="234.05" y2="88.74" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="246.79" y1="97.08" x2="233" y2="94.65" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><line x1="227" y1="209.35" x2="213.21" y2="206.92" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="225.95" y1="215.26" x2="212.17" y2="212.83" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></g><g><path d="M210.95 141 A22 22 0 0 1 233.82 130.33" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><g><path d="M249.05 163 A22 22 0 0 1 226.18 173.67" fill="none" stroke="var(--blue2)" stroke-width="2.5"/></g><circle cx="91.44" cy="72" r="3.5" fill="currentColor"/><circle cx="250.84" cy="33.82" r="3.5" fill="currentColor"/><circle cx="209.16" cy="270.18" r="3.5" fill="currentColor"/><circle cx="368.56" cy="232" r="3.5" fill="currentColor"/><circle cx="230" cy="152" r="3.5" fill="currentColor"/><text x="77.44" y="72" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">A</text><text x="250.84" y="17.82" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">B</text><text x="209.16" y="288.18" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">C</text><text x="382.56" y="236" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">D</text><text x="248" y="154" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">O</text><text x="293.06" y="268.59" fill="var(--red)" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">CD — o'lchanadi</text><text x="165.01" y="42.59" fill="currentColor" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">ko'l</text></svg><figcaption>Ko'lning eni AB ni bevosita o'lchab bo'lmaydi. $AO = OD$, $BO = OC$ qilib olinsa, $\triangle AOB = \triangle DOC$ va $AB = CD$.</figcaption></figure>
<div class="box fact"><b>Hayotda.</b> Uchburchakning "qattiqligi" TBT alomatiga asoslanadi. Narvon (stremyanka)ning ikki oyog'i va ular orasidagi burchak qotirilsa, oyoqlar uchlari orasidagi masofa ham qat'iy bo'ladi. Shuning uchun tom yopish fermalari, ko'priklar, minoralar uchburchaklardan quriladi: duradgor bir xil uzunlikdagi ikki to'sinni bir xil burchak ostida birlashtirsa, barcha fermalar <b>teng</b> chiqadi va uchinchi to'sinni bitta o'lchov bo'yicha kesib qo'yish mumkin.</div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Evklid (miloddan avvalgi III asr) "Negizlar" kitobining birinchi qismidagi 4-jumlada aynan shu teoremani — ikki tomon va ular orasidagi burchak bo'yicha tenglikni — isbotlagan. U ham bizdek "ustma-ust qo'yish" usulidan foydalangan. Ming yillar o'tib, nemis matematigi David Gilbert (1862–1943) geometriyani qat'iy aksiomalar asosida qayta qurganida, TBT alomatiga juda yaqin tasdiqni isbotsiz qabul qilinadigan aksiomalar qatoriga kiritgan: chunki "ustma-ust qo'yish" g'oyasining o'zi aniq ta'rif talab qiladi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Uchburchaklar tengligi alomatlari — geometriyadagi eng ko'p ishlatiladigan vositalardan biri. Keyingi darslarda teng yonli uchburchakning xossalari, boshqa tenglik alomatlari va ko'plab yasash masalalari aynan TBT alomati yordamida isbotlanadi.</div>

<h3>Xulosa</h3>
<ul>
<li>Ustma-ust qo'yganda to'la ustma-ust tushadigan uchburchaklar <b>teng</b>: $\triangle ABC = \triangle A_1B_1C_1$. Ularda uchta mos tomon va uchta mos burchak teng.</li>
<li>Yozuvda harflar tartibi mos uchlarni bildiradi: $\triangle ABC = \triangle DEF$ dan $AB = DE$, $BC = EF$, $AC = DF$, $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$.</li>
<li>Chizmada teng tomonlar bir xil chiziqchalar, teng burchaklar bir xil yoychalar bilan belgilanadi.</li>
<li><b>TBT alomati:</b> bir uchburchakning ikki tomoni va ular orasidagi burchagi ikkinchisining ikki tomoni va ular orasidagi burchagiga teng bo'lsa, uchburchaklar teng.</li>
<li>Burchak albatta ikki tomon <b>orasida</b> bo'lishi kerak; aks holda uchburchaklar teng bo'lmasligi mumkin.</li>
<li>Isbot rejasi: uchburchaklarni tanlash → uchta teng juftlik va sabablari (shart, umumiy tomon, vertikal burchaklar, $90^\circ$) → TBT → mos elementlar.</li>
<li>Teng uchburchaklarning perimetrlari teng, ammo perimetrlar tengligidan uchburchaklar tengligi kelib chiqmaydi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$\triangle ABC = \triangle DEF$. Bu uchburchaklarning mos uchlari, mos tomonlari va mos burchaklarini yozing.`,
      steps: String.raw`<ol class="steps"><li>Harflarni o'rni bo'yicha juftlaymiz: $A \leftrightarrow D$, $B \leftrightarrow E$, $C \leftrightarrow F$.</li><li>Tomonlar: $AB = DE$, $BC = EF$, $AC = DF$.</li><li>Burchaklar: $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$.</li></ol>`,
      a: String.raw`$AB = DE$, $BC = EF$, $AC = DF$; $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$`
    },
    {
      q: String.raw`$\triangle ABC = \triangle LMN$. $AB = 5$, $MN = 8$, $AC = 9$. Ikkala uchburchakning qolgan tomonlarini toping.`,
      steps: String.raw`<ol class="steps"><li>Mosliklar: $A \leftrightarrow L$, $B \leftrightarrow M$, $C \leftrightarrow N$.</li><li>$LM = AB = 5$.</li><li>$BC = MN = 8$.</li><li>$LN = AC = 9$.</li></ol>`,
      a: String.raw`$BC = 8$, $LM = 5$, $LN = 9$`
    },
    {
      q: String.raw`$\triangle ABC = \triangle DEF$. $\angle A = 52^\circ$, $\angle E = 80^\circ$, $\angle C = 48^\circ$. Qolgan burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle D = \angle A = 52^\circ$.</li><li>$\angle B = \angle E = 80^\circ$.</li><li>$\angle F = \angle C = 48^\circ$.</li></ol>`,
      a: String.raw`$\angle B = 80^\circ$, $\angle D = 52^\circ$, $\angle F = 48^\circ$`
    },
    {
      q: String.raw`Qaysi holda ABC va KLM uchburchaklarning tengligini TBT alomati bilan isbotlash mumkin?<br>a) $AB = KL$, $AC = KM$, $\angle A = \angle K$;<br>b) $AB = KL$, $BC = LM$, $\angle C = \angle M$;<br>c) $BC = LM$, $AC = KM$, $\angle C = \angle M$.`,
      steps: String.raw`<ol class="steps"><li>a) AB va AC orasidagi burchak — $\angle A$; KL va KM orasidagi — $\angle K$. Mos keladi: TBT qo'llanadi.</li><li>b) AB va BC orasidagi burchak — $\angle B$, lekin $\angle C$ berilgan. TBT qo'llanmaydi.</li><li>c) BC va AC orasidagi burchak — $\angle C$; LM va KM orasidagi — $\angle M$. TBT qo'llanadi.</li></ol>`,
      a: String.raw`a) va c) hollarda`
    },
    {
      q: String.raw`$\triangle ABC = \triangle BAC$ ekani ma'lum. ABC uchburchakning qaysi tomonlari teng? $AC = 7$ sm bo'lsa, BC nimaga teng?`,
      steps: String.raw`<ol class="steps"><li>Mosliklar: $A \leftrightarrow B$, $B \leftrightarrow A$, $C \leftrightarrow C$.</li><li>$AC$ (1- va 3-harflar) ga $BC$ (1- va 3-harflar) mos: $AC = BC$.</li><li>$BC = AC = 7$ sm.</li></ol>`,
      a: String.raw`$AC = BC$; $BC = 7$ sm`
    },
    {
      q: String.raw`ADB va CDB uchburchaklarda $AD = DC$, $\angle ADB = \angle CDB$, $AB = 12$. BC ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AD = DC$ — shartga ko'ra.</li><li>$\angle ADB = \angle CDB$ — shartga ko'ra; bu burchaklar AD, DB va CD, DB tomonlar orasida.</li><li>$DB$ — umumiy tomon.</li><li>TBT alomatiga ko'ra $\triangle ADB = \triangle CDB$, demak $CB = AB = 12$.</li></ol>`,
      a: String.raw`$BC = 12$`
    },
    {
      q: String.raw`AD va BC kesmalar O nuqtada kesishadi va bu nuqtada teng ikkiga bo'linadi. $\triangle AOB = \triangle DOC$ ekanini isbotlang. $\angle OAB = 35^\circ$, $\angle OBA = 62^\circ$ bo'lsa, $\angle ODC$ va $\angle DCO$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AO = OD$, $BO = OC$ — shartga ko'ra.</li><li>$\angle AOB = \angle DOC$ — vertikal burchaklar.</li><li>TBT alomatiga ko'ra $\triangle AOB = \triangle DOC$ ($A \leftrightarrow D$, $B \leftrightarrow C$).</li><li>$\angle ODC = \angle OAB = 35^\circ$, $\angle DCO = \angle OBA = 62^\circ$.</li></ol>`,
      a: String.raw`$\angle ODC = 35^\circ$, $\angle DCO = 62^\circ$`
    },
    {
      q: String.raw`ABCD to'rtburchakda $AB = CD$ va $\angle BAC = \angle DCA$. $\triangle ABC = \triangle CDA$ ekanini isbotlang. $AD = 5$ sm bo'lsa, BC ni toping.`,
      steps: String.raw`<ol class="steps"><li>ABC va CDA uchburchaklarni solishtiramiz.</li><li>$AB = CD$ — shartga ko'ra; $AC$ — umumiy tomon.</li><li>$\angle BAC = \angle DCA$ — shartga ko'ra; bu burchaklar AB, AC va CD, CA tomonlar orasida.</li><li>TBT alomatiga ko'ra $\triangle ABC = \triangle CDA$ ($A \leftrightarrow C$, $B \leftrightarrow D$, $C \leftrightarrow A$).</li><li>$BC$ ga $DA$ mos: $BC = DA = 5$ sm.</li></ol>`,
      a: String.raw`$BC = 5$ sm`
    },
    {
      q: String.raw`O nuqta AB kesmaning o'rtasi. O orqali AB ga perpendikulyar to'g'ri chiziq o'tkazilgan va unda C nuqta olingan. $CA = 17$ sm. CB ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AO = OB$ — O o'rta nuqta.</li><li>$\angle AOC = \angle BOC = 90^\circ$ — perpendikulyar.</li><li>$OC$ — umumiy tomon.</li><li>TBT alomatiga ko'ra $\triangle AOC = \triangle BOC$, demak $CB = CA = 17$ sm.</li></ol>`,
      a: String.raw`$CB = 17$ sm`
    },
    {
      q: String.raw`ABC uchburchakning AB tomonida D nuqta, $A_1B_1C_1$ uchburchakning $A_1B_1$ tomonida $D_1$ nuqta olingan. $\triangle ADC = \triangle A_1D_1C_1$ va $BD = B_1D_1$. $\triangle ABC = \triangle A_1B_1C_1$ ekanini isbotlang. $AD = 4$ sm, $DB = 3$ sm bo'lsa, $A_1B_1$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\triangle ADC = \triangle A_1D_1C_1$ dan: $AC = A_1C_1$, $AD = A_1D_1$, $\angle A = \angle A_1$.</li><li>$AB = AD + DB = A_1D_1 + D_1B_1 = A_1B_1$.</li><li>ABC va $A_1B_1C_1$ da: $AB = A_1B_1$, $AC = A_1C_1$, ular orasidagi $\angle A = \angle A_1$. TBT bo'yicha uchburchaklar teng.</li><li>$A_1B_1 = AB = 4 + 3 = 7$ sm.</li></ol>`,
      a: String.raw`$A_1B_1 = 7$ sm`
    },
    {
      q: String.raw`Ko'lning ikki chetidagi A va B nuqtalar orasidagi masofani topish uchun O nuqta tanlandi. AO davomida $OD = AO = 40$ m, BO davomida $OC = BO = 30$ m qilib D va C nuqtalar belgilandi. $CD = 45$ m chiqdi. AB ni toping.`,
      steps: String.raw`<ol class="steps"><li>AOB va DOC uchburchaklarda: $AO = OD$, $BO = OC$ — yasashga ko'ra.</li><li>$\angle AOB = \angle DOC$ — vertikal burchaklar.</li><li>TBT alomatiga ko'ra $\triangle AOB = \triangle DOC$, demak $AB = DC = 45$ m.</li></ol>`,
      a: String.raw`$AB = 45$ m`
    }
  ],
  homework: [
    { q: String.raw`$\triangle ABC = \triangle KLM$, $AB = 7$ sm. KL necha santimetr? (Javobni faqat son bilan yozing.)`, a: ["7"], hint: String.raw`Birinchi va ikkinchi harflardan tuzilgan tomonlarni solishtiring.` },
    { q: String.raw`$\triangle ABC = \triangle KLM$, $\angle B = 64^\circ$. $\angle L$ necha gradus? (Javobni gradusda, faqat son bilan yozing.)`, a: ["64"], hint: String.raw`B ikkinchi o'rinda turibdi — KLM da ikkinchi harfni toping.` },
    { q: String.raw`$\triangle ABC = \triangle DEF$, $\angle A = 52^\circ$, $\angle E = 80^\circ$, $\angle C = 48^\circ$. $\angle D$ necha gradus?`, a: ["52"], hint: String.raw`D — birinchi o'rindagi harf.` },
    { q: String.raw`$\triangle ABC = \triangle LMN$, $AB = 5$, $MN = 8$, $AC = 9$. BC ni toping.`, a: ["8"], hint: String.raw`BC ga ikkinchi va uchinchi harflardan tuzilgan tomon mos.` },
    { q: String.raw`$\triangle ABC = \triangle DEF$, $AB = 5$ sm, $BC = 8$ sm, $AC = 9$ sm. DEF uchburchakning perimetrini toping (sm).`, a: ["22"], hint: String.raw`Teng uchburchaklarning mos tomonlari teng.` },
    { q: String.raw`$\triangle MNP = \triangle RST$, $MN = 6$ sm, $ST = 10$ sm, $RT = 11$ sm. MNP uchburchakning perimetrini toping (sm).`, a: ["27"], hint: String.raw`Avval MNP ning har bir tomoniga RST ning qaysi tomoni mosligini aniqlang.` },
    { q: String.raw`$\triangle ABC = \triangle A_1B_1C_1$, ABC uchburchakning perimetri 30 sm. $A_1B_1C_1$ uchburchakning perimetri necha santimetr?`, a: ["30"], hint: String.raw`Teng uchburchaklarning barcha mos tomonlari teng.` },
    { q: String.raw`$\triangle ABC = \triangle KMN$. KMN uchburchakning qaysi tomoni AC ga teng? Ikki harf bilan yozing (masalan: KM).`, a: ["kn", "nk"], hint: String.raw`AC — birinchi va uchinchi harflar.` },
    { q: String.raw`$\triangle PQR = \triangle XYZ$. PQR uchburchakning qaysi uchidagi burchak $\angle Z$ ga teng? Uchning harfini yozing.`, a: ["r", "∠r"], hint: String.raw`Z uchinchi o'rinda turibdi.` },
    { q: String.raw`ABC va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1 = 5$ sm, $AC = A_1C_1 = 7$ sm, $\angle A = \angle A_1 = 40^\circ$. Bu uchburchaklar TBT alomatiga ko'ra tengmi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`$\angle A$ AB va AC tomonlar orasida yotadimi?` },
    { q: String.raw`ABC va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1$, $BC = B_1C_1$, $\angle A = \angle A_1$. Bu yerda TBT alomatini qo'llash mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`AB va BC tomonlar orasidagi burchak qaysi uchda?` },
    { q: String.raw`ABC va KLM uchburchaklarda $AB = KL$ va $BC = LM$. TBT alomatini qo'llash uchun ABC uchburchakning qaysi uchidagi burchak KLM ning mos burchagiga teng bo'lishi kerak? Uchning harfini yozing.`, a: ["b", "∠b"], hint: String.raw`Burchak AB va BC tomonlarning umumiy uchida bo'lishi kerak.` },
    { q: String.raw`ABC va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1$ va $\angle A = \angle A_1$. TBT alomati uchun ABC uchburchakning yana qaysi tomoni $A_1B_1C_1$ ning mos tomoniga teng bo'lishi kerak? Ikki harf bilan yozing.`, a: ["ac", "ca"], hint: String.raw`$\angle A$ ni hosil qiluvchi ikkinchi tomon qaysi?` },
    { q: String.raw`$\triangle ABC = \triangle BAC$ ekani ma'lum, $AC = 7$ sm. BC necha santimetr?`, a: ["7"], hint: String.raw`Ikkala yozuvda birinchi va uchinchi harflardan tuzilgan tomonlarni solishtiring.` },
    { q: String.raw`$\triangle MNL = \triangle LMN$ ekani ma'lum, $MN = 6$ sm. MNL uchburchakning perimetrini toping (sm).`, a: ["18"], hint: String.raw`Mosliklarni yozing: $MN = LM$, $NL = MN$, ... — barcha tomonlar teng chiqadi.` },
    { q: String.raw`ADB va CDB uchburchaklarda $AD = DC$, $\angle ADB = \angle CDB$ (BD — umumiy tomon), $AB = 12$ sm. BC necha santimetr?`, a: ["12"], hint: String.raw`TBT: AD = DC, burchaklar, umumiy tomon.` },
    { q: String.raw`AD va BC kesmalar O nuqtada kesishadi va bu nuqtada teng ikkiga bo'linadi. $AB = 9$ sm. CD necha santimetr?`, a: ["9"], hint: String.raw`AOB va DOC uchburchaklarda vertikal burchaklarni toping.` },
    { q: String.raw`AD va BC kesmalar O nuqtada kesishadi va bu nuqtada teng ikkiga bo'linadi. $\angle OAB = 35^\circ$, $\angle OBA = 62^\circ$. $\angle ODC$ necha gradus?`, a: ["35"], hint: String.raw`$\triangle AOB = \triangle DOC$ da A ga qaysi uch mos?` },
    { q: String.raw`AD va BC kesmalar O nuqtada kesishadi, $\angle AOB = 70^\circ$. $\angle DOC$ necha gradus?`, a: ["70"], hint: String.raw`Vertikal burchaklar.` },
    { q: String.raw`D nuqta AC kesmada yotadi va $\angle ADB = \angle CDB$ (B nuqta AC to'g'ri chiziqda yotmaydi). Bu burchaklarning har biri necha gradus?`, a: ["90"], hint: String.raw`Bu ikki burchak qo'shni burchaklar.` },
    { q: String.raw`ABC uchburchakda D nuqta AC tomonning o'rtasi va $BD \perp AC$. $AB = 13$ sm, $AC = 10$ sm. ABC uchburchakning perimetrini toping (sm).`, a: ["36"], hint: String.raw`ABD va CBD uchburchaklar TBT bo'yicha teng, demak BC = AB.` },
    { q: String.raw`O nuqta AB kesmaning o'rtasi, C nuqta O orqali AB ga o'tkazilgan perpendikulyarda yotadi. $CA = 17$ sm. CB necha santimetr?`, a: ["17"], hint: String.raw`AOC va BOC uchburchaklarni solishtiring.` },
    { q: String.raw`ABC uchburchakning AB tomonida D nuqta, $A_1B_1C_1$ uchburchakning $A_1B_1$ tomonida $D_1$ nuqta olingan; $\triangle ADC = \triangle A_1D_1C_1$ va $BD = B_1D_1$. $AD = 4$ sm, $DB = 3$ sm. $A_1B_1$ necha santimetr?`, a: ["7"], hint: String.raw`$A_1B_1 = A_1D_1 + D_1B_1$.` },
    { q: String.raw`$\triangle ABC = \triangle CDA$ (ABCD — to'rtburchak, AC — uning diagonali). $AB = 8$ sm, $BC = 5$ sm. ABCD to'rtburchakning perimetrini toping (sm).`, a: ["26"], hint: String.raw`CD ga AB, DA ga BC mos.` },
    { q: String.raw`$\triangle ABC = \triangle DEF$, DEF uchburchakning perimetri 36 sm, uning tomonlari $DE : EF : DF = 3 : 4 : 5$. AB necha santimetr?`, a: ["9"], hint: String.raw`Avval bir qismni toping: $36 : (3 + 4 + 5)$.` },
    { q: String.raw`$\triangle ABC = \triangle DEF$, $AB = 2x - 3$, $DE = x + 5$ (sm). AB necha santimetr?`, a: ["13"], hint: String.raw`Mos tomonlar teng: $2x - 3 = x + 5$.` },
    { q: String.raw`Ikki uchburchak shaklidagi yer maydoni bor. Birinchisining ikki tomoni 80 m va 50 m, ular orasidagi burchak $60^\circ$, uchinchi tomoni 70 m. Ikkinchisining ham ikki tomoni 80 m va 50 m, ular orasidagi burchak $60^\circ$. Ikkinchi maydonni o'rab chiqish uchun necha metr devor kerak?`, a: ["200"], hint: String.raw`TBT bo'yicha maydonlar teng, perimetrlari ham teng.` },
    { q: String.raw`Ko'lning ikki chetidagi A va B nuqtalar orasidagi masofani topish uchun O nuqta tanlandi: $AO = OD = 120$ m, $BO = OC = 95$ m (D nuqta AO ning, C nuqta BO ning davomida). $CD = 160$ m chiqdi. AB necha metr?`, a: ["160"], hint: String.raw`AOB va DOC uchburchaklar TBT bo'yicha teng.` },
    { q: String.raw`Duradgor tom uchun 12 ta bir xil ferma yasadi: har birida 5 m va 3 m li ikki to'sin $120^\circ$ burchak ostida birlashtirilgan, pastki to'sin 7 m. Barcha fermalarga jami necha metr to'sin ketgan?`, a: ["180"], hint: String.raw`Bitta ferma: $5 + 3 + 7$ m.` },
    { q: String.raw`Tikuvchi 15 ta bir xil uchburchak shaklidagi bo'lak bichdi: har birining ikki tomoni 30 sm va 40 sm, ular orasidagi burchak $90^\circ$, uchinchi tomoni 50 sm. Har bir bo'lakning chetiga jiyak tikiladi. Jami necha metr jiyak kerak? (Javobni metrda yozing.)`, a: ["18"], hint: String.raw`Bitta bo'lak perimetri 120 sm; 15 ga ko'paytiring va metrga o'tkazing.` },
    { q: String.raw`Ikkita bir xil narvon (stremyanka)ning oyoqlari 2 m dan, ikkalasi ham oyoqlari orasidagi bir xil burchakka ochilgan. Birinchi narvon oyoqlarining uchlari orasidagi masofa 1,2 m. Ikkinchisiniki-chi? (metrda)`, a: ["1.2", "1,2"], hint: String.raw`Ikki tomon va ular orasidagi burchak teng — TBT.` },
    { q: String.raw`Ustun yerga tik o'rnatilgan. Ustun asosidan ikki tomonga 6 m dan uzoqlikda (bir to'g'ri chiziqda) ikkita qoziq qoqilgan va ustun uchidan ularga tros tortilgan. Birinchi tros 10 m. Ikkinchi tros necha metr?`, a: ["10"], hint: String.raw`Ustun — umumiy tomon, burchaklar $90^\circ$ dan, asosdan masofalar teng.` },
    { q: String.raw`Ikki gulzar uchburchak shaklida. Birinchisining ikki tomoni 4 m va 6 m, ular orasidagi burchak $50^\circ$; ikkinchisida ham xuddi shunday. Birinchi gulzar atrofiga taxminan 14,6 m bordyur ketdi. Ikkinchisiga-chi? (metrda)`, a: ["14.6", "14,6"], hint: String.raw`Gulzarlar TBT bo'yicha teng.` },
    { q: String.raw`Ikkita bir xil sirkulning oyoqlari 12 sm dan va ular bir xil burchakka ochilgan. Birinchi sirkul oyoqlarining uchlari orasi 9 sm. Ikkinchisiniki necha santimetr?`, a: ["9"], hint: String.raw`Sirkul oyoqlari va ular orasidagi burchak uchburchakni aniqlaydi.` },
    { q: String.raw`Varrak (uchar bolari) romi ABCD: $AD = DC = 40$ sm, $\angle ADB = \angle CDB$, BD — ko'ndalang reyka. $AB = 55$ sm. Romning chetidan ip tortish uchun necha santimetr ip kerak (ABCD perimetri)?`, a: ["190"], hint: String.raw`ADB va CDB uchburchaklar teng, demak CB = AB.` },
    { q: String.raw`Deraza romini AC reyka ikki uchburchakka bo'ladi va $\triangle ABC = \triangle CDA$. $AB = 120$ sm, $BC = 80$ sm. Romning perimetri necha santimetr?`, a: ["400"], hint: String.raw`CD = AB, DA = BC.` },
    { q: String.raw`★ $\triangle ABC = \triangle ACB$ ekani ma'lum, $AB = 7$ sm, $BC = 4$ sm. ABC uchburchakning perimetrini toping (sm).`, a: ["18"], hint: String.raw`Mosliklar: $A \leftrightarrow A$, $B \leftrightarrow C$, $C \leftrightarrow B$. AB ga qaysi tomon mos?` },
    { q: String.raw`★ $\triangle ABC = \triangle BCA$ ekani ma'lum, $BC = 2x + 1$, $AB = x + 4$ (sm). x ni toping.`, a: ["3"], hint: String.raw`Mosliklardan $AB = BC$ kelib chiqadi.` },
    { q: String.raw`★ $\triangle ABC = \triangle DEF$, $AB = 3x + 1$, $DE = 2x + 6$, $BC = x + 7$, $AC = 12$ (sm). DEF uchburchakning perimetrini toping (sm).`, a: ["40"], hint: String.raw`Avval $3x + 1 = 2x + 6$ dan x ni toping.` },
    { q: String.raw`★ $\angle A = 30^\circ$, $AB = 10$ sm, $BC = 6$ sm bo'lgan nechta o'zaro teng bo'lmagan ABC uchburchak mavjud? (Faqat son bilan yozing.)`, a: ["2"], hint: String.raw`B markazli, radiusi 6 sm yoy A ning ikkinchi tomonini necha nuqtada kesishini o'ylang (darsdagi aksincha misolni eslang).` }
  ],
  test: [
    {
      q: String.raw`$\triangle ABC = \triangle MNK$. BC tomonga qaysi tomon teng?`,
      o: [String.raw`$MN$`, String.raw`$NK$`, String.raw`$MK$`, String.raw`$AC$`],
      c: 1,
      e: String.raw`BC — ikkinchi va uchinchi harflar; MNK da ular N va K, demak $BC = NK$.`
    },
    {
      q: String.raw`Uchburchaklar tengligining TBT alomatida qaysi elementlar tengligi talab qilinadi?`,
      o: [String.raw`Ikki burchak va bitta tomon`, String.raw`Uchta burchak`, String.raw`Ikki tomon va ular orasidagi burchak`, String.raw`Ikki tomon va bittasiga qarshi yotgan burchak`],
      c: 2,
      e: String.raw`TBT — tomon, burchak, tomon: burchak aynan ikki tomon orasida yotadi.`
    },
    {
      q: String.raw`$\triangle ABC = \triangle DEF$, $\angle B = 70^\circ$. $\angle E$ nimaga teng?`,
      o: [String.raw`$70^\circ$`, String.raw`$110^\circ$`, String.raw`$20^\circ$`, String.raw`Aniqlab bo'lmaydi`],
      c: 0,
      e: String.raw`B va E — ikkinchi o'rindagi harflar, mos burchaklar teng: $\angle E = 70^\circ$.`
    },
    {
      q: String.raw`ABC va KLM uchburchaklar uchun qaysi shartlar TBT alomatiga mos keladi?`,
      o: [String.raw`$AB = KL$, $BC = LM$, $\angle A = \angle K$`, String.raw`$AB = KL$, $AC = KM$, $\angle B = \angle L$`, String.raw`$AB = KL$, $\angle A = \angle K$, $\angle B = \angle L$`, String.raw`$AB = KL$, $BC = LM$, $\angle B = \angle L$`],
      c: 3,
      e: String.raw`AB va BC tomonlar orasidagi burchak — $\angle B$, KL va LM orasidagisi — $\angle L$.`
    },
    {
      q: String.raw`$\triangle ABC = \triangle ACB$, $AB = 6$ sm. AC nimaga teng?`,
      o: [String.raw`3 sm`, String.raw`6 sm`, String.raw`12 sm`, String.raw`Aniqlab bo'lmaydi`],
      c: 1,
      e: String.raw`Mosliklar: $A \leftrightarrow A$, $B \leftrightarrow C$, $C \leftrightarrow B$; AB (1-,2-harflar) ga AC mos, demak $AC = AB = 6$ sm.`
    },
    {
      q: String.raw`AD va BC kesmalar O nuqtada kesishib, teng ikkiga bo'linadi. $\triangle AOB = \triangle DOC$ ni isbotlashda $\angle AOB = \angle DOC$ ekani nimadan kelib chiqadi?`,
      o: [String.raw`Ular qo'shni burchaklar`, String.raw`Ular to'g'ri burchaklar`, String.raw`Ular vertikal burchaklar`, String.raw`OA — bissektrisa`],
      c: 2,
      e: String.raw`Ikki to'g'ri chiziq kesishganda qarama-qarshi (vertikal) burchaklar teng.`
    },
    {
      q: String.raw`$\triangle KLM = \triangle PQR$, $KL = 4$ sm, $LM = 6$ sm, $PR = 7$ sm. KLM uchburchakning perimetri qancha?`,
      o: [String.raw`17 sm`, String.raw`15 sm`, String.raw`21 sm`, String.raw`10 sm`],
      c: 0,
      e: String.raw`$KM = PR = 7$ sm, $P = 4 + 6 + 7 = 17$ sm.`
    },
    {
      q: String.raw`Ko'lning eni AB ni topish uchun O nuqta tanlandi: $AO = OD = 50$ m, $BO = OC = 40$ m (D — AO ning, C — BO ning davomida). $CD = 63$ m. AB nimaga teng?`,
      o: [String.raw`50 m`, String.raw`40 m`, String.raw`63 m`, String.raw`90 m`],
      c: 2,
      e: String.raw`$AO = OD$, $BO = OC$, $\angle AOB = \angle DOC$ (vertikal) — TBT bo'yicha $\triangle AOB = \triangle DOC$, demak $AB = DC = 63$ m.`
    },
    {
      q: String.raw`Duradgor 10 ta bir xil ferma yasadi: har birida 4 m va 3 m li to'sinlar $90^\circ$ ostida birlashtirilgan, uchinchi to'sin 5 m. Hammasiga jami necha metr to'sin ketgan?`,
      o: [String.raw`70 m`, String.raw`12 m`, String.raw`100 m`, String.raw`120 m`],
      c: 3,
      e: String.raw`Fermalar TBT bo'yicha teng; bittasiga $4 + 3 + 5 = 12$ m, o'ntasiga $120$ m.`
    },
    {
      q: String.raw`ABC va $A_1B_1C_1$ uchburchaklarda $AB = A_1B_1$, $BC = B_1C_1$, $\angle A = \angle A_1$. Qaysi tasdiq to'g'ri?`,
      o: [String.raw`Uchburchaklar albatta teng`, String.raw`TBT alomatiga ko'ra teng`, String.raw`Uchburchaklar teng bo'lishi shart emas`, String.raw`Uchburchaklar hech qachon teng bo'lmaydi`],
      c: 2,
      e: String.raw`$\angle A$ AB va BC tomonlar orasida emas, TBT qo'llanmaydi; darsdagi $30^\circ$, 10, 6 misolida bunday ikki xil uchburchak bor (lekin ba'zan teng ham bo'lishi mumkin).`
    }
  ],
  sources: [
    String.raw`Geometriya darsligi (G7) — "Uchburchaklar tengligining birinchi alomati" mavzusi (teng uchburchaklar ta'rifi, TBT alomati va isboti, mashqlar), 79–81-betlar.`,
    String.raw`Evklid. "Negizlar" (Elementlar), I kitob, 4-jumla — ikki tomon va ular orasidagi burchak bo'yicha uchburchaklar tengligi.`,
    String.raw`D. Gilbert. "Geometriya asoslari" (Grundlagen der Geometrie), 1899 — kongruentlik aksiomalari.`,
    String.raw`A. V. Pogorelov. "Geometriya. 7–9". Moskva: Prosveshchenie.`,
    String.raw`L. S. Atanasyan va boshq. "Geometriya. 7–9". Moskva: Prosveshchenie.`
  ]
};
