// 28-dars: Doiraviy diagrammani o'qish va talqin qilish
export default {
  n: 28,
  title: "Doiraviy diagrammani o'qish va talqin qilish",
  book: "M6-2, 57",
  goals: [
    "Bu darsdan keyin siz doiraviy diagrammadagi sonlar, kasrlar, foizlar va burchaklarni o'qiy olasiz va ular orasida erkin o'ta olasiz.",
    "Bu darsdan keyin siz diagrammadagi noma'lum sektorni, sektor bildirgan sonni va bitta qismga ko'ra butunni topa olasiz.",
    "Bu darsdan keyin siz ikki diagrammani to'g'ri taqqoslab, ma'lumotlardan asosli xulosa chiqara olasiz.",
    "Bu darsdan keyin siz harakatga doir barcha turdagi masalalarni (qarama-qarshi harakat, quvib yetish, daryo oqimi) takrorlab, ishonch bilan yecha olasiz.",
    "Bu darsdan keyin siz o'rtacha tezlikni jami masofa va jami vaqt orqali to'g'ri hisoblay olasiz va diagramma bilan harakat birlashgan masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Doiraviy diagramma — butun doira bitta butunni bildiradi</h3>
<p>Oldingi darsda biz ma'lumotlardan doiraviy diagramma <b>tuzishni</b> o'rgandik. Bugun teskari ishni bajaramiz: tayyor diagrammaga qarab undagi ma'lumotlarni <b>o'qiymiz</b> va ularni <b>talqin qilamiz</b>, ya'ni xulosa chiqaramiz. Gazeta, televizor yangiliklari, telefoningizdagi batareya sarfi, oilaviy byudjet, saylov natijalari — bularning hammasida doiraviy diagrammani uchratasiz. Uni to'g'ri o'qiy olish — har bir ziyoli odamga kerak bo'lgan ko'nikma.</p>
<div class="box def"><b>Ta'rif.</b> <b>Doiraviy diagramma</b> — butunning qismlarini doira sektorlari ko'rinishida tasvirlovchi diagramma. Butun doira butun miqdorni (jami sonni) bildiradi, har bir <b>sektor</b> esa uning bir qismini bildiradi. Sektor qancha katta bo'lsa, u bildirgan qism ham shuncha katta.</div>
<p>Doiraning o'zini uch xil "o'lchov" bilan ifodalash mumkin va ularning uchalasi ham bitta butunni bildiradi:</p>
<div class="box rule"><b>Qoida.</b> Butun doira $= 1$ butun $= 100\% = 360^\circ$. Shuning uchun har qanday doiraviy diagrammada barcha ulushlar yig'indisi $1$ ga, barcha foizlar yig'indisi $100\%$ ga, barcha sektor burchaklari yig'indisi $360^\circ$ ga teng.</div>
<p>Quyidagi jadvalni yod olsangiz, ko'p diagrammalarni hisoblamasdan, bir qarashda o'qiy olasiz:</p>
<table class="tbl">
<tr><th>Ulush</th><th>Foiz</th><th>Sektor burchagi</th><th>Qanday ko'rinadi</th></tr>
<tr><td>$\frac{1}{2}$</td><td>$50\%$</td><td>$180^\circ$</td><td>yarim doira</td></tr>
<tr><td>$\frac{1}{3}$</td><td>$\approx 33{,}3\%$</td><td>$120^\circ$</td><td>uchga bo'lingan doiraning bir bo'lagi</td></tr>
<tr><td>$\frac{1}{4}$</td><td>$25\%$</td><td>$90^\circ$</td><td>chorak, to'g'ri burchak</td></tr>
<tr><td>$\frac{1}{5}$</td><td>$20\%$</td><td>$72^\circ$</td><td>chorakdan biroz kichik</td></tr>
<tr><td>$\frac{1}{6}$</td><td>$\approx 16{,}7\%$</td><td>$60^\circ$</td><td>tortning 6 bo'lagidan biri</td></tr>
<tr><td>$\frac{1}{8}$</td><td>$12{,}5\%$</td><td>$45^\circ$</td><td>chorakning yarmi</td></tr>
<tr><td>$\frac{1}{10}$</td><td>$10\%$</td><td>$36^\circ$</td><td>ingichka sektor</td></tr>
<tr><td>$\frac{1}{20}$</td><td>$5\%$</td><td>$18^\circ$</td><td>juda ingichka sektor</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Doiraviy diagramma: kutubxonadagi 400 ta kitob — badiiy 160, ilmiy 100, darslik 120, jurnal 20">
<path d="M150 150L150 25A125 125 0 0 1 223.47 251.13Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L223.47 251.13A125 125 0 0 1 48.87 223.47Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L48.87 223.47A125 125 0 0 1 111.37 31.12Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L111.37 31.12A125 125 0 0 1 150 25Z" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/>
<rect x="310" y="72" width="24" height="24" rx="4" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="91" fill="currentColor" font-size="17">Badiiy — 160 ta</text>
<rect x="310" y="116" width="24" height="24" rx="4" fill="var(--red)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="135" fill="currentColor" font-size="17">Ilmiy — 100 ta</text>
<rect x="310" y="160" width="24" height="24" rx="4" fill="var(--soft)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="179" fill="currentColor" font-size="17">Darsliklar — 120 ta</text>
<rect x="310" y="204" width="24" height="24" rx="4" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="1.5"/><text x="345" y="223" fill="currentColor" font-size="17">Jurnallar — 20 ta</text>
</svg><figcaption>Kutubxonadagi 400 ta kitob. Butun doira — barcha kitoblar.</figcaption></figure>

<h3>Diagrammani o'qish — beshta asosiy savol</h3>
<p>Diagrammaga qaraganda odatda quyidagi savollarga javob izlanadi. Ularni ketma-ket berib chiqsangiz, diagrammadagi deyarli barcha ma'lumotni "sug'urib" olasiz:</p>
<ol>
<li><b>Eng katta va eng kichik qism qaysi?</b> — sektorlarning kattaligiga qaraymiz.</li>
<li><b>Qaysi qism qaysi qismdan nechtaga ko'p?</b> — sonlarni ayiramiz.</li>
<li><b>Jami qancha?</b> — barcha qismlarni qo'shamiz (yoki u shartda berilgan bo'ladi).</li>
<li><b>Qism butunning qancha qismini tashkil qiladi?</b> — qismni jamiga bo'lamiz: $\text{ulush} = \dfrac{\text{qism}}{\text{jami}}$.</li>
<li><b>Qism necha foiz?</b> — ulushni $100\%$ ga ko'paytiramiz.</li>
</ol>
<div class="box ex"><b>1-misol.</b> Yuqoridagi diagrammada kutubxonadagi kitoblar ko'rsatilgan: badiiy — 160 ta, ilmiy — 100 ta, darsliklar — 120 ta, jurnallar — 20 ta. a) Qaysi kitoblar eng ko'p? b) Badiiy kitoblar darsliklardan nechtaga ko'p? c) Jami nechta kitob bor? d) Ilmiy kitoblar barcha kitoblarning qancha qismi? e) Jurnallar necha foizni tashkil qiladi?
<ol class="steps">
<li>a) Eng katta sektor — badiiy kitoblar (160 ta).</li>
<li>b) $160 - 120 = 40$ — badiiy kitoblar 40 taga ko'p.</li>
<li>c) $160 + 100 + 120 + 20 = 400$ ta kitob.</li>
<li>d) $\dfrac{100}{400} = \dfrac{1}{4}$ — ilmiy kitoblar to'rtdan bir qismni tashkil qiladi (diagrammada ham ularning sektori to'g'ri burchakka teng).</li>
<li>e) $\dfrac{20}{400} \cdot 100\% = 5\%$.</li>
</ol>
<p><b>Javob:</b> a) badiiy; b) 40 taga; c) 400 ta; d) $\frac{1}{4}$; e) $5\%$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> "Nechtaga ko'p?" — ayirish bilan, "necha marta ko'p?" — bo'lish bilan topiladi. Masalan, badiiy kitoblar jurnallardan $160 - 20 = 140$ taga, yoki $160 : 20 = 8$ marta ko'p.</div>

