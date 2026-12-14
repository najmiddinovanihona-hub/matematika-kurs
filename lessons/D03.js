export default {
  n: 3,
  notes: String.raw`
<h4>1. Karrali va EKUK</h4>
<p class="def"><b>Ta'rif.</b> $a$ ga qoldiqsiz bo'linadigan son $a$ ning <b>karralisi</b> deyiladi: $a,\ 2a,\ 3a,\ \dots$ Karralilar cheksiz ko'p.</p>
<p class="def"><b>Ta'rif.</b> Berilgan sonlarning har biriga bo'linadigan eng kichik natural son — ularning <b>eng kichik umumiy karralisi</b>: $\text{EKUK}(a, b)$.</p>
<p class="rule"><b>Qoida.</b> Har qanday umumiy karrali EKUKga bo'linadi: umumiy karralilar — $\text{EKUK},\ 2\cdot\text{EKUK},\ 3\cdot\text{EKUK},\ \dots$</p>

<h4>2. EKUKni topish usullari</h4>
<ol>
<li><b>Ro'yxat:</b> kattaroq sonning karralilarini yozib, kichigiga bo'linadiganini qidiramiz.</li>
<li><b>Tub ko'paytuvchilar:</b> sonlarni ajratamiz, <b>barcha</b> tub ko'paytuvchilarni <b>eng katta</b> darajasi bilan olib ko'paytiramiz. (EKUB: faqat umumiylari, eng kichik darajada.)</li>
<li><b>Qisqa bo'lish:</b> umumiy tub bo'luvchilarga ketma-ket bo'lamiz; EKUK = chapdagi bo'luvchilar $\cdot$ oxirgi qatordagi sonlar.</li>
</ol>
<div class="ex"><b>Namuna.</b> EKUK(24, 90) = ?<br>$24 = 2^3\cdot 3$, $\ 90 = 2\cdot 3^2\cdot 5$<br>$\text{EKUK} = 2^3\cdot 3^2\cdot 5 = 8\cdot 9\cdot 5 = 360$<br><b>Javob:</b> 360.</div>
<p class="rule"><b>Qoida.</b> Uch son uchun ham xuddi shunday: $\text{EKUK}(20, 24, 70) = 2^3\cdot 3\cdot 5\cdot 7 = 840$.</p>

<h4>3. EKUB va EKUK bog'liqligi</h4>
<div class="f">$$a\cdot b = \text{EKUB}(a,b)\cdot\text{EKUK}(a,b), \qquad \text{EKUK}(a,b) = \frac{a\cdot b}{\text{EKUB}(a,b)}$$</div>
<ul>
<li>Formula faqat <b>ikki</b> son uchun to'g'ri.</li>
<li>$\text{EKUB}(a,b) = 1$ bo'lsa: $\text{EKUK}(a,b) = a\cdot b$ (masalan, $\text{EKUK}(14, 15) = 210$).</li>
<li>Bir son ikkinchisiga bo'linsa, EKUK — kattasi: $\text{EKUK}(59, 118) = 118$.</li>
<li>$\text{EKUB}(a,b) \le a,\,b \le \text{EKUK}(a,b)$.</li>
</ul>
<div class="ex"><b>Namuna.</b> EKUK(84, 120) = ?<br>$\text{EKUB}(84, 120) = 2^2\cdot 3 = 12$<br>$\text{EKUK} = \dfrac{84\cdot 120}{12} = 7\cdot 120 = 840$<br><b>Javob:</b> 840.</div>

<h4>4. Kasrlar va masalalar</h4>
<p class="rule"><b>Qoida.</b> Kasrlarning eng kichik umumiy maxraji — maxrajlarning EKUKi: $\dfrac{5}{12} + \dfrac{7}{18} = \dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}$.</p>
<table class="tbl">
<tr><th></th><th>EKUB</th><th>EKUK</th></tr>
<tr><td>Nima qilinadi?</td><td>bo'linadi, guruhlanadi</td><td>takrorlanadi, yig'iladi</td></tr>
<tr><td>Kalit so'zlar</td><td>"eng ko'p guruh", "eng katta bo'lak"</td><td>"yana qachon birga", "eng kichik kvadrat"</td></tr>
<tr><td>Javob</td><td>sonlardan kichik yoki teng</td><td>sonlardan katta yoki teng</td></tr>
</table>
<div class="ex"><b>Namuna.</b> Avtobuslar har 20, 30, 45 minutda keladi; 08:30 da birga kelgan. Yana qachon birga?<br>$\text{EKUK}(20, 30, 45) = 2^2\cdot 3^2\cdot 5 = 180$ minut $= 3$ soat<br><b>Javob:</b> soat 11:30 da.</div>

<p class="mem"><b>Eslab qol!</b> EKUK — barcha tub ko'paytuvchilar, eng katta darajada. Ikki son uchun $a\cdot b = \text{EKUB}\cdot\text{EKUK}$. O'zaro tub sonlar EKUKi — ko'paytmasi. Umumiy maxraj — maxrajlar EKUKi. "Yana birga", takrorlanish — EKUK; bo'lish, guruhlash — EKUB. Natijani berilgan sonlarga bo'lib tekshir.</p>
`
};
