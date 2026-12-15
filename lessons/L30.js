// 30-dars: Kesma: taqqoslash va o'lchash
export default {
  n: 30,
  title: "Kesma: taqqoslash va o'lchash",
  book: "G7, 17",
  goals: [
    "Bu darsdan keyin siz kesma va nurni ta'riflay olasiz, ularni to'g'ri belgilaysiz va to'g'ri chiziqdan farqini tushuntira olasiz.",
    "Bu darsdan keyin siz kesmalarni nurga qo'yish yo'li bilan taqqoslay olasiz, teng kesmalarni va kesmaning o'rtasini aniqlay olasiz.",
    "Bu darsdan keyin siz kesma uzunligini chizg'ich bilan o'lchaysiz va AC = AB + BC xossasi yordamida noma'lum kesmalarni topasiz.",
    "Bu darsdan keyin siz uzunlik birliklarini (mm, sm, dm, m, km) bir-biriga o'tkaza olasiz va nuqtalar joylashuviga qarab bir nechta javobli masalalarni yecha olasiz.",
    "Bu darsdan keyin siz aylana va doira, radius, diametr va vatar tushunchalarini bilasiz va diametr = 2 · radius ekanidan foydalanasiz."
  ],
  theory: String.raw`
<h3>To'g'ri chiziqdagi uchta nuqtadan faqat bittasi o'rtada yotadi</h3>
<p>Oldingi darsda geometriyaning eng sodda shakllari — <b>nuqta</b>, <b>to'g'ri chiziq</b> va <b>tekislik</b> bilan tanishdik. Nuqtalarni katta lotin harflari bilan ($A$, $B$, $C$, ...), to'g'ri chiziqlarni kichik harflar bilan ($a$, $b$, ...) yoki undagi ikki nuqta bilan ($AB$ to'g'ri chiziq) belgilaymiz. To'g'ri chiziq ikki tomonga ham cheksiz davom etadi — uni chizganimizda faqat bir bo'lagini ko'rsatamiz.</p>
<p>Endi $a$ to'g'ri chiziqda uchta nuqta — $A$, $B$, $C$ ni olaylik. Rasmga qarang: $B$ nuqta $A$ va $C$ nuqtalarning <b>orasida</b> yotibdi. $A$ va $B$ nuqtalar $C$ nuqtadan bir tomonda, $B$ va $C$ nuqtalar esa $A$ nuqtadan bir tomonda yotadi. $A$ nuqta esa $B$ va $C$ orasida emas, $C$ ham $A$ va $B$ orasida emas.</p>
<figure class="fig"><svg viewBox="0 0 560 110" role="img" aria-label="a to'g'ri chiziqda A, B, C nuqtalar; B nuqta A va C orasida">
<line x1="20" y1="60" x2="540" y2="60" stroke="currentColor" stroke-width="2.5"/>
<circle cx="110" cy="60" r="6" fill="var(--red)"/><circle cx="270" cy="60" r="6" fill="var(--red)"/><circle cx="440" cy="60" r="6" fill="var(--red)"/>
<text x="110" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">A</text>
<text x="270" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">B</text>
<text x="440" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">C</text>
<text x="530" y="90" fill="currentColor" font-size="18" text-anchor="end" font-style="italic">a</text>
</svg><figcaption>B nuqta A va C nuqtalar orasida yotadi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Bir to'g'ri chiziqda olingan istalgan uchta nuqtadan <b>faqat bittasi</b> qolgan ikkitasining orasida yotadi.</div>
<p>Bu oddiy ko'ringan qoida keyinchalik juda kerak bo'ladi: masalada "$A$, $B$, $C$ nuqtalar bir to'g'ri chiziqda yotadi" deyilsa, biz qaysi nuqta o'rtada ekanini bilmasligimiz mumkin. Shunda har bir holatni alohida ko'rib chiqamiz (buni quyida misollarda ko'rasiz).</p>
<p>Yana bir muhim belgi: "$B$ nuqta $AC$ kesmada yotadi" degan gapni qisqacha $B \in AC$ deb yozamiz. $\in$ belgisi "tegishli", "yotadi" deb o'qiladi.</p>

<h3>Kesma — to'g'ri chiziqning ikki uchi bor bo'lagi</h3>
<div class="box def"><b>Ta'rif.</b> <b>Kesma</b> deb to'g'ri chiziqning ikki nuqtasi va ular orasida yotgan barcha nuqtalardan iborat qismiga aytiladi. Bu ikki nuqta kesmaning <b>uchlari</b> (chetki nuqtalari), ular orasidagi nuqtalar esa kesmaning <b>ichki nuqtalari</b> deyiladi.</div>
<p>Kesma uchlari bilan belgilanadi: $AB$ kesma. Xuddi shu kesmani $BA$ kesma deb yozish ham mumkin — bu bitta shakl, chunki kesmada "boshi" va "oxiri" degan farq yo'q. Daftarga chizilgan har bir chiziqcha, qalamning o'zi, stolning qirrasi, ikki ustun orasidagi tortilgan sim — bularning barchasi kesmaga misol.</p>
<div class="box def"><b>Ta'rif.</b> <b>Nur</b> deb to'g'ri chiziqning biror $O$ nuqtasi va undan <b>bir tomonda</b> yotgan barcha nuqtalardan iborat qismiga aytiladi. $O$ nuqta nurning <b>uchi</b> (boshlang'ich nuqtasi) deyiladi.</div>
<p>Nur uchi va yana bitta nuqtasi orqali belgilanadi: $OA$ nur. Bu yozuvda <b>uch doim birinchi</b> yoziladi! Shuning uchun $OA$ nur va $AO$ nur — butunlay boshqa-boshqa nurlar: birinchisi $O$ dan boshlanib $A$ tomonga, ikkinchisi $A$ dan boshlanib $O$ tomonga cheksiz ketadi.</p>
<p>To'g'ri chiziqda yotgan $O$ nuqta uni ikkita nurga ajratadi. Bunday nurlar <b>bir-birini to'ldiruvchi nurlar</b> deyiladi: ular bitta uchga ega va qarama-qarshi tomonga yo'nalgan. "Nur" so'zi yorug'lik nuridan olingan: kechasi osmonga qaratilgan projektor yoki lazer nuri bir nuqtadan chiqib, bir tomonga "cheksiz" ketadi.</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Kesma, nur va to'g'ri chiziq taqqoslanishi">
<line x1="110" y1="45" x2="380" y2="45" stroke="currentColor" stroke-width="3"/>
<circle cx="110" cy="45" r="6" fill="var(--red)"/><circle cx="380" cy="45" r="6" fill="var(--red)"/>
<text x="110" y="28" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text>
<text x="380" y="28" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">B</text>
<text x="550" y="51" fill="currentColor" font-size="17" text-anchor="end">AB kesma: 2 uch</text>
<line x1="110" y1="120" x2="390" y2="120" stroke="currentColor" stroke-width="3"/>
<polygon points="400,120 384,112 384,128" fill="currentColor"/>
<circle cx="110" cy="120" r="6" fill="var(--red)"/><circle cx="260" cy="120" r="5" fill="var(--blue2)"/>
<text x="110" y="103" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">O</text>
<text x="260" y="103" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text>
<text x="550" y="126" fill="currentColor" font-size="17" text-anchor="end">OA nur: 1 uch</text>
<line x1="40" y1="195" x2="390" y2="195" stroke="currentColor" stroke-width="3"/>
<polygon points="400,195 384,187 384,203" fill="currentColor"/>
<polygon points="30,195 46,187 46,203" fill="currentColor"/>
<text x="215" y="180" fill="currentColor" font-size="18" text-anchor="middle" font-style="italic">a</text>
<text x="550" y="201" fill="currentColor" font-size="17" text-anchor="end">to'g'ri chiziq: uchi yo'q</text>
</svg><figcaption>Kesmaning ikki uchi bor, nurning bitta uchi bor, to'g'ri chiziqning uchi yo'q.</figcaption></figure>
<table class="tbl">
<tr><th>Shakl</th><th>Uchlari soni</th><th>Belgilanishi</th><th>Uzunligi</th></tr>
<tr><td>Kesma</td><td>2 ta</td><td>$AB$ yoki $BA$ (bir xil)</td><td>bor, o'lchash mumkin</td></tr>
<tr><td>Nur</td><td>1 ta</td><td>$OA$ (uchi birinchi)</td><td>yo'q, cheksiz</td></tr>
<tr><td>To'g'ri chiziq</td><td>yo'q</td><td>$a$ yoki $AB$</td><td>yo'q, cheksiz</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$CD$ va $DC$ nurlar bir xil" deb o'ylash. Yo'q! $CD$ va $DC$ <b>kesmalar</b> ustma-ust tushadi (bu bitta kesma), lekin $CD$ va $DC$ <b>nurlar</b> har xil: birining uchi $C$, ikkinchisiniki $D$.</div>
<div class="box ex"><b>1-misol.</b> To'g'ri chiziqda $A$, $B$, $C$, $D$ nuqtalar shu tartibda belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor?
<ol class="steps"><li>$A$ nuqtadan boshlanadigan kesmalar: $AB$, $AC$, $AD$ — 3 ta.</li><li>$B$ dan (yangi): $BC$, $BD$ — 2 ta ($BA$ ni yana sanamaymiz, u $AB$ ning o'zi).</li><li>$C$ dan (yangi): $CD$ — 1 ta.</li><li>Jami: $3 + 2 + 1 = 6$.</li></ol>
<p><b>Javob:</b> 6 ta kesma: $AB$, $AC$, $AD$, $BC$, $BD$, $CD$.</p></div>
<div class="box ex"><b>2-misol.</b> To'g'ri chiziqda 5 ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor? Bu nuqtalar to'g'ri chiziqni nechta bo'lakka bo'ladi?
<ol class="steps"><li>Birinchi nuqtadan 4 ta, ikkinchisidan 3 ta yangi, keyin 2 ta va 1 ta kesma: $4 + 3 + 2 + 1 = 10$.</li><li>Bo'laklar: ikki chetda ikkita nur va nuqtalar orasida 4 ta kesma — jami $4 + 2 = 6$ bo'lak.</li></ol>
<p><b>Javob:</b> 10 ta kesma; 6 ta bo'lak.</p></div>
<div class="box tip"><b>Eslab qoling.</b> To'g'ri chiziqdagi $n$ ta nuqta uni $n + 1$ ta bo'lakka bo'ladi. Ular uchlari bo'lgan kesmalar soni $1 + 2 + \dots + (n-1)$ ga teng.</div>

<h3>Teng shakllar — ustma-ust tushadigan shakllar</h3>
<div class="box def"><b>Ta'rif.</b> Birini ikkinchisining ustiga aynan ustma-ust tushadigan qilib qo'yish mumkin bo'lgan shakllar <b>teng shakllar</b> deyiladi.</div>
<p>Amalda buni shunday tasavvur qilamiz: birinchi shaklni shaffof plyonkaga (yoki kalka qog'ozga) ko'chirib olamiz, so'ng plyonkani tekislik bo'ylab siljitamiz va burib, ikkinchi shakl ustiga qo'yamiz. Agar ular aynan ustma-ust tushsa — shakllar teng. Ba'zan plyonkani <b>ag'darib</b> qo'yishga to'g'ri keladi: masalan, chap va o'ng qo'l kafti rasmlari faqat ag'darilgandagina ustma-ust tushadi.</p>
<p>Ikki daftar varag'i bir xil o'lchamli ekanini qanday bilasiz? Eng oddiy usul — birini ikkinchisining ustiga qo'yib, chetlari mos kelishini tekshirish. Geometriyada ham xuddi shunday qilinadi.</p>
<p>Kesmalar uchun bu juda qulay usulga aylanadi. Uchi $O$ nuqtada bo'lgan nur va $AB$ kesma berilgan bo'lsin. Nurning ustiga bir uchi $O$ bilan ustma-ust tushadigan, ikkinchi uchi nurda yotadigan va $AB$ ga teng kesmani qo'yish mumkin. Bu amal <b>kesmani nurga qo'yish</b> deyiladi. Duradgor bir xil uzunlikdagi taxtalarni arralashda ham shunday qiladi: namuna taxtani yangisining chetiga to'g'rilab qo'yadi va belgi chizadi.</p>
<div class="box rule"><b>Qoida.</b> Ixtiyoriy nurga uning uchidan boshlab berilgan kesmaga teng <b>yagona</b> kesmani qo'yish mumkin.</div>
<p>Kesmani nurga qo'yishni sirkul bilan bajarish juda qulay: sirkul oyoqlarini $A$ va $B$ nuqtalarga qo'yamiz, so'ng oyoqlar orasini o'zgartirmasdan, bir oyog'ini nurning uchi $O$ ga qo'yib, ikkinchisi bilan nurda belgi qo'yamiz.</p>

<h3>Kesmalarni taqqoslash — ularni bitta nurga qo'yamiz</h3>
<p>Ikki kesma — $AB$ va $CD$ ni taqqoslash uchun ikkalasini ham bitta nurga, uning uchidan boshlab qo'yamiz. Ikkala kesmaning bitta uchi ($A$ va $C$) nur uchida ustma-ust tushadi. Endi ikkinchi uchlar ($B$ va $D$) qayerga tushganiga qaraymiz:</p>
<figure class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="Kesmalarni bitta nurga qo'yib taqqoslash: to'rt hol">
<text x="10" y="46" fill="currentColor" font-size="17">AB = CD</text>
<line x1="160" y1="40" x2="530" y2="40" stroke="currentColor" stroke-width="2"/><polygon points="540,40 526,33 526,47" fill="currentColor"/>
<line x1="160" y1="40" x2="400" y2="40" stroke="var(--blue2)" stroke-width="5"/>
<circle cx="160" cy="40" r="5" fill="var(--red)"/><circle cx="400" cy="40" r="5" fill="var(--red)"/>
<text x="400" y="26" fill="currentColor" font-size="15" text-anchor="middle">B, D</text>
<text x="10" y="106" fill="currentColor" font-size="17">AB &gt; CD</text>
<line x1="160" y1="100" x2="530" y2="100" stroke="currentColor" stroke-width="2"/><polygon points="540,100 526,93 526,107" fill="currentColor"/>
<line x1="160" y1="100" x2="430" y2="100" stroke="var(--blue2)" stroke-width="5"/>
<circle cx="160" cy="100" r="5" fill="var(--red)"/><circle cx="330" cy="100" r="5" fill="var(--red)"/><circle cx="430" cy="100" r="5" fill="var(--red)"/>
<text x="330" y="86" fill="currentColor" font-size="15" text-anchor="middle">D</text><text x="430" y="86" fill="currentColor" font-size="15" text-anchor="middle">B</text>
<text x="10" y="166" fill="currentColor" font-size="17">AB &lt; CD</text>
<line x1="160" y1="160" x2="530" y2="160" stroke="currentColor" stroke-width="2"/><polygon points="540,160 526,153 526,167" fill="currentColor"/>
<line x1="160" y1="160" x2="310" y2="160" stroke="var(--blue2)" stroke-width="5"/>
<circle cx="160" cy="160" r="5" fill="var(--red)"/><circle cx="310" cy="160" r="5" fill="var(--red)"/><circle cx="430" cy="160" r="5" fill="var(--red)"/>
<text x="310" y="146" fill="currentColor" font-size="15" text-anchor="middle">B</text><text x="430" y="146" fill="currentColor" font-size="15" text-anchor="middle">D</text>
<text x="10" y="226" fill="currentColor" font-size="17">CD = AB : 2</text>
<line x1="160" y1="220" x2="530" y2="220" stroke="currentColor" stroke-width="2"/><polygon points="540,220 526,213 526,227" fill="currentColor"/>
<line x1="160" y1="220" x2="440" y2="220" stroke="var(--blue2)" stroke-width="5"/>
<circle cx="160" cy="220" r="5" fill="var(--red)"/><circle cx="300" cy="220" r="5" fill="var(--red)"/><circle cx="440" cy="220" r="5" fill="var(--red)"/>
<text x="300" y="206" fill="currentColor" font-size="15" text-anchor="middle">D</text><text x="440" y="206" fill="currentColor" font-size="15" text-anchor="middle">B</text>
<text x="160" y="250" fill="currentColor" font-size="15" text-anchor="middle">A, C</text>
</svg><figcaption>Ko'k chiziq — AB kesma. A va C nur uchida ustma-ust tushgan.</figcaption></figure>
<ul>
<li>$B$ va $D$ ustma-ust tushsa — kesmalar <b>teng</b>: $AB = CD$.</li>
<li>$D$ nuqta $A$ va $B$ orasida yotsa — $AB$ kesma $CD$ dan <b>uzun</b>: $AB > CD$.</li>
<li>$B$ nuqta $C$ va $D$ orasida yotsa — $AB$ kesma $CD$ dan <b>qisqa</b>: $AB < CD$.</li>
<li>$D$ nuqta $AB$ ni ikkita teng bo'lakka ajratsa — $CD$ kesma $AB$ ning <b>yarmi</b>.</li>
</ul>
<div class="box def"><b>Ta'rif.</b> Kesmani ikkita teng kesmaga ajratuvchi nuqta <b>kesmaning o'rtasi</b> deyiladi. Agar $C$ nuqta $AB$ kesmaning o'rtasi bo'lsa, $AC = CB = \frac{AB}{2}$.</div>
<figure class="fig"><svg viewBox="0 0 560 110" role="img" aria-label="C nuqta AB kesmaning o'rtasi, teng kesmalar bir chiziqcha bilan belgilangan">
<line x1="80" y1="60" x2="480" y2="60" stroke="currentColor" stroke-width="3"/>
<circle cx="80" cy="60" r="6" fill="var(--red)"/><circle cx="280" cy="60" r="6" fill="var(--blue2)"/><circle cx="480" cy="60" r="6" fill="var(--red)"/>
<line x1="180" y1="48" x2="180" y2="72" stroke="var(--red)" stroke-width="3"/><line x1="380" y1="48" x2="380" y2="72" stroke="var(--red)" stroke-width="3"/>
<text x="80" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">A</text>
<text x="280" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">C</text>
<text x="480" y="40" fill="currentColor" font-size="20" text-anchor="middle" font-weight="bold">B</text>
<text x="280" y="98" fill="currentColor" font-size="16" text-anchor="middle">AC = CB</text>
</svg><figcaption>Chizmada teng kesmalar bir xil sondagi chiziqchalar bilan belgilanadi.</figcaption></figure>
<p>Chizmalarda teng kesmalar ustiga bir xil sondagi kichik chiziqchalar qo'yiladi: bitta chiziqchali kesmalar o'zaro teng, ikkita chiziqchali kesmalar ham o'zaro teng va hokazo. Bu belgini kelgusida uchburchaklarda juda ko'p ishlatasiz.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> Ko'z ko'pincha aldaydi! Uchlariga ichkariga va tashqariga qaragan "o'qcha"lar chizilgan ikkita teng kesma bir-biridan ancha farq qiladigandek ko'rinadi (Myuller-Layer illyuziyasi). Shuning uchun geometriyada kesmalarni "ko'z bilan" emas, nurga qo'yib yoki o'lchab taqqoslaymiz.</div>

<h3>Kesma uzunligi — birlik kesma necha marta joylashadi</h3>
<p>Kesmalarni har safar nurga ko'chirib taqqoslash noqulay. Qulayroq yo'l — har bir kesmani <b>son</b> bilan ifodalash, ya'ni uning <b>uzunligini</b> topish. Buning uchun bitta kesmani <b>birlik kesma</b> deb tanlaymiz va uning uzunligini $1$ ga teng deb olamiz.</p>
<div class="box def"><b>Ta'rif.</b> <b>Kesmaning uzunligi</b> — bu kesmaga birlik kesma va uning bo'laklari necha marta joylashishini ko'rsatuvchi musbat son. Har qanday kesma noldan farqli, aniq bir uzunlikka ega.</div>
<div class="box ex"><b>3-misol.</b> $OE$ — birlik kesma. $AB$ kesmaga $OE$ kesma rosa 2 marta joylashdi. $CD$ kesmaga esa $OE$ kesma butunligicha 3 marta va yana uning yarmi joylashdi. Kesmalar uzunliklarini toping.
<ol class="steps"><li>$AB$ ga birlik kesma 2 marta joylashdi, demak $AB = 2$.</li><li>$CD$ ga 3 ta butun birlik va yana $0{,}5$ birlik joylashdi: $CD = 3 + 0{,}5 = 3{,}5$.</li><li>Endi taqqoslash oson: $3{,}5 > 2$, demak $CD > AB$.</li></ol>
<p><b>Javob:</b> $AB = 2$, $CD = 3{,}5$.</p></div>
<div class="box ex"><b>4-misol.</b> To'g'ri chiziqda $A$, $B$, $C$, $D$, $E$ nuqtalar shu tartibda va $AB = BC = CD = DE$. Birlik kesma sifatida a) $AB$; b) $AC$ olinsa, $AD$ uzunligi nechaga teng?
<ol class="steps"><li>$AD$ ichida $AB$ ga teng 3 ta kesma bor: $AB$, $BC$, $CD$.</li><li>a) Birlik $AB$ bo'lsa: $AD = 3$.</li><li>b) $AC$ ichida 2 ta shunday kesma bor. Birlik $AC$ bo'lsa, $AD = \frac{3}{2} = 1{,}5$.</li></ol>
<p><b>Javob:</b> a) 3; b) $1{,}5$. Bitta kesmaning uzunligi qaysi birlik tanlanganiga bog'liq!</p></div>
<p>$AB$ kesmaning uzunligini ham qisqacha $AB$ deb yozamiz: "$AB = 5$ sm" yozuvi "$AB$ kesmaning uzunligi 5 sm" degani. $AB$ kesmaning uzunligi <b>$A$ va $B$ nuqtalar orasidagi masofa</b> deb ham ataladi. Uzunliklari bir xil bo'lgan kesmalar o'zaro teng bo'ladi.</p>

<h3>Kesmani chizg'ich bilan o'lchaymiz</h3>
<p>Amalda uzunlik birligi sifatida hammaga ma'lum bo'lgan birliklar olinadi: millimetr, santimetr, metr. Eng sodda o'lchov asbobi — <b>shkalali chizg'ich</b>, ya'ni bo'linish chiziqchalari bor chizg'ich. Daftardagi chizg'ichda katta chiziqchalar santimetrni, kichiklari millimetrni ko'rsatadi.</p>
<figure class="fig"><svg viewBox="0 0 520 170" role="img" aria-label="Chizg'ich bilan AB kesma o'lchanmoqda: AB = 5 sm">
<line x1="40" y1="40" x2="390" y2="40" stroke="var(--red)" stroke-width="4"/>
<circle cx="40" cy="40" r="6" fill="var(--red)"/><circle cx="390" cy="40" r="6" fill="var(--red)"/>
<text x="40" y="24" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text>
<text x="390" y="24" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">B</text>
<rect x="25" y="50" width="450" height="70" rx="6" fill="var(--soft)" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="50" x2="40" y2="80" stroke="currentColor" stroke-width="2"/><line x1="110" y1="50" x2="110" y2="80" stroke="currentColor" stroke-width="2"/><line x1="180" y1="50" x2="180" y2="80" stroke="currentColor" stroke-width="2"/><line x1="250" y1="50" x2="250" y2="80" stroke="currentColor" stroke-width="2"/><line x1="320" y1="50" x2="320" y2="80" stroke="currentColor" stroke-width="2"/><line x1="390" y1="50" x2="390" y2="80" stroke="currentColor" stroke-width="2"/><line x1="460" y1="50" x2="460" y2="80" stroke="currentColor" stroke-width="2"/>
<line x1="75" y1="50" x2="75" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="145" y1="50" x2="145" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="50" x2="215" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="285" y1="50" x2="285" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="355" y1="50" x2="355" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="425" y1="50" x2="425" y2="68" stroke="currentColor" stroke-width="1.5"/>
<text x="40" y="104" fill="currentColor" font-size="17" text-anchor="middle">0</text><text x="110" y="104" fill="currentColor" font-size="17" text-anchor="middle">1</text><text x="180" y="104" fill="currentColor" font-size="17" text-anchor="middle">2</text><text x="250" y="104" fill="currentColor" font-size="17" text-anchor="middle">3</text><text x="320" y="104" fill="currentColor" font-size="17" text-anchor="middle">4</text><text x="390" y="104" fill="currentColor" font-size="17" text-anchor="middle">5</text><text x="460" y="104" fill="currentColor" font-size="17" text-anchor="middle">6</text>
<text x="260" y="152" fill="currentColor" font-size="17" text-anchor="middle">AB = 5 sm = 50 mm</text>
</svg><figcaption>Kesmaning bir uchini chizg'ichning 0 belgisiga to'g'rilaymiz.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> O'lchashda kesmaning bir uchini chizg'ichning <b>0</b> belgisiga qo'yamiz va ikkinchi uchi qaysi belgiga tushganini o'qiymiz. Agar bir uchi 0 da emas, masalan 2 da, ikkinchisi 9 da bo'lsa, uzunlik $9 - 2 = 7$ sm bo'ladi.</div>
<p>Kesma uzunligining qiymati tanlangan birlikka bog'liq: rasmdagi kesma santimetrda $AB = 5$ sm, millimetrda esa $AB = 50$ mm. Ba'zan uzunlik birlik ko'rsatilmasdan yoziladi: $AB = 5$. Bunda "5 ta o'lchov birligi" tushuniladi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kesma uchini chizg'ichning chetiga (0 belgisi emas, chizg'ich qirrasiga) qo'yib o'lchash. Ko'p chizg'ichlarda 0 belgisi chetdan biroz ichkarida bo'ladi — natija noto'g'ri chiqadi.</div>

<h3>Asosiy xossa: AC = AB + BC</h3>
<p>Endi kesma uzunligining eng muhim xossasini ko'raylik. Bu xossa bu darsdagi deyarli barcha masalalarning kalitidir.</p>
<div class="box rule"><b>Qoida.</b> Agar $B$ nuqta $A$ va $C$ nuqtalar orasida yotsa, $AC$ kesmaning uzunligi $AB$ va $BC$ kesmalar uzunliklarining yig'indisiga teng: $$AC = AB + BC.$$</div>
<figure class="fig"><svg viewBox="0 0 560 150" role="img" aria-label="AB = 4 sm, BC = 5,5 sm, AC = 9,5 sm">
<line x1="40" y1="70" x2="515" y2="70" stroke="currentColor" stroke-width="3"/>
<circle cx="40" cy="70" r="6" fill="var(--red)"/><circle cx="240" cy="70" r="6" fill="var(--blue2)"/><circle cx="515" cy="70" r="6" fill="var(--red)"/>
<text x="40" y="58" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text>
<text x="240" y="58" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">B</text>
<text x="515" y="58" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">C</text>
<path d="M40 85 L40 95 L240 95 L240 85" fill="none" stroke="var(--blue2)" stroke-width="2"/>
<text x="140" y="117" fill="currentColor" font-size="17" text-anchor="middle">4 sm</text>
<path d="M240 85 L240 95 L515 95 L515 85" fill="none" stroke="var(--red)" stroke-width="2"/>
<text x="377" y="117" fill="currentColor" font-size="17" text-anchor="middle">5,5 sm</text>
<path d="M40 30 L40 20 L515 20 L515 30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="277" y="15" fill="currentColor" font-size="17" text-anchor="middle">9,5 sm</text>
<text x="300" y="145" fill="currentColor" font-size="17" text-anchor="middle">AC = 4 + 5,5 = 9,5 sm</text>
</svg><figcaption>Butun kesma bo'laklari yig'indisiga teng.</figcaption></figure>
<p>Bu xossadan ayirish ham kelib chiqadi: $AB = AC - BC$ va $BC = AC - AB$. Ya'ni butun kesma va bitta bo'lak ma'lum bo'lsa, ikkinchi bo'lakni ayirish orqali topamiz.</p>
<div class="box ex"><b>5-misol.</b> $B \in AC$, $AB = 7{,}2$ sm, $AC = 2$ dm. $BC$ ni toping.
<ol class="steps"><li>Birliklarni bir xil qilamiz: $2$ dm $= 20$ sm.</li><li>$B$ nuqta $A$ va $C$ orasida, demak $AC = AB + BC$.</li><li>$BC = AC - AB = 20 - 7{,}2 = 12{,}8$ sm.</li></ol>
<p><b>Javob:</b> $BC = 12{,}8$ sm.</p></div>
<div class="box ex"><b>6-misol.</b> $C$ va $D$ nuqtalar $AB$ kesmada yotadi. $AB = 5$, $AC = 2{,}2$, $BD = 3{,}6$. $CD$ ni toping.
<ol class="steps"><li>$AD = AB - BD = 5 - 3{,}6 = 1{,}4$. Demak, $D$ nuqta $A$ dan $1{,}4$ masofada.</li><li>$C$ nuqta $A$ dan $2{,}2$ masofada, ya'ni $D$ dan keyin: tartib $A$, $D$, $C$, $B$.</li><li>$CD = AC - AD = 2{,}2 - 1{,}4 = 0{,}8$.</li></ol>
<p><b>Javob:</b> $CD = 0{,}8$. (Tekshirish: $AD + DC + CB = 1{,}4 + 0{,}8 + 2{,}8 = 5$.)</p></div>
<p>Agar $B$ nuqta $AC$ kesmada yotmasa (masalan, $A$, $B$, $C$ bir to'g'ri chiziqda emas), unda $AC < AB + BC$ bo'ladi: to'g'ri yo'l doim aylanma yo'ldan qisqa. Bu tengsizlikka keyingi boblarda, uchburchaklarni o'rganganda qaytamiz.</p>
<div class="box ex"><b>7-misol.</b> To'g'ri chiziqdagi $A$, $B$, $C$ nuqtalar uchun $AB = 5{,}6$ sm, $AC = 8{,}9$ sm, $BC = 3{,}3$ sm. Qaysi nuqta qolgan ikkitasi orasida yotadi?
<ol class="steps"><li>Eng uzun kesma — $AC = 8{,}9$. O'rtadagi nuqta shu kesmaning ichida bo'ladi.</li><li>Tekshiramiz: $AB + BC = 5{,}6 + 3{,}3 = 8{,}9 = AC$.</li><li>Demak, $B$ nuqta $A$ va $C$ orasida.</li></ol>
<p><b>Javob:</b> $B$ nuqta.</p></div>

<h3>Kesmalarni qo'shish va ayirish</h3>
<p>Asosiy xossa kesmalar ustida amallar bajarish imkonini beradi. $OE$ nur, $AB$ va $CD$ kesmalar berilgan bo'lsin.</p>
<ul>
<li><b>Yig'indi.</b> Avval nurga $AB$ kesmani qo'yamiz, so'ng $B$ nuqtadan davom ettirib $CD$ ga teng kesmani qo'yamiz. Hosil bo'lgan kesma uzunligi $AB + CD$ ga teng.</li>
<li><b>Ayirma</b> ($CD > AB$ bo'lsa). Nurga avval uzunroq $CD$ kesmani, so'ng xuddi shu uchidan boshlab $AB$ kesmani qo'yamiz. Ikkinchi uchlar orasidagi kesma uzunligi $CD - AB$ ga teng.</li>
</ul>
<div class="box ex"><b>8-misol.</b> $AB = 1{,}2$ sm va $CD = 2{,}8$ sm kesmalar berilgan. Faqat shu kesmalarni nurga qo'yib, uzunligi a) 4 sm; b) $1{,}6$ sm; c) $0{,}4$ sm bo'lgan kesma qanday hosil qilinadi?
<ol class="steps"><li>a) $1{,}2 + 2{,}8 = 4$: $AB$ dan keyin $CD$ ni qo'yamiz.</li><li>b) $2{,}8 - 1{,}2 = 1{,}6$: $CD$ ni qo'yib, uning ustiga shu uchdan $AB$ ni qo'yamiz; qolgan bo'lak — $1{,}6$ sm.</li><li>c) $2{,}8 - 1{,}2 - 1{,}2 = 0{,}4$: $CD$ dan $AB$ ni ikki marta "ayiramiz".</li></ol>
<p><b>Javob:</b> a) $AB + CD$; b) $CD - AB$; c) $CD - 2 \cdot AB$.</p></div>

<h3>Nuqtalar joylashuvi noma'lum bo'lsa — bir nechta javob</h3>
<p>Masalada "$A$, $B$, $C$ nuqtalar bir to'g'ri chiziqda yotadi" deyilib, qaysi biri o'rtada ekani aytilmasa, barcha mumkin bo'lgan holatlarni tekshirish kerak. Bu geometriyada juda muhim odat: <b>chizmani shoshilib bitta holat uchun chizib qo'ymang!</b></p>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="AB = 8, BC = 11: ikki hol, AC = 19 yoki AC = 3">
<text x="10" y="30" fill="currentColor" font-size="16">1-hol</text>
<line x1="40" y1="60" x2="520" y2="60" stroke="currentColor" stroke-width="2.5"/>
<circle cx="60" cy="60" r="6" fill="var(--red)"/><circle cx="220" cy="60" r="6" fill="var(--blue2)"/><circle cx="440" cy="60" r="6" fill="var(--red)"/>
<text x="60" y="46" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text><text x="220" y="46" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">B</text><text x="440" y="46" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">C</text>
<text x="140" y="84" fill="currentColor" font-size="16" text-anchor="middle">8</text><text x="330" y="84" fill="currentColor" font-size="16" text-anchor="middle">11</text>
<text x="10" y="120" fill="currentColor" font-size="16">2-hol</text>
<line x1="40" y1="150" x2="520" y2="150" stroke="currentColor" stroke-width="2.5"/>
<circle cx="60" cy="150" r="6" fill="var(--blue2)"/><circle cx="220" cy="150" r="6" fill="var(--red)"/><circle cx="280" cy="150" r="6" fill="var(--red)"/>
<text x="60" y="136" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">B</text><text x="220" y="136" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text><text x="280" y="136" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">C</text>
<text x="140" y="174" fill="currentColor" font-size="16" text-anchor="middle">8</text><text x="250" y="174" fill="currentColor" font-size="16" text-anchor="middle">3</text>
<path d="M60 162 L60 182 L280 182 L280 162" fill="none" stroke="var(--red)" stroke-width="1.5"/>
<text x="400" y="176" fill="currentColor" font-size="16" text-anchor="middle">BC = 11</text>
</svg><figcaption>Bir xil shart — ikki xil chizma, ikki xil javob.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> Bir to'g'ri chiziqda yotuvchi $A$, $B$, $C$ nuqtalar uchun $AB = 8$ va $BC = 11$. $AC$ ni toping.
<ol class="steps"><li>1-hol: $B$ nuqta $A$ va $C$ orasida. $AC = AB + BC = 8 + 11 = 19$.</li><li>2-hol: $A$ nuqta $B$ va $C$ orasida. $BA + AC = BC$, demak $AC = 11 - 8 = 3$.</li><li>3-hol: $C$ nuqta $A$ va $B$ orasida bo'lishi mumkin emas, chunki unda $BC < AB$ bo'lardi, bizda esa $11 > 8$.</li></ol>
<p><b>Javob:</b> 19 yoki 3.</p></div>
<div class="box ex"><b>10-misol.</b> $C$ nuqta $AB$ kesmaning o'rtasi, $D$ nuqta esa $CB$ kesmaning o'rtasi. $AB = 24$ sm. $AD$ ni toping.
<ol class="steps"><li>$AC = CB = 24 : 2 = 12$ sm.</li><li>$CD = DB = 12 : 2 = 6$ sm.</li><li>$AD = AC + CD = 12 + 6 = 18$ sm.</li></ol>
<p><b>Javob:</b> $AD = 18$ sm.</p></div>
<div class="box ex"><b>11-misol.</b> Kesma o'zining yarmidan 46 sm uzun. Kesma uzunligini toping.
<ol class="steps"><li>Kesma = yarmi + yarmi. "Yarmidan 46 sm uzun" demak, ikkinchi yarmi 46 sm.</li><li>Kesma $= 46 + 46 = 92$ sm. Tekshirish: $92 - 46 = 46$.</li></ol>
<p><b>Javob:</b> 92 sm.</p></div>
<div class="box ex"><b>12-misol.</b> $C$ nuqta $AB$ kesmani $1 : 3$ nisbatda bo'ladi ($AC : CB = 1 : 3$). $AC = 2{,}5$ sm. $CB$ va $AB$ ni toping.
<ol class="steps"><li>$CB$ kesma $AC$ dan 3 marta uzun: $CB = 3 \cdot 2{,}5 = 7{,}5$ sm.</li><li>$AB = AC + CB = 2{,}5 + 7{,}5 = 10$ sm.</li></ol>
<p><b>Javob:</b> $CB = 7{,}5$ sm, $AB = 10$ sm.</p></div>

<h3>Uzunlik o'lchov birliklari — hammasi metrdan</h3>
<p>Qadimda odamlar uzunlikni o'z tanasi bilan o'lchagan. O'rta Osiyoda <b>bo'g'in</b>, <b>qarich</b> (yoyilgan kaftda bosh barmoq va jimjiloq uchlari orasidagi masofa), <b>quloch</b> (ikki qo'l yon tomonga kerilganda barmoq uchlari orasidagi masofa), <b>gaz</b>, <b>chaqirim</b> kabi birliklar ishlatilgan. Ammo har kimning qarichi har xil! Bu savdoda va qurilishda ko'p tushunmovchiliklarga sabab bo'lgan.</p>
<div class="box fact"><b>Tarixdan.</b> XVIII asr oxirida Fransiyada yagona uzunlik birligi — <b>metr</b> kiritildi. Dastlab u Yer meridiani choragining o'n milliondan bir qismiga teng deb olingan. Keyinchalik metr butun dunyoda xalqaro birlikka aylandi. Bugun metr yorug'likning vakuumdagi tezligi orqali juda aniq aniqlanadi.</div>
<table class="tbl">
<tr><th>Birlik</th><th>Qisqa yozuvi</th><th>Bog'lanish</th></tr>
<tr><td>millimetr</td><td>mm</td><td>$1$ sm $= 10$ mm</td></tr>
<tr><td>santimetr</td><td>sm (cm)</td><td>$1$ dm $= 10$ sm $= 100$ mm</td></tr>
<tr><td>detsimetr</td><td>dm</td><td>$1$ m $= 10$ dm $= 100$ sm</td></tr>
<tr><td>metr</td><td>m</td><td>$1$ m $= 1000$ mm</td></tr>
<tr><td>kilometr</td><td>km</td><td>$1$ km $= 1000$ m</td></tr>
</table>
<div class="box rule"><b>Qoida.</b> Katta birlikdan kichik birlikka o'tishda <b>ko'paytiramiz</b> ($3$ m $= 3 \cdot 100 = 300$ sm), kichik birlikdan katta birlikka o'tishda <b>bo'lamiz</b> ($450$ sm $= 450 : 100 = 4{,}5$ m).</div>
<div class="box ex"><b>13-misol.</b> a) $1{,}4$ km necha metr? b) $3$ m $5$ sm necha santimetr? c) $250$ mm necha detsimetr?
<ol class="steps"><li>a) $1{,}4 \cdot 1000 = 1400$ m.</li><li>b) $3$ m $= 300$ sm, $300 + 5 = 305$ sm (350 emas! 5 sm ni 50 sm deb o'qimang).</li><li>c) $1$ dm $= 100$ mm, $250 : 100 = 2{,}5$ dm.</li></ol>
<p><b>Javob:</b> a) 1400 m; b) 305 sm; c) $2{,}5$ dm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Masalada birliklar aralash bo'lsa (masalan, sm va dm), ularni bir xil birlikka keltirmasdan qo'shish yoki ayirish: "$20 - 7{,}2$" o'rniga "$2 - 7{,}2$" deb yozib yuborish. Avval birliklarni tenglang!</div>
<p><b>Hayotda.</b> Daftarda millimetrli o'quv chizg'ichi, doskada santimetrli katta chizg'ich ishlatiladi. Yer ustida masofani tasmali o'lchov asbobi — <b>ruletka</b> bilan, dalada esa <b>dala sirkuli</b> bilan o'lchaydilar. Bugun ustalar <b>lazerli elektron ruletka</b> ishlatadi: u devorga lazer nurini yuboradi, nurning qaytib kelish vaqtiga qarab masofani hisoblaydi.</p>

<h3>Aylana va doira: radius, diametr, vatar</h3>
<div class="box def"><b>Ta'rif.</b> Tekislikda berilgan $O$ nuqtadan bir xil masofada yotgan barcha nuqtalardan iborat shakl <b>aylana</b> deyiladi. $O$ nuqta aylananing <b>markazi</b>. Markazdan aylana nuqtasigacha bo'lgan masofa (shuningdek, ularni tutashtiruvchi kesma) <b>radius</b> deyiladi.</div>
<p>Aylananing ikki nuqtasini tutashtiruvchi kesma <b>vatar</b>, markazdan o'tuvchi vatar esa <b>diametr</b> deyiladi. <b>Doira</b> — aylana va uning ichidagi barcha nuqtalar (markazdan radiusdan katta bo'lmagan masofadagi nuqtalar). Aylana — "halqa", doira — "tanga" deb tasavvur qiling.</p>
<figure class="fig"><svg viewBox="0 0 300 300" role="img" aria-label="Aylana: markaz O, radius OA, diametr CD, vatar MN">
<circle cx="150" cy="150" r="110" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/>
<line x1="40" y1="150" x2="260" y2="150" stroke="var(--blue2)" stroke-width="3"/>
<line x1="150" y1="150" x2="205" y2="245.3" stroke="var(--red)" stroke-width="3"/>
<line x1="95" y1="54.7" x2="227.8" y2="72.2" stroke="currentColor" stroke-width="2.5"/>
<circle cx="150" cy="150" r="5" fill="currentColor"/>
<circle cx="40" cy="150" r="4" fill="currentColor"/><circle cx="260" cy="150" r="4" fill="currentColor"/><circle cx="205" cy="245.3" r="4" fill="currentColor"/><circle cx="95" cy="54.7" r="4" fill="currentColor"/><circle cx="227.8" cy="72.2" r="4" fill="currentColor"/>
<text x="150" y="140" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">O</text>
<text x="24" y="156" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">C</text>
<text x="276" y="156" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">D</text>
<text x="214" y="268" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">A</text>
<text x="86" y="42" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">M</text>
<text x="240" y="62" fill="currentColor" font-size="18" text-anchor="middle" font-weight="bold">N</text>
</svg><figcaption>OA — radius, CD — diametr, MN — vatar.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Diametr ikkita radiusdan iborat: $d = 2r$, $r = d : 2$. Diametr — aylananing <b>eng uzun</b> vatari.</div>
<div class="box ex"><b>14-misol.</b> a) Aylana radiusi 12 sm. Diametrini toping. b) Diametr 28 dm. Radiusni toping. c) Radius 23 sm bo'lsa, eng uzun vatar nechaga teng?
<ol class="steps"><li>a) $d = 2 \cdot 12 = 24$ sm.</li><li>b) $r = 28 : 2 = 14$ dm.</li><li>c) Eng uzun vatar — diametr: $2 \cdot 23 = 46$ sm.</li></ol>
<p><b>Javob:</b> a) 24 sm; b) 14 dm; c) 46 sm.</p></div>
<p>Aylana sirkul bilan chiziladi: sirkul ninasi markazga qo'yiladi, oyoqlar orasi radiusga teng qilinadi. Bog'da katta aylana chizish uchun qoziqqa arqon bog'lab, uning ikkinchi uchidagi tayoqcha bilan aylana chiziladi — arqon uzunligi radius vazifasini bajaradi. Charxpalak, velosiped g'ildiragi, quduq og'zi — aylanaga hayotiy misollar.</p>

<h3>Xulosa</h3>
<ul>
<li>To'g'ri chiziqdagi uchta nuqtadan faqat bittasi qolgan ikkitasi orasida yotadi.</li>
<li><b>Kesma</b> — ikki uchli, $AB = BA$; <b>nur</b> — bitta uchli, $OA$ da uch birinchi yoziladi; to'g'ri chiziqning uchi yo'q.</li>
<li>Teng shakllar ustma-ust tushadi. Kesmalarni taqqoslash uchun ularni bitta nurga, uning uchidan boshlab qo'yamiz.</li>
<li>Kesmaning o'rtasi uni ikki teng qismga bo'ladi: $AC = CB = AB : 2$.</li>
<li>Kesma uzunligi — birlik kesma necha marta joylashishini ko'rsatuvchi musbat son.</li>
<li>Asosiy xossa: $B$ nuqta $A$ va $C$ orasida bo'lsa, $AC = AB + BC$; bundan $BC = AC - AB$.</li>
<li>Nuqtalar tartibi aytilmagan bo'lsa — barcha holatlarni tekshiramiz (javob ikkita bo'lishi mumkin).</li>
<li>$1$ km $= 1000$ m, $1$ m $= 100$ sm $= 10$ dm, $1$ dm $= 10$ sm, $1$ sm $= 10$ mm. Birliklarni oldin tenglaymiz.</li>
<li>Aylanada diametr $d = 2r$ — eng uzun vatar.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`To'g'ri chiziqda $A$, $B$, $C$, $D$ nuqtalar shu tartibda belgilangan. a) $B$ nuqta qaysi nuqtalar orasida yotadi? b) Qaysi nuqtalar $C$ nuqtadan bir tomonda yotadi? c) Uchlari shu nuqtalarda bo'lgan nechta kesma bor?`,
      steps: String.raw`<ol class="steps"><li>a) $B$ nuqta $A$ va $C$ orasida, shuningdek $A$ va $D$ orasida yotadi.</li><li>b) $C$ nuqtadan chapda $A$ va $B$ yotadi — ular $C$ dan bir tomonda.</li><li>c) $AB$, $AC$, $AD$, $BC$, $BD$, $CD$ — jami $3 + 2 + 1 = 6$ ta kesma.</li></ol>`,
      a: String.raw`a) $A$ va $C$ (hamda $A$ va $D$) orasida; b) $A$ va $B$; c) 6 ta`
    },
    {
      q: String.raw`To'g'ri chiziqda $C$ va $D$ nuqtalar berilgan. a) $CD$ va $DC$ kesmalar ustma-ust tushadimi? b) $CD$ va $DC$ nurlar-chi? c) Ikki nuqta shu to'g'ri chiziqda uchlari shu nuqtalarda bo'lgan nechta nurni aniqlaydi?`,
      steps: String.raw`<ol class="steps"><li>a) Ha: kesma uchlari bilan aniqlanadi, $CD$ va $DC$ — bitta kesma.</li><li>b) Yo'q: $CD$ nurning uchi $C$, $DC$ nurning uchi $D$; ular qarama-qarshi tomonga ketadi.</li><li>c) Har bir nuqta to'g'ri chiziqni ikkita bir-birini to'ldiruvchi nurga ajratadi: $2 \cdot 2 = 4$ ta nur.</li></ol>`,
      a: String.raw`a) ha; b) yo'q; c) 4 ta`
    },
    {
      q: String.raw`$OE$ — birlik kesma. $AB$ kesmaga $OE$ rosa 3 marta, $CD$ kesmaga esa 2 marta va yana yarmi joylashdi. $AB$ va $CD$ uzunliklarini toping. Qaysi biri uzun?`,
      steps: String.raw`<ol class="steps"><li>$AB = 3$ (birlik 3 marta joylashdi).</li><li>$CD = 2 + 0{,}5 = 2{,}5$.</li><li>$3 > 2{,}5$, demak $AB > CD$.</li></ol>`,
      a: String.raw`$AB = 3$, $CD = 2{,}5$; $AB$ uzun`
    },
    {
      q: String.raw`$B$ nuqta $A$ va $C$ nuqtalar orasida yotadi. $AB = 4$ sm, $BC = 5{,}5$ sm. $AC$ ni toping. So'ng daftaringizda chizing va chizg'ich bilan tekshiring.`,
      steps: String.raw`<ol class="steps"><li>$B$ nuqta $A$ va $C$ orasida, demak $AC = AB + BC$.</li><li>$AC = 4 + 5{,}5 = 9{,}5$ sm.</li><li>Tekshirish: 4 sm va 5,5 sm li kesmalarni ketma-ket chizing — butun kesma chizg'ichda 9,5 belgisiga tushadi.</li></ol>`,
      a: String.raw`$AC = 9{,}5$ sm`
    },
    {
      q: String.raw`Bir to'g'ri chiziqda yotuvchi $A$, $B$, $C$ nuqtalar uchun $AB = 8$, $BC = 11$. $AC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>1-hol: $B$ nuqta $A$ va $C$ orasida: $AC = 8 + 11 = 19$.</li><li>2-hol: $A$ nuqta $B$ va $C$ orasida: $AC = BC - AB = 11 - 8 = 3$.</li><li>3-hol: $C$ nuqta $A$ va $B$ orasida bo'la olmaydi, chunki $BC = 11 > AB = 8$.</li></ol>`,
      a: String.raw`19 yoki 3`
    },
    {
      q: String.raw`Yo'l bo'yida (to'g'ri chiziqda) $A$, $B$, $C$ uylar bor. $A$ uydan $B$ uygacha 600 m, $B$ uydan $C$ uygacha 200 m. $A$ uydan $C$ uygacha qancha masofa bo'lishi mumkin?`,
      steps: String.raw`<ol class="steps"><li>Agar $B$ uy $A$ va $C$ orasida bo'lsa: $AC = 600 + 200 = 800$ m.</li><li>Agar $C$ uy $A$ va $B$ orasida bo'lsa: $AC = 600 - 200 = 400$ m.</li><li>$A$ uy $B$ va $C$ orasida bo'la olmaydi, chunki $AB = 600 > BC = 200$.</li></ol>`,
      a: String.raw`800 m yoki 400 m`
    },
    {
      q: String.raw`$C$ nuqta $AB$ kesmaning o'rtasi, $AC = 7{,}5$ sm. $D$ nuqta $CB$ kesmaning o'rtasi. $AB$ va $AD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AB = 2 \cdot AC = 2 \cdot 7{,}5 = 15$ sm.</li><li>$CB = 7{,}5$ sm, $CD = 7{,}5 : 2 = 3{,}75$ sm.</li><li>$AD = AC + CD = 7{,}5 + 3{,}75 = 11{,}25$ sm.</li></ol>`,
      a: String.raw`$AB = 15$ sm, $AD = 11{,}25$ sm`
    },
    {
      q: String.raw`Uzunliklari $AB = 1{,}2$ sm va $CD = 2{,}8$ sm bo'lgan kesmalar berilgan. Ularni nurga qo'yib, uzunligi a) 4 sm; b) $1{,}6$ sm; c) $0{,}4$ sm bo'lgan kesmani qanday hosil qilasiz? Daftaringizda chizing.`,
      steps: String.raw`<ol class="steps"><li>a) $AB + CD = 1{,}2 + 2{,}8 = 4$ sm: nurga $AB$ ni, uning oxiridan $CD$ ni qo'yamiz.</li><li>b) $CD - AB = 2{,}8 - 1{,}2 = 1{,}6$ sm: nurga $CD$ ni va shu uchdan $AB$ ni qo'yamiz, oxirlari orasidagi bo'lak.</li><li>c) $CD - 2AB = 2{,}8 - 2{,}4 = 0{,}4$ sm: $CD$ ni qo'yib, ustiga $AB$ ni ikki marta ketma-ket qo'yamiz.</li><li>Tekshirish: chizg'ich bilan o'lchang.</li></ol>`,
      a: String.raw`a) $AB + CD$; b) $CD - AB$; c) $CD - 2AB$`
    },
    {
      q: String.raw`O'tkazing: a) $1{,}4$ km — necha m? b) $3$ m $5$ sm — necha sm? c) $250$ mm — necha dm? d) $7$ dm $4$ sm — necha mm?`,
      steps: String.raw`<ol class="steps"><li>a) $1{,}4 \cdot 1000 = 1400$ m.</li><li>b) $300 + 5 = 305$ sm.</li><li>c) $250 : 100 = 2{,}5$ dm.</li><li>d) $7$ dm $= 700$ mm, $4$ sm $= 40$ mm, jami $740$ mm.</li></ol>`,
      a: String.raw`a) 1400 m; b) 305 sm; c) $2{,}5$ dm; d) 740 mm`
    },
    {
      q: String.raw`$C$ nuqta $AB$ kesmani $1 : 3$ nisbatda bo'ladi ($AC : CB = 1 : 3$). $AC = 3{,}9$ m bo'lsa, $CB$ va $AB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$CB = 3 \cdot AC = 3 \cdot 3{,}9 = 11{,}7$ m.</li><li>$AB = AC + CB = 3{,}9 + 11{,}7 = 15{,}6$ m.</li><li>Tekshirish: $15{,}6$ ni $1 + 3 = 4$ ga bo'lsak $3{,}9$ — bitta qism, to'g'ri.</li></ol>`,
      a: String.raw`$CB = 11{,}7$ m, $AB = 15{,}6$ m`
    },
    {
      q: String.raw`To'g'ri chiziqda $A$, $B$, $C$, $D$ nuqtalar uchun $AB = 2$, $C$ — $AB$ kesmaning o'rtasi va $2AD = 3BD$. $CD$ ni toping. (Yulduzchali masala.)`,
      steps: String.raw`<ol class="steps"><li>Sonlar o'qiga joylaymiz: $A = 0$, $B = 2$, $C = 1$. $D$ nuqtaning koordinatasi $x$ bo'lsin.</li><li>$D$ nuqta $A$ va $B$ orasida: $2x = 3(2 - x)$, $5x = 6$, $x = 1{,}2$. $CD = 1{,}2 - 1 = 0{,}2$.</li><li>$D$ nuqta $B$ dan o'ngda: $2x = 3(x - 2)$, $x = 6$. $CD = 6 - 1 = 5$.</li><li>$D$ nuqta $A$ dan chapda bo'lsa, $AD < BD$ bo'ladi va $2AD = 3BD$ bajarilmaydi.</li></ol>`,
      a: String.raw`$0{,}2$ yoki $5$`
    },
    {
      q: String.raw`Daftaringizda $AB = 6$ sm kesma chizing. Chizg'ich yordamida uning o'rtasi $C$ nuqtani toping va teng kesmalarni chiziqchalar bilan belgilang. Natijani qanday tekshirasiz?`,
      steps: String.raw`<ol class="steps"><li>$A$ nuqtani chizg'ichning 0 belgisiga qo'yib, 6 belgisigacha chizamiz — bu $B$.</li><li>O'rta: $6 : 2 = 3$ sm, ya'ni chizg'ichning 3 belgisida $C$ ni qo'yamiz.</li><li>$AC$ va $CB$ ustiga bittadan chiziqcha qo'yamiz.</li><li>Tekshirish: $AC$ va $CB$ ni alohida o'lchaymiz — ikkalasi ham 3 sm bo'lishi kerak.</li></ol>`,
      a: String.raw`$AC = CB = 3$ sm`
    }
  ],
  homework: [
    { q: String.raw`$B$ nuqta $AC$ kesmada yotadi. $AB = 6$ sm, $BC = 9$ sm. $AC$ necha santimetr?`, a: ["15", "15sm"] },
    { q: String.raw`$B$ nuqta $AC$ kesmada yotadi. $AC = 20$ sm, $AB = 12$ sm. $BC$ necha santimetr?`, a: ["8", "8sm"] },
    { q: String.raw`$C$ nuqta $AB$ kesmaning o'rtasi. $AB = 18$ sm. $AC$ necha santimetr?`, a: ["9", "9sm"] },
    { q: String.raw`$C$ nuqta $AB$ kesmaning o'rtasi va $CB = 13$. $AB$ kesma uzunligini toping.`, a: ["26"] },
    { q: String.raw`$4$ sm necha millimetr?`, a: ["40", "40mm"] },
    { q: String.raw`$2{,}5$ m necha santimetr?`, a: ["250", "250sm"] },
    { q: String.raw`$3400$ m necha kilometr? (Javobni o'nli kasr bilan yozing, masalan 1,5.)`, a: ["3,4", "3.4"] },
    { q: String.raw`$75$ mm necha santimetr? (Javobni o'nli kasr bilan yozing.)`, a: ["7,5", "7.5"] },
    { q: String.raw`Aylananing radiusi 12 sm. Uning diametri necha santimetr?`, a: ["24", "24sm"] },
    { q: String.raw`Aylananing diametri 28 dm. Uning radiusi necha detsimetr?`, a: ["14", "14dm"] },
    { q: String.raw`Aylananing radiusi 23 sm. Uning eng uzun vatari necha santimetr?`, a: ["46", "46sm"], hint: "Eng uzun vatar markazdan o'tadi." },
    { q: String.raw`$OE$ — birlik kesma. $AB$ kesmaga $OE$ kesma 4 marta va yana uning yarmi joylashdi. $AB$ ning uzunligi nechaga teng? (O'nli kasr bilan yozing.)`, a: ["4,5", "4.5"] },
    { q: String.raw`Kesmaning $A$ uchi chizg'ichning 2 belgisida, $B$ uchi 9 belgisida turibdi (belgilar santimetrda). $AB$ necha santimetr?`, a: ["7", "7sm"], hint: "Kesma uchi 0 da emas — ikki belgining farqini toping." },
    { q: String.raw`$B$ nuqta $AC$ kesmada yotadi. $AB = 7{,}2$ sm, $AC = 2$ dm. $BC$ necha santimetr? (O'nli kasr bilan yozing.)`, a: ["12,8", "12.8"], hint: "Avval dm ni sm ga o'tkazing." },
    { q: String.raw`$C$ va $D$ nuqtalar $AB$ kesmada yotadi. $AB = 5$, $AC = 2{,}2$, $BD = 3{,}6$. $CD$ ni toping. (O'nli kasr bilan yozing.)`, a: ["0,8", "0.8"], hint: "Avval AD ni toping va nuqtalar tartibini aniqlang." },
    { q: String.raw`To'g'ri chiziqdagi $A$, $B$, $C$ nuqtalar uchun $AB = 5{,}6$ sm, $AC = 8{,}9$ sm, $BC = 3{,}3$ sm. Qaysi nuqta qolgan ikkitasining orasida yotadi? (Bitta harf bilan yozing.)`, a: ["b", "bnuqta"] },
    { q: String.raw`To'g'ri chiziqda 4 ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor?`, a: ["6", "6ta"] },
    { q: String.raw`To'g'ri chiziqda 6 ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor?`, a: ["15", "15ta"] },
    { q: String.raw`To'g'ri chiziqda yotgan 10 ta nuqta uni nechta bo'lakka bo'ladi?`, a: ["11", "11ta"] },
    { q: String.raw`$C$ nuqta $AB$ kesmani $1 : 3$ nisbatda bo'ladi ($AC : CB = 1 : 3$). $AC = 2{,}5$ sm. $CB$ necha santimetr? (O'nli kasr bilan yozing.)`, a: ["7,5", "7.5"] },
    { q: String.raw`$D$ nuqta $EF$ kesmani $1 : 2$ nisbatda bo'ladi ($ED : DF = 1 : 2$). $DE = 35$ sm. $EF$ necha santimetr?`, a: ["105", "105sm"] },
    { q: String.raw`Kesma o'zining yarmidan 46 sm uzun. Kesmaning uzunligi necha santimetr?`, a: ["92", "92sm"] },
    { q: String.raw`To'g'ri chiziqda $A$, $B$, $C$, $D$, $E$ nuqtalar shu tartibda va $AB = BC = CD = DE$. Birlik kesma sifatida $AC$ olinsa, $AD$ ning uzunligi nechaga teng? (O'nli kasr yoki kasr bilan yozing, masalan 3/4.)`, a: ["1,5", "1.5", "3/2"] },
    { q: String.raw`$C$ nuqta $AB$ kesmada yotadi. $AB = 24$ va $BC = AC + 6$. $AC$ ni toping.`, a: ["9"], hint: "AC + BC = 24 bo'lishini yozing." },
    { q: String.raw`$C$ nuqta $AB$ kesmaning o'rtasi, $D$ nuqta $CB$ kesmaning o'rtasi. $AB = 24$ sm. $AD$ necha santimetr?`, a: ["18", "18sm"] },
    { q: String.raw`$AB = 5$ sm, $CD = 2$ sm. Nurga ketma-ket $AB$, $AB$ va $CD$ kesmalar qo'yildi. Hosil bo'lgan kesma necha santimetr?`, a: ["12", "12sm"] },
    { q: String.raw`Uzunligi 2 m bo'lgan arqondan 65 sm kesib olindi. Qolgan qismi necha santimetr?`, a: ["135", "135sm"] },
    { q: String.raw`Uzunligi 1 m 20 sm bo'lgan taxtachani 4 ta teng bo'lakka arraladilar. Har bir bo'lak necha santimetr?`, a: ["30", "30sm"] },
    { q: String.raw`Avtobus bekatlari $A$, $B$, $C$ bitta to'g'ri yo'lda, $B$ bekat $A$ va $C$ orasida. $AB = 3{,}5$ km, $BC = 2{,}8$ km. $A$ dan $C$ gacha necha kilometr? (O'nli kasr bilan yozing.)`, a: ["6,3", "6.3"] },
    { q: String.raw`Ruletka bilan o'lchanganda xonaning uzunligi 6 m 40 sm, eni 4 m 85 sm chiqdi. Uzunligi enidan necha santimetr ko'p?`, a: ["155", "155sm"] },
    { q: String.raw`Daftar varag'ining bo'yi 20 sm 5 mm. Bu necha millimetr?`, a: ["205", "205mm"] },
    { q: String.raw`Ko'chaning uzunligi 850 m. Tal daraxti ko'chaning roppa-rosa o'rtasida o'sgan. Ko'cha boshidan talgacha necha metr?`, a: ["425", "425m"] },
    { q: String.raw`Bir to'g'ri chiziq bo'ylab 8 ta ustun o'rnatilgan, qo'shni ustunlar orasidagi masofa 3 m. Birinchi va oxirgi ustun orasidagi masofa necha metr?`, a: ["21", "21m"], hint: "8 ta ustun orasida nechta oraliq bor?" },
    { q: String.raw`"Charxpalak" aylanasining diametri 50 m. Uning radiusi necha metr?`, a: ["25", "25m"] },
    { q: String.raw`Chumoli 36 sm li $AB$ kesma bo'ylab $A$ dan yo'lga chiqdi. U avval kesmaning o'rtasi $C$ ga, so'ng $CB$ kesmaning o'rtasi $D$ ga yetib bordi. Chumoli jami necha santimetr yurdi?`, a: ["27", "27sm"] },
    { q: String.raw`Xaritada Katta Ayiq yulduz turkumining ikki yulduzi orasidagi $AB$ kesma 2,4 sm. Bu kesmani $B$ nuqtadan boshlab $AB$ nur bo'yicha 5 marta qo'yib chiqishdi. $B$ dan oxirgi belgigacha necha santimetr? (Butun son yoki o'nli kasr bilan yozing.)`, a: ["12", "12sm"] },
    { q: String.raw`★ To'g'ri chiziqda $A$, $B$, $C$, $D$ nuqtalar uchun $AB = 2$, $C$ — $AB$ ning o'rtasi, $D$ nuqta $AB$ kesmada yotadi va $2AD = 3BD$. $CD$ ni toping. (O'nli kasr bilan yozing.)`, a: ["0,2", "0.2"], hint: "AD = x deb oling, u holda BD = 2 − x." },
    { q: String.raw`★ $AB = 9$ sm. $AB$ nurda shunday $C$ nuqta belgilandiki, $AC + BC = 11$ sm. $AC$ necha santimetr?`, a: ["10", "10sm"], hint: "C nuqta A va B orasida bo'lsa, AC + BC nechaga teng bo'lardi?" },
    { q: String.raw`★ $AB = 9$ sm. $AB$ nurda shunday $C$ nuqta belgilandiki, $AC - BC = 1$ sm. $AC$ necha santimetr?`, a: ["5", "5sm"] },
    { q: String.raw`★ To'g'ri chiziqda $A$, $B$, $C$, $D$, $E$ nuqtalar shu tartibda va $AB = BC = CD = DE$. Birlik kesma sifatida $AE$ olinsa, $AD$ ning uzunligi nechaga teng? (Kasr ko'rinishida yozing, masalan 2/5.)`, a: ["3/4", "0,75", "0.75"] }
  ],
  test: [
    {
      q: String.raw`Kesmaning nechta uchi (chetki nuqtasi) bor?`,
      o: [String.raw`uchi yo'q`, String.raw`1 ta`, String.raw`2 ta`, String.raw`cheksiz ko'p`],
      c: 2,
      e: String.raw`Kesma ikki nuqta va ular orasidagi nuqtalardan iborat; bu ikki nuqta — uning uchlari. Nurning 1 ta uchi bor, to'g'ri chiziqning uchi yo'q.`
    },
    {
      q: String.raw`$OA$ nur yozuvida $O$ harfi nimani bildiradi?`,
      o: [String.raw`nurning uchini`, String.raw`nurning ixtiyoriy nuqtasini`, String.raw`nurning o'rtasini`, String.raw`nurning oxirini`],
      c: 0,
      e: String.raw`Nur yozuvida uning uchi doim birinchi o'rinda yoziladi: $OA$ nur $O$ dan boshlanadi.`
    },
    {
      q: String.raw`$7$ sm necha millimetr?`,
      o: [String.raw`0,7 mm`, String.raw`7 mm`, String.raw`700 mm`, String.raw`70 mm`],
      c: 3,
      e: String.raw`$1$ sm $= 10$ mm, demak $7 \cdot 10 = 70$ mm.`
    },
    {
      q: String.raw`$B$ nuqta $AC$ kesmada yotadi. $AB = 3{,}7$ sm, $BC = 4{,}8$ sm. $AC$ ni toping.`,
      o: [String.raw`$1{,}1$ sm`, String.raw`$8{,}5$ sm`, String.raw`$7{,}5$ sm`, String.raw`$8{,}15$ sm`],
      c: 1,
      e: String.raw`$AC = AB + BC = 3{,}7 + 4{,}8 = 8{,}5$ sm.`
    },
    {
      q: String.raw`$C$ nuqta $AB$ kesmaning o'rtasi, $AB = 15$ sm. $CB$ nechaga teng?`,
      o: [String.raw`$30$ sm`, String.raw`$5$ sm`, String.raw`$7{,}5$ sm`, String.raw`$15$ sm`],
      c: 2,
      e: String.raw`O'rta nuqta kesmani teng ikkiga bo'ladi: $CB = 15 : 2 = 7{,}5$ sm.`
    },
    {
      q: String.raw`To'g'ri chiziqda 5 ta nuqta belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor?`,
      o: [String.raw`10`, String.raw`5`, String.raw`4`, String.raw`20`],
      c: 0,
      e: String.raw`$4 + 3 + 2 + 1 = 10$. 20 javobi har bir kesmani ikki marta ($AB$ va $BA$) sanaganda chiqadi.`
    },
    {
      q: String.raw`$B$ nuqta $AC$ kesmada yotadi. $AB = 4{,}2$ sm, $AC = 1$ dm. $BC$ ni toping.`,
      o: [String.raw`$3{,}2$ sm`, String.raw`$14{,}2$ sm`, String.raw`$5{,}8$ sm`, String.raw`$6{,}8$ sm`],
      c: 2,
      e: String.raw`$1$ dm $= 10$ sm. $BC = AC - AB = 10 - 4{,}2 = 5{,}8$ sm.`
    },
    {
      q: String.raw`Bir to'g'ri chiziqdagi $A$, $B$, $C$ nuqtalar uchun $AB = 5$, $BC = 9$. $AC$ qanday bo'lishi mumkin?`,
      o: [String.raw`faqat 14`, String.raw`faqat 4`, String.raw`14 yoki 4`, String.raw`14 yoki 5`],
      c: 2,
      e: String.raw`$B$ nuqta o'rtada bo'lsa $AC = 5 + 9 = 14$; $A$ nuqta o'rtada bo'lsa $AC = 9 - 5 = 4$. $C$ o'rtada bo'la olmaydi, chunki $BC > AB$.`
    },
    {
      q: String.raw`Uzunligi 3 m bo'lgan simni ikki bo'lakka kesishdi. Bir bo'lagi ikkinchisidan 40 sm uzun. Uzun bo'lak necha santimetr?`,
      o: [String.raw`$130$ sm`, String.raw`$150$ sm`, String.raw`$190$ sm`, String.raw`$170$ sm`],
      c: 3,
      e: String.raw`$3$ m $= 300$ sm. Qisqa bo'lak $(300 - 40) : 2 = 130$ sm, uzun bo'lak $130 + 40 = 170$ sm.`
    },
    {
      q: String.raw`$AB = 9$ sm. $AB$ nurda $C$ nuqta shunday belgilandiki, $AC + BC = 13$ sm. $AC$ nechaga teng?`,
      o: [String.raw`$11$ sm`, String.raw`$6{,}5$ sm`, String.raw`$4$ sm`, String.raw`$2$ sm`],
      c: 0,
      e: String.raw`$C$ nuqta $A$ va $B$ orasida bo'lsa, $AC + BC = 9 \ne 13$. Demak $C$ nuqta $B$ dan keyin: $AC + (AC - 9) = 13$, $2AC = 22$, $AC = 11$ sm.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — \"Kesma. Kesmalarni taqqoslash va o'lchash\" mavzusi, 17–28-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — ta'riflar va aksiomalar.",
    "A. V. Pogorelov. \"Geometriya\" darsligi. Moskva: Prosveshchenie.",
    "L. S. Atanasyan va boshq. \"Geometriya\" darsligi. Moskva: Prosveshchenie.",
    "Encyclopaedia Britannica: \"Metre\" maqolasi."
  ]
};
