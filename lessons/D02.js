export default {
  n: 2,
  notes: String.raw`
<h4>1. Umumiy bo'luvchi va EKUB</h4>
<p class="def"><b>Ta'rif.</b> Berilgan sonlarning har birini qoldiqsiz bo'ladigan natural son ularning <b>umumiy bo'luvchisi</b> deyiladi. $1$ har doim umumiy bo'luvchi.</p>
<p class="def"><b>Ta'rif.</b> Umumiy bo'luvchilarning eng kattasi <b>eng katta umumiy bo'luvchi</b> (EKUB) deyiladi. Belgilanishi: EKUB(a; b).</p>
<div class="f">$$\text{EKUB}(a;\,b) \le \text{kichik son}$$</div>

<h4>2. EKUBni topish usullari</h4>
<ol>
<li><b>Bo'luvchilar ro'yxati</b> (kichik sonlar uchun): bo'luvchilarni yozamiz, umumiylarining eng kattasini olamiz.</li>
<li><b>Tub ko'paytuvchilar usuli.</b></li>
</ol>
<p class="rule"><b>Qoida.</b> Sonlarni tub ko'paytuvchilarga ajratamiz; faqat <b>barcha</b> sonlarda bor tub ko'paytuvchilarni <b>eng kichik daraja</b> bilan olib ko'paytiramiz.</p>
<div class="ex"><b>Namuna.</b> EKUB(252; 360) = ?<br>$252 = 2^2 \cdot 3^2 \cdot 7$, $360 = 2^3 \cdot 3^2 \cdot 5$<br>Umumiy: $2^2$ va $3^2$ (7 va 5 olinmaydi)<br><b>Javob:</b> $2^2 \cdot 3^2 = 36$.</div>
<div class="f">$$\text{EKUB}(a;\,b;\,c) = \text{EKUB}(\text{EKUB}(a;\,b);\,c)$$</div>

<h4>3. O'zaro tub sonlar</h4>
<p class="def"><b>Ta'rif.</b> EKUBi $1$ ga teng sonlar <b>o'zaro tub</b> deyiladi.</p>
<ul>
<li>ikki turli tub son: EKUB(7; 13) = 1;</li>
<li>qo'shni sonlar: $\text{EKUB}(n;\,n+1) = 1$;</li>
<li>murakkab sonlar ham bo'lishi mumkin: EKUB(8; 9) = 1.</li>
</ul>

<h4>4. Evklid algoritmi</h4>
<div class="f">$$\text{EKUB}(a;\,b) = \text{EKUB}(a-b;\,b), \quad \text{EKUB}(a;\,b) = \text{EKUB}(b;\,r)$$</div>
<p class="rule"><b>Qoida.</b> $r$ — $a$ ni $b$ ga bo'lgandagi qoldiq. Qoldiq $0$ bo'lgan qadamdagi bo'luvchi — EKUB.</p>
<div class="ex"><b>Namuna.</b> EKUB(1071; 462) = ?<br>$1071 = 2 \cdot 462 + 147$<br>$462 = 3 \cdot 147 + 21$<br>$147 = 7 \cdot 21 + 0$<br><b>Javob:</b> $21$.</div>

<h4>5. Xossalar va qo'llanish</h4>
<table class="tbl">
<tr><th>Xossa</th><th>Misol</th></tr>
<tr><td>$a$ son $b$ ga bo'linsa, EKUB $= b$</td><td>EKUB(96; 24) = 24</td></tr>
<tr><td>$\text{EKUB}(ka;\,kb) = k \cdot \text{EKUB}(a;\,b)$</td><td>EKUB(150; 250) = 50</td></tr>
<tr><td>Umumiy bo'luvchilar — EKUBning bo'luvchilari</td><td>18 va 24: 1, 2, 3, 6</td></tr>
<tr><td>Sonlarni EKUBga bo'lsak — o'zaro tub</td><td>$252:36=7$, $360:36=10$</td></tr>
</table>
<p class="rule"><b>Qoida.</b> Kasrni qisqartirish uchun surat va maxrajni EKUBga bo'lamiz — kasr bir qadamda qisqarmas bo'ladi.</p>
<div class="ex"><b>Namuna.</b> 48 raqqos, 84 musiqachi, 144 xonanda teng tarkibli jamoalarga bo'linadi. Ko'pi bilan nechta jamoa?<br>EKUB(48; 84; 144) $= 2^2 \cdot 3 = 12$<br>Har birida: $48:12=4$, $84:12=7$, $144:12=12$<br><b>Javob:</b> 12 ta jamoa.</div>

<p class="mem"><b>Eslab qol!</b> EKUB — umumiy tub ko'paytuvchilar, eng kichik darajada. EKUB kichik sondan katta bo'lmaydi. EKUB = 1 bo'lsa — o'zaro tub. Evklid: kattasini kichigiga qoldiqli bo'lamiz. "Eng ko'p teng guruh", "eng katta bo'lak" — EKUB; "har birida nechta" — sonlarni EKUBga bo'lamiz.</p>
`
};
