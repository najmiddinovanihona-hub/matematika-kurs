// 40-dars: Yog' yuzi va hajmga doir masalalar
export default {
  n: 40,
  title: "Yog' yuzi va hajmga doir masalalar",
  book: "M6-2, 39–42",
  goals: [
    "Bu darsdan keyin siz kuboidning hajmi va bitta qirrasi berilganda, shu qirraga perpendikulyar yog'ining yuzini topa olasiz.",
    "Bu darsdan keyin siz kubning hajmidan avval qirrasini, keyin bitta yog'ining yuzini va to'la sirt yuzini topa olasiz.",
    "Bu darsdan keyin siz kub qirrasi bir necha marta oshganda yog' yuzi va hajm necha marta oshishini bilasiz.",
    "Bu darsdan keyin siz litr va kub santimetrni bir-biriga aylantirib, idishdagi suv sathining balandligini, to'kilgan yoki quyilgan suv miqdorini hisoblay olasiz.",
    "Bu darsdan keyin siz yog' yuzi, hajm va qirralar orasidagi bog'lanishdan foydalanib, ko'p qadamli matnli masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Kuboid: 6 ta yog', 12 ta qirra, 8 ta uch</h3>
<p>Atrofimizga qarang: gugurt qutisi, g'isht, kitob, akvarium, oyoq kiyimi qutisi, xona — bularning hammasi bir xil shaklga ega. Bu shakl <b>kuboid</b> (to'g'ri burchakli parallelepiped) deyiladi. Oldingi darsda biz kuboid va kubning hajmini hisoblashni hamda hajm orqali noma'lum qirrani topishni o'rgandik. Bugun bir qadam oldinga boramiz: hajm orqali kuboidning <b>yog'i yuzini</b> topamiz va idishdagi suv bilan bog'liq hayotiy masalalarni yechamiz.</p>
<div class="box def"><b>Ta'rif.</b> Oltita yog'ining har biri to'g'ri to'rtburchak bo'lgan fazoviy jism <b>kuboid</b> deyiladi. Kuboidni chegaralab turgan to'g'ri to'rtburchaklar uning <b>yoqlari</b> (yog'lari), yoqlar tutashgan kesmalar — <b>qirralari</b>, qirralar tutashgan nuqtalar — <b>uchlari</b> deyiladi.</div>
<p>Kuboidda har doim <b>6 ta yog'</b>, <b>12 ta qirra</b> va <b>8 ta uch</b> bor. Qarama-qarshi yoqlar bir xil (teng) to'g'ri to'rtburchaklardir: oldingi va orqa yog', ustki va ostki yog', o'ng va chap yog'. Demak, kuboidda bor-yo'g'i <b>uch xil</b> yog' bor va har biri ikkitadan uchraydi.</p>
<p>Kuboidning bir uchidan uchta qirra chiqadi. Ularning uzunliklari kuboidning <b>o'lchamlari</b> deyiladi: <b>bo'yi</b> ($a$), <b>eni</b> ($b$) va <b>balandligi</b> ($c$). 12 ta qirraning 4 tasi $a$ ga, 4 tasi $b$ ga, 4 tasi $c$ ga teng.</p>
<figure class="fig"><svg viewBox="0 0 470 290" role="img" aria-label="Kuboid: bo'yi a, eni b, balandligi c; ko'rinmaydigan qirralar shtrix chiziq bilan"><polygon points="60,250 300,250 300,110 60,110" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><polygon points="60,110 300,110 380,50 140,50" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><polygon points="300,250 380,190 380,50 300,110" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="250" x2="140" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/><line x1="140" y1="190" x2="380" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/><line x1="140" y1="190" x2="140" y2="50" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/><text x="180" y="276" fill="var(--blue2)" font-size="20" font-weight="700" text-anchor="middle">a (bo'yi)</text><text x="372" y="236" fill="var(--blue2)" font-size="20" font-weight="700" text-anchor="start">b (eni)</text><text x="18" y="186" fill="var(--blue2)" font-size="20" font-weight="700" text-anchor="start">c</text><text x="8" y="208" fill="var(--blue2)" font-size="14" text-anchor="start">(balandlik)</text><circle cx="60" cy="250" r="5" fill="var(--red)"/><circle cx="300" cy="250" r="5" fill="var(--red)"/><circle cx="300" cy="110" r="5" fill="var(--red)"/><circle cx="60" cy="110" r="5" fill="var(--red)"/><circle cx="140" cy="50" r="5" fill="var(--red)"/><circle cx="380" cy="50" r="5" fill="var(--red)"/><circle cx="380" cy="190" r="5" fill="var(--red)"/><circle cx="140" cy="190" r="5" fill="var(--red)"/><text x="410" y="120" fill="currentColor" font-size="16" text-anchor="start">8 ta uch</text></svg><figcaption>Kuboid. Ko'rinmaydigan qirralar shtrix chiziq bilan chizilgan. Qizil nuqtalar — 8 ta uch.</figcaption></figure>
<p><b>Kub</b> — barcha qirralari teng bo'lgan kuboid. Kubning oltita yog'ining hammasi bir xil kvadratlardan iborat. Agar kubning qirrasi $a$ bo'lsa, uning bitta yog'i yuzi $a \cdot a = a^2$, hajmi esa $a \cdot a \cdot a = a^3$ bo'ladi.</p>
<div class="box tip"><b>Eslab qoling.</b> Yuza — kvadrat birliklarda ($\text{sm}^2$, $\text{m}^2$), hajm — kub birliklarda ($\text{sm}^3$, $\text{m}^3$) o'lchanadi. Uzunlik birligi bitta, yuza birligida "kvadrat", hajm birligida "kub" so'zi qo'shiladi.</div>

<h3>Hajm = asos yuzi × balandlik</h3>
<p>Kuboidning hajmi uning uchta o'lchamining ko'paytmasiga teng:</p>
<p>$$V = a \cdot b \cdot c$$</p>
<p>Lekin bu formulani boshqacha ham o'qish mumkin. $a \cdot b$ — kuboid <b>asosining</b> (ostki yog'ining) yuzi. Uni $S$ bilan belgilasak:</p>
<p>$$V = S_{\text{asos}} \cdot c$$</p>
<p>Nega bunday? Tasavvur qiling: kuboidni birlik kublar bilan to'ldiryapmiz. Avval ostki qatlamni teramiz. Bu qatlamdagi kublar soni asosning yuziga teng (masalan, asos $5 \times 4$ bo'lsa, qatlamda 20 ta kub). Balandlik $c = 3$ bo'lsa, shunday qatlamlardan 3 tasi kerak: $20 \cdot 3 = 60$ ta kub. Demak, hajm = bir qatlamdagi kublar soni × qatlamlar soni = asos yuzi × balandlik.</p>
<figure class="fig"><svg viewBox="0 0 440 250" role="img" aria-label="Kuboid uch qatlamdan iborat; har bir qatlam asos yuziga teng sondagi birlik kublardan iborat"><polygon points="60,220 260,220 260,180 60,180" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><polygon points="60,180 260,180 260,140 60,140" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><polygon points="60,140 260,140 260,100 60,100" fill="var(--blue2)" stroke="currentColor" stroke-width="2" opacity="0.55"/><polygon points="60,100 260,100 340,40 140,40" fill="var(--blue2)" stroke="currentColor" stroke-width="2" opacity="0.55"/><polygon points="260,220 340,160 340,40 260,100" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="100" y1="220" x2="100" y2="100" stroke="currentColor" stroke-width="1"/><line x1="140" y1="220" x2="140" y2="100" stroke="currentColor" stroke-width="1"/><line x1="180" y1="220" x2="180" y2="100" stroke="currentColor" stroke-width="1"/><line x1="220" y1="220" x2="220" y2="100" stroke="currentColor" stroke-width="1"/><line x1="260" y1="180" x2="340" y2="120" stroke="currentColor" stroke-width="1"/><line x1="260" y1="140" x2="340" y2="80" stroke="currentColor" stroke-width="1"/><text x="160" y="244" fill="currentColor" font-size="17" text-anchor="middle">5</text><text x="312" y="212" fill="currentColor" font-size="17" text-anchor="middle">4</text><text x="40" y="166" fill="currentColor" font-size="17" text-anchor="middle">3</text><text x="355" y="140" fill="var(--blue2)" font-size="16" text-anchor="start">bir qatlam:</text><text x="355" y="162" fill="var(--blue2)" font-size="16" text-anchor="start">5 · 4 = 20 kub</text><text x="355" y="196" fill="currentColor" font-size="16" text-anchor="start">3 qatlam:</text><text x="355" y="218" fill="currentColor" font-size="16" text-anchor="start">20 · 3 = 60</text></svg><figcaption>Hajm = bir qatlamdagi kublar soni (asos yuzi) × qatlamlar soni (balandlik): $5 \cdot 4 \cdot 3 = 20 \cdot 3 = 60$ kub birlik.</figcaption></figure>
<p>Kuboidni istalgan yog'iga "qo'yish" mumkin. Qaysi yog'ini asos deb olsak, unga perpendikulyar bo'lgan (asosni "teshib" yuqoriga chiqadigan) qirra balandlik bo'ladi. Shuning uchun:</p>
<div class="box rule"><b>Qoida.</b> Kuboidning hajmi istalgan yog'ining yuzi bilan shu yoqqa perpendikulyar qirra uzunligining ko'paytmasiga teng: $V = S_{\text{yog'}} \cdot (\text{perpendikulyar qirra})$.</div>

<h3>Yog' yuzi = hajm : unga perpendikulyar qirra</h3>
<p>Ko'paytmadan bitta ko'paytuvchini topish uchun ko'paytmani ikkinchi ko'paytuvchiga bo'lamiz. Demak, hajm va bitta qirra ma'lum bo'lsa, shu qirraga perpendikulyar yog'ning yuzini bo'lish bilan topamiz:</p>
<p>$$S_{\text{yog'}} = V : \text{qirra}$$</p>
<p>Diqqat: bu yerda "qirra" — yuzi izlanayotgan yog'ga <b>tegishli bo'lmagan</b>, unga perpendikulyar qirra. Masalan, ostki yog' (asos) yuzini topish uchun hajmni <b>balandlikka</b> bo'lamiz; oldingi yog' yuzini topish uchun hajmni <b>eniga</b> bo'lamiz; yon yog' yuzini topish uchun esa hajmni <b>bo'yiga</b> bo'lamiz.</p>
<figure class="fig"><svg viewBox="0 0 480 270" role="img" aria-label="Kuboidning uchta yog'i: X, Y, Z va ularga perpendikulyar qirralar 32 sm, 12 sm, 10 sm"><polygon points="60,230 300,230 300,155 60,155" fill="var(--blue2)" stroke="currentColor" stroke-width="2.5" opacity="0.6"/><polygon points="60,155 300,155 390,85 150,85" fill="var(--red)" stroke="currentColor" stroke-width="2.5" opacity="0.5"/><polygon points="300,230 390,160 390,85 300,155" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><text x="180" y="200" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">Y</text><text x="225" y="127" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">Z</text><text x="345" y="166" fill="currentColor" font-size="22" font-weight="800" text-anchor="middle">X</text><text x="180" y="256" fill="currentColor" font-size="17" text-anchor="middle">32 sm</text><text x="400" y="210" fill="currentColor" font-size="17" text-anchor="start">12 sm</text><text x="52" y="198" fill="currentColor" font-size="17" text-anchor="end">10 sm</text></svg><figcaption>$V = 3840\ \text{sm}^3$. X (yon) yog'i — 32 sm li qirraga, Y (old) yog'i — 12 sm li qirraga, Z (ustki) yog'i — 10 sm li qirraga perpendikulyar.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> Kuboidning hajmi $3840\ \text{sm}^3$, o'lchamlari 32 sm, 12 sm va 10 sm. X, Y va Z yoqlarining yuzlarini toping (rasmga qarang).
<ol class="steps">
<li>X — yon yog', unga 32 sm li qirra perpendikulyar: $S_X = 3840 : 32 = 120\ \text{sm}^2$.</li>
<li>Y — old yog', unga 12 sm li qirra perpendikulyar: $S_Y = 3840 : 12 = 320\ \text{sm}^2$.</li>
<li>Z — ustki yog', unga 10 sm li qirra perpendikulyar: $S_Z = 3840 : 10 = 384\ \text{sm}^2$.</li>
<li>Tekshiramiz: $S_X = 12 \cdot 10 = 120$, $S_Y = 32 \cdot 10 = 320$, $S_Z = 32 \cdot 12 = 384$. Hammasi to'g'ri!</li>
</ol>
<p><b>Javob:</b> $120\ \text{sm}^2$, $320\ \text{sm}^2$, $384\ \text{sm}^2$.</p></div>
<p>Nimani payqadingiz? Bo'luvchi qirra qancha katta bo'lsa, yog' yuzi shuncha kichik chiqadi. Hajm bir xil bo'lgani uchun "uzun" qirraga perpendikulyar yog' "kichik", "qisqa" qirraga perpendikulyar yog' esa "katta" bo'ladi.</p>
<div class="box ex"><b>2-misol.</b> Kuboidning hajmi $256\ \text{m}^3$, qirralaridan biri 16 m. Shu qirraga perpendikulyar yog'ning yuzini toping.
<ol class="steps">
<li>Formula: yog' yuzi = hajm : qirra.</li>
<li>$S = 256 : 16 = 16\ \text{m}^2$.</li>
<li>Tekshirish: $16 \cdot 16 = 256$. To'g'ri.</li>
</ol>
<p><b>Javob:</b> $16\ \text{m}^2$.</p></div>
<div class="box ex"><b>3-misol.</b> Kuboidning hajmi $840\ \text{sm}^3$, balandligi 5 sm. Uning asosi yuzini toping.
<ol class="steps">
<li>Asos — ostki yog', unga balandlik perpendikulyar.</li>
<li>$S_{\text{asos}} = V : c = 840 : 5 = 168\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $168\ \text{sm}^2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Hajmni yog'ning o'zida yotgan qirraga bo'lish. Masalan, asosi $32 \times 12$ bo'lgan kuboid uchun asos yuzini topishda $3840 : 32$ deb hisoblash noto'g'ri — bu yon yog' yuzini beradi. Asos yuzi uchun hajmni <b>balandlikka</b> bo'lish kerak: $3840 : 10 = 384$.</div>

<h3>Kubda: avval qirrani, keyin yog' yuzini topamiz</h3>
<p>Kubda barcha qirralar teng. Agar faqat hajm berilgan bo'lsa, avval qirrani topamiz: qaysi son o'z-o'ziga uch marta ko'paytirilganda hajmni beradi? Bu son hajmning <b>kub ildizi</b> deyiladi va $\sqrt[3]{V}$ deb yoziladi. Masalan, $\sqrt[3]{343} = 7$, chunki $7 \cdot 7 \cdot 7 = 343$.</p>
<p>Qirra topilgach, yog' yuzi $a \cdot a$ ga teng. Aksincha, yog' yuzi berilsa, qirra yuzning <b>kvadrat ildizi</b> bo'ladi: $a = \sqrt{S}$.</p>
<table class="tbl">
<tr><th>Qirra $a$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr>
<tr><td>Yog' yuzi $a^2$</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr>
<tr><td>Hajm $a^3$</td><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td><td>1331</td><td>1728</td></tr>
</table>
<p>Bu jadvalni bilish kub bilan bog'liq masalalarni tez yechishga yordam beradi. Katta sonlar uchun oxirgi raqamga qarash foydali: masalan, $5832$ ning oxirgi raqami 2, kubi 2 bilan tugaydigan bir xonali son faqat 8 ($8^3 = 512$). $10^3 = 1000$ va $20^3 = 8000$ bo'lgani uchun qirra 10 bilan 20 orasida va 8 bilan tugaydi — demak, 18. Tekshiramiz: $18 \cdot 18 \cdot 18 = 5832$.</p>
<div class="box ex"><b>4-misol.</b> Kubning hajmi $5832\ \text{sm}^3$. Uning bir yog'i yuzini toping.
<ol class="steps">
<li>Qirra: $a = \sqrt[3]{5832} = 18$ sm, chunki $18 \cdot 18 \cdot 18 = 5832$.</li>
<li>Yog' yuzi: $S = 18 \cdot 18 = 324\ \text{sm}^2$.</li>
<li>Boshqa yo'l: kub uchun ham "yog' yuzi = hajm : qirra" o'rinli: $5832 : 18 = 324$.</li>
</ol>
<p><b>Javob:</b> $324\ \text{sm}^2$.</p></div>
<div class="box ex"><b>5-misol.</b> Kubning hajmi $512\ \text{m}^3$. Uning yog'i yuzini toping.
<ol class="steps">
<li>$a = \sqrt[3]{512} = 8$ m ($8 \cdot 8 \cdot 8 = 512$).</li>
<li>$S = 8 \cdot 8 = 64\ \text{m}^2$.</li>
</ol>
<p><b>Javob:</b> $64\ \text{m}^2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kub hajmini 3 ga bo'lib qirrani topish: $512 : 3$ — noto'g'ri! Hajm qirraning 3 ga ko'paytmasi emas, qirraning o'z-o'ziga <b>uch marta ko'paytmasi</b>. Shuningdek, yog' yuzini $a \cdot 4$ yoki $a \cdot 2$ deb emas, $a \cdot a$ deb hisoblang.</div>

<h3>Kvadrat shaklidagi yog'ning tomoni</h3>
<p>Ba'zi kuboidlarning ikkita qarama-qarshi yog'i kvadrat bo'ladi (masalan, tomonlari $5 \times 5$ bo'lgan uzun quti yoki shokolad batonchigi qutisi). Bunday kuboidda kvadrat yoqqa perpendikulyar qirra berilsa, avval kvadratning yuzini, so'ng uning tomonini topamiz.</p>
<div class="box ex"><b>6-misol.</b> Kuboidning bir qirrasi 10 m, hajmi $250\ \text{m}^3$. Kuboidning shu qirraga perpendikulyar ikkita qarama-qarshi yog'i kvadrat shaklida. Kvadratning tomonini toping.
<ol class="steps">
<li>Kvadrat yog'ning yuzi: $S = 250 : 10 = 25\ \text{m}^2$.</li>
<li>Kvadratning tomoni: $\sqrt{25} = 5$ m (chunki $5 \cdot 5 = 25$).</li>
<li>Tekshirish: $5 \cdot 5 \cdot 10 = 250$. To'g'ri.</li>
</ol>
<p><b>Javob:</b> 5 m.</p></div>

<h3>Kub qirrasi k marta oshsa, yuz k² marta, hajm k³ marta oshadi</h3>
<p>Ikkita kubni solishtiraylik. A kubning qirrasi 3 sm, B kubning qirrasi 4 marta uzun, ya'ni 12 sm. B kub A kubdan necha marta katta? "4 marta" deb javob berish xato bo'ladi!</p>
<div class="box ex"><b>7-misol.</b> A kubning hajmi $27\ \text{sm}^3$. B kubning qirrasi A kubning qirrasidan 4 marta uzun. B kubning hajmini toping.
<ol class="steps">
<li>A kubning qirrasi: $\sqrt[3]{27} = 3$ sm.</li>
<li>B kubning qirrasi: $4 \cdot 3 = 12$ sm.</li>
<li>B kubning hajmi: $12 \cdot 12 \cdot 12 = 1728\ \text{sm}^3$.</li>
<li>Solishtiramiz: $1728 : 27 = 64 = 4 \cdot 4 \cdot 4$. Hajm 4 marta emas, 64 marta oshdi!</li>
</ol>
<p><b>Javob:</b> $1728\ \text{sm}^3$.</p></div>
<div class="box rule"><b>Qoida.</b> Kubning qirrasi $k$ marta oshirilsa, uning har bir yog'ining yuzi $k \cdot k = k^2$ marta, hajmi esa $k \cdot k \cdot k = k^3$ marta oshadi. Masalan, qirra 2 marta oshsa — yuz 4 marta, hajm 8 marta; qirra 3 marta oshsa — yuz 9 marta, hajm 27 marta oshadi.</div>
<p>Buni ko'z bilan ham ko'rish mumkin: qirrasi 2 sm bo'lgan kubni qirrasi 1 sm bo'lgan kublardan yasash uchun $2 \cdot 2 \cdot 2 = 8$ ta kichik kub kerak. Qirrasi 3 sm bo'lgan kub uchun esa $27$ ta kichik kub kerak bo'ladi.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> Shu sababli fil sichqondan "faqat" uzunroq emas, nihoyatda og'ir. Agar hayvonning barcha o'lchamlari 10 marta oshsa, uning terisi (sirti) 100 marta, og'irligi (hajmi) esa 1000 marta oshadi. Shuning uchun katta hayvonlarning oyoqlari nisbatan ancha yo'g'on bo'ladi. Bu qonuniyatni birinchilardan bo'lib Galileo Galiley (XVII asr) tushuntirib bergan.</div>

<h3>Litr va kub santimetr: suyuqlik hajmi</h3>
<p>Suyuqliklar (suv, sut, benzin) hajmi odatda <b>litr</b> (l) bilan o'lchanadi. Litr — qirrasi 1 dm (10 sm) bo'lgan kubning hajmi:</p>
<p>$$1\ \text{l} = 1\ \text{dm}^3 = 10 \cdot 10 \cdot 10\ \text{sm}^3 = 1000\ \text{sm}^3$$</p>
<table class="tbl">
<tr><th>Birlik</th><th>Teng</th></tr>
<tr><td>$1\ \text{l}$</td><td>$1\ \text{dm}^3 = 1000\ \text{sm}^3$</td></tr>
<tr><td>$1\ \text{ml}$</td><td>$1\ \text{sm}^3$</td></tr>
<tr><td>$1\ \text{m}^3$</td><td>$1000\ \text{l} = 1\,000\,000\ \text{sm}^3$</td></tr>
</table>
<p>Masalan, $28{,}8\ \text{l} = 28{,}8 \cdot 1000 = 28\,800\ \text{sm}^3$; $15\,000\ \text{sm}^3 = 15\ \text{l}$. Masala yechishda barcha kattaliklarni <b>bir xil birlikka</b> keltirib olish shart: agar idish o'lchamlari santimetrda berilgan bo'lsa, litrni kub santimetrga aylantiramiz.</p>

<h3>Suv sathining balandligi = suv hajmi : asos yuzi</h3>
<p>Kuboid shaklidagi idishga (akvarium, hovuz, bak) suv quyilsa, suv ham kuboid shaklini oladi. Bu "suv kuboidining" asosi idishning asosi bilan bir xil, balandligi esa <b>suv sathining balandligi</b>. Shuning uchun:</p>
<p>$$h_{\text{suv}} = V_{\text{suv}} : S_{\text{asos}}$$</p>
<div class="box ex"><b>8-misol.</b> Kuboid shaklidagi akvarium asosining yuzi $12\ \text{m}^2$. Akvariumda $36\ \text{m}^3$ suv bor. Suv sathining balandligini toping.
<ol class="steps">
<li>$h = 36 : 12 = 3$ m.</li>
</ol>
<p><b>Javob:</b> 3 m.</p></div>
<div class="box ex"><b>9-misol.</b> Akvariumning o'lchamlari: bo'yi 40 sm, eni 25 sm, balandligi 60 sm. Unga 45 l suv quyildi. a) Suv sathining balandligi qancha? b) Akvariumni to'ldirish uchun yana necha litr suv kerak?
<ol class="steps">
<li>Asos yuzi: $40 \cdot 25 = 1000\ \text{sm}^2$.</li>
<li>Suv hajmi: $45\ \text{l} = 45\,000\ \text{sm}^3$.</li>
<li>a) Suv sathi: $45\,000 : 1000 = 45$ sm.</li>
<li>b) Bo'sh qolgan qism balandligi: $60 - 45 = 15$ sm. Kerakli suv: $40 \cdot 25 \cdot 15 = 15\,000\ \text{sm}^3 = 15$ l.</li>
</ol>
<p><b>Javob:</b> a) 45 sm; b) 15 l.</p></div>
<div class="box ex"><b>10-misol.</b> Kuboid shaklidagi idishning balandligi 40 sm, asosi kvadrat. Idishning $\frac{1}{5}$ qismi $28{,}8$ l suv bilan to'ldirilgan. a) Idish asosining yuzini toping. b) Asosning tomonini toping.
<ol class="steps">
<li>Suv sathi: idish balandligining $\frac{1}{5}$ qismi: $40 : 5 = 8$ sm.</li>
<li>Suv hajmi: $28{,}8\ \text{l} = 28\,800\ \text{sm}^3$.</li>
<li>a) Asos yuzi = hajm : balandlik $= 28\,800 : 8 = 3600\ \text{sm}^2$.</li>
<li>b) Asos tomoni: $\sqrt{3600} = 60$ sm ($60 \cdot 60 = 3600$).</li>
</ol>
<p><b>Javob:</b> a) $3600\ \text{sm}^2$; b) 60 sm.</p></div>

