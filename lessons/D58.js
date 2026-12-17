export default {
  n: 58,
  notes: String.raw`
<h4>1. Siniq chiziq va ko'pburchak</h4>
<p class="def"><b>Ta'rif.</b> Ketma-ket ulangan, qo'shnilari bir to'g'ri chiziqda yotmaydigan kesmalar — <b>siniq chiziq</b>. Kesmalar — <b>bo'g'inlar</b>, ularning uchlari — siniq chiziq <b>uchlari</b>. Uzunligi — bo'g'inlar yig'indisi.</p>
<p class="def"><b>Ta'rif.</b> O'z-o'zini kesmaydigan yopiq siniq chiziq — <b>ko'pburchak</b>. n-burchakda n ta uch, n ta tomon, n ta burchak bor.</p>
<h4>2. Uchburchak va uning elementlari</h4>
<p class="def"><b>Ta'rif.</b> Bir to'g'ri chiziqda yotmagan uchta nuqta va ularni tutashtiruvchi uchta kesma — <b>uchburchak</b>. Yozuv: $\triangle ABC$.</p>
<ul><li>Uchlari: A, B, C; tomonlari: AB, BC, AC; burchaklari: $\angle A$, $\angle B$, $\angle C$.</li><li>Asosiy elementlar: 3 tomon + 3 burchak.</li><li>$\angle A$ qarshisida BC; AB va AC tomonlar $\angle A$ ga yopishgan.</li></ul>
<div class="f">$$P = AB + BC + AC$$</div>
<div class="ex"><b>Namuna.</b> Tomonlar 25 mm, 64,6 mm, 5 sm. $P$ = ?<br>5 sm = 50 mm<br>$P = 25 + 64{,}6 + 50 = 139{,}6$ mm<br><b>Javob:</b> 139,6 mm.</div>
<h4>3. Uchburchak turlari</h4>
<table class="tbl"><tr><th>Tomonlariga ko'ra</th><th>Burchaklariga ko'ra</th></tr><tr><td>teng tomonli — 3 tomoni teng, $P = 3a$</td><td>o'tkir burchakli — 3 burchagi o'tkir</td></tr><tr><td>teng yonli — 2 tomoni teng (yon tomonlar), uchinchisi — asos</td><td>to'g'ri burchakli — bitta burchagi $90^\circ$</td></tr><tr><td>turli tomonli — hamma tomoni har xil</td><td>o'tmas burchakli — bitta burchagi o'tmas</td></tr></table>
<div class="f">$$P_{\text{teng yonli}} = 2 \cdot \text{yon} + \text{asos}$$</div>
<p class="rule"><b>Qoida.</b> Uchburchakda faqat bitta to'g'ri yoki bitta o'tmas burchak bo'lishi mumkin. Turini eng katta burchak belgilaydi. To'g'ri burchakli uchburchakda: katetlar va gipotenuza (to'g'ri burchak qarshisida).</p>
<div class="ex"><b>Namuna.</b> Teng yonli, $P = 40$ sm, asos 12 sm. Yon tomon = ?<br>$40 - 12 = 28$; $28 : 2 = 14$<br><b>Javob:</b> 14 sm.</div>
<h4>4. Mediana, bissektrisa, balandlik</h4>
<p class="def"><b>Ta'rif.</b> <b>Mediana</b> — uchni qarshi tomon o'rtasi bilan tutashtiruvchi kesma: BM mediana bo'lsa, $AM = MC$.</p>
<p class="def"><b>Ta'rif.</b> <b>Bissektrisa</b> — burchak bissektrisasining uchburchak ichidagi kesmasi: $\angle ABL = \angle LBC$.</p>
<p class="def"><b>Ta'rif.</b> <b>Balandlik</b> — uchdan qarshi tomon yotgan to'g'ri chiziqqa tushirilgan perpendikulyar: $BH \perp AC$.</p>
<p class="rule"><b>Qoida.</b> Har biridan 3 tadan bor. O'tmas burchakli uchburchakda 2 ta balandlik tashqarida yotadi.</p>
<div class="f">$$P_1 + P_2 = P + 2 \cdot (\text{ichki kesma})$$</div>
<div class="ex"><b>Namuna.</b> $P = 36$, balandlik uni $P_1 = 18$, $P_2 = 24$ ga bo'ladi.<br>$18 + 24 = 36 + 2 \cdot BH$<br><b>Javob:</b> $BH = 3$.</div>
<p class="mem"><b>Eslab qol!</b> Qarshi tomonda burchak harfi yo'q. Perimetrda birliklar bir xil bo'lsin. Teng tomonli — teng yonli ham. Mediana tomonni, bissektrisa burchakni teng ikkiga bo'ladi. Balandlik — $90^\circ$ ostida, tashqarida ham bo'lishi mumkin.</p>
`
};