<h3>Kasrlarda berilgan diagramma: noma'lum sektor = 1 − ma'lum sektorlar</h3>
<p>Ko'pincha diagrammada sonlar emas, <b>ulushlar</b> (kasrlar) yozilgan bo'ladi, bir sektorning ulushi esa yozilmagan bo'ladi. Uni topish uchun butun doira 1 ga teng ekanini eslaymiz va ma'lum ulushlarni 1 dan ayiramiz. Kasrlarni ayirishda ularni umumiy maxrajga keltirish kerak.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Doiraviy diagramma: 120 o'quvchining sevimli sport turi — futbol 1/3, basketbol 1/4, voleybol 1/6, shaxmat noma'lum">
<path d="M150 150L150 25A125 125 0 0 1 258.25 212.5Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L258.25 212.5A125 125 0 0 1 87.5 258.25Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L87.5 258.25A125 125 0 0 1 25 150Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L25 150A125 125 0 0 1 150 25Z" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/>
<rect x="310" y="72" width="24" height="24" rx="4" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="91" fill="currentColor" font-size="17">Futbol — 1/3</text>
<rect x="310" y="116" width="24" height="24" rx="4" fill="var(--red)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="135" fill="currentColor" font-size="17">Basketbol — 1/4</text>
<rect x="310" y="160" width="24" height="24" rx="4" fill="var(--soft)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="179" fill="currentColor" font-size="17">Voleybol — 1/6</text>
<rect x="310" y="204" width="24" height="24" rx="4" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="1.5"/><text x="345" y="223" fill="currentColor" font-size="17">Shaxmat — ?</text>
</svg><figcaption>120 o'quvchining sevimli sport turi. Shaxmat sektorining ulushi yozilmagan.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> Diagrammada 120 o'quvchining sevimli sport turi ko'rsatilgan: futbol — $\frac{1}{3}$, basketbol — $\frac{1}{4}$, voleybol — $\frac{1}{6}$, qolganlari shaxmatni yaxshi ko'radi. a) Shaxmatni yoqtiradiganlar qancha qismni tashkil qiladi? b) Ular necha nafar? c) Futbolni yoqtiradiganlar voleybolni yoqtiradiganlardan nechtaga ko'p?
<ol class="steps">
<li>a) $1 - \frac{1}{3} - \frac{1}{4} - \frac{1}{6} = \frac{12}{12} - \frac{4}{12} - \frac{3}{12} - \frac{2}{12} = \frac{3}{12} = \frac{1}{4}$.</li>
<li>b) Sonni topish uchun ulushni jamiga ko'paytiramiz: $\frac{1}{4} \cdot 120 = 30$ nafar.</li>
<li>c) Futbol: $\frac{1}{3} \cdot 120 = 40$; voleybol: $\frac{1}{6} \cdot 120 = 20$; farq: $40 - 20 = 20$.</li>
</ol>
<p><b>Javob:</b> a) $\frac{1}{4}$; b) 30 nafar; c) 20 nafarga.</p></div>
<p>c) bandni qisqaroq ham yechish mumkin: avval ulushlar farqini topamiz, keyin uni jamiga ko'paytiramiz: $\left(\frac{1}{3} - \frac{1}{6}\right) \cdot 120 = \frac{1}{6} \cdot 120 = 20$.</p>
<div class="box ex"><b>3-misol.</b> Diagrammada Saida 360 000 so'm pulni qanday sarflagani ko'rsatilgan: kitoblarga — $\frac{1}{2}$, yegulikka — $\frac{1}{8}$, qolgani o'quv qurollariga. O'quv qurollariga qancha pul sarflangan?
<ol class="steps">
<li>O'quv qurollari ulushi: $1 - \frac{1}{2} - \frac{1}{8} = \frac{8}{8} - \frac{4}{8} - \frac{1}{8} = \frac{3}{8}$.</li>
<li>Summa: $\frac{3}{8} \cdot 360\,000 = 360\,000 : 8 \cdot 3 = 45\,000 \cdot 3 = 135\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 135 000 so'm.</p></div>

<h3>Foizlarda berilgan diagramma: son = foiz : 100 · jami</h3>
<p>Agar sektorlarda foizlar yozilgan bo'lsa, ularni ulushga aylantirib ishlaymiz: $p\% = \frac{p}{100}$. Masalan, $45\% = \frac{45}{100} = 0{,}45$. Foizlarga doir bilimlarimiz (11–17-darslar) bu yerda to'liq ishlaydi.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Doiraviy diagramma: 500 kishi ishga qanday boradi — metro 30%, avtobus 45%, piyoda 15%, taksi 10%; piyoda sektori burchagi 54 gradus">
<path d="M150 150L150 25A125 125 0 0 1 268.88 188.63Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L268.88 188.63A125 125 0 0 1 25 150Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L25 150A125 125 0 0 1 76.53 48.87Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L76.53 48.87A125 125 0 0 1 150 25Z" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/>
<path d="M112 150A38 38 0 0 1 127.66 119.26" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="94.76" y="127.85" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">54°</text>
<rect x="310" y="72" width="24" height="24" rx="4" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="91" fill="currentColor" font-size="17">Metro — 30%</text>
<rect x="310" y="116" width="24" height="24" rx="4" fill="var(--red)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="135" fill="currentColor" font-size="17">Avtobus — 45%</text>
<rect x="310" y="160" width="24" height="24" rx="4" fill="var(--soft)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="179" fill="currentColor" font-size="17">Piyoda — 15%</text>
<rect x="310" y="204" width="24" height="24" rx="4" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="1.5"/><text x="345" y="223" fill="currentColor" font-size="17">Taksi — 10%</text>
</svg><figcaption>500 kishi ishga qanday boradi. Piyoda sektorining burchagi: $0{,}15 \cdot 360^\circ = 54^\circ$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> So'rovnomada 500 kishi ishga qanday borishini aytdi: metro — $30\%$, avtobus — $45\%$, taksi — $10\%$, qolganlari piyoda. a) Necha foiz kishi piyoda boradi? b) Necha kishi piyoda boradi? c) Metro va avtobusdan jami necha kishi foydalanadi? d) Avtobusda boradiganlar taksida boradiganlardan necha marta ko'p?
<ol class="steps">
<li>a) $100\% - 30\% - 45\% - 10\% = 15\%$.</li>
<li>b) $\frac{15}{100} \cdot 500 = 75$ kishi.</li>
<li>c) $30\% + 45\% = 75\%$; $\frac{75}{100} \cdot 500 = 375$ kishi.</li>
<li>d) Jami bir xil bo'lgani uchun foizlarni bo'lish kifoya: $45\% : 10\% = 4{,}5$ marta.</li>
</ol>
<p><b>Javob:</b> a) $15\%$; b) 75 kishi; c) 375 kishi; d) 4,5 marta.</p></div>
<div class="box tip"><b>Eslab qoling.</b> "Necha marta ko'p?" savolida, agar ikkala qism <b>bitta</b> diagrammada bo'lsa, foizlarni yoki ulushlarni to'g'ridan-to'g'ri bo'lish mumkin — jami qisqarib ketadi: $\frac{0{,}45 \cdot 500}{0{,}10 \cdot 500} = \frac{0{,}45}{0{,}10} = 4{,}5$.</div>

