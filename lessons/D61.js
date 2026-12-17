export default {
  n: 61,
  notes: String.raw`
<h4>1. Teng uchburchaklar</h4>
<p class="def"><b>Ta'rif.</b> $\triangle ABC = \triangle A_1B_1C_1$ — uchburchaklar ustma-ust tushadi: $A \leftrightarrow A_1$, $B \leftrightarrow B_1$, $C \leftrightarrow C_1$. Mos tomonlar va mos burchaklar teng. Mosliklar uchlar tartibidan o'qiladi.</p>
<p class="def"><b>Ta'rif.</b> Tomon uchlaridagi ikki burchak shu tomonga <b>yopishgan burchaklar</b> deyiladi ($AB$ ga $\angle A$ va $\angle B$ yopishgan).</p>
<h4>2. Uchta alomat</h4>
<table class="tbl">
<tr><th>Alomat</th><th>Teng bo'lishi kerak</th></tr>
<tr><td>1 (TBT)</td><td>ikki tomon va ular orasidagi burchak</td></tr>
<tr><td>2 (BTB)</td><td>bir tomon va unga yopishgan ikki burchak</td></tr>
<tr><td>3 (TTT)</td><td>uchta tomon</td></tr>
</table>
<div class="f">$$AB = A_1B_1,\ \angle A = \angle A_1,\ \angle B = \angle B_1 \Rightarrow \triangle ABC = \triangle A_1B_1C_1$$</div>
<div class="f">$$AB = A_1B_1,\ BC = B_1C_1,\ CA = C_1A_1 \Rightarrow \triangle ABC = \triangle A_1B_1C_1$$</div>
<p class="rule"><b>Qoida.</b> Uchta burchak (BBB) hamda ikki tomon va ular orasida yotmagan burchak (TTB) — alomat emas.</p>
<h4>3. Natijalar</h4>
<p class="rule"><b>Qoida.</b> Ikki burchagi teng uchburchak teng yonli: $\angle A = \angle C \Rightarrow AB = CB$.</p>
<p class="rule"><b>Qoida.</b> Uchburchak — qattiq shakl: uchta tomoni uning burchaklarini aniqlaydi.</p>
<div class="ex"><b>Namuna.</b> $AB = AD$, $CB = CD$, $\angle BAC = 28^\circ$. $\angle BAD$ = ?<br>TTT: $\triangle ABC = \triangle ADC$ ($AC$ umumiy), $\angle DAC = 28^\circ$.<br><b>Javob:</b> $\angle BAD = 56^\circ$.</div>
<h4>4. Kesmaning o'rta perpendikulyari</h4>
<p class="def"><b>Ta'rif.</b> Kesma o'rtasidan o'tib, unga perpendikulyar bo'lgan to'g'ri chiziq — <b>o'rta perpendikulyar</b>.</p>
<p class="rule"><b>Qoida.</b> O'rta perpendikulyarning har bir nuqtasi kesma uchlaridan teng uzoqlikda: $AC = BC$ (TBT bilan isbotlanadi).</p>
<div class="ex"><b>Namuna.</b> $BC$ ning o'rta perpendikulyari $AC$ ni $E$ da kesadi, $BE = 6$, $AC = 8{,}4$. $AE$ = ?<br>$CE = BE = 6$; $AE = 8{,}4 - 6$.<br><b>Javob:</b> $AE = 2{,}4$ sm.</div>
<div class="ex"><b>Namuna.</b> $A, E, F, C$ bir chiziqda, $AE = FC$, $BE = DF$, $BC = AD$, $\angle AFD = 70^\circ$. $\angle AEB$ = ?<br>$AF = CE$ ⇒ TTT: $\triangle AFD = \triangle CEB$, $\angle CEB = 70^\circ$.<br><b>Javob:</b> $\angle AEB = 180^\circ - 70^\circ = 110^\circ$.</div>
<p class="mem"><b>Eslab qol!</b> BTB da burchaklar tomonga yopishgan bo'lsin. Har bir tenglikka sabab yozing: shart, umumiy tomon, vertikal burchaklar, bissektrisa. Mos elementlarni uchlar tartibidan o'qing. Daryo kengligi: $AO = OC$, to'g'ri burchaklar, vertikal burchaklar ⇒ $AB = CD$.</p>
`
};
