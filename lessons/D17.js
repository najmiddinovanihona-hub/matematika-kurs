export default {
  n: 17,
  notes: String.raw`
<h4>1. Foiz va uch asosiy masala</h4>
<p class="def"><b>Ta'rif.</b> $1\% = \frac{1}{100}$ — butunning yuzdan bir qismi; $p\% = \frac{p}{100}$. Har masalada avval: <b>100% nima?</b></p>
<table class="tbl">
<tr><th>Ma'lum</th><th>So'raladi</th><th>Amal</th></tr>
<tr><td>butun $a$, foiz $p$</td><td>qism</td><td>$a \cdot \frac{p}{100}$</td></tr>
<tr><td>qism $b$, foiz $p$</td><td>butun</td><td>$b : \frac{p}{100}$</td></tr>
<tr><td>qism $b$, butun $a$</td><td>necha foiz</td><td>$\frac{b}{a} \cdot 100\%$</td></tr>
</table>
<h4>2. Oshirish, kamaytirish, chegirma</h4>
<div class="f">$$p\% \text{ ga oshirish: } a \cdot \frac{100+p}{100}, \qquad p\% \text{ ga kamaytirish: } a \cdot \frac{100-p}{100}$$</div>
<p class="rule"><b>Qoida.</b> Chegirma foizi dastlabki narxdan olinadi. $p\%$ chegirmada dastlabki narxning $(100-p)\%$ i to'lanadi.</p>
<div class="ex"><b>Namuna.</b> 20% chegirma bilan narx 600 000 so'm. Dastlabki narx?<br>80% → 600 000; 20% → 150 000; 100% → 750 000.<br><b>Javob:</b> 750 000 so'm.</div>
<h4>3. O'zgarish foizi va ketma-ket o'zgarish</h4>
<div class="f">$$\text{o'zgarish foizi} = \frac{\text{yangi} - \text{dastlabki}}{\text{dastlabki}} \cdot 100\%$$</div>
<p class="rule"><b>Qoida.</b> Ketma-ket o'zgarishlarda ko'paytuvchilar ko'paytiriladi: $+20\%$ va $-20\%$ → $1{,}2 \cdot 0{,}8 = 0{,}96$, ya'ni 4% ga kamayish.</p>
<p class="rule"><b>Qoida.</b> "Qolganining $q\%$ i" — foizdan foiz: 20% sarflansa, qolgan 80% ning 30% i $= 80\% \cdot 0{,}3 = 24\%$.</p>
<h4>4. Bank foizi va aralashmalar</h4>
<p class="def"><b>Ta'rif.</b> Murakkab foiz — foiz har yili omonatga qo'shiladi:</p>
<div class="f">$$S_n = S \cdot \left(1 + \frac{p}{100}\right)^n$$</div>
<div class="f">$$\text{modda foizi} = \frac{\text{modda massasi}}{\text{aralashma massasi}} \cdot 100\%$$</div>
<div class="ex"><b>Namuna.</b> 200 g 30% li + 300 g 10% li sirop.<br>Shakar: $60 + 30 = 90$ g; sirop: 500 g.<br>$\frac{90}{500} \cdot 100\% = 18\%$.<br><b>Javob:</b> 18%.</div>
<h4>5. Nisbat va foiz, ulush o'zgarishi</h4>
<p class="rule"><b>Qoida.</b> $a : b$ nisbatda qismlar: $\frac{a}{a+b} \cdot 100\%$ va $\frac{b}{a+b} \cdot 100\%$. Masalan, $2 : 3$ → 40% va 60%.</p>
<div class="ex"><b>Namuna.</b> 20 ta gul, 70% atirgul; atirgul berilgach 60% bo'ldi.<br>Lola 6 ta, endi 40%: 100% → 15 ta.<br>Atirgul $15 - 6 = 9$; berilgan $14 - 9 = 5$.<br><b>Javob:</b> 5 ta.</div>
<p class="mem"><b>Eslab qol!</b> 100% — butun (dastlabki qiymat). Chegirma va o'zgarish foizi dastlabki qiymatdan. Foizlarni qo'shmang — sonlarni qo'shing. Ketma-ket o'zgarishda ko'paytiring. Ulush o'zgarsa, o'zgarmagan qismga tayaning.</p>
`
};
