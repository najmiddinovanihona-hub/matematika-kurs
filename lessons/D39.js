export default {
  n: 39,
  notes: String.raw`
<h4>1. Kuboid va kub</h4>
<p class="def"><b>Ta'rif.</b> Kuboid (to'g'ri burchakli parallelepiped) — 6 ta to'g'ri to'rtburchak bilan chegaralangan jism. Kub — barcha qirralari teng kuboid (yoqlari — kvadratlar).</p>
<ul>
<li>6 yoq, 12 qirra, 8 uch.</li>
<li>O'lchamlari: bo'yi $a$, eni $b$, balandligi $c$ (har biri 4 tadan qirra).</li>
<li>Asos — pastki yoq, uning yuzi $S = a \cdot b$.</li>
</ul>
<div class="f">$$L = 4(a + b + c), \qquad L_{\text{kub}} = 12a$$</div>
<h4>2. Hajm</h4>
<p class="def"><b>Ta'rif.</b> Hajm — jismga sig'adigan birlik kublar soni ($\text{sm}^3$, $\text{dm}^3$, $\text{m}^3$).</p>
<div class="f">$$V = a \cdot b \cdot c = S \cdot h, \qquad V_{\text{kub}} = a^3$$</div>
<p>$1 \text{ l} = 1 \text{ dm}^3 = 1000 \text{ sm}^3$; $1 \text{ ml} = 1 \text{ sm}^3$; $1 \text{ m}^3 = 1000 \text{ l}$.</p>
<h4>3. Kuboidning noma'lum qirrasi</h4>
<p class="rule"><b>Qoida.</b> Hajmni qolgan ikki qirra ko'paytmasiga (yoki shu qirraga tik yoqning yuziga) bo'lamiz.</p>
<div class="f">$$c = \frac{V}{a \cdot b}, \qquad h = \frac{V}{S}$$</div>
<div class="ex"><b>Namuna.</b> $V = 432 \text{ sm}^3$, eni 8 sm, balandligi 6 sm. Bo'yi = ?<br>$8 \cdot 6 = 48$; $432 : 48 = 9$<br>Tekshirish: $9 \cdot 8 \cdot 6 = 432$<br><b>Javob:</b> 9 sm.</div>
<div class="ex"><b>Namuna.</b> Akvarium tubi $50 \times 30$ sm, suv 60 l. Suv balandligi = ?<br>$60 \text{ l} = 60\,000 \text{ sm}^3$; $S = 1500 \text{ sm}^2$<br>$60\,000 : 1500 = 40$<br><b>Javob:</b> 40 sm.</div>
<h4>4. Kubning qirrasi</h4>
<div class="f">$$a = \sqrt{S} \;\; (\text{yoq yuzidan}), \qquad a = \sqrt[3]{V} \;\; (\text{hajmdan})$$</div>
<table class="tbl">
<tr><th>$a$</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$a^2$</th><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td></tr>
<tr><th>$a^3$</th><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</table>
<div class="ex"><b>Namuna.</b> Kub hajmi $1728 \text{ m}^3$. Qirra = ?<br>$1000 \lt 1728 \lt 8000$ — qirra 10 va 20 orasida; oxirgi raqam 8 → 12<br>$12 \cdot 12 \cdot 12 = 1728$<br><b>Javob:</b> 12 m.</div>
<p class="mem"><b>Eslab qol!</b> Hajmni qirralar yig'indisiga emas, ko'paytmasiga bo'l. $\sqrt[3]{27} = 3$, 9 emas. Avval birliklarni bir xil qil. Javobni ko'paytirib tekshir. Qirra $k$ marta ortsa, hajm $k^3$ marta ortadi.</p>
`
};
