// 63-dars: Parallel chiziqlar va kesuvchi hosil qilgan burchaklar
export default {
  n: 63,
  title: "Parallel chiziqlar va kesuvchi hosil qilgan burchaklar",
  book: "G7, 109–113",
  goals: [
    "Bu darsdan keyin siz to'g'ri teorema va teskari teorema nima ekanini, teskari tasdiq har doim ham to'g'ri bo'lavermasligini tushuntira olasiz.",
    "Bu darsdan keyin siz ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan almashinuvchi, mos va bir tomonli burchaklarning xossalarini aytib, ularni isbotlay olasiz.",
    "Bu darsdan keyin siz bitta burchak berilganda kesuvchi hosil qilgan barcha 8 ta burchakni topa olasiz.",
    "Bu darsdan keyin siz nisbat, ayirma, yig'indi va tenglama orqali berilgan burchaklarga doir masalalarni yecha olasiz.",
    "Bu darsdan keyin siz yordamchi parallel to'g'ri chiziq o'tkazib, «singan chiziq» burchagini topa olasiz."
  ],
  theory: String.raw`
<h3>Eslab olamiz: kesuvchi va u hosil qilgan 8 ta burchak</h3>
<p>Oldingi darsda biz ikki to'g'ri chiziqni uchinchi to'g'ri chiziq kesib o'tganini ko'rdik. Ikki to'g'ri chiziqni kesib o'tuvchi to'g'ri chiziq <b>kesuvchi</b> deyiladi. Kesuvchi har bir to'g'ri chiziq bilan 4 tadan burchak hosil qiladi, jami <b>8 ta burchak</b>. Bu burchaklarga juft-juft qilib nom berilgan va ana shu nomlar bugungi darsning «alifbosi» bo'ladi.</p>
<p>Butun dars davomida biz quyidagi rasmdagi raqamlashdan foydalanamiz: $a$ va $b$ — ikki to'g'ri chiziq, $c$ — kesuvchi, $A$ va $B$ — kesishish nuqtalari. Har bir nuqtada burchaklar <b>yuqori-chapdan boshlab soat strelkasi yo'nalishida</b> raqamlangan: $A$ nuqtada $\angle 1$ (yuqori-chap), $\angle 2$ (yuqori-o'ng), $\angle 3$ (pastki-o'ng), $\angle 4$ (pastki-chap); $B$ nuqtada xuddi shunday $\angle 5$, $\angle 6$, $\angle 7$, $\angle 8$.</p>
<figure class="fig"><svg viewBox="0 0 480 260" role="img" aria-label="a va b parallel to'g'ri chiziqlar, c kesuvchi va hosil bo'lgan 8 ta burchak"><rect x="30" y="70" width="420" height="120" fill="var(--soft)"/><line x1="30" y1="70" x2="450" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="190" x2="450" y2="190" stroke="currentColor" stroke-width="2.5"/><line x1="277.71" y1="22" x2="153.01" y2="238" stroke="var(--blue2)" stroke-width="2.5"/><text x="239" y="55.95" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">1</text><text x="275.98" y="60" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">2</text><text x="261" y="94.05" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">3</text><text x="224.02" y="90" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">4</text><text x="169.72" y="175.95" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">5</text><text x="206.7" y="180" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">6</text><text x="191.72" y="214.05" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">7</text><text x="154.74" y="210" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle">8</text><circle cx="250" cy="70" r="3.5" fill="currentColor"/><circle cx="180.72" cy="190" r="3.5" fill="currentColor"/><text x="460" y="75" fill="currentColor" font-size="18" font-style="italic">a</text><text x="460" y="195" fill="currentColor" font-size="18" font-style="italic">b</text><text x="287.71" y="28" fill="var(--blue2)" font-size="18" font-style="italic">c</text><text x="283" y="92" fill="currentColor" font-size="16">A</text><text x="128" y="184" fill="currentColor" font-size="16">B</text><text x="60" y="135" fill="currentColor" font-size="14" opacity="0.75">ichki soha</text><text x="60" y="56" fill="currentColor" font-size="14" opacity="0.75">tashqi soha</text><text x="60" y="220" fill="currentColor" font-size="14" opacity="0.75">tashqi soha</text></svg><figcaption>1-rasm. $a \parallel b$, $c$ — kesuvchi. Bo'yalgan yo'lak — $a$ va $b$ orasidagi ichki soha. Burchaklar har bir nuqtada yuqori-chapdan soat strelkasi bo'yicha raqamlangan.</figcaption></figure>
<p>$a$ va $b$ <b>orasida</b> yotgan burchaklar — <b>ichki</b> burchaklar ($\angle 3$, $\angle 4$, $\angle 5$, $\angle 6$), tashqarida yotganlari — <b>tashqi</b> burchaklar ($\angle 1$, $\angle 2$, $\angle 7$, $\angle 8$). Kesuvchining bir tomonida yotsa — <b>bir tomonli</b>, turli tomonida yotsa — <b>almashinuvchi</b> deyiladi.</p>
<table class="tbl">
<tr><th>Juftlik nomi</th><th>Qanday joylashgan</th><th>1-rasmdagi juftliklar</th></tr>
<tr><td>Ichki almashinuvchi</td><td>ikkalasi ham ichkarida, kesuvchining turli tomonida</td><td>$\angle 3$ va $\angle 5$; $\angle 4$ va $\angle 6$</td></tr>
<tr><td>Tashqi almashinuvchi</td><td>ikkalasi ham tashqarida, kesuvchining turli tomonida</td><td>$\angle 1$ va $\angle 7$; $\angle 2$ va $\angle 8$</td></tr>
<tr><td>Mos burchaklar</td><td>ikki nuqtada «bir xil o'rinda» turadi</td><td>$\angle 1$ va $\angle 5$; $\angle 2$ va $\angle 6$; $\angle 3$ va $\angle 7$; $\angle 4$ va $\angle 8$</td></tr>
<tr><td>Ichki bir tomonli</td><td>ikkalasi ham ichkarida, kesuvchining bir tomonida</td><td>$\angle 3$ va $\angle 6$; $\angle 4$ va $\angle 5$</td></tr>
<tr><td>Tashqi bir tomonli</td><td>ikkalasi ham tashqarida, kesuvchining bir tomonida</td><td>$\angle 1$ va $\angle 8$; $\angle 2$ va $\angle 7$</td></tr>
</table>
<p>Bundan tashqari, har bir nuqtadagi 4 ta burchak orasida bizga tanish munosabatlar bor: <b>qo'shni burchaklar</b> yig'indisi $180^\circ$ ($\angle 1 + \angle 2 = 180^\circ$), <b>vertikal burchaklar</b> teng ($\angle 1 = \angle 3$, $\angle 2 = \angle 4$). Bu ikki fakt bugun ham tez-tez kerak bo'ladi.</p>
<div class="box tip"><b>Eslab qoling.</b> Harflar yordamida eslab qolish oson: mos burchaklar «F» harfini, ichki almashinuvchi burchaklar «Z» harfini, ichki bir tomonli burchaklar «C» (yoki «U») harfini hosil qiladi. Rasmda shu harfni topsangiz, juftlik nomini ham topgan bo'lasiz.</div>

<h3>To'g'ri va teskari teorema: shart bilan xulosaning o'rni almashadi</h3>
<p>Har bir teorema ikki qismdan iborat: <b>shart</b> («agar ... bo'lsa») va <b>xulosa</b> («u holda ... bo'ladi»). Qisqacha uni $A \Rightarrow B$ deb yozamiz: «$A$ dan $B$ kelib chiqadi».</p>
<div class="box def"><b>Ta'rif.</b> Teoremaning sharti va xulosasi o'rnini almashtirsak, yangi tasdiq hosil bo'ladi: $B \Rightarrow A$. Agar bu yangi tasdiq ham to'g'ri bo'lsa (ya'ni uni isbotlab bo'lsa), u berilgan teoremaga <b>teskari teorema</b> deyiladi. Berilgan teoremaning o'zi esa <b>to'g'ri teorema</b> deb ataladi.</div>
<div class="box ex"><b>1-misol.</b> To'g'ri teorema: «Agar uchburchak teng yonli bo'lsa, uning asosidagi burchaklari teng». Unga teskari tasdiqni tuzing.
<ol class="steps"><li>Shart: «uchburchak teng yonli». Xulosa: «asosidagi ikki burchak teng».</li><li>O'rnini almashtiramiz: «Agar uchburchakning ikki burchagi teng bo'lsa, u teng yonli bo'ladi».</li><li>Bu tasdiq ham to'g'ri — u uchburchakning teng yonli bo'lish <b>alomati</b> deb ataladi.</li></ol>
<p><b>Javob:</b> teskari tasdiq to'g'ri, demak u teskari teorema.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> «To'g'ri teorema isbotlangan bo'lsa, teskarisi ham avtomatik to'g'ri» deb o'ylash. Bu noto'g'ri! Masalan: «Agar burchaklar vertikal bo'lsa, ular teng» — to'g'ri teorema. Teskarisi: «Agar burchaklar teng bo'lsa, ular vertikal» — <b>noto'g'ri</b>: bir xonadagi stolning ikkita burchagi ham $90^\circ$, lekin ular vertikal emas. Teskari tasdiqni har safar alohida isbotlash yoki rad etish kerak.</div>
<div class="box ex"><b>2-misol.</b> «Agar son 9 ga bo'linsa, u 3 ga ham bo'linadi» tasdig'iga teskari tasdiqni tuzing va tekshiring.
<ol class="steps"><li>Teskarisi: «Agar son 3 ga bo'linsa, u 9 ga ham bo'linadi».</li><li>Tekshiramiz: $6$ soni 3 ga bo'linadi, lekin 9 ga bo'linmaydi.</li><li>Bitta qarshi misol yetarli — teskari tasdiq noto'g'ri.</li></ol>
<p><b>Javob:</b> teskari tasdiq noto'g'ri (qarshi misol: 6).</p></div>
<p>Agar to'g'ri teorema ham, teskari teorema ham to'g'ri bo'lsa, ikkala tasdiq <b>teng kuchli</b> deyiladi va $A \Leftrightarrow B$ deb yoziladi («$A$ bo'ladi faqat va faqat $B$ bo'lganda»). Bugungi dars aynan shunday holga bag'ishlangan.</p>

<h3>Alomatlar va xossalar: bir tanganing ikki tomoni</h3>
<p>Oldingi darsda biz <b>parallellik alomatlari</b>ni o'rgandik. Ular «qachon to'g'ri chiziqlar parallel bo'ladi?» degan savolga javob beradi: shart — burchaklar haqida, xulosa — parallellik haqida.</p>
<p>Bugun esa teskari savolni beramiz: «to'g'ri chiziqlar parallel ekani <b>ma'lum</b> bo'lsa, burchaklar haqida nima deyish mumkin?» Bunga <b>parallel to'g'ri chiziqlarning xossalari</b> javob beradi. Ular alomatlarga teskari teoremalardir.</p>
<table class="tbl">
<tr><th>Alomat (oldingi dars)</th><th>Xossa (bugungi dars)</th></tr>
<tr><td>Ichki almashinuvchi burchaklar teng $\Rightarrow$ $a \parallel b$</td><td>$a \parallel b$ $\Rightarrow$ ichki almashinuvchi burchaklar teng</td></tr>
<tr><td>Mos burchaklar teng $\Rightarrow$ $a \parallel b$</td><td>$a \parallel b$ $\Rightarrow$ mos burchaklar teng</td></tr>
<tr><td>Ichki bir tomonli burchaklar yig'indisi $180^\circ$ $\Rightarrow$ $a \parallel b$</td><td>$a \parallel b$ $\Rightarrow$ ichki bir tomonli burchaklar yig'indisi $180^\circ$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Qanday farqlash mumkin? Masalada <b>parallellikni isbotlash</b> so'ralsa — alomatdan foydalanamiz. Parallellik <b>berilgan</b> bo'lib, burchakni <b>topish</b> so'ralsa — xossadan foydalanamiz.</div>

<h3>1-teorema: parallel to'g'ri chiziqlarda ichki almashinuvchi burchaklar teng</h3>
<div class="box rule"><b>1-teorema.</b> Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan ichki almashinuvchi burchaklar o'zaro teng bo'ladi. 1-rasmda: $\angle 3 = \angle 5$ va $\angle 4 = \angle 6$.</div>
<p>Bu teoremani <b>teskarisidan faraz qilish</b> usuli bilan isbotlaymiz. Usulning g'oyasi: «teorema noto'g'ri» deb faraz qilamiz va bu farazdan aniq bema'nilik (biror aksiomaga zidlik) kelib chiqishini ko'rsatamiz. Demak, faraz noto'g'ri, teorema esa to'g'ri.</p>
<figure class="fig"><svg viewBox="0 0 480 260" role="img" aria-label="Isbot: A nuqtadan b ga parallel ikkinchi to'g'ri chiziq CA o'tkazilsa, parallellik aksiomasi buziladi"><line x1="30" y1="70" x2="450" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="200" x2="450" y2="200" stroke="currentColor" stroke-width="2.5"/><line x1="261.51" y1="25" x2="110.96" y2="240" stroke="var(--blue2)" stroke-width="2.5"/><line x1="34.37" y1="111.58" x2="425.63" y2="28.42" stroke="var(--red)" stroke-width="2" stroke-dasharray="7 5"/><path d="M204,70 A26,26 0 0 0 215.09,91.3" fill="none" stroke="currentColor" stroke-width="2"/><text x="194.52" y="93.47" fill="currentColor" font-size="15" text-anchor="middle">1</text><path d="M164.97,200 A26,26 0 0 0 153.88,178.7" fill="none" stroke="currentColor" stroke-width="2"/><text x="174.45" y="186.53" fill="currentColor" font-size="15" text-anchor="middle">2</text><circle cx="230" cy="70" r="3.5" fill="currentColor"/><circle cx="138.97" cy="200" r="3.5" fill="currentColor"/><text x="238" y="58" fill="currentColor" font-size="16">A</text><text x="114.97" y="222" fill="currentColor" font-size="16">B</text><text x="30.37" y="133.58" fill="var(--red)" font-size="16">C</text><text x="460" y="75" fill="currentColor" font-size="18" font-style="italic">a</text><text x="460" y="205" fill="currentColor" font-size="18" font-style="italic">b</text></svg><figcaption>2-rasm. $a \parallel b$, $AB$ — kesuvchi. Agar $\angle 1 \neq \angle 2$ bo'lsa edi, $A$ nuqtadan $b$ ga parallel ikkinchi to'g'ri chiziq $CA$ (qizil punktir) hosil bo'lar edi.</figcaption></figure>
<div class="box ex"><b>Isbot.</b> $a \parallel b$, $AB$ — kesuvchi, $\angle 1$ va $\angle 2$ — ichki almashinuvchi burchaklar (2-rasm).
<ol class="steps"><li>Faraz qilaylik, $\angle 1 \neq \angle 2$ bo'lsin.</li><li>$AB$ nurdan boshlab $\angle 2$ ga teng $\angle CAB$ burchakni qo'yamiz (2-rasmdagi qizil punktir $CA$ to'g'ri chiziq).</li><li>Endi $CA$ va $b$ to'g'ri chiziqlarni $AB$ kesuvchi bilan kessak, ichki almashinuvchi burchaklar $\angle CAB$ va $\angle 2$ teng bo'ladi. Parallellik alomatiga ko'ra $CA \parallel b$.</li><li>Natijada $A$ nuqta orqali $b$ ga parallel <b>ikkita</b> to'g'ri chiziq o'tdi: $a$ va $CA$. Bu esa parallellik aksiomasiga zid: to'g'ri chiziqda yotmagan nuqtadan unga faqat <b>bitta</b> parallel to'g'ri chiziq o'tkazish mumkin.</li><li>Demak, farazimiz noto'g'ri va $\angle 1 = \angle 2$.</li></ol>
<p><b>Teorema isbotlandi.</b></p></div>
<div class="box rule"><b>Natija.</b> Agar to'g'ri chiziq ikki parallel to'g'ri chiziqdan biriga perpendikulyar bo'lsa, u ikkinchisiga ham perpendikulyar bo'ladi.</div>
<p>Haqiqatan, $c \perp a$ bo'lsa, $c$ va $a$ hosil qilgan ichki almashinuvchi burchak $90^\circ$. 1-teoremaga ko'ra $c$ va $b$ hosil qilgan ichki almashinuvchi burchak ham $90^\circ$, ya'ni $c \perp b$. Masalan, daftaringizdagi chiziqlar parallel; agar chizg'ichni bitta chiziqqa tik qo'ysangiz, u boshqa barcha chiziqlarga ham tik bo'ladi.</p>

<h3>2- va 3-teorema: mos burchaklar teng, bir tomonli burchaklar yig'indisi 180°</h3>
<div class="box rule"><b>2-teorema.</b> Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan mos burchaklar o'zaro teng bo'ladi: $\angle 1 = \angle 5$, $\angle 2 = \angle 6$, $\angle 3 = \angle 7$, $\angle 4 = \angle 8$.</div>
<div class="box ex"><b>Isbot</b> ($\angle 2 = \angle 6$ uchun; qolganlari xuddi shunday).
<ol class="steps"><li>$\angle 2 = \angle 4$, chunki ular vertikal burchaklar.</li><li>$\angle 4 = \angle 6$, chunki ular ichki almashinuvchi burchaklar (1-teorema).</li><li>Demak, $\angle 2 = \angle 4 = \angle 6$.</li></ol>
<p><b>Isbotlandi.</b></p></div>
<div class="box rule"><b>3-teorema.</b> Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan ichki bir tomonli burchaklar yig'indisi $180^\circ$ ga teng: $\angle 3 + \angle 6 = 180^\circ$, $\angle 4 + \angle 5 = 180^\circ$.</div>
<div class="box ex"><b>Isbot</b> ($\angle 3 + \angle 6$ uchun).
<ol class="steps"><li>$\angle 3$ va $\angle 4$ — qo'shni burchaklar: $\angle 3 + \angle 4 = 180^\circ$.</li><li>1-teoremaga ko'ra $\angle 4 = \angle 6$.</li><li>Almashtiramiz: $\angle 3 + \angle 6 = 180^\circ$.</li></ol>
<p><b>Isbotlandi.</b></p></div>
<p>Xuddi shu yo'l bilan tashqi burchaklar uchun ham isbotlash mumkin: <b>tashqi almashinuvchi burchaklar teng</b> ($\angle 1 = \angle 7$, $\angle 2 = \angle 8$), <b>tashqi bir tomonli burchaklar yig'indisi $180^\circ$</b> ($\angle 1 + \angle 8 = 180^\circ$, $\angle 2 + \angle 7 = 180^\circ$).</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bu xossalarni parallel <b>bo'lmagan</b> to'g'ri chiziqlarga qo'llash. Agar $a$ va $b$ parallel ekani berilmagan (yoki isbotlanmagan) bo'lsa, mos burchaklar teng, bir tomonli burchaklar yig'indisi $180^\circ$ deb aytish mumkin emas! Avval parallellikka ishonch hosil qiling.</div>

<h3>Faqat ikki xil qiymat: bitta burchak hammasini aniqlaydi</h3>
<p>Teoremalardan juda qulay xulosa chiqadi. Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan 8 ta burchak orasida <b>ko'pi bilan ikki xil qiymat</b> bor: to'rttasi $\alpha$ ga, to'rttasi $180^\circ - \alpha$ ga teng. 1-rasmda:</p>
<p>$$\angle 2 = \angle 4 = \angle 6 = \angle 8 = \alpha, \qquad \angle 1 = \angle 3 = \angle 5 = \angle 7 = 180^\circ - \alpha.$$</p>
<p>Agar $\alpha = 90^\circ$ bo'lsa, sakkizala burchak ham to'g'ri burchak bo'ladi. Aks holda to'rtta burchak o'tkir, to'rttasi o'tmas. Har qanday o'tkir burchak bilan har qanday o'tmas burchakning yig'indisi $180^\circ$, sakkizala burchakning yig'indisi esa $4 \cdot 180^\circ = 720^\circ$.</p>
<div class="box ex"><b>3-misol.</b> $a \parallel b$, $c$ — kesuvchi, 1-rasm raqamlashida $\angle 1 = 135^\circ$. Qolgan burchaklarni toping.
<ol class="steps"><li>$\angle 3 = \angle 1 = 135^\circ$ (vertikal burchaklar).</li><li>$\angle 2 = 180^\circ - 135^\circ = 45^\circ$ (qo'shni burchaklar), $\angle 4 = \angle 2 = 45^\circ$ (vertikal).</li><li>Mos burchaklar teng: $\angle 5 = \angle 1 = 135^\circ$, $\angle 6 = \angle 2 = 45^\circ$, $\angle 7 = \angle 3 = 135^\circ$, $\angle 8 = \angle 4 = 45^\circ$.</li><li>Tekshiruv: $\angle 3 + \angle 6 = 135^\circ + 45^\circ = 180^\circ$ — ichki bir tomonli burchaklar xossasi bajarildi.</li></ol>
<p><b>Javob:</b> $\angle 1 = \angle 3 = \angle 5 = \angle 7 = 135^\circ$, $\angle 2 = \angle 4 = \angle 6 = \angle 8 = 45^\circ$.</p></div>
<div class="box ex"><b>4-misol.</b> $a \parallel b$, kesuvchi hosil qilgan 8 ta burchakdan biri $72^\circ$. Ulardan nechtasi $108^\circ$ ga teng?
<ol class="steps"><li>Burchaklar faqat ikki xil: $72^\circ$ va $180^\circ - 72^\circ = 108^\circ$.</li><li>Har biri to'rttadan uchraydi.</li></ol>
<p><b>Javob:</b> 4 ta.</p></div>

<h3>Algebra yordam beradi: nisbat, ayirma va tenglama</h3>
<p>Ko'p masalalarda burchaklar to'g'ridan-to'g'ri berilmaydi, balki ular orasidagi munosabat beriladi. Bunda noma'lum burchakni $x$ deb belgilab, xossadan foydalanib tenglama tuzamiz.</p>
<div class="box ex"><b>5-misol.</b> Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan ichki bir tomonli burchaklardan biri ikkinchisidan $24^\circ$ katta. Bu burchaklarni toping.
<ol class="steps"><li>Kichigini $x$ desak, kattasi $x + 24^\circ$.</li><li>3-teorema: $x + (x + 24^\circ) = 180^\circ$.</li><li>$2x = 156^\circ$, $x = 78^\circ$; kattasi $78^\circ + 24^\circ = 102^\circ$.</li><li>Tekshiruv: $78^\circ + 102^\circ = 180^\circ$.</li></ol>
<p><b>Javob:</b> $78^\circ$ va $102^\circ$.</p></div>
<div class="box ex"><b>6-misol.</b> Ichki bir tomonli burchaklar $2 : 7$ nisbatda. Ularni toping.
<ol class="steps"><li>Burchaklar $2k$ va $7k$ bo'lsin.</li><li>$2k + 7k = 180^\circ$, $9k = 180^\circ$, $k = 20^\circ$.</li><li>Burchaklar: $2 \cdot 20^\circ = 40^\circ$ va $7 \cdot 20^\circ = 140^\circ$.</li></ol>
<p><b>Javob:</b> $40^\circ$ va $140^\circ$.</p></div>
<div class="box ex"><b>7-misol.</b> Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan ikkita mos burchakning yig'indisi $128^\circ$. Barcha burchaklarni toping.
<ol class="steps"><li>Mos burchaklar teng (2-teorema), demak har biri $128^\circ : 2 = 64^\circ$.</li><li>Qolgan burchaklar: $180^\circ - 64^\circ = 116^\circ$.</li></ol>
<p><b>Javob:</b> to'rtta burchak $64^\circ$, to'rttasi $116^\circ$.</p></div>
<div class="box ex"><b>8-misol.</b> $a \parallel b$. Mos burchaklar $(2x + 10)^\circ$ va $(3x - 25)^\circ$ ga teng. $x$ ni toping.
<ol class="steps"><li>Mos burchaklar teng: $2x + 10 = 3x - 25$.</li><li>$x = 35$.</li><li>Tekshiruv: $2 \cdot 35 + 10 = 80$ va $3 \cdot 35 - 25 = 80$ — burchaklar teng.</li></ol>
<p><b>Javob:</b> $x = 35$.</p></div>

<h3>Yordamchi parallel chiziq: «singan chiziq» qoidasi</h3>
<p>Geometriyada eng kuchli usullardan biri — <b>yordamchi chiziq</b> o'tkazish. Rasmga bitta to'g'ri chiziq qo'shsak, murakkab masala oddiy masalalarga bo'linib ketadi. Mana mashhur misol.</p>
<figure class="fig"><svg viewBox="0 0 480 280" role="img" aria-label="Singan chiziq: a va b parallel, M nuqta ular orasida, AMB burchak 35 va 40 graduslar yig'indisiga teng"><line x1="30" y1="50" x2="450" y2="50" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="230" x2="450" y2="230" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="124.25" x2="440" y2="124.25" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="7 5"/><polyline points="110,50 216.03,124.25 90,230" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M149.32,77.53 A48,48 0 0 0 158,50" fill="none" stroke="currentColor" stroke-width="2"/><text x="172.95" y="74.85" fill="currentColor" font-size="15" text-anchor="middle">35°</text><path d="M138,230 A48,48 0 0 0 126.77,199.15" fill="none" stroke="currentColor" stroke-width="2"/><text x="152.02" y="212.43" fill="currentColor" font-size="15" text-anchor="middle">40°</text><path d="M191.46,107.04 A30,30 0 0 0 186.03,124.25" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M178.03,124.25 A38,38 0 0 0 186.92,148.68" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="166.44" y="113.61" fill="var(--blue2)" font-size="14" text-anchor="middle">35°</text><text x="159.65" y="149.77" fill="var(--blue2)" font-size="14" text-anchor="middle">40°</text><circle cx="110" cy="50" r="3.5" fill="currentColor"/><circle cx="90" cy="230" r="3.5" fill="currentColor"/><circle cx="216.03" cy="124.25" r="3.5" fill="currentColor"/><text x="104" y="38" fill="currentColor" font-size="16">A</text><text x="84" y="254" fill="currentColor" font-size="16">B</text><text x="226.03" y="114.25" fill="currentColor" font-size="16">M</text><text x="460" y="129.25" fill="var(--blue2)" font-size="18" font-style="italic">d</text><text x="460" y="55" fill="currentColor" font-size="18" font-style="italic">a</text><text x="460" y="235" fill="currentColor" font-size="18" font-style="italic">b</text></svg><figcaption>3-rasm. $a \parallel b$, $M$ nuqta ular orasida. $M$ orqali $d \parallel a$ o'tkazamiz: $\angle AMB$ ikki qismga bo'linadi.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> $a \parallel b$; $A \in a$, $B \in b$, $M$ nuqta $a$ va $b$ orasida, $A$ va $B$ dan o'ngroqda yotadi. $A$ dan o'ngga yo'nalgan $a$ nuri bilan $AM$ orasidagi burchak $35^\circ$, $B$ dan o'ngga yo'nalgan $b$ nuri bilan $BM$ orasidagi burchak $40^\circ$. $\angle AMB$ ni toping.
<ol class="steps"><li>$M$ nuqta orqali $a$ ga parallel $d$ to'g'ri chiziq o'tkazamiz (parallellik aksiomasiga ko'ra u yagona). $d \parallel a$ va $a \parallel b$ bo'lgani uchun $d \parallel b$ ham bo'ladi.</li><li>$a \parallel d$, $AM$ — kesuvchi: $AM$ va $d$ orasidagi burchak $35^\circ$ ga teng (ichki almashinuvchi burchaklar).</li><li>$b \parallel d$, $BM$ — kesuvchi: $BM$ va $d$ orasidagi burchak $40^\circ$ ga teng (ichki almashinuvchi burchaklar).</li><li>$\angle AMB$ shu ikki burchakdan iborat: $35^\circ + 40^\circ = 75^\circ$.</li></ol>
<p><b>Javob:</b> $\angle AMB = 75^\circ$.</p></div>
<div class="box rule"><b>Qoida.</b> Agar $a \parallel b$ va $M$ nuqta ular orasida bo'lsa (3-rasmdagidek «singan chiziq»), $\angle AMB$ chetki ikki burchakning <b>yig'indisiga</b> teng.</div>

<h3>Yana ikki qiziq natija</h3>
<p><b>Parallelogramm burchaklari.</b> $\angle ABC = 98^\circ$ berilgan. $A$ nuqtadan $BC$ ga parallel, $C$ nuqtadan $AB$ ga parallel to'g'ri chiziqlar o'tkazamiz, ular $D$ nuqtada kesishadi. $\angle ADC$ nechaga teng?</p>
<div class="box ex"><b>10-misol.</b> Yuqoridagi masalani yechamiz.
<ol class="steps"><li>$AD \parallel BC$, $AB$ — kesuvchi. $\angle DAB$ va $\angle ABC$ — ichki bir tomonli: $\angle DAB = 180^\circ - 98^\circ = 82^\circ$.</li><li>$DC \parallel AB$, $AD$ — kesuvchi. $\angle DAB$ va $\angle ADC$ — ichki bir tomonli: $\angle ADC = 180^\circ - 82^\circ = 98^\circ$.</li></ol>
<p><b>Javob:</b> $\angle ADC = 98^\circ$ — u $\angle ABC$ ga teng chiqdi.</p></div>
<p><b>Tomonlari parallel burchaklar.</b> Ikki burchakning tomonlari mos ravishda parallel to'g'ri chiziqlarda yotsa, bu burchaklar yoki <b>teng</b> (ikkalasi ham o'tkir yoki ikkalasi ham o'tmas bo'lsa), yoki ularning <b>yig'indisi $180^\circ$</b> (biri o'tkir, ikkinchisi o'tmas bo'lsa). Bu ham mos va bir tomonli burchaklar xossasidan kelib chiqadi: bir burchakning tomonini davom ettirib, ikkinchi burchak tomoniga kesuvchi qilib olamiz.</p>
<div class="box ex"><b>11-misol.</b> Tomonlari mos ravishda parallel bo'lgan ikki burchakdan biri o'tkir, ikkinchisi o'tmas, ayirmasi esa $40^\circ$. Burchaklarni toping.
<ol class="steps"><li>Biri o'tkir, biri o'tmas — demak yig'indisi $180^\circ$.</li><li>$x + (x + 40^\circ) = 180^\circ$, $x = 70^\circ$.</li></ol>
<p><b>Javob:</b> $70^\circ$ va $110^\circ$.</p></div>

<h3>Hayotda va tarixda</h3>
<div class="box fact"><b>Hayotda.</b> Temir yo'l relslari, ko'chaning ikki cheti, daftar chiziqlari, gitara torlari, jalyuzi plastinkalari — hammasi parallel chiziqlar. Ularni kesib o'tgan yo'l, qalam yoki barmoq bilan hosil bo'lgan burchaklar bugungi xossalarga bo'ysunadi. Masalan, <b>periskop</b>da ikkita parallel ko'zgu bor: nur birinchi ko'zgu bilan qanday burchak hosil qilsa, ikkinchisi bilan ham xuddi shunday (ichki almashinuvchi) burchak hosil qiladi va kuzatuvchi to'siq ortidagi narsani ko'radi. Duradgor javonni polga parallel o'rnatsa, qiya tayanchning javon va pol bilan hosil qilgan ichki bir tomonli burchaklari yig'indisi $180^\circ$ bo'ladi.</div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Evklid «Negizlar» asarining birinchi kitobida aynan shu teoremani (29-taklif) isbotlagan va bunda birinchi marta o'zining mashhur <b>beshinchi postulati</b>dan (parallellik haqidagi tasdiqdan) foydalangan. Ming yildan ortiq vaqt davomida olimlar — jumladan Umar Xayyom va Nasiriddin Tusiy — bu postulatni boshqa aksiomalardan keltirib chiqarishga urinishgan. XIX asrda N. I. Lobachevskiy va J. Boyai buning iloji yo'qligini ko'rsatdi: ular nuqtadan bitta emas, ko'p parallel o'tadigan yangi geometriyani yaratdilar. O'sha geometriyada bugungi teoremalar <b>bajarilmaydi</b>! Demak, bizning isbotimizdagi asosiy g'isht — parallellik aksiomasi.</div>

<h3>Ko'p uchraydigan xatolar</h3>
<ul>
<li><b>Alomat bilan xossani chalkashtirish.</b> «Parallelmi?» degan savolga — alomat; «burchakni toping, $a \parallel b$» degan savolga — xossa.</li>
<li><b>Bir tomonli burchaklarni teng deb olish.</b> Ichki bir tomonli burchaklar <b>teng emas</b>, ularning <b>yig'indisi</b> $180^\circ$ (faqat ikkalasi $90^\circ$ bo'lgandagina teng).</li>
<li><b>Juftlikni noto'g'ri aniqlash.</b> Avval ikkala burchak ichkaridami yoki tashqaridami, keyin kesuvchining bir tomonidami yoki turli tomonidami — shuni tekshiring.</li>
<li><b>Javobni tekshirmaslik.</b> O'tkir burchak bilan o'tmas burchak yig'indisi $180^\circ$ chiqishi kerak — bu oson tekshiruv.</li>
</ul>

<h3>Xulosa</h3>
<ul>
<li>Shart va xulosa o'rni almashsa, teskari tasdiq hosil bo'ladi; u har doim ham to'g'ri emas.</li>
<li>Parallel to'g'ri chiziqlar xossalari — parallellik alomatlariga teskari teoremalar.</li>
<li>$a \parallel b$ bo'lsa: ichki (va tashqi) almashinuvchi burchaklar teng, mos burchaklar teng, ichki (va tashqi) bir tomonli burchaklar yig'indisi $180^\circ$.</li>
<li>To'g'ri chiziq parallel to'g'ri chiziqlardan biriga perpendikulyar bo'lsa, ikkinchisiga ham perpendikulyar.</li>
<li>8 ta burchakda faqat ikki xil qiymat bor: $\alpha$ va $180^\circ - \alpha$ (to'rttadan).</li>
<li>Murakkab rasmda yordamchi parallel to'g'ri chiziq o'tkazish yordam beradi: «singan chiziq» burchagi chetki burchaklar yig'indisiga teng.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$a \parallel b$, $c$ — kesuvchi. Nazariyadagi 1-rasm raqamlashida $\angle 1 = 135^\circ$. Qolgan yettita burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle 3 = \angle 1 = 135^\circ$ (vertikal).</li><li>$\angle 2 = 180^\circ - 135^\circ = 45^\circ$ (qo'shni), $\angle 4 = \angle 2 = 45^\circ$ (vertikal).</li><li>Mos burchaklar teng: $\angle 5 = \angle 1$, $\angle 6 = \angle 2$, $\angle 7 = \angle 3$, $\angle 8 = \angle 4$.</li></ol><p>Tekshiruv: ichki bir tomonli $\angle 4 + \angle 5 = 45^\circ + 135^\circ = 180^\circ$.</p>`,
      a: String.raw`$\angle 1 = \angle 3 = \angle 5 = \angle 7 = 135^\circ$, $\angle 2 = \angle 4 = \angle 6 = \angle 8 = 45^\circ$`
    },
    {
      q: String.raw`$a \parallel b$, $c$ — kesuvchi. 1-rasm raqamlashida $\angle 6 = 49^\circ$. Qolgan burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle 4 = \angle 6 = 49^\circ$ (ichki almashinuvchi).</li><li>$\angle 8 = \angle 6 = 49^\circ$ (vertikal), $\angle 2 = \angle 6 = 49^\circ$ (mos).</li><li>Qolgan to'rttasi: $180^\circ - 49^\circ = 131^\circ$.</li></ol>`,
      a: String.raw`$\angle 2 = \angle 4 = \angle 6 = \angle 8 = 49^\circ$, $\angle 1 = \angle 3 = \angle 5 = \angle 7 = 131^\circ$`
    },
    {
      q: String.raw`Tasdiqqa teskari tasdiqni tuzing va to'g'riligini tekshiring: «Agar ikki qo'shni burchak o'zaro teng bo'lsa, ular to'g'ri burchaklar bo'ladi». Bu ikki tasdiq teng kuchlimi?`,
      steps: String.raw`<ol class="steps"><li>To'g'ri tasdiq: qo'shni burchaklar yig'indisi $180^\circ$; teng bo'lsa, har biri $180^\circ : 2 = 90^\circ$ — tasdiq to'g'ri.</li><li>Shart va xulosani almashtiramiz. Teskarisi: «Agar ikki qo'shni burchak to'g'ri burchaklar bo'lsa, ular o'zaro teng».</li><li>Tekshiramiz: ikkalasi ham $90^\circ$, demak teng — teskari tasdiq ham to'g'ri.</li><li>Ikkala tasdiq to'g'ri, demak ular teng kuchli: «qo'shni burchaklar teng $\Leftrightarrow$ ular to'g'ri burchaklar».</li></ol>`,
      a: "Teskari tasdiq to'g'ri; tasdiqlar teng kuchli"
    },
    {
      q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan ichki bir tomonli burchaklardan biri ikkinchisidan $24^\circ$ katta. Barcha 8 ta burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>$x + (x + 24^\circ) = 180^\circ$, $2x = 156^\circ$, $x = 78^\circ$.</li><li>Ikkinchisi $102^\circ$.</li><li>8 ta burchakda faqat ikki qiymat bor: to'rttasi $78^\circ$, to'rttasi $102^\circ$.</li></ol>`,
      a: String.raw`to'rttasi $78^\circ$, to'rttasi $102^\circ$`
    },
    {
      q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan ikkita mos burchakning yig'indisi $128^\circ$. Hosil bo'lgan burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Mos burchaklar teng: har biri $128^\circ : 2 = 64^\circ$.</li><li>Qolganlari: $180^\circ - 64^\circ = 116^\circ$.</li></ol>`,
      a: String.raw`$64^\circ$ (4 ta) va $116^\circ$ (4 ta)`
    },
    {
      q: String.raw`$a$ va $b$ to'g'ri chiziqlarni $c$ kesuvchi kesadi, ichki bir tomonli burchaklar $78^\circ$ va $102^\circ$. Boshqa $d$ kesuvchi $a$ bilan $48^\circ$ li ichki burchak hosil qiladi. $d$ va $b$ hosil qilgan, shu burchakka ichki almashinuvchi burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>$78^\circ + 102^\circ = 180^\circ$ — ichki bir tomonli burchaklar yig'indisi $180^\circ$, demak alomatga ko'ra $a \parallel b$.</li><li>Endi $a \parallel b$, $d$ — kesuvchi. Ichki almashinuvchi burchaklar teng (1-teorema).</li><li>Izlangan burchak $48^\circ$.</li></ol><p>E'tibor bering: avval <b>alomat</b> bilan parallellikni isbotladik, keyin <b>xossani</b> qo'lladik.</p>`,
      a: String.raw`$48^\circ$`
    },
    {
      q: String.raw`$a \parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklar $3x$ va $135^\circ$ ga teng. $x$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>3-teorema: $3x + 135^\circ = 180^\circ$.</li><li>$3x = 45^\circ$, $x = 15^\circ$.</li></ol>`,
      a: String.raw`$x = 15^\circ$`
    },
    {
      q: String.raw`$a \parallel b$; $A \in a$, $B \in b$, $M$ nuqta ular orasida, $A$ va $B$ dan o'ngroqda. $A$ dan o'ngga yo'nalgan $a$ nuri bilan $AM$ orasidagi burchak $35^\circ$, $B$ dan o'ngga yo'nalgan $b$ nuri bilan $BM$ orasidagi burchak $40^\circ$. $\angle AMB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$M$ orqali $d \parallel a$ o'tkazamiz; u holda $d \parallel b$.</li><li>$AM$ kesuvchi: $AM$ va $d$ orasidagi burchak $35^\circ$ (ichki almashinuvchi).</li><li>$BM$ kesuvchi: $BM$ va $d$ orasidagi burchak $40^\circ$ (ichki almashinuvchi).</li><li>$\angle AMB = 35^\circ + 40^\circ = 75^\circ$.</li></ol>`,
      a: String.raw`$75^\circ$`
    },
    {
      q: String.raw`$\angle ABC = 98^\circ$. $A$ nuqtadan $BC$ ga parallel, $C$ nuqtadan $AB$ ga parallel to'g'ri chiziqlar o'tkazildi, ular $D$ nuqtada kesishdi. $\angle ADC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AD \parallel BC$, $AB$ — kesuvchi: $\angle DAB = 180^\circ - 98^\circ = 82^\circ$ (ichki bir tomonli).</li><li>$DC \parallel AB$, $AD$ — kesuvchi: $\angle ADC = 180^\circ - 82^\circ = 98^\circ$ (ichki bir tomonli).</li></ol>`,
      a: String.raw`$98^\circ$`
    },
    {
      q: String.raw`Asosi $AC$ bo'lgan teng yonli $ABC$ uchburchak berilgan. $AC$ ga parallel to'g'ri chiziq $AB$ tomonni $A_1$, $BC$ tomonni $C_1$ nuqtada kesadi. $A_1BC_1$ uchburchak teng yonli ekanini isbotlang.`,
      steps: String.raw`<ol class="steps"><li>$A_1C_1 \parallel AC$, $AB$ — kesuvchi: $\angle BA_1C_1 = \angle BAC$ (mos burchaklar).</li><li>$A_1C_1 \parallel AC$, $BC$ — kesuvchi: $\angle BC_1A_1 = \angle BCA$ (mos burchaklar).</li><li>Teng yonli uchburchakda asosdagi burchaklar teng: $\angle BAC = \angle BCA$.</li><li>Demak $\angle BA_1C_1 = \angle BC_1A_1$, ya'ni $A_1BC_1$ uchburchakning ikki burchagi teng — u teng yonli (alomat).</li></ol>`,
      a: String.raw`$\angle BA_1C_1 = \angle BC_1A_1$, demak $\triangle A_1BC_1$ teng yonli`
    },
    {
      q: String.raw`$a \parallel b$ va $c \perp a$. $c$ to'g'ri chiziq $b$ ga perpendikulyar ekanini isbotlang.`,
      steps: String.raw`<ol class="steps"><li>$c \perp a$, demak $c$ va $a$ hosil qilgan barcha burchaklar $90^\circ$.</li><li>$a \parallel b$, $c$ — kesuvchi: ichki almashinuvchi burchaklar teng, ya'ni $c$ va $b$ hosil qilgan burchak ham $90^\circ$.</li><li>Demak $c \perp b$.</li></ol>`,
      a: String.raw`$c \perp b$`
    }
  ],
  homework: [
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Ichki almashinuvchi burchaklardan biri $47^\circ$. Ikkinchisini toping (javobni gradusda, faqat son bilan yozing).`, a: ["47"], hint: "Ichki almashinuvchi burchaklar haqidagi 1-teoremani eslang." },
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Mos burchaklardan biri $112^\circ$. Ikkinchisini toping (gradusda, faqat son).`, a: ["112"], hint: "Mos burchaklar teng." },
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklardan biri $64^\circ$. Ikkinchisini toping (gradusda, faqat son).`, a: ["116"], hint: "Ichki bir tomonli burchaklar yig'indisi 180°." },
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklardan biri $131^\circ$. Ikkinchisini toping (gradusda, faqat son).`, a: ["49"] },
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Tashqi almashinuvchi burchaklardan biri $75^\circ$. Ikkinchisini toping (gradusda, faqat son).`, a: ["75"], hint: "Tashqi almashinuvchi burchaklar ham teng." },
    { q: String.raw`$a \parallel b$, $c$ — kesuvchi. Tashqi bir tomonli burchaklardan biri $58^\circ$. Ikkinchisini toping (gradusda, faqat son).`, a: ["122"] },
    { q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan 8 ta burchakdan biri $35^\circ$. Bu 8 ta burchakning eng kattasini toping (gradusda, faqat son).`, a: ["145"], hint: "8 ta burchakda faqat ikki xil qiymat bor." },
    { q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan 8 ta burchakdan biri $90^\circ$. Qolgan 7 ta burchakdan nechtasi $90^\circ$ ga teng? (son bilan yozing)`, a: ["7"] },
    { q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan barcha 8 ta burchakning yig'indisini toping (gradusda, faqat son).`, a: ["720"], hint: "Har bir kesishish nuqtasi atrofidagi burchaklar yig'indisi 360°." },
    { q: "Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan ichki almashinuvchi burchaklar har doim teng bo'ladimi? (ha yoki yo'q)", a: ["ha"] },
    { q: "Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan ichki bir tomonli burchaklar har doim teng bo'ladimi? (ha yoki yo'q)", a: ["yo'q", "yoq"], hint: "Ular qachon teng bo'lishini o'ylab ko'ring: faqat bitta alohida holda." },
    { q: "To'g'ri teoremaga teskari tasdiq har doim to'g'ri bo'ladimi? (ha yoki yo'q)", a: ["yo'q", "yoq"] },
    { q: "«Agar burchaklar teng bo'lsa, ular vertikal burchaklar bo'ladi» — bu tasdiq to'g'rimi? (ha yoki yo'q)", a: ["yo'q", "yoq"], hint: "Teng, lekin vertikal bo'lmagan ikki burchakni tasavvur qiling." },
    { q: String.raw`$a \parallel b$, $c$ to'g'ri chiziq $a$ ga perpendikulyar. $c$ va $b$ orasidagi burchakni toping (gradusda, faqat son).`, a: ["90"] },
    { q: String.raw`$a \parallel b$ va $b \parallel c$. $d$ to'g'ri chiziq ularning uchalasini kesadi va $a$ bilan $65^\circ$ li o'tkir burchak hosil qiladi. $d$ ning $c$ bilan hosil qilgan o'tkir burchagini toping (gradusda, faqat son).`, a: ["65"], hint: "Uchinchiga parallel ikki to'g'ri chiziq o'zaro parallel." },
        { q: String.raw`Ichki bir tomonli burchaklar $2 : 7$ nisbatda (to'g'ri chiziqlar parallel). Kichik burchakni toping (gradusda, faqat son).`, a: ["40"] },
    { q: String.raw`Parallel to'g'ri chiziqlarda ichki bir tomonli burchaklardan biri ikkinchisidan 4 marta katta. Kichigini toping (gradusda, faqat son).`, a: ["36"] },
    { q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan ikkita mos burchakning yig'indisi $128^\circ$. Hosil bo'lgan 8 ta burchakning eng kattasini toping (gradusda, faqat son).`, a: ["116"], hint: "Avval mos burchaklardan birini toping." },
    { q: String.raw`$a \parallel b$. Ichki almashinuvchi burchaklar $3x$ va $135^\circ$ ga teng. $x$ ni toping (gradusda, faqat son).`, a: ["45"] },
    { q: String.raw`$a \parallel b$. Ichki bir tomonli burchaklar $3x$ va $147^\circ$ ga teng. $x$ ni toping (gradusda, faqat son).`, a: ["11"], hint: "Yig'indi 180° bo'lishidan tenglama tuzing." },
    { q: String.raw`$a \parallel b$. Mos burchaklar $(2x + 10)^\circ$ va $(3x - 25)^\circ$ ga teng. $x$ ni toping (faqat son).`, a: ["35"] },
    { q: String.raw`$a \parallel b$. Ichki bir tomonli burchaklar $(x + 20)^\circ$ va $(2x + 10)^\circ$ ga teng. $x$ ni toping (faqat son).`, a: ["50"] },
    { q: String.raw`$a \parallel b$. Ichki bir tomonli burchaklar $11x$ va $7x$ ga teng. Kattasini toping (gradusda, faqat son).`, a: ["110"], hint: "Avval x ni toping: 11x + 7x = 180°." },
    { q: String.raw`$a \parallel b$ (gorizontal, $a$ yuqorida); $A \in a$, $B \in b$, $M$ nuqta $a$ va $b$ orasida, $A$ va $B$ dan o'ngroqda. $A$ dan o'ngga yo'nalgan $a$ nuri bilan $AM$ orasidagi burchak $52^\circ$, $B$ dan o'ngga yo'nalgan $b$ nuri bilan $BM$ orasidagi burchak $63^\circ$. $\angle AMB$ ni toping (gradusda, faqat son).`, a: ["115"], hint: "M orqali a ga parallel yordamchi to'g'ri chiziq o'tkazing." },
    { q: String.raw`$\angle ABC = 98^\circ$. $A$ nuqtadan $BC$ ga parallel, $C$ nuqtadan $AB$ ga parallel to'g'ri chiziqlar o'tkazildi, ular $D$ nuqtada kesishdi. $\angle ADC$ ni toping (gradusda, faqat son).`, a: ["98"] },
    { q: String.raw`$ABC$ teng yonli uchburchakda $AB = BC$, $\angle BAC = 70^\circ$. $AC$ ga parallel to'g'ri chiziq $AB$ ni $A_1$, $BC$ ni $C_1$ nuqtada kesadi. $\angle BC_1A_1$ ni toping (gradusda, faqat son).`, a: ["70"], hint: "Mos burchaklar va teng yonli uchburchak asosidagi burchaklar." },
    { q: String.raw`Temir yo'lning ikki relsi parallel. Avtomobil yo'li relslarni kesib o'tadi va birinchi rels bilan hosil qilgan burchaklardan biri $115^\circ$. Yo'lning ikkinchi rels bilan hosil qilgan, shu burchakka mos burchagini toping (gradusda, faqat son).`, a: ["115"] },
    { q: String.raw`Ko'chaning ikki cheti parallel. Piyodalar o'tish yo'lagi bir chet bilan ko'cha ichida $68^\circ$ li burchak hosil qiladi. Yo'lak ikkinchi chet bilan ko'cha ichida, yo'lakning o'sha tomonida qanday burchak hosil qiladi (gradusda, faqat son)?`, a: ["112"], hint: "Bu ichki bir tomonli burchaklar." },
    { q: String.raw`Daftar chiziqlari parallel. Daftarga qiya qo'yilgan qalam bir chiziq bilan $55^\circ$ li ichki burchak hosil qiladi. Qalam qo'shni chiziq bilan hosil qilgan, shu burchakka ichki bir tomonli burchakni toping (gradusda, faqat son).`, a: ["125"] },
    { q: String.raw`Periskopdagi ikki ko'zgu parallel o'rnatilgan. Nur birinchi ko'zgudan qaytib, ikkinchi ko'zguga tushadi. Nur birinchi ko'zgu bilan $45^\circ$ li burchak hosil qiladi. Shu nur ikkinchi ko'zgu bilan hosil qilgan ichki almashinuvchi burchakni toping (gradusda, faqat son).`, a: ["45"] },
    { q: String.raw`Ko'prikning yuqori va pastki to'sinlari parallel. Qiya tirgak pastki to'sin bilan $57^\circ$ li burchak hosil qiladi. Tirgakning yuqori to'sin bilan hosil qilgan ichki almashinuvchi burchagini toping (gradusda, faqat son).`, a: ["57"] },
    { q: String.raw`Javon polga parallel o'rnatilgan. Qiya tayanch pol bilan $50^\circ$ li ichki burchak hosil qiladi. Tayanchning javon bilan hosil qilgan, shu burchakka ichki bir tomonli burchagini toping (gradusda, faqat son).`, a: ["130"] },
    { q: String.raw`Gitaraning oltita tori parallel. Barmoqlar qo'yilgan to'g'ri chiziq birinchi tor bilan $72^\circ$ li o'tkir burchak hosil qiladi. Shu to'g'ri chiziq oltinchi tor bilan qanday o'tmas burchak hosil qiladi (gradusda, faqat son)?`, a: ["108"] },
    { q: String.raw`Shahardagi ikki parallel ko'chani uchinchi ko'cha kesib o'tadi. Chorrahalarda hosil bo'lgan ichki bir tomonli burchaklardan biri ikkinchisidan $30^\circ$ katta. Kattasini toping (gradusda, faqat son).`, a: ["105"], hint: "x + (x + 30) = 180 tenglamasini tuzing." },
    { q: String.raw`Bog'dagi ikki ariq parallel. Ularni kesib o'tgan yo'lakning ichki bir tomonli burchaklari $1 : 2$ nisbatda. Katta burchakni toping (gradusda, faqat son).`, a: ["120"] },
    { q: String.raw`Quyosh nurlarini parallel deb hisoblash mumkin. Bir nur gorizontal yer bilan $40^\circ$ li burchak hosil qiladi. Boshqa nur ham xuddi shu yer bilan o'tkir burchak hosil qiladi. Bu burchak necha gradus (faqat son)?`, a: ["40"] },
    { q: String.raw`* Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan 8 ta burchakdan oltitasining yig'indisi $620^\circ$. Eng kichik burchakni toping (gradusda, faqat son).`, a: ["50"], hint: "Barcha 8 ta burchak yig'indisi 720°. Qolgan ikkitasi qaysi burchaklar bo'lishi mumkin?" },
    { q: String.raw`* Parallel to'g'ri chiziqlarda ichki bir tomonli burchaklardan biri ikkinchisining $80\%$ iga teng. Kichigini toping (gradusda, faqat son).`, a: ["80"] },
    { q: String.raw`* Tomonlari mos ravishda parallel bo'lgan ikki burchakdan biri o'tkir, ikkinchisi o'tmas, ayirmasi esa $40^\circ$. O'tmas burchakni toping (gradusda, faqat son).`, a: ["110"], hint: "Biri o'tkir, biri o'tmas bo'lsa, yig'indisi 180°." },
    { q: String.raw`* $a \parallel b$ (gorizontal, $a$ yuqorida); $A \in a$, $B \in b$, $M$ nuqta $a$ va $b$ orasida, $A$ va $B$ dan o'ngroqda, $\angle AMB = 100^\circ$. $A$ dan o'ngga yo'nalgan $a$ nuri bilan $AM$ orasidagi burchak $37^\circ$. $B$ dan o'ngga yo'nalgan $b$ nuri bilan $BM$ orasidagi burchakni toping (gradusda, faqat son).`, a: ["63"], hint: "Singan chiziq qoidasini teskari tomonga qo'llang." }
  ],
  test: [
    { q: "Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan mos burchaklar haqida qaysi tasdiq to'g'ri?", o: [String.raw`Yig'indisi $180^\circ$`, "O'zaro teng", String.raw`Yig'indisi $90^\circ$`, String.raw`Ayirmasi $90^\circ$`], c: 1, e: "2-teorema: parallel to'g'ri chiziqlarda mos burchaklar teng." },
    { q: String.raw`$a \parallel b$. Ichki almashinuvchi burchaklardan biri $58^\circ$. Ikkinchisi nechaga teng?`, o: [String.raw`$122^\circ$`, String.raw`$32^\circ$`, String.raw`$58^\circ$`, String.raw`$116^\circ$`], c: 2, e: "Ichki almashinuvchi burchaklar teng (1-teorema)." },
    { q: String.raw`$a \parallel b$. Ichki bir tomonli burchaklardan biri $70^\circ$. Ikkinchisi nechaga teng?`, o: [String.raw`$70^\circ$`, String.raw`$20^\circ$`, String.raw`$290^\circ$`, String.raw`$110^\circ$`], c: 3, e: String.raw`Ichki bir tomonli burchaklar yig'indisi $180^\circ$: $180^\circ - 70^\circ = 110^\circ$.` },
    { q: "«Agar ikki to'g'ri chiziq parallel bo'lsa, ularni kesuvchi bilan kesganda ichki almashinuvchi burchaklar teng bo'ladi» teoremasiga teskari tasdiq qaysi?", o: ["Agar kesuvchi hosil qilgan ichki almashinuvchi burchaklar teng bo'lsa, to'g'ri chiziqlar parallel bo'ladi", "Agar to'g'ri chiziqlar parallel bo'lmasa, ichki almashinuvchi burchaklar teng emas", "Agar ichki almashinuvchi burchaklar teng bo'lsa, ular vertikal burchaklar bo'ladi", "Agar to'g'ri chiziqlar parallel bo'lsa, mos burchaklar teng bo'ladi"], c: 0, e: "Teskari tasdiqda shart va xulosa o'rin almashadi: «burchaklar teng» shartga, «parallel» xulosaga o'tadi. Bu parallellik alomati." },
    { q: String.raw`$a \parallel b$. Ichki bir tomonli burchaklar $1 : 5$ nisbatda. Kichik burchak nechaga teng?`, o: [String.raw`$36^\circ$`, String.raw`$150^\circ$`, String.raw`$30^\circ$`, String.raw`$15^\circ$`], c: 2, e: String.raw`$k + 5k = 180^\circ$, $k = 30^\circ$.` },
    { q: String.raw`Ikki parallel to'g'ri chiziqni kesuvchi kesganda hosil bo'lgan burchaklardan biri $123^\circ$. 8 ta burchakdan nechtasi $57^\circ$ ga teng?`, o: ["1 ta", "2 ta", "3 ta", "4 ta"], c: 3, e: String.raw`8 ta burchak faqat ikki xil: to'rttasi $123^\circ$, to'rttasi $180^\circ - 123^\circ = 57^\circ$.` },
    { q: String.raw`$a \parallel b$ va $c \perp a$. $c$ va $b$ haqida nima deyish mumkin?`, o: [String.raw`$c \perp b$`, String.raw`$c \parallel b$`, String.raw`$c$ va $b$ orasidagi burchak $45^\circ$`, "Aniqlab bo'lmaydi"], c: 0, e: "Natija: parallel to'g'ri chiziqlardan biriga perpendikulyar to'g'ri chiziq ikkinchisiga ham perpendikulyar." },
    { q: String.raw`$a \parallel b$. Mos burchaklar $(4x - 20)^\circ$ va $(2x + 40)^\circ$ ga teng. $x$ ni toping.`, o: ["10", "30", "20", "60"], c: 1, e: String.raw`Mos burchaklar teng: $4x - 20 = 2x + 40$, $2x = 60$, $x = 30$ (ikkala burchak $100^\circ$).` },
    { q: String.raw`Javonning ikki parallel tokchasi orasiga sim tortilgan va u tokchalar orasidagi $M$ nuqtada bukilgan (nazariyadagi 3-rasmdagidek «singan chiziq»). Sim yuqori tokcha bilan $28^\circ$, pastki tokcha bilan $47^\circ$ li burchak hosil qiladi (ikkala burchak ham $M$ tomonga ochilgan). Simning $M$ nuqtadagi burchagi nechaga teng?`, o: [String.raw`$19^\circ$`, String.raw`$105^\circ$`, String.raw`$75^\circ$`, String.raw`$47^\circ$`], c: 2, e: String.raw`$M$ orqali yordamchi parallel to'g'ri chiziq o'tkazamiz: burchak ikki qismdan iborat, $28^\circ + 47^\circ = 75^\circ$.` },
    { q: "Temir yo'lning ikki relsi parallel. Ularni kesib o'tgan yo'lning ichki bir tomonli burchaklaridan biri ikkinchisidan 3 marta katta. Katta burchak nechaga teng?", o: [String.raw`$135^\circ$`, String.raw`$45^\circ$`, String.raw`$120^\circ$`, String.raw`$60^\circ$`], c: 0, e: String.raw`$x + 3x = 180^\circ$, $x = 45^\circ$, katta burchak $3 \cdot 45^\circ = 135^\circ$.` }
  ],
  sources: [
    "Geometriya darsligi (G7), 109–113-betlar: «Teskari teorema», «Ikki parallel to'g'ri chiziq va kesuvchi hosil qilgan burchaklar».",
    "Evklid. «Negizlar», I kitob, 27–29-takliflar (parallellik alomatlari va ularga teskari tasdiq).",
    "A. V. Pogorelov. Geometriya (o'rta maktab uchun darslik), parallel to'g'ri chiziqlar bobi.",
    "L. S. Atanasyan va boshqalar. Geometriya (o'rta maktab uchun darslik), «Parallel to'g'ri chiziqlar» bobi."
  ]
};
