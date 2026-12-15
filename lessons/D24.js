export default {
  n: 24,
  notes: String.raw`
<h4>1. Ikki xil tezlikdagi harakat</h4>
<p class="def"><b>Ta'rif.</b> Jism yo'lning bir qismini bir o'zgarmas tezlik bilan, qolgan qismini boshqa o'zgarmas tezlik bilan bosib o'tsa — ikki xil tezlikdagi harakat. Har bir qismda: $s_1, v_1, t_1$ va $s_2, v_2, t_2$.</p>
<div class="f">$$s = v \cdot t, \qquad v = s : t, \qquad t = s : v$$</div>
<p class="rule"><b>Qoida.</b> Har bir qism alohida hisoblanadi, keyin qo'shiladi:</p>
<div class="f">$$s = s_1 + s_2, \qquad t = t_1 + t_2, \qquad v \ne v_1 + v_2$$</div>
<h4>2. Jadval usuli</h4>
<table class="tbl">
<tr><th>Qism</th><th>$v$</th><th>$t$</th><th>$s = v \cdot t$</th></tr>
<tr><td>1-qism</td><td>$v_1$</td><td>$t_1$</td><td>$s_1$</td></tr>
<tr><td>2-qism</td><td>$v_2$</td><td>$t_2$</td><td>$s_2$</td></tr>
<tr><td>Jami</td><td>—</td><td>$t_1 + t_2$</td><td>$s_1 + s_2$</td></tr>
</table>
<div class="ex"><b>Namuna.</b> 27 km/soat bilan $\frac{1}{3}$ soat, 25 km/soat bilan $\frac{3}{5}$ soat. Jami yo'l?<br>$s_1 = 27 \cdot \frac{1}{3} = 9$ km, $s_2 = 25 \cdot \frac{3}{5} = 15$ km<br><b>Javob:</b> $9 + 15 = 24$ km.</div>
<h4>3. Minut va soat</h4>
<p class="rule"><b>Qoida.</b> Tezlik km/soat da bo'lsa, vaqt soatda olinadi. 1 soat = 60 minut.</p>
<div class="f">$$\text{soat} = \text{minut} : 60, \qquad \text{minut} = \text{soat} \cdot 60$$</div>
<p>$15$ min $= \frac{1}{4}$ soat, $20$ min $= \frac{1}{3}$ soat, $40$ min $= \frac{2}{3}$ soat, $0{,}4$ soat $= 24$ min.</p>
<div class="ex"><b>Namuna.</b> 96 km; birinchi qism 60 km/soat, qolgan 72 km — 2 soat. Jami vaqt?<br>$s_1 = 96 - 72 = 24$ km, $t_1 = 24 : 60 = \frac{2}{5}$ soat<br><b>Javob:</b> $2\frac{2}{5}$ soat = 2 soat 24 minut.</div>
<h4>4. Yo'lning ulushi berilsa</h4>
<p class="rule"><b>Qoida.</b> Qolgan qism $= 1 - \frac{m}{n}$. Bitta bo'lakni topib, butun yo'lni topamiz.</p>
<div class="ex"><b>Namuna.</b> $\frac{3}{7}$ yo'l — 4 soat; qolgan 240 km. Butun yo'l va $v_1$?<br>$\frac{4}{7}$ yo'l $= 240$ km, $\frac{1}{7} = 60$ km, butun yo'l $= 420$ km<br>$s_1 = 3 \cdot 60 = 180$ km, $v_1 = 180 : 4 = 45$ km/soat<br><b>Javob:</b> 420 km; 45 km/soat.</div>
<h4>5. O'rtacha tezlik</h4>
<div class="f">$$v_{\text{o'rt}} = \frac{s_1 + s_2}{t_1 + t_2}$$</div>
<p>Borish 120 km — 60 km/soat (2 soat), qaytish — 40 km/soat (3 soat): $240 : 5 = 48$ km/soat, 50 emas!</p>
<p class="mem"><b>Eslab qol!</b> Har bir qism — alohida masala. Masofalar va vaqtlar qo'shiladi, tezliklar qo'shilmaydi. Soatda 60 minut, 100 emas. Masofa bir xil bo'lsa: tezlik kamaysa — vaqt ortadi. O'rtacha tezlik = jami masofa : jami vaqt.</p>
`
};
