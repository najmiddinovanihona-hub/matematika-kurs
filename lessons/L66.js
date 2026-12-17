// 66-dars: Bissektrisa; tomonlar va burchaklar munosabati
export default {
  n: 66,
  title: "Bissektrisa; tomonlar va burchaklar munosabati",
  book: "G7, 135–138",
  goals: [
    "Bu darsdan keyin siz nuqtadan to'g'ri chiziqqacha masofa nima ekanini va burchak bissektrisasining asosiy xossasini (bissektrisa nuqtasi burchak tomonlaridan teng uzoqlikda) tushuntira olasiz.",
    "Bu darsdan keyin siz bissektrisa xossasidan foydalanib masofalar va burchaklarni topa olasiz, uchburchak bissektrisalari orasidagi burchakni hisoblay olasiz.",
    "Bu darsdan keyin siz uchburchakda katta tomon qarshisida katta burchak, katta burchak qarshisida katta tomon yotishini bilasiz va tomonlarni, burchaklarni taqqoslay olasiz.",
    "Bu darsdan keyin siz uchburchak tengsizligini qo'llab, berilgan kesmalardan uchburchak yasash mumkinligini tekshira olasiz va noma'lum tomon chegaralarini topa olasiz."
  ],
  theory: String.raw`
<h3>Nuqtadan to'g'ri chiziqqacha masofa — perpendikulyar uzunligi</h3>
<p>Bugungi darsning birinchi yarmi <b>bissektrisa</b> haqida, ikkinchi yarmi esa uchburchakning <b>tomonlari va burchaklari</b> qanday bog'langani haqida. Ikkala mavzuda ham bitta savol bor: «qaysi biri uzunroq, qaysi biri qisqaroq?». Shuning uchun avval masofa tushunchasini aniqlab olamiz.</p>
<p>Tekislikda $a$ to'g'ri chiziq va unda yotmagan $P$ nuqta berilgan bo'lsin. $P$ nuqtadan to'g'ri chiziqqa juda ko'p kesmalar o'tkazish mumkin: $PH$, $PK$ va hokazo. Ular ichida bittasi alohida — $a$ ga <b>perpendikulyar</b> bo'lgan $PH$ kesma ($PH \perp a$). U eng qisqasi bo'ladi. Qolgan kesmalar <b>og'malar</b> deyiladi.</p>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="P nuqtadan a to'g'ri chiziqqa tushirilgan PH perpendikulyar va og'ma PK"><line x1="30" y1="200" x2="490" y2="200" stroke="currentColor" stroke-width="2"/><line x1="240" y1="60" x2="240" y2="200" stroke="var(--red)" stroke-width="3"/><line x1="240" y1="60" x2="390" y2="200" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6"/><path d="M240,186 L254,186 L254,200" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="240" cy="60" r="5" fill="currentColor"/><circle cx="240" cy="200" r="4" fill="currentColor"/><circle cx="390" cy="200" r="4" fill="currentColor"/><text x="240" y="36"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">P</text><text x="240" y="226"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">H</text><text x="390" y="226"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">K</text><text x="478" y="184"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">a</text><text x="206" y="130"  fill="currentColor" font-size="17" text-anchor="middle" dominant-baseline="middle" font-weight="700">PH</text><text x="345" y="118"  fill="currentColor" font-size="17" text-anchor="middle" dominant-baseline="middle">PK</text></svg><figcaption>$PH \perp a$ — perpendikulyar, $PK$ — og'ma. $PH$ uzunligi — $P$ nuqtadan $a$ to'g'ri chiziqqacha masofa.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Nuqtadan to'g'ri chiziqqacha bo'lgan <b>masofa</b> deb shu nuqtadan to'g'ri chiziqqa tushirilgan <b>perpendikulyarning uzunligiga</b> aytiladi. $H$ nuqta — perpendikulyarning <b>asosi</b>.</div>
<p>Nega aynan perpendikulyar? $PHK$ uchburchakka qarang: unda $\angle H = 90^\circ$. Uchburchak burchaklari yig'indisi $180^\circ$ bo'lgani uchun qolgan ikki burchak o'tkir, ya'ni $\angle K < 90^\circ = \angle H$. Bugun isbotlaydigan teoremamizga ko'ra katta burchak qarshisida katta tomon yotadi, demak $PK > PH$. Og'ma doim perpendikulyardan uzun.</p>
<div class="box tip"><b>Eslab qoling.</b> «Nuqtadan devorgacha masofa» deganda devorga <b>tik</b> o'lchangan masofa tushuniladi, qiya emas. Geometriyada ham xuddi shunday: masofa = perpendikulyar uzunligi.</div>

<h3>Bissektrisa burchakni teng ikkiga bo'ladi</h3>
<p>Eslatib o'tamiz: burchak uchidan chiqib, uni ikkita teng burchakka ajratuvchi nur <b>burchak bissektrisasi</b> deyiladi. Agar $OC$ nur $\angle AOB$ ning bissektrisasi bo'lsa, $$\angle AOC = \angle COB = \frac{1}{2}\angle AOB.$$</p>
<div class="box ex"><b>1-misol.</b> $\angle AOB = 84^\circ$, $OK$ — uning bissektrisasi. $\angle AOK$ ni toping.<ol class="steps"><li>Bissektrisa burchakni teng ikkiga bo'ladi.</li><li>$\angle AOK = 84^\circ : 2 = 42^\circ$.</li></ol><p><b>Javob:</b> $42^\circ$.</p></div>
<div class="box ex"><b>2-misol.</b> $\angle AOB = 50^\circ$ va $\angle BOC = 80^\circ$ burchaklar qo'shni joylashgan ($OB$ nur ular uchun umumiy tomon, $OA$ va $OC$ esa turli tomonda). Bu burchaklarning bissektrisalari orasidagi burchakni toping.<ol class="steps"><li>Birinchi bissektrisa $OB$ bilan $50^\circ : 2 = 25^\circ$ burchak hosil qiladi.</li><li>Ikkinchi bissektrisa $OB$ bilan $80^\circ : 2 = 40^\circ$ burchak hosil qiladi.</li><li>Ular $OB$ ning ikki tomonida yotadi, shuning uchun burchaklar qo'shiladi: $25^\circ + 40^\circ = 65^\circ$.</li></ol><p><b>Javob:</b> $65^\circ$.</p></div>
<p>Xususan, <b>qo'shni burchaklar</b> (yig'indisi $180^\circ$) bissektrisalari orasidagi burchak doim $180^\circ : 2 = 90^\circ$ ga teng: qo'shni burchaklar bissektrisalari <b>perpendikulyar</b>.</p>

<h3>Asosiy teorema: bissektrisa nuqtasi tomonlardan teng uzoqlikda</h3>
<div class="box rule"><b>Teorema.</b> Burchak bissektrisasining ixtiyoriy nuqtasidan burchak tomonlarigacha bo'lgan masofalar o'zaro teng.</div>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="O burchak, OC bissektrisa, D nuqtadan tomonlarga DA va DB perpendikulyarlar"><line x1="50" y1="230" x2="155.2" y2="14.3" stroke="currentColor" stroke-width="2"/><line x1="50" y1="230" x2="490" y2="230" stroke="currentColor" stroke-width="2"/><line x1="50" y1="230" x2="389.2" y2="18" stroke="var(--blue2)" stroke-width="2.5"/><path d="M102,230 A52,52 0 0 0 94.1,202.4" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M102.6,197.1 A62,62 0 0 0 77.2,174.3" fill="none" stroke="var(--blue2)" stroke-width="2"/><line x1="245.1" y1="108.1" x2="135.5" y2="54.7" stroke="var(--red)" stroke-width="3"/><line x1="245.1" y1="108.1" x2="245.1" y2="230" stroke="var(--red)" stroke-width="3"/><path d="M130.2,65.5 L141,70.7 L146.3,59.9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M233.1,230 L233.1,218 L245.1,218" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M197.4,74.8 L189.5,91 M191.1,71.8 L183.2,88" stroke="var(--red)" stroke-width="2"/><path d="M236.1,165.6 L254.1,165.6 M236.1,172.6 L254.1,172.6" stroke="var(--red)" stroke-width="2"/><circle cx="245.1" cy="108.1" r="5" fill="currentColor"/><text x="32" y="236"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">O</text><text x="119.5" y="44.7"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">A</text><text x="245.1" y="254"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">B</text><text x="255.1" y="86.1"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">D</text><text x="401.2" y="4"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">C</text></svg><figcaption>$OC$ — bissektrisa, $D \in OC$, $DA \perp OA$, $DB \perp OB$. Teorema: $DA = DB$.</figcaption></figure>
<p><b>Berilgan:</b> $OC$ — $O$ burchakning bissektrisasi, $D$ — $OC$ dagi ixtiyoriy nuqta, $DA$ va $DB$ — burchak tomonlariga tushirilgan perpendikulyarlar ($DA \perp OA$, $DB \perp OB$).<br><b>Isbotlash kerak:</b> $DA = DB$.</p>
<p><b>Isbot.</b> $OAD$ va $OBD$ uchburchaklarni qaraymiz.</p>
<ol>
<li>$\angle AOD = \angle BOD$, chunki $OD$ — bissektrisa.</li>
<li>$\angle OAD = \angle OBD = 90^\circ$, chunki $DA$ va $DB$ — perpendikulyarlar.</li>
<li>Uchburchak burchaklari yig'indisi $180^\circ$, shuning uchun uchinchi burchaklar ham teng: $\angle ODA = 90^\circ - \angle AOD = 90^\circ - \angle BOD = \angle ODB$.</li>
<li>$OD$ tomon — ikkala uchburchak uchun <b>umumiy</b>.</li>
<li>Demak, bir tomon ($OD$) va unga yopishgan ikki burchak bo'yicha (tenglikning 2-alomati) $\triangle OAD = \triangle OBD$. Boshqacha aytganda, bu to'g'ri burchakli uchburchaklarning gipotenuzalari va bittadan o'tkir burchaklari teng.</li>
<li>Teng uchburchaklarda mos tomonlar teng: $DA = DB$.</li>
</ol>
<p>Teorema isbotlandi. Shu bilan birga $OA = OB$ ekani ham chiqdi: bissektrisa nuqtasidan tushirilgan perpendikulyarlarning asoslari burchak uchidan bir xil masofada yotadi.</p>
<div class="box tip"><b>Eslab qoling.</b> Bissektrisa — o'ziga xos «simmetriya o'qi». Agar burchakni qog'ozga chizib, bissektrisa bo'ylab buklasangiz, bir tomoni ikkinchisining ustiga tushadi, $DA$ perpendikulyar esa $DB$ ning ustiga aniq tushadi.</div>
<div class="box ex"><b>3-misol.</b> $\angle AOB$ bissektrisasida olingan nuqtadan $OA$ nurgacha masofa $7$ sm. Shu nuqtadan $OB$ nurgacha masofani toping.<ol class="steps"><li>Nuqta bissektrisada yotadi.</li><li>Teorema bo'yicha u ikkala tomondan teng uzoqlikda.</li></ol><p><b>Javob:</b> $7$ sm.</p></div>

<h3>Teskari teorema: tomonlardan teng uzoqlikdagi nuqta bissektrisada yotadi</h3>
<p>Matematikada har bir teoremadan keyin «teskarisi ham to'g'rimi?» deb so'rash foydali. Bu yerda javob — ha.</p>
<div class="box rule"><b>Teskari teorema.</b> Burchakning ichida olingan va uning tomonlaridan teng uzoqlikda yotgan nuqta shu burchakning bissektrisasida yotadi.</div>
<p><b>Isbot g'oyasi.</b> $N$ nuqta $\angle AOB$ ichida, $NA \perp OA$, $NB \perp OB$ va $NA = NB$ bo'lsin. $OAN$ va $OBN$ to'g'ri burchakli uchburchaklarda $ON$ gipotenuza umumiy, $NA = NB$ katetlar teng. To'g'ri burchakli uchburchaklar tengligining «gipotenuza va katet» alomatiga ko'ra $\triangle OAN = \triangle OBN$. Demak, $\angle AON = \angle BON$, ya'ni $ON$ — bissektrisa.</p>
<p>Ikkala teoremani birlashtirib aytish mumkin: <b>burchak ichidagi nuqta uning tomonlaridan teng uzoqlikda bo'lishi uchun u bissektrisada yotishi zarur va yetarli.</b> Shuning uchun bissektrisani ba'zan «burchak tomonlaridan teng uzoqlikdagi nuqtalar to'plami» deb ham ta'riflashadi.</p>
<div class="box fact"><b>Hayotda.</b> Ikki to'g'ri devor burchak hosil qilgan bog'da ikkala devordan bir xil uzoqlikda yuradigan yo'lak qilmoqchimiz. Bunday yo'lak — devorlar orasidagi burchakning bissektrisasi! Undagi har bir skameykadan ikkala devorgacha masofa bir xil bo'ladi.</div>

<h3>Bissektrisa xossasi bo'yicha masalalar</h3>
<div class="box ex"><b>4-misol.</b> $EOF$ burchakning $OL$ bissektrisasida $K$ nuqta olingan. $KE \perp OE$, $KF \perp OF$ va $\angle KOF = 20^\circ$. a) $\angle EOK$ va $\angle OKF$ ni; b) $\angle EOF$ va $\angle EKF$ ni toping.<ol class="steps"><li>$OL$ bissektrisa, shuning uchun $\angle EOK = \angle KOF = 20^\circ$.</li><li>$OKF$ uchburchakda $\angle OFK = 90^\circ$, demak $\angle OKF = 180^\circ - 90^\circ - 20^\circ = 70^\circ$.</li><li>Xuddi shunday $\angle OKE = 70^\circ$ (isbotda ko'rganimizdek $\triangle EOK = \triangle FOK$).</li><li>$\angle EOF = 2 \cdot 20^\circ = 40^\circ$.</li><li>$\angle EKF = \angle EKO + \angle OKF = 70^\circ + 70^\circ = 140^\circ$.</li></ol><p><b>Javob:</b> a) $20^\circ$ va $70^\circ$; b) $40^\circ$ va $140^\circ$.</p></div>
<p>E'tibor bering: $OEKF$ to'rtburchakda $\angle EOF + \angle EKF = 40^\circ + 140^\circ = 180^\circ$, chunki qolgan ikki burchak to'g'ri burchaklar va to'rtburchak burchaklari yig'indisi $360^\circ$.</p>
<div class="box ex"><b>5-misol.</b> $\angle O = 60^\circ$, $C$ nuqta uning bissektrisasida yotadi va $OC = 14$ sm. $C$ nuqtadan burchak tomonlarigacha masofani toping.<ol class="steps"><li>$C$ dan $OA$ tomonga $CA$ perpendikulyar tushiramiz. $OAC$ — to'g'ri burchakli uchburchak, $OC$ — gipotenuza.</li><li>Bissektrisa $60^\circ$ ni teng ikkiga bo'ladi: $\angle AOC = 30^\circ$.</li><li>$30^\circ$ li burchak qarshisidagi katet gipotenuzaning yarmiga teng: $CA = 14 : 2 = 7$ sm.</li><li>Teorema bo'yicha $C$ dan ikkinchi tomongacha masofa ham $7$ sm.</li></ol><p><b>Javob:</b> $7$ sm.</p></div>

<h3>Uchburchak bissektrisalari bitta nuqtada kesishadi</h3>
<p>Uchburchakning bissektrisasi — uchburchak burchagi bissektrisasining uchdan qarshidagi tomongacha bo'lgan kesmasi. Har bir uchburchakda uchta bissektrisa bor. Ajoyib fakt: ular doim <b>bitta nuqtada</b> kesishadi.</p>
<figure class="fig"><svg viewBox="0 0 530 290" role="img" aria-label="Uchburchakning uchta bissektrisasi bitta I nuqtada kesishadi va I markazli aylana uchala tomonga urinadi"><polygon points="50,250 480,250 170,40" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><circle cx="198.7" cy="163.7" r="86.3" fill="none" stroke="var(--blue2)" stroke-width="2"/><line x1="50" y1="250" x2="281.6" y2="115.6" stroke="var(--red)" stroke-width="2"/><line x1="480" y1="250" x2="114.1" y2="137.7" stroke="var(--red)" stroke-width="2"/><line x1="170" y1="40" x2="218.8" y2="250" stroke="var(--red)" stroke-width="2"/><line x1="198.7" y1="163.7" x2="247.1" y2="92.2" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="198.7" y1="163.7" x2="123.8" y2="120.9" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="198.7" y1="163.7" x2="198.7" y2="250" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="198.7" cy="163.7" r="5" fill="currentColor"/><text x="31.3" y="257.1"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">A</text><text x="499.2" y="255.5"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">B</text><text x="161.8" y="21.8"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">C</text><text x="212.7" y="147.7"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">I</text></svg><figcaption>Uchala bissektrisa $I$ nuqtada kesishadi; $I$ dan tomonlargacha masofalar (uzuq chiziqlar) teng.</figcaption></figure>
<p><b>Nega?</b> $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishsin. $I$ nuqta $A$ bissektrisasida yotadi, demak u $AB$ va $AC$ tomonlardan teng uzoqlikda. $I$ nuqta $B$ bissektrisasida ham yotadi, demak u $AB$ va $BC$ dan teng uzoqlikda. Bundan $I$ nuqta uchala tomondan teng uzoqlikda, xususan $AC$ va $BC$ dan ham. Teskari teoremaga ko'ra $I$ nuqta $C$ burchak bissektrisasida ham yotadi!</p>
<div class="box rule"><b>Qoida.</b> Uchburchakning uchala bissektrisasi bitta nuqtada kesishadi. Bu nuqta uchburchakning uchala tomonidan teng uzoqlikda yotadi.</div>
<p>Shu sababli $I$ markazli va radiusi shu masofaga teng aylana uchala tomonga «tegib» o'tadi — bu uchburchakka <b>ichki chizilgan aylana</b>. U haqida keyinroq batafsil o'rganasiz; hozircha shuni bilish kifoya: uning markazi — bissektrisalarning kesishish nuqtasi.</p>
<div class="box ex"><b>6-misol.</b> $ABC$ uchburchakda $\angle A = 70^\circ$, $\angle B = 50^\circ$. $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishadi. $\angle AIB$ ni toping.<ol class="steps"><li>$\angle IAB = 70^\circ : 2 = 35^\circ$, $\angle IBA = 50^\circ : 2 = 25^\circ$.</li><li>$AIB$ uchburchakda: $\angle AIB = 180^\circ - 35^\circ - 25^\circ = 120^\circ$.</li></ol><p><b>Javob:</b> $120^\circ$.</p></div>
<p>Umumiy holda: $\angle AIB = 180^\circ - \frac{\angle A + \angle B}{2}$. Lekin $\angle A + \angle B = 180^\circ - \angle C$, shuning uchun $$\angle AIB = 180^\circ - \frac{180^\circ - \angle C}{2} = 90^\circ + \frac{\angle C}{2}.$$ Tekshiramiz: 6-misolda $\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ$, $90^\circ + 30^\circ = 120^\circ$. To'g'ri!</p>
<div class="box ex"><b>7-misol.</b> Teng tomonli uchburchakning ikkita bissektrisasi kesishganda hosil bo'lgan burchaklarni toping.<ol class="steps"><li>Teng tomonli uchburchakning har bir burchagi $60^\circ$.</li><li>Bissektrisalar burchaklarni $30^\circ$ dan bo'ladi, kesishish nuqtasidagi uchburchakda: $180^\circ - 30^\circ - 30^\circ = 120^\circ$.</li><li>Unga qo'shni burchak: $180^\circ - 120^\circ = 60^\circ$.</li></ol><p><b>Javob:</b> $120^\circ$ va $60^\circ$.</p></div>
<div class="box ex"><b>8-misol.</b> $ABC$ uchburchakda $\angle A = 80^\circ$, $\angle C = 40^\circ$, $BD$ — bissektrisa ($D$ nuqta $AC$ da). $\angle ADB$ va $\angle BDC$ ni toping.<ol class="steps"><li>$\angle B = 180^\circ - 80^\circ - 40^\circ = 60^\circ$, demak $\angle ABD = \angle DBC = 30^\circ$.</li><li>$ABD$ uchburchakda: $\angle ADB = 180^\circ - 80^\circ - 30^\circ = 70^\circ$.</li><li>$\angle BDC$ — $\angle ADB$ ga qo'shni: $180^\circ - 70^\circ = 110^\circ$. (Tekshirish: $BDC$ uchburchakda $30^\circ + 40^\circ + 110^\circ = 180^\circ$.)</li></ol><p><b>Javob:</b> $\angle ADB = 70^\circ$, $\angle BDC = 110^\circ$.</p></div>

<h3>Gipotenuzaga tushirilgan mediana — gipotenuzaning yarmi</h3>
<p>Darslikning shu qismida to'g'ri burchakli uchburchak haqida yana bitta chiroyli fakt bor.</p>
<div class="box rule"><b>Teorema.</b> To'g'ri burchakli uchburchakning gipotenuzaga tushirilgan medianasi gipotenuzaning yarmiga teng.</div>
<figure class="fig"><svg viewBox="0 0 520 270" role="img" aria-label="To'g'ri burchakli ABC uchburchak, C to'g'ri burchak, CD gipotenuzaga tushirilgan mediana, DA = DB = DC"><polygon points="70,50 440,230 70,230" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><path d="M70,214 L86,214 L86,230" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="70" y1="230" x2="255" y2="140" stroke="var(--red)" stroke-width="3"/><path d="M158.6,103.1 L166.4,86.9" stroke="var(--red)" stroke-width="2.4"/><path d="M343.6,193.1 L351.4,176.9" stroke="var(--red)" stroke-width="2.4"/><path d="M166.4,193.1 L158.6,176.9" stroke="var(--red)" stroke-width="2.4"/><circle cx="255" cy="140" r="5" fill="currentColor"/><text x="50" y="40"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">A</text><text x="462" y="240"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">B</text><text x="50" y="246"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">C</text><text x="265" y="118"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">D</text></svg><figcaption>$\angle C = 90^\circ$, $D$ — gipotenuza o'rtasi: $DA = DB = DC$.</figcaption></figure>
<p>$ABC$ uchburchakda $\angle C = 90^\circ$, $D$ — $AB$ gipotenuzaning o'rtasi. U holda $$CD = AD = DB = \frac{AB}{2}.$$ Ya'ni gipotenuzaning o'rtasi uchburchakning uchala uchidan bir xil uzoqlikda yotadi. (Isbot g'oyasi: $B$ nuqtadan $CB$ ga perpendikulyar chiqarib, unda $BE = AC$ kesma qo'yiladi; $\triangle ABC = \triangle ECB$ ikki katet bo'yicha, bundan $\angle ABC = \angle ECB$ va $DCB$ uchburchak teng yonli bo'lib chiqadi.)</p>
<div class="box ex"><b>9-misol.</b> To'g'ri burchakli uchburchakning gipotenuzaga tushirilgan medianasi $8$ sm, bir burchagi $60^\circ$. Gipotenuza va qisqa katetni toping.<ol class="steps"><li>Gipotenuza medianadan ikki marta uzun: $2 \cdot 8 = 16$ sm.</li><li>Ikkinchi o'tkir burchak $90^\circ - 60^\circ = 30^\circ$.</li><li>$30^\circ$ qarshisidagi katet — qisqa katet, u gipotenuzaning yarmi: $16 : 2 = 8$ sm.</li></ol><p><b>Javob:</b> gipotenuza $16$ sm, qisqa katet $8$ sm.</p></div>

<h3>Katta tomon qarshisida katta burchak yotadi</h3>
<p>Endi darsning ikkinchi qismiga o'tamiz. Uchburchakda har bir tomon bitta burchak <b>qarshisida</b> yotadi: $BC$ tomon $\angle A$ qarshisida, $CA$ tomon $\angle B$ qarshisida, $AB$ tomon $\angle C$ qarshisida. Qulay belgilash: tomonlarni qarshisidagi uchning kichik harfi bilan belgilashadi: $a = BC$, $b = CA$, $c = AB$.</p>
<figure class="fig"><svg viewBox="0 0 520 290" role="img" aria-label="ABC uchburchak: AB = 12, BC = 10, CA = 7; eng katta burchak C, eng kichigi B"><polygon points="70,250 454,250 194,63.5" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><line x1="70" y1="250" x2="454" y2="250" stroke="var(--red)" stroke-width="4"/><path d="M179.6,85.1 A26,26 0 0 0 215.1,78.6" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M100,250 A30,30 0 0 0 86.6,225" fill="none" stroke="currentColor" stroke-width="2"/><path d="M421.5,226.7 A40,40 0 0 0 414,250" fill="none" stroke="var(--blue2)" stroke-width="2"/><line x1="194" y1="63.5" x2="70" y2="250" stroke="var(--blue2)" stroke-width="4"/><text x="51.2" y="256.9"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">A</text><text x="473.2" y="255.6"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">B</text><text x="187.2" y="44.7"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">C</text><text x="262" y="274"  fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">12</text><text x="344.7" y="149.1"  fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">10</text><text x="110.9" y="150.6"  fill="currentColor" font-size="18" text-anchor="middle" dominant-baseline="middle">7</text></svg><figcaption>Eng uzun tomon $AB = 12$ qarshisida eng katta burchak $C$, eng qisqa tomon $CA = 7$ qarshisida eng kichik burchak $B$.</figcaption></figure>
<div class="box rule"><b>Teorema.</b> Uchburchakning katta tomoni qarshisida katta burchak yotadi.</div>
<p><b>Berilgan:</b> $\triangle ABC$, $AB > AC$. <b>Isbotlash kerak:</b> $\angle C > \angle B$.</p>
<ol>
<li>$AB$ tomonga $A$ uchidan boshlab $AD = AC$ kesma qo'yamiz. $AB > AC$ bo'lgani uchun $D$ nuqta $AB$ kesmaning ichida yotadi, $CD$ kesma esa $C$ burchakni ikki qismga bo'ladi. Shuning uchun $\angle C > \angle ACD$.</li>
<li>$ACD$ uchburchak teng yonli ($AD = AC$), demak asosdagi burchaklar teng: $\angle ACD = \angle ADC$.</li>
<li>$\angle ADC$ — $CDB$ uchburchakning <b>tashqi burchagi</b>. Tashqi burchak o'ziga qo'shni bo'lmagan ichki burchakdan katta: $\angle ADC > \angle B$.</li>
<li>Natijada: $\angle C > \angle ACD = \angle ADC > \angle B$, ya'ni $\angle C > \angle B$.</li>
</ol>
<div class="box rule"><b>Teskari teorema.</b> Uchburchakning katta burchagi qarshisida katta tomon yotadi.</div>
<p>Teskari teoremani «teskarisini faraz qilish» usuli bilan isbotlash mumkin. $\angle C > \angle B$ bo'lsin. Agar $AB = AC$ bo'lsa, uchburchak teng yonli bo'lib, $\angle C = \angle B$ bo'lar edi — ziddiyat. Agar $AB < AC$ bo'lsa, to'g'ri teoremaga ko'ra $\angle C < \angle B$ bo'lar edi — yana ziddiyat. Demak, faqat $AB > AC$ qoladi.</p>
<table class="tbl">
<tr><th>Burchaklar</th><th>Qarshisidagi tomonlar</th></tr>
<tr><td>$\angle A > \angle B$</td><td>$BC > CA$ ($a > b$)</td></tr>
<tr><td>$\angle A = \angle B$</td><td>$BC = CA$ (teng yonli)</td></tr>
<tr><td>$\angle A < \angle B$</td><td>$BC < CA$ ($a < b$)</td></tr>
<tr><td>Eng katta burchak</td><td>Eng uzun tomon</td></tr>
<tr><td>Eng kichik burchak</td><td>Eng qisqa tomon</td></tr>
</table>
<p><b>Muhim natijalar:</b></p>
<ul>
<li>Teng yonli uchburchakda teng tomonlar qarshisida teng burchaklar yotadi (va aksincha) — buni oldin ham isbotlagan edik.</li>
<li>Teng tomonli uchburchakda uchala burchak teng, har biri $60^\circ$.</li>
<li>To'g'ri burchakli uchburchakda $90^\circ$ — eng katta burchak, demak <b>gipotenuza eng uzun tomon</b>: u har bir katetdan uzun.</li>
<li>O'tmas burchakli uchburchakda o'tmas burchak qarshisidagi tomon eng uzun.</li>
</ul>
<div class="box ex"><b>10-misol.</b> $ABC$ uchburchakda $AB = 12$ sm, $BC = 10$ sm, $CA = 7$ sm. Eng katta va eng kichik burchaklarni aniqlang.<ol class="steps"><li>Eng uzun tomon — $AB = 12$, u $\angle C$ qarshisida yotadi.</li><li>Eng qisqa tomon — $CA = 7$, u $\angle B$ qarshisida yotadi.</li></ol><p><b>Javob:</b> eng katta burchak — $\angle C$, eng kichigi — $\angle B$.</p></div>
<div class="box ex"><b>11-misol.</b> $ABC$ uchburchakda $\angle A = 25^\circ$, $\angle B = 100^\circ$. Tomonlarni taqqoslang.<ol class="steps"><li>$\angle C = 180^\circ - 25^\circ - 100^\circ = 55^\circ$.</li><li>Burchaklar tartibi: $\angle B > \angle C > \angle A$.</li><li>Qarshisidagi tomonlar ham shu tartibda: $\angle B$ qarshisida $AC$, $\angle C$ qarshisida $AB$, $\angle A$ qarshisida $BC$.</li></ol><p><b>Javob:</b> $AC > AB > BC$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Burchakni unga <b>yopishgan</b> tomon bilan bog'lash. $\angle A$ ga $AB$ va $AC$ tomonlar yopishgan, lekin uning <b>qarshisida</b> $BC$ yotadi. Qoidani «burchak uchi harfi tomon nomida yo'q» deb eslang: $\angle A$ qarshisida — $A$ harfisiz tomon, ya'ni $BC$.</div>

<h3>Uchburchak tengsizligi: to'g'ri yo'l doim qisqaroq</h3>
<p>Shahar bog'larida o'tloq ustidan qiya o'tgan so'qmoqlarni ko'rgansiz. Odamlar shoshganida burchakdagi yo'lakni aylanib o'tmay, to'g'ridan yurishadi va bilmagan holda <b>uchburchak tengsizligidan</b> foydalanishadi.</p>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="A dan C ga to'g'ri yo'l AC, aylanma yo'l A dan B orqali C ga"><line x1="50" y1="220" x2="290" y2="60" stroke="currentColor" stroke-width="2.5"/><line x1="290" y1="60" x2="470" y2="220" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="220" x2="470" y2="220" stroke="var(--red)" stroke-width="3.5"/><circle cx="50" cy="220" r="5" fill="currentColor"/><circle cx="290" cy="60" r="5" fill="currentColor"/><circle cx="470" cy="220" r="5" fill="currentColor"/><text x="30" y="236"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">A</text><text x="290" y="36"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">B</text><text x="492" y="236"  fill="currentColor" font-size="20" text-anchor="middle" dominant-baseline="middle">C</text><text x="260" y="246"  fill="currentColor" font-size="17" text-anchor="middle" dominant-baseline="middle">AC — eng qisqa yo'l</text><text x="140" y="122"  fill="currentColor" font-size="17" text-anchor="middle" dominant-baseline="middle">AB</text><text x="410" y="122"  fill="currentColor" font-size="17" text-anchor="middle" dominant-baseline="middle">BC</text></svg><figcaption>Aylanma yo'l $AB + BC$ to'g'ri yo'l $AC$ dan doim uzun: $AC < AB + BC$.</figcaption></figure>
<div class="box rule"><b>Teorema (uchburchak tengsizligi).</b> Uchburchakning istalgan tomoni qolgan ikki tomoni yig'indisidan kichik: $$AC < AB + BC.$$</div>
<p><b>Isbot.</b> $AB$ nurning davomiga $BD = BC$ kesma qo'yamiz. $BCD$ uchburchak teng yonli, shuning uchun $\angle BCD = \angle BDC$. $\angle ACD$ burchak $\angle BCD$ dan katta (uning ichida $CB$ nur bor), demak $\angle ACD > \angle ADC$. $ACD$ uchburchakda katta burchak qarshisida katta tomon yotadi: $AD > AC$. Lekin $AD = AB + BD = AB + BC$. Demak, $AC < AB + BC$.</p>
<p>Uchala tomon uchun yozsak, bir to'g'ri chiziqda yotmagan istalgan $A$, $B$, $C$ nuqtalar uchun $$AB < AC + CB, \quad AC < AB + BC, \quad BC < BA + AC.$$ Agar nuqtalar bir to'g'ri chiziqda yotsa, tengsizliklardan biri <b>tenglikka</b> aylanadi (masalan, $B$ nuqta $A$ va $C$ orasida yotsa, $AC = AB + BC$) — bunday «uchburchak» yassilanib, kesmaga aylanib qoladi.</p>
<p>Tengsizlikdan ayirma uchun ham xulosa chiqadi: $AB < AC + BC$ dan $BC > AB - AC$. Shunday qilib, <b>har bir tomon qolgan ikki tomon yig'indisidan kichik, ayirmasidan esa katta</b>: $$|b - c| < a < b + c.$$</p>
<div class="box tip"><b>Eslab qoling.</b> Uchta kesmadan uchburchak yasash mumkinligini tekshirish uchun uchala tengsizlikni tekshirish shart emas: <b>eng uzun kesma qolgan ikkitasining yig'indisidan kichik</b> bo'lsa, uchburchak mavjud.</div>
<div class="box ex"><b>12-misol.</b> Tomonlari a) $2;\ 3;\ 4$; b) $2;\ 2;\ 4$; d) $3{,}6;\ 1{,}8;\ 5$ bo'lgan uchburchak mavjudmi?<ol class="steps"><li>a) Eng uzuni $4$; $2 + 3 = 5 > 4$ — mavjud.</li><li>b) $2 + 2 = 4$, bu $4$ dan katta emas — mavjud emas (kesmalar bir chiziqqa yotib qoladi).</li><li>d) Eng uzuni $5$; $3{,}6 + 1{,}8 = 5{,}4 > 5$ — mavjud.</li></ol><p><b>Javob:</b> a) ha; b) yo'q; d) ha.</p></div>
<div class="box ex"><b>13-misol.</b> Uchburchakning ikki tomoni $0{,}7$ va $1{,}9$. Uchinchi tomoni butun son bo'lsa, uni toping.<ol class="steps"><li>$x > 1{,}9 - 0{,}7 = 1{,}2$.</li><li>$x < 1{,}9 + 0{,}7 = 2{,}6$.</li><li>$1{,}2 < x < 2{,}6$ oralig'ida yagona butun son — $2$.</li></ol><p><b>Javob:</b> $2$.</p></div>
<div class="box ex"><b>14-misol.</b> Teng yonli uchburchakning ikki tomoni $7$ va $3$. Uchinchi tomonini toping.<ol class="steps"><li>1-hol: yon tomonlar $3$, asos $7$. Tomonlar $3;\ 3;\ 7$: $3 + 3 = 6 < 7$ — uchburchak yo'q.</li><li>2-hol: yon tomonlar $7$, asos $3$. Tomonlar $7;\ 7;\ 3$: $7 + 3 = 10 > 7$ — bor.</li></ol><p><b>Javob:</b> $7$.</p></div>
<div class="box ex"><b>15-misol.</b> Uchburchakning perimetri $34$ dm. Uning bitta tomoni $17$ dm bo'lishi mumkinmi?<ol class="steps"><li>Qolgan ikki tomon yig'indisi $34 - 17 = 17$.</li><li>Tengsizlik bo'yicha $17 < 17$ bo'lishi kerak edi — noto'g'ri.</li><li>Umumiy xulosa: har bir tomon <b>yarim perimetrdan kichik</b> bo'lishi kerak.</li></ol><p><b>Javob:</b> yo'q.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat bitta tengsizlikni (masalan, $2 + 4 > 2$) tekshirib, «mavjud» deb aytish. Eng uzun tomonni tekshirish kerak: $2;\ 2;\ 5$ uchun $2 + 5 > 2$ to'g'ri, ammo $2 + 2 > 5$ noto'g'ri — uchburchak yo'q. Yana bir xato: tenglik holini ($2 + 2 = 4$) uchburchak deb hisoblash.</div>

<h3>Tarixdan: hatto eshak ham biladigan teorema</h3>
<div class="box fact"><b>Tarixdan.</b> Bugungi uchala teorema Evklidning «Negizlar» asarining I kitobida bor: 18- va 19-takliflar — katta tomon qarshisida katta burchak va aksincha, 20-taklif — uchburchak tengsizligi. Qadimgi yunon faylasuflari — epikurchilar 20-taklifni masxara qilib, «buni hatto eshak ham biladi: u pichanga to'g'ri yo'ldan boradi, aylanib o'tmaydi» deyishgan. Bu rivoyatni yunon olimi Prokl o'z sharhida keltirgan. Lekin matematiklar uchun «ravshan» ko'ringan narsa ham isbotlanishi kerak — aynan shu isbotlar geometriyani mustahkam fanga aylantirgan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Navigatorlar, quruvchilar va hatto internet xaritalari ham uchburchak tengsizligidan foydalanadi: ikki nuqta orasidagi to'g'ri masofa har qanday aylanma yo'ldan qisqa. Bu oddiy tengsizlik zamonaviy matematikada «masofa» tushunchasining asosiy talablaridan biri hisoblanadi.</div>

<h3>Xulosa</h3>
<ul>
<li>Nuqtadan to'g'ri chiziqqacha masofa — perpendikulyar uzunligi; og'ma perpendikulyardan uzun.</li>
<li>Bissektrisaning har bir nuqtasi burchak tomonlaridan teng uzoqlikda; aksincha, burchak ichidagi tomonlardan teng uzoq nuqta bissektrisada yotadi.</li>
<li>Uchburchak bissektrisalari bitta nuqtada kesishadi; bu nuqta uchala tomondan teng uzoqda. $\angle AIB = 90^\circ + \frac{\angle C}{2}$.</li>
<li>To'g'ri burchakli uchburchakda gipotenuzaga tushirilgan mediana gipotenuzaning yarmiga teng.</li>
<li>Katta tomon qarshisida katta burchak, katta burchak qarshisida katta tomon yotadi; gipotenuza — eng uzun tomon.</li>
<li>Uchburchak tengsizligi: $|b - c| < a < b + c$. Tekshirish: eng uzun tomon qolgan ikkitasining yig'indisidan kichik bo'lsin.</li>
</ul>
`,
  classwork: [
    { q: String.raw`$OC$ — $\angle AOB$ ning bissektrisasi. $OC$ dagi $D$ nuqtadan $OA$ tomongacha masofa $5$ sm. $D$ dan $OB$ gacha masofa qancha?`,
      steps: String.raw`<ol class="steps"><li>$D$ nuqta bissektrisada yotadi.</li><li>Bissektrisa xossasi: uning har bir nuqtasi burchak tomonlaridan teng uzoqlikda.</li><li>Demak, $D$ dan $OB$ gacha masofa ham $5$ sm.</li></ol>`, a: "5 sm" },
    { q: String.raw`$\angle AOB = 50^\circ$ va $\angle BOC = 80^\circ$ qo'shni joylashgan ($OB$ — umumiy tomon). Ularning bissektrisalari orasidagi burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>Birinchi bissektrisa $OB$ bilan $25^\circ$ hosil qiladi.</li><li>Ikkinchisi $OB$ bilan $40^\circ$ hosil qiladi.</li><li>Ular $OB$ ning turli tomonida: $25^\circ + 40^\circ = 65^\circ$.</li></ol>`, a: "65°" },
    { q: String.raw`$EOF$ burchakning bissektrisasida $K$ nuqta olingan, $KE \perp OE$, $KF \perp OF$, $\angle KOF = 20^\circ$. $\angle OKF$, $\angle EOF$ va $\angle EKF$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$OKF$ uchburchakda $\angle F = 90^\circ$: $\angle OKF = 90^\circ - 20^\circ = 70^\circ$.</li><li>$\angle EOF = 2 \cdot 20^\circ = 40^\circ$.</li><li>$\triangle EOK = \triangle FOK$, shuning uchun $\angle OKE = 70^\circ$ va $\angle EKF = 140^\circ$.</li></ol>`, a: "70°, 40°, 140°" },
    { q: String.raw`$\angle O = 60^\circ$, $C$ nuqta uning bissektrisasida, $OC = 14$ sm. $C$ dan burchak tomonlarigacha masofani toping.`,
      steps: String.raw`<ol class="steps"><li>$C$ dan tomonga perpendikulyar $CA$ tushiramiz; $OAC$ — to'g'ri burchakli, $OC$ — gipotenuza.</li><li>$\angle AOC = 60^\circ : 2 = 30^\circ$.</li><li>$30^\circ$ qarshisidagi katet: $CA = 14 : 2 = 7$ sm; ikkinchi tomongacha ham $7$ sm.</li></ol>`, a: "7 sm" },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 80^\circ$, $\angle C = 40^\circ$, $BD$ — bissektrisa. $\angle ADB$ va $\angle BDC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle B = 180^\circ - 80^\circ - 40^\circ = 60^\circ$, $\angle ABD = 30^\circ$.</li><li>$\angle ADB = 180^\circ - 80^\circ - 30^\circ = 70^\circ$.</li><li>$\angle BDC = 180^\circ - 70^\circ = 110^\circ$.</li></ol>`, a: "70° va 110°" },
    { q: String.raw`Teng tomonli uchburchakning ikki bissektrisasi kesishganda hosil bo'lgan burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Har bir burchak $60^\circ$, bissektrisa uni $30^\circ$ dan bo'ladi.</li><li>Kesishish nuqtasidagi uchburchakda: $180^\circ - 30^\circ - 30^\circ = 120^\circ$.</li><li>Qo'shni burchak: $180^\circ - 120^\circ = 60^\circ$.</li></ol>`, a: "120° va 60°" },
    { q: String.raw`$ABC$ uchburchakda $AB = 12$ sm, $BC = 10$ sm, $CA = 7$ sm. Eng katta va eng kichik burchaklarni aniqlang.`,
      steps: String.raw`<ol class="steps"><li>Eng uzun tomon $AB$, uning qarshisida $\angle C$.</li><li>Eng qisqa tomon $CA$, uning qarshisida $\angle B$.</li></ol>`, a: "eng katta ∠C, eng kichik ∠B" },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 25^\circ$, $\angle B = 100^\circ$. Tomonlarni taqqoslang.`,
      steps: String.raw`<ol class="steps"><li>$\angle C = 180^\circ - 125^\circ = 55^\circ$.</li><li>$\angle B > \angle C > \angle A$.</li><li>Qarshisidagi tomonlar: $AC > AB > BC$.</li></ol>`, a: "AC > AB > BC" },
    { q: String.raw`Tomonlari a) $2;\ 3;\ 4$; b) $2;\ 2;\ 4$; d) $3{,}6;\ 1{,}8;\ 5$ bo'lgan uchburchak mavjudmi?`,
      steps: String.raw`<ol class="steps"><li>a) $2 + 3 = 5 > 4$ — ha.</li><li>b) $2 + 2 = 4$, $4 > 4$ emas — yo'q.</li><li>d) $3{,}6 + 1{,}8 = 5{,}4 > 5$ — ha.</li></ol>`, a: "a) ha; b) yo'q; d) ha" },
    { q: String.raw`Uchburchakning ikki tomoni $0{,}7$ va $1{,}9$, uchinchisi butun son. Uni toping.`,
      steps: String.raw`<ol class="steps"><li>$1{,}9 - 0{,}7 < x < 1{,}9 + 0{,}7$, ya'ni $1{,}2 < x < 2{,}6$.</li><li>Bu oraliqdagi yagona butun son — $2$.</li></ol>`, a: "2" },
    { q: String.raw`Teng yonli uchburchakning ikki tomoni $7$ va $3$. Uchinchi tomonini toping.`,
      steps: String.raw`<ol class="steps"><li>$3;\ 3;\ 7$: $3 + 3 = 6 < 7$ — mumkin emas.</li><li>$7;\ 7;\ 3$: $7 + 3 > 7$ — mumkin.</li></ol>`, a: "7" },
    { q: String.raw`Uchburchakning perimetri $34$ dm. Uning bir tomoni a) $16$ dm; b) $17$ dm bo'lishi mumkinmi?`,
      steps: String.raw`<ol class="steps"><li>Har bir tomon yarim perimetrdan, ya'ni $17$ dm dan kichik bo'lishi kerak.</li><li>a) $16 < 17$ — mumkin (masalan $16;\ 9;\ 9$).</li><li>b) $17 < 17$ emas — mumkin emas.</li></ol>`, a: "a) ha; b) yo'q" }
  ],
  homework: [
    { q: String.raw`$OC$ — $\angle AOB$ ning bissektrisasi. $OC$ dagi nuqtadan $OA$ gacha masofa $7$ sm. Shu nuqtadan $OB$ gacha masofani toping (sm da, faqat son).`, a: ["7"], hint: "Bissektrisa nuqtasi tomonlardan teng uzoqlikda." },
    { q: String.raw`Bissektrisa burchak tomoni bilan $33^\circ$ li burchak hosil qiladi. Burchakni toping (gradusda, faqat son).`, a: ["66"] },
    { q: String.raw`Duradgor $84^\circ$ li burchakni bissektrisa bo'ylab teng ikkiga bo'ldi. Har bir bo'lak necha gradus? (faqat son)`, a: ["42"] },
    { q: String.raw`$\angle AOB = 50^\circ$ va $\angle BOC = 80^\circ$ qo'shni joylashgan ($OB$ — umumiy tomon, $OA$ va $OC$ uning turli tomonida). Bu burchaklar bissektrisalari orasidagi burchakni toping (gradusda).`, a: ["65"] },
    { q: String.raw`Ikki qo'shni burchak (yig'indisi $180^\circ$) bissektrisalari orasidagi burchak necha gradus?`, a: ["90"], hint: "Har bir bissektrisa o'z burchagining yarmini oladi." },
    { q: String.raw`$EOF$ burchakning bissektrisasida $K$ nuqta olingan, $KE \perp OE$, $KF \perp OF$, $\angle KOF = 25^\circ$. $\angle OKF$ ni toping (gradusda).`, a: ["65"] },
    { q: String.raw`Oldingi masala shartida ($\angle KOF = 25^\circ$) $\angle EKF$ ni toping (gradusda).`, a: ["130"] },
    { q: String.raw`$\angle O = 60^\circ$, $C$ nuqta uning bissektrisasida, $OC = 14$ sm. $C$ dan burchak tomonlarigacha masofani toping (sm da).`, a: ["7"], hint: "30° li burchak qarshisidagi katet gipotenuzaning yarmiga teng." },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 80^\circ$, $\angle C = 40^\circ$, $BD$ — bissektrisa. $\angle ABD$ ni toping (gradusda).`, a: ["30"] },
    { q: String.raw`Oldingi masala shartida $\angle ADB$ ni toping (gradusda).`, a: ["70"] },
    { q: String.raw`Teng tomonli uchburchakning ikki bissektrisasi kesishganda hosil bo'lgan o'tmas burchakni toping (gradusda).`, a: ["120"] },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 70^\circ$, $\angle B = 50^\circ$; $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishadi. $\angle AIB$ ni toping (gradusda).`, a: ["120"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 40^\circ$; $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishadi. $\angle AIB$ ni toping (gradusda).`, a: ["110"], hint: "∠AIB = 90° + ∠C : 2." },
    { q: String.raw`To'g'ri burchakli uchburchakning ikki o'tkir burchagi bissektrisalari kesishganda hosil bo'lgan o'tmas burchakni toping (gradusda).`, a: ["135"] },
    { q: String.raw`$ABC$ uchburchakda $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishadi. $I$ dan $AB$ gacha masofa $3$ sm. $I$ dan $AC$ gacha masofani toping (sm da).`, a: ["3"] },
    { q: String.raw`To'g'ri burchakli $ABC$ uchburchakda $\angle C = 90^\circ$, gipotenuza $AB = 12$ sm, $CD$ — mediana. $CD$ ni toping (sm da).`, a: ["6"] },
    { q: String.raw`To'g'ri burchakli uchburchakning gipotenuzaga tushirilgan medianasi $8$ sm, bir burchagi $60^\circ$. Uchburchakning qisqa katetini toping (sm da).`, a: ["8"], hint: "Avval gipotenuzani toping, keyin 30° li burchak qarshisidagi katetni." },
    { q: String.raw`$ABC$ uchburchakda $AB = 12$, $BC = 10$, $CA = 7$. Eng katta burchak qaysi uchda? Faqat uch harfini yozing (masalan A).`, a: ["c", "∠c"] },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 25^\circ$, $\angle B = 100^\circ$. Eng uzun tomonni ikki harf bilan yozing (masalan AB).`, a: ["ac", "ca"] },
    { q: String.raw`$ABC$ uchburchakda $AB = BC > AC$. Eng kichik burchak qaysi uchda? Faqat uch harfini yozing (masalan A).`, a: ["b", "∠b"] },
    { q: String.raw`Uchburchakning o'tmas burchagi qarshisida uning eng qisqa tomoni yotishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Tomonlari $2$, $3$ va $4$ bo'lgan uchburchak mavjudmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Uzunliklari $12$ sm, $23$ sm va $35$ sm bo'lgan kesmalardan uchburchak yasash mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Teng yonli uchburchakning ikki tomoni $4$ sm va $9$ sm. Uning perimetrini toping (sm da).`, a: ["22"] },
    { q: String.raw`Uchburchakning ikki tomoni $0{,}7$ va $1{,}9$. Uchinchi tomoni butun son bo'lsa, uni toping.`, a: ["2"] },
    { q: String.raw`Uchburchakning ikki tomoni $5$ sm va $9$ sm. Uchinchi tomon uzunligi butun son (sm) bo'lsa, u nechta turli qiymat qabul qilishi mumkin?`, a: ["9"], hint: "Ayirmasidan katta, yig'indisidan kichik butun sonlarni sanang." },
    { q: String.raw`Uchburchakning perimetri $34$ dm. Uning bitta tomoni $17$ dm bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Bog'da maktabdan do'konga piyodalar yo'lagi bo'ylab avval $80$ m, keyin burilib $60$ m yuriladi. O'tloq ustidan to'g'ri so'qmoq uzunligi $100$ m. So'qmoq orqali yurgan odam necha metr kam yuradi?`, a: ["40"] },
    { q: String.raw`Uch qishloq bir to'g'ri chiziqda yotmaydi: $A$ dan $B$ gacha $7$ km, $B$ dan $C$ gacha $4$ km. $A$ dan $C$ gacha to'g'ri masofa butun kilometr. U eng ko'pi bilan necha km bo'lishi mumkin?`, a: ["10"] },
    { q: String.raw`Oldingi masala shartida $A$ dan $C$ gacha masofa eng kamida necha km bo'lishi mumkin?`, a: ["4"] },
    { q: String.raw`Ikki to'g'ri devor orasidagi burchak bissektrisasi bo'ylab yo'lak qilindi. Yo'lakdagi skameykadan bir devorgacha masofa $3{,}5$ m. Undan ikkinchi devorgacha masofa necha metr? (o'nli kasrni masalan 2,5 ko'rinishida yozing)`, a: ["3.5", "3,5", "7/2"] },
    { q: String.raw`Oydinda $3$ sm, $4$ sm va $8$ sm li uchta cho'p bor. U ulardan (uchlarini tutashtirib) uchburchak yasay oladimi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Futbol maydonchasi chetida to'g'ri burchakli uchburchak shaklidagi gulzor bor, uning gipotenuzasi $50$ m. To'g'ri burchak uchidan gipotenuza o'rtasigacha masofa necha metr?`, a: ["25"] },
    { q: String.raw`Uzunligi $30$ sm sim bukilib, teng yonli uchburchak yasaldi. Asosi $12$ sm bo'lsa, yon tomoni necha sm?`, a: ["9"] },
    { q: String.raw`Uzunligi $24$ m arqondan qoziqlar yordamida uchburchak yasash kerak. Uning bir tomoni $12$ m bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"], hint: "Har bir tomon yarim perimetrdan kichik bo'lishi kerak." },
    { q: String.raw`Bog'bon uchburchak shaklidagi gulzorning ikki tomonini $2$ m va $5$ m qilib belgiladi. Uchinchi tomon butun metr va gulzor teng yonli uchburchak bo'lishi kerak. Uchinchi tomon necha metr?`, a: ["5"] },
    { q: String.raw`$\star$ Uzunliklari $2$, $3$, $4$, $5$ va $6$ bo'lgan beshta kesmadan uchtasini tanlab, nechta turli uchburchak yasash mumkin?`, a: ["7"], hint: "Barcha 10 ta uchlikni tekshiring: eng uzuni qolgan ikkitasining yig'indisidan kichik bo'lsin." },
    { q: String.raw`$\star$ Perimetri $20$ ga teng, tomonlari butun sonlar bo'lgan nechta turli teng yonli uchburchak mavjud? (teng tomonli bo'lmaydi)`, a: ["4"] },
    { q: String.raw`$\star$ Perimetri $20$ sm, bir tomoni ikkinchisidan $2$ sm uzun, uchinchisidan esa $4$ sm qisqa bo'lgan uchburchak mavjudmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$\star$ Teng yonli uchburchakning perimetri $25$ sm, bir tomoni ikkinchisidan $4$ sm uzun va tashqi burchaklaridan biri o'tkir. Uchburchakning asosini toping (sm da).`, a: ["11"], hint: "O'tkir tashqi burchak — o'tmas ichki burchak; uning qarshisida eng uzun tomon yotadi." }
  ],
  test: [
    { q: String.raw`Burchak bissektrisasidagi nuqtadan bir tomongacha masofa $9$ sm. Undan ikkinchi tomongacha masofa qancha?`,
      o: [String.raw`$4{,}5$ sm`, String.raw`$9$ sm`, String.raw`$18$ sm`, String.raw`Aniqlab bo'lmaydi`], c: 1,
      e: String.raw`Bissektrisaning har bir nuqtasi burchak tomonlaridan teng uzoqlikda: $9$ sm.` },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$. Eng uzun tomon qaysi?`,
      o: [String.raw`$AB$`, String.raw`$AC$`, String.raw`$BC$`, String.raw`Aniqlab bo'lmaydi`], c: 0,
      e: String.raw`Eng katta burchak $90^\circ$, uning qarshisida gipotenuza $AB$ yotadi.` },
    { q: String.raw`Qaysi uchta kesmadan uchburchak yasash mumkin?`,
      o: [String.raw`$1;\ 2;\ 3$`, String.raw`$3;\ 4;\ 8$`, String.raw`$5;\ 5;\ 10$`, String.raw`$4;\ 6;\ 9$`], c: 3,
      e: String.raw`$4 + 6 = 10 > 9$. Qolganlarida eng uzun kesma yig'indidan kichik emas: $1 + 2 = 3$, $3 + 4 < 8$, $5 + 5 = 10$.` },
    { q: String.raw`$72^\circ$ li burchakning bissektrisasi uning tomoni bilan qanday burchak hosil qiladi?`,
      o: [String.raw`$144^\circ$`, String.raw`$36^\circ$`, String.raw`$18^\circ$`, String.raw`$72^\circ$`], c: 1,
      e: String.raw`Bissektrisa burchakni teng ikkiga bo'ladi: $72^\circ : 2 = 36^\circ$.` },
    { q: String.raw`$ABC$ uchburchakda $AB = 5$, $BC = 8$, $AC = 6$. Eng katta burchak qaysi?`,
      o: [String.raw`$\angle B$`, String.raw`$\angle C$`, String.raw`$\angle A$`, String.raw`Hammasi teng`], c: 2,
      e: String.raw`Eng uzun tomon $BC = 8$, u $\angle A$ qarshisida yotadi.` },
    { q: String.raw`$ABC$ uchburchakda $\angle A = 40^\circ$, $\angle B = 75^\circ$. Eng qisqa tomon qaysi?`,
      o: [String.raw`$BC$`, String.raw`$AC$`, String.raw`$AB$`, String.raw`Hammasi teng`], c: 0,
      e: String.raw`$\angle C = 65^\circ$; eng kichik burchak $\angle A = 40^\circ$, uning qarshisida $BC$.` },
    { q: String.raw`Uchburchakning ikki tomoni $4$ va $10$. Uchinchi tomon butun son bo'lsa, u nechta qiymat qabul qilishi mumkin?`,
      o: [String.raw`$6$`, String.raw`$7$`, String.raw`$8$`, String.raw`$13$`], c: 1,
      e: String.raw`$6 < x < 14$: $x = 7, 8, \ldots, 13$ — jami $7$ ta.` },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 70^\circ$. $A$ va $B$ burchaklarning bissektrisalari $I$ nuqtada kesishadi. $\angle AIB$ = ?`,
      o: [String.raw`$110^\circ$`, String.raw`$140^\circ$`, String.raw`$145^\circ$`, String.raw`$125^\circ$`], c: 3,
      e: String.raw`$\angle AIB = 90^\circ + 70^\circ : 2 = 125^\circ$ (yoki $180^\circ - (180^\circ - 70^\circ) : 2$).` },
    { q: String.raw`Shahardan $A$ qishloqqacha $6$ km, $A$ qishloqdan $B$ qishloqqacha $9$ km (to'g'ri chiziq bo'ylab). Shahardan $B$ qishloqqacha to'g'ri masofa qaysi biri bo'lishi <b>mumkin emas</b>?`,
      o: [String.raw`$4$ km`, String.raw`$10$ km`, String.raw`$16$ km`, String.raw`$14$ km`], c: 2,
      e: String.raw`Masofa $9 - 6 = 3$ km dan kichik va $6 + 9 = 15$ km dan katta bo'la olmaydi; $16 > 15$.` },
    { q: String.raw`Teng yonli uchburchak shaklidagi to'siqning ikki tomoni $6$ m va $13$ m. To'siqning perimetri qancha?`,
      o: [String.raw`$25$ m`, String.raw`$32$ m`, String.raw`$19$ m`, String.raw`$25$ m yoki $32$ m`], c: 1,
      e: String.raw`$6;\ 6;\ 13$ — mumkin emas ($6 + 6 < 13$). Faqat $13;\ 13;\ 6$: $P = 32$ m.` }
  ],
  sources: [
    "B. Xaydarov, N. Tashtemirova, I. Asrorov. Geometriya darsligi (G7). Toshkent: Respublika ta'lim markazi, 2022 — 135–141-betlar: burchak bissektrisasining xossasi, uchburchakning tomonlari va burchaklari orasidagi munosabatlar.",
    "Evklid. Negizlar (Elementlar), I kitob, 18–20-takliflar.",
    "Proklos. Evklid «Negizlar»ining I kitobiga sharh (epikurchilarning 20-taklif haqidagi fikri).",
    "A. V. Pogorelov. Geometriya 7–9. Moskva: Prosveshchenie."
  ]
};
