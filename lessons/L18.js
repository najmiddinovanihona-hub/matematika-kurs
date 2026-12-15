// 18-dars: Manfiy son va sonlar o'qi
export default {
  n: 18,
  title: "Manfiy son va sonlar o'qi",
  book: "M7, 32",
  goals: [
    "Bu darsdan keyin siz musbat va manfiy sonlarni ajrata olasiz, 0 ning o'rnini tushunasiz va butun sonlar to'plamini bilasiz.",
    "Bu darsdan keyin siz harorat, dengiz sathi, bank hisobi, lift kabi hayotiy holatlarni musbat va manfiy sonlar bilan ifodalay olasiz.",
    "Bu darsdan keyin siz sonlar o'qini chizib, unda butun, kasr va o'nli kasr ko'rinishidagi musbat va manfiy sonlarni belgilay olasiz.",
    "Bu darsdan keyin siz qarama-qarshi sonlarni va sonning modulini topa olasiz.",
    "Bu darsdan keyin siz musbat va manfiy sonlarni <, >, ≤, ≥ belgilari yordamida taqqoslab, o'sish va kamayish tartibida yoza olasiz."
  ],
  theory: String.raw`
<h3>Sonlarga ishora kerak bo'lib qoldi: "yuqori" va "past", "kirim" va "chiqim"</h3>
<p>Shu paytgacha biz asosan narsalarni <b>sanash</b> va <b>o'lchash</b> uchun sonlardan foydalandik: 5 ta olma, 12 kg un, $\frac{3}{4}$ litr sut. Bunday miqdorlar hech qachon "noldan kam" bo'lmaydi — savatda olma yo bor, yo yo'q. Ammo hayotda shunday miqdorlar ham borki, ular ikki <b>qarama-qarshi yo'nalishga</b> ega bo'ladi:</p>
<ul>
<li>havo harorati noldan <b>yuqori</b> yoki noldan <b>past</b> bo'lishi mumkin;</li>
<li>joy dengiz sathidan <b>baland</b> yoki dengiz sathidan <b>past</b> joylashishi mumkin;</li>
<li>hisob raqamiga pul <b>kiradi</b> (kirim) yoki undan pul <b>chiqadi</b> (chiqim);</li>
<li>lift yer sathidan <b>yuqoriga</b> yoki yerto'laga — <b>pastga</b> harakatlanadi;</li>
<li>vazn <b>ortadi</b> yoki <b>kamayadi</b>, narx <b>oshadi</b> yoki <b>tushadi</b>.</li>
</ul>
<p>Bunday holatlarda faqat "qancha" deyish yetarli emas, "qaysi tomonga" ekanini ham aytish kerak. Matematikada buning uchun sonning oldiga <b>ishora</b> qo'yiladi: plyus "+" yoki minus "−". Masalan, <b>+40 °C</b> — havo harorati 0 °C dan 40 gradus yuqori, <b>−40 °C</b> esa 0 °C dan 40 gradus past ekanini bildiradi. Birinchisini "Selsiy bo'yicha plyus 40 gradus", ikkinchisini "Selsiy bo'yicha minus 40 gradus" deb o'qiymiz.</p>
<figure class="fig"><svg viewBox="0 0 520 280" role="img" aria-label="Termometr: plyus 40 va minus 40 gradus"><rect x="110" y="20" width="26" height="220" rx="13" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><circle cx="123" cy="250" r="20" fill="var(--red)" stroke="currentColor" stroke-width="2"/><rect x="117" y="230" width="12" height="20" fill="var(--red)"/><line x1="136" y1="230" x2="152" y2="230" stroke="currentColor" stroke-width="1.5"/><text x="160" y="235" fill="currentColor" font-size="16" >−40</text><line x1="136" y1="205" x2="146" y2="205" stroke="currentColor" stroke-width="1.5"/><text x="160" y="210" fill="currentColor" font-size="16" >−30</text><line x1="136" y1="180" x2="152" y2="180" stroke="currentColor" stroke-width="1.5"/><text x="160" y="185" fill="currentColor" font-size="16" >−20</text><line x1="136" y1="155" x2="146" y2="155" stroke="currentColor" stroke-width="1.5"/><text x="160" y="160" fill="currentColor" font-size="16" >−10</text><line x1="136" y1="130" x2="152" y2="130" stroke="currentColor" stroke-width="3"/><text x="160" y="135" fill="currentColor" font-size="16" font-weight="700">0</text><line x1="136" y1="105" x2="146" y2="105" stroke="currentColor" stroke-width="1.5"/><text x="160" y="110" fill="currentColor" font-size="16" >10</text><line x1="136" y1="80" x2="152" y2="80" stroke="currentColor" stroke-width="1.5"/><text x="160" y="85" fill="currentColor" font-size="16" >20</text><line x1="136" y1="55" x2="146" y2="55" stroke="currentColor" stroke-width="1.5"/><text x="160" y="60" fill="currentColor" font-size="16" >30</text><line x1="136" y1="30" x2="152" y2="30" stroke="currentColor" stroke-width="1.5"/><text x="160" y="35" fill="currentColor" font-size="16" >40</text><line x1="250" y1="30" x2="196" y2="30" stroke="var(--blue2)" stroke-width="2"/><text x="258" y="35" fill="currentColor" font-size="16" font-weight="700">+40 °C: Gobi cho'li, yoz</text><line x1="250" y1="130" x2="196" y2="130" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/><text x="258" y="135" fill="currentColor" font-size="16" >0 °C: suv muzlaydi</text><line x1="250" y1="230" x2="196" y2="230" stroke="var(--red)" stroke-width="2"/><text x="258" y="235" fill="currentColor" font-size="16" font-weight="700">−40 °C: Gobi cho'li, qish</text></svg><figcaption>Termometr — tik turgan sonlar o'qi: noldan yuqorisi musbat, pasti manfiy.</figcaption></figure>
<div class="box fact"><b>Hayotda.</b> Gobi cho'lida (Mo'g'uliston va Xitoy) yozda harorat +40 °C gacha ko'tarilib, qishda −40 °C gacha tushishi mumkin. Mars sayyorasining ekvatorida kunduzi harorat taxminan 20 °C, kechasi esa −50 °C bo'lishi mumkin — siyrak atmosfera Quyosh issiqligini saqlay olmaydi. Yer yuzida o'lchangan eng past harorat — Antarktidadagi "Vostok" stansiyasida qayd etilgan taxminan −89 °C.</div>
<p>Bu darsning bosh g'oyasi: <b>manfiy son — bu "qarama-qarshi tomondagi" miqdor</b>. U "hech narsadan ham kam" degan sirli narsa emas, balki tanlangan boshlang'ich nuqtadan (nol) boshqa tomonga qancha uzoqlikda ekanimizni ko'rsatadi.</p>

<h3>Musbat sonlar, manfiy sonlar va nol — uch xil "maqom"</h3>
<div class="box def"><b>Ta'rif.</b> Noldan katta sonlar <b>musbat sonlar</b> deyiladi: $1;\ 2;\ \frac{1}{5};\ 2\frac{1}{4};\ 0{,}3;\ 1{,}8;\ \ldots$ Oldiga minus "−" ishorasi qo'yilgan (noldan kichik) sonlar <b>manfiy sonlar</b> deyiladi: $-1;\ -3;\ -\frac{1}{5};\ -3\frac{3}{8};\ -0{,}8;\ -4{,}6;\ \ldots$</div>
<p>"$-1$" yozuvi "minus bir" deb o'qiladi. Musbat sonlar oldiga "+" ishorasini yozmasa ham bo'ladi: $+5$ va $5$ — bitta son. Shuning uchun, odatda, ishorasiz yozilgan son musbat deb tushuniladi.</p>
<div class="box rule"><b>Qoida.</b> <b>0 soni musbat ham, manfiy ham emas.</b> U musbat sonlarni manfiy sonlardan ajratib turuvchi chegara — boshlang'ich nuqta.</div>
<p>Sanashda 0 "hech narsa yo'q" degan ma'noni bildiradi. Lekin harorat, balandlik, vaqt kabi miqdorlarda 0 — <b>mo'ljal nuqtasi</b>: 0 °C — suvning muzlash harorati, 0 m — dengiz sathi. Masalan, Grinvich vaqti (UTC) bo'yicha UTC+5 vaqt mintaqasi (Toshkent) Grinvichdan 5 soat oldinda, UTC−5 (Nyu-York, qishki vaqt) esa 5 soat orqada.</p>
<p>Endi sonlarning muhim oilasini — <b>butun sonlarni</b> tanishtiramiz. Natural sonlar $1, 2, 3, 4, \ldots$ ni <b>musbat butun sonlar</b> deb ham atashadi. Natural son oldiga minus qo'ysak, <b>manfiy butun son</b> hosil bo'ladi: $-1, -2, -3, -4, \ldots$</p>
<div class="box def"><b>Ta'rif.</b> Musbat butun sonlar (natural sonlar), nol va manfiy butun sonlar birgalikda <b>butun sonlar</b> to'plamini tashkil qiladi: $$\ldots,\ -4,\ -3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ 4,\ \ldots$$</div>
<table class="tbl">
<tr><th>Son</th><th>Musbatmi?</th><th>Manfiymi?</th><th>Butunmi?</th></tr>
<tr><td>$7$</td><td>ha</td><td>yo'q</td><td>ha (natural son)</td></tr>
<tr><td>$-12$</td><td>yo'q</td><td>ha</td><td>ha</td></tr>
<tr><td>$0$</td><td>yo'q</td><td>yo'q</td><td>ha</td></tr>
<tr><td>$-0{,}8$</td><td>yo'q</td><td>ha</td><td>yo'q</td></tr>
<tr><td>$2\frac{1}{4}$</td><td>ha</td><td>yo'q</td><td>yo'q</td></tr>
<tr><td>$-\frac{6}{3}$</td><td>yo'q</td><td>ha</td><td>ha, chunki $-\frac{6}{3} = -2$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Musbat sonlarga musbat butun sonlar ham, musbat oddiy va o'nli kasrlar ham kiradi. Manfiy sonlarga manfiy butun sonlar ham, manfiy oddiy va o'nli kasrlar ham kiradi. "Butun son" — kasr qismi yo'q son, u musbat ham, manfiy ham, nol ham bo'lishi mumkin.</div>

<h3>Avval musbat yo'nalishni tanlaymiz — keyin ishora o'z-o'zidan chiqadi</h3>
<p>Manfiy sonlarni hayotga qo'llashda eng muhim qadam — qaysi yo'nalishni <b>musbat</b> deb olishni kelishib olish. Odatda "yuqori", "kirim", "o'sish", "oldinga" musbat, ularning teskarisi manfiy deb olinadi. Shart buni aytmasa, o'zingiz tanlab, aniq yozib qo'ying.</p>
<div class="box ex"><b>1-misol.</b> Jomolungma (Everest) cho'qqisi dengiz sathidan taxminan 8850 m balandda, O'lik dengiz sathi esa dengiz sathidan taxminan 430 m pastda. Ularning balandligini musbat va manfiy sonlar bilan ifodalang.
<ol class="steps">
<li>Mo'ljal nuqtasi (0 m) — dengiz sathi. Dengiz sathidan yuqorini musbat deb olamiz.</li>
<li>Everest dengiz sathidan yuqorida: balandligi $+8850$ m, ya'ni $8850$ m.</li>
<li>O'lik dengiz sathi pastda bo'lgani uchun uning balandligi manfiy: $-430$ m.</li>
</ol>
<p><b>Javob:</b> Everest: $8850$ m; O'lik dengiz: $-430$ m.</p></div>
<figure class="fig"><svg viewBox="0 0 540 260" role="img" aria-label="Dengiz sathi 0 metr: yuqorida samolyot plyus 1320 metr, pastda suvosti kemasi minus 56 metr"><rect x="20" y="140" width="500" height="110" fill="var(--blue2)" fill-opacity="0.18"/><path d="M20 140 Q45 130 70 140 T120 140 T170 140 T220 140 T270 140 T320 140 T370 140 T420 140 T470 140 T520 140" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="30" y="132" fill="currentColor" font-size="16" font-weight="700">dengiz sathi: 0 m</text><path d="M300 50 l60 -6 l8 -12 l6 0 l-2 14 l30 -2 l0 8 l-30 2 l2 14 l-6 0 l-8 -12 l-60 -2 z" fill="currentColor"/><text x="300" y="92" font-size="16" font-weight="700" fill="var(--blue2)">samolyot: +1320 m</text><rect x="330" y="190" width="90" height="26" rx="13" fill="currentColor"/><rect x="365" y="178" width="18" height="14" fill="currentColor"/><text x="300" y="242" fill="var(--red)" font-size="16" font-weight="700">suvosti kemasi: −56 m</text><line x1="250" y1="140" x2="250" y2="46" stroke="currentColor" stroke-width="2"/><polygon points="250,38 244,50 256,50" fill="currentColor"/><text x="150" y="80" fill="currentColor" font-size="16" >yuqori: «+»</text><line x1="250" y1="140" x2="250" y2="230" stroke="var(--red)" stroke-width="2"/><polygon points="250,238 244,226 256,226" fill="var(--red)"/><text x="150" y="210" fill="var(--red)" font-size="16">past: «−»</text></svg><figcaption>Dengiz sathi — nol. Undan yuqorisi musbat, pastidagi chuqurlik manfiy son bilan yoziladi.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> Bank hisobidagi qoldiqni musbat son deb olaylik. Quyidagi pul o'tkazmalarini ishorali son bilan yozing: a) chiqim 280 000 so'm; b) kirim 165 000 so'm.
<ol class="steps">
<li>Kirim hisobni ko'paytiradi — musbat yo'nalish. Chiqim hisobni kamaytiradi — manfiy yo'nalish.</li>
<li>a) chiqim: $-280\,000$ so'm.</li>
<li>b) kirim: $+165\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> a) $-280\,000$ so'm; b) $+165\,000$ so'm.</p></div>
<div class="box ex"><b>3-misol.</b> Qadoqlash mashinasi har bir paketga 1000 g guruch soladi. Tekshiruvda "+8" yozuvi 1008 g ni bildiradi. 996 g li paketni qanday belgilash kerak?
<ol class="steps">
<li>Belgilangan massa 1000 g — bu "nol" (mo'ljal). "+8" — 8 g ortiqcha.</li>
<li>996 g — bu 1000 g dan $1000 - 996 = 4$ g kam, ya'ni teskari yo'nalish.</li>
</ol>
<p><b>Javob:</b> $-4$ (4 g yetishmaydi).</p></div>
<p>Yana bir qancha hayotiy misollar:</p>
<table class="tbl">
<tr><th>Holat</th><th>Musbat (+)</th><th>Manfiy (−)</th></tr>
<tr><td>Harorat</td><td>0 °C dan yuqori</td><td>0 °C dan past</td></tr>
<tr><td>Balandlik</td><td>dengiz sathidan yuqori</td><td>dengiz sathidan past</td></tr>
<tr><td>Bank hisobi</td><td>kirim, qoldiq</td><td>chiqim, qarz</td></tr>
<tr><td>Lift</td><td>yuqoriga, qavatlar</td><td>pastga, yerto'la qavatlari</td></tr>
<tr><td>Futbol</td><td>urilgan gollar ko'p</td><td>o'tkazib yuborilgan gollar ko'p (gol farqi −3)</td></tr>
<tr><td>Vaqt</td><td>kelajak, "keyin"</td><td>o'tmish, "oldin" (start oldidan "−10 soniya")</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Ishoraning o'zi hech narsani anglatmaydi — uning ma'nosini biz kelishib olamiz. "−3 km shimolga" degani — agar shimol musbat bo'lsa, "3 km janubga" degani. "−7 °C ga o'zgardi" degani — "7 gradus pasaydi" degani.</div>

<h3>Sonlar o'qi — barcha sonlar uchun yagona "chizg'ich"</h3>
<p>Sonlarning joylashuvini ko'rsatish uchun <b>sonlar o'qi</b>dan foydalanamiz. Uni quyidagicha chizamiz:</p>
<ol>
<li>To'g'ri chiziq chizamiz va unda <b>boshlang'ich nuqta</b> — 0 ni belgilaymiz.</li>
<li><b>Birlik kesma</b> tanlaymiz (masalan, 1 cm yoki daftardagi 2 katak). Bu kesma "1" ga mos keladi.</li>
<li>0 dan o'ngga birlik kesmani qayta-qayta qo'yib, $1, 2, 3, \ldots$ sonlarni, chapga qo'yib $-1, -2, -3, \ldots$ sonlarni belgilaymiz.</li>
<li>Chiziqning uchlariga strelka qo'yamiz: o'q ikki tomonga cheksiz davom etadi. Ba'zan faqat o'ng uchiga strelka qo'yiladi — u sonlarning o'sish yo'nalishini ko'rsatadi.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 150" role="img" aria-label="Sonlar o'qi minus 5 dan 5 gacha: chapda manfiy, o'ngda musbat sonlar"><line x1="18" y1="90" x2="542" y2="90" stroke="currentColor" stroke-width="2"/><polygon points="550,90 538,84 538,96" fill="currentColor"/><polygon points="10,90 22,84 22,96" fill="currentColor"/><line x1="40" y1="82" x2="40" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="40" y="118" fill="currentColor" font-size="16" text-anchor="middle">−5</text><line x1="88" y1="82" x2="88" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="88" y="118" fill="currentColor" font-size="16" text-anchor="middle">−4</text><line x1="136" y1="82" x2="136" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="136" y="118" fill="currentColor" font-size="16" text-anchor="middle">−3</text><line x1="184" y1="82" x2="184" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="184" y="118" fill="currentColor" font-size="16" text-anchor="middle">−2</text><line x1="232" y1="82" x2="232" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="232" y="118" fill="currentColor" font-size="16" text-anchor="middle">−1</text><line x1="280" y1="82" x2="280" y2="98" stroke="currentColor" stroke-width="3"/><text x="280" y="118" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="328" y1="82" x2="328" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="328" y="118" fill="currentColor" font-size="16" text-anchor="middle">1</text><line x1="376" y1="82" x2="376" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="376" y="118" fill="currentColor" font-size="16" text-anchor="middle">2</text><line x1="424" y1="82" x2="424" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="424" y="118" fill="currentColor" font-size="16" text-anchor="middle">3</text><line x1="472" y1="82" x2="472" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="472" y="118" fill="currentColor" font-size="16" text-anchor="middle">4</text><line x1="520" y1="82" x2="520" y2="98" stroke="currentColor" stroke-width="1.5"/><text x="520" y="118" fill="currentColor" font-size="16" text-anchor="middle">5</text><rect x="30" y="20" width="242.8" height="30" rx="6" fill="var(--red)" fill-opacity="0.18" stroke="var(--red)"/><text x="160" y="41" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">manfiy sonlar (0 kirmaydi)</text><rect x="287.2" y="20" width="242.8" height="30" rx="6" fill="var(--blue2)" fill-opacity="0.18" stroke="var(--blue2)"/><text x="400" y="41" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">musbat sonlar (0 kirmaydi)</text><line x1="328" y1="135" x2="472" y2="135" stroke="var(--blue2)" stroke-width="2"/><polygon points="482,135 472,130 472,140" fill="var(--blue2)"/><text x="208" y="140" fill="currentColor" font-size="16" text-anchor="middle">o'ngga — kattalashadi</text></svg><figcaption>Sonlar o'qi: 0 — boshlang'ich nuqta, o'ngda musbat, chapda manfiy sonlar. O'ngga yurgan sari sonlar kattalashadi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Gorizontal sonlar o'qida:
<ul>
<li>barcha musbat sonlar 0 ning <b>o'ng</b> tomonida joylashgan;</li>
<li>barcha manfiy sonlar 0 ning <b>chap</b> tomonida joylashgan;</li>
<li>sonlar chapdan o'ngga qarab <b>o'sib</b> boradi;</li>
<li>har bir son o'zidan o'ngdagi istalgan sondan <b>kichik</b>, chapdagi istalgan sondan <b>katta</b>.</li>
</ul></div>
<p>Sonlar o'qidagi nuqtaga mos son shu nuqtaning <b>koordinatasi</b> deyiladi. Masalan, "$A(-3)$" yozuvi "A nuqtaning koordinatasi $-3$ ga teng" deb o'qiladi: A nuqta 0 dan 3 birlik chapda.</p>
<p><b>Kasr va o'nli kasrlarni belgilash.</b> Agar son butun bo'lmasa, avval u qaysi ikki qo'shni butun son orasida ekanini aniqlaymiz. Masalan, $-3{,}5$ soni $-4$ va $-3$ orasida, aynan o'rtada; $2\frac{1}{2}$ soni $2$ va $3$ ning o'rtasida; $-0{,}4$ soni $-1$ va $0$ orasida, 0 ga yaqinroq.</p>
<figure class="fig"><svg viewBox="0 0 560 120" role="img" aria-label="Sonlar o'qida minus 3,5, minus 1 va 2 butun 1/2 belgilangan"><line x1="18" y1="75" x2="542" y2="75" stroke="currentColor" stroke-width="2"/><polygon points="550,75 538,69 538,81" fill="currentColor"/><polygon points="10,75 22,69 22,81" fill="currentColor"/><line x1="40" y1="67" x2="40" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="40" y="103" fill="currentColor" font-size="16" text-anchor="middle">−4</text><line x1="70" y1="67" x2="70" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="70" y="103" fill="currentColor" font-size="16" text-anchor="middle">−3,5</text><line x1="100" y1="67" x2="100" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="100" y="103" fill="currentColor" font-size="16" text-anchor="middle">−3</text><line x1="130" y1="67" x2="130" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="130" y="103" fill="currentColor" font-size="16" text-anchor="middle">−2,5</text><line x1="160" y1="67" x2="160" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="160" y="103" fill="currentColor" font-size="16" text-anchor="middle">−2</text><line x1="190" y1="67" x2="190" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="190" y="103" fill="currentColor" font-size="16" text-anchor="middle">−1,5</text><line x1="220" y1="67" x2="220" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="220" y="103" fill="currentColor" font-size="16" text-anchor="middle">−1</text><line x1="250" y1="67" x2="250" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="250" y="103" fill="currentColor" font-size="16" text-anchor="middle">−0,5</text><line x1="280" y1="67" x2="280" y2="83" stroke="currentColor" stroke-width="3"/><text x="280" y="103" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="310" y1="67" x2="310" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="310" y="103" fill="currentColor" font-size="16" text-anchor="middle">0,5</text><line x1="340" y1="67" x2="340" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="340" y="103" fill="currentColor" font-size="16" text-anchor="middle">1</text><line x1="370" y1="67" x2="370" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="370" y="103" fill="currentColor" font-size="16" text-anchor="middle">1,5</text><line x1="400" y1="67" x2="400" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="400" y="103" fill="currentColor" font-size="16" text-anchor="middle">2</text><line x1="430" y1="67" x2="430" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="430" y="103" fill="currentColor" font-size="16" text-anchor="middle">2,5</text><line x1="460" y1="67" x2="460" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="460" y="103" fill="currentColor" font-size="16" text-anchor="middle">3</text><line x1="490" y1="67" x2="490" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="490" y="103" fill="currentColor" font-size="16" text-anchor="middle">3,5</text><line x1="520" y1="67" x2="520" y2="83" stroke="currentColor" stroke-width="1.5"/><text x="520" y="103" fill="currentColor" font-size="16" text-anchor="middle">4</text><circle cx="70" cy="75" r="6" fill="var(--red)" stroke="var(--red)" stroke-width="2"/><text x="70" y="59" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">A = −3,5</text><circle cx="220" cy="75" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><text x="220" y="59" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">B = −1</text><circle cx="430" cy="75" r="6" fill="var(--red)" stroke="var(--red)" stroke-width="2"/><text x="430" y="59" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">C = 2½</text></svg><figcaption>Birlik kesma ikkiga bo'lingan: −3,5 nuqtasi −4 va −3 ning o'rtasida, 2½ esa 2 va 3 ning o'rtasida.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Sonlar o'qida $0$; $2{,}3$ va $-3$ ni belgilang va ularni o'sish tartibida yozing.
<ol class="steps">
<li>$-3$ — 0 dan 3 birlik chapda; $2{,}3$ — 2 va 3 orasida, 2 ga yaqinroq.</li>
<li>Eng chapda $-3$, keyin $0$, eng o'ngda $2{,}3$.</li>
<li>O'sish tartibi — chapdan o'ngga o'qiymiz.</li>
</ol>
<p><b>Javob:</b> $-3;\ 0;\ 2{,}3$.</p></div>
<p><b>Masshtab tanlash.</b> Sonlar katta bo'lsa, har bir birlikni alohida chizish noqulay. Shunda bitta bo'linmani, masalan, 5 yoki 10 birlik deb olamiz. Bu — o'qning <b>masshtabi</b>. Dekabrda O'zbekiston shimolida harorat −27 °C gacha tushishi, martda esa o'rtacha −1 °C bo'lishi mumkin. Ularni belgilash uchun 1 bo'linmani 5 birlik deb olamiz:</p>
<figure class="fig"><svg viewBox="0 0 580 120" role="img" aria-label="Masshtabli sonlar o'qi: minus 27 va minus 1 gradus"><line x1="18" y1="70" x2="562" y2="70" stroke="currentColor" stroke-width="2"/><polygon points="570,70 558,64 558,76" fill="currentColor"/><polygon points="10,70 22,64 22,76" fill="currentColor"/><line x1="40" y1="62" x2="40" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="40" y="98" fill="currentColor" font-size="16" text-anchor="middle">−30</text><line x1="102.5" y1="62" x2="102.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="102.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">−25</text><line x1="165" y1="62" x2="165" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="165" y="98" fill="currentColor" font-size="16" text-anchor="middle">−20</text><line x1="227.5" y1="62" x2="227.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="227.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">−15</text><line x1="290" y1="62" x2="290" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="290" y="98" fill="currentColor" font-size="16" text-anchor="middle">−10</text><line x1="352.5" y1="62" x2="352.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="352.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">−5</text><line x1="415" y1="62" x2="415" y2="78" stroke="currentColor" stroke-width="3"/><text x="415" y="98" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="477.5" y1="62" x2="477.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="477.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">5</text><line x1="540" y1="62" x2="540" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="540" y="98" fill="currentColor" font-size="16" text-anchor="middle">10</text><circle cx="77.5" cy="70" r="6" fill="var(--red)" stroke="var(--red)" stroke-width="2"/><text x="77.5" y="54" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">−27 °C</text><circle cx="402.5" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><text x="402.5" y="54" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">−1 °C</text></svg><figcaption>Bir bo'linma 5 birlik. −27 nuqtasi −30 va −25 orasida: −30 dan 3 birlik o'ngda, −25 dan 2 birlik chapda. −1 esa 0 ning yonida.</figcaption></figure>

<h3>Qarama-qarshi sonlar va modul — noldan bir xil uzoqlikda</h3>
<p>Sonlar o'qida 3 va −3 ga qarang. Ular 0 dan bir xil — 3 birlik masofada, faqat turli tomonda joylashgan. Go'yo 0 nuqtaga ko'zgu qo'yilgan-u, 3 ning aksi −3 bo'lib ko'ringan.</p>
<div class="box def"><b>Ta'rif.</b> Faqat ishorasi bilan farq qiladigan ikki son <b>qarama-qarshi sonlar</b> deyiladi. $a$ songa qarama-qarshi son $-a$ bilan belgilanadi. Masalan, $5$ va $-5$, $-2{,}7$ va $2{,}7$, $\frac{1}{3}$ va $-\frac{1}{3}$ — qarama-qarshi sonlar. $0$ ning qarama-qarshisi — o'zi.</div>
<p>Manfiy sonning qarama-qarshisi musbat son bo'ladi: $-(-8) = 8$. Bu yozuvni "minus sakkizga qarama-qarshi son sakkizga teng" deb o'qiymiz.</p>
<figure class="fig"><svg viewBox="0 0 560 160" role="img" aria-label="3 va minus 3 qarama-qarshi sonlar, ikkalasi ham noldan 3 birlik uzoqlikda"><line x1="18" y1="110" x2="542" y2="110" stroke="currentColor" stroke-width="2"/><polygon points="550,110 538,104 538,116" fill="currentColor"/><polygon points="10,110 22,104 22,116" fill="currentColor"/><line x1="40" y1="102" x2="40" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="40" y="138" fill="currentColor" font-size="16" text-anchor="middle">−5</text><line x1="88" y1="102" x2="88" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="88" y="138" fill="currentColor" font-size="16" text-anchor="middle">−4</text><line x1="136" y1="102" x2="136" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="136" y="138" fill="currentColor" font-size="16" text-anchor="middle">−3</text><line x1="184" y1="102" x2="184" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="184" y="138" fill="currentColor" font-size="16" text-anchor="middle">−2</text><line x1="232" y1="102" x2="232" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="232" y="138" fill="currentColor" font-size="16" text-anchor="middle">−1</text><line x1="280" y1="102" x2="280" y2="118" stroke="currentColor" stroke-width="3"/><text x="280" y="138" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="328" y1="102" x2="328" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="328" y="138" fill="currentColor" font-size="16" text-anchor="middle">1</text><line x1="376" y1="102" x2="376" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="376" y="138" fill="currentColor" font-size="16" text-anchor="middle">2</text><line x1="424" y1="102" x2="424" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="424" y="138" fill="currentColor" font-size="16" text-anchor="middle">3</text><line x1="472" y1="102" x2="472" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="472" y="138" fill="currentColor" font-size="16" text-anchor="middle">4</text><line x1="520" y1="102" x2="520" y2="118" stroke="currentColor" stroke-width="1.5"/><text x="520" y="138" fill="currentColor" font-size="16" text-anchor="middle">5</text><circle cx="136" cy="110" r="6" fill="var(--red)" stroke="var(--red)" stroke-width="2"/><circle cx="424" cy="110" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><path d="M280 100 Q208 40 136 100" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/><path d="M280 100 Q352 40 424 100" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="5 4"/><text x="208" y="50" fill="currentColor" font-size="16" text-anchor="middle">3 birlik</text><text x="352" y="50" fill="currentColor" font-size="16" text-anchor="middle">3 birlik</text><text x="280" y="22" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">|−3| = |3| = 3</text></svg><figcaption>3 va −3 — qarama-qarshi sonlar: ular 0 dan bir xil masofada, lekin har xil tomonda. Masofa — sonning moduli.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Sonlar o'qida son tasvirlangan nuqtadan 0 gacha bo'lgan masofa shu sonning <b>moduli</b> (absolyut qiymati) deyiladi va $|a|$ ko'rinishida yoziladi. Masalan, $|-3| = 3$, $|3| = 3$, $|0| = 0$, $|-4{,}5| = 4{,}5$.</div>
<div class="box rule"><b>Qoida.</b> Musbat sonning moduli — sonning o'zi; manfiy sonning moduli — unga qarama-qarshi musbat son; nolning moduli — nol. Modul — masofa, shuning uchun u <b>hech qachon manfiy bo'lmaydi</b>. Qarama-qarshi sonlarning modullari teng: $|-a| = |a|$.</div>
<p><b>Ikki nuqta orasidagi masofa.</b> Sonlar o'qida birliklarni sanab, ikki son orasidagi masofani topish oson. Agar sonlar 0 ning turli tomonida bo'lsa, ularning modullarini qo'shamiz: $-4$ dan $3$ gacha masofa $4 + 3 = 7$ birlik. Agar bir tomonda bo'lsa, katta modulidan kichigini ayiramiz: $-9$ dan $-2$ gacha masofa $9 - 2 = 7$ birlik.</p>
<div class="box ex"><b>5-misol.</b> Mars ekvatorida kunduzi harorat 20 °C, kechasi −50 °C. Ikki harorat orasidagi farq necha gradus?
<ol class="steps">
<li>Termometrni tik sonlar o'qi deb tasavvur qilamiz: 20 va −50 nol bilan ajralgan.</li>
<li>−50 dan 0 gacha — 50 gradus, 0 dan 20 gacha — 20 gradus.</li>
<li>Jami: $50 + 20 = 70$ gradus.</li>
</ol>
<p><b>Javob:</b> 70 gradus.</p></div>

<h3>Sonlarni taqqoslash — o'ngdagisi har doim katta</h3>
<p>Sonlar o'qi sonlarni taqqoslash uchun juda qulay. Ikki sondan qaysi biri o'ngda joylashgan bo'lsa, o'shanisi katta.</p>
<figure class="fig"><svg viewBox="0 0 560 130" role="img" aria-label="Sonlar o'qida minus 5, minus 2 va 3"><line x1="18" y1="80" x2="542" y2="80" stroke="currentColor" stroke-width="2"/><polygon points="550,80 538,74 538,86" fill="currentColor"/><polygon points="10,80 22,74 22,86" fill="currentColor"/><line x1="40" y1="72" x2="40" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="40" y="108" fill="currentColor" font-size="16" text-anchor="middle">−6</text><line x1="88" y1="72" x2="88" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="88" y="108" fill="currentColor" font-size="16" text-anchor="middle">−5</text><line x1="136" y1="72" x2="136" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="136" y="108" fill="currentColor" font-size="16" text-anchor="middle">−4</text><line x1="184" y1="72" x2="184" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="184" y="108" fill="currentColor" font-size="16" text-anchor="middle">−3</text><line x1="232" y1="72" x2="232" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="232" y="108" fill="currentColor" font-size="16" text-anchor="middle">−2</text><line x1="280" y1="72" x2="280" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="280" y="108" fill="currentColor" font-size="16" text-anchor="middle">−1</text><line x1="328" y1="72" x2="328" y2="88" stroke="currentColor" stroke-width="3"/><text x="328" y="108" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="376" y1="72" x2="376" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="376" y="108" fill="currentColor" font-size="16" text-anchor="middle">1</text><line x1="424" y1="72" x2="424" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="424" y="108" fill="currentColor" font-size="16" text-anchor="middle">2</text><line x1="472" y1="72" x2="472" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="472" y="108" fill="currentColor" font-size="16" text-anchor="middle">3</text><line x1="520" y1="72" x2="520" y2="88" stroke="currentColor" stroke-width="1.5"/><text x="520" y="108" fill="currentColor" font-size="16" text-anchor="middle">4</text><circle cx="88" cy="80" r="6" fill="var(--red)" stroke="var(--red)" stroke-width="2"/><text x="88" y="64" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">−5</text><circle cx="232" cy="80" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><text x="232" y="64" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">−2</text><circle cx="472" cy="80" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><text x="472" y="64" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">3</text><text x="160" y="125" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">−5 &lt; −2</text><text x="352" y="125" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">−2 &lt; 3</text></svg><figcaption>O'ngdagi son katta: −2 soni −5 dan o'ngda, 3 esa −2 dan o'ngda. Demak, −5 < −2 < 3.</figcaption></figure>
<p>3 soni −2 dan o'ngda joylashgan. Bunda "−2 soni 3 dan kichik" deymiz va $-2 < 3$ deb yozamiz. −5 soni −2 dan chapda. Bunda "−2 soni −5 dan katta" deymiz va $-2 > -5$ deb yozamiz.</p>
<table class="tbl">
<tr><th>Belgi</th><th>Ma'nosi</th><th>Misol</th></tr>
<tr><td>$<$</td><td>kichik</td><td>$-7 < -1$</td></tr>
<tr><td>$>$</td><td>katta</td><td>$0 > -4{,}5$</td></tr>
<tr><td>$\le$</td><td>kichik yoki teng</td><td>$a \le 4$: 4 ham kiradi</td></tr>
<tr><td>$\ge$</td><td>katta yoki teng</td><td>$a \ge -2$: −2 ham kiradi</td></tr>
</table>
<div class="box rule"><b>Qoida.</b> Taqqoslashning uch qoidasi:
<ol>
<li>Har qanday musbat son 0 dan katta, har qanday manfiy son 0 dan kichik.</li>
<li>Har qanday musbat son har qanday manfiy sondan katta: $0{,}1 > -1000$.</li>
<li>Ikki manfiy sondan <b>moduli kichigi katta</b>: $-2 > -5$, chunki $|-2| = 2 < 5 = |-5|$. Ya'ni 0 ga yaqinroq bo'lgan manfiy son kattaroq.</li>
</ol></div>
<p>Uchinchi qoida boshida g'alati tuyulishi mumkin: "5 katta-ku, nega −5 kichik?" Haroratni eslang: −5 °C va −2 °C dan qaysi biri sovuqroq? Albatta −5 °C! Sovuqroq — demak, harorat pastroq, ya'ni son kichikroq. Yoki qarzni eslang: 5000 so'm qarzi bor odam 2000 so'm qarzi bor odamdan "kambag'alroq": $-5000 < -2000$.</p>
<div class="box ex"><b>6-misol.</b> −27 °C va −1 °C haroratlarni tengsizlik belgisi bilan taqqoslang.
<ol class="steps">
<li>Ikkala son manfiy. Ularning modullari: $|-27| = 27$, $|-1| = 1$.</li>
<li>Moduli kichigi katta: $1 < 27$, demak $-1 > -27$.</li>
<li>Sonlar o'qida ham −1 soni −27 dan o'ngda joylashgan.</li>
</ol>
<p><b>Javob:</b> $-1 > -27$ yoki, xuddi shu, $-27 < -1$.</p></div>
<div class="box ex"><b>7-misol.</b> $-\frac{1}{2}$ va $-\frac{1}{3}$ ni taqqoslang.
<ol class="steps">
<li>Modullarni umumiy maxrajga keltiramiz: $\frac{1}{2} = \frac{3}{6}$, $\frac{1}{3} = \frac{2}{6}$.</li>
<li>$\frac{2}{6} < \frac{3}{6}$, ya'ni $-\frac{1}{3}$ ning moduli kichik.</li>
<li>Moduli kichigi katta: $-\frac{1}{3} > -\frac{1}{2}$.</li>
</ol>
<p><b>Javob:</b> $-\frac{1}{2} < -\frac{1}{3}$.</p></div>

<h3>Tartiblash: o'sish tartibi — chapdan o'ngga, kamayish tartibi — o'ngdan chapga</h3>
<p>Sonlarni <b>o'sish tartibida</b> yozish — eng kichigidan boshlab eng kattasigacha yozish. <b>Kamayish tartibida</b> yozish — eng kattasidan boshlab eng kichigigacha yozish. Sonlarni sonlar o'qiga joylashtirsak, o'sish tartibi chapdan o'ngga o'qilgan tartib bo'ladi.</p>
<div class="box ex"><b>8-misol.</b> $-2{,}7;\ 1\frac{1}{3};\ -4\frac{3}{4};\ 1;\ -0{,}4$ sonlarini o'sish tartibida yozing.
<ol class="steps">
<li>Manfiylarni ajratamiz: $-2{,}7;\ -4\frac{3}{4};\ -0{,}4$. Musbatlar: $1\frac{1}{3};\ 1$.</li>
<li>Manfiylar orasida moduli kattasi eng kichik: $4\frac{3}{4} = 4{,}75 > 2{,}7 > 0{,}4$, demak $-4\frac{3}{4} < -2{,}7 < -0{,}4$.</li>
<li>Musbatlar: $1 < 1\frac{1}{3}$.</li>
<li>Avval manfiylar, keyin musbatlar.</li>
</ol>
<p><b>Javob:</b> $-4\frac{3}{4};\ -2{,}7;\ -0{,}4;\ 1;\ 1\frac{1}{3}$.</p></div>
<div class="box ex"><b>9-misol.</b> Gobi cho'lida o'rtacha tungi harorat: yanvar −20 °C, mart −10 °C, may +9 °C, iyul +18 °C, noyabr −9 °C, dekabr −15 °C. Oylarni harorat kamayib borishi tartibida yozing.
<ol class="steps">
<li>Eng iliq oylar — musbat haroratli: iyul (18), may (9).</li>
<li>Manfiylar: moduli kichigi katta — $-9 > -10 > -15 > -20$.</li>
<li>Demak: $18 > 9 > -9 > -10 > -15 > -20$.</li>
</ol>
<p><b>Javob:</b> iyul, may, noyabr, mart, dekabr, yanvar.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Tartiblashda avval sonlarni uch guruhga ajrating: manfiylar, nol, musbatlar. Manfiylarni ichida "modul katta — son kichik" qoidasi bilan, musbatlarni odatdagidek tartiblang. Keyin guruhlarni birlashtiring.</div>

<h3>Tik sonlar o'qi: termometr, lift va chuqurlik</h3>
<p>Sonlar o'qi faqat gorizontal emas, <b>vertikal</b> ham bo'lishi mumkin. Termometr shkalasi, binoning qavatlari, dengiz chuqurligi — barchasi tik sonlar o'qi. Bunda musbat yo'nalish odatda <b>yuqoriga</b> qaratiladi: yuqoridagi son katta, pastdagi son kichik.</p>
<ul>
<li>Termometrda −18 °C belgisi −12 °C belgisidan pastda, shuning uchun $-18 < -12$.</li>
<li>Savdo markazida "−2" tugmasi — ikkinchi yerto'la qavati: u "−1" dan pastda, ya'ni $-2 < -1$.</li>
<li>Suvosti kemasi −120 m chuqurlikdan 45 m ko'tarilsa, u −75 m da bo'ladi: tik o'qda 45 birlik yuqoriga yurdik.</li>
</ul>
<div class="box ex"><b>10-misol.</b> Shaxtada yer sathi 0 deb olingan, har bir sath — 1 birlik. Lift −3-sathdan +4-sathga ko'tarildi. U necha sath o'tdi?
<ol class="steps">
<li>−3 dan 0 gacha — 3 sath.</li>
<li>0 dan +4 gacha — 4 sath.</li>
<li>Jami $3 + 4 = 7$ sath (bu −3 va 4 orasidagi masofa).</li>
</ol>
<p><b>Javob:</b> 7 sath.</p></div>

<h3>Qo'shtengsizlik va sonlar oralig'i</h3>
<p>Ba'zan son ikki chegara orasida bo'lishi kerak. Buni <b>qo'shtengsizlik</b> bilan yozamiz. Masalan, $-9 \le a < 5$ yozuvi "−9 soni $a$ dan kichik yoki teng, $a$ soni esa 5 dan kichik" deb o'qiladi. Bunda −9 kiradi ($\le$ belgisi), 5 esa kirmaydi ($<$ belgisi).</p>
<figure class="fig"><svg viewBox="0 0 580 120" role="img" aria-label="Minus 9 dan 4 gacha butun sonlar belgilangan, minus 9 kiradi, 5 kirmaydi"><line x1="18" y1="70" x2="562" y2="70" stroke="currentColor" stroke-width="2"/><polygon points="570,70 558,64 558,76" fill="currentColor"/><polygon points="10,70 22,64 22,76" fill="currentColor"/><line x1="40" y1="62" x2="40" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="40" y="98" fill="currentColor" font-size="16" text-anchor="middle">−10</text><line x1="71.3" y1="62" x2="71.3" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="71.3" y="98" fill="currentColor" font-size="16" text-anchor="middle">−9</text><line x1="102.5" y1="62" x2="102.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="102.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">−8</text><line x1="133.8" y1="62" x2="133.8" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="133.8" y="98" fill="currentColor" font-size="16" text-anchor="middle">−7</text><line x1="165" y1="62" x2="165" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="165" y="98" fill="currentColor" font-size="16" text-anchor="middle">−6</text><line x1="196.3" y1="62" x2="196.3" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="196.3" y="98" fill="currentColor" font-size="16" text-anchor="middle">−5</text><line x1="227.5" y1="62" x2="227.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="227.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">−4</text><line x1="258.8" y1="62" x2="258.8" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="258.8" y="98" fill="currentColor" font-size="16" text-anchor="middle">−3</text><line x1="290" y1="62" x2="290" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="290" y="98" fill="currentColor" font-size="16" text-anchor="middle">−2</text><line x1="321.3" y1="62" x2="321.3" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="321.3" y="98" fill="currentColor" font-size="16" text-anchor="middle">−1</text><line x1="352.5" y1="62" x2="352.5" y2="78" stroke="currentColor" stroke-width="3"/><text x="352.5" y="98" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">0</text><line x1="383.8" y1="62" x2="383.8" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="383.8" y="98" fill="currentColor" font-size="16" text-anchor="middle">1</text><line x1="415" y1="62" x2="415" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="415" y="98" fill="currentColor" font-size="16" text-anchor="middle">2</text><line x1="446.3" y1="62" x2="446.3" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="446.3" y="98" fill="currentColor" font-size="16" text-anchor="middle">3</text><line x1="477.5" y1="62" x2="477.5" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="477.5" y="98" fill="currentColor" font-size="16" text-anchor="middle">4</text><line x1="508.8" y1="62" x2="508.8" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="508.8" y="98" fill="currentColor" font-size="16" text-anchor="middle">5</text><line x1="540" y1="62" x2="540" y2="78" stroke="currentColor" stroke-width="1.5"/><text x="540" y="98" fill="currentColor" font-size="16" text-anchor="middle">6</text><circle cx="71.3" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="102.5" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="133.8" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="165" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="196.3" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="227.5" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="258.8" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="290" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="321.3" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="352.5" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="383.8" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="415" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="446.3" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="477.5" cy="70" r="6" fill="var(--blue2)" stroke="var(--blue2)" stroke-width="2"/><circle cx="508.8" cy="70" r="6" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><text x="71.3" y="40" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">−9 kiradi (≤)</text><text x="508.8" y="40" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">5 kirmaydi (&lt;)</text></svg><figcaption>−9 ≤ a < 5 shartini qanoatlantiruvchi butun sonlar: −9, −8, …, 3, 4 — jami 14 ta. To'ldirilgan nuqta kiradi, bo'sh nuqta kirmaydi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> $a$ — butun son va $-9 \le a < 5$. a) $a$ ning barcha qiymatlarini toping. b) Ulardan qaysilari tub son?
<ol class="steps">
<li>a) −9 dan boshlab 4 gacha: $-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4$ — jami 14 ta.</li>
<li>b) Tub sonlar faqat natural sonlar orasida bo'ladi (1 tub emas): $2$ va $3$.</li>
</ol>
<p><b>Javob:</b> a) 14 ta son: −9 dan 4 gacha; b) 2 va 3.</p></div>
<p><b>Ikki son orasida doim yana son bor.</b> −3 va 2,3 orasida, masalan, 0 bor. 0 va 2,3 orasida 1 bor; 1 va 2,3 orasida 2 bor; 2 va 2,3 orasida 2,1 bor; 2,1 va 2,3 orasida 2,2 bor... Bu jarayonni cheksiz davom ettirish mumkin: istalgan ikki son orasida yana bitta (aslida cheksiz ko'p) son topiladi. Ikki son orasidagi bunday sonlardan biri — ularning o'rtasi: masalan, $2{,}1$ va $2{,}2$ ning o'rtasi $2{,}15$. Butun sonlar bilan esa bunday emas: $-3$ va $-2$ orasida birorta ham butun son yo'q.</p>
<div class="box tip"><b>Eslab qoling.</b> Eng katta musbat butun son ham, eng kichik manfiy butun son ham <b>yo'q</b> — sonlar o'qi ikkala tomonga cheksiz davom etadi. Ammo eng kichik musbat butun son bor — bu $1$, eng katta manfiy butun son ham bor — bu $-1$.</div>

<h3>Manfiy sonlar tarixi: qarzdan boshlangan yo'l</h3>
<div class="box fact"><b>Tarixdan.</b> Manfiy sonlarni birinchilardan bo'lib qadimgi Xitoy matematiklari qo'llagan. "To'qqiz bo'limdagi matematika san'ati" kitobida hisob tayoqchalari ishlatilgan: qizil tayoqchalar musbat, qora tayoqchalar manfiy sonlarni bildirgan.</div>
<div class="box fact"><b>Tarixdan.</b> Hind matematigi Brahmagupta 628-yilda yozgan asarida musbat sonlarni "boylik", manfiy sonlarni "qarz" deb atab, ular ustida amallar qoidalarini bayon qilgan. Nolni alohida son sifatida qarash ham uning asarida uchraydi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Yevropada manfiy sonlar uzoq vaqt shubha bilan qabul qilingan. XVI asrda nemis matematigi Mixael Shtifel ularni "absurd sonlar" (bema'ni sonlar) deb atagan. Faqat XVII–XVIII asrlarda, sonlar o'qi va koordinatalar keng tarqalgach, manfiy sonlar to'la huquqli sonlarga aylandi. Bugun esa ularsiz na ob-havo ma'lumoti, na bank hisobi, na kompyuter dasturi ishlaydi.</div>

<h3>Ko'p uchraydigan xatolar va ularni tuzatish</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$-8 > -3$, chunki 8 soni 3 dan katta." Noto'g'ri! Manfiy sonlarda moduli kattasi <b>kichik</b>: $-8 < -3$. Sonlar o'qida −8 soni −3 dan chapda.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "0 — musbat son" yoki "0 — eng kichik son". Noto'g'ri! 0 musbat ham, manfiy ham emas, va har qanday manfiy son 0 dan kichik.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $-3{,}5$ ni $-3$ va $-2$ orasiga qo'yish. Noto'g'ri! $-3{,}5$ — bu $-3$ dan yana yarim birlik <b>chapda</b>, ya'ni $-4$ va $-3$ orasida.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Modul manfiy bo'lishi mumkin: $|-6| = -6$." Noto'g'ri! Modul — masofa, u manfiy bo'lmaydi: $|-6| = 6$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> −50 °C va 20 °C orasidagi farqni $50 - 20 = 30$ deb hisoblash. Noto'g'ri! Sonlar 0 ning turli tomonida — masofalar qo'shiladi: $50 + 20 = 70$ gradus.</div>

<h3>Xulosa</h3>
<ul>
<li>Musbat sonlar — 0 dan katta, manfiy sonlar — 0 dan kichik ("−" ishorali). <b>0 musbat ham, manfiy ham emas.</b></li>
<li>Butun sonlar: $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$ — natural sonlar, nol va manfiy butun sonlar.</li>
<li>Manfiy sonlar qarama-qarshi yo'nalishdagi miqdorlarni ifodalaydi; avval qaysi yo'nalish musbat ekanini tanlaymiz.</li>
<li>Sonlar o'qi: boshlang'ich nuqta 0, birlik kesma, yo'nalish. Musbatlar o'ngda, manfiylar chapda.</li>
<li>Qarama-qarshi sonlar: $a$ va $-a$; $-(-a) = a$. Modul — 0 gacha masofa: $|-5| = |5| = 5$, modul manfiy bo'lmaydi.</li>
<li>Sonlar o'qida o'ngdagi son katta. Musbat > 0 > manfiy. Ikki manfiydan moduli kichigi katta.</li>
<li>Belgilar: $<$ kichik, $>$ katta, $\le$ kichik yoki teng, $\ge$ katta yoki teng.</li>
<li>O'sish tartibi — chapdan o'ngga, kamayish tartibi — o'ngdan chapga.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Samolyot dengiz sathidan 1320 m balandlikda uchmoqda, suvosti kemasi esa dengiz sathidan 56 m pastda suzmoqda. Ularning balandligini musbat va manfiy sonlar bilan ifodalang.`,
      steps: String.raw`<ol class="steps"><li>Mo'ljal (0 m) — dengiz sathi, yuqori — musbat yo'nalish.</li><li>Samolyot yuqorida: $+1320$ m.</li><li>Suvosti kemasi pastda: $-56$ m.</li></ol>`,
      a: String.raw`samolyot: 1320 m (+1320 m), suvosti kemasi: −56 m`
    },
    {
      q: String.raw`Sonlarni uch guruhga ajrating: musbat, manfiy, na musbat, na manfiy: $7;\ -3;\ 0;\ -0{,}8;\ \frac{2}{5};\ -3\frac{3}{8};\ 1{,}8$.`,
      steps: String.raw`<ol class="steps"><li>Minus ishorali sonlar manfiy: $-3;\ -0{,}8;\ -3\frac{3}{8}$.</li><li>Ishorasiz (noldan katta) sonlar musbat: $7;\ \frac{2}{5};\ 1{,}8$.</li><li>$0$ — na musbat, na manfiy.</li></ol>`,
      a: String.raw`musbat: 7; 2/5; 1,8. Manfiy: −3; −0,8; −3 3/8. Na musbat, na manfiy: 0`
    },
    {
      q: String.raw`Har bir miqdorning ma'nosini tushuntiring: a) ishchining ish haqiga tuzatish −15 000 so'm; b) liftning harakati +2 qavat; d) agar −7 °C harorat 7 gradusga pasayganini bildirsa, +5 °C nimani bildiradi?`,
      steps: String.raw`<ol class="steps"><li>a) Minus — kamayish: ish haqi 15 000 so'mga kamaytirilgan (ushlab qolingan).</li><li>b) Plyus — yuqoriga: lift 2 qavat yuqoriga ko'tarilgan.</li><li>d) Minus pasayishni bildirsa, plyus — ko'tarilishni: harorat 5 gradusga ko'tarilgan.</li></ol>`,
      a: String.raw`a) 15 000 so'mga kamaytirilgan; b) 2 qavat yuqoriga; d) harorat 5 gradusga ko'tarilgan`
    },
    {
      q: String.raw`Sonlar o'qida $-1$; $-3{,}5$ va $2\frac{1}{2}$ ni belgilang va ularni kamayib borish tartibida yozing.`,
      steps: String.raw`<ol class="steps"><li>$-1$ — 0 dan 1 birlik chapda.</li><li>$-3{,}5$ — $-4$ va $-3$ ning o'rtasida.</li><li>$2\frac{1}{2}$ — 2 va 3 ning o'rtasida.</li><li>Kamayish tartibi — o'ngdan chapga o'qiymiz: $2\frac{1}{2};\ -1;\ -3{,}5$.</li></ol>`,
      a: String.raw`2 1/2; −1; −3,5`
    },
    {
      q: String.raw`Dekabrda harorat −27 °C gacha tushdi, martda o'rtacha −1 °C bo'ldi. Ikki haroratni tengsizlik belgisi bilan taqqoslang.`,
      steps: String.raw`<ol class="steps"><li>Ikkala son manfiy: $|-27| = 27$, $|-1| = 1$.</li><li>Moduli kichigi katta: $-1 > -27$.</li><li>Sonlar o'qida (1 bo'linma = 5 birlik) −1 soni −27 dan o'ngda.</li></ol>`,
      a: String.raw`−27 < −1 (yoki −1 > −27)`
    },
    {
      q: String.raw`Bo'sh joyga $<$ yoki $>$ belgisini qo'ying: a) $0 \ \square\ -3$; b) $-2{,}1 \ \square\ 1{,}2$; d) $-15 \ \square\ 15$; e) $23 \ \square\ -24$; f) $-14 \ \square\ 12$; g) $-11 \ \square\ -33$.`,
      steps: String.raw`<ol class="steps"><li>a) Manfiy son 0 dan kichik: $0 > -3$.</li><li>b) Manfiy < musbat: $-2{,}1 < 1{,}2$.</li><li>d) $-15 < 15$.</li><li>e) Musbat > manfiy: $23 > -24$ (modulga qaramaymiz!).</li><li>f) $-14 < 12$.</li><li>g) Ikki manfiydan moduli kichigi katta: $11 < 33$, demak $-11 > -33$.</li></ol>`,
      a: String.raw`a) >; b) <; d) <; e) >; f) <; g) >`
    },
    {
      q: String.raw`Sonlarni o'sish tartibida yozing: $-2{,}7;\ 1\frac{1}{3};\ -4\frac{3}{4};\ 1;\ -0{,}4$.`,
      steps: String.raw`<ol class="steps"><li>Manfiylar: $-4\frac{3}{4} = -4{,}75$, $-2{,}7$, $-0{,}4$. Moduli kattasi kichik: $-4{,}75 < -2{,}7 < -0{,}4$.</li><li>Musbatlar: $1 < 1\frac{1}{3}$.</li><li>Birlashtiramiz.</li></ol>`,
      a: String.raw`−4 3/4; −2,7; −0,4; 1; 1 1/3`
    },
    {
      q: String.raw`Sonlarni kamayib borish tartibida yozing: $5;\ -3\frac{1}{2};\ -0{,}9;\ -3{,}2;\ 0{,}3$.`,
      steps: String.raw`<ol class="steps"><li>Musbatlar: $5 > 0{,}3$.</li><li>Manfiylar: $|-0{,}9| = 0{,}9$, $|-3{,}2| = 3{,}2$, $|-3\frac{1}{2}| = 3{,}5$. Moduli kichigi katta: $-0{,}9 > -3{,}2 > -3{,}5$.</li><li>Avval musbatlar, keyin manfiylar.</li></ol>`,
      a: String.raw`5; 0,3; −0,9; −3,2; −3 1/2`
    },
    {
      q: String.raw`$a$ — butun son va $-9 \le a < 5$. a) $a$ ning nechta qiymati bor? b) $a$ tub son bo'lsa, uning barcha qiymatlarini toping.`,
      steps: String.raw`<ol class="steps"><li>$\le$ belgisi: −9 kiradi; $<$ belgisi: 5 kirmaydi.</li><li>Qiymatlar: −9, −8, …, −1 (9 ta), 0 (1 ta), 1, 2, 3, 4 (4 ta) — jami $9 + 1 + 4 = 14$ ta.</li><li>Tub sonlar faqat 2 dan boshlanadi: 2 va 3 (4 — murakkab).</li></ol>`,
      a: String.raw`a) 14 ta; b) 2 va 3`
    },
    {
      q: String.raw`Mars ekvatorida kunduzi harorat 20 °C, kechasi esa −50 °C bo'lishi mumkin. Bu ikki harorat ko'rsatkichining farqi necha gradus?`,
      steps: String.raw`<ol class="steps"><li>Termometrni tik sonlar o'qi deb olamiz: −50 va 20 sonlari 0 ning turli tomonida.</li><li>−50 dan 0 gacha 50 gradus, 0 dan 20 gacha 20 gradus.</li><li>$50 + 20 = 70$.</li></ol>`,
      a: String.raw`70 gradus`
    },
    {
      q: String.raw`Rahim akaning A, B va C do'konlarida bir kunlik hisob qoldiqlari mos ravishda −3 250 000 so'm, +760 000 so'm va −2 180 000 so'm bo'ldi. Qaysi do'kon a) eng ko'p foyda; b) eng ko'p zarar keltirdi?`,
      steps: String.raw`<ol class="steps"><li>Musbat qoldiq — foyda, manfiy — zarar.</li><li>a) Yagona musbat son — B: 760 000 so'm foyda.</li><li>b) Manfiylardan eng kichigi (moduli eng katta): $-3\,250\,000 < -2\,180\,000$ — A do'kon.</li></ol>`,
      a: String.raw`a) B do'kon; b) A do'kon`
    },
    {
      q: String.raw`Quyidagi sonlar mavjudmi? Mavjud bo'lsa, toping: a) eng katta musbat butun son; b) eng kichik musbat butun son; d) eng katta manfiy butun son; e) eng kichik manfiy butun son.`,
      steps: String.raw`<ol class="steps"><li>a) Har qanday musbat butun sondan keyin yana bittasi bor ($n + 1$) — eng kattasi yo'q.</li><li>b) Musbat butun sonlar 1 dan boshlanadi — eng kichigi $1$.</li><li>d) Manfiy butun sonlardan 0 ga eng yaqini — $-1$, u eng katta.</li><li>e) Chapga o'q cheksiz davom etadi — eng kichik manfiy butun son yo'q.</li></ol>`,
      a: String.raw`a) yo'q; b) 1; d) −1; e) yo'q`
    }
  ],
  homework: [
    { q: String.raw`Havo harorati 0 °C dan 12 gradus past. Bu haroratni ishorali son bilan yozing (faqat son).`, a: ["-12"] },
    { q: String.raw`G'avvos dengiz sathidan 35 m pastda suzmoqda. Dengiz sathi 0 m, yuqorisi musbat. G'avvos qanday balandlikda (metrda, faqat son)?`, a: ["-35"] },
    { q: String.raw`Kirim musbat son bilan yoziladi. Kartadan 50 000 so'm chiqim bo'ldi. Bu chiqimni ishorali son bilan yozing (faqat son).`, a: ["-50000"] },
    { q: String.raw`Tana vazni ortishi musbat son bilan yoziladi. Javohirning vazni bir oyda 2 kg ga ortdi. Bu o'zgarishni son bilan yozing (kg da).`, a: ["2", "+2"] },
    { q: String.raw`Tana vazni ortishi musbat son bilan yoziladi. Malika 3 kg vazn yo'qotdi. Bu o'zgarishni son bilan yozing (kg da).`, a: ["-3"] },
    { q: String.raw`Qaysi son na musbat, na manfiy?`, a: ["0", "nol"] },
    { q: String.raw`7 ga qarama-qarshi sonni yozing.`, a: ["-7"] },
    { q: String.raw`$-15$ ga qarama-qarshi sonni yozing.`, a: ["15", "+15"] },
    { q: String.raw`$|-23|$ ni toping.`, a: ["23"] },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $-5 \ \square\ 2$.`, a: ["<"] },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $-8 \ \square\ -3$.`, a: ["<"] },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $0 \ \square\ -4{,}5$.`, a: [">"] },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $-11 \ \square\ -33$.`, a: [">"] },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $-\frac{1}{2} \ \square\ -\frac{1}{3}$.`, a: ["<"], hint: String.raw`Modullarni umumiy maxrajga keltiring: moduli kichigi katta.` },
    { q: String.raw`Bo'sh joyga bitta belgi yozing ($<$, $>$ yoki $=$): $-2{,}5 \ \square\ -2\frac{1}{2}$.`, a: ["="] },
    { q: String.raw`Sonlar o'qida A nuqta 0 dan 4 birlik chapda joylashgan. A nuqtaning koordinatasini yozing.`, a: ["-4"] },
    { q: String.raw`Sonlar o'qida $-5$ sonini ifodalovchi nuqtadan 3 birlik o'ngga yurdik. Qaysi songa keldik?`, a: ["-2"] },
    { q: String.raw`$-7;\ -2;\ -11;\ -4$ sonlaridan eng kattasini yozing.`, a: ["-2"] },
    { q: String.raw`Sonlar harflar bilan belgilangan: $A = -3$, $B = 5$, $C = 0$, $D = -8$, $E = 2$. Sonlarni o'sish tartibida joylashtiring va javobga ularning harflarini shu tartibda, bo'shliqsiz yozing (masalan: BCAED).`, a: ["DACEB"] },
    { q: String.raw`Sonlar harflar bilan belgilangan: $K = -22$, $L = 4$, $M = 7$, $N = -15$, $P = -9$. Sonlarni kamayish tartibida joylashtiring va javobga harflarini shu tartibda, bo'shliqsiz yozing.`, a: ["MLPNK"] },
    { q: String.raw`Sonlar harflar bilan belgilangan: $P = -2{,}7$, $Q = 1$, $R = -0{,}4$, $S = -4{,}8$, $T = 0{,}6$. Sonlarni o'sish tartibida joylashtiring va javobga harflarini shu tartibda, bo'shliqsiz yozing.`, a: ["SPRTQ"] },
    { q: String.raw`$-4$ va $3$ sonlari orasida (ular kirmaydi) nechta butun son bor?`, a: ["6"] },
    { q: String.raw`$-6 \le x \le 2$ shartni qanoatlantiruvchi nechta butun $x$ son bor?`, a: ["9"], hint: String.raw`Ikkala chegara ham kiradi.` },
    { q: String.raw`Eng katta manfiy butun sonni yozing.`, a: ["-1"] },
    { q: String.raw`Sonlar o'qida $-7$ va $5$ sonlari orasidagi masofa necha birlik?`, a: ["12"] },
    { q: String.raw`Sonlar o'qida $-9$ va $-2$ sonlari orasidagi masofa necha birlik?`, a: ["7"] },
    { q: String.raw`Kecha tushda harorat −6 °C, bugun tushda −11 °C bo'ldi. Bugun kechagidan necha gradus sovuqroq?`, a: ["5"] },
    { q: String.raw`Oy sirtida kunduzi harorat taxminan +120 °C, kechasi esa taxminan −170 °C bo'ladi. Bu ikki harorat orasidagi farq necha gradus?`, a: ["290"] },
    { q: String.raw`Toshkent UTC+5 vaqt mintaqasida, Nyu-York (qishda) UTC−5 mintaqasida joylashgan. Toshkent vaqti Nyu-York vaqtidan necha soat oldinda?`, a: ["10"] },
    { q: String.raw`Everest cho'qqisi balandligi taxminan 8850 m, O'lik dengiz sathi esa −430 m. Ular orasidagi balandliklar farqi necha metr?`, a: ["9280"] },
    { q: String.raw`Shaxtada yer sathi 0 deb olingan. Lift −3-sathdan +4-sathga ko'tarildi. U necha sath ko'tarildi?`, a: ["7"] },
    { q: String.raw`Suvosti kemasi −120 m chuqurlikda edi. U 45 m yuqoriga ko'tarildi. Endi u qanday balandlikda (metrda, ishorali son)?`, a: ["-75"] },
    { q: String.raw`Har bir paketga 1000 g shakar solinishi kerak. Ortiqcha massa musbat son bilan belgilanadi ("+8" — 1008 g). 996 g li paket qanday son bilan belgilanadi?`, a: ["-4"] },
    { q: String.raw`Bir haftadagi ertalabki harorat: dushanba −4 °C, seshanba −7 °C, chorshanba 2 °C, payshanba −1 °C, juma −9 °C. Eng sovuq ertalab harorat necha gradus edi (ishorali son)?`, a: ["-9"] },
    { q: String.raw`Uch do'konning bir kunlik hisob qoldiqlari: −1 200 000 so'm, −450 000 so'm va +300 000 so'm. Eng ko'p zarar ko'rgan do'konning qoldig'ini yozing (faqat son).`, a: ["-1200000"] },
    { q: String.raw`Termometr −18 °C ni ko'rsatdi, kechagi harorat esa −12 °C edi. Bo'sh joyga bitta belgi yozing ($<$ yoki $>$): $-18 \ \square\ -12$.`, a: ["<"] },
    { q: String.raw`★ $a$ — butun son, $-9 \le a < 5$ va $a$ — tub son. $a$ ning barcha qiymatlarini o'sish tartibida, nuqtali vergul (;) bilan ajratib yozing.`, a: ["2;3"], hint: String.raw`Tub son — faqat ikkita natural bo'luvchisi bor natural son.` },
    { q: String.raw`★ Sonlar o'qida $A(-7)$ va $B(5)$ nuqtalar berilgan. AB kesmaning o'rtasi qaysi songa mos keladi?`, a: ["-1"], hint: String.raw`Avval AB uzunligini toping, keyin uning yarmini A dan o'ngga qo'ying.` },
    { q: String.raw`★ $|x| < 4$ shartni qanoatlantiruvchi nechta butun $x$ son bor?`, a: ["7"], hint: String.raw`0 dan masofasi 4 dan kichik bo'lgan butun sonlarni sanang.` },
    { q: String.raw`★ Qurbaqa sonlar o'qidagi $-3$ nuqtada turibdi. U avval 5 birlik o'ngga, keyin 9 birlik chapga, so'ng 4 birlik o'ngga sakradi. Qurbaqa qaysi nuqtada?`, a: ["-3"] }
  ],
  test: [
    {
      q: String.raw`Quyidagilardan qaysi biri manfiy son?`,
      o: [String.raw`$3$`, String.raw`$0$`, String.raw`$-2$`, String.raw`$\frac{1}{2}$`],
      c: 2,
      e: String.raw`Manfiy son — minus ishorali, noldan kichik son: $-2$. 0 esa na musbat, na manfiy.`
    },
    {
      q: String.raw`0 soni haqida qaysi gap to'g'ri?`,
      o: [String.raw`0 musbat ham, manfiy ham emas`, String.raw`0 — musbat son`, String.raw`0 — manfiy son`, String.raw`0 — eng kichik butun son`],
      c: 0,
      e: String.raw`0 musbat va manfiy sonlarni ajratuvchi chegara. Eng kichik butun son yo'q: $-1, -2, \ldots$ 0 dan kichik.`
    },
    {
      q: String.raw`$-9$ ga qarama-qarshi son qaysi?`,
      o: [String.raw`$-9$`, String.raw`$\frac{1}{9}$`, String.raw`$0$`, String.raw`$9$`],
      c: 3,
      e: String.raw`Qarama-qarshi sonlar faqat ishorasi bilan farq qiladi: $-(-9) = 9$.`
    },
    {
      q: String.raw`Qaysi tengsizlik to'g'ri?`,
      o: [String.raw`$-7 > -3$`, String.raw`$-7 < -3$`, String.raw`$0 < -1$`, String.raw`$-2 > 2$`],
      c: 1,
      e: String.raw`Ikki manfiydan moduli kichigi katta: $|-3| = 3 < 7$, demak $-3 > -7$, ya'ni $-7 < -3$.`
    },
    {
      q: String.raw`$-4;\ 1;\ -6;\ 0$ sonlari o'sish tartibida qanday yoziladi?`,
      o: [String.raw`$-4;\ -6;\ 0;\ 1$`, String.raw`$1;\ 0;\ -4;\ -6$`, String.raw`$-6;\ -4;\ 0;\ 1$`, String.raw`$0;\ 1;\ -4;\ -6$`],
      c: 2,
      e: String.raw`O'sish tartibi — sonlar o'qida chapdan o'ngga: $-6 < -4 < 0 < 1$.`
    },
    {
      q: String.raw`Sonlar o'qida $-3$ va $-2$ orasida qaysi son joylashgan?`,
      o: [String.raw`$-2{,}5$`, String.raw`$-3{,}5$`, String.raw`$-1{,}5$`, String.raw`$2{,}5$`],
      c: 0,
      e: String.raw`$-2{,}5$ — $-3$ dan yarim birlik o'ngda, $-2$ dan yarim birlik chapda. $-3{,}5$ esa $-4$ va $-3$ orasida.`
    },
    {
      q: String.raw`Quyidagi sonlardan eng kattasi qaysi?`,
      o: [String.raw`$-\frac{1}{2}$`, String.raw`$-\frac{3}{4}$`, String.raw`$-\frac{2}{3}$`, String.raw`$-\frac{1}{3}$`],
      c: 3,
      e: String.raw`Hammasi manfiy, moduli eng kichigi eng katta. Modullar: $\frac{6}{12}, \frac{9}{12}, \frac{8}{12}, \frac{4}{12}$ — eng kichigi $\frac{1}{3}$.`
    },
    {
      q: String.raw`Ertalab harorat −8 °C edi, tushda esa +5 °C bo'ldi. Harorat necha gradusga ko'tarildi?`,
      o: [String.raw`3`, String.raw`13`, String.raw`−3`, String.raw`8`],
      c: 1,
      e: String.raw`−8 dan 0 gacha 8 gradus, 0 dan 5 gacha 5 gradus: $8 + 5 = 13$. 3 — modullarni ayirish xatosi.`
    },
    {
      q: String.raw`$-5$ va $4$ orasida (ular kirmaydi) nechta butun son bor?`,
      o: [String.raw`9`, String.raw`10`, String.raw`8`, String.raw`7`],
      c: 2,
      e: String.raw`Bular: $-4, -3, -2, -1, 0, 1, 2, 3$ — 8 ta. 0 ni unutmang va chegaralarni qo'shmang.`
    },
    {
      q: String.raw`Samolyot dengiz sathidan 1300 m balandlikda, uning tagida suvosti kemasi −250 m da. Ular orasidagi masofa necha metr?`,
      o: [String.raw`1550 m`, String.raw`1050 m`, String.raw`1300 m`, String.raw`250 m`],
      c: 0,
      e: String.raw`Ular dengiz sathining (0 ning) turli tomonida: $1300 + 250 = 1550$ m. 1050 — modullarni ayirish xatosi.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M7) — 2.1 \"Manfiy son tushunchasi va sonlar o'qi\" mavzusi, 32–36-betlar.",
    "Brahmagupta. \"Brahmasphutasiddhanta\" (628-yil) — musbat va manfiy sonlar (\"boylik\" va \"qarz\") ustida amallar qoidalari.",
    "\"To'qqiz bo'limdagi matematika san'ati\" (Jiuzhang suanshu) — qadimgi Xitoy matematik to'plami, qizil va qora hisob tayoqchalari.",
    "M. Kline. \"Mathematical Thought from Ancient to Modern Times\". Oxford University Press — manfiy sonlarning Yevropada qabul qilinishi tarixi."
  ]
};