<h3>Burchakdan ulushga: transportir yordamida o'qish</h3>
<p>Ba'zan diagrammada hech qanday son yozilmaydi — faqat sektorlar chizilgan bo'ladi. Unda sektor burchagini <b>transportir</b> bilan o'lchaymiz. Transportir markazini doira markaziga, nol chizig'ini sektorning bir tomoniga qo'yamiz va ikkinchi tomon qaysi bo'linmaga tushishini o'qiymiz.</p>
<div class="box rule"><b>Qoida.</b> Sektor burchagi $\alpha$ bo'lsa, u butunning $\dfrac{\alpha}{360^\circ}$ qismini tashkil qiladi. Aksincha, ulush $\dfrac{a}{b}$ bo'lsa, sektor burchagi $\dfrac{a}{b} \cdot 360^\circ$ ga teng.</div>
<div class="box ex"><b>5-misol.</b> Yuqoridagi diagrammada "piyoda" sektorining burchagi o'lchandi: $54^\circ$. Bu necha foiz? So'rovda 500 kishi qatnashgan bo'lsa, ulardan nechtasi piyoda boradi?
<ol class="steps">
<li>Ulush: $\dfrac{54}{360} = \dfrac{3}{20}$ (surat va maxrajni 18 ga qisqartirdik).</li>
<li>Foiz: $\frac{3}{20} \cdot 100\% = 15\%$.</li>
<li>Kishilar soni: $\frac{3}{20} \cdot 500 = 75$.</li>
</ol>
<p><b>Javob:</b> $15\%$, 75 kishi — 4-misoldagi natija bilan bir xil chiqdi.</p></div>
<div class="box ex"><b>6-misol.</b> Diagrammada sektorlar burchaklari: $135^\circ$, $90^\circ$, $81^\circ$ va bittasi noma'lum. Noma'lum sektor burchagini va uning foizini toping.
<ol class="steps">
<li>$360^\circ - 135^\circ - 90^\circ - 81^\circ = 54^\circ$.</li>
<li>$\frac{54}{360} \cdot 100\% = 15\%$.</li>
</ol>
<p><b>Javob:</b> $54^\circ$; $15\%$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> $1\%$ ga $3{,}6^\circ$ to'g'ri keladi ($360^\circ : 100$). Shuning uchun burchakdan foizga o'tish uchun $3{,}6$ ga bo'lish ham mumkin: $54 : 3{,}6 = 15$.</div>

<h3>Bitta qism ma'lum bo'lsa — butunni topamiz</h3>
<p>Diagrammada jami son yozilmagan, lekin bitta sektorning <b>soni</b> ham, <b>ulushi</b> (yoki burchagi) ham ma'lum bo'lsa, butunni topish mumkin. Bu — "sonning qismiga ko'ra sonning o'zini topish" masalasi: qismni ulushga bo'lamiz.</p>
<div class="box rule"><b>Qoida.</b> $\text{jami} = \text{qism} : \text{ulush}$. Masalan, agar 36 kishi butunning $\frac{1}{5}$ qismi bo'lsa, jami $36 : \frac{1}{5} = 36 \cdot 5 = 180$ kishi.</div>
<div class="box ex"><b>7-misol.</b> Diagrammada sektor burchagi $72^\circ$ bo'lib, u 36 nafar o'quvchini bildiradi. Diagrammada jami necha o'quvchi tasvirlangan?
<ol class="steps">
<li>Ulush: $\dfrac{72}{360} = \dfrac{1}{5}$.</li>
<li>Jami: $36 : \frac{1}{5} = 36 \cdot 5 = 180$ nafar.</li>
<li>Tekshiramiz: $\frac{1}{5} \cdot 180 = 36$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> 180 nafar.</p></div>
<div class="box ex"><b>8-misol.</b> Kafeda bir kunlik daromad diagrammasida jigar kaboblar sektori to'g'ri burchakka teng va 150 000 so'mni bildiradi. Mol go'shtli kaboblar sektori ham to'g'ri burchak. Qolgan qismni tovuq va baliq kaboblari teng bo'lishgan. Jami daromad va baliq kaboblaridan tushgan daromadni toping.
<ol class="steps">
<li>To'g'ri burchak — $90^\circ$, ya'ni $\frac{1}{4}$ qism. Jami: $150\,000 \cdot 4 = 600\,000$ so'm.</li>
<li>Qolgan qism: $1 - \frac{1}{4} - \frac{1}{4} = \frac{1}{2}$, ya'ni $300\,000$ so'm.</li>
<li>Teng bo'lishgan: $300\,000 : 2 = 150\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 600 000 so'm; 150 000 so'm.</p></div>

<h3>Ikki diagrammani taqqoslash: foiz katta — son katta degani emas</h3>
<p>Doiraviy diagramma faqat <b>ulushlarni</b> ko'rsatadi. Ikki xil diagrammadagi sektorlarni taqqoslaganda, avvalo jamilar bir xilmi-yo'qligini tekshiring. Jamilar har xil bo'lsa, kichik foiz katta sonni bildirishi mumkin.</p>
<figure class="fig"><svg viewBox="0 0 560 290" role="img" aria-label="Ikki doiraviy diagramma: A guruhda 40 kishining 30 foizi, B guruhda 60 kishining 25 foizi sport bilan shug'ullanadi">
<path d="M140 120L140 40A80 80 0 0 1 216.08 144.72Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/><path d="M140 120L216.08 144.72A80 80 0 1 1 140 40Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="178.83" y="97.79" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">30%</text>
<text x="140" y="250" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">A guruh: 40 kishi</text><text x="140" y="276" text-anchor="middle" fill="currentColor" font-size="16">30% → 12 kishi</text>
<path d="M420 120L420 22A98 98 0 0 1 518 120Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/><path d="M420 120L518 120A98 98 0 1 1 420 22Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="461.58" y="84.42" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">25%</text>
<text x="420" y="250" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">B guruh: 60 kishi</text><text x="420" y="276" text-anchor="middle" fill="currentColor" font-size="16">25% → 15 kishi</text>
</svg><figcaption>A guruhda foiz kattaroq (30%), lekin sport bilan shug'ullanuvchilar B guruhda ko'proq: 15 &gt; 12.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> A guruhda 40 kishi bor, ularning $30\%$ i sport bilan shug'ullanadi. B guruhda 60 kishi bor, ularning $25\%$ i sport bilan shug'ullanadi. Qaysi guruhda sportchilar ko'p?
<ol class="steps">
<li>A: $0{,}3 \cdot 40 = 12$ kishi.</li>
<li>B: $0{,}25 \cdot 60 = 15$ kishi.</li>
<li>$15 \gt 12$, garchi $25\% \lt 30\%$ bo'lsa ham.</li>
</ol>
<p><b>Javob:</b> B guruhda, 3 kishiga ko'p.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "A diagrammada sektor kattaroq, demak A da ko'proq" deb xulosa chiqarish. Ikki diagrammani faqat jamilar teng bo'lganda sektorlar bo'yicha taqqoslash mumkin. Aks holda avval sonlarni hisoblang.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Foizlar yig'indisini tekshirmaslik. Agar sektorlarda $40\%$, $35\%$, $30\%$ yozilgan bo'lsa, yig'indi $105\%$ — bunday diagramma noto'g'ri tuzilgan. To'g'ri diagrammada yig'indi aniq $100\%$ bo'ladi.</div>
<div class="box tip"><b>Eslab qoling.</b> Doiraviy diagramma "butun nimalardan iborat?" degan savolga javob beradi. Vaqt o'tishi bilan o'zgarish (masalan, kun davomida havo harorati) uchun chiziqli diagramma, aniq sonlarni taqqoslash uchun ustunli diagramma qulayroq. Har bir diagrammaning o'z vazifasi bor.</div>
<div class="box fact"><b>Tarixdan.</b> Doiraviy diagrammani birinchi bo'lib shotlandiyalik muhandis va iqtisodchi Uilyam Pleyfer 1801-yilda "Statistik qisqacha ma'lumotnoma" (The Statistical Breviary) kitobida ishlatgan. 1858-yilda hamshira Florens Naytingeyl doiraga o'xshash "atirgul diagrammasi" yordamida askarlarning ko'pchiligi jarohatdan emas, kasalxonalardagi yomon sharoitdan nobud bo'layotganini ko'rsatib bergan va bu kasalxonalarni isloh qilishga turtki bo'lgan.</div>

