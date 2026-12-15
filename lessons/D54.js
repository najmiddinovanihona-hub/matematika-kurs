export default {
  n: 54,
  notes: String.raw`
<h4>1. Qavslarni ochish</h4>
<p class="rule"><b>Qoida.</b> Qavs oldida «+» bo'lsa, hadlar o'z ishoralari bilan yoziladi. Qavs oldida «−» bo'lsa, qavs ichidagi <b>har bir</b> hadning ishorasi qarama-qarshisiga o'zgaradi.</p>
<div class="f">$$a + (b - c) = a + b - c, \qquad a - (b - c) = a - b + c$$</div>
<h4>2. Ko'phadlarni qo'shish va ayirish</h4>
<p class="rule"><b>Qoida.</b> Ko'phadlarni qo'shish (ayirish) uchun: 1) qavslarni ochamiz; 2) o'xshash hadlarni ixchamlaymiz. Natija — standart shakldagi ko'phad.</p>
<p class="def"><b>Ta'rif.</b> Hadlari $P$ ning hadlariga qarama-qarshi bo'lgan ko'phad <b>qarama-qarshi ko'phad</b> deyiladi va $-P$ bilan belgilanadi.</p>
<div class="f">$$A - B = A + (-B), \qquad P + (-P) = 0$$</div>
<div class="ex"><b>Namuna.</b> $(3x^2 - 4x + 1) + (2x^2 + x - 6)$<br>$= 3x^2 - 4x + 1 + 2x^2 + x - 6$<br><b>Javob:</b> $5x^2 - 3x - 5$.</div>
<div class="ex"><b>Namuna.</b> $(5x^2 - 2x + 7) - (3x^2 - 6x + 10)$<br>$= 5x^2 - 2x + 7 - 3x^2 + 6x - 10$<br><b>Javob:</b> $2x^2 + 4x - 3$.</div>
<h4>3. «Ustun» usuli</h4>
<p class="rule"><b>Qoida.</b> O'xshash hadlar birining ostiga ikkinchisi yoziladi, har bir ustun alohida qo'shiladi (ayirishda pastki qator ishoralari o'zgaradi).</p>
<table class="tbl">
<tr><th></th><th>$a^2b$</th><th>$ab^2$</th><th>$ab$</th><th>son</th></tr>
<tr><td>1-ko'phad</td><td>$2a^2b$</td><td>$-3ab^2$</td><td>$+4ab$</td><td>$+5$</td></tr>
<tr><td>2-ko'phad</td><td>$a^2b$</td><td>$+ab^2$</td><td>$+5ab$</td><td>$-1$</td></tr>
<tr><td>Yig'indi</td><td>$3a^2b$</td><td>$-2ab^2$</td><td>$+9ab$</td><td>$+4$</td></tr>
</table>
<h4>4. Daraja, qiymat, noma'lum ko'phad</h4>
<ul>
<li>Yig'indi (ayirma)ning darajasi qo'shiluvchilar darajalarining eng kattasidan oshmaydi: $(x^2 + 5x + 4) - (x^2 + 5x - 4) = 8$.</li>
<li>Qiymatni topishdan oldin ifodani soddalashtiramiz.</li>
</ul>
<div class="f">$$P + A = B \Rightarrow P = B - A; \quad P - A = B \Rightarrow P = B + A; \quad A - P = B \Rightarrow P = A - B$$</div>
<div class="ex"><b>Namuna.</b> $(x^2 - 3x + 2) - (x^2 - 5x - 4)$, $x = 7$<br>$= 2x + 6 = 2 \cdot 7 + 6$<br><b>Javob:</b> $20$.</div>
<h4>5. Ikki xonali son</h4>
<div class="f">$$\overline{ab} = 10a + b; \quad (10a + b) + (10b + a) = 11(a + b); \quad (10a + b) - (10b + a) = 9(a - b)$$</div>
<p class="mem"><b>Eslab qol!</b> Minus qavs ichidagi <b>barcha</b> hadlarga ta'sir qiladi. Qo'shishda daraja ko'rsatkichi o'zgarmaydi: $4x^2 + 3x^2 = 7x^2$. $x^2$ va $x$ o'xshash had emas. Javobni biror son qo'yib tekshiring.</p>
`
};