<h3>Suv to'kilganda yoki boshqa idishga quyilganda</h3>
<p>Agar idishdan suv olinsa, suv sathi pasayadi. Pasayish balandligi ham xuddi shu qoida bilan topiladi: <b>olingan suv hajmi : asos yuzi</b>. Masalani ikki usulda yechish mumkin.</p>
<div class="box ex"><b>11-misol.</b> Akvariumning bo'yi 38 sm, eni 24 sm, suv sathi 15 sm. Akvariumdan $5472\ \text{sm}^3$ suv to'kib tashlandi. Qolgan suv sathining balandligi qancha?
<ol class="steps">
<li><b>1-usul.</b> Asos yuzi: $38 \cdot 24 = 912\ \text{sm}^2$. Sathning pasayishi: $5472 : 912 = 6$ sm. Qolgan sath: $15 - 6 = 9$ sm.</li>
<li><b>2-usul.</b> Dastlabki suv: $912 \cdot 15 = 13\,680\ \text{sm}^3$. Qolgan suv: $13\,680 - 5472 = 8208\ \text{sm}^3$. Sath: $8208 : 912 = 9$ sm.</li>
</ol>
<p><b>Javob:</b> 9 sm.</p></div>
<p>Suv bir idishdan ikkinchisiga quyilganda <b>suvning hajmi o'zgarmaydi</b>, faqat shakli (sathi) o'zgaradi. Avval birinchi idishdagi suv hajmini hisoblaymiz, so'ng uni ikkinchi idish asosining yuziga bo'lamiz.</p>
<div class="box ex"><b>12-misol.</b> A idishning o'lchamlari 48 sm, 40 sm va 35 sm (balandlik), uning $\frac{3}{4}$ qismi suv bilan to'la. B idishning o'lchamlari 60 sm, 42 sm va 28 sm. A idishdagi suv B idishga quyildi. B idishdagi suv sathi qancha?
<ol class="steps">
<li>A dagi suv: $\frac{3}{4} \cdot 48 \cdot 40 \cdot 35 = \frac{3}{4} \cdot 67\,200 = 50\,400\ \text{sm}^3$.</li>
<li>B asosining yuzi: $60 \cdot 42 = 2520\ \text{sm}^2$.</li>
<li>B dagi sath: $50\,400 : 2520 = 20$ sm. Bu B idish balandligidan (28 sm) kichik, demak suv toshmaydi.</li>
</ol>
<p><b>Javob:</b> 20 sm.</p></div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Arximed (miloddan avvalgi III asr) hammomga tushganda suv sathi ko'tarilganini payqab, "Evrika!" ("Topdim!") deb xitob qilgan, degan rivoyat bor. U suvga botirilgan jism o'z hajmicha suvni siqib chiqarishini tushungan. Bugun ham notekis shakldagi jismning (tosh, kalit, toj) hajmini shunday o'lchaymiz: idishga botirib, sath qancha ko'tarilganini o'lchaymiz va uni asos yuziga ko'paytiramiz.</div>
<div class="box ex"><b>13-misol.</b> Akvariumning asosi $40 \times 25$ sm. Unga tosh botirilganda suv sathi 3 sm ko'tarildi. Toshning hajmi qancha?
<ol class="steps">
<li>Ko'tarilgan suv "qatlami" — asosi $40 \times 25$, balandligi 3 sm bo'lgan kuboid.</li>
<li>Toshning hajmi: $40 \cdot 25 \cdot 3 = 3000\ \text{sm}^3$ (bu 3 l ga teng).</li>
</ol>
<p><b>Javob:</b> $3000\ \text{sm}^3$.</p></div>

