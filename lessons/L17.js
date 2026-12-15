// 17-dars: Foizga doir masalalar
export default {
  n: 17,
  title: "Foizga doir masalalar",
  book: "M6-1, 98",
  goals: [
    "Bu darsdan keyin siz foizga doir uch asosiy masalani (sonning foizi, foiziga ko'ra son, necha foiz) bir qarashda ajratib, \"1% usuli\" yoki kasr usuli bilan yecha olasiz.",
    "Bu darsdan keyin siz sonni berilgan foizga oshirish va kamaytirishni, chegirmali narxni va chegirmagacha bo'lgan narxni topa olasiz.",
    "Bu darsdan keyin siz o'sish va kamayish foizini hisoblab, ketma-ket o'zgarishlar va \"qolganining foizi\" kabi murakkab shartlarda adashmaysiz.",
    "Bu darsdan keyin siz bank omonati foizini, eritma va aralashmalardagi moddaning foizini hisoblay olasiz.",
    "Bu darsdan keyin siz nisbat va foizni bir-biriga o'tkazib, ulush o'zgaradigan masalalarni chizma-model yordamida yecha olasiz."
  ],
  theory: String.raw`
<h3>Foiz — yuzdan bir ulush: bosqichni yakunlaymiz</h3>
<p>Bu dars "Nisbat va foiz" bosqichining yakuniy darsi. Oldingi darslarda biz nisbatni, uch miqdor nisbatini, foizning ma'nosini, sonning foizini va foiziga ko'ra sonning o'zini topishni, o'sish va kamayish foizini o'rgandik. Endi bu bilimlarning hammasini aralash masalalarda qo'llaymiz. Hayotda masalalar "bu — sonning foizini topish masalasi" degan yorliq bilan kelmaydi. Do'kondagi chegirma, bankdagi omonat, oshxonadagi sharbat, sinfdagi qizlar ulushi — barchasida biz o'zimiz qaysi usulni qo'llashni tanlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Sonning <b>bir foizi</b> (1%) — shu sonning yuzdan bir qismi: $1\% = \frac{1}{100}$. Masalan, $p\%$ yozuvi $\frac{p}{100}$ kasrni bildiradi: $35\% = \frac{35}{100} = \frac{7}{20}$, $120\% = \frac{120}{100} = \frac{6}{5}$.</div>
<p>Foiz masalalarida eng muhim savol: <b>100% nima?</b> Ya'ni qaysi miqdor "butun" deb olinyapti? Chegirmada — dastlabki narx, o'sishda — avvalgi qiymat, eritmada — butun eritmaning massasi. Butunni to'g'ri tanlasangiz, masalaning yarmi yechildi.</p>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="100 ta katakchadan iborat kvadrat, 35 tasi bo'yalgan"><g stroke="var(--line)" stroke-width="1">
<rect x="20" y="20" width="200" height="200" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="20" y="20" width="60" height="200" fill="var(--blue2)" fill-opacity="0.45"/>
<rect x="80" y="20" width="20" height="100" fill="var(--blue2)" fill-opacity="0.45"/>
<line x1="40" y1="20" x2="40" y2="220"/><line x1="60" y1="20" x2="60" y2="220"/><line x1="80" y1="20" x2="80" y2="220"/><line x1="100" y1="20" x2="100" y2="220"/><line x1="120" y1="20" x2="120" y2="220"/><line x1="140" y1="20" x2="140" y2="220"/><line x1="160" y1="20" x2="160" y2="220"/><line x1="180" y1="20" x2="180" y2="220"/><line x1="200" y1="20" x2="200" y2="220"/>
<line x1="20" y1="40" x2="220" y2="40"/><line x1="20" y1="60" x2="220" y2="60"/><line x1="20" y1="80" x2="220" y2="80"/><line x1="20" y1="100" x2="220" y2="100"/><line x1="20" y1="120" x2="220" y2="120"/><line x1="20" y1="140" x2="220" y2="140"/><line x1="20" y1="160" x2="220" y2="160"/><line x1="20" y1="180" x2="220" y2="180"/><line x1="20" y1="200" x2="220" y2="200"/></g>
<text x="250" y="70" fill="currentColor" font-size="18" font-weight="700">100 katak = 100% (butun)</text>
<text x="250" y="110" fill="currentColor" font-size="18">bo'yalgan: 35 katak</text>
<text x="250" y="150" fill="currentColor" font-size="18">35 ta 100 tadan = 35%</text>
<text x="250" y="190" fill="currentColor" font-size="18">35% = 35/100 = 7/20</text></svg><figcaption>Yuz katakli kvadrat: har bir katak butunning 1% i.</figcaption></figure>

<h3>Uch asosiy masala — uchta savol, bitta formula</h3>
<p>Foizga doir har qanday masala oxir-oqibat uchta "g'isht" dan quriladi. Ularning barchasi bitta tenglikdan kelib chiqadi: $$\text{qism} = \text{butun} \cdot \frac{p}{100}.$$ Uchta miqdordan ikkitasi ma'lum bo'lsa, uchinchisini topamiz.</p>
<table class="tbl">
<tr><th>Nima ma'lum?</th><th>Nima so'ralyapti?</th><th>Amal</th><th>Misol</th></tr>
<tr><td>butun $a$ va foiz $p$</td><td>qism (sonning foizi)</td><td>$a \cdot \frac{p}{100}$</td><td>240 ning 35% i $= 84$</td></tr>
<tr><td>qism $b$ va foiz $p$</td><td>butun (foiziga ko'ra son)</td><td>$b : \frac{p}{100}$</td><td>15% i 36 bo'lgan son $= 240$</td></tr>
<tr><td>qism $b$ va butun $a$</td><td>necha foiz?</td><td>$\frac{b}{a} \cdot 100\%$</td><td>42 soni 120 ning 35% i</td></tr>
</table>
<p>Har bir turni ikki usulda yechish mumkin: <b>"1% usuli"</b> (avval 1% ni topamiz, keyin kerakli foizni) va <b>kasr usuli</b> (foizni kasrga aylantirib ko'paytiramiz yoki bo'lamiz). Darslik ko'pincha 1% usulini strelka bilan yozadi: "100% → 240", "1% → 2,4", "35% → 84".</p>
<div class="box ex"><b>1-misol.</b> 240 ning 35% ini toping.
<ol class="steps">
<li>100% → 240, demak 1% → $240 : 100 = 2{,}4$.</li>
<li>35% → $2{,}4 \cdot 35 = 84$.</li>
<li>Kasr usuli bilan tekshiramiz: $240 \cdot \frac{35}{100} = \frac{240 \cdot 7}{20} = 12 \cdot 7 = 84$.</li>
</ol>
<p><b>Javob:</b> 84.</p></div>
<div class="box ex"><b>2-misol.</b> Sonning 15% i 36 ga teng. Sonni toping.
<ol class="steps">
<li>15% → 36, demak 1% → $36 : 15 = 2{,}4$.</li>
<li>100% → $2{,}4 \cdot 100 = 240$.</li>
<li>Kasr usuli: $36 : \frac{15}{100} = 36 \cdot \frac{100}{15} = 240$. Tekshiruv: $240 \cdot 0{,}15 = 36$ ✓.</li>
</ol>
<p><b>Javob:</b> 240.</p></div>
<div class="box ex"><b>3-misol.</b> 42 soni 120 ning necha foizini tashkil qiladi?
<ol class="steps">
<li>Qismni butunga bo'lamiz: $\frac{42}{120} = \frac{7}{20}$.</li>
<li>Foizga o'tkazamiz: $\frac{7}{20} \cdot 100\% = 35\%$.</li>
</ol>
<p><b>Javob:</b> 35%.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Foiz ma'lum va butun noma'lum bo'lsa — <b>bo'lamiz</b>, javob qismdan katta chiqadi (agar foiz 100 dan kichik bo'lsa). "Necha foiz?" deb so'ralsa — qismni <b>butunga</b> bo'lamiz, aksincha emas.</div>

<h3>Sonni foizga oshirish va kamaytirish — 100% ga qo'shamiz yoki ayiramiz</h3>
<p>"Klub a'zolari 20% ga oshdi" degani: yangi son eski sonning $100\% + 20\% = 120\%$ i. "Baliq 20% kam keltirildi" degani: yangi son eski sonning $100\% - 20\% = 80\%$ i. Shuning uchun bunday masalalarni ikki xil yechish mumkin: o'zgarishni alohida topib qo'shish/ayirish yoki darhol 120% (80%) ni topish.</p>
<figure class="fig"><svg viewBox="0 0 540 200" role="img" aria-label="Chizma-model: o'tgan yil 100 foiz 2200 kishi, bu yil 120 foiz"><text x="20" y="40" fill="currentColor" font-size="16">o'tgan yil</text><rect x="110" y="20" width="350" height="34" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><text x="285" y="43" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">100% = 2200</text>
<text x="20" y="110" fill="currentColor" font-size="16">bu yil</text><rect x="110" y="90" width="350" height="34" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="460" y="90" width="70" height="34" fill="var(--red)" fill-opacity="0.4" stroke="var(--red)" stroke-width="2"/><text x="285" y="113" text-anchor="middle" fill="currentColor" font-size="16">100%</text><text x="495" y="113" text-anchor="middle" fill="currentColor" font-size="15">20%</text>
<line x1="110" y1="140" x2="530" y2="140" stroke="currentColor" stroke-width="1.5"/><line x1="110" y1="134" x2="110" y2="146" stroke="currentColor" stroke-width="1.5"/><line x1="530" y1="134" x2="530" y2="146" stroke="currentColor" stroke-width="1.5"/><text x="320" y="170" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">120% = ?</text></svg><figcaption>O'sish: eski miqdor 100%, yangisi $100\% + 20\% = 120\%$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> O'tgan yili salomatlik klubiga 2200 kishi a'zo edi. Bu yil a'zolar soni 20% ga oshdi. Bu yil necha a'zo bor?
<ol class="steps">
<li>1-usul: 100% → 2200, 1% → 22, 120% → $22 \cdot 120 = 2640$.</li>
<li>2-usul: o'sish $2200 \cdot \frac{20}{100} = 440$; yangi son $2200 + 440 = 2640$.</li>
</ol>
<p><b>Javob:</b> 2640 a'zo.</p></div>
<div class="box ex"><b>5-misol.</b> Dushanba kuni bozorga 120 kg baliq, seshanba kuni esa 20% kamroq baliq keltirildi. Seshanba kuni qancha baliq keltirildi?
<ol class="steps">
<li>Seshanba — dushanbaning $100\% - 20\% = 80\%$ i.</li>
<li>1% → $120 : 100 = 1{,}2$ kg; 80% → $1{,}2 \cdot 80 = 96$ kg.</li>
<li>Tekshiruv: kamayish $120 - 96 = 24$ kg, $\frac{24}{120} = \frac{1}{5} = 20\%$ ✓.</li>
</ol>
<p><b>Javob:</b> 96 kg.</p></div>
<div class="box rule"><b>Qoida.</b> $a$ sonni $p\%$ ga oshirsak: $a \cdot \frac{100 + p}{100}$. $p\%$ ga kamaytirsak: $a \cdot \frac{100 - p}{100}$. Masalan, 15% ga oshirish — $1{,}15$ ga ko'paytirish, 15% ga kamaytirish — $0{,}85$ ga ko'paytirish.</div>

<h3>Chegirma — narxning bir qismi kechiriladi</h3>
<div class="box def"><b>Ta'rif.</b> <b>Chegirma</b> — narxning kamaytirilgan qismi. Chegirma foizi har doim <b>dastlabki (chegirmasiz) narxga</b> nisbatan hisoblanadi. $p\%$ chegirmadan keyin xaridor dastlabki narxning $(100 - p)\%$ ini to'laydi.</div>
<div class="box ex"><b>6-misol.</b> 420 000 so'mlik soat 15% chegirma bilan sotilmoqda. Uning yangi narxi qancha?
<ol class="steps">
<li>1-usul: to'lanadigan qism $100\% - 15\% = 85\%$. 1% → $420\,000 : 100 = 4200$ so'm, 85% → $4200 \cdot 85 = 357\,000$ so'm.</li>
<li>2-usul: chegirma $420\,000 \cdot \frac{15}{100} = 63\,000$ so'm; narx $420\,000 - 63\,000 = 357\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 357 000 so'm.</p></div>
<div class="box ex"><b>7-misol.</b> Narimon 112 000 so'mlik poyabzalni chegirma bilan 98 000 so'mga sotib oldi. Necha foiz chegirma berilgan?
<ol class="steps">
<li>Chegirma miqdori: $112\,000 - 98\,000 = 14\,000$ so'm.</li>
<li>Uni <b>dastlabki</b> narxga bo'lamiz: $\frac{14\,000}{112\,000} = \frac{1}{8}$.</li>
<li>$\frac{1}{8} \cdot 100\% = 12{,}5\%$.</li>
</ol>
<p><b>Javob:</b> 12,5% chegirma.</p></div>
<p>Ba'zan chegirmali narx ma'lum, dastlabki narx esa noma'lum bo'ladi. Bu — foiziga ko'ra sonning o'zini topish masalasi.</p>
<div class="box ex"><b>8-misol.</b> Hamid aka 20% chegirma bilan telefonni 600 000 so'mga oldi. Tohir aka xuddi shunday telefonni 630 000 so'mga oldi. Tohir akaga necha foiz chegirma berilgan?
<ol class="steps">
<li>Hamid aka dastlabki narxning $100\% - 20\% = 80\%$ ini to'lagan: 80% → 600 000 so'm.</li>
<li>20% → $600\,000 : 4 = 150\,000$ so'm; 100% → $150\,000 \cdot 5 = 750\,000$ so'm — dastlabki narx.</li>
<li>Tohir akaning chegirmasi: $750\,000 - 630\,000 = 120\,000$ so'm.</li>
<li>$\frac{120\,000}{750\,000} \cdot 100\% = 16\%$.</li>
</ol>
<p><b>Javob:</b> 16%.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "20% chegirmadan keyin 600 000 so'm bo'lsa, dastlabki narx $600\,000 + 20\%$ ekan" deb $600\,000 \cdot 1{,}2 = 720\,000$ hisoblash — <b>noto'g'ri</b>. 20% chegirma 600 000 dan emas, noma'lum dastlabki narxdan olingan. To'g'risi: $600\,000 : 0{,}8 = 750\,000$ so'm. Tekshiruv: $750\,000$ ning 20% i $150\,000$, $750\,000 - 150\,000 = 600\,000$ ✓.</div>

<h3>O'sish va kamayish foizi — o'zgarishni dastlabki qiymatga bo'lamiz</h3>
<p>Miqdor o'zgarganda biz ikki narsani bilishimiz mumkin: o'zgarish <b>necha birlikka</b> bo'ldi va <b>necha foizga</b> bo'ldi. Ikkinchisi uchun o'zgarishni <b>dastlabki</b> (avvalgi) qiymatga bo'lamiz.</p>
<div class="box rule"><b>Qoida.</b> $$\text{o'zgarish foizi} = \frac{\text{yangi qiymat} - \text{dastlabki qiymat}}{\text{dastlabki qiymat}} \cdot 100\%.$$ Natija musbat bo'lsa — o'sish foizi, manfiy chiqsa (yangi qiymat kichik bo'lsa) — kamayish foizi. Kamayishda odatda "katta minus kichik" ni olib, "kamayish foizi" deb yozamiz.</div>
<div class="box ex"><b>9-misol.</b> Ishchining maoshi 64 000 so'mdan 72 000 so'mga oshdi. Maosh necha foizga oshdi?
<ol class="steps">
<li>O'sish: $72\,000 - 64\,000 = 8000$ so'm.</li>
<li>Dastlabki qiymatga bo'lamiz: $\frac{8000}{64\,000} = \frac{1}{8} = 12{,}5\%$.</li>
</ol>
<p><b>Javob:</b> 12,5% ga.</p></div>
<div class="box ex"><b>10-misol.</b> Shahlo opada 500 ta sariq va 900 ta yashil munchoq bor edi. Sariq munchoqlar 25% ga oshdi, yashil munchoqlar 10% ga kamaydi. Munchoqlarning umumiy soni necha foizga o'zgardi?
<ol class="steps">
<li>Sariq: $500 \cdot 1{,}25 = 625$ ta. Yashil: $900 \cdot 0{,}9 = 810$ ta.</li>
<li>Endi jami $625 + 810 = 1435$ ta, dastlab $500 + 900 = 1400$ ta edi.</li>
<li>O'sish: $1435 - 1400 = 35$ ta; $\frac{35}{1400} \cdot 100\% = 2{,}5\%$.</li>
</ol>
<p><b>Javob:</b> 2,5% ga oshdi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "+25% va −10%, demak jami +15%" deb foizlarni to'g'ridan-to'g'ri qo'shish mumkin emas: 25% — 500 ning, 10% esa 900 ning foizi. Turli butunlarning foizlarini qo'shib bo'lmaydi; avval sonlarni topib, keyin yangi foizni hisoblang.</div>
<div class="box fact"><b>Hayotda.</b> Bir xil miqdordagi o'zgarish turli foizni berishi mumkin. Darslikdagi misolda Akmal aka har bir mevadan 30 tadan sotsa, 165 ta olma uchun bu taxminan 18% kamayish, 84 ta olxo'ri uchun esa taxminan 36% kamayish bo'ladi. Foiz o'zgarishi "nechta?" emas, "qanchalik sezilarli?" degan savolga javob beradi.</div>

<h3>Ketma-ket o'zgarishlar — har safar yangi butun</h3>
<p>Narx avval 20% ga oshib, keyin 20% ga kamaysa, u avvalgi holiga qaytadimi? Ko'pchilik "ha" deydi — lekin bu xato. Ikkinchi o'zgarish <b>yangi</b> narxdan hisoblanadi.</p>
<figure class="fig"><svg viewBox="0 0 520 240" role="img" aria-label="Ustunli diagramma: 50 000, 60 000, 48 000"><line x1="40" y1="200" x2="500" y2="200" stroke="currentColor" stroke-width="2"/>
<rect x="70" y="75" width="90" height="125" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><text x="115" y="65" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">50 000</text><text x="115" y="225" text-anchor="middle" fill="currentColor" font-size="15">boshida</text>
<rect x="215" y="50" width="90" height="150" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)" stroke-width="2"/><text x="260" y="40" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">60 000</text><text x="260" y="225" text-anchor="middle" fill="currentColor" font-size="15">+20%</text>
<rect x="360" y="80" width="90" height="120" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)" stroke-width="2"/><text x="405" y="70" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">48 000</text><text x="405" y="225" text-anchor="middle" fill="currentColor" font-size="15">−20%</text>
<line x1="70" y1="75" x2="450" y2="75" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 4"/></svg><figcaption>+20% va −20% dan keyin narx boshlang'ichdan past bo'lib qoldi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> 50 000 so'mlik mahsulot narxi 20% ga oshdi, keyin yangi narx 20% ga kamaydi. Yakuniy narx qancha va u dastlabkisidan necha foizga farq qiladi?
<ol class="steps">
<li>Oshgandan keyin: $50\,000 \cdot 1{,}2 = 60\,000$ so'm.</li>
<li>Kamaygandan keyin: $60\,000 \cdot 0{,}8 = 48\,000$ so'm (chunki 20% endi 60 000 ning foizi: $12\,000$ so'm).</li>
<li>O'zgarish: $50\,000 - 48\,000 = 2000$ so'm; $\frac{2000}{50\,000} \cdot 100\% = 4\%$ kamaydi.</li>
</ol>
<p><b>Javob:</b> 48 000 so'm; dastlabki narxdan 4% ga kam.</p></div>
<div class="box rule"><b>Qoida.</b> Ketma-ket o'zgarishlarda <b>ko'paytuvchilar ko'paytiriladi</b>: 20% ga oshirish — $\times 1{,}2$, 20% ga kamaytirish — $\times 0{,}8$; ikkalasi birga: $1{,}2 \cdot 0{,}8 = 0{,}96$, ya'ni 96%, demak 4% ga kamayish. Ikki marta 10% ga oshirish: $1{,}1 \cdot 1{,}1 = 1{,}21$ — jami 21% ga oshish (20% emas!).</div>

<h3>"Qolganining foizi" — foizdan foiz olish</h3>
<p>Kasrlarda "qolganining $\frac{2}{3}$ qismi" degan shartni ko'rganmiz. Foizda ham xuddi shunday: "qolgan pulining 30% i" — bu butun pulning 30% i <b>emas</b>. Foizdan foiz olish — kasrni kasrga ko'paytirish bilan bir xil: 80% ning 30% i $= 0{,}8 \cdot 0{,}3 = 0{,}24 = 24\%$.</p>
<figure class="fig"><svg viewBox="0 0 540 170" role="img" aria-label="Chizma-model: 20 foiz ko'ylak, qolgan 80 foizning 30 foizi shim"><rect x="20" y="40" width="100" height="44" fill="var(--red)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/><rect x="120" y="40" width="120" height="44" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/><rect x="240" y="40" width="280" height="44" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="70" y="30" text-anchor="middle" fill="currentColor" font-size="15">ko'ylak 20%</text><text x="180" y="30" text-anchor="middle" fill="currentColor" font-size="15">shim 24%</text><text x="380" y="30" text-anchor="middle" fill="currentColor" font-size="15">qoldi 56%</text>
<text x="70" y="68" text-anchor="middle" fill="currentColor" font-size="15">35 000</text>
<line x1="120" y1="100" x2="520" y2="100" stroke="currentColor" stroke-width="1.5"/><line x1="120" y1="94" x2="120" y2="106" stroke="currentColor" stroke-width="1.5"/><line x1="520" y1="94" x2="520" y2="106" stroke="currentColor" stroke-width="1.5"/><text x="320" y="128" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">qolgan pul: 80%</text><text x="320" y="154" text-anchor="middle" fill="currentColor" font-size="15">uning 30% i = 80% · 0,3 = 24%</text></svg><figcaption>"Qolganining 30% i" — qolgan qismdan (80% dan) olinadi.</figcaption></figure>
<div class="box ex"><b>12-misol.</b> Umid pulining 20% iga ko'ylak, qolgan pulining 30% iga shim sotib oldi. Ko'ylak 35 000 so'm turadi. Shimga qancha pul sarflangan?
<ol class="steps">
<li>Qolgan pul: $100\% - 20\% = 80\%$.</li>
<li>Shim: 80% ning 30% i $= 80 \cdot \frac{30}{100} = 24\%$ (butun pulning).</li>
<li>20% → 35 000 so'm, 1% → $35\,000 : 20 = 1750$ so'm.</li>
<li>24% → $1750 \cdot 24 = 42\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 42 000 so'm.</p></div>
<div class="box ex"><b>13-misol.</b> Laylo pulining 15% ini yo'lkiraga, qolgan pulining $\frac{2}{5}$ qismini, ya'ni 17 000 so'mni ovqatlanishga ishlatdi. Layloda dastlab qancha pul bor edi?
<ol class="steps">
<li>Qolgan pul: 85%. Ovqatlanish: $\frac{2}{5} \cdot 85\% = 34\%$.</li>
<li>34% → 17 000 so'm; 1% → $17\,000 : 34 = 500$ so'm.</li>
<li>100% → $500 \cdot 100 = 50\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 50 000 so'm.</p></div>

<h3>Bank foizi — pul ham "o'sadi"</h3>
<p>Bankka qo'yilgan pul <b>omonat</b> deyiladi. Bank omonatchiga har yili omonatning ma'lum foizini qo'shimcha to'laydi — bu <b>omonat foizi</b> (yillik foiz stavkasi). Masalan, yiliga 18% stavka bilan 2 000 000 so'm qo'yilsa, bir yildan keyin bank $2\,000\,000 \cdot 0{,}18 = 360\,000$ so'm foiz to'laydi, hisobda $2\,360\,000$ so'm bo'ladi.</p>
<div class="box def"><b>Ta'rif.</b> Agar har yil oxirida foiz omonatga qo'shilsa va keyingi yil foiz yangi (kattalashgan) summadan hisoblansa, bu <b>murakkab foiz</b> ("foizga foiz") deyiladi. Agar foiz har yili faqat dastlabki summadan hisoblansa — <b>oddiy foiz</b>.</div>
<div class="box ex"><b>14-misol.</b> 1 000 000 so'm yiliga 10% stavka bilan omonatga qo'yildi, foiz har yili omonatga qo'shiladi. 2 yildan keyin hisobda qancha pul bo'ladi?
<ol class="steps">
<li>1-yil oxiri: $1\,000\,000 \cdot 1{,}1 = 1\,100\,000$ so'm.</li>
<li>2-yil oxiri: $1\,100\,000 \cdot 1{,}1 = 1\,210\,000$ so'm (2-yilgi foiz 110 000 so'm, 100 000 emas!).</li>
<li>Oddiy foizda esa: $1\,000\,000 + 2 \cdot 100\,000 = 1\,200\,000$ so'm bo'lar edi.</li>
</ol>
<p><b>Javob:</b> 1 210 000 so'm.</p></div>
<figure class="fig"><svg viewBox="0 0 520 230" role="img" aria-label="Murakkab foiz: 1 000 000, 1 100 000, 1 210 000, 1 331 000"><line x1="30" y1="190" x2="500" y2="190" stroke="currentColor" stroke-width="2"/>
<rect x="50" y="90" width="80" height="100" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="165" y="80" width="80" height="110" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="280" y="69" width="80" height="121" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><rect x="395" y="57" width="80" height="133" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)" stroke-width="2"/>
<text x="90" y="80" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">1 000 000</text><text x="205" y="70" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">1 100 000</text><text x="320" y="59" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">1 210 000</text><text x="435" y="47" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">1 331 000</text>
<text x="90" y="212" text-anchor="middle" fill="currentColor" font-size="14">boshida</text><text x="205" y="212" text-anchor="middle" fill="currentColor" font-size="14">1 yil</text><text x="320" y="212" text-anchor="middle" fill="currentColor" font-size="14">2 yil</text><text x="435" y="212" text-anchor="middle" fill="currentColor" font-size="14">3 yil</text></svg><figcaption>Yiliga 10% murakkab foiz: har yili summa $1{,}1$ marta ortadi.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> Yulduz opa bir yilda 2000 dollar omonat foizi oldi. Yillik stavka 8%. U omonatga qancha pul qo'ygan?
<ol class="steps">
<li>8% → 2000 dollar; 1% → $2000 : 8 = 250$ dollar.</li>
<li>100% → $250 \cdot 100 = 25\,000$ dollar.</li>
</ol>
<p><b>Javob:</b> 25 000 dollar.</p></div>

<h3>Eritma va aralashmalar — modda butunning necha foizi?</h3>
<p>Choyga shakar, suvga tuz, sharbatga suv qo'shamiz — hammasi aralashma. Aralashmadagi moddaning foizi (<b>konsentratsiya</b>) — modda massasining butun aralashma massasiga nisbati, foizda ifodalangan.</p>
<div class="box def"><b>Ta'rif.</b> $$\text{modda foizi} = \frac{\text{modda massasi}}{\text{butun aralashma massasi}} \cdot 100\%.$$ Masalan, 200 g eritmada 30 g tuz bo'lsa, tuz $\frac{30}{200} \cdot 100\% = 15\%$ ni tashkil etadi (bu "15% li eritma" deyiladi).</div>
<figure class="fig"><svg viewBox="0 0 540 220" role="img" aria-label="Ikki idishdagi eritmalar aralashtirilib uchinchi idishga quyiladi"><path d="M40 40 L40 170 L140 170 L140 40" fill="none" stroke="currentColor" stroke-width="2"/><rect x="42" y="80" width="96" height="88" fill="var(--blue2)" fill-opacity="0.45"/><text x="90" y="195" text-anchor="middle" fill="currentColor" font-size="15">200 g, 30%</text><text x="90" y="128" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">60 g</text>
<text x="170" y="120" text-anchor="middle" fill="currentColor" font-size="28">+</text>
<path d="M200 40 L200 170 L300 170 L300 40" fill="none" stroke="currentColor" stroke-width="2"/><rect x="202" y="55" width="96" height="113" fill="var(--blue2)" fill-opacity="0.2"/><text x="250" y="195" text-anchor="middle" fill="currentColor" font-size="15">300 g, 10%</text><text x="250" y="128" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">30 g</text>
<text x="335" y="120" text-anchor="middle" fill="currentColor" font-size="28">=</text>
<path d="M370 20 L370 170 L510 170 L510 20" fill="none" stroke="currentColor" stroke-width="2"/><rect x="372" y="30" width="136" height="138" fill="var(--blue2)" fill-opacity="0.3"/><text x="440" y="195" text-anchor="middle" fill="currentColor" font-size="15">500 g, ?%</text><text x="440" y="110" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">90 g</text><text x="440" y="134" text-anchor="middle" fill="currentColor" font-size="15">90 : 500 = 18%</text></svg><figcaption>Aralashtirishda modda massalari ham, eritma massalari ham qo'shiladi; foizlar qo'shilmaydi.</figcaption></figure>
<div class="box ex"><b>16-misol.</b> 200 g 30% li sharbat siropi 300 g 10% li sirop bilan aralashtirildi. Yangi siropda shakar necha foiz?
<ol class="steps">
<li>1-idishdagi shakar: $200 \cdot 0{,}3 = 60$ g. 2-idishdagi: $300 \cdot 0{,}1 = 30$ g.</li>
<li>Jami shakar: $60 + 30 = 90$ g; jami sirop: $200 + 300 = 500$ g.</li>
<li>$\frac{90}{500} \cdot 100\% = 18\%$.</li>
</ol>
<p><b>Javob:</b> 18%.</p></div>
<div class="box ex"><b>17-misol.</b> 400 g 15% li tuz eritmasiga 200 g toza suv qo'shildi. Endi eritmada tuz necha foiz?
<ol class="steps">
<li>Tuz massasi o'zgarmaydi: $400 \cdot 0{,}15 = 60$ g.</li>
<li>Eritma massasi: $400 + 200 = 600$ g.</li>
<li>$\frac{60}{600} \cdot 100\% = 10\%$.</li>
</ol>
<p><b>Javob:</b> 10%.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> 30% li va 10% li eritmalarni aralashtirib "$30\% + 10\% = 40\%$" yoki "o'rtachasi 20%" deyish. Foizlarni qo'shib bo'lmaydi, oddiy o'rtacha ham faqat eritmalar massasi teng bo'lganda to'g'ri chiqadi. Doim <b>modda massasini</b> hisoblang.</div>

<h3>Ulush o'zgarganda — o'zgarmagan qismga tayaning</h3>
<p>Ba'zi masalalarda bir guruhning ulushi (foizi) o'zgaradi, chunki boshqa guruh soni o'zgaradi. Bunday masalalarning kaliti: <b>qaysi miqdor o'zgarmay qoldi?</b> Uning yangi foizini topib, yangi butunni hisoblaymiz.</p>
<div class="box ex"><b>18-misol.</b> Sarvinoz opada 20 ta gul bor edi, ularning 70% i atirgul, qolgani lola. U qo'shnisiga bir nechta atirgul bergach, atirgullar ulushi 60% gacha kamaydi. U nechta atirgul bergan?
<ol class="steps">
<li>Atirgullar: $20 \cdot 0{,}7 = 14$ ta, lolalar: $20 - 14 = 6$ ta.</li>
<li>Lolalar soni o'zgarmadi, lekin endi ular $100\% - 60\% = 40\%$ ni tashkil etadi.</li>
<li>40% → 6, 20% → 3, 100% → 15 ta gul. Atirgullar: $15 - 6 = 9$ ta.</li>
<li>Berilgani: $14 - 9 = 5$ ta.</li>
</ol>
<p><b>Javob:</b> 5 ta atirgul.</p></div>
<div class="box ex"><b>19-misol.</b> Qalamdondagi qalamlarning 40% i ko'k, qolgani qizil. Qizil qalamlar ko'k qalamlardan 24 ta ko'p. Qalamdonda jami nechta qalam bor?
<ol class="steps">
<li>Qizil: 60%, ko'k: 40%. Farq: $60\% - 40\% = 20\%$.</li>
<li>20% → 24 ta; 1% → $24 : 20 = 1{,}2$; 100% → 120 ta.</li>
</ol>
<p><b>Javob:</b> 120 ta qalam.</p></div>
<div class="box ex"><b>20-misol.</b> Klubda 800 a'zo bor edi, ularning 60% i erkak. Yana 200 kishi a'zo bo'ldi, ulardan 150 nafari erkak. Endi a'zolarning necha foizi erkak?
<ol class="steps">
<li>Avval erkaklar: $800 \cdot 0{,}6 = 480$ nafar. Endi: $480 + 150 = 630$ nafar.</li>
<li>Jami a'zolar: $800 + 200 = 1000$. $\frac{630}{1000} \cdot 100\% = 63\%$.</li>
</ol>
<p><b>Javob:</b> 63%.</p></div>

<h3>Nisbat va foiz — bir narsaning ikki ko'rinishi</h3>
<p>Nisbat butunni bo'laklarga bo'ladi, foiz esa butunni 100 bo'lakka bo'ladi. Shuning uchun nisbatni foizga va foizni nisbatga oson o'tkazish mumkin.</p>
<div class="box rule"><b>Qoida.</b> $a : b$ nisbatda bo'lingan butunda birinchi qism $\frac{a}{a+b} \cdot 100\%$, ikkinchisi $\frac{b}{a+b} \cdot 100\%$ ni tashkil etadi. Masalan, $3 : 2$ → $\frac{3}{5} = 60\%$ va $\frac{2}{5} = 40\%$. Uch qismli $2 : 3 : 5$ nisbatda (jami 10 bo'lak): 20%, 30%, 50%.</div>
<figure class="fig"><svg viewBox="0 0 520 220" role="img" aria-label="Doiraviy diagramma: 3:2 nisbat 60 foiz va 40 foiz"><circle cx="120" cy="110" r="90" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><path d="M120 110 L120 20 A90 90 0 0 1 172.9 182.81 Z" fill="var(--red)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/><text x="165" y="100" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">40%</text><text x="78" y="120" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">60%</text>
<text x="250" y="70" fill="currentColor" font-size="17">qizlar : o'g'il bolalar = 2 : 3</text><text x="250" y="105" fill="currentColor" font-size="17">jami 5 bo'lak = 100%</text><text x="250" y="140" fill="currentColor" font-size="17">1 bo'lak = 20%</text><text x="250" y="175" fill="currentColor" font-size="17">qizlar 40%, o'g'illar 60%</text></svg><figcaption>Nisbatdan foizga: 100% ni bo'laklar soniga bo'lamiz.</figcaption></figure>
<p>Teskari yo'nalish: "birinchisi 25%, ikkinchisi 75%" bo'lsa, nisbat $25 : 75 = 1 : 3$. "Noklar olmalardan necha foiz ko'p?" kabi savollarda esa diqqat qiling: solishtirish <b>olmalarga</b> nisbatan. Olma : nok $= 4 : 5$ bo'lsa, noklar 1 bo'lak ko'p, bu olmalarning $\frac{1}{4} = 25\%$ i. Olmalar esa noklardan $\frac{1}{5} = 20\%$ kam — foizlar teng emas, chunki butunlar har xil!</p>
<div class="box ex"><b>21-misol.</b> Umida, Sevara va Laylo bir xil miqdorda pul sarfladi. Umida bu bilan pulining 30% ini, Sevara 75% ini, Laylo 60% ini sarfladi. Ularda jami 30 000 so'm qoldi. Dastlab ularda jami qancha pul bo'lgan?
<ol class="steps">
<li>Sarflangan summani 3 bo'lak deb olamiz (30%, 75%, 60% ga qulay bo'lishi uchun). Umidaning puli: 3 bo'lak — 30%, demak 100% — 10 bo'lak, qoldi 7 bo'lak.</li>
<li>Sevara: 3 bo'lak — 75%, 100% — 4 bo'lak, qoldi 1 bo'lak. Laylo: 3 bo'lak — 60%, 100% — 5 bo'lak, qoldi 2 bo'lak.</li>
<li>Qoldi jami: $7 + 1 + 2 = 10$ bo'lak $= 30\,000$ so'm, 1 bo'lak $= 3000$ so'm.</li>
<li>Dastlab: $10 + 4 + 5 = 19$ bo'lak $= 19 \cdot 3000 = 57\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> 57 000 so'm.</p></div>

<h3>Foiz masalasini yechish rejasi</h3>
<ol>
<li><b>100% nima?</b> Butunni aniqlang: dastlabki narx, avvalgi son, butun eritma, butun pul. Shart ichida butun bir necha marta almashishi mumkin ("qolganining", "yangi narxning").</li>
<li><b>Chizma-model chizing.</b> Uzun to'g'ri to'rtburchak — 100%; foizlarni bo'laklar bilan belgilang, ma'lum sonlarni yozing.</li>
<li><b>Masala turini aniqlang:</b> sonning foizi, foiziga ko'ra son, necha foiz, oshirish/kamaytirish, ketma-ket o'zgarish.</li>
<li><b>Hisoblang</b> — 1% usuli yoki kasr usuli bilan.</li>
<li><b>Tekshiring:</b> javobni shartga qo'ying. Narx manfiy bo'lmaydi, odamlar soni butun bo'ladi, chegirmali narx dastlabkisidan kichik.</li>
</ol>
<div class="box fact"><b>Tarixdan.</b> "Foiz" so'zining lotincha nomi — <i>pro centum</i>, ya'ni "yuzdan" (yuz birlikdan). Qadimgi Rimda soliqlar va qarzlar ko'pincha yuzdan bir ulushlarda hisoblangan. XV asr italyan savdogarlarining qo'lyozmalarida "per cento" so'zi qisqartirib yozilgan va bu qisqartma asta-sekin bugungi $\%$ belgisiga aylangan. Bugun foizsiz bank, savdo, statistika va fanni tasavvur qilib bo'lmaydi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Mashhur "72 qoidasi": yillik $p\%$ murakkab foizda omonat taxminan $72 : p$ yilda ikki baravar oshadi. Masalan, yiliga 8% da — taxminan 9 yilda. Bu taqribiy qoida, lekin bankirlar undan og'zaki hisob uchun foydalanadi.</div>

<h3>Xulosa</h3>
<ul>
<li>$p\% = \frac{p}{100}$. Har bir masalada avval <b>100% nima</b> ekanini aniqlang.</li>
<li>Sonning foizi: $a \cdot \frac{p}{100}$; foiziga ko'ra son: $b : \frac{p}{100}$; necha foiz: $\frac{b}{a} \cdot 100\%$.</li>
<li>$p\%$ ga oshirish — $\frac{100+p}{100}$ ga, kamaytirish — $\frac{100-p}{100}$ ga ko'paytirish.</li>
<li>Chegirma foizi va o'zgarish foizi <b>dastlabki</b> qiymatga nisbatan hisoblanadi.</li>
<li>Ketma-ket o'zgarishlarda ko'paytuvchilar ko'paytiriladi: +20% va −20% → 96%.</li>
<li>"Qolganining $q\%$ i" — butunning $(\text{qolgan foiz}) \cdot \frac{q}{100}$ qismi.</li>
<li>Murakkab foizda har yili summa $\left(1 + \frac{p}{100}\right)$ marta ortadi.</li>
<li>Aralashmada modda massalarini qo'shing, foizlarni emas.</li>
<li>Nisbat $a : b$ → foizlar $\frac{a}{a+b} \cdot 100\%$ va $\frac{b}{a+b} \cdot 100\%$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`240 ning 35% ini toping.`,
      steps: String.raw`<ol class="steps"><li>100% → 240, 1% → $240 : 100 = 2{,}4$.</li><li>35% → $2{,}4 \cdot 35 = 84$.</li></ol><p>Tekshiruv: $240 \cdot \frac{7}{20} = 84$ ✓.</p>`,
      a: String.raw`84`
    },
    {
      q: String.raw`Sonning 15% i 36 ga teng. Shu sonni toping.`,
      steps: String.raw`<ol class="steps"><li>15% → 36, 1% → $36 : 15 = 2{,}4$.</li><li>100% → $2{,}4 \cdot 100 = 240$.</li></ol><p>Tekshiruv: $240 \cdot 0{,}15 = 36$ ✓.</p>`,
      a: String.raw`240`
    },
    {
      q: String.raw`Sinfda 40% o'quvchi qiz. O'g'il bolalar qizlardan 6 ta ko'p. Sinfda nechta o'quvchi bor?`,
      steps: String.raw`<ol class="steps"><li>O'g'il bolalar: $100\% - 40\% = 60\%$.</li><li>Farq: $60\% - 40\% = 20\%$ → 6 o'quvchi.</li><li>100% → $6 \cdot 5 = 30$ o'quvchi.</li></ol><p>Tekshiruv: qizlar 12, o'g'il bolalar 18, farq 6 ✓.</p>`,
      a: String.raw`30 ta o'quvchi`
    },
    {
      q: String.raw`Sport klubida 1800 a'zo bor edi. Bir yilda a'zolar soni 15% ga oshdi. Endi klubda nechta a'zo bor?`,
      steps: String.raw`<ol class="steps"><li>Yangi son — eski sonning $100\% + 15\% = 115\%$ i.</li><li>1% → $1800 : 100 = 18$; 115% → $18 \cdot 115 = 2070$.</li></ol><p>Boshqa yo'l: o'sish $1800 \cdot 0{,}15 = 270$, $1800 + 270 = 2070$.</p>`,
      a: String.raw`2070 ta a'zo`
    },
    {
      q: String.raw`260 000 so'mlik kurtka 30% chegirma bilan sotilmoqda. Chegirmali narx qancha?`,
      steps: String.raw`<ol class="steps"><li>Xaridor $100\% - 30\% = 70\%$ ini to'laydi.</li><li>$260\,000 \cdot 0{,}7 = 182\,000$ so'm.</li></ol><p>Tekshiruv: chegirma $78\,000$ so'm, $260\,000 - 78\,000 = 182\,000$ ✓.</p>`,
      a: String.raw`182 000 so'm`
    },
    {
      q: String.raw`15% chegirmadan keyin velosiped 340 000 so'm turadi. Uning chegirmagacha bo'lgan narxi qancha edi?`,
      steps: String.raw`<ol class="steps"><li>340 000 so'm — dastlabki narxning $100\% - 15\% = 85\%$ i.</li><li>1% → $340\,000 : 85 = 4000$ so'm.</li><li>100% → $4000 \cdot 100 = 400\,000$ so'm.</li></ol><p>Tekshiruv: $400\,000 \cdot 0{,}85 = 340\,000$ ✓. Xato yo'l: $340\,000 \cdot 1{,}15 = 391\,000$ — noto'g'ri!</p>`,
      a: String.raw`400 000 so'm`
    },
    {
      q: String.raw`Do'konning kunlik savdosi 64 000 so'mdan 72 000 so'mga oshdi. Savdo necha foizga oshdi?`,
      steps: String.raw`<ol class="steps"><li>O'sish: $72\,000 - 64\,000 = 8000$ so'm.</li><li>Dastlabki qiymatga bo'lamiz: $\frac{8000}{64\,000} = \frac{1}{8}$.</li><li>$\frac{1}{8} \cdot 100\% = 12{,}5\%$.</li></ol>`,
      a: String.raw`12,5% ga`
    },
    {
      q: String.raw`50 000 so'mlik o'yinchoq narxi avval 20% ga oshdi, keyin yangi narx 20% ga kamaydi. Yakuniy narx qancha? Narx dastlabkisiga nisbatan necha foizga o'zgardi?`,
      steps: String.raw`<ol class="steps"><li>Oshgandan keyin: $50\,000 \cdot 1{,}2 = 60\,000$ so'm.</li><li>Kamaygandan keyin: $60\,000 \cdot 0{,}8 = 48\,000$ so'm.</li><li>Kamayish: $2000$ so'm, $\frac{2000}{50\,000} \cdot 100\% = 4\%$.</li></ol><p>Qisqa yo'l: $1{,}2 \cdot 0{,}8 = 0{,}96 = 96\%$.</p>`,
      a: String.raw`48 000 so'm; 4% ga kamaydi`
    },
    {
      q: String.raw`Umid pulining 20% iga ko'ylak, qolgan pulining 30% iga shim oldi. Ko'ylak 35 000 so'm. Shimga dastlabki pulning necha foizi va necha so'm sarflangan?`,
      steps: String.raw`<ol class="steps"><li>Qolgan pul: 80%. Shim: $80\% \cdot 0{,}3 = 24\%$.</li><li>20% → 35 000, 1% → 1750 so'm.</li><li>24% → $1750 \cdot 24 = 42\,000$ so'm.</li></ol>`,
      a: String.raw`24%; 42 000 so'm`
    },
    {
      q: String.raw`5 000 000 so'm yiliga 20% stavka bilan omonatga qo'yildi, foiz har yili omonatga qo'shiladi. 2 yildan keyin hisobda qancha pul bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>1-yil: $5\,000\,000 \cdot 1{,}2 = 6\,000\,000$ so'm.</li><li>2-yil: $6\,000\,000 \cdot 1{,}2 = 7\,200\,000$ so'm.</li></ol><p>Oddiy foizda $7\,000\,000$ bo'lar edi — farq 2-yilgi "foizga foiz" dan.</p>`,
      a: String.raw`7 200 000 so'm`
    },
    {
      q: String.raw`200 g 30% li sirop 300 g 10% li sirop bilan aralashtirildi. Yangi siropda shakar necha foiz?`,
      steps: String.raw`<ol class="steps"><li>Shakar: $200 \cdot 0{,}3 = 60$ g va $300 \cdot 0{,}1 = 30$ g, jami 90 g.</li><li>Sirop: $200 + 300 = 500$ g.</li><li>$\frac{90}{500} \cdot 100\% = 18\%$.</li></ol>`,
      a: String.raw`18%`
    },
    {
      q: String.raw`40 ta gulning 75% i atirgul, qolgani lola. Bir nechta atirgul olingach, atirgullar ulushi 60% bo'lib qoldi. Nechta atirgul olingan?`,
      steps: String.raw`<ol class="steps"><li>Atirgul: $40 \cdot 0{,}75 = 30$ ta, lola: 10 ta.</li><li>Lolalar o'zgarmadi va endi 40% ni tashkil etadi: 40% → 10, 100% → 25 ta gul.</li><li>Atirgullar qoldi: $25 - 10 = 15$ ta. Olingan: $30 - 15 = 15$ ta.</li></ol>`,
      a: String.raw`15 ta`
    }
  ],
  homework: [
    { q: String.raw`360 ning 25% ini toping.`, a: ["90"] },
    { q: String.raw`80 ning 15% ini toping.`, a: ["12"] },
    { q: String.raw`1200 ning 7,5% ini toping.`, a: ["90"], hint: String.raw`Avval 1% ni toping.` },
    { q: String.raw`Sonning 30% i 45 ga teng. Shu sonni toping.`, a: ["150"] },
    { q: String.raw`Sonning 120% i 84 ga teng. Shu sonni toping.`, a: ["70"] },
    { q: String.raw`18 soni 72 ning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["25"] },
    { q: String.raw`$\frac{4}{5}$ kasrni foizda ifodalang. Foiz belgisisiz son yozing.`, a: ["80"] },
    { q: String.raw`35% ni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["7/20"] },
    { q: String.raw`250 ni 20% ga oshiring.`, a: ["300"] },
    { q: String.raw`640 ni 25% ga kamaytiring.`, a: ["480"] },
    { q: String.raw`50 dan 65 gacha o'sish necha foizni tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["30"] },
    { q: String.raw`80 dan 68 gacha kamayish necha foizni tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["15"] },
    { q: String.raw`200 ni avval 10% ga oshiring, keyin hosil bo'lgan sonni 10% ga kamaytiring. Qanday son hosil bo'ladi?`, a: ["198"], hint: String.raw`Ikkinchi 10% yangi sondan olinadi.` },
    { q: String.raw`Ikki sonning nisbati $3 : 5$. Birinchi son ikkinchisining necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["60"] },
    { q: String.raw`Sinfda qizlar va o'g'il bolalar soni $2 : 3$ nisbatda. Qizlar sinfning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["40"] },
    { q: String.raw`Bir summaning 25% i birinchi qismga, 75% i ikkinchi qismga to'g'ri keladi. Birinchi qismning ikkinchi qismga nisbatini qisqarmas ko'rinishda a:b deb yozing (masalan 3:4).`, a: ["1:3"] },
    { q: String.raw`Narx avval 25% ga oshdi, keyin yangi narx 20% ga kamaydi. Yakuniy narx dastlabki narxning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["100"], hint: String.raw`Ko'paytuvchilarni ko'paytiring: 1,25 va 0,8.` },
    { q: String.raw`Mahsulot narxi ketma-ket ikki marta 10% dan oshdi. Narx jami necha foizga oshdi? Foiz belgisisiz son yozing.`, a: ["21"] },
    { q: String.raw`350 000 so'mlik kurtka 20% chegirma bilan sotilmoqda. Chegirmali narxni toping (so'mda, faqat son).`, a: ["280000"] },
    { q: String.raw`Poyabzal narxi 180 000 so'mdan 153 000 so'mga tushdi. Necha foiz chegirma berilgan? Foiz belgisisiz son yozing.`, a: ["15"] },
    { q: String.raw`25% chegirmadan keyin ryukzak 120 000 so'm turadi. Uning chegirmasiz narxini toping (so'mda, faqat son).`, a: ["160000"], hint: String.raw`120 000 so'm — dastlabki narxning 75% i.` },
    { q: String.raw`Zavod yanvarda 2500 ta detal ishlab chiqardi, fevralda esa 12% ko'p. Fevralda nechta detal ishlab chiqarilgan?`, a: ["2800"] },
    { q: String.raw`Bu yil maktabga 552 o'quvchi qabul qilindi, bu o'tgan yilgidan 8% kam. O'tgan yili nechta o'quvchi qabul qilingan?`, a: ["600"] },
    { q: String.raw`Bankka 2 000 000 so'm yiliga 18% stavka bilan qo'yildi. Bir yilda qancha omonat foizi olinadi (so'mda, faqat son)?`, a: ["360000"] },
    { q: String.raw`1 000 000 so'm yiliga 10% stavka bilan omonatga qo'yildi, foiz har yili omonatga qo'shiladi. 2 yildan keyin hisobda qancha pul bo'ladi (so'mda, faqat son)?`, a: ["1210000"] },
    { q: String.raw`Omonatchi bir yilda 150 000 so'm omonat foizi oldi. Yillik stavka 12%. U bankka qancha pul qo'ygan (so'mda, faqat son)?`, a: ["1250000"] },
    { q: String.raw`300 g eritmada 24 g tuz bor. Tuz eritmaning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["8"] },
    { q: String.raw`400 g 15% li tuz eritmasiga 200 g suv qo'shildi. Yangi eritmada tuz necha foiz? Foiz belgisisiz son yozing.`, a: ["10"] },
    { q: String.raw`200 g 10% li va 300 g 20% li tuz eritmalari aralashtirildi. Hosil bo'lgan eritmada tuz necha foiz? Foiz belgisisiz son yozing.`, a: ["16"] },
    { q: String.raw`Sinfda 25 o'quvchi bor, ularning 40% i qiz. Sinfga yana 5 ta qiz keldi. Endi qizlar sinfning necha foizini tashkil qiladi? Foiz belgisisiz son yozing.`, a: ["50"] },
    { q: String.raw`Qalamdondagi qalamlarning 35% i qizil, qolgani ko'k. Ko'k qalamlar qizil qalamlardan 12 ta ko'p. Qalamdonda jami nechta qalam bor?`, a: ["40"] },
    { q: String.raw`Savatdagi olmalar va noklar soni $4 : 5$ nisbatda. Noklar olmalardan necha foiz ko'p? Foiz belgisisiz son yozing.`, a: ["25"], hint: String.raw`Solishtirish olmalarga nisbatan: olmalar — 100%.` },
    { q: String.raw`Aziz pulining 25% iga kitob, qolgan pulining 40% iga daftarlar sotib oldi. Daftarlarga dastlabki pulning necha foizi sarflangan? Foiz belgisisiz son yozing.`, a: ["30"] },
    { q: String.raw`Oldingi masaladagi kitob 30 000 so'm tursa, daftarlarga necha so'm sarflangan (faqat son)?`, a: ["36000"] },
    { q: String.raw`Ishchi maoshining 20% ini jamg'aradi. Maoshi 10% ga oshgach, u oyiga 60 000 so'm ko'proq jamg'ara boshladi (foiz o'zgarmadi). Uning yangi maoshi qancha (so'mda, faqat son)?`, a: ["3300000"], hint: String.raw`60 000 so'm — maosh o'sishining 20% i.` },
    { q: String.raw`★ 20% chegirma bilan bir telefon 480 000 so'mga sotildi. Xuddi shunday telefonni boshqa xaridor 510 000 so'mga oldi. Ikkinchi xaridorga necha foiz chegirma berilgan? Foiz belgisisiz son yozing.`, a: ["15"] },
    { q: String.raw`★ Ali, Vali va G'ani bir xil miqdorda pul sarfladi. Bunda Ali pulining 20% ini, Vali 50% ini, G'ani 40% ini sarfladi. Ularda jami 52 000 so'm qoldi. Dastlab ularda jami qancha pul bor edi (so'mda, faqat son)?`, a: ["76000"], hint: String.raw`Sarflangan summani bir necha bo'lak deb oling.` },
    { q: String.raw`★ Yangi uzilgan o'rikning 80% i suv. Quritilgan o'rikda suv 20% ni tashkil qiladi. 50 kg yangi o'rikdan necha kg quritilgan o'rik olinadi? Kerak bo'lsa o'nli kasr ko'rinishida yozing (masalan 7,5).`, a: ["12.5"], hint: String.raw`Quruq modda massasi o'zgarmaydi.` },
    { q: String.raw`★ Narx 50% ga oshdi, keyin yangi narx 50% ga kamaydi. Yakuniy narx dastlabki narxdan necha foizga kam? Foiz belgisisiz son yozing.`, a: ["25"] },
    { q: String.raw`★ Konsert zalida 420 o'rindiq bor, ularning 20% i A bo'limda, qolgani B bo'limda. A bo'limga bir nechta o'rindiq qo'shilib, A bo'lim ulushi 30% ga yetdi; B bo'lim o'rindiqlari o'zgarmadi. A bo'limga nechta o'rindiq qo'shilgan?`, a: ["60"], hint: String.raw`B bo'lim o'rindiqlari endi 70% ni tashkil qiladi.` }
  ],
  test: [
    {
      q: String.raw`300 ning 12% i nechaga teng?`,
      o: [String.raw`25`, String.raw`36`, String.raw`3,6`, String.raw`360`],
      c: 1,
      e: String.raw`1% → 3, 12% → $3 \cdot 12 = 36$. 3,6 — vergulni noto'g'ri qo'yish, 25 — $300 : 12$.`
    },
    {
      q: String.raw`Sonning 20% i 14 ga teng. Shu son nechaga teng?`,
      o: [String.raw`2,8`, String.raw`28`, String.raw`34`, String.raw`70`],
      c: 3,
      e: String.raw`20% → 14, 100% → $14 \cdot 5 = 70$. 2,8 — bu 14 ning 20% i (noto'g'ri amal).`
    },
    {
      q: String.raw`Butun $3 : 1$ nisbatda ikki qismga bo'lindi. Katta qism butunning necha foizi?`,
      o: [String.raw`75%`, String.raw`30%`, String.raw`33%`, String.raw`60%`],
      c: 0,
      e: String.raw`Jami 4 bo'lak, katta qism 3 bo'lak: $\frac{3}{4} = 75\%$.`
    },
    {
      q: String.raw`80 000 so'mlik kitobga 15% chegirma berildi. Kitob endi necha so'm turadi?`,
      o: [String.raw`12 000 so'm`, String.raw`65 000 so'm`, String.raw`68 000 so'm`, String.raw`92 000 so'm`],
      c: 2,
      e: String.raw`$80\,000 \cdot 0{,}85 = 68\,000$. 12 000 — chegirmaning o'zi, 92 000 — narxni oshirish.`
    },
    {
      q: String.raw`Mahsulot narxi 40 000 so'mdan 50 000 so'mga oshdi. Narx necha foizga oshgan?`,
      o: [String.raw`10%`, String.raw`20%`, String.raw`25%`, String.raw`80%`],
      c: 2,
      e: String.raw`O'sish 10 000, dastlabki narx 40 000: $\frac{10\,000}{40\,000} = 25\%$. 20% — yangi narxga bo'lish xatosi.`
    },
    {
      q: String.raw`Narx avval 10% ga oshdi, keyin yangi narx 10% ga kamaydi. Natijada narx qanday o'zgardi?`,
      o: [String.raw`O'zgarmadi`, String.raw`1% ga kamaydi`, String.raw`1% ga oshdi`, String.raw`20% ga kamaydi`],
      c: 1,
      e: String.raw`$1{,}1 \cdot 0{,}9 = 0{,}99$, ya'ni 99% — narx 1% ga kamaydi.`
    },
    {
      q: String.raw`25% chegirmadan keyin kurtka 90 000 so'm turadi. Chegirmasiz narxi qancha edi?`,
      o: [String.raw`112 500 so'm`, String.raw`115 000 so'm`, String.raw`67 500 so'm`, String.raw`120 000 so'm`],
      c: 3,
      e: String.raw`90 000 — dastlabki narxning 75% i: $90\,000 : 0{,}75 = 120\,000$. 112 500 — $90\,000 \cdot 1{,}25$ (xato).`
    },
    {
      q: String.raw`200 g 10% li va 300 g 20% li tuz eritmalari aralashtirildi. Yangi eritmada tuz necha foiz?`,
      o: [String.raw`15%`, String.raw`16%`, String.raw`30%`, String.raw`18%`],
      c: 1,
      e: String.raw`Tuz: $20 + 60 = 80$ g, eritma 500 g: $\frac{80}{500} = 16\%$. 15% — massalarni hisobga olmagan o'rtacha.`
    },
    {
      q: String.raw`1 000 000 so'm yiliga 20% murakkab foiz bilan omonatga qo'yildi. 2 yildan keyin hisobda qancha bo'ladi?`,
      o: [String.raw`1 400 000 so'm`, String.raw`1 200 000 so'm`, String.raw`1 440 000 so'm`, String.raw`1 040 000 so'm`],
      c: 2,
      e: String.raw`$1\,000\,000 \cdot 1{,}2 \cdot 1{,}2 = 1\,440\,000$. 1 400 000 — oddiy foiz (foizga foiz hisoblanmagan).`
    },
    {
      q: String.raw`Jasur pulining 30% iga kitob, qolgan pulining 50% iga sport kiyimi oldi. Sport kiyimiga pulining necha foizi ketgan?`,
      o: [String.raw`50%`, String.raw`20%`, String.raw`15%`, String.raw`35%`],
      c: 3,
      e: String.raw`Qolgan pul 70%, uning yarmi $70\% \cdot 0{,}5 = 35\%$. 50% — "qolganining" so'zini e'tiborsiz qoldirish.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"Foizga doir masalalar\" (matnli masalalar) mavzusi, 98–112-betlar.",
    "Matematika darsligi, 1-qism (M6-1) — \"Foiz va qismiga ko'ra sonning o'zini topish\", \"O'sish va kamayish foizi\" mavzulari (87–97-betlar).",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education.",
    "D. E. Smith. \"History of Mathematics\", Vol. II. Dover Publications — foiz belgisining kelib chiqishi haqida."
  ]
};
