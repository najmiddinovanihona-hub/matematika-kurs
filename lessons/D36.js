export default {
  n: 36,
  notes: String.raw`
<h4>1. Aylana uzunligi va π soni</h4>
<p class="def"><b>Ta'rif.</b> Aylana bo'ylab bir marta to'liq aylanib chiqqandagi chiziq uzunligi — <b>aylana uzunligi</b> $C$ (doira perimetri).</p>
<p class="def"><b>Ta'rif.</b> Aylana uzunligining diametrga nisbati — $\pi$ soni. U barcha aylanalar uchun bir xil.</p>
<div class="f">$$\pi = C : d \approx 3{,}14 \approx \frac{22}{7}$$</div>
<h4>2. Formulalar</h4>
<div class="f">$$C = \pi d = 2\pi r, \qquad d = 2r$$</div>
<div class="f">$$d = C : \pi, \qquad r = d : 2$$</div>
<ul>
<li>G'ildirak 1 marta aylansa — $C$ yo'l, $n$ marta — $n \cdot C$.</li>
<li>Aylanishlar soni $=$ yo'l $: C$.</li>
</ul>
<div class="ex"><b>Namuna.</b> $d = 21$ sm, $\pi = \frac{22}{7}$.<br>$C = \frac{22}{7} \cdot 21 = 22 \cdot 3 = 66$<br><b>Javob:</b> 66 sm.</div>
<div class="ex"><b>Namuna.</b> $C = 94{,}2$ sm, $\pi = 3{,}14$. $d = ?$<br>$d = 94{,}2 : 3{,}14 = 30$<br><b>Javob:</b> 30 sm.</div>
<h4>3. Yarim va chorak doira perimetri</h4>
<table class="tbl">
<tr><th>Shakl</th><th>Yoy</th><th>Perimetr</th></tr>
<tr><td>Yarim doira</td><td>$\frac{1}{2}\pi d$</td><td>$\frac{1}{2}\pi d + d$</td></tr>
<tr><td>Chorak doira</td><td>$\frac{1}{4}\pi d$</td><td>$\frac{1}{4}\pi d + 2r$</td></tr>
<tr><td>$\frac{3}{4}$ doira</td><td>$\frac{3}{4}\pi d$</td><td>$\frac{3}{4}\pi d + 2r$</td></tr>
</table>
<div class="ex"><b>Namuna.</b> Yarim doira, $d = 10$ sm, $\pi = 3{,}14$.<br>Yoy: $\frac{1}{2} \cdot 3{,}14 \cdot 10 = 15{,}7$<br>$P = 15{,}7 + 10 = 25{,}7$<br><b>Javob:</b> 25,7 sm.</div>
<div class="ex"><b>Namuna.</b> Chorak doira, $r = 7$ sm, $\pi = \frac{22}{7}$.<br>Yoy: $\frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = 11$<br>$P = 11 + 7 + 7 = 25$<br><b>Javob:</b> 25 sm.</div>
<h4>4. Murakkab shakl</h4>
<p class="rule"><b>Qoida.</b> Faqat tashqi chegarani bo'laklarga ajrat (yoylar + kesmalar) va qo'sh. Ichki chiziqlar perimetrga kirmaydi.</p>
<p class="mem"><b>Eslab qol!</b> $C = \pi d = 2\pi r$. Radius berilsa — $2$ ga ko'paytirishni unutma. Yarim doiraga diametrni, chorak doiraga ikki radiusni qo'sh. Qaysi $\pi$ — shartda aytiladi. Tekshiruv: $C$ diametrning 3 baravaridan biroz ko'p.</p>
`
};
