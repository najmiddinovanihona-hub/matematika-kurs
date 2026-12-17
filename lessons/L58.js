// 58-dars: Uchburchak turlari va elementlari
export default {
  n: 58,
  title: "Uchburchak turlari va elementlari",
  book: "G7, 72",
  goals: [
    "Bu darsdan keyin siz siniq chiziq, yopiq siniq chiziq va ko'pburchakni farqlay olasiz.",
    "Bu darsdan keyin siz uchburchakning uchlari, tomonlari va burchaklarini to'g'ri belgilab, qaysi tomon qaysi burchak qarshisida yotishini ayta olasiz.",
    "Bu darsdan keyin siz uchburchak perimetrini topasiz va uchburchaklarni tomonlariga hamda burchaklariga ko'ra turlarga ajrata olasiz.",
    "Bu darsdan keyin siz uchburchakning medianasi, bissektrisasi va balandligini farqlab, ularni chizmada ko'rsata olasiz.",
    "Bu darsdan keyin siz perimetr, mediana va bissektrisaga doir hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Uchburchak — eng sodda ko'pburchak va eng mustahkam shakl</h3>
<p>Temir yo'l ko'prigiga, baland kranga yoki elektr uzatish minorasiga diqqat bilan qarang: ularning temir panjaralari deyarli butunlay <b>uchburchaklardan</b> tuzilgan. Uy tomining yog'och "fermasi", velosiped ramasi, hatto oddiy javon tagidagi qiya tirgak ham uchburchak hosil qiladi. Nega muhandislar aynan shu shaklni tanlashadi?</p>
<p>Oddiy tajriba qilib ko'ring. To'rtta tayoqchani uchlaridan mixcha (yoki plastilin) bilan ulab, to'rtburchak yasang. Uni ozgina bossangiz, shakl osongina "qiyshayib" ketadi — burchaklari o'zgaradi. Endi uchta tayoqchadan uchburchak yasang. Uni qanchalik bossangiz ham, tayoqchalar sinmaguncha shakl o'zgarmaydi! Uchta tomon uzunligi berilsa, uchburchakning shakli to'liq aniqlanadi. Shu sababli uchburchak — <b>bikr</b> (qattiq, o'zgarmas) shakl, to'rtburchak esa bikr emas.</p>
<div class="box fact"><b>Hayotda.</b> Darvozaning yog'och tabaqasi vaqt o'tib qiyshayib qolmasligi uchun ustalar unga qiya taxta qoqishadi. Shu taxta tabaqani ikkita uchburchakka bo'ladi — va darvoza endi "cho'kmaydi".</div>
<p>Bugungi darsdan boshlab biz yangi bosqich — <b>uchburchaklar va parallel chiziqlar</b> bilan shug'ullanamiz. Avval geometriya asoslarida nuqta, kesma, nur, burchak va ularni o'lchashni o'rgangan edik. Endi shu "g'ishtchalardan" birinchi muhim shaklni — uchburchakni quramiz. Bu darsda uchburchakning "tilini" o'rganamiz: uning qismlari qanday nomlanadi, qanday turlari bor va uning ichida qanday muhim kesmalar o'tkaziladi. Keyingi darslarda shu atamalarsiz bir qadam ham yurib bo'lmaydi.</p>

<h3>Siniq chiziq — uchma-uch ulangan kesmalar zanjiri</h3>
<p>Uchburchakka kelishdan oldin undan ham umumiyroq tushuncha bilan tanishamiz. Qog'ozga qalamni ko'tarmasdan bir nechta kesmani ketma-ket chizing: birinchi kesma tugagan joydan ikkinchisi boshlanadi, ikkinchisi tugagan joydan uchinchisi va hokazo. Hosil bo'lgan shakl "zigzag"ga o'xshaydi.</p>
<div class="box def"><b>Ta'rif.</b> Ketma-ket kelgan har ikkitasi bir to'g'ri chiziqda yotmaydigan $A_1A_2$, $A_2A_3$, ..., $A_{n-1}A_n$ kesmalardan tashkil topgan shakl <b>siniq chiziq</b> deyiladi. $A_1, A_2, \ldots, A_n$ nuqtalar siniq chiziqning <b>uchlari</b>, kesmalar esa uning <b>bo'g'inlari</b> (tomonlari) deyiladi.</div>
<p>Siniq chiziq uchlarini ketma-ket yozib nomlanadi: masalan, ABCDE siniq chiziqning uchlari A, B, C, D, E, bo'g'inlari esa AB, BC, CD, DE. Ta'rifdagi "ketma-ket kelgan ikki bo'g'in bir to'g'ri chiziqda yotmasin" sharti muhim: agar AB va BC bitta to'g'ri chiziqda yotsa, ular aslida bitta AC kesmani tashkil qiladi va B nuqta "sinish" joyi bo'lmay qoladi.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Chapda ochiq siniq chiziq ABCDE, o'rtada beshburchak, o'ngda o'zini kesuvchi yopiq siniq chiziq"><polyline points="25,150 65,60 110,140 150,55 188,125" fill="none" stroke="var(--blue2)" stroke-width="3"/><circle cx="25" cy="150" r="3.5" fill="currentColor"/><text x="25" y="168" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><circle cx="65" cy="60" r="3.5" fill="currentColor"/><text x="65" y="44" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><circle cx="110" cy="140" r="3.5" fill="currentColor"/><text x="110" y="158" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><circle cx="150" cy="55" r="3.5" fill="currentColor"/><text x="150" y="39" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >D</text><circle cx="188" cy="125" r="3.5" fill="currentColor"/><text x="188" y="143" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >E</text><text x="105" y="205" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="15">a) siniq chiziq ABCDE</text><polygon points="250,130 300,55 370,70 390,145 320,170" fill="var(--soft)" stroke="var(--blue2)" stroke-width="3"/><circle cx="250" cy="130" r="3.5" fill="currentColor"/><text x="233.36" y="133.5" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><circle cx="300" cy="55" r="3.5" fill="currentColor"/><text x="293.14" y="39.44" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><circle cx="370" cy="70" r="3.5" fill="currentColor"/><text x="382.02" y="57.98" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><circle cx="390" cy="145" r="3.5" fill="currentColor"/><text x="405.3" y="152.41" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >D</text><circle cx="320" cy="170" r="3.5" fill="currentColor"/><text x="318.19" y="186.9" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >E</text><text x="320" y="205" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="15">b) ko'pburchak ABCDE</text><polygon points="450,60 570,150 570,60 450,150" fill="none" stroke="var(--red)" stroke-width="3"/><circle cx="450" cy="60" r="3.5" fill="currentColor"/><text x="436" y="50" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><circle cx="570" cy="150" r="3.5" fill="currentColor"/><text x="584" y="162" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><circle cx="570" cy="60" r="3.5" fill="currentColor"/><text x="584" y="50" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><circle cx="450" cy="150" r="3.5" fill="currentColor"/><text x="436" y="162" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >D</text><text x="510" y="190" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="15">c) o'zini kesadi —</text><text x="510" y="208" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="15">ko'pburchak emas</text></svg><figcaption>a) ochiq siniq chiziq: 5 ta uch, 4 ta bo'g'in; b) yopiq siniq chiziq — beshburchak; c) o'zini kesib o'tuvchi yopiq siniq chiziq ko'pburchak hisoblanmaydi.</figcaption></figure>
<p>Siniq chiziqning <b>uzunligi</b> — uning barcha bo'g'inlari uzunliklarining yig'indisi. Yopiq bo'lmagan siniq chiziqda bo'g'inlar soni uchlar sonidan bitta kam: 5 ta uch — 4 ta bo'g'in. Xuddi panjaraning ustunlari va ular orasidagi oraliqlar kabi.</p>
<div class="box ex"><b>1-misol.</b> ABCDE siniq chiziqda $AB = 3$ sm, $BC = 5$ sm, $CD = 4$ sm, $DE = 6$ sm. Siniq chiziqning uzunligini va bo'g'inlari sonini toping.<ol class="steps"><li>Uzunlik — bo'g'inlar yig'indisi: $3 + 5 + 4 + 6 = 18$ sm.</li><li>Uchlari: A, B, C, D, E — 5 ta. Siniq chiziq yopiq emas, shuning uchun bo'g'inlar $5 - 1 = 4$ ta.</li></ol><p><b>Javob:</b> 18 sm; 4 ta bo'g'in.</p></div>

