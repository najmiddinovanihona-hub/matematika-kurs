export default {
  n: 5,
  notes: String.raw`
<h4>1. Yaxlitlash</h4>
<p class="def"><b>Ta'rif.</b> Yaxlitlash — sonni berilgan aniqlik darajasida unga eng yaqin qulay son bilan almashtirish. Natija — taqribiy qiymat. Ko'pi bilan yaxlitlash — kattaroq songa, kami bilan — kichikroq songa.</p>
<div class="f">$$23\,645 \approx 23\,650 \quad\text{yoki}\quad 23\,645 = 23\,650 \ (\text{o'nlargacha})$$</div>
<h4>2. Xonagacha yaxlitlash qoidasi</h4>
<p class="rule"><b>Qoida.</b> Belgilangan xonadan o'ngdagi <b>bitta</b> raqamga qaraymiz:</p>
<ul>
<li>5, 6, 7, 8, 9 — belgilangan raqam 1 ga oshadi (ko'pi bilan);</li>
<li>0, 1, 2, 3, 4 — belgilangan raqam o'zgarmaydi (kami bilan);</li>
<li>butun qismda o'ngdagi raqamlar o'rniga 0 yoziladi, kasr qismida ular tashlanadi.</li>
</ul>
<div class="ex"><b>Namuna.</b> 23 645 ni yuzlargacha va minglargacha yaxlitlang.<br>Yuzlar: 6, o'ngida 4 &lt; 5 → 23 600.<br>Minglar: 3, o'ngida 6 ≥ 5 → 24 000.<br><b>Javob:</b> 23 600; 24 000.</div>
<h4>3. 9 raqamini yaxlitlash</h4>
<p class="rule"><b>Qoida.</b> 9 ni ko'pi bilan yaxlitlasak: xonaga 0 yoziladi, chapdagi raqam 1 ga oshadi (zanjir). Natijadagi nollar o'chirilmaydi — ular aniqlikni ko'rsatadi.</p>
<div class="ex"><b>Namuna.</b> 2,996 ni yuzdan birgacha yaxlitlang.<br>Yuzdan birlar: 9, o'ngida 6 ≥ 5 → 2,99 + 0,01 = 3,00.<br><b>Javob:</b> 2,996 ≈ 3,00 (3 emas!).</div>
<h4>4. Ahamiyatli raqamlar (a.r.)</h4>
<p class="def"><b>Ta'rif.</b> Chapdan noldan farqli birinchi raqam — 1-a.r.; undan keyingilari (nol bo'lsa ham) — 2-, 3-a.r. va h.k.</p>
<table class="tbl">
<tr><th>Nollar</th><th>Ahamiyatlimi?</th><th>Misol (a.r. soni)</th></tr>
<tr><td>boshidagi nollar</td><td>yo'q</td><td>0,0008 (1)</td></tr>
<tr><td>raqamlar orasidagi</td><td>ha</td><td>100 009 (6)</td></tr>
<tr><td>kasr oxiridagi</td><td>ha</td><td>1,60 (3)</td></tr>
<tr><td>butun son oxiridagi</td><td>yaxlitlashga bog'liq</td><td>49 000 (2–5)</td></tr>
</table>
<p class="rule"><b>Qoida.</b> n ta a.r. gacha yaxlitlash: 1-a.r. dan n ta raqam sanaymiz, n-a.r. dan keyingi raqamga qarab odatdagi qoidani qo'llaymiz. O'rin to'ldiruvchi nollar unutilmaydi.</p>
<div class="ex"><b>Namuna.</b> 0,008101 ni 3 ta a.r. gacha yaxlitlang.<br>A.r.: 8, 1, 0; keyingisi 1 &lt; 5 → kami bilan.<br><b>Javob:</b> 0,00810 (0,008 emas!).</div>
<h4>5. Yaxlitlash xatoligi va chegaralar</h4>
<p class="def"><b>Ta'rif.</b> Xatolik — aniq va yaxlitlangan qiymat orasidagi farq (kattasidan kichigi).</p>
<div class="f">$$\text{xatolik} \le \tfrac{1}{2}\cdot\text{aniqlik birligi}$$</div>
<div class="f">$$6 \text{ mm (butungacha)}: \quad 5{,}5 \le x \lt 6{,}5$$</div>
<p class="mem"><b>Eslab qol!</b> Faqat belgilangan xonadan keyingi bitta raqam hal qiladi. Ketma-ket yaxlitlamang: 2,45 ≈ 2 (3 emas). 9 → 0, chapdagi raqam +1. Boshidagi nollar a.r. emas. Hayotda: avtobus, quti — yuqoriga; «nechta to'liq narsa» — pastga.</p>
`
};
