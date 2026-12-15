// 32-dars: Burchak turlari
export default {
  n: 32,
  title: "Burchak turlari",
  book: "G7, 45",
  goals: [
    String.raw`Bu darsdan keyin siz burchaklarni kattaligiga qarab o'tkir, to'g'ri, o'tmas va yoyiq turlarga ajrata olasiz va to'g'ri burchakni chizmada belgilay olasiz.`,
    String.raw`Bu darsdan keyin siz qo'shni burchaklarni taniy olasiz va ularning yig'indisi $180^\circ$ ekanidan foydalanib noma'lum burchakni topa olasiz.`,
    String.raw`Bu darsdan keyin siz vertikal burchaklar teng ekanini isbotlay olasiz va ikki to'g'ri chiziq kesishganda hosil bo'lgan barcha burchaklarni topa olasiz.`,
    String.raw`Bu darsdan keyin siz qo'shni burchaklarga doir nisbat, farq va "necha marta" masalalarini tenglama tuzib yecha olasiz.`,
    String.raw`Bu darsdan keyin siz teorema, uning sharti va xulosasi, isbot va aksioma nima ekanini tushuntira olasiz.`
  ],
  theory: String.raw`
<h3>Burchaklar kattaligiga qarab turlarga bo'linadi</h3>
<p>O'tgan darsda biz burchakni transportir bilan o'lchashni, uning <b>gradus o'lchovi</b>ni topishni va burchaklarni taqqoslashni o'rgandik. Eslatib o'tamiz: <b>burchak</b> — bir nuqtadan (burchak uchidan) chiqqan ikkita nur hosil qilgan shakl. Burchak $\angle AOB$ yoki qisqacha $\angle O$ deb yoziladi, o'rtadagi harf doim burchakning uchi bo'ladi. Uning kattaligi gradusda o'lchanadi, $1^\circ$ — yoyiq burchakning $\frac{1}{180}$ qismi.</p>
<p>Atrofimizdagi burchaklar juda xilma-xil: qaychining ozgina ochilgan tig'lari, kitob varag'ining burchagi, keng ochilgan eshik, to'g'ri yo'lning o'zi. Ularning hammasini bitta "o'lchov tayoqchasi" — <b>to'g'ri burchak</b> ($90^\circ$) bilan solishtirib, turlarga ajratish mumkin. Bu darsda biz burchaklarning to'rt turini, so'ngra ikki burchak orasidagi muhim munosabatlar — <b>qo'shni</b> va <b>vertikal</b> burchaklarni o'rganamiz.</p>
<div class="box def"><b>Ta'rif.</b> Gradus o'lchovi $\alpha$ bo'lgan burchak:
<ul>
<li>$0^\circ &lt; \alpha &lt; 90^\circ$ bo'lsa — <b>o'tkir burchak</b>;</li>
<li>$\alpha = 90^\circ$ bo'lsa — <b>to'g'ri burchak</b>;</li>
<li>$90^\circ &lt; \alpha &lt; 180^\circ$ bo'lsa — <b>o'tmas burchak</b>;</li>
<li>$\alpha = 180^\circ$ bo'lsa — <b>yoyiq burchak</b> (tomonlari bir to'g'ri chiziqda yotuvchi, qarama-qarshi yo'nalgan nurlar).</li>
</ul></div>
<figure class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="To'rt tur burchak: o'tkir 40 gradus, to'g'ri 90 gradus, o'tmas 130 gradus, yoyiq 180 gradus"><line x1="60" y1="140" x2="140" y2="140" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="140" x2="121.28" y2="88.58" stroke="currentColor" stroke-width="2.5"/><circle cx="60" cy="140" r="3.5" fill="currentColor"/><path d="M84 140 A24 24 0 0 0 78.39 124.57" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="101.35" y="129.95" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">40°</text><text x="80" y="178" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">o'tkir</text><text x="80" y="200" fill="currentColor" font-size="16" text-anchor="middle">0° &lt; α &lt; 90°</text><line x1="220" y1="140" x2="300" y2="140" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="140" x2="220" y2="60" stroke="currentColor" stroke-width="2.5"/><circle cx="220" cy="140" r="3.5" fill="currentColor"/><path d="M236 140 L236 124 L220 124" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="245.46" y="119.54" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">90°</text><text x="240" y="178" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">to'g'ri</text><text x="240" y="200" fill="currentColor" font-size="16" text-anchor="middle">α = 90°</text><line x1="380" y1="140" x2="460" y2="140" stroke="currentColor" stroke-width="2.5"/><line x1="380" y1="140" x2="328.58" y2="78.72" stroke="currentColor" stroke-width="2.5"/><circle cx="380" cy="140" r="3.5" fill="currentColor"/><path d="M404 140 A24 24 0 0 0 364.57 121.61" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="398.6" y="105.12" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">130°</text><text x="400" y="178" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">o'tmas</text><text x="400" y="200" fill="currentColor" font-size="16" text-anchor="middle">90° &lt; α &lt; 180°</text><line x1="490" y1="140" x2="630" y2="140" stroke="currentColor" stroke-width="2.5"/><circle cx="560" cy="140" r="3.5" fill="currentColor"/><path d="M584 140 A24 24 0 0 0 536 140" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="560" y="106" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">180°</text><text x="560" y="178" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">yoyiq</text><text x="560" y="200" fill="currentColor" font-size="16" text-anchor="middle">α = 180°</text></svg><figcaption>Burchak turlari: o'tkir, to'g'ri (kvadratcha bilan belgilanadi), o'tmas va yoyiq.</figcaption></figure>
<table class="tbl">
<tr><th>Tur</th><th>Gradus o'lchovi</th><th>Hayotdagi misol</th></tr>
<tr><td>O'tkir</td><td>$90^\circ$ dan kichik</td><td>ozgina ochilgan qaychi, "V" harfi, pitsa bo'lagi</td></tr>
<tr><td>To'g'ri</td><td>roppa-rosa $90^\circ$</td><td>daftar varag'ining burchagi, eshik romi, chorraha</td></tr>
<tr><td>O'tmas</td><td>$90^\circ$ dan katta, $180^\circ$ dan kichik</td><td>keng ochilgan noutbuk, yelpig'ich, soat 4:00 dagi millar</td></tr>
<tr><td>Yoyiq</td><td>roppa-rosa $180^\circ$</td><td>soat 6:00 dagi millar, ochilib yotgan kitob</td></tr>
</table>
<p>Ba'zan burchak belgisi o'rniga yunon harflari ishlatiladi: $\alpha$ (alfa), $\beta$ (beta), $\gamma$ (gamma). Masalan, "$\alpha = 35^\circ$ — o'tkir burchak" deb yozish qulay.</p>

<h3>To'g'ri burchak — $90^\circ$, chizmada kvadratcha bilan belgilanadi</h3>
<p>To'g'ri burchak — barcha burchaklarni solishtiradigan "o'lchov namunasi". U yoyiq burchakning roppa-rosa yarmi: $180^\circ : 2 = 90^\circ$. Qog'oz varag'ini ikki marta buklasangiz (avval yarmiga, keyin buklangan chiziqni o'ziga ustma-ust qo'yib), burmalar orasida aniq to'g'ri burchak hosil bo'ladi — transportirsiz ham!</p>
<div class="box rule"><b>Qoida.</b> Chizmada to'g'ri burchak yoy bilan emas, burchak ichiga chizilgan <b>kichik kvadratcha</b> bilan belgilanadi. Kvadratcha ko'rsatilgan bo'lsa, burchakni o'lchab o'tirmasdan $90^\circ$ deb hisoblaymiz.</div>
<p>Burchak turini aniqlash uchun uni to'g'ri burchak bilan taqqoslash kifoya. Burchakning bir tomoniga daftar varag'ining (yoki chizg'ichning) to'g'ri burchagini qo'ying: ikkinchi tomon varaq "ichida" qolsa — burchak o'tkir, chetiga roppa-rosa tushsa — to'g'ri, tashqariga chiqsa — o'tmas.</p>
<div class="box ex"><b>1-misol.</b> Burchaklarning turini aniqlang: $47^\circ$, $90^\circ$, $132^\circ$, $180^\circ$, $179^\circ$.
<ol class="steps"><li>$47^\circ &lt; 90^\circ$ — o'tkir burchak.</li><li>$90^\circ$ — to'g'ri burchak.</li><li>$90^\circ &lt; 132^\circ &lt; 180^\circ$ — o'tmas burchak.</li><li>$180^\circ$ — yoyiq burchak.</li><li>$179^\circ$ — yoyiqqa juda yaqin, lekin $180^\circ$ dan kichik, demak o'tmas.</li></ol>
<p><b>Javob:</b> o'tkir, to'g'ri, o'tmas, yoyiq, o'tmas.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$90^\circ$ ga yaqin bo'lsa to'g'ri burchak" deb o'ylash. $89^\circ$ — o'tkir, $91^\circ$ — o'tmas! To'g'ri burchak faqat roppa-rosa $90^\circ$. Xuddi shunday, $179^\circ$ yoyiq emas, balki o'tmas burchak.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Burchaklar faqat $180^\circ$ gacha emas. Nur o'z uchi atrofida to'liq bir marta aylansa, $360^\circ$ li <b>to'liq burchak</b> hosil bo'ladi. $180^\circ$ dan katta burchaklar ham bor (masalan, soat mili 9 soatda $270^\circ$ ga buriladi). Ammo hozircha bizning geometriyamizda asosan $0^\circ$ dan $180^\circ$ gacha bo'lgan burchaklar bilan ishlaymiz.</div>

<h3>Burchakni teng qismlarga bo'lish: kitobdagi masala</h3>
<p>Burchaklarni o'lchashning asosiy xossasini eslaymiz: agar nur burchakni ikki qismga ajratsa, butun burchak qismlar yig'indisiga teng. Bu xossa yordamida chizmadagi barcha burchaklarni hisoblab, ularning turini aniqlay olamiz.</p>
<div class="box ex"><b>2-misol.</b> $\angle AOD = 135^\circ$, $OB$ va $OC$ nurlar uni uchta teng burchakka ajratadi: $\angle AOB = \angle BOC = \angle COD$. a) Chizmada nechta o'tkir, to'g'ri va o'tmas burchak bor? b) $AOB$ va $COD$ burchaklarning bissektrisalari orasidagi burchakni toping.
<ol class="steps"><li>Har bir kichik burchakni $\alpha$ deb belgilaymiz: $\alpha + \alpha + \alpha = 135^\circ$, demak $\alpha = 135^\circ : 3 = 45^\circ$.</li><li>Chizmada jami 6 ta burchak bor: $\angle AOB, \angle BOC, \angle COD$ (har biri $45^\circ$), $\angle AOC, \angle BOD$ (har biri $2\alpha = 90^\circ$) va $\angle AOD = 135^\circ$.</li><li>Demak, 3 ta o'tkir, 2 ta to'g'ri va 1 ta o'tmas burchak.</li><li>b) Bissektrisa burchakni teng ikkiga bo'ladi: $\angle O_1OB = \angle COO_2 = 45^\circ : 2 = 22{,}5^\circ$.</li><li>$\angle O_1OO_2 = 22{,}5^\circ + 45^\circ + 22{,}5^\circ = 90^\circ$.</li></ol>
<p><b>Javob:</b> a) 3 ta o'tkir, 2 ta to'g'ri, 1 ta o'tmas; b) $90^\circ$ — bissektrisalar to'g'ri burchak hosil qiladi.</p></div>
<figure class="fig"><svg viewBox="0 0 420 260" role="img" aria-label="135 gradusli AOD burchak OB va OC nurlar bilan uchta 45 gradusli burchakka bo'lingan, OO1 va OO2 bissektrisalar"><line x1="200" y1="225" x2="360" y2="225" stroke="currentColor" stroke-width="2.5"/><text x="376" y="231" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">A</text><line x1="200" y1="225" x2="313.14" y2="111.86" stroke="currentColor" stroke-width="2.5"/><text x="324.45" y="106.55" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">B</text><line x1="200" y1="225" x2="200" y2="65" stroke="currentColor" stroke-width="2.5"/><text x="200" y="55" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">C</text><line x1="200" y1="225" x2="86.86" y2="111.86" stroke="currentColor" stroke-width="2.5"/><text x="75.55" y="106.55" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">D</text><line x1="200" y1="225" x2="329.34" y2="171.42" stroke-width="2.5" stroke="var(--red)" stroke-dasharray="7 5"/><text x="344.13" y="171.3" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="700">O1</text><line x1="200" y1="225" x2="146.42" y2="95.66" stroke-width="2.5" stroke="var(--red)" stroke-dasharray="7 5"/><text x="140.3" y="86.87" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="700">O2</text><path d="M234 225 A34 34 0 0 0 224.04 200.96" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="267.77" y="212.47" fill="currentColor" font-size="16" text-anchor="middle">45°</text><path d="M228.28 196.72 A40 40 0 0 0 200 185" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="230.61" y="156.09" fill="currentColor" font-size="16" text-anchor="middle">45°</text><path d="M200 179 A46 46 0 0 0 167.47 192.47" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="154.32" y="152.45" fill="currentColor" font-size="16" text-anchor="middle">45°</text><circle cx="200" cy="225" r="3.5" fill="currentColor"/><text x="200" y="247" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">O</text></svg><figcaption>$angle AOD = 135^circ$ uchta teng qismga bo'lingan: har biri $45^circ$. Qizil uzuq chiziqlar — $AOB$ va $COD$ burchaklarning bissektrisalari.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Chizmadagi burchaklarni sanashda faqat "kichik" burchaklarni emas, qo'shni burchaklardan tuzilgan "katta" burchaklarni ham hisobga oling. Bitta uchdan $n$ ta nur chiqsa, ular $\frac{n(n-1)}{2}$ ta burchak hosil qiladi: 4 ta nur — $\frac{4 \cdot 3}{2} = 6$ ta burchak.</div>

<h3>Qo'shni burchaklar — yig'indisi doim $180^\circ$</h3>
<p>Endi ikki burchak orasidagi munosabatlarga o'tamiz. To'g'ri chiziq olib, undagi $O$ nuqtadan yangi $OB$ nur chiqaraylik. To'g'ri chiziq ikki nurga — $OA$ va $OC$ ga bo'linadi va ikkita burchak hosil bo'ladi: $\angle AOB$ va $\angle BOC$.</p>
<div class="box def"><b>Ta'rif.</b> Bittadan tomoni umumiy bo'lib, qolgan tomonlari bir-birini to'ldiruvchi nurlar (ya'ni bir to'g'ri chiziqni tashkil etuvchi, qarama-qarshi yo'nalgan nurlar) bo'lgan ikki burchak <b>qo'shni burchaklar</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 420 210" role="img" aria-label="Qo'shni burchaklar AOB 130 gradus va BOC 50 gradus, OB umumiy tomon"><line x1="40" y1="175" x2="380" y2="175" stroke="currentColor" stroke-width="2.5"/><line x1="210" y1="175" x2="306.42" y2="60.09" stroke="currentColor" stroke-width="2.5"/><circle cx="210" cy="175" r="3.5" fill="currentColor"/><path d="M252 175 A42 42 0 0 0 237 142.83" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M229.28 152.02 A30 30 0 0 0 180 175" fill="none" stroke="var(--red)" stroke-width="3"/><text x="269.82" y="152.11" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">50°</text><text x="186.33" y="129.25" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">130°</text><text x="40" y="199" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">A</text><text x="380" y="199" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">C</text><text x="210" y="199" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">O</text><text x="316.7" y="53.84" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">B</text><text x="300" y="30" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">130° + 50° = 180°</text></svg><figcaption>$AOB$ va $BOC$ — qo'shni burchaklar: $OB$ umumiy tomon, $OA$ va $OC$ — bir to'g'ri chiziqni tashkil etuvchi to'ldiruvchi nurlar.</figcaption></figure>
<p>$\angle AOB$ va $\angle BOC$ birgalikda $\angle AOC$ ni tashkil qiladi, $\angle AOC$ esa yoyiq burchak, ya'ni $180^\circ$. Burchaklarni o'lchashning asosiy xossasiga ko'ra $\angle AOB + \angle BOC = \angle AOC = 180^\circ$. Shunday qilib, quyidagi xossa o'rinli.</p>
<div class="box rule"><b>Qoida.</b> <b>Qo'shni burchaklar yig'indisi $180^\circ$ ga teng.</b> Demak, burchak $\alpha$ bo'lsa, unga qo'shni burchak $180^\circ - \alpha$ ga teng.</div>
<p>Bu xossadan uchta muhim natija kelib chiqadi:</p>
<ol>
<li><b>1-natija.</b> Agar qo'shni burchaklar teng bo'lsa, ularning har biri to'g'ri burchak: $x + x = 180^\circ$, $x = 90^\circ$.</li>
<li><b>2-natija.</b> To'g'ri burchakka qo'shni burchak ham to'g'ri burchak: $180^\circ - 90^\circ = 90^\circ$.</li>
<li><b>3-natija.</b> Qo'shni burchaklardan biri o'tkir bo'lsa, ikkinchisi o'tmas bo'ladi (va aksincha). Masalan, $50^\circ$ ga qo'shni burchak $130^\circ$.</li>
</ol>
<p>Shuning uchun qo'shni burchaklarning ikkalasi ham o'tkir yoki ikkalasi ham o'tmas bo'la olmaydi: ikki o'tkir burchak yig'indisi $180^\circ$ dan kichik, ikki o'tmas burchak yig'indisi esa $180^\circ$ dan katta.</p>
<div class="box ex"><b>3-misol.</b> $35^\circ$, $90^\circ$ va $150^\circ$ li burchaklarga qo'shni burchaklarni toping.
<ol class="steps"><li>$180^\circ - 35^\circ = 145^\circ$ (o'tkirga qo'shni — o'tmas).</li><li>$180^\circ - 90^\circ = 90^\circ$ (to'g'riga qo'shni — to'g'ri).</li><li>$180^\circ - 150^\circ = 30^\circ$ (o'tmasga qo'shni — o'tkir).</li></ol>
<p><b>Javob:</b> $145^\circ$, $90^\circ$, $30^\circ$.</p></div>
<div class="box ex"><b>4-misol.</b> Qo'shni burchaklardan biri ikkinchisidan 5 marta katta. Ularni toping.
<ol class="steps"><li>Kichigini $x$ desak, kattasi $5x$.</li><li>Qo'shni burchaklar xossasi: $x + 5x = 180^\circ$, ya'ni $6x = 180^\circ$.</li><li>$x = 30^\circ$, $5x = 150^\circ$.</li><li>Tekshiruv: $30^\circ + 150^\circ = 180^\circ$.</li></ol>
<p><b>Javob:</b> $30^\circ$ va $150^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> Qo'shni burchaklarning gradus o'lchovlari $2 : 3$ nisbatda. Ularni toping.
<ol class="steps"><li>Burchaklarni $2k$ va $3k$ deb olamiz: $2k + 3k = 180^\circ$.</li><li>$5k = 180^\circ$, $k = 36^\circ$.</li><li>$2k = 72^\circ$, $3k = 108^\circ$.</li></ol>
<p><b>Javob:</b> $72^\circ$ va $108^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Umumiy tomoni bor har qanday ikki burchakni qo'shni deb atash. Qo'shni bo'lishi uchun <b>qolgan ikki tomon bitta to'g'ri chiziq hosil qilishi</b> shart. Masalan, $\angle AOB = 30^\circ$ va $\angle BOC = 40^\circ$ umumiy $OB$ tomonga ega, lekin yig'indisi $70^\circ$ — ular qo'shni emas.</div>

<h3>Vertikal burchaklar o'zaro teng</h3>
<p>Endi ikkita to'g'ri chiziqni kesishtiramiz. Kesishish nuqtasi atrofida to'rtta burchak hosil bo'ladi. Ularni $\angle 1, \angle 2, \angle 3, \angle 4$ deb raqamlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Birining tomonlari ikkinchisining tomonlari davomidan iborat bo'lgan ikki burchak <b>vertikal burchaklar</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Ikki to'g'ri chiziq kesishib to'rtta burchak hosil qilgan: 1 va 3 vertikal, 2 va 4 vertikal"><line x1="320.95" y1="78.7" x2="39.05" y2="181.3" stroke="currentColor" stroke-width="2.5"/><line x1="65.09" y1="33.58" x2="294.91" y2="226.42" stroke="currentColor" stroke-width="2.5"/><circle cx="180" cy="130" r="3.5" fill="currentColor"/><path d="M208.19 119.74 A30 30 0 0 0 157.02 110.72" fill="none" stroke="var(--red)" stroke-width="3"/><text x="188.68" y="86.76" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">1</text><path d="M157.02 110.72 A30 30 0 0 0 151.81 140.26" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="130.76" y="127.32" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">2</text><path d="M151.81 140.26 A30 30 0 0 0 202.98 149.28" fill="none" stroke="var(--red)" stroke-width="3"/><text x="171.32" y="185.24" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">3</text><path d="M202.98 149.28 A30 30 0 0 0 208.19 119.74" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="229.24" y="144.68" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">4</text><text x="420" y="90" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">∠1 = ∠3 = 120°</text><text x="420" y="125" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">∠2 = ∠4 = 60°</text><text x="420" y="170" fill="currentColor" font-size="16" text-anchor="middle">∠1 + ∠2 = 180°</text></svg><figcaption>Ikki to'g'ri chiziq kesishganda: $angle 1$ va $angle 3$, $angle 2$ va $angle 4$ — vertikal burchaklar; yonma-yon turganlari (masalan, $angle 1$ va $angle 2$) — qo'shni burchaklar.</figcaption></figure>
<p>Rasmda $\angle 1$ va $\angle 3$ vertikal burchaklar: $\angle 1$ ning har bir tomoni uchidan o'tib davom ettirilsa, $\angle 3$ ning tomonlari hosil bo'ladi. Xuddi shunday, $\angle 2$ va $\angle 4$ ham vertikal burchaklar. "Vertikal" so'zi bu yerda "tik" degani emas: lotincha <i>vertex</i> — "uch" so'zidan kelib chiqqan, ya'ni "uchi umumiy, qarama-qarshi turgan" burchaklar.</p>
<div class="box rule"><b>Qoida (teorema).</b> <b>Vertikal burchaklar o'zaro teng.</b></div>
<p><b>Isbot.</b> $\angle 1$ va $\angle 3$ vertikal burchaklar bo'lsin. $\angle 1$ va $\angle 2$ — qo'shni burchaklar, shuning uchun $\angle 1 + \angle 2 = 180^\circ$. $\angle 2$ va $\angle 3$ ham qo'shni burchaklar: $\angle 2 + \angle 3 = 180^\circ$. Ikki tenglikning o'ng tomonlari teng, demak $\angle 1 + \angle 2 = \angle 2 + \angle 3$. Ikkala tomondan $\angle 2$ ni ayirsak, $\angle 1 = \angle 3$. Teorema isbotlandi.</p>
<div class="box tip"><b>Eslab qoling.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan to'rtta burchakdan istalgan ikkitasi yo <b>vertikal</b> (teng), yo <b>qo'shni</b> (yig'indisi $180^\circ$). Shuning uchun bitta burchakni bilsak, qolgan uchtasini ham topa olamiz. To'rttala burchak yig'indisi $360^\circ$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Teng burchaklar — vertikal burchaklar" deb o'ylash. Teorema teskari tomonga ishlamaydi! Ikkita $40^\circ$ li burchak daftarning turli joylarida chizilgan bo'lishi mumkin — ular teng, lekin vertikal emas. Vertikal bo'lishi uchun ular umumiy uchga ega bo'lishi va tomonlari bir-birining davomi bo'lishi kerak.</div>
<div class="box fact"><b>Tarixdan.</b> Yunon faylasufi Prokl yozib qoldirishicha, vertikal burchaklar tengligini birinchi bo'lib miloddan avvalgi VII–VI asrlarda yashagan miletlik <b>Fales</b> payqagan. Uni qat'iy isbotlab, "Negizlar" kitobining birinchi qismiga (15-tasdiq) kiritgan olim esa <b>Evklid</b> bo'ldi. Qo'shni burchaklar yig'indisi ikki to'g'ri burchakka teng ekani o'sha kitobning 13-tasdig'ida isbotlangan.</div>

<h3>Ikki to'g'ri chiziq kesishganda — faqat ikki xil kattalik</h3>
<p>Vertikal burchaklar teng bo'lgani uchun to'rtta burchakning kattaliklari faqat ikki xil bo'ladi: $\alpha, 180^\circ - \alpha, \alpha, 180^\circ - \alpha$. Agar $\alpha = 90^\circ$ bo'lsa, to'rttala burchak ham to'g'ri — bunday to'g'ri chiziqlar <b>perpendikulyar</b> deyiladi (bu haqda keyingi darsda batafsil gaplashamiz).</p>
<div class="box def"><b>Ta'rif.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan qo'shni burchaklardan <b>kichigi</b> (yoki ular teng bo'lsa, $90^\circ$) — <b>to'g'ri chiziqlar orasidagi burchak</b> deyiladi. Masalan, burchaklar $30^\circ$ va $150^\circ$ bo'lsa, "to'g'ri chiziqlar $30^\circ$ li burchak ostida kesishadi" deymiz.</div>
<div class="box ex"><b>6-misol.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $40^\circ$. Qolgan burchaklarni toping.
<ol class="steps"><li>Unga vertikal burchak ham $40^\circ$.</li><li>Unga qo'shni burchak: $180^\circ - 40^\circ = 140^\circ$.</li><li>To'rtinchi burchak $140^\circ$ li burchakka vertikal, demak $140^\circ$.</li><li>Tekshiruv: $40 + 140 + 40 + 140 = 360$.</li></ol>
<p><b>Javob:</b> $40^\circ$, $140^\circ$, $140^\circ$.</p></div>
<div class="box ex"><b>7-misol.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri ikkinchisidan $24^\circ$ katta. Bu burchaklarni toping.
<ol class="steps"><li>Vertikal burchaklar teng, demak farqi $24^\circ$ bo'lgan burchaklar vertikal bo'la olmaydi — ular qo'shni.</li><li>Kichigini $x$ desak, kattasi $x + 24^\circ$: $x + x + 24^\circ = 180^\circ$.</li><li>$2x = 156^\circ$, $x = 78^\circ$; kattasi $78^\circ + 24^\circ = 102^\circ$.</li></ol>
<p><b>Javob:</b> to'rt burchak: $78^\circ$, $102^\circ$, $78^\circ$, $102^\circ$.</p></div>
<div class="box ex"><b>8-misol.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikki burchakning yig'indisi $100^\circ$. Barcha burchaklarni toping.
<ol class="steps"><li>Qo'shni burchaklar yig'indisi $180^\circ$ bo'lardi. $100^\circ \ne 180^\circ$, demak bu burchaklar vertikal, ya'ni teng.</li><li>Har biri $100^\circ : 2 = 50^\circ$.</li><li>Qolgan ikkitasi: $180^\circ - 50^\circ = 130^\circ$.</li></ol>
<p><b>Javob:</b> $50^\circ$, $50^\circ$, $130^\circ$, $130^\circ$.</p></div>

<h3>Qo'shni burchaklarning bissektrisalari perpendikulyar</h3>
<p>Bissektrisa — burchakni teng ikkiga bo'luvchi nur (o'tgan darsda o'rgandik). Qo'shni burchaklar bilan bog'liq go'zal xossa bor: ularning bissektrisalari doim to'g'ri burchak hosil qiladi.</p>
<figure class="fig"><svg viewBox="0 0 420 210" role="img" aria-label="Qo'shni burchaklar 110 va 70 gradus, ularning bissektrisalari OK va OL orasidagi burchak 90 gradus"><line x1="40" y1="185" x2="380" y2="185" stroke="currentColor" stroke-width="2.5"/><line x1="210" y1="185" x2="261.3" y2="44.05" stroke="currentColor" stroke-width="2.5"/><circle cx="210" cy="185" r="3.5" fill="currentColor"/><line x1="210" y1="185" x2="324.68" y2="104.7" stroke-width="2.5" stroke="var(--red)" stroke-dasharray="7 5"/><line x1="210" y1="185" x2="129.7" y2="70.32" stroke-width="2.5" stroke="var(--red)" stroke-dasharray="7 5"/><path d="M226.38 173.53 L214.91 157.15 L198.53 168.62" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="337.79" y="101.52" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="700">L</text><text x="120.52" y="63.21" fill="var(--red)" font-size="16" text-anchor="middle" font-weight="700">K</text><text x="266.78" y="35.01" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">B</text><text x="40" y="209" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">A</text><text x="380" y="209" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">C</text><text x="210" y="209" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">O</text><text x="276.76" y="168.95" fill="currentColor" font-size="16" text-anchor="middle">35°</text><text x="248.96" y="139.23" fill="currentColor" font-size="16" text-anchor="middle">35°</text><text x="201.65" y="126.55" fill="currentColor" font-size="16" text-anchor="middle">55°</text><text x="147.91" y="157.68" fill="currentColor" font-size="16" text-anchor="middle">55°</text></svg><figcaption>$angle BOC = 70^circ$, $angle AOB = 110^circ$. Bissektrisalar: $35^circ + 55^circ = 90^circ$ — $OK perp OL$.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> $\angle AOB$ va $\angle BOC$ — qo'shni burchaklar, $OK$ va $OL$ — ularning bissektrisalari. $\angle KOL$ ni toping.
<ol class="steps"><li>$\angle AOB = x$, $\angle BOC = y$ bo'lsin. Qo'shni burchaklar: $x + y = 180^\circ$.</li><li>Bissektrisalar: $\angle KOB = \frac{x}{2}$, $\angle BOL = \frac{y}{2}$.</li><li>$\angle KOL = \frac{x}{2} + \frac{y}{2} = \frac{x + y}{2} = \frac{180^\circ}{2} = 90^\circ$.</li></ol>
<p><b>Javob:</b> $90^\circ$ — qo'shni burchaklarning kattaligi qanday bo'lishidan qat'i nazar.</p></div>
<p>Bu masala yechimi oldingi darsdagi kesma haqidagi masalaga juda o'xshaydi: kesmada $C$ nuqta olinsa, $AC$ va $CB$ o'rtalari orasidagi masofa $AB$ ning yarmiga teng. Bu yerda ham "butunning yarmi" chiqdi: yoyiq burchakning yarmi $90^\circ$. Bunday o'xshashlik fanda <b>analogiya</b> deyiladi. Xuddi shu yo'l bilan vertikal burchaklarning bissektrisalari bitta to'g'ri chiziqda yotishini ham ko'rsatish mumkin: ular orasidagi burchak $180^\circ$ chiqadi.</p>

<h3>Hayotda: soat millari burchak hosil qiladi</h3>
<p>Soat siferblati — burchaklarni mashq qilish uchun ajoyib asbob. Siferblat 12 ta teng bo'lakka bo'lingan, to'liq aylana $360^\circ$, demak qo'shni raqamlar orasidagi burchak $360^\circ : 12 = 30^\circ$.</p>
<div class="box rule"><b>Qoida.</b> Minut mili 60 minutda $360^\circ$ aylanadi: <b>1 minutda $6^\circ$</b>. Soat mili 12 soatda $360^\circ$ aylanadi: <b>1 soatda $30^\circ$</b>, ya'ni <b>1 minutda $0{,}5^\circ$</b>.</div>
<figure class="fig"><svg viewBox="0 0 440 230" role="img" aria-label="Soat 3:00 da millar 90 gradus, soat 4:00 da 120 gradus burchak hosil qiladi"><circle cx="110" cy="115" r="85" fill="none" stroke="currentColor" stroke-width="3"/><line x1="110" y1="34" x2="110" y2="44" stroke="currentColor" stroke-width="2"/><line x1="150.5" y1="44.85" x2="145.5" y2="53.51" stroke="currentColor" stroke-width="2"/><line x1="180.15" y1="74.5" x2="171.49" y2="79.5" stroke="currentColor" stroke-width="2"/><line x1="191" y1="115" x2="181" y2="115" stroke="currentColor" stroke-width="2"/><line x1="180.15" y1="155.5" x2="171.49" y2="150.5" stroke="currentColor" stroke-width="2"/><line x1="150.5" y1="185.15" x2="145.5" y2="176.49" stroke="currentColor" stroke-width="2"/><line x1="110" y1="196" x2="110" y2="186" stroke="currentColor" stroke-width="2"/><line x1="69.5" y1="185.15" x2="74.5" y2="176.49" stroke="currentColor" stroke-width="2"/><line x1="39.85" y1="155.5" x2="48.51" y2="150.5" stroke="currentColor" stroke-width="2"/><line x1="29" y1="115" x2="39" y2="115" stroke="currentColor" stroke-width="2"/><line x1="39.85" y1="74.5" x2="48.51" y2="79.5" stroke="currentColor" stroke-width="2"/><line x1="69.5" y1="44.85" x2="74.5" y2="53.51" stroke="currentColor" stroke-width="2"/><line x1="110" y1="115" x2="110" y2="45" stroke="var(--blue2)" stroke-width="4" stroke-linecap="round"/><line x1="110" y1="115" x2="158" y2="115" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><path d="M126 115 L126 99 L110 99" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="110" cy="115" r="3.5" fill="currentColor"/><text x="110" y="224" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">3:00 → 90° (to'g'ri)</text><circle cx="330" cy="115" r="85" fill="none" stroke="currentColor" stroke-width="3"/><line x1="330" y1="34" x2="330" y2="44" stroke="currentColor" stroke-width="2"/><line x1="370.5" y1="44.85" x2="365.5" y2="53.51" stroke="currentColor" stroke-width="2"/><line x1="400.15" y1="74.5" x2="391.49" y2="79.5" stroke="currentColor" stroke-width="2"/><line x1="411" y1="115" x2="401" y2="115" stroke="currentColor" stroke-width="2"/><line x1="400.15" y1="155.5" x2="391.49" y2="150.5" stroke="currentColor" stroke-width="2"/><line x1="370.5" y1="185.15" x2="365.5" y2="176.49" stroke="currentColor" stroke-width="2"/><line x1="330" y1="196" x2="330" y2="186" stroke="currentColor" stroke-width="2"/><line x1="289.5" y1="185.15" x2="294.5" y2="176.49" stroke="currentColor" stroke-width="2"/><line x1="259.85" y1="155.5" x2="268.51" y2="150.5" stroke="currentColor" stroke-width="2"/><line x1="249" y1="115" x2="259" y2="115" stroke="currentColor" stroke-width="2"/><line x1="259.85" y1="74.5" x2="268.51" y2="79.5" stroke="currentColor" stroke-width="2"/><line x1="289.5" y1="44.85" x2="294.5" y2="53.51" stroke="currentColor" stroke-width="2"/><line x1="330" y1="115" x2="330" y2="45" stroke="var(--blue2)" stroke-width="4" stroke-linecap="round"/><line x1="330" y1="115" x2="371.57" y2="139" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><path d="M349.05 126 A22 22 0 0 0 330 93" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="330" cy="115" r="3.5" fill="currentColor"/><text x="330" y="224" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">4:00 → 120° (o'tmas)</text></svg><figcaption>Soat mili (qizil) har soatda $30^circ$ ga buriladi. 3:00 da millar to'g'ri burchak, 4:00 da o'tmas burchak hosil qiladi.</figcaption></figure>
<div class="box ex"><b>10-misol.</b> Soat 9:30 da soat va minut millari orasidagi burchakni toping va turini aniqlang.
<ol class="steps"><li>Minut mili 30 minutda $30 \cdot 6^\circ = 180^\circ$ ga burilgan — "6" raqamida turibdi.</li><li>Soat mili 12 dan boshlab $9 \cdot 30^\circ + 30 \cdot 0{,}5^\circ = 270^\circ + 15^\circ = 285^\circ$ ga burilgan — 9 va 10 ning o'rtasida.</li><li>Farq: $285^\circ - 180^\circ = 105^\circ$.</li></ol>
<p><b>Javob:</b> $105^\circ$ — o'tmas burchak.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 9:30 da soat milini "roppa-rosa 9 da" deb hisoblash va $90^\circ$ javob berish. Minut mili yurganda soat mili ham sekin yuradi: yarim soatda $15^\circ$.</div>
<p>Butun soatlarda hisoblash oson: 3:00 da $3 \cdot 30^\circ = 90^\circ$ (to'g'ri), 2:00 da $60^\circ$ (o'tkir), 4:00 da $120^\circ$ (o'tmas), 6:00 da $180^\circ$ (yoyiq). 8:00 da esa soat mili 12 dan $240^\circ$ uzoqda, lekin millar orasidagi kichik burchak $360^\circ - 240^\circ = 120^\circ$.</p>

<h3>Ta'rif, teorema, isbot va aksioma — geometriya qanday quriladi</h3>
<p>Biz "vertikal burchaklar teng" degan tasdiqni shunchaki ko'rib qabul qilmadik, balki <b>isbotladik</b>: oldin ma'lum bo'lgan xossaga (qo'shni burchaklar yig'indisi $180^\circ$) tayanib, mantiqiy mulohaza yuritdik. Geometriyada barcha bilimlar shunday zanjir bo'lib quriladi.</p>
<ul>
<li><b>Boshlang'ich tushunchalar</b> — nuqta, to'g'ri chiziq, tekislik. Ular ta'rifsiz qabul qilinadi.</li>
<li><b>Ta'rif</b> — yangi tushunchaning nima ekanini oldingi tushunchalar orqali tushuntiradigan jumla (masalan, qo'shni burchaklar ta'rifi).</li>
<li><b>Aksioma</b> — isbotsiz qabul qilinadigan asosiy xossa. Masalan: "Har qanday ikki nuqtadan faqat bitta to'g'ri chiziq o'tkazish mumkin".</li>
<li><b>Teorema</b> — to'g'riligi isbot yordamida asoslanadigan tasdiq. <b>Isbot</b> — tasdiqni aksiomalar va oldin isbotlangan teoremalardan mantiqiy mulohaza orqali keltirib chiqarish.</li>
</ul>
<p>Teorema odatda ikki qismdan iborat: <b>shart</b> (nima berilgan) va <b>xulosa</b> (nimani isbotlash kerak). Uni "Agar ..., u holda ..." ko'rinishida yozish qulay. Masalan: "<i>Agar</i> qo'shni burchaklar teng bo'lsa, <i>u holda</i> ularning har biri to'g'ri burchak". Shart: burchaklar qo'shni va teng. Xulosa: har biri $90^\circ$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Teoremaning shart va xulosasini almashtirib, uni ham to'g'ri deb o'ylash. "Agar burchaklar vertikal bo'lsa, ular teng" — to'g'ri. Teskari tasdiq "Agar burchaklar teng bo'lsa, ular vertikal" — <b>noto'g'ri</b>. Teskari tasdiqning to'g'riligini har safar alohida tekshirish kerak.</div>
<div class="box fact"><b>Tarixdan.</b> Geometriyani "isbot" asosida birinchi bo'lib qurishga harakat qilgan olim Fales hisoblanadi. Taxminan miloddan avvalgi 300-yilda Evklid "Negizlar" asarida butun geometriyani bir nechta aksiomadan mantiqiy keltirib chiqardi. Bu kitob ikki ming yildan ortiq vaqt davomida dunyoning asosiy geometriya darsligi bo'lib keldi.</div>

<h3>Xulosa</h3>
<ul>
<li>O'tkir burchak: $0^\circ &lt; \alpha &lt; 90^\circ$; to'g'ri: $\alpha = 90^\circ$ (kvadratcha bilan belgilanadi); o'tmas: $90^\circ &lt; \alpha &lt; 180^\circ$; yoyiq: $\alpha = 180^\circ$.</li>
<li>Qo'shni burchaklar: bitta tomoni umumiy, qolgan tomonlari bir to'g'ri chiziq hosil qiladi. Ularning yig'indisi $180^\circ$; $\alpha$ ga qo'shni burchak $180^\circ - \alpha$.</li>
<li>Qo'shni burchaklar teng bo'lsa — har biri $90^\circ$; biri o'tkir bo'lsa, ikkinchisi o'tmas.</li>
<li>Vertikal burchaklar: tomonlari bir-birining davomi. Vertikal burchaklar teng (teskarisi noto'g'ri!).</li>
<li>Ikki to'g'ri chiziq kesishganda burchaklar: $\alpha, 180^\circ - \alpha, \alpha, 180^\circ - \alpha$; yig'indisi $360^\circ$. Qo'shnilarining kichigi — to'g'ri chiziqlar orasidagi burchak.</li>
<li>Qo'shni burchaklar bissektrisalari orasidagi burchak $90^\circ$.</li>
<li>Soat: minut mili $6^\circ$/min, soat mili $30^\circ$/soat $= 0{,}5^\circ$/min.</li>
<li>Teorema = shart + xulosa; isbot — aksiomalar va oldingi teoremalarga tayangan mulohaza.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Burchaklarning turini aniqlang: $47^\circ$, $90^\circ$, $132^\circ$, $180^\circ$, $179^\circ$.`,
      steps: String.raw`<ol class="steps"><li>$47^\circ &lt; 90^\circ$ — o'tkir.</li><li>$90^\circ$ — to'g'ri.</li><li>$90^\circ &lt; 132^\circ &lt; 180^\circ$ — o'tmas.</li><li>$180^\circ$ — yoyiq.</li><li>$179^\circ &lt; 180^\circ$ — o'tmas (yoyiq emas!).</li></ol>`,
      a: String.raw`o'tkir, to'g'ri, o'tmas, yoyiq, o'tmas`
    },
    {
      q: String.raw`$35^\circ$, $90^\circ$ va $150^\circ$ li burchaklarga qo'shni burchaklarni toping. Har birining turini ayting.`,
      steps: String.raw`<ol class="steps"><li>Qo'shni burchak $= 180^\circ - \alpha$.</li><li>$180^\circ - 35^\circ = 145^\circ$ — o'tmas.</li><li>$180^\circ - 90^\circ = 90^\circ$ — to'g'ri.</li><li>$180^\circ - 150^\circ = 30^\circ$ — o'tkir.</li></ol>`,
      a: String.raw`$145^\circ$, $90^\circ$, $30^\circ$`
    },
    {
      q: String.raw`$\angle AOD = 135^\circ$ ni $OB$ va $OC$ nurlar uchta teng burchakka ajratadi. a) Chizmada nechta o'tkir, to'g'ri, o'tmas burchak bor? b) $AOB$ va $COD$ burchaklar bissektrisalari orasidagi burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>$3\alpha = 135^\circ$, $\alpha = 45^\circ$.</li><li>Burchaklar: $\angle AOB = \angle BOC = \angle COD = 45^\circ$; $\angle AOC = \angle BOD = 90^\circ$; $\angle AOD = 135^\circ$.</li><li>3 ta o'tkir, 2 ta to'g'ri, 1 ta o'tmas.</li><li>Bissektrisalar orasidagi burchak: $22{,}5^\circ + 45^\circ + 22{,}5^\circ = 90^\circ$.</li></ol>`,
      a: String.raw`a) 3 ta o'tkir, 2 ta to'g'ri, 1 ta o'tmas; b) $90^\circ$`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $40^\circ$. Qolgan uchta burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>Vertikal burchak: $40^\circ$.</li><li>Qo'shni burchak: $180^\circ - 40^\circ = 140^\circ$.</li><li>Unga vertikal burchak ham $140^\circ$.</li><li>Tekshiruv: $40 + 140 + 40 + 140 = 360$.</li></ol>`,
      a: String.raw`$40^\circ$, $140^\circ$, $140^\circ$`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri ikkinchisidan $24^\circ$ katta. Bu burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Vertikal burchaklar teng, demak bu burchaklar qo'shni.</li><li>$x + (x + 24^\circ) = 180^\circ$, $2x = 156^\circ$.</li><li>$x = 78^\circ$, $x + 24^\circ = 102^\circ$.</li></ol>`,
      a: String.raw`$78^\circ$ va $102^\circ$`
    },
    {
      q: String.raw`Qo'shni burchaklarning gradus o'lchovlari $2 : 3$ nisbatda. Ularni toping.`,
      steps: String.raw`<ol class="steps"><li>$2k + 3k = 180^\circ$, $5k = 180^\circ$.</li><li>$k = 36^\circ$.</li><li>$2k = 72^\circ$, $3k = 108^\circ$.</li></ol>`,
      a: String.raw`$72^\circ$ va $108^\circ$`
    },
    {
      q: String.raw`Qo'shni burchaklardan biri ikkinchisidan 5 marta katta. Ularni toping.`,
      steps: String.raw`<ol class="steps"><li>Kichigi $x$, kattasi $5x$.</li><li>$x + 5x = 180^\circ$, $6x = 180^\circ$.</li><li>$x = 30^\circ$, $5x = 150^\circ$.</li></ol>`,
      a: String.raw`$30^\circ$ va $150^\circ$`
    },
    {
      q: String.raw`$\angle AOB$ va $\angle BOC$ — qo'shni burchaklar, $\angle BOC = 70^\circ$. $OK$ va $OL$ — ularning bissektrisalari. $\angle KOL$ ni toping. Javob $\angle BOC$ ga bog'liqmi?`,
      steps: String.raw`<ol class="steps"><li>$\angle AOB = 180^\circ - 70^\circ = 110^\circ$.</li><li>$\angle KOB = 110^\circ : 2 = 55^\circ$, $\angle BOL = 70^\circ : 2 = 35^\circ$.</li><li>$\angle KOL = 55^\circ + 35^\circ = 90^\circ$.</li><li>Umumiy holda: $\frac{x}{2} + \frac{y}{2} = \frac{180^\circ}{2} = 90^\circ$ — bog'liq emas.</li></ol>`,
      a: String.raw`$90^\circ$; bog'liq emas`
    },
    {
      q: String.raw`Soat 4:00 da va 10:00 da soat va minut millari orasidagi (kichik) burchakni toping. Turlarini ayting.`,
      steps: String.raw`<ol class="steps"><li>Qo'shni raqamlar orasida $30^\circ$.</li><li>4:00 — millar orasida 4 ta bo'lak: $4 \cdot 30^\circ = 120^\circ$, o'tmas.</li><li>10:00 — minut mili 12 da, soat mili 10 da: orasida 2 ta bo'lak, $2 \cdot 30^\circ = 60^\circ$, o'tkir.</li></ol>`,
      a: String.raw`$120^\circ$ (o'tmas), $60^\circ$ (o'tkir)`
    },
    {
      q: String.raw`Teoremaning sharti va xulosasini ajrating: "Vertikal burchaklar teng". Teskari tasdiq to'g'rimi?`,
      steps: String.raw`<ol class="steps"><li>"Agar ikki burchak vertikal bo'lsa, u holda ular teng" ko'rinishida yozamiz.</li><li>Shart: burchaklar vertikal. Xulosa: burchaklar teng.</li><li>Teskari tasdiq: "Agar burchaklar teng bo'lsa, ular vertikal". Qarshi misol: daftarning turli joylarida chizilgan ikkita $40^\circ$ li burchak — teng, lekin vertikal emas.</li></ol>`,
      a: String.raw`Shart — vertikal, xulosa — teng; teskari tasdiq noto'g'ri`
    },
    {
      q: String.raw`Daftaringizda chizing: transportir bilan $\angle AOB = 50^\circ$ yasang. $OA$ nurni $O$ dan narigi tomonga davom ettirib, qo'shni burchakni hosil qiling; $OB$ ni ham davom ettirib, vertikal burchakni hosil qiling. Ularni o'lchang.`,
      steps: String.raw`<ol class="steps"><li>Qo'shni burchak hisob bo'yicha $180^\circ - 50^\circ = 130^\circ$ bo'lishi kerak.</li><li>Vertikal burchak $50^\circ$ bo'lishi kerak.</li><li>Tekshiruv: transportir $130^\circ$ va $50^\circ$ ni ko'rsatsa (1–2° xatolik bilan), chizma to'g'ri.</li></ol>`,
      a: String.raw`qo'shni $130^\circ$, vertikal $50^\circ$`
    }
  ],
  homework: [
    { q: String.raw`$35^\circ$ li burchak qaysi turga kiradi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["o'tkir","otkir","utkir"] },
    { q: String.raw`$90^\circ$ li burchak qaysi turga kiradi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["to'g'ri","togri","to'gri","tog'ri"] },
    { q: String.raw`$127^\circ$ li burchak qaysi turga kiradi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["o'tmas","otmas","utmas"] },
    { q: String.raw`$180^\circ$ li burchak qaysi turga kiradi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["yoyiq","yoyik"] },
    { q: String.raw`$91^\circ$ li burchak qaysi turga kiradi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["o'tmas","otmas","utmas"], hint: String.raw`Burchakni $90^\circ$ bilan solishtiring — "yaqin" degani "teng" emas.` },
    { q: String.raw`$20^\circ$ li burchakka qo'shni burchak necha gradus?`, a: ["160","160°"], hint: String.raw`Qo'shni burchaklar yig'indisi $180^\circ$.` },
    { q: String.raw`$145^\circ$ li burchakka qo'shni burchak necha gradus?`, a: ["35","35°"] },
    { q: String.raw`$109^\circ$ li burchakka qo'shni burchak necha gradus?`, a: ["71","71°"] },
    { q: String.raw`$\angle 1$ va $\angle 2$ — qo'shni burchaklar, $\angle 1 = 118^\circ$. $\angle 2$ ni toping.`, a: ["62","62°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $40^\circ$. Unga vertikal burchak necha gradus?`, a: ["40","40°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $40^\circ$. Qolgan burchaklarning eng kattasi necha gradus?`, a: ["140","140°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $115^\circ$. To'g'ri chiziqlar orasidagi burchakni toping.`, a: ["65","65°"], hint: String.raw`To'g'ri chiziqlar orasidagi burchak — qo'shni burchaklarning kichigi.` },
    { q: String.raw`Qo'shni burchaklardan biri ikkinchisidan 3 marta katta. Kattasini toping.`, a: ["135","135°"], hint: String.raw`Kichigini $x$ deb, $x + 3x = 180^\circ$ tenglamani tuzing.` },
    { q: String.raw`Qo'shni burchaklardan biri ikkinchisidan 4 marta kichik. Kichigini toping.`, a: ["36","36°"] },
    { q: String.raw`Qo'shni burchaklardan biri ikkinchisidan $50^\circ$ katta. Kichigini toping.`, a: ["65","65°"] },
    { q: String.raw`Qo'shni burchaklar $2 : 7$ nisbatda. Kattasini toping.`, a: ["140","140°"] },
    { q: String.raw`Qo'shni burchaklar $1 : 9$ nisbatda. Kichigini toping.`, a: ["18","18°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikki burchakning yig'indisi $100^\circ$. To'rtta burchakning eng kattasini toping.`, a: ["130","130°"], hint: String.raw`Yig'indisi $180^\circ$ bo'lmasa, bu burchaklar qo'shni emas.` },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan uchta burchakning yig'indisi $250^\circ$. To'rtinchi burchakni toping.`, a: ["110","110°"], hint: String.raw`To'rtta burchak yig'indisi $360^\circ$.` },
    { q: String.raw`$\angle 1$ va $\angle 2$ — qo'shni burchaklar, $\angle 1 = 3 \cdot \angle 2 - 20^\circ$. $\angle 1$ ni toping.`, a: ["130","130°"] },
    { q: String.raw`To'g'ri burchakning bissektrisasi uning tomoni bilan necha gradusli burchak hosil qiladi?`, a: ["45","45°"] },
    { q: String.raw`Qo'shni burchaklarning bissektrisalari orasidagi burchak necha gradus?`, a: ["90","90°"] },
    { q: String.raw`$\angle AOD = 120^\circ$ ni $OB$ va $OC$ nurlar uchta teng burchakka ajratadi. Chizmadagi 6 ta burchakdan nechtasi o'tkir?`, a: ["5","5ta"], hint: String.raw`$\angle AOB, \angle BOC, \angle COD, \angle AOC, \angle BOD, \angle AOD$ ni alohida hisoblang.` },
    { q: String.raw`Qo'shni burchaklarning ikkalasi ham o'tmas bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`Teng burchaklar har doim vertikal burchaklar bo'ladimi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`To'g'ri burchakka vertikal burchak ham to'g'ri burchak bo'ladimi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Soat 3:00 da soat va minut millari orasidagi burchak necha gradus?`, a: ["90","90°"] },
    { q: String.raw`Soat 5:00 da soat va minut millari orasidagi kichik burchak necha gradus?`, a: ["150","150°"] },
    { q: String.raw`Soat 6:00 da soat va minut millari qanday burchak hosil qiladi? (o'tkir, to'g'ri, o'tmas yoki yoyiq deb yozing)`, a: ["yoyiq","yoyik"] },
    { q: String.raw`Soat mili 2 minutda necha gradusga buriladi?`, a: ["1","1°"], hint: String.raw`Soat mili 60 minutda $30^\circ$ ga buriladi.` },
    { q: String.raw`Minut mili 20 minutda necha gradusga buriladi?`, a: ["120","120°"] },
    { q: String.raw`Soat 9:30 da soat va minut millari orasidagi kichik burchak necha gradus?`, a: ["105","105°"], hint: String.raw`Yarim soatda soat mili ham $15^\circ$ yuradi.` },
    { q: String.raw`Qaychi tig'lari bir-biri bilan $35^\circ$ li burchak hosil qilib ochilgan. Qaychi dastalari (halqalari tomonidagi qismlar) orasidagi burchak necha gradus?`, a: ["35","35°"], hint: String.raw`Tig' va dasta bitta to'g'ri chiziq bo'ylab davom etadi.` },
    { q: String.raw`Shlagbaum ko'tarilib, yo'l bilan $70^\circ$ li burchak hosil qildi. Shlagbaum va yo'lning ustundan narigi tomoni orasidagi burchak necha gradus?`, a: ["110","110°"] },
    { q: String.raw`Dumaloq pitsa markazdan o'tuvchi ikkita to'g'ri kesim bilan 4 bo'lakka bo'lindi. Bir bo'lakning burchagi $50^\circ$. Eng katta bo'lakning burchagi necha gradus?`, a: ["130","130°"] },
    { q: String.raw`Ikki ko'cha kesishadi. Chorrahada hosil bo'lgan burchaklardan biri ikkinchisidan 3 marta katta. Kichik burchakni toping.`, a: ["45","45°"] },
    { q: String.raw`* $\angle ABC = 30^\circ$, $\angle CBD = 80^\circ$. $\angle ABD$ ning mumkin bo'lgan barcha qiymatlarini o'sish tartibida, nuqtali vergul (;) bilan ajratib yozing (masalan 10;20).`, a: ["50;110","50°;110°"], hint: String.raw`$BA$ nur $\angle CBD$ ning ichida ham, tashqarisida ham bo'lishi mumkin.` },
    { q: String.raw`* $\angle 1$, $\angle 2$, $\angle 3$ ketma-ket joylashgan va birgalikda yoyiq burchak hosil qiladi. $\angle 2 = 2 \cdot \angle 1$, $\angle 3 = \angle 1 + 40^\circ$. $\angle 3$ ni toping.`, a: ["75","75°"] },
    { q: String.raw`* Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri qolgan uchtasi yig'indisining $\frac{1}{5}$ qismiga teng. Shu burchakni toping.`, a: ["60","60°"] },
    { q: String.raw`* Soat 2:20 da soat va minut millari orasidagi kichik burchak necha gradus?`, a: ["50","50°"], hint: String.raw`Soat mili 12 dan $2 \cdot 30^\circ + 20 \cdot 0{,}5^\circ$ ga burilgan.` }
  ],
  test: [
    {
      q: String.raw`$100^\circ$ li burchak qaysi turga kiradi?`,
      o: [String.raw`o'tkir`, String.raw`to'g'ri`, String.raw`o'tmas`, String.raw`yoyiq`],
      c: 2,
      e: String.raw`$90^\circ &lt; 100^\circ &lt; 180^\circ$, demak o'tmas.`
    },
    {
      q: String.raw`Qo'shni burchaklar yig'indisi nimaga teng?`,
      o: [String.raw`$90^\circ$`, String.raw`$180^\circ$`, String.raw`$360^\circ$`, String.raw`$120^\circ$`],
      c: 1,
      e: String.raw`Qo'shni burchaklar birgalikda yoyiq burchak hosil qiladi: $180^\circ$.`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $70^\circ$. Unga vertikal burchak nechaga teng?`,
      o: [String.raw`$70^\circ$`, String.raw`$110^\circ$`, String.raw`$20^\circ$`, String.raw`$290^\circ$`],
      c: 0,
      e: String.raw`Vertikal burchaklar teng.`
    },
    {
      q: String.raw`$38^\circ$ li burchakka qo'shni burchakni toping.`,
      o: [String.raw`$52^\circ$`, String.raw`$322^\circ$`, String.raw`$38^\circ$`, String.raw`$142^\circ$`],
      c: 3,
      e: String.raw`$180^\circ - 38^\circ = 142^\circ$ ($52^\circ$ — $90^\circ$ gacha to'ldiruvchi, bu xato).`
    },
    {
      q: String.raw`Qo'shni burchaklardan biri ikkinchisidan $40^\circ$ katta. Kattasini toping.`,
      o: [String.raw`$140^\circ$`, String.raw`$110^\circ$`, String.raw`$70^\circ$`, String.raw`$100^\circ$`],
      c: 1,
      e: String.raw`$x + x + 40^\circ = 180^\circ$, $x = 70^\circ$, kattasi $110^\circ$.`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikki burchakning yig'indisi $130^\circ$. To'rtta burchakning eng kattasi nechaga teng?`,
      o: [String.raw`$65^\circ$`, String.raw`$130^\circ$`, String.raw`$115^\circ$`, String.raw`$50^\circ$`],
      c: 2,
      e: String.raw`$130^\circ \ne 180^\circ$, demak burchaklar vertikal: har biri $65^\circ$; qolganlari $180^\circ - 65^\circ = 115^\circ$.`
    },
    {
      q: String.raw`Qaysi tasdiq <b>noto'g'ri</b>?`,
      o: [String.raw`Vertikal burchaklar teng`, String.raw`Qo'shni burchaklar yig'indisi $180^\circ$`, String.raw`Teng burchaklar doim vertikal bo'ladi`, String.raw`To'g'ri burchakka qo'shni burchak to'g'ri burchak`],
      c: 2,
      e: String.raw`Teskari tasdiq noto'g'ri: teng burchaklar turli joyda bo'lishi mumkin.`
    },
    {
      q: String.raw`Qo'shni burchaklar $4 : 5$ nisbatda. Kichigini toping.`,
      o: [String.raw`$80^\circ$`, String.raw`$100^\circ$`, String.raw`$72^\circ$`, String.raw`$90^\circ$`],
      c: 0,
      e: String.raw`$9k = 180^\circ$, $k = 20^\circ$, kichigi $4k = 80^\circ$.`
    },
    {
      q: String.raw`Soat 8:00 da soat va minut millari orasidagi kichik burchak nechaga teng?`,
      o: [String.raw`$240^\circ$`, String.raw`$80^\circ$`, String.raw`$150^\circ$`, String.raw`$120^\circ$`],
      c: 3,
      e: String.raw`Soat mili 12 dan $8 \cdot 30^\circ = 240^\circ$ uzoqda; kichik burchak $360^\circ - 240^\circ = 120^\circ$.`
    },
    {
      q: String.raw`Ikki ko'cha kesishadi. Chorrahadagi burchaklardan biri qolgan uchtasi yig'indisining yarmiga teng. Shu burchakni toping.`,
      o: [String.raw`$90^\circ$`, String.raw`$60^\circ$`, String.raw`$120^\circ$`, String.raw`$180^\circ$`],
      c: 2,
      e: String.raw`$x = \frac{360^\circ - x}{2}$, $3x = 360^\circ$, $x = 120^\circ$.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Burchakning turlari\" bobi: to'g'ri, o'tkir va o'tmas burchaklar; qo'shni va vertikal burchaklar; geometriyada fikrlar ketma-ketligi, 45–52-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob, 13- va 15-tasdiqlar.",
    "Prokl. Evklid \"Negizlar\"ining I kitobiga sharh (Fales haqidagi ma'lumotlar).",
    "A. V. Pogorelov. \"Geometriya\" (maktab darsligi) — \"Qo'shni va vertikal burchaklar\" mavzusi.",
    "Britannica ensiklopediyasi — \"Thales of Miletus\" va \"Angle\" maqolalari."
  ]
};