<h3>Yopiq siniq chiziq va ko'pburchak</h3>
<p>Agar siniq chiziqning oxirgi uchi birinchi uchi bilan ustma-ust tushsa, u "yopilib" qoladi.</p>
<div class="box def"><b>Ta'rif.</b> Boshlang'ich va oxirgi uchlari ustma-ust tushadigan siniq chiziq <b>yopiq siniq chiziq</b> deyiladi. O'z-o'zini kesmaydigan yopiq siniq chiziq <b>ko'pburchak</b> deyiladi.</div>
<p>Yopiq siniq chiziqda bo'g'inlar soni uchlar soniga teng: oxirgi bo'g'in oxirgi uchni birinchi uch bilan tutashtiradi. Ko'pburchaklar tomonlari (yoki uchlari) soniga qarab nomlanadi: <b>uchburchak</b> (3 ta), <b>to'rtburchak</b> (4 ta), <b>beshburchak</b> (5 ta), <b>oltiburchak</b> (6 ta), umumiy holda <b>n-burchak</b>. n-burchakning n ta uchi, n ta tomoni va n ta burchagi bor.</p>
<p>Har qanday ko'pburchak tekislikni ikki qismga ajratadi. Ko'pburchak bilan chegaralangan <b>chekli</b> qism uning <b>ichki sohasi</b>, qolgan <b>cheksiz</b> qism esa <b>tashqi sohasi</b> deyiladi. Ichki sohadagi nuqtadan tashqi sohadagi nuqtaga ko'pburchakni kesib o'tmasdan borib bo'lmaydi — xuddi devor bilan o'ralgan hovlidan devordan o'tmay chiqib bo'lmaganidek.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Sakkiz" raqamiga yoki kapalak shakliga o'xshab o'zini kesib o'tgan yopiq siniq chiziqni ham ko'pburchak deb atash. Bunday chiziq yopiq, lekin <b>ko'pburchak emas</b>, chunki ta'rifda "o'z-o'zini kesmaydigan" sharti bor.</div>

<h3>Uchburchak: uchta nuqta va ularni tutashtiruvchi uchta kesma</h3>
<p>Eng kam tomonli ko'pburchak — uchburchak. Ikki tomonli ko'pburchak bo'lmaydi: ikki kesma tekislikning hech qanday qismini o'rab ololmaydi.</p>
<div class="box def"><b>Ta'rif.</b> Bir to'g'ri chiziqda yotmagan uchta nuqta va ularni juft-jufti bilan tutashtiruvchi uchta kesmadan iborat shakl <b>uchburchak</b> deyiladi. Nuqtalar uchburchakning <b>uchlari</b>, kesmalar esa uning <b>tomonlari</b> deyiladi.</div>
<p>"Bir to'g'ri chiziqda yotmagan" sharti juda muhim. Agar A, B, C nuqtalar bitta to'g'ri chiziqda yotsa, AB, BC va AC kesmalar shu to'g'ri chiziq ustida bir-birining ustiga tushadi — hech qanday soha o'ralmaydi, uchburchak hosil bo'lmaydi.</p>
<p>"Uchburchak" so'zi o'rniga ko'pincha $\triangle$ belgisi ishlatiladi: $\triangle ABC$ yozuvi "ABC uchburchak" deb o'qiladi. Uchlarni istalgan tartibda yozish mumkin: $\triangle ABC$, $\triangle BCA$, $\triangle CAB$ — bitta uchburchak.</p>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="ABC uchburchak: uchlari A, B, C; tomonlari AB, BC, AC; burchaklari belgilangan"><polygon points="70,250 190,60 450,250" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M88.16,221.25 A34 34 0 0 1 104,250" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M173.98,85.36 A30 30 0 0 0 214.22,77.7" fill="none" stroke="var(--blue2)" stroke-width="3"/><path d="M404,250 A46 46 0 0 1 412.86,222.86" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="5 4"/><text x="119.04" y="222.97" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="16" font-weight="700">∠A</text><text x="199.73" y="111.08" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">∠B</text><text x="379.65" y="227.04" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="16" font-weight="700">∠C</text><circle cx="70" cy="250" r="3.5" fill="currentColor"/><text x="51.3" y="257.1" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><circle cx="190" cy="60" r="3.5" fill="currentColor"/><text x="183.09" y="41.23" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><circle cx="450" cy="250" r="3.5" fill="currentColor"/><text x="469.17" y="255.69" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="111.4" y="143.25" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16">AB</text><text x="332.98" y="137.24" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16">BC</text><text x="260" y="270" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16">AC</text></svg><figcaption>$\triangle ABC$: uchlari A, B, C; tomonlari AB, BC, AC; burchaklari $\angle A$, $\angle B$, $\angle C$.</figcaption></figure>
<p>Uchburchakning uchta <b>burchagi</b> bor: $\angle BAC$, $\angle ABC$, $\angle ACB$. Har bir burchakning uchi — uchburchakning uchi, tomonlari esa shu uchdan chiquvchi ikki tomon. Qisqalik uchun ular $\angle A$, $\angle B$, $\angle C$ deb ham yoziladi. Ba'zan aniqlik uchun ularni <b>ichki burchaklar</b> deb atashadi.</p>
<div class="box def"><b>Ta'rif.</b> Uchburchakning uchta tomoni va uchta burchagi uning <b>asosiy elementlari</b> deyiladi. Demak, uchburchakning 6 ta asosiy elementi bor.</div>
<p>Tomonlar va burchaklarning o'zaro joylashuvi haqida gapirganda quyidagi iboralar ishlatiladi (rasmga qarang):</p>
<ul>
<li>$\angle A$ — AB va AC tomonlar <b>orasidagi</b> burchak;</li>
<li>AB va AC tomonlar $\angle A$ ga <b>yopishgan</b>;</li>
<li>BC tomon $\angle A$ ning <b>qarshisida</b> yotadi (BC tomonning uchlari orasida A harfi yo'q!).</li>
</ul>
<table class="tbl"><tr><th>Burchak</th><th>Yopishgan tomonlar</th><th>Qarshisidagi tomon</th></tr><tr><td>$\angle A$</td><td>AB, AC</td><td>BC</td></tr><tr><td>$\angle B$</td><td>AB, BC</td><td>AC</td></tr><tr><td>$\angle C$</td><td>AC, BC</td><td>AB</td></tr></table>
<div class="box tip"><b>Eslab qoling.</b> Burchak qarshisidagi tomonni topishning "sehrli" usuli: uchburchakning uch harfidan shu burchakning harfini o'chiring — qolgan ikki harf qarshi tomonni beradi. $\triangle ABC$ da $\angle B$ ni o'chirsak, A va C qoladi: $\angle B$ qarshisida AC yotadi. Ko'pincha tomon uzunliklari ham qarshidagi burchak harfining kichigi bilan belgilanadi: $a = BC$, $b = AC$, $c = AB$.</div>
<div class="box ex"><b>2-misol.</b> PQR uchburchak berilgan. Chizmaga qaramasdan javob bering: a) $\angle P$ qarshisida qaysi tomon yotadi? b) PQ tomonga qaysi burchaklar yopishgan? c) PQ va QR tomonlar orasida qaysi burchak bor? d) PR tomon qaysi burchak qarshisida?<ol class="steps"><li>a) P harfini o'chiramiz: QR qoladi.</li><li>b) PQ tomonning uchlari P va Q — unga $\angle P$ va $\angle Q$ yopishgan.</li><li>c) PQ va QR tomonlarning umumiy uchi — Q, demak ular orasida $\angle Q$.</li><li>d) PR tomonda Q harfi yo'q — u $\angle Q$ qarshisida.</li></ol><p><b>Javob:</b> a) QR; b) $\angle P$ va $\angle Q$; c) $\angle Q$; d) $\angle Q$.</p></div>

<h3>Perimetr — uchala tomon uzunliklarining yig'indisi</h3>
<div class="box def"><b>Ta'rif.</b> Uchburchak uchala tomoni uzunliklarining yig'indisi uning <b>perimetri</b> deyiladi va $P$ harfi bilan belgilanadi: $$P = AB + BC + AC.$$</div>
<p>"Perimetr" so'zi yunoncha <i>peri</i> — "atrofida" va <i>metreo</i> — "o'lchayman" so'zlaridan olingan: shaklning atrofini o'lchash. Uchburchak shaklidagi gulzor atrofiga qancha panjara kerakligini, bayroqcha chetiga qancha lenta ketishini bilish uchun aynan perimetr hisoblanadi.</p>
<div class="box ex"><b>3-misol.</b> Uchburchakning tomonlari 2,3 dm, 4,6 dm va 5,3 dm. Perimetrini toping.<ol class="steps"><li>Birliklar bir xil (dm), to'g'ridan-to'g'ri qo'shamiz.</li><li>$P = 2{,}3 + 4{,}6 + 5{,}3 = 12{,}2$ dm.</li></ol><p><b>Javob:</b> 12,2 dm.</p></div>
<div class="box ex"><b>4-misol.</b> Uchburchakning tomonlari 25 mm, 64,6 mm va 5 sm. Perimetrini millimetrlarda toping.<ol class="steps"><li>Birliklar har xil! Avval hammasini millimetrga o'tkazamiz: $5$ sm $= 50$ mm.</li><li>$P = 25 + 64{,}6 + 50 = 139{,}6$ mm.</li></ol><p><b>Javob:</b> 139,6 mm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Har xil birlikdagi sonlarni to'g'ridan-to'g'ri qo'shish: $25 + 64{,}6 + 5 = 94{,}6$ — bu noto'g'ri! Qo'shishdan oldin barcha tomonlarni <b>bitta birlikka</b> keltiring. Eslatma: 1 sm = 10 mm, 1 dm = 10 sm = 100 mm, 1 m = 10 dm.</div>

