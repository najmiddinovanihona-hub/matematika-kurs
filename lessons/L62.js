// 62-dars: Parallel to'g'ri chiziqlar va ularning alomatlari
export default {
  n: 62,
  title: "Parallel to'g'ri chiziqlar va ularning alomatlari",
  book: "G7, 100–105",
  goals: [
    String.raw`Bu darsdan keyin siz parallel to'g'ri chiziqlarni ta'riflay olasiz va $a \parallel b$ belgisini to'g'ri yoza hamda o'qiy olasiz.`,
    String.raw`Bu darsdan keyin siz parallellik aksiomasini va "uchinchi to'g'ri chiziqqa parallel ikki to'g'ri chiziq o'zaro parallel" teoremasini tushuntirib bera olasiz.`,
    String.raw`Bu darsdan keyin siz ikki to'g'ri chiziq va kesuvchi hosil qilgan 8 ta burchakni nomlay olasiz: ichki almashinuvchi, bir tomonli va mos burchaklar.`,
    String.raw`Bu darsdan keyin siz parallellikning uchta alomatidan foydalanib, ikki to'g'ri chiziq parallel yoki parallel emasligini asoslab bera olasiz.`,
    String.raw`Bu darsdan keyin siz burchaklar berilgan masalalarda noma'lum burchakni topib, to'g'ri chiziqlarning parallelligini tekshira olasiz.`
  ],
  theory: String.raw`
<h3>Hech qachon kesishmaydigan to'g'ri chiziqlar bor</h3>
<p>Oldingi darslarda biz kesishadigan to'g'ri chiziqlarni ko'p o'rgandik: ikki to'g'ri chiziq kesishganda to'rtta burchak hosil bo'ladi, ular orasida qo'shni burchaklar (yig'indisi $180^\circ$) va vertikal burchaklar (o'zaro teng) bor. Agar burchaklardan biri $90^\circ$ bo'lsa, to'g'ri chiziqlar perpendikulyar bo'ladi.</p>
<p>Endi esa butunlay boshqacha holatni ko'ramiz. Katakli daftar varag'iga qarang: gorizontal chiziqlarni qancha davom ettirmang, ular hech qachon uchrashmaydi. Temir yo'lning ikki relsi ham yuzlab kilometr davomida bir-biriga yaqinlashmaydi ham, uzoqlashmaydi ham. Bunday to'g'ri chiziqlar geometriyada alohida nom bilan ataladi.</p>
<div class="box def"><b>Ta'rif.</b> Bir tekislikda yotgan va o'zaro kesishmaydigan ikki to'g'ri chiziq <b>parallel to'g'ri chiziqlar</b> deb ataladi.</div>
<p>$a$ va $b$ to'g'ri chiziqlarning parallelligi $a \parallel b$ ko'rinishida yoziladi va <i>"a to'g'ri chiziq b to'g'ri chiziqqa parallel"</i> deb o'qiladi. Parallellik ham perpendikulyarlik kabi o'zaro munosabat: $a \parallel b$ bo'lsa, $b \parallel a$ ham bo'ladi.</p>
<p>Ta'rifdagi ikkala shart ham muhim:</p>
<ul>
<li><b>bir tekislikda yotishi</b> kerak (fazoda shunday to'g'ri chiziqlar borki, ular kesishmaydi, lekin parallel ham emas — ular haqida quyida);</li>
<li><b>umumiy nuqtaga ega bo'lmasligi</b>, ya'ni qancha davom ettirilsa ham kesishmasligi kerak.</li>
</ul>
<p>Parallel to'g'ri chiziqlarda yotgan kesmalar va nurlar ham <b>parallel kesmalar</b> (<b>parallel nurlar</b>) deyiladi. Masalan, quyidagi rasmda $AB$ kesma $a$ to'g'ri chiziqda, $CD$ kesma $b$ to'g'ri chiziqda yotadi va $a \parallel b$, shuning uchun $AB \parallel CD$.</p>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="Parallel a va b to'g'ri chiziqlar; a da AB kesma, b da CD kesma">
<line x1="20" y1="70" x2="540" y2="70" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="160" x2="540" y2="160" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="110" y1="70" x2="250" y2="70" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><line x1="300" y1="160" x2="470" y2="160" stroke="var(--blue2)" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="70" r="5" fill="currentColor"/><circle cx="250" cy="70" r="5" fill="currentColor"/><circle cx="300" cy="160" r="5" fill="currentColor"/><circle cx="470" cy="160" r="5" fill="currentColor"/><text x="110" y="54.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">A</text><text x="250" y="54.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">B</text><text x="300" y="194.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">C</text><text x="470" y="194.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">D</text><text x="530" y="59" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="530" y="149" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">b</text><path d="M394,63 L404,70 L394,77" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M154,153 L164,160 L154,167" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="180" y="116.3" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">a ∥ b,  AB ∥ CD</text>
</svg><figcaption>$a \parallel b$ bo'lgani uchun ularda yotgan $AB$ va $CD$ kesmalar ham parallel. Strelkachalar chiziqlarning parallelligini bildiradi.</figcaption></figure>
<p>Hayotda parallel kesmalarni har qadamda uchratamiz: temir yo'l relslari, to'g'ri to'rtburchak shaklidagi stolning qarama-qarshi qirralari, daftar katakchalarining chiziqlari, narvonning pog'onalari, piyodalar o'tish joyidagi oq yo'laklar, deraza panjarasining temirlari, nota yozuvidagi beshta chiziq.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Kesishmaydigan ikki kesma — parallel" deb o'ylash noto'g'ri! Ikki kesma kesishmasligi mumkin, lekin ular yotgan to'g'ri chiziqlar davom ettirilsa, biror joyda kesishadi. Kesmalar faqat ular yotgan <b>to'g'ri chiziqlar</b> parallel bo'lgandagina parallel bo'ladi. Nurlar uchun ham xuddi shunday.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Kubni olaylik. Uning old yog'idagi yuqori qirra va o'ng yog'idagi tik qirra kesishmaydi, lekin ular bir tekislikda yotmaydi. Bunday to'g'ri chiziqlar <b>ayqash to'g'ri chiziqlar</b> deyiladi va ular parallel emas. Kubning har bir qirrasiga esa aniq 3 ta qirra parallel: masalan, tik qirraga qolgan 3 ta tik qirra parallel.</div>

<h3>Bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq parallel</h3>
<p>Perpendikulyar to'g'ri chiziqlar mavzusida biz bunday tasdiqni isbotlagan edik: bitta to'g'ri chiziqqa perpendikulyar bo'lgan ikki to'g'ri chiziq kesishmaydi. Endi uni yangi atama bilan aytamiz.</p>
<div class="box rule"><b>Teorema.</b> Bitta to'g'ri chiziqqa perpendikulyar bo'lgan ikki to'g'ri chiziq o'zaro parallel: agar $a \perp c$ va $b \perp c$ bo'lsa, u holda $a \parallel b$.</div>
<p>Bu teoremadan muhim xulosa kelib chiqadi: <b>to'g'ri chiziqda yotmagan nuqta orqali unga parallel to'g'ri chiziq o'tkazish mumkin.</b></p>
<div class="box ex"><b>1-misol.</b> $a$ to'g'ri chiziq va unda yotmagan $O$ nuqta berilgan. $O$ nuqta orqali $a$ ga parallel to'g'ri chiziq o'tkazish mumkinligini ko'rsating.
<ol class="steps">
<li>$O$ nuqtadan $a$ to'g'ri chiziqqa $OA$ perpendikulyar tushiramiz: $OA \perp a$. To'g'ri chiziqda yotmagan nuqtadan perpendikulyar tushirish mumkinligini oldin isbotlaganmiz.</li>
<li>Endi $O$ nuqta orqali $OA$ to'g'ri chiziqqa perpendikulyar $b$ to'g'ri chiziqni o'tkazamiz: $b \perp OA$.</li>
<li>Natijada $a$ va $b$ to'g'ri chiziqlarning ikkalasi ham bitta $OA$ to'g'ri chiziqqa perpendikulyar.</li>
<li>Teoremaga ko'ra $a \parallel b$, ya'ni $b$ — izlangan to'g'ri chiziq.</li>
</ol>
<p><b>Javob:</b> $O$ orqali $a$ ga parallel $b$ to'g'ri chiziq o'tkazish mumkin.</p></div>
<p><b>Amalda</b> parallel to'g'ri chiziqlar oddiy chizg'ich va uchburchakli chizg'ich yordamida chiziladi. Chizg'ichni qog'ozga mahkam bosib turamiz, uchburchakli chizg'ichning bir tomonini unga tiraymiz va ikkinchi tomoni bo'ylab chiziq chizamiz. So'ng uchburchakni chizg'ich bo'ylab suramiz va yana chiziq chizamiz. Ikkala chiziq ham chizg'ichga bir xil burchak ostida turgani uchun ular parallel bo'ladi (nega aynan shunday ekanini quyida, alomatlarda ko'ramiz). Duradgorlar ham taxtaga parallel chiziqlarni xuddi shu usulda chizadi.</p>

<h3>Parallellik aksiomasi: parallel to'g'ri chiziq yagona</h3>
<p>Nuqta orqali parallel to'g'ri chiziq o'tkazish mumkinligini ko'rdik. Lekin nechta? Bitta nuqtadan berilgan to'g'ri chiziqqa ikkita turli parallel o'tkazib bo'ladimi? Tajriba "yo'q" deydi: nuqta atrofida to'g'ri chiziqni aylantirsak, u faqat bitta holatda $a$ ni kesmaydi, qolgan barcha holatlarda — ozgina burilsa ham — uzoqda bo'lsa-da, baribir $a$ bilan kesishadi.</p>
<div class="box rule"><b>Parallellik aksiomasi.</b> Tekislikda to'g'ri chiziqda yotmagan nuqta orqali shu to'g'ri chiziqqa <b>faqat bitta</b> parallel to'g'ri chiziq o'tkazish mumkin.</div>
<p>Bu tasdiq <b>aksioma</b> sifatida isbotsiz qabul qilinadi. Aksioma — isbotsiz qabul qilinadigan asosiy tasdiq, boshqa teoremalar aynan aksiomalar yordamida isbotlanadi.</p>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Evklid (miloddan avvalgi III asr) "Negizlar" kitobida geometriyani beshta postulatga (aksiomaga) qurgan. Beshinchi postulat — parallellar haqidagi postulat — boshqalaridan ancha murakkab ko'ringani uchun, olimlar ikki ming yil davomida uni qolgan aksiomalardan isbotlashga urinishgan. Jumladan, italiyalik Jirolamo Sakkeri (XVIII asr) maxsus to'rtburchak ("Sakkeri to'rtburchagi") yordamida urinib ko'rgan. Faqat XIX asrda rus matematigi Nikolay Lobachevskiy va venger matematigi Yanosh Boyai bu aksiomani isbotlab bo'lmasligini ko'rsatishdi: agar uni boshqa tasdiq bilan almashtirsak, ziddiyatsiz yangi geometriya — <i>Lobachevskiy geometriyasi</i> hosil bo'ladi. Bizning maktab geometriyamiz esa Evklid geometriyasi deyiladi.</div>
<p>Aksiomadan foydalanib quyidagi teoremani isbotlaymiz.</p>
<div class="box rule"><b>Teorema.</b> Uchinchi to'g'ri chiziqqa parallel bo'lgan ikki to'g'ri chiziq o'zaro parallel: agar $a \parallel c$ va $b \parallel c$ bo'lsa, u holda $a \parallel b$.</div>
<p><b>Isbot.</b> Teskarisini faraz qilamiz: $a \parallel c$, $b \parallel c$, lekin $a$ va $b$ parallel emas. U holda ular biror $A$ nuqtada kesishadi. Natijada $A$ nuqta orqali $c$ to'g'ri chiziqqa ikkita turli parallel to'g'ri chiziq — $a$ va $b$ o'tgan bo'lib chiqadi. Bu esa parallellik aksiomasiga zid. Demak, farazimiz noto'g'ri va $a \parallel b$. Teorema isbotlandi.</p>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="A nuqtada kesishgan a va b to'g'ri chiziqlar hamda pastdagi c to'g'ri chiziq">
<line x1="13.32" y1="27.76" x2="546.68" y2="112.24" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round"/><line x1="13.32" y1="112.24" x2="546.68" y2="27.76" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="185" x2="540" y2="185" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="280" cy="70" r="5" fill="currentColor"/><text x="280" y="56.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">A</text><text x="531.86" y="23.11" fill="var(--red)" font-size="20" font-weight="700" text-anchor="middle">b</text><text x="531.86" y="132.89" fill="var(--blue2)" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="530" y="179" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">c</text><text x="280" y="165.6" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">a ∥ c va b ∥ c bo'lsa-yu, a va b kesishsa?</text>
</svg><figcaption>Farazga ko'ra $A$ nuqta orqali $c$ ga ikkita parallel ($a$ va $b$) o'tgan bo'lardi — bu parallellik aksiomasiga zid.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Agar to'g'ri chiziq ikki parallel to'g'ri chiziqdan birini kesib o'tsa, ikkinchisini ham albatta kesib o'tadi. Haqiqatan ham, $a \parallel b$ bo'lib, $c$ to'g'ri chiziq $a$ ni $M$ nuqtada kesib, $b$ ni kesmasa edi, $M$ orqali $b$ ga ikkita parallel ($a$ va $c$) o'tgan bo'lardi — bu aksiomaga zid.</div>

<h3>Kesuvchi va u hosil qilgan sakkizta burchak</h3>
<p>Ikki to'g'ri chiziq parallel ekanini qanday bilamiz? Ularni cheksiz davom ettirib, kesishmasligini tekshirib bo'lmaydi. Shuning uchun geometrlar boshqa yo'l topishgan: ikkala to'g'ri chiziqni uchinchi to'g'ri chiziq bilan kesib, hosil bo'lgan burchaklarni taqqoslashadi.</p>
<div class="box def"><b>Ta'rif.</b> Ikki to'g'ri chiziqni kesib o'tuvchi uchinchi to'g'ri chiziq <b>kesuvchi</b> deyiladi.</div>
<p>$a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesib o'tsa, har bir kesishish nuqtasida 4 tadan, jami <b>8 ta burchak</b> hosil bo'ladi. Ularni darslikdagidek raqamlaymiz: $a$ to'g'ri chiziq yuqorida, $b$ pastda; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1$, $\angle 2$, $\angle 3$, $\angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5$, $\angle 6$, $\angle 7$, $\angle 8$.</p>
<figure class="fig"><svg viewBox="0 0 560 320" role="img" aria-label="a va b to'g'ri chiziqlarni c kesuvchi kesadi; hosil bo'lgan 8 ta burchak raqamlangan">
<rect x="20" y="100" width="520" height="130" fill="var(--soft)"/><line x1="20" y1="100" x2="540" y2="100" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="230" x2="540" y2="230" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="333.81" y1="27.5" x2="205.57" y2="302.5" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><circle cx="300" cy="100" r="4" fill="currentColor"/><circle cx="239.38" cy="230" r="4" fill="currentColor"/><text x="530" y="95" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="530" y="225" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">b</text><text x="349.81" y="38.5" fill="var(--red)" font-size="20" font-weight="700" text-anchor="middle">c</text><text x="100" y="177.6" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle">ichki burchaklar</text><path d="M318,100 A18 18 0 0 0 307.61,83.69" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="330.36" y="87.31" fill="currentColor" font-size="19" font-weight="800" text-anchor="middle">1</text><path d="M257.38,230 A18 18 0 0 0 246.99,213.69" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="269.74" y="217.31" fill="var(--blue2)" font-size="19" font-weight="800" text-anchor="middle">5</text><path d="M307.61,83.69 A18 18 0 0 0 282,100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="280.66" y="76.29" fill="currentColor" font-size="19" font-weight="800" text-anchor="middle">2</text><path d="M246.99,213.69 A18 18 0 0 0 221.38,230" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="220.04" y="206.29" fill="var(--blue2)" font-size="19" font-weight="800" text-anchor="middle">6</text><path d="M282,100 A18 18 0 0 0 292.39,116.31" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="269.64" y="125.99" fill="var(--blue2)" font-size="19" font-weight="800" text-anchor="middle">3</text><path d="M221.38,230 A18 18 0 0 0 231.77,246.31" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="209.02" y="255.99" fill="currentColor" font-size="19" font-weight="800" text-anchor="middle">7</text><path d="M292.39,116.31 A18 18 0 0 0 318,100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="319.34" y="137.01" fill="var(--blue2)" font-size="19" font-weight="800" text-anchor="middle">4</text><path d="M231.77,246.31 A18 18 0 0 0 257.38,230" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="258.72" y="267.01" fill="currentColor" font-size="19" font-weight="800" text-anchor="middle">8</text>
</svg><figcaption>Kesuvchi hosil qilgan 8 ta burchak. Soyalangan polosa ichidagi $\angle 3$, $\angle 4$, $\angle 5$, $\angle 6$ — ichki burchaklar.</figcaption></figure>
<p>$a$ va $b$ to'g'ri chiziqlar <b>orasida</b> yotgan burchaklar — $\angle 3$, $\angle 4$, $\angle 5$, $\angle 6$ — <b>ichki burchaklar</b>, tashqarida yotganlari — $\angle 1$, $\angle 2$, $\angle 7$, $\angle 8$ — <b>tashqi burchaklar</b> deyiladi. Burchaklarning quyidagi juftlari alohida nomga ega:</p>
<table class="tbl">
<tr><th>Juftlik nomi</th><th>Qanday joylashgan</th><th>Juftlar</th></tr>
<tr><td><b>Ichki almashinuvchi</b> burchaklar</td><td>ikkalasi ichki, kesuvchining turli tomonida</td><td>$\angle 3$ va $\angle 5$; $\angle 4$ va $\angle 6$</td></tr>
<tr><td><b>Ichki bir tomonli</b> burchaklar</td><td>ikkalasi ichki, kesuvchining bir tomonida</td><td>$\angle 4$ va $\angle 5$; $\angle 3$ va $\angle 6$</td></tr>
<tr><td><b>Mos</b> burchaklar</td><td>biri ichki, biri tashqi, kesuvchining bir tomonida, "bir xil o'rinda"</td><td>$\angle 1$ va $\angle 5$; $\angle 2$ va $\angle 6$; $\angle 3$ va $\angle 7$; $\angle 4$ va $\angle 8$</td></tr>
</table>
<p>Qisqalik uchun ko'pincha "ichki" so'zi tushirib qoldiriladi: <b>almashinuvchi</b> va <b>bir tomonli</b> burchaklar deyilsa, ichki burchaklar nazarda tutiladi. Jami: 2 juft almashinuvchi, 2 juft bir tomonli va 4 juft mos burchak.</p>
<figure class="fig"><svg viewBox="0 0 600 225" role="img" aria-label="Uch xil juftlik: almashinuvchi, bir tomonli va mos burchaklar">
<line x1="10" y1="45" x2="190" y2="45" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="10" y1="155" x2="190" y2="155" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="129.08" y1="18.51" x2="42.43" y2="181.49" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M115,45 L85,45 A30 30 0 0 0 100.92,71.49 Z" fill="var(--red)" fill-opacity="0.55" stroke="none"/><path d="M56.51,155 L86.51,155 A30 30 0 0 0 70.6,128.51 Z" fill="var(--red)" fill-opacity="0.55" stroke="none"/><text x="100" y="217.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">almashinuvchi (Z)</text><line x1="210" y1="45" x2="390" y2="45" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="210" y1="155" x2="390" y2="155" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="329.08" y1="18.51" x2="242.43" y2="181.49" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M315,45 L300.92,71.49 A30 30 0 0 0 345,45 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="none"/><path d="M256.51,155 L286.51,155 A30 30 0 0 0 270.6,128.51 Z" fill="var(--blue2)" fill-opacity="0.55" stroke="none"/><text x="300" y="217.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">bir tomonli (U)</text><line x1="410" y1="45" x2="590" y2="45" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="410" y1="155" x2="590" y2="155" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="529.08" y1="18.51" x2="442.43" y2="181.49" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M515,45 L545,45 A30 30 0 0 0 529.08,18.51 Z" fill="var(--red)" fill-opacity="0.55" stroke="none"/><path d="M456.51,155 L486.51,155 A30 30 0 0 0 470.6,128.51 Z" fill="var(--red)" fill-opacity="0.55" stroke="none"/><text x="500" y="217.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">mos (F)</text>
</svg><figcaption>Chapdan o'ngga: almashinuvchi ($\angle 3$ va $\angle 5$), bir tomonli ($\angle 4$ va $\angle 5$), mos ($\angle 1$ va $\angle 5$) burchaklar.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> Harflar yordamida eslab qolish oson: almashinuvchi burchaklar <b>"Z"</b> harfining ichida, bir tomonli burchaklar <b>"U"</b> (yoki "C") harfining ichida, mos burchaklar <b>"F"</b> harfining ostida joylashadi. Harf qiya yoki teskari ham bo'lishi mumkin.</div>
<div class="box ex"><b>2-misol.</b> Raqamlashdan foydalanib, quyidagi juftlarning nomini aniqlang: a) $\angle 4$ va $\angle 6$; b) $\angle 2$ va $\angle 6$; c) $\angle 3$ va $\angle 6$.
<ol class="steps">
<li>a) $\angle 4$ — $a$ dagi pastki-o'ng, $\angle 6$ — $b$ dagi yuqori-chap burchak. Ikkalasi $a$ va $b$ orasida (ichki), kesuvchining turli tomonida — <b>ichki almashinuvchi</b>.</li>
<li>b) $\angle 2$ — $a$ dagi yuqori-chap, $\angle 6$ — $b$ dagi yuqori-chap. Bir xil o'rinda, kesuvchining bir tomonida — <b>mos</b> burchaklar.</li>
<li>c) $\angle 3$ — $a$ dagi pastki-chap, $\angle 6$ — $b$ dagi yuqori-chap. Ikkalasi ichki va kesuvchining chap tomonida — <b>ichki bir tomonli</b>.</li>
</ol>
<p><b>Javob:</b> a) almashinuvchi; b) mos; c) bir tomonli.</p></div>

<h3>Bir juft teng bo'lsa — qolganlari ham bog'lanib qoladi</h3>
<p>Sakkiz burchak bir-biridan mustaqil emas. Har bir kesishish nuqtasida qo'shni burchaklar yig'indisi $180^\circ$, vertikal burchaklar esa teng. Shundan quyidagi uchta xossa kelib chiqadi (bu xossalar hali parallellik haqida emas, faqat burchaklar haqida!):</p>
<ol>
<li><b>1-xossa.</b> Agar bir juft almashinuvchi burchaklar teng bo'lsa, ikkinchi juft almashinuvchi burchaklar ham teng bo'ladi. Haqiqatan, $\angle 3 = \angle 5$ bo'lsa, $\angle 4 = 180^\circ - \angle 3$ va $\angle 6 = 180^\circ - \angle 5$, demak $\angle 4 = \angle 6$.</li>
<li><b>2-xossa.</b> Agar almashinuvchi (yoki mos) burchaklar teng bo'lsa, bir tomonli burchaklar yig'indisi $180^\circ$ ga teng bo'ladi. Masalan, $\angle 3 = \angle 5$ bo'lsa, $\angle 4 + \angle 5 = \angle 4 + \angle 3 = 180^\circ$.</li>
<li><b>3-xossa.</b> Agar almashinuvchi burchaklar teng bo'lsa, mos burchaklar ham teng bo'ladi. Masalan, $\angle 3 = \angle 5$ bo'lsa, $\angle 1 = \angle 3$ (vertikal), demak $\angle 1 = \angle 5$.</li>
</ol>
<p>Xulosa: quyidagi uch shart <b>bir-biriga teng kuchli</b> — biri bajarilsa, qolgan ikkitasi ham avtomatik bajariladi:</p>
<div class="box rule"><b>Qoida.</b> Almashinuvchi burchaklar teng $\iff$ mos burchaklar teng $\iff$ bir tomonli burchaklar yig'indisi $180^\circ$. Bu holda 8 ta burchakning hammasi faqat ikki xil qiymatga ega bo'ladi: $\alpha$ va $180^\circ - \alpha$.</div>
<div class="box ex"><b>3-misol.</b> $a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesganda $\angle 1 = \angle 5 = 105^\circ$ bo'ldi. Qolgan burchaklarni toping.
<ol class="steps">
<li>$a$ dagi burchaklar: $\angle 3 = \angle 1 = 105^\circ$ (vertikal), $\angle 2 = \angle 4 = 180^\circ - 105^\circ = 75^\circ$ (qo'shni).</li>
<li>$b$ dagi burchaklar: $\angle 7 = \angle 5 = 105^\circ$ (vertikal), $\angle 6 = \angle 8 = 180^\circ - 105^\circ = 75^\circ$ (qo'shni).</li>
<li>Tekshiruv: almashinuvchi $\angle 3 = \angle 5 = 105^\circ$, bir tomonli $\angle 4 + \angle 5 = 75^\circ + 105^\circ = 180^\circ$ — xossalar bajarildi.</li>
</ol>
<p><b>Javob:</b> $\angle 1 = \angle 3 = \angle 5 = \angle 7 = 105^\circ$; $\angle 2 = \angle 4 = \angle 6 = \angle 8 = 75^\circ$.</p></div>

<h3>Parallellik alomati: almashinuvchi burchaklar teng bo'lsa — to'g'ri chiziqlar parallel</h3>
<p><b>Alomat</b> — biror xossa bajarilishini aniqlashga imkon beradigan belgi (shart). Masalan, uchburchaklar tengligining alomatlarini o'rgandik: uchta element teng bo'lsa, uchburchaklar teng. Endi to'g'ri chiziqlarning parallellik alomatlarini o'rganamiz.</p>
<div class="box rule"><b>Teorema (parallellik alomati).</b> Agar ikki to'g'ri chiziq va kesuvchi hosil qilgan <b>almashinuvchi burchaklar teng</b> bo'lsa, u holda bu ikki to'g'ri chiziq parallel bo'ladi.</div>
<p><b>Isbot.</b> $a$ va $b$ to'g'ri chiziqlarni $AB$ kesuvchi $A$ va $B$ nuqtalarda kesib o'tsin va almashinuvchi burchaklar teng bo'lsin: $\angle 1 = \angle 2$.</p>
<ol>
<li>Agar $\angle 1 = \angle 2 = 90^\circ$ bo'lsa, $a \perp AB$ va $b \perp AB$. Bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq parallel, demak $a \parallel b$.</li>
<li>Endi $\angle 1$ to'g'ri burchak bo'lmasin. $AB$ kesmaning o'rtasi $O$ ni belgilaymiz ($AO = BO$) va $O$ dan $a$ ga $OC$ perpendikulyar tushiramiz. $b$ to'g'ri chiziqda $B$ dan boshlab, $C$ ga nisbatan kesuvchining boshqa tomonida, $BD = AC$ kesma qo'yamiz.</li>
<li>$\triangle AOC$ va $\triangle BOD$ ni qaraymiz: $AO = BO$ (yasashga ko'ra), $AC = BD$ (yasashga ko'ra), $\angle OAC = \angle OBD$ (shartga ko'ra, bular $\angle 1$ va $\angle 2$). Uchburchaklar tengligining 1-alomatiga (TBT — tomon, burchak, tomon) ko'ra $\triangle AOC = \triangle BOD$.</li>
<li>Teng uchburchaklarda mos burchaklar teng: $\angle AOC = \angle BOD$ va $\angle OCA = \angle ODB$. Birinchi tenglikdan $\angle AOC$ va $\angle BOD$ vertikal burchaklar kabi joylashgani, ya'ni $C$, $O$, $D$ nuqtalar bitta to'g'ri chiziqda yotishi kelib chiqadi.</li>
<li>Ikkinchi tenglikdan: $\angle OCA = 90^\circ$ bo'lgani uchun $\angle ODB = 90^\circ$. Demak, $a$ ham, $b$ ham bitta $CD$ to'g'ri chiziqqa perpendikulyar, shuning uchun $a \parallel b$. Teorema isbotlandi.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="Alomat isboti: AB kesmaning o'rtasi O, OC perpendikulyar, BD = AC, teng uchburchaklar AOC va BOD">
<polygon points="330,60 260,130 260,60" fill="var(--soft)"/><polygon points="190,200 260,130 260,200" fill="var(--soft)"/><line x1="20" y1="60" x2="540" y2="60" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="200" x2="540" y2="200" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="365.36" y1="24.64" x2="154.64" y2="235.36" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><line x1="260" y1="60" x2="260" y2="200" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 6"/><path d="M260,72 L272,72 L272,60" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M260,188 L248,188 L248,200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M304,60 A26 26 0 0 0 311.62,78.38" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><path d="M216,200 A26 26 0 0 0 208.38,181.62" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/><text x="289.35" y="83.14" fill="var(--red)" font-size="18" font-weight="800" text-anchor="middle">1</text><text x="230.65" y="189.46" fill="var(--red)" font-size="18" font-weight="800" text-anchor="middle">2</text><circle cx="330" cy="60" r="4.5" fill="currentColor"/><circle cx="190" cy="200" r="4.5" fill="currentColor"/><circle cx="260" cy="130" r="4.5" fill="currentColor"/><circle cx="260" cy="60" r="4.5" fill="currentColor"/><circle cx="260" cy="200" r="4.5" fill="currentColor"/><text x="306" y="50.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">A</text><text x="212" y="228.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">B</text><text x="282" y="142.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">O</text><text x="248" y="50.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">C</text><text x="272" y="228.3" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">D</text><text x="530" y="53" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="530" y="193" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">b</text>
</svg><figcaption>$\triangle AOC = \triangle BOD$ (TBT). Shundan $C$, $O$, $D$ bitta to'g'ri chiziqda yotadi va $CD \perp a$, $CD \perp b$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> $a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesganda $\angle 2 = 55^\circ$ va $\angle 5 = 125^\circ$ bo'ldi. $a$ va $b$ parallel bo'ladimi?
<ol class="steps">
<li>$\angle 2$ va $\angle 4$ vertikal burchaklar, shuning uchun $\angle 4 = \angle 2 = 55^\circ$.</li>
<li>$\angle 5$ va $\angle 6$ qo'shni burchaklar: $\angle 6 = 180^\circ - 125^\circ = 55^\circ$.</li>
<li>Almashinuvchi burchaklar teng: $\angle 4 = \angle 6 = 55^\circ$.</li>
<li>Parallellik alomatiga ko'ra $a \parallel b$.</li>
</ol>
<p><b>Javob:</b> ha, $a \parallel b$.</p></div>

<h3>Ikki natija: mos burchaklar va bir tomonli burchaklar</h3>
<p>Teoremadan to'g'ridan-to'g'ri kelib chiqadigan tasdiq <b>natija</b> deyiladi. Yuqoridagi 1–3-xossalarga ko'ra, mos burchaklar tengligi yoki bir tomonli burchaklar yig'indisi $180^\circ$ bo'lishi almashinuvchi burchaklar tengligiga olib keladi. Shuning uchun alomatdan ikkita natija chiqadi.</p>
<div class="box rule"><b>1-natija.</b> Agar ikki to'g'ri chiziq va kesuvchi hosil qilgan <b>mos burchaklar teng</b> bo'lsa, bu ikki to'g'ri chiziq parallel bo'ladi.</div>
<div class="box rule"><b>2-natija.</b> Agar ikki to'g'ri chiziq va kesuvchi hosil qilgan <b>bir tomonli burchaklar yig'indisi $180^\circ$</b> ga teng bo'lsa, bu ikki to'g'ri chiziq parallel bo'ladi.</div>
<p>Shunday qilib, parallellikni tekshirishning <b>uchta yo'li</b> bor. Qaysi burchaklar berilganiga qarab, eng qulayini tanlaymiz:</p>
<table class="tbl">
<tr><th>Berilgan juftlik</th><th>Shart</th><th>Xulosa</th></tr>
<tr><td>almashinuvchi burchaklar</td><td>teng</td><td>$a \parallel b$</td></tr>
<tr><td>mos burchaklar</td><td>teng</td><td>$a \parallel b$</td></tr>
<tr><td>bir tomonli burchaklar</td><td>yig'indisi $180^\circ$</td><td>$a \parallel b$</td></tr>
</table>
<p>Chizg'ich va uchburchakli chizg'ich bilan parallel chizish usuli aynan 1-natijaga asoslangan: uchburchakni chizg'ich bo'ylab surganimizda, chizilgan chiziqlar chizg'ich (kesuvchi) bilan teng mos burchaklar hosil qiladi.</p>
<div class="box ex"><b>5-misol.</b> $a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesganda bir tomonli burchaklardan biri ikkinchisidan 4 marta katta. Kichik burchak qanday bo'lsa, $a \parallel b$ bo'ladi?
<ol class="steps">
<li>Kichik burchakni $x$ deb olamiz, katta burchak $4x$.</li>
<li>2-natijaga ko'ra parallellik uchun yig'indi $180^\circ$ bo'lishi kifoya: $x + 4x = 180^\circ$, $5x = 180^\circ$.</li>
<li>$x = 180^\circ : 5 = 36^\circ$, katta burchak $4 \cdot 36^\circ = 144^\circ$.</li>
<li>Tekshiruv: $36^\circ + 144^\circ = 180^\circ$.</li>
</ol>
<p><b>Javob:</b> $36^\circ$ (bunda katta burchak $144^\circ$).</p></div>
<div class="box ex"><b>6-misol.</b> $c$ kesuvchi uchta $a$, $b$ va $d$ to'g'ri chiziqni kesib o'tadi. $c$ ning yuqori-o'ng tomonida hosil bo'lgan mos burchaklar: $a$ da $72^\circ$, $b$ da $72^\circ$, $d$ da $75^\circ$. Qaysi to'g'ri chiziqlar parallel?
<ol class="steps">
<li>$a$ va $b$: mos burchaklar teng ($72^\circ = 72^\circ$), 1-natijaga ko'ra $a \parallel b$.</li>
<li>$a$ va $d$: $72^\circ \neq 75^\circ$, mos burchaklar teng emas — alomat bajarilmaydi. Aslida $a$ va $d$ kesishadi (buni keyingi darsda isbotlaymiz).</li>
<li>$b$ va $d$ ham xuddi shunday: $72^\circ \neq 75^\circ$.</li>
</ol>
<p><b>Javob:</b> faqat $a \parallel b$.</p></div>

<h3>Ko'p uchraydigan xatolar va foydali maslahatlar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Bir tomonli burchaklar teng bo'lsa, to'g'ri chiziqlar parallel" — noto'g'ri! Bir tomonli burchaklar uchun shart — <b>yig'indisi</b> $180^\circ$. Ular teng bo'lsa, parallellik faqat har biri $90^\circ$ bo'lganda bajariladi ($90^\circ + 90^\circ = 180^\circ$). Masalan, $70^\circ$ va $70^\circ$ li bir tomonli burchaklarda to'g'ri chiziqlar parallel emas.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Juftliklarni chalkashtirish. Har bir masalada avval burchaklar juftligining <b>nomini</b> aniqlang (almashinuvchi, mos yoki bir tomonli), keyin tegishli shartni tekshiring. Agar berilgan juftlik "bevosita" mos kelmasa, vertikal va qo'shni burchaklar yordamida kerakli burchakka o'ting (4-misoldagidek).</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Rasmda parallel ko'rinadi — demak parallel". Ko'z aldanishi mumkin! Mashhur Tsyolner illyuziyasida (1860) parallel chiziqlar ustiga qiya shtrixlar chizilsa, ular bir-biriga qiya bo'lib ko'rinadi. Geometriyada faqat isbot ishonchli: alomatlardan foydalaning, chizg'ich bilan tekshiring.</div>
<div class="box tip"><b>Eslab qoling.</b> Bu darsda biz faqat yo'nalishlardan birini o'rgandik: <b>burchaklar shartni qanoatlantirsa → to'g'ri chiziqlar parallel</b>. Teskari yo'nalish — "to'g'ri chiziqlar parallel bo'lsa, burchaklar haqida nima deyish mumkin" — keyingi darsning mavzusi.</div>
<div class="box fact"><b>Hayotda.</b> Duradgorlar "malka" (darslikda "shayton" deb atalgan) asbobidan foydalanadi: u ikki lattadan iborat bo'lib, ular orasidagi burchakni sozlab mahkamlash mumkin. Malkani taxta qirrasi bo'ylab surib, bir xil burchak ostida bir nechta chiziq chizishadi — 1-natijaga ko'ra bu chiziqlar parallel bo'ladi. Yo'l quruvchilar, chizmachilar va tikuvchilar ham xuddi shu usuldan foydalanishadi.</div>

<h3>Xulosa</h3>
<ul>
<li>Bir tekislikda yotgan va kesishmaydigan to'g'ri chiziqlar <b>parallel</b>: $a \parallel b$.</li>
<li>Bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq parallel.</li>
<li><b>Parallellik aksiomasi:</b> nuqta orqali berilgan to'g'ri chiziqqa faqat bitta parallel o'tkazish mumkin.</li>
<li>Uchinchi to'g'ri chiziqqa parallel ikki to'g'ri chiziq o'zaro parallel.</li>
<li>Kesuvchi 8 ta burchak hosil qiladi: almashinuvchi ($\angle 3, \angle 5$; $\angle 4, \angle 6$), bir tomonli ($\angle 4, \angle 5$; $\angle 3, \angle 6$), mos ($\angle 1, \angle 5$; $\angle 2, \angle 6$; $\angle 3, \angle 7$; $\angle 4, \angle 8$).</li>
<li><b>Parallellik alomatlari:</b> almashinuvchi burchaklar teng, yoki mos burchaklar teng, yoki bir tomonli burchaklar yig'indisi $180^\circ$ bo'lsa — $a \parallel b$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) Quyidagi juftlarning nomini aniqlang: a) $\angle 3$ va $\angle 5$; b) $\angle 1$ va $\angle 5$; c) $\angle 4$ va $\angle 5$.`,
      steps: String.raw`<ol class="steps"><li>a) $\angle 3$ ($a$ da pastki-chap) va $\angle 5$ ($b$ da yuqori-o'ng): ikkalasi $a$ va $b$ orasida, kesuvchining turli tomonida — ichki almashinuvchi ("Z" harfi).</li><li>b) $\angle 1$ va $\angle 5$: ikkalasi ham yuqori-o'ng o'rinda — mos burchaklar ("F" harfi).</li><li>c) $\angle 4$ ($a$ da pastki-o'ng) va $\angle 5$ ($b$ da yuqori-o'ng): ikkalasi ichki, kesuvchining o'ng tomonida — ichki bir tomonli ("U" harfi).</li></ol>`,
      a: String.raw`a) almashinuvchi; b) mos; c) bir tomonli`
    },
    {
      q: String.raw`$a \perp c$, $b \perp c$ va $d \parallel a$. $d$ va $b$ to'g'ri chiziqlar haqida nima deyish mumkin?`,
      steps: String.raw`<ol class="steps"><li>$a$ va $b$ bitta $c$ to'g'ri chiziqqa perpendikulyar, demak $a \parallel b$.</li><li>Endi $d \parallel a$ va $b \parallel a$: $d$ va $b$ uchinchi to'g'ri chiziq $a$ ga parallel.</li><li>Uchinchi to'g'ri chiziqqa parallel ikki to'g'ri chiziq o'zaro parallel: $d \parallel b$.</li></ol>`,
      a: String.raw`$d \parallel b$`
    },
    {
      q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 2 = 48^\circ$, $\angle 5 = 132^\circ$. $a \parallel b$ bo'ladimi?`,
      steps: String.raw`<ol class="steps"><li>$\angle 4 = \angle 2 = 48^\circ$ (vertikal burchaklar).</li><li>$\angle 4$ va $\angle 5$ — bir tomonli burchaklar: $48^\circ + 132^\circ = 180^\circ$.</li><li>2-natijaga ko'ra $a \parallel b$.</li></ol><p>Boshqa yo'l: $\angle 6 = 180^\circ - 132^\circ = 48^\circ = \angle 4$ — almashinuvchi burchaklar teng.</p>`,
      a: String.raw`ha, $a \parallel b$`
    },
    {
      q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 3 = 60^\circ$, $\angle 8 = 120^\circ$. Qolgan burchaklarni toping va $a \parallel b$ ekanini ko'rsating.`,
      steps: String.raw`<ol class="steps"><li>$a$ da: $\angle 1 = \angle 3 = 60^\circ$ (vertikal), $\angle 2 = \angle 4 = 180^\circ - 60^\circ = 120^\circ$ (qo'shni).</li><li>$b$ da: $\angle 6 = \angle 8 = 120^\circ$ (vertikal), $\angle 5 = \angle 7 = 180^\circ - 120^\circ = 60^\circ$ (qo'shni).</li><li>Almashinuvchi: $\angle 3 = \angle 5 = 60^\circ$ — teng, demak $a \parallel b$.</li></ol>`,
      a: String.raw`$\angle 1 = \angle 3 = \angle 5 = \angle 7 = 60^\circ$, $\angle 2 = \angle 4 = \angle 6 = \angle 8 = 120^\circ$; $a \parallel b$`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan almashinuvchi burchaklar $3x - 20^\circ$ va $x + 40^\circ$ ga teng. $x$ qanday bo'lsa, to'g'ri chiziqlar parallel bo'ladi? Shunda burchaklar necha gradus?`,
      steps: String.raw`<ol class="steps"><li>Alomatga ko'ra almashinuvchi burchaklar teng bo'lishi kifoya: $3x - 20 = x + 40$.</li><li>$3x - x = 40 + 20$, $2x = 60$, $x = 30$.</li><li>Burchaklar: $3 \cdot 30 - 20 = 70^\circ$ va $30 + 40 = 70^\circ$.</li></ol>`,
      a: String.raw`$x = 30$; har bir burchak $70^\circ$`
    },
    {
      q: String.raw`Bir tomonli burchaklar $2 : 7$ nisbatda. Ular necha gradus bo'lsa, to'g'ri chiziqlar parallel bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Parallellik uchun yig'indi $180^\circ$ bo'lishi kifoya (2-natija).</li><li>Jami ulushlar: $2 + 7 = 9$; bir ulush $180^\circ : 9 = 20^\circ$.</li><li>Burchaklar: $2 \cdot 20^\circ = 40^\circ$ va $7 \cdot 20^\circ = 140^\circ$.</li></ol>`,
      a: String.raw`$40^\circ$ va $140^\circ$`
    },
    {
      q: String.raw`$l$ kesuvchi $a$ va $b$ ni kesganda almashinuvchi burchaklar $64^\circ$ va $64^\circ$ bo'ldi. $k$ kesuvchi $b$ va $d$ ni kesganda bir tomonli burchaklar $112^\circ$ va $68^\circ$ bo'ldi. $a$ va $d$ haqida nima deyish mumkin?`,
      steps: String.raw`<ol class="steps"><li>$a$ va $b$: almashinuvchi burchaklar teng — $a \parallel b$.</li><li>$b$ va $d$: $112^\circ + 68^\circ = 180^\circ$ — $b \parallel d$.</li><li>$a$ va $d$ uchinchi to'g'ri chiziq $b$ ga parallel, demak $a \parallel d$.</li></ol>`,
      a: String.raw`$a \parallel d$`
    },
    {
      q: String.raw`$a$ to'g'ri chiziq va unda yotmagan $K$ nuqta berilgan. $K$ orqali to'rtta turli to'g'ri chiziq o'tkazildi. Ulardan eng kamida nechtasi $a$ bilan kesishadi?`,
      steps: String.raw`<ol class="steps"><li>Parallellik aksiomasiga ko'ra $K$ orqali $a$ ga faqat bitta parallel o'tadi.</li><li>Demak to'rtta to'g'ri chiziqdan ko'pi bilan bittasi $a$ ga parallel, qolganlari $a$ ni kesadi.</li><li>$4 - 1 = 3$.</li></ol>`,
      a: String.raw`kamida 3 tasi`
    },
    {
      q: String.raw`Prospekt ikkita to'g'ri ko'chani kesib o'tadi. Prospektning bir tomonida, ko'chalar orasida hosil bo'lgan ikki burchak $117^\circ$ va $63^\circ$. Ko'chalar parallelmi?`,
      steps: String.raw`<ol class="steps"><li>Prospekt — kesuvchi, ko'chalar — ikki to'g'ri chiziq.</li><li>Kesuvchining bir tomonida, to'g'ri chiziqlar orasidagi burchaklar — ichki bir tomonli burchaklar.</li><li>$117^\circ + 63^\circ = 180^\circ$, 2-natijaga ko'ra ko'chalar parallel.</li></ol>`,
      a: String.raw`ha, parallel`
    },
    {
      q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 1 + \angle 7 = 180^\circ$ ekani ma'lum. Bundan $a \parallel b$ ekani albatta kelib chiqadimi?`,
      steps: String.raw`<ol class="steps"><li>$\angle 7$ va $\angle 5$ vertikal, shuning uchun $\angle 5 = \angle 7$; $\angle 1$ va $\angle 3$ ham vertikal: $\angle 3 = \angle 1$.</li><li>Demak shart $\angle 3 + \angle 5 = 180^\circ$ degani. Lekin $\angle 3$ va $\angle 5$ — almashinuvchi burchaklar, ular uchun shart yig'indi emas, <b>tenglik</b>.</li><li>Masalan, $\angle 1 = 100^\circ$, $\angle 7 = 80^\circ$ bo'lsin: $\angle 3 = 100^\circ \neq 80^\circ = \angle 5$ — alomat bajarilmaydi, to'g'ri chiziqlar kesishadi.</li><li>Faqat $\angle 1 = \angle 7 = 90^\circ$ bo'lsa parallellik kafolatlanadi.</li></ol>`,
      a: String.raw`yo'q, albatta kelib chiqmaydi (faqat $\angle 1 = \angle 7 = 90^\circ$ bo'lsa)`
    }
  ],
  homework: [
    { q: String.raw`Bir tekislikda yotgan va o'zaro kesishmaydigan ikki to'g'ri chiziq qanday ataladi? (bitta so'z bilan yozing)`, a: ["parallel", "parallel to'g'ri chiziqlar", "parallellar"], hint: String.raw`Ta'rifni eslang: belgisi $\parallel$.` },
    { q: String.raw`To'g'ri chiziqda yotmagan nuqta orqali shu to'g'ri chiziqqa nechta parallel to'g'ri chiziq o'tkazish mumkin? (son bilan yozing)`, a: ["1", "bitta"], hint: String.raw`Parallellik aksiomasini eslang.` },
    { q: String.raw`Ikki to'g'ri chiziqni kesuvchi kesib o'tganda jami nechta burchak hosil bo'ladi?`, a: ["8"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan burchaklar orasida necha juft (ichki) almashinuvchi burchak bor?`, a: ["2"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan burchaklar orasida necha juft mos burchak bor?`, a: ["4"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 4$ bilan almashinuvchi bo'lgan burchakning raqamini yozing (faqat raqam).`, a: ["6"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 2$ ga mos bo'lgan burchakning raqamini yozing (faqat raqam).`, a: ["6"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 3$ bilan ichki bir tomonli bo'lgan burchakning raqamini yozing (faqat raqam).`, a: ["6"] },
    { q: String.raw`$a \perp c$ va $b \perp c$. $a$ va $b$ parallelmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`$a \parallel c$ va $b \parallel c$ ($a$ va $b$ turli to'g'ri chiziqlar). $a$ va $b$ kesishadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan almashinuvchi burchaklar $47^\circ$ va $47^\circ$. To'g'ri chiziqlar parallelmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan mos burchaklar $32^\circ$ va $33^\circ$. Alomatga ko'ra to'g'ri chiziqlarning parallelligi kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan bir tomonli burchaklar $47^\circ$ va $133^\circ$. To'g'ri chiziqlar parallelmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan bir tomonli burchaklar $75^\circ$ va $115^\circ$. Alomatga ko'ra parallellik kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`Yig'indini hisoblang.` },
    { q: String.raw`Bir tomonli burchaklar o'zaro teng. Ularning har biri necha gradus bo'lsa, to'g'ri chiziqlar parallel bo'ladi? (javobni gradusda, faqat son)`, a: ["90"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 3 = 113^\circ$, $\angle 6 = 77^\circ$. Alomatga ko'ra $a \parallel b$ kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 2 = 36^\circ$, $\angle 5 = 144^\circ$. $a \parallel b$ bo'ladimi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`$\angle 2$ ga vertikal burchakni toping.` },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 1 = 132^\circ$, $\angle 8 = 48^\circ$. $a \parallel b$ bo'ladimi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 2 = 58^\circ$, $\angle 5 = 58^\circ$. Alomatga ko'ra $a \parallel b$ kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`$\angle 4$ va $\angle 6$ ni topib taqqoslang.` },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 4 = 70^\circ$. $\angle 6$ necha gradus bo'lsa, almashinuvchi burchaklar alomatiga ko'ra $a \parallel b$ bo'ladi? (javobni gradusda, faqat son)`, a: ["70"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 3 = 64^\circ$. $\angle 6$ necha gradus bo'lsa, $a \parallel b$ bo'ladi? (javobni gradusda, faqat son)`, a: ["116"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 4 = \angle 8 = 63^\circ$. $\angle 1$ ni toping. (javobni gradusda, faqat son)`, a: ["117"] },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 1 = \angle 7 = 115^\circ$. $a \parallel b$ bo'ladimi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`$\angle 3$ va $\angle 5$ ni vertikal burchaklar orqali toping.` },
    { q: String.raw`($a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, $a$ — yuqorida; $a$ dagi burchaklar yuqori-o'ngdan boshlab soat miliga teskari yo'nalishda $\angle 1, \angle 2, \angle 3, \angle 4$, $b$ dagi burchaklar xuddi shu tartibda $\angle 5, \angle 6, \angle 7, \angle 8$.) $\angle 1 = 100^\circ$, $\angle 7 = 80^\circ$. Alomatga ko'ra $a \parallel b$ kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Bir tomonli burchaklardan biri ikkinchisidan 5 marta katta. Kichik burchak necha gradus bo'lsa, to'g'ri chiziqlar parallel bo'ladi? (javobni gradusda, faqat son)`, a: ["30"] },
    { q: String.raw`Almashinuvchi burchaklar $2x + 10^\circ$ va $3x - 20^\circ$ ga teng. $x$ qanday bo'lsa, to'g'ri chiziqlar parallel bo'ladi? (faqat son)`, a: ["30"] },
    { q: String.raw`Bir tomonli burchaklar $4 : 5$ nisbatda. Ular parallellik shartini qanoatlantirsa, kattasi necha gradus? (javobni gradusda, faqat son)`, a: ["100"] },
    { q: String.raw`$a$ to'g'ri chiziq va unda yotmagan $K$ nuqta berilgan. $K$ orqali to'rtta turli to'g'ri chiziq o'tkazildi. Ulardan eng kamida nechtasi $a$ bilan kesishadi?`, a: ["3"] },
    { q: String.raw`Qog'oz varag'iga ikkita parallel to'g'ri chiziq chizildi va varaq shu chiziqlar bo'ylab qirqildi. Nechta bo'lak hosil bo'ldi?`, a: ["3"] },
    { q: String.raw`Tekislikda 5 ta o'zaro parallel to'g'ri chiziq chizildi. Ular tekislikni nechta bo'lakka ajratadi?`, a: ["6"] },
    { q: String.raw`Narvonning 9 ta pog'onasi bor, har bir pog'ona yon ustunga $90^\circ$ ostida mahkamlangan, ya'ni pog'onalar o'zaro parallel. Nechta juft parallel pog'ona bor?`, a: ["36"], hint: String.raw`Har bir pog'onani qolgan 8 tasi bilan juftlang, keyin takrorlanishni hisobga oling.` },
    { q: String.raw`Deraza panjarasida 6 ta vertikal va 4 ta gorizontal temir bor. Vertikal temirlar gorizontal temirlarga perpendikulyar. Jami nechta juft parallel temir bor?`, a: ["21"], hint: String.raw`Vertikallar o'zaro, gorizontallar o'zaro parallel.` },
    { q: String.raw`Kubning bitta qirrasiga kubning nechta boshqa qirrasi parallel?`, a: ["3"] },
    { q: String.raw`Prospekt ikkita to'g'ri ko'chani kesib o'tadi. Birinchi ko'cha prospekt bilan $68^\circ$ li burchak hosil qiladi. Ikkinchi ko'cha prospekt bilan shu burchakka mos burchak necha gradus hosil qilsa, ko'chalar parallel bo'ladi? (javobni gradusda, faqat son)`, a: ["68"] },
    { q: String.raw`To'g'ri yo'l ikkita tramvay izini kesib o'tadi. Hosil bo'lgan almashinuvchi burchaklar $3x$ va $x + 50^\circ$. Izlar parallel bo'lishi uchun bu burchaklar necha gradus bo'lishi kerak? (javobni gradusda, faqat son)`, a: ["75"] },
    { q: String.raw`Bog'dagi to'g'ri ariq ikki qator daraxtni kesib o'tadi. Ariqning bir tomonida, qatorlar orasida hosil bo'lgan burchaklar $54^\circ$ va $126^\circ$. Qatorlar parallelmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Ko'cha ikki velosiped yo'lagini kesib o'tadi. Hosil bo'lgan almashinuvchi burchaklar $38^\circ$ va $42^\circ$. Alomatga ko'ra yo'laklar parallelligi kelib chiqadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`* $a$ va $b$ ni $c$ kesuvchi kesganda almashinuvchi burchaklar teng bo'ldi. Shu almashinuvchi burchaklarning bissektrisalari parallelmi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`Bissektrisalar $c$ bilan qanday burchak hosil qiladi? Ular almashinuvchi burchaklarmi?` },
    { q: String.raw`* Tekislikda 3 ta o'zaro parallel to'g'ri chiziq va ularni kesib o'tuvchi bitta to'g'ri chiziq chizildi. Ular tekislikni nechta bo'lakka ajratadi?`, a: ["8"], hint: String.raw`Parallellar tekislikni nechta polosaga ajratadi? Kesuvchi har birini nechtaga bo'ladi?` },
    { q: String.raw`* $l$ kesuvchi $a$ va $b$ ni kesganda bir tomonli burchaklar $105^\circ$ va $75^\circ$ bo'ldi. $k$ kesuvchi $b$ va $d$ ni kesganda mos burchaklar $64^\circ$ va $64^\circ$ bo'ldi. $a$ va $d$ ($a \neq d$) kesishadimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] }
  ],
  test: [
    {
      q: String.raw`Qanday ikki to'g'ri chiziq parallel deyiladi?`,
      o: [String.raw`kesishmaydigan istalgan ikki to'g'ri chiziq`, String.raw`to'g'ri burchak ostida kesishadigan ikki to'g'ri chiziq`, String.raw`bir tekislikda yotgan va kesishmaydigan ikki to'g'ri chiziq`, String.raw`bir nuqtada kesishadigan ikki to'g'ri chiziq`],
      c: 2,
      e: String.raw`Ta'rifda ikkala shart bor: bir tekislikda yotish va kesishmaslik. Fazoda kesishmaydigan, lekin parallel bo'lmagan (ayqash) to'g'ri chiziqlar ham bor.`
    },
    {
      q: String.raw`$a$ va $b$ ni $c$ kesuvchi kesadi ($a$ dagi burchaklar yuqori-o'ngdan soat miliga teskari $\angle 1$–$\angle 4$, $b$ dagi $\angle 5$–$\angle 8$). $\angle 4$ va $\angle 5$ qanday burchaklar?`,
      o: [String.raw`ichki bir tomonli`, String.raw`ichki almashinuvchi`, String.raw`mos`, String.raw`vertikal`],
      c: 0,
      e: String.raw`$\angle 4$ ($a$ da pastki-o'ng) va $\angle 5$ ($b$ da yuqori-o'ng) — ikkalasi $a$ va $b$ orasida, kesuvchining bir (o'ng) tomonida.`
    },
    {
      q: String.raw`To'g'ri chiziqda yotmagan nuqta orqali shu to'g'ri chiziqqa nechta parallel to'g'ri chiziq o'tkazish mumkin?`,
      o: [String.raw`ikkita`, String.raw`cheksiz ko'p`, String.raw`birorta ham`, String.raw`faqat bitta`],
      c: 3,
      e: String.raw`Bu — parallellik aksiomasi: parallel to'g'ri chiziq mavjud va yagona.`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq va kesuvchi hosil qilgan mos burchaklar $54^\circ$ va $54^\circ$. Bu to'g'ri chiziqlar haqida nima deyish mumkin?`,
      o: [String.raw`ular perpendikulyar`, String.raw`ular parallel`, String.raw`ular kesishadi`, String.raw`hech narsa deyib bo'lmaydi`],
      c: 1,
      e: String.raw`1-natija: mos burchaklar teng bo'lsa, to'g'ri chiziqlar parallel.`
    },
    {
      q: String.raw`Bir tomonli burchaklar $78^\circ$ va $112^\circ$. Alomat bajariladimi?`,
      o: [String.raw`ha, chunki ikkala burchak ham $90^\circ$ ga yaqin`, String.raw`ha, chunki yig'indi $180^\circ$`, String.raw`yo'q, chunki yig'indi $190^\circ \neq 180^\circ$`, String.raw`yo'q, chunki burchaklar teng emas`],
      c: 2,
      e: String.raw`$78^\circ + 112^\circ = 190^\circ$. Bir tomonli burchaklar uchun shart — yig'indi $180^\circ$, u bajarilmadi. Bir tomonli burchaklar teng bo'lishi shart emas.`
    },
    {
      q: String.raw`$a$ va $b$ ni $c$ kesuvchi kesadi, $\angle 4$ va $\angle 5$ — ichki bir tomonli burchaklar, $\angle 4 = 65^\circ$. $\angle 5$ necha gradus bo'lsa, $a \parallel b$ bo'ladi?`,
      o: [String.raw`$65^\circ$`, String.raw`$25^\circ$`, String.raw`$135^\circ$`, String.raw`$115^\circ$`],
      c: 3,
      e: String.raw`2-natija: $\angle 4 + \angle 5 = 180^\circ$, $\angle 5 = 180^\circ - 65^\circ = 115^\circ$.`
    },
    {
      q: String.raw`$a \perp c$, $b \perp c$ va $d \parallel a$. Qaysi tasdiq to'g'ri?`,
      o: [String.raw`$d \perp b$`, String.raw`$d \parallel b$`, String.raw`$d$ va $b$ kesishadi, lekin perpendikulyar emas`, String.raw`$d \parallel c$`],
      c: 1,
      e: String.raw`$a \parallel b$ (bitta $c$ ga perpendikulyar). $d \parallel a$ va $b \parallel a$, demak $d \parallel b$.`
    },
    {
      q: String.raw`Almashinuvchi burchaklar $3x - 12^\circ$ va $x + 40^\circ$. To'g'ri chiziqlar parallel bo'lishi uchun bu burchaklarning har biri necha gradus bo'lishi kerak?`,
      o: [String.raw`$26^\circ$`, String.raw`$66^\circ$`, String.raw`$52^\circ$`, String.raw`$114^\circ$`],
      c: 1,
      e: String.raw`$3x - 12 = x + 40$, $2x = 52$, $x = 26$. Burchak: $26 + 40 = 66^\circ$ ($3 \cdot 26 - 12 = 66^\circ$).`
    },
    {
      q: String.raw`Duradgor taxta qirrasiga ikkita reyka mixlamoqchi. Reykalar qirra bilan, qirraning bir tomonida, reykalar orasida $7 : 2$ nisbatdagi burchaklar hosil qiladi. Reykalar parallel bo'lishi uchun katta burchak necha gradus bo'lishi kerak?`,
      o: [String.raw`$40^\circ$`, String.raw`$126^\circ$`, String.raw`$140^\circ$`, String.raw`$160^\circ$`],
      c: 2,
      e: String.raw`Bu burchaklar — bir tomonli: yig'indi $180^\circ$. $180^\circ : 9 = 20^\circ$, katta burchak $7 \cdot 20^\circ = 140^\circ$.`
    },
    {
      q: String.raw`Shahar xaritasida $l$ ko'cha $a$ va $b$ ko'chalarni kesib o'tadi va bir tomonli burchaklar $105^\circ$ va $75^\circ$ hosil qiladi. $k$ ko'cha $b$ va $d$ ko'chalarni kesib o'tadi va mos burchaklar $64^\circ$ va $64^\circ$ hosil qiladi. $a$ va $d$ ko'chalar haqida nima deyish mumkin?`,
      o: [String.raw`$a \perp d$`, String.raw`ular albatta kesishadi`, String.raw`hech narsa deyib bo'lmaydi`, String.raw`$a \parallel d$`],
      c: 3,
      e: String.raw`$105^\circ + 75^\circ = 180^\circ$ — $a \parallel b$; mos burchaklar teng — $b \parallel d$. Uchinchi to'g'ri chiziqqa parallel: $a \parallel d$.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Parallel to'g'ri chiziqlar\" (14-mavzu) va \"Ikki to'g'ri chiziqning parallellik alomatlari\" (15-mavzu), 100–108-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — beshinchi postulat va parallel to'g'ri chiziqlar haqidagi takliflar.",
    "A. V. Pogorelov. \"Geometriya. 7–9\". Moskva: Prosveshchenie.",
    "L. S. Atanasyan va boshq. \"Geometriya. 7–9\". Moskva: Prosveshchenie — \"Parallel to'g'ri chiziqlar\" bobi.",
    "Encyclopaedia Britannica: \"Parallel postulate\", \"Non-Euclidean geometry\" va \"Zöllner illusion\" maqolalari."
  ]
};
