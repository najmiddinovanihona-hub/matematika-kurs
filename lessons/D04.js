export default {
  n: 4,
  notes: String.raw`
<h4>1. Kvadrat va kub</h4>
<p class="def"><b>Ta'rif.</b> $a^2 = a \cdot a$ — sonning kvadrati (tomoni $a$ bo'lgan kvadrat yuzi). $a^3 = a \cdot a \cdot a$ — sonning kubi (qirrasi $a$ bo'lgan kub hajmi).</p>
<p class="def"><b>Ta'rif.</b> Butun manfiy bo'lmagan sonning kvadrati — to'liq kvadrat (0, 1, 4, 9, 16, ...), kubi — to'liq kub (0, 1, 8, 27, 64, ...).</p>
<table class="tbl">
<tr><th>$n$</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td></tr>
<tr><th>$n^2$</th><td>121</td><td>144</td><td>169</td><td>196</td><td>225</td><td>256</td><td>289</td><td>324</td><td>361</td><td>400</td></tr>
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$n^3$</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</table>
<h4>2. Kvadrat ildiz va kub ildiz</h4>
<p class="def"><b>Ta'rif.</b> $a \ge 0$ sonining arifmetik kvadrat ildizi — kvadrati $a$ ga teng bo'lgan manfiy bo'lmagan son.</p>
<div class="f">$$\sqrt{a} = b \iff b \ge 0,\ b^2 = a \qquad \sqrt[3]{a} = b \iff b^3 = a$$</div>
<div class="f">$$\sqrt{n^2} = n\ (n \ge 0), \quad \left(\sqrt{a}\right)^2 = a, \quad \sqrt[3]{n^3} = n$$</div>
<p class="rule"><b>Qoida.</b> Kvadrat tomoni $a = \sqrt{S}$, kub qirrasi $a = \sqrt[3]{V}$. Tekshiruv: javobni kvadratga (kubga) oshiring.</p>
<h4>3. Tub ko'paytuvchilar orqali ildiz</h4>
<p class="rule"><b>Qoida.</b> Sonni tub ko'paytuvchilarga ajratib, daraja ko'rinishida yozing. Kvadrat ildizda ko'rsatkichlarni 2 ga, kub ildizda 3 ga bo'ling.</p>
<p class="rule"><b>Qoida.</b> To'liq kvadrat — barcha ko'rsatkichlar juft; to'liq kub — barchasi 3 ga bo'linadi; ikkalasi ham — 6 ga bo'linadi.</p>
<div class="ex"><b>Namuna.</b> $\sqrt{1764}$ ni toping.<br>$1764 = 2^2 \cdot 3^2 \cdot 7^2$<br>$\sqrt{1764} = 2 \cdot 3 \cdot 7 = 42$<br><b>Javob:</b> 42.</div>
<div class="ex"><b>Namuna.</b> $40 \cdot n$ to'liq kvadrat bo'ladigan eng kichik natural $n$.<br>$40 = 2^3 \cdot 5$; bitta 2 va bitta 5 yetishmaydi.<br>$n = 10$; $40 \cdot 10 = 400 = 20^2$.<br><b>Javob:</b> 10.</div>
<h4>4. Ildizni baholash</h4>
<div class="f">$$n^2 < a < (n+1)^2 \implies n < \sqrt{a} < n+1$$</div>
<div class="ex"><b>Namuna.</b> $\sqrt{50}$ ni o'ndan birgacha toping.<br>$49 < 50 < 64$, demak $7 < \sqrt{50} < 8$.<br>$7{,}1^2 = 50{,}41$ — 50 ga yaqin.<br><b>Javob:</b> $\sqrt{50} \approx 7{,}1$.</div>
<h4>5. Ko'paytma va bo'linma ildizi</h4>
<div class="f">$$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \quad \sqrt{a : b} = \sqrt{a} : \sqrt{b}\ (b \ne 0), \quad \sqrt[3]{a \cdot b} = \sqrt[3]{a} \cdot \sqrt[3]{b}$$</div>
<p class="rule"><b>Qoida.</b> Yig'indi uchun bunday qoida yo'q: $\sqrt{9+16} = 5 \ne 3 + 4$.</p>
<p class="mem"><b>Eslab qol!</b> $\sqrt{16} = 4$ (8 emas), $\sqrt[3]{27} = 3$ (9 emas). $\sqrt{9} = 3$, $-3$ emas. $\sqrt{2^6} = 2^3$: ko'rsatkich bo'linadi, ayirilmaydi. 2, 3, 7, 8 bilan tugagan son to'liq kvadrat emas.</p>
`
};