<h3>Tomonlariga ko'ra: teng tomonli, teng yonli va turli tomonli</h3>
<p>Uchburchaklarni tomonlari uzunliklarini solishtirib uch turga ajratamiz.</p>
<div class="box def"><b>Ta'rif.</b> Uchala tomoni teng uchburchak <b>teng tomonli</b> uchburchak deyiladi. Kamida ikkita tomoni teng uchburchak <b>teng yonli</b> uchburchak deyiladi. Hamma tomonlari har xil uzunlikda bo'lgan uchburchak <b>turli tomonli</b> uchburchak deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 670 240" role="img" aria-label="Uchta uchburchak: teng tomonli, teng yonli va turli tomonli; teng tomonlar bir xil chiziqcha bilan belgilangan"><polygon points="40,200 180,200 110,78.76" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M110,207 L110,193" stroke="var(--red)" stroke-width="3"/><path d="M151.06,135.88 L138.94,142.88" stroke="var(--red)" stroke-width="3"/><path d="M68.94,135.88 L81.06,142.88" stroke="var(--red)" stroke-width="3"/><polygon points="255,200 375,200 315,62.52" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M351.42,128.46 L338.58,134.06" stroke="var(--red)" stroke-width="3"/><path d="M278.58,128.46 L291.42,134.06" stroke="var(--red)" stroke-width="3"/><polygon points="450,200 630,200 495,75" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M540,207 L540,193" stroke="var(--blue2)" stroke-width="3"/><path d="M569.46,134.4 L559.95,144.67 M565.05,130.33 L555.54,140.6" stroke="var(--blue2)" stroke-width="3"/><path d="M467.95,129.48 L481.12,134.23 M465.91,135.13 L479.09,139.87 M463.88,140.77 L477.05,145.52" stroke="var(--blue2)" stroke-width="3"/><text x="110" y="225" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">teng tomonli</text><text x="315" y="225" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">teng yonli</text><text x="540" y="225" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">turli tomonli</text><text x="315" y="188" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14">asos</text></svg><figcaption>Chizmada teng kesmalar bir xil sondagi chiziqchalar bilan belgilanadi. Turli tomonli uchburchakda chiziqchalar soni har xil — tomonlar ham har xil.</figcaption></figure>
<p>Teng yonli uchburchakning teng tomonlari <b>yon tomonlar</b>, uchinchi tomoni <b>asos</b> deyiladi. Yon tomonlar tutashgan uch — <b>uchburchak uchi</b>, yon tomonlar orasidagi burchak — <b>uchidagi burchak</b>, asosga yopishgan ikki burchak esa <b>asosdagi burchaklar</b> deyiladi. Bu atamalar keyingi darslarda teng yonli uchburchak xossalarini o'rganganda kerak bo'ladi.</p>
<div class="box tip"><b>Eslab qoling.</b> Teng tomonli uchburchak — teng yonli uchburchakning xususiy holi: unda istalgan ikki tomonni "yon tomon" deb olish mumkin. Shuning uchun "har qanday teng tomonli uchburchak teng yonli" degan gap to'g'ri, teskarisi esa — yo'q.</div>
<p>Turlar perimetrni hisoblashni ham osonlashtiradi. Tomoni $a$ bo'lgan teng tomonli uchburchakda $P = 3a$. Yon tomoni $b$, asosi $c$ bo'lgan teng yonli uchburchakda $P = 2b + c$.</p>
<div class="box ex"><b>5-misol.</b> Teng yonli uchburchakning perimetri 40 sm, asosi 12 sm. Yon tomonini toping.<ol class="steps"><li>Ikkala yon tomon yig'indisi: $40 - 12 = 28$ sm.</li><li>Yon tomonlar teng: $28 : 2 = 14$ sm.</li><li>Tekshiramiz: $14 + 14 + 12 = 40$ ✓.</li></ol><p><b>Javob:</b> 14 sm.</p></div>
<div class="box ex"><b>6-misol.</b> Uchburchakning perimetri 72 sm, tomonlari uzunliklari $3 : 4 : 5$ kabi nisbatda. Tomonlarini toping va turini aniqlang.<ol class="steps"><li>Tomonlarni $3x$, $4x$, $5x$ deb belgilaymiz: $3x + 4x + 5x = 72$, $12x = 72$, $x = 6$.</li><li>Tomonlar: $3 \cdot 6 = 18$ sm, $4 \cdot 6 = 24$ sm, $5 \cdot 6 = 30$ sm.</li><li>Hamma tomonlari har xil — turli tomonli. (Uni chizib, burchaklarini transportir bilan o'lchasangiz, eng katta burchagi $90^\circ$ chiqadi.)</li></ol><p><b>Javob:</b> 18 sm, 24 sm, 30 sm; turli tomonli.</p></div>

<h3>Burchaklariga ko'ra: o'tkir, to'g'ri va o'tmas burchakli</h3>
<p>Endi uchburchaklarni burchaklariga qarab ajratamiz. Eslatma: o'tkir burchak $90^\circ$ dan kichik, to'g'ri burchak $90^\circ$ ga teng, o'tmas burchak esa $90^\circ$ dan katta, lekin $180^\circ$ dan kichik.</p>
<div class="box def"><b>Ta'rif.</b> Uchala burchagi o'tkir bo'lgan uchburchak <b>o'tkir burchakli</b>, bitta burchagi to'g'ri bo'lgan uchburchak <b>to'g'ri burchakli</b>, bitta burchagi o'tmas bo'lgan uchburchak <b>o'tmas burchakli</b> uchburchak deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 680 240" role="img" aria-label="Uchta uchburchak: burchaklari 70, 60, 50 gradus; 90, 55, 35 gradus; 120, 35, 25 gradus"><polygon points="20,200 74.46,50.38 200,200" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M28.21,177.45 A24 24 0 0 1 44,200" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="54.4" y="175.91" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">70°</text><path d="M176,200 A24 24 0 0 1 184.57,181.61" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="160.12" y="181.4" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">50°</text><path d="M66.93,71.06 A22 22 0 0 0 88.6,67.24" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="81.75" y="91.74" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">60°</text><polygon points="250,200 250,80.96 420,200" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M250,184 L266,184 L266,200" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M390,200 A30 30 0 0 1 395.43,182.79" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="370.41" y="184.36" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">35°</text><path d="M250,102.96 A22 22 0 0 0 268.02,93.58" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="269.39" y="118.22" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">55°</text><polygon points="450,200 533.95,141.22 660,200" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M519.2,151.54 A18 18 0 0 0 550.26,148.83" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="536.91" y="175.09" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="14" font-weight="700">120°</text><path d="M474.57,182.79 A30 30 0 0 1 480,200" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="499.59" y="184.36" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">35°</text><path d="M626,200 A34 34 0 0 1 629.19,185.63" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="603.37" y="187.45" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="14" font-weight="700">25°</text><text x="110" y="228" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">o'tkir burchakli</text><text x="335" y="228" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">to'g'ri burchakli</text><text x="555" y="228" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">o'tmas burchakli</text></svg><figcaption>Chapdan: o'tkir burchakli ($70^\circ$, $60^\circ$, $50^\circ$), to'g'ri burchakli ($90^\circ$, $55^\circ$, $35^\circ$), o'tmas burchakli ($120^\circ$, $35^\circ$, $25^\circ$) uchburchaklar. To'g'ri burchak kvadratcha bilan belgilanadi.</figcaption></figure>
<p>Nega ta'rifda "<b>bitta</b> burchagi to'g'ri", "<b>bitta</b> burchagi o'tmas" deyilgan? Chunki uchburchakda ikkita to'g'ri yoki ikkita o'tmas burchak bo'lishi mumkin emas. Buni ikki xil tushunish mumkin.</p>
<ul>
<li>Shakllardagi noma'lum burchaklarni topgan darsimizdan bilamizki, har qanday uchburchak burchaklarining yig'indisi $180^\circ$ ga teng (buni bu bosqichda alohida darsda isbotlaymiz). Ikkita to'g'ri burchakning o'zi $90^\circ + 90^\circ = 180^\circ$ — uchinchi burchakka joy qolmaydi.</li>
<li>Perpendikulyar to'g'ri chiziqlar darsidan bilamizki, bitta to'g'ri chiziqqa perpendikulyar ikki to'g'ri chiziq kesishmaydi. Agar AC tomonning ikkala uchida to'g'ri burchak bo'lsa, ikkala yon tomon "tepaga" parallel ketadi va hech qachon uchrashmaydi — uchinchi uch hosil bo'lmaydi.</li>
</ul>
<p>Demak, har qanday uchburchakning <b>kamida ikkita</b> burchagi o'tkir bo'ladi. Uchburchak turini aniqlash uchun eng katta burchagiga qarash kifoya: u o'tkir bo'lsa — o'tkir burchakli, $90^\circ$ bo'lsa — to'g'ri burchakli, $90^\circ$ dan katta bo'lsa — o'tmas burchakli.</p>
<p>To'g'ri burchakli uchburchak tomonlarining maxsus nomlari bor: to'g'ri burchakka yopishgan ikki tomon <b>katetlar</b>, to'g'ri burchak qarshisidagi tomon esa <b>gipotenuza</b> deyiladi. Bu uchburchakni bosqichning keyingi darslaridan birida batafsil o'rganamiz.</p>
<div class="box ex"><b>7-misol.</b> ABC uchburchakda $\angle A = 35^\circ$, $\angle B = 55^\circ$. $\angle C$ ni toping va uchburchak turini aniqlang.<ol class="steps"><li>Burchaklar yig'indisi $180^\circ$: $\angle C = 180^\circ - (35^\circ + 55^\circ) = 180^\circ - 90^\circ = 90^\circ$.</li><li>Bitta burchagi to'g'ri — uchburchak to'g'ri burchakli. Uning gipotenuzasi $\angle C$ qarshisidagi AB tomon.</li></ol><p><b>Javob:</b> $\angle C = 90^\circ$; to'g'ri burchakli uchburchak.</p></div>
<p>Ikki xil tasnif bir-biriga xalal bermaydi: bitta uchburchak bir vaqtda ham tomonlariga, ham burchaklariga ko'ra nomlanadi. Masalan, "to'g'ri burchakli teng yonli uchburchak" ($90^\circ$, $45^\circ$, $45^\circ$) yoki "o'tmas burchakli turli tomonli uchburchak". Teng tomonli uchburchakning esa har bir burchagi $60^\circ$ — u doim o'tkir burchakli.</p>
<table class="tbl"><tr><th>Burchaklari</th><th>Eng katta burchak</th><th>Turi</th></tr><tr><td>$50^\circ$, $60^\circ$, $70^\circ$</td><td>$70^\circ$ — o'tkir</td><td>o'tkir burchakli</td></tr><tr><td>$30^\circ$, $60^\circ$, $90^\circ$</td><td>$90^\circ$ — to'g'ri</td><td>to'g'ri burchakli</td></tr><tr><td>$20^\circ$, $38^\circ$, $122^\circ$</td><td>$122^\circ$ — o'tmas</td><td>o'tmas burchakli</td></tr></table>

<h3>Mediana — uchni qarshi tomonning o'rtasi bilan tutashtiruvchi kesma</h3>
<p>Endi uchburchak ichida o'tkaziladigan uchta muhim kesma bilan tanishamiz. Ularning uchalasi ham uchburchak uchidan chiqadi va qarshi tomonga (yoki uning davomiga) boradi, lekin har biri o'z "vazifasini" bajaradi.</p>
<div class="box def"><b>Ta'rif.</b> Uchburchak uchini shu uch qarshisidagi tomonning o'rtasi bilan tutashtiruvchi kesma uchburchakning <b>medianasi</b> deyiladi.</div>
<p>ABC uchburchakda AC tomonning o'rtasini M deb belgilaylik: $AM = MC$. U holda BM kesma — mediana. Bu haqda "B uchdan chiqqan mediana" yoki "AC tomonga tushirilgan mediana" deyiladi. Mediana qarshi tomonni <b>teng ikkiga</b> bo'ladi: agar $AC = 14$ sm bo'lsa, $AM = MC = 7$ sm. Lotincha <i>medianus</i> — "o'rtadagi" degani.</p>
<figure class="fig"><svg viewBox="0 0 680 245" role="img" aria-label="Bir xil uchburchakda B uchidan: BM mediana, BL bissektrisa va BH balandlik"><polygon points="15,190 85,45 205,190" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="85" y1="45" x2="110" y2="190" stroke="var(--red)" stroke-width="3"/><path d="M62.5,197 L62.5,183 M157.5,197 L157.5,183" stroke="var(--red)" stroke-width="2.5"/><circle cx="110" cy="190" r="3.5" fill="currentColor"/><text x="1.03" y="197.79" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><text x="82.28" y="29.23" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><text x="219.49" y="196.78" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="110" y="208" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >M</text><text x="110" y="232" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="16" font-weight="700">BM — mediana</text><polygon points="245,190 315,45 435,190" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="315" y1="45" x2="332.6" y2="190" stroke="var(--blue2)" stroke-width="3"/><path d="M303.7,68.41 A26 26 0 0 0 318.13,70.81" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><path d="M318.86,76.77 A32 32 0 0 0 335.4,69.65" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><circle cx="332.6" cy="190" r="3.5" fill="currentColor"/><text x="231.03" y="197.79" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><text x="312.28" y="29.23" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><text x="449.49" y="196.78" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="332.6" y="208" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >L</text><text x="340" y="232" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">BL — bissektrisa</text><polygon points="475,190 545,45 665,190" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="545" y1="45" x2="545" y2="190" stroke="var(--red)" stroke-width="3" stroke-dasharray="7 4"/><path d="M545,178 L557,178 L557,190" fill="none" stroke="var(--red)" stroke-width="2.5"/><circle cx="545" cy="190" r="3.5" fill="currentColor"/><text x="461.03" y="197.79" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><text x="542.28" y="29.23" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><text x="679.49" y="196.78" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="545" y="208" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >H</text><text x="570" y="232" text-anchor="middle" dominant-baseline="middle" fill="var(--red)" font-size="16" font-weight="700">BH — balandlik</text></svg><figcaption>Bitta uchburchakda B uchidan o'tkazilgan uchta kesma: mediana BM qarshi tomonni teng ikkiga, bissektrisa BL burchakni teng ikkiga bo'ladi, balandlik BH esa AC ga perpendikulyar. Turli tomonli uchburchakda ular uch xil kesma.</figcaption></figure>

<h3>Bissektrisa — burchakni teng ikkiga bo'luvchi kesma</h3>
<p>Burchak bissektrisasi bilan avval tanishgan edik: bu burchak uchidan chiqib, uni teng ikkiga bo'luvchi <b>nur</b>. Uchburchakda bu nurning faqat ichki sohada yotgan bo'lagi olinadi.</p>
<div class="box def"><b>Ta'rif.</b> Uchburchak burchagi bissektrisasining uchburchak ichida yotgan kesmasi uchburchakning <b>bissektrisasi</b> deyiladi.</div>
<p>ABC uchburchakda $\angle B$ ning bissektrisasi AC tomonni L nuqtada kesib o'tsin. U holda BL — uchburchakning bissektrisasi va $\angle ABL = \angle LBC = \frac{1}{2}\angle ABC$. Masalan, $\angle ABC = 84^\circ$ bo'lsa, $\angle ABL = \angle LBC = 42^\circ$.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bissektrisa qarshi tomonni ham teng ikkiga bo'ladi deb o'ylash. Yo'q! Bissektrisa <b>burchakni</b> teng ikkiga bo'ladi, qarshi tomonni esa (umuman olganda) teng bo'lmagan qismlarga bo'ladi. Tomonni teng ikkiga bo'luvchi kesma — mediana. Yuqoridagi rasmda L nuqta M nuqtadan boshqa joyda turibdi.</div>
<div class="box tip"><b>Eslab qoling.</b> Burchak bissektrisasi — <b>nur</b> (cheksiz), uchburchak bissektrisasi — <b>kesma</b> (uchdan qarshi tomongacha). Umumiy tomoni: ikkalasi ham burchakni teng ikkiga bo'ladi.</div>

<h3>Balandlik — uchdan qarshi tomon yotgan to'g'ri chiziqqa perpendikulyar</h3>
<div class="box def"><b>Ta'rif.</b> Uchburchak uchidan shu uch qarshisidagi tomon yotgan to'g'ri chiziqqa tushirilgan perpendikulyar uchburchakning <b>balandligi</b> deyiladi.</div>
<p>B uchdan AC to'g'ri chizig'iga perpendikulyar tushiramiz, uning asosi H bo'lsin. BH — balandlik, $BH \perp AC$ va $\angle BHA = \angle BHC = 90^\circ$. Perpendikulyar va og'malar darsidan bilamizki, nuqtadan to'g'ri chiziqqacha bo'lgan eng qisqa yo'l — perpendikulyar. Shuning uchun balandlik B uchning AC to'g'ri chizig'igacha bo'lgan <b>masofasini</b> ko'rsatadi: uchburchakning "bo'yi" shu.</p>
<p>Ta'rifda "tomonga" emas, "tomon <b>yotgan to'g'ri chiziqqa</b>" deyilgani bejiz emas. O'tmas burchakli uchburchakda o'tkir burchaklar uchidan tushirilgan balandliklar qarshi tomonga emas, uning <b>davomiga</b> tushadi va uchburchakdan <b>tashqarida</b> yotadi.</p>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="O'tmas burchakli ABC uchburchak: BH2 balandlik ichkarida, AH1 va CH3 balandliklar tomonlar davomiga tushadi va tashqarida yotadi"><polygon points="40,270 300,200 400,270" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><line x1="300" y1="200" x2="158.39" y2="100.87" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="300" y1="200" x2="375.67" y2="179.63" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="300" y1="200" x2="300" y2="270" stroke="var(--red)" stroke-width="3"/><line x1="40" y1="270" x2="158.39" y2="100.87" stroke="var(--blue2)" stroke-width="3"/><line x1="400" y1="270" x2="375.67" y2="179.63" stroke="var(--blue2)" stroke-width="3"/><path d="M300,259 L311,259 L311,270" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M152.08,109.88 L161.09,116.19 L167.4,107.18" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M378.53,190.25 L367.91,193.11 L365.05,182.49" fill="none" stroke="var(--blue2)" stroke-width="2"/><circle cx="158.39" cy="100.87" r="3.5" fill="currentColor"/><circle cx="300" cy="270" r="3.5" fill="currentColor"/><circle cx="375.67" cy="179.63" r="3.5" fill="currentColor"/><text x="26" y="280" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><text x="414" y="280" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="300" y="182" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><text x="300" y="288" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >H₂</text><text x="158.39" y="82.87" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >H₁</text><text x="391.67" y="169.63" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >H₃</text></svg><figcaption>O'tmas burchakli uchburchak ($\angle B$ — o'tmas): BH₂ balandlik ichkarida, AH₁ va CH₃ balandliklar esa BC va AB tomonlarning davomiga (punktir) tushadi va tashqarida yotadi.</figcaption></figure>
<p>To'g'ri burchakli uchburchakda vaziyat yana boshqacha: katetlar bir-biriga perpendikulyar, shuning uchun har bir katet boshqa katetga tushirilgan balandlik bo'lib qoladi. Masalan, $\angle C = 90^\circ$ bo'lsa, A uchidan BC ga tushirilgan balandlik — AC katetning o'zi.</p>
<table class="tbl"><tr><th>Kesma</th><th>Qayerga boradi</th><th>Nimani teng ikkiga bo'ladi</th><th>Doim ichkaridami?</th></tr><tr><td>Mediana</td><td>qarshi tomon o'rtasiga</td><td>qarshi tomonni</td><td>ha</td></tr><tr><td>Bissektrisa</td><td>qarshi tomonga</td><td>burchakni</td><td>ha</td></tr><tr><td>Balandlik</td><td>qarshi tomon to'g'ri chizig'iga, $90^\circ$ ostida</td><td>hech narsani (umuman olganda)</td><td>yo'q (o'tmas burchakli uchburchakda ikkitasi tashqarida)</td></tr></table>
<p>Uchburchakning uchta uchi bor, shuning uchun unda <b>uchtadan</b> mediana, bissektrisa va balandlik bor — jami 9 ta muhim kesma. Ularni belgilashda ko'pincha indekslar ishlatiladi: $AM_1$, $BM_2$, $CM_3$ — medianalar; $AL_1$, $BL_2$, $CL_3$ — bissektrisalar; $AH_1$, $BH_2$, $CH_3$ — balandliklar.</p>
<div class="box ex"><b>8-misol.</b> ABC uchburchakda BM — mediana, BL — bissektrisa. $AC = 17$ sm, $\angle ABC = 76^\circ$. AM va $\angle ABL$ ni toping.<ol class="steps"><li>Mediana AC ni teng ikkiga bo'ladi: $AM = 17 : 2 = 8{,}5$ sm.</li><li>Bissektrisa $\angle B$ ni teng ikkiga bo'ladi: $\angle ABL = 76^\circ : 2 = 38^\circ$.</li></ol><p><b>Javob:</b> $AM = 8{,}5$ sm, $\angle ABL = 38^\circ$.</p></div>

<h3>Geometrik tadqiqot: uchta kesma bitta nuqtada uchrashadi</h3>
<p>Darslikda kichik tadqiqot taklif qilinadi. Qog'ozga ixtiyoriy uchburchak chizing va uning uchala medianasini iloji boricha aniq o'tkazing. Nimani payqadingiz? Uchala mediana <b>bitta nuqtada</b> kesishadi! Tajribani boshqa uchburchaklarda takrorlang — natija o'zgarmaydi. Xuddi shunday, uchala bissektrisa ham bitta nuqtada kesishadi, uchala balandlik (yoki ularning davomlari) ham bitta nuqtada kesishadi.</p>
<p>Lekin bir nechta chizmada ko'rganimiz hali <b>teorema</b> emas — bu <b>faraz</b> (gipoteza). Chizmalarimiz aniq emas, uchburchaklar esa cheksiz ko'p; balki qaysidir uchburchakda kesishmas? Matematikada faraz faqat isbotlangandan keyin teorema bo'ladi. Bu farazlar haqiqatan ham to'g'ri va ular geometriya kursining keyingi bosqichlarida isbotlanadi. Medianalar kesishgan nuqta uchburchakning <b>og'irlik markazi</b> deb ham ataladi: kartondan qirqilgan uchburchakni shu nuqtasidan qalam uchiga qo'ysangiz, u muvozanatda turadi.</p>
<div class="box fact"><b>Qiziqarli fakt.</b> Mediana uchburchakni ikkita uchburchakka bo'ladi, ularning asoslari teng ($AM = MC$) va balandligi umumiy. Shuning uchun bu ikki bo'lakning yuzalari teng — mediana uchburchakni "teng yuzli" ikki bo'lakka ajratadi. Darslikdagi amaliy mashqda uchta bir xil uchburchakni medianalar bo'ylab qirqib, hosil bo'lgan 6 ta bo'lakdan yangi uchburchak yig'ish taklif qilinadi.</div>

<h3>Perimetr va ichki kesmalar: aqlli hisob</h3>
<p>Uchburchak ichida mediana, bissektrisa yoki balandlik o'tkazilsa, u ikkita kichik uchburchakka bo'linadi. Ularning perimetrlari bilan katta uchburchak perimetri orasida chiroyli bog'lanish bor: ikki kichik perimetrni qo'shsak, katta uchburchakning barcha tomonlari bir martadan, ichki kesma esa <b>ikki marta</b> qatnashadi (u ikkala bo'lakka ham tomon bo'ladi).</p>
<figure class="fig"><svg viewBox="0 0 480 275" role="img" aria-label="ABC uchburchak BH balandlik bilan ikkita uchburchakka bo'lingan: perimetrlari 18 va 24, butun uchburchak perimetri 36"><polygon points="40,230 204.71,161.37 204.71,230" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><polygon points="204.71,230 204.71,161.37 440,230" fill="none" stroke="currentColor" stroke-width="3"/><line x1="204.71" y1="161.37" x2="204.71" y2="230" stroke="var(--red)" stroke-width="3.5"/><path d="M204.71,219 L215.71,219 L215.71,230" fill="none" stroke="var(--red)" stroke-width="2"/><text x="26" y="238" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >A</text><text x="204.71" y="145.37" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >B</text><text x="454" y="238" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >C</text><text x="204.71" y="248" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="17" font-weight="700" >H</text><text x="120" y="258" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">P(ABH) = 18</text><text x="330" y="258" text-anchor="middle" dominant-baseline="middle" fill="var(--blue2)" font-size="16" font-weight="700">P(CBH) = 24</text><text x="240" y="30" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="16" font-weight="700">P(ABC) = 36</text></svg><figcaption>BH kesma ikkala kichik uchburchakning ham tomoni: $P(ABH) + P(CBH) = P(ABC) + 2 \cdot BH$.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> Perimetri 36 ga teng uchburchakning balandligi uni perimetrlari 18 va 24 ga teng uchburchaklarga ajratadi. Balandlikni toping.<ol class="steps"><li>Kichik perimetrlar yig'indisi: $18 + 24 = 42$.</li><li>Bu yig'indida katta uchburchak tomonlari bir marta (36), balandlik esa ikki marta qatnashgan: $42 = 36 + 2 \cdot BH$.</li><li>$2 \cdot BH = 42 - 36 = 6$, demak $BH = 3$.</li></ol><p><b>Javob:</b> 3.</p></div>
<div class="box ex"><b>10-misol.</b> ABC uchburchakda $AB = BC$, BD — mediana va $BD = 4$ sm. ABD uchburchakning perimetri 12 sm. ABC uchburchakning perimetrini toping.<ol class="steps"><li>$P(ABD) = AB + AD + BD = 12$, demak $AB + AD = 12 - 4 = 8$ sm.</li><li>Mediana bo'lgani uchun $DC = AD$, shart bo'yicha $BC = AB$.</li><li>$P(ABC) = AB + BC + AD + DC = 2 \cdot (AB + AD) = 2 \cdot 8 = 16$ sm.</li></ol><p><b>Javob:</b> 16 sm.</p></div>
<div class="box tip"><b>Eslab qoling.</b> BM mediana bo'lsa, ABM va CBM uchburchaklar perimetrlarining <b>ayirmasi</b> AB va BC tomonlarning ayirmasiga teng: BM umumiy, $AM = MC$ — ular qisqarib ketadi.</div>

<h3>Tarixdan va hayotdan</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon olimi Evklid (miloddan avvalgi III asr) o'zining mashhur "Negizlar" kitobining birinchi qismidayoq uchburchaklarni xuddi biz o'rgangandek ikki usulda tasniflagan: tomonlariga ko'ra (teng tomonli, teng yonli, turli tomonli) va burchaklariga ko'ra (to'g'ri burchakli, o'tmas burchakli, o'tkir burchakli). Bu tasnif ikki ming yildan ortiq vaqtdan beri o'zgarmay kelmoqda.</div>
<div class="box fact"><b>Hayotda.</b> Atlantika okeanida uchlari Florida yarim oroli, Bermuda orollari va Puerto-Riko orolida bo'lgan ulkan uchburchak shaklidagi hudud bor — u "Bermuda uchburchagi" deb ataladi. Darslikda aytilishicha, bu hudud u yerda kema va samolyotlar bilan sodir bo'lgan sirli hodisalar haqidagi rivoyatlar tufayli mashhur bo'lgan. Olimlar esa bu hududdagi halokatlar okeanning boshqa gavjum qismlaridagidan ko'p emasligini ta'kidlashadi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Qadimgi quruvchilar to'g'ri burchakni qanday yasaganlari haqida mashhur rivoyat bor: arqonga teng oraliqlarda 12 ta tugun bog'lab, undan tomonlari 3, 4 va 5 oraliqdan iborat uchburchak tortilgan. Shunday uchburchakning eng katta burchagi to'g'ri burchak bo'ladi — 6-misoldagi $18 : 24 : 30 = 3 : 4 : 5$ uchburchak ham shunday!</div>

<h3>Ko'p uchraydigan xatolar</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Mediana, bissektrisa va balandlikni chalkashtirish. Qisqa eslatma: <b>m</b>ediana — tomonning <b>o'rtasiga</b>; <b>b</b>issektrisa — <b>burchakni</b> teng bo'ladi; <b>b</b>alandlik — <b>to'g'ri burchak</b> ostida tushadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Balandlik har doim uchburchak ichida yotadi" deb o'ylash. O'tmas burchakli uchburchakda o'tkir burchaklar uchidan tushirilgan ikkita balandlik tashqarida yotadi, to'g'ri burchakli uchburchakda esa ikkita balandlik katetlar bilan ustma-ust tushadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Teng yonli uchburchak perimetrini hisoblashda yon tomonni bir marta qo'shish. Yon tomon <b>ikkita</b>: yon tomoni 10 sm, asosi 6 sm bo'lsa, $P = 10 + 10 + 6 = 26$ sm, 16 sm emas.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Qarshisidagi" va "yopishgan" so'zlarini almashtirish. $\angle A$ qarshisida — A harfi <b>yo'q</b> tomon (BC); $\angle A$ ga yopishgan — A harfi <b>bor</b> tomonlar (AB, AC).</div>

<h3>Xulosa</h3>
<ul>
<li>Siniq chiziq — uchma-uch ulangan kesmalar; uzunligi — bo'g'inlar yig'indisi. O'zini kesmaydigan yopiq siniq chiziq — ko'pburchak.</li>
<li>Uchburchak — bir to'g'ri chiziqda yotmagan uchta nuqta va ularni tutashtiruvchi uchta kesma. Asosiy elementlari: 3 ta tomon va 3 ta burchak.</li>
<li>Burchak qarshisidagi tomonda shu burchakning harfi bo'lmaydi: $\angle A$ qarshisida BC.</li>
<li>Perimetr: $P = AB + BC + AC$ (birliklar bir xil bo'lsin!). Teng tomonlida $P = 3a$, teng yonlida $P = 2 \cdot \text{yon} + \text{asos}$.</li>
<li>Tomonlariga ko'ra: teng tomonli, teng yonli, turli tomonli. Burchaklariga ko'ra: o'tkir, to'g'ri, o'tmas burchakli; turini eng katta burchak belgilaydi.</li>
<li>Mediana — uchdan qarshi tomon o'rtasiga; bissektrisa — burchakni teng ikkiga bo'ladi; balandlik — qarshi tomon to'g'ri chizig'iga perpendikulyar. Har biridan uchtadan bor.</li>
<li>Ichki kesma uchburchakni ikkiga bo'lsa: $P_1 + P_2 = P + 2 \cdot (\text{kesma})$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`DEF uchburchak berilgan. a) Uning tomonlari va burchaklarini yozing. b) $\angle E$ qarshisida qaysi tomon yotadi? c) DE va EF tomonlar orasida qaysi burchak bor?`,
      steps: String.raw`<ol class="steps"><li>a) Tomonlari: DE, EF, DF; burchaklari: $\angle D$, $\angle E$, $\angle F$.</li><li>b) E harfini o'chiramiz — D va F qoladi: $\angle E$ qarshisida DF.</li><li>c) DE va EF ning umumiy uchi — E: ular orasida $\angle E$ ($\angle DEF$).</li></ol>`,
      a: String.raw`b) DF; c) $\angle E$`
    },
    {
      q: String.raw`Uchburchak shaklidagi stol ustining tomonlari 2,3 dm, 4,6 dm va 5,3 dm. Uning perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>Birliklar bir xil — qo'shamiz: $P = 2{,}3 + 4{,}6 + 5{,}3$.</li><li>$2{,}3 + 4{,}6 = 6{,}9$; $6{,}9 + 5{,}3 = 12{,}2$.</li></ol>`,
      a: String.raw`12,2 dm`
    },
    {
      q: String.raw`Uchburchakning tomonlari 7,3 dm, 5,8 dm va 350 mm. Perimetrini detsimetrlarda toping.`,
      steps: String.raw`<ol class="steps"><li>350 mm ni detsimetrga o'tkazamiz: 1 dm = 100 mm, $350 : 100 = 3{,}5$ dm.</li><li>$P = 7{,}3 + 5{,}8 + 3{,}5 = 16{,}6$ dm.</li></ol>`,
      a: String.raw`16,6 dm`
    },
    {
      q: String.raw`Teng yonli uchburchakning perimetri 40 sm, asosi 12 sm. Yon tomonini toping.`,
      steps: String.raw`<ol class="steps"><li>Ikki yon tomon yig'indisi: $40 - 12 = 28$ sm.</li><li>Yon tomon: $28 : 2 = 14$ sm.</li><li>Tekshirish: $14 + 14 + 12 = 40$ ✓.</li></ol>`,
      a: String.raw`14 sm`
    },
    {
      q: String.raw`Uchburchak turini tomonlariga ko'ra aniqlang: a) 6 sm, 6 sm, 6 sm; b) 5 sm, 8 sm, 5 sm; c) 4 sm, 6 sm, 7 sm. Qaysi biri bir vaqtda ikki turga kiradi?`,
      steps: String.raw`<ol class="steps"><li>a) Uchala tomon teng — teng tomonli.</li><li>b) Ikki tomon teng (5 va 5) — teng yonli, asosi 8 sm.</li><li>c) Hamma tomonlar har xil — turli tomonli.</li><li>Teng tomonli uchburchak teng yonli ham hisoblanadi — a) ikki turga kiradi.</li></ol>`,
      a: String.raw`a) teng tomonli (u teng yonli ham); b) teng yonli; c) turli tomonli`
    },
    {
      q: String.raw`ABC uchburchakda $\angle A = 35^\circ$, $\angle B = 55^\circ$. $\angle C$ ni toping va uchburchakni burchaklariga ko'ra turini aniqlang. Gipotenuza qaysi tomon?`,
      steps: String.raw`<ol class="steps"><li>Burchaklar yig'indisi $180^\circ$: $\angle C = 180^\circ - 35^\circ - 55^\circ = 90^\circ$.</li><li>Bitta burchagi to'g'ri — to'g'ri burchakli uchburchak.</li><li>Gipotenuza to'g'ri burchak qarshisida: $\angle C$ qarshisida AB.</li></ol>`,
      a: String.raw`$\angle C = 90^\circ$; to'g'ri burchakli; gipotenuza AB`
    },
    {
      q: String.raw`ABC uchburchakda BM — mediana, BL — bissektrisa. $AC = 17$ sm, $\angle ABC = 76^\circ$. AM, MC va $\angle LBC$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Mediana AC ni teng ikkiga bo'ladi: $AM = MC = 17 : 2 = 8{,}5$ sm.</li><li>Bissektrisa $\angle B$ ni teng ikkiga bo'ladi: $\angle LBC = 76^\circ : 2 = 38^\circ$.</li></ol>`,
      a: String.raw`$AM = MC = 8{,}5$ sm; $\angle LBC = 38^\circ$`
    },
    {
      q: String.raw`Uchburchak perimetri 72 sm, tomonlari nisbati $3 : 4 : 5$. Tomonlarini toping.`,
      steps: String.raw`<ol class="steps"><li>Tomonlar $3x$, $4x$, $5x$: $12x = 72$, $x = 6$.</li><li>$3 \cdot 6 = 18$, $4 \cdot 6 = 24$, $5 \cdot 6 = 30$.</li><li>Tekshirish: $18 + 24 + 30 = 72$ ✓.</li></ol>`,
      a: String.raw`18 sm, 24 sm, 30 sm`
    },
    {
      q: String.raw`ABC uchburchakda $AB = BC$, BD — mediana, $BD = 4$ sm. ABD uchburchakning perimetri 12 sm. ABC uchburchakning perimetrini toping.`,
      steps: String.raw`<ol class="steps"><li>$AB + AD + BD = 12$, demak $AB + AD = 8$ sm.</li><li>$BC = AB$ (shart), $DC = AD$ (mediana).</li><li>$P(ABC) = AB + BC + AD + DC = 2 \cdot 8 = 16$ sm.</li></ol>`,
      a: String.raw`16 sm`
    },
    {
      q: String.raw`Perimetri 36 ga teng uchburchakning bissektrisasi uni perimetrlari 24 va 30 ga teng uchburchaklarga ajratadi. Shu bissektrisaning uzunligini toping.`,
      steps: String.raw`<ol class="steps"><li>Kichik perimetrlar yig'indisi: $24 + 30 = 54$.</li><li>Unda katta uchburchak tomonlari bir marta, bissektrisa ikki marta qatnashgan: $54 = 36 + 2 \cdot BL$.</li><li>$2 \cdot BL = 18$, $BL = 9$.</li></ol>`,
      a: String.raw`9`
    },
    {
      q: String.raw`ABC uchburchakning B uchidan AC tomonga ikkita kesma — BD va BE o'tkazildi (D va E nuqtalar AC tomonda, A, D, E, C tartibida). Chizmada jami nechta uchburchak bor?`,
      steps: String.raw`<ol class="steps"><li>Har bir uchburchakning bir uchi B, qolgan ikki uchi AC dagi nuqtalardan ikkitasi.</li><li>AC dagi nuqtalar: A, D, E, C — 4 ta. Ulardan juftliklar: AD, AE, AC, DE, DC, EC — 6 ta.</li><li>Har bir juftlik bitta uchburchak beradi: ABD, ABE, ABC, DBE, DBC, EBC.</li></ol>`,
      a: String.raw`6 ta`
    }
  ],
  homework: [
    { q: String.raw`ABC uchburchakda $AB = 5$ sm, $BC = 7$ sm, $AC = 9$ sm. Perimetrini toping (sm da, faqat son).`, a: ["21"] },
    { q: String.raw`Uchburchak shaklidagi stol ustining tomonlari 3,4 dm, 2,7 dm va 4,5 dm. Perimetri necha detsimetr? (o'nli kasr bilan yozing)`, a: ["10.6", "10,6"] },
    { q: String.raw`Uchburchakning tomonlari 32,3 m, 54,8 m va 25,3 m. Perimetri necha metr? (o'nli kasr bilan yozing)`, a: ["112.4", "112,4"] },
    { q: String.raw`Uchburchakning tomonlari 36 mm, 48,5 mm va 4 sm. Perimetri necha millimetr? (o'nli kasr bilan yozing)`, a: ["124.5", "124,5"], hint: "Avval 4 sm ni millimetrga o'tkazing." },
    { q: String.raw`Uchburchakning tomonlari 6,2 dm, 4,9 dm va 280 mm. Perimetri necha detsimetr? (o'nli kasr bilan yozing)`, a: ["13.9", "13,9"], hint: "1 dm = 100 mm." },
    { q: String.raw`Teng tomonli uchburchakning tomoni 13 sm. Perimetri necha santimetr?`, a: ["39"] },
    { q: String.raw`Teng yonli uchburchakning yon tomoni 10 sm, asosi 6 sm. Perimetri necha santimetr?`, a: ["26"], hint: "Yon tomon ikkita!" },
    { q: String.raw`Teng yonli uchburchakning perimetri 44 sm, asosi 12 sm. Yon tomoni necha santimetr?`, a: ["16"] },
    { q: String.raw`Teng yonli uchburchakning perimetri 50 sm, yon tomoni 18 sm. Asosi necha santimetr?`, a: ["14"] },
    { q: String.raw`Turli tomonli uchburchakning perimetri 30 sm, ikki tomoni 8 sm va 12 sm. Uchinchi tomoni necha santimetr?`, a: ["10"] },
    { q: String.raw`ABCDE siniq chiziqda $AB = 2$ sm, $BC = 7$ sm, $CD = 3$ sm, $DE = 5$ sm. Siniq chiziqning uzunligi necha santimetr?`, a: ["17"] },
    { q: String.raw`Tomonlari 6 sm, 6 sm va 6 sm bo'lgan uchburchak tomonlariga ko'ra qanday? Javobni "teng tomonli", "teng yonli" yoki "turli tomonli" deb yozing (eng aniq nomni tanlang).`, a: ["teng tomonli", "tengtomonli"] },
    { q: String.raw`Tomonlari 7 sm, 9 sm va 7 sm bo'lgan uchburchak tomonlariga ko'ra qanday? Javobni "teng tomonli", "teng yonli" yoki "turli tomonli" deb yozing.`, a: ["teng yonli", "tengyonli"] },
    { q: String.raw`Burchaklari $50^\circ$, $60^\circ$ va $70^\circ$ bo'lgan uchburchak burchaklariga ko'ra qanday? Bitta so'z bilan yozing: o'tkir, to'g'ri yoki o'tmas.`, a: ["o'tkir", "otkir", "o'tkir burchakli", "otkirburchakli"] },
    { q: String.raw`Burchaklari $90^\circ$, $30^\circ$ va $60^\circ$ bo'lgan uchburchak burchaklariga ko'ra qanday? Bitta so'z bilan yozing: o'tkir, to'g'ri yoki o'tmas.`, a: ["to'g'ri", "togri", "to'g'ri burchakli", "togriburchakli"] },
    { q: String.raw`Burchaklari $100^\circ$, $45^\circ$ va $35^\circ$ bo'lgan uchburchak burchaklariga ko'ra qanday? Bitta so'z bilan yozing: o'tkir, to'g'ri yoki o'tmas.`, a: ["o'tmas", "otmas", "o'tmas burchakli", "otmasburchakli"] },
    { q: String.raw`ABC uchburchakda $\angle A = 40^\circ$, $\angle B = 50^\circ$. Uchburchak burchaklari yig'indisi $180^\circ$ ekanidan foydalanib, $\angle C$ ni toping (gradusda, faqat son).`, a: ["90"] },
    { q: String.raw`Uchburchakda ikkita to'g'ri burchak bo'lishi mumkinmi? (ha yoki yo'q)`, a: ["yo'q", "yoq"] },
    { q: String.raw`Har qanday teng tomonli uchburchak teng yonli uchburchak ham bo'ladimi? (ha yoki yo'q)`, a: ["ha"] },
    { q: String.raw`PQR uchburchakda $\angle P$ qarshisida qaysi tomon yotadi? Ikki harf bilan yozing (masalan AB).`, a: ["qr", "rq"] },
    { q: String.raw`DEF uchburchakda DE va EF tomonlar orasida qaysi burchak yotadi? Burchak uchini bitta harf bilan yozing.`, a: ["e"] },
    { q: String.raw`ABC uchburchakda BM — mediana, $AC = 23$ sm. AM necha santimetr? (o'nli kasr bilan yozing)`, a: ["11.5", "11,5"] },
    { q: String.raw`ABC uchburchakda BL — bissektrisa, $\angle ABC = 96^\circ$. $\angle ABL$ ni toping (gradusda, faqat son).`, a: ["48"] },
    { q: String.raw`Har qanday uchburchakda jami nechta mediana, bissektrisa va balandlik bor (hammasini birga sanang)?`, a: ["9"] },
    { q: String.raw`O'tmas burchakli uchburchakning nechta balandligi uchburchakdan tashqarida yotadi?`, a: ["2"] },
    { q: String.raw`ABC uchburchakda $\angle C = 90^\circ$. A uchidan BC to'g'ri chizig'iga tushirilgan balandlik qaysi kesma bilan ustma-ust tushadi? Ikki harf bilan yozing.`, a: ["ac", "ca"] },
    { q: String.raw`Tomonlari 6 m, 8 m va 10 m bo'lgan uchburchak shaklidagi gulzor atrofi panjara bilan o'raladi. Panjaraning 1 metri 35 000 so'm. Hammasi necha so'm turadi? (faqat son)`, a: ["840000"] },
    { q: String.raw`Teng yonli uchburchak shaklidagi yer uchastkasining asosi 30 m, yon tomoni 25 m. Uchastka atrofi 3 qator sim bilan o'raladi. Necha metr sim kerak?`, a: ["240"] },
    { q: String.raw`Velosiped yo'li uchburchak shaklida: birinchi qismi 1,2 km, ikkinchisi 1,5 km, uchinchisi 0,9 km. Bola yo'lni 3 marta to'liq aylanib chiqdi. U necha kilometr yurdi? (o'nli kasr bilan yozing)`, a: ["10.8", "10,8"] },
    { q: String.raw`Uzunligi 2,4 m bo'lgan simni to'liq ishlatib, teng tomonli uchburchak shaklidagi ramka yasaldi. Ramkaning tomoni necha santimetr?`, a: ["80"] },
    { q: String.raw`Bayroqcha teng yonli uchburchak shaklida: yon tomonlari 25 sm, asosi 16 sm. 10 ta bayroqchaning butun cheti bo'ylab lenta tikiladi. Necha santimetr lenta kerak?`, a: ["660"] },
    { q: String.raw`Uchburchak shaklidagi bog' tomonlarining nisbati $5 : 12 : 13$, perimetri 90 m. Bog'ning eng uzun tomoni necha metr?`, a: ["39"] },
    { q: String.raw`Dehqon uchburchak shaklidagi tomorqasini aylanib chiqib, jami 150 m yurdi. Tomorqaning ikki tomoni 40 m va 55 m. Uchinchi tomoni necha metr?`, a: ["55"] },
    { q: String.raw`Uchta maktab uchburchak uchlarida joylashgan. Ular orasidagi masofalar 2,5 km, 3,2 km va 2,5 km. Bu uchburchak tomonlariga ko'ra qanday? Javobni "teng tomonli", "teng yonli" yoki "turli tomonli" deb yozing.`, a: ["teng yonli", "tengyonli"] },
    { q: String.raw`Teng yonli uchburchak shaklidagi bayroqning yon tomoni asosidan 2 marta uzun, perimetri 45 sm. Asosi necha santimetr?`, a: ["9"], hint: "Asosni bitta bo'lak desak, yon tomonlar 2 tadan bo'lak — jami 5 bo'lak." },
    { q: String.raw`ABC uchburchakda $AB = BC$, BD — mediana, $BD = 5$ sm. ABD uchburchakning perimetri 18 sm. ABC uchburchakning perimetri necha santimetr?`, a: ["26"] },
    { q: String.raw`Perimetri 40 ga teng uchburchakning balandligi uni perimetrlari 26 va 30 ga teng uchburchaklarga ajratadi. Balandlikni toping.`, a: ["8"], hint: "Ikki kichik perimetr yig'indisida balandlik ikki marta qatnashadi." },
    { q: String.raw`★ ABC uchburchakda BM — mediana. ABM uchburchakning perimetri 32 sm, CBM uchburchakniki 36 sm, $AB = 12$ sm. BC necha santimetr?`, a: ["16"], hint: "BM va AM = MC ikkala perimetrda bir xil." },
    { q: String.raw`★ ABC uchburchakning B uchidan AC tomonga uchta kesma BD, BE va BF o'tkazildi (D, E, F — AC tomonda, bir-biridan va A, C dan farqli nuqtalar). Chizmada jami nechta uchburchak bor?`, a: ["10"] },
    { q: String.raw`★ Teng yonli uchburchakning perimetri 30 sm, tomonlaridan biri 12 sm. Bunday shartni qanoatlantiradigan nechta har xil teng yonli uchburchak bor?`, a: ["2"], hint: "12 sm yon tomon ham, asos ham bo'lishi mumkin." }
  ],
  test: [
    {
      q: String.raw`ABC uchburchakda $\angle A$ qarshisida qaysi tomon yotadi?`,
      o: [String.raw`AB`, String.raw`AC`, String.raw`BC`, String.raw`Bunday tomon yo'q`],
      c: 2,
      e: String.raw`Qarshi tomonda burchak harfi bo'lmaydi: A ni o'chirsak, BC qoladi. AB va AC — $\angle A$ ga yopishgan tomonlar.`
    },
    {
      q: String.raw`Uchburchakning tomonlari 6 sm, 8 sm va 11 sm. Perimetri nechaga teng?`,
      o: [String.raw`25 sm`, String.raw`24 sm`, String.raw`14 sm`, String.raw`19 sm`],
      c: 0,
      e: String.raw`$P = 6 + 8 + 11 = 25$ sm. 14 va 19 — faqat ikki tomon qo'shilgan.`
    },
    {
      q: String.raw`Tomonlari 9 sm, 9 sm va 5 sm bo'lgan uchburchak tomonlariga ko'ra qanday?`,
      o: [String.raw`Teng tomonli`, String.raw`Turli tomonli`, String.raw`Teng yonli`, String.raw`To'g'ri burchakli`],
      c: 2,
      e: String.raw`Ikki tomoni teng (9 va 9) — teng yonli, asosi 5 sm. "To'g'ri burchakli" — burchaklarga ko'ra tasnif.`
    },
    {
      q: String.raw`Uchburchak uchini qarshisidagi tomonning o'rtasi bilan tutashtiruvchi kesma qanday ataladi?`,
      o: [String.raw`Balandlik`, String.raw`Bissektrisa`, String.raw`Diagonal`, String.raw`Mediana`],
      c: 3,
      e: String.raw`Bu — mediananing ta'rifi. Bissektrisa burchakni, mediana esa qarshi tomonni teng ikkiga bo'ladi.`
    },
    {
      q: String.raw`Burchaklari $25^\circ$, $40^\circ$ va $115^\circ$ bo'lgan uchburchak burchaklariga ko'ra qanday?`,
      o: [String.raw`O'tkir burchakli`, String.raw`O'tmas burchakli`, String.raw`To'g'ri burchakli`, String.raw`Bunday uchburchak yo'q`],
      c: 1,
      e: String.raw`Eng katta burchak $115^\circ \gt 90^\circ$ — o'tmas. Yig'indi $25 + 40 + 115 = 180$ — bunday uchburchak bor.`
    },
    {
      q: String.raw`Teng yonli uchburchakning perimetri 50 sm, asosi 14 sm. Yon tomoni nechaga teng?`,
      o: [String.raw`18 sm`, String.raw`36 sm`, String.raw`12 sm`, String.raw`25 sm`],
      c: 0,
      e: String.raw`$(50 - 14) : 2 = 18$ sm. 36 — ikki yon tomon yig'indisi; 25 — asos hisobga olinmagan.`
    },
    {
      q: String.raw`O'tmas burchakli uchburchakning nechta balandligi uchburchakdan tashqarida yotadi?`,
      o: [String.raw`0`, String.raw`1`, String.raw`3`, String.raw`2`],
      c: 3,
      e: String.raw`O'tmas burchak uchidan tushirilgan balandlik ichkarida, ikki o'tkir burchak uchidan tushirilganlari esa tomonlar davomiga tushib, tashqarida yotadi.`
    },
    {
      q: String.raw`Uchburchak shaklidagi bog' tomonlarining nisbati $2 : 3 : 4$, perimetri 180 m. Bog'ning eng uzun tomoni necha metr?`,
      o: [String.raw`60 m`, String.raw`80 m`, String.raw`40 m`, String.raw`90 m`],
      c: 1,
      e: String.raw`$2x + 3x + 4x = 180$, $x = 20$; eng uzun tomon $4 \cdot 20 = 80$ m. 60 m — o'rtacha tomon, 40 m — eng qisqasi.`
    },
    {
      q: String.raw`ABC uchburchakda BM — mediana. ABM uchburchak perimetri 28 sm, CBM uchburchakniki 34 sm, $AB = 10$ sm. BC ni toping.`,
      o: [String.raw`6 sm`, String.raw`12 sm`, String.raw`16 sm`, String.raw`22 sm`],
      c: 2,
      e: String.raw`BM umumiy va $AM = MC$, shuning uchun perimetrlar ayirmasi $BC - AB = 34 - 28 = 6$ sm. $BC = 10 + 6 = 16$ sm. 6 sm — faqat ayirma.`
    },
    {
      q: String.raw`Teng yonli ABC uchburchak shaklidagi metall plastinkada $AB = BC$, BD mediana 6 sm, ABC ning perimetri 32 sm. Plastinkani BD bo'ylab qirqishdi. ABD bo'lakning perimetri nechaga teng?`,
      o: [String.raw`22 sm`, String.raw`38 sm`, String.raw`16 sm`, String.raw`26 sm`],
      c: 0,
      e: String.raw`$AB + AD$ — perimetrning yarmi: $32 : 2 = 16$ sm. $P(ABD) = 16 + BD = 16 + 6 = 22$ sm. 16 sm — BD qo'shilmagan.`
    }
  ],
  sources: [
    "Geometriya darsligi (G7) — II bob \"Uchburchaklar\", 8-mavzu \"Uchburchak, uning turlari va elementlari\", 72–78-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — uchburchak turlarining ta'riflari.",
    "A. V. Pogorelov. \"Geometriya 7–11\". Moskva, Prosveshchenie — uchburchak, mediana, bissektrisa, balandlik.",
    "L. S. Atanasyan va boshq. \"Geometriya 7–9\". Moskva, Prosveshchenie — uchburchak elementlari.",
    "Encyclopaedia Britannica: \"Triangle\" va \"Bermuda Triangle\" maqolalari."
  ]
};
