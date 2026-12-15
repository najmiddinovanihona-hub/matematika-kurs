export default {
  n: 50,
  notes: String.raw`
<h4>1. Natural ko'rsatkichli daraja</h4>
<p class="def"><b>Ta'rif.</b> $a$ sonning $n$-darajasi — har biri $a$ ga teng $n$ ta ko'paytuvchining ko'paytmasi. $a$ — asos, $n$ — ko'rsatkich ($n$ — natural son).</p>
<div class="f">$$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{marta}}, \qquad a^1 = a$$</div>
<ul>
<li>$a^2$ — kvadrat ($S = a^2$), $a^3$ — kub ($V = a^3$).</li>
<li>$2^3 \ne 2 \cdot 3$: $\ 2^3 = 8$, $\ 2 \cdot 3 = 6$.</li>
<li>$1^n = 1$, $\ 0^n = 0$, $\ 10^n$ — 1 va $n$ ta nol.</li>
</ul>
<table class="tbl">
<tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>$2^n$</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1 024</td></tr>
</table>
<h4>2. Manfiy son va kasrning darajasi</h4>
<p class="rule"><b>Qoida.</b> Manfiy sonning juft darajasi musbat, toq darajasi manfiy.</p>
<div class="f">$$(-1)^{\text{juft}} = 1, \quad (-1)^{\text{toq}} = -1, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$$</div>
<p class="rule"><b>Qoida.</b> $(-3)^2 = 9$, lekin $-3^2 = -9$ (qavs bo'lmasa, daraja faqat songa tegishli).</p>
<div class="ex"><b>Namuna.</b> $(-2)^5$; $\left(\frac{2}{3}\right)^3$; $(0{,}3)^3$.<br>$-32$; $\ \frac{8}{27}$; $\ 0{,}027$.</div>
<h4>3. Amallar tartibi</h4>
<p class="rule"><b>Qoida.</b> Qavs → daraja (III) → ko'paytirish, bo'lish (II) → qo'shish, ayirish (I).</p>
<div class="ex"><b>Namuna.</b> $2 \cdot 5^2 + 4 \cdot 3^3 = 2 \cdot 25 + 4 \cdot 27 = 50 + 108 = 158$.<br><b>Javob:</b> 158.</div>
<h4>4. Standart shakl va xona qo'shiluvchilari</h4>
<p class="def"><b>Ta'rif.</b> Sonning standart shakli: $a \cdot 10^n$, bunda $1 \le a \lt 10$, $n$ — natural son.</p>
<div class="f">$$3\,265\,400 = 3{,}2654 \cdot 10^6, \qquad 2\,021 = 2 \cdot 10^3 + 0 \cdot 10^2 + 2 \cdot 10 + 1$$</div>
<h4>5. Noma'lum ko'rsatkich</h4>
<div class="ex"><b>Namuna.</b> $2^k = 128$.<br>$128 : 2 : 2 : 2 : 2 : 2 : 2 : 2 = 1$ — 7 marta.<br><b>Javob:</b> $k = 7$.</div>
<p class="mem"><b>Eslab qol!</b> $a^n$ — $n$ ta $a$ ning ko'paytmasi; $a^1 = a$. Juft daraja — musbat, toq daraja — asos ishorasida. $(-a)^n$ va $-a^n$ farqli. Daraja ko'paytirishdan oldin bajariladi. Standart shakl: $1 \le a \lt 10$.</p>
`
};
