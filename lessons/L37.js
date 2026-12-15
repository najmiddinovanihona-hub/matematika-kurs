// 37-dars: Doira yuzi; yarim va chorak doira yuzi
export default {
  n: 37,
  title: "Doira yuzi; yarim va chorak doira yuzi",
  book: "M6-1, 145–150",
  goals: [
    String.raw`Bu darsdan keyin siz doira yuzini kataklar yordamida chamalay olasiz va uni ikki kvadrat yuzi orasida baholay olasiz.`,
    String.raw`Bu darsdan keyin siz doira yuzi formulasi $S = \pi r^2$ qanday kelib chiqishini (doirani bo'laklarga kesib, to'g'ri to'rtburchak yasash orqali) tushuntira olasiz.`,
    String.raw`Bu darsdan keyin siz radius yoki diametr bo'yicha doira yuzini $\pi = 3{,}14$ va $\pi = \dfrac{22}{7}$ yordamida hisoblay olasiz hamda javobni $\pi$ orqali ifodalay olasiz.`,
    String.raw`Bu darsdan keyin siz yarim doira, chorak doira va halqaning yuzini topa olasiz.`,
    String.raw`Bu darsdan keyin siz doira bo'laklari qatnashgan murakkab shakllarning yuzini qo'shish va ayirish yordamida topa olasiz hamda yuzi bo'yicha radiusni topa olasiz.`
  ],
  theory: String.raw`
<h3>Doira yuzi — doira egallagan tekislik qismining kattaligi</h3>
<p>Oldingi darslarda biz doira va aylana elementlari bilan tanishdik va aylana uzunligini hisoblashni o'rgandik. Eslaylik: <b>aylana</b> — markazdan bir xil masofada yotgan nuqtalardan iborat egri <i>chiziq</i>, <b>doira</b> esa aylana va uning ichidagi barcha nuqtalardan iborat tekislik <i>qismi</i>. Aylana uzunligi — bu doiraning "chegarasi" qancha uzunligini bildiradi, xuddi bog' atrofidagi panjara uzunligi kabi. Bugun esa boshqa savolga javob beramiz: doira <b>qancha joy egallaydi</b>? Panjara bilan o'ralgan bog'ning o'zi — maysazor qancha?</p>
<p>Yuzni o'lchash uchun biz kvadrat birliklardan foydalanamiz: $1\ \text{sm}^2$ — tomoni 1 sm bo'lgan kvadratning yuzi, $1\ \text{m}^2$ — tomoni 1 m bo'lgan kvadratning yuzi. To'g'ri to'rtburchakning yuzini topish oson: unga necha qator, har qatorda nechta birlik kvadrat sig'ishini sanaymiz va ko'paytiramiz. Doirada esa muammo bor: uning to'g'ri tomoni yo'q, birlik kvadratlar unga aniq joylashmaydi — chetlarida doim "qirqilgan" kataklar qoladi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Doira yuzi</b> — doira egallagan tekislik qismining kattaligi. U kvadrat birliklarda o'lchanadi: $\text{mm}^2$, $\text{sm}^2$, $\text{dm}^2$, $\text{m}^2$ va hokazo.</div>
<p>Bu darsda biz avval doira yuzini <b>chamalab</b> (taxminan) topamiz, keyin doirani bo'laklarga kesib, uning yuzi uchun aniq formulani keltirib chiqaramiz. So'ngra bu formuladan yarim doira, chorak doira va ulardan tuzilgan shakllarning yuzini topishda foydalanamiz.</p>

<h3>Kataklar yordamida doira yuzini chamalaymiz</h3>
<p>Diametri 10 sm (radiusi 5 sm) bo'lgan doirani 1 sm li katakli qog'ozga chizamiz. Doira to'rtta bir xil chorak doiradan iborat, shuning uchun bitta chorak doiraning yuzini topib, uni 4 ga ko'paytirish kifoya. Chorak doira $5 \times 5$ ta katakdan iborat kvadrat ichida joylashadi.</p>
<figure class="fig"><svg viewBox="0 0 420 290" role="img" aria-label="5 ga 5 katakli panjarada radiusi 5 sm bo'lgan chorak doira: 15 ta to'liq va 7 ta qisman katak"><rect x="40" y="210" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="40" y="170" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="40" y="130" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="40" y="90" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="40" y="50" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="80" y="210" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="80" y="170" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="80" y="130" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="80" y="90" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="80" y="50" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="120" y="210" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="120" y="170" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="120" y="130" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="120" y="90" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="120" y="50" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="160" y="210" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="160" y="170" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="160" y="130" width="40" height="40" fill="var(--blue2)" fill-opacity="0.55"/><rect x="160" y="90" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="200" y="210" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="200" y="170" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><rect x="200" y="130" width="40" height="40" fill="var(--blue2)" fill-opacity="0.2"/><line x1="40" y1="250" x2="40" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="250" x2="240" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="250" x2="80" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="210" x2="240" y2="210" stroke="var(--line)" stroke-width="1.5"/><line x1="120" y1="250" x2="120" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="170" x2="240" y2="170" stroke="var(--line)" stroke-width="1.5"/><line x1="160" y1="250" x2="160" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="130" x2="240" y2="130" stroke="var(--line)" stroke-width="1.5"/><line x1="200" y1="250" x2="200" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="90" x2="240" y2="90" stroke="var(--line)" stroke-width="1.5"/><line x1="240" y1="250" x2="240" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="40" y1="50" x2="240" y2="50" stroke="var(--line)" stroke-width="1.5"/><path d="M40,50 A200 200 0 0 1 240,250" fill="none" stroke="var(--red)" stroke-width="3"/><line x1="40" y1="250" x2="40" y2="50" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="250" x2="240" y2="250" stroke="currentColor" stroke-width="2.5"/><text x="140" y="272" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">5 sm</text><text x="18" y="150" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">5 sm</text><text x="26" y="264" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">O</text><rect x="270" y="80" width="24" height="24" fill="var(--blue2)" fill-opacity="0.55"/><text x="302" y="92" fill="currentColor" font-size="15" font-weight="700" text-anchor="start" dominant-baseline="middle">to'liq katak: 15 ta</text><rect x="270" y="120" width="24" height="24" fill="var(--blue2)" fill-opacity="0.2"/><text x="302" y="132" fill="currentColor" font-size="15" font-weight="700" text-anchor="start" dominant-baseline="middle">qisman katak: 7 ta</text><rect x="270" y="160" width="24" height="24" fill="none" stroke="var(--line)" stroke-width="1.5"/><text x="302" y="172" fill="currentColor" font-size="15" font-weight="700" text-anchor="start" dominant-baseline="middle">1 katak = 1 sm²</text></svg><figcaption>Diametri 10 sm bo'lgan doiraning chorak qismi 1 sm li kataklarda. To'liq kataklar — to'q, qisman kataklar — och rangda.</figcaption></figure>
<p>Endi kataklarni sanaymiz. Ikki xil katak bor:</p>
<ul>
<li><b>to'liq kataklar</b> — butunlay chorak doira ichida yotgan kataklar; rasmda ular 15 ta;</li>
<li><b>qisman kataklar</b> — aylana yoyi kesib o'tgan kataklar; ular 7 ta.</li>
</ul>
<div class="box rule"><b>Qoida.</b> Egri chiziqli shaklning yuzini kataklar bilan chamalash uchun: to'liq kataklar sonini oling va unga qisman kataklar sonining <b>yarmini</b> qo'shing. Bunda har bir qisman katak "o'rtacha yarmi" shakl ichida deb hisoblanadi.</div>
<div class="box ex"><b>1-misol.</b> Rasmdagi chorak doira yordamida diametri 10 sm bo'lgan doira yuzini chamalang.
<ol class="steps">
<li>To'liq kataklar: 15 ta, ya'ni $15\ \text{sm}^2$.</li>
<li>Qisman kataklar: 7 ta, ularning yarmi $7 : 2 = 3{,}5\ \text{sm}^2$.</li>
<li>Chorak doira yuzi $\approx 15 + 3{,}5 = 18{,}5\ \text{sm}^2$.</li>
<li>Butun doira yuzi $\approx 4 \cdot 18{,}5 = 74\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> taxminan $74\ \text{sm}^2$.</p></div>
<p>Keyinroq formula bilan aniq qiymat $78{,}5\ \text{sm}^2$ ekanini ko'ramiz. Chamalash biroz kam natija berdi, chunki rasmga diqqat bilan qarasangiz, qisman kataklarning ko'pchiligi yarmidan ko'prog'i bilan doira ichida yotadi. Kataklar qancha mayda bo'lsa (masalan, 1 mm li), chamalash shuncha aniq bo'ladi, lekin sanash shuncha uzoq davom etadi. Shuning uchun bizga formula kerak!</p>

<h3>Doira yuzi $2r^2$ dan katta, lekin $4r^2$ dan kichik</h3>
<p>Doira yuzini yana bir usulda — ikki kvadrat orasiga "qamab" baholaymiz. Radiusi $r$ bo'lgan doirani olamiz.</p>
<figure class="fig"><svg viewBox="0 0 540 280" role="img" aria-label="Doira tashqi kvadrat ichida va ichki kvadrat doira ichida"><rect x="30" y="30" width="200" height="200" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><circle cx="130" cy="130" r="100" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)" stroke-width="3"/><line x1="130" y1="130" x2="230" y2="130" stroke="var(--red)" stroke-width="2.5"/><text x="180" y="116" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><line x1="130" y1="130" x2="130" y2="30" stroke="var(--red)" stroke-width="2.5"/><text x="118" y="80" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="130" y="258" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">Katta kvadrat: 2r × 2r = 4r²</text><circle cx="400" cy="130" r="100" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)" stroke-width="3"/><path d="M400,30 L500,130 L400,230 L300,130 Z" fill="var(--soft)" fill-opacity="0.8" stroke="currentColor" stroke-width="2"/><line x1="300" y1="130" x2="500" y2="130" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><line x1="400" y1="30" x2="400" y2="230" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><text x="450" y="118" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="412" y="80" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="400" y="258" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">Kichik kvadrat: 4 · r²/2 = 2r²</text></svg><figcaption>Chapda: doira tomoni $2r$ bo'lgan kvadrat ichida — doira yuzi $4r^2$ dan kichik. O'ngda: diagonallari $2r$ bo'lgan kvadrat doira ichida — doira yuzi $2r^2$ dan katta.</figcaption></figure>
<ol>
<li><b>Katta kvadrat.</b> Doirani tomoni $2r$ (diametrga teng) bo'lgan kvadrat ichiga joylaymiz. Bu kvadratning yuzi $2r \cdot 2r = 4r^2$. Doira kvadrat ichida to'liq joylashadi, burchaklarda esa bo'sh joy qoladi. Demak, doira yuzi $4r^2$ dan <b>kichik</b>.</li>
<li><b>Kichik kvadrat.</b> Doira ichiga uchlari aylanada yotgan kvadrat chizamiz. Uning diagonallari — ikkita perpendikulyar diametr. Bu kvadrat katetlari $r$ ga teng 4 ta to'g'ri burchakli uchburchakdan iborat, har birining yuzi $\dfrac{r \cdot r}{2}$. Demak, kichik kvadrat yuzi $4 \cdot \dfrac{r^2}{2} = 2r^2$. Kvadrat doira ichida yotadi, shuning uchun doira yuzi $2r^2$ dan <b>katta</b>.</li>
</ol>
<div class="box tip"><b>Eslab qoling.</b> $2r^2 \lt  S_{\text{doira}} \lt  4r^2$. Doira yuzi taxminan ikkalasining o'rtasida — taxminan $3r^2$ ga teng. Aslida u $3r^2$ dan biroz ko'p: $S \approx 3{,}14 \cdot r^2$. Bu yerda yana o'sha tanish $\pi$ soni paydo bo'ladi!</div>
<div class="box ex"><b>2-misol.</b> Radiusi 5 sm bo'lgan doira yuzi qaysi chegaralar orasida yotadi?
<ol class="steps">
<li>$r^2 = 5 \cdot 5 = 25$.</li>
<li>Pastki chegara: $2r^2 = 50\ \text{sm}^2$; yuqori chegara: $4r^2 = 100\ \text{sm}^2$.</li>
<li>Taxminiy qiymat: $3r^2 = 75\ \text{sm}^2$ — kataklar bilan topgan $74\ \text{sm}^2$ ga juda yaqin.</li>
</ol>
<p><b>Javob:</b> $50\ \text{sm}^2 \lt  S \lt  100\ \text{sm}^2$, taxminan $75\ \text{sm}^2$.</p></div>

<h3>Doirani kesib, to'g'ri to'rtburchak yasaymiz: $S = \pi r^2$</h3>
<p>Endi aniq formulani topamiz. Buning uchun qog'ozdan qirqilgan doira bilan quyidagi tajribani bajaring (darslikda 24 bo'lak tavsiya etiladi, rasmda soddalik uchun 12 bo'lak).</p>
<ol>
<li>Doirani markazdan o'tuvchi chiziqlar bilan teng bo'laklarga (sektorlarga) bo'ling va qirqib oling.</li>
<li>Bo'laklarni bir qatorga navbat bilan — birini uchi tepaga, keyingisini uchi pastga qaratib — tering.</li>
<li>Agar bo'laklar juft bo'lsa, oxirgi bo'lakni teng ikkiga bo'lib, qatorning ikki chetiga qo'yish mumkin — shakl yanada "to'g'ri" bo'ladi.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 680 260" role="img" aria-label="Doira 12 ta bo'lakka kesilib, to'g'ri to'rtburchakka o'xshash shaklga terilgan"><path d="M120,130 L220,130 A100 100 0 0 1 206.6,180 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L206.6,180 A100 100 0 0 1 170,216.6 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L170,216.6 A100 100 0 0 1 120,230 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L120,230 A100 100 0 0 1 70,216.6 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L70,216.6 A100 100 0 0 1 33.4,180 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L33.4,180 A100 100 0 0 1 20,130 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L20,130 A100 100 0 0 1 33.4,80 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L33.4,80 A100 100 0 0 1 70,43.4 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L70,43.4 A100 100 0 0 1 120,30 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L120,30 A100 100 0 0 1 170,43.4 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L170,43.4 A100 100 0 0 1 206.6,80 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M120,130 L206.6,80 A100 100 0 0 1 220,130 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M240,130 L290,130" stroke="currentColor" stroke-width="2.5"/><path d="M282,122 L292,130 L282,138" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M588.82,75 L614.7,171.59 A100 100 0 0 1 562.94,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M537.06,75 L562.94,171.59 A100 100 0 0 1 511.18,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M485.29,75 L511.17,171.59 A100 100 0 0 1 459.41,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M433.53,75 L459.41,171.59 A100 100 0 0 1 407.65,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M381.76,75 L407.64,171.59 A100 100 0 0 1 355.88,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M330,75 L355.88,171.59 A100 100 0 0 1 304.12,171.59 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M355.88,171.59 L330,75 A100 100 0 0 1 381.76,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M407.65,171.59 L381.77,75 A100 100 0 0 1 433.53,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M459.41,171.59 L433.53,75 A100 100 0 0 1 485.29,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M511.17,171.59 L485.29,75 A100 100 0 0 1 537.05,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M562.94,171.59 L537.06,75 A100 100 0 0 1 588.82,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M614.7,171.59 L588.82,75 A100 100 0 0 1 640.58,75 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.2"/><path d="M330,61 L640.58,61" stroke="var(--blue2)" stroke-width="2"/><text x="485.29" y="46" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">eni ≈ aylana yarmi = πr</text><line x1="290.12" y1="75" x2="290.12" y2="175" stroke="var(--red)" stroke-width="2"/><text x="276.12" y="125" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="120" y="250" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">12 ta teng bo'lak</text></svg><figcaption>Doira bo'laklari navbat bilan "tepaga" va "pastga" qaratib terilsa, to'g'ri to'rtburchakka o'xshash shakl chiqadi. Bo'laklar qancha ko'p bo'lsa, o'xshashlik shuncha aniq.</figcaption></figure>
<p>Hosil bo'lgan shakl to'g'ri to'rtburchakka juda o'xshaydi. Uning o'lchamlarini aniqlaymiz:</p>
<ul>
<li><b>Bo'yi (balandligi)</b> — bitta bo'lakning yon tomoni, ya'ni doira <b>radiusi</b> $r$.</li>
<li><b>Eni (asosi)</b> — pastki tomonda aylananing yarmi, tepada esa ikkinchi yarmi yotadi. Demak, asos taxminan <b>aylana uzunligining yarmiga</b> teng: $\dfrac{1}{2} \cdot 2\pi r = \pi r$.</li>
</ul>
<p>Bo'laklar soni ortgan sari, bo'laklar ingichkalashadi, egri qirralar to'g'rilanib boradi va shakl haqiqiy to'g'ri to'rtburchakdan farq qilmay qoladi. Shuning uchun:</p>
$$S_{\text{doira}} = \text{eni} \cdot \text{bo'yi} = \pi r \cdot r = \pi r^2.$$
<div class="box rule"><b>Qoida.</b> Radiusi $r$ bo'lgan doiraning yuzi $$S = \pi r^2 = \pi \cdot r \cdot r.$$ Hisoblashda odatda $\pi \approx 3{,}14$ yoki $\pi \approx \dfrac{22}{7}$ olinadi — masala shartida qaysi biri olinishi aytiladi. Agar radius 7 ga (yoki 7 ga karrali songa) teng bo'lsa, $\dfrac{22}{7}$ qulay: qisqartirish oson.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $\pi r^2$ — bu $\pi \cdot (r \cdot r)$, ya'ni kvadratga faqat radius ko'tariladi. $(\pi r)^2$ emas! Masalan, $r = 2$ bo'lsa, $\pi r^2 = 3{,}14 \cdot 4 = 12{,}56$, $(\pi r)^2 = 6{,}28^2 \approx 39{,}4$ esa noto'g'ri.</div>

<h3>Formuladan foydalanish: misollar</h3>
<div class="box ex"><b>3-misol.</b> Doira radiusi 7 sm. a) Doiraning yuzini $\pi$ orqali ifodalang. b) $\pi = \dfrac{22}{7}$ deb, yuzni hisoblang.
<ol class="steps">
<li>a) $S = \pi r^2 = \pi \cdot 7 \cdot 7 = 49\pi\ \text{sm}^2$.</li>
<li>b) $S = \dfrac{22}{7} \cdot 7 \cdot 7$. Bitta 7 ni maxrajdagi 7 bilan qisqartiramiz: $S = 22 \cdot 7 = 154$.</li>
</ol>
<p><b>Javob:</b> a) $49\pi\ \text{sm}^2$; b) $154\ \text{sm}^2$.</p></div>
<div class="box ex"><b>4-misol.</b> Doira tomoni 10 sm bo'lgan kvadrat qog'ozga joylashtirilgan va uning tomonlariga tegib turibdi. Doira yuzini toping ($\pi = 3{,}14$).
<ol class="steps">
<li>Doira kvadratga tegib turibdi, demak doira diametri kvadrat tomoniga teng: $d = 10$ sm.</li>
<li>Radius: $r = 10 : 2 = 5$ sm.</li>
<li>$S = \pi r^2 = 3{,}14 \cdot 5 \cdot 5 = 3{,}14 \cdot 25 = 78{,}5$.</li>
</ol>
<p><b>Javob:</b> $78{,}5\ \text{sm}^2$. (Kataklar bilan topgan $74\ \text{sm}^2$ — chamalash edi, bu esa aniq qiymat.)</p></div>
<div class="box ex"><b>5-misol.</b> Doira radiusi 11 m. Doiraning yuzini toping ($\pi = 3{,}14$), javobni yuzdan birlar xonasigacha yaxlitlang.
<ol class="steps">
<li>$r^2 = 11 \cdot 11 = 121$.</li>
<li>$S = 3{,}14 \cdot 121 = 379{,}94$.</li>
<li>Natija allaqachon yuzdan birlargacha aniq, yaxlitlash kerak emas.</li>
</ol>
<p><b>Javob:</b> $379{,}94\ \text{m}^2$.</p></div>
<div class="box rule"><b>Qoida.</b> Agar <b>diametr</b> berilgan bo'lsa, avval radiusni toping: $r = d : 2$. Yoki to'g'ridan-to'g'ri $S = \dfrac{\pi d^2}{4}$ formulasidan foydalaning (chunki $r^2 = \dfrac{d}{2} \cdot \dfrac{d}{2} = \dfrac{d^2}{4}$).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Diametrni radius o'rniga qo'yish. Diametri 10 sm bo'lgan doira uchun $3{,}14 \cdot 10 \cdot 10 = 314$ deb yozish noto'g'ri — bu haqiqiy yuzdan ($78{,}5\ \text{sm}^2$) <b>4 marta katta</b>. Rasmda yoki shartda qaysi kesma berilganini — radiusmi yoki diametrmi — doim tekshiring.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Aylana uzunligi va doira yuzini adashtirish. Aylana uzunligi $C = 2\pi r$ — chiziq uzunligi, sm da o'lchanadi. Doira yuzi $S = \pi r^2$ — tekislik qismi, $\text{sm}^2$ da o'lchanadi. Javobda birlikni to'g'ri yozing!</div>
<table class="tbl">
<tr><th></th><th>Aylana uzunligi</th><th>Doira yuzi</th></tr>
<tr><td>Nimani bildiradi</td><td>chegara chizig'ining uzunligi</td><td>egallagan tekislik qismi</td></tr>
<tr><td>Formula ($r$ orqali)</td><td>$C = 2\pi r$</td><td>$S = \pi r^2$</td></tr>
<tr><td>Formula ($d$ orqali)</td><td>$C = \pi d$</td><td>$S = \dfrac{\pi d^2}{4}$</td></tr>
<tr><td>Birligi</td><td>mm, sm, m</td><td>$\text{mm}^2$, $\text{sm}^2$, $\text{m}^2$</td></tr>
<tr><td>$r = 5$ sm, $\pi = 3{,}14$</td><td>$31{,}4$ sm</td><td>$78{,}5\ \text{sm}^2$</td></tr>
</table>

<h3>Halqa yuzi: katta doiradan kichigini ayiramiz</h3>
<p>Ikki aylananing markazi bir xil bo'lsa (bunday aylanalar <b>konsentrik</b> aylanalar deyiladi), ular orasidagi soha <b>halqa</b> deyiladi. Halqani hayotda ko'p uchratamiz: shayba, CD-disk, quduq og'zidagi tosh halqa, mashina g'ildiragi shinasi.</p>
<figure class="fig"><svg viewBox="0 0 320 290" role="img" aria-label="Halqa: radiusi 15 sm va 8 sm bo'lgan doiralar orasidagi soha"><path d="M40,145 A120 120 0 1 0 280,145 A120 120 0 1 0 40,145 Z M96,145 A64 64 0 1 1 224,145 A64 64 0 1 1 96,145 Z" fill="var(--blue2)" fill-opacity="0.5" fill-rule="evenodd" stroke="currentColor" stroke-width="2.5"/><line x1="160" y1="145" x2="244.85" y2="60.15" stroke="var(--red)" stroke-width="2.5"/><text x="214" y="82" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">15 sm</text><line x1="160" y1="145" x2="224" y2="145" stroke="currentColor" stroke-width="2.5"/><text x="192" y="162" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">8 sm</text><circle cx="160" cy="145" r="3.5" fill="currentColor"/></svg><figcaption>Halqa yuzi = katta doira yuzi − kichik doira yuzi.</figcaption></figure>
<div class="box ex"><b>6-misol.</b> Katta doira radiusi 15 sm, kichik doira radiusi 8 sm. Bo'yalgan halqaning yuzini toping ($\pi = 3{,}14$).
<ol class="steps">
<li>Katta doira yuzi: $3{,}14 \cdot 15 \cdot 15 = 3{,}14 \cdot 225 = 706{,}5\ \text{sm}^2$.</li>
<li>Kichik doira yuzi: $3{,}14 \cdot 8 \cdot 8 = 3{,}14 \cdot 64 = 200{,}96\ \text{sm}^2$.</li>
<li>Halqa yuzi: $706{,}5 - 200{,}96 = 505{,}54\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $505{,}54\ \text{sm}^2$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Halqa yuzi $S = \pi R^2 - \pi r^2 = \pi (R^2 - r^2)$. Tekshiramiz: $3{,}14 \cdot (225 - 64) = 3{,}14 \cdot 161 = 505{,}54$ — xuddi shunday! Bu usulda $\pi$ ga faqat bir marta ko'paytiramiz.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Halqa yuzini $\pi (R - r)^2$ deb hisoblash. $3{,}14 \cdot (15 - 8)^2 = 3{,}14 \cdot 49 = 153{,}86$ — bu radiusi 7 sm bo'lgan doiraning yuzi, halqaning emas.</div>

<h3>Radius ikki marta ortsa, yuz to'rt marta ortadi</h3>
<p>Formulada radius <b>kvadratga</b> ko'tariladi. Bu muhim natijaga olib keladi: radiusi 2 marta katta doiraning yuzi 2 marta emas, $2 \cdot 2 = 4$ marta katta bo'ladi.</p>
<table class="tbl">
<tr><th>Radius $r$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>10</th></tr>
<tr><td>Yuz $S$</td><td>$\pi$</td><td>$4\pi$</td><td>$9\pi$</td><td>$16\pi$</td><td>$100\pi$</td></tr>
<tr><td>Necha marta katta (r = 1 ga nisbatan)</td><td>1</td><td>4</td><td>9</td><td>16</td><td>100</td></tr>
</table>
<div class="box fact"><b>Hayotda.</b> Pitsa do'konida: diametri 30 sm bo'lgan bitta pitsa yaxshimi yoki diametri 20 sm bo'lgan ikkita pitsa? Bitta katta pitsa: $3{,}14 \cdot 15^2 = 706{,}5\ \text{sm}^2$. Ikkita kichik pitsa: $2 \cdot 3{,}14 \cdot 10^2 = 628\ \text{sm}^2$. Bitta katta pitsa $78{,}5\ \text{sm}^2$ ko'proq! Garchi $20 + 20 = 40 \gt  30$ bo'lsa ham, yuzlar boshqacha "o'sadi".</div>

<h3>Yarim doira yuzi: $S = \dfrac{\pi r^2}{2}$</h3>
<p>Diametr doirani ikkita teng qismga bo'ladi. Har bir qism <b>yarim doira</b> deyiladi. Doira yuzining yarmi — yarim doira yuzi.</p>
<figure class="fig"><svg viewBox="0 0 540 250" role="img" aria-label="Yarim doira va chorak doira"><path d="M20,190 A110 110 0 0 1 240,190 Z" fill="var(--blue2)" fill-opacity="0.45" stroke="currentColor" stroke-width="2.5"/><line x1="130" y1="190" x2="203.4" y2="108.1" stroke="var(--red)" stroke-width="2.5"/><text x="178" y="160" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="130" y="212" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">d = 2r</text><text x="130" y="240" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">Yarim doira: S = πr² : 2</text><path d="M320,200 L490,200 A170 170 0 0 0 320,30 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2.5"/><path d="M320,184 L336,184 L336,200" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="405" y="214" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="306" y="115" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">r</text><text x="420" y="240" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">Chorak doira: S = πr² : 4</text></svg><figcaption>Yarim doira diametr bo'yicha kesilgan doiraning yarmi; chorak doira ikki perpendikulyar radius bilan ajratilgan to'rtdan bir qism.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> <b>Yarim doira</b> — doiraning diametr bilan ajratilgan yarmi. <b>Chorak doira</b> — doiraning ikkita o'zaro perpendikulyar radius bilan ajratilgan to'rtdan bir qismi.</div>
<div class="box rule"><b>Qoida.</b> $$S_{\text{yarim}} = \dfrac{1}{2} \cdot \pi r^2, \qquad S_{\text{chorak}} = \dfrac{1}{4} \cdot \pi r^2.$$</div>
<div class="box ex"><b>7-misol.</b> Yarim doiraning diametri 42 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$).
<ol class="steps">
<li>Radius $= 42 : 2 = 21$ sm.</li>
<li>$S = \dfrac{1}{2} \cdot \dfrac{22}{7} \cdot 21 \cdot 21$.</li>
<li>Qisqartiramiz: $22 : 2 = 11$, $21 : 7 = 3$. Qoladi: $11 \cdot 3 \cdot 21 = 693$.</li>
</ol>
<p><b>Javob:</b> $693\ \text{sm}^2$.</p></div>
<div class="box ex"><b>8-misol.</b> Yarim doiraning radiusi 8 m. Uning yuzini toping ($\pi = 3{,}14$).
<ol class="steps">
<li>To'liq doira yuzi: $3{,}14 \cdot 8 \cdot 8 = 3{,}14 \cdot 64 = 200{,}96\ \text{m}^2$.</li>
<li>Yarmi: $200{,}96 : 2 = 100{,}48\ \text{m}^2$.</li>
</ol>
<p><b>Javob:</b> $100{,}48\ \text{m}^2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yarim doiraning <b>perimetri</b> bilan <b>yuzini</b> adashtirish. Perimetr — yarim aylana va diametr uzunliklari yig'indisi ($\pi r + 2r$), yuz esa shunchaki doira yuzining yarmi ($\dfrac{\pi r^2}{2}$). Yuzga diametrni "qo'shish" kerak emas!</div>

<h3>Chorak doira yuzi: $S = \dfrac{\pi r^2}{4}$</h3>
<p>Ikkita o'zaro perpendikulyar diametr doirani to'rtta teng chorak doiraga bo'ladi. Shuning uchun chorak doiraning yuzi butun doira yuzining to'rtdan biriga teng. Chorak doirani hayotda ko'p ko'ramiz: eshik ochilganda polda chizadigan izi, xona burchagidagi burchak javon, burchakka bog'langan echki o'tlaydigan maydon.</p>
<div class="box ex"><b>9-misol.</b> Chorak doiraning radiusi 4 sm. Uning yuzini toping ($\pi = 3{,}14$).
<ol class="steps">
<li>$S = \dfrac{1}{4} \cdot 3{,}14 \cdot 4 \cdot 4$.</li>
<li>$\dfrac{1}{4} \cdot 16 = 4$, shuning uchun $S = 3{,}14 \cdot 4 = 12{,}56$.</li>
</ol>
<p><b>Javob:</b> $12{,}56\ \text{sm}^2$.</p></div>
<div class="box ex"><b>10-misol.</b> Shakl radiusi 7 sm bo'lgan 4 ta bir xil chorak doiradan tuzilgan (ular uchlari bilan bir nuqtada tutashgan). Shaklning yuzini toping ($\pi = \dfrac{22}{7}$).
<ol class="steps">
<li>4 ta chorak doira birgalikda bitta to'liq doiraga teng: $4 \cdot \dfrac{1}{4} \pi r^2 = \pi r^2$.</li>
<li>$S = \dfrac{22}{7} \cdot 7 \cdot 7 = 22 \cdot 7 = 154$.</li>
</ol>
<p><b>Javob:</b> $154\ \text{sm}^2$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Doiraning istalgan "ulushi"ning yuzi xuddi shu ulush bilan hisoblanadi: yarmi — $\dfrac{1}{2}\pi r^2$, choragi — $\dfrac{1}{4}\pi r^2$, to'rtdan uch qismi — $\dfrac{3}{4}\pi r^2$. Masalan, radiusi 4 sm bo'lgan doiraning $\dfrac{3}{4}$ qismi: $\dfrac{3}{4} \cdot 3{,}14 \cdot 16 = 37{,}68\ \text{sm}^2$.</div>

<h3>Murakkab shakllar: bo'laklarga ajratamiz, qo'shamiz yoki ayiramiz</h3>
<p>Ko'p shakllar doira, yarim doira, chorak doira, kvadrat va to'g'ri to'rtburchaklardan tuzilgan bo'ladi. Ularning yuzini topish uchun ikki usuldan foydalanamiz:</p>
<ul>
<li><b>Qo'shish:</b> shakl bir nechta tanish bo'lakdan tuzilgan bo'lsa, bo'laklar yuzlarini qo'shamiz (masalan, kvadrat + yarim doira — deraza shakli).</li>
<li><b>Ayirish:</b> shakl katta shakldan bir qismini olib tashlash natijasida hosil bo'lgan bo'lsa, katta shakl yuzidan olib tashlangan qism yuzini ayiramiz (masalan, halqa).</li>
</ul>
<figure class="fig"><svg viewBox="0 0 440 250" role="img" aria-label="Katta yarim doiradan ikkita kichik yarim doira olib tashlangan shakl"><path d="M24,215 A196 196 0 0 1 416,215 A98 98 0 0 0 220,215 A98 98 0 0 0 24,215 Z" fill="var(--blue2)" fill-opacity="0.5" stroke="currentColor" stroke-width="2.5"/><line x1="24" y1="215" x2="416" y2="215" stroke="currentColor" stroke-width="2.5"/><text x="122" y="234" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">14 sm</text><text x="318" y="234" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">14 sm</text></svg><figcaption>Katta yarim doiraning diametri 28 sm; uning ichidan diametri 14 sm bo'lgan ikkita yarim doira olib tashlangan.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Rasmda 3 ta yarim doira tasvirlangan: kattasining diametri 28 sm, ikkita kichigining diametri 14 sm dan. Bo'yalgan sohaning yuzini toping ($\pi = \dfrac{22}{7}$).
<ol class="steps">
<li>Katta yarim doira ($r = 14$): $\dfrac{1}{2} \cdot \dfrac{22}{7} \cdot 14 \cdot 14 = 11 \cdot 2 \cdot 14 = 308\ \text{sm}^2$.</li>
<li>Ikkita kichik yarim doira ($r = 7$): $2 \cdot \dfrac{1}{2} \cdot \dfrac{22}{7} \cdot 7 \cdot 7 = 154\ \text{sm}^2$ (ikki yarim — bitta to'liq doira).</li>
<li>Bo'yalgan soha: $308 - 154 = 154\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $154\ \text{sm}^2$.</p></div>
<figure class="fig"><svg viewBox="0 0 300 270" role="img" aria-label="Kvadrat ichida chorak doira, bo'yalgan qism burchakda"><rect x="40" y="20" width="210" height="210" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M40,230 L250,230 A210 210 0 0 0 40,20 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><path d="M40,20 L250,20 L250,230 A210 210 0 0 0 40,20 Z" fill="var(--red)" fill-opacity="0.45"/><text x="145" y="250" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">7 sm</text><text x="20" y="125" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">7 sm</text></svg><figcaption>Kvadrat ichiga chorak doira joylangan; bo'yalgan qism = kvadrat − chorak doira.</figcaption></figure>
<div class="box ex"><b>12-misol.</b> Tomoni 7 sm bo'lgan kvadrat ichiga radiusi 7 sm bo'lgan chorak doira joylangan. Bo'yalgan sohaning yuzini toping ($\pi = \dfrac{22}{7}$).
<ol class="steps">
<li>Kvadrat yuzi: $7 \cdot 7 = 49\ \text{sm}^2$.</li>
<li>Chorak doira yuzi: $\dfrac{1}{4} \cdot \dfrac{22}{7} \cdot 7 \cdot 7 = \dfrac{154}{4} = \dfrac{77}{2}\ \text{sm}^2$.</li>
<li>Bo'yalgan soha: $49 - \dfrac{77}{2} = \dfrac{98}{2} - \dfrac{77}{2} = \dfrac{21}{2} = 10\dfrac{1}{2} = 10{,}5\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $10{,}5\ \text{sm}^2$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Murakkab shakl bilan ishlashda: 1) shaklni tanish bo'laklarga ajrating; 2) har bir bo'lakning radiusi yoki tomonini rasmdan aniqlang (diametr berilgan bo'lsa — ikkiga bo'ling!); 3) qo'shish yoki ayirishni hal qiling; 4) birlikni ($\text{sm}^2$) yozing.</div>

<h3>Teskari masala: yuzi bo'yicha radiusni topamiz</h3>
<p>Ba'zan doiraning yuzi ma'lum bo'ladi, radiusini topish kerak. Buning uchun formulani "orqaga" qo'llaymiz: $\pi r^2 = S$ bo'lsa, $r^2 = S : \pi$. So'ngra qaysi son o'z-o'ziga ko'paytirilganda $r^2$ hosil bo'lishini topamiz.</p>
<div class="box ex"><b>13-misol.</b> Doiraning yuzi $154\ \text{sm}^2$ ($\pi = \dfrac{22}{7}$). Radiusini toping.
<ol class="steps">
<li>$r^2 = 154 : \dfrac{22}{7} = 154 \cdot \dfrac{7}{22} = 7 \cdot 7 = 49$.</li>
<li>$7 \cdot 7 = 49$, demak $r = 7$ sm.</li>
</ol>
<p><b>Javob:</b> $r = 7$ sm.</p></div>
<div class="box ex"><b>14-misol.</b> Doiraning yuzi $314\ \text{m}^2$ ($\pi = 3{,}14$). Diametrini toping.
<ol class="steps">
<li>$r^2 = 314 : 3{,}14 = 100$.</li>
<li>$10 \cdot 10 = 100$, demak $r = 10$ m.</li>
<li>$d = 2r = 20$ m.</li>
</ol>
<p><b>Javob:</b> $d = 20$ m.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Natural sonlar kvadratlarini bilish teskari masalalarni tezlashtiradi: $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400$.</div>

<h3>Doira yuzi tarixi: Misrdan Samarqandgacha</h3>
<div class="box fact"><b>Tarixdan.</b> Taxminan 3600 yil avval yozilgan qadimgi Misr papirusida (Rind papirusi) doira yuzini topishning shunday qoidasi bor: diametrning $\dfrac{1}{9}$ qismini ayirib, qolganini kvadratga ko'taring. Bu usul $\pi \approx \dfrac{256}{81} \approx 3{,}16$ deb olishga teng — o'sha davr uchun ajoyib aniqlik!</div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Arximed (miloddan avvalgi III asr) doira yuzi katetlari radius va aylana uzunligiga teng bo'lgan to'g'ri burchakli uchburchak yuziga teng ekanini isbotladi: $\dfrac{1}{2} \cdot 2\pi r \cdot r = \pi r^2$. U doira ichiga va tashqarisiga 96 burchakli ko'pburchaklar chizib, $3\dfrac{10}{71} \lt  \pi \lt  3\dfrac{1}{7}$ ekanini topdi. Bizning $\dfrac{22}{7} = 3\dfrac{1}{7}$ yaqinlashuvimiz aynan Arximeddan qolgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> 1424-yilda Samarqandda, Mirzo Ulug'bek rasadxonasida ishlagan olim G'iyosiddin Jamshid al-Koshiy $\pi$ sonini verguldan keyin 16 xona aniqligida hisobladi. Bu rekord qariyb 180 yil davomida hech kim tomonidan yangilanmagan.</div>
<p>Qadimdan matematiklar "doira kvadraturasi" masalasi ustida bosh qotirishgan: faqat sirkul va chizg'ich yordamida yuzi berilgan doira yuziga teng kvadrat yasash mumkinmi? Faqat 1882-yilda nemis matematigi Ferdinand Lindemann bu ish mumkin emasligini isbotladi — sababi $\pi$ sonining o'ziga xos xususiyatlarida.</p>

<h3>Xulosa</h3>
<ul>
<li>Doira yuzi — doira egallagan tekislik qismi; kvadrat birliklarda ($\text{sm}^2$, $\text{m}^2$) o'lchanadi.</li>
<li>Kataklar bilan chamalash: to'liq kataklar + qisman kataklarning yarmi. Baholash: $2r^2 \lt  S \lt  4r^2$.</li>
<li>Doirani bo'laklarga kesib, to'g'ri to'rtburchakka o'xshash shakl yasaymiz: eni $\pi r$, bo'yi $r$, shuning uchun $S = \pi r^2$.</li>
<li>Diametr berilsa: $r = d : 2$ yoki $S = \dfrac{\pi d^2}{4}$.</li>
<li>Yarim doira: $S = \dfrac{\pi r^2}{2}$; chorak doira: $S = \dfrac{\pi r^2}{4}$; to'rtta chorak — bitta doira.</li>
<li>Halqa: $S = \pi (R^2 - r^2)$. Murakkab shakl — bo'laklarga ajratib, qo'shamiz yoki ayiramiz.</li>
<li>Radius $k$ marta ortsa, yuz $k^2$ marta ortadi.</li>
<li>Teskari masala: $r^2 = S : \pi$, so'ng kvadrati $r^2$ ga teng sonni topamiz.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Diametri 6 sm bo'lgan doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>Radius: $r = 6 : 2 = 3$ sm.</li><li>$S = \pi r^2 = \dfrac{22}{7} \cdot 3 \cdot 3 = \dfrac{198}{7}$.</li><li>$\dfrac{198}{7} = 28\dfrac{2}{7} \approx 28{,}29$.</li></ol>`,
      a: String.raw`$\dfrac{198}{7} = 28\dfrac{2}{7}\ \text{sm}^2 \approx 28{,}29\ \text{sm}^2$`
    },
    {
      q: String.raw`O nuqta — doira markazi, radius 42 m. Doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>$S = \dfrac{22}{7} \cdot 42 \cdot 42$.</li><li>$42 : 7 = 6$, shuning uchun $S = 22 \cdot 6 \cdot 42 = 5544$.</li></ol>`,
      a: String.raw`$5544\ \text{m}^2$`
    },
    {
      q: String.raw`Radiusi 18 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>$r^2 = 18 \cdot 18 = 324$.</li><li>$S = 3{,}14 \cdot 324 = 1017{,}36$.</li></ol>`,
      a: String.raw`$1017{,}36\ \text{sm}^2$`
    },
    {
      q: String.raw`Radiusi 26 m bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>$r^2 = 26 \cdot 26 = 676$.</li><li>$S = 3{,}14 \cdot 676 = 2122{,}64$.</li></ol>`,
      a: String.raw`$2122{,}64\ \text{m}^2$`
    },
    {
      q: String.raw`Radiusi 7,5 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javobni yuzdan birlar xonasigacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>$r^2 = 7{,}5 \cdot 7{,}5 = 56{,}25$.</li><li>$S = 3{,}14 \cdot 56{,}25 = 176{,}625$.</li><li>Yuzdan birlar xonasigacha: mingdan birlar raqami 5, shuning uchun yuqoriga yaxlitlaymiz: $176{,}63$.</li></ol>`,
      a: String.raw`$\approx 176{,}63\ \text{sm}^2$`
    },
    {
      q: String.raw`Yarim doiraning diametri 28 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>$r = 28 : 2 = 14$ sm.</li><li>To'liq doira: $\dfrac{22}{7} \cdot 14 \cdot 14 = 616$.</li><li>Yarim doira: $616 : 2 = 308$.</li></ol>`,
      a: String.raw`$308\ \text{sm}^2$`
    },
    {
      q: String.raw`Yarim doiraning radiusi 12 sm. Uning yuzini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>To'liq doira: $3{,}14 \cdot 144 = 452{,}16$.</li><li>Yarim doira: $452{,}16 : 2 = 226{,}08$.</li></ol>`,
      a: String.raw`$226{,}08\ \text{sm}^2$`
    },
    {
      q: String.raw`Chorak doiraning radiusi 35 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>To'liq doira: $\dfrac{22}{7} \cdot 35 \cdot 35 = 22 \cdot 5 \cdot 35 = 3850$.</li><li>Chorak doira: $3850 : 4 = 962{,}5$.</li></ol>`,
      a: String.raw`$962{,}5\ \text{sm}^2$`
    },
    {
      q: String.raw`Chorak doiraning radiusi 22 sm. Uning yuzini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>To'liq doira: $3{,}14 \cdot 484 = 1519{,}76$.</li><li>Chorak doira: $1519{,}76 : 4 = 379{,}94$.</li></ol>`,
      a: String.raw`$379{,}94\ \text{sm}^2$`
    },
    {
      q: String.raw`Halqa: katta doira diametri 28 sm, kichik doira diametri 14 sm (markazlari bir xil). Halqa yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>Radiuslar: $R = 14$ sm, $r = 7$ sm.</li><li>Katta doira: $\dfrac{22}{7} \cdot 14 \cdot 14 = 616$; kichik doira: $\dfrac{22}{7} \cdot 7 \cdot 7 = 154$.</li><li>Halqa: $616 - 154 = 462$.</li></ol>`,
      a: String.raw`$462\ \text{sm}^2$`
    },
    {
      q: String.raw`Tomoni 14 sm bo'lgan kvadrat ichiga diametri 14 sm bo'lgan doira chizilgan. Kvadratning doiradan tashqaridagi (bo'yalgan) qismi yuzini toping ($\pi = \dfrac{22}{7}$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>Kvadrat yuzi: $14 \cdot 14 = 196$.</li><li>Doira yuzi ($r = 7$): $\dfrac{22}{7} \cdot 7 \cdot 7 = 154$.</li><li>Bo'yalgan qism: $196 - 154 = 42$.</li></ol>`,
      a: String.raw`$42\ \text{sm}^2$`
    },
    {
      q: String.raw`Doiraning yuzi $78{,}5\ \text{sm}^2$. Uning diametrini toping ($\pi = 3{,}14$ deb oling).`,
      steps: String.raw`<ol class="steps"><li>$\pi r^2 = 78{,}5$, demak $r^2 = 78{,}5 : 3{,}14 = 25$.</li><li>Qaysi son o'z-o'ziga ko'paytirilsa 25 chiqadi? $5 \cdot 5 = 25$, demak $r = 5$ sm.</li><li>$d = 2r = 10$ sm.</li></ol>`,
      a: String.raw`$10$ sm`
    }
  ],
  homework: [
    { q: String.raw`Radiusi 10 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["314"], hint: String.raw`S = πr² formulasiga r = 10 ni qo'ying.` },
    { q: String.raw`Radiusi 14 sm bo'lgan doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["616"], hint: String.raw`14 × 14 ni 7 ga qisqartirib hisoblang.` },
    { q: String.raw`Radiusi 21 sm bo'lgan doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["1386"], hint: String.raw`21 ni 7 ga qisqartiring.` },
    { q: String.raw`Radiusi 3 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["28.26","28,26"], hint: String.raw`3,14 ni 9 ga ko'paytiring.` },
    { q: String.raw`Diametri 8 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["50.24","50,24"], hint: String.raw`Avval radiusni toping: r = d : 2.` },
    { q: String.raw`Diametri 12 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["113.04","113,04"], hint: String.raw`Radius 12 emas, 6 ga teng.` },
    { q: String.raw`Diametri 70 sm bo'lgan doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["3850"], hint: String.raw`r = 35; 35 ni 7 ga qisqartiring.` },
    { q: String.raw`Radiusi 9 sm bo'lgan doiraning yuzini $\pi$ orqali ifodalang (masalan <b>25π</b> ko'rinishida yozing, $\pi$ ni hisoblamang). Javobga birlik yozmang.`, a: ["81π","81pi","81*π","81*pi"], hint: String.raw`S = π · r · r; π ni harf sifatida qoldiring.` },
    { q: String.raw`Radiusi 1,2 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$ deb oling). Javobni yuzdan birlar xonasigacha yaxlitlang, $\text{sm}^2$ da.`, a: ["4.52","4,52"], hint: String.raw`1,2 × 1,2 = 1,44; so'ng 3,14 ga ko'paytiring va yaxlitlang.` },
    { q: String.raw`Yarim doiraning radiusi 10 sm. Uning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["157"], hint: String.raw`Yarim doira yuzi = πr² : 2.` },
    { q: String.raw`Yarim doiraning diametri 14 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["77"], hint: String.raw`Avval r = 14 : 2 ni toping.` },
    { q: String.raw`Yarim doiraning diametri 56 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["1232"], hint: String.raw`r = 28; to'liq doira yuzining yarmini oling.` },
    { q: String.raw`Chorak doiraning radiusi 14 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["154"], hint: String.raw`Chorak doira yuzi = πr² : 4.` },
    { q: String.raw`Chorak doiraning radiusi 10 sm. Uning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["78.5","78,5"], hint: String.raw`To'liq doira yuzini 4 ga bo'ling.` },
    { q: String.raw`Chorak doiraning radiusi 7 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javobni o'nli kasr ko'rinishida yozing (masalan 12,5), $\text{sm}^2$ da.`, a: ["38.5","38,5","77/2"], hint: String.raw`154 ni 4 ga bo'ling.` },
    { q: String.raw`Doiradan uning chorak qismi kesib olindi (doiraning $\dfrac{3}{4}$ qismi qoldi). Radius 4 sm. Qolgan qismning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["37.68","37,68"], hint: String.raw`To'liq doira yuzining 3/4 qismini oling.` },
    { q: String.raw`Chorak doiraning radiusi 12 sm. Uning yuzini $\pi$ orqali ifodalang (masalan <b>5π</b> ko'rinishida). Javobga birlik yozmang.`, a: ["36π","36pi","36*π","36*pi"], hint: String.raw`144 ni 4 ga bo'ling, π ni qoldiring.` },
    { q: String.raw`Halqa — markazi umumiy bo'lgan ikki aylana orasidagi soha. Katta doira radiusi 10 sm, kichigining radiusi 6 sm. Halqa yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["200.96","200,96"], hint: String.raw`Katta doira yuzidan kichik doira yuzini ayiring.` },
    { q: String.raw`Halqaning tashqi radiusi 21 sm, ichki radiusi 14 sm. Halqa yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["770"], hint: String.raw`S = π(R² − r²).` },
    { q: String.raw`Tomoni 10 sm bo'lgan kvadrat ichiga eng katta doira chizildi (doira kvadrat tomonlariga tegadi). Kvadratning doiradan tashqaridagi qismi yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["21.5","21,5"], hint: String.raw`Doiraning diametri kvadrat tomoniga teng.` },
    { q: String.raw`Tomoni 14 sm bo'lgan kvadratning bir uchini markaz qilib, radiusi 14 sm bo'lgan chorak doira chizildi. Kvadratning chorak doiradan tashqaridagi qismi yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["42"], hint: String.raw`Kvadrat yuzidan chorak doira yuzini ayiring.` },
    { q: String.raw`Diametri 20 sm bo'lgan yarim doira ichida, uning diametri ustida yonma-yon diametri 10 sm bo'lgan ikkita yarim doira qirqib olindi. Qolgan shakl yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["78.5","78,5"], hint: String.raw`Katta yarim doiradan ikkita kichik yarim doirani ayiring.` },
    { q: String.raw`Doiraning yuzi 154 $\text{sm}^2$. Uning radiusini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob sm da.`, a: ["7"], hint: String.raw`r · r = 154 : (22/7).` },
    { q: String.raw`Doiraning yuzi 314 $\text{sm}^2$. Uning radiusini toping ($\pi = 3{,}14$ deb oling). Javob sm da.`, a: ["10"], hint: String.raw`314 ni 3,14 ga bo'lib, r² ni toping.` },
    { q: String.raw`Doiraning yuzi 50,24 $\text{sm}^2$. Uning <b>diametrini</b> toping ($\pi = 3{,}14$ deb oling). Javob sm da.`, a: ["8"], hint: String.raw`Avval r² = 50,24 : 3,14 ni toping.` },
    { q: String.raw`Yarim doiraning yuzi 77 $\text{sm}^2$. Uning radiusini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob sm da.`, a: ["7"], hint: String.raw`To'liq doira yuzi 2 × 77 bo'ladi.` },
    { q: String.raw`Pitsaning diametri 30 sm. Pitsa yuzi necha $\text{sm}^2$? ($\pi = 3{,}14$ deb oling)`, a: ["706.5","706,5"], hint: String.raw`Radius 15 sm.` },
    { q: String.raw`Doira shaklidagi gilamning radiusi 1,5 m. Gilam yuzi necha $\text{m}^2$? ($\pi = 3{,}14$ deb oling)`, a: ["7.065","7,065"], hint: String.raw`1,5 × 1,5 = 2,25.` },
    { q: String.raw`Bog'dagi sug'orish moslamasi atrofidagi 9 m gacha bo'lgan joyni (doira shaklida) sug'oradi. Sug'oriladigan maydon yuzi necha $\text{m}^2$? ($\pi = 3{,}14$ deb oling)`, a: ["254.34","254,34"], hint: String.raw`Radius 9 m bo'lgan doira yuzi.` },
    { q: String.raw`Dumaloq stol ustining diametri 1,2 m. Stol usti yuzi necha $\text{m}^2$? ($\pi = 3{,}14$ deb oling)`, a: ["1.1304","1,1304"], hint: String.raw`Radius 0,6 m.` },
    { q: String.raw`Yarim doira shaklidagi gulzorning radiusi 7 m. Har $1\ \text{m}^2$ ga 4 tadan ko'chat ekiladi. Hammasi bo'lib nechta ko'chat kerak? ($\pi = \dfrac{22}{7}$ deb oling)`, a: ["308"], hint: String.raw`Avval gulzor yuzini toping.` },
    { q: String.raw`Echki uzunligi 21 m bo'lgan arqon bilan to'g'ri burchakli devor burchagiga (ichki tomondan) bog'langan. Echki faqat chorak doira shaklidagi maydonda o'tlay oladi. Bu maydon yuzi necha $\text{m}^2$? ($\pi = \dfrac{22}{7}$ deb oling). Javobni o'nli kasr ko'rinishida yozing.`, a: ["346.5","346,5","693/2"], hint: String.raw`Radius — arqon uzunligi.` },
    { q: String.raw`Diametri 30 sm bo'lgan bitta pitsa va diametri 20 sm bo'lgan ikkita pitsa bor. Bitta katta pitsa ikkita kichigidan necha $\text{sm}^2$ ko'p? ($\pi = 3{,}14$ deb oling)`, a: ["78.5","78,5"], hint: String.raw`Bitta katta: r = 15; ikkita kichik: 2 × π · 10².` },
    { q: String.raw`Sirk arenasining diametri 13 m. Arena yuzi necha $\text{m}^2$? ($\pi = 3{,}14$ deb oling). Javobni butun songacha yaxlitlang.`, a: ["133"], hint: String.raw`r = 6,5 m; 6,5 × 6,5 = 42,25.` },
    { q: String.raw`Doiraning radiusi 3 marta orttirildi. Uning yuzi necha marta ortadi?`, a: ["9"], hint: String.raw`Yangi radius 3r, yangi yuz π · (3r)².` },
    { q: String.raw`Deraza pastki qismi tomoni 14 dm bo'lgan kvadrat, ustki qismi esa diametri 14 dm bo'lgan yarim doira. Derazaning butun yuzi necha $\text{dm}^2$? ($\pi = \dfrac{22}{7}$ deb oling)`, a: ["273"], hint: String.raw`Kvadrat yuziga yarim doira yuzini qo'shing.` },
    { q: String.raw`★ Doiraning yuzi 1386 $\text{sm}^2$. Shu doira chegarasi bo'lgan aylananing uzunligini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob sm da.`, a: ["132"], hint: String.raw`Avval radiusni toping, keyin C = 2πr.` },
    { q: String.raw`★ Kvadrat ichiga chizilgan doiraning (doira kvadratning to'rtala tomoniga tegadi) yuzi 78,5 $\text{sm}^2$. Kvadratning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["100"], hint: String.raw`Doira radiusidan kvadrat tomonini toping: tomon = 2r.` },
    { q: String.raw`★ Kvadratning tomoni 20 sm. Uning har bir uchini markaz qilib, radiusi 10 sm bo'lgan chorak doira kesib olindi. Qolgan qismning yuzini toping ($\pi = 3{,}14$ deb oling). Javob $\text{sm}^2$ da.`, a: ["86"], hint: String.raw`To'rtta chorak doira birgalikda bitta to'liq doira bo'ladi.` },
    { q: String.raw`★ Aylananing uzunligi 44 sm. Shu aylana bilan chegaralangan doiraning yuzini toping ($\pi = \dfrac{22}{7}$ deb oling). Javob $\text{sm}^2$ da.`, a: ["154"], hint: String.raw`2πr = 44 dan r ni toping.` }
  ],
  test: [
    {
      q: String.raw`Radiusi $r$ bo'lgan doiraning yuzi qaysi formula bilan topiladi?`,
      o: [String.raw`$2\pi r$`, String.raw`$\pi r^2$`, String.raw`$\pi d$`, String.raw`$2r^2$`],
      c: 1,
      e: String.raw`Doira yuzi $S = \pi r^2$. $2\pi r$ va $\pi d$ — aylana uzunligi formulalari.`
    },
    {
      q: String.raw`Diametri 10 sm bo'lgan doiraning yuzini toping ($\pi = 3{,}14$).`,
      o: [String.raw`$314\ \text{sm}^2$`, String.raw`$31{,}4\ \text{sm}^2$`, String.raw`$78{,}5\ \text{sm}^2$`, String.raw`$15{,}7\ \text{sm}^2$`],
      c: 2,
      e: String.raw`$r = 5$ sm, $S = 3{,}14 \cdot 25 = 78{,}5\ \text{sm}^2$. 314 — diametrni radius o'rnida olish xatosi.`
    },
    {
      q: String.raw`Yarim doiraning yuzi qaysi formula bilan topiladi?`,
      o: [String.raw`$\dfrac{\pi r^2}{2}$`, String.raw`$\pi r^2$`, String.raw`$\dfrac{\pi r^2}{4}$`, String.raw`$\pi r$`],
      c: 0,
      e: String.raw`Yarim doira — doiraning yarmi, shuning uchun $S = \dfrac{\pi r^2}{2}$.`
    },
    {
      q: String.raw`Yarim doiraning radiusi 14 sm. Uning yuzini toping ($\pi = \dfrac{22}{7}$).`,
      o: [String.raw`$616\ \text{sm}^2$`, String.raw`$154\ \text{sm}^2$`, String.raw`$44\ \text{sm}^2$`, String.raw`$308\ \text{sm}^2$`],
      c: 3,
      e: String.raw`To'liq doira $\dfrac{22}{7} \cdot 14 \cdot 14 = 616$, yarmi $308\ \text{sm}^2$.`
    },
    {
      q: String.raw`Chorak doiraning radiusi 20 sm. Uning yuzini toping ($\pi = 3{,}14$).`,
      o: [String.raw`$1256\ \text{sm}^2$`, String.raw`$314\ \text{sm}^2$`, String.raw`$628\ \text{sm}^2$`, String.raw`$31{,}4\ \text{sm}^2$`],
      c: 1,
      e: String.raw`To'liq doira $3{,}14 \cdot 400 = 1256$, chorak qismi $1256 : 4 = 314\ \text{sm}^2$.`
    },
    {
      q: String.raw`Doiraning radiusi 2 marta orttirilsa, uning yuzi qanday o'zgaradi?`,
      o: [String.raw`2 marta ortadi`, String.raw`o'zgarmaydi`, String.raw`4 marta ortadi`, String.raw`8 marta ortadi`],
      c: 2,
      e: String.raw`$\pi (2r)^2 = 4\pi r^2$ — yuz 4 marta ortadi.`
    },
    {
      q: String.raw`Halqaning tashqi radiusi 5 sm, ichki radiusi 3 sm. Halqa yuzini toping ($\pi = 3{,}14$).`,
      o: [String.raw`$50{,}24\ \text{sm}^2$`, String.raw`$12{,}56\ \text{sm}^2$`, String.raw`$106{,}76\ \text{sm}^2$`, String.raw`$6{,}28\ \text{sm}^2$`],
      c: 0,
      e: String.raw`$3{,}14 \cdot (25 - 9) = 3{,}14 \cdot 16 = 50{,}24$. $\pi(5-3)^2 = 12{,}56$ — xato usul.`
    },
    {
      q: String.raw`Doiraning yuzi $616\ \text{sm}^2$ ($\pi = \dfrac{22}{7}$). Uning radiusi nechaga teng?`,
      o: [String.raw`28 sm`, String.raw`196 sm`, String.raw`98 sm`, String.raw`14 sm`],
      c: 3,
      e: String.raw`$r^2 = 616 : \dfrac{22}{7} = 196$, $r = 14$ sm, chunki $14 \cdot 14 = 196$.`
    },
    {
      q: String.raw`Tomoni 10 m bo'lgan kvadrat maydonning o'rtasida radiusi 5 m bo'lgan doira shaklidagi gulzor bor. Maydonning gulzordan tashqari qismi yuzi qancha ($\pi = 3{,}14$)?`,
      o: [String.raw`$78{,}5\ \text{m}^2$`, String.raw`$21{,}5\ \text{m}^2$`, String.raw`$68{,}6\ \text{m}^2$`, String.raw`$84{,}3\ \text{m}^2$`],
      c: 1,
      e: String.raw`$100 - 3{,}14 \cdot 25 = 100 - 78{,}5 = 21{,}5\ \text{m}^2$.`
    },
    {
      q: String.raw`Echki 6 m arqon bilan to'g'ri burchakli devor burchagiga ichki tomondan bog'langan va chorak doira shaklidagi maydonda o'tlaydi. Bu maydon yuzi qancha ($\pi = 3{,}14$)?`,
      o: [String.raw`$113{,}04\ \text{m}^2$`, String.raw`$56{,}52\ \text{m}^2$`, String.raw`$28{,}26\ \text{m}^2$`, String.raw`$9{,}42\ \text{m}^2$`],
      c: 2,
      e: String.raw`$\dfrac{1}{4} \cdot 3{,}14 \cdot 36 = 28{,}26\ \text{m}^2$. 9,42 — chorak aylana uzunligi, yuz emas.`
    }
  ],
  sources: [
      "Matematika darsligi, 1-qism (M6-1) — \"Doiraning yuzi\" va \"Yarim va chorak doira yuzi\" mavzulari, 145–152-betlar.",
      "Arximed. \"Doirani o'lchash haqida\" (Measurement of a Circle) risolasi.",
      "Rind papirusi (Rhind Mathematical Papyrus), Britaniya muzeyi to'plami — 50-masala (doira yuzi).",
      "G'iyosiddin Jamshid al-Koshiy. \"Aylana haqida risola\" (ar-Risola al-muhitiya), 1424-yil.",
      "Encyclopaedia Britannica: \"Pi\" maqolasi."
  ]
};
