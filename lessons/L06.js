// 6-dars: Chamalash (taxminiy hisoblash)
export default {
  n: 6,
  title: "Chamalash (taxminiy hisoblash)",
  book: "M7, 78–86",
  goals: [
    "Bu darsdan keyin siz chamalash nima ekanini va u kundalik hayotda (do'konda, safarda, kalkulyator bilan ishlaganda) nima uchun kerakligini tushuntira olasiz.",
    "Bu darsdan keyin siz sonlarni 1 ahamiyatli raqamgacha yaxlitlab, qo'shish, ayirish, ko'paytirish va bo'lish natijalarini tez chamalay olasiz.",
    String.raw`Bu darsdan keyin siz "qulay sonlar" usuli bilan ildiz va darajalarni ham chamalay olasiz (masalan, $\sqrt{80}\approx 9$).`,
    "Bu darsdan keyin siz chamalangan qiymat aniq qiymatdan katta yoki kichik bo'lishini oldindan ayta olasiz va kalkulyator javobining ma'qulligini tekshira olasiz.",
    "Bu darsdan keyin siz Fermi masalalarini — ma'lumot kam bo'lganda katta miqdorlarni baholashni — bosqichma-bosqich yecha olasiz."
  ],
  theory: String.raw`
<h3>Chamalash — aniq javobni emas, unga yaqin va tez topiladigan javobni izlash</h3>
<p>Tasavvur qiling: siz do'kondasiz, savatchangizda to'rtta mahsulot bor, cho'ntagingizda esa 30 000 so'm. Kassaga yetib borguningizcha "pulim yetadimi?" degan savolga javob topishingiz kerak. Qog'oz ham, kalkulyator ham yo'q. Bunday paytda har bir narxni aniq qo'shib o'tirmaymiz — narxlarni <b>qulay sonlarga</b> almashtirib, xayolan tez hisoblaymiz. Mana shu ish <b>chamalash</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Chamalash</b> — sonning, o'lchovning yoki hisoblash natijasining <b>taqribiy (taxminiy) qiymatini</b> topish jarayoni. Chamalash natijasida topilgan son <b>chamalangan qiymat</b> deyiladi. Chamalangan qiymat aniq qiymatga teng bo'lishi shart emas, lekin unga <b>yetarlicha yaqin</b> bo'lishi kerak.</div>
<p>Taqribiy tenglikni yozish uchun $\approx$ belgisidan foydalanamiz. U "taxminan teng" deb o'qiladi. Masalan, $397 \cdot 21 \approx 400 \cdot 20 = 8000$ yozuvi "397 ni 21 ga ko'paytirsak, taxminan 8000 chiqadi" degani. Aniq natija $8337$, lekin ko'p vaziyatlarda "8 mingga yaqin" degan ma'lumotning o'zi yetarli.</p>
<p>Chamalash quyidagi uchta asosiy vaziyatda juda foydali:</p>
<ol>
<li><b>Oldindan bilish.</b> Do'konda xarid summasini kassaga yetmasdan bilish, safar uchun qancha pul yoki benzin kerakligini rejalash, sinfga nechta avtobus buyurtma qilishni hal qilish.</li>
<li><b>Javobni tekshirish.</b> Daftarda uzun hisob-kitob qildingiz — natija to'g'rimi? Chamalab ko'ring: agar aniq javob chamalangan qiymatdan juda uzoq bo'lsa, qayerdadir xato bor.</li>
<li><b>Kalkulyator xatosini sezish.</b> Kalkulyator o'zi xato qilmaydi, lekin biz tugmani noto'g'ri bosishimiz, vergulni unutishimiz yoki amallar tartibini buzishimiz mumkin. Chamalash bunday xatolarni bir zumda "ushlab qoladi".</li>
</ol>
<div class="box fact"><b>Hayotda.</b> Quruvchi usta devorga nechta g'isht ketishini, oshpaz to'yga necha kilogramm guruch kerakligini, haydovchi manzilga necha soatda yetib borishini — hammasi avval chamalaydi. Aniq hisobga esa keyin, kerak bo'lsagina o'tiladi.</div>

<h3>Asosiy usul — har bir sonni 1 ahamiyatli raqamgacha yaxlitlash</h3>
<p>O'tgan darsda sonlarni xona birligigacha va <b>ahamiyatli raqamlar</b> (qisqacha a.r.) sonigacha yaxlitlashni o'rgandik. Eslatib o'tamiz: sonning birinchi ahamiyatli raqami — chapdan birinchi noldan farqli raqam. Masalan, $4\,862$ da bu $4$, $0{,}0389$ da esa $3$.</p>
<div class="box rule"><b>Qoida.</b> Chamalashning eng ko'p ishlatiladigan usuli: ifodadagi <b>har bir sonni 1 ahamiyatli raqamgacha yaxlitlang</b>, so'ngra hosil bo'lgan "qulay" sonlar bilan amallarni xayolan bajaring. Yaxlitlashda keyingi raqam $5,6,7,8,9$ bo'lsa — birinchi raqamni bittaga oshiramiz, $0,1,2,3,4$ bo'lsa — o'zgartirmaymiz.</div>
<table class="tbl">
<tr><th>Son</th><th>Birinchi a.r.</th><th>Keyingi raqam</th><th>1 a.r. gacha yaxlitlangan</th></tr>
<tr><td>$4\,862$</td><td>4 (minglar)</td><td>8</td><td>$5\,000$</td></tr>
<tr><td>$387$</td><td>3 (yuzlar)</td><td>8</td><td>$400$</td></tr>
<tr><td>$61$</td><td>6 (o'nlar)</td><td>1</td><td>$60$</td></tr>
<tr><td>$9{,}8$</td><td>9 (birlar)</td><td>8</td><td>$10$</td></tr>
<tr><td>$0{,}48$</td><td>4 (o'ndan birlar)</td><td>8</td><td>$0{,}5$</td></tr>
<tr><td>$0{,}0638$</td><td>6 (yuzdan birlar)</td><td>3</td><td>$0{,}06$</td></tr>
</table>
<div class="box ex"><b>1-misol.</b> $58 + 23 + 71$ yig'indini chamalang.
<ol class="steps">
<li>Har bir sonni 1 a.r. gacha yaxlitlaymiz: $58 \approx 60$, $23 \approx 20$, $71 \approx 70$.</li>
<li>Qulay sonlarni qo'shamiz: $60 + 20 + 70 = 150$.</li>
<li>Tekshiruv uchun aniq hisob: $58 + 23 + 71 = 152$. Chamalangan qiymat juda yaqin.</li>
</ol>
<p><b>Javob:</b> $\approx 150$.</p></div>
<div class="box ex"><b>2-misol.</b> $0{,}52 \cdot 0{,}0389$ ko'paytmani chamalang.
<ol class="steps">
<li>Yaxlitlaymiz: $0{,}52 \approx 0{,}5$ (keyingi raqam 2), $0{,}0389 \approx 0{,}04$ (keyingi raqam 8).</li>
<li>Ko'paytiramiz: $0{,}5 \cdot 0{,}04 = 0{,}02$ (ya'ni $0{,}04$ ning yarmi).</li>
<li>Aniq qiymat: $0{,}020228$. Chamalash juda yaxshi chiqdi.</li>
</ol>
<p><b>Javob:</b> $\approx 0{,}02$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yaxlitlashda sonning <b>xona birligini yo'qotib qo'yish</b>. $4\,862$ ni 1 a.r. gacha yaxlitlasak $5$ emas, $5\,000$ bo'ladi! Raqamlar "0" bilan to'ldiriladi, aks holda son ming marta kichrayib ketadi. O'nli kasrda esa aksincha: $0{,}0638 \approx 0{,}06$, $0{,}6$ emas.</div>

<h3>Qo'shish va ayirishni chamalash — yaxlitlab qo'shamiz, guruhiy qiymatdan foydalanamiz</h3>
<p>Yig'indi va ayirmani chamalashda ham har bir sonni 1 a.r. gacha yaxlitlaymiz. Lekin sonlarning kattaligi juda farq qilsa, ba'zan "bir xil xonagacha" (masalan, yuzlargacha yoki minglargacha) yaxlitlash qulayroq bo'ladi.</p>
<div class="box ex"><b>3-misol.</b> $8\,213 - 3\,879$ ayirmani chamalang.
<ol class="steps">
<li>1 a.r. gacha yaxlitlaymiz: $8\,213 \approx 8\,000$, $3\,879 \approx 4\,000$.</li>
<li>Ayiramiz: $8\,000 - 4\,000 = 4\,000$.</li>
<li>Aniq qiymat: $4\,334$. Chamalash taxminan to'g'ri yo'nalishni ko'rsatdi.</li>
</ol>
<p><b>Javob:</b> $\approx 4\,000$.</p></div>
<p>Agar qo'shiluvchilar bir-biriga <b>juda yaqin</b> bo'lsa, ularning har birini bitta umumiy son — <b>guruhiy qiymat</b> bilan almashtirish mumkin. Guruhiy qiymat — berilgan sonlarning o'rtachasiga yaqin bo'lgan qulay son.</p>
<div class="box def"><b>Ta'rif.</b> <b>Guruhiy qiymat</b> — bir-biriga yaqin sonlar to'plamidagi har bir son o'rniga olinadigan, ularning o'rtachasini chamalaydigan qulay son. U holda yig'indi $\approx$ guruhiy qiymat $\times$ sonlar soni.</div>
<div class="box ex"><b>4-misol.</b> Korxonadagi 5 nafar ishchining maoshi: 3 150 000, 2 980 000, 3 040 000, 2 890 000 va 2 950 000 so'm. Jami maoshni chamalang.
<ol class="steps">
<li>Barcha maoshlar 3 000 000 so'm atrofida. Guruhiy qiymat sifatida 3 000 000 so'm olamiz.</li>
<li>Jami $\approx 3\,000\,000 \cdot 5 = 15\,000\,000$ so'm.</li>
<li>Aniq yig'indi $15\,010\,000$ so'm — farq juda kichik, chunki ba'zi sonlar oshirildi, ba'zilari kamaytirildi va xatolar bir-birini "yeb" ketdi.</li>
</ol>
<p><b>Javob:</b> $\approx 15\,000\,000$ so'm.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Guruhiy qiymat faqat sonlar bir-biriga yaqin bo'lganda yaxshi ishlaydi. $31, 32, 28, 33, 27$ uchun bu juda qulay (guruhiy qiymat $30$, yig'indi $\approx 150$), lekin $4, 15, 3, 59, 30$ uchun yaramaydi — bu sonlar bir-biridan juda farq qiladi.</div>

<h3>Ko'paytirish va bo'lishni chamalash — "qulay sonlar" usuli</h3>
<p>Ko'paytirish va bo'lishda chamalash ayniqsa foydali, chunki aniq hisoblash ko'p vaqt oladi. Asosiy g'oya: sonlarni shunday qulay sonlarga almashtirish kerakki, ular bilan amalni <b>og'zaki</b> bajarish oson bo'lsin. Ko'pincha bu 1 a.r. gacha yaxlitlangan sonlar ($400$, $20$, $0{,}5$ kabi) bo'ladi.</p>
<div class="box ex"><b>5-misol.</b> $397 \cdot 21$ ni chamalang.
<ol class="steps">
<li>Yaxlitlaymiz: $397 \approx 400$, $21 \approx 20$.</li>
<li>Ko'paytiramiz: $400 \cdot 20 = 8\,000$ (avval $4 \cdot 2 = 8$, keyin uchta nol qo'shamiz).</li>
<li>Aniq qiymat: $397 \cdot 21 = 8\,337$.</li>
</ol>
<p><b>Javob:</b> $397 \cdot 21 \approx 8\,000$.</p></div>
<figure class="fig"><svg viewBox="0 0 640 150" role="img" aria-label="Sonlar o'qida 397 ko'paytirilgan 21 ning chamalangan qiymati 8000 va aniq qiymati 8337">
<line x1="30" y1="80" x2="615" y2="80" stroke="currentColor" stroke-width="2"/>
<polygon points="615,74 627,80 615,86" fill="currentColor"/>
<line x1="40" y1="72" x2="40" y2="88" stroke="currentColor"/>
<line x1="110" y1="74" x2="110" y2="86" stroke="currentColor"/>
<line x1="180" y1="72" x2="180" y2="88" stroke="currentColor"/>
<line x1="250" y1="74" x2="250" y2="86" stroke="currentColor"/>
<line x1="320" y1="72" x2="320" y2="88" stroke="currentColor"/>
<line x1="390" y1="74" x2="390" y2="86" stroke="currentColor"/>
<line x1="460" y1="72" x2="460" y2="88" stroke="currentColor"/>
<line x1="530" y1="74" x2="530" y2="86" stroke="currentColor"/>
<line x1="600" y1="72" x2="600" y2="88" stroke="currentColor"/>
<text x="40" y="110" fill="currentColor" font-size="14" text-anchor="middle">7800</text>
<text x="180" y="110" fill="currentColor" font-size="14" text-anchor="middle">8000</text>
<text x="320" y="110" fill="currentColor" font-size="14" text-anchor="middle">8200</text>
<text x="460" y="110" fill="currentColor" font-size="14" text-anchor="middle">8400</text>
<text x="600" y="110" fill="currentColor" font-size="14" text-anchor="middle">8600</text>
<circle cx="180" cy="80" r="8" fill="var(--blue2)"/>
<circle cx="416" cy="80" r="8" fill="var(--red)"/>
<line x1="180" y1="56" x2="416" y2="56" stroke="var(--line)" stroke-width="2"/>
<line x1="180" y1="50" x2="180" y2="62" stroke="var(--line)" stroke-width="2"/>
<line x1="416" y1="50" x2="416" y2="62" stroke="var(--line)" stroke-width="2"/>
<text x="298" y="46" fill="currentColor" font-size="14" text-anchor="middle">farq: 337</text>
<text x="180" y="30" fill="var(--blue2)" font-size="15" text-anchor="middle">chamalangan: 8000</text>
<text x="450" y="30" fill="var(--red)" font-size="15" text-anchor="middle">aniq: 8337</text>
<text x="320" y="138" fill="currentColor" font-size="14" text-anchor="middle">397 · 21 ≈ 400 · 20</text>
</svg><figcaption>Chamalangan qiymat (ko'k) aniq qiymatdan (qizil) atigi 337 ga farq qiladi — bu 8337 ning taxminan 4 foizi.</figcaption></figure>
<p>Bo'lishda ham xuddi shunday ish qilamiz. Ba'zan esa 1 a.r. gacha yaxlitlash o'rniga <b>bo'linadigan qulay son</b> tanlash yaxshiroq: masalan, $4\,870 : 7$ ni chamalashda $4\,870 \approx 4\,900$ olamiz, chunki $49$ soni $7$ ga bo'linadi: $4\,900 : 7 = 700$.</p>
<div class="box ex"><b>6-misol.</b> $7\,912 : 41$ ni chamalang.
<ol class="steps">
<li>Yaxlitlaymiz: $7\,912 \approx 8\,000$, $41 \approx 40$.</li>
<li>Bo'lamiz: $8\,000 : 40 = 800 : 4 = 200$.</li>
<li>Aniq qiymat: $7\,912 : 41 \approx 192{,}98$.</li>
</ol>
<p><b>Javob:</b> $\approx 200$.</p></div>
<div class="box ex"><b>7-misol.</b> $4\,120 : 0{,}19$ ni chamalang.
<ol class="steps">
<li>Yaxlitlaymiz: $4\,120 \approx 4\,000$, $0{,}19 \approx 0{,}2$.</li>
<li>$0{,}2$ ga bo'lish — $5$ ga ko'paytirish demak (chunki $0{,}2 = \frac{1}{5}$): $4\,000 \cdot 5 = 20\,000$.</li>
<li>Aniq qiymat taxminan $21\,684$. Bo'luvchi 1 dan kichik bo'lgani uchun natija bo'linuvchidan <b>katta</b> chiqdi — bu ham o'ziga xos tekshiruv.</li>
</ol>
<p><b>Javob:</b> $\approx 20\,000$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "1 dan kichik songa bo'lsak, natija kichrayadi" deb o'ylash. Aslida aksincha: $10 : 0{,}5 = 20$. Musbat sonni 1 dan kichik musbat songa bo'lsak, natija <b>kattalashadi</b>, 1 dan kichik songa ko'paytirsak — <b>kichrayadi</b>.</div>

<h3>Chamalangan qiymat katta yoki kichik — buni oldindan bilish mumkin</h3>
<p>Ba'zan "taxminan qancha?" emas, balki "<b>yetadimi?</b>", "<b>oshadimi?</b>" degan savolga javob kerak. Bunda chamalangan qiymat aniq qiymatdan katta yoki kichik ekanini bilish juda muhim. Buni har bir son <b>ko'pi bilan</b> (oshirib) yoki <b>kami bilan</b> (kamaytirib) yaxlitlanganiga qarab aniqlaymiz. Quyidagi qoidalar barcha sonlar musbat bo'lganda o'rinli.</p>
<table class="tbl">
<tr><th>Amal</th><th>Chamalangan natija aniqdan <b>katta</b>, agar…</th><th>Chamalangan natija aniqdan <b>kichik</b>, agar…</th></tr>
<tr><td>$a + b$</td><td>ikkala son ham oshirilgan</td><td>ikkala son ham kamaytirilgan</td></tr>
<tr><td>$a \cdot b$</td><td>ikkala son ham oshirilgan</td><td>ikkala son ham kamaytirilgan</td></tr>
<tr><td>$a - b$</td><td>$a$ oshirilgan, $b$ kamaytirilgan</td><td>$a$ kamaytirilgan, $b$ oshirilgan</td></tr>
<tr><td>$a : b$</td><td>$a$ oshirilgan, $b$ kamaytirilgan</td><td>$a$ kamaytirilgan, $b$ oshirilgan</td></tr>
</table>
<p>Nega ayirish va bo'lishda boshqacha? Chunki ayriluvchi yoki bo'luvchi qancha <b>kichik</b> bo'lsa, natija shuncha <b>katta</b> bo'ladi. $100 - 30 = 70$, lekin $100 - 20 = 80$; $100 : 5 = 20$, lekin $100 : 4 = 25$.</p>
<div class="box ex"><b>8-misol.</b> Gulnora onlayn do'kondan 39 500, 12 000, 139 000 va 45 000 so'mlik mahsulotlarni olmoqchi. Kamida 200 000 so'mlik xaridga yetkazib berish bepul. U bepul yetkazib berishdan foydalana oladimi?
<ol class="steps">
<li>Narxlarni <b>kami bilan</b> o'n minglargacha yaxlitlaymiz: $30\,000$, $10\,000$, $130\,000$, $40\,000$.</li>
<li>Chamalangan yig'indi: $30\,000 + 10\,000 + 130\,000 + 40\,000 = 210\,000$ so'm.</li>
<li>Hamma sonlar kamaytirilgan, demak aniq yig'indi $210\,000$ dan ham <b>katta</b>. Bu esa $200\,000$ dan aniq ko'p.</li>
</ol>
<p><b>Javob:</b> ha, foydalana oladi (aniq summa 235 500 so'm).</p></div>
<div class="box ex"><b>9-misol.</b> Ish beruvchi 194 nafar ishchini kinoga taklif qildi. Chipta narxi 9 800 so'm. 2 000 000 so'm barcha chiptalarga yetadimi?
<ol class="steps">
<li>Ikkala sonni <b>ko'pi bilan</b> yaxlitlaymiz: $194 \approx 200$, $9\,800 \approx 10\,000$.</li>
<li>Chamalangan narx: $200 \cdot 10\,000 = 2\,000\,000$ so'm.</li>
<li>Ikkala ko'paytuvchi oshirilgan, demak aniq narx $2\,000\,000$ dan <b>kichik</b>. Pul yetadi.</li>
</ol>
<p><b>Javob:</b> ha, yetadi (aniq narx 1 901 200 so'm).</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bir son oshirilib, boshqasi kamaytirilgan bo'lsa (masalan, $48 + 31 \approx 50 + 30$), chamalangan natija katta yoki kichik ekanini <b>oldindan aytib bo'lmaydi</b>. Bunday holda "yetadimi?" savoliga javob berish uchun yaxlitlashni boshqacha tanlash (hammasini bir tomonga) yoki aniq hisoblash kerak.</div>
<div class="box tip"><b>Eslab qoling.</b> "Pul yetadimi?" degan savolga ishonchli javob uchun narxlarni <b>ko'pi bilan</b> yaxlitlang: agar oshirilgan summa ham yetsa — aniq summa albatta yetadi. "Chegara oshadimi?" savolida esa <b>kami bilan</b> yaxlitlang: kamaytirilgan summa ham chegaradan oshsa — aniq summa albatta oshadi.</div>

<h3>Ildiz va darajalarni chamalash — to'liq kvadrat va kublarga tayanamiz</h3>
<p>$\sqrt{80}$ ni kalkulyatorsiz aniq topa olmaymiz, lekin uni chamalash oson. Buning uchun <b>to'liq kvadratlarni</b> — butun sonlarning kvadratlarini — yoddan bilish kerak.</p>
<table class="tbl">
<tr><th>$n$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
<tr><th>$n^2$</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr>
<tr><th>$n^3$</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td><td></td><td></td></tr>
</table>
<div class="box rule"><b>Qoida.</b> $\sqrt{a}$ ni chamalash uchun $a$ ga eng yaqin to'liq kvadratni toping. Agar $m^2 < a < (m+1)^2$ bo'lsa, $m < \sqrt{a} < m+1$. Qaysi biriga yaqinroq ekanini $a$ qaysi kvadratga yaqinroq ekaniga qarab chamalaymiz. Kub ildiz uchun ham xuddi shunday, faqat to'liq kublardan foydalanamiz.</div>
<div class="box ex"><b>10-misol.</b> $\sqrt{80}$ ni chamalang.
<ol class="steps">
<li>$80$ ga yaqin to'liq kvadratlar: $64 = 8^2$ va $81 = 9^2$.</li>
<li>$64 < 80 < 81$, demak $8 < \sqrt{80} < 9$.</li>
<li>$80$ soni $81$ ga juda yaqin, shuning uchun $\sqrt{80}$ ham $9$ ga juda yaqin: $\sqrt{80} \approx 9$ (aniqrog'i $8{,}944...$).</li>
</ol>
<p><b>Javob:</b> $\sqrt{80} \approx 9$.</p></div>
<figure class="fig"><svg viewBox="0 0 640 150" role="img" aria-label="Sonlar o'qida 8 va 9 orasida, 9 ga yaqin joyda ildiz 80 nuqtasi">
<line x1="25" y1="85" x2="615" y2="85" stroke="currentColor" stroke-width="2"/>
<polygon points="615,79 627,85 615,91" fill="currentColor"/>
<line x1="40" y1="76" x2="40" y2="94" stroke="currentColor"/>
<line x1="227" y1="76" x2="227" y2="94" stroke="currentColor"/>
<line x1="413" y1="76" x2="413" y2="94" stroke="currentColor"/>
<line x1="600" y1="76" x2="600" y2="94" stroke="currentColor"/>
<text x="40" y="116" fill="currentColor" font-size="16" text-anchor="middle">7</text>
<text x="227" y="116" fill="currentColor" font-size="16" text-anchor="middle">8</text>
<text x="413" y="116" fill="currentColor" font-size="16" text-anchor="middle">9</text>
<text x="600" y="116" fill="currentColor" font-size="16" text-anchor="middle">10</text>
<text x="40" y="60" fill="currentColor" font-size="13" text-anchor="middle">7² = 49</text>
<text x="227" y="60" fill="currentColor" font-size="13" text-anchor="middle">8² = 64</text>
<text x="460" y="60" fill="currentColor" font-size="13" text-anchor="middle">9² = 81</text>
<text x="600" y="60" fill="currentColor" font-size="13" text-anchor="middle">10² = 100</text>
<rect x="227" y="80" width="186" height="10" fill="var(--soft)"/>
<circle cx="403" cy="85" r="7" fill="var(--red)"/>
<line x1="403" y1="78" x2="380" y2="40" stroke="var(--red)" stroke-width="1.5"/>
<text x="350" y="32" fill="var(--red)" font-size="15" text-anchor="middle">√80 ≈ 8,94</text>
<text x="320" y="142" fill="currentColor" font-size="14" text-anchor="middle">64 &lt; 80 &lt; 81, shuning uchun 8 &lt; √80 &lt; 9</text>
</svg><figcaption>$\sqrt{80}$ soni 8 va 9 orasida yotadi va 9 ga juda yaqin, chunki 80 soni 81 ga juda yaqin.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> $\sqrt{83} : \sqrt[3]{130}$ ni chamalang.
<ol class="steps">
<li>Ildiz ostidagi sonlarni yaqin to'liq kvadrat va to'liq kubga almashtiramiz: $83 \approx 81 = 9^2$, $130 \approx 125 = 5^3$.</li>
<li>$\sqrt{81} : \sqrt[3]{125} = 9 : 5 = 1{,}8$.</li>
<li>Aniq qiymat: $1{,}7984...$ — juda yaqin.</li>
</ol>
<p><b>Javob:</b> $\approx 1{,}8$.</p></div>
<p><b>Darajalarni</b> chamalashda asosni 1 a.r. gacha yaxlitlab, keyin darajaga ko'taramiz: $6{,}92^2 \approx 7^2 = 49$ (aniq: $47{,}8864$), $2{,}1^3 \approx 2^3 = 8$ (aniq: $9{,}261$), $0{,}29^2 \approx 0{,}3^2 = 0{,}09$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Darajada yaxlitlash xatosi <b>kuchayadi</b>. $2{,}1$ ni $2$ ga almashtirish atigi $5\%$ ga yaqin xato, lekin $2{,}1^3$ ni $2^3$ ga almashtirish taxminan $14\%$ xato beradi. Shuning uchun daraja ko'rsatkichi katta bo'lsa, chamalangan qiymatga ehtiyotkorlik bilan qarang.</div>

<h3>Javob ma'qulmi? — kalkulyator xatosini chamalash bilan ushlaymiz</h3>
<p>Kalkulyatorda hisoblaganda eng ko'p uchraydigan xatolar: vergulni noto'g'ri joyga qo'yish yoki unutish, raqamlarni almashtirib terish, amallar tartibini buzish (masalan, ayirishni ko'paytirishdan oldin bajarish), noto'g'ri tugmani bosish. Bunday xatolarda javob odatda chamalangan qiymatdan <b>keskin</b> farq qiladi — 10 marta, 100 marta yoki hatto ishorasi bilan.</p>
<div class="box ex"><b>12-misol.</b> Murod $62{,}9 - 4{,}67 \cdot 18{,}62$ ni hisoblab, $542{,}0446$ javobini oldi. Javob ma'qulmi?
<ol class="steps">
<li>Har bir sonni 1 a.r. gacha yaxlitlaymiz: $62{,}9 \approx 60$, $4{,}67 \approx 5$, $18{,}62 \approx 20$.</li>
<li>Amallar tartibiga rioya qilamiz — avval ko'paytirish: $60 - 5 \cdot 20 = 60 - 100 = -40$.</li>
<li>Chamalangan qiymat manfiy son, Murodning javobi esa katta musbat son. Demak, javob <b>noto'g'ri</b>. Murod, ehtimol, avval ayirishni bajargan: $(62{,}9 - 4{,}67) \cdot 18{,}62 = 1084{,}...$ — bu ham mos kelmaydi, demak, yana boshqa tugma xatosi ham bor.</li>
<li>Aniq qiymat: $-24{,}0554$. U $-40$ ga ancha yaqin.</li>
</ol>
<p><b>Javob:</b> javob ma'qul emas, chamalangan qiymat $\approx -40$.</p></div>
<div class="box ex"><b>13-misol.</b> Kalkulyator $38{,}4 \cdot 51{,}7 = 198{,}528$ ni ko'rsatdi. Ma'qulmi?
<ol class="steps">
<li>Chamalaymiz: $38{,}4 \approx 40$, $51{,}7 \approx 50$, $40 \cdot 50 = 2\,000$.</li>
<li>Kalkulyator javobi chamalangan qiymatdan taxminan 10 marta kichik. Bu — vergul xatosining tipik belgisi (ehtimol $3{,}84$ terilgan).</li>
<li>Aniq qiymat: $1\,985{,}28$.</li>
</ol>
<p><b>Javob:</b> ma'qul emas.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Javobni tekshirishning uchta tezkor savoli: 1) <b>Ishora</b> to'g'rimi (musbat yoki manfiy)? 2) <b>Kattalik tartibi</b> to'g'rimi (o'nlar, yuzlar, minglar...)? 3) <b>Oxirgi raqam</b> mosmi? Masalan, $397 \cdot 21$ ning oxirgi raqami $7 \cdot 1 = 7$ bo'lishi kerak — $8\,337$ haqiqatan $7$ bilan tugaydi.</div>

<h3>Chamalash va aniq hisob — ular raqib emas, hamkor</h3>
<p>Chamalash aniq hisobni almashtirmaydi. Ular turli vazifani bajaradi: chamalash <b>tez</b> va <b>yo'nalish ko'rsatadi</b>, aniq hisob esa <b>ishonchli natija</b> beradi. Masalan, do'konda xarid summasini chamalaymiz, kassada esa aniq summani to'laymiz.</p>
<figure class="fig"><svg viewBox="0 0 580 280" role="img" aria-label="To'rtta mahsulot narxining aniq va chamalangan qiymatlari ustun diagrammasi">
<line x1="40" y1="220" x2="560" y2="220" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="220" x2="40" y2="40" stroke="currentColor" stroke-width="1.5"/>
<line x1="36" y1="140" x2="560" y2="140" stroke="var(--line)" stroke-dasharray="4 4"/>
<line x1="36" y1="60" x2="560" y2="60" stroke="var(--line)" stroke-dasharray="4 4"/>
<text x="32" y="144" fill="currentColor" font-size="12" text-anchor="end">4000</text>
<text x="32" y="64" fill="currentColor" font-size="12" text-anchor="end">8000</text>
<text x="32" y="224" fill="currentColor" font-size="12" text-anchor="end">0</text>
<rect x="70" y="162" width="36" height="58" fill="var(--red)"/>
<rect x="110" y="160" width="36" height="60" fill="var(--blue2)"/>
<rect x="190" y="138" width="36" height="82" fill="var(--red)"/>
<rect x="230" y="140" width="36" height="80" fill="var(--blue2)"/>
<rect x="310" y="64" width="36" height="156" fill="var(--red)"/>
<rect x="350" y="60" width="36" height="160" fill="var(--blue2)"/>
<rect x="430" y="181" width="36" height="39" fill="var(--red)"/>
<rect x="470" y="180" width="36" height="40" fill="var(--blue2)"/>
<text x="108" y="240" fill="currentColor" font-size="13" text-anchor="middle">non</text>
<text x="108" y="256" fill="currentColor" font-size="12" text-anchor="middle">2900 → 3000</text>
<text x="228" y="240" fill="currentColor" font-size="13" text-anchor="middle">sut</text>
<text x="228" y="256" fill="currentColor" font-size="12" text-anchor="middle">4100 → 4000</text>
<text x="348" y="240" fill="currentColor" font-size="13" text-anchor="middle">pishloq</text>
<text x="348" y="256" fill="currentColor" font-size="12" text-anchor="middle">7800 → 8000</text>
<text x="468" y="240" fill="currentColor" font-size="13" text-anchor="middle">olma</text>
<text x="468" y="256" fill="currentColor" font-size="12" text-anchor="middle">1950 → 2000</text>
<rect x="300" y="14" width="14" height="14" fill="var(--red)"/>
<text x="320" y="26" fill="currentColor" font-size="13">aniq narx</text>
<rect x="410" y="14" width="14" height="14" fill="var(--blue2)"/>
<text x="430" y="26" fill="currentColor" font-size="13">chamalangan</text>
<text x="50" y="26" fill="currentColor" font-size="13">Jami: 16 750 ≈ 17 000 so'm</text>
</svg><figcaption>Har bir ustun juftida aniq narx (qizil) va 1 a.r. gacha yaxlitlangan narx (ko'k) deyarli bir xil balandlikda. Jami farq atigi 250 so'm.</figcaption></figure>
<p>Chamalash qanchalik yaxshi ekanini ikki xil o'lchash mumkin:</p>
<ul>
<li><b>Farq (absolyut xatolik)</b> — aniq va chamalangan qiymat orasidagi masofa: $|8\,337 - 8\,000| = 337$.</li>
<li><b>Nisbiy xatolik</b> — bu farq aniq qiymatning qancha qismini tashkil etishi: $337 : 8\,337 \approx 0{,}04$, ya'ni taxminan $4\%$.</li>
</ul>
<p>Kundalik chamalashda $10$–$20\%$ gacha nisbiy xatolik odatda normal hisoblanadi. Muhimi — kattalik tartibi to'g'ri bo'lsin: 8 ming o'rniga 800 yoki 80 ming chiqmasin.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Uzun hisoblashning <b>oraliq bosqichlarida</b> yaxlitlash. Masalan, $\frac{1}{3} \approx 0{,}3$ deb olsak, $\frac{1}{3} + \frac{1}{3} + \frac{1}{3} \approx 0{,}9$ chiqadi, aslida esa $1$. Aniq natija kerak bo'lsa, oraliq qiymatlarni to'liq saqlang va faqat <b>yakuniy javobni</b> yaxlitlang. Chamalash esa — aniq hisob emas, tekshiruv vositasi.</div>

<h3>O'lchovlarni chamalash — andoza va bo'laklash-yig'ish usuli</h3>
<p>Chamalash faqat sonlar bilan emas, uzunlik, balandlik, massa bilan ham ishlaydi. Chizg'ich yoki ruletka bo'lmasa, biz <b>andoza (etalon) o'lchovlardan</b> foydalanamiz — o'lchami ma'lum bo'lgan narsalardan.</p>
<ul>
<li>500 so'mlik tanganing diametri taxminan $2{,}5$ cm.</li>
<li>Kattalar qadami taxminan $0{,}7$–$0{,}8$ m, qarich taxminan $18$–$20$ cm.</li>
<li>Eshik balandligi taxminan $2$ m, eshik tutqichi yerdan taxminan $1$ m balandlikda.</li>
<li>Ko'p qavatli uyda bir qavat balandligi taxminan $3$ m.</li>
</ul>
<p>Agar mos andoza bo'lmasa, obyektni bir necha qismga ajratib, har bir qismni chamalaymiz va natijalarni yig'amiz. Bu <b>bo'laklash-yig'ish (dekompozitsiya-rekompozitsiya) usuli</b> deyiladi.</p>
<div class="box ex"><b>14-misol.</b> 25 qavatli binoning balandligini chamalang.
<ol class="steps">
<li>Binoni qavatlarga "bo'laklaymiz": bitta qavat balandligi $\approx 3$ m.</li>
<li>Qismlarni "yig'amiz": $25 \cdot 3 = 75$ m.</li>
</ol>
<p><b>Javob:</b> $\approx 75$ m.</p></div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misrda uzunlik birligi sifatida <b>kubit</b> ishlatilgan — odamning tirsagidan o'rta barmog'ining uchigacha bo'lgan masofa (taxminan 45–52 cm). Qadimgi Sharqda esa "qadam", "qarich", "tirsak", "quloch" kabi tana o'lchovlari keng qo'llangan. Bular — eng qadimiy andoza o'lchovlar.</div>

<h3>Fermi masalalari — "bilmaymiz" degan joyda ham javob topish mumkin</h3>
<p>Ba'zi savollarga hech qayerdan tayyor javob topib bo'lmaydi: "Maktabimiz o'quvchilari bir yilda qancha suv ichadi?", "Toshkentda nechta novvoyxona bor?", "Hayotingiz davomida yuragingiz necha marta uradi?" Bunday savollar <b>Fermi masalalari</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> <b>Fermi masalasi</b> — aniq ma'lumot yetarli bo'lmagan holda katta miqdorni chamalash masalasi. U oddiy, taxmin qilish oson bo'lgan bir necha qismlarga ajratiladi, har bir qism qulay son bilan chamalanadi, so'ng natijalar ko'paytiriladi.</div>
<div class="box fact"><b>Tarixdan.</b> Bunday masalalar italiyalik fizik <b>Enriko Fermi</b> (1901–1954) nomi bilan ataladi. U talabalariga "Chikagoda nechta pianino sozlovchi usta bor?" kabi savollarni berishni yaxshi ko'rgan. Aytishlaricha, 1945-yilda birinchi atom bombasi sinovida Fermi portlash to'lqini uchirib ketgan qog'oz parchalarining qancha masofaga borganini kuzatib, portlash quvvatini chamalagan va natijasi asboblar bilan o'lchangan qiymatdan bir necha marta emas, faqat taxminan ikki marta farq qilgan.</div>
<div class="box ex"><b>15-misol.</b> Maktabimizda taxminan $1\,000$ o'quvchi o'qiydi. Har bir o'quvchi maktabda kuniga taxminan $0{,}5$ l suv ichadi, o'quv yili esa taxminan $200$ kun. Bir o'quv yilida maktab o'quvchilari qancha suv ichishini chamalang.
<ol class="steps">
<li>Bir kunda: $1\,000 \cdot 0{,}5 = 500$ l.</li>
<li>Bir o'quv yilida: $500 \cdot 200 = 100\,000$ l.</li>
<li>Tasavvur qilish uchun: $1\,000$ l $= 1$ m³, demak $100\,000$ l $= 100$ m³. Bu — uzunligi 25 m, eni 10 m, chuqurligi 2 m bo'lgan suzish havzasining ($500$ m³) beshdan bir qismi!</li>
</ol>
<p><b>Javob:</b> $\approx 100\,000$ litr.</p></div>
<figure class="fig"><svg viewBox="0 0 640 130" role="img" aria-label="Fermi masalasi sxemasi: o'quvchilar soni ko'paytirilgan kunlik suv ko'paytirilgan kunlar soni teng jami suv">
<rect x="10" y="30" width="130" height="60" rx="10" fill="var(--soft)" stroke="var(--line)"/>
<text x="75" y="56" fill="currentColor" font-size="13" text-anchor="middle">o'quvchilar</text>
<text x="75" y="78" fill="currentColor" font-size="16" text-anchor="middle">≈ 1000</text>
<text x="160" y="68" fill="currentColor" font-size="22" text-anchor="middle">×</text>
<rect x="180" y="30" width="130" height="60" rx="10" fill="var(--soft)" stroke="var(--line)"/>
<text x="245" y="56" fill="currentColor" font-size="13" text-anchor="middle">kuniga suv</text>
<text x="245" y="78" fill="currentColor" font-size="16" text-anchor="middle">≈ 0,5 l</text>
<text x="330" y="68" fill="currentColor" font-size="22" text-anchor="middle">×</text>
<rect x="350" y="30" width="130" height="60" rx="10" fill="var(--soft)" stroke="var(--line)"/>
<text x="415" y="56" fill="currentColor" font-size="13" text-anchor="middle">o'quv kunlari</text>
<text x="415" y="78" fill="currentColor" font-size="16" text-anchor="middle">≈ 200</text>
<text x="500" y="68" fill="currentColor" font-size="22" text-anchor="middle">=</text>
<rect x="520" y="30" width="110" height="60" rx="10" fill="var(--blue2)"/>
<text x="575" y="56" fill="currentColor" font-size="13" text-anchor="middle">jami</text>
<text x="575" y="78" fill="currentColor" font-size="15" text-anchor="middle">≈ 100 000 l</text>
<text x="320" y="118" fill="currentColor" font-size="13" text-anchor="middle">Katta savol oddiy, chamalash oson bo'lgan qismlarga ajratiladi</text>
</svg><figcaption>Fermi masalasini yechish sxemasi: noma'lum katta miqdor bir nechta "tushunarli" ko'paytuvchilarga ajratiladi.</figcaption></figure>
<p>Fermi masalasini yechish tartibi:</p>
<ol>
<li>Savolni aniq tushuning: nimani va qaysi birlikda topish kerak?</li>
<li>Uni oddiy qismlarga ajrating (nechta odam? har biri qancha? qancha vaqt?).</li>
<li>Har bir qismni o'z tajribangizga tayanib qulay son bilan chamalang.</li>
<li>Natijalarni ko'paytiring va javob <b>ma'qulligini</b> tekshiring: hayotda shunday bo'lishi mumkinmi?</li>
</ol>
<div class="box tip"><b>Eslab qoling.</b> Fermi masalasida turli odamlar turlicha javob olishi tabiiy. Bunda javobning "to'g'ri"ligi — uning <b>kattalik tartibi</b> to'g'ri bo'lishida: 100 ming litrmi, 1 million litrmi — mana shu muhim, 98 ming yoki 103 ming emas.</div>

<h3>Hayotiy vaziyatlarda chamalash — qaysi usulni tanlash kerak?</h3>
<table class="tbl">
<tr><th>Vaziyat</th><th>Qulay usul</th><th>Misol</th></tr>
<tr><td>Pul yetadimi?</td><td>Narxlarni ko'pi bilan yaxlitlash</td><td>$2\,900 + 4\,100 \le 3\,000 + 5\,000$</td></tr>
<tr><td>Chegaradan oshadimi?</td><td>Narxlarni kami bilan yaxlitlash</td><td>Bepul yetkazib berish chegarasi</td></tr>
<tr><td>Yaqin sonlar yig'indisi</td><td>Guruhiy qiymat</td><td>Besh ishchining maoshi</td></tr>
<tr><td>Ko'paytma, bo'linma</td><td>1 a.r. gacha yaxlitlash, qulay sonlar</td><td>$397 \cdot 21 \approx 400 \cdot 20$</td></tr>
<tr><td>Ildiz, daraja</td><td>Yaqin to'liq kvadrat (kub)</td><td>$\sqrt{80} \approx \sqrt{81} = 9$</td></tr>
<tr><td>Uzunlik, balandlik</td><td>Andoza o'lchov, bo'laklash-yig'ish</td><td>25 qavat $\cdot$ 3 m</td></tr>
<tr><td>Ma'lumot kam, miqdor katta</td><td>Fermi usuli</td><td>Maktabning yillik suvi</td></tr>
</table>
<div class="box ex"><b>16-misol.</b> 1 180 nafar o'quvchi sayohatga chiqmoqchi. Har bir avtobusga 40 o'quvchi sig'adi. Taxminan nechta avtobus kerak?
<ol class="steps">
<li>$1\,180$ ni yuzlargacha yaxlitlaymiz: $1\,180 \approx 1\,200$ (1 a.r. gacha yaxlitlasak $1\,000$ chiqar edi — bu juda qo'pol, chunki 180 o'quvchi "yo'qolib" qoladi).</li>
<li>$1\,200 : 40 = 30$ avtobus.</li>
<li>Aniq: $1\,180 : 40 = 29{,}5$, demak, haqiqatda ham 30 ta avtobus kerak (yarim avtobus bo'lmaydi!).</li>
</ol>
<p><b>Javob:</b> taxminan 30 ta avtobus.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Chamalashda "har doim 1 a.r." degan qat'iy qonun yo'q. Agar 1 a.r. gacha yaxlitlash juda katta xato bersa, 2 a.r. yoki boshqa qulay son tanlang. Asosiy maqsad — hisoblash <b>oson</b> va natija <b>yetarlicha aniq</b> bo'lsin.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Chamalash</b> — sonning yoki hisoblash natijasining taqribiy qiymatini topish; $\approx$ belgisi bilan yoziladi.</li>
<li>Asosiy usul: har bir sonni <b>1 ahamiyatli raqamgacha yaxlitlab</b>, qulay sonlar bilan og'zaki hisoblash ($397 \cdot 21 \approx 400 \cdot 20 = 8\,000$).</li>
<li>Bir-biriga yaqin sonlar yig'indisini <b>guruhiy qiymat</b> yordamida chamalash qulay.</li>
<li>Yig'indi va ko'paytmada: hamma son oshirilsa — chamalangan qiymat <b>katta</b>, kamaytirilsa — <b>kichik</b>. Ayirma va bo'linmada: birinchi son oshirilib, ikkinchisi kamaytirilsa — <b>katta</b>, aksincha — <b>kichik</b>.</li>
<li>Ildizni yaqin to'liq kvadrat yoki kub orqali chamalaymiz: $\sqrt{80} \approx 9$, $\sqrt[3]{130} \approx 5$.</li>
<li>Kalkulyator javobini chamalash bilan tekshiring: ishora, kattalik tartibi, oxirgi raqam.</li>
<li>Aniq javob kerak bo'lsa, oraliq qiymatlarni yaxlitlamang — faqat yakuniy javobni yaxlitlang.</li>
<li>O'lchovlarni andoza o'lchovlar va bo'laklash-yig'ish usuli bilan chamalaymiz.</li>
<li><b>Fermi masalalari</b>da katta miqdor oddiy qismlarga ajratiladi va har biri qulay son bilan chamalanadi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$4\,862$ sonini 1 ahamiyatli raqamgacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>Birinchi ahamiyatli raqam — $4$ (minglar xonasida).</li><li>Undan keyingi raqam $8 \ge 5$, shuning uchun $4$ ni $5$ ga oshiramiz.</li><li>Qolgan xonalarni nol bilan to'ldiramiz: $5\,000$.</li></ol><p>Nollarni unutmang: javob $5$ emas, $5\,000$.</p>`,
      a: String.raw`5000`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, $58 + 23 + 71$ ni chamalang.`,
      steps: String.raw`<ol class="steps"><li>$58 \approx 60$, $23 \approx 20$, $71 \approx 70$.</li><li>$60 + 20 + 70 = 150$.</li><li>Aniq yig'indi: $152$ — juda yaqin.</li></ol>`,
      a: String.raw`150`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, $8\,213 - 3\,879$ ni chamalang. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi?`,
      steps: String.raw`<ol class="steps"><li>$8\,213 \approx 8\,000$ (kamaydi), $3\,879 \approx 4\,000$ (oshdi).</li><li>$8\,000 - 4\,000 = 4\,000$.</li><li>Kamayuvchi kamaytirildi, ayriluvchi oshirildi — ayirma kichrayadi. Demak, chamalangan qiymat aniqdan <b>kichik</b>.</li><li>Tekshiruv: aniq qiymat $4\,334 > 4\,000$.</li></ol>`,
      a: String.raw`4000; kichik`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, $49 \cdot 612$ ni chamalang.`,
      steps: String.raw`<ol class="steps"><li>$49 \approx 50$, $612 \approx 600$.</li><li>$50 \cdot 600 = 30\,000$ ($5 \cdot 6 = 30$, keyin uchta nol).</li><li>Aniq qiymat: $29\,988$.</li></ol>`,
      a: String.raw`30000`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, $7\,912 : 41$ ni chamalang.`,
      steps: String.raw`<ol class="steps"><li>$7\,912 \approx 8\,000$, $41 \approx 40$.</li><li>$8\,000 : 40 = 200$.</li><li>Aniq qiymat: $\approx 192{,}98$.</li></ol>`,
      a: String.raw`200`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, $0{,}52 \cdot 0{,}0389$ ni chamalang.`,
      steps: String.raw`<ol class="steps"><li>$0{,}52 \approx 0{,}5$, $0{,}0389 \approx 0{,}04$.</li><li>$0{,}5 \cdot 0{,}04 = 0{,}02$ — bu $0{,}04$ ning yarmi.</li><li>Aniq qiymat: $0{,}020228$.</li></ol>`,
      a: String.raw`0,02`
    },
    {
      q: String.raw`$\sqrt{48}$ ni eng yaqin butun songa, $2{,}9$ ni esa 1 ahamiyatli raqamgacha yaxlitlab, $\sqrt{48} \cdot 2{,}9^2$ ni chamalang.`,
      steps: String.raw`<ol class="steps"><li>$36 < 48 < 49$ va $48$ soni $49$ ga juda yaqin, demak $\sqrt{48} \approx 7$ (aniqrog'i $6{,}93$).</li><li>$2{,}9 \approx 3$, $3^2 = 9$.</li><li>$7 \cdot 9 = 63$.</li><li>Aniq qiymat: $\approx 58{,}3$. Ikkala son ham oshirilgani uchun chamalangan qiymat katta chiqdi.</li></ol>`,
      a: String.raw`63`
    },
    {
      q: String.raw`Murod $62{,}9 - 4{,}67 \cdot 18{,}62$ ni kalkulyatorda hisoblab, $542{,}0446$ javobini oldi. Chamalash yordamida javobni tekshiring.`,
      steps: String.raw`<ol class="steps"><li>1 a.r. gacha yaxlitlaymiz: $62{,}9 \approx 60$, $4{,}67 \approx 5$, $18{,}62 \approx 20$.</li><li>Avval ko'paytirish: $5 \cdot 20 = 100$; keyin $60 - 100 = -40$.</li><li>Chamalangan qiymat manfiy, Murodning javobi esa musbat va katta — javob noto'g'ri.</li><li>Aniq qiymat: $-24{,}0554$.</li></ol>`,
      a: String.raw`Noto'g'ri; chamalangan qiymat ≈ −40`
    },
    {
      q: String.raw`Ish beruvchi 194 nafar ishchini kinoga taklif qildi. Chipta narxi 9 800 so'm. Barcha chiptalar uchun 2 000 000 so'm yetadimi? Chamalab tushuntiring.`,
      steps: String.raw`<ol class="steps"><li>Ikkala sonni ko'pi bilan yaxlitlaymiz: $194 \approx 200$, $9\,800 \approx 10\,000$.</li><li>$200 \cdot 10\,000 = 2\,000\,000$ so'm.</li><li>Ikkala ko'paytuvchi oshirilgan, demak aniq narx $2\,000\,000$ dan kichik.</li><li>Tekshiruv: $194 \cdot 9\,800 = 1\,901\,200$ so'm.</li></ol>`,
      a: String.raw`Ha, yetadi`
    },
    {
      q: String.raw`Olti nafar bolaning vazni: 53, 56, 61, 52, 59 va 54 kg. Guruhiy qiymat sifatida 55 kg olib, bolalarning jami vaznini chamalang.`,
      steps: String.raw`<ol class="steps"><li>Barcha vaznlar 55 kg atrofida, guruhiy qiymat — 55 kg.</li><li>Jami $\approx 55 \cdot 6 = 330$ kg.</li><li>Aniq yig'indi: $335$ kg — farq atigi 5 kg.</li></ol>`,
      a: String.raw`330 kg`
    },
    {
      q: String.raw`$\sqrt{83} : \sqrt[3]{130}$ ni ildiz ostidagi sonlarni eng yaqin to'liq kvadrat va to'liq kubga almashtirib chamalang.`,
      steps: String.raw`<ol class="steps"><li>$83 \approx 81 = 9^2$, demak $\sqrt{83} \approx 9$.</li><li>$130 \approx 125 = 5^3$, demak $\sqrt[3]{130} \approx 5$.</li><li>$9 : 5 = 1{,}8$.</li><li>Aniq qiymat: $1{,}7984...$</li></ol>`,
      a: String.raw`1,8`
    },
    {
      q: String.raw`Fermi masalasi. Maktabda taxminan 1 000 o'quvchi bor, har biri maktabda kuniga taxminan 0,5 l suv ichadi, o'quv yili taxminan 200 kun. Bir o'quv yilida ichiladigan suvni litrda chamalang.`,
      steps: String.raw`<ol class="steps"><li>Bir kunda: $1\,000 \cdot 0{,}5 = 500$ l.</li><li>Bir yilda: $500 \cdot 200 = 100\,000$ l.</li><li>Bu $100$ m³ ga teng — katta suzish havzasining taxminan beshdan bir qismi.</li></ol>`,
      a: String.raw`≈ 100 000 l`
    }
  ],
  homework: [
    { q: String.raw`$387$ ni 1 ahamiyatli raqamgacha yaxlitlang.`, a: ["400"], hint: String.raw`Birinchi ahamiyatli raqamdan keyingi raqamga qarang.` },
    { q: String.raw`$0{,}0638$ ni 1 ahamiyatli raqamgacha yaxlitlang.`, a: ["0.06"], hint: String.raw`Boshidagi nollar ahamiyatli raqam emas.` },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $47 + 38$.`, a: ["90"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $712 - 289$.`, a: ["400"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $41 \cdot 32$.`, a: ["1200"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $397 \cdot 21$.`, a: ["8000"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $612 : 29$.`, a: ["20"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $8\,123 : 38$.`, a: ["200"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $0{,}48 \cdot 61$.`, a: ["30"], hint: String.raw`$0{,}5$ ga ko'paytirish — yarmini olish.` },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $4\,120 : 0{,}19$.`, a: ["20000"], hint: String.raw`$0{,}2$ ga bo'lish $5$ ga ko'paytirish bilan bir xil.` },
    { q: String.raw`Asosni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $6{,}92^2$.`, a: ["49"] },
    { q: String.raw`Asosni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $2{,}1^3$.`, a: ["8"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $0{,}31 \cdot 0{,}29$.`, a: ["0.09"] },
    { q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $\dfrac{287 \cdot 0{,}52}{9{,}8}$.`, a: ["15"] },
    { q: String.raw`$\sqrt{50}$ ga eng yaqin butun sonni toping.`, a: ["7"], hint: String.raw`$50$ ga eng yaqin to'liq kvadratni toping.` },
    { q: String.raw`$\sqrt{99}$ ga eng yaqin butun sonni toping.`, a: ["10"] },
    { q: String.raw`$\sqrt[3]{30}$ ga eng yaqin butun sonni toping.`, a: ["3"], hint: String.raw`$27 = 3^3$, $64 = 4^3$.` },
    { q: String.raw`$\sqrt{63}$ ni eng yaqin butun songa, $4{,}9$ ni 1 ahamiyatli raqamgacha yaxlitlab, $\sqrt{63} \cdot 4{,}9$ ni chamalang.`, a: ["40"] },
    { q: String.raw`$47 + 38$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["katta"] },
    { q: String.raw`$712 - 289$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["kichik"], hint: String.raw`Kamayuvchi va ayriluvchi qaysi tomonga yaxlitlanganiga qarang.` },
    { q: String.raw`$41 \cdot 32$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["kichik"] },
    { q: String.raw`$612 : 29$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["kichik"], hint: String.raw`Bo'luvchi oshsa, bo'linma kamayadi.` },
    { q: String.raw`$4{,}8 \cdot 9{,}7$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["katta"] },
    { q: String.raw`$87 : 42$ ni har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamaladik. Chamalangan qiymat aniq qiymatdan kattami yoki kichikmi? ("katta" yoki "kichik" deb yozing)`, a: ["katta"] },
    { q: String.raw`Kalkulyator $38{,}4 \cdot 51{,}7 = 198{,}528$ ni ko'rsatdi. Chamalash bo'yicha bu javob ma'qulmi? ("ha" yoki "yo'q")`, a: ["yo'q", "yoq"], hint: String.raw`Har bir sonni 1 a.r. gacha yaxlitlab, kattalik tartibini solishtiring.` },
    { q: String.raw`Kalkulyator $312 \cdot 0{,}48 = 149{,}76$ ni ko'rsatdi. Chamalash bo'yicha bu javob ma'qulmi? ("ha" yoki "yo'q")`, a: ["ha"] },
    { q: String.raw`Do'konda non 2 900 so'm, sut 4 100 so'm, pishloq 7 800 so'm, olma 1 950 so'm turadi. Har bir narxni 1 ahamiyatli raqamgacha yaxlitlab, jami narxni so'mda chamalang.`, a: ["17000"] },
    { q: String.raw`Sinfda 28 o'quvchi bor, har biri 3 900 so'mlik daftar sotib oladi. Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, jami narxni so'mda chamalang.`, a: ["120000"] },
    { q: String.raw`Madinada 30 000 so'm bor. U 22 500, 2 800 va 3 450 so'mlik mahsulotlarni olmoqchi. Har bir narxni ko'pi bilan minglargacha yaxlitlab chamalang: pul yetadimi? ("ha" yoki "yo'q")`, a: ["ha"], hint: String.raw`Oshirilgan summa ham yetsa, aniq summa albatta yetadi.` },
    { q: String.raw`Narxi 39 900 so'm bo'lgan tushlikka 56 kishi bordi. Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: jami to'lov 2 500 000 so'mdan oshadimi? ("ha" yoki "yo'q")`, a: ["yo'q", "yoq"], hint: String.raw`Ikkala son ham qaysi tomonga yaxlitlanganiga e'tibor bering.` },
    { q: String.raw`1 180 nafar o'quvchi sayohatga chiqmoqchi, har bir avtobusga 40 o'quvchi sig'adi. O'quvchilar sonini yuzlargacha yaxlitlab, kerakli avtobuslar sonini chamalang.`, a: ["30"] },
    { q: String.raw`5 nafar ishchining maoshi: 3 150 000, 2 980 000, 3 040 000, 2 890 000 va 2 950 000 so'm. Guruhiy qiymat sifatida 3 000 000 so'm olib, jami maoshni so'mda chamalang.`, a: ["15000000"] },
    { q: String.raw`Avtomobil 100 km ga 7,8 l benzin sarflaydi. U 312 km yo'l yuradi. 7,8 va 312 ni 1 ahamiyatli raqamgacha yaxlitlab, sarflanadigan benzinni litrda chamalang.`, a: ["24"] },
    { q: String.raw`Velosipedchi soatiga 18,7 km tezlik bilan 3,9 soat yurdi. Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, bosib o'tilgan yo'lni km da chamalang.`, a: ["80"] },
    { q: String.raw`Malika xola 110 ta telefon g'ilofini har birini 36 000 so'mdan sotib olib, har birini 89 500 so'mdan sotdi. Kami bilan yaxlitlab chamalang: u 5 000 000 so'mdan ko'p foyda ko'rdimi? ("ha" yoki "yo'q")`, a: ["ha"], hint: String.raw`Bitta g'ilofdan foydani va g'iloflar sonini kami bilan yaxlitlang.` },
    { q: String.raw`Fermi masalasi. Maktabda 812 o'quvchi bor, har biri kuniga 1,4 l suv ichadi, o'quv yili 205 kun. Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab, bir o'quv yilida ichiladigan suvni litrda chamalang.`, a: ["160000"] },
    { q: String.raw`Fermi masalasi. Yurak daqiqasiga 72 marta uradi. Bir yilda (365 kun) yurak necha marta urishini har bir sonni (72, 60, 24, 365) 1 ahamiyatli raqamgacha yaxlitlab chamalang.`, a: ["33600000"], hint: String.raw`Daqiqa → soat → sutka → yil: to'rtta ko'paytuvchi.` },
    { q: String.raw`* Ildizni eng yaqin butun songa, qolgan sonlarni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $\dfrac{\sqrt{48{,}7} \cdot 2{,}95^2}{0{,}51}$.`, a: ["126"] },
    { q: String.raw`* Qaysi butun $n$ son uchun $n < \sqrt{200} < n + 1$ tengsizlik bajariladi?`, a: ["14"], hint: String.raw`$200$ qaysi ikki ketma-ket to'liq kvadrat orasida?` },
    { q: String.raw`* Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $\dfrac{0{,}0198 \cdot 5\,030}{0{,}00487}$.`, a: ["20000"] }
  ],
  test: [
    {
      q: String.raw`Chamalash nima?`,
      o: [String.raw`Sonni aniq hisoblash`, String.raw`Son yoki hisoblash natijasining taqribiy qiymatini topish`, String.raw`Sonni faqat butun songa aylantirish`, String.raw`Kalkulyatorda hisoblash`],
      c: 1,
      e: String.raw`Chamalash — aniq emas, taqribiy (yaqin) qiymatni tez topish.`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $396 \cdot 52$.`,
      o: [String.raw`$2\,000$`, String.raw`$24\,000$`, String.raw`$20\,000$`, String.raw`$200\,000$`],
      c: 2,
      e: String.raw`$396 \approx 400$, $52 \approx 50$, $400 \cdot 50 = 20\,000$.`
    },
    {
      q: String.raw`$\sqrt{80}$ ga eng yaqin butun son qaysi?`,
      o: [String.raw`$9$`, String.raw`$8$`, String.raw`$40$`, String.raw`$10$`],
      c: 0,
      e: String.raw`$64 < 80 < 81$ va $80$ soni $81 = 9^2$ ga juda yaqin, shuning uchun $\sqrt{80} \approx 9$.`
    },
    {
      q: String.raw`Har bir sonni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $6\,180 : 29$.`,
      o: [String.raw`$20$`, String.raw`$2\,000$`, String.raw`$210$`, String.raw`$200$`],
      c: 3,
      e: String.raw`$6\,180 \approx 6\,000$, $29 \approx 30$, $6\,000 : 30 = 200$. $210$ — aniq qiymatga yaqin, lekin bu chamalash emas.`
    },
    {
      q: String.raw`$4{,}8 \cdot 9{,}7 \approx 5 \cdot 10 = 50$. Chamalangan qiymat aniq qiymatga nisbatan qanday?`,
      o: [String.raw`Kichik`, String.raw`Teng`, String.raw`Katta`, String.raw`Aniqlab bo'lmaydi`],
      c: 2,
      e: String.raw`Ikkala ko'paytuvchi ham oshirilgan, demak ko'paytma ham oshgan: aniq qiymat $46{,}56 < 50$.`
    },
    {
      q: String.raw`Kalkulyator $31{,}7 \cdot 0{,}49 = 155{,}33$ ni ko'rsatdi. Chamalash nima deydi?`,
      o: [String.raw`Javob noto'g'ri, natija $15$ atrofida bo'lishi kerak`, String.raw`Javob to'g'ri`, String.raw`Javob noto'g'ri, natija $1\,500$ atrofida bo'lishi kerak`, String.raw`Javob noto'g'ri, natija $1{,}5$ atrofida bo'lishi kerak`],
      c: 0,
      e: String.raw`$30 \cdot 0{,}5 = 15$. Kalkulyator javobi 10 marta katta — vergul xatosi. Aniq: $15{,}533$.`
    },
    {
      q: String.raw`Asosni 1 ahamiyatli raqamgacha yaxlitlab chamalang: $2{,}9^3$.`,
      o: [String.raw`$9$`, String.raw`$8{,}7$`, String.raw`$81$`, String.raw`$27$`],
      c: 3,
      e: String.raw`$2{,}9 \approx 3$, $3^3 = 27$. $9$ — kvadrat, $8{,}7$ — $2{,}9 \cdot 3$ (daraja bilan ko'paytirish aralashtirilgan).`
    },
    {
      q: String.raw`196 nafar ishchi uchun narxi 9 900 so'm bo'lgan kino chiptalari olinmoqda. 2 000 000 so'm yetadimi?`,
      o: [String.raw`Yo'q, chunki $200 \cdot 10\,000 = 2\,000\,000$ va aniq narx bundan katta`, String.raw`Ha, chunki ikkala son ko'pi bilan yaxlitlangan va $200 \cdot 10\,000 = 2\,000\,000$, aniq narx bundan kichik`, String.raw`Aniqlab bo'lmaydi`, String.raw`Yo'q, chunki $196 \cdot 9\,900$ ikki milliondan ortiq`],
      c: 1,
      e: String.raw`Ikkala son oshirilgan, demak aniq narx $2\,000\,000$ dan kichik: $196 \cdot 9\,900 = 1\,940\,400$ so'm.`
    },
    {
      q: String.raw`Ildiz ostidagi sonlarni eng yaqin to'liq kvadrat va kubga almashtirib chamalang: $\sqrt{83} : \sqrt[3]{130}$.`,
      o: [String.raw`$0{,}6$`, String.raw`$3$`, String.raw`$1{,}8$`, String.raw`$18$`],
      c: 2,
      e: String.raw`$\sqrt{81} : \sqrt[3]{125} = 9 : 5 = 1{,}8$. $0{,}6$ — $83 : 130$ ning chamasi, ildiz unutilgan.`
    },
    {
      q: String.raw`Maktabda 800 o'quvchi, har biri kuniga 1 l suv ichadi, o'quv yili 200 kun. Bir o'quv yilida qancha suv ichiladi?`,
      o: [String.raw`$16\,000$ l`, String.raw`$1\,600\,000$ l`, String.raw`$1\,600$ l`, String.raw`$160\,000$ l`],
      c: 3,
      e: String.raw`$800 \cdot 1 \cdot 200 = 160\,000$ l. Boshqa variantlarda nollar soni xato.`
    }
  ],
  sources: [
    "Matematika 7-sinf, 1-qism, 3.3 \"Chamalash\" (78–86-betlar)",
    "Matematika 6-sinf darsligi: sonlarni yaxlitlash bo'limi",
    "L. Weinstein, J. A. Adam. Guesstimation: Solving the World's Problems on the Back of a Cocktail Napkin. Princeton University Press, 2008",
    "Ya. I. Perelman. Qiziqarli arifmetika (Занимательная арифметика)",
    "Enrico Fermi va Fermi masalalari haqida: Britannica ensiklopediyasi"
  ]
};
