export default {
  n: 41,
  notes: String.raw`
<h4>1. Asosiy so'zlar</h4>
<p class="def"><b>Ta'rif.</b> Jismni chegaralovchi yassi ko'pburchaklar — <b>yoqlar</b> ($Y$), ikki yoq tutashgan kesma — <b>qirra</b> ($Q$), qirralar uchrashgan nuqta — <b>uch</b> ($U$).</p>
<ul>
<li>Kub, kuboid: $Y = 6$, $Q = 12$, $U = 8$.</li>
<li>Egri sirt yoq hisoblanmaydi.</li>
</ul>
<h4>2. Silindr va konus</h4>
<p class="def"><b>Ta'rif.</b> <b>Silindr</b> — 2 ta teng doira asos va egri yon sirt; uchi yo'q.</p>
<p class="def"><b>Ta'rif.</b> <b>Konus</b> — 1 ta doira asos, egri yon sirt va 1 ta uch.</p>
<p class="rule"><b>Qoida.</b> Silindr yon sirti yoyilmasi — to'g'ri to'rtburchak: uzunligi $2\pi r$, eni $h$.</p>
<div class="f">$$S_{\text{yon}} = 2\pi r \cdot h$$</div>
<h4>3. Prizma va piramida</h4>
<p class="def"><b>Ta'rif.</b> <b>Prizma</b> — 2 ta teng, parallel ko'pburchak asos; yon yoqlari to'g'ri to'rtburchaklar.</p>
<p class="def"><b>Ta'rif.</b> <b>Piramida</b> — 1 ta ko'pburchak asos; yon yoqlari umumiy uchli uchburchaklar.</p>
<p class="rule"><b>Qoida.</b> Prizma va piramida <b>asosiga qarab</b> nomlanadi. Kub va kuboid — to'rtburchakli prizmalar.</p>
<table class="tbl">
<tr><th>Asosi $n$-burchak</th><th>$Y$</th><th>$Q$</th><th>$U$</th></tr>
<tr><td>Prizma</td><td>$n + 2$</td><td>$3n$</td><td>$2n$</td></tr>
<tr><td>Piramida</td><td>$n + 1$</td><td>$2n$</td><td>$n + 1$</td></tr>
</table>
<h4>4. Eyler formulasi</h4>
<div class="f">$$U - Q + Y = 2$$</div>
<h4>5. Namunalar</h4>
<div class="ex"><b>Namuna.</b> Oltiburchakli prizma: $n = 6$.<br>$Y = 8$, $Q = 18$, $U = 12$.<br>Tekshiruv: $12 - 18 + 8 = 2$.</div>
<div class="ex"><b>Namuna.</b> Piramidada 16 ta qirra. Asosi?<br>$2n = 16$, $n = 8$; $U = 9$.<br><b>Javob:</b> sakkizburchak, 9 ta uch.</div>
<div class="ex"><b>Namuna.</b> Karkas: asosi 6 sm li kvadrat, yon qirralar 9 sm bo'lgan piramida.<br>$4 \cdot 6 + 4 \cdot 9 = 24 + 36 = 60$<br><b>Javob:</b> 60 sm sim.</div>
<p class="mem"><b>Eslab qol!</b> Silindr — 2 asos, konus — 1 asos va 1 uch. Prizma: $n+2$, $3n$, $2n$; piramida: $n+1$, $2n$, $n+1$. Nom asosga qarab beriladi. $U - Q + Y = 2$. Karkas = barcha qirralar yig'indisi.</p>
`
};
