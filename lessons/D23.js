export default {
  n: 23,
  notes: String.raw`
<h4>1. Tezlik</h4>
<p class="def"><b>Ta'rif.</b> Tezlik — vaqt birligi ichida (1 soatda, 1 minutda, 1 sekundda) bosib o'tilgan masofa. 70 km/soat — har 1 soatda 70 km.</p>
<p>Birliklar: km/soat (km/h), m/s, m/min, sm/s. "/" — "har bir". Solishtirishdan oldin bir xil birlikka keltiriladi: 20 m/s ≠ 20 m/min.</p>
<h4>2. Uchta formula</h4>
<p>$s$ — masofa, $v$ — tezlik, $t$ — vaqt (uchburchak: M yuqorida, T va V pastda).</p>
<div class="f">$$v = s : t, \qquad s = v \cdot t, \qquad t = s : v$$</div>
<div class="ex"><b>Namuna.</b> 165 km — 3 soatda. Tezlik?<br>$v = 165 : 3 = 55$ km/soat (tekshiruv: $55 \cdot 3 = 165$)<br><b>Javob:</b> 55 km/soat.</div>
<div class="ex"><b>Namuna.</b> 280 km, 70 km/soat, jo'nash 9:00. Qachon yetadi?<br>$t = 280 : 70 = 4$ soat; $9:00 + 4$ soat<br><b>Javob:</b> 13:00 da.</div>
<h4>3. Birliklarni moslash</h4>
<p class="rule"><b>Qoida.</b> km/soat bilan — vaqt soatda, masofa km da; m/s bilan — vaqt sekundda, masofa metrda.</p>
<table class="tbl"><tr><th>Minut</th><th>15</th><th>20</th><th>30</th><th>40</th><th>45</th></tr><tr><td>Soat</td><td>$\frac{1}{4}$</td><td>$\frac{1}{3}$</td><td>$\frac{1}{2}$</td><td>$\frac{2}{3}$</td><td>$\frac{3}{4}$</td></tr></table>
<div class="f">$$1 \text{ m/s} = 3{,}6 \text{ km/soat}, \qquad 36 \text{ km/soat} = 10 \text{ m/s}$$</div>
<p>km/soat → m/s: $3{,}6$ ga bo'lamiz; m/s → km/soat: $3{,}6$ ga ko'paytiramiz.</p>
<div class="ex"><b>Namuna.</b> 20 minutda 7 km. Tezlik (km/soat)?<br>20 min $= \frac{1}{3}$ soat; $v = 7 : \frac{1}{3} = 21$<br><b>Javob:</b> 21 km/soat.</div>
<h4>4. Masofa–vaqt grafigi</h4>
<ul>
<li>Tezlik o'zgarmas — grafik to'g'ri chiziq.</li>
<li>Tikroq chiziq — kattaroq tezlik; gorizontal chiziq — to'xtash.</li>
<li>Masofa o'zgarmas bo'lsa, vaqt tezlikka teskari proporsional.</li>
</ul>
<p class="mem"><b>Eslab qol!</b> $s = v \cdot t$ dan qolgan ikki formula bo'lish bilan olinadi. Avval birliklarni moslang. 2,5 soat = 2 soat 30 minut. Javobni boshqa formula bilan tekshiring.</p>
`
};
