export default {
  n: 42,
  notes: String.raw`
<h4>1. Ko'pyoq elementlari</h4>
<p class="def"><b>Ta'rif.</b> Yoq ($Y$) — ko'pyoqni chegaralovchi yassi ko'pburchak; qirra ($Q$) — ikki yoq tutashgan kesma; uch ($U$) — qirralar uchrashgan nuqta.</p>
<table class="tbl">
<tr><th>Jism</th><th>Y</th><th>U</th><th>Q</th></tr>
<tr><td>Kub, kuboid</td><td>6</td><td>8</td><td>12</td></tr>
<tr><td>Uchburchakli prizma</td><td>5</td><td>6</td><td>9</td></tr>
<tr><td>To'rtburchakli piramida</td><td>5</td><td>5</td><td>8</td></tr>
</table>
<ul>
<li>$n$ burchakli prizma: $Y = n + 2$, $U = 2n$, $Q = 3n$.</li>
<li>$n$ burchakli piramida: $Y = U = n + 1$, $Q = 2n$.</li>
</ul>
<div class="f">$$Y + U - Q = 2 \quad \text{(Eyler formulasi)}$$</div>
<h4>2. Uch o'lchamli panjarada chizish</h4>
<p class="rule"><b>Qoida.</b> Balandlik — tikka, bo'yi va eni — ikki qiya yo'nalishda. Parallel qirralar parallel chiziladi. Ko'rinmas qirralar — shtrix.</p>
<ul>
<li>Tartib: asos → balandlik → tutashtirish → shtrix.</li>
<li>Kub, kuboid: 9 ta qirra yaxlit, 3 tasi shtrix.</li>
<li>Silindr, konus: asos — ellips, pastki ellipsning orqa yarmi shtrix.</li>
</ul>
<h4>3. Yoyilma</h4>
<p class="def"><b>Ta'rif.</b> Yoyilma — jism sirtini qirralari bo'ylab kesib, tekislikka yoyilgan shakl. Har bir yoq bir martadan bor; yoyilma yuzi = to'la sirt yuzi.</p>
<ul>
<li>Kubning 11 ta yoyilmasi bor (6 ta kvadrat).</li>
<li>Qatorda ketma-ket 3 kvadratning 1- va 3-si — qarama-qarshi yoq.</li>
<li>Prizma: 2 ta asos + yon yoqlar; piramida: asos + uchburchaklar.</li>
<li>Silindr: 2 doira + to'g'ri to'rtburchak $2\pi r \times h$; konus: doira + sektor.</li>
</ul>
<div class="f">$$S_{\text{kuboid}} = 2(ab + ac + bc) \qquad S_{\text{kub}} = 6a^2$$</div>
<div class="f">$$S_{\text{silindr}} = 2\pi r h + 2\pi r^2$$</div>
<h4>4. Namunalar</h4>
<div class="ex"><b>Namuna.</b> Kuboid $40 \times 15 \times 30$ sm, yoyilma yuzi?<br>$2(600 + 1200 + 450) = 4500$<br><b>Javob:</b> $4500$ $\text{sm}^2$.</div>
<div class="ex"><b>Namuna.</b> Silindr: $r = 3$ sm, $h = 8$ sm, $\pi = 3{,}14$.<br>To'rtburchak: $2 \cdot 3{,}14 \cdot 3 = 18{,}84$ sm; $18{,}84 \cdot 8 = 150{,}72$<br>Doiralar: $2 \cdot 3{,}14 \cdot 9 = 56{,}52$<br><b>Javob:</b> $207{,}24$ $\text{sm}^2$.</div>
<div class="ex"><b>Namuna.</b> $Y = 8$, $U = 12$. $Q = ?$<br>$8 + 12 - Q = 2$<br><b>Javob:</b> $Q = 18$.</div>
<p class="mem"><b>Eslab qol!</b> Ko'rinmas qirra — shtrix. Kubning 11 ta yoyilmasi bor; $2 \times 3$ blok va 5 ta qatorda — yoyilma emas. Yoyilma yuzi = sirt yuzi. Silindr to'rtburchagining uzunligi — aylana $2\pi r$, diametr emas. $Y + U - Q = 2$.</p>
`
};
