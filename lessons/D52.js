export default {
  n: 52,
  notes: String.raw`
<h4>1. Birhad</h4>
<p class="def"><b>Ta'rif.</b> Sonlar, harflar va ularning natural darajalarining <b>faqat ko'paytmasidan</b> iborat ifoda <b>birhad</b> deyiladi.</p>
<ul>
<li>Birhad: $5$, $\;x$, $\;-2a$, $\;\frac{7}{9}ab^3$, $\;(-4)bc^2$.</li>
<li>Birhad emas: $x^2 + x$, $\;a - b$, $\;2(x + y)^2$, $\;\frac{5}{x}$.</li>
</ul>
<p class="def"><b>Ta'rif.</b> Harflar oldidagi sonli ko'paytuvchi — <b>koeffitsiyent</b>: $-3ab \to -3$; $\;x^3y \to 1$; $\;-b \to -1$.</p>
<h4>2. Standart shakl va daraja</h4>
<p class="def"><b>Ta'rif.</b> <b>Standart shakl</b>: bitta koeffitsiyent birinchi o'rinda, har bir harf bir marta (daraja bilan), harflar alifbo tartibida.</p>
<p class="rule"><b>Qoida.</b> Sonlarni ko'paytiramiz, bir xil harflarni $a^m \cdot a^n = a^{m+n}$ bilan birlashtiramiz.</p>
<div class="ex"><b>Namuna.</b> $5ab \cdot 0{,}7bc \cdot 40ac$<br>$5 \cdot 0{,}7 \cdot 40 = 140$; $\;a^2$, $b^2$, $c^2$<br><b>Javob:</b> $140a^2b^2c^2$.</div>
<p class="def"><b>Ta'rif.</b> Birhadning <b>darajasi</b> — harflar daraja ko'rsatkichlarining yig'indisi. Sonning darajasi $0$.</p>
<table class="tbl">
<tr><th>Birhad</th><th>Koeffitsiyent</th><th>Daraja</th></tr>
<tr><td>$-4bc^2$</td><td>$-4$</td><td>$1 + 2 = 3$</td></tr>
<tr><td>$7x^2y^5$</td><td>$7$</td><td>$7$</td></tr>
<tr><td>$-9$</td><td>$-9$</td><td>$0$</td></tr>
</table>
<h4>3. Ko'paytirish va darajaga ko'tarish</h4>
<p class="rule"><b>Qoida.</b> Koeffitsiyentlar <b>ko'paytiriladi</b>, bir xil harflarning ko'rsatkichlari <b>qo'shiladi</b>.</p>
<div class="f">$$(4a^2bc^3) \cdot (3ab^4cd) = 12a^3b^5c^4d$$</div>
<div class="f">$$(ka^pb^q)^n = k^n a^{pn} b^{qn}$$</div>
<div class="ex"><b>Namuna.</b> $(-2a^2b)^2 \cdot (-2ab^2)^3$<br>$= 4a^4b^2 \cdot (-8a^3b^6)$<br><b>Javob:</b> $-32a^7b^8$.</div>
<h4>4. Bo'lish</h4>
<p class="rule"><b>Qoida.</b> Koeffitsiyentlar <b>bo'linadi</b>, ko'rsatkichlar <b>ayiriladi</b>: $a^m : a^n = a^{m-n}$. Bo'luvchidagi ko'rsatkich katta bo'lsa, natija birhad emas.</p>
<div class="f">$$(3a^4b^3c) : (2ab^2) = 1{,}5a^3bc$$</div>
<div class="ex"><b>Namuna.</b> $(1{,}2a^9b^7) : (-0{,}6a^5b^3)$<br>$1{,}2 : (-0{,}6) = -2$; $\;a^{9-5}$, $b^{7-3}$<br><b>Javob:</b> $-2a^4b^4$.</div>
<h4>5. Son qiymati</h4>
<p class="rule"><b>Qoida.</b> Avval standart shaklga keltiramiz, keyin harflar o'rniga son qo'yamiz.</p>
<p class="mem"><b>Eslab qol!</b> $a^2 \cdot a^3 = a^5$ (ko'rsatkichlar qo'shiladi, ko'paytirilmaydi). $3a \cdot 4b = 12ab$, $7ab$ emas. $(3a)^2 = 9a^2$. Manfiy ko'paytuvchilar soni juft — musbat, toq — manfiy. $x^3y$ ning koeffitsiyenti $1$.</p>
`
};
