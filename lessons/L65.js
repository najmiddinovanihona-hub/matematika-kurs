// 65-dars: To'g'ri burchakli uchburchak
export default {
  n: 65,
  title: "To'g'ri burchakli uchburchak",
  book: "G7, 131–134",
  goals: [
    "Bu darsdan keyin siz to'g'ri burchakli uchburchakning gipotenuzasi va katetlarini ajrata olasiz va ular qanday joylashishini tushuntira olasiz.",
    "Bu darsdan keyin siz o'tkir burchaklar yig'indisi 90° ekanidan foydalanib, noma'lum burchaklarni topa olasiz.",
    "Bu darsdan keyin siz 30° li burchak qarshisidagi katet gipotenuzaning yarmiga tengligini (va teskari tasdiqni) isbotlay olasiz hamda masalalarda qo'llay olasiz.",
    "Bu darsdan keyin siz to'g'ri burchakli uchburchaklarning to'rtta tenglik alomatini (KK, KB, GB, GK) bilasiz va qaysi biri qachon ishlashini aniqlay olasiz.",
    "Bu darsdan keyin siz narvon, pandus, tom, uchayotgan samolyot kabi hayotiy masalalarni 30° qoidasi yordamida yecha olasiz."
  ],
  theory: String.raw`
<h3>To'g'ri burchakli uchburchakda bitta burchak to'g'ri, qolgan ikkitasi o'tkir</h3>
<p>Uchburchaklarni burchaklariga qarab uch turga ajratganimizni eslang: o'tkir burchakli, to'g'ri burchakli va o'tmas burchakli. Bugun ulardan eng "mashhuri" — <b>to'g'ri burchakli uchburchak</b> bilan yaqindan tanishamiz. Uni har kuni ko'rasiz: devorga suyalgan narvon, daftar varag'ining burchagidan diagonal bo'ylab qirqilgan bo'lak, chizmachilik uchburchagi, uyning tomi ostidagi tirgovich — hammasida to'g'ri burchakli uchburchak bor.</p>
<div class="box def"><b>Ta'rif.</b> Bitta burchagi to'g'ri burchak ($90^\circ$) bo'lgan uchburchak <b>to'g'ri burchakli uchburchak</b> deyiladi. To'g'ri burchak qarshisidagi tomon <b>gipotenuza</b>, to'g'ri burchakni hosil qiluvchi (unga yopishgan) ikki tomon esa <b>katetlar</b> deyiladi.</div>
<p>Odatda to'g'ri burchak uchini $C$ harfi bilan belgilaymiz: $\angle C = 90^\circ$. U holda $AB$ — gipotenuza, $AC$ va $BC$ — katetlar. Ko'pincha tomonlar kichik harflar bilan ham yoziladi: $a = BC$, $b = AC$ (katetlar) va $c = AB$ (gipotenuza). Har bir tomon o'zining qarshisidagi uch harfi bilan "juftlik" hosil qiladi: $a$ tomon $A$ uchi qarshisida, $b$ tomon $B$ uchi qarshisida, $c$ tomon $C$ uchi qarshisida yotadi.</p>
<figure class="fig"><svg viewBox="0 0 440 250" role="img" aria-label="To'g'ri burchakli ABC uchburchak: C to'g'ri burchak, AB gipotenuza, AC va BC katetlar">
<polygon points="70,30 70,200 370,200" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="70" y1="30" x2="370" y2="200" stroke="var(--red)" stroke-width="4"/>
<path d="M70,180 H90 V200" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="70" y="20" fill="currentColor" font-size="16" text-anchor="middle">A</text>
<text x="58" y="215" fill="currentColor" font-size="16" text-anchor="middle">C</text>
<text x="384" y="215" fill="currentColor" font-size="16" text-anchor="middle">B</text>
<text x="232" y="100" fill="var(--red)" font-size="16">gipotenuza c</text>
<text x="60" y="120" fill="var(--blue2)" font-size="16" text-anchor="end">katet b</text>
<text x="220" y="225" fill="var(--blue2)" font-size="16" text-anchor="middle">katet a</text>
</svg><figcaption>$\angle C = 90^\circ$: $AB$ — gipotenuza (to'g'ri burchak qarshisida), $AC$ va $BC$ — katetlar.</figcaption></figure>
<p>Nega to'g'ri burchakli uchburchakda <b>faqat bitta</b> to'g'ri burchak bo'ladi? Chunki uchburchak ichki burchaklarining yig'indisi $180^\circ$ ga teng (o'tgan darsdagi teorema). Agar ikkita burchak $90^\circ$ dan bo'lsa, ularning o'zi $180^\circ$ ni tashkil qilardi va uchinchi burchakka $0^\circ$ qolardi — bunday uchburchak yo'q. Xuddi shu sababdan to'g'ri burchakli uchburchakda o'tmas burchak ham bo'lmaydi: qolgan ikki burchak albatta <b>o'tkir</b>.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> "Gipotenuza" so'zi yunoncha <i>hypoteinousa</i> — "tortib turuvchi" so'zidan olingan: qadimda to'g'ri burchak uchlari orasiga tortilgan arqon shunday atalgan. "Katet" esa yunoncha <i>kathetos</i> — "tik tushirilgan", "shovun" degan ma'noni beradi: katetlar bir-biriga tik (perpendikulyar) joylashadi.</div>
<p>Yana bir muhim fakt: <b>gipotenuza katetlarning har biridan uzun</b>. Buni sezish oson: $AC \perp BC$ bo'lgani uchun $AC$ — $A$ nuqtadan $BC$ to'g'ri chiziqqa tushirilgan perpendikulyar, $AB$ esa og'ma. Perpendikulyar esa shu nuqtadan to'g'ri chiziqqa o'tkazilgan istalgan og'madan qisqa. Uchburchak tomonlari va burchaklari orasidagi umumiy bog'lanishni keyingi darsda isbotlaymiz.</p>
<div class="box ex"><b>1-misol.</b> $PQR$ uchburchakda $\angle Q = 90^\circ$. Gipotenuza va katetlarni ayting. Qaysi tomon uzunroq: $PR$ yoki $PQ$?
<ol class="steps">
<li>To'g'ri burchak $Q$ uchida. Uning qarshisidagi tomon — $Q$ harfi qatnashmagan tomon: $PR$. Demak, $PR$ — gipotenuza.</li>
<li>To'g'ri burchakni hosil qiluvchi tomonlar $Q$ uchidan chiqadi: $QP$ va $QR$ — katetlar.</li>
<li>Gipotenuza har bir katetdan uzun, shuning uchun $PR \gt PQ$.</li>
</ol>
<p><b>Javob:</b> gipotenuza $PR$; katetlar $PQ$ va $QR$; $PR$ uzunroq.</p></div>
<div class="box ex"><b>2-misol.</b> Uchburchakning burchaklari $37^\circ$, $53^\circ$ va $90^\circ$. Uning qaysi tomoni gipotenuza bo'lishini qanday aniqlaymiz?
<ol class="steps">
<li>$37^\circ + 53^\circ + 90^\circ = 180^\circ$ — bunday uchburchak mavjud.</li>
<li>Bitta burchak $90^\circ$ — demak, uchburchak to'g'ri burchakli.</li>
<li>Gipotenuza — $90^\circ$ li burchak qarshisidagi tomon. Qolgan ikki tomon (ya'ni $90^\circ$ li burchak uchidan chiquvchi tomonlar) — katetlar.</li>
</ol>
<p><b>Javob:</b> $90^\circ$ li burchak qarshisidagi tomon gipotenuza, u uchburchakning eng uzun tomoni.</p></div>

<h3>1-xossa: o'tkir burchaklar yig'indisi doim 90°</h3>
<div class="box rule"><b>Qoida (1-xossa).</b> To'g'ri burchakli uchburchakning ikkita o'tkir burchagi yig'indisi $90^\circ$ ga teng: agar $\angle C = 90^\circ$ bo'lsa, $$\angle A + \angle B = 90^\circ.$$</div>
<p><b>Isbot.</b> Har qanday uchburchakda $\angle A + \angle B + \angle C = 180^\circ$. Bizda $\angle C = 90^\circ$, shuning uchun $\angle A + \angle B = 180^\circ - 90^\circ = 90^\circ$. Xossa isbotlandi.</p>
<p>Bu oddiy xossadan bir nechta foydali natija kelib chiqadi:</p>
<ul>
<li>Bitta o'tkir burchak ma'lum bo'lsa, ikkinchisi darhol topiladi: $\angle B = 90^\circ - \angle A$.</li>
<li><b>Teng yonli</b> to'g'ri burchakli uchburchakda o'tkir burchaklar teng (teng yonli uchburchakda asosdagi burchaklar teng), demak, ularning har biri $90^\circ : 2 = 45^\circ$.</li>
<li><b>Teskari tasdiq:</b> agar uchburchakning ikki burchagi yig'indisi $90^\circ$ bo'lsa, uchinchi burchagi $180^\circ - 90^\circ = 90^\circ$, ya'ni uchburchak to'g'ri burchakli.</li>
<li>O'tkir burchaklar yig'indisi $90^\circ$ dan katta yoki kichik bo'la olmaydi. Masalan, "o'tkir burchaklari $70^\circ$ va $30^\circ$ bo'lgan to'g'ri burchakli uchburchak" mavjud emas.</li>
</ul>
<div class="box ex"><b>3-misol.</b> To'g'ri burchakli uchburchakning bitta o'tkir burchagi $23^\circ$. Qolgan burchaklarini toping.
<ol class="steps">
<li>Bitta burchak to'g'ri: $90^\circ$.</li>
<li>Ikkinchi o'tkir burchak: $90^\circ - 23^\circ = 67^\circ$.</li>
<li>Tekshiramiz: $23^\circ + 67^\circ + 90^\circ = 180^\circ$. To'g'ri.</li>
</ol>
<p><b>Javob:</b> $67^\circ$ va $90^\circ$.</p></div>
<div class="box ex"><b>4-misol.</b> To'g'ri burchakli uchburchakning o'tkir burchaklari $2 : 3$ nisbatda. Ularni toping.
<ol class="steps">
<li>Burchaklarni $2x$ va $3x$ deb belgilaymiz. Ularning yig'indisi $90^\circ$: $2x + 3x = 90^\circ$.</li>
<li>$5x = 90^\circ$, $x = 18^\circ$.</li>
<li>$2x = 36^\circ$, $3x = 54^\circ$. Tekshiramiz: $36^\circ + 54^\circ = 90^\circ$.</li>
</ol>
<p><b>Javob:</b> $36^\circ$ va $54^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> $ABC$ uchburchakda $\angle A + \angle B = \angle C$. $\angle C$ ni toping va uchburchakning gipotenuzasini ayting.
<ol class="steps">
<li>$\angle A + \angle B + \angle C = 180^\circ$. $\angle A + \angle B$ o'rniga $\angle C$ ni qo'yamiz: $\angle C + \angle C = 180^\circ$.</li>
<li>$2 \cdot \angle C = 180^\circ$, demak, $\angle C = 90^\circ$.</li>
<li>To'g'ri burchak $C$ uchida, uning qarshisidagi tomon $AB$ — gipotenuza; $AC$ va $BC$ — katetlar.</li>
</ol>
<p><b>Javob:</b> $\angle C = 90^\circ$, gipotenuza $AB$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bitta o'tkir burchak berilganda ikkinchisini $180^\circ$ dan ayirib topish: $180^\circ - 23^\circ = 157^\circ$ — bu noto'g'ri! $180^\circ$ dan ayirishda to'g'ri burchakni ham hisobga olish kerak: $180^\circ - 90^\circ - 23^\circ = 67^\circ$. Qisqasi: o'tkir burchakni <b>$90^\circ$ dan</b> ayiramiz.</div>

<h3>Katetlar — tayyor balandliklar</h3>
<p>Uchburchakning balandligi — uchidan qarshisidagi tomonga (yoki uning davomiga) tushirilgan perpendikulyar. To'g'ri burchakli uchburchakda ikki balandlik "tekinga" tayyor: $AC \perp BC$ bo'lgani uchun $AC$ katet — $A$ uchidan $BC$ tomonga tushirilgan balandlik, $BC$ katet esa $B$ uchidan $AC$ tomonga tushirilgan balandlik. Uchinchi balandlik $CD$ to'g'ri burchak uchidan gipotenuzaga tushiriladi. Natijada <b>uchala balandlik ham to'g'ri burchak uchi $C$ dan o'tadi</b>.</p>
<figure class="fig"><svg viewBox="0 0 440 250" role="img" aria-label="Gipotenuzaga tushirilgan CD balandlik uchburchakni ikkita to'g'ri burchakli uchburchakka ajratadi">
<polygon points="40,210 400,210 281.6,40.9" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="281.6" y1="40.9" x2="281.6" y2="210" stroke="var(--red)" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M281.6,192 H299.6 V210" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M267.3,50.9 L277.3,65.2 L291.6,55.2" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="25" y="220" fill="currentColor" font-size="16" text-anchor="middle">A</text>
<text x="414" y="220" fill="currentColor" font-size="16" text-anchor="middle">B</text>
<text x="281.6" y="28" fill="currentColor" font-size="16" text-anchor="middle">C</text>
<text x="281.6" y="232" fill="currentColor" font-size="16" text-anchor="middle">D</text>
<text x="92" y="202" fill="var(--blue2)" font-size="16">35°</text>
<text x="362" y="202" fill="currentColor" font-size="16" text-anchor="end">55°</text>
<text x="262" y="100" fill="currentColor" font-size="16" text-anchor="end">55°</text>
<text x="290" y="128" fill="var(--blue2)" font-size="16">35°</text>
</svg><figcaption>$CD$ — gipotenuzaga tushirilgan balandlik: $\angle BCD = \angle A$, $\angle ACD = \angle B$.</figcaption></figure>
<p>Gipotenuzaga tushirilgan $CD$ balandlik katta uchburchakni ikkita kichik to'g'ri burchakli uchburchakka ($ACD$ va $BCD$) ajratadi. Ulardagi burchaklarni 1-xossa yordamida topish juda oson:</p>
<ul>
<li>$ACD$ uchburchakda $\angle D = 90^\circ$, shuning uchun $\angle ACD = 90^\circ - \angle A$. Lekin katta uchburchakda ham $90^\circ - \angle A = \angle B$. Demak, $\angle ACD = \angle B$.</li>
<li>Xuddi shunday, $BCD$ uchburchakda $\angle BCD = 90^\circ - \angle B = \angle A$.</li>
</ul>
<div class="box ex"><b>6-misol.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 35^\circ$, $CD$ — gipotenuzaga tushirilgan balandlik. $\angle ACD$ va $\angle BCD$ ni toping.
<ol class="steps">
<li>$\angle B = 90^\circ - 35^\circ = 55^\circ$.</li>
<li>$ACD$ uchburchakda $\angle ADC = 90^\circ$, demak, $\angle ACD = 90^\circ - 35^\circ = 55^\circ$.</li>
<li>$\angle BCD = 90^\circ - \angle ACD = 90^\circ - 55^\circ = 35^\circ$ (bu $\angle A$ ga teng).</li>
</ol>
<p><b>Javob:</b> $\angle ACD = 55^\circ$, $\angle BCD = 35^\circ$.</p></div>

<h3>2-xossa: 30° qarshisidagi katet gipotenuzaning yarmiga teng</h3>
<p>Endi to'g'ri burchakli uchburchakning eng mashhur xossasiga o'tamiz. U burchak haqidagi ma'lumotni <b>uzunlik</b> haqidagi ma'lumotga aylantiradi — bu juda kuchli vosita.</p>
<div class="box rule"><b>Qoida (2-xossa).</b> To'g'ri burchakli uchburchakning $30^\circ$ li burchagi qarshisidagi kateti gipotenuzaning yarmiga teng. Agar $\angle C = 90^\circ$, $\angle B = 30^\circ$ bo'lsa, $$AC = \frac{AB}{2}, \qquad AB = 2 \cdot AC.$$</div>
<figure class="fig"><svg viewBox="0 0 460 320" role="img" aria-label="30 gradusli burchak qarshisidagi katet haqidagi xossa isboti: ABC uchburchak BC ga nisbatan aks ettirilib, teng tomonli ABD uchburchak hosil qilinadi">
<polygon points="200,40 407.8,160 200,280" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="160" x2="407.8" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>
<line x1="200" y1="40" x2="200" y2="160" stroke="var(--red)" stroke-width="4"/>
<path d="M200,142 H218 V160" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M200,178 H218 V160" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="200" y="28" fill="currentColor" font-size="16" text-anchor="middle">A</text>
<text x="188" y="166" fill="currentColor" font-size="16" text-anchor="end">C</text>
<text x="200" y="302" fill="currentColor" font-size="16" text-anchor="middle">D</text>
<text x="420" y="166" fill="currentColor" font-size="16">B</text>
<text x="360" y="150" fill="var(--blue2)" font-size="16" text-anchor="end">30°</text>
<text x="360" y="184" fill="var(--blue2)" font-size="16" text-anchor="end">30°</text>
<text x="208" y="84" fill="currentColor" font-size="16">60°</text>
<text x="208" y="250" fill="currentColor" font-size="16">60°</text>
</svg><figcaption>$\triangle DBC$ — $\triangle ABC$ ning $BC$ ga nisbatan "ko'zgudagi aksi". $ABD$ — teng tomonli uchburchak, $AC = CD$.</figcaption></figure>
<p><b>Isbot.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 30^\circ$ bo'lsin. U holda $\angle A = 90^\circ - 30^\circ = 60^\circ$.</p>
<ol>
<li>$AC$ ning davomiga $CD = AC$ kesmani qo'yamiz va $B$ ni $D$ bilan tutashtiramiz.</li>
<li>$ACB$ va $DCB$ uchburchaklarda: $AC = DC$ (yasashga ko'ra), $BC$ — umumiy tomon, $\angle ACB = \angle DCB = 90^\circ$. Uchburchaklar tengligining 1-alomatiga (TBT) ko'ra $\triangle ACB = \triangle DCB$.</li>
<li>Demak, $\angle D = \angle A = 60^\circ$ va $\angle DBC = \angle ABC = 30^\circ$, ya'ni $\angle ABD = 60^\circ$.</li>
<li>$ABD$ uchburchakning barcha burchaklari $60^\circ$ — u teng tomonli. Xususan, $AB = AD$.</li>
<li>Lekin $AD = AC + CD = 2 \cdot AC$. Demak, $AB = 2 \cdot AC$, ya'ni $AC = \dfrac{AB}{2}$. Xossa isbotlandi.</li>
</ol>
<p>Diqqat qiling: $30^\circ$ li burchak qarshisidagi katet — <b>kichik katet</b>. U $60^\circ$ li burchakka <b>yopishgan</b>. Shuning uchun xossani shunday ham aytish mumkin: "$60^\circ$ li burchakka yopishgan katet gipotenuzaning yarmiga teng".</p>
<div class="box ex"><b>7-misol.</b> To'g'ri burchakli uchburchakning o'tkir burchaklaridan biri $30^\circ$, gipotenuzasi 34 ga teng. Uchburchakning burchaklarini va katetlaridan birini toping.
<ol class="steps">
<li>Burchaklar: $90^\circ$, $30^\circ$ va $90^\circ - 30^\circ = 60^\circ$.</li>
<li>$30^\circ$ li burchak qarshisidagi katet gipotenuzaning yarmi: $34 : 2 = 17$.</li>
</ol>
<p><b>Javob:</b> $30^\circ$, $60^\circ$, $90^\circ$; $30^\circ$ qarshisidagi katet 17 ga teng.</p></div>
<div class="box ex"><b>8-misol.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AC = 9$ sm. Gipotenuzani toping.
<ol class="steps">
<li>$\angle B = 90^\circ - 60^\circ = 30^\circ$.</li>
<li>$AC$ katet $B$ uchi qarshisida yotadi, ya'ni $30^\circ$ li burchak qarshisida.</li>
<li>Demak, $AB = 2 \cdot AC = 2 \cdot 9 = 18$ (sm).</li>
</ol>
<p><b>Javob:</b> $AB = 18$ sm.</p></div>
<div class="box ex"><b>9-misol.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AB = 20$. $CD$ — balandlik. $AD$ va $DB$ ni toping.
<ol class="steps">
<li>$\angle B = 30^\circ$, demak, $AC = AB : 2 = 10$.</li>
<li>$ACD$ uchburchakda $\angle ADC = 90^\circ$, $\angle ACD = 90^\circ - 60^\circ = 30^\circ$.</li>
<li>$AD$ katet $30^\circ$ li $\angle ACD$ qarshisida, $AC$ esa shu uchburchakning gipotenuzasi: $AD = AC : 2 = 5$.</li>
<li>$DB = AB - AD = 20 - 5 = 15$.</li>
</ol>
<p><b>Javob:</b> $AD = 5$, $DB = 15$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ixtiyoriy katetni gipotenuzaning yarmi deb olish. Faqat <b>$30^\circ$ li burchak qarshisidagi</b> katet gipotenuzaning yarmiga teng! $30^\circ$ li burchakka yopishgan katet (u $60^\circ$ qarshisida) yarmidan uzunroq. Shuning uchun har doim avval "$30^\circ$ qayerda, uning qarshisida qaysi tomon?" deb so'rang.</div>

<h3>3-xossa: katet gipotenuzaning yarmi bo'lsa, burchak 30°</h3>
<p>Ko'p teoremalar singari 2-xossaning ham <b>teskari</b> tasdig'i o'rinli: endi uzunlik haqidagi ma'lumotdan burchakni topamiz.</p>
<div class="box rule"><b>Qoida (3-xossa).</b> Agar to'g'ri burchakli uchburchakning bir kateti gipotenuzaning yarmiga teng bo'lsa, bu katet qarshisidagi burchak $30^\circ$ ga teng.</div>
<p><b>Isbot g'oyasi.</b> $ABC$ uchburchakda $\angle C = 90^\circ$ va $AC = \dfrac{AB}{2}$ bo'lsin. Yana $AC$ ning davomiga $CD = AC$ ni qo'yamiz. Yuqoridagidek $\triangle ACB = \triangle DCB$ (TBT), demak, $BD = BA$. Endi $AD = 2 \cdot AC = AB$. Shunday qilib, $AB = BD = AD$ — $ABD$ uchburchak teng tomonli, uning barcha burchaklari $60^\circ$. $BC$ esa $\angle ABD$ ni teng ikkiga bo'ladi (teng uchburchaklarning mos burchaklari), shuning uchun $\angle ABC = 60^\circ : 2 = 30^\circ$.</p>
<div class="box ex"><b>10-misol.</b> To'g'ri burchakli uchburchakning gipotenuzasi 14 ga, katetlaridan biri 7 ga teng. Uchburchakning burchaklarini toping.
<ol class="steps">
<li>$7 = 14 : 2$ — katet gipotenuzaning yarmiga teng.</li>
<li>3-xossaga ko'ra, bu katet qarshisidagi burchak $30^\circ$.</li>
<li>Ikkinchi o'tkir burchak: $90^\circ - 30^\circ = 60^\circ$.</li>
</ol>
<p><b>Javob:</b> $30^\circ$, $60^\circ$, $90^\circ$.</p></div>
<div class="box ex"><b>11-misol.</b> Uchburchak burchaklari $1 : 2 : 3$ nisbatda, eng katta tomoni 24 sm. Eng kichik tomonini toping.
<ol class="steps">
<li>Burchaklar: $x + 2x + 3x = 180^\circ$, $x = 30^\circ$. Demak, burchaklar $30^\circ$, $60^\circ$, $90^\circ$.</li>
<li>Uchburchak to'g'ri burchakli; eng katta tomoni — gipotenuza, 24 sm.</li>
<li>Eng kichik tomon — $30^\circ$ li burchak qarshisidagi katet: $24 : 2 = 12$ (sm).</li>
</ol>
<p><b>Javob:</b> 12 sm.</p></div>
<div class="box ex"><b>12-misol.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $A$ uchidagi tashqi burchak $120^\circ$, $AC + AB = 18$ sm. Gipotenuzani toping.
<ol class="steps">
<li>Ichki $\angle A = 180^\circ - 120^\circ = 60^\circ$, demak, $\angle B = 30^\circ$.</li>
<li>$AC$ katet $30^\circ$ li $\angle B$ qarshisida: $AB = 2 \cdot AC$.</li>
<li>$AC + 2 \cdot AC = 18$, $3 \cdot AC = 18$, $AC = 6$ sm.</li>
<li>$AB = 2 \cdot 6 = 12$ sm.</li>
</ol>
<p><b>Javob:</b> gipotenuza 12 sm.</p></div>

<h3>Tenglik alomatlari: to'g'ri burchakli uchburchakka ikkita element yetarli</h3>
<p>Ikki uchburchakning tengligini aniqlash uchun odatda uchta element kerak: TBT, BTB yoki TTT. To'g'ri burchakli uchburchaklarda bitta element — to'g'ri burchak — doim "bepul" teng: $\angle C = \angle C_1 = 90^\circ$. Shuning uchun yana <b>ikkita</b> mos elementning (kamida bittasi tomon) tengligi kifoya. Belgilashda <b>K</b> — katet, <b>G</b> — gipotenuza, <b>B</b> — o'tkir burchak.</p>
<table class="tbl">
<tr><th>Alomat</th><th>Nima teng bo'lishi kerak</th><th>Qayerdan kelib chiqadi</th></tr>
<tr><td><b>KK</b></td><td>ikkala katet</td><td>TBT: ikki tomon va ular orasidagi $90^\circ$</td></tr>
<tr><td><b>KB</b></td><td>bitta katet va unga yopishgan o'tkir burchak</td><td>BTB: katet va unga yopishgan ikki burchak ($90^\circ$ va o'tkir)</td></tr>
<tr><td><b>GB</b></td><td>gipotenuza va bitta o'tkir burchak</td><td>ikkinchi o'tkir burchak $90^\circ - \alpha$ ham teng, so'ng BTB</td></tr>
<tr><td><b>GK</b></td><td>gipotenuza va bitta katet</td><td>alohida isbotlanadi (pastda)</td></tr>
</table>
<p>Eslatma: katet va unga <b>qarshi</b> yotgan o'tkir burchak teng bo'lsa ham uchburchaklar teng. Haqiqatan, unda ikkinchi o'tkir burchaklar ham teng ($90^\circ$ dan ayirmalar), ular esa shu katetga yopishgan — KB alomatiga keldik.</p>
<p><b>GK alomatining isboti.</b> $ABC$ va $A_1B_1C_1$ uchburchaklarda $\angle C = \angle C_1 = 90^\circ$, $AB = A_1B_1$, $BC = B_1C_1$ bo'lsin. Ikkinchi uchburchakni birinchisiga shunday "yopishtiramiz"ki, $B_1C_1$ katet $BC$ bilan ustma-ust tushsin, $A_1$ esa $A$ ga nisbatan qarama-qarshi tomonda yotsin.</p>
<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="GK alomati isboti: ikki uchburchak umumiy BC katet bo'ylab yopishtirilganda teng yonli ABA1 uchburchak hosil bo'ladi">
<polygon points="80,200 200,40 320,200" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="40" x2="200" y2="200" stroke="var(--red)" stroke-width="3"/>
<path d="M200,182 H218 V200" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M200,182 H182 V200" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="132" y1="114" x2="148" y2="126" stroke="var(--blue2)" stroke-width="3"/>
<line x1="252" y1="126" x2="268" y2="114" stroke="var(--blue2)" stroke-width="3"/>
<text x="200" y="28" fill="currentColor" font-size="16" text-anchor="middle">B (B₁)</text>
<text x="66" y="214" fill="currentColor" font-size="16" text-anchor="middle">A</text>
<text x="334" y="214" fill="currentColor" font-size="16" text-anchor="middle">A₁</text>
<text x="200" y="224" fill="currentColor" font-size="16" text-anchor="middle">C (C₁)</text>
</svg><figcaption>$A$, $C$, $A_1$ bir to'g'ri chiziqda; $BA = BA_1$ — teng yonli uchburchak.</figcaption></figure>
<ol>
<li>$\angle ACB$ va $\angle A_1CB$ — ikkalasi $90^\circ$, yig'indisi $180^\circ$ — yoyiq burchak. Demak, $A$, $C$, $A_1$ nuqtalar bir to'g'ri chiziqda yotadi.</li>
<li>$BA = B_1A_1$ — demak, $ABA_1$ teng yonli uchburchak, $BC$ esa uning asosiga tushirilgan balandlik.</li>
<li>Teng yonli uchburchakda asosga tushirilgan balandlik bissektrisa ham bo'ladi: $\angle ABC = \angle A_1BC$.</li>
<li>Endi $\triangle ABC$ va $\triangle A_1B_1C_1$ da ikki tomon va ular orasidagi burchak teng ($AB = A_1B_1$, $BC = B_1C_1$, $\angle ABC = \angle A_1B_1C_1$) — TBT alomatiga ko'ra ular teng.</li>
</ol>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Ikkala o'tkir burchagi teng bo'lsa, to'g'ri burchakli uchburchaklar teng" — <b>noto'g'ri</b>! Burchaklari $30^\circ$, $60^\circ$, $90^\circ$ bo'lgan kichik chizmachilik uchburchagi va katta sinf uchburchagi bir xil shaklda, lekin o'lchami har xil. Kamida bitta tomon teng bo'lishi shart.</div>
<div class="box ex"><b>13-misol.</b> $ABC$ va $A_1B_1C_1$ uchburchaklarda $\angle C = \angle C_1 = 90^\circ$, $AB = A_1B_1$, $\angle A = \angle A_1 = 40^\circ$. Uchburchaklar tengmi? $\angle B_1$ ni toping.
<ol class="steps">
<li>Gipotenuzalar teng va bittadan o'tkir burchak teng — <b>GB</b> alomati: $\triangle ABC = \triangle A_1B_1C_1$.</li>
<li>$\angle B_1 = 90^\circ - \angle A_1 = 90^\circ - 40^\circ = 50^\circ$.</li>
</ol>
<p><b>Javob:</b> teng (GB alomati); $\angle B_1 = 50^\circ$.</p></div>
<div class="box ex"><b>14-misol.</b> Teng yonli $ABC$ uchburchakda $AB = BC$ va $BD$ — $AC$ asosga tushirilgan balandlik. $AD = DC$ ekanini isbotlang.
<ol class="steps">
<li>$ABD$ va $CBD$ — to'g'ri burchakli uchburchaklar ($\angle ADB = \angle CDB = 90^\circ$).</li>
<li>Gipotenuzalari teng: $AB = CB$; $BD$ katet umumiy.</li>
<li><b>GK</b> alomatiga ko'ra $\triangle ABD = \triangle CBD$, demak, $AD = CD$.</li>
</ol>
<p><b>Javob:</b> isbotlandi — teng yonli uchburchakda asosga tushirilgan balandlik asosni teng ikkiga bo'ladi.</p></div>

<h3>Hayotda: 30° qoidasi o'lchamay turib o'lchashga yordam beradi</h3>
<p>2-xossa amaliyotda juda qulay: agar biror qiya narsa yer bilan $30^\circ$ burchak hosil qilsa, uning uchi qancha balandda ekanini bilish uchun uzunligini 2 ga bo'lish kifoya. Balandlik — vertikal katet, qiya narsa — gipotenuza, $30^\circ$ li burchak esa yerdagi uchda.</p>
<div class="box ex"><b>15-misol.</b> Uzunligi 6 m bo'lgan narvon devorga suyab qo'yilgan va yer bilan $30^\circ$ burchak hosil qiladi. Narvonning yuqori uchi qanday balandlikda?
<ol class="steps">
<li>Devor yerga perpendikulyar: devor, yer va narvon to'g'ri burchakli uchburchak hosil qiladi.</li>
<li>Narvon — gipotenuza (6 m), balandlik — narvonning pastki uchidagi $30^\circ$ li burchak qarshisidagi katet.</li>
<li>Balandlik: $6 : 2 = 3$ (m).</li>
</ol>
<p><b>Javob:</b> 3 m.</p></div>
<div class="box ex"><b>16-misol.</b> Teng yonli uchburchakning uchidagi burchagi $120^\circ$, yon tomoni 10 sm. Asosga tushirilgan balandlikni toping. (Shunday shaklda ko'pincha uylarning tomi quriladi.)
<ol class="steps">
<li>Asosdagi burchaklar teng: $(180^\circ - 120^\circ) : 2 = 30^\circ$.</li>
<li>Balandlik uchburchakni ikkita to'g'ri burchakli uchburchakka ajratadi; ularning har birida yon tomon — gipotenuza (10 sm).</li>
<li>Balandlik asosdagi $30^\circ$ li burchak qarshisida yotadi: $10 : 2 = 5$ (sm).</li>
</ol>
<p><b>Javob:</b> 5 sm.</p></div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misrda yer o'lchovchilarni "arqon tortuvchilar" deb atashgan. Ular 12 ta teng bo'lakka tugun bilan bo'lingan arqonni 3, 4 va 5 bo'lakli tomonlar bo'yicha tortib, to'g'ri burchak hosil qilishgan — Nil toshqinidan keyin dalalar chegarasini shu usulda qayta tiklashgan. Bunday uchburchakning burchaklari esa $90^\circ$, taxminan $37^\circ$ va $53^\circ$ — ularning yig'indisi ham, albatta, $90^\circ$.</div>
<div class="box fact"><b>Hayotda.</b> Nogironlar aravachasi uchun pandus, eskalator, tepalikdan tushuvchi sirpanchiq, uchayotgan samolyot, bayroq ustuni tortqichi — hammasi to'g'ri burchakli uchburchak hosil qiladi. Qurilishchilar burchak to'g'ri ekanini "go'niya" (to'g'ri burchakli chizg'ich) bilan tekshiradi.</div>

<h3>Murakkabroq masalalar: bir nechta xossani birga qo'llash</h3>
<div class="box ex"><b>17-misol.</b> $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AL$ — $A$ burchakning bissektrisasi ($L$ nuqta $BC$ da), $BC = 18$ sm. $CL$ va $AL$ ni toping.
<ol class="steps">
<li>$\angle B = 30^\circ$; bissektrisa $\angle A$ ni teng ikkiga bo'ladi: $\angle CAL = \angle LAB = 30^\circ$.</li>
<li>$ALB$ uchburchakda $\angle LAB = \angle B = 30^\circ$ — u teng yonli: $AL = LB$.</li>
<li>$ACL$ to'g'ri burchakli uchburchakda $CL$ katet $30^\circ$ li $\angle CAL$ qarshisida: $CL = AL : 2$, ya'ni $AL = 2 \cdot CL$.</li>
<li>$BC = CL + LB = CL + 2 \cdot CL = 3 \cdot CL = 18$, demak, $CL = 6$ sm, $AL = 12$ sm.</li>
</ol>
<p><b>Javob:</b> $CL = 6$ sm, $AL = 12$ sm.</p></div>
<div class="box ex"><b>18-misol.</b> To'g'ri burchakli $ABC$ uchburchakda ($\angle C = 90^\circ$) $\angle A = 40^\circ$. $C$ uchidan $CD$ balandlik va $CL$ bissektrisa o'tkazilgan. Ular orasidagi $\angle DCL$ ni toping.
<ol class="steps">
<li>Bissektrisa to'g'ri burchakni teng ikkiga bo'ladi: $\angle ACL = 45^\circ$.</li>
<li>$ACD$ uchburchakda: $\angle ACD = 90^\circ - 40^\circ = 50^\circ$.</li>
<li>$\angle DCL = \angle ACD - \angle ACL = 50^\circ - 45^\circ = 5^\circ$.</li>
</ol>
<p><b>Javob:</b> $5^\circ$.</p></div>

<h3>Xulosa</h3>
<ul>
<li>To'g'ri burchakli uchburchakda bitta burchak $90^\circ$, qolgan ikkitasi o'tkir. To'g'ri burchak qarshisidagi tomon — <b>gipotenuza</b> (eng uzun tomon), qolgan ikkitasi — <b>katetlar</b>.</li>
<li><b>1-xossa:</b> $\angle A + \angle B = 90^\circ$; teng yonli to'g'ri burchakli uchburchakda o'tkir burchaklar $45^\circ$ dan.</li>
<li>Katetlar — balandliklar; gipotenuzaga tushirilgan $CD$ balandlik uchun $\angle ACD = \angle B$, $\angle BCD = \angle A$.</li>
<li><b>2-xossa:</b> $30^\circ$ li burchak qarshisidagi katet gipotenuzaning yarmiga teng.</li>
<li><b>3-xossa:</b> katet gipotenuzaning yarmiga teng bo'lsa, uning qarshisidagi burchak $30^\circ$.</li>
<li>Tenglik alomatlari: <b>KK</b>, <b>KB</b>, <b>GB</b>, <b>GK</b>. Faqat burchaklarning tengligi yetarli emas.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`$PQR$ uchburchakda $\angle R = 90^\circ$. Uning gipotenuzasi va katetlarini yozing. Qaysi tomon uzunroq: $PQ$ yoki $QR$?`,
      steps: String.raw`<ol class="steps"><li>To'g'ri burchak $R$ uchida. Uning qarshisidagi tomon ($R$ harfi qatnashmagan) — $PQ$, bu gipotenuza.</li><li>$R$ uchidan chiquvchi tomonlar $RP$ va $RQ$ — katetlar.</li><li>Gipotenuza har bir katetdan uzun: $PQ \gt QR$.</li></ol>`,
      a: String.raw`Gipotenuza $PQ$; katetlar $PR$ va $QR$; $PQ$ uzunroq.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning bitta o'tkir burchagi a) $78^\circ$; b) $43^\circ$. Uchinchi burchagini toping.`,
      steps: String.raw`<ol class="steps"><li>Bitta burchak $90^\circ$, o'tkir burchaklar yig'indisi $90^\circ$.</li><li>a) $90^\circ - 78^\circ = 12^\circ$.</li><li>b) $90^\circ - 43^\circ = 47^\circ$.</li></ol>`,
      a: String.raw`a) $12^\circ$; b) $47^\circ$.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklari $4 : 5$ nisbatda. Ularni toping.`,
      steps: String.raw`<ol class="steps"><li>Burchaklar $4x$ va $5x$: $4x + 5x = 90^\circ$.</li><li>$9x = 90^\circ$, $x = 10^\circ$.</li><li>$4x = 40^\circ$, $5x = 50^\circ$.</li></ol>`,
      a: String.raw`$40^\circ$ va $50^\circ$.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakda $\angle C = 90^\circ$, $\angle B = 58^\circ$, $CD$ — gipotenuzaga tushirilgan balandlik. $\angle ACD$ va $\angle BCD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle A = 90^\circ - 58^\circ = 32^\circ$.</li><li>$ACD$ uchburchakda $\angle ADC = 90^\circ$: $\angle ACD = 90^\circ - 32^\circ = 58^\circ$.</li><li>$\angle BCD = 90^\circ - 58^\circ = 32^\circ$.</li></ol>`,
      a: String.raw`$\angle ACD = 58^\circ$, $\angle BCD = 32^\circ$.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklaridan biri $30^\circ$, gipotenuzasi 34 ga teng. Burchaklarni va katetlardan birini toping.`,
      steps: String.raw`<ol class="steps"><li>Burchaklar: $90^\circ$, $30^\circ$, $90^\circ - 30^\circ = 60^\circ$.</li><li>$30^\circ$ qarshisidagi katet: $34 : 2 = 17$.</li></ol>`,
      a: String.raw`$30^\circ$, $60^\circ$, $90^\circ$; katet 17.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning gipotenuzasi 14 ga, katetlaridan biri 7 ga teng. Uchburchakning burchaklarini toping.`,
      steps: String.raw`<ol class="steps"><li>$7 = 14 : 2$ — katet gipotenuzaning yarmi.</li><li>3-xossa: bu katet qarshisidagi burchak $30^\circ$.</li><li>Ikkinchi o'tkir burchak $90^\circ - 30^\circ = 60^\circ$.</li></ol>`,
      a: String.raw`$30^\circ$, $60^\circ$, $90^\circ$.`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AB = 20$, $CD$ — balandlik. $AD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle B = 30^\circ$, demak, $AC = 20 : 2 = 10$.</li><li>$ACD$ uchburchakda $\angle ADC = 90^\circ$, $\angle ACD = 90^\circ - 60^\circ = 30^\circ$.</li><li>$AD$ katet $30^\circ$ li burchak qarshisida, gipotenuza $AC = 10$: $AD = 5$.</li></ol>`,
      a: String.raw`$AD = 5$ (shuningdek $DB = 15$).`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $A$ uchidagi tashqi burchak $120^\circ$, $AC + AB = 18$ sm. Gipotenuzani toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle A = 180^\circ - 120^\circ = 60^\circ$, $\angle B = 30^\circ$.</li><li>$AC$ katet $\angle B$ qarshisida: $AB = 2 \cdot AC$.</li><li>$AC + 2AC = 18$, $AC = 6$, $AB = 12$.</li></ol>`,
      a: String.raw`$AB = 12$ sm.`
    },
    {
      q: String.raw`$ABC$ va $A_1B_1C_1$ uchburchaklarda $\angle C = \angle C_1 = 90^\circ$, $AC = A_1C_1$, $\angle A = \angle A_1 = 37^\circ$. Uchburchaklar qaysi alomat bo'yicha teng? $\angle B_1$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$AC$ katet va unga yopishgan $\angle A$ teng — <b>KB</b> alomati.</li><li>$\angle B_1 = \angle B = 90^\circ - 37^\circ = 53^\circ$.</li></ol>`,
      a: String.raw`KB alomati; $\angle B_1 = 53^\circ$.`
    },
    {
      q: String.raw`Teng yonli uchburchakning uchidagi burchagi $120^\circ$, yon tomoni 10 sm. Asosga tushirilgan balandlikni toping.`,
      steps: String.raw`<ol class="steps"><li>Asosdagi burchaklar: $(180^\circ - 120^\circ) : 2 = 30^\circ$.</li><li>Balandlik bilan hosil bo'lgan to'g'ri burchakli uchburchakda gipotenuza — yon tomon, 10 sm.</li><li>Balandlik $30^\circ$ qarshisida: $10 : 2 = 5$ sm.</li></ol>`,
      a: String.raw`5 sm.`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AL$ — bissektrisa ($L \in BC$), $BC = 18$ sm. $CL$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle CAL = \angle LAB = 30^\circ = \angle B$, shuning uchun $ALB$ teng yonli: $AL = LB$.</li><li>$ACL$ da $CL$ katet $30^\circ$ qarshisida: $AL = 2 \cdot CL$.</li><li>$BC = CL + 2CL = 3CL = 18$, $CL = 6$.</li></ol>`,
      a: String.raw`$CL = 6$ sm.`
    }
  ],
  homework: [
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 31^\circ$. $\angle B$ ni toping (gradusda, faqat son yozing).`, a: ["59"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir o'tkir burchagi $64^\circ$. Ikkinchi o'tkir burchagini toping (gradusda).`, a: ["26"] },
    { q: String.raw`Teng yonli to'g'ri burchakli uchburchakning o'tkir burchagini toping (gradusda).`, a: ["45"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir o'tkir burchagi $17{,}5^\circ$. Ikkinchi o'tkir burchagini toping (gradusda, o'nli kasr bilan, masalan 12,5).`, a: ["72.5", "72,5"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir o'tkir burchagi ikkinchisidan 4 marta katta. Kichik o'tkir burchakni toping (gradusda).`, a: ["18"] },
    { q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklari ayirmasi $20^\circ$. Katta o'tkir burchakni toping (gradusda).`, a: ["55"] },
    { q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklari $7 : 8$ nisbatda. Katta o'tkir burchakni toping (gradusda).`, a: ["48"] },
    { q: String.raw`Uchburchakning ikki burchagi $44^\circ$ va $45^\circ$. Bu uchburchak to'g'ri burchaklimi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir burchagi o'tmas bo'lishi mumkinmi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"] },
    { q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklaridan biri $30^\circ$, gipotenuzasi 34 sm. $30^\circ$ li burchak qarshisidagi katetni toping (sm da).`, a: ["17"] },
    { q: String.raw`To'g'ri burchakli uchburchakda $30^\circ$ li burchak qarshisidagi katet 9 sm. Gipotenuzani toping (sm da).`, a: ["18"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AB = 20$ sm. $AC$ ni toping (sm da).`, a: ["10"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 60^\circ$, $BC = 7{,}5$ sm. Gipotenuza $AB$ ni toping (sm da).`, a: ["15"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$ va $\angle A = 2 \cdot \angle B$, gipotenuza $AB = 26$ sm. $AC$ katetni toping (sm da).`, a: ["13"], hint: String.raw`Avval o'tkir burchaklarni toping.` },
    { q: String.raw`To'g'ri burchakli uchburchakning gipotenuzasi 14 sm, bir kateti 7 sm. Uchburchakning kichik o'tkir burchagini toping (gradusda).`, a: ["30"] },
    { q: String.raw`To'g'ri burchakli uchburchakning gipotenuzasi 22 sm, bir kateti 11 sm. Uchburchakning katta o'tkir burchagini toping (gradusda).`, a: ["60"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 35^\circ$, $CD$ — gipotenuzaga tushirilgan balandlik. $\angle BCD$ ni toping (gradusda).`, a: ["35"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 62^\circ$, $CD$ — gipotenuzaga tushirilgan balandlik. $\angle ACD$ ni toping (gradusda).`, a: ["62"] },
    { q: String.raw`Ikki to'g'ri burchakli uchburchakning ikkala kateti mos ravishda teng. Ular qaysi alomat bo'yicha teng? Javobni KK, KB, GB yoki GK ko'rinishida yozing.`, a: ["kk"] },
    { q: String.raw`Ikki to'g'ri burchakli uchburchakning gipotenuzalari va bittadan kateti mos ravishda teng. Ular qaysi alomat bo'yicha teng? Javobni KK, KB, GB yoki GK ko'rinishida yozing.`, a: ["gk"] },
    { q: String.raw`Ikki to'g'ri burchakli uchburchakning gipotenuzalari va bittadan o'tkir burchagi mos ravishda teng. Ular qaysi alomat bo'yicha teng? Javobni KK, KB, GB yoki GK ko'rinishida yozing.`, a: ["gb"] },
    { q: String.raw`Ikki to'g'ri burchakli uchburchakning mos o'tkir burchaklari teng. Bu uchburchaklar albatta tengmi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 30^\circ$, $AC = 4$ sm, $CD$ — balandlik. $DB$ ni toping (sm da).`, a: ["6"], hint: String.raw`Avval $AB$ ni, so'ng $ACD$ uchburchakdan $AD$ ni toping.` },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $B$ uchidagi tashqi burchak $150^\circ$, gipotenuza $AB = 24$ sm. $AC$ ni toping (sm da).`, a: ["12"] },
    { q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $A$ uchidagi tashqi burchak $120^\circ$, $AC + AB = 27$ sm. Gipotenuzani toping (sm da).`, a: ["18"] },
    { q: String.raw`To'g'ri burchakli uchburchakning bir burchagi $60^\circ$, gipotenuzasi bilan kichik katetining ayirmasi 6 sm. Gipotenuzani toping (sm da).`, a: ["12"] },
    { q: String.raw`Uzunligi 6 m bo'lgan narvon devorga suyab qo'yilgan va yer bilan $30^\circ$ burchak hosil qiladi. Narvonning yuqori uchi yerdan qanday balandlikda (m da)?`, a: ["3"] },
    { q: String.raw`Aravachalar uchun pandus yer bilan $30^\circ$ burchak hosil qiladi, uning uzunligi 8 m. Pandus qanday balandlikka ko'taradi (m da)?`, a: ["4"] },
    { q: String.raw`Varrak ipining uzunligi 60 m, ip taranglashgan va yer bilan $30^\circ$ burchak hosil qiladi. Ipni ushlab turgan qo'l balandligini hisobga olmasak, varrak qanday balandlikda uchmoqda (m da)?`, a: ["30"] },
    { q: String.raw`Tog' yo'li gorizont bilan $30^\circ$ burchak hosil qiladi. Sayyoh shu yo'l bo'ylab 800 m yurdi. U necha metr balandlikka ko'tarildi?`, a: ["400"] },
    { q: String.raw`Samolyot uchish yo'lagidan yer bilan $30^\circ$ burchak ostida to'g'ri chiziq bo'ylab ko'tarildi va 6 km uchdi. U qanday balandlikka chiqdi (km da)?`, a: ["3"] },
    { q: String.raw`Bo'ron daraxtni sindirdi: sinig'an yuqori qismi uchi bilan yerga tegdi va yer bilan $30^\circ$ burchak hosil qildi (to'nka tik qoldi). Sinig'an qismning uzunligi 10 m. Daraxtning sinishdan oldingi balandligini toping (m da).`, a: ["15"], hint: String.raw`To'nka — $30^\circ$ li burchak qarshisidagi katet, sinig'an qism — gipotenuza.` },
    { q: String.raw`Chodir ustunining balandligi 2,5 m. Ustun uchidan yerga tortilgan arqon yer bilan $30^\circ$ burchak hosil qiladi. Arqon uzunligini toping (m da).`, a: ["5"] },
    { q: String.raw`Uy tomining kesimi teng yonli uchburchak, uning uchidagi burchagi $120^\circ$, qiya tomoni (yon tomoni) 6 m. Tom balandligini (uchidan asosgacha bo'lgan masofani) toping (m da).`, a: ["3"] },
    { q: String.raw`Ko'targich kranning strelasi (uzunligi 16 m) yer bilan $60^\circ$ burchak hosil qiladi va pastki uchi yerda. Strelaning yuqori uchi pastki uchidan gorizontal bo'yicha qancha uzoqlikda (m da)?`, a: ["8"], hint: String.raw`Strelaning yuqori uchidagi burchak nechaga teng?` },
    { q: String.raw`Chizmachilik uchburchagining burchaklari $30^\circ$, $60^\circ$ va $90^\circ$, eng uzun tomoni 18 sm. Eng qisqa tomonini toping (sm da).`, a: ["9"] },
    { q: String.raw`★ $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AL$ — $A$ burchakning bissektrisasi ($L$ nuqta $BC$ da), $BC = 24$ sm. $CL$ ni toping (sm da).`, a: ["8"], hint: String.raw`$ALB$ uchburchak qanday uchburchak?` },
    { q: String.raw`★ Teng yonli uchburchakning asosidagi burchaklari $15^\circ$ dan, yon tomoni 14 sm. Asosning bir uchidan yon tomon davomiga tushirilgan balandlikni toping (sm da).`, a: ["7"], hint: String.raw`Uchidagi tashqi burchakni toping.` },
    { q: String.raw`★ To'g'ri burchakli uchburchakda ($\angle C = 90^\circ$) $\angle A = 40^\circ$. $C$ uchidan o'tkazilgan balandlik va bissektrisa orasidagi burchakni toping (gradusda).`, a: ["5"] },
    { q: String.raw`★ $ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 30^\circ$, $CD$ — balandlik, $AD = 3$ sm. Gipotenuza $AB$ ni toping (sm da).`, a: ["12"] }
  ],
  test: [
    {
      q: String.raw`To'g'ri burchakli uchburchakning gipotenuzasi deb qaysi tomonga aytiladi?`,
      o: [String.raw`Eng qisqa tomonga`, String.raw`To'g'ri burchak qarshisidagi tomonga`, String.raw`To'g'ri burchakka yopishgan tomonga`, String.raw`$30^\circ$ li burchak qarshisidagi tomonga`],
      c: 1,
      e: String.raw`Gipotenuza — to'g'ri burchak qarshisidagi tomon, u eng uzun tomon. To'g'ri burchakka yopishgan tomonlar — katetlar.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning bir o'tkir burchagi $40^\circ$. Ikkinchi o'tkir burchagi nechaga teng?`,
      o: [String.raw`$140^\circ$`, String.raw`$40^\circ$`, String.raw`$60^\circ$`, String.raw`$50^\circ$`],
      c: 3,
      e: String.raw`O'tkir burchaklar yig'indisi $90^\circ$: $90^\circ - 40^\circ = 50^\circ$. $140^\circ$ — to'g'ri burchakni unutib $180^\circ$ dan ayirish xatosi.`
    },
    {
      q: String.raw`Quyidagi uchlik qaysi biri to'g'ri burchakli uchburchakning burchaklari bo'la oladi?`,
      o: [String.raw`$90^\circ, 35^\circ, 55^\circ$`, String.raw`$90^\circ, 90^\circ, 0^\circ$`, String.raw`$90^\circ, 40^\circ, 60^\circ$`, String.raw`$90^\circ, 100^\circ, -10^\circ$`],
      c: 0,
      e: String.raw`$35^\circ + 55^\circ = 90^\circ$ va yig'indi $180^\circ$. Uchburchakda ikkita to'g'ri yoki o'tmas burchak bo'lmaydi; $90 + 40 + 60 = 190 \ne 180$.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning bir burchagi $30^\circ$, gipotenuzasi 30 sm. $30^\circ$ li burchak qarshisidagi katet nechaga teng?`,
      o: [String.raw`60 sm`, String.raw`10 sm`, String.raw`15 sm`, String.raw`30 sm`],
      c: 2,
      e: String.raw`2-xossa: $30^\circ$ qarshisidagi katet gipotenuzaning yarmi, $30 : 2 = 15$ sm.`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle A = 60^\circ$, $AC = 8$ sm. Gipotenuza $AB$ nechaga teng?`,
      o: [String.raw`4 sm`, String.raw`16 sm`, String.raw`12 sm`, String.raw`8 sm`],
      c: 1,
      e: String.raw`$\angle B = 30^\circ$, $AC$ katet $\angle B$ qarshisida: $AB = 2 \cdot 8 = 16$ sm.`
    },
    {
      q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklari $1 : 5$ nisbatda. Ular qanday?`,
      o: [String.raw`$30^\circ$ va $150^\circ$`, String.raw`$18^\circ$ va $90^\circ$`, String.raw`$20^\circ$ va $70^\circ$`, String.raw`$15^\circ$ va $75^\circ$`],
      c: 3,
      e: String.raw`$x + 5x = 90^\circ$, $x = 15^\circ$; burchaklar $15^\circ$ va $75^\circ$.`
    },
    {
      q: String.raw`Ikki to'g'ri burchakli uchburchakda gipotenuzalar va bittadan katet mos ravishda teng. Bu qaysi alomat?`,
      o: [String.raw`KK`, String.raw`KB`, String.raw`GK`, String.raw`Uchburchaklar teng bo'lmasligi mumkin`],
      c: 2,
      e: String.raw`Gipotenuza va katet bo'yicha — GK alomati, uchburchaklar albatta teng.`
    },
    {
      q: String.raw`$ABC$ uchburchakda $\angle C = 90^\circ$, $\angle B = 30^\circ$, $CD$ — balandlik, $AD = 5$ sm. $DB$ nechaga teng?`,
      o: [String.raw`15 sm`, String.raw`10 sm`, String.raw`20 sm`, String.raw`5 sm`],
      c: 0,
      e: String.raw`$\angle ACD = \angle B = 30^\circ$, demak, $AC = 2 \cdot AD = 10$; $AB = 2 \cdot AC = 20$; $DB = 20 - 5 = 15$ sm.`
    },
    {
      q: String.raw`Eskalator yer bilan $30^\circ$ burchak hosil qiladi, uning uzunligi 24 m. Eskalator odamni qanday balandlikka ko'taradi?`,
      o: [String.raw`48 m`, String.raw`8 m`, String.raw`24 m`, String.raw`12 m`],
      c: 3,
      e: String.raw`Eskalator — gipotenuza, balandlik — $30^\circ$ qarshisidagi katet: $24 : 2 = 12$ m.`
    },
    {
      q: String.raw`Uy tomining kesimi teng yonli uchburchak, uchidagi burchagi $120^\circ$, tom balandligi 2,5 m. Tomning qiya tomoni (yon tomoni) qancha?`,
      o: [String.raw`1,25 m`, String.raw`5 m`, String.raw`2,5 m`, String.raw`7,5 m`],
      c: 1,
      e: String.raw`Asosdagi burchaklar $30^\circ$; balandlik $30^\circ$ qarshisidagi katet, yon tomon — gipotenuza: $2 \cdot 2{,}5 = 5$ m.`
    }
  ],
  sources: [
    "Geometriya: umumiy o'rta ta'lim maktablari uchun darslik (G7) — 19-mavzu \"To'g'ri burchakli uchburchaklar\": 19.1 xossalar, 19.2 tenglik alomatlari (131–134-betlar).",
    "A. V. Pogorelov. \"Geometriya\" (7–9). Moskva: Prosveshcheniye — to'g'ri burchakli uchburchak va uning tenglik alomatlari.",
    "L. S. Atanasyan va boshq. \"Geometriya 7–9\". Moskva: Prosveshcheniye — 30° li burchak qarshisidagi katet xossasi.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — uchburchaklar tengligi va burchaklar yig'indisi haqidagi tasdiqlar.",
    "Encyclopaedia Britannica: \"Right triangle\", \"Hypotenuse\" maqolalari."
  ]
};
