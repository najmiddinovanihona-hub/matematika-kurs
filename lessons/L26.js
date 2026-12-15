// 26-dars: Ikki jism harakati
export default {
  n: 26,
  title: "Ikki jism harakati",
  book: "M6-2, 20",
  goals: [
    "Bu darsdan keyin siz ikki jism bir-biriga qarab, qarama-qarshi tomonga va bir yo'nalishda harakatlanganda yaqinlashish yoki uzoqlashish tezligini to'g'ri topa olasiz.",
    "Bu darsdan keyin siz uchrashish vaqtini, uchrashuv joyini va ma'lum vaqtdan keyin jismlar orasidagi masofani hisoblay olasiz.",
    "Bu darsdan keyin siz kechikib yo'lga chiqqan jism boshqasini qachon quvib yetishini aniqlay olasiz.",
    "Bu darsdan keyin siz daryo oqimi bo'yicha va oqimga qarshi suzishga doir masalalarni yecha olasiz.",
    "Bu darsdan keyin siz o'rtacha tezlikni tezliklarning o'rta arifmetigi bilan adashtirmasdan, umumiy masofani umumiy vaqtga bo'lib topa olasiz."
  ],
  theory: String.raw`
<h3>Ikki jism — bitta masala: endi masofa ikki tomondan o'zgaradi</h3>
<p>Oldingi darslarda biz bitta jismning harakatini o'rgandik: avtomobil, velosipedchi yoki piyoda qanday tezlik bilan qancha vaqt yursa, qancha masofa bosib o'tishini hisobladik. Hammasi bitta asosiy formulaga tayanadi: <b>masofa = tezlik × vaqt</b>.</p>
<p>$$s = v \cdot t, \qquad v = s : t, \qquad t = s : v$$</p>
<p>Bu yerda $s$ — masofa, $v$ — tezlik, $t$ — vaqt. Darslikda tezlik birligi <b>km/h</b> deb yoziladi, biz uni o'qishga qulay bo'lishi uchun <b>km/soat</b> deb yozamiz — bu bir xil narsa: "bir soatda necha kilometr".</p>
<p>Hayotda esa ko'pincha bir vaqtning o'zida <b>ikkita</b> jism harakatlanadi: ikki do'st bir-biriga qarab yuradi, ikki poyezd qarama-qarshi stansiyalardan chiqadi, avtobusni orqadan kelayotgan mashina quvib yetadi, qayiq daryo oqimida suzadi. Bunday masalalarda savol odatda shunday bo'ladi: <i>ular qachon uchrashadi? uchrashganda kim qancha yo'l yurgan bo'ladi? ma'lum vaqtdan keyin ular orasidagi masofa qancha? kim kimni qachon quvib yetadi?</i></p>
<p>Bu savollarning barchasiga bitta g'oya yordam beradi: ikki jismni alohida emas, <b>ular orasidagi masofa</b> qanday o'zgarishini kuzatamiz.</p>
<div class="box def"><b>Ta'rif.</b> Ikki jism orasidagi masofa har soatda (har minutda, har sekundda) qancha <b>kamayishini</b> ko'rsatuvchi son <b>yaqinlashish tezligi</b> deyiladi. Masofa har soatda qancha <b>ortishini</b> ko'rsatuvchi son <b>uzoqlashish tezligi</b> deyiladi.</div>
<p>Ikki jism to'g'ri yo'l bo'ylab harakatlansa, to'rtta holat bo'lishi mumkin. Ularning hammasini bitta jadvalda ko'ramiz, keyin har birini alohida o'rganamiz.</p>
<table class="tbl">
<tr><th>Holat</th><th>Masofa nima bo'ladi?</th><th>Yaqinlashish / uzoqlashish tezligi</th></tr>
<tr><td>Bir-biriga qarab (uchrashuvga)</td><td>kamayadi</td><td>$v_1 + v_2$</td></tr>
<tr><td>Bir joydan qarama-qarshi tomonga</td><td>ortadi</td><td>$v_1 + v_2$</td></tr>
<tr><td>Bir yo'nalishda, orqadagi tezroq (quvib yetish)</td><td>kamayadi</td><td>$v_1 - v_2$</td></tr>
<tr><td>Bir yo'nalishda, oldindagi tezroq</td><td>ortadi</td><td>$v_1 - v_2$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Jismlar <b>har xil tomonga</b> qarab harakatlansa — tezliklar <b>qo'shiladi</b>. <b>Bir tomonga</b> harakatlansa — katta tezlikdan kichigi <b>ayriladi</b> ($v_1 > v_2$ deb olamiz).</div>

<h3>Bir-biriga qarab harakat: tezliklar qo'shiladi</h3>
<p>Ikki jism bir vaqtda ikki nuqtadan bir-biriga qarab yo'lga chiqsa, har bir soatda birinchisi $v_1$ km, ikkinchisi $v_2$ km yaqinlashadi. Demak, ular orasidagi masofa har soatda $v_1 + v_2$ km ga kamayadi. Masofa nolga teng bo'lgan payt — <b>uchrashuv</b> payti.</p>
<div class="box rule"><b>Qoida.</b> Bir-biriga qarab harakatda yaqinlashish tezligi $v_1 + v_2$ ga teng. Orasidagi masofa $s$ bo'lsa, uchrashish vaqti:
$$t_{\text{uchr}} = s : (v_1 + v_2).$$
Uchrashguncha birinchi jism $v_1 \cdot t_{\text{uchr}}$, ikkinchisi $v_2 \cdot t_{\text{uchr}}$ yo'l bosadi; ularning yig'indisi butun masofaga teng.</div>
<div class="box ex"><b>1-misol.</b> A va B shaharlar orasidagi masofa 56 km. Farhod A shahardan B shaharga qarab 9 km/soat tezlik bilan yugurmoqda. Shu vaqtning o'zida Ravshan B shahardan A shaharga qarab 5 km/soat tezlik bilan yo'lga chiqdi. a) Qancha vaqtdan keyin ular uchrashadi? b) Uchrashguncha Farhod qancha masofa bosib o'tadi?
<ol class="steps">
<li>Bir soatda ikkalasi birgalikda bosadigan yo'l (yaqinlashish tezligi): $9 + 5 = 14$ km/soat.</li>
<li>Uchrashish vaqti: $56 : 14 = 4$ soat.</li>
<li>Farhod bosib o'tgan masofa: $9 \cdot 4 = 36$ km.</li>
<li>Tekshiramiz: Ravshan $5 \cdot 4 = 20$ km yurgan, $36 + 20 = 56$ km — butun masofa.</li>
</ol>
<p><b>Javob:</b> a) 4 soatdan keyin; b) 36 km.</p></div>
<figure class="fig"><svg viewBox="0 0 600 210" role="img" aria-label="Farhod va Ravshan bir-biriga qarab harakatlanadi, har soatda orasidagi masofa 14 km ga kamayadi">
<line x1="50" y1="110" x2="550" y2="110" stroke="currentColor" stroke-width="3"/>
<circle cx="50" cy="110" r="7" fill="currentColor"/><circle cx="550" cy="110" r="7" fill="currentColor"/>
<text x="50" y="140" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">A</text>
<text x="550" y="140" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">B</text>
<circle cx="130.4" cy="110" r="5" fill="var(--blue2)"/><circle cx="210.7" cy="110" r="5" fill="var(--blue2)"/><circle cx="291.1" cy="110" r="5" fill="var(--blue2)"/>
<circle cx="505.4" cy="110" r="5" fill="var(--red)"/><circle cx="460.7" cy="110" r="5" fill="var(--red)"/><circle cx="416.1" cy="110" r="5" fill="var(--red)"/>
<circle cx="371.4" cy="110" r="9" fill="var(--blue2)" stroke="var(--red)" stroke-width="3"/>
<text x="371.4" y="92" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">uchrashuv</text>
<path d="M60 70 L110 70" stroke="var(--blue2)" stroke-width="3"/><polygon points="118,70 106,64 106,76" fill="var(--blue2)"/>
<text x="60" y="58" fill="currentColor" font-size="15">Farhod, 9 km/soat</text>
<path d="M540 70 L490 70" stroke="var(--red)" stroke-width="3"/><polygon points="482,70 494,64 494,76" fill="var(--red)"/>
<text x="540" y="58" text-anchor="end" fill="currentColor" font-size="15">Ravshan, 5 km/soat</text>
<text x="300" y="24" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">56 km</text>
<path d="M50 170 L50 180 L371.4 180 L371.4 170" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<text x="210" y="200" text-anchor="middle" fill="currentColor" font-size="15">36 km (4 soat)</text>
<path d="M371.4 170 L371.4 180 L550 180 L550 170" fill="none" stroke="var(--red)" stroke-width="2"/>
<text x="460" y="200" text-anchor="middle" fill="currentColor" font-size="15">20 km (4 soat)</text>
</svg><figcaption>Har bir soatda Farhod 9 km, Ravshan 5 km yuradi: oradagi masofa $56 \to 42 \to 28 \to 14 \to 0$ km.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> A shahar B shahardan 420 km uzoqlikda. Rashid soat 08:15 da A shahardan B shaharga qarab 80 km/soat tezlik bilan yo'lga chiqdi. Xuddi shu paytda Salim B shahardan A shaharga qarab o'zgarmas tezlik bilan yo'lga chiqdi. Ular 3 soatdan keyin uchrashishdi. a) Salim bosib o'tgan masofani toping. b) Salimning tezligini toping.
<ol class="steps">
<li>Rashid bosib o'tgan yo'l: $80 \cdot 3 = 240$ km.</li>
<li>Salim bosib o'tgan yo'l: $420 - 240 = 180$ km.</li>
<li>Salimning tezligi: $180 : 3 = 60$ km/soat.</li>
<li>Boshqa yo'l: yaqinlashish tezligi $420 : 3 = 140$ km/soat, Salimniki $140 - 80 = 60$ km/soat — natija bir xil.</li>
</ol>
<p><b>Javob:</b> a) 180 km; b) 60 km/soat. Ular soat 11:15 da uchrashishdi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Uchrashish vaqtini topishda masofani faqat bitta jismning tezligiga bo'lish: $56 : 9$. Bu — Farhod butun yo'lni <b>yolg'iz</b> bosib o'tishi uchun ketadigan vaqt. Uchrashuvgacha ikkalasi ham yuradi, shuning uchun masofani <b>tezliklar yig'indisiga</b> bo'lamiz.</div>

<h3>Bir joydan qarama-qarshi tomonga: masofa tezliklar yig'indisi bilan o'sadi</h3>
<p>Endi ikki jism bir nuqtadan bir vaqtda qarama-qarshi tomonlarga qarab yo'lga chiqdi, deylik. Har bir soatda birinchisi boshlang'ich nuqtadan $v_1$ km, ikkinchisi $v_2$ km uzoqlashadi, demak ular bir-biridan $v_1 + v_2$ km ga uzoqlashadi.</p>
<div class="box rule"><b>Qoida.</b> Bir nuqtadan qarama-qarshi tomonga harakatda uzoqlashish tezligi $v_1 + v_2$. $t$ soatdan keyin ular orasidagi masofa:
$$d = (v_1 + v_2) \cdot t.$$
Agar boshida ular orasida $d_0$ km masofa bo'lib, bir-biridan uzoqlashsa: $d = d_0 + (v_1 + v_2) \cdot t$.</div>
<div class="box ex"><b>3-misol.</b> Malika va Lola opa P shahardan o'z mashinalarida qarama-qarshi tomonga qarab yo'lga chiqdi. 2 soatdan so'ng ular orasidagi masofa 300 km bo'ldi. Lola opaning tezligi 70 km/soat. Malika opaning tezligini toping.
<ol class="steps">
<li>Lola opa bosib o'tgan masofa: $70 \cdot 2 = 140$ km.</li>
<li>Malika opa bosib o'tgan masofa: $300 - 140 = 160$ km.</li>
<li>Malika opaning tezligi: $160 : 2 = 80$ km/soat.</li>
</ol>
<p><b>Javob:</b> 80 km/soat.</p></div>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Malika va Lola P shahardan qarama-qarshi tomonga harakatlanadi, 2 soatda orasidagi masofa 300 km">
<line x1="10" y1="100" x2="590" y2="100" stroke="currentColor" stroke-width="3"/>
<circle cx="250" cy="100" r="8" fill="currentColor"/>
<text x="250" y="130" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">P</text>
<circle cx="16.7" cy="100" r="8" fill="var(--red)"/>
<circle cx="516.7" cy="100" r="8" fill="var(--blue2)"/>
<path d="M240 70 L190 70" stroke="var(--red)" stroke-width="3"/><polygon points="182,70 194,64 194,76" fill="var(--red)"/>
<text x="200" y="55" text-anchor="end" fill="currentColor" font-size="15">Lola opa, 70 km/soat</text>
<path d="M260 70 L310 70" stroke="var(--blue2)" stroke-width="3"/><polygon points="318,70 306,64 306,76" fill="var(--blue2)"/>
<text x="300" y="55" fill="currentColor" font-size="15">Malika opa, ? km/soat</text>
<path d="M16.7 145 L16.7 155 L250 155 L250 145" fill="none" stroke="var(--red)" stroke-width="2"/>
<text x="133" y="175" text-anchor="middle" fill="currentColor" font-size="15">140 km</text>
<path d="M250 145 L250 155 L516.7 155 L516.7 145" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<text x="383" y="175" text-anchor="middle" fill="currentColor" font-size="15">160 km</text>
<text x="266" y="24" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2 soatdan keyin: 300 km</text>
</svg><figcaption>Uzoqlashish tezligi: $300 : 2 = 150$ km/soat $= 70 + 80$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Ikki sayyoh bir joydan qarama-qarshi tomonga yo'lga chiqdi: biri 4 km/soat, ikkinchisi 6 km/soat tezlik bilan. 3 soatdan keyin ular orasidagi masofa qancha bo'ladi?
<ol class="steps">
<li>Uzoqlashish tezligi: $4 + 6 = 10$ km/soat.</li>
<li>3 soatdan keyin masofa: $10 \cdot 3 = 30$ km.</li>
</ol>
<p><b>Javob:</b> 30 km.</p></div>

<h3>Bir yo'nalishda harakat: quvib yetishda tezliklar ayiriladi</h3>
<p>Ikki jism bir tomonga harakatlanayotgan bo'lsin: oldinda sekinroq piyoda, orqada tezroq velosipedchi. Har bir soatda velosipedchi $v_1$ km, piyoda $v_2$ km oldinga siljiydi. Ular orasidagi masofa har soatda faqat <b>farq</b> qadar — $v_1 - v_2$ km ga kamayadi. Shu farq <b>quvib yetish tezligi</b> (yaqinlashish tezligi) bo'ladi.</p>
<div class="box rule"><b>Qoida.</b> Bir yo'nalishda harakatda, orqadagi jism tezroq bo'lsa ($v_1 > v_2$), yaqinlashish tezligi $v_1 - v_2$. Boshida ular orasida $d$ km bo'lsa, quvib yetish vaqti:
$$t = d : (v_1 - v_2).$$
Agar oldindagi jism tezroq bo'lsa, ular $v_1 - v_2$ tezlik bilan <b>uzoqlashadi</b>: $d_t = d + (v_1 - v_2) \cdot t$.</div>
<div class="box ex"><b>5-misol.</b> Velosipedchi 18 km/soat tezlik bilan ketmoqda. Undan 24 km oldinda xuddi shu yo'nalishda piyoda 6 km/soat tezlik bilan bormoqda. Velosipedchi piyodani necha soatdan keyin quvib yetadi?
<ol class="steps">
<li>Yaqinlashish tezligi: $18 - 6 = 12$ km/soat.</li>
<li>Quvib yetish vaqti: $24 : 12 = 2$ soat.</li>
<li>Tekshiramiz: 2 soatda velosipedchi $36$ km, piyoda $12$ km yurdi; $36 - 12 = 24$ km — boshlang'ich farq yopildi.</li>
</ol>
<p><b>Javob:</b> 2 soatdan keyin.</p></div>
<p>Ko'pincha jismlar <b>bir joydan, lekin har xil vaqtda</b> yo'lga chiqadi. Unda avval birinchi jism "boshlang'ich ustunlik" sifatida qancha yo'l yurib qo'yganini topamiz: <b>ustunlik = tezlik × kechikish vaqti</b>.</p>
<div class="box ex"><b>6-misol.</b> Ertalab soat 09:30 da Erkin X shahardan Y shaharga qarab 45 km/soat tezlik bilan yo'lga chiqdi. Abror esa 11:30 da X shahardan Y shaharga qarab yo'lga chiqdi va 3 soatdan keyin Erkinni quvib yetdi. a) Uchrashguncha Erkin qancha masofa bosib o'tgan? b) Abrorning tezligini toping.
<ol class="steps">
<li>09:30 dan 11:30 gacha 2 soat o'tdi. Uchrashuv $11{:}30 + 3$ soat $= 14{:}30$ da bo'ldi.</li>
<li>Erkin yo'lda bo'lgan vaqt: $2 + 3 = 5$ soat; u bosgan yo'l: $45 \cdot 5 = 225$ km.</li>
<li>Abror ham X shahardan chiqib, xuddi shu nuqtada Erkinni quvib yetdi, ya'ni u ham 225 km yurdi, lekin 3 soatda.</li>
<li>Abrorning tezligi: $225 : 3 = 75$ km/soat.</li>
</ol>
<p><b>Javob:</b> a) 225 km; b) 75 km/soat.</p></div>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Erkin 2 soat oldin yo'lga chiqdi, Abror uni 225 km da quvib yetdi">
<line x1="40" y1="80" x2="580" y2="80" stroke="currentColor" stroke-width="3"/>
<line x1="40" y1="160" x2="580" y2="160" stroke="currentColor" stroke-width="3"/>
<text x="40" y="30" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">X</text>
<line x1="40" y1="40" x2="40" y2="185" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
<line x1="490" y1="40" x2="490" y2="185" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 4"/>
<text x="25" y="70" text-anchor="end" fill="currentColor" font-size="14">Erkin</text>
<text x="25" y="150" text-anchor="end" fill="currentColor" font-size="14">Abror</text>
<circle cx="40" cy="80" r="6" fill="var(--blue2)"/><text x="48" y="70" fill="currentColor" font-size="14">09:30</text>
<circle cx="220" cy="80" r="6" fill="var(--blue2)"/><text x="220" y="70" text-anchor="middle" fill="currentColor" font-size="14">11:30 · 90 km</text>
<circle cx="490" cy="80" r="8" fill="var(--blue2)"/><text x="490" y="70" text-anchor="middle" fill="currentColor" font-size="14">14:30</text>
<circle cx="40" cy="160" r="6" fill="var(--red)"/><text x="48" y="150" fill="currentColor" font-size="14">11:30</text>
<circle cx="490" cy="160" r="8" fill="var(--red)"/><text x="490" y="150" text-anchor="middle" fill="currentColor" font-size="14">14:30</text>
<text x="265" y="102" text-anchor="middle" fill="currentColor" font-size="14">45 km/soat, 5 soat</text>
<text x="265" y="182" text-anchor="middle" fill="currentColor" font-size="14">? km/soat, 3 soat</text>
<path d="M40 200 L40 208 L490 208 L490 200" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="265" y="218" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">225 km</text>
</svg><figcaption>Abror chiqqan paytda Erkin $45 \cdot 2 = 90$ km oldinda edi. Yaqinlashish tezligi $90 : 3 = 30$ km/soat $= 75 - 45$.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Ikki avtomobil bir shahardan bir vaqtda bir yo'nalishda yo'lga chiqdi: biri 80 km/soat, ikkinchisi 65 km/soat tezlik bilan. 3 soatdan keyin ular orasidagi masofa qancha bo'ladi?
<ol class="steps">
<li>Oldindagisi tezroq, ular uzoqlashadi: uzoqlashish tezligi $80 - 65 = 15$ km/soat.</li>
<li>3 soatdan keyin: $15 \cdot 3 = 45$ km.</li>
</ol>
<p><b>Javob:</b> 45 km.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bir yo'nalishda harakatlanayotgan jismlar tezliklarini qo'shib yuborish. Masalan, 18 va 6 km/soat uchun "yaqinlashish tezligi 24" deyish. Agar ular bir tomonga ketayotgan bo'lsa, oradagi masofa faqat $18 - 6 = 12$ km/soat tezlik bilan qisqaradi. Chizma chizsangiz, bu xato darhol ko'rinadi.</div>

<h3>Kech chiqib, oldin yetib kelish: vaqtlarni taqqoslaymiz</h3>
<p>Ba'zi masalalarda ikkinchi jism keyinroq yo'lga chiqadi, lekin manzilga oldinroq yetib keladi. Bunday masalada avval <b>birinchi jismning butun yo'lga sarflagan vaqtini</b> topamiz, keyin undan kechikish va "oldin kelish" vaqtlarini ayiramiz — ikkinchi jismning yo'ldagi vaqti chiqadi.</p>
<div class="box ex"><b>8-misol.</b> Mansur velosipedda 24 km/soat tezlik bilan X shahardan 120 km uzoqlikdagi Y shaharga qarab yo'lga chiqdi. Undan $\frac{1}{2}$ soat keyin xuddi shu yo'l bo'ylab Hamid yo'lga chiqdi va Y shaharga Mansurdan $\frac{1}{2}$ soat oldin yetib keldi. Hamidning tezligini toping.
<ol class="steps">
<li>Mansur sarflagan vaqt: $120 : 24 = 5$ soat.</li>
<li>Hamid sarflagan vaqt: $5 - \frac{1}{2} - \frac{1}{2} = 4$ soat.</li>
<li>Hamidning tezligi: $120 : 4 = 30$ km/soat.</li>
</ol>
<p><b>Javob:</b> 30 km/soat.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Vaqt minutlarda berilsa, tezlik esa km/soatda bo'lsa, minutlarni soatga o'tkazing: $20$ minut $= \frac{20}{60} = \frac{1}{3}$ soat, $30$ minut $= \frac{1}{2}$ soat, $45$ minut $= \frac{3}{4}$ soat, $90$ minut $= 1\frac{1}{2}$ soat.</div>

<h3>Masofa–vaqt grafigi: uchrashuv — ikki chiziq kesishgan nuqta</h3>
<p>Harakatni grafikda ko'rsatish juda qulay. Gorizontal o'qqa vaqtni (soat), vertikal o'qqa A nuqtadan masofani (km) qo'yamiz. O'zgarmas tezlik bilan harakat grafigi — to'g'ri chiziq. Chiziq qancha tik bo'lsa, tezlik shuncha katta.</p>
<p>1-misoldagi Farhod A dan chiqadi: uning chizig'i $(0; 0)$ nuqtadan boshlanib, har soatda 9 km ko'tariladi. Ravshan B dan chiqadi: uning A dan masofasi boshida 56 km, har soatda 5 km kamayadi. Ikki chiziq kesishgan nuqta — <b>uchrashuv</b>: uning gorizontal koordinatasi uchrashish vaqtini (4 soat), vertikal koordinatasi uchrashuv joyini (A dan 36 km) beradi.</p>
<figure class="fig"><svg viewBox="0 0 560 310" role="img" aria-label="Farhod va Ravshanning masofa-vaqt grafigi, chiziqlar 4 soatda 36 km da kesishadi">
<line x1="60" y1="250" x2="520" y2="250" stroke="currentColor" stroke-width="2"/><polygon points="528,250 516,244 516,256" fill="currentColor"/>
<line x1="60" y1="250" x2="60" y2="30" stroke="currentColor" stroke-width="2"/><polygon points="60,22 54,34 66,34" fill="currentColor"/>
<text x="530" y="275" text-anchor="end" fill="currentColor" font-size="15">t, soat</text>
<text x="70" y="28" fill="currentColor" font-size="15">s, km (A dan)</text>
<line x1="160" y1="250" x2="160" y2="256" stroke="currentColor" stroke-width="2"/><text x="160" y="274" text-anchor="middle" fill="currentColor" font-size="14">1</text>
<line x1="260" y1="250" x2="260" y2="256" stroke="currentColor" stroke-width="2"/><text x="260" y="274" text-anchor="middle" fill="currentColor" font-size="14">2</text>
<line x1="360" y1="250" x2="360" y2="256" stroke="currentColor" stroke-width="2"/><text x="360" y="274" text-anchor="middle" fill="currentColor" font-size="14">3</text>
<line x1="460" y1="250" x2="460" y2="256" stroke="currentColor" stroke-width="2"/><text x="460" y="274" text-anchor="middle" fill="currentColor" font-size="14">4</text>
<text x="52" y="255" text-anchor="end" fill="currentColor" font-size="14">0</text>
<line x1="54" y1="124" x2="460" y2="124" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="52" y="129" text-anchor="end" fill="currentColor" font-size="14">36</text>
<line x1="54" y1="54" x2="60" y2="54" stroke="currentColor" stroke-width="2"/><text x="52" y="59" text-anchor="end" fill="currentColor" font-size="14">56</text>
<line x1="460" y1="124" x2="460" y2="250" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
<line x1="60" y1="250" x2="460" y2="124" stroke="var(--blue2)" stroke-width="4"/>
<line x1="60" y1="54" x2="460" y2="124" stroke="var(--red)" stroke-width="4"/>
<circle cx="460" cy="124" r="8" fill="currentColor"/>
<text x="250" y="210" fill="currentColor" font-size="15">Farhod: 9 km/soat</text>
<text x="160" y="60" fill="currentColor" font-size="15">Ravshan: 5 km/soat</text>
<text x="470" y="115" fill="currentColor" font-size="15" font-weight="700">uchrashuv</text>
</svg><figcaption>Kesishish nuqtasi $(4; 36)$: 4 soatdan keyin, A shahardan 36 km uzoqlikda.</figcaption></figure>
<p>Quvib yetish masalasida ham xuddi shunday: ikkala chiziq A nuqtadan (0 km dan) boshlanadi, lekin keyinroq chiqqan jismning chizig'i o'ngroqdan boshlanadi va tikroq bo'ladi. U birinchi chiziqni kesib o'tgan joyda quvib yetish sodir bo'ladi.</p>

<h3>Daryo oqimi: qayiq tezligiga oqim qo'shiladi yoki ayriladi</h3>
<p>Daryoda suv o'zi oqadi va o'zi bilan birga undagi hamma narsani olib ketadi. Shuning uchun qayiqning qirg'oqqa nisbatan tezligi ikki tezlikdan tashkil topadi: qayiqning o'z tezligi va oqim tezligi.</p>
<div class="box def"><b>Ta'rif.</b> Qayiqning <b>xos tezligi</b> $v$ — uning turg'un (oqmaydigan) suvdagi tezligi. <b>Oqim tezligi</b> $u$ — daryo suvining qirg'oqqa nisbatan tezligi. Sol, xoda, oqib ketayotgan barg kabi o'zi suzmaydigan narsalar <b>oqim tezligi</b> bilan harakatlanadi.</div>
<div class="box rule"><b>Qoida.</b>
$$v_{\text{oqim bo'yicha}} = v + u, \qquad v_{\text{oqimga qarshi}} = v - u.$$
Aksincha, oqim bo'yicha va oqimga qarshi tezliklar ma'lum bo'lsa:
$$v = (v_{\text{oqim bo'yicha}} + v_{\text{oqimga qarshi}}) : 2, \qquad u = (v_{\text{oqim bo'yicha}} - v_{\text{oqimga qarshi}}) : 2.$$</div>
<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="Qayiq oqim bo'yicha v plyus u, oqimga qarshi v minus u tezlik bilan suzadi">
<rect x="10" y="20" width="580" height="190" rx="18" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>
<path d="M30 115 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<path d="M240 128 L340 128" stroke="var(--blue2)" stroke-width="3"/><polygon points="350,128 338,122 338,134" fill="var(--blue2)"/>
<text x="295" y="150" text-anchor="middle" fill="currentColor" font-size="15">oqim, u</text>
<path d="M60 75 L170 75 L155 95 L75 95 Z" fill="currentColor"/>
<path d="M180 60 L260 60" stroke="var(--blue2)" stroke-width="3"/><polygon points="270,60 258,54 258,66" fill="var(--blue2)"/>
<text x="60" y="50" fill="currentColor" font-size="15" font-weight="700">oqim bo'yicha: v + u</text>
<path d="M430 175 L540 175 L525 195 L445 195 Z" fill="var(--red)"/>
<path d="M415 165 L335 165" stroke="var(--red)" stroke-width="3"/><polygon points="325,165 337,159 337,171" fill="var(--red)"/>
<text x="300" y="200" text-anchor="end" fill="currentColor" font-size="15" font-weight="700">oqimga qarshi: v − u</text>
</svg><figcaption>Oqim qayiqqa oqim bo'yicha yordam beradi, oqimga qarshi suzganda esa xalaqit beradi.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> A va B pristanlar orasidagi masofa 48 km. Qayiq A dan B ga oqim bo'yicha 2 soatda, B dan A ga oqimga qarshi 3 soatda suzib bordi. Qayiqning xos tezligini va oqim tezligini toping.
<ol class="steps">
<li>Oqim bo'yicha tezlik: $48 : 2 = 24$ km/soat; oqimga qarshi tezlik: $48 : 3 = 16$ km/soat.</li>
<li>Xos tezlik: $(24 + 16) : 2 = 20$ km/soat.</li>
<li>Oqim tezligi: $(24 - 16) : 2 = 4$ km/soat.</li>
<li>Tekshiramiz: $20 + 4 = 24$, $20 - 4 = 16$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> xos tezlik 20 km/soat, oqim tezligi 4 km/soat.</p></div>
<div class="box ex"><b>10-misol.</b> Daryo oqimining tezligi 3 km/soat. Sol 6 soatda qancha masofa suzib o'tadi? Xos tezligi 12 km/soat bo'lgan qayiq shu 6 soatda oqimga qarshi qancha suzadi?
<ol class="steps">
<li>Solning o'z tezligi yo'q, u oqim tezligida suzadi: $3 \cdot 6 = 18$ km.</li>
<li>Qayiqning oqimga qarshi tezligi: $12 - 3 = 9$ km/soat; 6 soatda: $9 \cdot 6 = 54$ km.</li>
</ol>
<p><b>Javob:</b> sol 18 km, qayiq 54 km.</p></div>

<h3>O'rtacha tezlik tuzog'i: tezliklarning o'rtachasini olmang!</h3>
<p>9-misoldagi qayiq A dan B ga 24 km/soat, qaytishda 16 km/soat tezlik bilan suzdi. Butun yo'ldagi o'rtacha tezlik qancha? Ko'pchilik darhol $(24 + 16) : 2 = 20$ deydi. Bu — <b>xato</b>! Qayiq sekin suzgan qismga ko'proq vaqt sarflagan, shuning uchun sekin tezlik "og'irroq" hisoblanadi.</p>
<div class="box rule"><b>Qoida.</b> O'rtacha tezlik har doim butun masofani butun vaqtga bo'lib topiladi:
$$v_{\text{o'rt}} = \frac{s_{\text{umumiy}}}{t_{\text{umumiy}}}.$$</div>
<div class="box ex"><b>11-misol.</b> 9-misoldagi qayiqning borib-qaytishdagi o'rtacha tezligini toping.
<ol class="steps">
<li>Umumiy masofa: $48 + 48 = 96$ km.</li>
<li>Umumiy vaqt: $2 + 3 = 5$ soat.</li>
<li>O'rtacha tezlik: $96 : 5 = 19{,}2$ km/soat.</li>
</ol>
<p><b>Javob:</b> $19{,}2$ km/soat (20 emas!).</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Borishda 60, qaytishda 40 km/soat — demak o'rtacha 50" deyish. Masofa 120 km bo'lsa, borish 2 soat, qaytish 3 soat; o'rtacha tezlik $240 : 5 = 48$ km/soat. Tezliklarning o'rta arifmetigi faqat ikki qismda <b>vaqtlar teng</b> bo'lganda to'g'ri chiqadi.</div>

<h3>Masalani yechish rejasi: chizma — yarim yechim</h3>
<p>Ikki jism harakatiga doir har qanday masalani quyidagi reja bo'yicha yechish qulay:</p>
<ol>
<li><b>Chizma chizing.</b> Yo'lni chiziq bilan, jismlarni nuqta bilan belgilang; strelkalar bilan harakat yo'nalishini ko'rsating. Ma'lum va noma'lum qiymatlarni yozing.</li>
<li><b>Holatni aniqlang:</b> bir-biriga qarabmi, qarama-qarshi tomongami, bir yo'nalishdami? Bundan yaqinlashish yoki uzoqlashish tezligi kelib chiqadi: $v_1 + v_2$ yoki $v_1 - v_2$.</li>
<li><b>Birliklarni tekshiring:</b> km va m, soat va minut aralashib ketmasin.</li>
<li><b>Vaqt farqini hisobga oling:</b> kim oldinroq chiqqan bo'lsa, u qancha yo'l yurib qo'yganini toping.</li>
<li><b>Formulani qo'llang:</b> $s = v \cdot t$, $t = s : v$, $v = s : t$.</li>
<li><b>Tekshiring:</b> ikki jism bosgan yo'llar yig'indisi (yoki ayirmasi) shartdagi masofaga mos kelsinmi?</li>
</ol>
<div class="box ex"><b>12-misol.</b> Ikki shahar orasidagi masofa 150 km. Ulardan bir vaqtda bir-biriga qarab ikki avtomobil 40 km/soat va 35 km/soat tezlik bilan yo'lga chiqdi. 1 soatdan keyin va 3 soatdan keyin ular orasidagi masofa qancha bo'ladi?
<ol class="steps">
<li>Yaqinlashish tezligi: $40 + 35 = 75$ km/soat; ular $150 : 75 = 2$ soatda uchrashadi.</li>
<li>1 soatdan keyin: $150 - 75 = 75$ km (hali uchrashmagan).</li>
<li>3 soat — uchrashuvdan 1 soat keyin. Endi ular uzoqlashmoqda: $75 \cdot 1 = 75$ km.</li>
</ol>
<p><b>Javob:</b> ikkala holatda ham 75 km. Uchrashgandan keyin jismlar to'xtab qolmaydi — chizma buni eslatib turadi.</p></div>

<h3>Qiziqarli fakt: pashsha va ikki velosipedchi</h3>
<div class="box fact"><b>Qiziqarli fakt.</b> Mashhur boshqotirma: ikki velosipedchi bir-biridan 30 km uzoqlikdan bir-biriga qarab 10 va 5 km/soat tezlik bilan yo'lga chiqdi. Pashsha 30 km/soat tezlik bilan birinchi velosipedchidan ikkinchisiga, undan yana birinchisiga uchib, ular uchrashguncha shunday qatnadi. Pashsha jami qancha uchdi? Har bir qatnovni alohida hisoblash juda qiyin. Lekin velosipedchilar $30 : (10 + 5) = 2$ soatda uchrashishini bilsak, javob oson: pashsha 2 soat uchdi, ya'ni $30 \cdot 2 = 60$ km. Rivoyat qilinishicha, bu masalani buyuk matematik Jon fon Neyman bir zumda yechgan.</div>
<div class="box fact"><b>Hayotda.</b> Temir yo'l dispetcherlari bir izdagi poyezdlar orasidagi masofani, aviadispetcherlar esa samolyotlarning uchrashish vaqtini aynan yaqinlashish tezligi orqali hisoblaydi. Navigatorlar (GPS) do'stingiz sizga qarab kelayotgan bo'lsa, uchrashuv vaqtini xuddi shu qoida bilan taxmin qiladi. Daryo va dengiz kemachilari esa marshrutni tuzishda oqim tezligini albatta hisobga oladi.</div>

<h3>Xulosa</h3>
<ul>
<li>Asosiy formula: $s = v \cdot t$; undan $v = s : t$, $t = s : v$.</li>
<li>Bir-biriga qarab yoki qarama-qarshi tomonga harakatda tezliklar qo'shiladi: $v_1 + v_2$.</li>
<li>Bir yo'nalishdagi harakatda tezliklar ayiriladi: $v_1 - v_2$; quvib yetish vaqti $t = d : (v_1 - v_2)$.</li>
<li>Kechikib chiqqanda avval birinchi jismning ustunligini toping: tezlik × kechikish vaqti.</li>
<li>Daryoda: oqim bo'yicha $v + u$, oqimga qarshi $v - u$; sol oqim tezligida suzadi.</li>
<li>O'rtacha tezlik = umumiy masofa : umumiy vaqt (tezliklarning o'rtachasi emas!).</li>
<li>Har doim chizma chizing va birliklarni tekshiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Otabek va Kumush velosipedda maktabdan qarama-qarshi yo'nalishda yo'lga chiqdi. Otabek 20 km/soat, Kumush 18 km/soat tezlik bilan harakatlandi. 2 soatdan keyin ular orasidagi masofa qancha bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Qarama-qarshi tomonga — tezliklar qo'shiladi: $20 + 18 = 38$ km/soat.</li><li>2 soatdan keyin: $38 \cdot 2 = 76$ km.</li></ol>`,
      a: String.raw`76 km`
    },
    {
      q: String.raw`Kamol va Doniyor bir vaqtda bir joydan qarama-qarshi yo'nalishda yo'lga chiqdi. $\frac{2}{3}$ soatdan keyin ular orasidagi masofa 100 km bo'ldi. Doniyorning tezligi 60 km/soat. Kamolning tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>Uzoqlashish tezligi: $100 : \frac{2}{3} = 100 \cdot \frac{3}{2} = 150$ km/soat.</li><li>Kamolning tezligi: $150 - 60 = 90$ km/soat.</li><li>Tekshiramiz: $90 \cdot \frac{2}{3} + 60 \cdot \frac{2}{3} = 60 + 40 = 100$ km.</li></ol>`,
      a: String.raw`90 km/soat`
    },
    {
      q: String.raw`P va Q shaharlar orasidagi masofa 360 km. Yuk mashinasi P dan Q ga qarab 50 km/soat, bir vaqtda Q dan P ga qarab yengil avtomobil 70 km/soat tezlik bilan yo'lga chiqdi. Uchrashganda yengil avtomobil Q shahardan qancha uzoqlikda bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Yaqinlashish tezligi: $50 + 70 = 120$ km/soat.</li><li>Uchrashish vaqti: $360 : 120 = 3$ soat.</li><li>Yengil avtomobil Q dan: $70 \cdot 3 = 210$ km uzoqlashgan.</li></ol>`,
      a: String.raw`210 km`
    },
    {
      q: String.raw`Soat 11:30 da Jamol A shahardan B shaharga qarab 50 km/soat tezlik bilan yo'lga chiqdi. Soat 13:00 da Bobur A shahardan B shaharga qarab yo'lga chiqdi va 2 soatdan keyin Jamolni quvib yetdi. Boburning tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>11:30 dan 13:00 gacha $1\frac{1}{2}$ soat. Uchrashuvgacha Jamol $1{,}5 + 2 = 3{,}5$ soat yurdi.</li><li>Jamol bosgan yo'l: $50 \cdot 3{,}5 = 175$ km. Bobur ham 175 km yurdi.</li><li>Boburning tezligi: $175 : 2 = 87{,}5$ km/soat.</li></ol>`,
      a: String.raw`$87{,}5$ km/soat`
    },
    {
      q: String.raw`Jamila va Jasur X bog'chadan Y bog'chaga qarab soat 08:30 da yo'lga chiqdi. Bog'chalar orasidagi masofa 1080 m. Jamila Y ga 30 minutda yetib bordi, bu vaqtda Jasur yo'lning $\frac{5}{6}$ qismini bosib o'tgan edi. a) Jasurning tezligi qancha? b) Jasur Y ga soat nechada yetib bordi?`,
      steps: String.raw`<ol class="steps"><li>30 minutda Jasur $1080 \cdot \frac{5}{6} = 900$ m yurdi.</li><li>Jasurning tezligi: $900 : 30 = 30$ m/min.</li><li>Butun yo'lga: $1080 : 30 = 36$ minut; $08{:}30 + 36$ min $= 09{:}06$.</li></ol>`,
      a: String.raw`a) 30 m/min; b) 09:06 da`
    },
    {
      q: String.raw`P va Q shaharlar orasidagi masofa 60 km. Soat 12:15 da Rashid P dan Q ga qarab 12 km/soat, ayni vaqtda Rahim Q dan P ga qarab 15 km/soat tezlik bilan velosipedda yo'lga chiqdi. 20 minutdan keyin ular orasidagi masofa qancha bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>20 minut $= \frac{1}{3}$ soat.</li><li>Yaqinlashish tezligi: $12 + 15 = 27$ km/soat; $\frac{1}{3}$ soatda ular $27 \cdot \frac{1}{3} = 9$ km yaqinlashadi.</li><li>Qolgan masofa: $60 - 9 = 51$ km.</li></ol>`,
      a: String.raw`51 km`
    },
    {
      q: String.raw`Ikki shahar orasidagi masofa 150 km. Ulardan bir vaqtda bir-biriga qarab ikki avtomobil 40 km/soat va 35 km/soat tezlik bilan yo'lga chiqdi. 3 soatdan keyin ular orasidagi masofa qancha bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Yaqinlashish tezligi $75$ km/soat; uchrashuv $150 : 75 = 2$ soatdan keyin.</li><li>Uchrashgandan keyin ular yana 1 soat yurib, $75$ km/soat tezlik bilan uzoqlashadi.</li><li>Masofa: $75 \cdot 1 = 75$ km. (Tekshirish: 3 soatda ikkalasi $225$ km yurdi, $225 - 150 = 75$.)</li></ol>`,
      a: String.raw`75 km`
    },
    {
      q: String.raw`Tohir va Lola Y shahardan Z shaharga qarab avtomobilda yo'lga chiqdi. Tohir Loladan $\frac{1}{2}$ soat oldin chiqqan edi, lekin Lola Z ga undan 2 soat oldin yetib keldi. Lola yetib kelganida Tohir yo'lning $\frac{4}{5}$ qismini bosib o'tgan va Z dan 60 km uzoqlikda edi. a) Y va Z orasidagi masofa qancha? b) Tohirning tezligi qancha?`,
      steps: String.raw`<ol class="steps"><li>Qolgan $\frac{1}{5}$ qism 60 km ga teng: butun yo'l $60 \cdot 5 = 300$ km.</li><li>Lola kelgandan keyin Tohir qolgan 60 km ni 2 soatda bosdi: tezligi $60 : 2 = 30$ km/soat.</li><li>Tekshirish: Tohir butun yo'lga $300 : 30 = 10$ soat sarfladi; Lola $10 - \frac{1}{2} - 2 = 7{,}5$ soatda, ya'ni $300 : 7{,}5 = 40$ km/soat bilan yurgan.</li></ol>`,
      a: String.raw`a) 300 km; b) 30 km/soat`
    },
    {
      q: String.raw`Qayiq oqim bo'yicha 26 km/soat, oqimga qarshi 18 km/soat tezlik bilan suzadi. Qayiqning xos tezligini va daryo oqimining tezligini toping.`,
      steps: String.raw`<ol class="steps"><li>Xos tezlik: $(26 + 18) : 2 = 22$ km/soat.</li><li>Oqim tezligi: $(26 - 18) : 2 = 4$ km/soat.</li><li>Tekshirish: $22 + 4 = 26$, $22 - 4 = 18$.</li></ol>`,
      a: String.raw`22 km/soat va 4 km/soat`
    },
    {
      q: String.raw`Qayiqning xos tezligi 20 km/soat, daryo oqimining tezligi 4 km/soat. Qayiq pristandan oqim bo'yicha 72 km suzib, keyin orqaga qaytdi. Butun safarga necha soat ketdi?`,
      steps: String.raw`<ol class="steps"><li>Oqim bo'yicha: $20 + 4 = 24$ km/soat; $72 : 24 = 3$ soat.</li><li>Oqimga qarshi: $20 - 4 = 16$ km/soat; $72 : 16 = 4{,}5$ soat.</li><li>Jami: $3 + 4{,}5 = 7{,}5$ soat.</li></ol>`,
      a: String.raw`$7{,}5$ soat`
    },
    {
      q: String.raw`Avtomobil 120 km yo'lni 60 km/soat tezlik bilan bosib o'tdi, qaytishda esa 40 km/soat tezlik bilan yurdi. Butun yo'ldagi o'rtacha tezlikni toping.`,
      steps: String.raw`<ol class="steps"><li>Borish vaqti: $120 : 60 = 2$ soat; qaytish vaqti: $120 : 40 = 3$ soat.</li><li>Umumiy masofa $240$ km, umumiy vaqt $5$ soat.</li><li>O'rtacha tezlik: $240 : 5 = 48$ km/soat (50 emas!).</li></ol>`,
      a: String.raw`48 km/soat`
    }
  ],
  homework: [
    { q: String.raw`Ikki velosipedchi bir-biriga qarab 12 km/soat va 15 km/soat tezlik bilan harakatlanmoqda. Ularning yaqinlashish tezligini toping (km/soat).`, a: ["27", "27 km/soat"] },
    { q: String.raw`Ikki piyoda bir joydan qarama-qarshi tomonga 4 km/soat va 5 km/soat tezlik bilan yo'lga chiqdi. Ularning uzoqlashish tezligini toping (km/soat).`, a: ["9", "9 km/soat"] },
    { q: String.raw`Yengil avtomobil 80 km/soat tezlik bilan oldinda ketayotgan yuk mashinasini quvmoqda. Yuk mashinasining tezligi 55 km/soat. Ularning yaqinlashish tezligini toping (km/soat).`, a: ["25", "25 km/soat"], hint: String.raw`Bir yo'nalishda — tezliklar ayiriladi.` },
    { q: String.raw`Ikki shahar orasidagi masofa 210 km. Ulardan bir vaqtda bir-biriga qarab 40 km/soat va 30 km/soat tezlik bilan ikki avtomobil yo'lga chiqdi. Necha soatdan keyin ular uchrashadi?`, a: ["3", "3 soat"] },
    { q: String.raw`Ikki avtomobil bir nuqtadan bir vaqtda qarama-qarshi tomonga 60 km/soat va 45 km/soat tezlik bilan yo'lga chiqdi. 3 soatdan keyin ular orasidagi masofa necha km bo'ladi?`, a: ["315", "315 km"] },
    { q: String.raw`Qayiqning xos tezligi 18 km/soat, daryo oqimining tezligi 3 km/soat. Qayiqning oqim bo'yicha tezligini toping (km/soat).`, a: ["21", "21 km/soat"] },
    { q: String.raw`Qayiqning xos tezligi 18 km/soat, daryo oqimining tezligi 3 km/soat. Qayiqning oqimga qarshi tezligini toping (km/soat).`, a: ["15", "15 km/soat"] },
    { q: String.raw`Kater oqim bo'yicha 25 km/soat, oqimga qarshi 19 km/soat tezlik bilan suzadi. Katerning xos tezligini toping (km/soat).`, a: ["22", "22 km/soat"], hint: String.raw`Ikki tezlikning yig'indisini 2 ga bo'ling.` },
    { q: String.raw`Kater oqim bo'yicha 25 km/soat, oqimga qarshi 19 km/soat tezlik bilan suzadi. Daryo oqimining tezligini toping (km/soat).`, a: ["3", "3 km/soat"] },
    { q: String.raw`Daryo oqimining tezligi 2 km/soat. Sol 5 soatda necha km suzib o'tadi?`, a: ["10", "10 km"], hint: String.raw`Solning o'z tezligi yo'q.` },
    { q: String.raw`Ali bilan Vali bir nuqtadan bir vaqtda qarama-qarshi yo'nalishlarda avtomobilda yo'lga chiqdi. 4 soatdan keyin ular orasidagi masofa 416 km bo'ldi. Ali 68 km/soat tezlik bilan harakatlangan bo'lsa, Valining tezligi qancha (km/soat)?`, a: ["36", "36 km/soat"] },
    { q: String.raw`A va B qishloqlar orasidagi masofa 84 km. Malika A dan B ga qarab 10 km/soat, xuddi shu payt Rahima B dan A ga qarab 11 km/soat tezlik bilan velosipedda yo'lga chiqdi. Rahima Malika bilan uchrashganda necha km masofa bosib o'tgan bo'ladi?`, a: ["44", "44 km"] },
    { q: String.raw`Ikki stansiya orasidagi masofa 520 km. Ulardan bir vaqtda bir-biriga qarab ikki poyezd yo'lga chiqdi va 4 soatdan keyin uchrashdi. Birinchi poyezdning tezligi 70 km/soat. Ikkinchi poyezdning tezligini toping (km/soat).`, a: ["60", "60 km/soat"] },
    { q: String.raw`A va B shaharlar orasidagi masofa 300 km. A dan avtobus 55 km/soat, bir vaqtda B dan avtomobil 45 km/soat tezlik bilan bir-biriga qarab yo'lga chiqdi. Uchrashganda avtobus A shahardan necha km uzoqlikda bo'ladi?`, a: ["165", "165 km"] },
    { q: String.raw`Ikki sayyoh bir joydan qarama-qarshi tomonga yo'lga chiqdi. Birinchisining tezligi 5 km/soat. 3 soatdan keyin ular orasidagi masofa 27 km bo'ldi. Ikkinchi sayyohning tezligini toping (km/soat).`, a: ["4", "4 km/soat"] },
    { q: String.raw`Piyoda qishloqdan 5 km/soat tezlik bilan yo'lga chiqdi. 2 soatdan keyin uning ortidan shu yo'l bo'ylab velosipedchi 15 km/soat tezlik bilan yo'lga chiqdi. Velosipedchi yo'lga chiqqanidan necha soat keyin piyodani quvib yetadi?`, a: ["1", "1 soat"], hint: String.raw`Avval piyoda 2 soatda qancha oldinga ketib qolganini toping.` },
    { q: String.raw`Oldingi masalada velosipedchi piyodani qishloqdan necha km uzoqlikda quvib yetadi?`, a: ["15", "15 km"] },
    { q: String.raw`Velosipedchi 12 km/soat tezlik bilan ketmoqda. Undan 30 km orqada xuddi shu yo'nalishda mototsiklchi 42 km/soat tezlik bilan ketmoqda. Mototsiklchi velosipedchini necha minutdan keyin quvib yetadi? Javobni minutda yozing.`, a: ["60", "60 minut"] },
    { q: String.raw`Ikki avtomobil bir shahardan bir vaqtda bir yo'nalishda 90 km/soat va 75 km/soat tezlik bilan yo'lga chiqdi. 4 soatdan keyin ular orasidagi masofa necha km bo'ladi?`, a: ["60", "60 km"] },
    { q: String.raw`Mototsiklchi oldinda ketayotgan velosipedchini 3 soatda quvib yetdi. Boshida ular orasidagi masofa 54 km edi, velosipedchining tezligi 14 km/soat. Mototsiklchining tezligini toping (km/soat).`, a: ["32", "32 km/soat"] },
    { q: String.raw`Qayiq oqim bo'yicha 3 soatda 72 km suzdi. Daryo oqimining tezligi 2 km/soat. Qayiqning xos tezligini toping (km/soat).`, a: ["22", "22 km/soat"] },
    { q: String.raw`Qayiqning xos tezligi 15 km/soat, oqim tezligi 3 km/soat. Qayiq oqimga qarshi 36 km ni necha soatda suzib o'tadi?`, a: ["3", "3 soat"] },
    { q: String.raw`Ikki pristan orasidagi masofa 60 km. Kater bu masofani oqim bo'yicha 3 soatda, oqimga qarshi 5 soatda suzib o'tadi. Daryo oqimining tezligini toping (km/soat).`, a: ["4", "4 km/soat"] },
    { q: String.raw`Oldingi masaladagi katerning xos tezligini toping (km/soat).`, a: ["16", "16 km/soat"] },
    { q: String.raw`Oldingi masaladagi kater bir pristandan ikkinchisiga borib, qaytib keldi. Butun yo'ldagi o'rtacha tezlikni toping (km/soat).`, a: ["15", "15 km/soat"], hint: String.raw`Umumiy masofani umumiy vaqtga bo'ling — tezliklarning o'rtachasini olmang.` },
    { q: String.raw`Mohira velosipedda 15 km/soat tezlik bilan A shahardan B shaharga 40 minutda yetib bordi. Qaytishda u 12 km/soat tezlik bilan harakatlandi. U B dan A ga necha minutda yetib keldi? Javobni minutda yozing.`, a: ["50", "50 minut"], hint: String.raw`Avval A va B orasidagi masofani toping: 40 minut — soatning qanday qismi?` },
    { q: String.raw`Oldingi masalada Mohiraning butun yo'ldagi (borish va qaytish) o'rtacha tezligini toping. Javobni km/soatda, qisqarmas kasr ko'rinishida yozing (masalan 25/2).`, a: ["40/3"] },
    { q: String.raw`A va B qishloqlar orasidagi masofa 30 km. Behzod A dan B ga qarab 10 km/soat tezlik bilan yugurishni boshladi. $\frac{1}{2}$ soatdan keyin Javlon A dan B ga qarab yo'lga chiqdi va B ga Behzoddan $\frac{1}{2}$ soat oldin yetib bordi. Javlonning tezligini toping (km/soat).`, a: ["15", "15 km/soat"] },
    { q: String.raw`X va Y shaharlar orasidagi masofa 90 km. Anvar X dan Y ga 15 km/soat tezlik bilan yo'lga chiqdi. Undan 1 soat keyin shu yo'ldan Bekzod yo'lga chiqdi va Y ga Anvardan $\frac{1}{2}$ soat oldin yetib keldi. Bekzodning tezligini toping (km/soat).`, a: ["20", "20 km/soat"] },
    { q: String.raw`Ikki shahar orasidagi masofa 400 km. Ulardan bir vaqtda bir-biriga qarab 60 km/soat va 40 km/soat tezlik bilan ikki avtomobil yo'lga chiqdi. Necha soatdan keyin ular orasidagi masofa birinchi marta 100 km bo'ladi?`, a: ["3", "3 soat"] },
    { q: String.raw`Ikki do'st orasidagi masofa 3 km. Ular bir vaqtda bir-biriga qarab 4 km/soat va 5 km/soat tezlik bilan yura boshladi. Necha minutdan keyin ular uchrashadi? Javobni minutda yozing.`, a: ["20", "20 minut"] },
    { q: String.raw`A va B shaharlar orasidagi masofa 640 km. Soat 08:00 da A dan B ga qarab poyezd 80 km/soat tezlik bilan yo'lga chiqdi. Soat 10:00 da B dan A ga qarab ikkinchi poyezd 80 km/soat tezlik bilan yo'lga chiqdi. Poyezdlar soat nechada uchrashadi? Javobni 14:30 ko'rinishida yozing.`, a: ["13:00", "13"] },
    { q: String.raw`Sol daryo oqimida 4 soatda 12 km suzdi. Shu daryoda kater oqim bo'yicha 24 km/soat tezlik bilan suzadi. Katerning xos tezligini toping (km/soat).`, a: ["21", "21 km/soat"] },
    { q: String.raw`Yuk mashinasi soat 07:00 da omborxonadan 50 km/soat tezlik bilan yo'lga chiqdi. Soat 09:00 da shu joydan, shu yo'l bo'ylab yengil avtomobil 75 km/soat tezlik bilan yo'lga chiqdi. Yengil avtomobil yo'lga chiqqanidan necha soat keyin yuk mashinasini quvib yetadi?`, a: ["4", "4 soat"] },
    { q: String.raw`Mototsiklchi va velosipedchi orasidagi masofa 100 km. Ular bir vaqtda bir-biriga qarab 30 km/soat va 20 km/soat tezlik bilan yo'lga chiqdi. $2{,}5$ soatdan keyin ular orasidagi masofa necha km bo'ladi?`, a: ["25", "25 km"], hint: String.raw`Avval ular qachon uchrashishini toping — keyin ham ular to'xtamaydi.` },
    { q: String.raw`* Ikki velosipedchi bir-biridan 60 km uzoqlikdan bir vaqtda bir-biriga qarab 12 km/soat va 18 km/soat tezlik bilan yo'lga chiqdi. Pashsha 40 km/soat tezlik bilan bir velosipedchidan ikkinchisiga va orqaga uchib, ular uchrashguncha to'xtovsiz qatnadi. Pashsha jami necha km uchdi?`, a: ["80", "80 km"], hint: String.raw`Har bir qatnovni hisoblamang — pashsha necha soat uchganini toping.` },
    { q: String.raw`* Kater A pristandan B pristanga oqim bo'yicha 4 soatda, B dan A ga oqimga qarshi 6 soatda suzib boradi. Sol A dan B ga necha soatda suzib boradi?`, a: ["24", "24 soat"], hint: String.raw`Masofani istalgan qulay son (masalan 24 km yoki 48 km) deb olib ko'ring.` },
    { q: String.raw`* Ikki avtomobil bir shahardan boshqa shaharga yo'lga chiqdi. Birinchisi ikkinchisidan 1 soat oldin chiqdi, lekin ikkinchisi manzilga undan 1 soat oldin yetib keldi. Ikkinchisi yetib kelganida birinchisi yo'lning $\frac{3}{4}$ qismini bosib o'tgan va manzilgacha 50 km qolgan edi. Shaharlar orasidagi masofa necha km?`, a: ["200", "200 km"] },
    { q: String.raw`* Oldingi masalada ikkinchi avtomobilning tezligini toping (km/soat).`, a: ["100", "100 km/soat"], hint: String.raw`Avval birinchi avtomobilning tezligini va butun yo'lga sarflagan vaqtini toping.` }
  ],
  test: [
    {
      q: String.raw`Ikki velosipedchi bir-biriga qarab 10 km/soat va 14 km/soat tezlik bilan harakatlanmoqda. Ularning yaqinlashish tezligi qancha?`,
      o: [String.raw`4 km/soat`, String.raw`24 km/soat`, String.raw`140 km/soat`, String.raw`12 km/soat`],
      c: 1,
      e: String.raw`Bir-biriga qarab harakatda tezliklar qo'shiladi: $10 + 14 = 24$ km/soat. 4 — bir yo'nalishdagi harakat uchun, 12 — o'rta arifmetik.`
    },
    {
      q: String.raw`Qayiqning xos tezligi 16 km/soat, oqim tezligi 2 km/soat. Oqimga qarshi tezligi qancha?`,
      o: [String.raw`18 km/soat`, String.raw`16 km/soat`, String.raw`14 km/soat`, String.raw`8 km/soat`],
      c: 2,
      e: String.raw`Oqimga qarshi: $v - u = 16 - 2 = 14$ km/soat. 18 — oqim bo'yicha tezlik.`
    },
    {
      q: String.raw`Ikki piyoda bir joydan qarama-qarshi tomonga 5 km/soat va 4 km/soat tezlik bilan yo'lga chiqdi. 2 soatdan keyin ular orasidagi masofa qancha?`,
      o: [String.raw`2 km`, String.raw`9 km`, String.raw`10 km`, String.raw`18 km`],
      c: 3,
      e: String.raw`Uzoqlashish tezligi $5 + 4 = 9$ km/soat, 2 soatda $9 \cdot 2 = 18$ km. 9 km — faqat 1 soatdagi masofa.`
    },
    {
      q: String.raw`Ikki shahar orasidagi masofa 240 km. Ulardan bir vaqtda bir-biriga qarab 70 km/soat va 50 km/soat tezlik bilan ikki avtomobil yo'lga chiqdi. Ular necha soatdan keyin uchrashadi?`,
      o: [String.raw`2 soat`, String.raw`12 soat`, String.raw`3 soat`, String.raw`4 soat`],
      c: 0,
      e: String.raw`$t = 240 : (70 + 50) = 240 : 120 = 2$ soat. 12 soat — tezliklar ayirmasiga ($240 : 20$) bo'lish xatosi.`
    },
    {
      q: String.raw`Velosipedchi 12 km/soat tezlik bilan ketmoqda. Undan 20 km orqada xuddi shu yo'nalishda mototsiklchi 52 km/soat tezlik bilan ketmoqda. Mototsiklchi velosipedchini qancha vaqtda quvib yetadi?`,
      o: [String.raw`2 soat`, String.raw`1 soat`, String.raw`$\frac{5}{16}$ soat`, String.raw`$\frac{1}{2}$ soat`],
      c: 3,
      e: String.raw`Bir yo'nalishda: yaqinlashish tezligi $52 - 12 = 40$ km/soat; $20 : 40 = \frac{1}{2}$ soat. $\frac{5}{16}$ — tezliklarni qo'shish xatosi ($20 : 64$).`
    },
    {
      q: String.raw`Kater oqim bo'yicha 30 km/soat, oqimga qarshi 22 km/soat tezlik bilan suzadi. Daryo oqimining tezligi qancha?`,
      o: [String.raw`8 km/soat`, String.raw`4 km/soat`, String.raw`26 km/soat`, String.raw`2 km/soat`],
      c: 1,
      e: String.raw`$u = (30 - 22) : 2 = 4$ km/soat. 8 — ayirmani 2 ga bo'lishni unutish, 26 — katerning xos tezligi.`
    },
    {
      q: String.raw`Piyoda 4 km/soat tezlik bilan yo'lga chiqdi. 3 soatdan keyin uning ortidan shu joydan velosipedchi 16 km/soat tezlik bilan yo'lga chiqdi. Velosipedchi yo'lga chiqqanidan qancha vaqt o'tib piyodani quvib yetadi?`,
      o: [String.raw`3 soat`, String.raw`$\frac{3}{4}$ soat`, String.raw`1 soat`, String.raw`$\frac{3}{5}$ soat`],
      c: 2,
      e: String.raw`Piyoda 3 soatda $4 \cdot 3 = 12$ km ketib qoldi. Yaqinlashish tezligi $16 - 4 = 12$ km/soat, $12 : 12 = 1$ soat. $\frac{3}{4}$ — $12 : 16$, $\frac{3}{5}$ — $12 : 20$ (tezliklar qo'shilgan).`
    },
    {
      q: String.raw`Avtomobil 60 km masofani 30 km/soat tezlik bilan bosib o'tdi va 20 km/soat tezlik bilan qaytib keldi. Butun yo'ldagi o'rtacha tezlik qancha?`,
      o: [String.raw`25 km/soat`, String.raw`24 km/soat`, String.raw`50 km/soat`, String.raw`26 km/soat`],
      c: 1,
      e: String.raw`Borish $60 : 30 = 2$ soat, qaytish $60 : 20 = 3$ soat. $v_{\text{o'rt}} = 120 : 5 = 24$ km/soat. 25 — tezliklarning o'rta arifmetigi (tuzoq!).`
    },
    {
      q: String.raw`Kater A dan B ga oqim bo'yicha 3 soatda, B dan A ga oqimga qarshi 5 soatda suzib boradi. Sol A dan B ga necha soatda suzib boradi?`,
      o: [String.raw`2 soat`, String.raw`8 soat`, String.raw`15 soat`, String.raw`4 soat`],
      c: 2,
      e: String.raw`Masofani 15 km deb olsak: oqim bo'yicha 5 km/soat, qarshi 3 km/soat, oqim $(5 - 3) : 2 = 1$ km/soat. Sol $15 : 1 = 15$ soatda boradi (masofa boshqacha bo'lsa ham javob shu).`
    },
    {
      q: String.raw`Ikki shahar orasidagi masofa 180 km. Ulardan bir vaqtda bir-biriga qarab 50 km/soat va 40 km/soat tezlik bilan ikki avtomobil yo'lga chiqdi. Necha soatdan keyin ular orasidagi masofa birinchi marta 45 km bo'ladi?`,
      o: [String.raw`$1{,}5$ soat`, String.raw`2 soat`, String.raw`$2{,}5$ soat`, String.raw`$0{,}5$ soat`],
      c: 0,
      e: String.raw`Ular $180 - 45 = 135$ km yaqinlashishi kerak: $135 : 90 = 1{,}5$ soat. $2{,}5$ soatda masofa ikkinchi marta (uchrashgandan keyin) 45 km bo'ladi.`
    }
  ],
  sources: [
    "Matematika darsligi, 2-qism (M6-2) — \"Ikkita jism harakatiga doir matnli masalalar\" mavzusi, 20–25-betlar.",
    "Matematika darsligi, 2-qism (M6-2) — \"Tezlik, masofa, vaqt\", \"Ikki xil tezlikdagi harakatga doir matnli masalalar\" va \"O'rtacha tezlik\" mavzulari.",
    "Ya. I. Perelman. \"Qiziqarli arifmetika\" (\"Занимательная арифметика\").",
    "G. Pólya. \"How to Solve It\". Princeton University Press, 1945 — masala yechish rejasi."
  ]
};
