export default {
  n: 6,
  notes: String.raw`
<h4>1. Chamalash</h4>
<p class="def"><b>Ta'rif.</b> <b>Chamalash</b> — son yoki hisoblash natijasining taqribiy qiymatini topish. Belgisi: $\approx$ ("taxminan teng").</p>
<p class="rule"><b>Qoida.</b> Har bir sonni <b>1 ahamiyatli raqamgacha</b> yaxlitlang, so'ng qulay sonlar bilan hisoblang. Keyingi raqam $5,6,7,8,9$ bo'lsa — oshiramiz, $0,1,2,3,4$ bo'lsa — o'zgartirmaymiz. Nollarni saqlang: $4\,862 \approx 5\,000$ (5 emas).</p>
<div class="ex"><b>Namuna.</b> $397 \cdot 21$ ni chamalang.<br>$397 \approx 400$, $21 \approx 20$<br>$400 \cdot 20 = 8\,000$ (aniq: $8\,337$)<br><b>Javob:</b> $\approx 8\,000$.</div>

<h4>2. Guruhiy qiymat</h4>
<p class="def"><b>Ta'rif.</b> <b>Guruhiy qiymat</b> — bir-biriga yaqin sonlarning har biri o'rniga olinadigan qulay son (o'rtachaga yaqin).</p>
<div class="f">$$\text{yig'indi} \approx \text{guruhiy qiymat} \cdot \text{sonlar soni}$$</div>
<p>Misol: $31+32+28+33+27 \approx 30 \cdot 5 = 150$.</p>

<h4>3. Chamalangan qiymat katta yoki kichik (musbat sonlar)</h4>
<table class="tbl">
<tr><th>Amal</th><th>Natija <b>katta</b>, agar</th><th>Natija <b>kichik</b>, agar</th></tr>
<tr><td>$a+b$, $a \cdot b$</td><td>ikkalasi oshirilgan</td><td>ikkalasi kamaytirilgan</td></tr>
<tr><td>$a-b$, $a:b$</td><td>$a$ oshirilgan, $b$ kamaytirilgan</td><td>$a$ kamaytirilgan, $b$ oshirilgan</td></tr>
</table>
<ul>
<li>"Pul yetadimi?" — narxlarni <b>ko'pi bilan</b> yaxlitlang.</li>
<li>"Chegaradan oshadimi?" — <b>kami bilan</b> yaxlitlang.</li>
</ul>

<h4>4. Ildiz va darajalarni chamalash</h4>
<p class="rule"><b>Qoida.</b> $a$ ga eng yaqin to'liq kvadratni (kubni) toping:</p>
<div class="f">$$m^2 < a < (m+1)^2 \;\Rightarrow\; m < \sqrt{a} < m+1$$</div>
<p>Darajada asosni yaxlitlaymiz: $6{,}92^2 \approx 7^2 = 49$.</p>
<div class="ex"><b>Namuna.</b> $\sqrt{83} : \sqrt[3]{130}$ ni chamalang.<br>$83 \approx 81 = 9^2$, $130 \approx 125 = 5^3$<br>$9 : 5 = 1{,}8$ (aniq: $1{,}798...$)<br><b>Javob:</b> $\approx 1{,}8$.</div>

<h4>5. Javobni tekshirish va xatolik</h4>
<ol>
<li><b>Ishora</b> to'g'rimi?</li>
<li><b>Kattalik tartibi</b> to'g'rimi?</li>
<li><b>Oxirgi raqam</b> mosmi?</li>
</ol>
<div class="f">$$\text{farq} = |\text{aniq} - \text{chamalangan}|, \qquad \text{nisbiy xatolik} = \frac{\text{farq}}{\text{aniq}}$$</div>
<div class="ex"><b>Namuna.</b> $62{,}9 - 4{,}67 \cdot 18{,}62 = 542{,}0446$ — ma'qulmi?<br>$60 - 5 \cdot 20 = 60 - 100 = -40$ (avval ko'paytirish!)<br><b>Javob:</b> ma'qul emas, $\approx -40$ (aniq: $-24{,}0554$).</div>

<h4>6. O'lchovlar va Fermi masalalari</h4>
<ul>
<li>Andoza o'lchovlar: qavat $\approx 3$ m, eshik $\approx 2$ m.</li>
<li>Bo'laklash-yig'ish: 25 qavat $\approx 25 \cdot 3 = 75$ m.</li>
</ul>
<p class="def"><b>Ta'rif.</b> <b>Fermi masalasi</b> — ma'lumot kam bo'lganda katta miqdorni chamalash: oddiy qismlarga ajratib, har birini qulay son bilan chamalab, ko'paytiramiz.</p>
<p>Misol: $1\,000 \text{ o'quvchi} \cdot 0{,}5 \text{ l} \cdot 200 \text{ kun} = 100\,000$ l.</p>

<p class="mem"><b>Eslab qol!</b> 1) Har bir sonni 1 a.r. gacha yaxlitla, nollarni yo'qotma. 2) "Yetadimi?" — ko'pi bilan, "oshadimi?" — kami bilan yaxlitla. 3) $\sqrt{a}$ — eng yaqin to'liq kvadrat orqali. 4) Javobni ishora, tartib, oxirgi raqam bilan tekshir. 5) Oraliq qiymatlarni yaxlitlama — faqat yakuniy javobni.</p>
`
};
