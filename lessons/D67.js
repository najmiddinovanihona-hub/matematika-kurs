export default {
  n: 67,
  notes: String.raw`
<h4>1. Yasash qoidalari</h4>
<p class="def"><b>Ta'rif.</b> <b>Geometrik yasash</b> — shaklni faqat sirkul va oddiy (shkalasiz) chizg'ich bilan chizish va natijani asoslash. Transportir va o'lchash mumkin emas.</p>
<ul>
<li>Chizg'ich: ikki nuqta orqali (yoki ixtiyoriy) to'g'ri chiziq.</li>
<li>Sirkul: berilgan markaz va radiusli aylana; kesmani ko'chirish.</li>
</ul>
<h4>2. Kesma va burchakni ko'chirish</h4>
<p class="rule"><b>Qoida.</b> $a + b$: $b$ ni oldinga qo'yamiz; $a - b$: $b$ ni orqaga qo'yamiz.</p>
<p class="rule"><b>Qoida.</b> Burchakni ko'chirish: 1) $A$ markazli yoy → $B$, $C$; 2) shu radius, $O$ markazli yoy → $D$; 3) $D$ markazli, radiusi $BC$ yoy → $E$; 4) $OE$ nur. Asoslash: TTT. Berilgan nurga 2 ta yechim.</p>
<h4>3. Bissektrisa, perpendikulyar, kesma o'rtasi</h4>
<p class="rule"><b>Qoida.</b> Bissektrisa: $A$ markazli yoy → $B$, $C$; <b>shu radius</b> bilan $B$ va $C$ dan yoylar → $D$; $AD$ nur. TTT: $\triangle ABD = \triangle ACD$.</p>
<p class="rule"><b>Qoida.</b> Perpendikulyar: $O$ (yoki $M$) markazli yoy → $A$, $B$; $A$ va $B$ dan teng yoylar → $P$ (yoki $N$); $OP \perp a$.</p>
<p class="rule"><b>Qoida.</b> Kesma o'rtasi: $A$ va $B$ dan radiusi $AB$ yoylar → $P$, $D$; $PD$ — o'rta perpendikulyar, $PD \cap AB = O$.</p>
<div class="ex"><b>Namuna.</b> $124^\circ$ ni ikki marta teng ikkiga bo'ling.<br>$124^\circ : 2 = 62^\circ$, $62^\circ : 2 = 31^\circ$.<br><b>Javob:</b> $31^\circ$.</div>
<h4>4. Uchburchakni uch tomoniga ko'ra yasash</h4>
<p class="rule"><b>Qoida.</b> $AB = c$; $A$ dan radiusi $b$, $B$ dan radiusi $a$ yoylar → $C$.</p>
<div class="f">$$c \text{ — eng katta tomon:} \quad \triangle \text{ bor} \iff a + b \gt c$$</div>
<div class="ex"><b>Namuna.</b> 3, 4, 7 va 3, 8, 9 dan uchburchak bormi?<br>$3 + 4 = 7$ — yo'q; $3 + 8 = 11 \gt 9$ — ha.<br><b>Javob:</b> faqat 3, 8, 9.</div>
<h4>5. Yasaladigan burchaklar</h4>
<table class="tbl">
<tr><th>Burchak</th><th>Yo'li</th></tr>
<tr><td>$60^\circ$</td><td>teng tomonli uchburchak</td></tr>
<tr><td>$90^\circ$</td><td>perpendikulyar</td></tr>
<tr><td>$30^\circ$, $45^\circ$, $15^\circ$</td><td>bissektrisa ($: 2$)</td></tr>
<tr><td>$75^\circ$, $105^\circ$</td><td>$45 + 30$, $180 - 75$</td></tr>
<tr><td>$120^\circ$, $135^\circ$</td><td>$180 - 60$, $180 - 45$</td></tr>
</table>
<div class="ex"><b>Namuna.</b> $54^\circ$ ni teng uchga bo'ling.<br>$90^\circ - 54^\circ = 36^\circ$, $36^\circ : 2 = 18^\circ = 54^\circ : 3$.<br><b>Javob:</b> $18^\circ$ dan.</div>
<h4>6. Yechish bosqichlari</h4>
<ol>
<li>Tahlil — taxminiy chizma, reja.</li>
<li>Yasash — sirkul va chizg'ich bilan.</li>
<li>Asoslash — isbot (ko'pincha TTT).</li>
<li>Tadqiq — yechim bormi, nechta.</li>
</ol>
<p class="mem"><b>Eslab qol!</b> Faqat sirkul va shkalasiz chizg'ich. Bissektrisada $B$ va $C$ dan yoylar radiusi bir xil. Uchburchak faqat $a + b \gt c$ da bor. $60^\circ$ ni teng uchga aniq bo'lib bo'lmaydi.</p>
`
};