<h3>Bosqich takrori: tezlik, masofa va vaqt</h3>
<p>Bu dars — "Tezlik va diagrammalar" bosqichining yakuniy darsi. Shuning uchun diagrammalar bilan birga harakatga doir masalalarni ham takrorlaymiz (23–26-darslar). Barchasining asosi bitta formula:</p>
<div class="box rule"><b>Qoida.</b> $s = v \cdot t$, &nbsp; $v = s : t$, &nbsp; $t = s : v$. Bu yerda $s$ — masofa, $v$ — tezlik, $t$ — vaqt. Birliklar mos bo'lishi shart: km va soat bo'lsa — km/soat; m va sekund bo'lsa — m/s. 1 soat = 60 minut, masalan 20 minut $= \frac{1}{3}$ soat.</div>
<div class="box ex"><b>10-misol.</b> Avtobus 3 soatda 186 km yo'l bosdi. Uning tezligi qancha? Shu tezlik bilan 40 minutda qancha yo'l bosadi?
<ol class="steps">
<li>$v = 186 : 3 = 62$ km/soat.</li>
<li>40 minut $= \frac{40}{60} = \frac{2}{3}$ soat.</li>
<li>$s = 62 \cdot \frac{2}{3} = \frac{124}{3} = 41\frac{1}{3}$ km.</li>
</ol>
<p><b>Javob:</b> 62 km/soat; $41\frac{1}{3}$ km.</p></div>

<h3>Ikki jism harakati: yaqinlashish va uzoqlashish tezligi</h3>
<p>Ikki jism bir vaqtda harakatlansa, ular orasidagi masofa har soatda bir xil miqdorga o'zgaradi. Bu miqdor <b>yaqinlashish tezligi</b> (masofa kamaysa) yoki <b>uzoqlashish tezligi</b> (masofa ortsa) deyiladi.</p>
<figure class="fig"><svg viewBox="0 0 560 330" role="img" aria-label="Ikki jism harakatining uch holati: qarama-qarshi harakat, qarama-qarshi tomonga uzoqlashish, quvib yetish">
<text x="10" y="24" fill="currentColor" font-size="16" font-weight="700">1) Bir-biriga qarab: yaqinlashish tezligi v₁ + v₂</text>
<line x1="40" y1="70" x2="520" y2="70" stroke="currentColor" stroke-width="2"/>
<circle cx="40" cy="70" r="7" fill="var(--blue2)"/><circle cx="520" cy="70" r="7" fill="var(--red)"/>
<path d="M60 52 H170" stroke="var(--blue2)" stroke-width="4" fill="none"/><polygon points="180,52 166,45 166,59" fill="var(--blue2)"/>
<path d="M500 52 H390" stroke="var(--red)" stroke-width="4" fill="none"/><polygon points="380,52 394,45 394,59" fill="var(--red)"/>
<text x="110" y="96" text-anchor="middle" fill="currentColor" font-size="16">v₁</text><text x="450" y="96" text-anchor="middle" fill="currentColor" font-size="16">v₂</text>
<text x="10" y="134" fill="currentColor" font-size="16" font-weight="700">2) Bir nuqtadan qarama-qarshi tomonga: uzoqlashish tezligi v₁ + v₂</text>
<line x1="40" y1="180" x2="520" y2="180" stroke="currentColor" stroke-width="2"/>
<circle cx="280" cy="180" r="7" fill="currentColor"/>
<path d="M265 162 H150" stroke="var(--blue2)" stroke-width="4" fill="none"/><polygon points="140,162 154,155 154,169" fill="var(--blue2)"/>
<path d="M295 162 H410" stroke="var(--red)" stroke-width="4" fill="none"/><polygon points="420,162 406,155 406,169" fill="var(--red)"/>
<text x="200" y="206" text-anchor="middle" fill="currentColor" font-size="16">v₁</text><text x="360" y="206" text-anchor="middle" fill="currentColor" font-size="16">v₂</text>
<text x="10" y="244" fill="currentColor" font-size="16" font-weight="700">3) Bir tomonga, orqadagisi tezroq: yaqinlashish tezligi v₁ − v₂</text>
<line x1="40" y1="290" x2="520" y2="290" stroke="currentColor" stroke-width="2"/>
<circle cx="60" cy="290" r="7" fill="var(--blue2)"/><circle cx="260" cy="290" r="7" fill="var(--red)"/>
<path d="M75 272 H205" stroke="var(--blue2)" stroke-width="4" fill="none"/><polygon points="215,272 201,265 201,279" fill="var(--blue2)"/>
<path d="M275 272 H335" stroke="var(--red)" stroke-width="4" fill="none"/><polygon points="345,272 331,265 331,279" fill="var(--red)"/>
<text x="140" y="316" text-anchor="middle" fill="currentColor" font-size="16">v₁ (tez)</text><text x="310" y="316" text-anchor="middle" fill="currentColor" font-size="16">v₂ (sekin)</text>
</svg><figcaption>Uzunroq strelka — kattaroq tezlik. Har bir holatda oradagi masofa 1 soatda qanchaga o'zgarishini o'ylang.</figcaption></figure>
<table class="tbl">
<tr><th>Harakat turi</th><th>Oradagi masofa</th><th>Tezlik</th></tr>
<tr><td>Bir-biriga qarab (qarama-qarshi)</td><td>kamayadi</td><td>v₁ + v₂</td></tr>
<tr><td>Bir nuqtadan qarama-qarshi tomonga</td><td>ortadi</td><td>v₁ + v₂</td></tr>
<tr><td>Bir tomonga, orqadagisi tezroq (quvib yetish)</td><td>kamayadi</td><td>v₁ − v₂</td></tr>
<tr><td>Bir tomonga, oldindagisi tezroq</td><td>ortadi</td><td>v₁ − v₂</td></tr>
</table>
<div class="box ex"><b>11-misol.</b> Orasidagi masofa 240 km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki avtomobil yo'lga chiqdi. Ularning tezliklari 70 km/soat va 50 km/soat. Ular necha soatdan keyin uchrashadi? Birinchi avtomobil uchrashguncha qancha yo'l bosadi?
<ol class="steps">
<li>Yaqinlashish tezligi: $70 + 50 = 120$ km/soat.</li>
<li>Uchrashish vaqti: $240 : 120 = 2$ soat.</li>
<li>Birinchi avtomobil: $70 \cdot 2 = 140$ km (tekshiruv: $50 \cdot 2 = 100$, $140 + 100 = 240$).</li>
</ol>
<p><b>Javob:</b> 2 soatdan keyin; 140 km.</p></div>
<div class="box ex"><b>12-misol.</b> Velosipedchi 12 km/soat tezlik bilan yo'lga chiqdi. 2 soatdan keyin uning ortidan o'sha joydan mototsiklchi 36 km/soat tezlik bilan yo'lga chiqdi. Mototsiklchi velosipedchini necha soatda quvib yetadi?
<ol class="steps">
<li>Mototsiklchi chiqqanda ular orasidagi masofa: $12 \cdot 2 = 24$ km.</li>
<li>Yaqinlashish tezligi: $36 - 12 = 24$ km/soat.</li>
<li>Vaqt: $24 : 24 = 1$ soat. Tekshiruv: mototsiklchi $36$ km yuradi, velosipedchi jami $12 \cdot 3 = 36$ km — teng.</li>
</ol>
<p><b>Javob:</b> 1 soatda.</p></div>

<h3>Daryo oqimi bilan va oqimga qarshi harakat</h3>
<p>Qayiqning <b>xususiy tezligi</b> $v$ — turg'un suvdagi (ko'ldagi) tezligi. Daryo suvi esa $u$ tezlik bilan oqadi. Oqim bo'ylab suzganda daryo qayiqni "itaradi", oqimga qarshi suzganda esa "ushlab turadi".</p>
<div class="box rule"><b>Qoida.</b> Oqim bo'yicha tezlik: $v + u$. Oqimga qarshi tezlik: $v - u$. Aksincha: $v = \dfrac{(v+u) + (v-u)}{2}$, $u = \dfrac{(v+u) - (v-u)}{2}$.</div>
<div class="box ex"><b>13-misol.</b> Qayiqning xususiy tezligi 15 km/soat, daryo oqimining tezligi 3 km/soat. Qayiq oqim bo'yicha 36 km suzib, so'ng orqaga qaytdi. Borish va qaytishga qancha vaqt ketdi?
<ol class="steps">
<li>Oqim bo'yicha: $15 + 3 = 18$ km/soat; vaqt: $36 : 18 = 2$ soat.</li>
<li>Oqimga qarshi: $15 - 3 = 12$ km/soat; vaqt: $36 : 12 = 3$ soat.</li>
<li>Jami: $2 + 3 = 5$ soat.</li>
</ol>
<p><b>Javob:</b> borishga 2 soat, qaytishga 3 soat, jami 5 soat.</p></div>

