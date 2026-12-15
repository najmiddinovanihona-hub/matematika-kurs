// 29-dars: Eng sodda geometrik shakllar
export default {
  n: 29,
  title: "Eng sodda geometrik shakllar",
  book: "G7, 8",
  goals: [
    "Bu darsdan keyin siz geometriya qanday paydo bo'lganini, uning nimani o'rganishini hamda planimetriya va stereometriya farqini tushuntira olasiz.",
    "Bu darsdan keyin siz nuqta, to'g'ri chiziq va tekislik — geometriyaning boshlang'ich tushunchalarini tanib, ularni to'g'ri belgilay va o'qiy olasiz (A ∈ a, B ∉ a).",
    "Bu darsdan keyin siz ikki nuqtadan faqat bitta to'g'ri chiziq o'tishini va ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishishini bilasiz va undan masalalarda foydalana olasiz.",
    "Bu darsdan keyin siz to'g'ri chiziq tekislikni ikki yarimtekislikka ajratishini tushunib, bir nechta to'g'ri chiziq tekislikni nechta bo'lakka ajratishini topa olasiz.",
    "Bu darsdan keyin siz bir nechta nuqta orqali nechta to'g'ri chiziq o'tishini va bir nechta to'g'ri chiziq ko'pi bilan nechta nuqtada kesishishini hisoblay olasiz."
  ],
  theory: String.raw`
<h3>Geometriya — yerni o'lchash ehtiyojidan tug'ilgan fan</h3>
<p>Bugun biz matematikaning yangi va juda chiroyli bo'limini — <b>geometriya</b>ni boshlaymiz. Shu paytgacha asosan sonlar bilan ishladik: qo'shdik, ko'paytirdik, kasrlarni taqqosladik. Endi esa <b>shakllar</b> dunyosiga kiramiz: nuqtalar, chiziqlar, burchaklar, uchburchaklar, aylanalar. Lekin avval bir savol: odamlar geometriya bilan nima uchun shug'ullana boshlagan?</p>
<p>Geometriyaga oid dastlabki bilimlar bundan <b>4–5 ming yil</b> avval <b>qadimgi Misrda</b> paydo bo'lgan. Nil daryosi har yili toshib, qirg'oqdagi ekin maydonlarining chegaralarini yuvib ketardi. Suv qaytgach, yerlarni qaytadan o'lchash, egalariga taqsimlash va soliqni hisoblash kerak bo'lardi. Misrliklar arqonga teng oraliqda tugunlar bog'lab, uni tarang tortib o'lchashgan. Mana shu amaliy ish — <b>yer o'lchash</b> — keyinchalik butun bir fanga aylangan.</p>
<div class="box fact"><b>Tarixdan.</b> "Geometriya" — yunoncha so'z: <b>geo</b> — "yer", <b>metreo</b> — "o'lchash". Demak, so'zma-so'z tarjimasi — "yer o'lchash". Qadimgi yunon olimlari yer o'lchash usullarini misrliklardan o'rganib, unga shu nomni berishgan.</div>
<p>Geometrik bilimlar faqat Misrda emas, <b>qadimgi Bobil</b>da ham rivojlangan: tarixchilar keyinchalik "Pifagor teoremasi" deb atalgan qoida Bobilda ancha oldin ma'lum bo'lgan, deb hisoblashadi. Miloddan avvalgi VII–VI asrlarda <b>qadimgi Xorazmda</b>, Amudaryoning quyi qismida ham xuddi Misrdagidek yer o'lchash ishlari olib borilgan. Misrda geometriya ulkan piramidalar va saroylar qurishda, yunonlarda esa dengizda suzishda, kemaning yo'lini aniqlashda ham kerak bo'lgan.</p>
<p>Asta-sekin odamlar shunchaki o'lchab qo'ya qolmay, shakllarning <b>xossalari</b> haqida o'ylay boshlashdi. Yunonistonning yetti donishmandidan biri <b>Miletlik Fales</b> (miloddan avvalgi VI asr) birinchilardan bo'lib geometrik tasdiqlarni <b>isbotlagan</b>. Miloddan avvalgi IV asrda <b>Platon</b> ajoyib narsani payqagan: oldin to'g'riligi isbotlangan xossalardan mantiqiy fikrlash orqali yangi xossalarni keltirib chiqarish mumkin ekan. Bu mashg'ulot fikrlashni shunchalik yaxshi o'stirar ediki, Platon akademiyasi kiraverishiga "Geometriyani bilmaydiganlar bu yerga kirmasin!" degan yozuv osib qo'yilgan ekan.</p>
<p>Miloddan avvalgi III asrda yunon olimi <b>Yevklid</b> o'sha paytgacha ma'lum bo'lgan barcha geometrik bilimlarni tartibga solib, <b>"Negizlar"</b> nomli 13 kitobdan iborat asar yozdi. Bu asar qariyb <b>ikki ming yil</b> davomida dunyo maktablarida asosiy darslik bo'lib keldi. Bugun siz o'rganadigan geometriya ham asosan Yevklid geometriyasidir.</p>
<div class="box fact"><b>Bizning allomalar.</b> Muhammad ibn Muso al-Xorazmiy, Ahmad al-Farg'oniy, Abu Rayhon Beruniy, Abu Ali ibn Sino Yevklid "Negizlar"ini puxta o'rganib, geometriya rivojiga hissa qo'shgan. Sharqda geometriya <b>handasa</b> deb atalgan — "muhandis" (injener) so'zining o'zagi ham shu. Ahmad al-Farg'oniy 861-yili Qohira yaqinida Nil suvining sathini o'lchaydigan inshoot — <b>Nilometr</b>ni qurdirgan; u hozirgacha saqlanib qolgan. Yevropada uni <i>Alfraganus</i> deb atashgan, Oydagi kraterlardan biri uning nomi bilan ataladi.</div>

<h3>Geometriya, planimetriya va stereometriya: fan va uning ikki bo'limi</h3>
<p>Atrofimizdagi har bir narsa qandaydir <b>shaklga</b> ega: kitob, to'p, qalam, deraza, tarvuz. Geometriya narsalarni o'rganganda ularning rangi, og'irligi yoki nimadan yasalganiga qaramaydi — faqat <b>shakli, o'lchami va o'zaro joylashuvini</b> o'rganadi. Masalan, futbol to'pi ham, tarvuz ham, Yer shari ham geometriya uchun bitta shakl — <b>shar</b>.</p>
<div class="box def"><b>Ta'rif.</b> <b>Geometriya</b> — geometrik shakllar va ularning xossalari haqidagi fan.</div>
<p>Shakllar ikki xil bo'ladi. Ba'zilarini daftar varag'iga to'liq chizish mumkin: nuqta, kesma, burchak, uchburchak, kvadrat, aylana. Ular <b>yassi</b> (ikki o'lchamli) shakllar. Boshqalari — kub, piramida, shar, silindr — fazoda joylashgan, ularni varaqqa aynan chizib bo'lmaydi, faqat <b>tasvirini</b> chizamiz. Bular <b>fazoviy</b> (uch o'lchamli) shakllar.</p>
<div class="box def"><b>Ta'rif.</b> <b>Planimetriya</b> — geometriyaning tekislikdagi (yassi) shakllarning xossalarini o'rganadigan bo'limi. <b>Stereometriya</b> — fazoviy shakllarning xossalarini o'rganadigan bo'limi.</div>
<p>"Planimetriya" lotincha <i>planum</i> — "tekislik" so'zidan, "stereometriya" esa yunoncha <i>stereos</i> — "hajmli, qattiq" so'zidan olingan. Biz asosan planimetriyani o'rganamiz, lekin kerak bo'lganda fazoviy jismlarni ham eslab o'tamiz.</p>
<table class="tbl">
<tr><th>Bo'lim</th><th>Nimani o'rganadi</th><th>Shakllarga misollar</th></tr>
<tr><td>Planimetriya</td><td>tekislikdagi (yassi) shakllar</td><td>nuqta, to'g'ri chiziq, kesma, burchak, uchburchak, kvadrat, aylana, doira</td></tr>
<tr><td>Stereometriya</td><td>fazoviy (hajmli) shakllar</td><td>kub, to'g'ri burchakli parallelepiped, piramida, shar, silindr, konus</td></tr>
</table>

<h3>Har bir jism — oddiy shakllardan tuzilgan</h3>
<p>Oddiy g'ishtni olaylik. U <b>to'g'ri burchakli parallelepiped</b> shaklida. Unga geometr ko'zi bilan qarasak, uch xil element ko'ramiz: burchaklaridagi <b>uchlar</b> — bular nuqtalar; uchlarni tutashtiruvchi <b>qirralar</b> — bular kesmalar; yon tomonlari — <b>yog'lar</b> — bular to'g'ri to'rtburchaklar.</p>
<figure class="fig"><svg viewBox="0 0 440 260" role="img" aria-label="To'g'ri burchakli parallelepiped: 8 uch, 12 qirra, 6 yog'">
<polygon points="60,220 260,220 260,100 60,100" fill="var(--soft)" stroke="none"/>
<line x1="60" y1="220" x2="130" y2="170" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="130" y1="170" x2="330" y2="170" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="130" y1="170" x2="130" y2="50" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/>
<polygon points="60,220 260,220 260,100 60,100" fill="none" stroke="currentColor" stroke-width="2.5"/>
<polyline points="60,100 130,50 330,50 330,170 260,220" fill="none" stroke="currentColor" stroke-width="2.5"/>
<line x1="260" y1="100" x2="330" y2="50" stroke="currentColor" stroke-width="2.5"/>
<line x1="330" y1="50" x2="330" y2="170" stroke="var(--red)" stroke-width="5"/>
<circle cx="260" cy="100" r="6" fill="var(--blue2)"/>
<text x="160" y="168" fill="currentColor" font-size="16" text-anchor="middle">yog'</text>
<text x="242" y="92" fill="var(--blue2)" font-size="16" text-anchor="end">uch</text>
<text x="340" y="115" fill="var(--red)" font-size="16">qirra</text>
<text x="380" y="215" fill="currentColor" font-size="15" text-anchor="middle">8 ta uch</text>
<text x="380" y="235" fill="currentColor" font-size="15" text-anchor="middle">12 ta qirra</text>
<text x="380" y="255" fill="currentColor" font-size="15" text-anchor="middle">6 ta yog'</text>
</svg><figcaption>G'isht — to'g'ri burchakli parallelepiped. Ko'rinmaydigan qirralar shtrix chiziq bilan chiziladi.</figcaption></figure>
<p>Nega qirralar 12 ta? Pastki asosda 4 ta, ustki asosda 4 ta va ularni tutashtiruvchi 4 ta "tik" qirra bor: $4 + 4 + 4 = 12$. Uchlar esa pastda 4 ta va tepada 4 ta: $4 + 4 = 8$. Yog'lar: past, tepa, old, orqa, chap, o'ng — 6 ta. <b>Kub</b> ham parallelepipedning xususiy holi bo'lib, unda ham 8 ta uch, 12 ta qirra va 6 ta yog' bor, faqat barcha qirralari teng va barcha yog'lari kvadrat.</p>
<div class="box ex"><b>1-misol.</b> Kub shaklidagi karkas simdan yasalmoqchi. Kubning qirrasi 15 sm. Qancha sim kerak?
<ol class="steps">
<li>Kubning qirralari soni — 12 ta, hammasi teng.</li>
<li>Sim uzunligi: $12 \cdot 15 = 180$ sm.</li>
</ol>
<p><b>Javob:</b> 180 sm.</p></div>
<div class="box ex"><b>2-misol.</b> Akvarium karkasi to'g'ri burchakli parallelepiped shaklida: uzunligi 60 sm, eni 30 sm, balandligi 40 sm. Karkas uchun jami necha santimetr metall profil kerak?
<ol class="steps">
<li>Parallelepipedda har bir o'lchamdan 4 tadan qirra bor: 4 ta uzunlik, 4 ta en, 4 ta balandlik.</li>
<li>Jami: $4 \cdot 60 + 4 \cdot 30 + 4 \cdot 40 = 240 + 120 + 160 = 520$ sm.</li>
</ol>
<p><b>Javob:</b> 520 sm.</p></div>
<p>Ko'rib turibsizki, eng murakkab jism ham <b>eng sodda shakllar</b> — nuqtalar, kesmalar, yassi shakllardan "yig'ilgan". Shuning uchun geometriyani aynan shu eng sodda shakllardan boshlaymiz.</p>

<h3>Nuqta, to'g'ri chiziq, tekislik — ta'rifsiz qabul qilinadigan tushunchalar</h3>
<p>Har bir yangi tushunchani avvalgi tushunchalar orqali tushuntiramiz. Masalan, "kvadrat — barcha tomonlari teng to'g'ri to'rtburchak". Lekin bu zanjirni cheksiz davom ettirib bo'lmaydi: qayerdadir boshlang'ich tushunchalar bo'lishi kerak. Geometriyada bunday <b>boshlang'ich tushunchalar</b> uchta: <b>nuqta</b>, <b>to'g'ri chiziq</b> va <b>tekislik</b>. Ularga ta'rif berilmaydi, biz ularni misollar orqali tasavvur qilamiz.</p>
<ul>
<li><b>Nuqta.</b> Qalam uchini qog'ozga tekkizganda qolgan iz, bo'r bilan doskaga qo'yilgan belgi, osmondagi uzoq yulduz — bularning o'lchami shunchalik kichikki, uni hisobga olmasa ham bo'ladi. Nuqta — ana shunday narsalarning geometrik timsoli. Yevklid nuqtani "hech qanday qismga ega bo'lmagan narsa" deb tasvirlagan: uning uzunligi ham, eni ham yo'q.</li>
<li><b>To'g'ri chiziq.</b> Tarang tortilgan ip, tekis yotqizilgan temir yo'l relsi, ustunlar orasiga tortilgan elektr simi, yorug'lik nuri — to'g'ri chiziqning timsollari. Muhimi: to'g'ri chiziq <b>ikki tomonga cheksiz davom etadi</b>. Daftarda biz uning faqat kichik bir bo'lagini chizamiz, lekin uni har doim ikki tomonga cheksiz davom etgan deb tasavvur qilamiz.</li>
<li><b>Tekislik.</b> Stolning usti, pol, devor, daftar varag'i, shamolsiz kundagi ko'l suvining sathi — tekislikning timsollari. Tekislik ham barcha yo'nalishlarda cheksiz davom etadi. Uni odatda parallelogramm ko'rinishida tasvirlaymiz.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 480 150" role="img" aria-label="Nuqta, to'g'ri chiziq va tekislik tasviri">
<circle cx="50" cy="75" r="6" fill="currentColor"/>
<text x="62" y="68" fill="currentColor" font-size="18" font-weight="700">A</text>
<text x="50" y="135" fill="currentColor" font-size="15" text-anchor="middle">nuqta A</text>
<line x1="120" y1="95" x2="280" y2="55" stroke="currentColor" stroke-width="2.5"/>
<line x1="105" y1="98.75" x2="120" y2="95" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 5"/>
<line x1="280" y1="55" x2="295" y2="51.25" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 5"/>
<text x="250" y="88" fill="currentColor" font-size="18" font-style="italic" font-weight="700">a</text>
<text x="200" y="135" fill="currentColor" font-size="15" text-anchor="middle">to'g'ri chiziq a</text>
<polygon points="340,110 380,40 470,40 430,110" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="448" y="62" fill="currentColor" font-size="18" font-style="italic">α</text>
<text x="405" y="135" fill="currentColor" font-size="15" text-anchor="middle">tekislik α</text>
</svg><figcaption>Nuqta — o'lchamsiz; to'g'ri chiziq — ikki tomonga cheksiz; tekislik — barcha tomonga cheksiz.</figcaption></figure>
<p>Har qanday <b>nuqtalar to'plami</b> geometrik shakl hisoblanadi. Masalan, to'g'ri chiziq — cheksiz ko'p nuqtadan iborat shakl, tekislik ham shunday. Bu darsda va keyingi darslarda biz asosan <b>bitta tekislikda</b> yotgan shakllarni o'rganamiz.</p>

<h3>Belgilash: nuqta — katta harf, to'g'ri chiziq — kichik harf</h3>
<p>Geometriyada hamma bir-birini tushunishi uchun yagona belgilashlar qabul qilingan.</p>
<div class="box rule"><b>Qoida.</b> Nuqtalar <b>katta lotin harflari</b> bilan belgilanadi: $A, B, C, D, \ldots$ va "A nuqta" deb o'qiladi. To'g'ri chiziqlar <b>kichik lotin harflari</b> bilan belgilanadi: $a, b, c, \ldots$ va "a to'g'ri chiziq" deb o'qiladi.</div>
<p>Tekislikda qanday to'g'ri chiziq olmaylik, unda shu to'g'ri chiziqqa <b>tegishli</b> nuqtalar ham, <b>tegishli bo'lmagan</b> nuqtalar ham bor. Nuqta to'g'ri chiziqda yotsa, u to'g'ri chiziqqa tegishli deyiladi. Buni qisqa yozish uchun maxsus belgilar ishlatiladi.</p>
<table class="tbl">
<tr><th>Yozuv</th><th>O'qilishi</th><th>Ma'nosi</th></tr>
<tr><td>$A \in a$</td><td>"A tegishli a"</td><td>A nuqta a to'g'ri chiziqda yotadi</td></tr>
<tr><td>$B \notin a$</td><td>"B tegishli emas a"</td><td>B nuqta a to'g'ri chiziqda yotmaydi</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="A nuqta a to'g'ri chiziqda, B va C nuqtalar unda yotmaydi">
<line x1="20" y1="120" x2="400" y2="120" stroke="currentColor" stroke-width="2.5"/>
<text x="392" y="108" fill="currentColor" font-size="18" font-style="italic" font-weight="700">a</text>
<circle cx="150" cy="120" r="6" fill="var(--blue2)"/>
<text x="144" y="148" fill="var(--blue2)" font-size="18" font-weight="700">A</text>
<circle cx="250" cy="50" r="6" fill="var(--red)"/>
<text x="262" y="45" fill="var(--red)" font-size="18" font-weight="700">B</text>
<circle cx="320" cy="150" r="6" fill="var(--red)"/>
<text x="332" y="157" fill="var(--red)" font-size="18" font-weight="700">C</text>
<text x="20" y="35" fill="currentColor" font-size="16">A ∈ a,  B ∉ a,  C ∉ a</text>
</svg><figcaption>A nuqta a to'g'ri chiziqqa tegishli; B va C nuqtalar tegishli emas.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Agar $O$ nuqta $b$ to'g'ri chiziqqa ham, undan farqli $c$ to'g'ri chiziqqa ham tegishli bo'lsa, $b$ va $c$ to'g'ri chiziqlar $O$ nuqtada <b>kesishadi</b> deyiladi. $O$ — ularning <b>kesishish nuqtasi</b>.</div>
<figure class="fig"><svg viewBox="0 0 420 260" role="img" aria-label="a va b to'g'ri chiziqlar O nuqtada kesishadi; A, B a da, C, D b da, E hech birida emas">
<line x1="30" y1="190" x2="390" y2="70" stroke="currentColor" stroke-width="2.5"/>
<line x1="60" y1="40" x2="360" y2="220" stroke="currentColor" stroke-width="2.5"/>
<text x="392" y="62" fill="currentColor" font-size="18" font-style="italic" font-weight="700">a</text>
<text x="364" y="240" fill="currentColor" font-size="18" font-style="italic" font-weight="700">b</text>
<circle cx="210" cy="130" r="6" fill="var(--red)"/>
<text x="204" y="160" fill="var(--red)" font-size="18" font-weight="700">O</text>
<circle cx="84" cy="172" r="5" fill="var(--blue2)"/><text x="76" y="200" fill="currentColor" font-size="17" font-weight="700">A</text>
<circle cx="325.2" cy="91.6" r="5" fill="var(--blue2)"/><text x="318" y="78" fill="currentColor" font-size="17" font-weight="700">B</text>
<circle cx="114" cy="72.4" r="5" fill="var(--blue2)"/><text x="100" y="62" fill="currentColor" font-size="17" font-weight="700">C</text>
<circle cx="315" cy="193" r="5" fill="var(--blue2)"/><text x="296" y="216" fill="currentColor" font-size="17" font-weight="700">D</text>
<circle cx="110" cy="230" r="5" fill="currentColor"/><text x="122" y="236" fill="currentColor" font-size="17" font-weight="700">E</text>
</svg><figcaption>$A \in a$, $B \in a$, $C \in b$, $D \in b$; $O$ ikkalasiga ham tegishli; $E \notin a$, $E \notin b$.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> Rasmga qarab ayting: qaysi nuqtalar $a$ to'g'ri chiziqqa tegishli, qaysilari ikkala to'g'ri chiziqqa ham tegishli emas?
<ol class="steps">
<li>$a$ to'g'ri chiziqda $A$, $B$ va kesishish nuqtasi $O$ yotadi: $A \in a$, $B \in a$, $O \in a$.</li>
<li>$C$ va $D$ faqat $b$ da yotadi, shuning uchun $C \notin a$, $D \notin a$.</li>
<li>$E$ hech bir to'g'ri chiziqda yotmaydi: $E \notin a$, $E \notin b$.</li>
</ol>
<p><b>Javob:</b> $a$ ga $A$, $B$, $O$ tegishli; ikkalasiga ham tegishli bo'lmagan nuqta — $E$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kesishish nuqtasini unutish. $O$ nuqta $a$ ga ham, $b$ ga ham tegishli! "a ga qaysi nuqtalar tegishli?" deganda $O$ ni ham sanash kerak.</div>

<h3>Ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi</h3>
<p>Bitta $A$ nuqtani belgilang va u orqali to'g'ri chiziqlar chizing. Bittasini, ikkinchisini, uchinchisini... Ularning soni cheklanmagan: <b>bitta nuqta orqali cheksiz ko'p to'g'ri chiziq o'tkazish mumkin</b>. Endi ikkinchi $B$ nuqtani belgilang. $A$ dan o'tgan chiziqlardan qanchasi $B$ dan ham o'tadi? Faqat bittasi! Chizg'ichni ikki nuqtaga qo'ysangiz, u faqat bitta holatda turadi.</p>
<div class="box rule"><b>Asosiy xossa.</b> Har qanday ikki nuqtadan <b>faqat bitta</b> to'g'ri chiziq o'tadi.</div>
<p>Bu xossadan muhim natija kelib chiqadi: to'g'ri chiziqning <b>ikkita nuqtasini</b> ko'rsatish uni to'liq aniqlaydi. Shuning uchun to'g'ri chiziqni unda yotgan ikki nuqta bilan ham belgilash mumkin: "$AB$ to'g'ri chiziq". Xuddi shu to'g'ri chiziqni "$BA$ to'g'ri chiziq" deb yozsa ham bo'ladi — harflar tartibi muhim emas.</p>
<div class="box fact"><b>Hayotda.</b> Bog'bonlar daraxt ko'chatlarini bir qatorga ekish uchun ikki chetga qoziq qoqib, ular orasiga ip tortadi. Duradgor taxtaning to'g'riligini tekshirish uchun uni bir ko'zini yumib, uchidan qaraydi. Mergan nishonga olishda nishon, mo'ljal va ko'zni bitta to'g'ri chiziqqa keltiradi. Hammasida "ikki nuqta — bitta to'g'ri chiziq" xossasi ishlaydi.</div>
<p>Uchta nuqta olsak-chi? Ikki hol bo'lishi mumkin. Agar uchala nuqta bitta to'g'ri chiziqda yotsa, ulardan juft-jufti bilan o'tkazilgan barcha to'g'ri chiziqlar bitta to'g'ri chiziqqa aylanadi. Agar ular bitta to'g'ri chiziqda yotmasa, uchta har xil to'g'ri chiziq hosil bo'ladi: $AB$, $BC$, $AC$. Bitta to'g'ri chiziqda yotgan uchta nuqtadan esa faqat bittasi qolgan ikkitasining <b>orasida</b> yotadi.</p>
<div class="box ex"><b>4-misol.</b> Tekislikdagi ixtiyoriy a) bitta; b) ikkita; c) uchta nuqtadan nechta to'g'ri chiziq o'tkazish mumkin?
<ol class="steps">
<li>a) Bitta nuqtadan — cheksiz ko'p to'g'ri chiziq.</li>
<li>b) Ikki nuqtadan — faqat bitta to'g'ri chiziq.</li>
<li>c) Uchta nuqta bitta to'g'ri chiziqda yotsa — bitta to'g'ri chiziq; aks holda uchala nuqtadan o'tadigan to'g'ri chiziq <b>yo'q</b> (lekin ularni juft-jufti bilan tutashtiruvchi 3 ta to'g'ri chiziq bor).</li>
</ol>
<p><b>Javob:</b> a) cheksiz ko'p; b) bitta; c) bitta yoki birorta ham.</p></div>

<h3>Ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi</h3>
<p>Endi darslikdagi qiziq masalani ko'raylik. U bizni geometriyaning eng muhim usullaridan biri — <b>teskarisini faraz qilib isbotlash</b> bilan tanishtiradi.</p>
<div class="box ex"><b>5-misol.</b> $a$ va $b$ to'g'ri chiziqlar $A$ nuqtada kesishadi. $a$ to'g'ri chiziq $B$ nuqtadan ham o'tadi. $b$ to'g'ri chiziq ham $B$ nuqtadan o'tishi mumkinmi?
<ol class="steps">
<li>Faraz qilaylik, $b$ ham $B$ nuqtadan o'tadi.</li>
<li>U holda $a$ ham, $b$ ham bir vaqtda $A$ va $B$ nuqtalardan o'tadi — ya'ni ikki nuqtadan <b>ikkita</b> turli to'g'ri chiziq o'tib qoladi.</li>
<li>Bu "ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi" degan xossaga zid. Demak, farazimiz noto'g'ri.</li>
</ol>
<p><b>Javob:</b> yo'q, $b$ to'g'ri chiziq $B$ nuqtadan o'ta olmaydi.</p></div>
<div class="box rule"><b>Xossa.</b> Agar ikki (turli) to'g'ri chiziq kesishsa, ular <b>faqat bitta</b> nuqtada kesishadi.</div>
<p>Shunday qilib, tekislikdagi ikkita turli to'g'ri chiziq yoki <b>bitta</b> nuqtada kesishadi, yoki <b>umuman kesishmaydi</b>. Tekislikda kesishmaydigan to'g'ri chiziqlar <b>parallel</b> to'g'ri chiziqlar deyiladi (daftar varag'idagi chiziqlar, temir yo'lning ikki relsi kabi) — ular bilan keyinchalik batafsil tanishamiz. Agar ikki to'g'ri chiziqning ikkita umumiy nuqtasi bo'lsa, ular aslida <b>bitta</b> to'g'ri chiziq — ustma-ust tushadi.</p>
<div class="box tip"><b>Eslab qoling.</b> "Ikki to'g'ri chiziq", "ikki nuqta" deyilganda doim <b>har xil</b> ikkita to'g'ri chiziq, <b>har xil</b> ikkita nuqta nazarda tutiladi. Ikki turli to'g'ri chiziqning umumiy nuqtalari soni: 0 yoki 1, boshqa bo'lishi mumkin emas.</div>
<div class="box ex"><b>6-misol.</b> $AB$ va $AK$ to'g'ri chiziqlar nechta umumiy nuqtaga ega bo'lishi mumkin?
<ol class="steps">
<li>Ikkalasi ham $A$ dan o'tadi, demak, kamida bitta umumiy nuqta — $A$ bor.</li>
<li>Agar $K$ nuqta $AB$ to'g'ri chiziqda yotmasa, bu ikki turli to'g'ri chiziq, ular faqat $A$ da kesishadi — 1 ta umumiy nuqta.</li>
<li>Agar $K \in AB$ bo'lsa, $AK$ va $AB$ ikki umumiy nuqtaga ($A$ va $K$) ega, demak, ular bitta to'g'ri chiziq — barcha nuqtalari umumiy (cheksiz ko'p).</li>
</ol>
<p><b>Javob:</b> bitta ($K \notin AB$ bo'lsa) yoki cheksiz ko'p ($K \in AB$ bo'lsa).</p></div>

<h3>To'g'ri chiziq tekislikni ikki yarimtekislikka ajratadi</h3>
<p>Daftar varag'iga to'g'ri chiziq chizing. U varaqni ikki qismga bo'ladi — xuddi chegara chizig'i yerni ikki tomonga ajratgandek. Tekislik cheksiz bo'lgani uchun bu qismlar ham cheksiz.</p>
<div class="box rule"><b>Xossa.</b> Har bir to'g'ri chiziq tekislikni ikki qismga — ikkita <b>yarimtekislikka</b> ajratadi. To'g'ri chiziqning o'zi har ikkala yarimtekislikka tegishli deb qaraladi va ularning <b>umumiy chegarasi</b> bo'ladi.</div>
<figure class="fig"><svg viewBox="0 0 420 200" role="img" aria-label="a to'g'ri chiziq tekislikni ikki yarimtekislikka ajratadi">
<polygon points="20,20 400,20 400,95 20,135" fill="var(--blue2)" fill-opacity="0.25"/>
<polygon points="20,135 400,95 400,180 20,180" fill="var(--red)" fill-opacity="0.22"/>
<line x1="20" y1="135" x2="400" y2="95" stroke="currentColor" stroke-width="3"/>
<text x="385" y="88" fill="currentColor" font-size="18" font-style="italic" font-weight="700">a</text>
<text x="160" y="65" fill="currentColor" font-size="17" text-anchor="middle">1-yarimtekislik</text>
<text x="250" y="160" fill="currentColor" font-size="17" text-anchor="middle">2-yarimtekislik</text>
</svg><figcaption>a to'g'ri chiziq — ikki yarimtekislikning umumiy chegarasi.</figcaption></figure>
<p>Agar ikki nuqta <b>bir yarimtekislikda</b> yotsa, ularni tutashtiruvchi kesma chegaradagi to'g'ri chiziqni kesib o'tmaydi. Agar ular <b>turli yarimtekisliklarda</b> yotsa, ularni tutashtiruvchi kesma albatta to'g'ri chiziqni kesib o'tadi. Masalan, daryoning ikki qirg'og'idagi qishloqlarni tutashtiruvchi to'g'ri yo'l albatta daryoni kesib o'tadi.</p>
<p>Ikki to'g'ri chiziq-chi? Agar ular <b>kesishsa</b>, tekislikni <b>4 ta</b> bo'lakka ajratadi (xochga o'xshab). Agar ular <b>parallel</b> bo'lsa (kesishmasa), tekislikni <b>3 ta</b> bo'lakka — ikki chetki va o'rtadagi "yo'lak"ka ajratadi. Shuning uchun "ikki to'g'ri chiziq tekislikni nechta bo'lakka ajratadi?" degan savolga javob: <b>3 yoki 4</b>.</p>

<h3>Kesma va nur — to'g'ri chiziqning bo'laklari</h3>
<p>To'g'ri chiziq cheksiz, lekin amalda biz ko'pincha uning bo'laklari bilan ishlaymiz. Ulardan eng muhim ikkitasi bilan tanishib qo'yamiz (keyingi darsda ularni batafsil o'rganamiz va o'lchaymiz).</p>
<div class="box def"><b>Ta'rif.</b> <b>Kesma</b> — to'g'ri chiziqning ikki nuqtasi va ular orasida yotgan barcha nuqtalardan iborat qismi. Ikki nuqta kesmaning <b>uchlari</b> deyiladi. $AB$ kesmani $BA$ kesma deb ham yozish mumkin.</div>
<div class="box def"><b>Ta'rif.</b> <b>Nur</b> — to'g'ri chiziqning biror $O$ nuqtasi va undan bir tomonda yotgan barcha nuqtalaridan iborat qismi. $O$ — nurning <b>uchi</b> (boshlang'ich nuqtasi). Nur "$OA$ nur" deb belgilanadi va uchi <b>birinchi</b> yoziladi.</div>
<figure class="fig"><svg viewBox="0 0 500 185" role="img" aria-label="To'g'ri chiziq, kesma va nur">
<line x1="30" y1="40" x2="410" y2="40" stroke="currentColor" stroke-width="2.5"/>
<text x="220" y="26" fill="currentColor" font-size="15" text-anchor="middle">to'g'ri chiziq: ikki tomonga cheksiz, uchi yo'q</text>
<line x1="80" y1="95" x2="260" y2="95" stroke="var(--blue2)" stroke-width="4"/>
<circle cx="80" cy="95" r="6" fill="var(--blue2)"/><circle cx="260" cy="95" r="6" fill="var(--blue2)"/>
<text x="72" y="122" fill="currentColor" font-size="17" font-weight="700">A</text><text x="252" y="122" fill="currentColor" font-size="17" font-weight="700">B</text>
<text x="290" y="100" fill="currentColor" font-size="15">kesma AB: ikki uchi bor</text>
<line x1="80" y1="150" x2="300" y2="150" stroke="var(--red)" stroke-width="4"/>
<polygon points="300,143 316,150 300,157" fill="var(--red)"/>
<circle cx="80" cy="150" r="6" fill="var(--red)"/><circle cx="190" cy="150" r="5" fill="currentColor"/>
<text x="72" y="176" fill="currentColor" font-size="17" font-weight="700">O</text><text x="184" y="176" fill="currentColor" font-size="17" font-weight="700">A</text>
<text x="325" y="155" fill="currentColor" font-size="15">nur OA: bitta uchi bor</text>
</svg><figcaption>To'g'ri chiziqning uchi yo'q, nurning bitta, kesmaning ikkita uchi bor.</figcaption></figure>
<p>To'g'ri chiziqda yotgan $O$ nuqta uni ikkita <b>bir-birini to'ldiruvchi nurga</b> ajratadi. Kechasi osmonga qaratilgan projektor yoki lazer nuri — nurning yaxshi timsoli: u bitta joydan chiqadi va bir tomonga "cheksiz" ketadi. "Nur" atamasi aynan shundan kelib chiqqan.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $OA$ nur va $AO$ nur — <b>har xil</b> nurlar! Birinchisining uchi $O$, ikkinchisiniki $A$, ular qarama-qarshi tomonga yo'nalgan. Kesmada esa $AB$ va $BA$ — bitta kesma.</div>

<h3>Sanash masalalari: nechta to'g'ri chiziq, nechta nuqta, nechta bo'lak</h3>
<p>Geometriyada ko'p chiroyli masalalar "nechta?" degan savol bilan boshlanadi. Ularni yechish uchun hozirgina o'rgangan ikki xossa yetarli.</p>
<p><b>1) $n$ ta nuqta orqali nechta to'g'ri chiziq?</b> Tekislikda $n$ ta nuqta bor va ularning <b>hech uchtasi bir to'g'ri chiziqda yotmaydi</b>. Har ikki nuqta orqali to'g'ri chiziq o'tkazamiz. Har bir nuqtadan qolgan $n - 1$ ta nuqtaga to'g'ri chiziq ketadi, jami $n(n-1)$ ta "tutashtirish". Lekin har bir to'g'ri chiziq ikki marta sanaldi ($AB$ ham, $BA$ ham), shuning uchun:</p>
<div class="box rule"><b>Qoida.</b> Hech uchtasi bir to'g'ri chiziqda yotmaydigan $n$ ta nuqtani juft-jufti bilan tutashtiruvchi to'g'ri chiziqlar soni: $$\frac{n(n-1)}{2}.$$</div>
<figure class="fig"><svg viewBox="0 0 420 280" role="img" aria-label="To'rtta nuqta orqali 6 ta to'g'ri chiziq">
<line x1="94.17" y1="15" x2="135.83" y2="265" stroke="var(--red)" stroke-width="2"/>
<line x1="15" y1="54.29" x2="405" y2="165.71" stroke="var(--blue2)" stroke-width="2"/>
<line x1="15" y1="80" x2="405" y2="80" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="15" y1="234.74" x2="405" y2="111.58" stroke="var(--blue2)" stroke-width="2"/>
<line x1="27.5" y1="265" x2="402.5" y2="15" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="294.17" y1="15" x2="335.83" y2="265" stroke="var(--red)" stroke-width="2"/>
<circle cx="105" cy="80" r="6" fill="currentColor"/><text x="82" y="106" fill="currentColor" font-size="17" font-weight="700">A</text>
<circle cx="315" cy="140" r="6" fill="currentColor"/><text x="330" y="172" fill="currentColor" font-size="17" font-weight="700">C</text>
<circle cx="125" cy="200" r="6" fill="currentColor"/><text x="96" y="190" fill="currentColor" font-size="17" font-weight="700">B</text>
<circle cx="305" cy="80" r="6" fill="currentColor"/><text x="320" y="106" fill="currentColor" font-size="17" font-weight="700">D</text>
</svg><figcaption>4 ta nuqta: $AB$, $AC$, $AD$, $BC$, $BD$, $CD$ — jami $\frac{4 \cdot 3}{2} = 6$ ta to'g'ri chiziq.</figcaption></figure>
<table class="tbl">
<tr><th>Nuqtalar soni $n$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>10</th></tr>
<tr><td>To'g'ri chiziqlar $\frac{n(n-1)}{2}$</td><td>1</td><td>3</td><td>6</td><td>10</td><td>15</td><td>45</td></tr>
</table>
<div class="box ex"><b>7-misol.</b> Tekislikda 5 ta nuqta bor, ulardan 4 tasi bitta to'g'ri chiziqda yotadi, beshinchisi esa unda yotmaydi. Har ikki nuqta orqali to'g'ri chiziq o'tkazilsa, nechta to'g'ri chiziq hosil bo'ladi?
<ol class="steps">
<li>Bir to'g'ri chiziqda yotgan 4 ta nuqtaning istalgan ikkitasi orqali o'tgan to'g'ri chiziq — o'sha bitta to'g'ri chiziq: 1 ta.</li>
<li>Beshinchi nuqtani qolgan 4 ta nuqtaning har biri bilan tutashtiramiz: 4 ta yangi to'g'ri chiziq.</li>
<li>Jami: $1 + 4 = 5$.</li>
</ol>
<p><b>Javob:</b> 5 ta to'g'ri chiziq (agar nuqtalar "umumiy holatda" bo'lganda 10 ta bo'lardi).</p></div>
<p><b>2) $n$ ta to'g'ri chiziq ko'pi bilan nechta nuqtada kesishadi?</b> Har ikki to'g'ri chiziq ko'pi bilan bitta nuqtada kesishadi. Eng ko'p nuqta hosil bo'lishi uchun hech ikkitasi parallel bo'lmasin va hech uchtasi bir nuqtadan o'tmasin. U holda har bir juft to'g'ri chiziq o'zining alohida nuqtasini beradi, juftlar soni esa yana $\frac{n(n-1)}{2}$.</p>
<div class="box ex"><b>8-misol.</b> 4 ta to'g'ri chiziq ko'pi bilan nechta nuqtada kesishadi? 5 ta to'g'ri chiziq-chi?
<ol class="steps">
<li>4 ta to'g'ri chiziq: juftlar soni $\frac{4 \cdot 3}{2} = 6$, demak, ko'pi bilan 6 ta nuqta.</li>
<li>5 ta to'g'ri chiziq: $\frac{5 \cdot 4}{2} = 10$ ta nuqta.</li>
</ol>
<p><b>Javob:</b> 6 ta va 10 ta.</p></div>
<p>Albatta, kesishish nuqtalari kamroq ham bo'lishi mumkin: masalan, 4 ta to'g'ri chiziq bitta nuqtadan o'tsa, kesishish nuqtasi faqat 1 ta bo'ladi.</p>
<p><b>3) $n$ ta to'g'ri chiziq tekislikni ko'pi bilan nechta bo'lakka ajratadi?</b> Bitta to'g'ri chiziq — 2 bo'lak. Ikkinchi to'g'ri chiziq birinchisini kesib o'tib, 2 ta bo'lakning har birini ikkiga bo'ladi: $2 + 2 = 4$. Uchinchi to'g'ri chiziq oldingi ikkitasini 2 ta nuqtada kesadi; bu nuqtalar uni 3 ta qismga bo'ladi va har bir qism bitta bo'lakni ikkiga ajratadi: $4 + 3 = 7$. To'rtinchisi 3 ta nuqtada kesadi, 4 ta qism — $7 + 4 = 11$. Har gal $k$-to'g'ri chiziq $k$ ta yangi bo'lak qo'shadi.</p>
<figure class="fig"><svg viewBox="0 0 420 280" role="img" aria-label="Uchta to'g'ri chiziq tekislikni 7 bo'lakka ajratadi">
<line x1="247.1" y1="0.64" x2="72.9" y2="279.36" stroke="currentColor" stroke-width="2.5"/>
<line x1="40.29" y1="226.34" x2="399.71" y2="193.66" stroke="currentColor" stroke-width="2.5"/>
<line x1="375.56" y1="253.15" x2="164.44" y2="6.85" stroke="currentColor" stroke-width="2.5"/>
<text x="216.67" y="166" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">1</text>
<text x="117.57" y="131" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">2</text>
<text x="222.99" y="261" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">3</text>
<text x="309.22" y="114" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">4</text>
<text x="207.01" y="26" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">5</text>
<text x="70.78" y="248" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">6</text>
<text x="372.43" y="221" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">7</text>
</svg><figcaption>Uchta to'g'ri chiziq (hech ikkitasi parallel emas, hech uchtasi bir nuqtadan o'tmaydi) — 7 ta bo'lak.</figcaption></figure>
<table class="tbl">
<tr><th>To'g'ri chiziqlar soni</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Eng ko'p kesishish nuqtalari</td><td>0</td><td>1</td><td>3</td><td>6</td><td>10</td><td>15</td></tr>
<tr><td>Eng ko'p bo'laklar</td><td>2</td><td>4</td><td>7</td><td>11</td><td>16</td><td>22</td></tr>
</table>
<p>Bo'laklar soni uchun umumiy formula: $1 + (1 + 2 + \ldots + n) = 1 + \frac{n(n+1)}{2}$. Tekshiramiz: $n = 4$ da $1 + \frac{4 \cdot 5}{2} = 11$. To'g'ri!</p>
<div class="box ex"><b>9-misol.</b> Tekislikda 3 ta to'g'ri chiziq bor. Ular tekislikni nechta bo'lakka ajratishi mumkin? Barcha hollarni ko'rib chiqing.
<ol class="steps">
<li>Uchalasi parallel — 4 bo'lak (3 ta chiziq 4 ta "yo'lak" hosil qiladi).</li>
<li>Ikkitasi parallel, uchinchisi ularni kesadi — 6 bo'lak.</li>
<li>Uchalasi bitta nuqtada kesishadi — 6 bo'lak.</li>
<li>Har ikkitasi kesishadi, uchalasi bir nuqtadan o'tmaydi (uchburchak hosil qiladi) — 7 bo'lak.</li>
</ol>
<p><b>Javob:</b> 4, 6 yoki 7 ta bo'lak.</p></div>
<div class="box fact"><b>Qiziqarli fakt.</b> Bu masalaning hayotiy ko'rinishi — "pitsani kesish masalasi": pitsani $n$ ta to'g'ri kesim bilan ko'pi bilan nechta bo'lakka bo'lish mumkin? Javob o'sha: 1 kesim — 2, 2 kesim — 4, 3 kesim — 7, 4 kesim — 11 bo'lak (bo'laklar teng bo'lmaydi, albatta). Ingliz tilidagi adabiyotda bu "dangasa oshpaz ketma-ketligi" deb ataladi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "4 ta nuqta orqali nechta to'g'ri chiziq?" degan savolga o'ylamasdan $4 \cdot 3 = 12$ deb javob berish. Har bir to'g'ri chiziq ikki marta sanalgan, shuning uchun 2 ga bo'lish kerak: $12 : 2 = 6$. Yana bir xato — nuqtalardan uchtasi bir to'g'ri chiziqda yotishi mumkinligini unutish: u holda to'g'ri chiziqlar kamroq bo'ladi.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Geometriya</b> ("yer o'lchash") — geometrik shakllar va ularning xossalari haqidagi fan. <b>Planimetriya</b> tekislikdagi, <b>stereometriya</b> fazodagi shakllarni o'rganadi.</li>
<li><b>Nuqta, to'g'ri chiziq, tekislik</b> — ta'rifsiz qabul qilinadigan boshlang'ich tushunchalar. To'g'ri chiziq ikki tomonga cheksiz davom etadi.</li>
<li>Nuqtalar katta harf ($A, B, \ldots$), to'g'ri chiziqlar kichik harf ($a, b, \ldots$) yoki ikki nuqta ($AB$) bilan belgilanadi. $A \in a$ — "A tegishli a", $B \notin a$ — "B tegishli emas a".</li>
<li>Bitta nuqtadan cheksiz ko'p, <b>ikki nuqtadan faqat bitta</b> to'g'ri chiziq o'tadi.</li>
<li>Ikki turli to'g'ri chiziq <b>ko'pi bilan bitta</b> nuqtada kesishadi (yoki parallel bo'ladi).</li>
<li>To'g'ri chiziq tekislikni ikki <b>yarimtekislikka</b> ajratadi; ikki to'g'ri chiziq — 3 yoki 4 bo'lakka.</li>
<li><b>Kesma</b> — ikki uchli, <b>nur</b> — bir uchli, to'g'ri chiziq — uchsiz.</li>
<li>Hech uchtasi bir to'g'ri chiziqda yotmaydigan $n$ ta nuqtadan $\frac{n(n-1)}{2}$ ta to'g'ri chiziq o'tadi; $n$ ta to'g'ri chiziq ko'pi bilan $\frac{n(n-1)}{2}$ ta nuqtada kesishadi va tekislikni ko'pi bilan $1 + \frac{n(n+1)}{2}$ ta bo'lakka ajratadi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Yozuvlarni o'qing va ma'nosini tushuntiring: a) $A \in b$; b) $C \notin b$; c) $C \in AB$. Har biriga mos chizmani daftaringizda chizing.`,
      steps: String.raw`<ol class="steps"><li>a) "A tegishli b": $A$ nuqta $b$ to'g'ri chiziqda yotadi.</li><li>b) "C tegishli emas b": $C$ nuqta $b$ to'g'ri chiziqda yotmaydi.</li><li>c) "C tegishli AB": $C$ nuqta $A$ va $B$ nuqtalardan o'tgan to'g'ri chiziqda yotadi, ya'ni $A$, $B$, $C$ — bir to'g'ri chiziqda.</li><li>Tekshiruv: chizmangizda a) da nuqta chiziq ustida, b) da chiziqdan tashqarida, c) da uchala nuqta bitta to'g'ri chiziqda bo'lishi kerak.</li></ol>`,
      a: String.raw`a) A nuqta b da yotadi; b) C nuqta b da yotmaydi; c) C nuqta AB to'g'ri chiziqda yotadi.`
    },
    {
      q: String.raw`Rasmda $a$ va $b$ to'g'ri chiziqlar $O$ nuqtada kesishadi. Qaysi nuqtalar: a) $a$ ga tegishli; b) $b$ ga tegishli; c) ikkalasiga ham tegishli; d) hech biriga tegishli emas?
<svg viewBox="0 0 420 260" role="img" aria-label="a va b to'g'ri chiziqlar O nuqtada kesishadi">
<line x1="30" y1="190" x2="390" y2="70" stroke="currentColor" stroke-width="2.5"/>
<line x1="60" y1="40" x2="360" y2="220" stroke="currentColor" stroke-width="2.5"/>
<text x="392" y="62" fill="currentColor" font-size="18" font-style="italic" font-weight="700">a</text>
<text x="364" y="240" fill="currentColor" font-size="18" font-style="italic" font-weight="700">b</text>
<circle cx="210" cy="130" r="6" fill="currentColor"/><text x="204" y="160" fill="currentColor" font-size="18" font-weight="700">O</text>
<circle cx="84" cy="172" r="5" fill="currentColor"/><text x="76" y="200" fill="currentColor" font-size="17" font-weight="700">A</text>
<circle cx="325.2" cy="91.6" r="5" fill="currentColor"/><text x="318" y="78" fill="currentColor" font-size="17" font-weight="700">B</text>
<circle cx="114" cy="72.4" r="5" fill="currentColor"/><text x="100" y="62" fill="currentColor" font-size="17" font-weight="700">C</text>
<circle cx="315" cy="193" r="5" fill="currentColor"/><text x="296" y="216" fill="currentColor" font-size="17" font-weight="700">D</text>
<circle cx="110" cy="230" r="5" fill="currentColor"/><text x="122" y="236" fill="currentColor" font-size="17" font-weight="700">E</text>
</svg>`,
      steps: String.raw`<ol class="steps"><li>a) $a$ to'g'ri chiziqda $A$, $B$ va $O$ yotadi.</li><li>b) $b$ to'g'ri chiziqda $C$, $D$ va $O$ yotadi.</li><li>c) Ikkalasiga ham faqat kesishish nuqtasi $O$ tegishli (ikki to'g'ri chiziq faqat bitta nuqtada kesishadi).</li><li>d) $E$ hech bir to'g'ri chiziqda yotmaydi: $E \notin a$, $E \notin b$.</li></ol>`,
      a: String.raw`a) A, B, O; b) C, D, O; c) O; d) E.`
    },
    {
      q: String.raw`$a$ va $b$ to'g'ri chiziqlar $A$ nuqtada kesishadi. $a$ to'g'ri chiziq $B$ nuqtadan ham o'tadi. $b$ to'g'ri chiziq ham $B$ nuqtadan o'tishi mumkinmi?`,
      steps: String.raw`<ol class="steps"><li>Faraz qilaylik, $b$ ham $B$ dan o'tadi.</li><li>U holda $A$ va $B$ nuqtalardan ikkita turli to'g'ri chiziq ($a$ va $b$) o'tgan bo'lardi.</li><li>Bu "ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi" xossasiga zid. Demak, faraz noto'g'ri.</li></ol>`,
      a: String.raw`Yo'q, mumkin emas.`
    },
    {
      q: String.raw`Tekislikdagi ixtiyoriy a) bitta; b) ikkita nuqtadan nechta to'g'ri chiziq o'tkazish mumkin? c) Uchta nuqtadan o'tadigan to'g'ri chiziq doim bormi?`,
      steps: String.raw`<ol class="steps"><li>a) Bitta nuqtadan — cheksiz ko'p to'g'ri chiziq.</li><li>b) Ikki nuqtadan — faqat bitta.</li><li>c) Yo'q: agar uchta nuqta bir to'g'ri chiziqda yotsa — bitta to'g'ri chiziq bor, aks holda uchalasidan o'tadigan to'g'ri chiziq yo'q.</li></ol>`,
      a: String.raw`a) cheksiz ko'p; b) bitta; c) yo'q, faqat nuqtalar bir to'g'ri chiziqda yotsa.`
    },
    {
      q: String.raw`Tekislikni a) bitta to'g'ri chiziq; b) ikkita to'g'ri chiziq nechta bo'lakka ajratadi?`,
      steps: String.raw`<ol class="steps"><li>a) Bitta to'g'ri chiziq tekislikni 2 ta yarimtekislikka ajratadi.</li><li>b) Ikki to'g'ri chiziq kesishsa — 4 bo'lak (xochsimon).</li><li>Ikki to'g'ri chiziq parallel bo'lsa — 3 bo'lak (ikki chetki qism va o'rtadagi yo'lak).</li></ol>`,
      a: String.raw`a) 2 ta; b) 4 ta (kesishsa) yoki 3 ta (parallel bo'lsa).`
    },
    {
      q: String.raw`Bir to'g'ri chiziqda yotmaydigan $A$, $B$, $C$ nuqtalarni belgilab, $AB$, $BC$, $AC$ to'g'ri chiziqlarni chizing. Ular tekislikni nechta bo'lakka ajratadi?`,
      steps: String.raw`<ol class="steps"><li>Uchta to'g'ri chiziq uchburchak hosil qiladi: ichkarida 1 ta bo'lak.</li><li>Har bir tomon tashqarisida bittadan bo'lak: 3 ta.</li><li>Har bir uch "orqasida" bittadan burchaksimon bo'lak: 3 ta.</li><li>Jami: $1 + 3 + 3 = 7$. Formula bilan: $1 + \frac{3 \cdot 4}{2} = 7$.</li></ol>`,
      a: String.raw`7 ta bo'lak.`
    },
    {
      q: String.raw`Ixtiyoriy uchtasi bir to'g'ri chiziqda yotmaydigan a) uchta; b) to'rtta nuqtani juft-jufti bilan tutashtiruvchi nechta to'g'ri chiziq o'tkazish mumkin?`,
      steps: String.raw`<ol class="steps"><li>a) $\frac{3 \cdot 2}{2} = 3$: $AB$, $BC$, $AC$.</li><li>b) $\frac{4 \cdot 3}{2} = 6$: $AB$, $AC$, $AD$, $BC$, $BD$, $CD$.</li></ol>`,
      a: String.raw`a) 3 ta; b) 6 ta.`
    },
    {
      q: String.raw`To'rtta to'g'ri chiziqning har ikkitasining kesishish nuqtalari belgilandi. Nuqtalar soni ko'pi bilan nechta bo'ladi? To'g'ri chiziqlar beshta bo'lsa-chi?`,
      steps: String.raw`<ol class="steps"><li>Har bir juft to'g'ri chiziq ko'pi bilan 1 ta nuqta beradi.</li><li>4 ta to'g'ri chiziqdan juftlar: $\frac{4 \cdot 3}{2} = 6$.</li><li>5 ta to'g'ri chiziqdan juftlar: $\frac{5 \cdot 4}{2} = 10$.</li><li>Eng ko'p bo'lishi uchun hech ikkitasi parallel bo'lmasin, hech uchtasi bir nuqtadan o'tmasin.</li></ol>`,
      a: String.raw`6 ta va 10 ta.`
    },
    {
      q: String.raw`Tekislikda beshta nuqtani shunday joylashtiringki, ularning har ikkitasi orqali to'g'ri chiziq o'tkazganda to'g'ri chiziqlar <b>beshta</b> bo'lsin. Daftaringizda chizing.`,
      steps: String.raw`<ol class="steps"><li>Agar nuqtalar "umumiy holatda" bo'lsa, $\frac{5 \cdot 4}{2} = 10$ ta to'g'ri chiziq chiqadi — ko'p.</li><li>To'rtta nuqtani bitta to'g'ri chiziqqa qo'yamiz: ular faqat 1 ta to'g'ri chiziq beradi.</li><li>Beshinchi nuqtani shu to'g'ri chiziqdan tashqarida olamiz va uni to'rtta nuqtaning har biri bilan tutashtiramiz: 4 ta to'g'ri chiziq.</li><li>Jami: $1 + 4 = 5$. Tekshiruv: chizmangizda roppa-rosa 5 ta to'g'ri chiziq bo'lsin.</li></ol>`,
      a: String.raw`4 ta nuqta bir to'g'ri chiziqda, 5-nuqta undan tashqarida: $1 + 4 = 5$.`
    },
    {
      q: String.raw`$AB$ va $AK$ to'g'ri chiziqlar nechta umumiy nuqtaga ega bo'lishi mumkin?`,
      steps: String.raw`<ol class="steps"><li>Ikkalasi ham $A$ dan o'tadi — kamida 1 ta umumiy nuqta.</li><li>$K \notin AB$ bo'lsa — bu ikki turli to'g'ri chiziq, umumiy nuqta faqat $A$.</li><li>$K \in AB$ bo'lsa — ular ikki umumiy nuqtaga ega, demak, ustma-ust tushadi: barcha nuqtalari umumiy.</li></ol>`,
      a: String.raw`1 ta yoki cheksiz ko'p (to'g'ri chiziqlar ustma-ust tushsa).`
    },
    {
      q: String.raw`Kub shaklidagi qutining qirrasi 25 sm. Qutining barcha qirralariga lenta yopishtirish uchun necha santimetr lenta kerak? Qutining nechta uchi va nechta yog'i bor?`,
      steps: String.raw`<ol class="steps"><li>Kubda 12 ta teng qirra bor.</li><li>Lenta: $12 \cdot 25 = 300$ sm (3 m).</li><li>Kubning uchlari — 8 ta, yog'lari — 6 ta.</li></ol>`,
      a: String.raw`300 sm; 8 ta uch, 6 ta yog'.`
    }
  ],
  homework: [
    { q: String.raw`"Geometriya" so'zi yunoncha "geo" — "yer" va "metreo" so'zlaridan tuzilgan. "Metreo" nimani anglatadi? (bir so'z bilan yozing)`, a: ["o'lchash", "olchash", "o'lchamoq", "o'lchov"] },
    { q: String.raw`Geometriyaning tekislikdagi (yassi) shakllarni o'rganadigan bo'limi qanday ataladi?`, a: ["planimetriya"] },
    { q: String.raw`Geometriyaning fazoviy shakllarni o'rganadigan bo'limi qanday ataladi?`, a: ["stereometriya"] },
    { q: String.raw`Sharqda geometriya qanday nom bilan atalgan? ("muhandis" so'zining o'zagi)`, a: ["handasa", "xandasa"] },
    { q: String.raw`G'isht (to'g'ri burchakli parallelepiped) nechta uchga ega?`, a: ["8"] },
    { q: String.raw`G'isht nechta qirraga ega?`, a: ["12"] },
    { q: String.raw`Kubning nechta yog'i bor?`, a: ["6"] },
    { q: String.raw`Kubning qirralari soni uning uchlari sonidan nechtaga ko'p?`, a: ["4"] },
    { q: String.raw`To'g'ri chiziqlar qanday harflar bilan belgilanadi: katta yoki kichik lotin harflari bilan? (bir so'z: "katta" yoki "kichik")`, a: ["kichik"] },
    { q: String.raw`$AB$ to'g'ri chiziqni yana qanday ikki harf bilan belgilash mumkin?`, a: ["BA"] },
    { q: String.raw`Ikki nuqtadan nechta to'g'ri chiziq o'tadi?`, a: ["1", "bitta", "bir"] },
    { q: String.raw`Bitta nuqtadan nechta to'g'ri chiziq o'tkazish mumkin? (son yoki "cheksiz" deb yozing)`, a: ["cheksiz", "cheksiz ko'p", "cheksiz ko'p ta", "∞"] },
    { q: String.raw`Ikki turli to'g'ri chiziq kesishsa, ular nechta umumiy nuqtaga ega bo'ladi?`, a: ["1", "bitta", "bir"] },
    { q: String.raw`Bitta to'g'ri chiziq tekislikni nechta yarimtekislikka ajratadi?`, a: ["2", "ikki", "ikkita"] },
    { q: String.raw`$a$ va $b$ to'g'ri chiziqlar $O$ nuqtada kesishadi. $M \in a$, $N \in a$, $P \in b$, $K$ esa hech bir to'g'ri chiziqda yotmaydi ($M$, $N$, $P$ nuqtalar $O$ dan farqli). $a$ to'g'ri chiziqqa tegishli barcha nuqtalarni nuqtali vergul (;) bilan ajratib yozing (masalan: X;Y).`, a: ["M;N;O"], hint: String.raw`Kesishish nuqtasi ikkala to'g'ri chiziqqa ham tegishli.` },
    { q: String.raw`Oldingi masala sharti bo'yicha: $a$ ga ham, $b$ ga ham tegishli bo'lmagan nuqtani yozing.`, a: ["K"] },
    { q: String.raw`$a$ va $b$ to'g'ri chiziqlar $O$ nuqtada kesishadi, $P \in b$ va $P$ nuqta $O$ dan farqli. $P \in a$ bo'lishi mumkinmi? ("ha" yoki "yo'q")`, a: ["yo'q", "yoq"], hint: String.raw`Aks holda ikki to'g'ri chiziq ikki nuqtada kesishgan bo'lardi.` },
    { q: String.raw`$A$, $B$, $C$ nuqtalar bitta to'g'ri chiziqda yotadi. Ularning juft-jufti orqali nechta turli to'g'ri chiziq o'tadi?`, a: ["1", "bitta"] },
    { q: String.raw`Bir to'g'ri chiziqda yotmaydigan uchta nuqtaning juft-jufti orqali nechta to'g'ri chiziq o'tadi?`, a: ["3"] },
    { q: String.raw`Hech uchtasi bir to'g'ri chiziqda yotmaydigan 4 ta nuqtaning har ikkitasi orqali to'g'ri chiziq o'tkazildi. Nechta to'g'ri chiziq hosil bo'ldi?`, a: ["6"] },
    { q: String.raw`Hech uchtasi bir to'g'ri chiziqda yotmaydigan 5 ta nuqta orqali (har ikkitasidan) nechta to'g'ri chiziq o'tkazish mumkin?`, a: ["10"] },
    { q: String.raw`4 ta nuqtadan 3 tasi bitta to'g'ri chiziqda yotadi, to'rtinchisi unda yotmaydi. Har ikki nuqta orqali to'g'ri chiziq o'tkazilsa, nechta to'g'ri chiziq hosil bo'ladi?`, a: ["4"] },
    { q: String.raw`3 ta to'g'ri chiziq ko'pi bilan nechta nuqtada kesishishi mumkin?`, a: ["3"] },
    { q: String.raw`4 ta to'g'ri chiziq ko'pi bilan nechta nuqtada kesishishi mumkin?`, a: ["6"] },
    { q: String.raw`Ikki kesishuvchi to'g'ri chiziq tekislikni nechta bo'lakka ajratadi?`, a: ["4"] },
    { q: String.raw`Ikki parallel (kesishmaydigan) to'g'ri chiziq tekislikni nechta bo'lakka ajratadi?`, a: ["3"] },
    { q: String.raw`Uchta to'g'ri chiziq bitta nuqtada kesishadi. Ular tekislikni nechta bo'lakka ajratadi?`, a: ["6"] },
    { q: String.raw`Bir to'g'ri chiziqda yotmaydigan $A$, $B$, $C$ nuqtalar orqali $AB$, $BC$, $AC$ to'g'ri chiziqlar o'tkazildi. Ular tekislikni nechta bo'lakka ajratadi?`, a: ["7"] },
    { q: String.raw`Kubning qirrasi 15 sm. Kub shaklidagi sim karkas yasash uchun necha santimetr sim kerak?`, a: ["180", "180 sm"] },
    { q: String.raw`Akvarium karkasi to'g'ri burchakli parallelepiped shaklida: uzunligi 50 sm, eni 30 sm, balandligi 40 sm. Karkasning barcha qirralari uzunliklari yig'indisini (sm) toping.`, a: ["480", "480 sm"], hint: String.raw`Har bir o'lchamdan 4 tadan qirra bor.` },
    { q: String.raw`Bog'da 4 ta daraxt o'sadi, ularning hech uchtasi bir to'g'ri chiziqda emas. Bog'bon har ikki daraxt orasiga to'g'ri yo'lak qilmoqchi. Nechta yo'lak bo'ladi?`, a: ["6"] },
    { q: String.raw`Xaritada 6 ta shahar belgilangan, ularning hech uchtasi bir to'g'ri chiziqda yotmaydi. Har ikki shahar to'g'ri yo'l bilan tutashtirildi. Nechta yo'l qurildi?`, a: ["15"] },
    { q: String.raw`Taxtaga hech uchtasi bir to'g'ri chiziqda yotmaydigan 8 ta mix qoqildi. Har ikki mix orasiga bittadan ip tortildi. Nechta ip tortildi?`, a: ["28"] },
    { q: String.raw`Shaharda 5 ta to'g'ri ko'cha bor; ularning hech ikkitasi parallel emas va hech uchtasi bir chorrahada kesishmaydi. Nechta chorraha (kesishish nuqtasi) bor?`, a: ["10"] },
    { q: String.raw`Maydonda 4 ta to'g'ri ko'cha bitta nuqtada (aylanma maydonda) kesishadi. Ko'chalar atrofdagi hududni nechta bo'lakka ajratadi? (ko'chalarni to'g'ri chiziq deb hisoblang)`, a: ["8"] },
    { q: String.raw`Dumaloq pitsani 3 ta to'g'ri kesim bilan ko'pi bilan nechta bo'lakka bo'lish mumkin?`, a: ["7"] },
    { q: String.raw`Tekislikda 3 ta parallel to'g'ri chiziqni bitta to'g'ri chiziq kesib o'tdi. Bu 4 ta to'g'ri chiziq tekislikni nechta bo'lakka ajratadi?`, a: ["8"], hint: String.raw`Avval 3 ta parallel chiziq nechta "yo'lak" hosil qilishini toping.` },
    { q: String.raw`Ahmad al-Farg'oniy Nilometrni 861-yili qurdirgan. 2026-yilda bu inshoot qurilganiga necha yil to'ladi?`, a: ["1165"] },
    { q: String.raw`★ Tekislikda 10 ta nuqta bor, ularning hech uchtasi bir to'g'ri chiziqda yotmaydi. Har ikkitasi orqali to'g'ri chiziq o'tkazilsa, nechta to'g'ri chiziq hosil bo'ladi?`, a: ["45"] },
    { q: String.raw`★ 5 ta to'g'ri chiziq tekislikni ko'pi bilan nechta bo'lakka ajratadi?`, a: ["16"], hint: String.raw`Har bir yangi $k$-to'g'ri chiziq $k$ ta yangi bo'lak qo'shadi.` },
    { q: String.raw`★ Tekislikda 6 ta nuqta bor: ulardan roppa-rosa 3 tasi bitta to'g'ri chiziqda yotadi, boshqa hech qanday uchtasi bir to'g'ri chiziqda yotmaydi. Har ikki nuqta orqali to'g'ri chiziq o'tkazilsa, nechta turli to'g'ri chiziq hosil bo'ladi?`, a: ["13"], hint: String.raw`Avval 15 ta deb sanang, keyin bir to'g'ri chiziqda yotgan uchlik necha marta sanalganini tuzating.` },
    { q: String.raw`★ Tekislikni kamida 22 ta bo'lakka ajratish uchun eng kamida nechta to'g'ri chiziq kerak?`, a: ["6"] }
  ],
  test: [
    {
      q: String.raw`Geometriyada ta'rifsiz qabul qilinadigan boshlang'ich tushunchalar qaysilar?`,
      o: [String.raw`kesma, nur, burchak`, String.raw`nuqta, to'g'ri chiziq, tekislik`, String.raw`uchburchak, kvadrat, aylana`, String.raw`kub, shar, piramida`],
      c: 1,
      e: String.raw`Nuqta, to'g'ri chiziq va tekislik — boshlang'ich tushunchalar; qolgan shakllar ular orqali ta'riflanadi (masalan, kesma — to'g'ri chiziqning qismi).`
    },
    {
      q: String.raw`$K \notin m$ yozuvi nimani bildiradi?`,
      o: [String.raw`$K$ nuqta $m$ to'g'ri chiziqda yotadi`, String.raw`$m$ to'g'ri chiziq $K$ nuqtada kesishadi`, String.raw`$K$ to'g'ri chiziq $m$ nuqtadan o'tmaydi`, String.raw`$K$ nuqta $m$ to'g'ri chiziqda yotmaydi`],
      c: 3,
      e: String.raw`$\notin$ — "tegishli emas". Katta harf — nuqta, kichik harf — to'g'ri chiziq: $K$ nuqta $m$ to'g'ri chiziqda yotmaydi.`
    },
    {
      q: String.raw`Geometriyaning fazoviy shakllar (kub, shar, piramida) xossalarini o'rganadigan bo'limi qanday ataladi?`,
      o: [String.raw`stereometriya`, String.raw`planimetriya`, String.raw`trigonometriya`, String.raw`handasa`],
      c: 0,
      e: String.raw`Stereometriya fazoviy shakllarni, planimetriya tekislikdagi shakllarni o'rganadi. "Handasa" — geometriyaning Sharqdagi umumiy nomi.`
    },
    {
      q: String.raw`Ikki turli to'g'ri chiziq nechta umumiy nuqtaga ega bo'lishi mumkin?`,
      o: [String.raw`faqat 1 ta`, String.raw`1 yoki 2 ta`, String.raw`0 yoki 1 ta`, String.raw`istalgancha`],
      c: 2,
      e: String.raw`Kesishsa — faqat bitta nuqtada; parallel bo'lsa — umumiy nuqtasi yo'q. Ikkita umumiy nuqta bo'lsa, ular bitta to'g'ri chiziq bo'lib qoladi.`
    },
    {
      q: String.raw`Ikki kesishuvchi to'g'ri chiziq tekislikni nechta bo'lakka ajratadi?`,
      o: [String.raw`2 ta`, String.raw`3 ta`, String.raw`6 ta`, String.raw`4 ta`],
      c: 3,
      e: String.raw`Birinchi to'g'ri chiziq 2 bo'lak beradi, ikkinchisi ikkalasini ham ikkiga bo'ladi: $2 + 2 = 4$. 3 ta bo'lak — parallel to'g'ri chiziqlarda.`
    },
    {
      q: String.raw`$a$ va $b$ to'g'ri chiziqlar $A$ nuqtada kesishadi, $B \in a$ ($B \ne A$). Qaysi tasdiq to'g'ri?`,
      o: [String.raw`$B \notin b$`, String.raw`$B \in b$`, String.raw`$B$ ikkala to'g'ri chiziqda yotadi`, String.raw`$a$ va $b$ ustma-ust tushadi`],
      c: 0,
      e: String.raw`Agar $B \in b$ bo'lsa, $A$ va $B$ dan ikki turli to'g'ri chiziq o'tgan bo'lardi — bu mumkin emas. Demak, $B \notin b$.`
    },
    {
      q: String.raw`Hech uchtasi bir to'g'ri chiziqda yotmaydigan 6 ta nuqtaning har ikkitasi orqali nechta to'g'ri chiziq o'tkazish mumkin?`,
      o: [String.raw`12`, String.raw`15`, String.raw`30`, String.raw`36`],
      c: 1,
      e: String.raw`$\frac{6 \cdot 5}{2} = 15$. 30 — har bir to'g'ri chiziqni ikki marta sanash xatosi.`
    },
    {
      q: String.raw`Tekislikdagi 4 ta to'g'ri chiziqning hech ikkitasi parallel emas va hech uchtasi bir nuqtadan o'tmaydi. Ular tekislikni nechta bo'lakka ajratadi?`,
      o: [String.raw`8`, String.raw`10`, String.raw`11`, String.raw`16`],
      c: 2,
      e: String.raw`Bo'laklar: 1 ta chiziq — 2, 2 ta — 4, 3 ta — 7, 4 ta — $7 + 4 = 11$. Formula: $1 + \frac{4 \cdot 5}{2} = 11$.`
    },
    {
      q: String.raw`Konferensiyaga kelgan 7 ta davlat bayrog'i stol ustiga hech uchtasi bir to'g'ri chiziqda yotmaydigan qilib qo'yildi. Har ikki bayroq orasiga to'g'ri ip tortildi. Nechta ip tortildi?`,
      o: [String.raw`14`, String.raw`42`, String.raw`49`, String.raw`21`],
      c: 3,
      e: String.raw`$\frac{7 \cdot 6}{2} = 21$. 42 — har bir ipni ikki marta sanash, 49 — $7 \cdot 7$.`
    },
    {
      q: String.raw`Shahar rejasida 6 ta to'g'ri ko'cha bor; hech ikkitasi parallel emas va hech uchtasi bitta chorrahada kesishmaydi. Shaharda nechta chorraha bor?`,
      o: [String.raw`15`, String.raw`12`, String.raw`30`, String.raw`22`],
      c: 0,
      e: String.raw`Har bir juft ko'cha bitta chorrahada kesishadi: $\frac{6 \cdot 5}{2} = 15$. 22 — 6 ta to'g'ri chiziq hosil qiladigan eng ko'p bo'laklar soni, chorrahalar emas.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — I bob \"Boshlang'ich geometrik ma'lumotlar\", 1-mavzu \"Eng sodda geometrik shakllar\", 8–16-betlar.",
    "Yevklid. \"Negizlar\" (Elementa), I kitob — ta'riflar va postulatlar.",
    "A. V. Pogorelov. \"Geometriya. 7–9\". Moskva: Prosveshcheniye.",
    "Britannica ensiklopediyasi — \"Euclid\", \"Thales of Miletus\" va \"al-Farghani\" maqolalari."
  ]
};
