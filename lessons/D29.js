export default {
  n: 29,
  notes: String.raw`
<h4>1. Geometriya va uning bo'limlari</h4>
<p class="def"><b>Ta'rif.</b> <b>Geometriya</b> ("yer o'lchash") — geometrik shakllar va ularning xossalari haqidagi fan.</p>
<ul>
<li><b>Planimetriya</b> — tekislikdagi (yassi) shakllarni o'rganadi.</li>
<li><b>Stereometriya</b> — fazoviy shakllarni o'rganadi.</li>
<li>Parallelepiped (kub): 8 ta uch, 12 ta qirra, 6 ta yog'.</li>
</ul>
<h4>2. Boshlang'ich tushunchalar va belgilash</h4>
<p class="def"><b>Ta'rif.</b> Nuqta, to'g'ri chiziq, tekislik — ta'rifsiz qabul qilinadigan boshlang'ich tushunchalar. To'g'ri chiziq ikki tomonga cheksiz davom etadi.</p>
<table class="tbl">
<tr><th>Yozuv</th><th>O'qilishi</th></tr>
<tr><td>$A$, $B$, $C$</td><td>nuqtalar (katta harf)</td></tr>
<tr><td>$a$, $b$ yoki $AB$</td><td>to'g'ri chiziqlar (kichik harf yoki ikki nuqta)</td></tr>
<tr><td>$A \in a$</td><td>A tegishli a (A nuqta a da yotadi)</td></tr>
<tr><td>$B \notin a$</td><td>B tegishli emas a</td></tr>
</table>
<h4>3. Asosiy xossalar</h4>
<p class="rule"><b>Qoida.</b> Bitta nuqtadan cheksiz ko'p, <b>ikki nuqtadan faqat bitta</b> to'g'ri chiziq o'tadi. $AB = BA$.</p>
<p class="rule"><b>Qoida.</b> Ikki turli to'g'ri chiziq <b>ko'pi bilan bitta</b> nuqtada kesishadi (umumiy nuqtalar: 0 yoki 1).</p>
<p class="rule"><b>Qoida.</b> To'g'ri chiziq tekislikni 2 ta <b>yarimtekislikka</b> ajratadi. Ikki to'g'ri chiziq: kesishsa — 4, parallel bo'lsa — 3 bo'lak.</p>
<div class="ex"><b>Namuna.</b> $a$ va $b$ $A$ da kesishadi, $B \in a$. $B \in b$ bo'la oladimi?<br>Faraz: $B \in b$ $\Rightarrow$ $A$, $B$ dan 2 ta to'g'ri chiziq — zid.<br><b>Javob:</b> yo'q, $B \notin b$.</div>
<h4>4. Kesma va nur</h4>
<ul>
<li><b>Kesma</b> $AB$ — ikki uchi bor; $AB = BA$.</li>
<li><b>Nur</b> $OA$ — bitta uchi bor ($O$, birinchi yoziladi); $OA \ne AO$.</li>
</ul>
<h4>5. Sanash formulalari</h4>
<div class="f">$$\text{chiziqlar} = \frac{n(n-1)}{2}, \qquad \text{bo'laklar (ko'pi bilan)} = 1 + \frac{n(n+1)}{2}$$</div>
<ul>
<li>Hech uchtasi bir to'g'ri chiziqda yotmaydigan $n$ ta nuqtadan $\frac{n(n-1)}{2}$ ta to'g'ri chiziq.</li>
<li>$n$ ta to'g'ri chiziq ko'pi bilan $\frac{n(n-1)}{2}$ ta nuqtada kesishadi.</li>
</ul>
<div class="ex"><b>Namuna.</b> 4 ta nuqta (uchtasi bir chiziqda emas).<br>$4 \cdot 3 = 12$, har chiziq 2 marta: $12 : 2 = 6$<br><b>Javob:</b> 6 ta to'g'ri chiziq.</div>
<div class="ex"><b>Namuna.</b> 3 ta to'g'ri chiziq (uchburchak hosil qiladi).<br>$1 + \frac{3 \cdot 4}{2} = 1 + 6 = 7$<br><b>Javob:</b> 7 ta bo'lak.</div>
<p class="mem"><b>Eslab qol!</b> Nuqta — katta harf, to'g'ri chiziq — kichik harf. Ikki nuqta — bitta to'g'ri chiziq. Ikki to'g'ri chiziq — 0 yoki 1 umumiy nuqta. Kesishish nuqtasi ikkala chiziqqa tegishli. Sanashda 2 ga bo'lishni unutma.</p>
`
};