<h3>O'rtacha tezlik — tezliklarning o'rta arifmetigi emas</h3>
<div class="box def"><b>Ta'rif.</b> <b>O'rtacha tezlik</b> — butun yo'l davomida bosib o'tilgan jami masofaning ketgan jami vaqtga nisbati: $v_{\text{o'rt}} = \dfrac{s_{\text{jami}}}{t_{\text{jami}}}$.</div>
<p>13-misoldagi qayiq jami $36 + 36 = 72$ km yo'lni 5 soatda bosdi. Demak, uning o'rtacha tezligi $72 : 5 = 14{,}4$ km/soat. E'tibor bering: bu $\frac{18 + 12}{2} = 15$ km/soat emas! Sababi — qayiq sekin tezlik bilan ko'proq vaqt (3 soat) suzdi.</p>
<div class="box ex"><b>14-misol.</b> Avtomobil 2 soat 60 km/soat tezlik bilan, keyin 3 soat 80 km/soat tezlik bilan yurdi. O'rtacha tezlikni toping.
<ol class="steps">
<li>Masofalar: $60 \cdot 2 = 120$ km va $80 \cdot 3 = 240$ km; jami $360$ km.</li>
<li>Jami vaqt: $2 + 3 = 5$ soat.</li>
<li>$v_{\text{o'rt}} = 360 : 5 = 72$ km/soat (o'rta arifmetik $70$ bo'lardi — noto'g'ri).</li>
</ol>
<p><b>Javob:</b> 72 km/soat.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'rtacha tezlikni $\frac{v_1 + v_2}{2}$ deb hisoblash. Bu faqat ikki qismda <b>vaqtlar teng</b> bo'lganda to'g'ri. Masalan, 1 soat 40 km/soat va 1 soat 60 km/soat bilan yurilsa, $100 : 2 = 50$ km/soat — bu holda o'rta arifmetik bilan bir xil. Lekin masofalar teng bo'lsa (60 km ni 40 km/soat bilan, 60 km ni 60 km/soat bilan), $120 : (1{,}5 + 1) = 48$ km/soat chiqadi.</div>

<h3>Diagramma va harakat bitta masalada</h3>
<p>Bosqichning ikkala mavzusi birlashadigan masalalar ham bor: yo'lning (yoki vaqtning) qismlari doiraviy diagrammada beriladi, har bir qismdagi tezlik esa alohida aytiladi.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Doiraviy diagramma: 600 km yo'l — poyezdda 1/2, avtobusda 1/3, taksida 1/6">
<path d="M150 150L150 25A125 125 0 0 1 150 275Z" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L150 275A125 125 0 0 1 41.75 87.5Z" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
<path d="M150 150L41.75 87.5A125 125 0 0 1 150 25Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="310" y="94" width="24" height="24" rx="4" fill="var(--blue2)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="113" fill="currentColor" font-size="17">Poyezd — 1/2 (75 km/soat)</text>
<rect x="310" y="138" width="24" height="24" rx="4" fill="var(--red)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="157" fill="currentColor" font-size="17">Avtobus — 1/3 (50 km/soat)</text>
<rect x="310" y="182" width="24" height="24" rx="4" fill="var(--soft)" stroke="currentColor" stroke-width="1.5"/><text x="345" y="201" fill="currentColor" font-size="17">Taksi — 1/6 (50 km/soat)</text>
</svg><figcaption>600 km lik sayohat yo'lining qanday bosib o'tilgani.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> Sayyoh 600 km yo'l bosdi. Diagrammada yo'lning qanday bosib o'tilgani ko'rsatilgan: $\frac{1}{2}$ qismi poyezdda (75 km/soat), $\frac{1}{3}$ qismi avtobusda (50 km/soat), qolgan qismi taksida (50 km/soat). Butun yo'lga qancha vaqt ketdi va o'rtacha tezlik qancha?
<ol class="steps">
<li>Taksi ulushi: $1 - \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.</li>
<li>Masofalar: poyezd $\frac{1}{2} \cdot 600 = 300$ km, avtobus $\frac{1}{3} \cdot 600 = 200$ km, taksi $\frac{1}{6} \cdot 600 = 100$ km.</li>
<li>Vaqtlar: $300 : 75 = 4$ soat, $200 : 50 = 4$ soat, $100 : 50 = 2$ soat; jami $10$ soat.</li>
<li>O'rtacha tezlik: $600 : 10 = 60$ km/soat.</li>
</ol>
<p><b>Javob:</b> 10 soat; 60 km/soat.</p></div>
<div class="box fact"><b>Hayotda.</b> Navigator ilovalari (masalan, telefoningizdagi xarita) yo'lni qismlarga bo'lib, har bir qismdagi tirbandlikka qarab tezlikni baholaydi va yetib borish vaqtini aynan shu usulda — har bir qism vaqtlarini qo'shib — hisoblaydi.</div>

<h3>Xulosa</h3>
<ul>
<li>Butun doira $= 1 = 100\% = 360^\circ$; barcha sektorlar yig'indisi aynan shunga teng.</li>
<li>$\text{ulush} = \dfrac{\text{qism}}{\text{jami}} = \dfrac{\alpha}{360^\circ}$; $\text{foiz} = \text{ulush} \cdot 100\%$; $\alpha = \text{ulush} \cdot 360^\circ$.</li>
<li>$\text{qism} = \text{ulush} \cdot \text{jami}$; $\text{jami} = \text{qism} : \text{ulush}$.</li>
<li>Noma'lum sektor: $1$ (yoki $100\%$, $360^\circ$) dan ma'lum sektorlarni ayiramiz.</li>
<li>Har xil jamili diagrammalarni foizlar bo'yicha emas, sonlar bo'yicha taqqoslaymiz.</li>
<li>Harakat: $s = v \cdot t$; qarama-qarshi harakatda v₁ + v₂, quvishda v₁ − v₂; daryoda $v + u$ va $v - u$.</li>
<li>O'rtacha tezlik $= \text{jami masofa} : \text{jami vaqt}$, tezliklarning o'rta arifmetigi emas.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Doiraviy diagrammada bog'dagi 300 ta daraxt ko'rsatilgan: olma — 150, o'rik — 75, gilos — 45, nok — 30. a) O'riklar qancha qismni tashkil qiladi? b) Gilos necha foiz? c) Nok sektorining burchagi necha gradus?`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{75}{300} = \frac{1}{4}$.</li><li>b) $\frac{45}{300} \cdot 100\% = 15\%$.</li><li>c) $\frac{30}{300} \cdot 360^\circ = \frac{1}{10} \cdot 360^\circ = 36^\circ$.</li></ol>`,
      a: String.raw`a) $\frac{1}{4}$; b) $15\%$; c) $36^\circ$`
    },
    {
      q: String.raw`96 o'quvchining sevimli mevasi diagrammada ko'rsatilgan: olma — $\frac{3}{8}$, banan — $\frac{1}{4}$, uzum — $\frac{1}{6}$, qolganlari anorni yaxshi ko'radi. Anorni yaxshi ko'radiganlar qancha qismni tashkil qiladi va ular necha nafar?`,
      steps: String.raw`<ol class="steps"><li>Umumiy maxraj 24: $1 - \frac{9}{24} - \frac{6}{24} - \frac{4}{24} = \frac{5}{24}$.</li><li>$\frac{5}{24} \cdot 96 = 5 \cdot 4 = 20$ nafar.</li></ol>`,
      a: String.raw`$\frac{5}{24}$; 20 nafar`
    },
    {
      q: String.raw`600 kishining sevimli ichimligi: choy — $45\%$, sharbat — $25\%$, kompot — $12\%$, qolganlari suv. a) Suvni necha foiz kishi tanlagan? b) Necha kishi? c) Choy tanlaganlar sharbat tanlaganlardan nechtaga ko'p?`,
      steps: String.raw`<ol class="steps"><li>a) $100\% - 45\% - 25\% - 12\% = 18\%$.</li><li>b) $0{,}18 \cdot 600 = 108$ kishi.</li><li>c) $(45\% - 25\%) \cdot 600 = 0{,}2 \cdot 600 = 120$ kishiga.</li></ol>`,
      a: String.raw`a) $18\%$; b) 108 kishi; c) 120 kishiga`
    },
    {
      q: String.raw`Diagrammadagi to'rt sektordan uchtasining burchaklari: $135^\circ$, $90^\circ$, $63^\circ$. To'rtinchi sektor burchagini va uning foizini toping.`,
      steps: String.raw`<ol class="steps"><li>$360^\circ - 135^\circ - 90^\circ - 63^\circ = 72^\circ$.</li><li>$\frac{72}{360} = \frac{1}{5} = 20\%$.</li></ol>`,
      a: String.raw`$72^\circ$; $20\%$`
    },
    {
      q: String.raw`Diagrammadagi $40^\circ$ li sektor 28 kishini bildiradi. Diagrammada jami necha kishi tasvirlangan?`,
      steps: String.raw`<ol class="steps"><li>Ulush: $\frac{40}{360} = \frac{1}{9}$.</li><li>Jami: $28 : \frac{1}{9} = 28 \cdot 9 = 252$ kishi.</li></ol>`,
      a: String.raw`252 kishi`
    },
    {
      q: String.raw`Oila byudjeti diagrammasida oziq-ovqat sektori $\frac{2}{5}$ qismni tashkil qiladi va 2 400 000 so'mni bildiradi. Kommunal to'lovlar sektori $\frac{1}{10}$ qism. Oilaning jami byudjeti va kommunal to'lovlar summasini toping.`,
      steps: String.raw`<ol class="steps"><li>Jami: $2\,400\,000 : \frac{2}{5} = 2\,400\,000 \cdot \frac{5}{2} = 6\,000\,000$ so'm.</li><li>Kommunal: $\frac{1}{10} \cdot 6\,000\,000 = 600\,000$ so'm.</li></ol>`,
      a: String.raw`6 000 000 so'm; 600 000 so'm`
    },
    {
      q: String.raw`A maktabda 800 o'quvchi bor, ularning $35\%$ i sport to'garagiga qatnaydi. B maktabda 1200 o'quvchi bor, ularning $25\%$ i qatnaydi. Qaysi maktabda to'garakka qatnaydiganlar ko'p va nechtaga?`,
      steps: String.raw`<ol class="steps"><li>A: $0{,}35 \cdot 800 = 280$.</li><li>B: $0{,}25 \cdot 1200 = 300$.</li><li>$300 - 280 = 20$. Foiz kichik bo'lsa ham, B maktabda ko'p.</li></ol>`,
      a: String.raw`B maktabda, 20 nafarga ko'p`
    },
    {
      q: String.raw`Orasidagi masofa 390 km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki avtomobil chiqdi: 70 km/soat va 60 km/soat. Ular necha soatdan keyin uchrashadi? Birinchisi qancha yo'l bosadi?`,
      steps: String.raw`<ol class="steps"><li>Yaqinlashish tezligi: $70 + 60 = 130$ km/soat.</li><li>$t = 390 : 130 = 3$ soat.</li><li>Birinchisi: $70 \cdot 3 = 210$ km.</li></ol>`,
      a: String.raw`3 soatdan keyin; 210 km`
    },
    {
      q: String.raw`Piyoda 5 km/soat tezlik bilan yo'lga chiqdi. 3 soatdan keyin o'sha joydan uning ortidan velosipedchi 20 km/soat tezlik bilan yo'lga chiqdi. Velosipedchi piyodani necha soatda quvib yetadi?`,
      steps: String.raw`<ol class="steps"><li>Oradagi masofa: $5 \cdot 3 = 15$ km.</li><li>Yaqinlashish tezligi: $20 - 5 = 15$ km/soat.</li><li>$t = 15 : 15 = 1$ soat.</li></ol>`,
      a: String.raw`1 soatda`
    },
    {
      q: String.raw`Kater xususiy tezligi 20 km/soat, daryo oqimining tezligi 4 km/soat. Kater oqim bo'yicha 48 km suzib, orqaga qaytdi. Butun yo'lga qancha vaqt ketdi va o'rtacha tezlik qancha?`,
      steps: String.raw`<ol class="steps"><li>Oqim bo'yicha: $48 : (20 + 4) = 2$ soat.</li><li>Oqimga qarshi: $48 : (20 - 4) = 3$ soat.</li><li>Jami: 5 soat, 96 km; $v_{\text{o'rt}} = 96 : 5 = 19{,}2$ km/soat (20 emas!).</li></ol>`,
      a: String.raw`5 soat; $19{,}2$ km/soat`
    },
    {
      q: String.raw`Avtomobil 150 km ni 50 km/soat tezlik bilan, keyingi 150 km ni 75 km/soat tezlik bilan bosdi. O'rtacha tezlikni toping.`,
      steps: String.raw`<ol class="steps"><li>Vaqtlar: $150 : 50 = 3$ soat, $150 : 75 = 2$ soat.</li><li>Jami: 300 km, 5 soat.</li><li>$v_{\text{o'rt}} = 300 : 5 = 60$ km/soat (o'rta arifmetik $62{,}5$ — noto'g'ri).</li></ol>`,
      a: String.raw`60 km/soat`
    },
    {
      q: String.raw`Sayyoh 6 soat yo'l yurdi. Diagrammada vaqtning taqsimoti ko'rsatilgan: $\frac{1}{2}$ qismi velosipedda (16 km/soat), $\frac{1}{3}$ qismi piyoda (5 km/soat), qolgani avtobusda (50 km/soat). Sayyoh jami qancha yo'l bosdi va o'rtacha tezligi qancha?`,
      steps: String.raw`<ol class="steps"><li>Vaqtlar: $\frac{1}{2} \cdot 6 = 3$ soat, $\frac{1}{3} \cdot 6 = 2$ soat, qolgani $6 - 3 - 2 = 1$ soat.</li><li>Masofalar: $16 \cdot 3 = 48$, $5 \cdot 2 = 10$, $50 \cdot 1 = 50$; jami $108$ km.</li><li>$v_{\text{o'rt}} = 108 : 6 = 18$ km/soat.</li></ol>`,
      a: String.raw`108 km; 18 km/soat`
    }
  ],
  homework: [
    { q: String.raw`Doiraviy diagrammada fermadagi 240 ta hayvon ko'rsatilgan: tovuq — 120, qo'y — 60, sigir — 36, echki — 24. Tovuqlar barcha hayvonlarning qancha qismini tashkil qiladi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/2", "0,5"] },
    { q: String.raw`Doiraviy diagrammada fermadagi 240 ta hayvon ko'rsatilgan: tovuq — 120, qo'y — 60, sigir — 36, echki — 24. Sigirlar necha foizni tashkil qiladi? (Javobni son bilan yozing.)`, a: ["15", "15%"] },
    { q: String.raw`Doiraviy diagrammada fermadagi 240 ta hayvon ko'rsatilgan: tovuq — 120, qo'y — 60, sigir — 36, echki — 24. Qo'ylar sektorining burchagi necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Doiraviy diagrammada fermadagi 240 ta hayvon ko'rsatilgan: tovuq — 120, qo'y — 60, sigir — 36, echki — 24. Echkilar sektorining burchagi necha gradus?`, a: ["36", "36°"] },
    { q: String.raw`Diagrammada 160 o'quvchining sevimli fani ko'rsatilgan: matematika — $\frac{3}{8}$, ona tili — $\frac{1}{4}$, ingliz tili — $\frac{1}{5}$, qolganlari tarix. Tarixni yoqtiradiganlar qancha qismni tashkil qiladi? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["7/40", "0,175"], hint: String.raw`Kasrlarni 40 maxrajga keltirib, 1 dan ayiring.` },
    { q: String.raw`Diagrammada 160 o'quvchining sevimli fani ko'rsatilgan: matematika — $\frac{3}{8}$, ona tili — $\frac{1}{4}$, ingliz tili — $\frac{1}{5}$, qolganlari tarix. Tarixni necha o'quvchi yoqtiradi?`, a: ["28"] },
    { q: String.raw`Diagrammada 160 o'quvchining sevimli fani ko'rsatilgan: matematika — $\frac{3}{8}$, ona tili — $\frac{1}{4}$, ingliz tili — $\frac{1}{5}$, qolganlari tarix. Matematikani yoqtiradiganlar ingliz tilini yoqtiradiganlardan nechtaga ko'p?`, a: ["28"] },
    { q: String.raw`So'rovnomada 800 kishi yangiliklarni qayerdan bilishini aytdi: televizor — $35\%$, internet — $45\%$, radio — $8\%$, qolganlari gazeta. Necha foiz kishi gazetadan biladi? (Javobni son bilan yozing.)`, a: ["12", "12%"] },
    { q: String.raw`So'rovnomada 800 kishi yangiliklarni qayerdan bilishini aytdi: televizor — $35\%$, internet — $45\%$, radio — $8\%$, qolganlari gazeta. Necha kishi internetdan biladi?`, a: ["360"] },
    { q: String.raw`So'rovnomada 800 kishi yangiliklarni qayerdan bilishini aytdi: televizor — $35\%$, internet — $45\%$, radio — $8\%$, qolganlari gazeta. Televizor va gazetadan biladiganlar jami necha kishi?`, a: ["376"] },
    { q: String.raw`Doiraviy diagrammadagi sektor burchagi $120^\circ$. Bu sektor butunning qancha qismini tashkil qiladi? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/3"] },
    { q: String.raw`Sektor burchagi $18^\circ$. Bu necha foiz? (Javobni son bilan yozing.)`, a: ["5", "5%"] },
    { q: String.raw`Sektor $25\%$ ni bildiradi. Uning burchagi necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Sektor $35\%$ ni bildiradi. Uning burchagi necha gradus?`, a: ["126", "126°"], hint: String.raw`$1\%$ ga $3{,}6^\circ$ to'g'ri keladi.` },
    { q: String.raw`Diagramma uchta sektordan iborat. Ikkitasining burchaklari $150^\circ$ va $125^\circ$. Uchinchi sektorning burchagi necha gradus?`, a: ["85", "85°"] },
    { q: String.raw`Diagrammadagi $45^\circ$ li sektor 30 kishini bildiradi. Diagrammada jami necha kishi tasvirlangan?`, a: ["240"] },
    { q: String.raw`Diagrammadagi $20\%$ li sektor 64 ta kitobni bildiradi. Jami nechta kitob bor?`, a: ["320"] },
    { q: String.raw`Oila byudjeti diagrammasida oziq-ovqat sektori $\frac{1}{3}$ qism bo'lib, 1 200 000 so'mni bildiradi. Jami byudjet necha so'm? (Javobni bo'shliqsiz son bilan yozing.)`, a: ["3600000", "3600000 so'm"] },
    { q: String.raw`Diagrammada Lola 480 000 so'mni qanday sarflagani ko'rsatilgan: kitoblarga — $\frac{1}{2}$, yegulikka — $\frac{1}{8}$, qolgani o'quv qurollariga. O'quv qurollariga necha so'm sarflangan? (Javobni bo'shliqsiz son bilan yozing.)`, a: ["180000", "180000 so'm"] },
    { q: String.raw`Diagrammada Bekzod sutkani (24 soatni) qanday o'tkazgani ko'rsatilgan: uyqu — $\frac{3}{8}$, maktab — $\frac{1}{4}$, uy vazifasi — $\frac{1}{12}$, qolgani boshqa ishlar. Boshqa ishlarga necha soat ketgan?`, a: ["7", "7 soat"] },
    { q: String.raw`Diagrammada maktabga piyoda boradiganlar $40\%$, avtobusda boradiganlar $16\%$. Piyoda boradiganlar avtobusda boradiganlardan necha marta ko'p?`, a: ["2,5", "2.5"] },
    { q: String.raw`A guruhda 50 kishi bor, ularning $36\%$ i shaxmat o'ynaydi. B guruhda 75 kishi bor, ularning $28\%$ i shaxmat o'ynaydi. Ikki guruhdagi shaxmatchilar soni necha kishiga farq qiladi?`, a: ["3"], hint: String.raw`Avval har bir guruhdagi shaxmatchilar sonini toping.` },
    { q: String.raw`Doiraviy diagramma sektorlarida $40\%$, $35\%$ va $30\%$ yozilgan. Bunday diagramma to'g'ri bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Poyezd 4 soatda 312 km yo'l bosdi. Uning tezligi necha km/soat?`, a: ["78", "78 km/soat"] },
    { q: String.raw`Piyoda 5 km/soat tezlik bilan 2,4 soat yurdi. U necha km yo'l bosdi?`, a: ["12", "12 km"] },
    { q: String.raw`Velosipedchi 18 km/soat tezlik bilan 45 km yo'l bosdi. Bunga necha soat ketdi? (Javobni soatda yozing.)`, a: ["2,5", "2.5", "2,5 soat"] },
    { q: String.raw`Avtomobil 45 km/soat tezlik bilan 1 soat 20 minut yurdi. U necha km yo'l bosdi?`, a: ["60", "60 km"], hint: String.raw`20 minut — soatning qancha qismi?` },
    { q: String.raw`Orasidagi masofa 350 km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab 65 km/soat va 75 km/soat tezlikli ikki avtomobil chiqdi. Ular necha soatdan keyin uchrashadi? (Javobni soatda yozing.)`, a: ["2,5", "2.5", "2,5 soat"] },
    { q: String.raw`Ikki avtomobil bir vaqtda bir-biriga qarab yo'lga chiqdi va 3 soatdan keyin uchrashdi. Ularning tezliklari 48 km/soat va 52 km/soat bo'lsa, boshlang'ich masofa necha km bo'lgan?`, a: ["300", "300 km"] },
    { q: String.raw`Ikki piyoda bir nuqtadan qarama-qarshi tomonga 12 km/soat va 15 km/soat tezlik bilan yugurib ketdi. 4 soatdan keyin ular orasidagi masofa necha km bo'ladi?`, a: ["108", "108 km"] },
    { q: String.raw`Mototsiklchi oldida 30 km masofada avtobus ketmoqda. Mototsiklchi tezligi 70 km/soat, avtobus tezligi 55 km/soat (bir tomonga). Mototsiklchi avtobusni necha soatda quvib yetadi?`, a: ["2", "2 soat"] },
    { q: String.raw`Ikki avtomobil bir nuqtadan bir tomonga 60 km/soat va 45 km/soat tezlik bilan bir vaqtda yo'lga chiqdi. Necha soatdan keyin ular orasidagi masofa 45 km bo'ladi?`, a: ["3", "3 soat"] },
    { q: String.raw`Qayiqning xususiy tezligi 22 km/soat, daryo oqimi tezligi 3 km/soat. Qayiq oqim bo'yicha 3 soatda necha km suzadi?`, a: ["75", "75 km"] },
    { q: String.raw`Qayiqning xususiy tezligi 22 km/soat, daryo oqimi tezligi 3 km/soat. Qayiq oqimga qarshi 57 km ni necha soatda suzadi?`, a: ["3", "3 soat"] },
    { q: String.raw`Kater oqim bo'yicha 24 km/soat, oqimga qarshi 18 km/soat tezlik bilan suzadi. Daryo oqimining tezligi necha km/soat?`, a: ["3", "3 km/soat"], hint: String.raw`Ikki tezlik farqi oqim tezligining ikki baravariga teng.` },
    { q: String.raw`Avtomobil 120 km ni 60 km/soat tezlik bilan, keyingi 120 km ni 40 km/soat tezlik bilan bosdi. Butun yo'ldagi o'rtacha tezlik necha km/soat?`, a: ["48", "48 km/soat"], hint: String.raw`O'rtacha tezlik — jami masofa : jami vaqt.` },
    { q: String.raw`★ Sayohat yo'li 480 km. Diagrammada ko'rsatilishicha, yo'lning $\frac{5}{8}$ qismi poyezdda (75 km/soat), $\frac{1}{4}$ qismi avtobusda (60 km/soat), qolgani taksida (30 km/soat) bosilgan. Butun yo'ldagi o'rtacha tezlik necha km/soat?`, a: ["60", "60 km/soat"] },
    { q: String.raw`★ Ikki velosipedchi orasidagi 36 km masofadan bir vaqtda bir-biriga qarab 10 km/soat va 8 km/soat tezlik bilan yo'lga chiqdi. Birinchisining burnidan pashsha 15 km/soat tezlik bilan ikkinchisiga uchdi, unga yetgach orqaga qaytdi va shunday qilib velosipedchilar uchrashguncha uchib yurdi. Pashsha jami necha km uchdi?`, a: ["30", "30 km"], hint: String.raw`Pashsha qancha vaqt uchganini toping.` },
    { q: String.raw`★ Qayiq ikki pristan orasidagi masofani oqim bo'yicha 3 soatda, oqimga qarshi 4 soatda suzib o'tadi. Daryo oqimining tezligi 2 km/soat. Qayiqning xususiy tezligi necha km/soat?`, a: ["14", "14 km/soat"], hint: String.raw`Ikki yo'nalishda masofa bir xil: $3(v + 2) = 4(v - 2)$.` },
    { q: String.raw`★ Avtomobil 6 soat yurdi. Vaqt diagrammasiga ko'ra, vaqtning $\frac{1}{2}$ qismida tezlik 80 km/soat, $\frac{1}{3}$ qismida 60 km/soat, qolgan vaqtda 40 km/soat bo'lgan. Avtomobil jami necha km yo'l bosgan?`, a: ["400", "400 km"] }
  ],
  test: [
    {
      q: String.raw`Doiraviy diagrammadagi barcha sektorlar burchaklarining yig'indisi nechaga teng?`,
      o: [String.raw`$100^\circ$`, String.raw`$180^\circ$`, String.raw`$360^\circ$`, String.raw`$400^\circ$`],
      c: 2,
      e: String.raw`Butun doira $360^\circ$ ni tashkil qiladi. $100$ — foizlar yig'indisi, gradus emas.`
    },
    {
      q: String.raw`Sektor burchagi $90^\circ$. Bu sektor butunning qancha qismi?`,
      o: [String.raw`$\frac{1}{9}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{2}$`],
      c: 1,
      e: String.raw`$\frac{90}{360} = \frac{1}{4}$. $\frac{1}{9}$ — 90 ni 10 ga bo'lishdan kelib chiqadigan xato.`
    },
    {
      q: String.raw`Diagrammada 300 o'quvchidan $20\%$ i velosipedda kelishi ko'rsatilgan. Necha o'quvchi velosipedda keladi?`,
      o: [String.raw`$60$`, String.raw`$15$`, String.raw`$20$`, String.raw`$150$`],
      c: 0,
      e: String.raw`$\frac{20}{100} \cdot 300 = 60$.`
    },
    {
      q: String.raw`Sektor $40\%$ ni bildiradi. Uning burchagi qancha?`,
      o: [String.raw`$40^\circ$`, String.raw`$144^\circ$`, String.raw`$140^\circ$`, String.raw`$160^\circ$`],
      c: 1,
      e: String.raw`$0{,}4 \cdot 360^\circ = 144^\circ$. Foiz va gradus bir xil narsa emas.`
    },
    {
      q: String.raw`240 kishining $\frac{1}{3}$ qismi choy, $\frac{1}{4}$ qismi sharbat, qolganlari suv tanladi. Necha kishi suv tanlagan?`,
      o: [String.raw`$60$`, String.raw`$80$`, String.raw`$140$`, String.raw`$100$`],
      c: 3,
      e: String.raw`$1 - \frac{1}{3} - \frac{1}{4} = \frac{5}{12}$; $\frac{5}{12} \cdot 240 = 100$. $140$ — choy va sharbat tanlaganlar soni.`
    },
    {
      q: String.raw`Diagrammadagi $60^\circ$ li sektor 45 kishini bildiradi. Jami necha kishi?`,
      o: [String.raw`$270$`, String.raw`$105$`, String.raw`$225$`, String.raw`$2700$`],
      c: 0,
      e: String.raw`$\frac{60}{360} = \frac{1}{6}$; $45 : \frac{1}{6} = 45 \cdot 6 = 270$.`
    },
    {
      q: String.raw`Velosipedchi 15 km/soat tezlik bilan yo'lga chiqdi. 2 soatdan keyin o'sha joydan uning ortidan mototsiklchi 45 km/soat tezlik bilan chiqdi. Mototsiklchi velosipedchini necha soatda quvib yetadi?`,
      o: [String.raw`$0{,}5$ soat`, String.raw`$1$ soat`, String.raw`$1{,}5$ soat`, String.raw`$2$ soat`],
      c: 1,
      e: String.raw`Oradagi masofa $15 \cdot 2 = 30$ km, yaqinlashish tezligi $45 - 15 = 30$ km/soat, $t = 30 : 30 = 1$ soat. $0{,}5$ — tezliklarni qo'shib yuborish xatosi.`
    },
    {
      q: String.raw`Velosipedchi 60 km ni 30 km/soat tezlik bilan, keyingi 60 km ni 60 km/soat tezlik bilan bosdi. O'rtacha tezlik qancha?`,
      o: [String.raw`$45$ km/soat`, String.raw`$50$ km/soat`, String.raw`$42$ km/soat`, String.raw`$40$ km/soat`],
      c: 3,
      e: String.raw`Vaqt: $2 + 1 = 3$ soat, masofa $120$ km; $120 : 3 = 40$ km/soat. $45$ — o'rta arifmetik, bu xato.`
    },
    {
      q: String.raw`Qayiqning xususiy tezligi 16 km/soat, oqim tezligi 4 km/soat. Qayiq oqim bo'yicha 60 km suzib, orqaga qaytdi. Butun yo'lga qancha vaqt ketdi?`,
      o: [String.raw`$7{,}5$ soat`, String.raw`$6$ soat`, String.raw`$8$ soat`, String.raw`$10$ soat`],
      c: 2,
      e: String.raw`$60 : 20 = 3$ soat, $60 : 12 = 5$ soat, jami $8$ soat. $7{,}5$ — oqimni hisobga olmaslik xatosi.`
    },
    {
      q: String.raw`900 km yo'lning $\frac{2}{3}$ qismi samolyotda (600 km/soat), qolgani avtobusda (60 km/soat) bosildi. Butun yo'ldagi o'rtacha tezlik qancha?`,
      o: [String.raw`$330$ km/soat`, String.raw`$150$ km/soat`, String.raw`$180$ km/soat`, String.raw`$300$ km/soat`],
      c: 1,
      e: String.raw`Samolyot: $600$ km, $1$ soat; avtobus: $300$ km, $5$ soat. $900 : 6 = 150$ km/soat. $330$ — tezliklarning o'rta arifmetigi.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Doiraviy diagrammalardagi ma'lumotlarni o'qish va talqin qilish\" mavzusi, 57–66-betlar.",
    "Matematika darsligi, 2-qism (M6-2) — tezlik, masofa, vaqt; o'rtacha tezlik; ikki jism harakati mavzulari, 4–25-betlar.",
    "W. Playfair. \"The Statistical Breviary\". London, 1801.",
    "E. R. Tufte. \"The Visual Display of Quantitative Information\". Graphics Press, 1983.",
    "Encyclopaedia Britannica: \"Florence Nightingale\" maqolasi."
  ]
};
