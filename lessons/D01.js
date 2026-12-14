export default {
  n: 1,
  notes: String.raw`
<h4>1. Bo'luvchi va karrali</h4>
<p class="def"><b>Ta'rif.</b> Agar $a$ son $b$ ga qoldiqsiz bo'linsa, $b$ — $a$ ning <b>bo'luvchisi</b>, $a$ — $b$ ning <b>karralisi</b>. Bo'luvchilar chekli, karralilar cheksiz ko'p.</p>
<p class="rule"><b>Qoida.</b> Bo'luvchilarni juft-juft izlang: $36 = 1 \cdot 36 = 2 \cdot 18 = 3 \cdot 12 = 4 \cdot 9 = 6 \cdot 6$.</p>
<h4>2. Bo'linish belgilari</h4>
<table class="tbl">
<tr><th>Son</th><th>Belgi</th></tr>
<tr><td>2</td><td>oxirgi raqami juft</td></tr>
<tr><td>3 / 9</td><td>raqamlari yig'indisi 3 ga / 9 ga bo'linadi</td></tr>
<tr><td>4</td><td>oxirgi ikki raqami 4 ga bo'linadi</td></tr>
<tr><td>5</td><td>oxirgi raqami 0 yoki 5</td></tr>
<tr><td>10</td><td>oxirgi raqami 0</td></tr>
<tr><td>25</td><td>oxiri 00, 25, 50 yoki 75</td></tr>
</table>
<h4>3. Tub va murakkab sonlar</h4>
<p class="def"><b>Ta'rif.</b> Faqat ikkita bo'luvchisi (1 va o'zi) bor son — <b>tub</b>, ikkitadan ko'p bo'luvchisi bor son — <b>murakkab</b>. 1 — na tub, na murakkab.</p>
<p class="rule"><b>Qoida.</b> $n$ ning tubligini tekshirish uchun uni $p \cdot p \le n$ bo'lgan tub sonlarga bo'lib ko'rish yetarli.</p>
<div class="ex"><b>Namuna.</b> 143 tub sonmi?<br>$11 \cdot 11 = 121 \le 143 \lt 169 = 13 \cdot 13$: 2, 3, 5, 7, 11 ni tekshiramiz.<br>$143 = 11 \cdot 13$.<br><b>Javob:</b> murakkab son.</div>
<p class="rule"><b>Qoida.</b> Eratosfen g'alviri: 1 ni, so'ng 2, 3, 5, 7 ning karralilarini o'chiramiz. 100 gacha 25 ta tub son: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.</p>
<h4>4. Daraja</h4>
<div class="f">$$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ ta}}, \qquad a^1 = a$$</div>
<p class="def"><b>Ta'rif.</b> $a$ — asos, $n$ — ko'rsatkich. $a^2$ — kvadrat, $a^3$ — kub.</p>
<p class="rule"><b>Qoida.</b> Avval daraja hisoblanadi: $2 + 3^2 = 11$. $2^4 = 16 \ne 2 \cdot 4$.</p>
<h4>5. Tub ko'paytuvchilarga ajratish</h4>
<p class="def"><b>Ta'rif.</b> Sonni tub sonlar ko'paytmasi shaklida yozish — <b>tub ko'paytuvchilarga ajratish</b>.</p>
<ol>
<li>Ko'paytuvchilar daraxti — barcha barglar tub bo'lguncha.</li>
<li>Ketma-ket bo'lish — eng kichik tub songa, bo'linma 1 bo'lguncha.</li>
</ol>
<div class="ex"><b>Namuna.</b> 720 ni ajrating.<br>$720 = 72 \cdot 10 = 8 \cdot 9 \cdot 2 \cdot 5$<br><b>Javob:</b> $720 = 2^4 \cdot 3^2 \cdot 5$.</div>
<div class="ex"><b>Namuna.</b> 1350 ni ketma-ket bo'lib ajrating.<br>$1350 \xrightarrow{:2} 675 \xrightarrow{:3} 225 \xrightarrow{:3} 75 \xrightarrow{:3} 25 \xrightarrow{:5} 5 \xrightarrow{:5} 1$<br><b>Javob:</b> $1350 = 2 \cdot 3^3 \cdot 5^2$.</div>
<h4>6. Asosiy teorema</h4>
<p class="rule"><b>Qoida.</b> 1 dan katta har bir natural son tub sonlar ko'paytmasiga yagona usulda ajraladi (tartibni hisobga olmaganda).</p>
<div class="f">$$n = p^a \cdot q^b \cdot r^c \implies \text{bo'luvchilar soni } (a+1)(b+1)(c+1)$$</div>
<p class="mem"><b>Eslab qol!</b> 2 — yagona juft tub son. 51, 57, 91 — murakkab. Tub sonlar cheksiz ko'p. Ajratishda faqat tub son yoziladi: $360 = 4 \cdot 9 \cdot 10$ — ajratish emas. Javobni o'sish tartibida daraja bilan yozing.</p>
`
};