<h3>To'la sirt yuzi — oltita yog' yuzlarining yig'indisi</h3>
<p>Qutini rangli qog'oz bilan o'rash yoki xonaning devorlarini bo'yash uchun kuboidning barcha yog'lari yuzlarining yig'indisi kerak bo'ladi. Bu <b>to'la sirt yuzi</b> deyiladi. Kuboidda uch xil yog' bor, har biri ikkitadan:</p>
<p>$$S_{\text{to'la}} = 2 \cdot (ab + bc + ac)$$</p>
<p>Kubda oltita bir xil kvadrat yog' bor:</p>
<p>$$S_{\text{to'la}} = 6 \cdot a^2$$</p>
<div class="box ex"><b>14-misol.</b> Qutining o'lchamlari 5 sm, 4 sm va 3 sm. Uning to'la sirt yuzini toping.
<ol class="steps">
<li>Uch xil yog' yuzlari: $5 \cdot 4 = 20$, $4 \cdot 3 = 12$, $5 \cdot 3 = 15\ (\text{sm}^2)$.</li>
<li>Yig'indi: $20 + 12 + 15 = 47\ \text{sm}^2$.</li>
<li>Har biri ikkitadan: $2 \cdot 47 = 94\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $94\ \text{sm}^2$.</p></div>
<div class="box ex"><b>15-misol.</b> Kubning hajmi $125\ \text{sm}^3$. Uning to'la sirt yuzini toping.
<ol class="steps">
<li>Qirra: $\sqrt[3]{125} = 5$ sm.</li>
<li>Bir yog' yuzi: $5 \cdot 5 = 25\ \text{sm}^2$.</li>
<li>To'la sirt: $6 \cdot 25 = 150\ \text{sm}^2$.</li>
</ol>
<p><b>Javob:</b> $150\ \text{sm}^2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yuza bilan hajmni aralashtirish. Yog' yuzi va to'la sirt — $\text{sm}^2$ da, hajm — $\text{sm}^3$ da. Qutini o'rash uchun qog'oz miqdori — yuza masalasi, qutiga sig'adigan qum — hajm masalasi.</div>
<div class="box fact"><b>Hayotda.</b> Quruvchilar xonani bo'yash uchun devorlar yuzini, konditsioner tanlash uchun esa xona hajmini hisoblaydi. Baliqchilar akvarium uchun nasos va filtrni suv hajmiga (litrga) qarab tanlaydi. Suv ombori qurilishida muhandislar suv sathining har 1 metrga ko'tarilishi necha kub metr suvga teng ekanini xuddi shu "asos yuzi × balandlik" qoidasi bilan hisoblaydi.</div>

<h3>Xulosa</h3>
<ul>
<li>Kuboidda 6 ta yog', 12 ta qirra, 8 ta uch bor; qarama-qarshi yog'lar teng.</li>
<li>$V = a \cdot b \cdot c = S_{\text{asos}} \cdot c$; umuman, hajm = istalgan yog' yuzi × unga perpendikulyar qirra.</li>
<li>Yog' yuzi = hajm : shu yoqqa perpendikulyar qirra.</li>
<li>Kub: yog' yuzi $a^2$, hajm $a^3$, qirra $a = \sqrt[3]{V}$ yoki $a = \sqrt{S}$; to'la sirt $6a^2$.</li>
<li>Qirra $k$ marta oshsa: yog' yuzi $k^2$ marta, hajm $k^3$ marta oshadi.</li>
<li>$1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{sm}^3$; $1\ \text{m}^3 = 1000$ l.</li>
<li>Suv sathi = suv hajmi : idish asosining yuzi. Quyib olinganda suv hajmi o'zgarmaydi.</li>
<li>Kuboidning to'la sirt yuzi: $2(ab + bc + ac)$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Kuboidning hajmi $3840\ \text{sm}^3$, qirralaridan biri 24 sm. Shu qirraga perpendikulyar yog'ning yuzini toping.`,
      steps: String.raw`<ol class="steps"><li>Yog' yuzi = hajm : perpendikulyar qirra.</li><li>$S = 3840 : 24 = 160\ \text{sm}^2$.</li><li>Tekshirish: $160 \cdot 24 = 3840$.</li></ol>`,
      a: String.raw`$160\ \text{sm}^2$`
    },
    {
      q: String.raw`Kuboidning hajmi $1440\ \text{sm}^3$, balandligi 12 sm. Uning asosi yuzini toping.`,
      steps: String.raw`<ol class="steps"><li>Asos yuzi = hajm : balandlik.</li><li>$S = 1440 : 12 = 120\ \text{sm}^2$.</li></ol>`,
      a: String.raw`$120\ \text{sm}^2$`
    },
    {
      q: String.raw`Kubning hajmi $729\ \text{sm}^3$. Uning qirrasini va bitta yog'i yuzini toping.`,
      steps: String.raw`<ol class="steps"><li>$a = \sqrt[3]{729} = 9$ sm, chunki $9 \cdot 9 \cdot 9 = 729$.</li><li>Yog' yuzi: $9 \cdot 9 = 81\ \text{sm}^2$.</li></ol>`,
      a: String.raw`9 sm; $81\ \text{sm}^2$`
    },
    {
      q: String.raw`Kuboidning bir qirrasi 10 m, hajmi $360\ \text{m}^3$. Shu qirraga perpendikulyar ikkita qarama-qarshi yog'i kvadrat. Kvadratning tomonini toping.`,
      steps: String.raw`<ol class="steps"><li>Kvadrat yog' yuzi: $360 : 10 = 36\ \text{m}^2$.</li><li>Tomoni: $\sqrt{36} = 6$ m.</li><li>Tekshirish: $6 \cdot 6 \cdot 10 = 360$.</li></ol>`,
      a: String.raw`6 m`
    },
    {
      q: String.raw`A kubning hajmi $64\ \text{sm}^3$. B kubning qirrasi A kubnikidan 3 marta uzun. B kubning hajmini toping. B kub A kubdan necha marta katta?`,
      steps: String.raw`<ol class="steps"><li>A ning qirrasi: $\sqrt[3]{64} = 4$ sm.</li><li>B ning qirrasi: $3 \cdot 4 = 12$ sm.</li><li>B ning hajmi: $12 \cdot 12 \cdot 12 = 1728\ \text{sm}^3$.</li><li>$1728 : 64 = 27 = 3^3$ marta.</li></ol>`,
      a: String.raw`$1728\ \text{sm}^3$; 27 marta`
    },
    {
      q: String.raw`Akvariumning asosi $50 \times 30$ sm. Unga 48 l suv quyildi. Suv sathining balandligini toping.`,
      steps: String.raw`<ol class="steps"><li>Asos yuzi: $50 \cdot 30 = 1500\ \text{sm}^2$.</li><li>$48\ \text{l} = 48\,000\ \text{sm}^3$.</li><li>Sath: $48\,000 : 1500 = 32$ sm.</li></ol>`,
      a: String.raw`32 sm`
    },
    {
      q: String.raw`Akvariumning o'lchamlari 60 sm, 40 sm va 50 sm (balandlik). Unda 72 l suv bor. a) Suv sathi qancha? b) To'ldirish uchun yana necha litr suv kerak?`,
      steps: String.raw`<ol class="steps"><li>Asos yuzi: $60 \cdot 40 = 2400\ \text{sm}^2$.</li><li>a) $72\,000 : 2400 = 30$ sm.</li><li>b) Bo'sh qism: $50 - 30 = 20$ sm; $2400 \cdot 20 = 48\,000\ \text{sm}^3 = 48$ l.</li></ol>`,
      a: String.raw`a) 30 sm; b) 48 l`
    },
    {
      q: String.raw`Akvariumning asosi $50 \times 20$ sm, suv sathi 24 sm. Undan 6 l suv olindi. Suv sathi qancha bo'ldi?`,
      steps: String.raw`<ol class="steps"><li>Asos yuzi: $50 \cdot 20 = 1000\ \text{sm}^2$.</li><li>Sath pasayishi: $6000 : 1000 = 6$ sm.</li><li>Yangi sath: $24 - 6 = 18$ sm.</li></ol>`,
      a: String.raw`18 sm`
    },
    {
      q: String.raw`A idishning o'lchamlari 40 sm, 30 sm va 30 sm (balandlik), u $\frac{2}{3}$ qismigacha suvga to'la. Suv asosi $50 \times 40$ sm bo'lgan B idishga quyildi. B dagi suv sathini toping.`,
      steps: String.raw`<ol class="steps"><li>A ning hajmi: $40 \cdot 30 \cdot 30 = 36\,000\ \text{sm}^3$.</li><li>Suv: $\frac{2}{3} \cdot 36\,000 = 24\,000\ \text{sm}^3$.</li><li>B asosi: $50 \cdot 40 = 2000\ \text{sm}^2$; sath: $24\,000 : 2000 = 12$ sm.</li></ol>`,
      a: String.raw`12 sm`
    },
    {
      q: String.raw`Asosi $40 \times 25$ sm bo'lgan akvariumga tosh botirilganda suv sathi 3 sm ko'tarildi. Toshning hajmini toping.`,
      steps: String.raw`<ol class="steps"><li>Tosh o'z hajmicha suvni siqib chiqaradi.</li><li>$V = 40 \cdot 25 \cdot 3 = 3000\ \text{sm}^3$.</li></ol>`,
      a: String.raw`$3000\ \text{sm}^3$`
    },
    {
      q: String.raw`a) O'lchamlari 6 sm, 5 sm va 4 sm bo'lgan kuboidning to'la sirt yuzini toping. b) Qirrasi 7 sm bo'lgan kubning to'la sirt yuzini toping.`,
      steps: String.raw`<ol class="steps"><li>a) $6 \cdot 5 = 30$, $5 \cdot 4 = 20$, $6 \cdot 4 = 24$; $2 \cdot (30 + 20 + 24) = 2 \cdot 74 = 148\ \text{sm}^2$.</li><li>b) $6 \cdot 7 \cdot 7 = 6 \cdot 49 = 294\ \text{sm}^2$.</li></ol>`,
      a: String.raw`a) $148\ \text{sm}^2$; b) $294\ \text{sm}^2$`
    },
    {
      q: String.raw`Kuboidning o'lchamlari 8 sm, 6 sm va 5 sm. Daftaringizda uni chizing (ko'rinmaydigan qirralarni shtrix bilan) va har bir yog'iga uning yuzini yozing. Eng katta va eng kichik yog' yuzlarini toping.`,
      steps: String.raw`<ol class="steps"><li>Uch xil yog': $8 \cdot 6 = 48$, $8 \cdot 5 = 40$, $6 \cdot 5 = 30\ (\text{sm}^2)$, har biri ikkitadan.</li><li>Tekshirish: chizmangizda 3 ta qirra shtrix bilan, 9 tasi tutash chiziq bilan chizilgan bo'lishi kerak.</li><li>Eng katta yog' — $48\ \text{sm}^2$, eng kichigi — $30\ \text{sm}^2$. Hajm: $48 \cdot 5 = 240\ \text{sm}^3$.</li></ol>`,
      a: String.raw`$48\ \text{sm}^2$ va $30\ \text{sm}^2$`
    }
  ],
  homework: [
    { q: String.raw`Kuboidning hajmi $480\ \text{sm}^3$, qirralaridan biri 8 sm. Shu qirraga perpendikulyar yog'ning yuzini toping ($\text{sm}^2$ da).`, a: ["60"] },
    { q: String.raw`Kuboidning hajmi $600\ \text{sm}^3$, qirralaridan biri 12 sm. Shu qirraga perpendikulyar yog'ning yuzini toping ($\text{sm}^2$ da).`, a: ["50"] },
    { q: String.raw`Kuboidning hajmi $2400\ \text{m}^3$, qirralaridan biri 40 m. Shu qirraga perpendikulyar yog'ning yuzini toping ($\text{m}^2$ da).`, a: ["60"] },
    { q: String.raw`Kuboidning hajmi $840\ \text{sm}^3$, balandligi 7 sm. Asosining yuzini toping ($\text{sm}^2$ da).`, a: ["120"] },
    { q: String.raw`Oyoq kiyimi qutisining bo'yi 30 sm, hajmi $5400\ \text{sm}^3$. Bo'yiga perpendikulyar yog'ining yuzini toping ($\text{sm}^2$ da).`, a: ["180"] },
    { q: String.raw`Kuboidning hajmi $1260\ \text{sm}^3$, qirralaridan biri 9 sm. Shu qirraga perpendikulyar yog'ning yuzini toping ($\text{sm}^2$ da).`, a: ["140"] },
    { q: String.raw`Kubning hajmi $343\ \text{sm}^3$. Uning bitta yog'i yuzini toping ($\text{sm}^2$ da).`, a: ["49"] },
    { q: String.raw`Kubning hajmi $1000\ \text{dm}^3$. Uning bitta yog'i yuzini toping ($\text{dm}^2$ da).`, a: ["100"] },
    { q: String.raw`Kubning hajmi $216\ \text{m}^3$. Uning bitta yog'i yuzini toping ($\text{m}^2$ da).`, a: ["36"] },
    { q: String.raw`Kubning bitta yog'i yuzi $81\ \text{sm}^2$. Kubning hajmini toping ($\text{sm}^3$ da).`, a: ["729"], hint: String.raw`Avval qirrani toping: qaysi son o'ziga ko'paytirilsa 81 bo'ladi?` },
    { q: String.raw`Kubning bitta yog'i yuzi $144\ \text{sm}^2$. Kubning qirrasini toping (sm da).`, a: ["12"] },
    { q: String.raw`Kubning hajmi $3375\ \text{sm}^3$. Kubning qirrasini toping (sm da).`, a: ["15"], hint: String.raw`$10^3 = 1000$, $20^3 = 8000$; oxirgi raqamga qarang.` },
    { q: String.raw`O'lchamlari 9 sm, 6 sm va 5 sm bo'lgan kuboidning hajmini toping ($\text{sm}^3$ da).`, a: ["270"] },
    { q: String.raw`Kuboidning hajmi $270\ \text{sm}^3$, asosining yuzi $54\ \text{sm}^2$. Balandligini toping (sm da).`, a: ["5"] },
    { q: String.raw`O'lchamlari 8 sm, 5 sm va 3 sm bo'lgan kuboidning eng katta yog'i yuzini toping ($\text{sm}^2$ da).`, a: ["40"] },
    { q: String.raw`Kuboidning hajmi $360\ \text{m}^3$, bir yog'ining yuzi $45\ \text{m}^2$. Shu yoqqa perpendikulyar qirrani toping (m da).`, a: ["8"] },
    { q: String.raw`Kuboidning hajmi $288\ \text{sm}^3$, qirralaridan biri 8 sm, bu qirraga perpendikulyar yog'lari kvadrat. Kvadratning tomonini toping (sm da).`, a: ["6"] },
    { q: String.raw`Kuboidning hajmi $500\ \text{sm}^3$, qirralaridan biri 20 sm, bu qirraga perpendikulyar yog'lari kvadrat. Kvadratning tomonini toping (sm da).`, a: ["5"] },
    { q: String.raw`Kuboidning hajmi $4800\ \text{m}^3$, bir yog'ining yuzi $120\ \text{m}^2$. Shu yoqqa perpendikulyar qirrani toping (m da).`, a: ["40"] },
    { q: String.raw`Kuboidda nechta qirra bor? (Son bilan yozing.)`, a: ["12"] },
    { q: String.raw`Kubning qirrasi 2 marta oshirildi. Uning hajmi necha marta oshdi?`, a: ["8"] },
    { q: String.raw`Kubning qirrasi 5 marta oshirildi. Uning bitta yog'i yuzi necha marta oshdi?`, a: ["25"] },
    { q: String.raw`A kubning hajmi $8\ \text{sm}^3$. B kubning qirrasi A kubnikidan 5 marta uzun. B kubning hajmini toping ($\text{sm}^3$ da).`, a: ["1000"] },
    { q: String.raw`A kubning hajmi $125\ \text{sm}^3$. B kubning qirrasi A kubnikidan 3 marta uzun. B kubning hajmini toping ($\text{sm}^3$ da).`, a: ["3375"] },
    { q: String.raw`O'lchamlari 5 sm, 4 sm va 3 sm bo'lgan kuboidning to'la sirt yuzini toping ($\text{sm}^2$ da).`, a: ["94"] },
    { q: String.raw`Qirrasi 6 sm bo'lgan kubning to'la sirt yuzini toping ($\text{sm}^2$ da).`, a: ["216"] },
    { q: String.raw`Kubning hajmi $125\ \text{sm}^3$. Uning to'la sirt yuzini toping ($\text{sm}^2$ da).`, a: ["150"] },
    { q: String.raw`$3{,}5$ litr necha kub santimetrga teng? (Son bilan yozing.)`, a: ["3500"] },
    { q: String.raw`$24\,000\ \text{sm}^3$ necha litrga teng? (Son bilan yozing.)`, a: ["24"] },
    { q: String.raw`Akvarium asosining yuzi $2400\ \text{sm}^2$. Unga 60 l suv quyildi. Suv sathining balandligini toping (sm da).`, a: ["25"] },
    { q: String.raw`Akvariumning o'lchamlari: bo'yi 50 sm, eni 40 sm, balandligi 45 sm. Unga 60 l suv quyildi. Suv sathining balandligini toping (sm da).`, a: ["30"] },
    { q: String.raw`Oldingi masaladagi akvariumni (50 sm, 40 sm, 45 sm, ichida 60 l suv) to'ldirish uchun yana necha litr suv kerak?`, a: ["30"] },
    { q: String.raw`Quti kuboid shaklida, uning bo'yi 32 sm, eni 20 sm, hajmi $7680\ \text{sm}^3$. Qutining balandligini toping (sm da).`, a: ["12"] },
    { q: String.raw`Hovuzning bo'yi 25 m, eni 10 m, chuqurligi 2 m. Hovuzning $\frac{4}{5}$ qismi suv bilan to'ldirilgan. Hovuzdagi suv hajmini toping ($\text{m}^3$ da).`, a: ["400"] },
    { q: String.raw`Akvariumning asosi $60 \times 30$ sm, suv sathi 20 sm. Undan 9 l suv olindi. Yangi suv sathini toping (sm da).`, a: ["15"] },
    { q: String.raw`A idishning o'lchamlari 30 sm, 20 sm va 40 sm (balandlik), uning $\frac{3}{4}$ qismi suvga to'la. Bu suv asosi $40 \times 30$ sm bo'lgan B idishga quyildi. B dagi suv sathini toping (sm da).`, a: ["15"] },
    { q: String.raw`Balandligi 40 sm, asosi kvadrat bo'lgan idishning $\frac{1}{4}$ qismi 16 l suv bilan to'ldirilgan. Idish asosining tomonini toping (sm da).`, a: ["40"], hint: String.raw`Avval suv sathini, keyin asos yuzini toping.` },
    { q: String.raw`Asosi $40 \times 30$ sm bo'lgan akvariumdagi suv sathi 20 sm edi. Unga tosh botirilgach, sath 23 sm ga ko'tarildi. Toshning hajmini toping ($\text{sm}^3$ da).`, a: ["3600"] },
    { q: String.raw`Sovg'a qutisining o'lchamlari 30 sm, 20 sm va 10 sm. Uni to'liq o'rash uchun kamida necha kvadrat santimetr qog'oz kerak? (Qog'oz bir qavat, ortiqcha joyi hisobga olinmaydi.)`, a: ["2200"] },
    { q: String.raw`Kub shaklidagi qutining qirrasi 4 dm. Uning barcha 6 ta yog'ini bo'yash kerak. Bo'yaladigan yuzani toping ($\text{dm}^2$ da).`, a: ["96"] },
    { q: String.raw`★ Kuboidning uch xil yog'ining yuzlari $12\ \text{sm}^2$, $15\ \text{sm}^2$ va $20\ \text{sm}^2$. Kuboidning hajmini toping ($\text{sm}^3$ da).`, a: ["60"], hint: String.raw`Uchta yuzni ko'paytiring: $ab \cdot bc \cdot ac = (abc) \cdot (abc)$.` },
    { q: String.raw`★ Qirrasi 3 sm bo'lgan kubning sirti to'liq bo'yaldi, so'ng u qirrasi 1 sm bo'lgan 27 ta kubchaga kesildi. Nechta kubchaning roppa-rosa 2 ta yog'i bo'yalgan?`, a: ["12"], hint: String.raw`Bunday kubchalar katta kubning qirralari o'rtasida joylashgan.` },
    { q: String.raw`★ Kubning qirrasi 1 sm ga uzaytirilganda, uning hajmi $61\ \text{sm}^3$ ga oshdi. Dastlabki kubning qirrasini toping (sm da).`, a: ["4"], hint: String.raw`Jadvaldagi kublarni ketma-ket ayirib ko'ring: $2^3 - 1^3$, $3^3 - 2^3$, ...` },
    { q: String.raw`★ Akvariumning asosi $50 \times 40$ sm, suv sathi 30 sm. Unga qirrasi 20 sm bo'lgan kub shaklidagi tosh to'liq botirildi (suv toshmadi). Yangi suv sathini toping (sm da).`, a: ["34"] }
  ],
  test: [
    {
      q: String.raw`Kuboidning hajmi $600\ \text{sm}^3$, qirralaridan biri 10 sm. Shu qirraga perpendikulyar yog'ning yuzi nechaga teng?`,
      o: [String.raw`$6000\ \text{sm}^2$`, String.raw`$60\ \text{sm}^2$`, String.raw`$590\ \text{sm}^2$`, String.raw`$6\ \text{sm}^2$`],
      c: 1,
      e: String.raw`Yog' yuzi = hajm : qirra $= 600 : 10 = 60\ \text{sm}^2$.`
    },
    {
      q: String.raw`Kubning bitta yog'i yuzi $49\ \text{sm}^2$. Uning qirrasi qancha?`,
      o: [String.raw`7 sm`, String.raw`$24{,}5$ sm`, String.raw`$12{,}25$ sm`, String.raw`49 sm`],
      c: 0,
      e: String.raw`Yog' — kvadrat: $a \cdot a = 49$, $a = 7$ sm.`
    },
    {
      q: String.raw`1 litr necha kub santimetrga teng?`,
      o: [String.raw`10`, String.raw`100`, String.raw`1000`, String.raw`1 000 000`],
      c: 2,
      e: String.raw`$1\ \text{l} = 1\ \text{dm}^3 = 10 \cdot 10 \cdot 10 = 1000\ \text{sm}^3$.`
    },
    {
      q: String.raw`Kubning hajmi $512\ \text{sm}^3$. Uning bitta yog'i yuzini toping.`,
      o: [String.raw`$128\ \text{sm}^2$`, String.raw`$256\ \text{sm}^2$`, String.raw`$85{,}3\ \text{sm}^2$`, String.raw`$64\ \text{sm}^2$`],
      c: 3,
      e: String.raw`Qirra $\sqrt[3]{512} = 8$ sm, yog' yuzi $8 \cdot 8 = 64\ \text{sm}^2$.`
    },
    {
      q: String.raw`Kuboidning hajmi $450\ \text{sm}^3$, asosining yuzi $50\ \text{sm}^2$. Uning balandligi qancha?`,
      o: [String.raw`9 sm`, String.raw`400 sm`, String.raw`90 sm`, String.raw`500 sm`],
      c: 0,
      e: String.raw`Balandlik = hajm : asos yuzi $= 450 : 50 = 9$ sm.`
    },
    {
      q: String.raw`Kubning qirrasi 3 marta oshirildi. Uning hajmi necha marta oshadi?`,
      o: [String.raw`3 marta`, String.raw`9 marta`, String.raw`27 marta`, String.raw`6 marta`],
      c: 2,
      e: String.raw`Hajm $3 \cdot 3 \cdot 3 = 27$ marta oshadi (yog' yuzi esa 9 marta).`
    },
    {
      q: String.raw`O'lchamlari 6 sm, 4 sm va 2 sm bo'lgan kuboidning to'la sirt yuzini toping.`,
      o: [String.raw`$48\ \text{sm}^2$`, String.raw`$88\ \text{sm}^2$`, String.raw`$44\ \text{sm}^2$`, String.raw`$96\ \text{sm}^2$`],
      c: 1,
      e: String.raw`$2 \cdot (6 \cdot 4 + 4 \cdot 2 + 6 \cdot 2) = 2 \cdot (24 + 8 + 12) = 88\ \text{sm}^2$. 48 — bu hajm.`
    },
    {
      q: String.raw`Akvariumning asosi $40 \times 30$ sm. Unga 36 l suv quyildi. Suv sathining balandligi qancha?`,
      o: [String.raw`3 sm`, String.raw`300 sm`, String.raw`12 sm`, String.raw`30 sm`],
      c: 3,
      e: String.raw`$36\ \text{l} = 36\,000\ \text{sm}^3$; asos yuzi $1200\ \text{sm}^2$; $36\,000 : 1200 = 30$ sm.`
    },
    {
      q: String.raw`Akvariumning asosi $50 \times 20$ sm, suv sathi 25 sm. Undan 4 l suv olindi. Yangi suv sathi qancha?`,
      o: [String.raw`21 sm`, String.raw`29 sm`, String.raw`24,6 sm`, String.raw`4 sm`],
      c: 0,
      e: String.raw`Asos yuzi $1000\ \text{sm}^2$; pasayish $4000 : 1000 = 4$ sm; $25 - 4 = 21$ sm.`
    },
    {
      q: String.raw`Kuboidning hajmi $392\ \text{sm}^3$, qirralaridan biri 8 sm, bu qirraga perpendikulyar yog'lari kvadrat. Kvadratning tomonini toping.`,
      o: [String.raw`49 sm`, String.raw`8 sm`, String.raw`7 sm`, String.raw`14 sm`],
      c: 2,
      e: String.raw`Kvadrat yuzi $392 : 8 = 49\ \text{sm}^2$, tomoni $\sqrt{49} = 7$ sm.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Kuboid va kubning bir yog'i yuzini topish\" va \"Matnli masalalar\" mavzulari, 39–42-betlar (shuningdek 43–44-betlardagi akvarium masalalari).",
    "Matematika darsligi, 2-qism (M6-2) — \"Kub, kuboid va suyuqliklarning hajmi\", \"Kuboidning qirrasini topish\", \"Kubning qirrasini topish\" mavzulari, 26–38-betlar.",
    "Galileo Galilei. \"Ikki yangi fan haqida suhbatlar\" (Discorsi e dimostrazioni matematiche intorno a due nuove scienze), 1638 — o'lchamlar oshganda yuza va hajmning o'zgarishi.",
    "Encyclopaedia Britannica: \"Archimedes\" maqolasi."
  ]
};
