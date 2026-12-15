// 35-dars: Doira va aylana elementlari
export default {
  n: 35,
  title: "Doira va aylana elementlari",
  book: "M6-1, 129",
  goals: [
    "Bu darsdan keyin siz aylana va doirani farqlay olasiz: aylana — chiziq, doira — u bilan chegaralangan tekislik bo'lagi.",
    "Bu darsdan keyin siz aylananing markazi, radiusi, diametri, vatari va yoyini chizmada topib, to'g'ri nomlay olasiz.",
    "Bu darsdan keyin siz $d = 2r$ va $r = d : 2$ formulalari yordamida radiusdan diametrni va diametrdan radiusni topa olasiz.",
    "Bu darsdan keyin siz yarim doira va chorak doirani tanib, ularning chegarasi nimalardan iboratligini ayta olasiz.",
    "Bu darsdan keyin siz nuqtaning aylanaga nisbatan joylashuvini aniqlab, doiralarga doir hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Doira hamma joyda: g'ildirakdan soatgacha</h3>
<p>Atrofingizga bir qarang: velosiped g'ildiragi, devor soati, likopcha, tanga, piyolaning og'zi, quduq qopqog'i, quyosh va oyning ko'rinishi... Bularning barchasida bitta shakl takrorlanadi — <b>doira</b>. Odamlar g'ildirakni bundan bir necha ming yil oldin ixtiro qilgan va u hanuzgacha eng muhim ixtirolardan biri bo'lib qolmoqda. Nega g'ildirak aynan doira shaklida? Chunki doiraning chetidagi har bir nuqta markazdan <b>bir xil masofada</b> joylashgan. Shu sababli g'ildirak aylanganda o'q (markaz) yerdan doimo bir xil balandlikda turadi va arava silkinmaydi.</p>
<p>Bugungi darsdan boshlab biz yangi bosqichni — <b>doira, hajm va fazoviy jismlar</b> bosqichini boshlaymiz. Birinchi qadam — doira va aylananing "tilini" o'rganish: ularning qismlari qanday nomlanadi, qanday chiziladi va qanday o'lchanadi. Keyingi darslarda aylananing uzunligini va doiraning yuzini hisoblaymiz, bunda bugungi atamalar — <b>radius</b> va <b>diametr</b> — har qadamda kerak bo'ladi.</p>
<div class="box fact"><b>Hayotda.</b> Quduqlarning qopqog'i ham ko'pincha doira shaklida qilinadi. Sababi: doira shaklidagi qopqoqni qanday burmang, u quduq teshigiga tushib ketmaydi — uning har qanday kesimi diametrdan oshmaydi. Kvadrat qopqoq esa diagonal bo'ylab qiyshaytirilsa, teshikdan tushib ketishi mumkin.</div>

<h3>Aylana — chiziq, doira — tekislik bo'lagi</h3>
<p>Kundalik nutqda "doira" va "aylana" so'zlari ko'pincha aralashtirib yuboriladi. Matematikada esa ular <b>har xil</b> tushunchalar. Tasavvur qiling: siz qog'ozga sirkul bilan yopiq egri chiziq chizdingiz. Bu chiziqning o'zi — <b>aylana</b>. Endi shu chiziq bilan o'ralgan ichki qismni rangli qalam bilan bo'yab chiqing. Chiziq va bo'yalgan ichki qism birgalikda — <b>doira</b>.</p>
<div class="box def"><b>Ta'rif.</b> Tekislikda berilgan nuqtadan bir xil masofada yotuvchi barcha nuqtalardan iborat yopiq chiziq <b>aylana</b> deyiladi. Berilgan nuqta aylananing <b>markazi</b> deyiladi.</div>
<div class="box def"><b>Ta'rif.</b> Aylana va u bilan chegaralangan tekislik bo'lagi birgalikda <b>doira</b> deyiladi. Doiraning chegarasi — aylana.</div>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="Chapda faqat chiziqdan iborat aylana, o'ngda ichi bo'yalgan doira"><circle cx="140" cy="115" r="90" fill="none" stroke="var(--blue2)" stroke-width="4"/><circle cx="140" cy="115" r="4" fill="currentColor"/><text x="150" y="110" fill="currentColor" font-size="16">O</text><text x="140" y="230" fill="currentColor" font-size="17" text-anchor="middle">Aylana — faqat chiziq</text><circle cx="420" cy="115" r="90" fill="var(--soft)" stroke="var(--blue2)" stroke-width="4"/><circle cx="420" cy="115" r="4" fill="currentColor"/><text x="430" y="110" fill="currentColor" font-size="16">O</text><text x="420" y="230" fill="currentColor" font-size="17" text-anchor="middle">Doira — chiziq va ichki qism</text></svg><figcaption>Aylana — "hoshiya", doira — hoshiyasi bilan birga "rasm". Uzuk aylanaga, tanga esa doiraga o'xshaydi.</figcaption></figure>
<p>Buni eslab qolishning oson yo'li: <b>uzuk</b> — aylanaga, <b>tanga</b> — doiraga o'xshaydi. Velosiped g'ildiragining shinasi aylana bo'ylab cho'zilgan, likopcha esa doira shaklida. Darslikda ta'kidlanganidek, doiraning <b>perimetri</b> (chegarasining uzunligi) — aylananing uzunligiga teng. Doiraning <b>yuzi</b> haqida gapirish mumkin, aylananing yuzi haqida esa gapirib bo'lmaydi — chunki aylana bu chiziq, uning faqat uzunligi bor.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Aylananing yuzi" deyish noto'g'ri. Yuz — tekislik bo'lagiga tegishli, shuning uchun to'g'ri ibora: "doiraning yuzi". Uzunlik esa chiziqqa tegishli: "aylananing uzunligi" yoki "doiraning perimetri".</div>

<h3>Aylanani qanday chizamiz: sirkul, igna va ip</h3>
<p>Aylanani qo'lda "ko'z bilan" chizish juda qiyin — chiziq qiyshiq chiqadi. Shuning uchun maxsus asbob — <b>sirkul</b> ishlatiladi. Sirkulning ikki oyog'i bor: biri o'tkir igna, ikkinchisida qalam (grifel). Igna qog'ozga sanchiladi va markaz bo'lib qoladi, qalamli oyoq esa uning atrofida aylantiriladi.</p>
<ol>
<li>Qog'ozga nuqta qo'yib, uni O deb belgilang — bu bo'lajak markaz.</li>
<li>Sirkul oyoqlari orasini chizg'ich bo'yicha kerakli masofaga, masalan 3 sm ga oching.</li>
<li>Ignani O nuqtaga qo'ying va sirkulni bosmasdan, bir tekis aylantiring.</li>
<li>Qalam boshlangan joyiga qaytib kelganda aylana tayyor. Uning radiusi — 3 sm.</li>
</ol>
<p>Darslikda yana bir qiziq usul ko'rsatilgan: <b>igna va ip</b> bilan chizish. Ipning bir uchini ignaga, ikkinchi uchini qalamga bog'laymiz. Ignani qog'ozga sanchib, ipni tarang tortgan holda qalamni igna atrofida aylantiramiz. Ip doim tarang bo'lgani uchun qalam markazdan har doim bir xil masofada yuradi — natijada aylana hosil bo'ladi. Xuddi shu usulda bog'bonlar yerga katta aylana shaklidagi gulzor chizadilar: qoziq va arqon yordamida.</p>
<div class="box tip"><b>Eslab qoling.</b> Sirkul oyoqlari orasidagi masofa (yoki tarang tortilgan ipning uzunligi) — chiziladigan aylananing <b>radiusi</b>. Sirkulni 4 sm ga ochsangiz, diametri 8 sm bo'lgan aylana chiziladi.</div>
<div class="box warn"><b>Ehtiyot bo'ling.</b> Sirkul ignasi va oddiy igna o'tkir. Ularni ishlatganda qo'lingizni ehtiyot qiling, ignani qog'oz ostiga karton yoki daftar qo'yib sanching.</div>

<h3>Markaz va radius: barcha radiuslar teng</h3>
<p>Aylananing markazi O bo'lsin. Aylanada istalgan nuqtani, masalan A ni olib, uni markaz bilan tutashtirsak, OA kesma hosil bo'ladi. Bu kesma <b>radius</b> deyiladi. Aylanada nuqtalar cheksiz ko'p, demak radiuslar ham cheksiz ko'p — va ularning <b>hammasi bir xil uzunlikda</b>. Bu aylananing ta'rifidan kelib chiqadi: aylananing barcha nuqtalari markazdan bir xil masofada yotadi.</p>
<div class="box def"><b>Ta'rif.</b> Aylananing ixtiyoriy nuqtasini uning markazi bilan tutashtiruvchi kesma <b>radius</b> deyiladi. Radius uzunligi odatda $r$ harfi bilan belgilanadi (lotincha <i>radius</i> — "nur", "g'ildirak kegaychasi").</div>
<figure class="fig"><svg viewBox="0 0 440 300" role="img" aria-label="Markazi O bo'lgan aylana: OD radius, AB diametr, CE vatar"><circle cx="200" cy="150" r="110" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3.5"/><line x1="90" y1="150" x2="310" y2="150" stroke="var(--red)" stroke-width="3.5"/><line x1="200" y1="150" x2="255" y2="54.74" stroke="currentColor" stroke-width="3"/><line x1="96.63" y1="187.62" x2="255" y2="245.26" stroke="var(--blue2)" stroke-width="3" stroke-dasharray="8 6"/><circle cx="200" cy="150" r="4.5" fill="currentColor"/><circle cx="90" cy="150" r="4.5" fill="currentColor"/><circle cx="310" cy="150" r="4.5" fill="currentColor"/><circle cx="255" cy="54.74" r="4.5" fill="currentColor"/><circle cx="96.63" cy="187.62" r="4.5" fill="currentColor"/><circle cx="255" cy="245.26" r="4.5" fill="currentColor"/><text x="196" y="174" fill="currentColor" font-size="17" font-weight="700">O</text><text x="70" y="146" fill="currentColor" font-size="17" font-weight="700">A</text><text x="318" y="146" fill="currentColor" font-size="17" font-weight="700">B</text><text x="260" y="46" fill="currentColor" font-size="17" font-weight="700">D</text><text x="76" y="200" fill="currentColor" font-size="17" font-weight="700">C</text><text x="260" y="266" fill="currentColor" font-size="17" font-weight="700">E</text><text x="236" y="110" fill="currentColor" font-size="15">r</text><text x="330" y="60" fill="currentColor" font-size="15">OD — radius</text><text x="330" y="150" fill="var(--red)" font-size="15">AB — diametr</text><text x="330" y="240" fill="var(--blue2)" font-size="15">CE — vatar</text></svg><figcaption>Aylananing asosiy elementlari: O — markaz, OD (shuningdek OA va OB) — radiuslar, AB — diametr, CE — vatar.</figcaption></figure>
<p>Rasmda OA, OB va OD — uchalasi ham radius, chunki har biri markazni aylanadagi nuqta bilan tutashtiradi. Agar $OD = 5$ sm bo'lsa, $OA = 5$ sm va $OB = 5$ sm bo'ladi — o'lchab o'tirishning hojati yo'q!</p>
<div class="box ex"><b>1-misol.</b> O — aylananing markazi, A, B va K nuqtalar aylanada yotadi. $OA = 32$ sm. OB va OK ni toping.
<ol class="steps">
<li>OA, OB va OK — markazni aylanadagi nuqtalar bilan tutashtiradi, demak uchalasi ham radius.</li>
<li>Bitta aylananing barcha radiuslari teng: $OB = OK = OA$.</li>
</ol>
<p><b>Javob:</b> $OB = 32$ sm, $OK = 32$ sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Markazni aylanadagi emas, aylana <b>ichidagi</b> yoki <b>tashqarisidagi</b> nuqta bilan tutashtiruvchi kesma radius emas. Radiusning bir uchi doimo markazda, ikkinchi uchi doimo aylanada bo'ladi.</div>

<h3>Diametr ikki radiusdan iborat</h3>
<p>Endi markazdan o'tadigan va ikkala uchi aylanada yotgan kesmani qaraymiz. Rasmdagi AB shunday kesma. U <b>diametr</b> deyiladi (yunoncha <i>diametros</i> — "orqali o'lchovchi"). Diametr aylanani — va doirani — ikkita teng bo'lakka bo'ladi.</p>
<div class="box def"><b>Ta'rif.</b> Aylana markazidan o'tadigan va aylanadagi ikki nuqtani tutashtiruvchi kesma <b>diametr</b> deyiladi. Diametr uzunligi $d$ harfi bilan belgilanadi.</div>
<p>Diametr markaz orqali ikki qismga bo'linadi: AO va OB. Ikkalasi ham radius! Demak, diametr — ikkita radiusning yig'indisi:</p>
<p>$$d = r + r = 2r, \qquad r = d : 2 = \frac{d}{2}.$$</p>
<div class="box rule"><b>Qoida.</b> Diametr radiusdan <b>2 marta katta</b>: $d = 2r$. Radius diametrning <b>yarmiga</b> teng: $r = d : 2$, ya'ni $r = \frac{1}{2} \cdot d$.</div>
<div class="box ex"><b>2-misol.</b> Aylananing radiusi 4 sm. Uning diametrini toping.
<ol class="steps">
<li>Formula: $d = 2r$.</li>
<li>$d = 2 \cdot 4 = 8$ sm.</li>
</ol>
<p><b>Javob:</b> 8 sm.</p></div>
<div class="box ex"><b>3-misol.</b> Doiraning diametri 15 m. Uning radiusini toping.
<ol class="steps">
<li>Formula: $r = d : 2$.</li>
<li>$r = 15 : 2 = 7{,}5$ m.</li>
<li>Boshqa yo'l: $r = \frac{1}{2} \cdot 15 = 7{,}5$ m — natija bir xil.</li>
<li>Tekshiruv: $2 \cdot 7{,}5 = 15$ ✓.</li>
</ol>
<p><b>Javob:</b> 7,5 m.</p></div>
<p>Bir nechta doira uchun hisoblarni jadvalda ko'rish qulay:</p>
<table class="tbl"><tr><th>Doira</th><th>Radius $r$</th><th>Diametr $d$</th><th>Qanday topildi</th></tr><tr><td>W</td><td>13 sm</td><td>26 sm</td><td>$2 \cdot 13$</td></tr><tr><td>X</td><td>6,5 sm</td><td>13 sm</td><td>$13 : 2$</td></tr><tr><td>Y</td><td>19 sm</td><td>38 sm</td><td>$38 : 2$</td></tr><tr><td>Z</td><td>22 sm</td><td>44 sm</td><td>$2 \cdot 22$</td></tr></table>
<div class="box tip"><b>Eslab qoling.</b> Diametr ko'pincha amalda osonroq o'lchanadi: g'ildirakning balandligi, quvurning eni, tanganing kengligi — bularning hammasi diametr. Darslikdagi misolda yerda turgan g'ildirakning balandligi 60 sm — demak, uning diametri 60 sm, radiusi esa $60 : 2 = 30$ sm.</div>
<div class="box ex"><b>4-misol.</b> Radiusi $\frac{3}{4}$ dm bo'lgan aylananing diametrini toping.
<ol class="steps">
<li>$d = 2r = 2 \cdot \frac{3}{4} = \frac{6}{4}$.</li>
<li>Qisqartiramiz: $\frac{6}{4} = \frac{3}{2}$ dm, ya'ni $1{,}5$ dm.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{2}$ dm ($1{,}5$ dm).</p></div>

<h3>Vatar va yoy: aylananing yana ikki elementi</h3>
<p>Aylanadagi ixtiyoriy ikki nuqtani kesma bilan tutashtirsak, <b>vatar</b> hosil bo'ladi. "Vatar" so'zi kamon ipini anglatadi: kamonning egilgan yog'ochi — aylananing bo'lagiga, unga tortilgan ip — vatarga o'xshaydi. Rasmdagi CE kesma — vatar.</p>
<div class="box def"><b>Ta'rif.</b> Aylananing ikki nuqtasini tutashtiruvchi kesma <b>vatar</b> deyiladi. Markazdan o'tuvchi vatar — <b>diametr</b>.</div>
<p>Demak, diametr — vatarning xususiy holi. Har qanday diametr vatar, lekin har qanday vatar diametr emas. Darslikdagi savolni eslang: "CD kesma doiraning diametri bo'la oladimi?" Agar CD markazdan o'tmasa — yo'q, u oddiy vatar.</p>
<div class="box rule"><b>Qoida.</b> Diametr — aylananing <b>eng uzun vatari</b>. Har qanday vatarning uzunligi diametrdan katta bo'lolmaydi: vatar $\le d$.</div>
<p>Aylanadagi ikki nuqta aylanani ikki bo'lakka ajratadi. Bu bo'laklarning har biri <b>aylana yoyi</b> deyiladi. Yoy — egri chiziq, vatar esa uning uchlarini tutashtiruvchi to'g'ri kesma. Ikki nuqta orasidagi eng qisqa yo'l — to'g'ri kesma, shuning uchun vatar har doim o'zining yoyidan qisqa.</p>
<figure class="fig"><svg viewBox="0 0 440 280" role="img" aria-label="Aylanada M va N nuqtalar: kichik yoy qizil, vatar MN ko'k"><circle cx="200" cy="140" r="110" fill="none" stroke="var(--line)" stroke-width="3"/><path d="M115.74,69.29 A110 110 0 0 1 284.26,69.29" fill="none" stroke="var(--red)" stroke-width="5"/><line x1="115.74" y1="69.29" x2="284.26" y2="69.29" stroke="var(--blue2)" stroke-width="3.5"/><circle cx="200" cy="140" r="4.5" fill="currentColor"/><circle cx="115.74" cy="69.29" r="4.5" fill="currentColor"/><circle cx="284.26" cy="69.29" r="4.5" fill="currentColor"/><text x="92" y="64" fill="currentColor" font-size="17" font-weight="700">M</text><text x="292" y="64" fill="currentColor" font-size="17" font-weight="700">N</text><text x="206" y="160" fill="currentColor" font-size="17" font-weight="700">O</text><text x="200" y="20" fill="var(--red)" font-size="15" text-anchor="middle">MN yoy</text><text x="200" y="92" fill="var(--blue2)" font-size="15" text-anchor="middle">MN vatar</text><text x="330" y="210" fill="currentColor" font-size="15">katta yoy</text></svg><figcaption>M va N nuqtalar aylanani ikki yoyga ajratadi. Qizil — kichik yoy, ko'k — shu yoyni tortib turgan vatar.</figcaption></figure>
<div class="box ex"><b>5-misol.</b> Aylananing radiusi 6 sm. Unda uzunligi 13 sm bo'lgan vatar bo'lishi mumkinmi? 11 sm lisi-chi?
<ol class="steps">
<li>Eng uzun vatar — diametr: $d = 2 \cdot 6 = 12$ sm.</li>
<li>$13 > 12$ — bunday vatar bo'lmaydi.</li>
<li>$11 < 12$ — bunday vatar bor (markazdan biroz chetroqdan o'tadi).</li>
</ol>
<p><b>Javob:</b> 13 sm lik vatar — yo'q; 11 sm lik — ha.</p></div>

<h3>Yarim doira va chorak doira</h3>
<p>Qog'ozdan doira qirqib olib, uni ikkiga buklasangiz, buklam chizig'i aynan diametr bo'ylab o'tadi. Ochganingizda doira ikkita teng bo'lakka bo'linganini ko'rasiz — har biri <b>yarim doira</b>. Yana bir marta buklasangiz (to'rtga), har bir bo'lak <b>chorak doira</b> bo'ladi.</p>
<div class="box def"><b>Ta'rif.</b> Teng ikkiga bo'lingan doiraning bir bo'lagi <b>yarim doira</b>, teng to'rtga bo'lingan doiraning bir bo'lagi <b>chorak doira</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Doira, yarim doira va chorak doira; chegaralari ajratib ko'rsatilgan"><circle cx="90" cy="110" r="70" fill="var(--soft)" stroke="var(--blue2)" stroke-width="4"/><text x="90" y="205" fill="currentColor" font-size="16" text-anchor="middle">Doira</text><path d="M210,140 A70 70 0 0 1 350,140" fill="var(--soft)" stroke="var(--blue2)" stroke-width="4"/><line x1="210" y1="140" x2="350" y2="140" stroke="var(--red)" stroke-width="4"/><text x="280" y="205" fill="currentColor" font-size="16" text-anchor="middle">Yarim doira</text><path d="M420,170 L420,70 A100 100 0 0 1 520,170 Z" fill="var(--soft)" stroke="none"/><path d="M420,70 A100 100 0 0 1 520,170" fill="none" stroke="var(--blue2)" stroke-width="4"/><line x1="420" y1="170" x2="420" y2="70" stroke="var(--red)" stroke-width="4"/><line x1="420" y1="170" x2="520" y2="170" stroke="var(--red)" stroke-width="4"/><path d="M420,154 L436,154 L436,170" fill="none" stroke="currentColor" stroke-width="2"/><text x="470" y="205" fill="currentColor" font-size="16" text-anchor="middle">Chorak doira</text></svg><figcaption>Ko'k — aylana yoyi, qizil — kesmalar. Yarim doirada bitta kesma (diametr), chorak doirada ikkita kesma (radiuslar) bor.</figcaption></figure>
<ul>
<li><b>Doira</b>ning chegarasi — butun aylana (bitta egri chiziq).</li>
<li><b>Yarim doira</b> yarim aylana yoyi va bitta kesma — <b>diametr</b> bilan chegaralangan.</li>
<li><b>Chorak doira</b> chorak aylana yoyi va ikkita kesma — ikkita <b>radius</b> bilan chegaralangan. Bu ikki radius o'zaro to'g'ri burchak ($90^\circ$) hosil qiladi.</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Butun doira markaz atrofida $360^\circ$ ni egallaydi, yarim doira — $180^\circ$ ni (diametr yoyiq burchak hosil qiladi), chorak doira — $90^\circ$ ni. 2 ta yarim doira yoki 4 ta chorak doira birgalikda butun doirani beradi.</div>
<div class="box ex"><b>6-misol.</b> Doiraning radiusi 9 sm. Chorak doira chegarasidagi ikki kesma uzunliklarining yig'indisini va yarim doira chegarasidagi kesma uzunligini toping.
<ol class="steps">
<li>Chorak doiraning ikki kesmasi — ikki radius: $9 + 9 = 18$ sm.</li>
<li>Yarim doiraning kesmasi — diametr: $d = 2 \cdot 9 = 18$ sm.</li>
<li>Qiziq: ikkala javob bir xil, chunki $r + r = 2r = d$.</li>
</ol>
<p><b>Javob:</b> 18 sm va 18 sm.</p></div>
<p>Keyingi darsda yarim va chorak doiraning <b>perimetrini</b> hisoblaymiz. Unda yoy uzunligiga kesmalar uzunligini qo'shishni unutmaslik kerak bo'ladi — bugun o'rgangan "chegara nimalardan iborat" degan savol aynan shuning uchun muhim.</p>

<h3>Nuqta aylananing ichida, ustida yoki tashqarisida</h3>
<p>Aylana tekislikni uch qismga ajratadi: ichki qism, aylananing o'zi va tashqi qism. Ixtiyoriy M nuqta qayerda joylashganini aniqlash uchun uning markazgacha bo'lgan masofasini — OM ni radius bilan solishtirish kifoya.</p>
<table class="tbl"><tr><th>Shart</th><th>M nuqta qayerda</th></tr><tr><td>$OM \lt r$</td><td>aylananing <b>ichida</b> (doiraga tegishli)</td></tr><tr><td>$OM = r$</td><td>aylananing <b>ustida</b> (aylanada yotadi)</td></tr><tr><td>$OM \gt r$</td><td>aylananing <b>tashqarisida</b> (doiraga tegishli emas)</td></tr></table>
<figure class="fig"><svg viewBox="0 0 440 260" role="img" aria-label="Aylana va uchta nuqta: K ichida, L ustida, P tashqarisida"><circle cx="180" cy="130" r="100" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3.5"/><circle cx="180" cy="130" r="4.5" fill="currentColor"/><text x="166" y="150" fill="currentColor" font-size="16" font-weight="700">O</text><line x1="180" y1="130" x2="230" y2="100" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><circle cx="230" cy="100" r="6" fill="var(--grn)"/><text x="238" y="98" fill="currentColor" font-size="16" font-weight="700">K</text><line x1="180" y1="130" x2="180" y2="30" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><circle cx="180" cy="30" r="6" fill="var(--yel)"/><text x="190" y="24" fill="currentColor" font-size="16" font-weight="700">L</text><line x1="180" y1="130" x2="340" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><circle cx="340" cy="190" r="6" fill="var(--red)"/><text x="350" y="196" fill="currentColor" font-size="16" font-weight="700">P</text></svg><figcaption>K — ichida ($OK \lt r$), L — aylana ustida ($OL = r$), P — tashqarida ($OP \gt r$).</figcaption></figure>
<div class="box ex"><b>7-misol.</b> Aylananing diametri 10 sm, O — markaz. $OA = 4$ sm, $OB = 5$ sm, $OC = 6$ sm. A, B, C nuqtalar aylanaga nisbatan qanday joylashgan?
<ol class="steps">
<li>Avval radiusni topamiz: $r = 10 : 2 = 5$ sm. (Diametr bilan solishtirish — xato!)</li>
<li>$OA = 4 \lt 5$ — A ichida.</li>
<li>$OB = 5 = r$ — B aylana ustida.</li>
<li>$OC = 6 \gt 5$ — C tashqarida.</li>
</ol>
<p><b>Javob:</b> A — ichida, B — ustida, C — tashqarisida.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Masofani <b>diametr</b> bilan solishtirish. 7-misolda kimdir "$6 \lt 10$, demak C ichida" deydi — bu noto'g'ri. Markazdan masofa har doim <b>radius</b> bilan solishtiriladi.</div>

<h3>Ikki aylana: konsentrik va urinuvchi aylanalar</h3>
<p>Masalalarda ko'pincha bir nechta aylana uchraydi. Ularning eng ko'p uchraydigan joylashuvlari:</p>
<ul>
<li><b>Konsentrik aylanalar</b> — markazi umumiy, radiuslari har xil (nishon, daraxt kesimidagi yillik halqalar, suvga tosh tashlaganda hosil bo'ladigan to'lqinlar). Ular orasidagi <b>halqa</b>ning eni radiuslar ayirmasiga teng: $R - r$.</li>
<li><b>Tashqi urinuvchi aylanalar</b> — bir-biriga tashqaridan bitta nuqtada tegadi (yonma-yon turgan ikki tanga). Markazlar orasidagi masofa radiuslar <b>yig'indisiga</b> teng: $R + r$.</li>
<li><b>Ichki urinuvchi aylanalar</b> — kichigi kattasining ichida turib, unga bitta nuqtada tegadi. Markazlar orasidagi masofa radiuslar <b>ayirmasiga</b> teng: $R - r$.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Konsentrik aylanalar va tashqi urinuvchi aylanalar"><circle cx="110" cy="110" r="85" fill="none" stroke="var(--blue2)" stroke-width="3.5"/><circle cx="110" cy="110" r="45" fill="none" stroke="var(--red)" stroke-width="3.5"/><circle cx="110" cy="110" r="4" fill="currentColor"/><line x1="155" y1="110" x2="195" y2="110" stroke="var(--yel)" stroke-width="4"/><text x="110" y="215" fill="currentColor" font-size="15" text-anchor="middle">Konsentrik: halqa eni R − r</text><circle cx="330" cy="110" r="70" fill="none" stroke="var(--blue2)" stroke-width="3.5"/><circle cx="460" cy="110" r="60" fill="none" stroke="var(--red)" stroke-width="3.5"/><circle cx="330" cy="110" r="4" fill="currentColor"/><circle cx="460" cy="110" r="4" fill="currentColor"/><line x1="330" y1="110" x2="460" y2="110" stroke="var(--yel)" stroke-width="3"/><text x="395" y="215" fill="currentColor" font-size="15" text-anchor="middle">Tashqi urinish: masofa R + r</text></svg><figcaption>Chapda — konsentrik aylanalar (sariq — halqa eni). O'ngda — tashqi urinuvchi aylanalar (sariq — markazlar orasidagi masofa).</figcaption></figure>
<div class="box ex"><b>8-misol.</b> To'g'ri to'rtburchak shaklidagi qutiga 3 ta bir xil tanga yonma-yon, bir-biriga va qutining devorlariga tegib turadigan qilib terilgan. Tanganing radiusi 1,2 sm. Qutining uzunligi va enini toping.
<ol class="steps">
<li>Bitta tanganing diametri: $d = 2 \cdot 1{,}2 = 2{,}4$ sm.</li>
<li>Uzunlik bo'ylab 3 ta diametr joylashgan: $3 \cdot 2{,}4 = 7{,}2$ sm.</li>
<li>Eni bo'ylab bitta diametr: $2{,}4$ sm.</li>
</ol>
<p><b>Javob:</b> uzunligi 7,2 sm, eni 2,4 sm.</p></div>
<div class="box ex"><b>9-misol.</b> Kvadrat ichiga doira chizilgan: doira kvadratning to'rttala tomoniga tegadi. Kvadratning perimetri 48 sm. Doiraning radiusini toping.
<ol class="steps">
<li>Kvadrat tomoni: $48 : 4 = 12$ sm.</li>
<li>Doira tomonlarga tegib turgani uchun uning diametri kvadrat tomoniga teng: $d = 12$ sm.</li>
<li>$r = 12 : 2 = 6$ sm.</li>
</ol>
<p><b>Javob:</b> 6 sm.</p></div>

<h3>Tarixdan: sirkul, Evklid va π kuni</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Evklid (miloddan avvalgi III asr) o'zining mashhur "Negizlar" kitobida aylanaga deyarli bugungidek ta'rif bergan: markaz deb ataluvchi nuqtadan unga tushirilgan barcha kesmalar teng bo'lgan shakl. Evklidning geometrik yasashlarida faqat ikki asbob — chizg'ich va sirkul ishlatilgan. Sirkulga o'xshash asboblar esa undan ham oldin, Qadimgi Misr va Bobilda me'morlar tomonidan qo'llangan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Darslikda aytilganidek, butun dunyoda <b>14-mart</b> "π kuni" sifatida nishonlanadi. Sababi: inglizcha sana yozuvida 3/14 ko'rinishida yoziladi, $\pi \approx 3{,}14$ esa aylana uzunligining diametrga nisbati. Bu ajoyib son bilan keyingi darsda tanishamiz.</div>
<div class="box fact"><b>Hayotda.</b> O'rta Osiyo me'morchiligida doira va aylana juda ko'p uchraydi: gumbazlar asosi, minoralarning kesimi, girih naqshlaridagi rozetkalar. Ustalar naqshni sirkul va chizg'ich yordamida, aylanalarni bir-biriga tegizib yoki kesishtirib chizganlar.</div>

<h3>Xulosa</h3>
<ul>
<li><b>Aylana</b> — markazdan bir xil masofadagi nuqtalardan iborat yopiq chiziq; <b>doira</b> — aylana va uning ichki qismi.</li>
<li><b>Radius</b> $r$ — markazni aylanadagi nuqta bilan tutashtiruvchi kesma; bitta aylananing barcha radiuslari teng.</li>
<li><b>Diametr</b> $d$ — markazdan o'tib, aylanadagi ikki nuqtani tutashtiruvchi kesma: $d = 2r$, $r = d : 2$.</li>
<li><b>Vatar</b> — aylananing ikki nuqtasini tutashtiruvchi kesma; eng uzun vatar — diametr. <b>Yoy</b> — aylananing bo'lagi.</li>
<li><b>Yarim doira</b> yarim yoy va diametr bilan, <b>chorak doira</b> chorak yoy va ikki radius bilan chegaralangan.</li>
<li>Nuqtaning joylashuvi: $OM \lt r$ — ichida, $OM = r$ — ustida, $OM \gt r$ — tashqarisida.</li>
<li>Konsentrik aylanalarda halqa eni $R - r$; tashqi urinuvchi aylanalar markazlari orasidagi masofa $R + r$, ichki urinuvchilarda $R - r$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`O — aylananing markazi. A, B, C nuqtalar aylanada yotadi, AB kesma O nuqtadan o'tadi. Chizmadagi kesmalardan qaysilari radius, qaysisi diametr?`,
      steps: String.raw`<ol class="steps"><li>Radius — markazni aylanadagi nuqta bilan tutashtiradi: OA, OB, OC.</li><li>Diametr — markazdan o'tib, aylanadagi ikki nuqtani tutashtiradi: AB.</li><li>AB diametr ikkita radiusdan iborat: $AB = OA + OB$.</li></ol>`,
      a: String.raw`Radiuslar: OA, OB, OC; diametr: AB`
    },
    {
      q: String.raw`Aylananing radiusi 4 sm. Diametrini toping.`,
      steps: String.raw`<ol class="steps"><li>$d = 2r$.</li><li>$d = 2 \cdot 4 = 8$ sm.</li></ol>`,
      a: String.raw`8 sm`
    },
    {
      q: String.raw`Doiraning diametri 15 m. Radiusini ikki xil usulda toping.`,
      steps: String.raw`<ol class="steps"><li>1-usul: $r = d : 2 = 15 : 2 = 7{,}5$ m.</li><li>2-usul: $r = \frac{1}{2} \cdot 15 = 7{,}5$ m.</li><li>Tekshiruv: $2 \cdot 7{,}5 = 15$ ✓.</li></ol>`,
      a: String.raw`7,5 m`
    },
    {
      q: String.raw`Jadvalni to'ldiring. W: $r = 13$ sm; X: $d = 13$ sm; Y: $d = 38$ sm; Z: $r = 22$ sm. Har bir doiraning yetishmayotgan o'lchamini toping.`,
      steps: String.raw`<ol class="steps"><li>W: $d = 2 \cdot 13 = 26$ sm.</li><li>X: $r = 13 : 2 = 6{,}5$ sm.</li><li>Y: $r = 38 : 2 = 19$ sm.</li><li>Z: $d = 2 \cdot 22 = 44$ sm.</li></ol>`,
      a: String.raw`W: $d = 26$ sm; X: $r = 6{,}5$ sm; Y: $r = 19$ sm; Z: $d = 44$ sm`
    },
    {
      q: String.raw`O — aylananing markazi, AB va CD — diametrlar. $OA = 32$ sm. OB va CD ni toping.`,
      steps: String.raw`<ol class="steps"><li>OB — radius, barcha radiuslar teng: $OB = OA = 32$ sm.</li><li>CD — diametr: $CD = 2 \cdot 32 = 64$ sm.</li></ol>`,
      a: String.raw`$OB = 32$ sm, $CD = 64$ sm`
    },
    {
      q: String.raw`Yerda turgan g'ildirakning balandligi 60 sm. G'ildirakning diametri va radiusini toping.`,
      steps: String.raw`<ol class="steps"><li>G'ildirak yerga eng pastki nuqtasi bilan tegadi, eng yuqori nuqtasi esa ro'parada — balandlik diametrga teng: $d = 60$ sm.</li><li>$r = 60 : 2 = 30$ sm.</li></ol>`,
      a: String.raw`$d = 60$ sm, $r = 30$ sm`
    },
    {
      q: String.raw`Aylananing radiusi 6 sm, O — markaz. $OK = 4$ sm, $OL = 6$ sm, $OP = 8{,}5$ sm. K, L, P nuqtalar aylanaga nisbatan qanday joylashgan?`,
      steps: String.raw`<ol class="steps"><li>Har bir masofani radius (6 sm) bilan solishtiramiz.</li><li>$4 \lt 6$ — K aylana ichida.</li><li>$6 = 6$ — L aylana ustida.</li><li>$8{,}5 \gt 6$ — P aylana tashqarisida.</li></ol>`,
      a: String.raw`K — ichida, L — ustida, P — tashqarisida`
    },
    {
      q: String.raw`Aylananing radiusi 4 sm. Unda uzunligi 9 sm bo'lgan vatar bo'lishi mumkinmi? 7 sm li vatar-chi? Markazdan o'tmaydigan CD vatar diametr bo'la oladimi?`,
      steps: String.raw`<ol class="steps"><li>Eng uzun vatar — diametr: $d = 2 \cdot 4 = 8$ sm.</li><li>$9 \gt 8$ — 9 sm li vatar bo'lmaydi.</li><li>$7 \lt 8$ — 7 sm li vatar bo'ladi.</li><li>Diametr albatta markazdan o'tadi, shuning uchun markazdan o'tmaydigan CD diametr emas — u oddiy vatar va diametrdan qisqa.</li></ol>`,
      a: String.raw`9 sm — yo'q; 7 sm — ha; CD — diametr emas`
    },
    {
      q: String.raw`Daftaringizda chizing: sirkul bilan radiusi 3 sm bo'lgan aylana chizing, markazini O deb belgilang. Unda radius OA, diametr BC, vatar MN chizing va bitta yoyni rangli qalam bilan ajrating. O'zingizni tekshiring: BC necha santimetr chiqishi kerak?`,
      steps: String.raw`<ol class="steps"><li>Sirkul oyoqlarini chizg'ich bo'yicha 3 sm ga oching, ignani O ga qo'yib aylana chizing.</li><li>OA — O dan aylanadagi A nuqtagacha kesma; uni o'lchang: 3 sm chiqishi kerak.</li><li>BC — O orqali o'tuvchi kesma: $BC = 2 \cdot 3 = 6$ sm.</li><li>MN — markazdan o'tmaydigan ixtiyoriy vatar; uning uzunligi 6 sm dan kichik bo'lishi kerak.</li><li>M va N orasidagi aylana bo'lagini bo'yang — bu yoy.</li></ol>`,
      a: String.raw`$BC = 6$ sm; $OA = 3$ sm; $MN \lt 6$ sm`
    },
    {
      q: String.raw`Qutiga 3 ta bir xil tanga yonma-yon, bir-biriga va devorlarga tegib turadigan qilib terilgan. Tanganing radiusi 1,2 sm. Qutining uzunligi va enini toping.`,
      steps: String.raw`<ol class="steps"><li>Tanga diametri: $2 \cdot 1{,}2 = 2{,}4$ sm.</li><li>Uzunlik — 3 ta diametr: $3 \cdot 2{,}4 = 7{,}2$ sm.</li><li>En — bitta diametr: $2{,}4$ sm.</li></ol>`,
      a: String.raw`7,2 sm va 2,4 sm`
    },
    {
      q: String.raw`Ikki aylananing radiuslari 6 sm va 4 sm. Ular a) tashqaridan; b) ichkaridan urinsa, markazlari orasidagi masofa qancha bo'ladi?`,
      steps: String.raw`<ol class="steps"><li>Tashqi urinishda markazlar orasidagi kesma ikkala radiusdan iborat: $6 + 4 = 10$ sm.</li><li>Ichki urinishda kichik aylana kattasining ichida, masofa radiuslar ayirmasi: $6 - 4 = 2$ sm.</li></ol>`,
      a: String.raw`a) 10 sm; b) 2 sm`
    }
  ],
  homework: [
    { q: String.raw`Aylananing radiusi 6 sm. Uning diametri necha santimetr?`, a: ["12"] },
    { q: String.raw`Doiraning radiusi 15 sm. Diametri necha santimetr?`, a: ["30"] },
    { q: String.raw`Aylananing diametri 18 sm. Radiusi necha santimetr?`, a: ["9"] },
    { q: String.raw`Doiraning diametri 50 mm. Radiusi necha millimetr?`, a: ["25"] },
    { q: String.raw`Doiraning diametri 15 m. Radiusi necha metr? (o'nli kasr bilan yozing)`, a: ["7.5", "7,5"] },
    { q: String.raw`Aylananing radiusi 4,5 dm. Diametri necha detsimetr?`, a: ["9"] },
    { q: String.raw`Aylananing radiusi 3,25 m. Diametri necha metr? (o'nli kasr bilan yozing)`, a: ["6.5", "6,5"] },
    { q: String.raw`Doiraning diametri 7 sm. Radiusi necha santimetr? (o'nli kasr bilan yozing)`, a: ["3.5", "3,5"] },
    { q: String.raw`Doiraning diametri 2,6 sm. Radiusi necha santimetr? (o'nli kasr bilan yozing)`, a: ["1.3", "1,3"] },
    { q: String.raw`Aylananing radiusi $\frac{3}{4}$ dm. Diametri necha detsimetr? Javobni qisqarmas kasr ko'rinishida yozing (masalan 5/3).`, a: ["3/2", "1.5", "1,5"] },
    { q: String.raw`Doiraning diametri $\frac{5}{6}$ m. Radiusi necha metr? Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/12"] },
    { q: String.raw`Bitta diametr nechta radiusdan tashkil topgan?`, a: ["2", "ikki", "ikkita"] },
    { q: String.raw`O — aylananing markazi, A va B nuqtalar aylanada yotadi. $OA = 8$ sm. OB necha santimetr?`, a: ["8"] },
    { q: String.raw`O — aylananing markazi, $OA = 11$ sm, AB — diametr. AB necha santimetr?`, a: ["22"] },
    { q: String.raw`O — aylananing markazi, CD — diametr, $CD = 34$ sm. OD necha santimetr?`, a: ["17"] },
    { q: String.raw`Aylananing radiusi 5 sm, O — markaz, $OM = 3$ sm. M nuqta aylanaga nisbatan qayerda? Bitta so'z bilan yozing: ichida, ustida yoki tashqarisida.`, a: ["ichida", "ichkarida"] },
    { q: String.raw`Aylananing radiusi 5 sm, O — markaz, $OK = 5$ sm. K nuqta aylanaga nisbatan qayerda? Bitta so'z bilan yozing: ichida, ustida yoki tashqarisida.`, a: ["ustida", "aylanada", "aylanaustida"] },
    { q: String.raw`Aylananing diametri 10 sm, O — markaz, $OP = 6$ sm. P nuqta aylanaga nisbatan qayerda? Bitta so'z bilan yozing: ichida, ustida yoki tashqarisida.`, a: ["tashqarisida", "tashqarida"], hint: String.raw`Masofani diametr bilan emas, radius bilan solishtiring.` },
    { q: String.raw`Butun doirani nechta chorak doiradan yig'ish mumkin?`, a: ["4", "to'rtta", "tort"] },
    { q: String.raw`Doiraning radiusi 7 sm. Yarim doira chegarasidagi kesma (diametr) necha santimetr?`, a: ["14"] },
    { q: String.raw`Doiraning radiusi 9 sm. Chorak doira chegarasidagi ikkita kesma uzunliklarining yig'indisi necha santimetr?`, a: ["18"] },
    { q: String.raw`Chorak doira chegarasidagi ikki radius orasidagi burchak necha gradus?`, a: ["90", "90°"] },
    { q: String.raw`Aylananing eng uzun vatari 26 sm. Aylananing radiusi necha santimetr?`, a: ["13"] },
    { q: String.raw`Aylananing radiusi 4 sm. Unda uzunligi 10 sm bo'lgan vatar bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Aylananing radiusi 6 sm. Unda uzunligi 11 sm bo'lgan vatar bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Yerda turgan g'ildirakning balandligi 70 sm. G'ildirakning radiusi necha santimetr?`, a: ["35"] },
    { q: String.raw`Velosiped g'ildiragining radiusi 33 sm. Uning diametri necha santimetr?`, a: ["66"] },
    { q: String.raw`Sirkul oyoqlari orasi 3,5 sm qilib ochildi. Chizilgan aylananing diametri necha santimetr?`, a: ["7"] },
    { q: String.raw`Bog'bon qoziqqa uzunligi 1,2 m bo'lgan arqon bog'lab, arqonni tarang tortgan holda yerga aylana chizdi. Gulzorning diametri necha santimetr?`, a: ["240"], hint: String.raw`Arqon uzunligi — radius. Avval metrni santimetrga aylantiring.` },
    { q: String.raw`Devor soatining minut mili 12 sm. Bir soatda mil uchi aylana chizadi. Shu aylananing diametri necha santimetr?`, a: ["24"] },
    { q: String.raw`Kvadrat ichiga doira chizilgan (doira kvadratning to'rttala tomoniga tegadi). Kvadrat tomoni 14 sm. Doiraning radiusi necha santimetr?`, a: ["7"] },
    { q: String.raw`Kvadrat ichiga radiusi 4,5 sm bo'lgan doira chizilgan (doira to'rttala tomonga tegadi). Kvadratning perimetri necha santimetr?`, a: ["36"] },
    { q: String.raw`To'g'ri to'rtburchak ichiga radiusi 5 sm bo'lgan 3 ta teng doira yonma-yon, bir-biriga va tomonlarga tegib joylashgan. To'g'ri to'rtburchakning uzunligi necha santimetr?`, a: ["30"] },
    { q: String.raw`Oldingi masaladagi to'g'ri to'rtburchakning (3 ta doira, $r = 5$ sm) perimetri necha santimetr?`, a: ["80"] },
    { q: String.raw`Diametri 2,5 sm bo'lgan 4 ta tanga bir qatorga, bir-biriga tegib terildi. Qatorning umumiy uzunligi necha santimetr?`, a: ["10"] },
    { q: String.raw`Ikki konsentrik aylananing radiuslari 9 sm va 5 sm. Ular orasidagi halqaning eni necha santimetr?`, a: ["4"] },
    { q: String.raw`Radiuslari 7 sm va 4 sm bo'lgan ikki aylana tashqaridan urinadi. Markazlari orasidagi masofa necha santimetr?`, a: ["11"] },
    { q: String.raw`Radiuslari 10 sm va 3 sm bo'lgan ikki aylana ichkaridan urinadi. Markazlari orasidagi masofa necha santimetr?`, a: ["7"] },
    { q: String.raw`★ Aylanada 5 ta nuqta belgilandi. Har ikki nuqtani vatar bilan tutashtirib chiqildi. Hammasi bo'lib nechta vatar hosil bo'ladi?`, a: ["10"], hint: String.raw`Har bir nuqtadan 4 ta vatar chiqadi, lekin har bir vatar ikki marta sanaladi.` },
    { q: String.raw`★ Radiusi 18 sm bo'lgan katta doiraning diametri bo'ylab 3 ta teng kichik doira bir-biriga tegib joylashgan, chetdagilari katta aylanaga ham tegadi. Kichik doiraning radiusi necha santimetr?`, a: ["6"], hint: String.raw`Katta diametr uzunligi uchta kichik diametrga teng.` },
    { q: String.raw`★ Tomoni 20 sm bo'lgan kvadrat ichiga 4 ta teng doira 2 qator, 2 ustun qilib joylashtirilgan: har biri qo'shnilariga va kvadratning ikki tomoniga tegadi. Har bir doiraning radiusi necha santimetr?`, a: ["5"] },
    { q: String.raw`★ Soatning soat mili 6 sm, minut mili 9 sm, ikkalasi bitta markazga o'rnatilgan. Mil uchlari orasidagi masofa eng ko'pi bilan necha santimetr bo'lishi mumkin?`, a: ["15"], hint: String.raw`Millar qarama-qarshi tomonga qaraganda uchlar markazdan ikki tomonda bo'ladi.` }
  ],
  test: [
    {
      q: String.raw`Aylana markazini aylanadagi nuqta bilan tutashtiruvchi kesma qanday ataladi?`,
      o: [String.raw`Diametr`, String.raw`Vatar`, String.raw`Radius`, String.raw`Yoy`],
      c: 2,
      e: String.raw`Ta'rif bo'yicha bu — radius. Diametr markazdan o'tib, aylanadagi ikki nuqtani tutashtiradi; yoy — kesma emas, egri chiziq.`
    },
    {
      q: String.raw`Aylananing radiusi 9 sm. Diametri nechaga teng?`,
      o: [String.raw`18 sm`, String.raw`4,5 sm`, String.raw`9 sm`, String.raw`81 sm`],
      c: 0,
      e: String.raw`$d = 2r = 2 \cdot 9 = 18$ sm. 4,5 sm — ikkiga bo'lish xatosi, 81 — kvadratga oshirish xatosi.`
    },
    {
      q: String.raw`Qaysi gap to'g'ri?`,
      o: [String.raw`Doira — aylananing chegarasi`, String.raw`Aylana — doiraning chegarasi`, String.raw`Aylananing yuzi bor, doiraning esa yo'q`, String.raw`Aylana va doira — bir xil tushuncha`],
      c: 1,
      e: String.raw`Aylana — chiziq, u doirani chegaralaydi. Doira — aylana va uning ichki qismi; yuz doiraga tegishli.`
    },
    {
      q: String.raw`Doiraning diametri 27 sm. Radiusi nechaga teng?`,
      o: [String.raw`54 sm`, String.raw`13 sm`, String.raw`14 sm`, String.raw`13,5 sm`],
      c: 3,
      e: String.raw`$r = 27 : 2 = 13{,}5$ sm. 54 — ikkiga ko'paytirilgan; 13 va 14 — yaxlitlash xatosi.`
    },
    {
      q: String.raw`Aylananing eng uzun vatari qaysi?`,
      o: [String.raw`Radius`, String.raw`Diametr`, String.raw`Markazdan eng uzoq vatar`, String.raw`Eng uzun vatar yo'q`],
      c: 1,
      e: String.raw`Diametr — markazdan o'tuvchi vatar, u eng uzun: $d = 2r$. Markazdan uzoqlashgan sari vatar qisqaradi.`
    },
    {
      q: String.raw`Aylananing radiusi 7 sm, O — markaz, $OM = 9$ sm. M nuqta qayerda?`,
      o: [String.raw`Aylana ichida`, String.raw`Aylana ustida`, String.raw`Aylana tashqarisida`, String.raw`Markazda`],
      c: 2,
      e: String.raw`$9 \gt 7$, ya'ni $OM \gt r$ — nuqta tashqarida.`
    },
    {
      q: String.raw`Chorak doira nimalar bilan chegaralangan?`,
      o: [String.raw`Chorak aylana yoyi va bitta diametr`, String.raw`Faqat chorak aylana yoyi`, String.raw`To'rtta radius`, String.raw`Chorak aylana yoyi va ikkita radius`],
      c: 3,
      e: String.raw`Chorak doira chorak yoy va o'zaro perpendikulyar ikki radius bilan chegaralangan. Yoy va diametr — yarim doiraning chegarasi.`
    },
    {
      q: String.raw`Aylananing diametri 16 sm, O — markaz, $OA = 10$ sm. A nuqta qayerda?`,
      o: [String.raw`Aylana tashqarisida`, String.raw`Aylana ichida`, String.raw`Aylana ustida`, String.raw`Aniqlab bo'lmaydi`],
      c: 0,
      e: String.raw`$r = 16 : 2 = 8$ sm, $10 \gt 8$ — tashqarida. "Ichida" — masofani diametr (16) bilan solishtirish xatosi.`
    },
    {
      q: String.raw`Kvadrat ichiga doira chizilgan (doira to'rttala tomonga tegadi). Kvadratning perimetri 48 sm. Doiraning radiusi nechaga teng?`,
      o: [String.raw`12 sm`, String.raw`6 sm`, String.raw`24 sm`, String.raw`4 sm`],
      c: 1,
      e: String.raw`Tomon $48 : 4 = 12$ sm — bu doiraning diametri. $r = 12 : 2 = 6$ sm. 12 sm — diametrni radius deb olish xatosi.`
    },
    {
      q: String.raw`Ikki aylana tashqaridan urinadi. Markazlari orasidagi masofa 15 sm, bitta aylananing radiusi 9 sm. Ikkinchisining diametri nechaga teng?`,
      o: [String.raw`6 sm`, String.raw`24 sm`, String.raw`12 sm`, String.raw`3 sm`],
      c: 2,
      e: String.raw`Tashqi urinishda masofa $= R + r$: $r = 15 - 9 = 6$ sm, diametr $2 \cdot 6 = 12$ sm. 6 sm — radius, diametr emas.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1) — \"Doira va aylana\" bo'limi, \"Doira va aylana elementlari\" mavzusi, 127–133-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — aylana va markaz ta'riflari (15–17-ta'riflar).",
    "A. V. Pogorelov. \"Geometriya 7–11\". Moskva, Prosveshchenie — aylana, vatar va diametr.",
    "Encyclopaedia Britannica: \"Circle\" va \"Pi\" maqolalari."
  ]
};
