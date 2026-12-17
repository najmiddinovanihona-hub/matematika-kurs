// 67-dars: Sirkul va chizg'ich bilan yasash
export default {
  n: 67,
  title: "Sirkul va chizg'ich bilan yasash",
  book: "G7, 152–163",
  goals: [
    "Bu darsdan keyin siz sirkul va oddiy chizg'ich bilan qaysi amallarni bajarish mumkinligini bilasiz va kesmalar yig'indisi hamda ayirmasini yasay olasiz.",
    "Bu darsdan keyin siz berilgan burchakka teng burchakni va burchak bissektrisasini yasay olasiz hamda yasashni TTT alomati bilan asoslay olasiz.",
    "Bu darsdan keyin siz perpendikulyar to'g'ri chiziqni yasay olasiz va kesmani teng ikkiga bo'la olasiz.",
    "Bu darsdan keyin siz uchburchakni uch tomoniga ko'ra yasay olasiz va uchburchak tengsizligi orqali yasash mumkinligini tekshira olasiz.",
    "Bu darsdan keyin siz $15^\\circ$, $30^\\circ$, $45^\\circ$, $75^\\circ$, $120^\\circ$ kabi burchaklarni transportirsiz yasash rejasini tuza olasiz va yasash masalasining to'rt bosqichini bilasiz."
  ],
  theory: String.raw`
<h3>Geometrik yasash — faqat sirkul va oddiy chizg'ich bilan</h3>
<p>Shu paytgacha biz shakllarni turli asboblar bilan chizdik: chizg'ich bilan kesma va to'g'ri chiziq, transportir bilan berilgan gradusli burchak, sirkul bilan aylana. Endi o'yin qoidasini o'zgartiramiz: qo'limizda <b>faqat ikki asbob</b> qoladi — <b>sirkul</b> va <b>oddiy chizg'ich</b>. Ajablanarlisi shundaki, shu ikki asbob bilan juda ko'p shakllarni <b>aniq</b> yasash mumkin: burchakni teng ikkiga bo'lish, perpendikulyar o'tkazish, kesma o'rtasini topish, uchburchak yasash va hokazo.</p>
<div class="box def"><b>Ta'rif.</b> <b>Oddiy chizg'ich</b> — bo'linmalari (santimetr shkalasi) bo'lmagan, bir tomoni tekis chizg'ich. U bilan faqat to'g'ri chiziq chiziladi, lekin hech narsa <b>o'lchanmaydi</b>.</div>
<div class="box def"><b>Ta'rif.</b> <b>Geometrik yasash</b> (yasashga doir masala) — berilgan shartlarni qanoatlantiruvchi shaklni faqat sirkul va oddiy chizg'ich yordamida, ruxsat etilgan amallar bilan chizish va shu shakl haqiqatan ham shartni qanoatlantirishini <b>asoslash</b>.</div>
<p>Har bir asbob bilan nimalar qilish mumkinligi aniq belgilangan:</p>
<table class="tbl">
<tr><th>Asbob</th><th>Ruxsat etilgan amallar</th></tr>
<tr><td>Oddiy chizg'ich</td><td>ixtiyoriy to'g'ri chiziq chizish; berilgan nuqtadan o'tuvchi to'g'ri chiziq chizish; ikki nuqtadan o'tuvchi to'g'ri chiziq chizish</td></tr>
<tr><td>Sirkul</td><td>ixtiyoriy aylana chizish; markazi berilgan nuqtada bo'lgan aylana chizish; radiusi berilgan kesmaga teng aylana chizish; berilgan kesmaga teng kesmani to'g'ri chiziqqa belgilangan nuqtadan boshlab qo'yish</td></tr>
</table>
<p>Boshqa har qanday yasash mana shu oddiy amallarga keltiriladi. Yangi nuqtalar faqat uch xil usulda paydo bo'ladi: ikki to'g'ri chiziqning kesishishi, to'g'ri chiziq bilan aylananing kesishishi va ikki aylananing kesishishi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yasash masalasida transportir bilan burchakni o'lchash yoki chizg'ich shkalasidan foydalanib kesma o'rtasini "o'lchab" topish <b>mumkin emas</b>. Bunday qilsangiz, masala yechilmagan hisoblanadi: biz o'lchash emas, yasash usulini o'rganyapmiz.</div>
<div class="box fact"><b>Tarixdan.</b> Sirkul va chizg'ich bilan yasash Qadimgi Yunonistonda san'at darajasiga ko'tarilgan. Evklid (miloddan avvalgi III asr) o'zining "Negizlar" asarini aynan yasashdan boshlaydi: birinchi masala — berilgan kesmada teng tomonli uchburchak yasash. Yunonlar sirkul va chizg'ichni eng "toza" asboblar deb bilishgan: to'g'ri chiziq va aylana — eng mukammal chiziqlar.</div>
<p>Yasash masalasi to'rt narsani talab qiladi: shaklni yasash <b>yo'lini topish</b>, uni <b>yasash</b>, natija to'g'ri ekanini <b>isbotlash</b> (asoslash) va masalaning nechta yechimi borligini <b>tekshirish</b>. Saytda chizib bo'lmaydi, shuning uchun mashqlarda siz yasash natijasini — hosil bo'ladigan uzunlik va burchaklarni, yechimlar sonini, qadamlar tartibini va yasash mumkin yoki mumkin emasligini topasiz. Daftarda esa har bir yasashni albatta o'zingiz chizib ko'ring!</p>

<h3>Kesmani ko'chirish: kesmalar yig'indisi va ayirmasi</h3>
<p>Eng sodda yasash — berilgan kesmaga teng kesmani boshqa joyga ko'chirish. Sirkul oyoqlarini berilgan kesma uchlariga qo'yamiz, so'ng sirkul ochilishini o'zgartirmasdan uning ignasini nurning boshiga qo'yib, nurni kesuvchi yoy chizamiz. Kesishish nuqtasigacha bo'lgan kesma berilgan kesmaga teng bo'ladi.</p>
<p>Shu usul bilan kesmalarni "qo'shish" va "ayirish" mumkin. $a$ va $b$ kesmalar berilgan bo'lsin ($a \gt b$).</p>
<ul>
<li><b>$a + b$:</b> nurga $A$ dan boshlab $AB = a$ ni qo'yamiz, so'ng $B$ dan <b>o'sha yo'nalishda</b> $BC = b$ ni qo'yamiz. $AC = a + b$.</li>
<li><b>$a - b$:</b> $AB = a$ ni qo'yamiz, so'ng $B$ dan <b>orqaga</b> (A tomonga) $BD = b$ ni qo'yamiz. $AD = a - b$.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 290" role="img" aria-label="a = 7 va b = 3 kesmalardan sirkul yordamida a + b = 10 va a − b = 4 kesmalarni yasash"><line x1="40" y1="40" x2="250" y2="40" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><text x="145" y="27.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">a = 7</text><line x1="300" y1="40" x2="390" y2="40" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round"/><text x="345" y="27.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">b = 3</text><line x1="40" y1="150" x2="510" y2="150" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><circle cx="40" cy="150" r="3.5" fill="currentColor"/><text x="40" y="170.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><path d="M245.41,193.66 A210 210 0 0 0 245.41,106.34" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="250" cy="150" r="3.5" fill="currentColor"/><text x="257.5" y="168.94" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><path d="M331.57,188.04 A90 90 0 0 0 331.57,111.96" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="340" cy="150" r="3.5" fill="var(--red)"/><text x="343" y="170.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">C</text><line x1="40" y1="150" x2="340" y2="150" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><text x="190" y="133.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">AC = a + b = 10</text><line x1="40" y1="250" x2="510" y2="250" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><circle cx="40" cy="250" r="3.5" fill="currentColor"/><text x="40" y="270.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><path d="M245.41,293.66 A210 210 0 0 0 245.41,206.34" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="250" cy="250" r="3.5" fill="currentColor"/><text x="256" y="270.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><path d="M168.43,211.96 A90 90 0 0 0 168.43,288.04" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="250" r="3.5" fill="var(--red)"/><text x="157" y="270.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">D</text><line x1="40" y1="250" x2="160" y2="250" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><text x="290" y="231.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="start">AD = a − b = 4</text></svg><figcaption>Sirkul bilan kesmani nurga ko'chirib, $a + b$ va $a - b$ kesmalar hosil qilinadi.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $a = 7$ sm va $b = 3$ sm kesmalar berilgan. Sirkul yordamida $2a - b$ kesmani yasash rejasini tuzing va uning uzunligini toping.
<ol class="steps">
<li>Nurga $A$ dan boshlab $a$ ni ikki marta ketma-ket qo'yamiz: $AK = 2a = 14$ sm.</li>
<li>$K$ nuqtadan orqaga $b$ ni qo'yamiz: $KM = 3$ sm.</li>
<li>$AM = 2a - b = 14 - 3 = 11$ sm.</li>
</ol>
<p><b>Javob:</b> 11 sm.</p></div>
<div class="box ex"><b>2-misol.</b> $A$ va $B$ nuqtalar orasidagi masofa 4 sm. Faqat sirkul yordamida $AB$ nurda $AC = 3 \cdot AB$ bo'ladigan $C$ nuqta yasaldi. $BC$ ni toping.
<ol class="steps">
<li>Sirkulni $AB$ ga ochib, $B$ dan boshlab nur bo'ylab yana ikki marta $AB$ ni qo'yamiz.</li>
<li>$AC = 3 \cdot 4 = 12$ sm, $B$ esa $A$ va $C$ orasida yotadi.</li>
<li>$BC = AC - AB = 12 - 4 = 8$ sm.</li>
</ol>
<p><b>Javob:</b> 8 sm.</p></div>

<h3>Berilgan burchakka teng burchak yasash</h3>
<p>$A$ burchak va $O$ uchli nur berilgan. Nurga $A$ burchakka teng burchak qo'yish kerak (masalan, $\angle A = 50^\circ$, lekin biz gradusni bilishimiz shart emas — transportir ishlatilmaydi!).</p>
<div class="box rule"><b>Qoida.</b> Burchakni ko'chirish algoritmi:
<ol>
<li>Markazi $A$ da bo'lgan ixtiyoriy radiusli aylana (yoy) chizamiz; u burchak tomonlarini $B$ va $C$ nuqtalarda kesadi.</li>
<li>Xuddi shu radius bilan markazi $O$ da aylana chizamiz; u nurni $D$ nuqtada kesadi.</li>
<li>Markazi $D$ da, radiusi $BC$ ga teng aylana chizamiz; ikki aylananing kesishish nuqtasi $E$.</li>
<li>$OE$ nurni o'tkazamiz. $\angle DOE$ — izlangan burchak.</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 580 260" role="img" aria-label="A burchakka teng EOD burchakni yasash: ikkita teng radiusli yoy va BC radiusli yoy"><line x1="50" y1="230" x2="260" y2="230" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="230" x2="184.99" y2="69.13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="340" y1="230" x2="590" y2="230" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M148.48,247.36 A100 100 0 0 0 93.84,140.12" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="230" r="3.5" fill="currentColor"/><circle cx="114.28" cy="153.4" r="3.5" fill="currentColor"/><path d="M437.81,250.79 A100 100 0 0 0 377.46,137.28" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="440" cy="230" r="3.5" fill="currentColor"/><line x1="150" y1="230" x2="114.28" y2="153.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><path d="M426.78,146.52 A84.52 84.52 0 0 0 384.55,166.21" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="404.28" cy="153.4" r="3.5" fill="var(--red)"/><line x1="340" y1="230" x2="474.99" y2="69.13" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="440" y1="230" x2="404.28" y2="153.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><circle cx="50" cy="230" r="3.5" fill="currentColor"/><circle cx="340" cy="230" r="3.5" fill="currentColor"/><text x="37.01" y="243.45" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="157.5" y="248.94" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="96.79" y="153.74" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="327.01" y="243.45" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text><text x="447.5" y="248.94" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="386.79" y="153.74" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">E</text></svg><figcaption>Burchakni ko'chirish: $AB = OD$, $AC = OE$, $BC = DE$, demak $\angle DOE = \angle A$.</figcaption></figure>
<p><b>Asoslash.</b> $\triangle ABC$ va $\triangle ODE$ ni qaraymiz. Yasashga ko'ra $AB = OD$, $AC = OE$ (bir xil radius) va $BC = DE$. Uchburchaklar tengligining <b>TTT alomatiga</b> (uchinchi alomat) ko'ra $\triangle ABC = \triangle ODE$. Teng uchburchaklarda mos burchaklar teng, demak $\angle DOE = \angle A$.</p>
<div class="box tip"><b>Eslab qoling.</b> 3-qadamdagi aylanalar <b>ikki</b> nuqtada kesishadi: biri nur yotgan to'g'ri chiziqning yuqorisida, ikkinchisi pastida. Shuning uchun berilgan nurga teng burchakni <b>ikki xil</b> qo'yish mumkin — masala ikkita yechimga ega (qaysi yarim tekislik tanlanishiga qarab).</div>
<div class="box ex"><b>3-misol.</b> $\angle A = 50^\circ$ va $\angle B = 20^\circ$ burchaklar berilgan. Ko'chirish usuli bilan $2\angle A + \angle B$ burchakni yasash mumkin. U necha gradus?
<ol class="steps">
<li>Nurga $\angle A$ ni qo'yamiz, uning ikkinchi tomoniga yana $\angle A$ ni yonma-yon qo'yamiz: $100^\circ$.</li>
<li>Hosil bo'lgan tomonga $\angle B$ ni yonma-yon qo'yamiz: $100^\circ + 20^\circ = 120^\circ$.</li>
</ol>
<p><b>Javob:</b> $120^\circ$.</p></div>

<h3>Burchak bissektrisasini yasash — burchakni teng ikkiga bo'lish</h3>
<p>Eslatamiz: burchak <b>bissektrisasi</b> — burchak uchidan chiqib, uni ikkita teng burchakka bo'luvchi nur.</p>
<div class="box rule"><b>Qoida.</b> Bissektrisa yasash algoritmi:
<ol>
<li>Markazi burchak uchi $A$ da bo'lgan ixtiyoriy aylana chizamiz; u tomonlarni $B$ va $C$ da kesadi.</li>
<li>Radiusni o'zgartirmasdan, markazlari $B$ va $C$ da bo'lgan ikki aylana chizamiz; ular burchak ichida $D$ nuqtada kesishadi.</li>
<li>$AD$ nurni o'tkazamiz — u izlangan bissektrisa.</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 400 310" role="img" aria-label="A burchak bissektrisasini yasash: B va C markazli teng yoylar D nuqtada kesishadi"><line x1="50" y1="280" x2="370" y2="280" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="280" x2="159.45" y2="-20.7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M198.54,300.88 A150 150 0 0 0 76.05,132.28" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="280" r="3.5" fill="currentColor"/><circle cx="101.3" cy="139.05" r="3.5" fill="currentColor"/><path d="M292.35,161.8 A150 150 0 0 0 205.23,130.09" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M243.96,185.4 A150 150 0 0 0 243.96,92.69" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="251.3" cy="139.05" r="3.5" fill="var(--red)"/><line x1="50" y1="280" x2="328.51" y2="84.98" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><path d="M102,280 A52 52 0 0 0 92.6,250.17" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M100.79,244.44 A62 62 0 0 0 71.21,221.74" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="280" r="3.5" fill="currentColor"/><text x="39.39" y="296.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="205.13" y="300.05" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="85.66" y="145.67" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="244.96" y="131.4" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">D</text></svg><figcaption>Bissektrisa: $AB = AC$, $BD = CD$, $AD$ — umumiy tomon.</figcaption></figure>
<p><b>Asoslash.</b> $\triangle ABD$ va $\triangle ACD$ da: $AB = AC$ (birinchi aylana radiusi), $BD = CD$ (teng radiuslar), $AD$ — umumiy tomon. TTT alomatiga ko'ra $\triangle ABD = \triangle ACD$, demak $\angle BAD = \angle CAD$.</p>
<div class="box ex"><b>4-misol.</b> $124^\circ$ li burchak sirkul va chizg'ich bilan teng ikkiga, so'ng hosil bo'lgan burchaklardan biri yana teng ikkiga bo'lindi. Eng kichik burchak necha gradus?
<ol class="steps">
<li>Birinchi bo'lish: $124^\circ : 2 = 62^\circ$.</li>
<li>Ikkinchi bo'lish: $62^\circ : 2 = 31^\circ$.</li>
</ol>
<p><b>Javob:</b> $31^\circ$.</p></div>
<p>Bissektrisani ketma-ket yasab, burchakni 2, 4, 8, 16, … ta teng qismga bo'lish mumkin. Masalan, to'g'ri burchakni 4 ta teng qismga bo'lsak, har biri $90^\circ : 4 = 22{,}5^\circ$ bo'ladi.</p>
<p><b>To'g'ri burchakni teng uchga bo'lish.</b> Bu holda maxsus usul bor. $A$ uchni markaz qilib aylana chizamiz, u tomonlarni $B$ va $C$ da kesadi. Radiusni o'zgartirmasdan $B$ va $C$ markazli aylanalar chizamiz; ular birinchi aylanani burchak ichida $P$ va $Q$ nuqtalarda kesadi. $\triangle ABP$ da $AB = AP = BP$ — u teng tomonli, shuning uchun $\angle BAP = 60^\circ$ va $\angle PAC = 90^\circ - 60^\circ = 30^\circ$. Xuddi shunday $\angle QAC = 60^\circ$, $\angle BAQ = 30^\circ$. Demak, $AQ$ va $AP$ nurlar to'g'ri burchakni uchta $30^\circ$ li burchakka bo'ladi.</p>
<figure class="fig"><svg viewBox="0 0 360 310" role="img" aria-label="To'g'ri burchakni uchta 30 gradusli burchakka bo'lish"><line x1="50" y1="280" x2="340" y2="280" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="280" x2="50" y2="10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M68,280 L68,262 L50,262" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M248.9,300.91 A200 200 0 0 0 29.09,81.1" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="250" cy="280" r="3.5" fill="currentColor"/><circle cx="50" cy="80" r="3.5" fill="currentColor"/><path d="M194.87,87.75 A200 200 0 0 0 111.07,136.13" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M193.87,218.93 A200 200 0 0 0 242.25,135.13" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="106.79" r="3.5" fill="var(--red)"/><circle cx="223.21" cy="180" r="3.5" fill="var(--red)"/><line x1="50" y1="280" x2="190" y2="37.51" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="50" y1="280" x2="301.15" y2="135" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="280" r="3.5" fill="currentColor"/><text x="39.39" y="296.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="257.5" y="298.94" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="33.45" y="91.75" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="132.77" y="109.48" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">P</text><text x="235.85" y="197.44" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">Q</text><text x="165.91" y="255.24" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle">30°</text><text x="134.85" y="201.45" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle">30°</text><text x="81.06" y="170.39" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle">30°</text></svg><figcaption>To'g'ri burchakni teng uchga bo'lish: har bir qism $30^\circ$.</figcaption></figure>
<div class="box fact"><b>Qiziqarli fakt.</b> Ixtiyoriy burchakni sirkul va chizg'ich bilan teng uchga bo'lish — qadimgi mashhur masala. Ikki ming yildan ortiq vaqt davomida olimlar uni yechishga urinishdi. Faqat XIX asrda (1837-yil, fransuz matematigi P. Vantsel) bu umuman olganda <b>mumkin emasligi</b> isbotlandi. Masalan, $60^\circ$ li burchakni teng uchga ($20^\circ$ dan) aniq bo'lib bo'lmaydi. Lekin ayrim burchaklarni bo'lish mumkin: $90^\circ$, $45^\circ$, $54^\circ$ va boshqalar.</div>

<h3>Perpendikulyar to'g'ri chiziq yasash</h3>
<p><b>1-hol: nuqta to'g'ri chiziqda yotadi.</b> $a$ to'g'ri chiziq va unda $O$ nuqta berilgan.</p>
<ol>
<li>Markazi $O$ da ixtiyoriy aylana chizamiz; u $a$ ni $A$ va $B$ da kesadi ($OA = OB$).</li>
<li>Markazlari $A$ va $B$ da, radiusi $AB$ ga teng aylanalar chizamiz; kesishish nuqtalaridan biri $P$.</li>
<li>$OP$ to'g'ri chiziqni o'tkazamiz: $OP \perp a$.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 440 300" role="img" aria-label="To'g'ri chiziqdagi O nuqtadan perpendikulyar o'tkazish"><line x1="20" y1="240" x2="420" y2="240" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M308.03,258.71 A90 90 0 1 0 131.97,258.71" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="130" cy="240" r="3.5" fill="currentColor"/><circle cx="310" cy="240" r="3.5" fill="currentColor"/><path d="M255.04,110.52 A180 180 0 0 0 179.61,66.97" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M260.39,66.97 A180 180 0 0 0 184.96,110.52" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="220" cy="84.12" r="3.5" fill="var(--red)"/><line x1="220" y1="268" x2="220" y2="40" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><path d="M236,240 L236,224 L220,224" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="130" y1="240" x2="220" y2="84.12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><line x1="310" y1="240" x2="220" y2="84.12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><circle cx="220" cy="240" r="3.5" fill="currentColor"/><text x="212.5" y="258.94" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text><text x="127.1" y="260.17" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="313" y="260.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="240" y="90.07" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">P</text><text x="405" y="230.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">a</text></svg><figcaption>$OA = OB$, $PA = PB$ — demak $OP \perp a$.</figcaption></figure>
<p><b>Asoslash.</b> $\triangle AOP$ va $\triangle BOP$ da $AO = BO$, $AP = BP$, $PO$ — umumiy. TTT alomatiga ko'ra ular teng, demak $\angle AOP = \angle BOP$. Bu burchaklar qo'shni: $\angle AOP + \angle BOP = 180^\circ$. Ikki teng burchak yig'indisi $180^\circ$ bo'lsa, har biri $90^\circ$. Demak, $OP \perp a$.</p>
<p><b>2-hol: nuqta to'g'ri chiziqda yotmaydi.</b> $a$ to'g'ri chiziq va undan tashqarida $M$ nuqta berilgan.</p>
<ol>
<li>Markazi $M$ da, $a$ ni kesib o'tadigan aylana chizamiz; kesishish nuqtalari $A$ va $B$.</li>
<li>Xuddi shu radius bilan markazlari $A$ va $B$ da aylanalar chizamiz; ular $M$ da va yana bir $N$ nuqtada kesishadi.</li>
<li>$MN$ to'g'ri chiziqni o'tkazamiz: $MN \perp a$.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 440 330" role="img" aria-label="To'g'ri chiziqdan tashqaridagi M nuqtadan perpendikulyar tushirish"><line x1="20" y1="170" x2="420" y2="170" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M72.78,135 A170 170 0 0 0 367.22,135" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="99.58" cy="170" r="3.5" fill="currentColor"/><circle cx="340.42" cy="170" r="3.5" fill="currentColor"/><path d="M189.92,314.01 A170 170 0 0 0 243.91,259.84" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M196.09,259.84 A170 170 0 0 0 250.08,314.01" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="220" cy="290" r="3.5" fill="var(--red)"/><line x1="220" y1="28" x2="220" y2="308" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><path d="M235,170 L235,155 L220,155" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="220" cy="50" r="3.5" fill="currentColor"/><circle cx="220" cy="170" r="3.5" fill="var(--blue2)"/><text x="240" y="55.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">M</text><text x="98.08" y="162.96" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="347.92" y="156.96" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="240" y="295.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">N</text><text x="205.86" y="190.09" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">H</text><text x="405" y="160.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">a</text></svg><figcaption>M nuqtadan $a$ to'g'ri chiziqqa perpendikulyar: $MN \perp a$, $H$ — perpendikulyar asosi.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> To'g'ri chiziqda yotmagan nuqtadan bu to'g'ri chiziqqa <b>faqat bitta</b> perpendikulyar o'tkazish mumkin. Uning asosi $H$ gacha bo'lgan $MH$ kesma — nuqtadan to'g'ri chiziqqacha masofa.</div>

<h3>Kesmani teng ikkiga bo'lish va o'rta perpendikulyar</h3>
<div class="box def"><b>Ta'rif.</b> Kesmaning o'rtasidan o'tib, unga perpendikulyar bo'lgan to'g'ri chiziq kesmaning <b>o'rta perpendikulyari</b> deyiladi.</div>
<div class="box rule"><b>Qoida.</b> $AB$ kesmani teng ikkiga bo'lish:
<ol>
<li>Markazlari $A$ va $B$ da, radiusi $AB$ ga teng ikki aylana chizamiz. Ular $P$ va $D$ nuqtalarda kesishadi.</li>
<li>$PD$ to'g'ri chiziqni o'tkazamiz. U $AB$ ni $O$ nuqtada kesadi: $O$ — kesma o'rtasi, $PD$ — o'rta perpendikulyar.</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 440 360" role="img" aria-label="AB kesmaning o'rtasi va o'rta perpendikulyari"><line x1="140" y1="180" x2="300" y2="180" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M189.44,332.17 A160 160 0 0 0 189.44,27.83" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M250.56,27.83 A160 160 0 0 0 250.56,332.17" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="220" cy="41.44" r="3.5" fill="var(--red)"/><circle cx="220" cy="318.56" r="3.5" fill="var(--red)"/><line x1="220" y1="22" x2="220" y2="338" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><circle cx="220" cy="180" r="3.5" fill="var(--blue2)"/><path d="M234,180 L234,166 L220,166" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M176.5,189 L176.5,171 M183.5,189 L183.5,171" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M256.5,189 L256.5,171 M263.5,189 L263.5,171" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="140" cy="180" r="3.5" fill="currentColor"/><circle cx="300" cy="180" r="3.5" fill="currentColor"/><text x="121.21" y="192.79" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="318.79" y="192.79" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="240" y="47.39" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">P</text><text x="240" y="324.51" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="235.56" y="201.51" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">O</text></svg><figcaption>$PD$ — $AB$ kesmaning o'rta perpendikulyari, $O$ — kesma o'rtasi: $AO = OB$.</figcaption></figure>
<p>Yasashga ko'ra $AP = AD = BP = BD$. $P$ va $D$ nuqtalarning har biri $A$ va $B$ dan teng uzoqlikda yotadi. <b>Kesma uchlaridan teng uzoqlikdagi har bir nuqta uning o'rta perpendikulyarida yotadi</b> va aksincha, o'rta perpendikulyarning har bir nuqtasi kesma uchlaridan teng uzoqlikda bo'ladi.</p>
<div class="box ex"><b>5-misol.</b> $AB = 9$ sm. $AB$ ning o'rta perpendikulyarida $P$ nuqta olingan, $PA = 6$ sm. $AO$ ni ($O$ — kesma o'rtasi) va $PB$ ni toping.
<ol class="steps">
<li>$O$ — o'rta: $AO = 9 : 2 = 4{,}5$ sm.</li>
<li>$P$ o'rta perpendikulyarda: $PB = PA = 6$ sm.</li>
</ol>
<p><b>Javob:</b> $AO = 4{,}5$ sm, $PB = 6$ sm.</p></div>
<div class="box fact"><b>Hayotda.</b> Ikki uy orasidagi to'g'ri ko'chada, ikkala uydan bir xil uzoqlikda chiroq o'rnatish kerak. Uylarni $A$ va $B$ deb olsak, chiroq $AB$ ning o'rta perpendikulyarida yotishi kerak. U ko'cha chizig'ini bitta nuqtada kesadi — chiroq o'sha yerga qo'yiladi (agar o'rta perpendikulyar ko'chaga parallel bo'lmasa).</div>

<h3>Uchburchakni uch tomoniga ko'ra yasash</h3>
<p>Uzunliklari $a$, $b$, $c$ bo'lgan kesmalar berilgan ($c$ — eng kattasi). Tomonlari $AB = c$, $BC = a$, $AC = b$ bo'lgan uchburchak yasaymiz.</p>
<ol>
<li>Ixtiyoriy to'g'ri chiziq chizib, unga sirkul bilan $AB = c$ kesmani qo'yamiz.</li>
<li>Markazi $A$ da, radiusi $b$ ga teng aylana chizamiz ($C$ nuqta $A$ dan $b$ masofada bo'lishi kerak).</li>
<li>Markazi $B$ da, radiusi $a$ ga teng aylana chizamiz ($C$ nuqta $B$ dan $a$ masofada).</li>
<li>Aylanalarning kesishish nuqtasini $C$ deb belgilab, uni $A$ va $B$ bilan tutashtiramiz.</li>
</ol>
<figure class="fig"><svg viewBox="0 0 520 320" role="img" aria-label="Tomonlari 5, 6, 7 bo'lgan uchburchakni yasash"><line x1="30" y1="270" x2="500" y2="270" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="5 5"/><line x1="100" y1="270" x2="380" y2="270" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M311.09,155.79 A240 240 0 0 0 218.49,61.29" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M328.65,76.71 A200 200 0 0 0 224.84,143.81" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="271.43" cy="102.03" r="3.5" fill="var(--red)"/><line x1="100" y1="270" x2="271.43" y2="102.03" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="380" y1="270" x2="271.43" y2="102.03" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="270" r="3.5" fill="currentColor"/><circle cx="380" cy="270" r="3.5" fill="currentColor"/><text x="89.39" y="286.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="390.61" y="286.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="271.43" y="92.98" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="240" y="297.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">c = 7</text><text x="164.72" y="170.54" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">b = 6</text><text x="350.91" y="175.68" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">a = 5</text></svg><figcaption>Uch tomoniga ko'ra yasash: $AB = c$, $A$ markazli $b$ radiusli va $B$ markazli $a$ radiusli yoylar $C$ da kesishadi.</figcaption></figure>
<p><b>Tahlil.</b> Yechim faqat 2- va 3-qadamdagi aylanalar <b>kesishsagina</b> mavjud. Buning uchun ikki kichik tomon yig'indisi eng katta tomondan katta bo'lishi kerak: $a + b \gt c$. Bu oldingi darsdan tanish <b>uchburchak tengsizligi</b>.</p>
<div class="box rule"><b>Qoida.</b> $a$, $b$, $c$ kesmalardan ($c$ eng kattasi) uchburchak yasash mumkin $\iff$ $a + b \gt c$. Agar $a + b = c$ bo'lsa, aylanalar $AB$ kesmaning ustida bitta nuqtada urinadi va uchburchak "yassilanib" kesmaga aylanadi; $a + b \lt c$ bo'lsa, aylanalar umuman kesishmaydi.</div>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Radiuslari 2 va 3 bo'lgan aylanalar 7 masofada kesishmaydi"><line x1="100" y1="150" x2="380" y2="150" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M180,150 A80 80 0 0 0 20,150 A80 80 0 0 0 180,150" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M500,150 A120 120 0 0 0 260,150 A120 120 0 0 0 500,150" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="150" r="3.5" fill="currentColor"/><circle cx="380" cy="150" r="3.5" fill="currentColor"/><text x="84.41" y="164.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="395.59" y="164.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="100" y="59.95" fill="var(--blue2)" font-size="17" font-weight="700" text-anchor="middle">b = 2</text><text x="380" y="19.95" fill="var(--blue2)" font-size="17" font-weight="700" text-anchor="middle">a = 3</text><text x="220" y="134.5" fill="var(--red)" font-size="30" font-weight="700" text-anchor="middle">?</text><text x="240" y="290.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">c = 7</text></svg><figcaption>$2 + 3 \lt 7$: aylanalar kesishmaydi — uchburchak yo'q.</figcaption></figure>
<div class="box ex"><b>6-misol.</b> Qaysi kesmalardan uchburchak yasash mumkin: a) 3, 4, 7; b) 3, 8, 9; c) 5, 6, 12?
<ol class="steps">
<li>a) $3 + 4 = 7$, $7 \gt 7$ emas — <b>mumkin emas</b>.</li>
<li>b) $3 + 8 = 11 \gt 9$ — <b>mumkin</b>.</li>
<li>c) $5 + 6 = 11 \lt 12$ — <b>mumkin emas</b>.</li>
</ol>
<p><b>Javob:</b> faqat b).</p></div>
<div class="box ex"><b>7-misol.</b> Uchburchakning ikki tomoni 4 sm va 9 sm. Uchinchi tomoni butun son santimetr bo'lsa, u qanday qiymatlarni qabul qiladi?
<ol class="steps">
<li>Uchinchi tomon $x$ uchun: $9 - 4 \lt x \lt 9 + 4$, ya'ni $5 \lt x \lt 13$.</li>
<li>Butun qiymatlar: 6, 7, 8, 9, 10, 11, 12 — jami 7 ta.</li>
</ol>
<p><b>Javob:</b> 7 ta qiymat (6 dan 12 gacha).</p></div>
<p>Shu usul bilan <b>berilgan uchburchakka teng</b> uchburchakni ham yasash mumkin: sirkulni berilgan uchburchakning tomonlariga ochib, $a$, $b$, $c$ ni "olib" o'tamiz. Uchburchaklar tengligining boshqa alomatlari ham yasash usulini beradi: <b>ikki tomon va ular orasidagi burchak</b> bo'yicha (burchakni ko'chirib, tomonlariga kesmalarni qo'yamiz) va <b>bir tomon va unga yopishgan ikki burchak</b> bo'yicha (kesmaning ikki uchiga burchaklarni ko'chiramiz, tomonlar kesishgan nuqta — uchinchi uch).</p>

<h3>Qanday burchaklarni yasash mumkin</h3>
<p>Transportirsiz ham ko'p burchaklarni aniq yasash mumkin. Asosiy "g'ishtlar" — $60^\circ$ va $90^\circ$.</p>
<ul>
<li><b>$60^\circ$:</b> $AB$ kesmada teng tomonli uchburchak yasaymiz (radiusi $AB$ bo'lgan ikki yoy). Uning har bir burchagi $180^\circ : 3 = 60^\circ$.</li>
<li><b>$90^\circ$:</b> perpendikulyar yasaymiz.</li>
<li><b>Teng ikkiga bo'lish:</b> $60^\circ \to 30^\circ \to 15^\circ$; $90^\circ \to 45^\circ \to 22{,}5^\circ$.</li>
<li><b>Qo'shish va ayirish</b> (burchaklarni yonma-yon ko'chirib): $45^\circ + 30^\circ = 75^\circ$, $45^\circ - 30^\circ = 15^\circ$, $60^\circ + 45^\circ = 105^\circ$.</li>
<li><b>Qo'shni burchak:</b> $180^\circ - 60^\circ = 120^\circ$, $180^\circ - 45^\circ = 135^\circ$, $180^\circ - 30^\circ = 150^\circ$.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 440 300" role="img" aria-label="Teng tomonli uchburchak yasash: radiusi AB bo'lgan ikki yoy C da kesishadi"><line x1="150" y1="220" x2="290" y2="220" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M264.68,300.3 A140 140 0 0 0 137.8,80.53" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M302.2,80.53 A140 140 0 0 0 175.32,300.3" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="220" cy="98.76" r="3.5" fill="var(--red)"/><line x1="150" y1="220" x2="220" y2="98.76" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="290" y1="220" x2="220" y2="98.76" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="220" r="3.5" fill="currentColor"/><circle cx="290" cy="220" r="3.5" fill="currentColor"/><text x="139.39" y="236.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="300.61" y="236.56" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="220" y="88.71" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">C</text><path d="M184,220 A34 34 0 0 0 167,190.56" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="200.23" y="196.25" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle">60°</text></svg><figcaption>Evklidning birinchi yasashi: $AC = AB = BC$, har bir burchak $60^\circ$.</figcaption></figure>
<table class="tbl">
<tr><th>Burchak</th><th>Yasash yo'li</th></tr>
<tr><td>$30^\circ$</td><td>$60^\circ$ ning bissektrisasi</td></tr>
<tr><td>$45^\circ$</td><td>$90^\circ$ ning bissektrisasi</td></tr>
<tr><td>$15^\circ$</td><td>$30^\circ$ ning bissektrisasi yoki $45^\circ - 30^\circ$</td></tr>
<tr><td>$75^\circ$</td><td>$45^\circ + 30^\circ$</td></tr>
<tr><td>$120^\circ$</td><td>$180^\circ - 60^\circ$ yoki $60^\circ + 60^\circ$</td></tr>
<tr><td>$135^\circ$</td><td>$90^\circ + 45^\circ$</td></tr>
</table>
<div class="box ex"><b>8-misol.</b> $36^\circ$ li burchak berilgan. Sirkul va chizg'ich bilan $99^\circ$ li burchak yasang (yasash rejasini tuzing).
<ol class="steps">
<li>$36^\circ$ ni teng ikkiga bo'lamiz: $18^\circ$; yana teng ikkiga bo'lamiz: $9^\circ$.</li>
<li>Perpendikulyar yasab $90^\circ$ hosil qilamiz.</li>
<li>$90^\circ$ ning bir tomoniga tashqaridan $9^\circ$ ni yonma-yon ko'chiramiz: $90^\circ + 9^\circ = 99^\circ$.</li>
</ol>
<p><b>Javob:</b> $99^\circ = 90^\circ + 36^\circ : 4$.</p></div>
<div class="box ex"><b>9-misol.</b> $54^\circ$ li burchakni teng uchga bo'ling.
<ol class="steps">
<li>Har bir qism $54^\circ : 3 = 18^\circ$ bo'lishi kerak.</li>
<li>Burchak uchida bir tomonga perpendikulyar yasaymiz: $90^\circ - 54^\circ = 36^\circ$ li burchak hosil bo'ladi.</li>
<li>$36^\circ$ ni teng ikkiga bo'lamiz — $18^\circ$. Uni berilgan burchak ichiga ikki marta ko'chiramiz.</li>
</ol>
<p><b>Javob:</b> har bir qism $18^\circ$.</p></div>

<h3>Murakkabroq masalalar: tahlil, yasash, asoslash, tadqiq</h3>
<p>Murakkab yasash masalasini yechish to'rt bosqichdan iborat:</p>
<table class="tbl">
<tr><th>Bosqich</th><th>Nima qilinadi</th></tr>
<tr><td>1. Tahlil</td><td>Izlangan shaklning taxminiy chizmasi chiziladi, berilgan elementlar bilan bog'lanish topiladi, yasash rejasi tuziladi.</td></tr>
<tr><td>2. Yasash</td><td>Reja bo'yicha shakl sirkul va chizg'ich bilan yasaladi.</td></tr>
<tr><td>3. Asoslash</td><td>Yasalgan shakl barcha shartlarni qanoatlantirishi isbotlanadi.</td></tr>
<tr><td>4. Tadqiq</td><td>Yechim bormi, nechta, qachon yo'q — aniqlanadi.</td></tr>
</table>
<div class="box ex"><b>10-misol.</b> Teng yonli uchburchakni asosi $c$ va asosga tushirilgan balandligi $h$ bo'yicha yasang.
<ol class="steps">
<li><b>Tahlil.</b> Teng yonli uchburchakda asosga tushirilgan balandlik asosning <b>o'rtasiga</b> tushadi. Demak, $C$ uch asos o'rtasidan chiqarilgan perpendikulyarda, $D$ dan $h$ masofada yotadi.</li>
<li><b>Yasash.</b> $AB = c$ ni qo'yamiz; uning o'rtasi $D$ ni topamiz; $D$ dan $AB$ ga perpendikulyar o'tkazamiz; unga $D$ dan $DC = h$ ni qo'yamiz; $C$ ni $A$ va $B$ bilan tutashtiramiz.</li>
<li><b>Asoslash.</b> $CD$ — $AB$ ning o'rta perpendikulyarida, shuning uchun $CA = CB$: uchburchak teng yonli, asosi $c$, balandligi $h$.</li>
<li><b>Tadqiq.</b> Kesma o'rtasi va undan o'tuvchi perpendikulyar yagona, shuning uchun masala yagona yechimga ega (simmetrik nusxasini hisobga olmaganda).</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 400 310" role="img" aria-label="Teng yonli uchburchakni asosi c va balandligi h bo'yicha yasash"><line x1="80" y1="260" x2="320" y2="260" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M218.59,165.05 A168 168 0 0 0 177.76,123.37" fill="none" stroke="var(--blue2)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M222.24,123.37 A168 168 0 0 0 181.41,165.05" fill="none" stroke="var(--blue2)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="260" r="3.5" fill="var(--blue2)"/><line x1="200" y1="290" x2="200" y2="40" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M214,260 L214,246 L200,246" fill="none" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M243.55,85.35 A180 180 0 0 0 156.45,85.35" fill="none" stroke="var(--blue2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="80" r="3.5" fill="var(--red)"/><line x1="80" y1="260" x2="200" y2="80" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="320" y1="260" x2="200" y2="80" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/><line x1="200" y1="260" x2="200" y2="80" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round"/><circle cx="80" cy="260" r="3.5" fill="currentColor"/><circle cx="320" cy="260" r="3.5" fill="currentColor"/><text x="67.01" y="273.45" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">A</text><text x="332.99" y="273.45" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">B</text><text x="215.56" y="281.51" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">D</text><text x="206" y="70.95" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">C</text><text x="216" y="175.95" fill="var(--blue2)" font-size="17" font-weight="700" text-anchor="start" font-style="italic">h</text><text x="140" y="293.95" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle" font-style="italic">c</text></svg><figcaption>Asos $c$ ning o'rtasi $D$ dan perpendikulyar chiqarib, unga $h$ ni qo'yamiz.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Yuqoridagi masalada $c = 8$ sm, $h = 3$ sm. $AD$ va $DC$ ni toping.
<ol class="steps">
<li>$D$ — asos o'rtasi: $AD = 8 : 2 = 4$ sm.</li>
<li>$DC$ — balandlik: $DC = h = 3$ sm.</li>
</ol>
<p><b>Javob:</b> $AD = 4$ sm, $DC = 3$ sm.</p></div>

<h3>Ko'p uchraydigan xatolar va qiziq faktlar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bissektrisa yasashda $B$ va $C$ markazli aylanalarni <b>har xil</b> radius bilan chizish. Unda kesishish nuqtasi bissektrisada yotmaydi! $B$ va $C$ dan chiziladigan yoylar radiusi <b>bir xil</b> bo'lishi shart.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Uchburchak yasashda tengsizlikni faqat bitta juftlik uchun tekshirish. Eng katta tomonni topib, qolgan ikkitasining yig'indisi undan <b>qat'iy katta</b> ekanini tekshirish kerak: $3 + 4 = 7$ bo'lsa ham uchburchak hosil bo'lmaydi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yasash bilan to'xtab qolish. Yasash — yarim ish; nega shakl to'g'ri chiqqanini <b>asoslash</b> ham kerak (ko'pincha TTT alomati bilan).</div>
<div class="box fact"><b>Tarixdan.</b> Yunonlarning uchta mashhur masalasi: burchakni teng uchga bo'lish, kubni ikkilantirish va doirani kvadratlash. Uchalasini ham sirkul va chizg'ich bilan aniq yechib bo'lmasligi faqat XIX asrda isbotlandi (doira uchun — 1882-yilda F. Lindeman). 1796-yilda esa 19 yoshli K. F. Gauss muntazam 17-burchakni sirkul va chizg'ich bilan yasash mumkinligini kashf etdi — bu kashfiyot uni matematik bo'lishga undagan.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Daniyalik G. Mor (1672) va italiyalik L. Maskeroni (1797) sirkul va chizg'ich bilan topiladigan har qanday nuqtani <b>faqat sirkul</b> bilan ham topish mumkinligini isbotlashgan. Masalan, radiusi ma'lum aylananing yo'qolgan markazini ham faqat sirkul bilan topsa bo'ladi.</div>
<div class="box fact"><b>Hayotda.</b> Duradgorlar va chizmachilar sirkul (yoki ip va qoziq) bilan to'g'ri burchak, taxtaning o'rtasi va burchak bissektrisasini aniq topishadi. Bog'bonlar gulzorni belgilashda arqon va ikki qoziqdan foydalanadi — bu ham "sirkul". Kompyuter chizma dasturlari (masalan, GeoGebra) ham xuddi shu amallar asosida ishlaydi.</div>

<h3>Xulosa</h3>
<ul>
<li>Geometrik yasashda faqat <b>sirkul</b> va <b>oddiy chizg'ich</b> (shkalasiz) ishlatiladi; transportir va o'lchash taqiqlanadi.</li>
<li>Kesmani sirkul bilan ko'chirib, $a + b$, $a - b$, $2a$, $3a$, … kesmalar yasaladi.</li>
<li>Burchakni ko'chirish: 3 ta aylana, asoslash — TTT alomati; berilgan nurga 2 ta yechim.</li>
<li>Bissektrisa: $A$ markazli yoy, so'ng $B$ va $C$ dan <b>teng</b> radiusli yoylar, $AD$ nur.</li>
<li>Perpendikulyar (nuqta chiziqda yoki tashqarida) va o'rta perpendikulyar — teng radiusli yoylar kesishmasi orqali.</li>
<li>Uch tomon bo'yicha uchburchak: $AB = c$, $A$ dan $b$, $B$ dan $a$ radiusli yoylar; yechim bor $\iff$ $a + b \gt c$.</li>
<li>Yasaladigan burchaklar: $60^\circ$, $90^\circ$ va ulardan teng ikkiga bo'lish, qo'shish, ayirish, qo'shni burchak orqali hosil bo'luvchilar.</li>
<li>Murakkab masala bosqichlari: tahlil → yasash → asoslash → tadqiq.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$a = 5$ sm va $b = 2$ sm kesmalar berilgan. Sirkul yordamida $2a + 3b$ kesmani qanday yasaymiz? Uning uzunligi qancha?`,
      steps: String.raw`<ol class="steps"><li>Nurga $A$ dan boshlab sirkul bilan $a$ ni ikki marta qo'yamiz: $2a = 10$ sm.</li><li>Shu yo'nalishda davom ettirib, $b$ ni uch marta qo'yamiz: $3b = 6$ sm.</li><li>Jami: $10 + 6 = 16$ sm.</li></ol>`,
      a: String.raw`16 sm`
    },
    {
      q: String.raw`$\angle A = 70^\circ$. Sirkul va chizg'ich bilan berilgan $O$ uchli nurga unga teng burchak qo'yildi. Hosil bo'lgan burchak necha gradus va masala nechta yechimga ega?`,
      steps: String.raw`<ol class="steps"><li>Yasashga ko'ra $\triangle ABC = \triangle ODE$ (TTT), demak $\angle DOE = \angle A = 70^\circ$.</li><li>3-qadamda $D$ markazli aylana ikkinchi aylanani ikki nuqtada kesadi — nurning ikki tomonida.</li><li>Demak, ikkita yechim bor.</li></ol>`,
      a: String.raw`$70^\circ$; 2 ta yechim`
    },
    {
      q: String.raw`$124^\circ$ li burchak teng ikkiga bo'lindi, so'ng hosil bo'lgan burchak yana teng ikkiga bo'lindi. Hosil bo'lgan burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>$124^\circ : 2 = 62^\circ$.</li><li>$62^\circ : 2 = 31^\circ$.</li></ol>`,
      a: String.raw`$62^\circ$ va $31^\circ$`
    },
    {
      q: String.raw`To'g'ri burchak bissektrisa yordamida 4 ta teng burchakka bo'lindi. Har bir burchak necha gradus? Bissektrisa necha marta yasaldi?`,
      steps: String.raw`<ol class="steps"><li>Birinchi bissektrisa: $90^\circ \to 45^\circ$ va $45^\circ$.</li><li>Har bir $45^\circ$ ning bissektrisasi: $22{,}5^\circ$ dan.</li><li>Jami $1 + 2 = 3$ ta bissektrisa yasaldi.</li></ol>`,
      a: String.raw`$22{,}5^\circ$; 3 marta`
    },
    {
      q: String.raw`$45^\circ$ va $30^\circ$ li burchaklar berilgan. $15^\circ$, $75^\circ$, $105^\circ$ va $120^\circ$ li burchaklarni qanday yasash mumkin?`,
      steps: String.raw`<ol class="steps"><li>$15^\circ = 45^\circ - 30^\circ$: $45^\circ$ ichiga $30^\circ$ ni ko'chiramiz, qolgan qism.</li><li>$75^\circ = 45^\circ + 30^\circ$: yonma-yon ko'chiramiz.</li><li>$105^\circ = 180^\circ - 75^\circ$: $75^\circ$ ga qo'shni burchak.</li><li>$120^\circ = 4 \cdot 30^\circ$ yoki $75^\circ + 45^\circ$.</li></ol>`,
      a: String.raw`$15 = 45 - 30$; $75 = 45 + 30$; $105 = 180 - 75$; $120 = 75 + 45$`
    },
    {
      q: String.raw`Qaysi kesmalar uchligidan uchburchak yasash mumkin: a) 3, 4, 7; b) 3, 8, 9; c) 5, 6, 12; d) 6, 6, 11?`,
      steps: String.raw`<ol class="steps"><li>Har birida ikki kichik tomon yig'indisini eng kattasi bilan solishtiramiz.</li><li>a) $3 + 4 = 7$ — teng, mumkin emas.</li><li>b) $3 + 8 = 11 \gt 9$ — mumkin.</li><li>c) $5 + 6 = 11 \lt 12$ — mumkin emas.</li><li>d) $6 + 6 = 12 \gt 11$ — mumkin.</li></ol>`,
      a: String.raw`b) va d)`
    },
    {
      q: String.raw`$AB = 9$ sm. Sirkul va chizg'ich bilan $AB$ ning o'rtasi $O$ va o'rta perpendikulyari yasaldi. O'rta perpendikulyarda $PA = 6$ sm bo'lgan $P$ nuqta olindi. $AO$ va $\triangle APB$ perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>$AO = 9 : 2 = 4{,}5$ sm.</li><li>$P$ o'rta perpendikulyarda, demak $PB = PA = 6$ sm.</li><li>$P_{APB} = 6 + 6 + 9 = 21$ sm.</li></ol>`,
      a: String.raw`$AO = 4{,}5$ sm; perimetr 21 sm`
    },
    {
      q: String.raw`Teng yonli uchburchak asosi $c = 8$ sm va unga tushirilgan balandligi $h = 3$ sm bo'yicha yasaldi. Yasash bosqichlarini ayting. $AD$ va $DC$ ni toping. Masala nechta yechimga ega?`,
      steps: String.raw`<ol class="steps"><li>Tahlil: balandlik asos o'rtasiga tushadi.</li><li>Yasash: $AB = 8$ sm; o'rtasi $D$; $D$ dan perpendikulyar; unga $DC = 3$ sm; $C$ ni $A$, $B$ bilan tutashtiramiz.</li><li>$AD = 8 : 2 = 4$ sm, $DC = 3$ sm.</li><li>Tadqiq: yagona yechim (simmetrik nusxasini hisobga olmaganda).</li></ol>`,
      a: String.raw`$AD = 4$ sm, $DC = 3$ sm; 1 ta yechim`
    },
    {
      q: String.raw`$54^\circ$ li burchakni sirkul va chizg'ich bilan teng uchga bo'lish rejasini tuzing. Har bir qism necha gradus?`,
      steps: String.raw`<ol class="steps"><li>$54^\circ : 3 = 18^\circ$.</li><li>Burchak uchida bir tomonga perpendikulyar yasaymiz: $90^\circ - 54^\circ = 36^\circ$.</li><li>$36^\circ$ ning bissektrisasi — $18^\circ$. Uni berilgan burchak ichiga ikki marta ko'chiramiz.</li></ol>`,
      a: String.raw`$18^\circ$`
    },
    {
      q: String.raw`Aylanadan tashqaridagi nuqtadan aylananing eng yaqin nuqtasigacha 2 sm, eng uzoq nuqtasigacha 10 sm. Aylana radiusini toping.`,
      steps: String.raw`<ol class="steps"><li>Eng yaqin va eng uzoq nuqtalar markazdan o'tuvchi to'g'ri chiziqda yotadi va diametr uchlari bo'ladi.</li><li>Diametr: $10 - 2 = 8$ sm.</li><li>Radius: $8 : 2 = 4$ sm.</li></ol>`,
      a: String.raw`4 sm`
    },
    {
      q: String.raw`Uchburchakning ikki tomoni 4 sm va 9 sm. Uchinchi tomoni butun son santimetr. U nechta turli qiymat qabul qilishi mumkin? Eng kichigi va eng kattasi qancha?`,
      steps: String.raw`<ol class="steps"><li>$9 - 4 \lt x \lt 9 + 4$, ya'ni $5 \lt x \lt 13$.</li><li>Butun qiymatlar: 6, 7, 8, 9, 10, 11, 12.</li></ol>`,
      a: String.raw`7 ta; eng kichigi 6 sm, eng kattasi 12 sm`
    }
  ],
  homework: [
    { q: String.raw`Geometrik yasash masalasida transportirdan foydalanish mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`Oddiy chizg'ich bilan ikki nuqta orqali nechta to'g'ri chiziq o'tkazish mumkin? (son bilan)`, a: ["1","bitta"] },
    { q: String.raw`$a = 6$ sm, $b = 4$ sm kesmalar berilgan. Sirkul bilan yasalgan $a + b$ kesma necha santimetr? (faqat son)`, a: ["10"] },
    { q: String.raw`$a = 6$ sm, $b = 4$ sm. $a - b$ kesma necha santimetr? (faqat son)`, a: ["2"] },
    { q: String.raw`$a = 6$ sm, $b = 4$ sm. $2a + 3b$ kesma necha santimetr? (faqat son)`, a: ["24"] },
    { q: String.raw`$a = 6$ sm, $b = 4$ sm. $2a - b$ kesma necha santimetr? (faqat son)`, a: ["8"] },
    { q: String.raw`To'g'ri chiziqda $A$ va $B$ nuqtalar, $AB = 3$ sm. $BA$ nurda $B$ dan boshlab $BC = 2 \cdot AB$ kesma qo'yildi. $AC$ necha santimetr? (faqat son)`, a: ["3"], hint: String.raw`C nuqta B dan A tomonga, A dan ham o'tib ketadi.` },
    { q: String.raw`$AB = 4$ sm. Faqat sirkul bilan $AB$ nurda $AC = 3 \cdot AB$ bo'ladigan $C$ nuqta yasaldi. $BC$ necha santimetr? (faqat son)`, a: ["8"] },
    { q: String.raw`Burchakni ko'chirish yasashini asoslashda uchburchaklar tengligining qaysi alomatidan foydalaniladi? Alomat raqamini yozing (TBT — 1, BTB — 2, TTT — 3).`, a: ["3","ttt"] },
    { q: String.raw`Berilgan nurga berilgan burchakka teng burchakni nechta usulda (nurning ikki tomonini hisobga olib) qo'yish mumkin? (son bilan)`, a: ["2","ikkita"] },
    { q: String.raw`$124^\circ$ li burchak teng ikkiga bo'lindi. Har bir qism necha gradus? (faqat son)`, a: ["62"] },
    { q: String.raw`$68^\circ$ li burchakning bissektrisasi yasaldi. Hosil bo'lgan burchaklardan biri necha gradus? (faqat son)`, a: ["34"] },
    { q: String.raw`$46^\circ$ li burchak teng ikkiga bo'lindi. Har bir qism necha gradus? (faqat son)`, a: ["23"] },
    { q: String.raw`To'g'ri burchak bissektrisa yordamida ketma-ket ikki marta teng ikkiga bo'lindi. Hosil bo'lgan eng kichik burchak necha gradus? (o'nli kasr bilan, masalan 12.5)`, a: ["22.5","22,5"] },
    { q: String.raw`$90^\circ$ li burchakni ketma-ket uch marta teng ikkiga bo'lsak, eng kichik burchak necha gradus bo'ladi? (o'nli kasr bilan)`, a: ["11.25","11,25"] },
    { q: String.raw`$120^\circ$ li burchak bissektrisalar yordamida 4 ta teng burchakka bo'lindi. Har biri necha gradus? (faqat son)`, a: ["30"] },
    { q: String.raw`$\angle A = 50^\circ$, $\angle B = 20^\circ$ burchaklar berilgan. Ko'chirish yo'li bilan $2\angle A + \angle B$ burchak yasaldi. U necha gradus? (faqat son)`, a: ["120"] },
    { q: String.raw`$\angle A = 50^\circ$, $\angle B = 20^\circ$. $\angle A - \angle B$ burchak necha gradus? (faqat son)`, a: ["30"] },
    { q: String.raw`$\angle A = 50^\circ$, $\angle B = 20^\circ$. $3\angle A + \angle B$ burchak necha gradus? (faqat son)`, a: ["170"] },
    { q: String.raw`$45^\circ$ va $30^\circ$ li burchaklar umumiy tomon bilan yonma-yon qo'yildi. Hosil bo'lgan burchakka qo'shni burchak necha gradus? (faqat son)`, a: ["105"] },
    { q: String.raw`Sirkul bilan $AB$ kesmada teng tomonli uchburchak yasaldi (radiusi $AB$ bo'lgan ikki yoy). Uning har bir burchagi necha gradus? (faqat son)`, a: ["60"] },
    { q: String.raw`Teng tomonli uchburchakning burchagi ketma-ket ikki marta teng ikkiga bo'lindi. Eng kichik burchak necha gradus? (faqat son)`, a: ["15"] },
    { q: String.raw`$36^\circ$ li burchak ketma-ket ikki marta teng ikkiga bo'lindi, so'ng hosil bo'lgan eng kichik burchak $90^\circ$ li burchakka tashqaridan yonma-yon qo'yildi. Natijada necha gradusli burchak hosil bo'ldi? (faqat son)`, a: ["99"] },
    { q: String.raw`$54^\circ$ li burchak sirkul va chizg'ich bilan teng uchga bo'lindi. Har bir qism necha gradus? (faqat son)`, a: ["18"] },
    { q: String.raw`$60^\circ$ li burchakni faqat sirkul va oddiy chizg'ich bilan aniq teng uchga bo'lish mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`Uzunliklari 3 sm, 4 sm va 7 sm bo'lgan kesmalardan uchburchak yasash mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`Tomonlari 3 sm, 8 sm va 9 sm bo'lgan uchburchak yasash mumkinmi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`Uchburchakning ikki tomoni 4 sm va 9 sm. Uchinchi tomoni butun son santimetr bo'lsa, u eng kamida necha santimetr bo'ladi? (faqat son)`, a: ["6"] },
    { q: String.raw`Uchburchakning ikki tomoni 4 sm va 9 sm. Uchinchi tomoni butun son santimetr bo'lsa, u eng ko'pi bilan necha santimetr bo'ladi? (faqat son)`, a: ["12"] },
    { q: String.raw`Uchburchakning ikki tomoni 3 sm va 8 sm. Uchinchi tomoni butun son santimetr bo'lsa, u nechta turli qiymat qabul qilishi mumkin? (faqat son)`, a: ["5"] },
    { q: String.raw`$AB = 14$ sm kesma sirkul va chizg'ich bilan teng ikkiga bo'lindi, $O$ — o'rtasi. $AO$ necha santimetr? (faqat son)`, a: ["7"] },
    { q: String.raw`$P$ nuqta $AB$ kesmaning o'rta perpendikulyarida yotadi, $PA = 9$ sm. $PB$ necha santimetr? (faqat son)`, a: ["9"] },
    { q: String.raw`Aylanadan tashqaridagi nuqtadan aylananing eng yaqin nuqtasigacha 2 sm, eng uzoq nuqtasigacha 10 sm. Aylana radiusi necha santimetr? (faqat son)`, a: ["4"] },
    { q: String.raw`Bissektrisa yasash qadamlarini to'g'ri tartibda yozing (harflarni bo'shliqsiz, masalan abc): <br>a) $AD$ nurni o'tkazamiz; <br>b) markazi $A$ da aylana chizib, tomonlar bilan kesishish nuqtalari $B$ va $C$ ni belgilaymiz; <br>c) radiusni o'zgartirmasdan $B$ va $C$ markazli aylanalar chizib, kesishish nuqtasi $D$ ni topamiz.`, a: ["bca"] },
    { q: String.raw`Uchburchakni uch tomoniga ko'ra yasash qadamlarini to'g'ri tartibda yozing (harflarni bo'shliqsiz): <br>a) $C$ ni $A$ va $B$ bilan tutashtiramiz; <br>b) to'g'ri chiziqqa $AB = c$ kesmani qo'yamiz; <br>c) markazi $A$ da, radiusi $b$ ga teng aylana chizamiz; <br>d) markazi $B$ da, radiusi $a$ ga teng aylana chizib, kesishish nuqtasi $C$ ni belgilaymiz.`, a: ["bcda"] },
    { q: String.raw`Murakkab yasash masalasini yechish bosqichlarini to'g'ri tartibda yozing (harflarni bo'shliqsiz): a) asoslash; b) tadqiq; c) tahlil; d) yasash.`, a: ["cdab"] },
    { q: String.raw`Uch qishloq orasidagi masofalar 5 km, 7 km va 13 km deb aytildi. Bu qishloqlar bir to'g'ri chiziqda yotmaydi. Bunday bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"], hint: String.raw`Uch qishloq uchburchak uchlari bo'ladi.` },
    { q: String.raw`Duradgor uzunligi 180 sm taxtaning o'rtasini sirkul usulida topib, uni kesdi. So'ng har bir bo'lakni ham xuddi shunday teng ikkiga kesdi. Har bir bo'lak necha santimetr? (faqat son)`, a: ["45"] },
    { q: String.raw`Ikki uy to'g'ri ko'chaning bir tomonida joylashgan. Ko'chada ikkala uydan bir xil uzoqlikdagi chiroq joyi o'rta perpendikulyar yordamida topildi (o'rta perpendikulyar ko'chaga parallel emas). Ko'chada bunday nechta nuqta bor? (son bilan)`, a: ["1","bitta"] },
    { q: String.raw`Usta tom burchagini ($110^\circ$) sirkul va chizg'ich bilan taxtaga ko'chirdi, so'ng uning bissektrisasini yasadi. Hosil bo'lgan burchaklardan biri necha gradus? (faqat son)`, a: ["55"] },
    { q: String.raw`Bog'bon yon tomonlari 6 m va 6 m bo'lgan teng yonli uchburchak shaklidagi gulzorni arqon bilan belgilamoqchi. Asosi butun son metr. Asos eng ko'pi bilan necha metr bo'lishi mumkin? (faqat son)`, a: ["11"] },
    { q: String.raw`Ikki shahar $A$ va $B$ orasidagi masofa 40 km. Minora $A$ dan 25 km uzoqlikda va uchala nuqta bir to'g'ri chiziqda yotmaydi. Minoradan $B$ gacha masofa butun son kilometr bo'lsa, u eng kamida necha kilometr? (faqat son)`, a: ["16"] },
    { q: String.raw`Uzunligi 20 sm bo'lgan sim 5 sm, 5 sm va 10 sm bo'laklarga kesildi. Bu bo'laklardan uchburchak yasash mumkinmi? (ha yoki yo'q)`, a: ["yo'q","yoq"] },
    { q: String.raw`Sardor radiusi 12 sm bo'lgan aylana chizdi, lekin markazini belgilashni unutdi. Markazni faqat sirkul yordamida topish mumkinmi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`Aylanadagi nuqtani markaz qilib, radiusi 12 sm aylana chizsangiz, u qayerdan o'tadi?` },
    { q: String.raw`Chizmachi $45^\circ$ li burchakni yasab, unga qo'shni burchakni chizdi. Qo'shni burchak necha gradus? (faqat son)`, a: ["135"] },
    { q: String.raw`* Uzunliklari 2, 3, 4, 5, 6 sm bo'lgan beshta tayoqcha bor. Ulardan uchtasini tanlab nechta turli uchburchak yasash mumkin? (faqat son)`, a: ["7"], hint: String.raw`Barcha uchliklarni yozib, har birida a + b > c ni tekshiring.` },
    { q: String.raw`* Perimetri 15 sm, tomonlari butun son santimetr bo'lgan nechta turli teng yonli uchburchak yasash mumkin? (faqat son)`, a: ["4"] },
    { q: String.raw`* $19^\circ$ li burchak berilgan. Uni bir uchdan ketma-ket yonma-yon necha marta qo'ysak, to'liq aylanadan ($360^\circ$) roppa-rosa $1^\circ$ ortiq burchak hosil bo'ladi? (faqat son)`, a: ["19"], hint: String.raw`19 · n = 361 bo'lishi kerak.` },
    { q: String.raw`* Uchburchakning tomonlari butun son santimetr, ikkitasi 2 sm va 7 sm, perimetri juft son. Uchinchi tomoni necha santimetr? (faqat son)`, a: ["7"] }
  ],
  test: [
    {
      q: String.raw`Geometrik yasash masalalarida qaysi asboblardan foydalanishga ruxsat beriladi?`,
      o: [String.raw`Transportir va chizg'ich`, String.raw`Sirkul va oddiy chizg'ich`, String.raw`Sirkul va transportir`, String.raw`Faqat transportir`],
      c: 1,
      e: String.raw`Yasash masalalarida faqat sirkul va shkalasiz (oddiy) chizg'ich ishlatiladi.`
    },
    {
      q: String.raw`Bissektrisa yasashni asoslashda $\triangle ABD = \triangle ACD$ qaysi alomat bo'yicha isbotlanadi?`,
      o: [String.raw`TBT`, String.raw`BTB`, String.raw`TTT`, String.raw`Hech qaysi`],
      c: 2,
      e: String.raw`$AB = AC$, $BD = CD$, $AD$ — umumiy: uch tomoni teng, TTT alomati.`
    },
    {
      q: String.raw`Qaysi kesmalardan uchburchak yasab bo'lmaydi?`,
      o: [String.raw`3, 4, 5`, String.raw`4, 5, 8`, String.raw`6, 6, 11`, String.raw`2, 3, 6`],
      c: 3,
      e: String.raw`$2 + 3 = 5 \lt 6$ — aylanalar kesishmaydi.`
    },
    {
      q: String.raw`Berilgan $A$ burchakka teng burchak yasashda 3-qadamda markazi $D$ da bo'lgan aylana radiusi nimaga teng olinadi?`,
      o: [String.raw`$AB$ ga`, String.raw`$BC$ ga`, String.raw`$OD$ ning yarmiga`, String.raw`ixtiyoriy`],
      c: 1,
      e: String.raw`$DE = BC$ bo'lishi kerak, shunda TTT bo'yicha $\triangle ODE = \triangle ABC$.`
    },
    {
      q: String.raw`$136^\circ$ li burchak ketma-ket ikki marta teng ikkiga bo'lindi. Eng kichik burchak necha gradus?`,
      o: [String.raw`$68^\circ$`, String.raw`$34^\circ$`, String.raw`$45^\circ$`, String.raw`$17^\circ$`],
      c: 1,
      e: String.raw`$136 : 2 = 68$, $68 : 2 = 34$.`
    },
    {
      q: String.raw`$45^\circ$ va $30^\circ$ li burchaklardan qo'shish, ayirish va qo'shni burchak olish yo'li bilan qaysi burchakni hosil qilib <b>bo'lmaydi</b>?`,
      o: [String.raw`$15^\circ$`, String.raw`$105^\circ$`, String.raw`$50^\circ$`, String.raw`$75^\circ$`],
      c: 2,
      e: String.raw`$15 = 45 - 30$, $75 = 45 + 30$, $105 = 180 - 75$. $50^\circ$ hosil bo'lmaydi.`
    },
    {
      q: String.raw`$AB = 18$ sm. $P$ nuqta $AB$ ning o'rta perpendikulyarida, $PA = 11$ sm. $\triangle APB$ ning perimetri qancha?`,
      o: [String.raw`29 sm`, String.raw`40 sm`, String.raw`31 sm`, String.raw`38 sm`],
      c: 1,
      e: String.raw`$PB = PA = 11$ sm, perimetr $11 + 11 + 18 = 40$ sm.`
    },
    {
      q: String.raw`Uchta shahar bir to'g'ri chiziqda yotmaydi. $AB = 12$ km, $BC = 5$ km, $AC$ esa butun son kilometr. $AC$ nechta turli qiymat qabul qilishi mumkin?`,
      o: [String.raw`7 ta`, String.raw`8 ta`, String.raw`9 ta`, String.raw`10 ta`],
      c: 2,
      e: String.raw`$12 - 5 \lt AC \lt 12 + 5$, ya'ni $7 \lt AC \lt 17$: 8, 9, …, 16 — 9 ta qiymat.`
    },
    {
      q: String.raw`To'g'ri chiziqdan tashqaridagi $M$ nuqtadan perpendikulyar tushirish qadamlarining to'g'ri tartibi qaysi? <br>1) $MN$ ni o'tkazish; 2) $M$ markazli aylana bilan $A$, $B$ ni topish; 3) $A$ va $B$ markazli teng aylanalar bilan $N$ ni topish.`,
      o: [String.raw`1, 2, 3`, String.raw`3, 2, 1`, String.raw`2, 1, 3`, String.raw`2, 3, 1`],
      c: 3,
      e: String.raw`Avval $A$, $B$ topiladi, so'ng $N$, oxirida $MN$ chiziladi.`
    },
    {
      q: String.raw`Usta $54^\circ$ li burchakni teng uchga bo'lmoqchi. U $90^\circ$ dan $54^\circ$ ni ayirib, qolgan burchakni teng ikkiga bo'ldi. Qanday burchak hosil bo'ldi va u nimaga teng bo'lishi kerak edi?`,
      o: [String.raw`$18^\circ$ — har bir qismga teng`, String.raw`$36^\circ$ — har bir qismga teng`, String.raw`$18^\circ$ — burchakning yarmiga teng`, String.raw`$27^\circ$ — har bir qismga teng`],
      c: 0,
      e: String.raw`$90 - 54 = 36$, $36 : 2 = 18$, $54 : 3 = 18$.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Sirkul va chizg'ich yordamida geometrik yasashga doir masalalar\" (23-mavzu: yasash qoidalari, asosiy masalalar, tahlil–yasash–asoslash–tadqiq), 152–163-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — 1-taklif (teng tomonli uchburchak yasash), 9–12-takliflar (bissektrisa, kesma o'rtasi, perpendikulyarlar), 22–23-takliflar.",
    "A. V. Pogorelov. \"Geometriya. 7–9\". Moskva: Prosveshchenie — \"Geometrik yasashlar\" bo'limi.",
    "L. S. Atanasyan va boshq. \"Geometriya. 7–9\". Moskva: Prosveshchenie — \"Sirkul va chizg'ich bilan yasashga doir masalalar\".",
    "R. Kurant, G. Robbins. \"Matematika nima?\" — geometrik yasashlar, burchakni uchga bo'lish masalasi.",
    "Encyclopaedia Britannica: \"Compass and straightedge construction\" (geometric construction), \"Angle trisection\" maqolalari."
  ]
};
