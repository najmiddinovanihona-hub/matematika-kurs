export default {
  n: 51,
  notes: String.raw`
<h4>1. Daraja</h4>
<p class="def"><b>Ta'rif.</b> $a^n = a \cdot a \cdot \ldots \cdot a$ ($n$ ta ko'paytuvchi); $a$ — asos, $n$ — ko'rsatkich. $a^1 = a$, $1^n = 1$, $0^n = 0$.</p>
<h4>2. Darajaning beshta xossasi</h4>
<div class="f">$$a^m \cdot a^n = a^{m+n} \qquad a^m : a^n = a^{m-n}\ (m \gt n,\ a \ne 0)$$</div>
<div class="f">$$(a^m)^n = a^{mn} \qquad (ab)^n = a^n b^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}\ (b \ne 0)$$</div>
<p class="rule"><b>Qoida.</b> Ko'paytirishda ko'rsatkichlar qo'shiladi, bo'lishda ayiriladi, darajani darajaga ko'tarishda ko'paytiriladi. 1–3-xossalarda asos bir xil, 4–5-xossalarda ko'rsatkich bir xil bo'ladi. Teskarisi ham to'g'ri: $a^n b^n = (ab)^n$.</p>
<div class="ex"><b>Namuna.</b> $\dfrac{3^8 \cdot 2^6}{6^6}$<br>$6^6 = 2^6 \cdot 3^6$, &nbsp;$\dfrac{3^8 \cdot 2^6}{2^6 \cdot 3^6} = 3^2$<br><b>Javob:</b> 9.</div>
<div class="ex"><b>Namuna.</b> $(0{,}25)^3 \cdot 4^3 = (0{,}25 \cdot 4)^3 = 1^3$<br><b>Javob:</b> 1.</div>
<h4>3. Bir xil asosga keltirish va tenglamalar</h4>
<p>$4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $64 = 2^6$, $9 = 3^2$, $27 = 3^3$, $25 = 5^2$.</p>
<div class="ex"><b>Namuna.</b> $4^3 \cdot 8^4 \cdot 16^5 = 2^n$<br>$2^6 \cdot 2^{12} \cdot 2^{20} = 2^{38}$<br><b>Javob:</b> $n = 38$.</div>
<h4>4. Taqqoslash va oxirgi raqam</h4>
<ul>
<li>Bir xil ko'rsatkichga keltiramiz: $2^{30} = 8^{10} \lt 9^{10} = 3^{20}$.</li>
<li>Oxirgi raqamlar takrorlanadi: 3 uchun $3, 9, 7, 1$ (davr 4); $3^{100}$ oxiri 1.</li>
</ul>
<p class="mem"><b>Eslab qol!</b> $a^3 \cdot a^4 = a^7$ (emas $a^{12}$); $(a^3)^4 = a^{12}$; asos o'zgarmaydi: $2^3 \cdot 2^4 = 2^7$ (emas $4^7$); $(a + b)^2 \ne a^2 + b^2$; $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$ (emas $\frac{4}{3}$); manfiy sonning juft darajasi musbat, toq darajasi manfiy.</p>
`
};
