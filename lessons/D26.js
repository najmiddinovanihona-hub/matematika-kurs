export default {
  n: 26,
  notes: String.raw`
<h4>1. Asosiy formula va yangi tushunchalar</h4>
<div class="f">$$s = v \cdot t, \qquad v = s : t, \qquad t = s : v$$</div>
<p class="def"><b>Ta'rif.</b> Yaqinlashish tezligi — ikki jism orasidagi masofa 1 soatda qancha kamayishi. Uzoqlashish tezligi — masofa 1 soatda qancha ortishi.</p>
<table class="tbl">
<tr><th>Holat</th><th>Masofa</th><th>Tezlik</th></tr>
<tr><td>Bir-biriga qarab</td><td>kamayadi</td><td>$v_1 + v_2$</td></tr>
<tr><td>Qarama-qarshi tomonga</td><td>ortadi</td><td>$v_1 + v_2$</td></tr>
<tr><td>Bir yo'nalishda, orqadagi tezroq</td><td>kamayadi</td><td>$v_1 - v_2$</td></tr>
<tr><td>Bir yo'nalishda, oldindagi tezroq</td><td>ortadi</td><td>$v_1 - v_2$</td></tr>
</table>
<h4>2. Uchrashuv va uzoqlashish</h4>
<div class="f">$$t_{\text{uchr}} = s : (v_1 + v_2), \qquad d = (v_1 + v_2) \cdot t$$</div>
<div class="ex"><b>Namuna.</b> 56 km, 9 km/soat va 5 km/soat, bir-biriga qarab.<br>$9 + 5 = 14$ km/soat; $56 : 14 = 4$ soat.<br>Farhod: $9 \cdot 4 = 36$ km.<br><b>Javob:</b> 4 soatda uchrashadi.</div>
<h4>3. Quvib yetish</h4>
<p class="rule"><b>Qoida.</b> Bir yo'nalishda tezliklar ayiriladi. Kech chiqqanda: ustunlik = tezlik × kechikish vaqti.</p>
<div class="f">$$t = d : (v_1 - v_2)$$</div>
<div class="ex"><b>Namuna.</b> Erkin 09:30 da 45 km/soat; Abror 11:30 da chiqib, 3 soatda quvib yetdi.<br>Erkin $2 + 3 = 5$ soat yurdi: $45 \cdot 5 = 225$ km.<br>Abror: $225 : 3 = 75$ km/soat.<br><b>Javob:</b> 75 km/soat.</div>
<h4>4. Daryo oqimi</h4>
<p class="def"><b>Ta'rif.</b> $v$ — xos tezlik (turg'un suvda), $u$ — oqim tezligi. Sol oqim tezligida suzadi.</p>
<div class="f">$$v_{\text{oqim bo'yicha}} = v + u, \qquad v_{\text{oqimga qarshi}} = v - u$$</div>
<div class="f">$$v = (v_{\text{bo'yicha}} + v_{\text{qarshi}}) : 2, \qquad u = (v_{\text{bo'yicha}} - v_{\text{qarshi}}) : 2$$</div>
<h4>5. O'rtacha tezlik</h4>
<div class="f">$$v_{\text{o'rt}} = s_{\text{umumiy}} : t_{\text{umumiy}}$$</div>
<div class="ex"><b>Namuna.</b> 48 km: borish 2 soat, qaytish 3 soat.<br>$96 : 5 = 19{,}2$ km/soat (20 emas!).<br><b>Javob:</b> $19{,}2$ km/soat.</div>
<p class="mem"><b>Eslab qol!</b> Har xil tomonga — tezliklar qo'shiladi, bir tomonga — ayiriladi. Uchrashgandan keyin jismlar uzoqlashadi. Minutni soatga o'tkaz: 20 min $= \frac{1}{3}$ soat. O'rtacha tezlik — tezliklarning o'rtachasi emas. Har doim chizma chiz!</p>
`
};
