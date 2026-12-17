// 64-dars: Uchburchak ichki burchaklari yig'indisi
export default {
  n: 64,
  title: "Uchburchak ichki burchaklari yig'indisi",
  book: "G7, 124",
  goals: [
    "Bu darsdan keyin siz uchburchak ichki burchaklari yig'indisi $180^\circ$ ga teng ekanini aytib, uni parallel to'g'ri chiziq yordamida isbotlay olasiz.",
    "Bu darsdan keyin siz ikki burchagi ma'lum bo'lsa, uchinchisini, burchaklar nisbati yoki ular orasidagi bog'lanish berilsa, hamma burchaklarni topa olasiz.",
    "Bu darsdan keyin siz berilgan uchta burchak bilan uchburchak mavjudmi yoki yo'qmi, tez aniqlay olasiz va uchburchakda nechta o'tmas yoki to'g'ri burchak bo'lishi mumkinligini tushuntira olasiz.",
    "Bu darsdan keyin siz uchburchakning tashqi burchagi nima ekanini bilasiz va «tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng» xossasini qo'llay olasiz.",
    "Bu darsdan keyin siz teoremani teng yonli va teng tomonli uchburchaklarga, to'rtburchak burchaklari yig'indisiga va hayotiy masalalarga tatbiq eta olasiz."
  ],
  theory: String.raw`
<h3>Tajriba: uchta burchak birga doim yoyiq burchak hosil qiladi</h3>
<p>Qog'ozga istalgan uchburchak chizing — cho'zinchoq, «yassi», keng yoki tor, farqi yo'q. Uning uchta burchagini transportir bilan o'lchab, qo'shib chiqing. Keyin boshqa, butunlay boshqacha uchburchak chizib, yana shu ishni qiling. Ajablanarlisi shundaki, har safar yig'indi taxminan bir xil son chiqadi: $180^\circ$ atrofida. O'lchashda bir-ikki gradus xato bo'lishi mumkin (transportir aniq emas, chiziq qalin), lekin natija doim shu songa yaqin bo'ladi.</p>
<table class="tbl">
<tr><th>Uchburchak</th><th>$\angle 1$</th><th>$\angle 2$</th><th>$\angle 3$</th><th>Yig'indi</th></tr>
<tr><td>O'tkir burchakli</td><td>$50^\circ$</td><td>$70^\circ$</td><td>$60^\circ$</td><td>$180^\circ$</td></tr>
<tr><td>To'g'ri burchakli</td><td>$90^\circ$</td><td>$35^\circ$</td><td>$55^\circ$</td><td>$180^\circ$</td></tr>
<tr><td>O'tmas burchakli</td><td>$120^\circ$</td><td>$25^\circ$</td><td>$35^\circ$</td><td>$180^\circ$</td></tr>
</table>
<p>Yana bir chiroyli tajriba bor. Qog'ozdan uchburchak qirqib oling, burchaklarini 1, 2, 3 raqamlari bilan belgilang. So'ng uchta burchakni yirtib oling (har bir uchi atrofidan kichik bo'lakcha) va ularni uchlarini bir nuqtaga to'plab, yonma-yon qo'ying. Uchta bo'lak birgalikda <b>to'g'ri chiziq</b> hosil qiladi! Eslang: to'g'ri chiziq bo'ylab hosil bo'lgan burchak — <b>yoyiq burchak</b>, u $180^\circ$ ga teng.</p>
<figure class="fig"><svg viewBox="0 0 640 285" role="img" aria-label="Uchburchakning uchta burchagi yirtib olinib, bitta to'g'ri chiziq bo'ylab yonma-yon qo'yilgan"><path d="M40,235 L82,235 A42,42 0 0 0 67,202.8 Z" fill="var(--red)" fill-opacity="0.55"/><path d="M199.9,44.4 L172.9,76.6 A42,42 0 0 0 220.9,80.8 Z" fill="var(--blue2)" fill-opacity="0.55"/><path d="M310,235 L289,198.6 A42,42 0 0 0 268,235 Z" fill="currentColor" fill-opacity="0.3"/><polygon points="40,235 199.9,44.4 310,235" fill="none" stroke="currentColor" stroke-width="2"/><text x="65.4" y="223.2" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">1</text><text x="197.5" y="72.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">2</text><text x="285.8" y="221" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">3</text><text x="23.5" y="242.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">A</text><text x="202.3" y="26.5" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">B</text><text x="326.1" y="243.1" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">C</text><path d="M480,235 L560,235 A80,80 0 0 0 531.4,173.7 Z" fill="var(--red)" fill-opacity="0.55" stroke="currentColor" stroke-width="1"/><path d="M480,235 L531.4,173.7 A80,80 0 0 0 440,165.7 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="currentColor" stroke-width="1"/><path d="M480,235 L440,165.7 A80,80 0 0 0 400,235 Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1"/><line x1="370" y1="235" x2="600" y2="235" stroke="currentColor" stroke-width="2"/><text x="527.1" y="213" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">1</text><text x="484.5" y="183.2" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">2</text><text x="435" y="209" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">3</text><text x="480" y="268" fill="var(--red)" font-size="18" text-anchor="middle">1 + 2 + 3 = 180°</text><path d="M335,175 L365,175" stroke="currentColor" stroke-width="2"/><path d="M357,168 L367,175 L357,182" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>Uchburchakning uchala burchagi yonma-yon qo'yilsa, yoyiq burchak hosil bo'ladi: $\angle 1 + \angle 2 + \angle 3 = 180^\circ$.</figcaption></figure>
<p>Lekin tajriba — bu hali isbot emas. Biz bir nechta uchburchakni tekshirdik, ammo uchburchaklar cheksiz ko'p. Balki qayerdadir yig'indisi $181^\circ$ bo'lgan «g'alati» uchburchak bordir? Matematikada bunday savolga faqat <b>isbot</b> javob beradi. Hozir aynan shu isbotni ko'ramiz — u avvalgi darsda o'rgangan parallel to'g'ri chiziqlar xossasiga tayanadi.</p>

<h3>Eslatma: isbot uchun kerak bo'ladigan uchta g'isht</h3>
<p>Teoremani isbotlashda biz oldingi darslarda bilib olgan uchta faktdan foydalanamiz:</p>
<ol>
<li><b>Yoyiq burchak</b> $180^\circ$ ga teng. Bir nuqtadan chiqqan va bitta to'g'ri chiziqning bir tomonida joylashgan bir nechta burchak yonma-yon tursa va to'g'ri chiziqni to'ldirsa, ularning yig'indisi $180^\circ$ bo'ladi.</li>
<li><b>Qo'shni burchaklar</b> yig'indisi $180^\circ$ ga teng.</li>
<li>Ikki <b>parallel</b> to'g'ri chiziqni uchinchi to'g'ri chiziq (<b>kesuvchi</b>) kesganda hosil bo'lgan <b>ichki almashinuvchi burchaklar</b> teng. Bunday burchaklar kesuvchining ikki tomonida, parallel chiziqlar orasida yotadi va «Z» harfi shaklini eslatadi.</li>
</ol>
<p>Shuningdek, berilgan to'g'ri chiziqda yotmagan nuqta orqali unga parallel faqat <b>bitta</b> to'g'ri chiziq o'tkazish mumkinligini ham bilamiz (parallellik aksiomasi). Mana shu g'ishtlardan teoremani quramiz.</p>

<h3>Teorema: uchburchak ichki burchaklari yig'indisi $180^\circ$</h3>
<div class="box rule"><b>Teorema.</b> Har qanday uchburchak ichki burchaklarining yig'indisi $180^\circ$ ga teng: $$\angle A + \angle B + \angle C = 180^\circ.$$</div>
<p>Uchburchakning burchaklarini, ularni keyinroq kiritiladigan tashqi burchaklardan farqlash uchun, <b>ichki burchaklar</b> deb ham ataymiz. Teoremani isbotlaymiz.</p>
<figure class="fig"><svg viewBox="0 0 620 325" role="img" aria-label="ABC uchburchak, B uchidan AC ga parallel a to'g'ri chiziq o'tkazilgan; 4-burchak A burchakka, 5-burchak C burchakka teng"><line x1="30" y1="66.5" x2="590" y2="66.5" stroke="var(--blue2)" stroke-width="2"/><path d="M90,290 L130,290 A40,40 0 0 0 112.9,257.2 Z" fill="var(--red)" fill-opacity="0.5"/><path d="M246.5,66.5 L194.5,66.5 A52,52 0 0 0 216.7,109.1 Z" fill="var(--red)" fill-opacity="0.5"/><path d="M470,290 L441.7,261.7 A40,40 0 0 0 430,290 Z" fill="var(--blue2)" fill-opacity="0.5"/><path d="M246.5,66.5 L283.3,103.3 A52,52 0 0 0 298.5,66.5 Z" fill="var(--blue2)" fill-opacity="0.5"/><path d="M246.5,66.5 L229.3,91.1 A30,30 0 0 0 267.7,87.7 Z" fill="currentColor" fill-opacity="0.3"/><polygon points="90,290 246.5,66.5 470,290" fill="none" stroke="currentColor" stroke-width="2"/><text x="113.1" y="278" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">1</text><text x="250.5" y="112.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">2</text><text x="446" y="280.1" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">3</text><text x="212.8" y="84" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">4</text><text x="281.6" y="81" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">5</text><text x="73.4" y="296.9" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">A</text><text x="246.5" y="48.5" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">B</text><text x="486.9" y="296.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">C</text><text x="600" y="52.5" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">a</text></svg><figcaption>$a \parallel AC$. $\angle 4 = \angle 1$ (kesuvchi $AB$), $\angle 5 = \angle 3$ (kesuvchi $BC$), $\angle 4 + \angle 2 + \angle 5 = 180^\circ$.</figcaption></figure>
<div class="box ex"><b>Isbot.</b> $\triangle ABC$ berilgan. Uning burchaklarini $\angle 1 = \angle A$, $\angle 2 = \angle B$, $\angle 3 = \angle C$ deb belgilaymiz.
<ol class="steps">
<li>$B$ uchi orqali $AC$ tomonga parallel $a$ to'g'ri chiziq o'tkazamiz ($a \parallel AC$). $B$ nuqtada $a$ to'g'ri chiziq bilan hosil bo'lgan ikkita yangi burchakni $\angle 4$ va $\angle 5$ deb belgilaymiz.</li>
<li>$a$ va $AC$ parallel to'g'ri chiziqlarni $AB$ kesuvchi kesadi. $\angle 4$ va $\angle 1$ — ichki almashinuvchi burchaklar, demak $\angle 4 = \angle 1$.</li>
<li>Xuddi shunday, $a$ va $AC$ ni $BC$ kesuvchi kesadi: $\angle 5$ va $\angle 3$ — ichki almashinuvchi burchaklar, demak $\angle 5 = \angle 3$.</li>
<li>$\angle 4$, $\angle 2$ va $\angle 5$ umumiy $B$ uchga ega va birgalikda $a$ to'g'ri chiziq bo'ylab yoyiq burchakni tashkil qiladi: $\angle 4 + \angle 2 + \angle 5 = 180^\circ$.</li>
<li>Bu tenglikda $\angle 4$ ni $\angle 1$ ga, $\angle 5$ ni $\angle 3$ ga almashtiramiz: $\angle 1 + \angle 2 + \angle 3 = 180^\circ$, ya'ni $\angle A + \angle B + \angle C = 180^\circ$.</li>
</ol>
<p><b>Teorema isbotlandi.</b></p></div>
<p>E'tibor bering: isbotda biz hech qanday aniq son ishlatmadik, uchburchakning shakli haqida hech narsa talab qilmadik. Demak, natija <b>har qanday</b> uchburchak uchun to'g'ri. Darslikda xuddi shu isbot $A$ uchidan $BC$ ga parallel to'g'ri chiziq o'tkazib bajarilgan — g'oya aynan bir xil, qaysi uchni tanlash farqsiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Isbotning kaliti bitta qo'shimcha chiziq: <b>uchlardan biri orqali qarshi tomonga parallel to'g'ri chiziq</b>. U uchburchakning uchta burchagini bitta nuqtaga «yig'ib», yoyiq burchakka aylantiradi — xuddi qog'ozni yirtish tajribasidagidek.</div>

<h3>Teoremadan kelib chiqadigan natijalar</h3>
<p>Muhim teoremadan bevosita kelib chiqadigan tasdiqlar <b>natijalar</b> deyiladi. Ular juda foydali, chunki ko'p masalalarni bir qarashda hal qiladi.</p>
<div class="box rule"><b>1-natija.</b> Har qanday uchburchakning kamida ikkita burchagi <b>o'tkir</b>.</div>
<p><i>Isbot.</i> Teskarisini faraz qilaylik: uchburchakda o'tkir burchak bittadan ko'p emas. Unda qolgan kamida ikkita burchak to'g'ri yoki o'tmas, ya'ni har biri kamida $90^\circ$. Bu ikkisining yig'indisi kamida $180^\circ$, uchinchi burchak esa noldan katta, demak umumiy yig'indi $180^\circ$ dan oshib ketadi. Bu teoremaga zid. Demak, faraz noto'g'ri. Bunday isbot usuli <b>teskarisini faraz qilish</b> (ziddiyatga keltirish) deyiladi.</p>
<div class="box rule"><b>2-natija.</b> Uchburchakda bittadan ortiq to'g'ri yoki o'tmas burchak bo'lishi mumkin emas.</div>
<p>Bu ham shu mulohazadan kelib chiqadi: ikkita burchak $90^\circ$ dan kichik bo'lmasa, ularning o'zi $180^\circ$ ni egallaydi va uchinchi burchakka «joy qolmaydi». Masalan, bitta to'g'ri chiziqqa o'tkazilgan ikkita perpendikulyar parallel bo'ladi va hech qachon kesishmaydi — ular uchburchak hosil qila olmaydi.</p>
<div class="box rule"><b>3-natija.</b> Teng tomonli uchburchakning har bir burchagi $60^\circ$ ga teng.</div>
<p>Teng tomonli uchburchakning uchala burchagi o'zaro teng (teng yonli uchburchak xossasini ikki marta qo'llasak shunday chiqadi), demak har biri $180^\circ : 3 = 60^\circ$.</p>
<div class="box rule"><b>4-natija.</b> To'g'ri burchakli uchburchakning ikki o'tkir burchagi yig'indisi $90^\circ$ ga teng.</div>
<p>Haqiqatan, $90^\circ + \angle A + \angle B = 180^\circ$ dan $\angle A + \angle B = 90^\circ$. Masalan, teng yonli to'g'ri burchakli uchburchakning o'tkir burchaklari $90^\circ : 2 = 45^\circ$ dan.</p>
<div class="box tip"><b>Eslab qoling.</b> Uchburchak turini eng katta burchagiga qarab bilamiz: eng katta burchak $90^\circ$ dan kichik — o'tkir burchakli, $90^\circ$ — to'g'ri burchakli, $90^\circ$ dan katta — o'tmas burchakli. Qolgan ikki burchak har doim o'tkir.</div>

<h3>Ikki burchak ma'lum bo'lsa, uchinchisi bir zumda topiladi</h3>
<p>Teoremaning eng ko'p ishlatiladigan shakli: uchinchi burchak $=180^\circ$ minus qolgan ikki burchak yig'indisi.</p>
<div class="box rule"><b>Qoida.</b> $$\angle C = 180^\circ - (\angle A + \angle B).$$</div>
<div class="box ex"><b>1-misol.</b> $\triangle ABC$ da $\angle A = 48^\circ$, $\angle B = 67^\circ$. $\angle C$ ni toping.
<ol class="steps"><li>Ikki burchak yig'indisi: $48^\circ + 67^\circ = 115^\circ$.</li><li>$\angle C = 180^\circ - 115^\circ = 65^\circ$.</li><li>Tekshiruv: $48^\circ + 67^\circ + 65^\circ = 180^\circ$.</li></ol>
<p><b>Javob:</b> $65^\circ$.</p></div>
<div class="box ex"><b>2-misol.</b> Uchburchak ikki burchagining yig'indisi $78^\circ$. Uchinchi burchakni toping va uchburchak turini aniqlang.
<ol class="steps"><li>Uchinchi burchak: $180^\circ - 78^\circ = 102^\circ$.</li><li>$102^\circ > 90^\circ$ — o'tmas burchak.</li></ol>
<p><b>Javob:</b> $102^\circ$, uchburchak o'tmas burchakli.</p></div>

<h3>Burchaklar nisbati yoki bog'lanish berilsa — tenglama tuzamiz</h3>
<p>Ko'pincha masalada burchaklarning o'zi emas, ular orasidagi bog'lanish beriladi: «biri ikkinchisidan 2 marta katta», «nisbati $2 : 3 : 7$ kabi», «biri ikkinchisidan $20^\circ$ ga katta». Bunday hollarda bitta burchakni $x$ deb belgilab, qolganlarini $x$ orqali ifodalaymiz va teoremadan tenglama tuzamiz. Bu yerda algebrada o'rgangan chiziqli tenglama qo'l keladi.</p>
<div class="box ex"><b>3-misol.</b> Uchburchak ichki burchaklari $2 : 3 : 7$ kabi nisbatda. Burchaklarni toping.
<ol class="steps"><li>Burchaklarni $2x$, $3x$, $7x$ deb belgilaymiz.</li><li>Teoremaga ko'ra: $2x + 3x + 7x = 180^\circ$, $12x = 180^\circ$, $x = 15^\circ$.</li><li>$2x = 30^\circ$, $3x = 45^\circ$, $7x = 105^\circ$.</li><li>Tekshiruv: $30^\circ + 45^\circ + 105^\circ = 180^\circ$.</li></ol>
<p><b>Javob:</b> $30^\circ$, $45^\circ$, $105^\circ$.</p></div>
<div class="box ex"><b>4-misol.</b> Uchburchakning bir burchagi ikkinchisidan 2 marta katta, uchinchisi esa eng kichigidan $20^\circ$ ga katta. Burchaklarni toping.
<ol class="steps"><li>Eng kichik burchak $x$, qolganlari $2x$ va $x + 20^\circ$.</li><li>$x + 2x + x + 20^\circ = 180^\circ$, $4x = 160^\circ$, $x = 40^\circ$.</li><li>Burchaklar: $40^\circ$, $80^\circ$, $60^\circ$.</li></ol>
<p><b>Javob:</b> $40^\circ$, $80^\circ$, $60^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Nisbat $a : b : c$ berilsa, «bir qism» $= 180^\circ : (a + b + c)$. Masalan, $1 : 2 : 3$ da bir qism $180^\circ : 6 = 30^\circ$, burchaklar $30^\circ$, $60^\circ$, $90^\circ$.</div>

<h3>Bunday uchburchak mavjudmi?</h3>
<p>Uchta son berilgan bo'lsa, ular qandaydir uchburchakning burchaklari bo'la oladimi? Teorema aniq javob beradi.</p>
<div class="box rule"><b>Qoida.</b> Uchta burchak uchburchakning burchaklari bo'lishi uchun ularning har biri noldan katta va yig'indisi aynan $180^\circ$ bo'lishi kerak. Bu shart yetarli ham: bunday uchta burchak bilan uchburchak har doim yasaladi.</div>
<table class="tbl">
<tr><th>Burchaklar</th><th>Yig'indi</th><th>Mavjudmi?</th></tr>
<tr><td>$5^\circ$, $55^\circ$, $120^\circ$</td><td>$180^\circ$</td><td>ha (o'tmas burchakli)</td></tr>
<tr><td>$46^\circ$, $150^\circ$, $4^\circ$</td><td>$200^\circ$</td><td>yo'q</td></tr>
<tr><td>$100^\circ$, $20^\circ$, $50^\circ$</td><td>$170^\circ$</td><td>yo'q</td></tr>
<tr><td>$45^\circ$, $45^\circ$, $90^\circ$</td><td>$180^\circ$</td><td>ha (teng yonli to'g'ri burchakli)</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> «Yig'indisi $180^\circ$ dan oshmasa bo'ldi» deb o'ylash. Yo'q! Yig'indi $170^\circ$ bo'lsa ham uchburchak mavjud emas — yig'indi <b>aniq</b> $180^\circ$ bo'lishi shart. Shuningdek, $0^\circ$ li burchak bo'lmaydi: $0^\circ$, $80^\circ$, $100^\circ$ uchligining yig'indisi $180^\circ$, lekin uchburchak yo'q (uchta nuqta bitta to'g'ri chiziqda yotib qoladi).</div>

<h3>Teng yonli va teng tomonli uchburchakda burchaklarni topish</h3>
<p>Teng yonli uchburchakda asosidagi burchaklar teng (buni oldingi darslarda isbotlaganmiz). Shuning uchun bitta burchak ma'lum bo'lsa, qolganlarini topish mumkin. Lekin diqqat: berilgan burchak <b>uchidagi</b> burchakmi yoki <b>asosidagi</b>mi — bu muhim!</p>
<table class="tbl">
<tr><th>Nima berilgan</th><th>Qanday topamiz</th></tr>
<tr><td>Uchidagi burchak $\beta$</td><td>Asosidagi har bir burchak $(180^\circ - \beta) : 2$</td></tr>
<tr><td>Asosidagi burchak $\alpha$</td><td>Uchidagi burchak $180^\circ - 2\alpha$</td></tr>
</table>
<div class="box ex"><b>5-misol.</b> Teng yonli uchburchakning bir burchagi $50^\circ$. Qolgan burchaklarini toping.
<ol class="steps"><li>1-hol: $50^\circ$ — uchidagi burchak. Asosidagi burchaklar $(180^\circ - 50^\circ) : 2 = 65^\circ$ dan. Burchaklar: $50^\circ$, $65^\circ$, $65^\circ$.</li><li>2-hol: $50^\circ$ — asosidagi burchak. Ikkinchi asos burchagi ham $50^\circ$, uchidagi $180^\circ - 100^\circ = 80^\circ$. Burchaklar: $50^\circ$, $50^\circ$, $80^\circ$.</li></ol>
<p><b>Javob:</b> ikki xil uchburchak bor: $65^\circ$ va $65^\circ$ yoki $50^\circ$ va $80^\circ$.</p></div>
<div class="box ex"><b>6-misol.</b> Teng yonli uchburchakning bir burchagi $105^\circ$. Qolganlarini toping.
<ol class="steps"><li>$105^\circ$ asosdagi burchak bo'la olmaydi: unda ikkinchi asos burchagi ham $105^\circ$, yig'indi $210^\circ > 180^\circ$.</li><li>Demak, $105^\circ$ — uchidagi burchak. Asosdagilar $(180^\circ - 105^\circ) : 2 = 37{,}5^\circ$ dan.</li></ol>
<p><b>Javob:</b> $37{,}5^\circ$ va $37{,}5^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Teng yonli uchburchakning o'tmas yoki to'g'ri burchagi faqat <b>uchida</b> bo'lishi mumkin, asosidagi burchaklar har doim o'tkir (2-natija).</div>

<h3>Tashqi burchak — ichki burchakka qo'shni burchak</h3>
<div class="box def"><b>Ta'rif.</b> Uchburchakning ichki burchagiga <b>qo'shni</b> bo'lgan burchak uchburchakning <b>tashqi burchagi</b> deyiladi.</div>
<p>Tashqi burchak hosil qilish uchun uchburchak tomonlaridan birini uchi orqali davom ettiramiz. Masalan, $AC$ tomonni $C$ dan keyin $D$ nuqtagacha davom ettirsak, $\angle BCD$ hosil bo'ladi — bu $C$ uchidagi tashqi burchak. Har bir uchda ikkita tashqi burchak bor (ikki tomonni davom ettirish mumkin), lekin ular vertikal burchaklar bo'lgani uchun teng. Shuning uchun odatda «$C$ uchidagi tashqi burchak» deyilganda ulardan biri tushuniladi.</p>
<p>Tashqi burchak va unga qo'shni ichki burchak yig'indisi $180^\circ$ (qo'shni burchaklar xossasi):</p>
<p>$$\text{tashqi burchak} = 180^\circ - \text{unga qo'shni ichki burchak}.$$</p>
<figure class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="ABC uchburchakning C uchidagi tashqi BCD burchagi A va B burchaklar yig'indisiga teng"><line x1="300" y1="265" x2="520" y2="265" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M60,265 L98,265 A38,38 0 0 0 76.1,230.6 Z" fill="var(--red)" fill-opacity="0.5"/><path d="M155.9,59.3 L139.9,93.7 A38,38 0 0 0 177.7,90.4 Z" fill="var(--blue2)" fill-opacity="0.5"/><path d="M300,265 L282.8,240.4 A30,30 0 0 0 270,265 Z" fill="currentColor" fill-opacity="0.25"/><path d="M346,265 A46,46 0 0 0 273.6,227.3" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M354,265 A54,54 0 0 0 269,220.8" fill="none" stroke="var(--blue2)" stroke-width="3"/><polygon points="60,265 155.9,59.3 300,265" fill="none" stroke="currentColor" stroke-width="2"/><text x="80.2" y="252.1" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">1</text><text x="158.2" y="85.2" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">2</text><text x="282.3" y="255.8" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">3</text><text x="335.1" y="197.6" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">4</text><text x="44.6" y="274.4" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">A</text><text x="155.9" y="41.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">B</text><text x="296" y="287" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">C</text><text x="520" y="287" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">D</text><text x="420" y="60" fill="currentColor" font-size="18" text-anchor="middle">∠4 = ∠1 + ∠2</text></svg><figcaption>$\angle 4$ — $C$ uchidagi tashqi burchak. U $C$ ga qo'shni bo'lmagan ikki ichki burchak — $\angle 1$ va $\angle 2$ yig'indisiga teng.</figcaption></figure>
<div class="box rule"><b>Teorema (tashqi burchak xossasi).</b> Uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchakning yig'indisiga teng: $$\angle 4 = \angle 1 + \angle 2.$$</div>
<div class="box ex"><b>Isbot.</b>
<ol class="steps"><li>Qo'shni burchaklar xossasiga ko'ra: $\angle 3 + \angle 4 = 180^\circ$.</li><li>Uchburchak burchaklari yig'indisi haqidagi teoremaga ko'ra: $\angle 1 + \angle 2 + \angle 3 = 180^\circ$.</li><li>Ikkala tenglikning o'ng tomoni bir xil, demak $\angle 1 + \angle 2 + \angle 3 = \angle 3 + \angle 4$.</li><li>Ikki tomondan $\angle 3$ ni olib tashlasak: $\angle 1 + \angle 2 = \angle 4$.</li></ol>
<p><b>Teorema isbotlandi.</b></p></div>
<div class="box rule"><b>Natija.</b> Uchburchakning tashqi burchagi unga qo'shni bo'lmagan har bir ichki burchakdan katta. (Chunki $\angle 4 = \angle 1 + \angle 2$, ikkala qo'shiluvchi ham musbat.)</div>
<div class="box ex"><b>7-misol.</b> $\triangle ABC$ da $\angle A = 55^\circ$, $\angle B = 65^\circ$. $C$ uchidagi tashqi burchakni toping.
<ol class="steps"><li>1-usul: tashqi burchak $= \angle A + \angle B = 55^\circ + 65^\circ = 120^\circ$.</li><li>2-usul (tekshiruv): $\angle C = 180^\circ - 120^\circ = 60^\circ$, tashqi burchak $= 180^\circ - 60^\circ = 120^\circ$.</li></ol>
<p><b>Javob:</b> $120^\circ$.</p></div>
<div class="box ex"><b>8-misol.</b> Uchburchakning ikki tashqi burchagi $120^\circ$ va $135^\circ$. Ichki burchaklarini toping.
<ol class="steps"><li>Mos ichki burchaklar: $180^\circ - 120^\circ = 60^\circ$ va $180^\circ - 135^\circ = 45^\circ$.</li><li>Uchinchi ichki burchak: $180^\circ - (60^\circ + 45^\circ) = 75^\circ$.</li></ol>
<p><b>Javob:</b> $60^\circ$, $45^\circ$, $75^\circ$.</p></div>
<p>Har bir uchdan bittadan tashqi burchak olsak, ularning yig'indisi nechaga teng? Har bir uchda «ichki + tashqi» $= 180^\circ$, uchta uchda $3 \cdot 180^\circ = 540^\circ$. Bundan ichki burchaklar yig'indisi $180^\circ$ ni ayirsak:</p>
<div class="box rule"><b>Qoida.</b> Uchburchakning (har bir uchidan bittadan olingan) tashqi burchaklari yig'indisi $540^\circ - 180^\circ = 360^\circ$.</div>
<div class="box fact"><b>Hayotda.</b> Uchburchak shaklidagi yo'l bo'ylab yurgan velosipedchi har bir burilishda aynan tashqi burchakka buriladi. Uch burilishdan keyin u yana avvalgi yo'nalishga qaytadi — ya'ni to'liq bir marta, $360^\circ$ ga aylanib chiqadi. Tashqi burchaklar yig'indisining $360^\circ$ ekani shu bilan ham tushuntiriladi.</div>

<h3>To'rtburchak va boshqa ko'pburchaklar: uchburchakka bo'lamiz</h3>
<p>Teorema faqat uchburchak uchun emas, boshqa ko'pburchaklar uchun ham kalit vazifasini bajaradi. Ixtiyoriy (qavariq) $ABCD$ to'rtburchakni olaylik. $AC$ diagonalni o'tkazsak, u ikkita uchburchakka — $ABC$ va $ACD$ ga bo'linadi. To'rtburchakning burchaklari aynan shu ikki uchburchak burchaklaridan tashkil topadi ($\angle A$ va $\angle C$ ikki bo'lakka ajraladi).</p>
<figure class="fig"><svg viewBox="0 0 590 280" role="img" aria-label="ABCD to'rtburchak AC diagonal bilan ikki uchburchakka bo'lingan"><polygon points="70,220 170,50 470,80" fill="var(--red)" fill-opacity="0.18"/><polygon points="70,220 470,80 520,240" fill="var(--blue2)" fill-opacity="0.2"/><polygon points="70,220 170,50 470,80 520,240" fill="none" stroke="currentColor" stroke-width="2"/><line x1="70" y1="220" x2="470" y2="80" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/><text x="52.8" y="225.3" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">A</text><text x="155.3" y="39.6" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">B</text><text x="486.6" y="73.1" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">C</text><text x="536.5" y="247.2" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">D</text><text x="236.7" y="116.7" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">180°</text><text x="353.3" y="180" fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">180°</text><text x="295" y="272" fill="var(--red)" font-size="18" text-anchor="middle">180° + 180° = 360°</text></svg><figcaption>Diagonal to'rtburchakni ikki uchburchakka bo'ladi: burchaklar yig'indisi $2 \cdot 180^\circ = 360^\circ$.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> To'rtburchak burchaklari yig'indisi $360^\circ$ ga teng.</div>
<p>Xuddi shunday, beshburchakni bir uchidan chiqqan ikki diagonal uchta uchburchakka bo'ladi: yig'indi $3 \cdot 180^\circ = 540^\circ$. Umuman, $n$ burchakli qavariq ko'pburchak $n - 2$ ta uchburchakka bo'linadi:</p>
<table class="tbl">
<tr><th>Ko'pburchak</th><th>Uchburchaklar soni</th><th>Burchaklar yig'indisi</th></tr>
<tr><td>Uchburchak</td><td>1</td><td>$180^\circ$</td></tr>
<tr><td>To'rtburchak</td><td>2</td><td>$360^\circ$</td></tr>
<tr><td>Beshburchak</td><td>3</td><td>$540^\circ$</td></tr>
<tr><td>Oltiburchak</td><td>4</td><td>$720^\circ$</td></tr>
<tr><td>$n$-burchak</td><td>$n - 2$</td><td>$(n - 2) \cdot 180^\circ$</td></tr>
</table>
<div class="box ex"><b>9-misol.</b> To'rtburchakning uchta burchagi $80^\circ$, $95^\circ$ va $110^\circ$. To'rtinchi burchakni toping.
<ol class="steps"><li>Uchta burchak yig'indisi: $80^\circ + 95^\circ + 110^\circ = 285^\circ$.</li><li>To'rtinchi burchak: $360^\circ - 285^\circ = 75^\circ$.</li></ol>
<p><b>Javob:</b> $75^\circ$.</p></div>

<h3>Murakkabroq chizmalar: bir nechta uchburchak birga</h3>
<p>Ko'p masalalarda chizmada bir nechta uchburchak bo'ladi va ular vertikal, qo'shni burchaklar yoki bissektrisa orqali bog'langan. Bunday paytda zanjir bo'ylab yuramiz: avval topish oson bo'lgan burchakni topamiz, so'ng undan keyingisini.</p>
<div class="box ex"><b>10-misol.</b> $ABC$ uchburchakda $AB = BC$ va $\angle A = 40^\circ$. $BC$ tomonning $C$ dan keyingi davomida $D$ nuqta, $AC$ tomonning $C$ dan keyingi davomida $E$ nuqta olingan, bunda $DC = DE$. $\angle CDE$ ni toping.
<ol class="steps"><li>$AB = BC$ bo'lgani uchun asosidagi burchaklar teng: $\angle ACB = \angle A = 40^\circ$.</li><li>$\angle DCE$ va $\angle ACB$ — vertikal burchaklar ($CD$ nur $CB$ ning davomi, $CE$ nur $CA$ ning davomi), demak $\angle DCE = 40^\circ$.</li><li>$\triangle CDE$ da $DC = DE$, shuning uchun $\angle DEC = \angle DCE = 40^\circ$.</li><li>$\angle CDE = 180^\circ - 40^\circ - 40^\circ = 100^\circ$.</li></ol>
<p><b>Javob:</b> $100^\circ$.</p></div>
<div class="box ex"><b>11-misol.</b> $\triangle ABC$ da $\angle A = 70^\circ$, $\angle B = 50^\circ$, $CD$ — $C$ burchakning bissektrisasi ($D$ nuqta $AB$ da). $\angle ADC$ ni toping.
<ol class="steps"><li>$\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ$.</li><li>Bissektrisa burchakni teng ikkiga bo'ladi: $\angle ACD = 30^\circ$.</li><li>$\triangle ADC$ da: $\angle ADC = 180^\circ - 70^\circ - 30^\circ = 80^\circ$.</li></ol>
<p><b>Javob:</b> $80^\circ$. (Qo'shni $\angle BDC = 180^\circ - 80^\circ = 100^\circ$; tekshiring: $\triangle BDC$ da $50^\circ + 30^\circ + 100^\circ = 180^\circ$.)</p></div>

<h3>Tarix va qiziqarli faktlar</h3>
<div class="box fact"><b>Tarixdan.</b> Uchburchak burchaklari yig'indisi haqidagi teoremani qadimgi yunon matematiklari — Pifagor maktabi vakillari bilgan deb hisoblanadi. Evklid o'zining mashhur «Negizlar» (miloddan avvalgi III asr) asarining I kitobidagi 32-jumlada uni aynan bugungi kabi — parallel to'g'ri chiziq va tashqi burchak yordamida isbotlagan. O'rta asrlarda Sharq olimlari, jumladan Umar Xayyom va Nosiriddin Tusiy, Evklidning parallellik haqidagi postulatini chuqur tahlil qilishgan — bu teorema aynan shu postulatga tayanadi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Shar sirtida (masalan, Yer globusida) chizilgan «uchburchak»ning burchaklari yig'indisi $180^\circ$ dan <b>katta</b>! Shimoliy qutbdan ekvatorga ikkita meridian bo'ylab tushib, ular orasini ekvator bilan tutashtirsak, uchburchakning ekvatordagi ikkala burchagi $90^\circ$ dan bo'ladi. Bu tekislik geometriyasining emas, sferik geometriyaning qonuni. Bizning teoremamiz tekislikdagi uchburchaklar uchun to'g'ri.</div>
<div class="box fact"><b>Hayotda.</b> Tom yopishda, ko'priklar fermasida, velosiped ramasida uchburchaklar ishlatiladi. Muhandis tomning qiyalik burchagini bilsa, tepa burchakni darhol hisoblaydi: masalan, teng yonli tomning qiyaliklari gorizont bilan $35^\circ$ hosil qilsa, tepadagi burchak $180^\circ - 2 \cdot 35^\circ = 110^\circ$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Tashqi burchakni topishda uni uchala ichki burchak bilan bog'lash. Tashqi burchak faqat unga <b>qo'shni bo'lmagan</b> ikki ichki burchak yig'indisiga teng. Masalan, $\angle A = 50^\circ$, $\angle B = 60^\circ$ bo'lsa, $C$ dagi tashqi burchak $110^\circ$, $A$ dagi tashqi burchak esa $180^\circ - 50^\circ = 130^\circ$ (bu $60^\circ + 70^\circ$ ga teng).</div>

<h3>Xulosa</h3>
<ul>
<li>Har qanday uchburchakda $\angle A + \angle B + \angle C = 180^\circ$. Isbot: bir uchdan qarshi tomonga parallel to'g'ri chiziq va ichki almashinuvchi burchaklar.</li>
<li>Uchinchi burchak: $\angle C = 180^\circ - (\angle A + \angle B)$.</li>
<li>Uchburchakning kamida ikki burchagi o'tkir; to'g'ri yoki o'tmas burchak ko'pi bilan bitta.</li>
<li>Teng tomonli uchburchak burchaklari $60^\circ$ dan; to'g'ri burchakli uchburchakning o'tkir burchaklari yig'indisi $90^\circ$.</li>
<li>Nisbat $a : b : c$ berilsa: bir qism $= 180^\circ : (a + b + c)$.</li>
<li>Uchta burchak uchburchak hosil qiladi $\iff$ har biri musbat va yig'indisi aynan $180^\circ$.</li>
<li>Tashqi burchak $= 180^\circ -$ qo'shni ichki burchak $=$ qo'shni bo'lmagan ikki ichki burchak yig'indisi. Tashqi burchaklar yig'indisi $360^\circ$.</li>
<li>To'rtburchak burchaklari yig'indisi $360^\circ$, $n$-burchakniki $(n - 2) \cdot 180^\circ$.</li>
</ul>
`,
  classwork: [
    { q: String.raw`$\triangle ABC$ da $\angle A = 48^\circ$, $\angle B = 67^\circ$. $\angle C$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle A + \angle B = 48^\circ + 67^\circ = 115^\circ$.</li><li>$\angle C = 180^\circ - 115^\circ = 65^\circ$.</li><li>Tekshiruv: $48^\circ + 67^\circ + 65^\circ = 180^\circ$.</li></ol>`,
      a: String.raw`$65^\circ$` },
    { q: String.raw`Uchburchakning ikki burchagi: a) $60^\circ$ va $40^\circ$; b) $90^\circ$ va $45^\circ$; c) $105^\circ$ va $30^\circ$. Har bir holda uchinchi burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>a) $180^\circ - (60^\circ + 40^\circ) = 80^\circ$.</li><li>b) $180^\circ - (90^\circ + 45^\circ) = 45^\circ$ — teng yonli to'g'ri burchakli uchburchak.</li><li>c) $180^\circ - (105^\circ + 30^\circ) = 45^\circ$.</li></ol>`,
      a: String.raw`a) $80^\circ$; b) $45^\circ$; c) $45^\circ$` },
    { q: String.raw`Quyidagi burchaklar bilan uchburchak mavjudmi? a) $5^\circ$, $55^\circ$, $120^\circ$; b) $46^\circ$, $150^\circ$, $4^\circ$; c) $25^\circ$, $35^\circ$, $100^\circ$.`,
      steps: String.raw`<ol class="steps"><li>a) $5 + 55 + 120 = 180$ — mavjud (o'tmas burchakli).</li><li>b) $46 + 150 + 4 = 200 \neq 180$ — mavjud emas.</li><li>c) $25 + 35 + 100 = 160 \neq 180$ — mavjud emas.</li></ol><p>Yig'indi aynan $180^\circ$ bo'lishi kerak — kam ham, ko'p ham bo'lmaydi.</p>`,
      a: String.raw`a) ha; b) yo'q; c) yo'q` },
    { q: String.raw`Uchburchak ichki burchaklari $2 : 3 : 7$ kabi nisbatda. Burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Burchaklar $2x$, $3x$, $7x$.</li><li>$12x = 180^\circ$, $x = 15^\circ$.</li><li>$30^\circ$, $45^\circ$, $105^\circ$; tekshiruv: yig'indi $180^\circ$.</li></ol>`,
      a: String.raw`$30^\circ$, $45^\circ$, $105^\circ$` },
    { q: String.raw`Teng yonli uchburchakning bir burchagi $50^\circ$. Qolgan ikki burchagini toping (barcha hollarni ko'rib chiqing).`,
      steps: String.raw`<ol class="steps"><li>$50^\circ$ uchidagi burchak bo'lsa: asosdagilar $(180^\circ - 50^\circ) : 2 = 65^\circ$ dan.</li><li>$50^\circ$ asosdagi burchak bo'lsa: ikkinchisi ham $50^\circ$, uchidagi $180^\circ - 100^\circ = 80^\circ$.</li></ol>`,
      a: String.raw`$65^\circ$ va $65^\circ$, yoki $50^\circ$ va $80^\circ$` },
    { q: String.raw`$\triangle ABC$ da $\angle A = 55^\circ$, $\angle B = 65^\circ$. $C$ uchidagi tashqi burchakni ikki usulda toping.`,
      steps: String.raw`<ol class="steps"><li>Tashqi burchak xossasi: $55^\circ + 65^\circ = 120^\circ$.</li><li>Tekshiruv: $\angle C = 180^\circ - 120^\circ = 60^\circ$, tashqi burchak $180^\circ - 60^\circ = 120^\circ$.</li></ol>`,
      a: String.raw`$120^\circ$` },
    { q: String.raw`Uchburchakning ikki tashqi burchagi $120^\circ$ va $135^\circ$. Uning ichki burchaklarini toping.`,
      steps: String.raw`<ol class="steps"><li>Mos ichki burchaklar: $180^\circ - 120^\circ = 60^\circ$, $180^\circ - 135^\circ = 45^\circ$.</li><li>Uchinchisi: $180^\circ - 105^\circ = 75^\circ$.</li></ol>`,
      a: String.raw`$60^\circ$, $45^\circ$, $75^\circ$` },
    { q: String.raw`$\triangle ABC$ da $\angle A + \angle B = 130^\circ$ va $\angle A + \angle C = 120^\circ$. Uchburchakning burchaklarini toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle C = 180^\circ - (\angle A + \angle B) = 180^\circ - 130^\circ = 50^\circ$.</li><li>$\angle B = 180^\circ - (\angle A + \angle C) = 180^\circ - 120^\circ = 60^\circ$.</li><li>$\angle A = 130^\circ - 60^\circ = 70^\circ$. Tekshiruv: $70 + 60 + 50 = 180$.</li></ol>`,
      a: String.raw`$\angle A = 70^\circ$, $\angle B = 60^\circ$, $\angle C = 50^\circ$` },
    { q: String.raw`$ABC$ uchburchakda $AB = BC$, $\angle A = 40^\circ$. $BC$ ning $C$ dan keyingi davomida $D$, $AC$ ning $C$ dan keyingi davomida $E$ nuqta olingan va $DC = DE$. $\angle CDE$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AB = BC$ dan $\angle ACB = \angle A = 40^\circ$.</li><li>$\angle DCE = \angle ACB = 40^\circ$ (vertikal burchaklar).</li><li>$DC = DE$ dan $\angle DEC = \angle DCE = 40^\circ$.</li><li>$\angle CDE = 180^\circ - 80^\circ = 100^\circ$.</li></ol>`,
      a: String.raw`$100^\circ$` },
    { q: String.raw`$\triangle ABC$ da $\angle A = 70^\circ$, $\angle B = 50^\circ$, $CD$ — bissektrisa ($D \in AB$). $\angle ADC$ va $\angle BDC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle C = 180^\circ - 120^\circ = 60^\circ$, $\angle ACD = \angle BCD = 30^\circ$.</li><li>$\triangle ADC$: $\angle ADC = 180^\circ - 70^\circ - 30^\circ = 80^\circ$.</li><li>$\angle BDC = 180^\circ - 80^\circ = 100^\circ$ (qo'shni burchaklar). Tekshiruv: $50 + 30 + 100 = 180$.</li></ol>`,
      a: String.raw`$\angle ADC = 80^\circ$, $\angle BDC = 100^\circ$` },
    { q: String.raw`To'rtburchakning burchaklari yig'indisi $360^\circ$ ekanini isbotlang va uchta burchagi $80^\circ$, $95^\circ$, $110^\circ$ bo'lsa, to'rtinchisini toping.`,
      steps: String.raw`<ol class="steps"><li>$AC$ diagonal $ABCD$ ni $\triangle ABC$ va $\triangle ACD$ ga bo'ladi.</li><li>To'rtburchak burchaklari shu ikki uchburchak burchaklaridan iborat: $180^\circ + 180^\circ = 360^\circ$.</li><li>To'rtinchi burchak: $360^\circ - (80^\circ + 95^\circ + 110^\circ) = 360^\circ - 285^\circ = 75^\circ$.</li></ol>`,
      a: String.raw`$75^\circ$` },
    { q: String.raw`Uyning tomi kesimda teng yonli uchburchak shaklida, tepadagi burchagi $120^\circ$. Tomning har bir qiyaligi gorizontal shift bilan qanday burchak hosil qiladi?`,
      steps: String.raw`<ol class="steps"><li>Shift — uchburchakning asosi, qiyaliklar — yon tomonlari.</li><li>Asosdagi burchaklar teng: $(180^\circ - 120^\circ) : 2 = 30^\circ$.</li></ol>`,
      a: String.raw`$30^\circ$` }
  ],
  homework: [
    { q: String.raw`$\triangle ABC$ da $\angle A = 60^\circ$, $\angle B = 40^\circ$. $\angle C$ ni toping (javobni gradusda, faqat son).`, a: ["80"], hint: String.raw`$\angle C = 180^\circ - (\angle A + \angle B)$.` },
    { q: String.raw`Uchburchakning ikki burchagi $70^\circ$ va $85^\circ$. Uchinchi burchagini toping (gradusda).`, a: ["25"] },
    { q: String.raw`Uchburchak ikki burchagining yig'indisi $78^\circ$. Uchinchi burchagini toping (gradusda).`, a: ["102"] },
    { q: String.raw`Teng tomonli uchburchakning bitta burchagini toping (gradusda).`, a: ["60"] },
    { q: String.raw`Teng yonli to'g'ri burchakli uchburchakning o'tkir burchagini toping (gradusda).`, a: ["45"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir o'tkir burchagi $38^\circ$. Ikkinchi o'tkir burchagini toping (gradusda).`, a: ["52"] },
    { q: String.raw`Teng yonli uchburchakning uchidagi burchagi $50^\circ$. Asosidagi burchagini toping (gradusda).`, a: ["65"] },
    { q: String.raw`Teng yonli uchburchakning asosidagi burchagi $50^\circ$. Uchidagi burchagini toping (gradusda).`, a: ["80"] },
    { q: String.raw`Teng yonli uchburchakning bir burchagi $105^\circ$. Asosidagi burchagini toping (gradusda; o'nli kasr bo'lsa, masalan 12,5 ko'rinishida yozing).`, a: ["37.5", "37,5"], hint: String.raw`$105^\circ$ asosdagi burchak bo'la oladimi?` },
    { q: String.raw`Uchburchakning burchaklari $5 : 6 : 7$ kabi nisbatda. Eng kichik burchagini toping (gradusda).`, a: ["50"], hint: String.raw`Bir qism $= 180^\circ : (5 + 6 + 7)$.` },
    { q: String.raw`Uchburchak shaklidagi yelkanning burchaklari $2 : 3 : 4$ kabi nisbatda. Yelkanning eng katta burchagini toping (gradusda).`, a: ["80"] },
    { q: String.raw`Uchburchakning burchaklari $x$, $2x$ va $3x + 30^\circ$ ga teng. $x$ ni toping (gradusda).`, a: ["25"] },
    { q: String.raw`Uchburchakning bir burchagi ikkinchisidan 2 marta katta, uchinchisi esa eng kichigidan $20^\circ$ ga katta. Eng katta burchakni toping (gradusda).`, a: ["80"] },
    { q: String.raw`Uchburchak ikki burchagining nisbati $5 : 9$ kabi, uchinchi burchagi shu ikkisining kichigidan $10^\circ$ ga kichik. Eng katta burchakni toping (gradusda).`, a: ["90"], hint: String.raw`Burchaklar $5x$, $9x$ va $5x - 10^\circ$.` },
    { q: String.raw`$\triangle ABC$ da $\angle A + \angle B = 110^\circ$ va $\angle B + \angle C = 100^\circ$. $\angle B$ ni toping (gradusda).`, a: ["30"], hint: String.raw`Avval $\angle C$ va $\angle A$ ni toping.` },
    { q: String.raw`Burchaklari $46^\circ$, $150^\circ$ va $4^\circ$ bo'lgan uchburchak mavjudmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Uchburchakning ikkita burchagi to'g'ri burchak bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Uchburchakning eng ko'pi bilan nechta tashqi burchagi o'tkir bo'lishi mumkin? (son bilan yozing)`, a: ["1", "bitta"], hint: String.raw`Tashqi burchak o'tkir bo'lsa, unga qo'shni ichki burchak qanday bo'ladi?` },
    { q: String.raw`$\triangle ABC$ da $\angle A = 55^\circ$, $\angle B = 75^\circ$. $C$ uchidagi tashqi burchakni toping (gradusda).`, a: ["130"] },
    { q: String.raw`Uchburchakning $C$ uchidagi tashqi burchagi $130^\circ$, $\angle A = 50^\circ$. $\angle B$ ni toping (gradusda).`, a: ["80"] },
    { q: String.raw`Uchburchakning ichki burchaklaridan biri $30^\circ$, boshqa bir uchidagi tashqi burchagi $60^\circ$. Uchburchakning eng katta ichki burchagini toping (gradusda).`, a: ["120"] },
    { q: String.raw`Uchburchakning $108^\circ$ li tashqi burchagiga qo'shni bo'lmagan ikki ichki burchagi $5 : 4$ kabi nisbatda. Ulardan kattasini toping (gradusda).`, a: ["60"] },
    { q: String.raw`$ABC$ uchburchakda $AB = BC$, $\angle A = 70^\circ$. $B$ uchidagi tashqi burchakni toping (gradusda).`, a: ["140"] },
    { q: String.raw`$\triangle ABC$ da $\angle A = 60^\circ$, $\angle B = 80^\circ$, $CD$ — $C$ burchakning bissektrisasi ($D$ nuqta $AB$ tomonda). $\angle ADC$ ni toping (gradusda).`, a: ["100"] },
    { q: String.raw`$\triangle ABC$ da $\angle A = 70^\circ$, $BH$ — balandlik ($H$ nuqta $AC$ tomonda). $\angle ABH$ ni toping (gradusda).`, a: ["20"], hint: String.raw`$\triangle ABH$ da $\angle AHB = 90^\circ$.` },
    { q: String.raw`To'rtburchakning uchta burchagi $80^\circ$, $95^\circ$ va $110^\circ$. To'rtinchi burchagini toping (gradusda).`, a: ["75"] },
    { q: String.raw`Beshburchak ichki burchaklarining yig'indisini toping (gradusda).`, a: ["540"], hint: String.raw`Bir uchdan chiqqan diagonallar beshburchakni nechta uchburchakka bo'ladi?` },
    { q: String.raw`Uy tomi kesimda teng yonli uchburchak; qiyaliklari gorizontal shift bilan $35^\circ$ li burchak hosil qiladi. Tomning tepasidagi burchakni toping (gradusda).`, a: ["110"] },
    { q: String.raw`Stol chirog'ining ramasi $ABC$ uchburchak shaklida: $\angle C = 110^\circ$ va $\angle A = \angle B$. $\angle A$ ni toping (gradusda).`, a: ["35"] },
    { q: String.raw`Dengiz qirg'og'idagi $A$ va $B$ kuzatuvchilardan mayoq $M$ ko'rinadi. $\angle MAB = 48^\circ$, $\angle MBA = 67^\circ$. $AM$ va $BM$ yo'nalishlar orasidagi burchak — $\angle AMB$ ni toping (gradusda).`, a: ["65"] },
    { q: String.raw`Narvon vertikal devorga suyab qo'yilgan va yer bilan $65^\circ$ li burchak hosil qiladi. Narvon devor bilan qanday burchak hosil qiladi (gradusda)?`, a: ["25"], hint: String.raw`Devor, yer va narvon to'g'ri burchakli uchburchak hosil qiladi.` },
    { q: String.raw`Kiyim ilgich (veshalka) teng yonli uchburchak shaklida, ilgak ostidagi uchidagi burchagi $130^\circ$. Asosidagi burchaklardan birini toping (gradusda).`, a: ["25"] },
    { q: String.raw`Uchburchakli gulzorning burchaklaridan biri ikkinchisidan $3$ marta katta, uchinchisi esa $40^\circ$. Eng katta burchakni toping (gradusda).`, a: ["105"] },
    { q: String.raw`Velosipedchi uchburchak shaklidagi yo'lni aylanib chiqyapti. Ikki burilishda u $110^\circ$ va $140^\circ$ ga burildi. Uchinchi burilishda u necha gradusga buriladi?`, a: ["110"], hint: String.raw`Har bir burilish — tashqi burchak; ularning yig'indisi $360^\circ$.` },
    { q: String.raw`Quyosh nurlari yer bilan $50^\circ$ li burchak hosil qiladi. Vertikal ustun va uning soyasi uchini tutashtiruvchi nur orasidagi burchakni toping (gradusda).`, a: ["40"] },
    { q: String.raw`Uchburchakli yo'l belgisi teng tomonli uchburchak shaklida. Uning bitta tashqi burchagini toping (gradusda).`, a: ["120"] },
    { q: String.raw`$\star$ Uchburchak burchaklari $\alpha$, $\beta$, $\gamma$ uchun $\alpha = \dfrac{\beta + \gamma}{2}$. $\alpha$ ni toping (gradusda).`, a: ["60"], hint: String.raw`$\beta + \gamma = 2\alpha$ ni teoremaga qo'ying.` },
    { q: String.raw`$\star$ Uchburchakning burchaklari (gradusda) ketma-ket keladigan uchta natural son. Eng katta burchakni toping.`, a: ["61"] },
    { q: String.raw`$\star$ $ABC$ uchburchakda $AB = BC$, $\angle ABC = 50^\circ$; $AE$ va $CF$ — $A$ va $C$ burchaklarning bissektrisalari, ular $O$ nuqtada kesishadi. $\angle AOC$ ni toping (gradusda).`, a: ["115"] },
    { q: String.raw`$\star$ $\triangle ABC$ da $A$ va $B$ burchaklarning bissektrisalari $O$ nuqtada kesishadi va $\angle AOB = 125^\circ$. $\angle C$ ni toping (gradusda).`, a: ["70"], hint: String.raw`$\triangle AOB$ da $\dfrac{\angle A + \angle B}{2} = 180^\circ - 125^\circ$.` }
  ],
  test: [
    { q: String.raw`$\triangle ABC$ da $\angle A = 50^\circ$, $\angle B = 70^\circ$. $\angle C$ nechaga teng?`, o: [String.raw`$70^\circ$`, String.raw`$60^\circ$`, String.raw`$120^\circ$`, String.raw`$50^\circ$`], c: 1, e: String.raw`$180^\circ - (50^\circ + 70^\circ) = 60^\circ$. $120^\circ$ — bu ikki burchak yig'indisi, javob emas.` },
    { q: String.raw`Teng tomonli uchburchakning har bir burchagi nechaga teng?`, o: [String.raw`$90^\circ$`, String.raw`$45^\circ$`, String.raw`$180^\circ$`, String.raw`$60^\circ$`], c: 3, e: String.raw`Uchala burchak teng: $180^\circ : 3 = 60^\circ$.` },
    { q: String.raw`Qaysi uchta burchak bilan uchburchak mavjud?`, o: [String.raw`$40^\circ$, $60^\circ$, $80^\circ$`, String.raw`$50^\circ$, $60^\circ$, $80^\circ$`, String.raw`$90^\circ$, $90^\circ$, $0^\circ$`, String.raw`$30^\circ$, $40^\circ$, $100^\circ$`], c: 0, e: String.raw`Faqat $40 + 60 + 80 = 180$. Qolganlarida yig'indi $190^\circ$, $170^\circ$; $0^\circ$ li burchak esa bo'lmaydi.` },
    { q: String.raw`Teng yonli uchburchakning uchidagi burchagi $40^\circ$. Asosidagi burchagi nechaga teng?`, o: [String.raw`$40^\circ$`, String.raw`$140^\circ$`, String.raw`$70^\circ$`, String.raw`$100^\circ$`], c: 2, e: String.raw`$(180^\circ - 40^\circ) : 2 = 70^\circ$.` },
    { q: String.raw`Uchburchakning $C$ uchidagi tashqi burchagi $120^\circ$, $\angle A = 45^\circ$. $\angle B$ ni toping.`, o: [String.raw`$75^\circ$`, String.raw`$60^\circ$`, String.raw`$15^\circ$`, String.raw`$135^\circ$`], c: 0, e: String.raw`Tashqi burchak $= \angle A + \angle B$, demak $\angle B = 120^\circ - 45^\circ = 75^\circ$.` },
    { q: String.raw`Uchburchak burchaklari $1 : 3 : 5$ kabi nisbatda. Eng katta burchak nechaga teng?`, o: [String.raw`$60^\circ$`, String.raw`$90^\circ$`, String.raw`$120^\circ$`, String.raw`$100^\circ$`], c: 3, e: String.raw`Bir qism $180^\circ : 9 = 20^\circ$, eng katta burchak $5 \cdot 20^\circ = 100^\circ$.` },
    { q: String.raw`Uchburchakda eng ko'pi bilan nechta o'tmas burchak bo'lishi mumkin?`, o: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`], c: 1, e: String.raw`Ikkita o'tmas burchak yig'indisi $180^\circ$ dan katta bo'lardi. Demak, ko'pi bilan bitta.` },
    { q: String.raw`Narvon vertikal devorga suyalgan va yer bilan $70^\circ$ li burchak hosil qiladi. Narvon va devor orasidagi burchak qancha?`, o: [String.raw`$110^\circ$`, String.raw`$70^\circ$`, String.raw`$20^\circ$`, String.raw`$30^\circ$`], c: 2, e: String.raw`Devor yerga perpendikulyar: $180^\circ - 90^\circ - 70^\circ = 20^\circ$.` },
    { q: String.raw`To'rtburchakning uchta burchagi $70^\circ$, $100^\circ$ va $120^\circ$. To'rtinchi burchagi qancha?`, o: [String.raw`$70^\circ$`, String.raw`$110^\circ$`, String.raw`$90^\circ$`, String.raw`$50^\circ$`], c: 0, e: String.raw`To'rtburchak burchaklari yig'indisi $360^\circ$ (ikki uchburchak): $360^\circ - 290^\circ = 70^\circ$.` },
    { q: String.raw`Uchburchakli bog' yo'lining ikki burilishida sayyoh $100^\circ$ va $150^\circ$ ga burildi (bular tashqi burchaklar). Bog'ning eng katta ichki burchagi qancha?`, o: [String.raw`$110^\circ$`, String.raw`$100^\circ$`, String.raw`$70^\circ$`, String.raw`$80^\circ$`], c: 3, e: String.raw`Ichki burchaklar: $180 - 100 = 80$, $180 - 150 = 30$, uchinchisi $180 - 110 = 70$. Eng kattasi $80^\circ$. ($110^\circ$ — uchinchi tashqi burchak.)` }
  ],
  sources: [
    String.raw`Geometriya darsligi (G7) — 18-mavzu "Uchburchak ichki burchaklari yig'indisi": teorema, natijalar, tashqi burchak xossasi, to'rtburchak burchaklari yig'indisi, 124–130-betlar.`,
    String.raw`Evklid. "Negizlar" (Elementlar), I kitob, 32-jumla — uchburchak burchaklari yig'indisi va tashqi burchak haqidagi teorema.`,
    String.raw`A. V. Pogorelov. "Geometriya 7–9" darsligi — "Uchburchak burchaklarining yig'indisi" bo'limi.`,
    String.raw`L. S. Atanasyan va boshq. "Geometriya 7–9" darsligi — "Uchburchak burchaklarining yig'indisi" va "Tashqi burchak" mavzulari.`
  ]
};
