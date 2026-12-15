// 33-dars: Perpendikulyar to'g'ri chiziqlar
export default {
  n: 33,
  title: "Perpendikulyar to'g'ri chiziqlar",
  book: "G7, 53",
  goals: [
    "Bu darsdan keyin siz perpendikulyar to'g'ri chiziqlarni ta'riflay olasiz, $a \\perp b$ belgisini to'g'ri yoza va o'qiy olasiz.",
    "Bu darsdan keyin siz kesishgan ikki to'g'ri chiziqning bitta burchagi $90^\\circ$ bo'lsa, qolganlari ham $90^\\circ$ ekanini asoslab bera olasiz.",
    "Bu darsdan keyin siz perpendikulyar, og'ma va perpendikulyar asosini farqlay olasiz hamda nuqtadan to'g'ri chiziqqacha masofani topa olasiz.",
    "Bu darsdan keyin siz teskarisini faraz qilib isbotlash usulini tushunasiz va uni oddiy tasdiqlarga qo'llay olasiz.",
    "Bu darsdan keyin siz go'niya va transportir yordamida perpendikulyar yasay olasiz hamda perpendikulyarlar qatnashgan burchak masalalarini yecha olasiz."
  ],
  theory: String.raw`
<h3>Ikki to'g'ri chiziq kesishganda to'rtta burchak hosil bo'ladi</h3>
<p>Daftaringizga ikkita kesishuvchi to'g'ri chiziq chizing. Ular bitta nuqtada kesishadi va tekislikni to'rt bo'lakka ajratadi — kesishish nuqtasi atrofida <b>to'rtta burchak</b> hosil bo'ladi. Oldingi darsda bu burchaklar orasidagi ikki muhim bog'lanishni o'rgandik:</p>
<ul>
<li><b>Qo'shni burchaklar</b> (bitta tomoni umumiy, qolgan ikki tomoni bitta to'g'ri chiziqni tashkil qiladi) yig'indisi $180^\circ$ ga teng.</li>
<li><b>Vertikal burchaklar</b> (biri ikkinchisining tomonlarini davom ettirishdan hosil bo'lgan) o'zaro teng.</li>
</ul>
<p>Masalan, kesishish natijasida burchaklardan biri $70^\circ$ bo'lsa, unga qo'shni burchak $180^\circ - 70^\circ = 110^\circ$, vertikal burchak esa yana $70^\circ$ bo'ladi. Demak, to'rt burchak: $70^\circ$, $110^\circ$, $70^\circ$, $110^\circ$. Ularning yig'indisi doimo $360^\circ$ ga teng.</p>
<p>Endi darslikdagi savolni o'ylab ko'raylik: <b>agar shu to'rt burchakning bittasi to'g'ri burchak ($90^\circ$) bo'lsa, qolganlari haqida nima deyish mumkin?</b> Javob juda chiroyli chiqadi va u bugungi darsning asosiy tushunchasiga olib keladi.</p>

<h3>Perpendikulyar — to'g'ri burchak ostida kesishish</h3>
<div class="box def"><b>Ta'rif.</b> To'g'ri burchak ($90^\circ$) ostida kesishuvchi ikki to'g'ri chiziq <b>perpendikulyar to'g'ri chiziqlar</b> deb ataladi.</div>
<p>To'g'ri chiziqlarning perpendikulyarligi maxsus belgi bilan yoziladi: $a \perp b$. Bu yozuv shunday o'qiladi: <i>"a to'g'ri chiziq b to'g'ri chiziqqa perpendikulyar"</i>. Perpendikulyarlik o'zaro munosabat: agar $a \perp b$ bo'lsa, albatta $b \perp a$ ham bo'ladi, shuning uchun ko'pincha "a va b o'zaro perpendikulyar" deyiladi.</p>
<p>Chizmada to'g'ri burchak yoy bilan emas, balki burchak ichiga chizilgan <b>kichik kvadratcha</b> bilan belgilanadi. Bu belgini ko'rsangiz, o'lchamasdan ham burchak $90^\circ$ ekanini bilasiz.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Bir-biriga perpendikulyar a va b to'g'ri chiziqlar O nuqtada kesishadi; to'g'ri burchak kichik kvadrat bilan belgilangan">
<line x1="2.66" y1="221.82" x2="397.34" y2="78.18" stroke="currentColor" stroke-width="2.5"/><line x1="246.17" y1="276.86" x2="153.83" y2="23.14" stroke="var(--blue2)" stroke-width="2.5"/><path d="M216.91,143.84 L210.75,126.93 L193.84,133.09" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M193.84,133.09 L176.93,139.25 L183.09,156.16" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-opacity="0.6"/><path d="M183.09,156.16 L189.25,173.07 L206.16,166.91" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-opacity="0.6"/><path d="M206.16,166.91 L223.07,160.75 L216.91,143.84" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-opacity="0.6"/><circle cx="200" cy="150" r="4.5" fill="currentColor"/><text x="189.01" y="179.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text><text x="414.44" y="98.54" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="134.27" y="32.39" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">b</text><text x="470" y="110" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a ⊥ b</text><text x="470" y="140" fill="currentColor" font-size="17"  text-anchor="middle">«a to'g'ri chiziq</text><text x="470" y="162" fill="currentColor" font-size="17"  text-anchor="middle">b ga perpendikulyar»</text><text x="470" y="205" fill="currentColor" font-size="17"  text-anchor="middle">4 ta burchak:</text><text x="470" y="228" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">har biri 90°</text>
</svg><figcaption>Perpendikulyar to'g'ri chiziqlar qiya ham bo'lishi mumkin. To'g'ri burchak kichik kvadratcha bilan belgilanadi.</figcaption></figure>
<p>Hayotda perpendikulyarlarni har qadamda ko'ramiz: daftar katakchalarining chiziqlari, deraza romining tomonlari, xona devori bilan pol, chorrahada kesishgan ko'chalar, shaxmat taxtasining chiziqlari. Qishda tarnovdan yerga tik osilib turgan muz sumalaklari ham yer sirtiga perpendikulyar joylashadi.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> "Perpendikulyar" so'zi lotincha <i>perpendiculum</i> — "shoqul" (ipga osilgan tosh yoki yuk) so'zidan kelib chiqqan. Ipga osilgan yuk doim yerga tik — gorizontal sirtga perpendikulyar yo'nalishda tortiladi. Quruvchilar ming yillardan beri devorning tikligini aynan shoqul bilan tekshiradi.</div>
<p>Perpendikulyarlik faqat to'g'ri chiziqlar uchun emas, ularning qismlari — <b>kesmalar va nurlar</b> uchun ham ishlatiladi. Agar ikki kesma (yoki nur) perpendikulyar to'g'ri chiziqlarda yotsa, ular ham perpendikulyar deyiladi. Masalan, kvadrat va to'g'ri to'rtburchakning qo'shni tomonlari o'zaro perpendikulyar: $AB \perp BC$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Perpendikulyar" — bu "tik" yoki "vertikal" degani emas! Ikki to'g'ri chiziq qanday qiya holatda turmasin, ular orasidagi burchak $90^\circ$ bo'lsa — ular perpendikulyar. Yuqoridagi rasmda $a$ va $b$ chiziqlar qiya joylashgan, lekin $a \perp b$.</div>

<h3>Burchaklardan biri 90° bo'lsa — to'rttasi ham 90°</h3>
<div class="box rule"><b>Qoida.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan bittasi to'g'ri burchak bo'lsa, qolgan uchtasi ham to'g'ri burchak bo'ladi. Shuning uchun perpendikulyar to'g'ri chiziqlar kesishganda <b>to'rtta to'g'ri burchak</b> hosil bo'ladi.</div>
<div class="box ex"><b>1-misol.</b> $a$ va $b$ to'g'ri chiziqlar O nuqtada kesishadi va hosil bo'lgan $\angle 1 = 90^\circ$. Qolgan burchaklarni toping.
<ol class="steps">
<li>$\angle 2$ burchak $\angle 1$ ga qo'shni, shuning uchun $\angle 2 = 180^\circ - 90^\circ = 90^\circ$.</li>
<li>$\angle 3$ burchak $\angle 1$ ga vertikal, shuning uchun $\angle 3 = \angle 1 = 90^\circ$.</li>
<li>$\angle 4$ burchak $\angle 2$ ga vertikal: $\angle 4 = \angle 2 = 90^\circ$.</li>
<li>Tekshiruv: $90^\circ + 90^\circ + 90^\circ + 90^\circ = 360^\circ$.</li>
</ol>
<p><b>Javob:</b> barcha burchaklar $90^\circ$ ga teng, ya'ni $a \perp b$.</p></div>
<p>Bu qoidadan perpendikulyarlikni aniqlashning bir nechta qulay belgisi kelib chiqadi. Ikki to'g'ri chiziq perpendikulyar bo'ladi, agar:</p>
<ul>
<li>kesishishda hosil bo'lgan burchaklardan <b>bittasi</b> $90^\circ$ ga teng bo'lsa;</li>
<li>hosil bo'lgan <b>to'rtta burchak o'zaro teng</b> bo'lsa (unda har biri $360^\circ : 4 = 90^\circ$);</li>
<li>ikki <b>qo'shni burchak teng</b> bo'lsa (unda har biri $180^\circ : 2 = 90^\circ$).</li>
</ul>
<div class="box ex"><b>2-misol.</b> Ikki to'g'ri chiziq kesishganda hosil bo'lgan qo'shni burchaklar teng. Bu to'g'ri chiziqlar perpendikulyarmi?
<ol class="steps">
<li>Qo'shni burchaklar yig'indisi $180^\circ$. Ular teng bo'lsa, har biri $180^\circ : 2 = 90^\circ$.</li>
<li>Burchaklardan biri $90^\circ$ — demak, chiziqlar to'g'ri burchak ostida kesishgan.</li>
</ol>
<p><b>Javob:</b> ha, ular perpendikulyar.</p></div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon matematigi Evklid (miloddan avvalgi III asr) o'zining mashhur "Negizlar" kitobida to'g'ri burchakni xuddi shunday ta'riflagan: bir to'g'ri chiziq ikkinchisiga tushib, <i>teng qo'shni burchaklar</i> hosil qilsa, bu burchaklarning har biri to'g'ri burchak, tushgan chiziq esa perpendikulyar deyiladi. Ya'ni Evklid gradusni ishlatmasdan, faqat "qo'shni burchaklar teng" degan shart bilan perpendikulyarni aniqlagan.</div>

<h3>To'g'ri chiziqdagi nuqtadan faqat bitta perpendikulyar o'tadi</h3>
<div class="box rule"><b>Teorema.</b> To'g'ri chiziqning ixtiyoriy nuqtasidan shu to'g'ri chiziqqa yagona (faqat bitta) perpendikulyar to'g'ri chiziq o'tkazish mumkin.</div>
<p><b>Isbot.</b> AB to'g'ri chiziq va undagi O nuqta berilgan bo'lsin. Teoremada ikki narsa aytilgan: perpendikulyar <b>mavjud</b> va u <b>yagona</b>. Ikkalasini ham ko'rsatamiz.</p>
<ol>
<li><b>Mavjudligi.</b> Burchaklarni qo'yish aksiomasiga ko'ra, OB nurga uchi O nuqtada bo'lgan $90^\circ$ li $\angle COB$ ni qo'yish mumkin. Unda CO to'g'ri chiziq AB ga perpendikulyar bo'ladi.</li>
<li><b>Yagonaligi.</b> Teskarisini faraz qilamiz: O nuqtadan o'tuvchi yana bitta DO perpendikulyar mavjud bo'lsin (D nuqta C bilan bir tomonda). U holda $\angle DOB$ va $\angle COB$ ning har biri $90^\circ$ bo'lib, ikkalasi ham OB nurga bir tomondan qo'yilgan bo'lib qoladi.</li>
<li>Lekin aksiomaga ko'ra, berilgan nurga bir tomondan berilgan gradus o'lchovli burchakni <b>faqat bitta</b> qo'yish mumkin. Ziddiyat hosil bo'ldi.</li>
<li>Demak, farazimiz noto'g'ri, O nuqtadan faqat bitta perpendikulyar o'tadi. Teorema isbotlandi.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="AB to'g'ri chiziqning O nuqtasidan OC perpendikulyar o'tkazilgan; ikkinchi OD perpendikulyar bor deb faraz qilinsa ziddiyat chiqadi">
<line x1="40" y1="210" x2="520" y2="210" stroke="currentColor" stroke-width="2.5"/><line x1="280" y1="210" x2="280" y2="35" stroke="var(--blue2)" stroke-width="3"/><line x1="280" y1="210" x2="197.84" y2="55.48" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="9 6"/><path d="M300,210 L300,190 L280,190" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M342,210 A62 62 0 0 0 250.89,155.26" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="280" cy="210" r="4.5" fill="currentColor"/><circle cx="40" cy="210" r="4.5" fill="currentColor"/><circle cx="520" cy="210" r="4.5" fill="currentColor"/><text x="40" y="238" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="520" y="238" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="280" y="238" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text><text x="280" y="25" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="189.39" y="45.59" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="320" y="146.72" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">90°</text><text x="118" y="120" fill="currentColor" font-size="17"  text-anchor="middle">faraz: ∠DOB ham 90°?</text><text x="430" y="80" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">∠COB = 90°</text><text x="430" y="108" fill="currentColor" font-size="17"  text-anchor="middle">Bitta OB nurga bir tomonda</text><text x="430" y="130" fill="currentColor" font-size="17"  text-anchor="middle">90° li ikki burchak qo'yib</text><text x="430" y="152" fill="currentColor" font-size="17"  text-anchor="middle">bo'lmaydi — ziddiyat!</text>
</svg><figcaption>Teskarisini faraz qilamiz: OD ham perpendikulyar. U holda OB nurga 90° li ikki xil burchak qo'yilgan bo'lardi — bu aksiomaga zid.</figcaption></figure>

<h3>Teskarisini faraz qilib isbotlash — "aksincha bo'lsa nima bo'lardi?"</h3>
<p>Yuqoridagi isbotda biz matematikaning eng kuchli usullaridan birini qo'lladik. Uning nomi — <b>teskarisini faraz qilib isbotlash usuli</b> (ba'zan "ziddiyatga keltirish usuli" ham deyiladi). Bu usulda tasdiqni to'g'ridan-to'g'ri isbotlash o'rniga, "agar tasdiq noto'g'ri bo'lsa-chi?" deb so'raymiz va bu farazning bema'nilikka olib kelishini ko'rsatamiz.</p>
<div class="box rule"><b>Qoida.</b> Teskarisini faraz qilib isbotlash sxemasi (teorema: "agar A o'rinli bo'lsa, B o'rinli bo'ladi"):
<ol>
<li><b>Teskarisini faraz qilamiz:</b> shart A bajarilsin, lekin xulosa B o'rinli bo'lmasin.</li>
<li><b>Mulohaza yuritamiz:</b> oldin isbotlangan teoremalar va aksiomalarga tayanib, mantiqiy xulosalar chiqaramiz.</li>
<li><b>Ziddiyatga kelamiz:</b> biror aksioma yoki isbotlangan teoremaga zid tasdiq hosil bo'ladi.</li>
<li><b>Xulosa chiqaramiz:</b> demak, farazimiz noto'g'ri, ya'ni teorema to'g'ri.</li>
</ol></div>
<p>Bu usulni qo'llash uchun avval tasdiqqa <b>teskari tasdiqni</b> to'g'ri tuza olish kerak. Teskari tasdiq asl tasdiqni inkor qiladi:</p>
<table class="tbl">
<tr><th>Tasdiq</th><th>Teskari tasdiq</th></tr>
<tr><td>CD kesma a to'g'ri chiziqni kesib o'tadi</td><td>CD kesma a to'g'ri chiziqni kesib o'tmaydi</td></tr>
<tr><td>A va B nuqtalar a ning bir tomonida yotadi</td><td>A va B nuqtalar a ning bir tomonida yotmaydi</td></tr>
<tr><td>CD kesmaning uzunligi 15 ga teng</td><td>CD kesmaning uzunligi 15 ga teng emas</td></tr>
<tr><td>$\angle AOB$ to'g'ri burchak emas</td><td>$\angle AOB$ to'g'ri burchak</td></tr>
<tr><td>$\angle ABC &gt; \angle MNL$</td><td>$\angle ABC \le \angle MNL$</td></tr>
<tr><td>AB og'ma AC perpendikulyardan uzun</td><td>AB og'ma AC perpendikulyardan uzun emas</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$\angle ABC &gt; \angle MNL$" ning teskarisi "$\angle ABC &lt; \angle MNL$" emas! Unda tenglik holati unutiladi. To'g'ri teskari tasdiq: "$\angle ABC$ katta emas", ya'ni $\angle ABC \le \angle MNL$ (kichik <b>yoki teng</b>).</div>
<div class="box fact"><b>Hayotda.</b> Shifokor bemorning gripp emasligini shunday aniqlashi mumkin: "Faraz qilaylik, bemor gripp bo'lsin. Unda uning isitmasi baland va boshi og'rishi kerak edi. Lekin bunday alomatlar yo'q. Demak, bu gripp emas." Tergovchilar ham "alibi"ni shu usulda tekshiradi: "Agar u jinoyat joyida bo'lganida, bir vaqtning o'zida boshqa shaharda bo'la olmas edi".</div>

<h3>Perpendikulyar va og'ma: nuqtadan to'g'ri chiziqqa tushiriladigan kesmalar</h3>
<p>Endi to'g'ri chiziqda <b>yotmaydigan</b> nuqtani olaylik. $a$ to'g'ri chiziq va unda yotmaydigan A nuqta berilgan bo'lsin. A nuqtani $a$ ning biror B nuqtasi bilan tutashtiramiz.</p>
<div class="box def"><b>Ta'rif.</b> Agar AB kesma $a$ to'g'ri chiziqqa perpendikulyar bo'lsa, AB kesma <b>A nuqtadan $a$ to'g'ri chiziqqa tushirilgan perpendikulyar</b> deyiladi, B nuqta esa <b>perpendikulyarning asosi</b> deb ataladi. Agar AB kesma $a$ ga perpendikulyar bo'lmasa, u <b>og'ma</b> deb ataladi.</div>
<figure class="fig"><svg viewBox="0 0 560 270" role="img" aria-label="A nuqtadan a to'g'ri chiziqqa AB perpendikulyar (12) va AC, AD, AE og'malar (13, 15, 20) tushirilgan">
<line x1="20" y1="225" x2="540" y2="225" stroke="currentColor" stroke-width="2.5"/><line x1="250" y1="45" x2="175" y2="225" stroke="var(--red)" stroke-width="2" stroke-dasharray="8 5"/><line x1="250" y1="45" x2="385" y2="225" stroke="var(--red)" stroke-width="2" stroke-dasharray="8 5"/><line x1="250" y1="45" x2="490" y2="225" stroke="var(--red)" stroke-width="2" stroke-dasharray="8 5"/><line x1="250" y1="45" x2="250" y2="225" stroke="var(--blue2)" stroke-width="3.5"/><path d="M266,225 L266,209 L250,209" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="250" cy="45" r="4.5" fill="currentColor"/><circle cx="250" cy="225" r="4.5" fill="currentColor"/><circle cx="175" cy="225" r="4.5" fill="currentColor"/><circle cx="385" cy="225" r="4.5" fill="currentColor"/><circle cx="490" cy="225" r="4.5" fill="currentColor"/><text x="250" y="32" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="250" y="252" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="175" y="252" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="385" y="252" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="490" y="252" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">E</text><text x="530" y="215" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">a</text><text x="232" y="142" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">12</text><text x="196" y="128" fill="currentColor" font-size="17"  text-anchor="middle">13</text><text x="322" y="182" fill="currentColor" font-size="17"  text-anchor="middle">15</text><text x="400" y="98" fill="currentColor" font-size="17"  text-anchor="middle">20</text>
</svg><figcaption>AB — perpendikulyar, B — uning asosi. AC, AD, AE — og'malar. Perpendikulyar barcha og'malardan qisqa: 12 &lt; 13 &lt; 15 &lt; 20.</figcaption></figure>
<p>Rasmda A nuqtadan $a$ ga bitta perpendikulyar (AB) va uchta og'ma (AC, AD, AE) tushirilgan. Og'malarni xohlagancha ko'p — <b>cheksiz ko'p</b> o'tkazish mumkin: $a$ ning har bir nuqtasi (B dan tashqari) bitta og'ma beradi. Perpendikulyar esa yagona:</p>
<div class="box rule"><b>Teorema.</b> To'g'ri chiziqda yotmagan nuqtadan shu to'g'ri chiziqqa bittadan ortiq perpendikulyar tushirish mumkin emas.</div>
<p>Bu teoremani ham teskarisini faraz qilib isbotlash mumkin: agar A dan ikkita perpendikulyar tushsa, ular ikkalasi ham $a$ ga perpendikulyar bo'lgan ikki to'g'ri chiziq bo'ladi va A nuqtada kesishadi. Lekin keyingi bo'limda ko'ramizki, bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq kesishmaydi — ziddiyat.</p>
<div class="box tip"><b>Eslab qoling.</b> To'g'ri chiziq <b>ustidagi</b> nuqtadan perpendikulyar "o'tkaziladi", to'g'ri chiziqdan <b>tashqaridagi</b> nuqtadan esa perpendikulyar "tushiriladi". Ikkala holda ham perpendikulyar yagona.</div>

<h3>Nuqtadan to'g'ri chiziqqacha masofa — perpendikulyar uzunligi</h3>
<p>A va B nuqtalarni tutashtiruvchi eng qisqa yo'l — AB kesma. Shuning uchun AB kesmaning uzunligi A va B nuqtalar orasidagi <b>masofa</b> deb qabul qilingan. Nuqtadan to'g'ri chiziqqacha esa ko'p yo'l bor — har bir og'ma bitta yo'l. Ulardan eng qisqasi qaysi?</p>
<div class="box def"><b>Ta'rif.</b> A nuqtadan $a$ to'g'ri chiziqqacha bo'lgan <b>masofa</b> deb A nuqtadan $a$ to'g'ri chiziqqa tushirilgan perpendikulyarning uzunligiga aytiladi.</div>
<div class="box rule"><b>Qoida.</b> Bitta nuqtadan to'g'ri chiziqqa tushirilgan perpendikulyar shu nuqtadan tushirilgan istalgan og'madan qisqa. (Bu tasdiqning isboti keyingi mavzularda — uchburchaklarni o'rganganda beriladi.)</div>
<p>Yuqoridagi rasmda AB $= 12$, AC $= 13$, AD $= 15$, AE $= 20$ (bir xil birlikda). Perpendikulyar eng qisqa, og'malar perpendikulyar asosidan uzoqlashgan sari uzayib boradi. Demak, A dan $a$ gacha masofa $12$ ga teng.</p>
<div class="box ex"><b>3-misol.</b> A nuqtadan $a$ to'g'ri chiziqqa AB perpendikulyar va AC, AD og'malar tushirilgan: AB $= 6$ sm, AC $= 7{,}5$ sm, AD $= 10$ sm. a) A dan $a$ gacha masofa qancha? b) A dan $a$ ga uzunligi $5{,}5$ sm bo'lgan og'ma tushirish mumkinmi?
<ol class="steps">
<li>a) Masofa — perpendikulyarning uzunligi: $6$ sm. (Og'malar uzunligi masofa emas.)</li>
<li>b) Har qanday og'ma perpendikulyardan uzun, ya'ni $6$ sm dan uzun bo'lishi kerak.</li>
<li>$5{,}5 &lt; 6$, demak bunday og'ma bo'lmaydi.</li>
</ol>
<p><b>Javob:</b> a) $6$ sm; b) yo'q.</p></div>
<figure class="fig"><svg viewBox="0 0 560 270" role="img" aria-label="Fermer xaritasi: uydan fermaga AB kesma bo'yicha, fermadan kanalga BH perpendikulyar bo'yicha yo'l">
<path d="M20 230 Q80 222 140 230 T260 230 T380 230 T500 230 T540 230" fill="none" stroke="var(--blue2)" stroke-width="6" stroke-opacity="0.6"/><line x1="20" y1="230" x2="540" y2="230" stroke="var(--blue2)" stroke-width="2"/><line x1="130" y1="70" x2="400" y2="120" stroke="var(--red)" stroke-width="3"/><line x1="400" y1="120" x2="400" y2="230" stroke="var(--red)" stroke-width="3"/><line x1="400" y1="120" x2="300" y2="230" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="400" y1="120" x2="500" y2="230" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M414,230 L414,216 L400,216" fill="none" stroke="var(--red)" stroke-width="2"/><rect x="114" y="56" width="32" height="24" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><path d="M110 56 L130 38 L150 56" fill="none" stroke="currentColor" stroke-width="2"/><rect x="382" y="104" width="36" height="26" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="130" y="104" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A — uy</text><text x="462" y="116" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B — ferma</text><text x="80" y="260" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">Kanal</text><text x="404" y="260" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">H</text><text x="265" y="82" fill="currentColor" font-size="17"  text-anchor="middle">AB kesma</text><text x="505" y="160" fill="currentColor" font-size="17"  text-anchor="middle">BH ⊥ kanal</text>
</svg><figcaption>Uydan fermaga eng qisqa yo'l — AB kesma. Fermadan kanalga eng qisqa yo'l — BH perpendikulyar (punktir og'malar uzunroq).</figcaption></figure>
<p>Darslikdagi fermer masalasini ko'raylik. Fermer uyidan (A) fermaga (B) yo'l qurmoqchi — eng qisqa yo'l AB kesma bo'yicha. Fermadan kanalga yo'l qurmoqchi — eng qisqa yo'l fermadan kanalga tushirilgan <b>perpendikulyar</b> bo'yicha. Har qanday qiya yo'l (og'ma) uzunroq bo'ladi, demak qurilish ham qimmatroq.</p>
<div class="box fact"><b>Hayotda.</b> Futbolda 11 metrlik jarima zarbasi darvoza chizig'idan 11 m uzoqlikdagi nuqtadan beriladi. Bu "11 m" — aynan nuqtadan darvoza chizig'igacha bo'lgan masofa, ya'ni perpendikulyar uzunligi. Jarima maydonining chegarasi esa darvoza chizig'idan $16{,}5$ m masofada o'tadi.</div>
<div class="box ex"><b>4-misol.</b> Xaritada oromgohdan temiryo'lgacha tushirilgan perpendikulyarning uzunligi $2{,}7$ sm. Xarita masshtabi $1 : 10\,000$. Oromgohdan temiryo'lgacha eng qisqa masofa necha metr?
<ol class="steps">
<li>Masshtab $1 : 10\,000$ — xaritadagi $1$ sm joydagi $10\,000$ sm $= 100$ m ga mos.</li>
<li>$2{,}7 \cdot 100 = 270$ m.</li>
</ol>
<p><b>Javob:</b> $270$ m.</p></div>

<h3>Bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq kesishmaydi</h3>
<div class="box rule"><b>Teorema.</b> Bitta to'g'ri chiziqqa perpendikulyar bo'lgan ikki to'g'ri chiziq o'zaro kesishmaydi.</div>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="CD to'g'ri chiziqqa perpendikulyar AA1 va BB1 to'g'ri chiziqlar kesishmaydi">
<line x1="40" y1="150" x2="520" y2="150" stroke="currentColor" stroke-width="2.5"/><line x1="180" y1="30" x2="180" y2="270" stroke="var(--blue2)" stroke-width="2.5"/><line x1="380" y1="30" x2="380" y2="270" stroke="var(--blue2)" stroke-width="2.5"/><path d="M196,150 L196,134 L180,134" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M396,150 L396,134 L380,134" fill="none" stroke="var(--red)" stroke-width="2.5"/><circle cx="180" cy="150" r="4.5" fill="currentColor"/><circle cx="380" cy="150" r="4.5" fill="currentColor"/><text x="30" y="145" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="530" y="145" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="166" y="40" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="168" y="268" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A₁</text><text x="366" y="40" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="368" y="268" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B₁</text><text x="280" y="100" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">AA₁ ⊥ CD</text><text x="280" y="205" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">BB₁ ⊥ CD</text><text x="280" y="290" fill="currentColor" font-size="17"  text-anchor="middle">AA₁ va BB₁ hech qachon kesishmaydi</text>
</svg><figcaption>Bitta to'g'ri chiziqqa perpendikulyar bo'lgan ikki to'g'ri chiziq kesishmaydi.</figcaption></figure>
<p><b>Isbot g'oyasi.</b> $AA_1 \perp CD$ va $BB_1 \perp CD$ bo'lsin. Teskarisini faraz qilamiz: $AA_1$ va $BB_1$ qandaydir M nuqtada (masalan, CD ning yuqorisida) kesishsin. Endi chizmani xayolan CD to'g'ri chiziq bo'ylab <b>buklaymiz</b>: yuqori yarimtekislikni pastki yarimtekislik ustiga ag'daramiz.</p>
<ul>
<li>CD bo'yicha burchaklar $90^\circ$ bo'lgani uchun, CA nur $CA_1$ nurga, DB nur esa $DB_1$ nurga aniq tushadi.</li>
<li>Shuning uchun M nuqta pastki yarimtekislikdagi qandaydir $M_1$ nuqtaga tushadi va $M_1$ ham ikkala to'g'ri chiziqda yotadi.</li>
<li>Natijada M va $M_1$ nuqtalardan ikkita turli to'g'ri chiziq ($AA_1$ va $BB_1$) o'tib qoladi. Bu "ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi" aksiomasiga zid.</li>
</ul>
<p>Demak, farazimiz noto'g'ri, to'g'ri chiziqlar kesishmaydi. Kesishmaydigan to'g'ri chiziqlar <b>parallel</b> to'g'ri chiziqlar deyiladi — ular bilan keyingi bosqichlarda batafsil tanishamiz. Daftar varag'idagi vertikal chiziqlar ham bitta gorizontal chiziqqa perpendikulyar, shuning uchun ular hech qachon kesishmaydi.</p>

<h3>Perpendikulyar qanday yasaladi: go'niya, transportir, shoqul</h3>
<p>Darslikda to'g'ri chiziqning O nuqtasidan perpendikulyar o'tkazishning ikki amaliy usuli ko'rsatilgan.</p>
<p><b>1-usul. Transportir yordamida.</b></p>
<ol>
<li>Transportirning markazini O nuqtaga, asos chizig'ini berilgan to'g'ri chiziq bo'ylab qo'yamiz.</li>
<li>Shkalada $90^\circ$ belgisini topib, qarshisiga nuqta qo'yamiz.</li>
<li>Transportirni olib, O nuqtani shu nuqta bilan chizg'ich yordamida tutashtiramiz.</li>
</ol>
<p><b>2-usul. Go'niya (to'g'ri burchakli chizg'ich) yordamida.</b></p>
<ol>
<li>Go'niyaning to'g'ri burchak hosil qilgan bir tomonini berilgan to'g'ri chiziq bo'ylab qo'yamiz.</li>
<li>Go'niyani chiziq bo'ylab surib, to'g'ri burchak uchini O nuqtaga keltiramiz.</li>
<li>Go'niyaning ikkinchi tomoni bo'ylab chiziq o'tkazamiz — bu izlangan perpendikulyar.</li>
</ol>
<p>Agar nuqta to'g'ri chiziqda yotmasa, go'niyani shunday suramizki, uning ikkinchi tomoni shu nuqtadan o'tsin; keyin shu tomon bo'ylab chiziq chizamiz.</p>
<div class="box tip"><b>Eslab qoling.</b> Asbob yo'q bo'lsa ham perpendikulyar yasash mumkin: qog'oz varag'ini buklab, burma chizig'ini hosil qiling, so'ngra varaqni yana shunday buklangki, birinchi burma o'z-o'ziga tushsin. Ochganingizda ikki burma perpendikulyar bo'ladi — markaz atrofida 4 ta to'g'ri burchak hosil bo'ladi.</div>
<p>Qurilishda devor va ustunlarning tikligi (polga nisbatan perpendikulyarligi) <b>shoqul</b> bilan tekshiriladi. Hozir lazerli va elektron shoqullar ham ishlatiladi, telefondagi maxsus dasturlar ham binoning ufqqa nisbatan qanchalik tikligini aniqlab beradi. Dalada to'g'ri burchak ostidagi chiziqlarni o'tkazish uchun <b>eker</b> asbobidan foydalaniladi: u orqali bir-biriga perpendikulyar ikki yo'nalishga qarash mumkin.</p>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misrda Nil daryosi toshqinidan keyin dala chegaralarini qayta o'lchash kerak bo'lgan. Buning uchun teng oraliqlarda 12 ta tugun bog'langan arqondan foydalanilgan, degan rivoyat bor: arqonni tomonlari 3, 4 va 5 oraliqdan iborat uchburchak shaklida tortsangiz, 3 va 4 li tomonlar orasidagi burchak aniq to'g'ri burchak bo'ladi. Bu usul bugun ham quruvchilar orasida "3-4-5 qoidasi" nomi bilan ishlatiladi.</div>

<h3>Perpendikulyarlar qatnashgan burchak masalalari</h3>
<p>Perpendikulyar ko'rgan joyda $90^\circ$ ni ko'ring! Ko'p masalalar shu oddiy fikrga va burchaklarni qo'shish xossasiga (katta burchak uning ichidagi nur ajratgan burchaklar yig'indisiga teng) asoslanadi.</p>
<div class="box ex"><b>5-misol.</b> O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle BOC$ ichida yotadi va $\angle BOD = 35^\circ$. $\angle DOC$ va $\angle AOD$ ni toping.
<ol class="steps">
<li>$OC \perp AB$, demak $\angle BOC = 90^\circ$ va $\angle AOC = 90^\circ$.</li>
<li>$\angle DOC = \angle BOC - \angle BOD = 90^\circ - 35^\circ = 55^\circ$.</li>
<li>$\angle AOD = \angle AOC + \angle COD = 90^\circ + 55^\circ = 145^\circ$ (yoki $180^\circ - 35^\circ = 145^\circ$, chunki $\angle AOD$ va $\angle BOD$ qo'shni).</li>
</ol>
<p><b>Javob:</b> $\angle DOC = 55^\circ$, $\angle AOD = 145^\circ$.</p></div>
<div class="box ex"><b>6-misol (darslikdan).</b> O nuqta AE to'g'ri chiziqda yotadi, OB, OC, OD nurlar bir tomonda joylashgan va $\angle 1 = \angle 4$, $\angle 2 = \angle 3$. $CO \perp AE$ ekanini ko'rsating.
<ol class="steps">
<li>$\angle 1 = \angle 4 = \alpha$, $\angle 2 = \angle 3 = \beta$ deb belgilaymiz.</li>
<li>$\angle AOE$ yoyiq burchak: $\alpha + \beta + \beta + \alpha = 180^\circ$, ya'ni $2(\alpha + \beta) = 180^\circ$.</li>
<li>Demak, $\alpha + \beta = 90^\circ$.</li>
<li>$\angle AOC = \angle 1 + \angle 2 = \alpha + \beta = 90^\circ$, ya'ni $CO \perp AE$.</li>
</ol>
<p><b>Javob:</b> isbotlandi. Masalan, $\angle 1 = 30^\circ$ bo'lsa, $\angle 2 = 60^\circ$.</p></div>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="AE to'g'ri chiziqda O nuqta; OB, OC, OD nurlar; 1 va 4 burchaklar teng, 2 va 3 burchaklar teng">
<line x1="280" y1="220" x2="480" y2="220" stroke="currentColor" stroke-width="2.5"/><text x="498" y="226" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">E</text><line x1="280" y1="220" x2="453.21" y2="120" stroke="currentColor" stroke-width="2.5"/><text x="468.79" y="117" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><line x1="280" y1="220" x2="280" y2="20" stroke="var(--blue2)" stroke-width="3"/><text x="280" y="8" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><line x1="280" y1="220" x2="106.79" y2="120" stroke="currentColor" stroke-width="2.5"/><text x="91.21" y="117" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><line x1="280" y1="220" x2="80" y2="220" stroke="currentColor" stroke-width="2.5"/><text x="62" y="226" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><path d="M238.43,196 A48 48 0 0 0 232,220" fill="none" stroke="var(--red)" stroke-width="3"/><text x="210.45" y="207.37" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">1</text><path d="M280,172 A48 48 0 0 0 238.43,196" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="244" y="163.65" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">2</text><path d="M321.57,196 A48 48 0 0 0 280,172" fill="none" stroke="var(--blue2)" stroke-width="3"/><text x="316" y="163.65" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">3</text><path d="M328,220 A48 48 0 0 0 321.57,196" fill="none" stroke="var(--red)" stroke-width="3"/><text x="349.55" y="207.37" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">4</text><circle cx="280" cy="220" r="4.5" fill="currentColor"/><text x="280" y="246" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text>
</svg><figcaption>∠1 = ∠4 va ∠2 = ∠3 bo'lsa, CO ⊥ AE bo'ladi.</figcaption></figure>
<div class="box ex"><b>7-misol.</b> OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$ va $OB \perp OD$. $\angle AOB = 30^\circ$ bo'lsa, $\angle BOC$ va $\angle COD$ ni toping.
<ol class="steps">
<li>$\angle AOC = 90^\circ$, OB uning ichida: $\angle BOC = 90^\circ - 30^\circ = 60^\circ$.</li>
<li>$\angle BOD = 90^\circ$, OC uning ichida: $\angle COD = 90^\circ - 60^\circ = 30^\circ$.</li>
</ol>
<p><b>Javob:</b> $\angle BOC = 60^\circ$, $\angle COD = 30^\circ$. Umuman, $\angle AOB = \angle COD$ har doim bajariladi.</p></div>
<figure class="fig"><svg viewBox="0 0 560 280" role="img" aria-label="OA nur OC ga, OB nur OD ga perpendikulyar; AOB va COD burchaklar teng, har biri 30 gradus">
<line x1="140" y1="240" x2="330" y2="240" stroke="currentColor" stroke-width="2.5"/><text x="350" y="246" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><line x1="140" y1="240" x2="304.54" y2="145" stroke="currentColor" stroke-width="2.5"/><text x="321.87" y="141" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><line x1="140" y1="240" x2="140" y2="50" stroke="currentColor" stroke-width="2.5"/><text x="140" y="36" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><line x1="140" y1="240" x2="45" y2="75.46" stroke="currentColor" stroke-width="2.5"/><text x="35" y="64.13" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><path d="M195,240 A55 55 0 0 0 187.63,212.5" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M140,185 A55 55 0 0 0 112.5,192.37" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M260,240 A120 120 0 0 0 140,120" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 4"/><path d="M269.9,165 A150 150 0 0 0 65,110.1" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="2 4"/><circle cx="140" cy="240" r="4.5" fill="currentColor"/><text x="136" y="264" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text><text x="212.44" y="226.59" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">30°</text><text x="120.59" y="173.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">30°</text><text x="189" y="161.13" fill="currentColor" font-size="17"  text-anchor="middle">60°</text><text x="445" y="90" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">∠AOC = 90°</text><text x="445" y="118" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">∠BOD = 90°</text><text x="445" y="160" fill="currentColor" font-size="17"  text-anchor="middle">∠AOB = 90° − ∠BOC</text><text x="445" y="186" fill="currentColor" font-size="17"  text-anchor="middle">∠COD = 90° − ∠BOC</text><text x="445" y="222" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">⇒ ∠AOB = ∠COD</text>
</svg><figcaption>OA ⊥ OC va OB ⊥ OD bo'lsa, ∠AOB = ∠COD: ikkalasi ham 90° dan bitta ∠BOC ni ayirishdan hosil bo'ladi.</figcaption></figure>
<div class="box ex"><b>8-misol.</b> Qo'shni burchaklar $\angle AOB = 64^\circ$ va $\angle BOC = 116^\circ$. Ularning bissektrisalari orasidagi burchakni toping.
<ol class="steps">
<li>Birinchi bissektrisa $\angle AOB$ ni teng ikkiga bo'ladi: $64^\circ : 2 = 32^\circ$.</li>
<li>Ikkinchi bissektrisa: $116^\circ : 2 = 58^\circ$.</li>
<li>Bissektrisalar orasidagi burchak: $32^\circ + 58^\circ = 90^\circ$.</li>
</ol>
<p><b>Javob:</b> $90^\circ$ — qo'shni burchaklarning bissektrisalari doim perpendikulyar, chunki $\frac{180^\circ}{2} = 90^\circ$.</p></div>
<div class="box ex"><b>9-misol.</b> To'g'ri burchak $\angle AOC$ ichidan OD nur o'tkazilgan va $\angle AOD : \angle DOC = 2 : 7$. Hosil bo'lgan burchaklarni toping.
<ol class="steps">
<li>Jami $2 + 7 = 9$ qism, $90^\circ$ ni tashkil qiladi.</li>
<li>Bir qism: $90^\circ : 9 = 10^\circ$.</li>
<li>$\angle AOD = 2 \cdot 10^\circ = 20^\circ$, $\angle DOC = 7 \cdot 10^\circ = 70^\circ$.</li>
</ol>
<p><b>Javob:</b> $20^\circ$ va $70^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Masofani og'ma bo'yicha o'lchash. "Nuqtadan to'g'ri chiziqqacha masofa" deyilsa, faqat <b>perpendikulyar</b> uzunligi olinadi, istalgan kesma emas. Yana bir xato: perpendikulyar belgisi (kichik kvadrat) qo'yilmagan burchakni "ko'zga $90^\circ$ ko'rinadi" deb to'g'ri burchak hisoblash — burchakni faqat shartdagi ma'lumot yoki o'lchash orqali bilamiz.</div>

<h3>Xulosa</h3>
<ul>
<li>To'g'ri burchak ostida kesishuvchi to'g'ri chiziqlar <b>perpendikulyar</b> deyiladi: $a \perp b$. Chizmada to'g'ri burchak kichik kvadrat bilan belgilanadi.</li>
<li>Kesishishda bitta burchak $90^\circ$ bo'lsa, to'rttasi ham $90^\circ$. To'rt burchak teng yoki qo'shni burchaklar teng bo'lsa ham chiziqlar perpendikulyar.</li>
<li>To'g'ri chiziqdagi nuqtadan unga <b>yagona</b> perpendikulyar o'tadi; to'g'ri chiziqdan tashqaridagi nuqtadan ham <b>yagona</b> perpendikulyar tushadi, og'malar esa cheksiz ko'p.</li>
<li>Nuqtadan to'g'ri chiziqqacha <b>masofa</b> — perpendikulyar uzunligi; perpendikulyar istalgan og'madan qisqa.</li>
<li>Bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq kesishmaydi.</li>
<li><b>Teskarisini faraz qilib isbotlash</b>: teskarisini faraz qilamiz → mulohaza yuritamiz → ziddiyatga kelamiz → teorema to'g'ri.</li>
<li>Perpendikulyar go'niya, transportir, qog'oz buklash yoki shoqul yordamida yasaladi va tekshiriladi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$a \perp b$. Kesishishda hosil bo'lgan burchaklardan biri necha gradus? To'rttala burchakning yig'indisi-chi?`,
      steps: String.raw`<ol class="steps"><li>Perpendikulyar to'g'ri chiziqlar to'g'ri burchak ostida kesishadi, demak har bir burchak $90^\circ$.</li><li>Yig'indi: $4 \cdot 90^\circ = 360^\circ$.</li></ol>`,
      a: String.raw`$90^\circ$; $360^\circ$`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq O nuqtada kesishadi va $\angle 1 = 90^\circ$. Qolgan uchta burchak ham $90^\circ$ ekanini asoslang.`,
      steps: String.raw`<ol class="steps"><li>$\angle 2$ — $\angle 1$ ga qo'shni: $\angle 2 = 180^\circ - 90^\circ = 90^\circ$.</li><li>$\angle 3$ — $\angle 1$ ga vertikal: $\angle 3 = 90^\circ$.</li><li>$\angle 4$ — $\angle 2$ ga vertikal: $\angle 4 = 90^\circ$.</li></ol><p>Demak, to'g'ri chiziqlar perpendikulyar.</p>`,
      a: String.raw`Barcha burchaklar $90^\circ$`
    },
    {
      q: String.raw`Daftaringizda chizing: $a$ to'g'ri chiziq va unda O nuqta. Go'niya yordamida O nuqtadan $a$ ga perpendikulyar o'tkazing, so'ngra transportir bilan tekshiring.`,
      steps: String.raw`<ol class="steps"><li>Go'niyaning to'g'ri burchak tomonlaridan birini $a$ bo'ylab qo'ying.</li><li>Go'niyani surib, to'g'ri burchak uchini O ga keltiring.</li><li>Ikkinchi tomon bo'ylab chiziq o'tkazing va uni $b$ deb belgilang; burchakka kichik kvadrat chizing.</li><li>Tekshiruv: transportir markazini O ga, asosini $a$ bo'ylab qo'ying — $b$ chiziq $90^\circ$ belgisidan o'tishi kerak.</li></ol>`,
      a: String.raw`$b \perp a$, burchak $90^\circ$`
    },
    {
      q: String.raw`O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle BOC$ ichida va $\angle BOD = 35^\circ$. $\angle DOC$ va $\angle AOD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle BOC = \angle AOC = 90^\circ$.</li><li>$\angle DOC = 90^\circ - 35^\circ = 55^\circ$.</li><li>$\angle AOD = 90^\circ + 55^\circ = 145^\circ$ (tekshiruv: $180^\circ - 35^\circ = 145^\circ$).</li></ol>`,
      a: String.raw`$55^\circ$; $145^\circ$`
    },
    {
      q: String.raw`To'g'ri burchak $\angle AOC$ ichidan OD nur o'tkazilgan va $\angle AOD : \angle DOC = 2 : 7$. Bu burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>$2 + 7 = 9$ qism $= 90^\circ$.</li><li>Bir qism $= 90^\circ : 9 = 10^\circ$.</li><li>$\angle AOD = 20^\circ$, $\angle DOC = 70^\circ$.</li></ol>`,
      a: String.raw`$20^\circ$ va $70^\circ$`
    },
    {
      q: String.raw`O nuqta AE to'g'ri chiziqda, OB, OC, OD nurlar bir tomonda (A dan E ga qarab shu tartibda) joylashgan. $\angle AOB = \angle DOE$, $\angle BOC = \angle COD$ va $\angle AOB = 25^\circ$. $\angle BOC$ ni toping. $CO \perp AE$ bo'ladimi?`,
      steps: String.raw`<ol class="steps"><li>$\angle AOB + \angle BOC + \angle COD + \angle DOE = 180^\circ$.</li><li>$25^\circ + x + x + 25^\circ = 180^\circ$, $2x = 130^\circ$, $x = 65^\circ$.</li><li>$\angle AOC = 25^\circ + 65^\circ = 90^\circ$, demak $CO \perp AE$.</li></ol>`,
      a: String.raw`$\angle BOC = 65^\circ$; ha, $CO \perp AE$`
    },
    {
      q: String.raw`OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$, $\angle AOB = 28^\circ$. $\angle BOC$ va $\angle COD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle BOC = \angle AOC - \angle AOB = 90^\circ - 28^\circ = 62^\circ$.</li><li>$\angle COD = \angle BOD - \angle BOC = 90^\circ - 62^\circ = 28^\circ$.</li></ol><p>Ko'ramizki, $\angle COD = \angle AOB$.</p>`,
      a: String.raw`$62^\circ$; $28^\circ$`
    },
    {
      q: String.raw`Qo'shni burchaklar $64^\circ$ va $116^\circ$. Ularning bissektrisalari orasidagi burchakni toping. Bissektrisalar perpendikulyarmi?`,
      steps: String.raw`<ol class="steps"><li>$64^\circ : 2 = 32^\circ$, $116^\circ : 2 = 58^\circ$.</li><li>$32^\circ + 58^\circ = 90^\circ$.</li><li>Umuman: $\frac{\alpha}{2} + \frac{180^\circ - \alpha}{2} = 90^\circ$ — har doim perpendikulyar.</li></ol>`,
      a: String.raw`$90^\circ$; ha`
    },
    {
      q: String.raw`A nuqtadan $a$ to'g'ri chiziqqa AB perpendikulyar va AC, AD og'malar tushirilgan: AB $= 6$ sm, AC $= 7{,}5$ sm, AD $= 10$ sm. a) A dan $a$ gacha masofa qancha? b) $5{,}5$ sm li og'ma bo'lishi mumkinmi?`,
      steps: String.raw`<ol class="steps"><li>a) Masofa — perpendikulyar uzunligi: $6$ sm.</li><li>b) Og'ma perpendikulyardan uzun bo'ladi, $5{,}5 &lt; 6$ — mumkin emas.</li></ol>`,
      a: String.raw`a) $6$ sm; b) yo'q`
    },
    {
      q: String.raw`Xaritada oromgohdan temiryo'lgacha tushirilgan perpendikulyar $2{,}7$ sm. Masshtab $1 : 10\,000$. Eng qisqa masofa necha metr?`,
      steps: String.raw`<ol class="steps"><li>$1$ sm xaritada $= 10\,000$ sm $= 100$ m joyda.</li><li>$2{,}7 \cdot 100 = 270$ m.</li></ol>`,
      a: String.raw`$270$ m`
    },
    {
      q: String.raw`Tasdiqlarga teskari tasdiqlarni tuzing: a) "AB kesma $a$ to'g'ri chiziqni kesib o'tadi"; b) "$\angle AOB$ to'g'ri burchak emas"; c) "$\angle ABC &gt; \angle MNL$".`,
      steps: String.raw`<ol class="steps"><li>a) AB kesma $a$ ni kesib o'tmaydi.</li><li>b) $\angle AOB$ — to'g'ri burchak.</li><li>c) $\angle ABC$ katta emas, ya'ni $\angle ABC \le \angle MNL$ (tenglikni unutmang!).</li></ol>`,
      a: String.raw`a) kesib o'tmaydi; b) to'g'ri burchak; c) $\angle ABC \le \angle MNL$`
    },
    {
      q: String.raw`Daftaringizda chizing: $a$ to'g'ri chiziqda A, B, C nuqtalarni belgilang va har biri orqali $a$ ga perpendikulyar o'tkazing (transportir yoki go'niya bilan). Bu perpendikulyarlar kesishadimi? Nega?`,
      steps: String.raw`<ol class="steps"><li>Har bir nuqtada $90^\circ$ ni o'lchab, uchta to'g'ri chiziq o'tkazamiz.</li><li>Ularning har biri $a$ ga perpendikulyar.</li><li>Teorema: bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq kesishmaydi. Demak, hech qaysi ikkitasi kesishmaydi.</li></ol><p>Chizmangizda ular daftar katakchalarining vertikal chiziqlari kabi "yonma-yon" ketishi kerak.</p>`,
      a: String.raw`Kesishmaydi`
    }
  ],
  homework: [
    { q: String.raw`$a \perp b$. Ular kesishganda hosil bo'lgan burchaklardan biri necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`$a \perp b$. Kesishishda hosil bo'lgan to'rtta burchakning yig'indisi necha gradus?`, a: ["360", "360°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda burchaklardan biri $90^\circ$ chiqdi. Hosil bo'lgan burchaklarning nechtasi to'g'ri burchak?`, a: ["4", "to'rtta", "tortta"] },
    { q: String.raw`To'g'ri chiziqda yotgan nuqtadan shu to'g'ri chiziqqa nechta perpendikulyar to'g'ri chiziq o'tkazish mumkin?`, a: ["1", "bitta", "yagona"] },
    { q: String.raw`To'g'ri chiziqda yotmagan nuqtadan shu to'g'ri chiziqqa nechta perpendikulyar tushirish mumkin?`, a: ["1", "bitta", "yagona"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda to'rtta teng burchak hosil bo'ldi. Har bir burchak necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda burchaklardan biri $89^\circ$ ga teng. Bu to'g'ri chiziqlar perpendikulyarmi? (ha/yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikki qo'shni burchak o'zaro teng. Bu to'g'ri chiziqlar perpendikulyarmi? (ha/yo'q)`, a: ["ha"] },
    { q: String.raw`To'g'ri burchakka vertikal bo'lgan burchak necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle BOC$ ichida va $\angle BOD = 35^\circ$. $\angle DOC$ necha gradus?`, a: ["55", "55°"] },
    { q: String.raw`O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle BOC$ ichida va $\angle BOD = 35^\circ$. $\angle AOD$ necha gradus?`, a: ["145", "145°"], hint: String.raw`$\angle AOD$ va $\angle BOD$ — qo'shni burchaklar.` },
    { q: String.raw`O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle AOC$ ichida va $\angle AOD = 72^\circ$. $\angle DOC$ necha gradus?`, a: ["18", "18°"] },
    { q: String.raw`O nuqta AB to'g'ri chiziqda yotadi, $OC \perp AB$. OD nur $\angle AOC$ ichida va $\angle DOB = 130^\circ$. $\angle DOC$ necha gradus?`, a: ["40", "40°"], hint: String.raw`$\angle DOB = \angle DOC + \angle COB$.` },
    { q: String.raw`To'g'ri burchak $\angle AOC$ ichidan OD nur o'tkazilgan va $\angle AOD$ burchak $\angle DOC$ dan 4 marta katta. $\angle AOD$ necha gradus?`, a: ["72", "72°"], hint: String.raw`$\angle DOC = x$ desak, $x + 4x = 90^\circ$.` },
    { q: String.raw`To'g'ri burchak ichidan o'tkazilgan nur uni $2 : 3$ nisbatda bo'ladi. Hosil bo'lgan burchaklarning kattasi necha gradus?`, a: ["54", "54°"] },
    { q: String.raw`To'g'ri burchak ichidan o'tkazilgan nur uni ikki burchakka ajratdi, ularning ayirmasi $20^\circ$. Kattaroq burchak necha gradus?`, a: ["55", "55°"] },
    { q: String.raw`To'g'ri burchakning bissektrisasi uning tomoni bilan necha gradusli burchak hosil qiladi?`, a: ["45", "45°"] },
    { q: String.raw`OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$ va $\angle AOB = 25^\circ$. $\angle COD$ necha gradus?`, a: ["25", "25°"] },
    { q: String.raw`OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$ va $\angle AOB = 25^\circ$. $\angle BOC$ necha gradus?`, a: ["65", "65°"] },
    { q: String.raw`OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$ va $\angle AOB = 25^\circ$. $\angle AOD$ necha gradus?`, a: ["115", "115°"] },
    { q: String.raw`O nuqta AE to'g'ri chiziqda, OB, OC, OD nurlar bir tomonda shu tartibda joylashgan. $\angle AOB = \angle DOE = 32^\circ$ va $\angle BOC = \angle COD$. $\angle BOC$ necha gradus?`, a: ["58", "58°"] },
    { q: String.raw`O nuqta AE to'g'ri chiziqda, OB, OC, OD nurlar bir tomonda shu tartibda joylashgan. $\angle AOB = \angle DOE = 32^\circ$ va $\angle BOC = \angle COD$. $\angle BOD$ necha gradus?`, a: ["116", "116°"] },
    { q: String.raw`Qo'shni burchaklar $70^\circ$ va $110^\circ$. Ularning bissektrisalari orasidagi burchak necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`A nuqtadan $a$ to'g'ri chiziqqa uzunligi 7 sm bo'lgan perpendikulyar va uzunliklari 9 sm hamda 12 sm bo'lgan og'malar tushirilgan. A nuqtadan $a$ gacha masofa necha santimetr?`, a: ["7", "7sm"] },
    { q: String.raw`A nuqtadan $a$ to'g'ri chiziqqa uzunliklari 10 sm, 8 sm va 13 sm bo'lgan og'malar tushirilgan. A dan $a$ ga tushirilgan perpendikulyarning uzunligi 9 sm bo'lishi mumkinmi? (ha/yo'q)`, a: ["yo'q", "yoq"], hint: String.raw`Perpendikulyar har bir og'madan qisqa bo'lishi kerak.` },
    { q: String.raw`A nuqtadan $a$ to'g'ri chiziqqacha masofa 5 sm. A dan $a$ ga uzunligi 4 sm bo'lgan kesma tushirish mumkinmi? (ha/yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$a \perp c$ va $b \perp c$ ($a$ va $b$ — turli to'g'ri chiziqlar). $a$ va $b$ to'g'ri chiziqlar kesishadimi? (ha/yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$a$ to'g'ri chiziqda 5 ta nuqta belgilanib, har biri orqali $a$ ga perpendikulyar to'g'ri chiziq o'tkazildi. Bu perpendikulyarlar o'zaro nechta nuqtada kesishadi?`, a: ["0", "nol", "hech"] },
    { q: String.raw`Uchta to'g'ri chiziq O nuqtada kesishadi: $a \perp b$, $c$ to'g'ri chiziq esa $a$ bilan $40^\circ$ li burchak hosil qiladi. $c$ va $b$ orasidagi o'tkir burchak necha gradus?`, a: ["50", "50°"] },
    { q: String.raw`Uydan to'g'ri yo'lgacha tushirilgan perpendikulyar bo'yicha so'qmoq 120 m, eski qiya yo'lak esa 200 m. Bola har kuni uydan yo'lgacha borib-keladi (ikki marta yuradi). Yangi so'qmoqdan yursa, bir kunda necha metr kam yuradi?`, a: ["160", "160m"] },
    { q: String.raw`Futbolda 11 metrlik jarima nuqtasi darvoza chizig'idan 11 m masofada, jarima maydonining chegarasi esa darvoza chizig'idan $16{,}5$ m masofada joylashgan. Jarima nuqtasidan shu chegara chizig'igacha masofa necha metr? (O'nli kasrni vergul bilan yozing.)`, a: ["5,5", "5.5", "5,5m"] },
    { q: String.raw`Xaritada oromgohdan temiryo'lgacha tushirilgan perpendikulyar $3{,}5$ sm. Masshtab $1 : 10\,000$. Joydagi eng qisqa masofa necha metr?`, a: ["350", "350m"] },
    { q: String.raw`Masshtabi $1 : 2000$ bo'lgan xaritada daraxtdan ariqqacha tushirilgan perpendikulyar 4 sm. Joyda daraxtdan ariqqacha masofa necha metr?`, a: ["80", "80m"] },
    { q: String.raw`Usta devor bilan pol orasidagi burchakni o'lchab, $88^\circ$ topdi. Devor perpendikulyar holatdan necha gradusga og'gan?`, a: ["2", "2°"] },
    { q: String.raw`Ikki ko'cha chorrahada perpendikulyar kesishadi. Shu chorrahadan o'tgan uchinchi ko'cha birinchi ko'cha bilan $25^\circ$ li burchak hosil qiladi. U ikkinchi ko'cha bilan necha gradusli o'tkir burchak hosil qiladi?`, a: ["65", "65°"] },
    { q: String.raw`Kompasda shimoli-sharq va janubi-sharq yo'nalishlari orasidagi burchak necha gradus?`, a: ["90", "90°"], hint: String.raw`Shimol va sharq orasidagi burchak $90^\circ$; shimoli-sharq uning o'rtasida.` },
    { q: String.raw`Soat 3:00 da soat millari perpendikulyar. Shundan keyin millar qaysi butun soatda (soat 4:00, 5:00, … 12:00 lardan) yana perpendikulyar bo'ladi? Faqat soat raqamini yozing.`, a: ["9", "9:00", "21:00"] },
    { q: String.raw`Qog'oz varag'i ikki marta buklandi: avval ixtiyoriy chiziq bo'yicha, so'ng birinchi burma o'z-o'ziga tushadigan qilib. Varaq ochilganda burmalar kesishgan nuqta atrofida nechta to'g'ri burchak hosil bo'ladi?`, a: ["4", "to'rtta", "tortta"] },
    { q: String.raw`Ikki ferma kanalning bir tomonida joylashgan. Birinchi fermadan kanalgacha masofa $1{,}2$ km, ikkinchisidan $0{,}75$ km. Ikkinchi ferma kanalga necha kilometr yaqinroq? (O'nli kasrni vergul bilan yozing.)`, a: ["0,45", "0.45", "0,45km"] },
    { q: String.raw`★ Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri qolgan uchtasi yig'indisining $\frac{1}{3}$ qismiga teng. Shu burchak necha gradus?`, a: ["90", "90°"], hint: String.raw`Burchakni $x$ desak, qolgan uchtasi $360^\circ - x$.` },
    { q: String.raw`★ OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$ va $\angle AOD = 150^\circ$. $\angle BOC$ necha gradus?`, a: ["30", "30°"], hint: String.raw`Avval $\angle COD = \angle AOD - \angle AOC$ ni toping.` },
    { q: String.raw`★ $\angle AOB = 50^\circ$ va $\angle BOC = 130^\circ$ — qo'shni burchaklar. OK — $\angle AOB$ ning bissektrisasi, OM nur $\angle BOC$ ichida va $OM \perp OB$. $\angle KOM$ necha gradus?`, a: ["115", "115°"] },
    { q: String.raw`★ Soat 12:00 dan 24:00 gacha (12 soat ichida) soatning soat va minut millari necha marta o'zaro perpendikulyar bo'ladi?`, a: ["22", "22marta"], hint: String.raw`Minut mili soat milini har $\frac{12}{11}$ soatda bir marta "quvib o'tadi"; har aylanishda millar ikki marta perpendikulyar bo'ladi.` }
  ],
  test: [
    {
      q: String.raw`Perpendikulyar to'g'ri chiziqlar kesishganda qanday burchaklar hosil bo'ladi?`,
      o: [String.raw`$90^\circ$ li burchaklar`, String.raw`$45^\circ$ li burchaklar`, String.raw`$180^\circ$ li burchaklar`, String.raw`ikkita o'tkir va ikkita o'tmas burchak`],
      c: 0,
      e: String.raw`Ta'rifga ko'ra perpendikulyar to'g'ri chiziqlar to'g'ri burchak ostida kesishadi va to'rtta $90^\circ$ li burchak hosil bo'ladi.`
    },
    {
      q: String.raw`"$a \perp b$" yozuvi qanday o'qiladi?`,
      o: [String.raw`a to'g'ri chiziq b ga parallel`, String.raw`a to'g'ri chiziq b to'g'ri chiziqqa perpendikulyar`, String.raw`a va b kesishmaydi`, String.raw`a burchak b burchakka teng`],
      c: 1,
      e: String.raw`$\perp$ — perpendikulyarlik belgisi.`
    },
    {
      q: String.raw`To'g'ri chiziqning bitta nuqtasidan shu to'g'ri chiziqqa nechta perpendikulyar to'g'ri chiziq o'tkazish mumkin?`,
      o: [String.raw`2 ta`, String.raw`cheksiz ko'p`, String.raw`faqat bitta`, String.raw`birorta ham`],
      c: 2,
      e: String.raw`Teoremaga ko'ra perpendikulyar mavjud va yagona. Cheksiz ko'p — og'malar soni.`
    },
    {
      q: String.raw`Nuqtadan to'g'ri chiziqqacha masofa deb nimaga aytiladi?`,
      o: [String.raw`shu nuqtadan tushirilgan eng uzun og'maga`, String.raw`istalgan og'maning uzunligiga`, String.raw`og'malar uzunliklarining o'rta qiymatiga`, String.raw`shu nuqtadan tushirilgan perpendikulyar uzunligiga`],
      c: 3,
      e: String.raw`Masofa — perpendikulyar uzunligi; u istalgan og'madan qisqa.`
    },
    {
      q: String.raw`O nuqta AB to'g'ri chiziqda, $OC \perp AB$, OD nur $\angle AOC$ ichida va $\angle AOD = 40^\circ$. $\angle DOC$ nechaga teng?`,
      o: [String.raw`$40^\circ$`, String.raw`$140^\circ$`, String.raw`$50^\circ$`, String.raw`$130^\circ$`],
      c: 2,
      e: String.raw`$\angle DOC = 90^\circ - 40^\circ = 50^\circ$. $140^\circ$ — bu $\angle DOB$.`
    },
    {
      q: String.raw`A nuqtadan $a$ to'g'ri chiziqqa uzunliklari 8 sm va 10 sm bo'lgan og'malar tushirilgan. A dan $a$ ga tushirilgan perpendikulyarning uzunligi qaysi bo'lishi mumkin?`,
      o: [String.raw`9 sm`, String.raw`6 sm`, String.raw`8 sm`, String.raw`12 sm`],
      c: 1,
      e: String.raw`Perpendikulyar har bir og'madan qisqa, ya'ni 8 sm dan qisqa bo'lishi kerak. Faqat 6 sm mos.`
    },
    {
      q: String.raw`To'g'ri burchak ichidan o'tkazilgan nur uni $1 : 5$ nisbatda bo'ladi. Kichik burchak nechaga teng?`,
      o: [String.raw`$18^\circ$`, String.raw`$15^\circ$`, String.raw`$75^\circ$`, String.raw`$30^\circ$`],
      c: 1,
      e: String.raw`$1 + 5 = 6$ qism, $90^\circ : 6 = 15^\circ$. $18^\circ$ — $90^\circ$ ni 5 ga bo'lish xatosi.`
    },
    {
      q: String.raw`Masshtabi $1 : 20\,000$ bo'lgan xaritada qishloqdan avtomagistralgacha tushirilgan perpendikulyar $1{,}5$ sm. Qishloqdan magistralgacha eng qisqa masofa qancha?`,
      o: [String.raw`30 m`, String.raw`3000 m`, String.raw`150 m`, String.raw`300 m`],
      c: 3,
      e: String.raw`$1$ sm $= 20\,000$ sm $= 200$ m. $1{,}5 \cdot 200 = 300$ m.`
    },
    {
      q: String.raw`Uydan yo'lgacha perpendikulyar bo'yicha 150 m, qiya so'qmoq bo'yicha esa 250 m. Perpendikulyar bo'yicha yurilsa, yo'l necha metrga qisqaradi?`,
      o: [String.raw`400 m`, String.raw`250 m`, String.raw`100 m`, String.raw`150 m`],
      c: 2,
      e: String.raw`$250 - 150 = 100$ m. Perpendikulyar — eng qisqa yo'l.`
    },
    {
      q: String.raw`OA, OB, OC, OD nurlar shu tartibda joylashgan, $OA \perp OC$, $OB \perp OD$ va $\angle AOD = 160^\circ$. $\angle BOC$ nechaga teng?`,
      o: [String.raw`$70^\circ$`, String.raw`$20^\circ$`, String.raw`$160^\circ$`, String.raw`$110^\circ$`],
      c: 1,
      e: String.raw`$\angle COD = 160^\circ - 90^\circ = 70^\circ$, $\angle BOC = 90^\circ - 70^\circ = 20^\circ$.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Perpendikulyar to'g'ri chiziqlar\" mavzusi (6.1–6.2: perpendikulyar, og'ma, masofa, teskarisini faraz qilib isbotlash usuli), 53–60-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — to'g'ri burchak va perpendikulyar ta'rifi.",
    "A. V. Pogorelov. \"Geometriya. 7–9\". Moskva: Prosveshchenie.",
    "L. S. Atanasyan va boshq. \"Geometriya. 7–9\". Moskva: Prosveshchenie.",
    "Encyclopaedia Britannica: \"Perpendicular\" va \"Euclid\" maqolalari."
  ]
};
