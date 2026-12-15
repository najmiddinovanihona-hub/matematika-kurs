// 19-dars: Butun sonlarni qo'shish va ayirish
export default {
  n: 19,
  title: "Butun sonlarni qo'shish va ayirish",
  book: "M7, 37",
  goals: [
    "Bu darsdan keyin siz ishoralari bir xil va ishoralari har xil butun sonlarni tez va xatosiz qo'sha olasiz.",
    "Bu darsdan keyin siz ayirishni \"qarama-qarshi sonni qo'shish\" deb tushunib, $a - b = a + (-b)$ qoidasi bilan istalgan butun sonlarni ayira olasiz.",
    "Bu darsdan keyin siz qo'shish va ayirishni algebraik tugmalar (nol juftliklar) va sonlar o'qidagi sakrashlar yordamida tasvirlay olasiz.",
    "Bu darsdan keyin siz bir nechta qo'shish va ayirishdan iborat ifodalarni qulay usulda hisoblab, noma'lum qo'shiluvchi yoki ayriluvchini topa olasiz.",
    "Bu darsdan keyin siz harorat, dengiz sathi, bank hisobi, foyda-zarar va vaqt mintaqalariga doir hayotiy masalalarni butun sonlar yordamida yecha olasiz."
  ],
  theory: String.raw`
<h3>Butun sonlar — natural sonlar, nol va ularning qarama-qarshilari</h3>
<p>Oldingi darsda biz manfiy sonlar bilan tanishdik va ularni sonlar o'qida belgiladik. Endi navbatdagi qadam — ular ustida <b>amallar bajarish</b>. Bu darsda qo'shish va ayirishni, keyingi darsda esa ko'paytirish va bo'lishni o'rganamiz. Avval asosiy tushunchalarni qisqacha eslab olamiz.</p>
<div class="box def"><b>Ta'rif.</b> Natural sonlar $1, 2, 3, 4, \ldots$ <b>musbat butun sonlar</b> deb ham ataladi. Ularning oldiga minus ishorasi qo'yilsa, <b>manfiy butun sonlar</b> $-1, -2, -3, -4, \ldots$ hosil bo'ladi. Musbat butun sonlar, nol va manfiy butun sonlar birgalikda <b>butun sonlar</b> deyiladi: $$\ldots,\ -4,\ -3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ 4,\ \ldots$$</div>
<p>Nol na musbat, na manfiy son. U sonlar o'qida musbat va manfiy sonlarni ajratib turadi: o'ngda musbat sonlar, chapda manfiy sonlar joylashgan.</p>
<div class="box def"><b>Ta'rif.</b> Sonlar o'qida noldan bir xil masofada, lekin qarama-qarshi tomonda yotgan ikki son <b>qarama-qarshi sonlar</b> deyiladi. Masalan, $5$ va $-5$, $12$ va $-12$. Nolning qarama-qarshisi — nolning o'zi.</div>
<p>Sonning qarama-qarshisini hosil qilish uchun uning <b>ishorasini o'zgartiramiz</b>, ya'ni oldiga minus qo'yamiz: $3$ ning qarama-qarshisi $-(3) = -3$, $-3$ ning qarama-qarshisi esa $-(-3) = 3$. Demak, <b>manfiy sonning qarama-qarshisi musbat son</b> bo'ladi: "minus beshning minusi — musbat besh".</p>
<div class="box def"><b>Ta'rif.</b> Sonning <b>moduli</b> (absolyut qiymati) — sonlar o'qida shu sondan nolgacha bo'lgan masofa. U $|a|$ kabi belgilanadi: $|7| = 7$, $|-7| = 7$, $|0| = 0$. Modul hech qachon manfiy bo'lmaydi.</div>
<p>Modul tushunchasi bizga juda kerak bo'ladi: qo'shish qoidalarida "sonning o'zi" emas, aynan uning <b>moduli</b> (ishorasiz qismi) bilan ishlaymiz.</p>

<h3>Algebraik tugmalar: har bir butun son — tugmalar to'plami</h3>
<p>Darslikda butun sonlar <b>algebraik tugmalar</b> yordamida tasvirlanadi. Har bir tugmaning ikki tomoni bor: bir tomonida $1$, ikkinchi tomonida $-1$ yozilgan. Tugmani ag'darsak, son qarama-qarshisiga aylanadi: $-(1) = -1$ va $-(-1) = 1$.</p>
<ul>
<li>$4$ ni hosil qilish uchun to'rtta $1$ tugma olamiz: $1 + 1 + 1 + 1 = 4$.</li>
<li>$-3$ ni hosil qilish uchun uchta $-1$ tugma olamiz: $(-1) + (-1) + (-1) = -3$.</li>
</ul>
<div class="box def"><b>Ta'rif.</b> Bitta $1$ tugma va bitta $-1$ tugma birgalikda <b>nol juftlik</b> deyiladi, chunki $1 + (-1) = 0$. Nol juftlikni istalgan to'plamga qo'shish yoki undan olib tashlash mumkin — bunda son o'zgarmaydi.</div>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Uchta musbat va beshta manfiy tugma: uchta nol juftlik olib tashlanadi, ikkita manfiy tugma qoladi">
<circle cx="60" cy="50" r="22" fill="var(--blue2)"/><text x="60" y="56" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">1</text>
<circle cx="120" cy="50" r="22" fill="var(--blue2)"/><text x="120" y="56" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">1</text>
<circle cx="180" cy="50" r="22" fill="var(--blue2)"/><text x="180" y="56" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">1</text>
<circle cx="60" cy="110" r="22" fill="var(--red)"/><text x="60" y="116" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">−1</text>
<circle cx="120" cy="110" r="22" fill="var(--red)"/><text x="120" y="116" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">−1</text>
<circle cx="180" cy="110" r="22" fill="var(--red)"/><text x="180" y="116" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">−1</text>
<circle cx="240" cy="110" r="22" fill="var(--red)"/><text x="240" y="116" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">−1</text>
<circle cx="300" cy="110" r="22" fill="var(--red)"/><text x="300" y="116" fill="currentColor" font-size="18" text-anchor="middle" font-weight="700">−1</text>
<rect x="32" y="22" width="56" height="116" rx="14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="92" y="22" width="56" height="116" rx="14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="152" y="22" width="56" height="116" rx="14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<text x="120" y="170" fill="currentColor" font-size="16" text-anchor="middle">3 ta nol juftlik = 0</text>
<text x="270" y="170" fill="currentColor" font-size="16" text-anchor="middle">qoladi</text>
<text x="350" y="70" fill="currentColor" font-size="20" font-weight="700">3 + (−5)</text>
<text x="350" y="110" fill="currentColor" font-size="20">= 0 + (−2)</text>
<text x="350" y="150" fill="currentColor" font-size="20" font-weight="700">= −2</text>
</svg><figcaption>$3 + (-5)$: uchta nol juftlikni olib tashlaymiz, ikkita $-1$ tugma qoladi.</figcaption></figure>
<p>Bu model juda qulay: qo'shish — bu tugmalarni bir joyga to'plash, so'ng nol juftliklarni olib tashlash. Qaysi rangdagi tugmalar ko'p bo'lsa, javob shu ishorali bo'ladi; ortib qolgan tugmalar soni esa javobning moduli bo'ladi.</p>

<h3>Ishoralari bir xil sonlarni qo'shish — modullar qo'shiladi, ishora saqlanadi</h3>
<p>Ikki musbat sonni qo'shishni bilamiz: $5 + 1 = 6$. Ikki manfiy sonni qo'shsak-chi? Masalan, $(-3) + (-2)$. Uchta $-1$ tugmaga yana ikkita $-1$ tugma qo'shamiz — jami beshta $-1$ tugma bo'ladi. Demak, $(-3) + (-2) = -5$. Buni qisqaroq $-3 - 2 = -5$ kabi ham yozamiz.</p>
<div class="box rule"><b>Qoida.</b> Ishoralari bir xil ikki sonni qo'shish uchun ularning <b>modullarini qo'shamiz</b> va natija oldiga <b>umumiy ishorani</b> qo'yamiz. Ikki musbat sonning yig'indisi musbat, ikki manfiy sonning yig'indisi manfiy bo'ladi.</div>
<div class="box ex"><b>1-misol.</b> $(-8) + (-7)$ ni hisoblang.
<ol class="steps">
<li>Ikkala son manfiy — ishoralari bir xil. Javob manfiy bo'ladi.</li>
<li>Modullarni qo'shamiz: $8 + 7 = 15$.</li>
<li>Umumiy ishorani qo'yamiz: $(-8) + (-7) = -8 - 7 = -15$.</li>
</ol>
<p><b>Javob:</b> $-15$.</p></div>
<div class="box ex"><b>2-misol.</b> $(-16) + (-14)$ va $(-27) + (-3)$ ni hisoblang.
<ol class="steps">
<li>$(-16) + (-14)$: modullar yig'indisi $16 + 14 = 30$, ishora manfiy, javob $-30$.</li>
<li>$(-27) + (-3)$: modullar yig'indisi $27 + 3 = 30$, ishora manfiy, javob $-30$.</li>
</ol>
<p><b>Javob:</b> ikkalasi ham $-30$.</p></div>
<p>Hayotiy ma'nosi: agar siz do'stingizdan avval 8 ming so'm, keyin yana 7 ming so'm qarz olsangiz, jami qarzingiz 15 ming so'm bo'ladi. Qarzga qarz qo'shilsa, qarz kattalashadi.</p>

<h3>Ishoralari har xil sonlarni qo'shish — kattasidan kichigi ayiriladi</h3>
<p>Endi $(-5) + 2$ ni hisoblaylik. Beshta $-1$ tugma va ikkita $1$ tugma olamiz. Ikkita nol juftlik hosil bo'ladi va ular olib tashlanadi. Uchta $-1$ tugma qoladi: $(-5) + 2 = -3$. Manfiy tugmalar ko'p bo'lgani uchun javob manfiy chiqdi.</p>
<div class="box rule"><b>Qoida.</b> Ishoralari har xil ikki sonni qo'shish uchun <b>katta moduldan kichik modulni ayiramiz</b> va natija oldiga <b>moduli katta bo'lgan sonning ishorasini</b> qo'yamiz. Qarama-qarshi sonlarning yig'indisi nolga teng: $a + (-a) = 0$.</div>
<div class="box ex"><b>3-misol.</b> $25 + (-11)$ ni hisoblang.
<ol class="steps">
<li>Ishoralar har xil. Modullar: $|25| = 25$, $|-11| = 11$.</li>
<li>Katta moduldan kichigini ayiramiz: $25 - 11 = 14$.</li>
<li>Moduli katta son — $25$, u musbat. Demak, javob musbat.</li>
</ol>
<p><b>Javob:</b> $25 + (-11) = 25 - 11 = 14$.</p></div>
<div class="box ex"><b>4-misol.</b> $(-16) + 9$ ni hisoblang.
<ol class="steps">
<li>Ishoralar har xil. Modullar: $16$ va $9$.</li>
<li>Ayiramiz: $16 - 9 = 7$.</li>
<li>Moduli katta son $-16$ manfiy, shuning uchun javob manfiy: $-7$.</li>
<li>Boshqa yo'l: o'rinlarini almashtiramiz: $(-16) + 9 = 9 + (-16) = 9 - 16 = -7$.</li>
</ol>
<p><b>Javob:</b> $-7$.</p></div>
<div class="box ex"><b>5-misol.</b> $-37 + 37$ va $0 + (-12)$ ni hisoblang.
<ol class="steps">
<li>$-37$ va $37$ — qarama-qarshi sonlar, ularning yig'indisi $0$ (37 ta nol juftlik).</li>
<li>Nolga istalgan sonni qo'shsak, o'sha son chiqadi: $0 + (-12) = -12$.</li>
</ol>
<p><b>Javob:</b> $0$ va $-12$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Hisoblashdan oldin javob ishorasini oldindan ayting: qaysi "tugmalar" ko'p — musbatmi yoki manfiymi? Masalan, $14 + (-26)$ da manfiy qism katta, demak javob manfiy: $-(26 - 14) = -12$.</div>

<h3>Sonlar o'qida qo'shish: musbat son — o'ngga, manfiy son — chapga</h3>
<p>Qo'shishni sonlar o'qidagi harakat deb tasavvur qilish ham juda foydali. Birinchi qo'shiluvchi — boshlang'ich nuqta. Ikkinchi qo'shiluvchi musbat bo'lsa, shuncha birlik <b>o'ngga</b>, manfiy bo'lsa — shuncha birlik <b>chapga</b> yuramiz.</p>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Sonlar o'qida 2 dan 5 birlik chapga sakrab -3 ga tushish">
<line x1="20" y1="120" x2="540" y2="120" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="2">
<line x1="40" y1="112" x2="40" y2="128"/><line x1="80" y1="112" x2="80" y2="128"/><line x1="120" y1="112" x2="120" y2="128"/><line x1="160" y1="112" x2="160" y2="128"/><line x1="200" y1="112" x2="200" y2="128"/><line x1="240" y1="112" x2="240" y2="128"/><line x1="280" y1="108" x2="280" y2="132"/><line x1="320" y1="112" x2="320" y2="128"/><line x1="360" y1="112" x2="360" y2="128"/><line x1="400" y1="112" x2="400" y2="128"/><line x1="440" y1="112" x2="440" y2="128"/><line x1="480" y1="112" x2="480" y2="128"/><line x1="520" y1="112" x2="520" y2="128"/></g>
<g fill="currentColor" font-size="15" text-anchor="middle">
<text x="40" y="150">−6</text><text x="80" y="150">−5</text><text x="120" y="150">−4</text><text x="160" y="150">−3</text><text x="200" y="150">−2</text><text x="240" y="150">−1</text><text x="280" y="150">0</text><text x="320" y="150">1</text><text x="360" y="150">2</text><text x="400" y="150">3</text><text x="440" y="150">4</text><text x="480" y="150">5</text><text x="520" y="150">6</text></g>
<path d="M280 112 Q320 70 360 112" fill="none" stroke="var(--blue2)" stroke-width="3"/>
<path d="M360 112 Q260 10 160 112" fill="none" stroke="var(--red)" stroke-width="3"/>
<circle cx="160" cy="120" r="7" fill="var(--red)"/>
<text x="320" y="70" fill="currentColor" font-size="15" text-anchor="middle">+2</text>
<text x="260" y="40" fill="currentColor" font-size="15" text-anchor="middle">+(−5): 5 birlik chapga</text>
</svg><figcaption>$2 + (-5) = -3$: noldan 2 birlik o'ngga, so'ng 5 birlik chapga.</figcaption></figure>
<p>Darslikdagi muammo: muzlagan go'shtning harorati $-3^{\circ}\mathrm{C}$ edi, isitilganda 4 gradusga ko'tarildi. Termometr ustuni $-3$ dan 4 bo'lim yuqoriga chiqadi: $-2, -1, 0, 1$. Demak, $(-3) + 4 = 1$, oxirgi harorat $1^{\circ}\mathrm{C}$.</p>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Termometr: harorat -3 dan 4 gradusga ko'tarilib 1 ga yetadi">
<rect x="60" y="20" width="36" height="200" rx="18" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="78" cy="228" r="22" fill="var(--red)"/>
<rect x="70" y="120" width="16" height="110" fill="var(--red)"/>
<line x1="100" y1="160" x2="120" y2="160" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor" font-size="14">
<text x="126" y="45">5</text><text x="126" y="85">3</text><text x="126" y="125">1</text><text x="126" y="145">0</text><text x="126" y="165">−1</text><text x="126" y="205">−3</text></g>
<g stroke="currentColor" stroke-width="1.5">
<line x1="100" y1="40" x2="112" y2="40"/><line x1="100" y1="80" x2="112" y2="80"/><line x1="100" y1="120" x2="112" y2="120"/><line x1="100" y1="140" x2="116" y2="140"/><line x1="100" y1="200" x2="112" y2="200"/></g>
<path d="M170 200 L170 134" stroke="var(--blue2)" stroke-width="4" fill="none"/>
<polygon points="170,120 162,136 178,136" fill="var(--blue2)"/>
<text x="190" y="170" fill="currentColor" font-size="17">+4 °C</text>
<text x="250" y="80" fill="currentColor" font-size="18" font-weight="700">Boshida: −3 °C</text>
<text x="250" y="120" fill="currentColor" font-size="18">Ko'tarildi: +4 °C</text>
<text x="250" y="160" fill="currentColor" font-size="18" font-weight="700">Oxirida: (−3) + 4 = 1 °C</text>
</svg><figcaption>Har bir bo'lim 1 °C. Harorat ko'tarilsa — musbat son qo'shiladi.</figcaption></figure>

<h3>Qo'shish xossalari butun sonlar uchun ham o'rinli</h3>
<p>Darslikdagi kuzatuvni eslaylik: $2 + 3 = 3 + 2$ va $(-5) + 4 = 4 + (-5) = -1$. Natural sonlar uchun bilgan barcha qo'shish xossalari butun sonlar uchun ham saqlanadi.</p>
<table class="tbl">
<tr><th>Xossa</th><th>Yozilishi</th><th>Misol</th></tr>
<tr><td>O'rin almashtirish (kommutativlik)</td><td>$a + b = b + a$</td><td>$(-5) + 4 = 4 + (-5) = -1$</td></tr>
<tr><td>Guruhlash (assotsiativlik)</td><td>$(a + b) + c = a + (b + c)$</td><td>$(-7 + 3) + 7 = 3 + (-7 + 7) = 3$</td></tr>
<tr><td>Nol qo'shish</td><td>$a + 0 = a$</td><td>$-9 + 0 = -9$</td></tr>
<tr><td>Qarama-qarshi sonlar</td><td>$a + (-a) = 0$</td><td>$18 + (-18) = 0$</td></tr>
</table>
<p>Bu xossalar uzun yig'indilarni <b>qulay tartibda</b> hisoblashga imkon beradi: avval barcha musbat sonlarni, keyin barcha manfiy sonlarni alohida qo'shamiz, oxirida ikki natijani qo'shamiz.</p>
<div class="box ex"><b>6-misol.</b> $7 + (-12) + (-6) + 15$ ni hisoblang.
<ol class="steps">
<li>Musbat qo'shiluvchilar: $7 + 15 = 22$.</li>
<li>Manfiy qo'shiluvchilar: $(-12) + (-6) = -18$.</li>
<li>Natijalarni qo'shamiz: $22 + (-18) = 4$.</li>
</ol>
<p><b>Javob:</b> $4$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Yig'indida qarama-qarshi sonlar uchrasa, ularni darhol "yo'q qiling": $17 + (-9) + (-17) + 9 = (17 + (-17)) + ((-9) + 9) = 0 + 0 = 0$.</div>

<h3>Ayirish — qarama-qarshi sonni qo'shish demak</h3>
<p>Endi ayirishni ko'rib chiqamiz. $7 - 3$ ni tugmalarda hisoblash oson: yettita $1$ tugmadan uchtasini olib tashlaymiz, to'rtta qoladi. Lekin $3 - 5$ chi? Uchta $1$ tugmadan beshtasini olib tashlab bo'lmaydi! Bu yerda nol juftliklar yordamga keladi: to'plamga <b>2 ta nol juftlik</b> qo'shamiz (son o'zgarmaydi, hali ham 3 ga teng). Endi beshta $1$ tugma bor — ularni olib tashlaymiz. Ikkita $-1$ tugma qoladi: $3 - 5 = -2$.</p>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="3 - 5: uchta musbat tugmaga ikkita nol juftlik qo'shiladi, beshta musbat tugma olib tashlanadi, ikkita manfiy tugma qoladi">
<circle cx="50" cy="60" r="20" fill="var(--blue2)"/><circle cx="100" cy="60" r="20" fill="var(--blue2)"/><circle cx="150" cy="60" r="20" fill="var(--blue2)"/>
<circle cx="200" cy="60" r="20" fill="var(--blue2)"/><circle cx="250" cy="60" r="20" fill="var(--blue2)"/>
<circle cx="200" cy="115" r="20" fill="var(--red)"/><circle cx="250" cy="115" r="20" fill="var(--red)"/>
<g fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">
<text x="50" y="66">1</text><text x="100" y="66">1</text><text x="150" y="66">1</text><text x="200" y="66">1</text><text x="250" y="66">1</text><text x="200" y="121">−1</text><text x="250" y="121">−1</text></g>
<rect x="24" y="34" width="252" height="52" rx="16" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<text x="150" y="25" fill="currentColor" font-size="15" text-anchor="middle">bu 5 ta 1 tugmani olib tashlaymiz</text>
<text x="225" y="160" fill="currentColor" font-size="15" text-anchor="middle">2 ta nol juftlik qo'shildi</text>
<text x="330" y="70" fill="currentColor" font-size="20" font-weight="700">3 − 5</text>
<text x="330" y="110" fill="currentColor" font-size="20">= 3 + (−5)</text>
<text x="330" y="150" fill="currentColor" font-size="20" font-weight="700">= −2</text>
</svg><figcaption>Kerakli tugmalar yetmasa, nol juftliklar qo'shamiz — son o'zgarmaydi.</figcaption></figure>
<p>E'tibor bering: $3 - 5$ ning natijasi $3 + (-5)$ ning natijasi bilan bir xil. Bu tasodif emas. Musbat tugmani olib tashlash bilan manfiy tugmani qo'shish bir xil natija beradi.</p>
<div class="box rule"><b>Qoida.</b> Biror sondan ikkinchi sonni ayirish — birinchi songa ikkinchi sonning <b>qarama-qarshisini qo'shish</b> demakdir: $$a - b = a + (-b).$$ Xususan, manfiy sonni ayirish musbat sonni qo'shishga teng: $a - (-b) = a + b$.</div>
<p>Shunday qilib, har qanday ayirishni qo'shishga aylantiramiz va yuqoridagi qo'shish qoidalarini qo'llaymiz. Ikki qadam: <b>(1)</b> ayirish belgisini qo'shishga, ayriluvchini esa qarama-qarshisiga almashtiring; <b>(2)</b> qo'shing.</p>
<div class="box ex"><b>7-misol.</b> $(-2) - 4$ ni hisoblang.
<ol class="steps">
<li>Ayirishni qo'shishga aylantiramiz: $(-2) - 4 = (-2) + (-4)$.</li>
<li>Ishoralari bir xil: $2 + 4 = 6$, ishora manfiy.</li>
<li>Tugmalarda: ikkita $-1$ tugmadan to'rtta $1$ tugmani olib tashlash uchun 4 ta nol juftlik qo'shamiz, to'rtta $1$ ni olsak, oltita $-1$ qoladi.</li>
</ol>
<p><b>Javob:</b> $-6$.</p></div>
<div class="box ex"><b>8-misol.</b> $(-4) - (-1)$ va $4 - (-3)$ ni hisoblang.
<ol class="steps">
<li>$(-4) - (-1) = -4 + 1 = -3$ (to'rtta $-1$ tugmadan bittasini olib tashladik).</li>
<li>$4 - (-3) = 4 + 3 = 7$ (to'rtta $1$ tugmaga 3 ta nol juftlik qo'shib, uchta $-1$ ni olib tashladik — yettita $1$ qoldi).</li>
</ol>
<p><b>Javob:</b> $-3$ va $7$.</p></div>
<div class="box ex"><b>9-misol.</b> $13 - 21$, $-14 - 24$ va $-11 - (-25)$ ni hisoblang.
<ol class="steps">
<li>$13 - 21 = 13 + (-21) = -(21 - 13) = -8$.</li>
<li>$-14 - 24 = (-14) + (-24) = -38$.</li>
<li>$-11 - (-25) = -11 + 25 = 14$.</li>
</ol>
<p><b>Javob:</b> $-8$; $-38$; $14$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ayirish <b>kommutativ emas</b>: $3 - 5 = -2$, lekin $5 - 3 = 2$. Ayirishda sonlarning o'rnini almashtirsak, javob qarama-qarshisiga aylanadi: $a - b = -(b - a)$.</div>

<h3>Sonlar o'qida ayirish va ikki son orasidagi masofa</h3>
<p>Sonlar o'qida $a - b$ ni topish uchun $a$ nuqtadan boshlaymiz va <b>teskari yo'nalishda</b> yuramiz: musbat sonni ayirsak — chapga, manfiy sonni ayirsak — o'ngga. Masalan, $-1 - (-4)$: $-1$ dan 4 birlik o'ngga yurib $3$ ga kelamiz.</p>
<p>Ayirishning yana bir muhim ma'nosi — <b>farq</b>, ya'ni ikki son orasidagi masofa. Sonlar o'qida $a$ va $b$ nuqtalar orasidagi masofa katta sondan kichik sonni ayirishga teng.</p>
<div class="box ex"><b>10-misol.</b> Vertolyot dengiz sathidan 120 m balandlikda, suv osti kemasi esa dengiz sathidan 39 m pastda. Ular orasidagi vertikal masofa qancha?
<ol class="steps">
<li>Dengiz sathini 0 deb olamiz: vertolyot $120$ m, kema $-39$ m.</li>
<li>Masofa = katta son − kichik son: $120 - (-39) = 120 + 39 = 159$.</li>
</ol>
<p><b>Javob:</b> 159 m.</p></div>
<figure class="fig"><svg viewBox="0 0 520 270" role="img" aria-label="Vertolyot dengiz sathidan 120 m yuqorida, suv osti kemasi 39 m pastda, orasidagi masofa 159 m">
<rect x="20" y="170" width="480" height="90" fill="var(--blue2)" fill-opacity="0.25"/>
<line x1="20" y1="170" x2="500" y2="170" stroke="var(--blue2)" stroke-width="3"/>
<text x="30" y="162" fill="currentColor" font-size="15">dengiz sathi: 0 m</text>
<rect x="160" y="40" width="70" height="26" rx="12" fill="currentColor"/>
<line x1="140" y1="32" x2="250" y2="32" stroke="currentColor" stroke-width="3"/>
<line x1="195" y1="32" x2="195" y2="40" stroke="currentColor" stroke-width="3"/>
<text x="245" y="60" fill="currentColor" font-size="16">+120 m</text>
<ellipse cx="195" cy="235" rx="50" ry="14" fill="currentColor"/>
<text x="255" y="240" fill="currentColor" font-size="16">−39 m</text>
<line x1="380" y1="53" x2="380" y2="235" stroke="var(--red)" stroke-width="3"/>
<polygon points="380,45 372,60 388,60" fill="var(--red)"/><polygon points="380,243 372,228 388,228" fill="var(--red)"/>
<text x="392" y="120" fill="currentColor" font-size="16">120 − (−39)</text>
<text x="392" y="145" fill="currentColor" font-size="16" font-weight="700">= 159 m</text>
</svg><figcaption>Dengiz sathidan yuqori — musbat, pastda — manfiy. Masofa — balandliklar ayirmasi.</figcaption></figure>
<p>Xuddi shunday, harorat o'zgarishi = oxirgi harorat − boshlang'ich harorat. Agar harorat $-5^{\circ}\mathrm{C}$ dan $11^{\circ}\mathrm{C}$ gacha ko'tarilsa, o'zgarish $11 - (-5) = 16$ gradus.</p>

<h3>Bir nechta amalli ifodalar va qavslarni olib tashlash</h3>
<p>Qo'shish va ayirish aralash kelgan ifodalarda chapdan o'ngga ketma-ket hisoblaymiz yoki avval barcha ayirishlarni qo'shishga aylantirib, so'ng qulay guruhlaymiz. Ishoralar bilan ishlashda quyidagi qisqa qoidalar yordam beradi:</p>
<table class="tbl">
<tr><th>Yozuv</th><th>Qisqa ko'rinish</th><th>Misol</th></tr>
<tr><td>$+(+a)$</td><td>$+a$</td><td>$5 + (+3) = 5 + 3 = 8$</td></tr>
<tr><td>$+(-a)$</td><td>$-a$</td><td>$5 + (-3) = 5 - 3 = 2$</td></tr>
<tr><td>$-(+a)$</td><td>$-a$</td><td>$5 - (+3) = 5 - 3 = 2$</td></tr>
<tr><td>$-(-a)$</td><td>$+a$</td><td>$5 - (-3) = 5 + 3 = 8$</td></tr>
</table>
<p>Qisqacha: <b>bir xil ishoralar yonma-yon kelsa — plyus, har xil ishoralar kelsa — minus</b>.</p>
<div class="box ex"><b>11-misol.</b> $3 - (-8) + (-4)$ ning qiymatini toping.
<ol class="steps">
<li>Qavslarni olib tashlaymiz: $3 - (-8) + (-4) = 3 + 8 - 4$.</li>
<li>Chapdan o'ngga: $3 + 8 = 11$, $11 - 4 = 7$.</li>
</ol>
<p><b>Javob:</b> $7$.</p></div>
<div class="box ex"><b>12-misol.</b> $-19 - (-15) + 10$ ning qiymatini toping.
<ol class="steps">
<li>$-19 - (-15) + 10 = -19 + 15 + 10$.</li>
<li>Musbatlar: $15 + 10 = 25$; manfiylar: $-19$.</li>
<li>$25 + (-19) = 6$.</li>
</ol>
<p><b>Javob:</b> $6$.</p></div>

<h3>Noma'lum qo'shiluvchi va ayriluvchini topish</h3>
<p>Natural sonlardagi kabi: noma'lum qo'shiluvchini topish uchun yig'indidan ma'lum qo'shiluvchini ayiramiz; noma'lum ayriluvchini topish uchun kamayuvchidan ayirmani ayiramiz; noma'lum kamayuvchini topish uchun ayirmaga ayriluvchini qo'shamiz.</p>
<div class="box ex"><b>13-misol.</b> Tushirib qoldirilgan sonni toping: $7 + \square = 3$ va $-8 - \square = 10$.
<ol class="steps">
<li>$\square = 3 - 7 = -4$. Tekshiruv: $7 + (-4) = 3$ ✓.</li>
<li>$\square = -8 - 10 = -18$. Tekshiruv: $-8 - (-18) = -8 + 18 = 10$ ✓.</li>
</ol>
<p><b>Javob:</b> $-4$ va $-18$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Har doim tekshiring: topilgan sonni o'rniga qo'yib, tenglik bajarilishini ko'ring. Bu bitta ishora xatosini ham ushlab qoladi.</div>

<h3>Hayotda: harorat, pul, foyda-zarar va vaqt mintaqalari</h3>
<p>Butun sonlarni qo'shish va ayirish kundalik hayotda doimo uchraydi. Asosiy fikr: bir yo'nalishni musbat, qarama-qarshi yo'nalishni manfiy deb olamiz.</p>
<ul>
<li><b>Bank hisobi.</b> Kirim — musbat, chiqim — manfiy. Hisobga 100 000 so'm kirim qilib, 120 000 so'm chiqim qilsangiz: $100\,000 + (-120\,000) = -20\,000$, ya'ni pul 20 000 so'mga kamayadi.</li>
<li><b>Foyda va zarar.</b> Ali biznesining 4 oylik natijalari: $-23$, $-6$, $9$, $17$ (million so'm). Umumiy natija: $(-23) + (-6) + 9 + 17 = -3$, ya'ni 3 million so'm zarar.</li>
<li><b>Yo'nalish.</b> Shimol — musbat, janub — manfiy. Janubga 16 km, shimolga 33 km, janubga 12 km: $-16 + 33 - 12 = 5$, mashina boshlang'ich nuqtadan 5 km shimolda.</li>
</ul>
<div class="box ex"><b>14-misol.</b> Avgust oyida O'zbekiston GMT+5, Nyu-York GMT−4 vaqt mintaqasida. O'zbekiston vaqti Nyu-York vaqtidan necha soat oldinda? O'zbekistonda 9-avgust soat 3:00 bo'lsa, Nyu-Yorkda soat necha?
<ol class="steps">
<li>Mintaqalar ayirmasi: $5 - (-4) = 5 + 4 = 9$ soat.</li>
<li>Nyu-York vaqti 9 soat orqada: $3 - 9 = -6$. Manfiy soat — oldingi kun: $24 + (-6) = 18$.</li>
</ol>
<p><b>Javob:</b> 9 soat oldinda; Nyu-Yorkda 8-avgust soat 18:00.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Grinvich vaqti (GMT) Angliyaning Grinvich shahridagi Qirollik rasadxonasi orqali o'tuvchi bosh meridian bo'yicha hisoblanadi. "GMT+5" yozuvi Toshkent vaqti Grinvichdan 5 soat oldinda ekanini, "GMT−4" esa 4 soat orqada ekanini bildiradi. Ikki shahar vaqt farqi — shunchaki ikki butun sonning ayirmasi.</div>
<div class="box fact"><b>Tarixdan.</b> Manfiy sonlar bilan qo'shish va ayirish qoidalarini qadimgi Xitoy matematiklari bilishgan: "To'qqiz bobda matematika san'ati" kitobida musbat sonlar qizil, manfiy sonlar qora hisob tayoqchalari bilan ko'rsatilgan. VII asrda hind olimi Braxmagupta "boylik" (musbat) va "qarz" (manfiy) qoidalarini yozib qoldirgan: "qarzni noldan ayirsak — boylik bo'ladi". Yevropada esa manfiy sonlar ancha keyin, faqat XVI–XVII asrlarda to'liq tan olingan.</div>

<h3>Ko'p uchraydigan xatolar va ulardan qochish</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$-8 + 5 = -13$" — noto'g'ri! Ishoralar har xil bo'lsa, modullar <b>ayiriladi</b>: $-8 + 5 = -3$. Modullar faqat ishoralar bir xil bo'lganda qo'shiladi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$6 - (-3) = 3$" — noto'g'ri! Manfiy sonni ayirish — musbat sonni qo'shish: $6 - (-3) = 6 + 3 = 9$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$-5 - 7 = 2$" yoki "$-5 - 7 = -2$" — noto'g'ri! $-5 - 7 = (-5) + (-7) = -12$: chapga 5, so'ng yana chapga 7 birlik.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Masofa yoki harorat farqini topishda faqat modullarni ayirish: vertolyot ($120$ m) va kema ($-39$ m) orasi $120 - 39 = 81$ emas, $120 - (-39) = 159$ m.</div>

<h3>Xulosa</h3>
<ul>
<li>Butun sonlar: $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$; $a$ va $-a$ — qarama-qarshi sonlar, $-(-a) = a$.</li>
<li>Nol juftlik: $1 + (-1) = 0$; qarama-qarshi sonlar yig'indisi $a + (-a) = 0$.</li>
<li>Ishoralar bir xil: modullarni qo'shamiz, umumiy ishorani qo'yamiz: $(-8) + (-7) = -15$.</li>
<li>Ishoralar har xil: kattasidan kichigini ayiramiz, moduli katta sonning ishorasini qo'yamiz: $(-16) + 9 = -7$.</li>
<li>Ayirish — qarama-qarshisini qo'shish: $a - b = a + (-b)$, $a - (-b) = a + b$.</li>
<li>Qo'shish kommutativ va assotsiativ, ayirish esa kommutativ emas.</li>
<li>Sonlar o'qida: musbat son qo'shilsa — o'ngga, manfiy son qo'shilsa — chapga.</li>
<li>Farq va masofa: katta son − kichik son, masalan $120 - (-39) = 159$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Algebraik tugmalar yordamida hisoblang: $(-3) + (-2)$.`,
      steps: String.raw`<ol class="steps"><li>$-3$ ni tasvirlash uchun uchta $-1$ tugma olamiz.</li><li>$+(-2)$ uchun yana ikkita $-1$ tugma qo'shamiz.</li><li>Jami beshta $-1$ tugma: $(-3) + (-2) = -3 - 2 = -5$.</li></ol>`,
      a: String.raw`$-5$`
    },
    {
      q: String.raw`Hisoblang: $(-5) + 2$. Javob ishorasini oldindan ayting.`,
      steps: String.raw`<ol class="steps"><li>Beshta $-1$ va ikkita $1$ tugma: manfiy tugmalar ko'p — javob manfiy.</li><li>Ikkita nol juftlikni olib tashlaymiz, uchta $-1$ qoladi.</li><li>Qoida bo'yicha: $5 - 2 = 3$, ishora manfiy: $-3$.</li></ol>`,
      a: String.raw`$-3$`
    },
    {
      q: String.raw`Hisoblang: a) $25 + (-11)$; b) $(-16) + 9$; d) $0 + (-4)$.`,
      steps: String.raw`<ol class="steps"><li>a) Musbat qism katta: $25 - 11 = 14$.</li><li>b) Manfiy qism katta: $-(16 - 9) = -7$.</li><li>d) Faqat manfiy birliklar: $0 + (-4) = -4$.</li></ol>`,
      a: String.raw`a) $14$; b) $-7$; d) $-4$`
    },
    {
      q: String.raw`Muzlagan go'shtning harorati $-3^{\circ}\mathrm{C}$. Isitish davomida harorat 4 °C ga ko'tarildi. Oxirgi harorat qancha?`,
      steps: String.raw`<ol class="steps"><li>Ko'tarilish — musbat son qo'shish: $(-3) + 4$.</li><li>Ishoralar har xil: $4 - 3 = 1$, musbat qism katta.</li></ol><p>Oxirgi harorat $1^{\circ}\mathrm{C}$.</p>`,
      a: String.raw`$1^{\circ}\mathrm{C}$`
    },
    {
      q: String.raw`Algebraik tugmalar yordamida hisoblang: $3 - 5$.`,
      steps: String.raw`<ol class="steps"><li>Uchta $1$ tugma bor, beshtasini olib tashlab bo'lmaydi.</li><li>2 ta nol juftlik qo'shamiz: endi beshta $1$ va ikkita $-1$ (hali ham $3$).</li><li>Beshta $1$ ni olib tashlaymiz — ikkita $-1$ qoladi.</li><li>Qoida bo'yicha: $3 - 5 = 3 + (-5) = -2$.</li></ol>`,
      a: String.raw`$-2$`
    },
    {
      q: String.raw`Hisoblang: a) $4 - (-3)$; b) $(-4) - (-1)$.`,
      steps: String.raw`<ol class="steps"><li>a) Manfiy sonni ayirish — musbatni qo'shish: $4 - (-3) = 4 + 3 = 7$.</li><li>b) $(-4) - (-1) = -4 + 1 = -3$.</li></ol>`,
      a: String.raw`a) $7$; b) $-3$`
    },
    {
      q: String.raw`Hisoblang: a) $(-9) - (-7)$; b) $6 - (-3)$; d) $-14 - 24$.`,
      steps: String.raw`<ol class="steps"><li>a) $(-9) - (-7) = -9 + 7 = -2$.</li><li>b) $6 - (-3) = 6 + 3 = 9$.</li><li>d) $-14 - 24 = (-14) + (-24) = -38$.</li></ol>`,
      a: String.raw`a) $-2$; b) $9$; d) $-38$`
    },
    {
      q: String.raw`Ifodaning qiymatini toping: $3 - (-8) + (-4)$ va $(-9) + (-2) - (-7)$.`,
      steps: String.raw`<ol class="steps"><li>$3 - (-8) + (-4) = 3 + 8 - 4 = 7$.</li><li>$(-9) + (-2) - (-7) = -9 - 2 + 7 = -11 + 7 = -4$.</li></ol>`,
      a: String.raw`$7$ va $-4$`
    },
    {
      q: String.raw`Tushirib qoldirilgan sonlarni toping: a) $7 + \square = 3$; b) $-8 - \square = 10$; d) $4 - \square = 7$.`,
      steps: String.raw`<ol class="steps"><li>a) $\square = 3 - 7 = -4$. Tekshiruv: $7 + (-4) = 3$.</li><li>b) $\square = -8 - 10 = -18$. Tekshiruv: $-8 - (-18) = 10$.</li><li>d) $\square = 4 - 7 = -3$. Tekshiruv: $4 - (-3) = 7$.</li></ol>`,
      a: String.raw`a) $-4$; b) $-18$; d) $-3$`
    },
    {
      q: String.raw`Dengiz sathidan 120 m balandlikda uchayotgan vertolyot dengiz sathidan 39 m pastdagi suv osti kemasini aniqladi. Ular orasidagi vertikal masofani toping.`,
      steps: String.raw`<ol class="steps"><li>Dengiz sathi — 0: vertolyot $120$, kema $-39$.</li><li>Masofa: $120 - (-39) = 120 + 39 = 159$.</li></ol>`,
      a: String.raw`159 m`
    },
    {
      q: String.raw`Ali biznesining 4 oylik natijasi (million so'mda): $-23$, $-6$, $9$, $17$. a) Umumiy natijani toping. b) 5 oyda jami 18 million so'm foyda olish uchun 5-oyda qancha foyda kerak?`,
      steps: String.raw`<ol class="steps"><li>a) Manfiylar: $-23 - 6 = -29$; musbatlar: $9 + 17 = 26$; jami $-29 + 26 = -3$ (3 mln zarar).</li><li>b) $-3 + x = 18$, demak $x = 18 - (-3) = 21$.</li></ol>`,
      a: String.raw`a) $-3$ mln so'm (zarar); b) 21 mln so'm`
    },
    {
      q: String.raw`Avgustda O'zbekiston GMT+5, Nyu-York GMT−4 vaqt mintaqasida. a) O'zbekiston vaqti necha soat oldinda? b) O'zbekistonda 9-avgust soat 3:00 bo'lganda Nyu-Yorkda vaqt va sana qanday?`,
      steps: String.raw`<ol class="steps"><li>a) $5 - (-4) = 9$ soat.</li><li>b) $3 - 9 = -6$: yarim tundan 6 soat oldin, ya'ni oldingi kun $24 - 6 = 18$.</li></ol>`,
      a: String.raw`a) 9 soat; b) 8-avgust, 18:00`
    }
  ],
  homework: [
    { q: String.raw`Hisoblang: $(-8) + (-6)$.`, a: ["-14"] },
    { q: String.raw`Hisoblang: $(-15) + (-27)$.`, a: ["-42"] },
    { q: String.raw`Hisoblang: $12 + (-5)$.`, a: ["7"] },
    { q: String.raw`Hisoblang: $(-19) + 7$.`, a: ["-12"], hint: String.raw`Qaysi qism katta — musbatmi yoki manfiy?` },
    { q: String.raw`Hisoblang: $23 + (-23)$.`, a: ["0"] },
    { q: String.raw`Hisoblang: $-34 + 50$.`, a: ["16"] },
    { q: String.raw`Hisoblang: $(-48) + (-52)$.`, a: ["-100"] },
    { q: String.raw`Hisoblang: $-125 + 87$.`, a: ["-38"] },
    { q: String.raw`Hisoblang: $9 - 14$.`, a: ["-5"] },
    { q: String.raw`Hisoblang: $(-7) - 8$.`, a: ["-15"] },
    { q: String.raw`Hisoblang: $6 - (-9)$.`, a: ["15"], hint: String.raw`Manfiy sonni ayirish — musbat sonni qo'shish.` },
    { q: String.raw`Hisoblang: $(-11) - (-4)$.`, a: ["-7"] },
    { q: String.raw`Hisoblang: $(-20) - (-35)$.`, a: ["15"] },
    { q: String.raw`Hisoblang: $0 - 18$.`, a: ["-18"] },
    { q: String.raw`Hisoblang: $340 - 512$.`, a: ["-172"] },
    { q: String.raw`Ifodaning qiymatini toping: $5 - (-6) + (-9)$.`, a: ["2"] },
    { q: String.raw`Ifodaning qiymatini toping: $(-12) + 15 - (-7) - 20$.`, a: ["-10"] },
    { q: String.raw`Ifodaning qiymatini toping: $-8 - 13 + 21 - (-6)$.`, a: ["6"] },
    { q: String.raw`Qulay usulda hisoblang: $17 + (-9) + (-17) + 9$.`, a: ["0"], hint: String.raw`Qarama-qarshi sonlarni juftlang.` },
    { q: String.raw`Hisoblang: $(-1) + 2 + (-3) + 4 + (-5) + 6$.`, a: ["3"] },
    { q: String.raw`Tushirib qoldirilgan sonni toping: $9 + \square = 2$.`, a: ["-7"] },
    { q: String.raw`Tushirib qoldirilgan sonni toping: $-6 - \square = 4$.`, a: ["-10"], hint: String.raw`Ayriluvchi = kamayuvchi − ayirma.` },
    { q: String.raw`Tushirib qoldirilgan sonni toping: $\square - 15 = -22$.`, a: ["-7"] },
    { q: String.raw`Tushirib qoldirilgan sonni toping: $-14 + \square = -3$.`, a: ["11"] },
    { q: String.raw`Taqqoslang va bitta belgini yozing ($>$, $<$ yoki $=$): $(-7) + 3 \ \square\ (-7) - 3$.`, a: [">"] },
    { q: String.raw`Taqqoslang va bitta belgini yozing ($>$, $<$ yoki $=$): $5 - (-2) \ \square\ 5 + 2$.`, a: ["="] },
    { q: String.raw`$a = -13$, $b = 8$ bo'lsa, $a - b$ ni toping.`, a: ["-21"] },
    { q: String.raw`$a = -13$, $b = 8$ bo'lsa, $b - a$ ni toping.`, a: ["21"] },
    { q: String.raw`Ayirish amali kommutativmi, ya'ni har doim $a - b = b - a$ bo'ladimi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Ertalab havo harorati $-7^{\circ}\mathrm{C}$ edi. Kunduzi harorat 12 °C ga ko'tarildi. Kunduzgi harorat necha gradus? (faqat sonni yozing)`, a: ["5"] },
    { q: String.raw`Kechqurun harorat $3^{\circ}\mathrm{C}$ edi, tunda esa 9 °C ga pasaydi. Tungi harorat necha gradus? (faqat sonni yozing)`, a: ["-6"] },
    { q: String.raw`Bir kuni Moskvada harorat $-12^{\circ}\mathrm{C}$, Toshkentda esa $4^{\circ}\mathrm{C}$ edi. Toshkentda necha gradus issiqroq bo'lgan?`, a: ["16"] },
    { q: String.raw`Telefon balansi $-2000$ so'm (qarz) edi. Unga 10 000 so'm to'landi. Balans necha so'm bo'ldi? (faqat sonni yozing)`, a: ["8000"] },
    { q: String.raw`Lift yerto'ladagi $-2$-qavatdan 9 qavat yuqoriga ko'tarildi. Lift nechanchi qavatga keldi? (faqat sonni yozing)`, a: ["7"] },
    { q: String.raw`G'avvos dengiz sathidan 18 m chuqurlikda edi ($-18$ m). U 7 m yuqoriga ko'tarildi. Endi u qaysi balandlikda? (metrda, ishorasi bilan yozing)`, a: ["-11"] },
    { q: String.raw`Chayka dengiz sathidan 25 m balandlikda, baliq esa 14 m chuqurlikda suzmoqda. Ular orasidagi vertikal masofa necha metr?`, a: ["39"] },
    { q: String.raw`Do'konning 4 oylik natijalari (million so'mda): $-4$, $-2$, $+7$, $+5$. Umumiy natija necha million so'm? (zarar bo'lsa minus bilan yozing)`, a: ["6"] },
    { q: String.raw`Qishda Toshkent GMT+5, Los-Anjeles GMT−8 vaqt mintaqasida. Toshkent vaqti Los-Anjeles vaqtidan necha soat oldinda?`, a: ["13"] },
    { q: String.raw`O'sha qish kuni Toshkentda soat 20:00. Los-Anjelesda (shu kuni) soat necha? Faqat soatni butun son bilan yozing (masalan 15).`, a: ["7", "07", "7:00", "07:00"] },
    { q: String.raw`Avtomobil shimolga 25 km, janubga 40 km, so'ng yana shimolga 9 km yurdi. U boshlang'ich nuqtadan necha km uzoqlikda?`, a: ["6"], hint: String.raw`Shimolni musbat, janubni manfiy deb oling.` },
    { q: String.raw`Ombordagi suv sathi 0 belgidan 35 sm yuqorida edi. Yozda sath 50 sm pasaydi, kuzda 22 sm ko'tarildi. Oxirgi sath necha sm? (0 dan pastda bo'lsa minus bilan yozing)`, a: ["7"] },
    { q: String.raw`★ Yig'indini toping: $1 - 2 + 3 - 4 + 5 - 6 + \ldots + 49 - 50$.`, a: ["-25"], hint: String.raw`Sonlarni juft-juft guruhlang.` },
    { q: String.raw`★ Qurbaqa sonlar o'qida 0 dan boshlab sakraydi: 1-sakrash $+1$, 2-sakrash $-2$, 3-sakrash $+3$, 4-sakrash $-4$ va hokazo. 20 ta sakrashdan keyin qurbaqa qaysi sonda turadi?`, a: ["-10"] },
    { q: String.raw`★ $-20$ dan $25$ gacha bo'lgan barcha butun sonlar yig'indisini toping.`, a: ["115"], hint: String.raw`Qarama-qarshi sonlar bir-birini yo'qotadi.` },
    { q: String.raw`★ Ikki butun sonning yig'indisi $-3$ ga, ayirmasi (kattasidan kichigi) $11$ ga teng. Kattasini toping.`, a: ["4"] }
  ],
  test: [
    {
      q: String.raw`Hisoblang: $(-9) + (-6)$.`,
      o: [String.raw`$-15$`, String.raw`$15$`, String.raw`$-3$`, String.raw`$3$`],
      c: 0,
      e: String.raw`Ishoralar bir xil: modullar qo'shiladi $9 + 6 = 15$, ishora manfiy.`
    },
    {
      q: String.raw`Hisoblang: $8 + (-13)$.`,
      o: [String.raw`$21$`, String.raw`$5$`, String.raw`$-5$`, String.raw`$-21$`],
      c: 2,
      e: String.raw`Ishoralar har xil: $13 - 8 = 5$, moduli katta son $-13$ manfiy, shuning uchun $-5$.`
    },
    {
      q: String.raw`Hisoblang: $7 - (-5)$.`,
      o: [String.raw`$2$`, String.raw`$12$`, String.raw`$-2$`, String.raw`$-12$`],
      c: 1,
      e: String.raw`Manfiy sonni ayirish — musbatni qo'shish: $7 + 5 = 12$.`
    },
    {
      q: String.raw`Hisoblang: $(-14) - (-20)$.`,
      o: [String.raw`$-34$`, String.raw`$-6$`, String.raw`$34$`, String.raw`$6$`],
      c: 3,
      e: String.raw`$(-14) - (-20) = -14 + 20 = 6$.`
    },
    {
      q: String.raw`Ifodaning qiymatini toping: $-6 + 15 - (-4) - 9$.`,
      o: [String.raw`$4$`, String.raw`$-4$`, String.raw`$-12$`, String.raw`$12$`],
      c: 0,
      e: String.raw`$-6 + 15 + 4 - 9$: musbatlar $19$, manfiylar $-15$, jami $4$.`
    },
    {
      q: String.raw`Tushirib qoldirilgan sonni toping: $\square - 9 = -4$.`,
      o: [String.raw`$-13$`, String.raw`$13$`, String.raw`$5$`, String.raw`$-5$`],
      c: 2,
      e: String.raw`Kamayuvchi = ayirma + ayriluvchi: $-4 + 9 = 5$. Tekshiruv: $5 - 9 = -4$.`
    },
    {
      q: String.raw`Qaysi tasdiq har doim to'g'ri?`,
      o: [String.raw`Manfiy son + musbat son = musbat son`, String.raw`Manfiy son − manfiy son = musbat son`, String.raw`Manfiy son − musbat son = manfiy son`, String.raw`Musbat son − musbat son = musbat son`],
      c: 2,
      e: String.raw`$a < 0$, $b > 0$ bo'lsa, $a - b = a + (-b)$ — ikki manfiy sonning yig'indisi, demak manfiy. Qolganlari uchun qarshi misol bor: $-5 + 2 = -3$, $-5 - (-2) = -3$, $2 - 5 = -3$.`
    },
    {
      q: String.raw`Ertalab harorat $-5^{\circ}\mathrm{C}$ edi, tushda $11^{\circ}\mathrm{C}$ bo'ldi. Harorat necha gradusga ko'tarildi?`,
      o: [String.raw`6 gradusga`, String.raw`$-16$ gradusga`, String.raw`5 gradusga`, String.raw`16 gradusga`],
      c: 3,
      e: String.raw`O'zgarish = oxirgi − boshlang'ich: $11 - (-5) = 16$.`
    },
    {
      q: String.raw`G'avvos $-30$ m chuqurlikda edi. U 12 m yuqoriga ko'tarildi, so'ng 7 m pastga tushdi. U endi qaysi chuqurlikda?`,
      o: [String.raw`$-25$ m`, String.raw`$-35$ m`, String.raw`$-11$ m`, String.raw`$-49$ m`],
      c: 0,
      e: String.raw`$-30 + 12 - 7 = -18 - 7 = -25$ m.`
    },
    {
      q: String.raw`Yig'indini toping: $1 - 3 + 5 - 7 + \ldots + 97 - 99$.`,
      o: [String.raw`$50$`, String.raw`$-50$`, String.raw`$-100$`, String.raw`$-25$`],
      c: 1,
      e: String.raw`1 dan 99 gacha 50 ta toq son — 25 ta juftlik, har biri $(1 - 3) = -2$ kabi: $25 \cdot (-2) = -50$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M7, 2026) — 2.2 \"Butun sonlarni qo'shish va ayirish\" mavzusi, 37–43-betlar.",
    "Matematika darsligi (M7) — 2.1 \"Manfiy son va sonlar o'qi\" mavzusi (32-bet va keyingilar).",
    "\"To'qqiz bobda matematika san'ati\" (Jiuzhang suanshu) — qadimgi Xitoy matematik risolasi, musbat va manfiy sonlar bilan amallar.",
    "Brahmagupta. \"Brahmasphutasiddhanta\" (628-yil) — musbat va manfiy sonlar (\"boylik\" va \"qarz\") bilan amallar qoidalari.",
    "Encyclopaedia Britannica — \"Greenwich Mean Time\" va \"negative number\" maqolalari."
  ]
};
