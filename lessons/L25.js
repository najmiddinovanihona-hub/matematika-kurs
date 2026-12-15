// 25-dars: O'rtacha tezlik
export default {
  n: 25,
  title: "O'rtacha tezlik",
  book: "M6-2, 15",
  goals: [
    "Bu darsdan keyin siz o'rtacha tezlik nima ekanini va uni jami masofani jami vaqtga bo'lib topishni bilasiz.",
    "Bu darsdan keyin siz yo'l bir necha qismdan iborat bo'lganda har bir qismning masofasi va vaqtini jadvalga yozib, o'rtacha tezlikni topa olasiz.",
    "Bu darsdan keyin siz o'rtacha tezlik ma'lum bo'lganda jami vaqtni, jami masofani yoki yo'lning qolgan qismidagi tezlikni topa olasiz.",
    "Bu darsdan keyin siz \"tezliklarning o'rta arifmetigi\" degan keng tarqalgan xatoga tushmaysiz va qachon u to'g'ri, qachon noto'g'ri ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz kasrlar, minutlar va to'xtashlar qatnashgan hayotiy masalalarda o'rtacha tezlikni hisoblay olasiz."
  ],
  theory: String.raw`
<h3>O'rtacha tezlik — butun yo'lni bitta o'zgarmas tezlik bilan bosib o'tgandek</h3>
<p>Oldingi darslarda biz tezlik, masofa va vaqt orasidagi bog'lanishni o'rgandik: $v = S : t$, $S = v \cdot t$, $t = S : v$. U yerda jism butun yo'l davomida <b>bir xil</b> tezlik bilan harakatlanardi. Hayotda esa bunday deyarli bo'lmaydi. Avtomobil shahar ichida sekin yuradi, katta yo'lga chiqqanda tezlashadi, svetoforda to'xtaydi. Yuguruvchi startda tez, o'rtada sekinroq, marraga yaqin yana tez yuguradi. Bunday harakatni bitta son bilan qanday tavsiflash mumkin?</p>
<p>Buning uchun <b>o'rtacha tezlik</b> tushunchasi kiritiladi. Fikr juda oddiy: tasavvur qiling, xuddi shu yo'lni xuddi shu vaqtda, lekin hech qayerda tezlashmasdan va sekinlashmasdan, bir tekis harakatlanib bosib o'tish kerak. Shu bir tekis harakatning tezligi o'rtacha tezlik bo'ladi.</p>
<div class="box def"><b>Ta'rif.</b> <b>O'rtacha tezlik</b> — jism bosib o'tgan <b>jami masofaning</b> shu masofaga sarflangan <b>jami vaqtga</b> nisbati. U butun yo'lni xuddi shu vaqtda bir tekis bosib o'tish uchun kerak bo'ladigan tezlikni ko'rsatadi.</div>
<p>Formula ko'rinishida yozamiz. Jami masofani $S_{\text{jami}}$, jami vaqtni $t_{\text{jami}}$, o'rtacha tezlikni $v_{\text{o'rt}}$ bilan belgilaymiz:</p>
<p>$$v_{\text{o'rt}} = \frac{S_{\text{jami}}}{t_{\text{jami}}} = \frac{S_1 + S_2 + S_3 + \ldots}{t_1 + t_2 + t_3 + \ldots}$$</p>
<p>Bu yerda $S_1, S_2, S_3$ — yo'l qismlarining uzunliklari, $t_1, t_2, t_3$ — shu qismlarga sarflangan vaqtlar. Darslikda bu qoida so'z bilan shunday yoziladi: <b>o'rtacha tezlik = jami masofa ÷ jami vaqt</b>.</p>
<div class="box ex"><b>1-misol.</b> Sardor A nuqtadan B nuqtagacha to'xtamasdan yugurdi. Birinchi 4 metrni 2 sekundda, keyingi 7 metrni 3 sekundda, oxirgi 3 metrni 2 sekundda bosib o'tdi. U qanday o'rtacha tezlik bilan yugurgan?
<ol class="steps"><li>Jami masofa: $4 + 7 + 3 = 14$ m.</li><li>Jami vaqt: $2 + 3 + 2 = 7$ s.</li><li>O'rtacha tezlik: $14 : 7 = 2$ m/s.</li></ol>
<p><b>Javob:</b> Sardor A dan B gacha o'rtacha 2 m/s tezlik bilan yugurgan.</p></div>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="A dan B gacha uch qismli yo'l: 4 m 2 s, 7 m 3 s, 3 m 2 s">
<line x1="35" y1="80" x2="525" y2="80" stroke="currentColor" stroke-width="3"/>
<line x1="35" y1="68" x2="35" y2="92" stroke="currentColor" stroke-width="3"/>
<line x1="175" y1="70" x2="175" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="420" y1="70" x2="420" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="525" y1="68" x2="525" y2="92" stroke="currentColor" stroke-width="3"/>
<rect x="37" y="74" width="136" height="12" fill="var(--blue2)"/>
<rect x="177" y="74" width="241" height="12" fill="var(--red)"/>
<rect x="422" y="74" width="101" height="12" fill="var(--blue2)"/>
<text x="35" y="55" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">A</text>
<text x="525" y="55" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">B</text>
<text x="105" y="115" fill="currentColor" font-size="16" text-anchor="middle">4 m, 2 s</text>
<text x="297" y="115" fill="currentColor" font-size="16" text-anchor="middle">7 m, 3 s</text>
<text x="472" y="115" fill="currentColor" font-size="16" text-anchor="middle">3 m, 2 s</text>
<text x="280" y="155" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">Jami: 14 m, 7 s → 14 : 7 = 2 m/s</text>
</svg><figcaption>Har bir qismda tezlik har xil (2 m/s, taxminan 2,33 m/s, 1,5 m/s), lekin butun yo'l uchun o'rtacha tezlik 2 m/s.</figcaption></figure>
<p>E'tibor bering: qismlardagi tezliklar $4 : 2 = 2$ m/s, $7 : 3 \approx 2{,}33$ m/s va $3 : 2 = 1{,}5$ m/s. Sardor hech qachon aynan "o'rtacha tezlik bilan" yugurmagan bo'lishi ham mumkin edi — o'rtacha tezlik butun yo'lning <b>umumiy</b> tavsifi, u bitta lahzadagi tezlik emas.</p>

<h3>Uchta formula: o'rtacha tezlik, jami masofa, jami vaqt</h3>
<p>O'rtacha tezlik formulasi oddiy tezlik formulasining aynan o'zi, faqat unda <b>jami</b> masofa va <b>jami</b> vaqt olinadi. Shuning uchun undan yana ikkita formula kelib chiqadi:</p>
<table class="tbl">
<tr><th>Nimani topamiz</th><th>Formula</th><th>So'z bilan</th></tr>
<tr><td>O'rtacha tezlik</td><td>$v_{\text{o'rt}} = S_{\text{jami}} : t_{\text{jami}}$</td><td>jami masofa ÷ jami vaqt</td></tr>
<tr><td>Jami masofa</td><td>$S_{\text{jami}} = v_{\text{o'rt}} \cdot t_{\text{jami}}$</td><td>o'rtacha tezlik × jami vaqt</td></tr>
<tr><td>Jami vaqt</td><td>$t_{\text{jami}} = S_{\text{jami}} : v_{\text{o'rt}}$</td><td>jami masofa ÷ o'rtacha tezlik</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Uchburchak usuli: yuqorida $S$, pastda $v$ va $t$ yonma-yon. Qaysi kattalikni yopsangiz, qolgan ikkitasi uni qanday topishni ko'rsatadi: $S$ ni yopsangiz $v \cdot t$, $v$ ni yopsangiz $S : t$, $t$ ni yopsangiz $S : v$. O'rtacha tezlik uchun ham aynan shu uchburchak ishlaydi — faqat "jami" so'zini unutmang.</div>
<p>Birliklar mos bo'lishi shart. Masofa km da, vaqt soatda bo'lsa — tezlik km/soat da (darslikda km/h deb yoziladi). Masofa m da, vaqt sekundda bo'lsa — tezlik m/s da. Masofa m da, vaqt minutda bo'lsa — m/min da chiqadi.</p>
<table class="tbl">
<tr><th>Vaqt</th><th>Soatda</th><th>Vaqt</th><th>Soatda</th></tr>
<tr><td>15 minut</td><td>$\frac{1}{4} = 0{,}25$</td><td>1 soat 30 minut</td><td>$1\frac{1}{2} = 1{,}5$</td></tr>
<tr><td>20 minut</td><td>$\frac{1}{3}$</td><td>2 soat 15 minut</td><td>$2\frac{1}{4} = 2{,}25$</td></tr>
<tr><td>30 minut</td><td>$\frac{1}{2} = 0{,}5$</td><td>3 soat 45 minut</td><td>$3\frac{3}{4} = 3{,}75$</td></tr>
<tr><td>40 minut</td><td>$\frac{2}{3}$</td><td>36 minut</td><td>$\frac{36}{60} = \frac{3}{5} = 0{,}6$</td></tr>
</table>
<div class="box rule"><b>Qoida.</b> Minutni soatga aylantirish uchun 60 ga bo'ling: $t_{\text{soat}} = t_{\text{min}} : 60$. Tezlikni m/s dan km/soat ga o'tkazish uchun 3,6 ga ko'paytiring, km/soat dan m/s ga o'tkazish uchun 3,6 ga bo'ling: $1 \text{ m/s} = 3{,}6 \text{ km/soat}$, chunki 1 soatda 3600 sekund bor va $3600 \text{ m} = 3{,}6 \text{ km}$.</div>
<div class="box ex"><b>2-misol.</b> Velosipedchi 45 km yo'lni 2 soat 30 minutda bosib o'tdi. Uning o'rtacha tezligini km/soat va m/s da toping.
<ol class="steps"><li>2 soat 30 minut $= 2{,}5$ soat.</li><li>$v_{\text{o'rt}} = 45 : 2{,}5 = 18$ km/soat.</li><li>m/s ga o'tkazamiz: $18 : 3{,}6 = 5$ m/s.</li></ol>
<p><b>Javob:</b> 18 km/soat, ya'ni 5 m/s.</p></div>

<h3>Yo'l bo'laklarga bo'linsa — jadval tuzamiz</h3>
<p>O'rtacha tezlikka doir masalalarning ko'pchiligida yo'l ikki yoki uch qismdan iborat bo'ladi. Ba'zi qismlar uchun masofa va vaqt beriladi, ba'zilari uchun esa masofa va tezlik (yoki tezlik va vaqt). Adashmaslik uchun eng yaxshi usul — <b>jadval</b> tuzish. Har bir qatorga bitta qismni yozamiz, ustunlarda masofa, vaqt va tezlik bo'ladi. Har bir qatorda ikkita kattalik ma'lum bo'lsa, uchinchisini $S = v \cdot t$ uchburchagidan topamiz. Oxirgi qatorga "Jami" deb yozamiz: masofalar va vaqtlar <b>qo'shiladi</b>, tezlik esa qo'shilmaydi — u jami masofani jami vaqtga bo'lib topiladi.</p>
<div class="box ex"><b>3-misol.</b> X shahardan Y shahargacha 320 km. Davron aka yo'lning birinchi 140 km ini 2 soatda bosib o'tdi, qolgan 180 km ni 60 km/soat tezlik bilan yurdi. Uning o'rtacha tezligini toping.
<table class="tbl">
<tr><th>Qism</th><th>Masofa</th><th>Vaqt</th><th>Tezlik</th></tr>
<tr><td>1-qism</td><td>140 km</td><td>2 soat</td><td>70 km/soat</td></tr>
<tr><td>2-qism</td><td>180 km</td><td>$180 : 60 = 3$ soat</td><td>60 km/soat</td></tr>
<tr><td><b>Jami</b></td><td><b>320 km</b></td><td><b>5 soat</b></td><td><b>$320 : 5 = 64$ km/soat</b></td></tr>
</table>
<ol class="steps"><li>Ikkinchi qismga sarflangan vaqt: $180 : 60 = 3$ soat.</li><li>Jami vaqt: $2 + 3 = 5$ soat.</li><li>O'rtacha tezlik: $320 : 5 = 64$ km/soat.</li></ol>
<p><b>Javob:</b> 64 km/soat.</p></div>
<p>Natijaga qarang: 64 soni 70 va 60 orasida, lekin ularning o'rtasi (65) emas. Bu tasodif emas — buni keyingi bo'limlarda tushuntiramiz.</p>
<div class="box ex"><b>4-misol.</b> Sardor aka A va B shaharlar orasidagi 60 km ni 1 soatda, B va C orasidagi 135 km ni 3 soatda bosib o'tdi. a) U A dan C gacha jami qancha vaqt sarfladi? b) Butun safardagi o'rtacha tezligini toping.
<ol class="steps"><li>a) Jami vaqt: $1 + 3 = 4$ soat.</li><li>b) Jami masofa: $60 + 135 = 195$ km.</li><li>O'rtacha tezlik: $195 : 4 = 48\frac{3}{4} = 48{,}75$ km/soat.</li></ol>
<p><b>Javob:</b> a) 4 soat; b) $48\frac{3}{4}$ km/soat, ya'ni $48{,}75$ km/soat.</p></div>
<p>O'rtacha tezlik butun son chiqishi shart emas. Javobni aralash son ($48\frac{3}{4}$), noto'g'ri kasr ($\frac{195}{4}$) yoki o'nli kasr ($48{,}75$) ko'rinishida yozish mumkin — bularning hammasi bitta son.</p>

<h3>Masofa–vaqt grafigi: o'rtacha tezlik — boshdan oxirgacha to'g'ri chiziq</h3>
<p>Harakatni grafikda ko'rsatish juda foydali. Gorizontal o'qqa vaqtni, vertikal o'qqa bosib o'tilgan masofani qo'yamiz. Tezlik o'zgarmas bo'lgan qismda grafik to'g'ri chiziq bo'ladi; tezlik qancha katta bo'lsa, chiziq shuncha <b>tik</b> ko'tariladi. To'xtash paytida masofa o'zgarmaydi — grafik gorizontal bo'lib qoladi.</p>
<figure class="fig"><svg viewBox="0 0 560 320" role="img" aria-label="Davron akaning masofa-vaqt grafigi va o'rtacha tezlik chizig'i">
<line x1="60" y1="270" x2="530" y2="270" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="270" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="265" x2="150" y2="275" stroke="currentColor" stroke-width="2"/>
<line x1="240" y1="265" x2="240" y2="275" stroke="currentColor" stroke-width="2"/>
<line x1="330" y1="265" x2="330" y2="275" stroke="currentColor" stroke-width="2"/>
<line x1="420" y1="265" x2="420" y2="275" stroke="currentColor" stroke-width="2"/>
<line x1="510" y1="265" x2="510" y2="275" stroke="currentColor" stroke-width="2"/>
<text x="60" y="292" fill="currentColor" font-size="15" text-anchor="middle">0</text>
<text x="150" y="292" fill="currentColor" font-size="15" text-anchor="middle">1</text>
<text x="240" y="292" fill="currentColor" font-size="15" text-anchor="middle">2</text>
<text x="330" y="292" fill="currentColor" font-size="15" text-anchor="middle">3</text>
<text x="420" y="292" fill="currentColor" font-size="15" text-anchor="middle">4</text>
<text x="510" y="292" fill="currentColor" font-size="15" text-anchor="middle">5</text>
<text x="525" y="312" fill="currentColor" font-size="15" text-anchor="end">t, soat</text>
<line x1="55" y1="172" x2="65" y2="172" stroke="currentColor" stroke-width="2"/>
<line x1="55" y1="46" x2="65" y2="46" stroke="currentColor" stroke-width="2"/>
<text x="50" y="177" fill="currentColor" font-size="15" text-anchor="end">140</text>
<text x="50" y="51" fill="currentColor" font-size="15" text-anchor="end">320</text>
<text x="70" y="22" fill="currentColor" font-size="15">S, km</text>
<line x1="60" y1="172" x2="240" y2="172" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
<line x1="240" y1="172" x2="240" y2="270" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
<line x1="60" y1="46" x2="510" y2="46" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
<polyline points="60,270 240,172 510,46" fill="none" stroke="var(--blue2)" stroke-width="4"/>
<line x1="60" y1="270" x2="510" y2="46" stroke="var(--red)" stroke-width="3" stroke-dasharray="10 6"/>
<circle cx="240" cy="172" r="6" fill="var(--blue2)"/>
<circle cx="510" cy="46" r="6" fill="var(--red)"/>
<text x="140" y="200" fill="currentColor" font-size="15">70 km/soat</text>
<text x="370" y="140" fill="currentColor" font-size="15">60 km/soat</text>
<text x="250" y="110" fill="var(--red)" font-size="16" font-weight="700">o'rtacha: 64 km/soat</text>
</svg><figcaption>Ko'k siniq chiziq — haqiqiy harakat (avval 70, keyin 60 km/soat). Qizil uzuq chiziq boshlanish va oxirgi nuqtani tutashtiradi: bu 64 km/soat tezlikdagi bir tekis harakat.</figcaption></figure>
<p>Grafikdagi qizil uzuq chiziq — "xayoliy" bir tekis harakat: u ham 0 soatda 0 km dan chiqib, 5 soatda 320 km ga yetib keladi. Uning tikligi o'rtacha tezlikni beradi. Demak, o'rtacha tezlikni topish uchun harakatning <b>faqat boshlanishi va oxiri</b> muhim: qancha yo'l va qancha vaqt.</p>

<h3>Eng ko'p uchraydigan xato: tezliklarni qo'shib 2 ga bo'lish</h3>
<p>Quyidagi masalani ko'p odamlar noto'g'ri yechadi. Avtomobil A shahardan B shaharga 120 km yo'lni 60 km/soat tezlik bilan bordi va xuddi shu yo'ldan 40 km/soat tezlik bilan qaytdi. Butun yo'ldagi o'rtacha tezlik qancha?</p>
<p>Birinchi kelgan fikr: "$(60 + 40) : 2 = 50$ km/soat". Bu <b>noto'g'ri</b>! Keling, ta'rif bo'yicha hisoblaymiz.</p>
<div class="box ex"><b>5-misol.</b> 120 km ni 60 km/soat bilan borib, 40 km/soat bilan qaytgan avtomobilning o'rtacha tezligi.
<ol class="steps"><li>Borishga sarflangan vaqt: $120 : 60 = 2$ soat.</li><li>Qaytishga sarflangan vaqt: $120 : 40 = 3$ soat.</li><li>Jami masofa: $120 + 120 = 240$ km, jami vaqt: $2 + 3 = 5$ soat.</li><li>O'rtacha tezlik: $240 : 5 = 48$ km/soat.</li></ol>
<p><b>Javob:</b> 48 km/soat (50 emas!).</p></div>
<figure class="fig"><svg viewBox="0 0 560 150" role="img" aria-label="Vaqt chizig'i: 2 soat 60 km/soat, 3 soat 40 km/soat">
<rect x="40" y="40" width="192" height="44" fill="var(--blue2)"/>
<rect x="232" y="40" width="288" height="44" fill="var(--red)"/>
<line x1="40" y1="96" x2="520" y2="96" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="90" x2="40" y2="102" stroke="currentColor" stroke-width="2"/>
<line x1="232" y1="90" x2="232" y2="102" stroke="currentColor" stroke-width="2"/>
<line x1="520" y1="90" x2="520" y2="102" stroke="currentColor" stroke-width="2"/>
<text x="136" y="30" fill="currentColor" font-size="16" text-anchor="middle">borish: 120 km, 60 km/soat</text>
<text x="376" y="30" fill="currentColor" font-size="16" text-anchor="middle">qaytish: 120 km, 40 km/soat</text>
<text x="136" y="68" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">2 soat</text>
<text x="376" y="68" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">3 soat</text>
<text x="40" y="120" fill="currentColor" font-size="15" text-anchor="middle">0</text>
<text x="232" y="120" fill="currentColor" font-size="15" text-anchor="middle">2</text>
<text x="520" y="120" fill="currentColor" font-size="15" text-anchor="middle">5 soat</text>
<text x="280" y="145" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">Sekin qism ko'proq vaqt oladi → o'rtacha tezlik 40 ga yaqinroq: 48</text>
</svg><figcaption>Masofalar teng, lekin vaqtlar teng emas: sekin harakat 3 soat, tez harakat atigi 2 soat davom etdi.</figcaption></figure>
<p>Nega 50 chiqmadi? Chunki avtomobil sekin tezlik bilan <b>ko'proq vaqt</b> yurdi. O'rtacha tezlik vaqt bo'yicha "o'rtachalanadi": qaysi tezlik bilan uzoqroq harakatlanilsa, o'rtacha tezlik o'shanga yaqinroq bo'ladi. Shuning uchun natija 50 dan kichik — 48.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'rtacha tezlik — tezliklarning o'rta arifmetigi <b>emas</b>! $\frac{v_1 + v_2}{2}$ formulasini faqat bitta holda ishlatish mumkin: agar har bir tezlik bilan <b>bir xil vaqt</b> harakatlanilgan bo'lsa. Boshqa barcha hollarda jami masofani jami vaqtga bo'ling.</div>
<div class="box ex"><b>6-misol.</b> Avtobus 2 soat 70 km/soat tezlik bilan, keyin yana 2 soat 50 km/soat tezlik bilan yurdi. O'rtacha tezligi qancha?
<ol class="steps"><li>Masofalar: $70 \cdot 2 = 140$ km va $50 \cdot 2 = 100$ km. Jami: 240 km.</li><li>Jami vaqt: $2 + 2 = 4$ soat.</li><li>$v_{\text{o'rt}} = 240 : 4 = 60$ km/soat.</li></ol>
<p><b>Javob:</b> 60 km/soat. Bu yerda vaqtlar teng, shuning uchun $(70 + 50) : 2 = 60$ ham to'g'ri chiqadi.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Vaqtlar teng — o'rtacha tezlik tezliklarning o'rtasiga teng. Masofalar teng (borib-qaytish) — o'rtacha tezlik har doim o'rtadan <b>kichik</b>, sekin tezlikka yaqinroq. Shubha bo'lsa — doim "jami masofa ÷ jami vaqt".</div>

<h3>Teskari masalalar: o'rtacha tezlik ma'lum, vaqt yoki tezlikni topamiz</h3>
<p>Ba'zan o'rtacha tezlik shartda beriladi, va undan noma'lum vaqt, masofa yoki tezlikni topish kerak bo'ladi. Bunda avval <b>jami</b> kattalikni topamiz ($t_{\text{jami}} = S_{\text{jami}} : v_{\text{o'rt}}$ yoki $S_{\text{jami}} = v_{\text{o'rt}} \cdot t_{\text{jami}}$), keyin undan ma'lum qismni ayiramiz.</p>
<div class="box ex"><b>7-misol.</b> Poyezd A shahardan B shahargacha 240 km ni 4 soatda bosib o'tdi. So'ng B dan C gacha 680 km yurdi. Butun safardagi o'rtacha tezlik 80 km/soat. Poyezd B dan C gacha qancha vaqt yurgan?
<ol class="steps"><li>Jami masofa: $240 + 680 = 920$ km.</li><li>Jami vaqt: $920 : 80 = 11\frac{1}{2}$ soat.</li><li>B dan C gacha: $11\frac{1}{2} - 4 = 7\frac{1}{2}$ soat.</li></ol>
<p><b>Javob:</b> $7\frac{1}{2}$ soat, ya'ni 7 soat 30 minut.</p></div>
<div class="box ex"><b>8-misol.</b> Haydovchi 300 km yo'lni o'rtacha 60 km/soat tezlik bilan o'tmoqchi. Birinchi 120 km ga 2,5 soat sarfladi. Qolgan yo'lni qanday tezlik bilan yurishi kerak?
<ol class="steps"><li>Butun yo'lga ajratilgan vaqt: $300 : 60 = 5$ soat.</li><li>Qolgan vaqt: $5 - 2{,}5 = 2{,}5$ soat; qolgan masofa: $300 - 120 = 180$ km.</li><li>Kerakli tezlik: $180 : 2{,}5 = 72$ km/soat.</li></ol>
<p><b>Javob:</b> 72 km/soat.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Borib-qaytish" masalalarida jami masofani ikki baravar olishni unutishadi. Masalan, A va B orasida 12 km bo'lsa va odam borib kelsa, jami masofa 24 km. O'rtacha tezlik 8 km/soat bo'lsa, jami vaqt $24 : 8 = 3$ soat (1,5 soat emas).</div>

<h3>Kasrlar qatnashgan masalalar: yo'lning qismi berilganda</h3>
<p>Darslikdagi qiyinroq masalalarda yo'lning uzunligi berilmaydi, faqat uning qaysi qismi qancha vaqtda o'tilgani aytiladi. Bunda avval tezligi va vaqti ma'lum qismning uzunligini topamiz, keyin u butun yo'lning qanday qismi ekanidan foydalanib butun yo'lni topamiz.</p>
<div class="box ex"><b>9-misol.</b> Sharif aka yo'lning $\frac{1}{3}$ qismiga $2\frac{1}{4}$ soat sarfladi, qolgan yo'lni 72 km/soat tezlikda $3\frac{3}{4}$ soatda bosib o'tdi. a) U jami necha km yurgan? b) O'rtacha tezligi qancha?
<ol class="steps"><li>Qolgan yo'l — yo'lning $1 - \frac{1}{3} = \frac{2}{3}$ qismi.</li><li>Uning uzunligi: $72 \cdot 3\frac{3}{4} = 72 \cdot \frac{15}{4} = 270$ km.</li><li>Yo'lning $\frac{1}{3}$ qismi: $270 : 2 = 135$ km; butun yo'l: $135 \cdot 3 = 405$ km.</li><li>Jami vaqt: $2\frac{1}{4} + 3\frac{3}{4} = 6$ soat.</li><li>O'rtacha tezlik: $405 : 6 = 67\frac{1}{2}$ km/soat.</li></ol>
<p><b>Javob:</b> a) 405 km; b) $67\frac{1}{2} = 67{,}5$ km/soat.</p></div>
<p>Bunday masalalarda kasrlar mavzusidagi ko'nikmalar kerak bo'ladi: aralash sonni noto'g'ri kasrga aylantirish ($3\frac{3}{4} = \frac{15}{4}$), qismni topish va qismiga ko'ra butunni topish. Agar yo'lning $\frac{2}{3}$ qismi 270 km bo'lsa, butun yo'l $270 : \frac{2}{3} = 270 \cdot \frac{3}{2} = 405$ km — bu ham to'g'ri yo'l.</p>

<h3>To'xtashlar ham jami vaqtga kiradi</h3>
<p>Ko'p masalalarda harakat davomida to'xtash bo'ladi: avtobus bekatda turadi, sayohatchi dam oladi, poyezd stansiyada kutadi. To'xtash paytida masofa qo'shilmaydi, lekin vaqt o'tadi. Agar savol "butun safardagi o'rtacha tezlik" haqida bo'lsa, to'xtash vaqti <b>jami vaqtga qo'shiladi</b>.</p>
<div class="box ex"><b>10-misol.</b> Avtomobil 150 km ni 2 soatda yurdi, keyin 30 minut dam oldi va yana 90 km ni 1,5 soatda bosib o'tdi. Butun safardagi o'rtacha tezlikni toping.
<ol class="steps"><li>Jami masofa: $150 + 90 = 240$ km.</li><li>Jami vaqt (dam olish bilan): $2 + 0{,}5 + 1{,}5 = 4$ soat.</li><li>$v_{\text{o'rt}} = 240 : 4 = 60$ km/soat.</li></ol>
<p><b>Javob:</b> 60 km/soat. (To'xtashni hisobga olmasak, $240 : 3{,}5 \approx 68{,}6$ km/soat chiqar edi — bu "harakatdagi" o'rtacha tezlik.)</p></div>
<div class="box fact"><b>Hayotda.</b> Avtomobil spidometri <b>oniy</b> tezlikni — aynan shu lahzadagi tezlikni ko'rsatadi. Navigator yoki taksi ilovasi esa safar oxirida o'rtacha tezlikni hisoblaydi: bosib o'tilgan yo'lni sarflangan vaqtga bo'ladi. Ba'zi yo'llarda "o'rtacha tezlik nazorati" ishlaydi: kamera mashinani yo'l qismining boshida va oxirida suratga oladi, oradagi masofani vaqtga bo'ladi. Agar natija ruxsat etilgan tezlikdan katta bo'lsa — jarima. Demak, bir joyda sekinlashib, boshqa joyda tezlikni oshirgan haydovchi baribir "ushlanadi".</div>

<h3>Qiziqarli faktlar va qiyinroq savollar</h3>
<div class="box fact"><b>Qiziqarli fakt.</b> Usain Bolt 2009-yilda 100 metrni 9,58 sekundda yugurgan. Uning o'rtacha tezligi $100 : 9{,}58 \approx 10{,}4$ m/s, ya'ni taxminan 37,6 km/soat. Marafon masofasi 42,195 km; kenyalik Kelvin Kiptum 2023-yilda uni 2 soat 0 minut 35 sekundda yugurgan — o'rtacha tezligi taxminan 21 km/soat. Bu tezlik bilan oddiy odam velosipedda yuradi!</div>
<div class="box fact"><b>Tarixdan.</b> Tezlikni masofaning vaqtga nisbati sifatida aniq o'lchash g'oyasini XVII asrda italyan olimi Galileo Galiley rivojlantirgan. U qiya tarnovdan dumalayotgan sharlarning harakatini o'rganib, ular har bir keyingi vaqt oralig'ida oldingisidan ko'proq yo'l o'tishini aniqlagan — ya'ni tezlik o'zgarib boradi. Bunday harakatni ta'riflash uchun aynan o'rtacha tezlik tushunchasi kerak bo'ladi.</div>
<p><b>Mashhur boshqotirma.</b> Haydovchi yo'lning birinchi yarmini 30 km/soat tezlik bilan o'tdi. Ikkinchi yarmini qanday tezlik bilan o'tsa, butun yo'ldagi o'rtacha tezlik 60 km/soat bo'ladi? Ko'pchilik "90" deydi. Tekshirib ko'raylik: yo'lning har bir yarmi 30 km bo'lsin. Birinchi yarmiga $30 : 30 = 1$ soat ketdi. O'rtacha tezlik 60 bo'lishi uchun butun 60 km ga $60 : 60 = 1$ soat ketishi kerak. Lekin bu bir soat <b>allaqachon sarflangan</b>! Ikkinchi yarmini 0 soatda o'tib bo'lmaydi. Demak, javob — <b>hech qanday tezlik bilan mumkin emas</b>.</p>
<div class="box tip"><b>Eslab qoling.</b> Yo'lning ikki teng yarmi $v_1$ va $v_2$ tezliklar bilan o'tilsa, o'rtacha tezlik $v_{\text{o'rt}} = \dfrac{2 v_1 v_2}{v_1 + v_2}$. Masalan, $v_1 = 60$, $v_2 = 40$: $\dfrac{2 \cdot 60 \cdot 40}{100} = 48$ km/soat — 5-misoldagi javobning o'zi. Bu formulani yod olish shart emas: uni har doim "jami masofa ÷ jami vaqt"dan chiqarish mumkin.</div>

<h3>Masala yechish rejasi</h3>
<ol>
<li>Shartni o'qing va yo'l necha qismdan iboratligini aniqlang. Chizma chizing: yo'lni kesma qilib, qismlarga bo'ling.</li>
<li>Jadval tuzing: har bir qism uchun masofa, vaqt, tezlik. Ma'lumlarini yozing.</li>
<li>Birliklarni bir xil qiling (minut → soat, m → km yoki aksincha).</li>
<li>Har bir qatorda yetishmagan kattalikni $S = v \cdot t$ dan toping.</li>
<li>"Jami" qatorida masofalarni va vaqtlarni (to'xtashlar bilan) qo'shing.</li>
<li>O'rtacha tezlik $=$ jami masofa : jami vaqt. Tezliklarni qo'shib 2 ga bo'lmang!</li>
<li>Javobni tekshiring: o'rtacha tezlik eng kichik va eng katta tezlik orasida bo'lishi kerak (to'xtash bo'lmasa).</li>
</ol>

<h3>Xulosa</h3>
<ul>
<li>O'rtacha tezlik — jami masofaning jami vaqtga nisbati: $v_{\text{o'rt}} = \dfrac{S_1 + S_2 + \ldots}{t_1 + t_2 + \ldots}$.</li>
<li>Undan: $S_{\text{jami}} = v_{\text{o'rt}} \cdot t_{\text{jami}}$, $t_{\text{jami}} = S_{\text{jami}} : v_{\text{o'rt}}$.</li>
<li>Qismlarni jadvalga yozing: masofalar va vaqtlar qo'shiladi, tezliklar qo'shilmaydi.</li>
<li>O'rtacha tezlik tezliklarning o'rta arifmetigiga faqat har bir tezlik bilan bir xil vaqt yurilganda teng bo'ladi.</li>
<li>Borib-qaytishda (masofalar teng) o'rtacha tezlik sekin tezlikka yaqinroq: 60 va 40 → 48 km/soat.</li>
<li>To'xtash vaqti jami vaqtga kiradi. Birliklar mos bo'lsin: $1 \text{ m/s} = 3{,}6 \text{ km/soat}$, minut $: 60$ = soat.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Davron aka X shahardan Y shahargacha 40 km ni $\frac{1}{2}$ soatda, Y dan Z gacha 120 km ni $1\frac{1}{2}$ soatda bosib o'tdi. Uning o'rtacha tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>Jami masofa: $40 + 120 = 160$ km.</li><li>Jami vaqt: $\frac{1}{2} + 1\frac{1}{2} = 2$ soat.</li><li>O'rtacha tezlik: $160 : 2 = 80$ km/soat.</li></ol>`,
      a: String.raw`80 km/soat`
    },
    {
      q: String.raw`A va B shaharlar orasi 12 km. Abdusamad aka A dan B ga yugurib borib keldi. Butun yo'ldagi o'rtacha tezligi 8 km/soat bo'lsa, u qancha vaqt sarflagan?`,
      steps: String.raw`<ol class="steps"><li>Borib-qaytish: jami masofa $12 \cdot 2 = 24$ km.</li><li>Jami vaqt $=$ jami masofa : o'rtacha tezlik $= 24 : 8 = 3$ soat.</li></ol>`,
      a: String.raw`3 soat`
    },
    {
      q: String.raw`Bobur aka yo'lning birinchi qismida 80 km/soat tezlik bilan 2 soat yurdi. Qolgan qismi 181 km, butun yo'lga $5\frac{1}{2}$ soat sarfladi. a) Jami masofa qancha? b) O'rtacha tezlik qancha?`,
      steps: String.raw`<ol class="steps"><li>Birinchi qism: $80 \cdot 2 = 160$ km.</li><li>a) Jami masofa: $160 + 181 = 341$ km.</li><li>b) O'rtacha tezlik: $341 : 5\frac{1}{2} = 341 \cdot \frac{2}{11} = 62$ km/soat.</li></ol>`,
      a: String.raw`a) 341 km; b) 62 km/soat`
    },
    {
      q: String.raw`Komil aka 435 km uzoqlikdagi K shaharga yo'lga chiqdi. Avval $2\frac{1}{4}$ soat yurdi, so'ng qolgan 300 km ni 80 km/soat tezlik bilan o'tdi. a) U jami qancha vaqt yo'lda bo'lgan? b) O'rtacha tezligi qancha?`,
      steps: String.raw`<ol class="steps"><li>Ikkinchi qism vaqti: $300 : 80 = 3\frac{3}{4}$ soat.</li><li>a) Jami vaqt: $2\frac{1}{4} + 3\frac{3}{4} = 6$ soat.</li><li>b) $435 : 6 = 72\frac{1}{2} = 72{,}5$ km/soat.</li></ol>`,
      a: String.raw`a) 6 soat; b) 72,5 km/soat`
    },
    {
      q: String.raw`Shirin velosipedda $3\frac{1}{2}$ soatda yo'lning $\frac{3}{5}$ qismini, qolgan qismini esa 20 km/soat tezlikda $1\frac{1}{2}$ soatda bosib o'tdi. a) Jami masofa qancha? b) O'rtacha tezligi qancha?`,
      steps: String.raw`<ol class="steps"><li>Qolgan qism — yo'lning $\frac{2}{5}$ qismi: $20 \cdot 1\frac{1}{2} = 30$ km.</li><li>Yo'lning $\frac{1}{5}$ qismi: $30 : 2 = 15$ km; butun yo'l: $15 \cdot 5 = 75$ km.</li><li>Jami vaqt: $3\frac{1}{2} + 1\frac{1}{2} = 5$ soat.</li><li>b) $75 : 5 = 15$ km/soat.</li></ol>`,
      a: String.raw`a) 75 km; b) 15 km/soat`
    },
    {
      q: String.raw`Avtomobil 120 km yo'lni 60 km/soat tezlik bilan bordi va 40 km/soat tezlik bilan qaytdi. O'rtacha tezlik 50 km/soat ekani to'g'rimi?`,
      steps: String.raw`<ol class="steps"><li>Borish vaqti: $120 : 60 = 2$ soat; qaytish vaqti: $120 : 40 = 3$ soat.</li><li>Jami: 240 km, 5 soat.</li><li>$v_{\text{o'rt}} = 240 : 5 = 48$ km/soat. Demak, 50 — noto'g'ri (tezliklarni qo'shib 2 ga bo'lish xatosi).</li></ol>`,
      a: String.raw`Yo'q, 48 km/soat`
    },
    {
      q: String.raw`Avtobus 2 soat 45 km/soat tezlik bilan, so'ng 3 soat 60 km/soat tezlik bilan yurdi. O'rtacha tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>Masofalar: $45 \cdot 2 = 90$ km, $60 \cdot 3 = 180$ km. Jami 270 km.</li><li>Jami vaqt: $2 + 3 = 5$ soat.</li><li>$270 : 5 = 54$ km/soat. (O'rta arifmetik 52,5 — noto'g'ri, chunki vaqtlar teng emas.)</li></ol>`,
      a: String.raw`54 km/soat`
    },
    {
      q: String.raw`Sayyoh 8 km ni 2 soatda yurdi, 1 soat dam oldi va yana 7 km ni 2 soatda yurdi. Butun safardagi o'rtacha tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>Jami masofa: $8 + 7 = 15$ km.</li><li>Jami vaqt (dam olish bilan): $2 + 1 + 2 = 5$ soat.</li><li>$15 : 5 = 3$ km/soat.</li></ol>`,
      a: String.raw`3 km/soat`
    },
    {
      q: String.raw`Yuguruvchi 1200 m ni 4 minutda, keyingi 600 m ni 2 minutda yugurdi. O'rtacha tezligini m/s va km/soat da toping.`,
      steps: String.raw`<ol class="steps"><li>Jami masofa: 1800 m; jami vaqt: 6 minut $= 360$ s.</li><li>$1800 : 360 = 5$ m/s.</li><li>$5 \cdot 3{,}6 = 18$ km/soat.</li></ol>`,
      a: String.raw`5 m/s = 18 km/soat`
    },
    {
      q: String.raw`Haydovchi 300 km yo'lni o'rtacha 60 km/soat tezlik bilan o'tmoqchi. Birinchi 120 km ga 2,5 soat sarfladi. Qolgan yo'lni qanday tezlik bilan yurishi kerak?`,
      steps: String.raw`<ol class="steps"><li>Butun yo'lga vaqt: $300 : 60 = 5$ soat.</li><li>Qolgan vaqt: $5 - 2{,}5 = 2{,}5$ soat; qolgan masofa: $300 - 120 = 180$ km.</li><li>$180 : 2{,}5 = 72$ km/soat.</li></ol>`,
      a: String.raw`72 km/soat`
    }
  ],
  homework: [
    { q: String.raw`Avtomobil 150 km ni 3 soatda bosib o'tdi. O'rtacha tezligini toping (km/soat).`, a: ["50", "50 km/soat"] },
    { q: String.raw`Velosipedchi birinchi 12 km ni 1 soatda, keyingi 18 km ni 2 soatda o'tdi. O'rtacha tezligini toping (km/soat).`, a: ["10", "10 km/soat"], hint: String.raw`Masofalarni alohida, vaqtlarni alohida qo'shing.` },
    { q: String.raw`Piyoda birinchi soatda 3 km, ikkinchi soatda 5 km, uchinchi soatda 4 km yurdi. O'rtacha tezligi necha km/soat?`, a: ["4", "4 km/soat"] },
    { q: String.raw`Yuguruvchi 100 m ni 20 s da, 150 m ni 30 s da, 50 m ni 10 s da yugurdi. O'rtacha tezligini m/s da toping.`, a: ["5", "5 m/s"] },
    { q: String.raw`Avtomobil 90 km ni 1 soatda, keyin 150 km ni 2 soatda o'tdi. O'rtacha tezligi necha km/soat?`, a: ["80", "80 km/soat"] },
    { q: String.raw`Avtobusning o'rtacha tezligi 45 km/soat, u 4 soat yo'lda bo'ldi. U qancha masofa (km) bosib o'tgan?`, a: ["180", "180 km"] },
    { q: String.raw`Poyezd 210 km ni o'rtacha 60 km/soat tezlik bilan o'tdi. U qancha vaqt yurgan? Javobni soatda yozing (masalan 2,5).`, a: ["3,5", "3.5", "7/2"] },
    { q: String.raw`Avtobus 2 soat 50 km/soat tezlik bilan, keyin 3 soat 60 km/soat tezlik bilan yurdi. O'rtacha tezligi necha km/soat?`, a: ["56", "56 km/soat"], hint: String.raw`Avval har bir qismdagi masofani toping.` },
    { q: String.raw`Poyezd 3 soat 80 km/soat, keyin 1 soat 100 km/soat tezlik bilan yurdi. O'rtacha tezligi necha km/soat?`, a: ["85", "85 km/soat"] },
    { q: String.raw`Kema 40 km ni 20 km/soat tezlik bilan, keyin 60 km ni 30 km/soat tezlik bilan suzdi. O'rtacha tezligi necha km/soat?`, a: ["25", "25 km/soat"], hint: String.raw`Har bir qism vaqtini $t = S : v$ bilan toping.` },
    { q: String.raw`5 m/s tezlikni km/soat ga aylantiring.`, a: ["18", "18 km/soat"] },
    { q: String.raw`72 km/soat tezlikni m/s ga aylantiring.`, a: ["20", "20 m/s"] },
    { q: String.raw`Avtomobil 120 km yo'lni 60 km/soat tezlik bilan bordi va xuddi shu yo'ldan 40 km/soat tezlik bilan qaytdi. Butun yo'ldagi o'rtacha tezlik necha km/soat?`, a: ["48", "48 km/soat"], hint: String.raw`Tezliklarni qo'shib 2 ga bo'lmang — jami masofani jami vaqtga bo'ling.` },
    { q: String.raw`Velosipedchi 60 km ni 30 km/soat, keyingi 60 km ni 20 km/soat tezlik bilan o'tdi. O'rtacha tezligi necha km/soat?`, a: ["24", "24 km/soat"] },
    { q: String.raw`Avtomobil 2 soat 70 km/soat va yana 2 soat 50 km/soat tezlik bilan yurdi. O'rtacha tezligi necha km/soat?`, a: ["60", "60 km/soat"] },
    { q: String.raw`Mototsiklchi 45 km ni 40 minutda bosib o'tdi. O'rtacha tezligi necha km/soat? Javobni o'nli kasr ko'rinishida yozing (masalan 52,5).`, a: ["67,5", "67.5", "135/2"], hint: String.raw`40 minut $= \frac{2}{3}$ soat.` },
    { q: String.raw`Piyoda 2 km ni 30 minutda, keyin 3 km ni 45 minutda yurdi. O'rtacha tezligi necha km/soat?`, a: ["4", "4 km/soat"] },
    { q: String.raw`Avtomobil 100 km ni 50 km/soat tezlik bilan yurdi, 1 soat to'xtab turdi, so'ng 150 km ni 75 km/soat tezlik bilan o'tdi. Butun safardagi (to'xtash bilan) o'rtacha tezlik necha km/soat?`, a: ["50", "50 km/soat"], hint: String.raw`To'xtash vaqti ham jami vaqtga kiradi.` },
    { q: String.raw`Velosipedchi 24 km ni $1\frac{1}{2}$ soatda, keyin 16 km ni 1 soatda o'tdi. O'rtacha tezligi necha km/soat?`, a: ["16", "16 km/soat"] },
    { q: String.raw`Avtomobil 6 soat yo'lda bo'ldi va o'rtacha tezligi 50 km/soat bo'ldi. Birinchi 4 soatda u 45 km/soat tezlik bilan yurgan. Qolgan 2 soatda qanday tezlik bilan yurgan (km/soat)?`, a: ["60", "60 km/soat"] },
    { q: String.raw`Yo'l uzunligi 400 km, butun yo'ldagi o'rtacha tezlik 80 km/soat. Birinchi 160 km ga 2 soat ketdi. Qolgan yo'lga necha soat ketgan?`, a: ["3", "3 soat"] },
    { q: String.raw`Poyezd 240 km ni 4 soatda o'tdi, so'ng yana 360 km yurdi. Butun yo'ldagi o'rtacha tezligi 75 km/soat. Poyezd ikkinchi qismda qanday tezlik bilan yurgan (km/soat)?`, a: ["90", "90 km/soat"], hint: String.raw`Avval jami vaqtni toping: jami masofa : o'rtacha tezlik.` },
    { q: String.raw`Avtomobil 30 km ni 60 km/soat, 40 km ni 80 km/soat, 50 km ni 50 km/soat tezlik bilan o'tdi. O'rtacha tezligi necha km/soat?`, a: ["60", "60 km/soat"] },
    { q: String.raw`Haydovchi yo'lning $\frac{1}{4}$ qismini $1\frac{1}{2}$ soatda o'tdi, qolgan qismini 60 km/soat tezlik bilan $4\frac{1}{2}$ soatda o'tdi. Yo'lning uzunligi necha km?`, a: ["360", "360 km"], hint: String.raw`Qolgan qism — yo'lning $\frac{3}{4}$ qismi.` },
    { q: String.raw`Oldingi masaladagi haydovchining butun yo'ldagi o'rtacha tezligi necha km/soat?`, a: ["60", "60 km/soat"] },
    { q: String.raw`Aziza uydan maktabgacha avval 600 m ni piyoda 10 minutda, keyin 1800 m ni avtobusda 5 minutda bosib o'tdi. Uning o'rtacha tezligi necha m/min?`, a: ["160", "160 m/min"] },
    { q: String.raw`Sayyoh tog'ga 6 km yo'lni 3 soatda chiqdi va xuddi shu yo'ldan 1 soatda tushdi. Butun yo'ldagi o'rtacha tezligi necha km/soat?`, a: ["3", "3 km/soat"], hint: String.raw`Jami masofa 12 km.` },
    { q: String.raw`Avtomobil 2 soat 30 minut 80 km/soat tezlik bilan, keyin 1 soat 30 minut 60 km/soat tezlik bilan yurdi. O'rtacha tezligi necha km/soat? Javobni o'nli kasr ko'rinishida yozing.`, a: ["72,5", "72.5", "145/2"] },
    { q: String.raw`Velosipedchi birinchi soatda 18 km, ikkinchi soatda 14 km, uchinchi soatda 13 km yurdi. O'rtacha tezligi necha km/soat?`, a: ["15", "15 km/soat"] },
    { q: String.raw`Samolyot 1200 km ni 1,5 soatda uchdi, aeroportda 30 minut turdi va yana 900 km ni 1 soatda uchdi. Butun safardagi (to'xtash bilan) o'rtacha tezligi necha km/soat?`, a: ["700", "700 km/soat"] },
    { q: String.raw`Shahnoza yo'lning $\frac{2}{5}$ qismini 2 soatda o'tdi, qolgan qismini 54 km/soat tezlik bilan $2\frac{1}{2}$ soatda o'tdi. Yo'lning uzunligi necha km?`, a: ["225", "225 km"] },
    { q: String.raw`Oldingi masaladagi Shahnozaning butun yo'ldagi o'rtacha tezligi necha km/soat?`, a: ["50", "50 km/soat"] },
    { q: String.raw`Yuguruvchi 42 km masofaning birinchi 21 km ini 1 soat 30 minutda, ikkinchi 21 km ini 2 soatda yugurdi. O'rtacha tezligi necha km/soat?`, a: ["12", "12 km/soat"] },
    { q: String.raw`Qayiq daryo oqimi bo'ylab 30 km ni 2 soatda, oqimga qarshi xuddi shu 30 km ni 3 soatda suzdi. Butun yo'ldagi o'rtacha tezligi necha km/soat?`, a: ["12", "12 km/soat"] },
    { q: String.raw`Avtobus 18 km yo'lni bekatlarsiz 30 minutda o'tadi. Bir kuni u yo'lda 6 ta bekatda har birida 1 minutdan to'xtadi. Shu safardagi o'rtacha tezligi necha km/soat?`, a: ["30", "30 km/soat"], hint: String.raw`Jami vaqt: $30 + 6 = 36$ minut. Uni soatga aylantiring.` },
    { q: String.raw`Yo'l uzunligi 90 km. Avtomobil birinchi 60 km ni 40 km/soat tezlik bilan o'tdi. Butun yo'ldagi o'rtacha tezlik 45 km/soat bo'lishi uchun qolgan 30 km ni qanday tezlik (km/soat) bilan o'tishi kerak?`, a: ["60", "60 km/soat"] },
    { q: String.raw`* Haydovchi yo'lning birinchi yarmini 30 km/soat, ikkinchi yarmini 60 km/soat tezlik bilan o'tdi. Butun yo'ldagi o'rtacha tezlik necha km/soat?`, a: ["40", "40 km/soat"], hint: String.raw`Yo'l uzunligini o'zingiz tanlang, masalan 120 km.` },
    { q: String.raw`* Velosipedchi yo'lning birinchi yarmini 30 km/soat tezlik bilan o'tdi. Ikkinchi yarmini qanday tezlik (km/soat) bilan o'tsa, butun yo'ldagi o'rtacha tezlik 40 km/soat bo'ladi?`, a: ["60", "60 km/soat"] },
    { q: String.raw`* Haydovchi yo'lning birinchi yarmini 30 km/soat tezlik bilan o'tdi. Ikkinchi yarmida tezlikni qanchalik oshirmasin, butun yo'ldagi o'rtacha tezlik 60 km/soat bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`Yo'l 60 km bo'lsin. 60 km/soat o'rtacha tezlik uchun qancha vaqt kerak, birinchi yarmiga qancha vaqt ketdi?` },
    { q: String.raw`* Mototsiklchi yo'lning $\frac{1}{3}$ qismini 20 km/soat, qolgan $\frac{2}{3}$ qismini 40 km/soat tezlik bilan o'tdi. O'rtacha tezligi necha km/soat?`, a: ["30", "30 km/soat"] }
  ],
  test: [
    {
      q: String.raw`Avtomobil 200 km ni 4 soatda bosib o'tdi. Uning o'rtacha tezligi qancha?`,
      o: [String.raw`40 km/soat`, String.raw`50 km/soat`, String.raw`800 km/soat`, String.raw`60 km/soat`],
      c: 1,
      e: String.raw`$200 : 4 = 50$ km/soat. 800 — masofani vaqtga ko'paytirish xatosi.`
    },
    {
      q: String.raw`O'rtacha tezlik qanday topiladi?`,
      o: [String.raw`tezliklar yig'indisi : 2`, String.raw`jami vaqt : jami masofa`, String.raw`jami masofa : jami vaqt`, String.raw`jami masofa · jami vaqt`],
      c: 2,
      e: String.raw`Ta'rif bo'yicha o'rtacha tezlik — jami masofaning jami vaqtga nisbati. Tezliklarni qo'shib 2 ga bo'lish umuman olganda noto'g'ri.`
    },
    {
      q: String.raw`Poyezdning o'rtacha tezligi 70 km/soat, u 3 soat yurdi. U qancha masofa bosib o'tgan?`,
      o: [String.raw`210 km`, String.raw`73 km`, String.raw`$23\frac{1}{3}$ km`, String.raw`240 km`],
      c: 0,
      e: String.raw`$S = v_{\text{o'rt}} \cdot t = 70 \cdot 3 = 210$ km.`
    },
    {
      q: String.raw`Yuguruvchi 100 m ni 20 s da, keyin 200 m ni 30 s da yugurdi. O'rtacha tezligi qancha?`,
      o: [String.raw`5 m/s`, String.raw`$5\frac{5}{6}$ m/s`, String.raw`7,5 m/s`, String.raw`6 m/s`],
      c: 3,
      e: String.raw`Jami: 300 m, 50 s. $300 : 50 = 6$ m/s. $5\frac{5}{6}$ — qismlardagi tezliklar (5 va $6\frac{2}{3}$) ning o'rta arifmetigi, bu xato.`
    },
    {
      q: String.raw`Avtomobil 90 km yo'lni 45 km/soat tezlik bilan bordi va 90 km/soat tezlik bilan qaytdi. O'rtacha tezligi qancha?`,
      o: [String.raw`67,5 km/soat`, String.raw`60 km/soat`, String.raw`45 km/soat`, String.raw`135 km/soat`],
      c: 1,
      e: String.raw`Borish $90 : 45 = 2$ soat, qaytish $90 : 90 = 1$ soat. $180 : 3 = 60$ km/soat. 67,5 — tezliklarning o'rta arifmetigi (xato).`
    },
    {
      q: String.raw`Velosipedchi 1 soat 40 km/soat, keyin 2 soat 70 km/soat tezlik bilan yurdi. O'rtacha tezligi qancha?`,
      o: [String.raw`55 km/soat`, String.raw`110 km/soat`, String.raw`60 km/soat`, String.raw`65 km/soat`],
      c: 2,
      e: String.raw`Masofa: $40 + 140 = 180$ km, vaqt 3 soat. $180 : 3 = 60$ km/soat. 55 — vaqtlar teng emasligini hisobga olmaslik.`
    },
    {
      q: String.raw`Yo'l uzunligi 420 km, o'rtacha tezlik 60 km/soat. Birinchi 180 km ga 3 soat ketdi. Qolgan yo'lga qancha vaqt ketgan?`,
      o: [String.raw`4 soat`, String.raw`7 soat`, String.raw`3 soat`, String.raw`$4\frac{1}{2}$ soat`],
      c: 0,
      e: String.raw`Jami vaqt $420 : 60 = 7$ soat, qolgani $7 - 3 = 4$ soat.`
    },
    {
      q: String.raw`Haydovchi yo'lning birinchi yarmini 40 km/soat, ikkinchi yarmini 60 km/soat tezlik bilan o'tdi. Butun yo'ldagi o'rtacha tezlik qancha?`,
      o: [String.raw`50 km/soat`, String.raw`52 km/soat`, String.raw`100 km/soat`, String.raw`48 km/soat`],
      c: 3,
      e: String.raw`Yo'l 240 km bo'lsin: $120 : 40 = 3$ soat, $120 : 60 = 2$ soat. $240 : 5 = 48$ km/soat. 50 — klassik xato.`
    },
    {
      q: String.raw`Haydovchi yo'lning $\frac{2}{5}$ qismini 2 soatda o'tdi, qolgan qismini 75 km/soat tezlik bilan 2 soatda o'tdi. Butun yo'ldagi o'rtacha tezlik qancha?`,
      o: [String.raw`62,5 km/soat`, String.raw`75 km/soat`, String.raw`50 km/soat`, String.raw`60 km/soat`],
      c: 0,
      e: String.raw`Qolgan $\frac{3}{5}$ qism: $75 \cdot 2 = 150$ km, demak $\frac{1}{5}$ qism 50 km, butun yo'l 250 km. $250 : 4 = 62{,}5$ km/soat.`
    },
    {
      q: String.raw`Yo'l 200 km. Avtomobil birinchi 100 km ni 50 km/soat tezlik bilan o'tdi. Butun yo'ldagi o'rtacha tezlik 80 km/soat bo'lishi uchun qolgan 100 km ni qanday tezlik bilan o'tishi kerak?`,
      o: [String.raw`110 km/soat`, String.raw`130 km/soat`, String.raw`200 km/soat`, String.raw`100 km/soat`],
      c: 2,
      e: String.raw`Butun yo'lga $200 : 80 = 2{,}5$ soat. Birinchi yarmiga $100 : 50 = 2$ soat ketdi, qolgani 0,5 soat. $100 : 0{,}5 = 200$ km/soat. 110 — "$(50 + v) : 2 = 80$" xatosi.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"O'rtacha tezlik\" mavzusi, 15–19-betlar.",
    "Matematika darsligi, 2-qism (M6-2) — \"Tezlik, masofa, vaqt\" va \"Ikki xil tezlikdagi harakat\" mavzulari.",
    "G. Galilei. \"Discorsi e dimostrazioni matematiche intorno a due nuove scienze\" (Ikki yangi fan haqida suhbatlar), 1638.",
    "World Athletics — erkaklar o'rtasidagi 100 m (2009) va marafon (2023) bo'yicha jahon rekordlari."
  ]
};
