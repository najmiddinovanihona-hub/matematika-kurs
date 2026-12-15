export default {
  n: 57,
  notes: String.raw`
<h4>1. Ko'paytuvchilarga ajratish</h4>
<p class="def"><b>Ta'rif.</b> Ko'phadni <b>ko'paytuvchilarga ajratish</b> — uni ko'phadlar (birhadlar) ko'paytmasi shaklida yozish. Bu ko'paytirishga teskari amal.</p>
<div class="f">$$ab + ac = a(b + c)$$</div>
<h4>2. Umumiy ko'paytuvchini qavsdan chiqarish</h4>
<p class="rule"><b>Qoida.</b> 1) Koeffitsiyentlarning EKUBini topamiz. 2) Har bir hadda bor harflarni <b>eng kichik</b> daraja bilan olamiz. 3) Har bir hadni umumiy ko'paytuvchiga bo'lib, qavsga yozamiz.</p>
<div class="ex"><b>Namuna.</b> $8a^7 - 12a^5 + 30a^3$<br>$\text{EKUB}(8;\ 12;\ 30) = 2$, harf: $a^3$<br><b>Javob:</b> $2a^3(4a^4 - 6a^2 + 15)$.</div>
<p>Had ko'paytuvchiga teng bo'lsa, qavsda $1$ qoladi: $2a^6 + a^5 - a = a(2a^5 + a^4 - 1)$.</p>
<h4>3. Umumiy qavs va ishorani almashtirish</h4>
<div class="f">$$x(a + b) + y(a + b) = (a + b)(x + y)$$</div>
<div class="f">$$a - b = -(b - a)$$</div>
<div class="ex"><b>Namuna.</b> $x(a - b) + y(b - a)$<br>$= x(a - b) - y(a - b)$<br><b>Javob:</b> $(a - b)(x - y)$.</div>
<h4>4. Guruhlash usuli</h4>
<p class="rule"><b>Qoida.</b> Hadlarni guruhlaymiz, har bir guruhdan umumiy ko'paytuvchini chiqaramiz, hosil bo'lgan bir xil qavsni yana chiqaramiz.</p>
<div class="ex"><b>Namuna.</b> $5a - 3ab + 5c - 3bc$<br>$= a(5 - 3b) + c(5 - 3b)$<br><b>Javob:</b> $(5 - 3b)(a + c)$.</div>
<p class="rule"><b>Qoida.</b> $x^2 + px + q$: ko'paytmasi $q$, yig'indisi $p$ bo'lgan ikki son bilan o'rta hadni ikkiga bo'lamiz.</p>
<div class="ex"><b>Namuna.</b> $a^2 + 14a + 33 = a^2 + 3a + 11a + 33$<br>$= a(a + 3) + 11(a + 3)$<br><b>Javob:</b> $(a + 3)(a + 11)$.</div>
<h4>5. Tenglamalarda qo'llash</h4>
<div class="f">$$A \cdot B = 0 \;\Rightarrow\; A = 0 \text{ yoki } B = 0$$</div>
<div class="ex"><b>Namuna.</b> $x^2 - 5x = 0$<br>$x(x - 5) = 0$<br><b>Javob:</b> $x = 0$ yoki $x = 5$.</div>
<p class="mem"><b>Eslab qol!</b> Avval doim umumiy ko'paytuvchini qidir. Eng kichik darajani ol. $1$ ni tashlab yuborma. Minus bilan qavsga olsang, barcha ishoralar o'zgaradi. $x^2 = 5x$ ni $x$ ga bo'lma — $x = 0$ ildizi yo'qoladi. Oxirida qavsni ochib tekshir.</p>
`
};
