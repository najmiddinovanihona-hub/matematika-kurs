// 23-dars: Tezlik, masofa, vaqt
export default {
  n: 23,
  title: "Tezlik, masofa, vaqt",
  book: "M6-2, 4–7",
  goals: [
    "Bu darsdan keyin siz tezlik nima ekanini tushuntira olasiz va \"60 km/soat\", \"5 m/s\", \"250 m/min\" kabi yozuvlarni to'g'ri o'qiy olasiz.",
    "Bu darsdan keyin siz masofa va vaqt berilganda tezlikni ($v = s : t$), tezlik va vaqt berilganda masofani ($s = v \\cdot t$), masofa va tezlik berilganda vaqtni ($t = s : v$) topa olasiz.",
    "Bu darsdan keyin siz tezlik birliklarini bir-biriga aylantira olasiz: km/soat ↔ m/s, minutlarni soatning ulushiga.",
    "Bu darsdan keyin siz masofa–vaqt grafigini o'qiy olasiz va grafikdan tezlikni topa olasiz.",
    "Bu darsdan keyin siz harakatga doir hayotiy masalalarni (yo'lga chiqish va yetib kelish vaqti, tezlik chegarasi, tovush tezligi) mustaqil yecha olasiz."
  ],
  theory: String.raw`
<h3>Tezlik — vaqt birligi ichida bosib o'tilgan masofa</h3>
<p>Bu darsdan yangi bosqich — "Tezlik va diagrammalar" boshlanadi. Har kuni biz harakatni ko'ramiz: avtobus bekatdan jo'naydi, velosipedchi yonimizdan o'tib ketadi, to'p maydonda dumalaydi. Ulardan qaysi biri tezroq? "Tez" va "sekin" so'zlari aniq emas. Matematikada harakatning tezligini <b>son</b> bilan ifodalaymiz.</p>
<p>Avtomobil har soatda 70 km yo'l bosadi deylik. Shunda biz: "Avtomobilning tezligi <b>70 kilometr soatiga</b>" deymiz va qisqacha <b>70 km/soat</b> deb yozamiz. Kitoblarda va yo'l belgilarida bu birlik <b>km/h</b> ko'rinishida ham uchraydi (h — inglizcha <i>hour</i>, ya'ni soat). Ikkala yozuv bir xil ma'noni bildiradi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Tezlik</b> — vaqt birligi ichida (1 soatda, 1 minutda, 1 sekundda) bosib o'tilgan masofa. Masalan, "tezlik 70 km/soat" degani — "har 1 soatda 70 km yo'l bosiladi".</div>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Avtomobil 1 soatda 70 km, yuk mashinasi 1 soatda 50 km yo'l bosadi">
<line x1="40" y1="60" x2="520" y2="60" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="130" x2="520" y2="130" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="50" x2="40" y2="70" stroke="currentColor" stroke-width="2"/>
<line x1="460" y1="50" x2="460" y2="70" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="120" x2="40" y2="140" stroke="currentColor" stroke-width="2"/>
<line x1="340" y1="120" x2="340" y2="140" stroke="currentColor" stroke-width="2"/>
<rect x="40" y="52" width="420" height="16" rx="4" fill="var(--blue2)"/>
<rect x="40" y="122" width="300" height="16" rx="4" fill="var(--red)"/>
<text x="40" y="38" fill="currentColor" font-size="15" text-anchor="middle">0 km</text>
<text x="460" y="38" fill="currentColor" font-size="15" text-anchor="middle">70 km</text>
<text x="40" y="162" fill="currentColor" font-size="15" text-anchor="middle">0 km</text>
<text x="340" y="162" fill="currentColor" font-size="15" text-anchor="middle">50 km</text>
<text x="250" y="96" fill="currentColor" font-size="16" text-anchor="middle">1 soatda: yengil mashina — 70 km, yuk mashinasi — 50 km</text>
</svg><figcaption>Bir xil vaqtda (1 soatda) ko'proq yo'l bosgan mashina tezroq: 70 km/soat &gt; 50 km/soat.</figcaption></figure>
<p>Shakldan ko'rinib turibdi: ikkala mashina bir xil vaqt — 1 soat harakatlandi, lekin yengil mashina ko'proq yo'l bosdi. Demak, uning tezligi kattaroq. <b>Tezliklarni solishtirish — bir xil vaqtda bosib o'tilgan masofalarni solishtirishdir.</b> 3 soatda farq yanada aniq ko'rinadi: yengil mashina $70 \cdot 3 = 210$ km, yuk mashinasi $50 \cdot 3 = 150$ km yuradi, farq 60 km.</p>
<div class="box tip"><b>Eslab qoling.</b> Tezlik yozuvi ikki qismdan iborat: <b>son</b> va <b>birlik</b>. Birlikdagi kasr chizig'i "/" "har bir" degan ma'noni beradi: km/soat — "har soatda necha km", m/s — "har sekundda necha metr", m/min — "har minutda necha metr".</div>

<h3>Tezlik turli birliklarda o'lchanadi</h3>
<p>Mashina yoki poyezd uchun km/soat qulay. Lekin sekin yoki qisqa harakatlar uchun boshqa birliklar ishlatiladi:</p>
<ul>
<li>To'p yo'lak bo'ylab 1 sekundda 2 m dumalaydi — uning tezligi <b>2 m/s</b> (metr sekundiga).</li>
<li>Tanga polda 1 sekundda 10 sm dumalaydi — uning tezligi <b>10 sm/s</b> (santimetr sekundiga).</li>
<li>Sportchi 1 minutda 250 m yuguradi — uning tezligi <b>250 m/min</b> (metr minutiga).</li>
<li>Jamila 1 minutda 30 m yuradi — uning tezligi <b>30 m/min</b>; Jamol velosipedda 1 soatda 30 km yuradi — uning tezligi <b>30 km/soat</b>.</li>
</ul>
<table class="tbl">
<tr><th>Kim yoki nima</th><th>Bosib o'tilgan yo'l</th><th>Vaqt</th><th>Tezlik</th></tr>
<tr><td>To'p</td><td>2 m</td><td>1 s</td><td>2 m/s</td></tr>
<tr><td>Tanga</td><td>10 sm</td><td>1 s</td><td>10 sm/s</td></tr>
<tr><td>Sportchi</td><td>250 m</td><td>1 min</td><td>250 m/min</td></tr>
<tr><td>Yengil mashina</td><td>90 km</td><td>1 soat</td><td>90 km/soat</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat sonlarni solishtirish mumkin emas! <b>20 m/s</b> va <b>20 m/min</b> — butunlay boshqa tezliklar: birinchisida 1 minutda (60 sekundda) $20 \cdot 60 = 1200$ m yo'l bosiladi, ikkinchisida esa atigi 20 m. Xuddi shunday, 50 m/s tezlik 50 sm/s tezlikdan 100 marta katta, chunki 1 m = 100 sm. Tezliklarni solishtirishdan oldin ularni <b>bir xil birlikka</b> keltiring.</div>
<p>Tanga va to'pni solishtiraylik: to'p 1 sekundda 2 m = 200 sm, tanga esa 10 sm dumalaydi. Demak, to'p tangadan $200 : 10 = 20$ marta tezroq.</p>

<h3>Tezlikni topish: masofani vaqtga bo'lamiz</h3>
<p>Ko'pincha 1 soatda (yoki 1 sekundda) bosib o'tilgan yo'l to'g'ridan-to'g'ri aytilmaydi. Masalan: "Yuk mashinasi 165 km ni 3 soatda bosib o'tadi". Uning tezligini topish uchun 1 soatga qancha yo'l to'g'ri kelishini topamiz. Harakat bir tekis bo'lsa, 3 soatning har biriga bir xil yo'l to'g'ri keladi.</p>
<div class="box rule"><b>Qoida.</b> Tezlikni topish uchun bosib o'tilgan masofani shu masofaga sarflangan vaqtga bo'lamiz:
$$\text{Tezlik} = \text{masofa} : \text{vaqt}, \qquad v = s : t.$$</div>
<div class="box ex"><b>1-misol.</b> Yuk mashinasi 165 km ni 3 soatda bosib o'tadi. Uning tezligi qancha?
<ol class="steps">
<li><b>1-usul (bir birlikka keltirish).</b> 3 soatda 165 km bo'lsa, 1 soatda $165 : 3 = 55$ km.</li>
<li><b>2-usul (formula).</b> $v = s : t = 165 : 3 = 55$ km/soat.</li>
</ol>
<p><b>Javob:</b> 55 km/soat.</p></div>
<div class="box ex"><b>2-misol.</b> Maqsud 100 m masofani 20 sekundda yugurib o'tadi. Uning tezligini m/s da toping.
<ol class="steps">
<li>Masofa metrda, vaqt sekundda berilgan — tezlik m/s da chiqadi.</li>
<li>$v = 100 : 20 = 5$ m/s. Ya'ni Maqsud har sekundda 5 m yuguradi.</li>
</ol>
<p><b>Javob:</b> 5 m/s.</p></div>
<div class="box ex"><b>3-misol.</b> A shahardan B shahargacha 108 km. Yuk mashinasi bu yo'lni 2 soatda bosib o'tadi. Tezligini toping.
<ol class="steps">
<li>$v = s : t = 108 : 2 = 54$ km/soat.</li>
</ol>
<p><b>Javob:</b> 54 km/soat.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Tezlikning birligi masofa va vaqtning birligidan "yig'iladi": km va soat → km/soat; m va s → m/s; m va min → m/min; sm va s → sm/s.</div>

<h3>Masofani topish: tezlikni vaqtga ko'paytiramiz</h3>
<p>Endi teskari savol: tezlik ma'lum, harakat necha soat davom etgan — yo'l qancha? 65 km/soat tezlik "har soatda 65 km" degani. 2 soatda $65 + 65$, 3 soatda $65 + 65 + 65$ km... Bir xil sonni bir necha marta qo'shish — bu ko'paytirish.</p>
<div class="box rule"><b>Qoida.</b> Bosib o'tilgan masofani topish uchun tezlikni vaqtga ko'paytiramiz:
$$\text{Masofa} = \text{tezlik} \cdot \text{vaqt}, \qquad s = v \cdot t.$$</div>
<figure class="fig"><svg viewBox="0 0 560 150" role="img" aria-label="65 km/soat tezlikda har soatda 65 km qo'shilib boradi">
<line x1="30" y1="90" x2="540" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="82" x2="30" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="90" y1="82" x2="90" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="82" x2="150" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="210" y1="82" x2="210" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="270" y1="82" x2="270" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="330" y1="82" x2="330" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="390" y1="82" x2="390" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="450" y1="82" x2="450" y2="98" stroke="currentColor" stroke-width="2"/>
<line x1="510" y1="82" x2="510" y2="98" stroke="currentColor" stroke-width="2"/>
<path d="M30 86 Q60 50 90 86 M90 86 Q120 50 150 86 M150 86 Q180 50 210 86" fill="none" stroke="var(--blue2)" stroke-width="3"/>
<text x="60" y="52" fill="currentColor" font-size="14" text-anchor="middle">+65</text>
<text x="120" y="52" fill="currentColor" font-size="14" text-anchor="middle">+65</text>
<text x="180" y="52" fill="currentColor" font-size="14" text-anchor="middle">+65</text>
<text x="30" y="118" fill="currentColor" font-size="14" text-anchor="middle">0</text>
<text x="90" y="118" fill="currentColor" font-size="14" text-anchor="middle">1</text>
<text x="150" y="118" fill="currentColor" font-size="14" text-anchor="middle">2</text>
<text x="210" y="118" fill="var(--red)" font-size="14" text-anchor="middle">3</text>
<text x="270" y="118" fill="currentColor" font-size="14" text-anchor="middle">4</text>
<text x="330" y="118" fill="currentColor" font-size="14" text-anchor="middle">5</text>
<text x="390" y="118" fill="currentColor" font-size="14" text-anchor="middle">6</text>
<text x="450" y="118" fill="currentColor" font-size="14" text-anchor="middle">7</text>
<text x="510" y="118" fill="var(--red)" font-size="14" text-anchor="middle">8</text>
<text x="545" y="118" fill="currentColor" font-size="14">soat</text>
<text x="210" y="140" fill="var(--red)" font-size="14" text-anchor="middle">195 km</text>
<text x="510" y="140" fill="var(--red)" font-size="14" text-anchor="middle">520 km</text>
</svg><figcaption>Har soatda 65 km qo'shiladi: 3 soatda $65 \cdot 3 = 195$ km, 8 soatda $65 \cdot 8 = 520$ km.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Tohir amaki mashinani 65 km/soat tezlikda haydamoqda. U shu tezlikda a) 3 soatda; b) 8 soatda qancha masofani bosib o'tadi?
<ol class="steps">
<li>a) $s = v \cdot t = 65 \cdot 3 = 195$ km.</li>
<li>b) $s = 65 \cdot 8 = 520$ km.</li>
</ol>
<p><b>Javob:</b> a) 195 km; b) 520 km.</p></div>
<div class="box ex"><b>5-misol.</b> O'yinchoq mashina 6 sm/s tezlik bilan harakatlanadi. U 5 sekundda qancha yo'l bosadi?
<ol class="steps">
<li>$s = 6 \cdot 5 = 30$ sm.</li>
</ol>
<p><b>Javob:</b> 30 sm.</p></div>
<div class="box ex"><b>6-misol.</b> Jamshid velosipedni 450 m/min tezlik bilan haydadi. U 30 minutda necha kilometr yo'l bosadi?
<ol class="steps">
<li>Tezlik m/min da, vaqt minutda — birliklar mos keladi: $s = 450 \cdot 30 = 13\,500$ m.</li>
<li>Kilometrga o'tkazamiz: $1$ km $= 1000$ m, shuning uchun $13\,500$ m $= 13{,}5$ km.</li>
</ol>
<p><b>Javob:</b> 13,5 km.</p></div>

<h3>Vaqtni topish: masofani tezlikka bo'lamiz</h3>
<p>Uchinchi savol: yo'l qancha, tezlik qancha — yo'lga qancha vaqt ketadi? Avtobus tezligi 70 km/soat bo'lsa, u har soatda 70 km yuradi. 140 km da nechta "70 km" bor? Ikkita. Demak, 2 soat kerak.</p>
<div class="box rule"><b>Qoida.</b> Vaqtni topish uchun masofani tezlikka bo'lamiz:
$$\text{Vaqt} = \text{masofa} : \text{tezlik}, \qquad t = s : v.$$</div>
<div class="box ex"><b>7-misol.</b> Poyezd 240 km masofani 80 km/soat tezlik bilan bosib o'tdi. Poyezd qancha vaqt yurgan?
<ol class="steps">
<li><b>1-usul.</b> 1 soatda 80 km; 240 km da "80 km" lar soni: $240 : 80 = 3$.</li>
<li><b>2-usul.</b> $t = s : v = 240 : 80 = 3$ soat.</li>
</ol>
<p><b>Javob:</b> 3 soat.</p></div>
<div class="box ex"><b>8-misol.</b> Islom aka mashinada 51 km/soat tezlik bilan harakatlansa, X shahardan Y shahargacha bo'lgan 153 km ni qancha vaqtda bosib o'tadi?
<ol class="steps">
<li>$t = 153 : 51 = 3$ soat.</li>
</ol>
<p><b>Javob:</b> 3 soat.</p></div>
<div class="box ex"><b>9-misol.</b> Avtobus soat 9:00 da A shahardan jo'nab, 280 km uzoqlikdagi B shaharga 70 km/soat tezlikda bordi. U soat nechada yetib keldi?
<ol class="steps">
<li>Yo'l vaqti: $t = 280 : 70 = 4$ soat.</li>
<li>Jo'nash vaqtiga qo'shamiz: $9:00 + 4$ soat $= 13:00$.</li>
</ol>
<p><b>Javob:</b> soat 13:00 da.</p></div>

<h3>Uchburchak usuli: bitta rasmda uchta formula</h3>
<p>Uchta formula bitta bog'lanishdan kelib chiqadi: <b>masofa = tezlik · vaqt</b>. Qolgan ikkitasi — shu tenglikdan bo'lish yordamida olinadi (xuddi $12 = 3 \cdot 4$ bo'lsa, $3 = 12 : 4$ va $4 = 12 : 3$ bo'lgani kabi). Eslab qolish uchun quyidagi uchburchakdan foydalaning: yuqorida <b>M</b> (masofa), pastda <b>T</b> (tezlik) va <b>V</b> (vaqt).</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Masofa, tezlik, vaqt uchburchagi">
<polygon points="150,20 40,200 260,200" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="88" y1="120" x2="212" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="120" x2="150" y2="200" stroke="currentColor" stroke-width="2"/>
<text x="150" y="98" fill="var(--red)" font-size="30" font-weight="700" text-anchor="middle">M</text>
<text x="112" y="175" fill="var(--blue2)" font-size="30" font-weight="700" text-anchor="middle">T</text>
<text x="188" y="175" fill="currentColor" font-size="30" font-weight="700" text-anchor="middle">V</text>
<text x="300" y="60" fill="currentColor" font-size="17">M = T · V</text>
<text x="300" y="110" fill="currentColor" font-size="17">T = M : V</text>
<text x="300" y="160" fill="currentColor" font-size="17">V = M : T</text>
<text x="300" y="205" fill="currentColor" font-size="14">Topiladigan harfni yoping — qolgani formula</text>
</svg><figcaption>M ni yopsangiz T va V yonma-yon — ko'paytiriladi; T yoki V ni yopsangiz, M ustda — bo'linadi.</figcaption></figure>
<p>Fizika va ko'p kitoblarda bu kattaliklar lotincha harflar bilan belgilanadi: $s$ — masofa (yo'l), $v$ — tezlik (lotincha <i>velocitas</i>), $t$ — vaqt (lotincha <i>tempus</i>). Shunda formulalar shunday ko'rinadi:</p>
<table class="tbl">
<tr><th>Nima topiladi</th><th>So'z bilan</th><th>Harflar bilan</th></tr>
<tr><td>Tezlik</td><td>masofa : vaqt</td><td>$v = s : t$</td></tr>
<tr><td>Masofa</td><td>tezlik · vaqt</td><td>$s = v \cdot t$</td></tr>
<tr><td>Vaqt</td><td>masofa : tezlik</td><td>$t = s : v$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Javobni tekshirish oson: topilgan qiymatni boshqa formulaga qo'ying. Masalan, 165 km, 3 soat, 55 km/soat bo'lsa, $55 \cdot 3 = 165$ — to'g'ri!</div>

<h3>Birliklarni moslash — eng muhim ehtiyotkorlik</h3>
<p>Formulaga qo'yishdan oldin birliklar <b>bir-biriga mos</b> bo'lishi shart: tezlik km/soat da bo'lsa, vaqt soatda, masofa kilometrda bo'lsin. Tezlik m/s da bo'lsa — vaqt sekundda, masofa metrda.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Mashina 60 km/soat tezlikda 20 minut yurdi. Qancha yo'l bosdi?" Noto'g'ri yechim: $60 \cdot 20 = 1200$ km (20 minutda 1200 km — bu hatto samolyot uchun ham imkonsiz!). To'g'ri: 20 minut $= \frac{20}{60} = \frac{1}{3}$ soat, $s = 60 \cdot \frac{1}{3} = 20$ km.</div>
<p><b>Minutlarni soatga o'tkazish.</b> 1 soat = 60 minut, shuning uchun $m$ minut $= \frac{m}{60}$ soat. Eng ko'p uchraydiganlarini yodlab oling:</p>
<table class="tbl">
<tr><th>Minut</th><th>6</th><th>12</th><th>15</th><th>20</th><th>30</th><th>40</th><th>45</th><th>90</th></tr>
<tr><td>Soat (kasr)</td><td>$\frac{1}{10}$</td><td>$\frac{1}{5}$</td><td>$\frac{1}{4}$</td><td>$\frac{1}{3}$</td><td>$\frac{1}{2}$</td><td>$\frac{2}{3}$</td><td>$\frac{3}{4}$</td><td>$\frac{3}{2}$</td></tr>
<tr><td>Soat (o'nli kasr)</td><td>0,1</td><td>0,2</td><td>0,25</td><td>0,333…</td><td>0,5</td><td>0,666…</td><td>0,75</td><td>1,5</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 2,5 soat — bu 2 soat 50 minut <b>emas</b>! 0,5 soat = 30 minut, demak 2,5 soat = 2 soat 30 minut. Xuddi shunday, 1,2 soat = 1 soat 12 minut ($0{,}2 \cdot 60 = 12$).</div>
<p><b>km/soat va m/s.</b> 1 km = 1000 m, 1 soat = 3600 s. Shuning uchun:
$$36 \text{ km/soat} = \frac{36\,000 \text{ m}}{3600 \text{ s}} = 10 \text{ m/s}, \qquad 1 \text{ m/s} = 3{,}6 \text{ km/soat}.$$</p>
<div class="box rule"><b>Qoida.</b> km/soat dan m/s ga o'tish uchun <b>3,6 ga bo'lamiz</b>; m/s dan km/soat ga o'tish uchun <b>3,6 ga ko'paytiramiz</b>. Masalan: $72$ km/soat $= 72 : 3{,}6 = 20$ m/s; $15$ m/s $= 15 \cdot 3{,}6 = 54$ km/soat.</div>
<div class="box ex"><b>10-misol.</b> Velosipedchi 20 minutda 7 km yo'l bosdi. Uning tezligini km/soat da toping.
<ol class="steps">
<li>Vaqtni soatga o'tkazamiz: 20 min $= \frac{1}{3}$ soat.</li>
<li>$v = 7 : \frac{1}{3} = 7 \cdot 3 = 21$ km/soat. (Boshqacha: 20 minutda 7 km bo'lsa, 60 minutda 3 marta ko'p — 21 km.)</li>
</ol>
<p><b>Javob:</b> 21 km/soat.</p></div>
<div class="box ex"><b>11-misol.</b> Qaysi biri tezroq: 20 m/s yoki 60 km/soat?
<ol class="steps">
<li>Bir xil birlikka keltiramiz: $20$ m/s $= 20 \cdot 3{,}6 = 72$ km/soat.</li>
<li>$72 \gt 60$.</li>
</ol>
<p><b>Javob:</b> 20 m/s tezroq (bu 72 km/soat).</p></div>

<h3>Masofa–vaqt grafigi: tezlikni ko'z bilan ko'rish</h3>
<p>Harakatni grafikda tasvirlash mumkin: gorizontal o'qqa vaqtni, vertikal o'qqa bosib o'tilgan masofani qo'yamiz. Tezlik o'zgarmas bo'lsa, har soatda masofa bir xil miqdorga oshadi va nuqtalar <b>to'g'ri chiziq</b> ustida yotadi.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Ikki mashinaning masofa–vaqt grafigi">
<line x1="60" y1="260" x2="520" y2="260" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="260" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
<line x1="160" y1="260" x2="160" y2="20" stroke="var(--line)" stroke-width="1"/>
<line x1="260" y1="260" x2="260" y2="20" stroke="var(--line)" stroke-width="1"/>
<line x1="360" y1="260" x2="360" y2="20" stroke="var(--line)" stroke-width="1"/>
<line x1="460" y1="260" x2="460" y2="20" stroke="var(--line)" stroke-width="1"/>
<line x1="60" y1="200" x2="520" y2="200" stroke="var(--line)" stroke-width="1"/>
<line x1="60" y1="140" x2="520" y2="140" stroke="var(--line)" stroke-width="1"/>
<line x1="60" y1="80" x2="520" y2="80" stroke="var(--line)" stroke-width="1"/>
<line x1="60" y1="20" x2="520" y2="20" stroke="var(--line)" stroke-width="1"/>
<text x="60" y="282" fill="currentColor" font-size="14" text-anchor="middle">0</text>
<text x="160" y="282" fill="currentColor" font-size="14" text-anchor="middle">1</text>
<text x="260" y="282" fill="currentColor" font-size="14" text-anchor="middle">2</text>
<text x="360" y="282" fill="currentColor" font-size="14" text-anchor="middle">3</text>
<text x="460" y="282" fill="currentColor" font-size="14" text-anchor="middle">4</text>
<text x="515" y="282" fill="currentColor" font-size="14" text-anchor="middle">t, soat</text>
<text x="50" y="205" fill="currentColor" font-size="14" text-anchor="end">60</text>
<text x="50" y="145" fill="currentColor" font-size="14" text-anchor="end">120</text>
<text x="50" y="85" fill="currentColor" font-size="14" text-anchor="end">180</text>
<text x="50" y="25" fill="currentColor" font-size="14" text-anchor="end">240</text>
<text x="66" y="16" fill="currentColor" font-size="14">s, km</text>
<line x1="60" y1="260" x2="460" y2="20" stroke="var(--red)" stroke-width="3"/>
<line x1="60" y1="260" x2="460" y2="140" stroke="var(--blue2)" stroke-width="3"/>
<circle cx="460" cy="20" r="5" fill="var(--red)"/>
<circle cx="460" cy="140" r="5" fill="var(--blue2)"/>
<text x="300" y="100" fill="var(--red)" font-size="15">A: 60 km/soat</text>
<text x="330" y="205" fill="var(--blue2)" font-size="15">B: 30 km/soat</text>
</svg><figcaption>A mashina 4 soatda 240 km, B mashina 4 soatda 120 km yurdi. Tikroq chiziq — tezroq harakat.</figcaption></figure>
<p>Grafikdan tezlikni topish uchun chiziq ustidagi qulay nuqtani olamiz va masofani vaqtga bo'lamiz. A uchun: 4 soatda 240 km, $v = 240 : 4 = 60$ km/soat. B uchun: $120 : 4 = 30$ km/soat. <b>Chiziq qanchalik tik bo'lsa, tezlik shunchalik katta.</b> Gorizontal chiziq esa jism to'xtab turganini bildiradi: vaqt o'tyapti, masofa o'zgarmayapti.</p>

<h3>Bir xil yo'l — tezlik oshsa, vaqt kamayadi</h3>
<p>Bu yerda oldingi darslardagi proporsionallik yordamga keladi.</p>
<ul>
<li><b>Tezlik o'zgarmas bo'lsa</b>, masofa vaqtga <b>to'g'ri proporsional</b>: vaqt 2 marta oshsa, yo'l ham 2 marta oshadi. Mashina 5 soatda 350 km yursa, 7 soatda $350 : 5 \cdot 7 = 490$ km yuradi.</li>
<li><b>Masofa o'zgarmas bo'lsa</b>, vaqt tezlikka <b>teskari proporsional</b>: tezlik 2 marta oshsa, vaqt 2 marta kamayadi.</li>
</ul>
<div class="box ex"><b>12-misol.</b> Ali 85 m/min tezlikda yursa, uyidan kutubxonaga 10 minutda yetib keladi. Agar u 100 m/min tezlikda yursa, qancha vaqtda yetib keladi?
<ol class="steps">
<li>Avval masofani topamiz: $s = 85 \cdot 10 = 850$ m.</li>
<li>Yangi tezlikda vaqt: $t = 850 : 100 = 8{,}5$ min, ya'ni 8 minut 30 sekund.</li>
</ol>
<p><b>Javob:</b> 8,5 minutda.</p></div>
<div class="box ex"><b>13-misol.</b> 200 m uzunlikdagi poyezd 20 m/s tezlikda 400 m uzunlikdagi ko'prikdan o'tmoqda. Poyezd ko'prikdan to'liq o'tishi uchun qancha vaqt kerak?
<ol class="steps">
<li>Poyezd boshi ko'prikka kirgandan, oxiri ko'prikdan chiqqunicha poyezd boshi ko'prik uzunligi + poyezd uzunligi qadar yo'l bosadi: $400 + 200 = 600$ m.</li>
<li>$t = 600 : 20 = 30$ s.</li>
</ol>
<p><b>Javob:</b> 30 sekund.</p></div>

<h3>Hayotda tezlik</h3>
<p>Tezlik bilan har kuni uchrashamiz. Mashinadagi <b>spidometr</b> (tezlik ko'rsatkichi) ayni paytdagi tezlikni km/soat da ko'rsatadi. Yo'l belgilarida <b>tezlik chegarasi</b> yoziladi: shahar ichida odatda 60 yoki 70 km/soat, maktab yonida undan ham kam. Kemalar tezligi esa <b>uzel</b>larda o'lchanadi: 1 uzel = soatiga 1 dengiz mili = 1,852 km/soat.</p>
<table class="tbl">
<tr><th>Kim yoki nima</th><th>Taxminiy tezlik</th></tr>
<tr><td>Piyoda odam</td><td>5 km/soat</td></tr>
<tr><td>Velosipedchi</td><td>15–20 km/soat</td></tr>
<tr><td>Gepard (qisqa masofada)</td><td>100–110 km/soat</td></tr>
<tr><td>Havoda tovush</td><td>340 m/s ≈ 1224 km/soat</td></tr>
<tr><td>Yorug'lik</td><td>≈ 300 000 km/s</td></tr>
</table>
<div class="box fact"><b>Qiziqarli fakt.</b> Useyn Bolt 2008-yilgi Olimpiada o'yinlarida 100 m ni 9,69 sekundda yugurib o'tgan. Agar u 100 m ni roppa-rosa 10 sekundda yugurganida, tezligi $100 : 10 = 10$ m/s, ya'ni $36$ km/soat bo'lar edi. U 10 sekunddan kam vaqt sarflagan — demak, uning o'rtacha tezligi 10 m/s dan ham ko'p bo'lgan. 2009-yilda u 100 m ni 9,58 sekundda yugurib, jahon rekordini o'rnatgan.</div>
<div class="box fact"><b>Hayotda.</b> Chaqmoq chaqqanda yorug'likni deyarli darhol ko'ramiz, momaqaldiroq tovushi esa kechikib keladi. Agar chaqnashdan keyin 5 sekundda gumburlash eshitilsa, chaqmoq taxminan $340 \cdot 5 = 1700$ m, ya'ni 1,7 km uzoqlikda bo'lgan.</div>
<div class="box fact"><b>Tarixdan.</b> Italiyalik olim Galileo Galiley (1564–1642) harakatni birinchilardan bo'lib tajriba va matematika yordamida o'rgangan. U <b>tekis harakat</b>ni — teng vaqtlarda teng yo'l bosiladigan harakatni aniq ta'riflab bergan. Biz bu darsda aynan shunday harakatni o'rganyapmiz.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Tezlik</b> — vaqt birligi ichida bosib o'tilgan masofa: 70 km/soat — har soatda 70 km.</li>
<li>Uchta formula: $v = s : t$, &nbsp; $s = v \cdot t$, &nbsp; $t = s : v$ (uchburchak M–T–V).</li>
<li>Birliklar mos bo'lsin: km/soat ↔ soat ↔ km; m/s ↔ s ↔ m. Minut $= \frac{\text{minut}}{60}$ soat.</li>
<li>km/soat → m/s: 3,6 ga bo'lish; m/s → km/soat: 3,6 ga ko'paytirish.</li>
<li>2,5 soat = 2 soat 30 minut (50 minut emas!).</li>
<li>Masofa–vaqt grafigida tikroq chiziq — kattaroq tezlik.</li>
<li>Tezlik o'zgarmas — masofa vaqtga to'g'ri proporsional; masofa o'zgarmas — vaqt tezlikka teskari proporsional.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Yengil mashina tezligi 70 km/soat, yuk mashinasiniki 50 km/soat. 3 soatda yengil mashina yuk mashinasidan necha km ko'p yo'l bosadi?`,
      steps: String.raw`<ol class="steps"><li>Yengil mashina: $70 \cdot 3 = 210$ km.</li><li>Yuk mashinasi: $50 \cdot 3 = 150$ km.</li><li>Farq: $210 - 150 = 60$ km. (Yoki: har soatda $70 - 50 = 20$ km ko'p, 3 soatda $20 \cdot 3 = 60$ km.)</li></ol>`,
      a: String.raw`60 km`
    },
    {
      q: String.raw`Yuk mashinasi 165 km ni 3 soatda bosib o'tadi. Uning tezligi qancha?`,
      steps: String.raw`<ol class="steps"><li>$v = s : t$.</li><li>$v = 165 : 3 = 55$ km/soat.</li><li>Tekshiramiz: $55 \cdot 3 = 165$ ✓.</li></ol>`,
      a: String.raw`55 km/soat`
    },
    {
      q: String.raw`Maqsud 100 m ni 20 sekundda yugurib o'tdi. Tezligini m/s da toping.`,
      steps: String.raw`<ol class="steps"><li>Metr va sekund → tezlik m/s da.</li><li>$v = 100 : 20 = 5$ m/s.</li></ol>`,
      a: String.raw`5 m/s`
    },
    {
      q: String.raw`Tohir amaki 65 km/soat tezlikda 8 soat yo'l yurdi. U qancha masofani bosib o'tdi?`,
      steps: String.raw`<ol class="steps"><li>$s = v \cdot t$.</li><li>$s = 65 \cdot 8 = 520$ km.</li></ol>`,
      a: String.raw`520 km`
    },
    {
      q: String.raw`Jamshid 450 m/min tezlikda 30 minut velosiped haydadi. U necha kilometr yo'l bosdi?`,
      steps: String.raw`<ol class="steps"><li>$s = 450 \cdot 30 = 13\,500$ m.</li><li>$13\,500$ m $= 13{,}5$ km (1000 ga bo'lamiz).</li></ol>`,
      a: String.raw`13,5 km`
    },
    {
      q: String.raw`Avtobus tezligi 70 km/soat. U 140 km masofani qancha vaqtda bosib o'tadi?`,
      steps: String.raw`<ol class="steps"><li>$t = s : v$.</li><li>$t = 140 : 70 = 2$ soat.</li></ol>`,
      a: String.raw`2 soat`
    },
    {
      q: String.raw`Avtobus soat 9:00 da jo'nab, 280 km uzoqlikdagi shaharga 70 km/soat tezlikda bordi. U soat nechada yetib keldi?`,
      steps: String.raw`<ol class="steps"><li>Yo'l vaqti: $280 : 70 = 4$ soat.</li><li>$9:00 + 4$ soat $= 13:00$.</li></ol>`,
      a: String.raw`13:00 da`
    },
    {
      q: String.raw`54 km/soat tezlikni m/s da ifodalang.`,
      steps: String.raw`<ol class="steps"><li>54 km/soat — 1 soatda (3600 s da) 54 000 m.</li><li>$54\,000 : 3600 = 15$ m/s.</li><li>Qisqa yo'l: $54 : 3{,}6 = 15$.</li></ol>`,
      a: String.raw`15 m/s`
    },
    {
      q: String.raw`Velosipedchi 20 minutda 7 km yo'l bosdi. Uning tezligi necha km/soat?`,
      steps: String.raw`<ol class="steps"><li>20 min $= \frac{20}{60} = \frac{1}{3}$ soat.</li><li>$v = 7 : \frac{1}{3} = 21$ km/soat.</li><li>Yoki: 1 soatda 20 minutlik qismdan 3 ta bor, $7 \cdot 3 = 21$ km.</li></ol>`,
      a: String.raw`21 km/soat`
    },
    {
      q: String.raw`Jadvalni to'ldiring. Samolyot A: 4500 km, 8 soat, tezlik — ?; samolyot B: masofa — ?, 14 soat, 774 km/soat; samolyot C: 709,5 km, vaqt — ?, 473 km/soat.`,
      steps: String.raw`<ol class="steps"><li>A: $v = 4500 : 8 = 562{,}5$ km/soat.</li><li>B: $s = 774 \cdot 14 = 10\,836$ km.</li><li>C: $t = 709{,}5 : 473 = 1{,}5$ soat (1 soat 30 minut).</li></ol>`,
      a: String.raw`A: 562,5 km/soat; B: 10 836 km; C: 1,5 soat`
    },
    {
      q: String.raw`Ali 85 m/min tezlikda yursa, kutubxonaga 10 minutda yetadi. 100 m/min tezlikda yursa-chi?`,
      steps: String.raw`<ol class="steps"><li>Masofa: $85 \cdot 10 = 850$ m.</li><li>Yangi vaqt: $850 : 100 = 8{,}5$ min.</li><li>8,5 min = 8 minut 30 sekund.</li></ol>`,
      a: String.raw`8,5 minutda`
    }
  ],
  homework: [
    { q: String.raw`Yengil avtomobil 1 soatda 90 km yo'l bosadi. Uning tezligi necha km/soat?`, a: ["90", "90 km/soat", "90 km/h"] },
    { q: String.raw`Suzuvchi har minutda 100 m suzadi. Uning tezligi necha m/min?`, a: ["100", "100 m/min"] },
    { q: String.raw`Mashina 240 km ni 4 soatda bosib o'tdi. Uning tezligini km/soat da toping.`, a: ["60", "60 km/soat", "60 km/h"], hint: String.raw`Tezlik = masofa : vaqt.` },
    { q: String.raw`Yuguruvchi 120 m ni 15 sekundda yugurib o'tdi. Uning tezligini m/s da toping.`, a: ["8", "8 m/s"] },
    { q: String.raw`O'yinchoq poyezd 6 sekundda 18 m yo'l bosadi. Uning tezligini m/s da toping.`, a: ["3", "3 m/s"] },
    { q: String.raw`Mansur aka 800 m masofani 40 minutda suzib o'tdi. Uning tezligini m/min da toping.`, a: ["20", "20 m/min"] },
    { q: String.raw`Shahlo velosipedda 840 m ni 3 minutda bosib o'tdi. Uning tezligini m/min da toping.`, a: ["280", "280 m/min"] },
    { q: String.raw`Tennis to'pi polda 4 sekundda 60 sm dumaladi. Uning tezligini sm/s da toping.`, a: ["15", "15 sm/s"] },
    { q: String.raw`Yuk mashinasining tezligi 55 km/soat. U shu tezlikda 4 soatda necha km yo'l bosadi?`, a: ["220", "220 km"], hint: String.raw`Masofa = tezlik · vaqt.` },
    { q: String.raw`O'yinchoq mashina 8 sm/s tezlikda harakatlanadi. U 7 sekundda necha sm yo'l bosadi?`, a: ["56", "56 sm"] },
    { q: String.raw`Samolyot 650 km/soat tezlikda uchmoqda. U $2\frac{1}{2}$ soatda necha km uchib o'tadi?`, a: ["1625", "1625 km"], hint: String.raw`$2\frac{1}{2}$ soat = 2,5 soat.` },
    { q: String.raw`Avtobus 72 km/soat tezlikda 3 soat yurdi. U necha km yo'l bosdi?`, a: ["216", "216 km"] },
    { q: String.raw`Velosipedchi 400 m/min tezlikda 25 minut yurdi. U necha kilometr yo'l bosdi? Javobni km da yozing.`, a: ["10", "10 km"], hint: String.raw`Avval metrda toping, keyin 1000 ga bo'ling.` },
    { q: String.raw`Burgut 50 km/soat tezlik bilan uchmoqda. U 75 km ni necha soatda uchib o'tadi? Javobni soatda, o'nli kasr bilan yozing (masalan 2,5).`, a: ["1,5", "1.5", "3/2"] },
    { q: String.raw`Jamila 150 m ga yugurish musobaqasida 5 m/s tezlik bilan yugurdi. U bu masofani necha sekundda bosib o'tdi?`, a: ["30", "30 s", "30 sekund"], hint: String.raw`Vaqt = masofa : tezlik.` },
    { q: String.raw`Jasur 7 m/s tezlikda yuguradi. U 126 m ni necha sekundda bosib o'tadi?`, a: ["18", "18 s", "18 sekund"] },
    { q: String.raw`Poyezd 90 km/soat tezlikda 360 km yo'l bosdi. U necha soat yo'lda bo'lgan?`, a: ["4", "4 soat"] },
    { q: String.raw`A samolyot 4500 km ni 8 soatda uchib o'tdi. Uning tezligini km/soat da toping (o'nli kasr bo'lishi mumkin).`, a: ["562,5", "562.5", "1125/2"] },
    { q: String.raw`B samolyot 774 km/soat tezlikda 14 soat uchdi. U necha km uchib o'tdi?`, a: ["10836", "10836 km"] },
    { q: String.raw`C samolyot 473 km/soat tezlikda 709,5 km uchdi. U necha soat uchgan? Javobni soatda, o'nli kasr bilan yozing.`, a: ["1,5", "1.5", "3/2"] },
    { q: String.raw`72 km/soat tezlikni m/s da ifodalang.`, a: ["20", "20 m/s"], hint: String.raw`km/soat → m/s: 3,6 ga bo'ling.` },
    { q: String.raw`15 m/s tezlikni km/soat da ifodalang.`, a: ["54", "54 km/soat", "54 km/h"], hint: String.raw`m/s → km/soat: 3,6 ga ko'paytiring.` },
    { q: String.raw`2 soat 15 minutni soatda ifodalang. Javobni o'nli kasr bilan yozing (masalan 1,5).`, a: ["2,25", "2.25", "9/4"] },
    { q: String.raw`45 minut soatning qanday qismini tashkil etadi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 1/4).`, a: ["3/4", "0,75"] },
    { q: String.raw`Velosipedchi 20 minutda 6 km yo'l bosdi. Uning tezligini km/soat da toping.`, a: ["18", "18 km/soat", "18 km/h"], hint: String.raw`20 minut — soatning uchdan bir qismi.` },
    { q: String.raw`Piyoda 4,5 km/soat tezlikda 40 minut yurdi. U necha km yo'l bosdi?`, a: ["3", "3 km"], hint: String.raw`40 minut $= \frac{2}{3}$ soat.` },
    { q: String.raw`Ikki tezlikni solishtiring: 20 m/s va 60 km/soat. Ulardan kattasini km/soat da yozing.`, a: ["72", "72 km/soat", "72 km/h"] },
    { q: String.raw`Havoda tovush 340 m/s tezlikda tarqaladi. Chaqmoq chaqqandan 5 sekund keyin momaqaldiroq eshitildi. Chaqmoq necha metr uzoqlikda chaqqan?`, a: ["1700", "1700 m"] },
    { q: String.raw`Laylo 80 m/min tezlikda yursa, maktabga 15 minutda yetib boradi. Agar u 100 m/min tezlikda yursa, necha minutda yetib boradi?`, a: ["12", "12 minut", "12 min"], hint: String.raw`Avval uydan maktabgacha masofani toping.` },
    { q: String.raw`Avtobus soat 8:40 da jo'nab, 180 km uzoqlikdagi shaharga 60 km/soat tezlikda bordi. U soat nechada yetib keldi? Javobni 11:05 ko'rinishida yozing.`, a: ["11:40", "11.40"] },
    { q: String.raw`Poyezd 3 soat 80 km/soat tezlikda, keyin yana 2 soat 70 km/soat tezlikda yurdi. U jami necha km yo'l bosdi?`, a: ["380", "380 km"] },
    { q: String.raw`Mashina 5 soatda 350 km yo'l bosdi. Shu tezlikda u 7 soatda necha km yo'l bosadi?`, a: ["490", "490 km"] },
    { q: String.raw`Velosipedchi 2 soatda 30 km yo'l bosdi. Shu tezlikda u 75 km ni necha soatda bosib o'tadi?`, a: ["5", "5 soat"] },
    { q: String.raw`Toshbaqa 6 m/min tezlikda emaklaydi. U 1 soatda necha metr yo'l bosadi?`, a: ["360", "360 m"] },
    { q: String.raw`A mashina 3 soatda 240 km, B mashina 4 soatda 300 km yo'l bosdi. Ularning tezliklari necha km/soat ga farq qiladi?`, a: ["5", "5 km/soat"] },
    { q: String.raw`Shaharda tezlik chegarasi 60 km/soat. Haydovchi 2 km yo'lni 1,5 minutda bosib o'tdi. Uning tezligi necha km/soat bo'lgan?`, a: ["80", "80 km/soat", "80 km/h"], hint: String.raw`1,5 minut = 0,025 soat; yoki 1 soatda 1,5 minutlik bo'laklar sonini toping.` },
    { q: String.raw`Gepard 30 m/s tezlikda yuguradi. U 450 m ni necha sekundda yugurib o'tadi?`, a: ["15", "15 s", "15 sekund"] },
    { q: String.raw`Samolyot 900 km/soat tezlikda 2 soat 40 minut uchdi. U necha km uchib o'tdi?`, a: ["2400", "2400 km"], hint: String.raw`40 minut $= \frac{2}{3}$ soat.` },
    { q: String.raw`* Mashina ikki shahar orasidagi yo'lni 6 soatda bosib o'tadi. Agar u tezligini 1,5 marta oshirsa, bu yo'lni necha soatda bosib o'tadi?`, a: ["4", "4 soat"], hint: String.raw`Masofa o'zgarmasa, vaqt tezlikka teskari proporsional.` },
    { q: String.raw`* Uzunligi 200 m bo'lgan poyezd 20 m/s tezlikda 400 m uzunlikdagi ko'prikdan o'tmoqda. Poyezd boshi ko'prikka kirgan paytdan oxiri ko'prikdan chiqquncha necha sekund o'tadi?`, a: ["30", "30 s", "30 sekund"], hint: String.raw`Poyezd boshi ko'prik va poyezd uzunliklari yig'indisicha yo'l bosadi.` },
    { q: String.raw`* Mashina 80 km/soat tezlikda yursa, shahardan qishloqqa 3 soatda yetadi. 1 soat oldinroq yetib borishi uchun u necha km/soat tezlikda yurishi kerak?`, a: ["120", "120 km/soat", "120 km/h"] },
    { q: String.raw`* 1 km/soat tezlik necha m/min ga teng? Javobni qisqarmas kasr ko'rinishida yozing (masalan 7/2).`, a: ["50/3"], hint: String.raw`1 km = 1000 m, 1 soat = 60 min.` }
  ],
  test: [
    {
      q: String.raw`Avtobusning tezligi 60 km/soat. Bu nimani bildiradi?`,
      o: [String.raw`Avtobus 60 soatda 1 km yuradi`, String.raw`Avtobus har 1 soatda 60 km yuradi`, String.raw`Avtobus har 1 minutda 60 km yuradi`, String.raw`Avtobus jami 60 km yo'l yuradi`],
      c: 1,
      e: String.raw`Tezlik — vaqt birligida bosib o'tilgan yo'l: km/soat — "har soatda necha km".`
    },
    {
      q: String.raw`Mashina 180 km ni 3 soatda bosib o'tdi. Uning tezligi qancha?`,
      o: [String.raw`540 km/soat`, String.raw`6 km/soat`, String.raw`183 km/soat`, String.raw`60 km/soat`],
      c: 3,
      e: String.raw`$v = s : t = 180 : 3 = 60$ km/soat. 540 — bo'lish o'rniga ko'paytirilgan.`
    },
    {
      q: String.raw`Velosipedchi 12 m/s tezlikda 5 sekund harakatlandi. U qancha yo'l bosdi?`,
      o: [String.raw`60 m`, String.raw`17 m`, String.raw`2,4 m`, String.raw`7 m`],
      c: 0,
      e: String.raw`$s = v \cdot t = 12 \cdot 5 = 60$ m.`
    },
    {
      q: String.raw`Poyezd 70 km/soat tezlikda 210 km yo'l bosdi. U necha soat yo'lda bo'lgan?`,
      o: [String.raw`14 700 soat`, String.raw`280 soat`, String.raw`3 soat`, String.raw`140 soat`],
      c: 2,
      e: String.raw`$t = s : v = 210 : 70 = 3$ soat.`
    },
    {
      q: String.raw`36 km/soat necha m/s ga teng?`,
      o: [String.raw`36 m/s`, String.raw`3,6 m/s`, String.raw`100 m/s`, String.raw`10 m/s`],
      c: 3,
      e: String.raw`$36\,000$ m $: 3600$ s $= 10$ m/s; yoki $36 : 3{,}6 = 10$.`
    },
    {
      q: String.raw`Piyoda 8 km/soat tezlikda 45 minut yurdi. U qancha yo'l bosdi?`,
      o: [String.raw`360 km`, String.raw`6 km`, String.raw`5,6 km`, String.raw`4 km`],
      c: 1,
      e: String.raw`45 minut $= \frac{3}{4}$ soat; $8 \cdot \frac{3}{4} = 6$ km. 360 — minutlarni soatga o'tkazmaslik xatosi.`
    },
    {
      q: String.raw`Qaysi tezlik eng katta?`,
      o: [String.raw`25 m/s`, String.raw`80 km/soat`, String.raw`1,2 km/min`, String.raw`1400 m/min`],
      c: 0,
      e: String.raw`Hammasini km/soat ga o'tkazamiz: $25 \cdot 3{,}6 = 90$; $80$; $1{,}2 \cdot 60 = 72$; $1{,}4 \cdot 60 = 84$. Eng kattasi 25 m/s.`
    },
    {
      q: String.raw`Mashina 4 soatda 320 km yo'l bosdi. Shu tezlikda u 1,5 soatda qancha yo'l bosadi?`,
      o: [String.raw`80 km`, String.raw`100 km`, String.raw`120 km`, String.raw`160 km`],
      c: 2,
      e: String.raw`Tezlik: $320 : 4 = 80$ km/soat; $80 \cdot 1{,}5 = 120$ km.`
    },
    {
      q: String.raw`Uzunligi 150 m bo'lgan poyezd 15 m/s tezlikda 300 m uzunlikdagi ko'prikdan o'tmoqda. Poyezd ko'prikdan to'liq o'tishi uchun qancha vaqt kerak?`,
      o: [String.raw`20 s`, String.raw`10 s`, String.raw`45 s`, String.raw`30 s`],
      c: 3,
      e: String.raw`Poyezd boshi $300 + 150 = 450$ m yo'l bosadi: $450 : 15 = 30$ s. 20 s — poyezd uzunligi hisobga olinmagan.`
    },
    {
      q: String.raw`Mashina 60 km/soat tezlikda yursa, manzilga 5 soatda yetadi. 4 soatda yetishi uchun tezligi qancha bo'lishi kerak?`,
      o: [String.raw`75 km/soat`, String.raw`48 km/soat`, String.raw`80 km/soat`, String.raw`64 km/soat`],
      c: 0,
      e: String.raw`Masofa $60 \cdot 5 = 300$ km; $300 : 4 = 75$ km/soat. 48 — teskari proporsionallik o'rniga to'g'ri proporsionallik ishlatilgan.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Tezlik\" va \"Tezlik, bosib o'tilgan masofa va vaqtni topish\" mavzulari, 4–11-betlar.",
    "Galileo Galilei. \"Discorsi e dimostrazioni matematiche intorno a due nuove scienze\" (Ikki yangi fan haqida suhbatlar), 1638 — tekis harakat ta'rifi.",
    "I. Newton. \"Philosophiae Naturalis Principia Mathematica\", 1687.",
    "Xalqaro yengil atletika federatsiyasi (World Athletics) — 100 m yugurish natijalari (Useyn Bolt: 9,69 s, 2008; 9,58 s, 2009)."
  ]
};
