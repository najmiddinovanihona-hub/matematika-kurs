// 54-dars: Ko'phadlarni qo'shish va ayirish
export default {
  n: 54,
  title: "Ko'phadlarni qo'shish va ayirish",
  book: "A7, 44",
  goals: [
    "Bu darsdan keyin siz ko'phadlarni qo'shishda qavslarni ochib, o'xshash hadlarni ixchamlab, natijani standart shakldagi ko'phad ko'rinishida yoza olasiz.",
    "Bu darsdan keyin siz ayriluvchi ko'phad oldidagi minus ishorasi qavs ichidagi har bir hadning ishorasini o'zgartirishini bilasiz va ko'phadlarni xatosiz ayira olasiz.",
    "Bu darsdan keyin siz qo'shish va ayirishni «ustun» usulida, o'xshash hadlarni birining ostiga ikkinchisini yozib bajara olasiz.",
    "Bu darsdan keyin siz ifodani avval soddalashtirib, keyin uning qiymatini qulay hisoblay olasiz va noma'lum ko'phadni yig'indi yoki ayirma orqali topa olasiz.",
    "Bu darsdan keyin siz perimetr, narx, yosh va raqamlarga doir hayotiy masalalarda ko'phadlarni qo'shish va ayirishdan foydalana olasiz."
  ],
  theory: String.raw`
<h3>Ko'phadlar ham sonlar kabi qo'shiladi va ayriladi</h3>
<p>Oldingi darsda biz <b>ko'phad</b> bilan tanishdik: bu bir nechta birhadning algebraik yig'indisi, masalan $3x^2 - 5x + 2$ yoki $2a^2b - 3ab^2 + 4ab + 5$. Ko'phadni tashkil qiluvchi birhadlar uning <b>hadlari</b> deyiladi. Harfiy qismi bir xil bo'lgan hadlar <b>o'xshash hadlar</b> deyiladi va ularni <b>ixchamlash</b> mumkin: koeffitsiyentlar qo'shiladi, harfiy qism esa o'zgarmaydi. O'xshash hadlari ixchamlangan va har bir hadi standart shaklda yozilgan ko'phad <b>standart shakldagi ko'phad</b> deyiladi.</p>
<p>Endi navbatdagi qadam — ko'phadlar ustida <b>amallar</b>. Sonlar bilan qanday ishlasak, ko'phadlar bilan ham shunday ishlaymiz: ularni qo'shamiz, ayiramiz, keyingi darslarda esa ko'paytiramiz va bo'lamiz. Bugun eng asosiy ikki amal — <b>qo'shish</b> va <b>ayirish</b>.</p>
<p>Yaxshi xabar: bu darsda butunlay yangi qoida yo'q! Biz faqat ikkita tanish ko'nikmani birlashtiramiz:</p>
<ol>
<li><b>qavslarni ochish</b> (qavs oldida «+» yoki «−» turganda);</li>
<li><b>o'xshash hadlarni ixchamlash</b>.</li>
</ol>
<p>Masalan, darslikdagi eng sodda ikki misolni ko'ring:</p>
<p>$$(4x + 6) + (2x + 6) = 4x + 6 + 2x + 6 = 6x + 12,$$</p>
<p>$$(4x + 9) - (x + 6) = 4x + 9 - x - 6 = 3x + 3.$$</p>
<p>Birinchi qatorda qavslarni shunchaki olib tashladik, ikkinchisida esa ikkinchi qavs ichidagi ishoralar o'zgardi: $+x$ hadi $-x$ ga, $+6$ hadi $-6$ ga aylandi. Bu farq — darsning eng muhim joyi. Uni yaxshilab tushunib olsangiz, ko'phadlarni qo'shish va ayirish siz uchun xuddi oddiy sonlarni qo'shish kabi oson bo'ladi.</p>
<p>Dars rejasi:</p>
<ol>
<li>Qavslarni ochish qoidalarini eslaymiz.</li>
<li>Ko'phadlarni qo'shish: qoida, model va misollar.</li>
<li>Qarama-qarshi ko'phad va ko'phadlarni ayirish.</li>
<li>«Ustun» usuli — sonlarni ustun qilib qo'shishga o'xshash usul.</li>
<li>Bir nechta ko'phadning algebraik yig'indisi, natijaning darajasi.</li>
<li>Avval soddalashtirish, keyin hisoblash; noma'lum ko'phadni topish.</li>
<li>Hayotiy masalalar, raqamlar «sehri» va ko'p uchraydigan xatolar.</li>
</ol>

<h3>Asos — qavslarni ochishning ikki qoidasi</h3>
<p>Ko'phadlarni qo'shish va ayirishning hammasi qavslarni to'g'ri ochishga bog'liq. Shuning uchun ikkala qoidani yana bir bor eslaymiz.</p>
<div class="box rule"><b>Qoida.</b> 1) Agar qavs oldida <b>«+»</b> ishorasi turgan bo'lsa, qavs va uning oldidagi «+» ishorasini tushirib qoldirib, qavs ichidagi hadlarni <b>o'z ishoralari bilan</b> yozamiz: $a + (b - c) = a + b - c$.<br>2) Agar qavs oldida <b>«−»</b> ishorasi turgan bo'lsa, qavs va uning oldidagi «−» ishorasini tushirib qoldirib, qavs ichidagi <b>har bir hadning ishorasini qarama-qarshisiga</b> almashtiramiz: $a - (b - c) = a - b + c$.</div>
<p>Nega minus ishoralarni o'zgartiradi? Chunki qavs oldidagi «−» aslida $(-1)$ ga ko'paytirishni bildiradi: $-(b - c) = (-1) \cdot (b - c) = -b + c$. Taqsimot qonuniga ko'ra $(-1)$ qavs ichidagi <b>har bir</b> hadga ko'paytiriladi — shuning uchun birinchi haddagina emas, barcha hadlarda ishora o'zgaradi.</p>
<table class="tbl">
<tr><th>Ifoda</th><th>Qavs ochilgandan keyin</th><th>Izoh</th></tr>
<tr><td>$+(3x^2 - 2x + 5)$</td><td>$3x^2 - 2x + 5$</td><td>ishoralar o'zgarmaydi</td></tr>
<tr><td>$-(3x^2 - 2x + 5)$</td><td>$-3x^2 + 2x - 5$</td><td>har bir hadning ishorasi o'zgaradi</td></tr>
<tr><td>$-(-a + 4b)$</td><td>$a - 4b$</td><td>$-(-a) = a$</td></tr>
<tr><td>$-(x^2 + x + 1)$</td><td>$-x^2 - x - 1$</td><td>uchala had ham manfiy bo'ldi</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Qavs oldida ishora yozilmagan bo'lsa (masalan ifoda boshida $(2x - 1) + \ldots$), u «+» deb hisoblanadi va qavs shunchaki olib tashlanadi.</div>

<h3>Ko'phadlarni qo'shish — qavslarni ochib, o'xshash hadlarni ixchamlash</h3>
<div class="box rule"><b>Qoida.</b> Ko'phadlarni qo'shish uchun ularni qavslarga olib, orasiga «+» ishorasini qo'yamiz, so'ng qavslarni ochamiz (hadlar o'z ishoralari bilan yoziladi) va o'xshash hadlarni ixchamlaymiz. Natija — standart shakldagi ko'phad.</div>
<p>Qo'shishni ko'rgazmali tasavvur qilish uchun <b>algebraik plitkalar</b> modelidan foydalanamiz. Tomoni $x$ bo'lgan katta kvadrat $x^2$ ni, bo'yi $x$ va eni 1 bo'lgan uzun to'rtburchak («tayoqcha») $x$ ni, tomoni 1 bo'lgan kichik kvadrat esa $1$ ni bildiradi. Ko'phadlarni qo'shish — bu ikkita plitkalar to'plamini bitta stolga to'kib, <b>bir xil shakldagi</b> plitkalarni sanashdir. Katta kvadratni tayoqcha bilan qo'shib bo'lmaydi — ular turli shakl, xuddi $x^2$ va $x$ o'xshash had emasligi kabi.</p>
<figure class="fig"><svg viewBox="0 0 640 250" role="img" aria-label="Algebraik plitkalar: 2x kvadrat, 3x va 1 hamda x kvadrat, 2x va 3 plitkalari qo'shilib 3x kvadrat, 5x va 4 hosil bo'ladi"><rect x="20" y="30" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="90" y="30" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="165" y="30" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="187" y="30" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="209" y="30" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="240" y="74" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><text x="140" y="120" fill="currentColor" font-size="18" text-anchor="middle">2x² + 3x + 1</text><text x="290" y="70" fill="currentColor" font-size="30" font-weight="800" text-anchor="middle">+</text><rect x="330" y="30" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="405" y="30" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="427" y="30" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="458" y="74" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><rect x="480" y="74" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><rect x="502" y="74" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><text x="425" y="120" fill="currentColor" font-size="18" text-anchor="middle">x² + 2x + 3</text><line x1="20" y1="140" x2="620" y2="140" stroke="var(--line)" stroke-width="2"/><rect x="20" y="155" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="90" y="155" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="160" y="155" width="60" height="60" rx="4" fill="var(--blue2)" stroke="currentColor"/><rect x="235" y="155" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="257" y="155" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="279" y="155" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="301" y="155" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="323" y="155" width="16" height="60" rx="3" fill="var(--soft)" stroke="currentColor"/><rect x="355" y="199" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><rect x="377" y="199" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><rect x="399" y="199" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><rect x="421" y="199" width="16" height="16" rx="2" fill="var(--red)" stroke="currentColor"/><text x="530" y="195" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">= 3x² + 5x + 4</text><text x="230" y="240" fill="currentColor" font-size="16" text-anchor="middle">bir xil shakldagi plitkalar birga sanaladi</text></svg><figcaption>Ko'k katta kvadrat — $x^2$, och tayoqcha — $x$, qizil kichik kvadrat — $1$. $(2x^2 + 3x + 1) + (x^2 + 2x + 3) = 3x^2 + 5x + 4$.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $3x^2 - 4x + 1$ va $2x^2 + x - 6$ ko'phadlarning yig'indisini toping.
<ol class="steps">
<li>Yig'indini yozamiz: $(3x^2 - 4x + 1) + (2x^2 + x - 6)$.</li>
<li>Qavslarni ochamiz (oldida «+», ishoralar o'zgarmaydi): $3x^2 - 4x + 1 + 2x^2 + x - 6$.</li>
<li>O'xshash hadlarni guruhlaymiz: $(3x^2 + 2x^2) + (-4x + x) + (1 - 6)$.</li>
<li>Ixchamlaymiz: $5x^2 - 3x - 5$.</li>
</ol>
<p><b>Javob:</b> $5x^2 - 3x - 5$.</p></div>
<div class="box ex"><b>2-misol.</b> Yig'indini toping: $(2a^2 - 3ab + b^2) + (-a^2 + 3ab + 4b^2)$.
<ol class="steps">
<li>Qavslarni ochamiz: $2a^2 - 3ab + b^2 - a^2 + 3ab + 4b^2$.</li>
<li>$a^2$ li hadlar: $2a^2 - a^2 = a^2$.</li>
<li>$ab$ li hadlar: $-3ab + 3ab = 0$ — ular bir-birini yo'q qildi.</li>
<li>$b^2$ li hadlar: $b^2 + 4b^2 = 5b^2$.</li>
</ol>
<p><b>Javob:</b> $a^2 + 5b^2$. Ko'rib turibsizki, qo'shishda ba'zi hadlar butunlay yo'qolishi mumkin.</p></div>
<div class="box tip"><b>Eslab qoling.</b> O'xshash hadlarni qo'shganda <b>faqat koeffitsiyentlar</b> qo'shiladi, daraja ko'rsatkichlari o'zgarmaydi: $3x^2 + 2x^2 = 5x^2$, lekin hech qachon $5x^4$ emas.</div>

<h3>Qarama-qarshi ko'phad va ko'phadlarni ayirish</h3>
<p>Sonlarda ayirishni qo'shish orqali ifodalash mumkin: $7 - 3 = 7 + (-3)$. Ko'phadlarda ham xuddi shunday. Buning uchun bitta yangi tushuncha kerak.</p>
<div class="box def"><b>Ta'rif.</b> Hadlari berilgan ko'phadning hadlariga qarama-qarshi bo'lgan ko'phad <b>qarama-qarshi ko'phad</b> deyiladi. $P$ ga qarama-qarshi ko'phad $-P$ bilan belgilanadi. Masalan, $3x^2 - 5x + 2$ ga qarama-qarshi ko'phad $-3x^2 + 5x - 2$. Ikki qarama-qarshi ko'phadning yig'indisi nolga teng.</div>
<div class="box rule"><b>Qoida.</b> Bir ko'phaddan ikkinchisini ayirish uchun ularni qavslarga olib, orasiga «−» ishorasini qo'yamiz, so'ng qavslarni ochamiz: <b>ayriluvchi ko'phadning barcha hadlari ishorasini qarama-qarshisiga</b> o'zgartiramiz va o'xshash hadlarni ixchamlaymiz. Boshqacha aytganda, $A - B = A + (-B)$.</div>
<p>Algebraik plitkalarda ayirish — stoldan plitkalarni olib qo'yish. Masalan, $(3x + 5) - (x + 2)$: uchta tayoqcha va beshta birlikdan bitta tayoqcha va ikkita birlikni olib qo'ysak, ikkita tayoqcha va uchta birlik qoladi: $2x + 3$.</p>
<div class="box ex"><b>3-misol.</b> $5x^2 - 2x + 7$ ko'phaddan $3x^2 - 6x + 10$ ko'phadni ayiring.
<ol class="steps">
<li>Ayirmani yozamiz: $(5x^2 - 2x + 7) - (3x^2 - 6x + 10)$.</li>
<li>Ikkinchi qavs oldida «−», shuning uchun uning ichidagi barcha ishoralar o'zgaradi: $5x^2 - 2x + 7 - 3x^2 + 6x - 10$.</li>
<li>O'xshash hadlar: $5x^2 - 3x^2 = 2x^2$; $\ -2x + 6x = 4x$; $\ 7 - 10 = -3$.</li>
</ol>
<p><b>Javob:</b> $2x^2 + 4x - 3$.</p></div>
<div class="box ex"><b>4-misol.</b> Ayirmani toping: $(a^2 - ab - 3b^2) - (4a^2 + 5ab - 7b^2)$.
<ol class="steps">
<li>Qavslarni ochamiz: $a^2 - ab - 3b^2 - 4a^2 - 5ab + 7b^2$.</li>
<li>$a^2 - 4a^2 = -3a^2$.</li>
<li>$-ab - 5ab = -6ab$.</li>
<li>$-3b^2 + 7b^2 = 4b^2$.</li>
</ol>
<p><b>Javob:</b> $-3a^2 - 6ab + 4b^2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat birinchi hadning ishorasini o'zgartirib, qolganlarini unutib qo'yish: $(5x^2 - 2x + 7) - (3x^2 - 6x + 10) = 5x^2 - 2x + 7 - 3x^2 - 6x + 10$ — <b>noto'g'ri!</b> Minus ayriluvchi ko'phadning <b>barcha</b> hadlariga tegishli: $-3x^2 + 6x - 10$.</div>
<div class="box tip"><b>Eslab qoling.</b> Ayirishni tekshirish oson: ayirmaga ayriluvchini qo'shsangiz, kamayuvchi hosil bo'lishi kerak. 3-misolda: $(2x^2 + 4x - 3) + (3x^2 - 6x + 10) = 5x^2 - 2x + 7$. To'g'ri!</div>

<h3>«Ustun» usuli — xuddi sonlarni ustun qilib qo'shgandek</h3>
<p>Maktabda ko'p xonali sonlarni ustun qilib qo'shgansiz: birlar birlarning, o'nlar o'nlarning ostiga yoziladi. Ko'phadlarda ham shunday qilish mumkin: <b>o'xshash hadlar birining ostiga ikkinchisi</b> yoziladi, so'ng har bir ustun alohida qo'shiladi yoki ayriladi. Hadlari ko'p bo'lgan ko'phadlar bilan ishlaganda bu usul juda qulay va xatoni kamaytiradi.</p>
<figure class="fig"><svg viewBox="0 0 620 230" role="img" aria-label="Ko'phadlarni ustun usulida qo'shish"><text x="20" y="40" fill="currentColor" font-size="22" font-weight="800">+</text><text x="110" y="40" fill="currentColor" font-size="22" text-anchor="end">2a²b</text><text x="230" y="40" fill="currentColor" font-size="22" text-anchor="end">− 3ab²</text><text x="350" y="40" fill="currentColor" font-size="22" text-anchor="end">+ 4ab</text><text x="450" y="40" fill="currentColor" font-size="22" text-anchor="end">+ 5</text><text x="110" y="85" fill="currentColor" font-size="22" text-anchor="end">a²b</text><text x="230" y="85" fill="currentColor" font-size="22" text-anchor="end">+ ab²</text><text x="350" y="85" fill="currentColor" font-size="22" text-anchor="end">+ 5ab</text><text x="450" y="85" fill="currentColor" font-size="22" text-anchor="end">− 1</text><line x1="40" y1="105" x2="470" y2="105" stroke="currentColor" stroke-width="2"/><text x="110" y="145" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="end">3a²b</text><text x="230" y="145" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="end">− 2ab²</text><text x="350" y="145" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="end">+ 9ab</text><text x="450" y="145" fill="var(--blue2)" font-size="22" font-weight="800" text-anchor="end">+ 4</text><rect x="45" y="15" width="75" height="140" rx="8" fill="none" stroke="var(--red)" stroke-dasharray="5 4"/><rect x="150" y="15" width="90" height="140" rx="8" fill="none" stroke="var(--red)" stroke-dasharray="5 4"/><rect x="270" y="15" width="90" height="140" rx="8" fill="none" stroke="var(--red)" stroke-dasharray="5 4"/><rect x="390" y="15" width="70" height="140" rx="8" fill="none" stroke="var(--red)" stroke-dasharray="5 4"/><text x="310" y="200" fill="currentColor" font-size="17" text-anchor="middle">har bir ustunda faqat o'xshash hadlar turadi</text></svg><figcaption>Darslikdagi 1-misol: $(2a^2b - 3ab^2 + 4ab + 5) + (a^2b + ab^2 + 5ab - 1) = 3a^2b - 2ab^2 + 9ab + 4$.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> Ustun usulida ayiring: $(5a^3b^2c - 2abc^2 - 9) - (2a^3b^2c + abc^2 + 5)$.
<ol class="steps">
<li>Ko'phadlarni birining ostiga ikkinchisini yozamiz, o'xshash hadlar bir ustunda: $5a^3b^2c$ ostida $2a^3b^2c$, $-2abc^2$ ostida $abc^2$, $-9$ ostida $5$.</li>
<li>Ayirishda pastki qatorning ishoralarini xayolan o'zgartiramiz va ustunlarni qo'shamiz.</li>
<li>1-ustun: $5a^3b^2c - 2a^3b^2c = 3a^3b^2c$.</li>
<li>2-ustun: $-2abc^2 - abc^2 = -3abc^2$.</li>
<li>3-ustun: $-9 - 5 = -14$.</li>
</ol>
<p><b>Javob:</b> $3a^3b^2c - 3abc^2 - 14$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Agar ko'phadlardan birida biror had bo'lmasa, uning o'rnini bo'sh qoldiring (yoki xayolan $0$ yozing). Masalan, $x^3 + 2x - 5$ ni $4x^3 + 3x^2 - x$ ostiga yozganda $x^2$ ustuni bo'sh qoladi.</div>

<h3>Bir nechta ko'phadning algebraik yig'indisi va natijaning darajasi</h3>
<p>Ko'pincha ikkitadan ortiq ko'phad bilan ish ko'ramiz: ba'zilari qo'shiladi, ba'zilari ayriladi. Bunday ifoda <b>ko'phadlarning algebraik yig'indisi</b> deyiladi. Uni standart shakldagi ko'phad ko'rinishida yozish uchun ham o'sha ikki qadam yetarli: har bir qavsni oldidagi ishoraga qarab ochamiz, keyin o'xshash hadlarni ixchamlaymiz.</p>
<div class="box ex"><b>6-misol.</b> Soddalashtiring: $(5x - 4y) - (-3x + 4y) + (8x - 9y)$.
<ol class="steps">
<li>Birinchi qavs: $5x - 4y$.</li>
<li>Ikkinchi qavs oldida «−»: $+3x - 4y$.</li>
<li>Uchinchi qavs oldida «+»: $+8x - 9y$.</li>
<li>Hammasi: $5x - 4y + 3x - 4y + 8x - 9y$.</li>
<li>$x$ li hadlar: $5x + 3x + 8x = 16x$; $\ y$ li hadlar: $-4y - 4y - 9y = -17y$.</li>
</ol>
<p><b>Javob:</b> $16x - 17y$.</p></div>
<p>Ko'phadlarni qo'shganda yoki ayirganda natijaning <b>darajasi</b> haqida nima deyish mumkin? Natijada yangi harflar ham, kattaroq daraja ham paydo bo'lmaydi, chunki biz faqat koeffitsiyentlarni qo'shamiz. Lekin eng katta darajali hadlar o'zaro yo'q bo'lib ketsa, daraja <b>pasayishi</b> mumkin.</p>
<div class="box rule"><b>Qoida.</b> Ko'phadlar yig'indisi (ayirmasi)ning darajasi qo'shiluvchilar darajalarining eng kattasidan oshmaydi. U kichikroq ham bo'lishi mumkin.</div>
<table class="tbl">
<tr><th>Amal</th><th>Natija</th><th>Daraja</th></tr>
<tr><td>$(2x^3 + x^2 - 4) + (x^3 - 3x)$</td><td>$3x^3 + x^2 - 3x - 4$</td><td>3 (o'zgarmadi)</td></tr>
<tr><td>$(2x^3 + x^2 - 4) + (-2x^3 + 3x + 1)$</td><td>$x^2 + 3x - 3$</td><td>3 dan 2 ga tushdi</td></tr>
<tr><td>$(x^2 + 5x + 4) - (x^2 + 5x - 4)$</td><td>$8$</td><td>2 dan 0 ga tushdi</td></tr>
</table>

<h3>Avval soddalashtiring, keyin hisoblang</h3>
<p>Ko'phadlar yig'indisi yoki ayirmasining qiymatini topish kerak bo'lsa, sonlarni darhol qo'yib hisoblashga shoshilmang. Avval ifodani soddalashtiring — ko'p hadlar yo'qolib ketadi va hisoblash bir necha barobar osonlashadi.</p>
<div class="box ex"><b>7-misol.</b> $(3x^2 + 2xy - y^2) - (x^2 + 2xy - 4y^2)$ ifodaning $x = -1$, $y = 2$ dagi qiymatini toping.
<ol class="steps">
<li>Qavslarni ochamiz: $3x^2 + 2xy - y^2 - x^2 - 2xy + 4y^2$.</li>
<li>Ixchamlaymiz: $2x^2 + 3y^2$ ($xy$ li hadlar yo'qoldi).</li>
<li>Qiymatlarni qo'yamiz: $2 \cdot (-1)^2 + 3 \cdot 2^2 = 2 \cdot 1 + 3 \cdot 4 = 2 + 12 = 14$.</li>
</ol>
<p><b>Javob:</b> $14$.</p></div>
<div class="box ex"><b>8-misol.</b> $(x^2 - 3x + 2) - (x^2 - 5x - 4)$ ifodaning $x = 7$ dagi qiymatini toping.
<ol class="steps">
<li>Soddalashtiramiz: $x^2 - 3x + 2 - x^2 + 5x + 4 = 2x + 6$.</li>
<li>$x = 7$ da: $2 \cdot 7 + 6 = 20$.</li>
</ol>
<p><b>Javob:</b> $20$. Soddalashtirmasdan hisoblasak, $49 - 21 + 2 = 30$ va $49 - 35 - 4 = 10$, keyin $30 - 10 = 20$ — natija bir xil, lekin ish ko'proq.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Manfiy sonni darajaga ko'tarishda qavsni unutish: $x = -1$ da $x^2 = (-1)^2 = 1$, lekin $-1^2$ deb yozib $-1$ chiqarish xato.</div>

<h3>Noma'lum ko'phadni topish va ko'phadni yig'indi ko'rinishida yozish</h3>
<p>Sonlardagi kabi, ko'phadlarda ham noma'lum qo'shiluvchi, kamayuvchi yoki ayriluvchini topish mumkin:</p>
<ul>
<li>$P + A = B$ bo'lsa, $P = B - A$ (noma'lum qo'shiluvchi);</li>
<li>$P - A = B$ bo'lsa, $P = B + A$ (noma'lum kamayuvchi);</li>
<li>$A - P = B$ bo'lsa, $P = A - B$ (noma'lum ayriluvchi).</li>
</ul>
<div class="box ex"><b>9-misol.</b> Qanday $P$ ko'phad uchun $P + (2x^2 - 3x + 1) = 5x^2 - x + 4$ bo'ladi?
<ol class="steps">
<li>$P = (5x^2 - x + 4) - (2x^2 - 3x + 1)$.</li>
<li>Qavslarni ochamiz: $5x^2 - x + 4 - 2x^2 + 3x - 1$.</li>
<li>Ixchamlaymiz: $3x^2 + 2x + 3$.</li>
<li>Tekshiruv: $(3x^2 + 2x + 3) + (2x^2 - 3x + 1) = 5x^2 - x + 4$. To'g'ri.</li>
</ol>
<p><b>Javob:</b> $P = 3x^2 + 2x + 3$.</p></div>
<p>Teskari vazifa ham uchraydi: ko'phadning hadlarini qavsga olib, uni ikki ko'phadning yig'indisi yoki ayirmasi ko'rinishida yozish. Qavs oldiga «+» qo'ysak, hadlar o'z ishorasi bilan, «−» qo'ysak — qarama-qarshi ishora bilan yoziladi:</p>
<p>$$4a^2 - 3ab + 2b^2 - 5 = 4a^2 + (-3ab + 2b^2 - 5) = 4a^2 - (3ab - 2b^2 + 5).$$</p>
<div class="box tip"><b>Eslab qoling.</b> Qavsga olishni doim tekshiring: qavsni qayta ochsangiz, boshlang'ich ko'phad hosil bo'lishi kerak.</div>

<h3>Hayotda va «raqamlar sehri»</h3>
<p>Ko'phadlarni qo'shish va ayirish hayotiy masalalarda tez-tez uchraydi. Bir nechta miqdor harflar bilan berilgan bo'lsa, ularning yig'indisi yoki farqi ham ko'phad bo'ladi.</p>
<div class="box ex"><b>10-misol (perimetr).</b> Uchburchakning tomonlari $(x + 4)$ sm, $(2x + 1)$ sm va $(3x - 2)$ sm. Uning perimetrini toping va $x = 5$ da hisoblang.
<ol class="steps">
<li>$P = (x + 4) + (2x + 1) + (3x - 2) = 6x + 3$.</li>
<li>$x = 5$ da: $6 \cdot 5 + 3 = 33$ sm. (Tomonlar: 9 sm, 11 sm, 13 sm; ularning yig'indisi ham 33.)</li>
</ol>
<p><b>Javob:</b> $6x + 3$ sm; $x = 5$ da 33 sm.</p></div>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Tomonlari x+4, 2x+1, 3x-2 bo'lgan uchburchak"><polygon points="60,220 460,220 200,50" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><text x="260" y="248" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">3x − 2</text><text x="95" y="130" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">x + 4</text><text x="365" y="125" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">2x + 1</text><text x="260" y="175" fill="currentColor" font-size="18" text-anchor="middle">P = 6x + 3</text></svg><figcaption>Perimetr — tomonlar uzunliklari yig'indisi: ko'phadlarni qo'shamiz.</figcaption></figure>
<div class="box ex"><b>11-misol (raqamlar sehri).</b> Ikki xonali songa uning raqamlarini teskari tartibda yozishdan hosil bo'lgan sonni qo'shing: $47 + 74 = 121$, $58 + 85 = 143$, $36 + 63 = 99$. Natijalar doim 11 ga bo'linadi: $121 = 11 \cdot 11$, $143 = 11 \cdot 13$, $99 = 11 \cdot 9$. Nega?
<ol class="steps">
<li>O'nlar raqami $a$, birlar raqami $b$ bo'lgan son $10a + b$ ga teng (masalan $47 = 10 \cdot 4 + 7$).</li>
<li>Teskari son: $10b + a$.</li>
<li>Yig'indi: $(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$.</li>
<li>Ayirma esa: $(10a + b) - (10b + a) = 9a - 9b = 9(a - b)$ — u doim 9 ga bo'linadi: $74 - 47 = 27 = 9 \cdot 3$.</li>
</ol>
<p><b>Javob:</b> yig'indi $11(a + b)$ ko'rinishida, shuning uchun 11 ga bo'linadi.</p></div>
<div class="box fact"><b>Tarixdan.</b> Bugun biz ko'phadlarni harflar bilan bemalol qo'shamiz, lekin bunday yozuv uzoq yo'l bosib o'tgan. Qadimgi yunon olimi Diofant (III asr) noma'lum uchun maxsus belgi ishlatgan, al-Xorazmiy (IX asr) esa hammasini so'z bilan yozgan. Fransuz matematigi Fransua Viyet (1540–1603) birinchi bo'lib nafaqat noma'lumlarni, balki ma'lum sonlarni ham harflar bilan belgilashni tizimli qo'llagan. Noma'lumlarni $x$, $y$, $z$ bilan belgilash odati esa Rene Dekartning «Geometriya» asari (1637) orqali keng tarqalgan.</div>
<div class="box fact"><b>Hayotda.</b> Elektron jadvallarda (masalan, do'kon hisobida) ustunlar bo'yicha qo'shish — aslida «ustun» usulining o'zi: bir xil turdagi mahsulotlar bir ustunda turadi va alohida jamlanadi. Daromad ko'phadidan xarajat ko'phadini ayirib, foyda ko'phadi topiladi: masalan, daromad $7n + 500$, xarajat $4n + 200$ bo'lsa, foyda $(7n + 500) - (4n + 200) = 3n + 300$.</div>

<h3>Ko'p uchraydigan xatolar — oldini olish yo'llari</h3>
<table class="tbl">
<tr><th>Noto'g'ri</th><th>To'g'ri</th><th>Sabab</th></tr>
<tr><td>$(3x - 2) - (x - 5) = 3x - 2 - x - 5$</td><td>$3x - 2 - x + 5 = 2x + 3$</td><td>minus qavs ichidagi <b>barcha</b> hadlarga ta'sir qiladi</td></tr>
<tr><td>$4x^2 + 3x^2 = 7x^4$</td><td>$4x^2 + 3x^2 = 7x^2$</td><td>qo'shishda daraja ko'rsatkichi o'zgarmaydi</td></tr>
<tr><td>$2x^2 + 3x = 5x^3$</td><td>$2x^2 + 3x$ (ixchamlanmaydi)</td><td>$x^2$ va $x$ — o'xshash had emas</td></tr>
<tr><td>$5ab - 5ab = ab$</td><td>$5ab - 5ab = 0$</td><td>koeffitsiyentlar ayirmasi $0$</td></tr>
<tr><td>$-(-2a + b) = 2a + b$</td><td>$-(-2a + b) = 2a - b$</td><td>ikkinchi hadning ishorasi ham o'zgaradi</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Natijani tekshirishning tez usuli — biror son qo'yib ko'rish. Masalan, $x = 1$ ni boshlang'ich ifodaga va javobga qo'ying: qiymatlar teng chiqishi kerak. $(3x - 2) - (x - 5)$ da $x = 1$: $1 - (-4) = 5$; $2x + 3$ da: $5$. To'g'ri!</div>

<h3>Xulosa</h3>
<ul>
<li>Ko'phadlarni qo'shish va ayirish uchun: qavslarni ochamiz, keyin o'xshash hadlarni ixchamlaymiz. Natija — standart shakldagi ko'phad.</li>
<li>Qavs oldida «+» bo'lsa, hadlar o'z ishoralari bilan yoziladi; «−» bo'lsa, <b>har bir</b> hadning ishorasi qarama-qarshisiga o'zgaradi.</li>
<li>$-P$ — $P$ ga qarama-qarshi ko'phad; $A - B = A + (-B)$; $P + (-P) = 0$.</li>
<li>«Ustun» usulida o'xshash hadlar birining ostiga ikkinchisi yoziladi va har bir ustun alohida hisoblanadi.</li>
<li>Yig'indi (ayirma)ning darajasi qo'shiluvchilar darajalarining eng kattasidan oshmaydi, kichik bo'lishi ham mumkin.</li>
<li>Qiymatni hisoblashdan oldin ifodani soddalashtiring.</li>
<li>$P + A = B \Rightarrow P = B - A$; $\ P - A = B \Rightarrow P = B + A$; $\ A - P = B \Rightarrow P = A - B$.</li>
<li>Ikki xonali son $10a + b$; u va teskari son yig'indisi $11(a + b)$, ayirmasi $9(a - b)$.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Ko'phadlarni qo'shing: $(4x + 6) + (2x + 6)$.`,
      steps: String.raw`<ol class="steps"><li>Qavs oldida «+» — ishoralar o'zgarmaydi: $4x + 6 + 2x + 6$.</li><li>$4x + 2x = 6x$; $\ 6 + 6 = 12$.</li></ol>`,
      a: String.raw`$6x + 12$` },
    { q: String.raw`Ko'phadlarni ayiring: $(4x + 9) - (x + 6)$.`,
      steps: String.raw`<ol class="steps"><li>Ikkinchi qavs oldida «−» — uning ichidagi ishoralar o'zgaradi: $4x + 9 - x - 6$.</li><li>$4x - x = 3x$; $\ 9 - 6 = 3$.</li></ol>`,
      a: String.raw`$3x + 3$` },
    { q: String.raw`Algebraik yig'indini toping: $(3a - 4b) + (-6a + 7b)$.`,
      steps: String.raw`<ol class="steps"><li>Qavslarni ochamiz: $3a - 4b - 6a + 7b$.</li><li>$3a - 6a = -3a$; $\ -4b + 7b = 3b$.</li></ol>`,
      a: String.raw`$-3a + 3b$` },
    { q: String.raw`Soddalashtiring: $-(4x^2 - 3xy + 5y^2) + (7x^2 + 6xy - 9y^2)$.`,
      steps: String.raw`<ol class="steps"><li>Birinchi qavs oldida «−»: $-4x^2 + 3xy - 5y^2$.</li><li>Ikkinchi qavs oldida «+»: $+7x^2 + 6xy - 9y^2$.</li><li>$-4x^2 + 7x^2 = 3x^2$; $\ 3xy + 6xy = 9xy$; $\ -5y^2 - 9y^2 = -14y^2$.</li></ol>`,
      a: String.raw`$3x^2 + 9xy - 14y^2$` },
    { q: String.raw`Yig'indini toping: $(6a^2 - 9ab - 7b^2) + (-8a^2 + ab + 6b^2)$.`,
      steps: String.raw`<ol class="steps"><li>Qavslarni ochamiz: $6a^2 - 9ab - 7b^2 - 8a^2 + ab + 6b^2$.</li><li>$6a^2 - 8a^2 = -2a^2$; $\ -9ab + ab = -8ab$; $\ -7b^2 + 6b^2 = -b^2$.</li></ol>`,
      a: String.raw`$-2a^2 - 8ab - b^2$` },
    { q: String.raw`Ayirmani toping: $(-8a^2 + ab - 8b^2) - (-9a^2 - ab + 7b^2)$.`,
      steps: String.raw`<ol class="steps"><li>Ikkinchi qavsdagi barcha ishoralarni o'zgartiramiz: $-8a^2 + ab - 8b^2 + 9a^2 + ab - 7b^2$.</li><li>$-8a^2 + 9a^2 = a^2$; $\ ab + ab = 2ab$; $\ -8b^2 - 7b^2 = -15b^2$.</li></ol>`,
      a: String.raw`$a^2 + 2ab - 15b^2$` },
    { q: String.raw`Ustun usulida ayiring: $(0{,}6a - 1{,}2b - 0{,}8c) - (1{,}9a + 2{,}1b - 1{,}3c)$.`,
      steps: String.raw`<ol class="steps"><li>O'xshash hadlarni birining ostiga ikkinchisini yozamiz va pastki qatorning ishoralarini o'zgartirib qo'shamiz.</li><li>$a$ ustuni: $0{,}6a - 1{,}9a = -1{,}3a$.</li><li>$b$ ustuni: $-1{,}2b - 2{,}1b = -3{,}3b$.</li><li>$c$ ustuni: $-0{,}8c + 1{,}3c = 0{,}5c$.</li></ol>`,
      a: String.raw`$-1{,}3a - 3{,}3b + 0{,}5c$` },
    { q: String.raw`Soddalashtiring: $(6x^3 + 7x^2) - (-9x^3 + x^2) - (-10x^3 - 4x^2)$.`,
      steps: String.raw`<ol class="steps"><li>Ikkinchi va uchinchi qavslar oldida «−»: $6x^3 + 7x^2 + 9x^3 - x^2 + 10x^3 + 4x^2$.</li><li>$x^3$ li hadlar: $6 + 9 + 10 = 25$, ya'ni $25x^3$.</li><li>$x^2$ li hadlar: $7 - 1 + 4 = 10$, ya'ni $10x^2$.</li></ol>`,
      a: String.raw`$25x^3 + 10x^2$` },
    { q: String.raw`$(x^2 - 3x + 2) - (x^2 - 5x - 4)$ ifodaning $x = 7$ dagi qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>Avval soddalashtiramiz: $x^2 - 3x + 2 - x^2 + 5x + 4 = 2x + 6$.</li><li>$x = 7$ da: $2 \cdot 7 + 6 = 20$.</li></ol>`,
      a: String.raw`$20$` },
    { q: String.raw`Qanday $P$ ko'phad uchun $P - (3x^2 - x + 2) = x^2 + 4x - 1$ bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Noma'lum kamayuvchi: $P = (x^2 + 4x - 1) + (3x^2 - x + 2)$.</li><li>$x^2 + 3x^2 = 4x^2$; $\ 4x - x = 3x$; $\ -1 + 2 = 1$.</li><li>Tekshiruv: $(4x^2 + 3x + 1) - (3x^2 - x + 2) = x^2 + 4x - 1$.</li></ol>`,
      a: String.raw`$P = 4x^2 + 3x + 1$` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $(2x + 1)$ sm va $(x + 3)$ sm. Perimetrni hisoblash formulasini tuzing va $x = 4$ da perimetrni toping.`,
      steps: String.raw`<ol class="steps"><li>$P = (2x + 1) + (x + 3) + (2x + 1) + (x + 3)$.</li><li>$x$ li hadlar: $2x + x + 2x + x = 6x$; sonlar: $1 + 3 + 1 + 3 = 8$. Demak $P = 6x + 8$.</li><li>$x = 4$ da: $6 \cdot 4 + 8 = 32$ sm. (Tomonlar 9 sm va 7 sm: $2 \cdot (9 + 7) = 32$.)</li></ol>`,
      a: String.raw`$P = 6x + 8$; $32$ sm` },
    { q: String.raw`Ikki xonali son va uning raqamlarini teskari tartibda yozishdan hosil bo'lgan son ayirmasi doim 9 ga bo'linishini isbotlang.`,
      steps: String.raw`<ol class="steps"><li>O'nlar raqami $a$, birlar raqami $b$: son $10a + b$, teskari son $10b + a$.</li><li>Ayirma: $(10a + b) - (10b + a) = 10a + b - 10b - a = 9a - 9b$.</li><li>$9a - 9b = 9(a - b)$ — 9 ga bo'linadi. Masalan: $82 - 28 = 54 = 9 \cdot 6$.</li></ol>`,
      a: String.raw`$9(a - b)$ — 9 ga karrali` }
  ],
  homework: [
    { q: String.raw`Ko'phadlarni qo'shing: $(5x + 3) + (2x - 7)$. Javobni standart shaklda yozing (masalan 4x-1).`, a: ["7x-4", "7*x-4", "-4+7x"] },
    { q: String.raw`Ko'phadlarni ayiring: $(8a - 3b) - (2a - 5b)$. Javobni standart shaklda, avval $a$ li hadni yozing (masalan 4a-2b).`, a: ["6a+2b", "6*a+2*b", "2b+6a"], hint: String.raw`Ikkinchi qavs oldida minus: $-3b$ dan keyin $+5b$ keladi.` },
    { q: String.raw`Yig'indini toping: $(3x^2 - 4x + 1) + (2x^2 + x - 6)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan 3x^2-5x+2; daraja belgisi ^).`, a: ["5x^2-3x-5", "5*x^2-3*x-5"] },
    { q: String.raw`Ayirmani toping: $(4y^2 + 3y - 2) - (y^2 - 3y + 5)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan 3y^2-5y+2).`, a: ["3y^2+6y-7", "3*y^2+6*y-7"] },
    { q: String.raw`$(6x^2 - 5x + 4) + (-2x^2 + 7x - 9)$ yig'indini standart shaklga keltiring. $x$ oldidagi koeffitsiyent nechaga teng?`, a: ["2"] },
    { q: String.raw`$(6x^2 - 5x + 4) + (-2x^2 + 7x - 9)$ yig'indining ozod hadi (harfsiz hadi) nechaga teng?`, a: ["-5"] },
    { q: String.raw`Ayirmani toping: $(7a^2 - 2ab + b^2) - (3a^2 - 2ab - 4b^2)$. Javobni standart shaklda yozing (masalan 2a^2+3b^2).`, a: ["4a^2+5b^2", "4*a^2+5*b^2", "5b^2+4a^2"], hint: String.raw`$-2ab$ va $+2ab$ bir-birini yo'q qiladi.` },
    { q: String.raw`Ayirmani toping: $(x^2 + 5x + 4) - (x^2 + 5x - 4)$.`, a: ["8"] },
    { q: String.raw`Ayirmani toping: $(a^2 - a + 7) - (a^2 + a + 8)$. Javobni standart shaklda yozing (masalan -3a+2).`, a: ["-2a-1", "-2*a-1", "-1-2a"] },
    { q: String.raw`Ayirmani toping: $(8a^3 - 3a^2) - (7 + 8a^3 - 2a^2)$. Javobni standart shaklda yozing (masalan -a^2+5).`, a: ["-a^2-7", "-1a^2-7", "-1*a^2-7", "-7-a^2"] },
    { q: String.raw`Soddalashtiring: $(2x + 3) + (x - 5) - (4x - 1)$. Javobni standart shaklda yozing (masalan -2x+3).`, a: ["-x-1", "-1x-1", "-1*x-1", "-1-x"] },
    { q: String.raw`Soddalashtiring: $(5x - 4y) - (-3x + 4y) + (8x - 9y)$. Javobni standart shaklda, avval $x$ li hadni yozing (masalan 2x-3y).`, a: ["16x-17y", "16*x-17*y", "-17y+16x"] },
    { q: String.raw`$(1{,}2x + 0{,}6y) - (0{,}9x - 1{,}3y) + (1{,}3x - 2{,}4y)$ ni soddalashtiring. $y$ oldidagi koeffitsiyentni o'nli kasr ko'rinishida yozing (masalan -0,3).`, a: ["-0.5", "-0,5", "-1/2"] },
    { q: String.raw`$(1{,}2x + 0{,}6y) - (0{,}9x - 1{,}3y) + (1{,}3x - 2{,}4y)$ ni soddalashtiring. $x$ oldidagi koeffitsiyentni o'nli kasr ko'rinishida yozing (masalan 2,5).`, a: ["1.6", "1,6", "8/5"] },
    { q: String.raw`$4a^2 - b^2$ va $-a^2 + 3b^2$ ko'phadlarning ayirmasini toping (birinchisidan ikkinchisini ayiring). Javobni standart shaklda yozing (masalan 2a^2-3b^2).`, a: ["5a^2-4b^2", "5*a^2-4*b^2", "-4b^2+5a^2"] },
    { q: String.raw`$5a^2b - ab^2$ va $-3a^2b + 4ab^2$ ko'phadlarning yig'indisini toping. Javobni standart shaklda yozing (masalan 4a^2b-ab^2).`, a: ["2a^2b+3ab^2", "2*a^2*b+3*a*b^2", "3ab^2+2a^2b"] },
    { q: String.raw`$2\frac{1}{3}a^2 - 4\frac{3}{5}b^2$ va $6\frac{2}{3}a^2 + 7\frac{2}{5}b^2$ ko'phadlar yig'indisida $b^2$ oldidagi koeffitsiyentni toping. Javobni o'nli kasr ko'rinishida yozing (masalan 1,5).`, a: ["2.8", "2,8", "14/5"], hint: String.raw`$4\frac{3}{5} = 4{,}6$; $\ 7\frac{2}{5} = 7{,}4$.` },
    { q: String.raw`$\frac{3}{4}a^4 - \frac{2}{5}b^4$ va $-\frac{2}{5}a^4 + \frac{1}{4}b^4$ ko'phadlar yig'indisida $a^4$ oldidagi koeffitsiyentni toping. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["7/20", "0.35", "0,35"], hint: String.raw`Umumiy maxraj 20.` },
    { q: String.raw`Qarama-qarshi ko'phadni yozing: $-(3x^2 - 5x + 2)$. Javobni darajalari kamayib boradigan tartibda yozing (masalan -2x^2+x-4).`, a: ["-3x^2+5x-2", "-3*x^2+5*x-2"] },
    { q: String.raw`Ifodani soddalashtiring va qiymatini toping: $(6a^2 - 5ab + b^2) - (3a^2 - 5ab + b^2)$, bunda $a = -2$, $b = 7$.`, a: ["12"], hint: String.raw`Soddalashtirgandan keyin faqat $a^2$ li had qoladi.` },
    { q: String.raw`Ifodani soddalashtiring va qiymatini toping: $-8a^2 - 2ax - x^2 - (-4a^2 - 2ax - x^2)$, bunda $a = 0{,}5$, $x = 3$.`, a: ["-1"] },
    { q: String.raw`$(3x^2 - 2x + 5) + (x^2 + 2x - 9)$ ifodaning $x = 3$ dagi qiymatini toping.`, a: ["32"] },
    { q: String.raw`$(x^3 + 2x^2 - 5) - (x^3 - x^2 + 1)$ ayirmani standart shaklga keltiring. Natijaning darajasi nechaga teng?`, a: ["2"] },
    { q: String.raw`Qanday $P$ ko'phad uchun $P + (2x^2 - 3x) = 5x^2 + x - 4$ bo'ladi? Javobni darajalari kamayib boradigan tartibda yozing (masalan 2x^2-x+3).`, a: ["3x^2+4x-4", "3*x^2+4*x-4"] },
    { q: String.raw`Qanday $P$ ko'phad uchun $(4a + 7) - P = a - 2$ bo'ladi? Javobni standart shaklda yozing (masalan 2a+5).`, a: ["3a+9", "3*a+9", "9+3a"], hint: String.raw`Noma'lum ayriluvchi: $P = (4a + 7) - (a - 2)$.` },
    { q: String.raw`$k$ ning qanday qiymatida $(kx^2 + 3x) + (2x^2 - 5x) = 7x^2 - 2x$ tenglik to'g'ri bo'ladi?`, a: ["5"] },
    { q: String.raw`Uchburchakning tomonlari $(2x + 3)$ sm, $(3x - 1)$ sm va $(x + 4)$ sm. $x = 5$ bo'lganda uning perimetri necha santimetr?`, a: ["36"], hint: String.raw`Avval perimetr ko'phadini toping: $P = 6x + 6$.` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $(3a + 2)$ sm va $(a + 5)$ sm. $a = 4$ bo'lganda uning perimetri necha santimetr?`, a: ["46"] },
    { q: String.raw`Do'kon birinchi kuni $(5x + 20)$ kg, ikkinchi kuni $(3x - 8)$ kg olma sotdi. $x = 10$ bo'lsa, birinchi kuni ikkinchi kundagidan necha kilogramm ko'p sotilgan?`, a: ["48"] },
    { q: String.raw`Do'konning bir oylik daromadi $(7n + 500)$ ming so'm, xarajati $(4n + 200)$ ming so'm. $n = 100$ bo'lsa, foyda necha ming so'm?`, a: ["600"] },
    { q: String.raw`Ota $(3x + 4)$ yoshda, o'g'li $(x + 2)$ yoshda. $x = 12$ bo'lsa, ota o'g'lidan necha yosh katta?`, a: ["26"] },
    { q: String.raw`Kvadratning tomoni $(x + 3)$ sm, teng tomonli uchburchakning tomoni $(x + 5)$ sm. $x = 10$ bo'lsa, kvadratning perimetri uchburchak perimetridan necha santimetr katta?`, a: ["7"], hint: String.raw`$4(x + 3) - 3(x + 5)$ ni soddalashtiring.` },
    { q: String.raw`Birinchi idishda $(4x + 7)$ litr, ikkinchisida $(2x - 3)$ litr suv bor. Birinchi idishdan ikkinchisiga $(x + 1)$ litr suv quyildi. $x = 5$ bo'lsa, endi birinchi idishda necha litr suv bor?`, a: ["21"] },
    { q: String.raw`Sardor uchta narsa sotib oldi: narxlari $(2x + 5)$, $(x + 3)$ va $(4x - 2)$ ming so'm. $x = 6$ bo'lsa, u jami necha ming so'm to'lagan?`, a: ["48"] },
    { q: String.raw`Ikki xonali sonning raqamlari yig'indisi $a + b = 9$. Shu son va uning raqamlarini teskari tartibda yozishdan hosil bo'lgan son yig'indisi nechaga teng?`, a: ["99"], hint: String.raw`$(10a + b) + (10b + a) = 11(a + b)$.` },
    { q: String.raw`Ikki xonali sonning o'nlar raqami birlar raqamidan 4 ga katta. Shu sondan uning raqamlarini teskari tartibda yozishdan hosil bo'lgan sonni ayirsak, nima hosil bo'ladi?`, a: ["36"] },
    { q: String.raw`★ $(a + 2b - c) + (b - a + 3c) - (3b + 2c)$ ifodaning qiymati $a$, $b$, $c$ ga bog'liq emas. Shu qiymatni toping.`, a: ["0"] },
    { q: String.raw`★ $P = 2x^2 - 3x + 1$, $Q = x^2 + x - 4$, $R = -3x^2 + 2x + 5$. $x$ ning istalgan qiymatida $P + Q + R$ nechaga teng?`, a: ["2"] },
    { q: String.raw`★ $k$ ning qanday qiymatida $(x^2 + kx + 3) - (2x^2 - 5x + 1)$ ayirmada $x$ li had qatnashmaydi?`, a: ["-5"], hint: String.raw`Ayirmada $x$ oldidagi koeffitsiyent $k + 5$ ga teng.` },
    { q: String.raw`★ Uch xonali sondan uning raqamlarini teskari tartibda yozishdan hosil bo'lgan son ayrildi (masalan $853 - 358$). Agar yuzlar raqami birlar raqamidan 6 ga katta bo'lsa, ayirma nechaga teng?`, a: ["594"], hint: String.raw`$(100a + 10b + c) - (100c + 10b + a) = 99(a - c)$.` }
  ],
  test: [
    { q: String.raw`$(3x + 5) + (2x - 1)$ yig'indini toping.`, o: [String.raw`$5x + 4$`, String.raw`$5x + 6$`, String.raw`$x + 4$`, String.raw`$5x - 4$`], c: 0, e: String.raw`$3x + 2x = 5x$, $\ 5 - 1 = 4$. Demak $5x + 4$.` },
    { q: String.raw`$(7a - 2) - (3a - 5)$ ayirmani toping.`, o: [String.raw`$4a - 7$`, String.raw`$4a + 3$`, String.raw`$4a - 3$`, String.raw`$10a + 3$`], c: 1, e: String.raw`$7a - 2 - 3a + 5 = 4a + 3$. $4a - 7$ — $-5$ ning ishorasini o'zgartirmaslik xatosi.` },
    { q: String.raw`$-(2x^2 - x + 3)$ qavsni oching.`, o: [String.raw`$-2x^2 - x + 3$`, String.raw`$-2x^2 + x + 3$`, String.raw`$-2x^2 + x - 3$`, String.raw`$2x^2 - x + 3$`], c: 2, e: String.raw`Qavs oldida minus — har bir hadning ishorasi o'zgaradi: $-2x^2 + x - 3$.` },
    { q: String.raw`$(x^2 - 4x + 1) + (2x^2 + 4x - 6)$ yig'indini toping.`, o: [String.raw`$3x^2 - 8x - 5$`, String.raw`$3x^2 + 5$`, String.raw`$x^2 - 5$`, String.raw`$3x^2 - 5$`], c: 3, e: String.raw`$x^2 + 2x^2 = 3x^2$; $\ -4x + 4x = 0$; $\ 1 - 6 = -5$. Demak $3x^2 - 5$.` },
    { q: String.raw`$(5a^2 - 3ab) - (2a^2 - 3ab + b^2)$ ayirmani toping.`, o: [String.raw`$3a^2 - 6ab - b^2$`, String.raw`$3a^2 - b^2$`, String.raw`$3a^2 + b^2$`, String.raw`$7a^2 - 6ab - b^2$`], c: 1, e: String.raw`$5a^2 - 3ab - 2a^2 + 3ab - b^2 = 3a^2 - b^2$; $ab$ li hadlar yo'qoladi.` },
    { q: String.raw`$(4x^2 - 3x + 2) - (4x^2 - 5x - 1)$ ifodaning $x = -3$ dagi qiymati nechaga teng?`, o: [String.raw`$-3$`, String.raw`$9$`, String.raw`$3$`, String.raw`$-9$`], c: 0, e: String.raw`Soddalashtiramiz: $4x^2 - 3x + 2 - 4x^2 + 5x + 1 = 2x + 3$. $x = -3$ da: $-6 + 3 = -3$.` },
    { q: String.raw`$P + (x^2 - 2x) = 3x^2 + x - 5$ bo'lsa, $P$ ko'phadni toping.`, o: [String.raw`$2x^2 - x - 5$`, String.raw`$4x^2 - x - 5$`, String.raw`$2x^2 + 3x - 5$`, String.raw`$2x^2 + 3x + 5$`], c: 2, e: String.raw`$P = (3x^2 + x - 5) - (x^2 - 2x) = 3x^2 + x - 5 - x^2 + 2x = 2x^2 + 3x - 5$.` },
    { q: String.raw`To'g'ri to'rtburchakning tomonlari $(3x - 2)$ va $(x + 4)$. Uning perimetri qaysi ko'phadga teng?`, o: [String.raw`$4x + 2$`, String.raw`$8x + 2$`, String.raw`$6x + 8$`, String.raw`$8x + 4$`], c: 3, e: String.raw`$P = 2(3x - 2) + 2(x + 4) = 6x - 4 + 2x + 8 = 8x + 4$. $4x + 2$ — faqat ikki tomon yig'indisi (yarim perimetr).` },
    { q: String.raw`$(2x^3 - x^2 + 4) - (2x^3 + 3x - 1)$ ayirmani standart shaklga keltirganda uning darajasi nechaga teng bo'ladi?`, o: [String.raw`$3$`, String.raw`$2$`, String.raw`$0$`, String.raw`$1$`], c: 1, e: String.raw`$2x^3 - x^2 + 4 - 2x^3 - 3x + 1 = -x^2 - 3x + 5$. $x^3$ li hadlar yo'qoldi, daraja 2.` },
    { q: String.raw`Ikki xonali sonning o'nlar raqami birlar raqamidan 5 ga katta. Shu sondan uning raqamlarini teskari tartibda yozishdan hosil bo'lgan son ayrilsa, nima chiqadi?`, o: [String.raw`$45$`, String.raw`$55$`, String.raw`$9$`, String.raw`$54$`], c: 0, e: String.raw`$(10a + b) - (10b + a) = 9(a - b) = 9 \cdot 5 = 45$. Masalan, $72 - 27 = 45$, $61 - 16 = 45$.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Ko'phadlarni qo'shish va ayirish" mavzusi, 44–45-betlar; "Ko'phadlar" mavzusi, 38–41-betlar.`,
    String.raw`Sh. A. Alimov va boshq. Algebra: umumiy o'rta ta'lim maktablari uchun darslik — "Ko'phadlar" bobi.`,
    String.raw`Yu. N. Makarichev va boshq. Algebra (rus tilidagi maktab darsligi) — "Ko'phadlarni qo'shish va ayirish" bandi.`,
    String.raw`Encyclopaedia Britannica: "François Viète" va "René Descartes" maqolalari.`
  ]
};
