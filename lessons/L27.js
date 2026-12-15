// 27-dars: Doiraviy diagramma tuzish
export default {
  n: 27,
  title: "Doiraviy diagramma tuzish",
  book: "M6-2, 54",
  goals: [
    "Bu darsdan keyin siz doiraviy diagramma nima ekanini, sektor nimani ko'rsatishini va nega butun doira 1 = 100% = 360° ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz jadvaldagi sonlarni ulush, foiz va gradusga aylantirib, har bir sektorning burchagini hisoblay olasiz.",
    "Bu darsdan keyin siz sirkul va transportir yordamida doiraviy diagrammani qadam-baqadam chiza va uni nomlay olasiz.",
    "Bu darsdan keyin siz tayyor diagramma to'g'ri tuzilganini tekshira (burchaklar yig'indisi 360°) va burchaklar butun chiqmaganda to'g'ri yaxlitlay olasiz.",
    "Bu darsdan keyin siz qachon doiraviy, qachon ustunli diagramma qulayroq ekanini ajrata olasiz."
  ],
  theory: String.raw`
<h3>Doiraviy diagramma — butunning bo'laklarini ko'rsatadigan doira</h3>
<p>Ma'lumotni turli yo'llar bilan ko'rsatish mumkin: jadval, ustunli diagramma, chiziqli grafik. Avvalgi mavzularda siz jadvaldan va ustunli diagrammadan son o'qishni o'rgangansiz. Masalan, Mahmud aka bir oyda shippak sotishdan 710 000 so'm, krossovkadan 1 420 000 so'm, futbol butsalaridan 500 000 so'm va tuflidan 3 870 000 so'm daromad olgan bo'lsa, jadval bizga <b>har bir son</b>ni aniq aytadi, jami esa $6\,500\,000$ so'm.</p>
<p>Lekin ba'zan bizni "nechta?" emas, balki <b>"butunning qancha qismi?"</b> degan savol qiziqtiradi. Sinfning qancha qismi futbolni yaxshi ko'radi? Oila pulining qancha qismi oziq-ovqatga ketadi? Sutkaning qancha qismini uyquda o'tkazamiz? Bunday savollarga eng chiroyli javob beradigan rasm — <b>doiraviy diagramma</b>.</p>
<div class="box def"><b>Ta'rif.</b> <b>Doiraviy diagramma</b> — butun (jami miqdor) doira bilan, uning qismlari esa doiraning <b>sektorlari</b> bilan tasvirlangan diagramma. <b>Sektor</b> — doiraning ikki radius va ular orasidagi yoy bilan chegaralangan bo'lagi ("pirog bo'lagi"). Qism qancha katta bo'lsa, unga mos sektor ham shuncha katta bo'ladi.</div>
<p>Inglizchada bunday diagrammani <i>pie chart</i> — "pirog diagrammasi" deyishadi. Haqiqatan ham u bo'laklarga kesilgan pirogga o'xshaydi: butun pirog — jami, har bir bo'lak — bitta guruh. Masalan, maktab futbolkalarini sotib olgan 40 o'quvchidan 15 nafari sariq, 15 nafari yashil va 10 nafari ko'k rangni tanlagan bo'lsa, diagramma quyidagicha bo'ladi.</p>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Futbolkalar doiraviy diagrammasi: sariq 15, yashil 15, ko'k 10">
<path d="M160 150 L160 20 A130 130 0 0 1 251.92 241.92 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L251.92 241.92 A130 130 0 0 1 30 150 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L30 150 A130 130 0 0 1 160 20 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<text x="232.06" y="116.9" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Sariq</text>
<text x="232.06" y="133.9" text-anchor="middle" fill="currentColor" font-size="15">15 ta</text>
<text x="130.15" y="218.81" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Yashil</text>
<text x="130.15" y="235.81" text-anchor="middle" fill="currentColor" font-size="15">15 ta</text>
<text x="104.85" y="91.6" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Ko'k</text>
<text x="104.85" y="108.6" text-anchor="middle" fill="currentColor" font-size="15">10 ta</text>
<text x="320" y="70" fill="currentColor" font-size="16" font-weight="700">Jami: 40 ta</text>
<text x="320" y="110" fill="currentColor" font-size="16">Sariq: 15/40 = 3/8 → 135°</text>
<text x="320" y="140" fill="currentColor" font-size="16">Yashil: 15/40 = 3/8 → 135°</text>
<text x="320" y="170" fill="currentColor" font-size="16">Ko'k: 10/40 = 1/4 → 90°</text>
<text x="320" y="210" fill="currentColor" font-size="16" font-weight="700">135° + 135° + 90° = 360°</text>
</svg><figcaption>Sariq va yashil sektorlar teng (15 tadan), ko'k sektor esa kichikroq — doiraning roppa-rosa choragi.</figcaption></figure>
<p>Diagrammaga bir qarashda ikki narsa ko'rinadi: sariq va yashil rang <b>bir xil</b> ulushga ega (sektorlari teng), ko'k esa doiraning to'rtdan biri. Buni jadvaldan bilish uchun sonlarni solishtirish kerak edi, diagrammada esa ko'z bilan darhol seziladi. Doiraviy diagrammaning kuchi ana shunda.</p>
<div class="box tip"><b>Eslab qoling.</b> Doiraviy diagramma <b>bir butunning qismlarini</b> ko'rsatadi. Shuning uchun undagi barcha guruhlar birgalikda jami miqdorni tashkil qilishi, bir-birini takrorlamasligi va hech kim chetda qolmasligi kerak.</div>

<h3>Doira — bir butun: 1 = 100% = 360°</h3>
<p>Doiraviy diagramma tuzishning asosiy siri bitta tenglikda: <b>butun doira</b> bir vaqtning o'zida</p>
<ul>
<li>ulushlarda — $1$ ga (bir butun),</li>
<li>foizlarda — $100\%$ ga,</li>
<li>burchakda — $360^\circ$ ga teng (to'liq aylanish).</li>
</ul>
<p>Demak, istalgan qism uchun uchta ko'rinish bir-biriga mos keladi. Doiraning yarmi — $\frac{1}{2}$, ya'ni $50\%$, ya'ni $180^\circ$. Choragi — $\frac{1}{4} = 25\% = 90^\circ$ (to'g'ri burchak). Endi asosiy bog'lanishni yozamiz.</p>
<div class="box rule"><b>Qoida.</b> Sektorning burchagi = ulush $\cdot\ 360^\circ$. Foiz berilgan bo'lsa: $1\% = 360^\circ : 100 = 3{,}6^\circ$, shuning uchun burchak = foiz $\cdot\ 3{,}6^\circ$. Teskarisi: ulush = burchak $: 360^\circ$, foiz = burchak $: 3{,}6^\circ$.</div>
<p>Ko'p uchraydigan ulushlar uchun jadvalni yod olish foydali — ular diagrammani tez chizish va tez o'qishga yordam beradi.</p>
<table class="tbl">
<tr><th>Ulush</th><th>Foiz</th><th>Burchak</th></tr>
<tr><td>$\frac{1}{2}$</td><td>$50\%$</td><td>$180^\circ$</td></tr>
<tr><td>$\frac{1}{3}$</td><td>$\approx 33{,}3\%$</td><td>$120^\circ$</td></tr>
<tr><td>$\frac{1}{4}$</td><td>$25\%$</td><td>$90^\circ$</td></tr>
<tr><td>$\frac{3}{4}$</td><td>$75\%$</td><td>$270^\circ$</td></tr>
<tr><td>$\frac{1}{5}$</td><td>$20\%$</td><td>$72^\circ$</td></tr>
<tr><td>$\frac{1}{6}$</td><td>$\approx 16{,}7\%$</td><td>$60^\circ$</td></tr>
<tr><td>$\frac{1}{8}$</td><td>$12{,}5\%$</td><td>$45^\circ$</td></tr>
<tr><td>$\frac{1}{10}$</td><td>$10\%$</td><td>$36^\circ$</td></tr>
<tr><td>$\frac{1}{12}$</td><td>$\approx 8{,}3\%$</td><td>$30^\circ$</td></tr>
</table>
<p>Qiziq tomoni: $360$ soni juda "qulay" — u $1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180$ va $360$ ga qoldiqsiz bo'linadi (jami 24 ta bo'luvchi). Shuning uchun ko'p ulushlarning burchagi butun gradus chiqadi.</p>
<div class="box ex"><b>1-misol.</b> Shirinlik do'konidagi tortlarning $\frac{1}{4}$ qismi qulupnayli, $\frac{1}{4}$ qismi shokoladli, $\frac{1}{2}$ qismi ananasli. Har bir sektorning burchagini toping.
<ol class="steps">
<li>Tekshiramiz: $\frac{1}{4} + \frac{1}{4} + \frac{1}{2} = 1$ — butun to'liq.</li>
<li>Qulupnayli: $\frac{1}{4} \cdot 360^\circ = 90^\circ$; shokoladli: ham $90^\circ$.</li>
<li>Ananasli: $\frac{1}{2} \cdot 360^\circ = 180^\circ$.</li>
<li>Yig'indi: $90^\circ + 90^\circ + 180^\circ = 360^\circ$.</li>
</ol>
<p><b>Javob:</b> $90^\circ$, $90^\circ$, $180^\circ$.</p></div>
<figure class="fig"><svg viewBox="0 0 300 280" role="img" aria-label="Tortlar: qulupnayli 1/4, shokoladli 1/4, ananasli 1/2">
<path d="M150 140 L150 15 A125 125 0 0 1 275 140 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M150 140 L275 140 A125 125 0 0 1 150 265 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M150 140 L150 265 A125 125 0 0 1 150 15 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<text x="203.03" y="83.72" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Qulupnayli</text>
<text x="203.03" y="100.72" text-anchor="middle" fill="currentColor" font-size="15">1/4</text>
<text x="203.03" y="189.78" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Shokoladli</text>
<text x="203.03" y="206.78" text-anchor="middle" fill="currentColor" font-size="15">1/4</text>
<text x="75" y="136.75" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Ananasli</text>
<text x="75" y="153.75" text-anchor="middle" fill="currentColor" font-size="15">1/2</text>
</svg><figcaption>Ulushlar bilan berilgan diagramma: yarim doira va ikkita chorak.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> Lolaning tugmalarining $\frac{1}{3}$ qismi qizil, $\frac{1}{6}$ qismi yashil, qolgani oq. Oq tugmalar sektorining burchagini toping.
<ol class="steps">
<li>Oq tugmalar ulushi: $1 - \frac{1}{3} - \frac{1}{6} = \frac{6}{6} - \frac{2}{6} - \frac{1}{6} = \frac{3}{6} = \frac{1}{2}$.</li>
<li>Burchak: $\frac{1}{2} \cdot 360^\circ = 180^\circ$.</li>
<li>Tekshiruv: qizil $120^\circ$, yashil $60^\circ$, oq $180^\circ$; $120 + 60 + 180 = 360$.</li>
</ol>
<p><b>Javob:</b> $180^\circ$ (oq tugmalar — doiraning yarmi).</p></div>

<h3>Sonlardan diagrammaga: to'rt qadamli reja</h3>
<p>Ko'pincha ma'lumot sonlar (nechta kishi, necha so'm, necha soat) ko'rinishida beriladi. Bunday holda diagramma tuzish uchun quyidagi rejaga amal qilamiz.</p>
<ol>
<li><b>Jamini toping:</b> barcha guruhlar sonini qo'shing.</li>
<li><b>Ulushni toping:</b> har bir guruh sonini jamiga bo'ling ($\frac{\text{son}}{\text{jami}}$) va iloji bo'lsa qisqartiring.</li>
<li><b>Burchakni toping:</b> ulushni $360^\circ$ ga ko'paytiring. Xohlasangiz foizni ham yozing: ulush $\cdot\ 100\%$.</li>
<li><b>Tekshiring va chizing:</b> burchaklar yig'indisi $360^\circ$ bo'lishi shart; so'ng transportir bilan chizing, har bir sektorni nomlang.</li>
</ol>
<div class="box rule"><b>Qoida.</b> $$\text{sektor burchagi} = \frac{\text{guruh soni}}{\text{jami}} \cdot 360^\circ$$</div>
<figure class="fig"><svg viewBox="0 0 560 130" role="img" aria-label="Son, ulush, foiz va gradus zanjiri">
<rect x="10" y="30" width="110" height="56" rx="12" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="65" y="55" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Son</text><text x="65" y="76" text-anchor="middle" fill="currentColor" font-size="15">15 ta</text>
<rect x="155" y="30" width="110" height="56" rx="12" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="210" y="55" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Ulush</text><text x="210" y="76" text-anchor="middle" fill="currentColor" font-size="15">15/40 = 3/8</text>
<rect x="300" y="30" width="110" height="56" rx="12" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="355" y="55" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Foiz</text><text x="355" y="76" text-anchor="middle" fill="currentColor" font-size="15">37,5%</text>
<rect x="445" y="30" width="105" height="56" rx="12" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="497" y="55" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Gradus</text><text x="497" y="76" text-anchor="middle" fill="currentColor" font-size="15">135°</text>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="122" y1="58" x2="150" y2="58"/><line x1="267" y1="58" x2="295" y2="58"/><line x1="412" y1="58" x2="440" y2="58"/></g>
<g fill="currentColor"><polygon points="153,58 144,53 144,63"/><polygon points="298,58 289,53 289,63"/><polygon points="443,58 434,53 434,63"/></g>
<text x="137" y="112" text-anchor="middle" fill="currentColor" font-size="13">: jami</text><text x="282" y="112" text-anchor="middle" fill="currentColor" font-size="13">· 100%</text><text x="427" y="112" text-anchor="middle" fill="currentColor" font-size="13">· 3,6°</text>
</svg><figcaption>Bitta guruh uchun zanjir: son → ulush → foiz → gradus (futbolkalar misolida sariq rang).</figcaption></figure>
<p>Qisqa yo'l ham bor: avval <b>bitta birlikka</b> to'g'ri keladigan burchakni toping. Masalan, 40 o'quvchi bo'lsa, bir o'quvchiga $360^\circ : 40 = 9^\circ$ to'g'ri keladi. Keyin har bir guruh sonini shu burchakka ko'paytirish kifoya.</p>
<div class="box ex"><b>3-misol.</b> Konsert zalida 60 nafar katta yoshli, 40 nafar o'g'il bola va 60 nafar qiz bor. Ma'lumotni ulush, foiz va gradusda yozing.
<ol class="steps">
<li>Jami: $60 + 40 + 60 = 160$ kishi.</li>
<li>Ulushlar: $\frac{60}{160} = \frac{3}{8}$, $\frac{40}{160} = \frac{1}{4}$, $\frac{60}{160} = \frac{3}{8}$; yig'indi $\frac{3}{8} + \frac{1}{4} + \frac{3}{8} = 1$.</li>
<li>Foizlar: $\frac{3}{8} \cdot 100\% = 37{,}5\%$, $\frac{1}{4} \cdot 100\% = 25\%$, $37{,}5\%$; yig'indi $100\%$.</li>
<li>Burchaklar: $\frac{3}{8} \cdot 360^\circ = 135^\circ$, $\frac{1}{4} \cdot 360^\circ = 90^\circ$, $135^\circ$; yig'indi $360^\circ$.</li>
</ol>
<p><b>Javob:</b> kattalar $\frac{3}{8} = 37{,}5\% \to 135^\circ$; o'g'il bolalar $\frac{1}{4} = 25\% \to 90^\circ$; qizlar $\frac{3}{8} = 37{,}5\% \to 135^\circ$.</p></div>
<table class="tbl">
<tr><th></th><th>Katta yoshlilar</th><th>O'g'il bolalar</th><th>Qizlar</th><th>Jami</th></tr>
<tr><td>Soni</td><td>60</td><td>40</td><td>60</td><td>160</td></tr>
<tr><td>Ulush</td><td>$\frac{3}{8}$</td><td>$\frac{1}{4}$</td><td>$\frac{3}{8}$</td><td>1</td></tr>
<tr><td>Foiz</td><td>$37{,}5\%$</td><td>$25\%$</td><td>$37{,}5\%$</td><td>$100\%$</td></tr>
<tr><td>Burchak</td><td>$135^\circ$</td><td>$90^\circ$</td><td>$135^\circ$</td><td>$360^\circ$</td></tr>
</table>
<p>Bunday "to'rt qatorli" jadval — diagramma tuzishdan oldingi eng yaxshi qoralama. Unda oxirgi ustun (Jami) o'zingizni tekshirish uchun xizmat qiladi: ulushlar 1 ga, foizlar 100% ga, burchaklar 360° ga teng chiqishi kerak.</p>
<figure class="fig"><svg viewBox="0 0 300 280" role="img" aria-label="Konsert zali: katta yoshlilar 37,5%, o'g'il bolalar 25%, qizlar 37,5%">
<path d="M150 140 L150 15 A125 125 0 0 1 238.39 228.39 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M150 140 L238.39 228.39 A125 125 0 0 1 61.61 228.39 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M150 140 L61.61 228.39 A125 125 0 0 1 150 15 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<text x="219.29" y="108.05" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Kattalar</text>
<text x="219.29" y="125.05" text-anchor="middle" fill="currentColor" font-size="15">37,5%</text>
<text x="150" y="211.75" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">O'g'il b.</text>
<text x="150" y="228.75" text-anchor="middle" fill="currentColor" font-size="15">25%</text>
<text x="80.71" y="108.05" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Qizlar</text>
<text x="80.71" y="125.05" text-anchor="middle" fill="currentColor" font-size="15">37,5%</text>
</svg><figcaption>Xuddi shu ma'lumot foizlarda: diagrammaga son, kasr yoki foiz yozish mumkin.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Guruh sonini to'g'ridan-to'g'ri gradus deb olish: "60 kishi — demak $60^\circ$". Unda burchaklar yig'indisi $60 + 40 + 60 = 160^\circ$ bo'lib, doira to'lmay qoladi. Avval ulushni topish shart: $\frac{60}{160} \cdot 360^\circ = 135^\circ$. Jami aynan 360 bo'lgandagina son va gradus ustma-ust tushadi.</div>

<h3>Foizlardan gradusga: har bir foiz — 3,6°</h3>
<p>Agar ma'lumot foizlarda berilgan bo'lsa, ish yanada oson: har bir foizni $3{,}6^\circ$ ga ko'paytiramiz. Chunki $100\%$ ga $360^\circ$ mos keladi, demak $1\%$ ga $3{,}6^\circ$, $10\%$ ga $36^\circ$, $5\%$ ga $18^\circ$.</p>
<div class="box ex"><b>4-misol.</b> Kamola pulining $40\%$ ini oziq-ovqat va ichimliklarga, $20\%$ ini transportga sarfladi, qolganini ishlatmadi. Diagramma uchun burchaklarni toping.
<ol class="steps">
<li>Ishlatilmagan pul: $100\% - 40\% - 20\% = 40\%$.</li>
<li>Oziq-ovqat: $40 \cdot 3{,}6^\circ = 144^\circ$.</li>
<li>Transport: $20 \cdot 3{,}6^\circ = 72^\circ$.</li>
<li>Qolgan pul: $40 \cdot 3{,}6^\circ = 144^\circ$. Tekshiruv: $144 + 72 + 144 = 360$.</li>
</ol>
<p><b>Javob:</b> $144^\circ$, $72^\circ$, $144^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> Oila oylik daromadining $35\%$ i oziq-ovqatga, $25\%$ i kommunal to'lovlarga, $15\%$ i kiyimga, qolgani jamg'armaga ketadi. Jamg'arma sektori necha gradus?
<ol class="steps">
<li>Jamg'arma: $100\% - 35\% - 25\% - 15\% = 25\%$.</li>
<li>Burchak: $25 \cdot 3{,}6^\circ = 90^\circ$ — doiraning choragi.</li>
</ol>
<p><b>Javob:</b> $90^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Qolgan qism"ni unutish. Masalan, Kamola misolida faqat ikkita sektor (oziq-ovqat va transport) chizilsa, doiraning $40\%$ i bo'sh qoladi. Diagramma <b>butun doirani</b> to'ldirishi kerak, shuning uchun "qolgani", "boshqalar", "ishlatilmagan" kabi guruh ham alohida sektor bo'ladi.</div>

<h3>Transportir bilan chizish — qadam-baqadam</h3>
<p>Burchaklar hisoblangach, diagrammani daftarga chizamiz. Kerakli asboblar: sirkul (yoki dumaloq narsa), chizg'ich, transportir va rangli qalamlar.</p>
<ol>
<li>Sirkul bilan doira chizing va markazini (O) belgilang. Radius 4–5 sm bo'lsa qulay.</li>
<li>Markazdan tepaga qarab radius OA o'tkazing — bu "boshlang'ich chiziq".</li>
<li>Transportirning markazini O nuqtaga, nol chizig'ini OA radiusiga qo'ying. Birinchi sektor burchagini (masalan, $135^\circ$) belgilang va shu nuqta orqali ikkinchi radiusni chizing.</li>
<li>Endi transportirni <b>yangi radiusga</b> qo'yib, keyingi burchakni o'lchang. Shu tarzda soat mili yo'nalishida davom eting.</li>
<li>Oxirgi sektor o'lchanmaydi — u o'zi qoladi. Lekin uni ham o'lchab tekshiring: hisoblangan burchakka teng chiqishi kerak.</li>
<li>Sektorlarni turli ranglarga bo'yang, har biriga nom va qiymat (son, kasr yoki foiz) yozing, diagrammaga sarlavha qo'ying.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 520 330" role="img" aria-label="Transportir yordamida 135 gradusli sektorni chizish">
<circle cx="170" cy="160" r="120" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M170 160 L170 40 A120 120 0 0 1 254.85 244.85 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M170 18 A142 142 0 0 1 170 302" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="170" y1="36" x2="170" y2="22" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="191.53" y1="37.88" x2="192.75" y2="30.99" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="212.41" y1="43.48" x2="214.8" y2="36.9" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="232" y1="52.61" x2="239" y2="40.49" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="249.71" y1="65.01" x2="254.21" y2="59.65" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="264.99" y1="80.29" x2="270.35" y2="75.79" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="277.39" y1="98" x2="289.51" y2="91" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="286.52" y1="117.59" x2="293.1" y2="115.2" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="292.12" y1="138.47" x2="299.01" y2="137.25" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="294" y1="160" x2="308" y2="160" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="292.12" y1="181.53" x2="299.01" y2="182.75" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="286.52" y1="202.41" x2="293.1" y2="204.8" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="277.39" y1="222" x2="289.51" y2="229" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="264.99" y1="239.71" x2="270.35" y2="244.21" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="249.71" y1="254.99" x2="254.21" y2="260.35" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="232" y1="267.39" x2="239" y2="279.51" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="212.41" y1="276.52" x2="214.8" y2="283.1" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="191.53" y1="282.12" x2="192.75" y2="289.01" stroke="var(--blue2)" stroke-width="1.5"/>
<line x1="170" y1="284" x2="170" y2="298" stroke="var(--blue2)" stroke-width="1.5"/>
<path d="M170 120 A40 40 0 0 1 198.28 188.28" fill="none" stroke="var(--red)" stroke-width="3"/>
<text x="230.98" y="139.74" text-anchor="middle" fill="var(--red)" font-size="17" font-weight="700">135°</text>
<line x1="170" y1="160" x2="50" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/>
<circle cx="170" cy="160" r="4" fill="currentColor"/>
<text x="350" y="60" fill="currentColor" font-size="16" font-weight="700">Chizish tartibi:</text>
<text x="350" y="92" fill="currentColor" font-size="15">1) doira va markaz O</text>
<text x="350" y="120" fill="currentColor" font-size="15">2) tepaga radius OA</text>
<text x="350" y="148" fill="currentColor" font-size="15">3) transportir markazi O da,</text>
<text x="350" y="170" fill="currentColor" font-size="15">   noli OA ustida</text>
<text x="350" y="198" fill="currentColor" font-size="15">4) 135° belgilab, radius</text>
<text x="350" y="226" fill="currentColor" font-size="15">5) keyingi sektor shu</text>
<text x="350" y="248" fill="currentColor" font-size="15">   radiusdan boshlanadi</text>
<text x="178" y="14" fill="currentColor" font-size="15" font-weight="700">A</text>
<text x="148" y="166" fill="currentColor" font-size="15" font-weight="700">O</text>
</svg><figcaption>Transportirning noli OA radiusida: $135^\circ$ belgilanib, birinchi sektor hosil qilindi.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Transportirda ikki qator son bor (ichki va tashqi). Doim <b>nol</b>dan boshlanadigan qatorni o'qing. $180^\circ$ dan katta burchakni chizish uchun uni ikki bo'lakka bo'ling: masalan, $216^\circ = 180^\circ + 36^\circ$ yoki to'ldiruvchisini oling: $360^\circ - 216^\circ = 144^\circ$.</div>
<p>Kompyuterda (elektron jadvallar dasturida) diagramma bir zumda tuziladi: jadvalga nom va sonlarni kiritib, "doiraviy diagramma" turini tanlash kifoya. Dastur burchaklarni xuddi biz o'rgangan formula bilan hisoblaydi. Lekin qo'lda tuzishni bilgan odam dastur chizgan diagramma to'g'riligini ham tekshira oladi.</p>

<h3>Diagramma to'g'rimi? Tekshirish usullari</h3>
<p>Tayyor diagrammaga qarab, u ma'lumotni to'g'ri ifodalaganini qanday bilamiz? Quyidagi savollarni bering.</p>
<ul>
<li>Barcha sektorlar burchaklarining yig'indisi $360^\circ$ mi (foizlar $100\%$, ulushlar $1$)?</li>
<li>Eng katta son eng katta sektorga, teng sonlar teng sektorlarga mos keladimi?</li>
<li>Son jamining yarmidan ko'p bo'lsa, sektor yarim doiradan katta bo'lishi kerak; chorakdan kam bo'lsa — to'g'ri burchakdan kichik.</li>
<li>Har bir sektor nomlanganmi, diagrammaning sarlavhasi bormi?</li>
</ul>
<div class="box ex"><b>6-misol.</b> Sinfdagi 40 o'quvchining sevimli mevasi: olma — 10, banan — 8, apelsin — 14, nok — 8. To'g'ri diagrammada qanday burchaklar bo'lishi kerak?
<ol class="steps">
<li>Bir o'quvchiga: $360^\circ : 40 = 9^\circ$.</li>
<li>Olma: $10 \cdot 9^\circ = 90^\circ$ (aniq chorak); banan: $8 \cdot 9^\circ = 72^\circ$; apelsin: $14 \cdot 9^\circ = 126^\circ$; nok: $72^\circ$.</li>
<li>Tekshiruv: $90 + 72 + 126 + 72 = 360$. Banan va nok sektorlari teng, apelsin — eng katta.</li>
</ol>
<p><b>Javob:</b> $90^\circ$, $72^\circ$, $126^\circ$, $72^\circ$. Qaysi diagrammada olma to'g'ri burchak, banan va nok teng, apelsin esa eng katta bo'lsa — o'sha to'g'ri.</p></div>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Sevimli mevalar: olma 90, banan 72, apelsin 126, nok 72 gradus">
<path d="M160 150 L160 20 A130 130 0 0 1 290 150 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L290 150 A130 130 0 0 1 200.17 273.64 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L200.17 273.64 A130 130 0 0 1 36.36 109.83 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L36.36 109.83 A130 130 0 0 1 160 20 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
<text x="215.15" y="91.6" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Olma 10</text>
<text x="215.15" y="108.6" text-anchor="middle" fill="currentColor" font-size="15">90°</text>
<text x="223.1" y="192.6" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Banan 8</text>
<text x="223.1" y="209.6" text-anchor="middle" fill="currentColor" font-size="15">72°</text>
<text x="104.85" y="201.9" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Apelsin 14</text>
<text x="104.85" y="218.9" text-anchor="middle" fill="currentColor" font-size="15">126°</text>
<text x="114.15" y="83.65" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Nok 8</text>
<text x="114.15" y="100.65" text-anchor="middle" fill="currentColor" font-size="15">72°</text>
<text x="320" y="80" fill="currentColor" font-size="16" font-weight="700">40 o'quvchi: 1 kishi = 9°</text>
<text x="320" y="115" fill="currentColor" font-size="16">Olma: 10 · 9° = 90°</text>
<text x="320" y="145" fill="currentColor" font-size="16">Banan: 8 · 9° = 72°</text>
<text x="320" y="175" fill="currentColor" font-size="16">Apelsin: 14 · 9° = 126°</text>
<text x="320" y="205" fill="currentColor" font-size="16">Nok: 8 · 9° = 72°</text>
<text x="320" y="240" fill="currentColor" font-size="16" font-weight="700">Jami: 360°</text>
</svg><figcaption>Har bir o'quvchiga $9^\circ$: sektorlar sonlarga mutanosib.</figcaption></figure>

<h3>Burchaklar butun chiqmasa: yaxlitlash</h3>
<p>Jami 360 ning bo'luvchisi bo'lmasa, burchaklar kasr chiqadi. Transportir bilan esa odatda butun gradusgacha o'lchaymiz. Shuning uchun burchaklarni <b>butun gradusgacha yaxlitlaymiz</b> va yig'indini albatta tekshiramiz.</p>
<div class="box ex"><b>7-misol.</b> 70 kishi so'rovnomada qatnashdi: 30 kishi "avtobus", 25 kishi "metro", 15 kishi "piyoda" deb javob berdi. Burchaklarni butun gradusgacha yaxlitlab toping.
<ol class="steps">
<li>Avtobus: $\frac{30}{70} \cdot 360^\circ = \frac{1080^\circ}{7} \approx 154{,}29^\circ \approx 154^\circ$.</li>
<li>Metro: $\frac{25}{70} \cdot 360^\circ = \frac{900^\circ}{7} \approx 128{,}57^\circ \approx 129^\circ$.</li>
<li>Piyoda: $\frac{15}{70} \cdot 360^\circ = \frac{540^\circ}{7} \approx 77{,}14^\circ \approx 77^\circ$.</li>
<li>Tekshiruv: $154 + 129 + 77 = 360$.</li>
</ol>
<p><b>Javob:</b> $154^\circ$, $129^\circ$, $77^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Yaxlitlashdan keyin yig'indi ba'zan $359^\circ$ yoki $361^\circ$ chiqib qolishi mumkin. Bunda farqni <b>eng katta</b> sektorga qo'shing yoki undan ayiring — katta sektorda $1^\circ$ farq ko'zga deyarli tashlanmaydi. Foizlarni yaxlitlaganda ham xuddi shunday: yig'indi $100\%$ bo'lsin.</div>

<h3>Hayotda: sutka va oilaviy byudjet</h3>
<p>Doiraviy diagramma ayniqsa "bir butun"ning o'zi tabiiy bo'lgan hollarda qulay: sutka (24 soat), oylik pul, sinf, maydon yuzasi. Masalan, sutkada 24 soat bor, demak bir soatga $360^\circ : 24 = 15^\circ$ to'g'ri keladi.</p>
<div class="box ex"><b>8-misol.</b> Aziz sutkada 9 soat uxlaydi, 6 soat maktabda bo'ladi, 2 soat uy vazifasi bajaradi, 3 soat o'ynaydi, qolgan vaqtini boshqa ishlarga sarflaydi. Diagramma burchaklarini toping.
<ol class="steps">
<li>Boshqa ishlar: $24 - 9 - 6 - 2 - 3 = 4$ soat.</li>
<li>Bir soat — $15^\circ$: uyqu $135^\circ$, maktab $90^\circ$, vazifa $30^\circ$, o'yin $45^\circ$, boshqa $60^\circ$.</li>
<li>Tekshiruv: $135 + 90 + 30 + 45 + 60 = 360$.</li>
</ol>
<p><b>Javob:</b> $135^\circ$, $90^\circ$, $30^\circ$, $45^\circ$, $60^\circ$.</p></div>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Sutka: uyqu 9 soat, maktab 6, uy vazifa 2, o'yin 3, boshqa 4 soat">
<path d="M160 150 L160 20 A130 130 0 0 1 251.92 241.92 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L251.92 241.92 A130 130 0 0 1 68.08 241.92 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L68.08 241.92 A130 130 0 0 1 34.43 183.65 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L34.43 183.65 A130 130 0 0 1 47.42 85 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
<path d="M160 150 L47.42 85 A130 130 0 0 1 160 20 Z" fill="var(--red)" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/>
<text x="239.27" y="114.07" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Uyqu</text>
<text x="239.27" y="130.07" text-anchor="middle" fill="currentColor" font-size="14">9 soat</text>
<text x="160" y="232.7" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Maktab</text>
<text x="160" y="248.7" text-anchor="middle" fill="currentColor" font-size="14">6 soat</text>
<text x="69.93" y="198.9" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Vazifa</text>
<text x="69.93" y="214.9" text-anchor="middle" fill="currentColor" font-size="14">2 s</text>
<text x="63.33" y="134.17" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">O'yin</text>
<text x="63.33" y="150.17" text-anchor="middle" fill="currentColor" font-size="14">3 s</text>
<text x="117.1" y="72.6" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Boshqa</text>
<text x="117.1" y="88.6" text-anchor="middle" fill="currentColor" font-size="14">4 soat</text>
<text x="320" y="70" fill="currentColor" font-size="16" font-weight="700">1 soat = 360° : 24 = 15°</text>
<text x="320" y="105" fill="currentColor" font-size="16">Uyqu: 9 · 15° = 135°</text>
<text x="320" y="132" fill="currentColor" font-size="16">Maktab: 6 · 15° = 90°</text>
<text x="320" y="159" fill="currentColor" font-size="16">Vazifa: 2 · 15° = 30°</text>
<text x="320" y="186" fill="currentColor" font-size="16">O'yin: 3 · 15° = 45°</text>
<text x="320" y="213" fill="currentColor" font-size="16">Boshqa: 4 · 15° = 60°</text>
<text x="320" y="248" fill="currentColor" font-size="16" font-weight="700">Jami: 24 soat = 360°</text>
</svg><figcaption>Sutka diagrammasi: uyqu sektori deyarli doiraning $\frac{3}{8}$ qismi.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> Oila oyiga 4 000 000 so'm daromad oladi: 1 600 000 so'm oziq-ovqatga, 800 000 so'm kommunal to'lovga, 600 000 so'm transportga, qolgani jamg'armaga. Har bir sektorning foizi va burchagini toping.
<ol class="steps">
<li>Jamg'arma: $4\,000\,000 - 1\,600\,000 - 800\,000 - 600\,000 = 1\,000\,000$ so'm.</li>
<li>Foizlar: $\frac{1\,600\,000}{4\,000\,000} = 40\%$, $\frac{800\,000}{4\,000\,000} = 20\%$, $\frac{600\,000}{4\,000\,000} = 15\%$, $\frac{1\,000\,000}{4\,000\,000} = 25\%$.</li>
<li>Burchaklar: $40 \cdot 3{,}6 = 144^\circ$, $20 \cdot 3{,}6 = 72^\circ$, $15 \cdot 3{,}6 = 54^\circ$, $25 \cdot 3{,}6 = 90^\circ$; yig'indi $360^\circ$.</li>
</ol>
<p><b>Javob:</b> $40\% \to 144^\circ$, $20\% \to 72^\circ$, $15\% \to 54^\circ$, $25\% \to 90^\circ$.</p></div>
<p>Teskari masala ham uchraydi: sektor burchagi va jami ma'lum bo'lsa, guruh sonini topamiz. Masalan, 400 o'quvchili maktab diagrammasida "velosiped" sektori $54^\circ$ bo'lsa, ulush $\frac{54}{360} = \frac{3}{20}$, demak velosipedda $\frac{3}{20} \cdot 400 = 60$ o'quvchi keladi. Diagrammalarni o'qish va talqin qilishni keyingi darsda batafsil o'rganamiz.</p>

<h3>Doiraviy yoki ustunli diagramma?</h3>
<p>Bitta ma'lumotni har xil diagrammada ko'rsatish mumkin, lekin har birining o'z "kuchli tomoni" bor.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Bir xil ma'lumot: ustunli va doiraviy diagramma">
<line x1="40" y1="250" x2="250" y2="250" stroke="currentColor" stroke-width="2"/><line x1="40" y1="250" x2="40" y2="50" stroke="currentColor" stroke-width="2"/>
<text x="32" y="255" text-anchor="end" fill="currentColor" font-size="13">0</text><line x1="40" y1="250" x2="250" y2="250" stroke="var(--line)" stroke-width="1"/>
<text x="32" y="195" text-anchor="end" fill="currentColor" font-size="13">20</text><line x1="40" y1="190" x2="250" y2="190" stroke="var(--line)" stroke-width="1"/>
<text x="32" y="135" text-anchor="end" fill="currentColor" font-size="13">40</text><line x1="40" y1="130" x2="250" y2="130" stroke="var(--line)" stroke-width="1"/>
<text x="32" y="75" text-anchor="end" fill="currentColor" font-size="13">60</text><line x1="40" y1="70" x2="250" y2="70" stroke="var(--line)" stroke-width="1"/>
<rect x="60" y="70" width="45" height="180" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="82.5" y="65" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">60</text><text x="82.5" y="272" text-anchor="middle" fill="currentColor" font-size="13">Kattalar</text>
<rect x="125" y="130" width="45" height="120" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="147.5" y="125" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">40</text><text x="147.5" y="272" text-anchor="middle" fill="currentColor" font-size="13">O'g'il</text>
<rect x="190" y="70" width="45" height="180" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="212.5" y="65" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">60</text><text x="212.5" y="272" text-anchor="middle" fill="currentColor" font-size="13">Qizlar</text>
<text x="145" y="295" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Ustunli: "qancha?"</text>
<path d="M400 150 L400 40 A110 110 0 0 1 477.78 227.78 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M400 150 L477.78 227.78 A110 110 0 0 1 322.22 227.78 Z" fill="var(--red)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
<path d="M400 150 L322.22 227.78 A110 110 0 0 1 400 40 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/>
<text x="460.98" y="129.74" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">37,5%</text>
<text x="400" y="221" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">25%</text>
<text x="339.02" y="129.74" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">37,5%</text>
<text x="400" y="295" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">Doiraviy: "qancha qismi?"</text>
</svg><figcaption>Konsert zali ma'lumoti: ustunli diagramma sonlarni, doiraviy diagramma ulushlarni yaxshi ko'rsatadi.</figcaption></figure>
<table class="tbl">
<tr><th>Doiraviy diagramma qulay</th><th>Ustunli (chiziqli) diagramma qulay</th></tr>
<tr><td>qismning butundagi ulushi muhim bo'lsa</td><td>aniq sonlarni solishtirish kerak bo'lsa</td></tr>
<tr><td>guruhlar kam (2–6 ta) bo'lsa</td><td>guruhlar ko'p bo'lsa</td></tr>
<tr><td>guruhlar birgalikda bir butunni hosil qilsa</td><td>vaqt bo'yicha o'zgarish (kunlar, oylar) ko'rsatilsa</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bir butunni hosil qilmaydigan ma'lumotni bitta doirada ko'rsatish. Masalan, so'rovnomada odamlarning $90\%$ i bir fikrga, $77\%$ i ikkinchi fikrga, $63\%$ i uchinchi fikrga qo'shilgan bo'lsa, foizlar yig'indisi $100\%$ dan ancha ko'p — bir kishi bir nechta javob bergan. Bunday ma'lumot har bir savol uchun alohida doira ("ha" va "yo'q") yoki ustunli diagramma bilan ko'rsatiladi.</div>
<div class="box fact"><b>Tarixdan.</b> Doiraviy diagrammani birinchi bo'lib shotland muhandisi va iqtisodchisi <b>Uilyam Pleyfer</b> 1801-yilda nashr etilgan "Statistik qisqacha ma'lumotnoma" (<i>Statistical Breviary</i>) kitobida qo'llagan. U ustunli va chiziqli diagrammalarni ham ommalashtirgan. 1850-yillarda ingliz hamshirasi <b>Florens Naytingeyl</b> doiraviy diagrammaning o'ziga xos turidan foydalanib, harbiy kasalxonalarda askarlarning ko'pchiligi jarohatdan emas, balki yuqumli kasalliklardan halok bo'layotganini ko'rsatgan. Uning diagrammalari tufayli kasalxonalarda tozalik qoidalari kuchaytirilib, ko'plab hayotlar saqlab qolingan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Nima uchun to'liq aylanish aynan $360^\circ$? Bir taxminga ko'ra, qadimgi Bobil astronomlari yilni taxminan 360 kun deb hisoblashgan va oltmishlik sanoq tizimidan foydalanishgan. 360 ning bo'luvchilari ko'pligi uchun bu son diagrammalar uchun ham juda qulay bo'lib chiqdi.</div>

<h3>Xulosa</h3>
<ul>
<li>Doiraviy diagramma bir butunning qismlarini ko'rsatadi: doira — butun, sektorlar — qismlar.</li>
<li>Butun doira: $1 = 100\% = 360^\circ$; $1\% = 3{,}6^\circ$.</li>
<li>Sektor burchagi $= \frac{\text{guruh soni}}{\text{jami}} \cdot 360^\circ =$ ulush $\cdot\ 360^\circ =$ foiz $\cdot\ 3{,}6^\circ$.</li>
<li>Reja: jami → ulush → (foiz) → burchak → tekshiruv ($360^\circ$) → transportir bilan chizish → nomlash.</li>
<li>"Qolgan qism" ham alohida sektor; burchaklarni butun gradusgacha yaxlitlab, yig'indini $360^\circ$ ga keltiring.</li>
<li>Ulushlarni ko'rsatishda doiraviy, aniq sonlar va o'zgarishlarni solishtirishda ustunli diagramma qulay.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Doiraning $\frac{1}{6}$ qismiga mos sektor necha gradus? $\frac{5}{6}$ qismiga-chi?`,
      steps: String.raw`<ol class="steps"><li>$\frac{1}{6} \cdot 360^\circ = 60^\circ$.</li><li>$\frac{5}{6} \cdot 360^\circ = 5 \cdot 60^\circ = 300^\circ$.</li></ol>`,
      a: String.raw`$60^\circ$ va $300^\circ$`
    },
    {
      q: String.raw`Diagrammada $30\%$ ga va $65\%$ ga mos sektorlar necha gradus?`,
      steps: String.raw`<ol class="steps"><li>$1\% = 3{,}6^\circ$.</li><li>$30 \cdot 3{,}6^\circ = 108^\circ$.</li><li>$65 \cdot 3{,}6^\circ = 234^\circ$.</li></ol>`,
      a: String.raw`$108^\circ$ va $234^\circ$`
    },
    {
      q: String.raw`Sektor burchagi $54^\circ$. U butunning necha foizini va qanday ulushini ko'rsatadi?`,
      steps: String.raw`<ol class="steps"><li>Foiz: $54 : 3{,}6 = 15\%$.</li><li>Ulush: $\frac{54}{360} = \frac{3}{20}$.</li></ol>`,
      a: String.raw`$15\%$, ya'ni $\frac{3}{20}$`
    },
    {
      q: String.raw`20 o'quvchidan 8 tasi futbolni, 5 tasi basketbolni, 7 tasi voleybolni tanladi. Diagramma uchun burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Jami 20; bir o'quvchiga $360^\circ : 20 = 18^\circ$.</li><li>Futbol: $8 \cdot 18^\circ = 144^\circ$; basketbol: $5 \cdot 18^\circ = 90^\circ$; voleybol: $7 \cdot 18^\circ = 126^\circ$.</li><li>Tekshiruv: $144 + 90 + 126 = 360$.</li></ol>`,
      a: String.raw`$144^\circ$, $90^\circ$, $126^\circ$`
    },
    {
      q: String.raw`Do'kondagi ko'ylaklarning $35\%$ i S o'lchamli, $25\%$ i M o'lchamli, qolgani L o'lchamli. L sektorining burchagini toping.`,
      steps: String.raw`<ol class="steps"><li>L: $100\% - 35\% - 25\% = 40\%$.</li><li>$40 \cdot 3{,}6^\circ = 144^\circ$.</li></ol>`,
      a: String.raw`$144^\circ$`
    },
    {
      q: String.raw`Bog'dagi daraxtlarning $\frac{1}{3}$ qismi olma, $\frac{1}{4}$ qismi o'rik, qolgani gilos. Gilos sektori necha gradus?`,
      steps: String.raw`<ol class="steps"><li>Gilos ulushi: $1 - \frac{1}{3} - \frac{1}{4} = \frac{12 - 4 - 3}{12} = \frac{5}{12}$.</li><li>$\frac{5}{12} \cdot 360^\circ = 150^\circ$.</li></ol>`,
      a: String.raw`$150^\circ$`
    },
    {
      q: String.raw`Oila 200 000 so'm pulning 80 000 so'mini oziq-ovqatga, 50 000 so'mini transportga sarfladi, qolganini jamg'ardi. Har bir sektorning foizi va burchagini toping.`,
      steps: String.raw`<ol class="steps"><li>Jamg'arma: $200\,000 - 80\,000 - 50\,000 = 70\,000$ so'm.</li><li>Foizlar: $\frac{80}{200} = 40\%$, $\frac{50}{200} = 25\%$, $\frac{70}{200} = 35\%$.</li><li>Burchaklar: $144^\circ$, $90^\circ$, $126^\circ$; yig'indi $360^\circ$.</li></ol>`,
      a: String.raw`$40\% \to 144^\circ$, $25\% \to 90^\circ$, $35\% \to 126^\circ$`
    },
    {
      q: String.raw`Sutkada Nodira 8 soat uxlaydi, 7 soat maktab va to'garakda bo'ladi, 3 soat uy vazifasi bajaradi, qolgan vaqtda dam oladi. Har bir sektorning burchagini toping.`,
      steps: String.raw`<ol class="steps"><li>Dam olish: $24 - 8 - 7 - 3 = 6$ soat.</li><li>Bir soat $= 360^\circ : 24 = 15^\circ$.</li><li>Uyqu $120^\circ$, maktab $105^\circ$, vazifa $45^\circ$, dam olish $90^\circ$; yig'indi $360^\circ$.</li></ol>`,
      a: String.raw`$120^\circ$, $105^\circ$, $45^\circ$, $90^\circ$`
    },
    {
      q: String.raw`Diagrammada uchta sektor bor: $110^\circ$, $150^\circ$ va $90^\circ$. Bu diagramma to'g'ri tuzilganmi?`,
      steps: String.raw`<ol class="steps"><li>Yig'indi: $110 + 150 + 90 = 350^\circ$.</li><li>$350^\circ \ne 360^\circ$ — $10^\circ$ yetishmaydi.</li></ol>`,
      a: String.raw`Yo'q, burchaklar yig'indisi $350^\circ$`
    },
    {
      q: String.raw`70 kishidan 30 tasi avtobusda, 25 tasi metroda, 15 tasi piyoda yuradi. Burchaklarni butun gradusgacha yaxlitlab toping.`,
      steps: String.raw`<ol class="steps"><li>$\frac{30}{70} \cdot 360^\circ \approx 154{,}29^\circ \approx 154^\circ$.</li><li>$\frac{25}{70} \cdot 360^\circ \approx 128{,}57^\circ \approx 129^\circ$.</li><li>$\frac{15}{70} \cdot 360^\circ \approx 77{,}14^\circ \approx 77^\circ$.</li><li>Yig'indi: $154 + 129 + 77 = 360$.</li></ol>`,
      a: String.raw`$154^\circ$, $129^\circ$, $77^\circ$`
    },
    {
      q: String.raw`Uchta sektor burchaklari $2 : 3 : 4$ nisbatda. Har bir sektorni toping.`,
      steps: String.raw`<ol class="steps"><li>Bo'laklar soni: $2 + 3 + 4 = 9$.</li><li>Bir bo'lak: $360^\circ : 9 = 40^\circ$.</li><li>$2 \cdot 40^\circ = 80^\circ$, $3 \cdot 40^\circ = 120^\circ$, $4 \cdot 40^\circ = 160^\circ$.</li></ol>`,
      a: String.raw`$80^\circ$, $120^\circ$, $160^\circ$`
    }
  ],
  homework: [
    { q: String.raw`Doiraning yarmiga ($\frac{1}{2}$) mos sektor necha gradus?`, a: ["180", "180°"] },
    { q: String.raw`Doiraning $\frac{1}{4}$ qismiga mos sektor necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Doiraning $\frac{1}{8}$ qismiga mos sektor necha gradus?`, a: ["45", "45°"] },
    { q: String.raw`Doiraning $\frac{1}{3}$ qismiga mos sektor necha gradus?`, a: ["120", "120°"] },
    { q: String.raw`Doiraning $\frac{3}{4}$ qismiga mos sektor necha gradus?`, a: ["270", "270°"] },
    { q: String.raw`Doiraning $\frac{5}{12}$ qismiga mos sektor necha gradus?`, a: ["150", "150°"], hint: String.raw`Avval $\frac{1}{12}$ qismini toping.` },
    { q: String.raw`$10\%$ ga mos sektor necha gradus?`, a: ["36", "36°"] },
    { q: String.raw`$25\%$ ga mos sektor necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`$45\%$ ga mos sektor necha gradus?`, a: ["162", "162°"], hint: String.raw`$1\% = 3{,}6^\circ$.` },
    { q: String.raw`$12{,}5\%$ ga mos sektor necha gradus?`, a: ["45", "45°"] },
    { q: String.raw`$5\%$ ga mos sektor necha gradus?`, a: ["18", "18°"] },
    { q: String.raw`$1\%$ ga necha gradus to'g'ri keladi? (o'nli kasr bilan yozing)`, a: ["3,6", "3.6", "3,6°"] },
    { q: String.raw`$72^\circ$ li sektor butunning necha foizi? (faqat sonni yozing)`, a: ["20", "20%"] },
    { q: String.raw`$54^\circ$ li sektor butunning necha foizi? (faqat sonni yozing)`, a: ["15", "15%"] },
    { q: String.raw`$90^\circ$ li sektor butunning qanday ulushi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/4", "0,25"] },
    { q: String.raw`$240^\circ$ li sektor butunning qanday ulushi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2/3"] },
    { q: String.raw`Diagrammada ikki sektor $30\%$ va $45\%$ ni ko'rsatadi. Uchinchi (oxirgi) sektor necha foiz? (faqat sonni yozing)`, a: ["25", "25%"] },
    { q: String.raw`Uchta sektordan ikkitasi $100^\circ$ va $140^\circ$. Uchinchisi necha gradus?`, a: ["120", "120°"] },
    { q: String.raw`Doiraning $\frac{1}{3}$ qismi va $\frac{1}{4}$ qismi bo'yalgan. Qolgan qism qanday ulush? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/12"] },
    { q: String.raw`Jami 120 ta. 30 taga mos sektor necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Sinfda 40 o'quvchi. Shulardan 14 tasi olmani yaxshi ko'radi. "Olma" sektori necha gradus?`, a: ["126", "126°"], hint: String.raw`Bir o'quvchiga $360^\circ : 40$ to'g'ri keladi.` },
    { q: String.raw`60 kishidan 15 tasi "ha" dedi. Bu necha foiz? (faqat sonni yozing)`, a: ["25", "25%"] },
    { q: String.raw`So'rovnomada 36 kishi qatnashdi, 9 tasi kitob o'qishni tanladi. "Kitob" sektori necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Jami 50 ta, guruhda 12 ta. Shu guruh sektori necha gradus? (o'nli kasr bilan yozing)`, a: ["86,4", "86.4", "86,4°"] },
    { q: String.raw`Sektorlar $120^\circ$, $150^\circ$ va $100^\circ$. Bulardan bitta doiraviy diagramma tuzish mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`Burchaklarni qo'shib ko'ring.` },
    { q: String.raw`Diagrammada sektorlar $35\%$, $40\%$ va $30\%$ deb yozilgan. Bunday diagramma to'g'ri bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Sinfda 30 o'quvchi, ulardan 12 tasi o'g'il bola. "Qizlar" sektori necha gradus?`, a: ["216", "216°"] },
    { q: String.raw`Javonda 80 ta kitob bor: 20 ta ertak, 36 ta sarguzasht, 24 ta ilmiy kitob. "Sarguzasht" sektori necha gradus?`, a: ["162", "162°"] },
    { q: String.raw`Bola sutkada 8 soat uxlaydi. Sutka diagrammasida "uyqu" sektori necha gradus?`, a: ["120", "120°"] },
    { q: String.raw`Oilaning oylik daromadi 3 000 000 so'm, shundan 1 200 000 so'mi oziq-ovqatga ketadi. "Oziq-ovqat" sektori necha gradus?`, a: ["144", "144°"] },
    { q: String.raw`Bog'da 45 ta daraxt bor: 15 ta olma, 18 ta nok, 12 ta o'rik. "Nok" sektori necha gradus?`, a: ["144", "144°"] },
    { q: String.raw`200 o'quvchidan 64 tasi maktabga avtobusda, 56 tasi metroda keladi, qolganlari piyoda. "Avtobus" sektori necha gradus? (o'nli kasr bilan yozing)`, a: ["115,2", "115.2", "115,2°"] },
    { q: String.raw`400 o'quvchili maktab diagrammasida "velosiped" sektori $54^\circ$. Necha o'quvchi velosipedda keladi?`, a: ["60"] },
    { q: String.raw`32 o'quvchili sinf diagrammasida "matematika" sektori $25\%$ ni ko'rsatadi. Nechta o'quvchi matematikani tanlagan?`, a: ["8"] },
    { q: String.raw`Do'konda sotilgan muzqaymoqlarning $\frac{1}{3}$ qismi shokoladli, $\frac{2}{9}$ qismi qulupnayli, qolgani vanilli. "Vanilli" sektori necha gradus?`, a: ["160", "160°"] },
    { q: String.raw`So'rovnomada 70 kishidan 25 tasi "metro" deb javob berdi. "Metro" sektorining burchagini butun gradusgacha yaxlitlab yozing.`, a: ["129", "129°"] },
    { q: String.raw`★ Uchta sektor burchaklari $1 : 3 : 5$ nisbatda. Eng katta sektor necha gradus?`, a: ["200", "200°"], hint: String.raw`Avval bitta bo'lakka necha gradus to'g'ri kelishini toping.` },
    { q: String.raw`★ Diagrammada uchta sektor bor: $x$, $2x$ va $3x$ gradus. Eng katta sektor necha gradus?`, a: ["180", "180°"] },
    { q: String.raw`★ Uchta sektordan biri $100^\circ$. Qolgan ikkitasidan A sektor B sektordan $40^\circ$ katta. A sektor necha gradus?`, a: ["150", "150°"], hint: String.raw`A va B birgalikda $360^\circ - 100^\circ$.` },
    { q: String.raw`★ O'quvchilarning $\frac{1}{4}$ qismi maktabga piyoda keladi, qolganlarining $\frac{3}{5}$ qismi avtobusda, qolganlari velosipedda. "Velosiped" sektori necha gradus?`, a: ["108", "108°"], hint: String.raw`Avval piyodalardan keyin qolgan ulushni, so'ng uning $\frac{2}{5}$ qismini toping.` }
  ],
  test: [
    {
      q: String.raw`Doiraviy diagrammada butun doira necha gradusga teng?`,
      o: [String.raw`$100^\circ$`, String.raw`$180^\circ$`, String.raw`$360^\circ$`, String.raw`$90^\circ$`],
      c: 2,
      e: String.raw`To'liq aylanish — $360^\circ$; u $100\%$ ga va 1 butunga mos keladi. $180^\circ$ — yarim doira.`
    },
    {
      q: String.raw`$50\%$ ga mos sektor necha gradus?`,
      o: [String.raw`$180^\circ$`, String.raw`$50^\circ$`, String.raw`$90^\circ$`, String.raw`$150^\circ$`],
      c: 0,
      e: String.raw`$50 \cdot 3{,}6^\circ = 180^\circ$ — yarim doira. $50^\circ$ — foizni gradus deb olish xatosi.`
    },
    {
      q: String.raw`Doiraning $\frac{1}{5}$ qismiga mos sektor necha gradus?`,
      o: [String.raw`$20^\circ$`, String.raw`$60^\circ$`, String.raw`$75^\circ$`, String.raw`$72^\circ$`],
      c: 3,
      e: String.raw`$\frac{1}{5} \cdot 360^\circ = 72^\circ$. $20^\circ$ — bu foiz ($20\%$), gradus emas.`
    },
    {
      q: String.raw`Sektorlar $20\%$ va $35\%$ ni ko'rsatadi, uchinchi sektor — qolgan qism. Uchinchi sektor necha gradus?`,
      o: [String.raw`$45^\circ$`, String.raw`$162^\circ$`, String.raw`$198^\circ$`, String.raw`$126^\circ$`],
      c: 1,
      e: String.raw`Qolgan: $100\% - 20\% - 35\% = 45\%$; $45 \cdot 3{,}6^\circ = 162^\circ$. $198^\circ$ — $20\% + 35\% = 55\%$ ga mos burchak.`
    },
    {
      q: String.raw`30 o'quvchidan 6 tasi shaxmatni tanladi. "Shaxmat" sektori necha gradus?`,
      o: [String.raw`$6^\circ$`, String.raw`$60^\circ$`, String.raw`$72^\circ$`, String.raw`$20^\circ$`],
      c: 2,
      e: String.raw`$\frac{6}{30} = \frac{1}{5}$; $\frac{1}{5} \cdot 360^\circ = 72^\circ$ (yoki bir o'quvchiga $12^\circ$, $6 \cdot 12^\circ = 72^\circ$).`
    },
    {
      q: String.raw`Sektor burchagi $108^\circ$. U butunning necha foizini ko'rsatadi?`,
      o: [String.raw`$30\%$`, String.raw`$108\%$`, String.raw`$36\%$`, String.raw`$27\%$`],
      c: 0,
      e: String.raw`$108 : 3{,}6 = 30$, ya'ni $30\%$. Tekshiruv: $30 \cdot 3{,}6 = 108$.`
    },
    {
      q: String.raw`Qaysi burchaklar to'plamidan bitta doiraviy diagramma tuzish mumkin?`,
      o: [String.raw`$100^\circ, 120^\circ, 150^\circ$`, String.raw`$80^\circ, 90^\circ, 180^\circ$`, String.raw`$95^\circ, 145^\circ, 120^\circ$`, String.raw`$60^\circ, 60^\circ, 60^\circ, 60^\circ$`],
      c: 2,
      e: String.raw`$95 + 145 + 120 = 360$. Boshqalari: $370^\circ$, $350^\circ$, $240^\circ$.`
    },
    {
      q: String.raw`Sardor sutkada 10 soat maktab va to'garaklarda bo'ladi. Sutka diagrammasida bu sektor necha gradus?`,
      o: [String.raw`$100^\circ$`, String.raw`$120^\circ$`, String.raw`$135^\circ$`, String.raw`$150^\circ$`],
      c: 3,
      e: String.raw`Bir soat $= 360^\circ : 24 = 15^\circ$; $10 \cdot 15^\circ = 150^\circ$. $100^\circ$ — soatlarni gradus deb olish xatosi.`
    },
    {
      q: String.raw`Oila 500 000 so'mning 200 000 so'mini oziq-ovqatga, 125 000 so'mini transportga sarfladi, qolganini jamg'ardi. "Jamg'arma" sektori necha gradus?`,
      o: [String.raw`$175^\circ$`, String.raw`$126^\circ$`, String.raw`$144^\circ$`, String.raw`$90^\circ$`],
      c: 1,
      e: String.raw`Jamg'arma: $500\,000 - 200\,000 - 125\,000 = 175\,000$ so'm; $\frac{175}{500} = 35\%$; $35 \cdot 3{,}6^\circ = 126^\circ$. $144^\circ$ — oziq-ovqat sektori.`
    },
    {
      q: String.raw`Uchta sektor burchaklari $1 : 2 : 5$ nisbatda. Eng kichik sektor necha gradus?`,
      o: [String.raw`$45^\circ$`, String.raw`$36^\circ$`, String.raw`$72^\circ$`, String.raw`$120^\circ$`],
      c: 0,
      e: String.raw`Bo'laklar: $1 + 2 + 5 = 8$; bir bo'lak $360^\circ : 8 = 45^\circ$. Sektorlar: $45^\circ$, $90^\circ$, $225^\circ$.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Doiraviy diagrammalar\" bobi: \"Doiraviy diagrammada ma'lumotlarni taqdim etish\" mavzusi, 51–56-betlar.",
    "W. Playfair. \"The Statistical Breviary\". London, 1801.",
    "E. R. Tufte. \"The Visual Display of Quantitative Information\". Graphics Press, 1983.",
    "Britannica ensiklopediyasi — \"Florence Nightingale\" va \"Pie chart\" maqolalari."
  ]
};
