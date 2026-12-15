export default {
  n: 38,
  notes: String.raw`
<h4>1. Murakkab shakl</h4>
<p class="def"><b>Ta'rif.</b> Oddiy shakllarni (kvadrat, to'g'ri to'rtburchak, uchburchak, doira, yarim va chorak doira) yopishtirish yoki kesib olish natijasida hosil bo'lgan shakl murakkab shakl deyiladi.</p>
<table class="tbl">
<tr><th>Shakl</th><th>Yuzi</th><th>Chegara</th></tr>
<tr><td>Doira</td><td>$\pi r^2$</td><td>$2\pi r = \pi d$</td></tr>
<tr><td>Yarim doira</td><td>$\frac{1}{2}\pi r^2$</td><td>yoy $\pi r$; perimetr $\pi r + 2r$</td></tr>
<tr><td>Chorak doira</td><td>$\frac{1}{4}\pi r^2$</td><td>yoy $\frac{1}{2}\pi r$; perimetr $\frac{1}{2}\pi r + 2r$</td></tr>
</table>
<h4>2. Yuzni topish</h4>
<p class="rule"><b>Qoida.</b> Qo'shish usuli: shaklni bo'laklarga ajratib, yuzlarini qo'shamiz. Ayirish usuli: katta shakldan kesilgan qismni ayiramiz.</p>
<div class="f">$$S = S_1 + S_2 \qquad S = S_{\text{katta}} - S_{\text{kesilgan}}$$</div>
<ul>
<li>2 ta bir xil yarim doira = 1 doira; 4 ta bir xil chorak doira = 1 doira.</li>
<li>Halqa yuzi: $S = \pi (R^2 - r^2)$.</li>
</ul>
<h4>3. Perimetrni topish</h4>
<p class="rule"><b>Qoida.</b> Perimetr — faqat tashqi chegara: chetdagi kesmalar va yoylar yig'indisi. Ichki chiziqlar kirmaydi.</p>
<h4>4. $\pi$ qiymati</h4>
<ul>
<li>Shartda aytiladi: $\pi \approx 3{,}14$ yoki $\pi \approx \frac{22}{7}$ (radius 7 ga karrali bo'lsa qulay).</li>
<li>"$\pi$ orqali ifodalang" — $\pi$ harf bo'lib qoladi: $8\pi + 8$.</li>
</ul>
<h4>5. Namunalar</h4>
<div class="ex"><b>Namuna.</b> Deraza: 60 sm × 80 sm + yarim doira ($d = 60$), $\pi \approx 3{,}14$.<br>$S = 60 \cdot 80 + \frac{1}{2} \cdot 3{,}14 \cdot 30^2 = 4800 + 1413 = 6213$ $\text{sm}^2$<br>$P = 80 + 60 + 80 + \frac{1}{2} \cdot 3{,}14 \cdot 60 = 220 + 94{,}2 = 314{,}2$ sm<br><b>Javob:</b> $6213$ $\text{sm}^2$; $314{,}2$ sm.</div>
<div class="ex"><b>Namuna.</b> Kvadrat (7 sm) − chorak doira ($r = 7$), $\pi \approx \frac{22}{7}$.<br>$S = 49 - \frac{1}{4} \cdot \frac{22}{7} \cdot 49 = 49 - 38{,}5 = 10{,}5$ $\text{sm}^2$<br>$P = 7 + 7 + \frac{1}{4} \cdot 2 \cdot \frac{22}{7} \cdot 7 = 14 + 11 = 25$ sm<br><b>Javob:</b> $10{,}5$ $\text{sm}^2$; $25$ sm.</div>
<div class="ex"><b>Namuna.</b> Halqa: $R = 4$ m, $r = 3$ m, $\pi \approx 3{,}14$.<br>$S = 3{,}14 \cdot (16 - 9) = 21{,}98$ $\text{m}^2$<br><b>Javob:</b> $21{,}98$ $\text{m}^2$.</div>
<p class="mem"><b>Eslab qol!</b> Bo'laklarga ajrat. Yuz — qo'sh yoki ayir. Perimetr — faqat chet. Radius = diametr : 2. Yuz — $\text{sm}^2$, perimetr — sm. Yaxlitlash faqat oxirida.</p>
`
};
