// 34-dars: Shakllardagi noma'lum burchaklarni topish
export default {
  n: 34,
  title: "Shakllardagi noma'lum burchaklarni topish",
  book: "M6-1, 119",
  goals: [
    "Bu darsdan keyin siz to'g'ri chiziqdagi burchaklar (180°), nuqta atrofidagi burchaklar (360°) va vertikal burchaklar xossalari yordamida noma'lum burchakni topa olasiz.",
    "Bu darsdan keyin siz uchburchak burchaklari yig'indisi 180° ekanidan foydalanib, teng tomonli, teng yonli va to'g'ri burchakli uchburchaklarning noma'lum burchaklarini topa olasiz.",
    "Bu darsdan keyin siz kvadrat, to'g'ri to'rtburchak, parallelogramm, romb va trapetsiyaning burchak xossalarini bilasiz va ulardan foydalana olasiz.",
    "Bu darsdan keyin siz murakkab shakldagi burchakni bir necha qadamda, har bir qadamni xossa bilan asoslab topa olasiz.",
    "Bu darsdan keyin siz geometriya asoslari bosqichini — nuqta, to'g'ri chiziq, nur, kesma, burchakni o'lchash, burchak turlari, qo'shni, vertikal va perpendikulyar chiziqlarni — takrorlab, mustahkamlaysiz."
  ],
  theory: String.raw`
<h3>Noma'lum burchak — zanjirning oxirgi halqasi</h3>
<p>Geometriya asoslari bosqichining oxirgi darsiga xush kelibsiz! Shu paytgacha biz nuqta, to'g'ri chiziq, nur va kesma bilan tanishdik, kesma va burchakni o'lchashni, burchak turlarini, qo'shni va vertikal burchaklarni, perpendikulyar to'g'ri chiziqlarni o'rgandik. Bugun bu bilimlarning hammasini bitta ko'nikmaga birlashtiramiz: <b>chizmadagi noma'lum burchakni transportirsiz, faqat hisoblab topish</b>.</p>
<p>Nega transportirsiz? Chunki chizma har doim ham aniq chizilmaydi: darslikdagi, daftardagi yoki muhandis chizmasidagi rasm "taxminiy" bo'lishi mumkin. Transportir chizmadagi chiziqni o'lchaydi, hisob esa <b>haqiqiy</b> qiymatni beradi. Shuning uchun geometriyada "o'lchab ko'rdim" emas, "hisoblab, asosladim" degan javob qadrlanadi.</p>
<p>Noma'lum burchakni topish — xuddi zanjir yasashga o'xshaydi. Ma'lum burchakdan boshlaymiz, har bir qadamda bitta <b>xossani</b> qo'llab, yangi burchakni topamiz, va oxirida izlangan burchakka yetib boramiz. Har bir qadamning yonida "chunki ..." deb sababini yozib qo'yamiz.</p>
<div class="box rule"><b>Qoida.</b> Noma'lum burchakni topishda har bir tenglik yoniga qaysi xossadan foydalanganingizni yozing. Masalan: $\angle BOC = 180^\circ - 65^\circ = 115^\circ$ (to'g'ri chiziqdagi burchaklar yig'indisi $180^\circ$).</div>
<p>Bugungi darsda bizga kerak bo'ladigan barcha xossalarni uch guruhga ajratamiz:</p>
<ol>
<li><b>Chiziqlar va nuqta atrofidagi burchaklar:</b> to'g'ri chiziqda — $180^\circ$, nuqta atrofida — $360^\circ$, vertikal burchaklar — teng.</li>
<li><b>Uchburchak burchaklari:</b> yig'indi — $180^\circ$; teng tomonli, teng yonli va to'g'ri burchakli uchburchaklarning xossalari.</li>
<li><b>To'rtburchak burchaklari:</b> yig'indi — $360^\circ$; kvadrat, to'g'ri to'rtburchak, parallelogramm, romb va trapetsiyaning xossalari.</li>
</ol>

<h3>To'g'ri chiziqdagi burchaklar yig'indisi 180° ga teng</h3>
<p>Eslaylik: <b>yoyiq burchak</b> — tomonlari bir to'g'ri chiziqda yotgan, bir-birini to'ldiruvchi nurlardan iborat burchak, u $180^\circ$ ga teng. Agar to'g'ri chiziqdagi O nuqtadan bir tomonga bir nechta nur chiqarsak, yoyiq burchak bir nechta bo'lakka bo'linadi. Bo'laklar qanchalik ko'p bo'lmasin, ularning yig'indisi baribir $180^\circ$ bo'lib qoladi.</p>
<div class="box def"><b>Ta'rif.</b> Bitta tomoni umumiy bo'lib, qolgan ikki tomoni bir to'g'ri chiziqni tashkil qiluvchi (bir-birini to'ldiruvchi nurlar bo'lgan) ikki burchak <b>qo'shni burchaklar</b> deyiladi. Qo'shni burchaklar yig'indisi $180^\circ$ ga teng.</div>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="To'g'ri chiziqdagi uchta burchak: 25 gradus, 90 gradus va noma'lum a"><line x1="40" y1="200" x2="480" y2="200" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="260" y1="200" x2="432.2" y2="119.7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="260" y1="200" x2="186.04" y2="41.4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M332,200 A72 72 0 0 0 325.25,169.57" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="365.44" y="176.62" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">25°</text><path d="M281.75,189.86 L271.61,168.11 L249.86,178.25" fill="none" stroke="var(--blue2)" stroke-width="1.75"/><path d="M238.87,154.68 A50 50 0 0 0 210,200" fill="none" stroke="var(--red)" stroke-width="2"/><text x="190.84" y="155.94" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">a</text><circle cx="260" cy="200" r="4" fill="currentColor"/><text x="40" y="218" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="480" y="218" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="260" y="218" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">O</text><text x="448.51" y="112.09" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="178.43" y="25.09" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text></svg><figcaption>AOB — to'g'ri chiziq. O nuqtadan chiqqan OC va OD nurlar yoyiq burchakni uch bo'lakka bo'ladi: $25^\circ$, $90^\circ$ va $a$.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> AOB — to'g'ri chiziq, $\angle BOC = 25^\circ$, $\angle COD = 90^\circ$ (rasmda kichik kvadrat bilan belgilangan). $a = \angle DOA$ ni toping.
<ol class="steps">
<li>Uchala burchak AOB to'g'ri chiziqning bir tomonida joylashgan, ular birgalikda yoyiq burchakni tashkil qiladi.</li>
<li>$a + 90^\circ + 25^\circ = 180^\circ$ (to'g'ri chiziqdagi burchaklar yig'indisi $180^\circ$).</li>
<li>$a = 180^\circ - 25^\circ - 90^\circ = 65^\circ$.</li>
</ol>
<p><b>Javob:</b> $a = 65^\circ$.</p></div>
<div class="box ex"><b>2-misol.</b> Qo'shni burchaklardan biri ikkinchisidan $24^\circ$ katta. Bu burchaklarni toping.
<ol class="steps">
<li>Kichik burchakni $x$ deb belgilaymiz, katta burchak $x + 24^\circ$ bo'ladi.</li>
<li>Qo'shni burchaklar yig'indisi $180^\circ$: $x + x + 24^\circ = 180^\circ$.</li>
<li>$2x = 156^\circ$, demak $x = 78^\circ$, ikkinchisi $78^\circ + 24^\circ = 102^\circ$.</li>
<li>Tekshiramiz: $78^\circ + 102^\circ = 180^\circ$ ✓.</li>
</ol>
<p><b>Javob:</b> $78^\circ$ va $102^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Qo'shni burchaklardan biri o'tkir bo'lsa, ikkinchisi o'tmas bo'ladi; biri to'g'ri burchak bo'lsa, ikkinchisi ham to'g'ri burchak bo'ladi; qo'shni burchaklar teng bo'lsa, ikkalasi ham $90^\circ$ ga teng.</div>

<h3>Vertikal burchaklar teng</h3>
<p>Ikki to'g'ri chiziq kesishganda to'rtta burchak hosil bo'ladi. Ulardan qarama-qarshi turganlari <b>vertikal burchaklar</b> deyiladi: birining tomonlari ikkinchisining tomonlarining davomidir. Yonma-yon turganlari esa qo'shni burchaklardir.</p>
<div class="box def"><b>Ta'rif.</b> Birining tomonlari ikkinchisining tomonlari davomidan iborat bo'lgan ikki burchak <b>vertikal burchaklar</b> deyiladi.</div>
<div class="box rule"><b>Qoida.</b> Vertikal burchaklar o'zaro teng. Sababi oddiy: $\angle 1 + \angle 2 = 180^\circ$ va $\angle 2 + \angle 3 = 180^\circ$ (ikkala juft ham qo'shni), demak $\angle 1 = 180^\circ - \angle 2 = \angle 3$.</div>
<figure class="fig"><svg viewBox="0 0 520 300" role="img" aria-label="Ikki to'g'ri chiziq kesishib vertikal burchaklar hosil qiladi: 41 gradus va x"><line x1="60" y1="150" x2="460" y2="150" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="109.06" y1="281.21" x2="410.94" y2="18.79" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M322,150 A62 62 0 0 0 306.79,109.32" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="349.92" y="116.38" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">41°</text><path d="M198,150 A62 62 0 0 0 213.21,190.68" fill="none" stroke="var(--red)" stroke-width="2"/><text x="170.08" y="183.62" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">x</text><circle cx="260" cy="150" r="4" fill="currentColor"/><text x="42" y="150" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="478" y="150" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="424.52" y="6.98" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="95.48" y="293.02" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text><text x="266.84" y="168.79" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">O</text></svg><figcaption>AB va CD to'g'ri chiziqlar O nuqtada kesishadi. $\angle BOC = 41^\circ$, $x = \angle AOD$ — unga vertikal burchak.</figcaption></figure>
<div class="box ex"><b>3-misol.</b> AB va CD to'g'ri chiziqlar O nuqtada kesishadi, $\angle BOC = 41^\circ$. Hosil bo'lgan barcha burchaklarni toping.
<ol class="steps">
<li>$x = \angle AOD = \angle BOC = 41^\circ$ (vertikal burchaklar teng).</li>
<li>$\angle COA = 180^\circ - 41^\circ = 139^\circ$ (BOC va COA — qo'shni burchaklar).</li>
<li>$\angle DOB = \angle COA = 139^\circ$ (vertikal burchaklar).</li>
<li>Tekshiruv: $41^\circ + 139^\circ + 41^\circ + 139^\circ = 360^\circ$ ✓.</li>
</ol>
<p><b>Javob:</b> $41^\circ$, $139^\circ$, $41^\circ$, $139^\circ$.</p></div>
<div class="box fact"><b>Tarixdan.</b> "Vertikal burchaklar teng" degan tasdiqni birinchi bo'lib mantiqiy mulohaza bilan <b>isbotlagan</b> olim — miletlik Fales (miloddan avvalgi VI asr) hisoblanadi. Shu bilan geometriyada "isbot" tushunchasi paydo bo'lgan: biror narsani ko'rib emas, mulohaza yuritib asoslash.</div>

<h3>Nuqta atrofidagi burchaklar yig'indisi 360° ga teng</h3>
<p>Agar bir nuqtadan bir nechta nur chiqarsak va ular to'liq aylanani bo'laklarga bo'lsa, bu bo'laklar yig'indisi to'liq aylanishga — $360^\circ$ ga teng. Buni doiraviy diagrammalar darsidan yaxshi bilasiz: barcha sektorlar burchaklari yig'indisi $360^\circ$ edi.</p>
<figure class="fig"><svg viewBox="0 0 460 340" role="img" aria-label="O nuqta atrofidagi beshta burchak: 70, 88, 65, 73 gradus va y"><line x1="230" y1="170" x2="380" y2="170" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="230" y1="170" x2="281.3" y2="29.05" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="230" y1="170" x2="90.92" y2="113.81" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="230" y1="170" x2="120.3" y2="272.3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="230" y1="170" x2="295.76" y2="304.82" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M230,170 L268,170 A38 38 0 0 0 243,134.29 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M268,170 A38 38 0 0 0 243,134.29" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="292.26" y="126.41" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">70°</text><path d="M230,170 L245.73,126.77 A46 46 0 0 0 187.35,152.77 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M245.73,126.77 A46 46 0 0 0 187.35,152.77" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="199.09" y="100.57" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">88°</text><path d="M230,170 L194.77,155.76 A38 38 0 0 0 202.21,195.92 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M194.77,155.76 A38 38 0 0 0 202.21,195.92" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="155.27" y="183.85" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">65°</text><path d="M230,170 L196.36,201.37 A46 46 0 0 0 250.17,211.34 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M196.36,201.37 A46 46 0 0 0 250.17,211.34" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="216.15" y="244.73" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">73°</text><path d="M230,170 L246.66,204.15 A38 38 0 0 0 268,170 Z" fill="var(--red)" fill-opacity="0.22" stroke="none"/><path d="M246.66,204.15 A38 38 0 0 0 268,170" fill="none" stroke="var(--red)" stroke-width="2"/><text x="294.45" y="210.27" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">y</text><text x="398" y="170" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">P</text><text x="287.46" y="12.14" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">Q</text><text x="74.23" y="107.07" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">R</text><text x="107.14" y="284.58" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">S</text><text x="303.65" y="321" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">T</text><circle cx="230" cy="170" r="4" fill="currentColor"/><text x="180.97" y="128.86" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">O</text></svg><figcaption>O nuqtadan beshta nur chiqqan. Burchaklar: $70^\circ$, $88^\circ$, $65^\circ$, $73^\circ$ va noma'lum $y$.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Rasmda O nuqta atrofida beshta burchak bor: $70^\circ$, $88^\circ$, $65^\circ$, $73^\circ$ va $y$. $y$ ni toping.
<ol class="steps">
<li>Nuqta atrofidagi burchaklar yig'indisi $360^\circ$.</li>
<li>Ma'lum burchaklar yig'indisi: $70^\circ + 88^\circ + 65^\circ + 73^\circ = 296^\circ$.</li>
<li>$y = 360^\circ - 296^\circ = 64^\circ$.</li>
</ol>
<p><b>Javob:</b> $y = 64^\circ$.</p></div>
<div class="box ex"><b>5-misol.</b> Nuqta atrofidagi to'rtta burchak $2 : 3 : 3 : 4$ nisbatda. Eng katta burchakni toping.
<ol class="steps">
<li>Jami bo'laklar: $2 + 3 + 3 + 4 = 12$.</li>
<li>Bir bo'lak: $360^\circ : 12 = 30^\circ$.</li>
<li>Eng katta burchak: $4 \cdot 30^\circ = 120^\circ$.</li>
</ol>
<p><b>Javob:</b> $120^\circ$.</p></div>

<h3>Uchburchak ichki burchaklari yig'indisi 180° ga teng</h3>
<p>Qog'ozdan istalgan uchburchak qirqib oling. Uning uchta burchagini (uchlarini) yirtib oling va ularni uchlari bir nuqtaga tegadigan qilib yonma-yon qo'ying. Hayratlanarli natija: uchta burchak birgalikda <b>yoyiq burchak</b> hosil qiladi! Bu tajriba qanday uchburchak bilan bajarilmasin, natija o'zgarmaydi.</p>
<figure class="fig"><svg viewBox="0 0 740 330" role="img" aria-label="Uchburchakning 50, 70, 60 gradusli burchaklari bir nuqtaga yig'ilib yoyiq burchak hosil qiladi"><path d="M60,290 L330,290 L248.32,65.57 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M60,290 L105,290 A45 45 0 0 0 88.93,255.53 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M105,290 A45 45 0 0 0 88.93,255.53" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="123.44" y="260.42" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">50°</text><path d="M330,290 L314.61,247.71 A45 45 0 0 0 285,290 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M314.61,247.71 A45 45 0 0 0 285,290" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="272.66" y="249.85" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">70°</text><path d="M248.32,65.57 L219.39,100.04 A45 45 0 0 0 263.71,107.86 Z" fill="var(--red)" fill-opacity="0.22" stroke="none"/><path d="M219.39,100.04 A45 45 0 0 0 263.71,107.86" fill="none" stroke="var(--red)" stroke-width="2"/><text x="236.16" y="134.51" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">60°</text><line x1="410" y1="290" x2="710" y2="290" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M560,290 L615,290 A55 55 0 0 0 595.35,247.87 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M615,290 A55 55 0 0 0 595.35,247.87" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="634.32" y="255.35" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">50°</text><path d="M560,290 L595.35,247.87 A55 55 0 0 0 541.19,238.32 Z" fill="var(--red)" fill-opacity="0.22" stroke="none"/><path d="M595.35,247.87 A55 55 0 0 0 541.19,238.32" fill="none" stroke="var(--red)" stroke-width="2"/><text x="574.24" y="209.25" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">60°</text><path d="M560,290 L541.19,238.32 A55 55 0 0 0 505,290 Z" fill="var(--blue2)" fill-opacity="0.22" stroke="none"/><path d="M541.19,238.32 A55 55 0 0 0 505,290" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="492.83" y="242.97" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">70°</text><circle cx="560" cy="290" r="4" fill="currentColor"/><text x="560" y="318" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle" dominant-baseline="middle">50° + 60° + 70° = 180°</text><text x="47.27" y="302.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="342.73" y="302.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="248.32" y="47.57" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text></svg><figcaption>Uchburchakning uchta burchagi bir nuqtaga yig'ilsa, to'g'ri chiziq hosil bo'ladi: $50^\circ + 60^\circ + 70^\circ = 180^\circ$.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Har qanday uchburchak ichki burchaklarining yig'indisi $180^\circ$ ga teng: $\angle A + \angle B + \angle C = 180^\circ$. Demak, uchburchakning ikki burchagi ma'lum bo'lsa, uchinchisi $180^\circ$ dan ularning yig'indisini ayirib topiladi.</div>
<div class="box ex"><b>6-misol.</b> Uchburchakning ikki burchagi $48^\circ$ va $67^\circ$. Uchinchi burchagini toping.
<ol class="steps">
<li>$48^\circ + 67^\circ = 115^\circ$.</li>
<li>$180^\circ - 115^\circ = 65^\circ$ (uchburchak burchaklari yig'indisi $180^\circ$).</li>
</ol>
<p><b>Javob:</b> $65^\circ$.</p></div>
<div class="box fact"><b>Tarixdan.</b> Bu teorema Evklidning mashhur "Negizlar" kitobida (miloddan avvalgi III asr) qat'iy isbotlangan. Uning isboti parallel to'g'ri chiziqlarga asoslanadi — bu isbotni keyingi bosqichlarda, parallel chiziqlarni o'rganganimizdan keyin ko'rib chiqamiz. Hozircha qog'ozdagi tajriba va o'lchashlar bu qoidaga ishonishimiz uchun yetarli.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Uchburchakda ikkita o'tmas burchak bo'lishi mumkin deb o'ylash. Masalan, $100^\circ + 100^\circ = 200^\circ > 180^\circ$ — bunday uchburchak mavjud emas. Uchburchakda ko'pi bilan bitta o'tmas yoki bitta to'g'ri burchak bo'ladi.</div>

<h3>Maxsus uchburchaklar: teng tomonli, teng yonli, to'g'ri burchakli</h3>
<p>Ba'zi uchburchaklarda burchaklar orasida qo'shimcha bog'lanishlar bor. Ularni bilsangiz, bitta burchak ma'lum bo'lganda ham qolganlarini topa olasiz.</p>
<figure class="fig"><svg viewBox="0 0 700 260" role="img" aria-label="Teng tomonli, teng yonli va to'g'ri burchakli uchburchaklar"><path d="M30,225 L210,225 L120,69.12 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="120" y1="217" x2="120" y2="233" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="158.07" y1="151.06" x2="171.93" y2="143.06" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="81.93" y1="151.06" x2="68.07" y2="143.06" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M60,225 A30 30 0 0 0 45,199.02" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="75.03" y="199" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">60°</text><path d="M195,199.02 A30 30 0 0 0 180,225" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="164.97" y="199" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">60°</text><path d="M105,95.1 A30 30 0 0 0 135,95.1" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="120" y="121.12" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">60°</text><path d="M360,50 L292.89,200.74 L427.11,200.74 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="334.77" y1="126.34" x2="320.15" y2="119.84" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="332.74" y1="130.9" x2="318.12" y2="124.4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="399.85" y1="119.84" x2="385.23" y2="126.34" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="401.88" y1="124.4" x2="387.26" y2="130.9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M346.17,81.06 A34 34 0 0 0 373.83,81.06" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="360" y="108" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">48°</text><path d="M322.89,200.74 A30 30 0 0 0 305.09,173.33" fill="none" stroke="var(--red)" stroke-width="2"/><text x="336.5" y="172.42" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">e</text><path d="M414.91,173.33 A30 30 0 0 0 397.11,200.74" fill="none" stroke="var(--red)" stroke-width="2"/><text x="383.5" y="172.42" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">f</text><path d="M520,53.62 L640,225 L520,225 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M538,225 L538,207 L520,207" fill="none" stroke="var(--blue2)" stroke-width="1.75"/><path d="M620.5,197.15 A34 34 0 0 0 606,225" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="590.33" y="199.14" fill="var(--blue2)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">55°</text><path d="M520,87.62 A34 34 0 0 0 539.5,81.47" fill="none" stroke="var(--red)" stroke-width="2"/><text x="536.84" y="107.03" fill="var(--red)" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">j</text><text x="360" y="34" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text><text x="281.58" y="212.05" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">E</text><text x="438.42" y="212.05" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">F</text><text x="520" y="37.62" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">J</text><text x="651.31" y="236.31" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">K</text><text x="508.69" y="236.31" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle" dominant-baseline="middle">L</text></svg><figcaption>Chapda — teng tomonli uchburchak (barcha burchaklari $60^\circ$). O'rtada — teng yonli DEF uchburchak ($DE = DF$). O'ngda — to'g'ri burchakli JKL uchburchak ($\angle L = 90^\circ$).</figcaption></figure>
<table class="tbl">
<tr><th>Uchburchak</th><th>Nimasi teng</th><th>Burchaklar haqida qoida</th></tr>
<tr><td>Teng tomonli</td><td>3 ta tomon</td><td>3 ta burchak teng, har biri $180^\circ : 3 = 60^\circ$</td></tr>
<tr><td>Teng yonli</td><td>2 ta tomon (yon tomonlar)</td><td>asosdagi 2 ta burchak teng (teng tomonlar qarshisidagi burchaklar)</td></tr>
<tr><td>To'g'ri burchakli</td><td>—</td><td>bitta burchak $90^\circ$, qolgan ikkitasi yig'indisi $90^\circ$</td></tr>
</table>
<div class="box def"><b>Ta'rif.</b> Teng yonli uchburchakning teng tomonlari <b>yon tomonlar</b>, uchinchi tomoni <b>asos</b> deyiladi. Yon tomonlar tutashgan uchdagi burchak — <b>uchidagi burchak</b>, asosga yopishgan burchaklar — <b>asosdagi burchaklar</b>.</div>
<div class="box ex"><b>7-misol.</b> DEF — teng yonli uchburchak ($DE = DF$), $\angle FDE = 48^\circ$. Asosdagi $e$ va $f$ burchaklarni toping.
<ol class="steps">
<li>$e + f = 180^\circ - 48^\circ = 132^\circ$ (uchburchak burchaklari yig'indisi).</li>
<li>$e = f$ (teng yonli uchburchakning asosdagi burchaklari teng).</li>
<li>$e = f = 132^\circ : 2 = 66^\circ$.</li>
</ol>
<p><b>Javob:</b> $e = f = 66^\circ$.</p></div>
<div class="box ex"><b>8-misol.</b> Teng yonli uchburchakning asosidagi burchagi $52^\circ$. Uchidagi burchakni toping.
<ol class="steps">
<li>Asosdagi ikkala burchak ham $52^\circ$.</li>
<li>Uchidagi burchak: $180^\circ - 52^\circ - 52^\circ = 76^\circ$.</li>
</ol>
<p><b>Javob:</b> $76^\circ$.</p></div>
<div class="box ex"><b>9-misol.</b> JKL — to'g'ri burchakli uchburchak ($\angle L = 90^\circ$), $\angle JKL = 55^\circ$. $j = \angle KJL$ ni toping.
<ol class="steps">
<li>To'g'ri burchakli uchburchakda qolgan ikki burchak yig'indisi $90^\circ$ ($180^\circ - 90^\circ = 90^\circ$).</li>
<li>$j = 90^\circ - 55^\circ = 35^\circ$.</li>
</ol>
<p><b>Javob:</b> $j = 35^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Teng yonli uchburchakda: uchidagi burchak ma'lum bo'lsa — asosdagi burchak $= (180^\circ - \text{uchidagi}) : 2$; asosdagi burchak ma'lum bo'lsa — uchidagi burchak $= 180^\circ - 2 \cdot \text{asosdagi}$. Teng yonli to'g'ri burchakli uchburchakning o'tkir burchaklari $45^\circ$ dan.</div>

<h3>Uchburchakning tashqi burchagi</h3>
<p>Uchburchakning bir tomonini davom ettirsak, uchburchak tashqarisida yana bir burchak hosil bo'ladi. U <b>tashqi burchak</b> deyiladi. Tashqi burchak va unga yopishgan ichki burchak — qo'shni burchaklar, shuning uchun ularning yig'indisi $180^\circ$.</p>
<div class="box rule"><b>Qoida.</b> Uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng. Masalan, $\angle A = 45^\circ$, $\angle B = 70^\circ$ bo'lsa, C uchidagi tashqi burchak $45^\circ + 70^\circ = 115^\circ$. Tekshiruv: $\angle C = 180^\circ - 115^\circ = 65^\circ$, $180^\circ - 65^\circ = 115^\circ$ ✓.</div>
<p>Nega shunday? Ichki burchak $C$ ga tashqi burchak ham, $A + B$ ham "$180^\circ$ gacha to'ldiruvchi" bo'ladi: $C + \text{tashqi} = 180^\circ$ va $C + A + B = 180^\circ$. Demak, $\text{tashqi} = A + B$.</p>

<h3>To'rtburchaklar: burchaklar yig'indisi 360°</h3>
<p>Istalgan to'rtburchakni bitta diagonali ikkita uchburchakka bo'ladi. Har bir uchburchak burchaklari yig'indisi $180^\circ$, demak to'rtburchak burchaklari yig'indisi $2 \cdot 180^\circ = 360^\circ$.</p>
<div class="box rule"><b>Qoida.</b> Har qanday (qavariq) to'rtburchak ichki burchaklarining yig'indisi $360^\circ$ ga teng.</div>
<p>Maxsus to'rtburchaklarning burchak xossalari:</p>
<table class="tbl">
<tr><th>Shakl</th><th>Burchaklari haqida</th></tr>
<tr><td>Kvadrat, to'g'ri to'rtburchak</td><td>to'rttala burchagi $90^\circ$</td></tr>
<tr><td>Parallelogramm</td><td>qarama-qarshi burchaklari teng; bir tomonga yopishgan burchaklari yig'indisi $180^\circ$</td></tr>
<tr><td>Romb</td><td>parallelogrammning barcha xossalari + to'rttala tomoni teng</td></tr>
<tr><td>Trapetsiya</td><td>har bir yon tomoniga yopishgan ikki burchak yig'indisi $180^\circ$</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 720 240" role="img" aria-label="Parallelogramm ABCD va trapetsiya KLMN burchaklari"><path d="M30,200 L121.93,122.87 L301.93,122.87 L210,200 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M64,200 A34 34 0 0 0 56.05,178.15" fill="none" stroke="var(--red)" stroke-width="2"/><text x="82.62" y="180.85" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">a</text><path d="M100.48,140.87 A28 28 0 0 0 149.93,122.87" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="139.03" y="169.85" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">140°</text><path d="M267.93,122.87 A34 34 0 0 0 275.88,144.72" fill="none" stroke="var(--red)" stroke-width="2"/><text x="249.31" y="142.02" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">c</text><path d="M231.45,182 A28 28 0 0 0 182,200" fill="none" stroke="var(--red)" stroke-width="2"/><text x="192.9" y="153.02" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">d</text><path d="M400,200 L444.95,88.74 L610,88.74 L680,200 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M434,200 A34 34 0 0 0 412.74,168.48" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="448.08" y="167.57" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">68°</text><path d="M434.46,114.7 A28 28 0 0 0 472.95,88.74" fill="none" stroke="var(--red)" stroke-width="2"/><text x="472.91" y="130.19" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">?</text><text x="17.27" y="212.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="112.93" y="107.28" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="310.93" y="107.28" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="222.73" y="212.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text><text x="387.27" y="212.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">K</text><text x="435.95" y="73.15" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">L</text><text x="619" y="73.15" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">M</text><text x="692.73" y="212.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">N</text></svg><figcaption>Chapda — ABCD parallelogramm ($\angle B = 140^\circ$). O'ngda — KLMN trapetsiya ($LM \parallel KN$, $\angle K = 68^\circ$).</figcaption></figure>
<div class="box ex"><b>10-misol.</b> ABCD parallelogrammda $\angle B = 140^\circ$. Qolgan burchaklarni toping.
<ol class="steps">
<li>$a = \angle A = 180^\circ - 140^\circ = 40^\circ$ (AB tomonga yopishgan burchaklar yig'indisi $180^\circ$).</li>
<li>$d = \angle D = \angle B = 140^\circ$ (qarama-qarshi burchaklar teng).</li>
<li>$c = \angle C = \angle A = 40^\circ$.</li>
<li>Tekshiruv: $40^\circ + 140^\circ + 40^\circ + 140^\circ = 360^\circ$ ✓.</li>
</ol>
<p><b>Javob:</b> $40^\circ$, $140^\circ$, $40^\circ$, $140^\circ$.</p></div>
<div class="box ex"><b>11-misol.</b> EFGH rombda $\angle G = 60^\circ$. $\angle E$, $\angle F$ va $\angle H$ ni toping.
<ol class="steps">
<li>$\angle E = \angle G = 60^\circ$ (qarama-qarshi burchaklar).</li>
<li>$\angle F = 180^\circ - 60^\circ = 120^\circ$ (bir tomonga yopishgan burchaklar).</li>
<li>$\angle H = \angle F = 120^\circ$.</li>
</ol>
<p><b>Javob:</b> $60^\circ$, $120^\circ$, $120^\circ$.</p></div>
<div class="box ex"><b>12-misol.</b> KLMN trapetsiyada $LM \parallel KN$, $\angle K = 68^\circ$. $\angle L$ ni toping.
<ol class="steps">
<li>K va L burchaklar KL yon tomonga yopishgan.</li>
<li>$\angle L = 180^\circ - 68^\circ = 112^\circ$ (trapetsiyaning yon tomoniga yopishgan burchaklar yig'indisi $180^\circ$).</li>
</ol>
<p><b>Javob:</b> $112^\circ$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Trapetsiyada <b>asosga</b> yopishgan ikki burchakni qo'shib $180^\circ$ deb yozish. Qoida faqat <b>yon tomonga</b> yopishgan burchaklar uchun to'g'ri: $\angle K + \angle L = 180^\circ$, lekin $\angle K + \angle N$ umuman olganda $180^\circ$ emas.</div>

<h3>Murakkab shakllar: bosqichma-bosqich yechamiz</h3>
<p>Murakkab chizmada bir nechta shakl birlashgan bo'ladi: kvadrat ichida uchburchak, parallelogramm va diagonal, uchburchak va uning davom ettirilgan tomoni. Bunday masalalarni quyidagi reja bilan yechamiz:</p>
<ol>
<li>Chizmadagi barcha shakllarni aniqlang: qaysi uchburchak teng yonli, qaysi chiziq to'g'ri chiziq, qaysi to'rtburchak parallelogramm va hokazo.</li>
<li>Ma'lum burchaklarni chizmaga yozib qo'ying.</li>
<li>Izlangan burchakka "yaqin" turgan burchaklarni toping: u qaysi uchburchakda yoki qaysi to'g'ri chiziqda yotibdi?</li>
<li>Har bir qadamda bitta xossani qo'llang va sababini yozing.</li>
<li>Oxirida tekshiring: uchburchakdagi burchaklar yig'indisi $180^\circ$ bo'ldimi?</li>
</ol>
<figure class="fig"><svg viewBox="-60 0 460 310" role="img" aria-label="ABCD kvadrat, M nuqta CD tomonda, BMD burchak 118 gradus, x — CBM burchak"><path d="M60,270 L60,50 L280,50 L280,270 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="60" y1="50" x2="280" y2="166.98" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round"/><path d="M74,270 L74,256 L60,256" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M60,64 L74,64 L74,50" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M266,50 L266,64 L280,64" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M280,256 L266,256 L266,270" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M249.98,151.02 A34 34 0 0 0 280,200.98" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="223.43" y="200.97" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">118°</text><path d="M280,140.98 A26 26 0 0 0 257.04,154.77" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M116.51,80.05 A64 64 0 0 0 124,50" fill="none" stroke="var(--red)" stroke-width="2"/><text x="149.27" y="72.26" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">x</text><circle cx="280" cy="166.98" r="4" fill="currentColor"/><text x="47.27" y="282.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="47.27" y="37.27" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="292.73" y="37.27" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="292.73" y="282.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text><text x="298" y="166.98" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">M</text></svg><figcaption>ABCD — kvadrat, M nuqta CD tomonda yotadi, $\angle BMD = 118^\circ$.</figcaption></figure>
<div class="box ex"><b>13-misol.</b> ABCD — kvadrat, M nuqta CD tomonda, $\angle BMD = 118^\circ$. $x = \angle CBM$ ni toping.
<ol class="steps">
<li>$\angle BMC = 180^\circ - 118^\circ = 62^\circ$ (CD — to'g'ri chiziq, BMC va BMD qo'shni burchaklar).</li>
<li>$\angle BCM = 90^\circ$ (kvadratning burchagi).</li>
<li>BCM uchburchakda: $x = 180^\circ - 90^\circ - 62^\circ = 28^\circ$.</li>
</ol>
<p><b>Javob:</b> $x = 28^\circ$.</p></div>
<figure class="fig"><svg viewBox="0 0 470 300" role="img" aria-label="ABCD parallelogramm va BD diagonal, A burchak 64 gradus, ABD burchak 80 gradus"><path d="M50,265 L115.76,130.18 L367.08,130.18 L301.32,265 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="115.76" y1="130.18" x2="301.32" y2="265" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round"/><path d="M90,265 A40 40 0 0 0 67.53,229.05" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="105.97" y="230.03" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">64°</text><path d="M98.23,166.13 A40 40 0 0 0 148.12,153.69" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="131.73" y="194.22" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">80°</text><path d="M159.45,161.92 A54 54 0 0 0 169.76,130.18" fill="none" stroke="var(--red)" stroke-width="2"/><path d="M321.49,223.66 A46 46 0 0 0 264.11,237.96" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M327.08,130.18 A40 40 0 0 0 349.54,166.13" fill="none" stroke="var(--red)" stroke-width="2"/><text x="37.27" y="277.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="106.76" y="114.59" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="379.81" y="117.45" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="314.05" y="277.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text></svg><figcaption>ABCD — parallelogramm, BD — diagonal. $\angle A = 64^\circ$, $\angle ABD = 80^\circ$.</figcaption></figure>
<div class="box ex"><b>14-misol.</b> ABCD parallelogrammda BD diagonal o'tkazilgan, $\angle A = 64^\circ$, $\angle ABD = 80^\circ$. $\angle CBD$, $\angle C$ va $\angle BDC$ ni toping.
<ol class="steps">
<li>$\angle ABC = 180^\circ - 64^\circ = 116^\circ$ (parallelogrammning AB tomoniga yopishgan burchaklari).</li>
<li>$\angle CBD = 116^\circ - 80^\circ = 36^\circ$ (BD nur ABC burchakni ikki qismga bo'ladi).</li>
<li>$\angle C = \angle A = 64^\circ$ (qarama-qarshi burchaklar).</li>
<li>BCD uchburchakda: $\angle BDC = 180^\circ - 36^\circ - 64^\circ = 80^\circ$.</li>
</ol>
<p><b>Javob:</b> $36^\circ$, $64^\circ$, $80^\circ$.</p></div>
<figure class="fig"><svg viewBox="0 0 460 300" role="img" aria-label="Teng yonli ABC uchburchak, AC davomida D nuqta, BCD tashqi burchak 115 gradus"><path d="M80,260 L180,45.55 L280,260 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="280" y1="260" x2="430" y2="260" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="122.75" y1="149.4" x2="137.25" y2="156.16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><line x1="237.25" y1="149.4" x2="222.75" y2="156.16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M314,260 A34 34 0 0 0 265.63,229.19" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="313.31" y="207.71" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">115°</text><path d="M120,260 A40 40 0 0 0 96.9,223.75" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M260.56,218.31 A46 46 0 0 0 234,260" fill="none" stroke="var(--blue2)" stroke-width="2"/><path d="M163.1,81.8 A40 40 0 0 0 196.9,81.8" fill="none" stroke="var(--red)" stroke-width="2"/><text x="67.27" y="272.73" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="180" y="27.55" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="289" y="275.59" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="430" y="278" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">D</text></svg><figcaption>ABC — teng yonli uchburchak ($AB = BC$), AC tomon C dan keyin D gacha davom ettirilgan, $\angle BCD = 115^\circ$.</figcaption></figure>
<div class="box ex"><b>15-misol.</b> ABC uchburchakda $AB = BC$. AC tomon davom ettirilgan va $\angle BCD = 115^\circ$. $\angle ABC$ ni toping.
<ol class="steps">
<li>$\angle BCA = 180^\circ - 115^\circ = 65^\circ$ (ACD — to'g'ri chiziq).</li>
<li>$\angle BAC = \angle BCA = 65^\circ$ (teng yonli uchburchakning asosdagi burchaklari).</li>
<li>$\angle ABC = 180^\circ - 65^\circ - 65^\circ = 50^\circ$.</li>
<li>Tashqi burchak qoidasi bilan tekshiramiz: $115^\circ = 65^\circ + 50^\circ$ ✓.</li>
</ol>
<p><b>Javob:</b> $50^\circ$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Bitta masalani ko'pincha bir nechta yo'l bilan yechish mumkin. Ikkinchi yo'l bilan topilgan javob birinchisi bilan mos kelsa — bu eng yaxshi tekshiruv.</div>

<h3>Algebra yordamga keladi: burchakni x bilan belgilaymiz</h3>
<p>Ba'zan burchaklar son bilan emas, munosabat bilan berilgan bo'ladi: "biri ikkinchisidan 3 marta katta", "nisbati 2 : 3 : 4". Bunday holda noma'lum burchakni $x$ bilan belgilaymiz, xossa yordamida tenglama tuzamiz va uni yechamiz.</p>
<div class="box ex"><b>16-misol.</b> Uchburchak burchaklari $1 : 2 : 3$ nisbatda. Burchaklarni toping. Bu qanday uchburchak?
<ol class="steps">
<li>Burchaklar: $x$, $2x$, $3x$.</li>
<li>$x + 2x + 3x = 180^\circ$, ya'ni $6x = 180^\circ$, $x = 30^\circ$.</li>
<li>Burchaklar: $30^\circ$, $60^\circ$, $90^\circ$ — bu to'g'ri burchakli uchburchak.</li>
</ol>
<p><b>Javob:</b> $30^\circ$, $60^\circ$, $90^\circ$; to'g'ri burchakli.</p></div>
<div class="box ex"><b>17-misol.</b> Uchburchakning burchaklari $x$, $2x$ va $x + 20^\circ$. Eng katta burchakni toping.
<ol class="steps">
<li>$x + 2x + x + 20^\circ = 180^\circ$.</li>
<li>$4x = 160^\circ$, $x = 40^\circ$.</li>
<li>Burchaklar: $40^\circ$, $80^\circ$, $60^\circ$. Eng kattasi $80^\circ$.</li>
</ol>
<p><b>Javob:</b> $80^\circ$.</p></div>

<h3>Bosqich takrori: geometriya asoslari</h3>
<p>Bu dars — geometriya asoslari bosqichining yakuni. Keling, oldingi darslarda o'rganganlarimizni qisqa takrorlaymiz, chunki uyga vazifada ular ham bor.</p>
<p><b>Eng sodda shakllar.</b> Nuqta (A, B, C — bosh harflar bilan), to'g'ri chiziq (cheksiz, a yoki AB deb belgilanadi), nur (bir tomoni chegaralangan: OA nurda O — boshlang'ich nuqta), kesma (ikki uchi bor: AB kesma). Bir to'g'ri chiziqda yotgan $n$ ta nuqta $\dfrac{n(n-1)}{2}$ ta kesma hosil qiladi: masalan, 4 ta nuqta — $\dfrac{4 \cdot 3}{2} = 6$ ta kesma.</p>
<p><b>Kesmani o'lchash.</b> Agar C nuqta AB kesmada yotsa, $AB = AC + CB$. Kesmani teng ikkiga bo'luvchi nuqta uning <b>o'rtasi</b> deyiladi.</p>
<div class="box ex"><b>18-misol.</b> C nuqta AB kesmada yotadi, $AB = 15$ sm, AC kesma CB dan 3 sm uzun. CB ni toping.
<ol class="steps">
<li>$CB = x$, $AC = x + 3$.</li>
<li>$x + x + 3 = 15$, $2x = 12$, $x = 6$.</li>
</ol>
<p><b>Javob:</b> $CB = 6$ sm ($AC = 9$ sm).</p></div>
<p><b>Burchakni o'lchash.</b> Burchak transportir bilan gradusda o'lchanadi: transportir markazi burchak uchiga, nol chizig'i bir tomonga qo'yiladi. Burchakni teng ikkiga bo'luvchi nur — <b>bissektrisa</b>. Agar OC nur AOB burchak ichidan o'tsa, $\angle AOB = \angle AOC + \angle COB$.</p>
<p><b>Burchak turlari.</b> O'tkir ($0^\circ$ dan katta, $90^\circ$ dan kichik), to'g'ri ($90^\circ$), o'tmas ($90^\circ$ dan katta, $180^\circ$ dan kichik), yoyiq ($180^\circ$).</p>
<p><b>Perpendikulyar to'g'ri chiziqlar.</b> To'g'ri burchak ostida kesishgan to'g'ri chiziqlar perpendikulyar deyiladi: $a \perp b$. Ular kesishganda hosil bo'lgan to'rttala burchak $90^\circ$ ga teng. Nuqtadan to'g'ri chiziqqa tushirilgan perpendikulyar — nuqtadan to'g'ri chiziqqacha bo'lgan eng qisqa masofa.</p>
<figure class="fig"><svg viewBox="0 0 500 250" role="img" aria-label="Qo'shni burchaklar 110 va 70 gradus va ularning OM, ON bissektrisalari orasidagi 90 gradus"><line x1="40" y1="220" x2="460" y2="220" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="250" y1="220" x2="313.27" y2="46.16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="250" y1="220" x2="393.35" y2="119.62" stroke="var(--blue2)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="8 7"/><line x1="250" y1="220" x2="149.62" y2="76.65" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="8 7"/><path d="M310,220 A60 60 0 0 0 299.15,185.59" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="333.93" y="193.54" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">35°</text><path d="M299.15,185.59 A60 60 0 0 0 270.52,163.62" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="303.57" y="150.18" fill="var(--blue2)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">35°</text><path d="M270.52,163.62 A60 60 0 0 0 215.59,170.85" fill="none" stroke="var(--red)" stroke-width="2"/><text x="238.51" y="132.75" fill="var(--red)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">55°</text><path d="M215.59,170.85 A60 60 0 0 0 190,220" fill="none" stroke="var(--red)" stroke-width="2"/><text x="171.94" y="179.37" fill="var(--red)" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">55°</text><path d="M346.66,152.32 A118 118 0 0 0 182.32,123.34" fill="none" stroke="var(--blue2)" stroke-width="2"/><text x="274.66" y="80.16" fill="var(--blue2)" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="middle">90°</text><circle cx="250" cy="220" r="4" fill="currentColor"/><text x="40" y="238" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">A</text><text x="460" y="238" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">B</text><text x="250" y="238" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">O</text><text x="319.43" y="29.25" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">C</text><text x="408.09" y="109.3" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">M</text><text x="139.3" y="61.91" fill="currentColor" font-size="18" font-weight="800" text-anchor="middle" dominant-baseline="middle">N</text></svg><figcaption>AOB — to'g'ri chiziq, $\angle AOC = 110^\circ$, $\angle COB = 70^\circ$. OM va ON — bissektrisalar. $\angle MON = 35^\circ + 55^\circ = 90^\circ$.</figcaption></figure>
<div class="box ex"><b>19-misol.</b> Qo'shni burchaklar bissektrisalari orasidagi burchakni toping.
<ol class="steps">
<li>Qo'shni burchaklar $\alpha$ va $\beta$ bo'lsin: $\alpha + \beta = 180^\circ$.</li>
<li>Bissektrisalar ularni teng ikkiga bo'ladi, bissektrisalar orasidagi burchak $\dfrac{\alpha}{2} + \dfrac{\beta}{2} = \dfrac{\alpha + \beta}{2} = \dfrac{180^\circ}{2} = 90^\circ$.</li>
<li>Rasmdagi misolda: $110^\circ : 2 + 70^\circ : 2 = 55^\circ + 35^\circ = 90^\circ$.</li>
</ol>
<p><b>Javob:</b> $90^\circ$ — qo'shni burchaklarning bissektrisalari doim perpendikulyar.</p></div>
<div class="box ex"><b>20-misol.</b> $a \perp b$, ular O nuqtada kesishadi. O nuqtadan o'tgan c to'g'ri chiziq a bilan $35^\circ$ li burchak hosil qiladi. c va b orasidagi burchakni toping.
<ol class="steps">
<li>a va b orasidagi to'g'ri burchak c chiziq bilan ikki qismga bo'linadi.</li>
<li>$90^\circ - 35^\circ = 55^\circ$.</li>
</ol>
<p><b>Javob:</b> $55^\circ$.</p></div>

<h3>Hayotda: burchaklar har qadamda</h3>
<ul>
<li><b>Qaychi.</b> Qaychining ikki tig'i va ikki dastasi — ikki kesishgan to'g'ri chiziq. Tig'lar orasidagi burchak dastalar orasidagi burchakka teng: bu vertikal burchaklar.</li>
<li><b>Narvon.</b> Devorga suyalgan narvon, devor va yer to'g'ri burchakli uchburchak hosil qiladi. Narvon yer bilan $70^\circ$ hosil qilsa, devor bilan $90^\circ - 70^\circ = 20^\circ$ hosil qiladi.</li>
<li><b>Tom.</b> Ko'p uylarning tomi kesimi teng yonli uchburchak shaklida. Usta tom cho'qqisidagi burchakni bilsa, asosdagi burchaklarni hisoblab, taxtalarni to'g'ri kesadi.</li>
<li><b>Soat.</b> Soat siferblati — $360^\circ$, 12 ta bo'lak, har bir bo'lak $30^\circ$. Soat 4:00 da millar orasidagi burchak $4 \cdot 30^\circ = 120^\circ$.</li>
<li><b>Yo'l va ko'priklar.</b> Muhandislar ko'prik fermalarini uchburchaklardan yig'adi: uchburchak "qattiq" shakl, uning burchaklari tomonlar bilan aniq belgilanadi.</li>
</ul>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Chizmaga qarab "bu burchak to'g'ri burchakka o'xshaydi" deb $90^\circ$ deb olish. Burchak $90^\circ$ ekanini faqat shart (masalan, "kvadrat", "to'g'ri burchakli", "perpendikulyar") yoki kichik kvadrat belgisi aytadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Vertikal burchaklarni qo'shni burchaklar bilan adashtirish. Vertikal burchaklar <b>qarama-qarshi</b> turadi va <b>teng</b>; qo'shni burchaklar <b>yonma-yon</b> turadi va yig'indisi $180^\circ$.</div>

<h3>Xulosa</h3>
<ul>
<li>To'g'ri chiziqdagi burchaklar yig'indisi $180^\circ$; nuqta atrofidagi burchaklar yig'indisi $360^\circ$; vertikal burchaklar teng.</li>
<li>Uchburchak burchaklari yig'indisi $180^\circ$. Teng tomonli uchburchakda har bir burchak $60^\circ$; teng yonli uchburchakda asosdagi burchaklar teng; to'g'ri burchakli uchburchakda o'tkir burchaklar yig'indisi $90^\circ$.</li>
<li>Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.</li>
<li>To'rtburchak burchaklari yig'indisi $360^\circ$. Kvadrat va to'g'ri to'rtburchakda hamma burchak $90^\circ$; parallelogramm va rombda qarama-qarshi burchaklar teng, bir tomonga yopishganlari yig'indisi $180^\circ$; trapetsiyada yon tomonga yopishgan burchaklar yig'indisi $180^\circ$.</li>
<li>Murakkab shaklda: shakllarni aniqlang, ma'lum burchaklarni yozing, har qadamda bitta xossa qo'llang va sababini yozing, oxirida tekshiring.</li>
<li>Bosqich takrori: $AB = AC + CB$; bissektrisa burchakni teng ikkiga bo'ladi; burchak turlari — o'tkir, to'g'ri, o'tmas, yoyiq; perpendikulyar chiziqlar $90^\circ$ hosil qiladi.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`AOB — to'g'ri chiziq. OC va OD nurlar uning bir tomonida yotadi, $\angle AOC = 34^\circ$, $\angle COD = 90^\circ$. $\angle DOB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Uchala burchak birgalikda yoyiq burchakni tashkil qiladi: $\angle AOC + \angle COD + \angle DOB = 180^\circ$.</li><li>$\angle DOB = 180^\circ - 34^\circ - 90^\circ = 56^\circ$.</li></ol>`,
      a: String.raw`$56^\circ$`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $128^\circ$. Qolgan uchta burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>Unga vertikal burchak ham $128^\circ$ (vertikal burchaklar teng).</li><li>Unga qo'shni burchak: $180^\circ - 128^\circ = 52^\circ$.</li><li>To'rtinchi burchak $52^\circ$ ga vertikal, ya'ni $52^\circ$.</li><li>Tekshiruv: $128 + 52 + 128 + 52 = 360$ ✓.</li></ol>`,
      a: String.raw`$128^\circ$, $52^\circ$, $52^\circ$`
    },
    {
      q: String.raw`O nuqta atrofida to'rtta burchak bor: $2x$, $3x$, $85^\circ$ va $95^\circ$. $x$ ni va $2x$, $3x$ burchaklarni toping.`,
      steps: String.raw`<ol class="steps"><li>Nuqta atrofidagi burchaklar yig'indisi $360^\circ$: $2x + 3x + 85^\circ + 95^\circ = 360^\circ$.</li><li>$5x + 180^\circ = 360^\circ$, $5x = 180^\circ$, $x = 36^\circ$.</li><li>$2x = 72^\circ$, $3x = 108^\circ$.</li><li>Tekshiruv: $72 + 108 + 85 + 95 = 360$ ✓.</li></ol>`,
      a: String.raw`$x = 36^\circ$; $72^\circ$ va $108^\circ$`
    },
    {
      q: String.raw`Teng yonli uchburchakning uchidagi burchagi $54^\circ$. Asosdagi burchaklarini toping.`,
      steps: String.raw`<ol class="steps"><li>Asosdagi burchaklar yig'indisi: $180^\circ - 54^\circ = 126^\circ$.</li><li>Ular teng: $126^\circ : 2 = 63^\circ$.</li></ol>`,
      a: String.raw`$63^\circ$ va $63^\circ$`
    },
    {
      q: String.raw`ABCD parallelogrammda $\angle A = 118^\circ$. $\angle B$, $\angle C$ va $\angle D$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle B = 180^\circ - 118^\circ = 62^\circ$ (AB tomonga yopishgan burchaklar).</li><li>$\angle C = \angle A = 118^\circ$, $\angle D = \angle B = 62^\circ$ (qarama-qarshi burchaklar).</li><li>Tekshiruv: $118 + 62 + 118 + 62 = 360$ ✓.</li></ol>`,
      a: String.raw`$62^\circ$, $118^\circ$, $62^\circ$`
    },
    {
      q: String.raw`ABCD trapetsiyada $BC \parallel AD$, $\angle A = 48^\circ$, $\angle D = 70^\circ$. $\angle B$ va $\angle C$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>AB yon tomonga A va B burchaklar yopishgan: $\angle B = 180^\circ - 48^\circ = 132^\circ$.</li><li>CD yon tomonga C va D burchaklar yopishgan: $\angle C = 180^\circ - 70^\circ = 110^\circ$.</li><li>Tekshiruv: $48 + 132 + 110 + 70 = 360$ ✓.</li></ol>`,
      a: String.raw`$\angle B = 132^\circ$, $\angle C = 110^\circ$`
    },
    {
      q: String.raw`ABCD — kvadrat, M nuqta CD tomonda yotadi, $\angle BMD = 124^\circ$. $\angle CBM$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle BMC = 180^\circ - 124^\circ = 56^\circ$ (qo'shni burchaklar).</li><li>$\angle BCM = 90^\circ$ (kvadrat burchagi).</li><li>BCM uchburchakda: $\angle CBM = 180^\circ - 90^\circ - 56^\circ = 34^\circ$.</li></ol>`,
      a: String.raw`$34^\circ$`
    },
    {
      q: String.raw`ABCD rombda $\angle A = 50^\circ$, BD — diagonal. $\angle ABD$ va $\angle CBD$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>ABD uchburchakda $AB = AD$ (rombning tomonlari teng), demak u teng yonli: $\angle ABD = \angle ADB = (180^\circ - 50^\circ) : 2 = 65^\circ$.</li><li>$\angle ABC = 180^\circ - 50^\circ = 130^\circ$ (bir tomonga yopishgan burchaklar).</li><li>$\angle CBD = 130^\circ - 65^\circ = 65^\circ$. Demak, rombning diagonali uning burchagini teng ikkiga bo'ladi.</li></ol>`,
      a: String.raw`$65^\circ$ va $65^\circ$`
    },
    {
      q: String.raw`Uchburchakning burchaklari $x$, $2x$ va $x + 20^\circ$ ga teng. Har bir burchakni toping.`,
      steps: String.raw`<ol class="steps"><li>$x + 2x + (x + 20^\circ) = 180^\circ$.</li><li>$4x + 20^\circ = 180^\circ$, $4x = 160^\circ$, $x = 40^\circ$.</li><li>Burchaklar: $40^\circ$, $80^\circ$, $60^\circ$.</li></ol>`,
      a: String.raw`$40^\circ$, $80^\circ$, $60^\circ$`
    },
    {
      q: String.raw`(Takror) $\angle AOB = 140^\circ$. OC — uning bissektrisasi, OD — AOC burchakning bissektrisasi. $\angle DOB$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>$\angle AOC = \angle COB = 140^\circ : 2 = 70^\circ$.</li><li>$\angle DOC = 70^\circ : 2 = 35^\circ$.</li><li>$\angle DOB = \angle DOC + \angle COB = 35^\circ + 70^\circ = 105^\circ$.</li></ol>`,
      a: String.raw`$105^\circ$`
    },
    {
      q: String.raw`(Takror) C nuqta AB kesmada yotadi, $AB = 10$ sm, $AC = 6{,}4$ sm. CB ni toping. CB kesmaning o'rtasi M bo'lsa, AM ni toping.`,
      steps: String.raw`<ol class="steps"><li>$CB = AB - AC = 10 - 6{,}4 = 3{,}6$ sm.</li><li>$CM = 3{,}6 : 2 = 1{,}8$ sm.</li><li>$AM = AC + CM = 6{,}4 + 1{,}8 = 8{,}2$ sm.</li></ol>`,
      a: String.raw`$CB = 3{,}6$ sm; $AM = 8{,}2$ sm`
    },
    {
      q: String.raw`(Takror, daftaringizda chizing) Transportir yordamida $40^\circ$ li AOB burchak chizing. OA nurni O nuqtadan keyin davom ettirib, qo'shni BOC burchakni hosil qiling. BOC burchakni transportir bilan o'lchang va hisob bilan tekshiring. Bu qanday burchak?`,
      steps: String.raw`<ol class="steps"><li>Transportir markazini O ga, nol chizig'ini OA ga qo'yib, $40^\circ$ belgisi orqali OB nurni chizamiz.</li><li>OA ni davom ettirib OC nurni chizamiz: AOC — yoyiq burchak.</li><li>Hisob: $\angle BOC = 180^\circ - 40^\circ = 140^\circ$. O'lchashda ham taxminan $140^\circ$ chiqishi kerak.</li><li>$140^\circ$ — $90^\circ$ dan katta, $180^\circ$ dan kichik, demak o'tmas burchak.</li></ol>`,
      a: String.raw`$140^\circ$, o'tmas burchak`
    }
  ],
  homework: [
    { q: String.raw`AOB — to'g'ri chiziq, OC — nur, $\angle AOC = 47^\circ$. $\angle COB$ necha gradus?`, a: ["133", "133°"] },
    { q: String.raw`To'g'ri chiziqning bir tomonida bir nuqtadan chiqqan nurlar uchta burchak hosil qilgan: $38^\circ$, $90^\circ$ va $x$. $x$ ni toping.`, a: ["52", "52°"] },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $73^\circ$. Unga qo'shni burchak necha gradus?`, a: ["107", "107°"] },
    { q: String.raw`O nuqta atrofida to'rtta burchak bor: $95^\circ$, $110^\circ$, $68^\circ$ va $x$. $x$ ni toping.`, a: ["87", "87°"] },
    { q: String.raw`Uchburchakning ikki burchagi $48^\circ$ va $67^\circ$. Uchinchi burchagi necha gradus?`, a: ["65", "65°"] },
    { q: String.raw`To'g'ri burchakli uchburchakning o'tkir burchaklaridan biri $34^\circ$. Ikkinchi o'tkir burchagi necha gradus?`, a: ["56", "56°"] },
    { q: String.raw`Teng yonli uchburchakning uchidagi burchagi $40^\circ$. Asosdagi burchagi necha gradus?`, a: ["70", "70°"] },
    { q: String.raw`Teng yonli uchburchakning asosdagi burchagi $52^\circ$. Uchidagi burchagi necha gradus?`, a: ["76", "76°"] },
    { q: String.raw`Parallelogrammning bir burchagi $65^\circ$. Unga qo'shni (bir tomonga yopishgan) burchagi necha gradus?`, a: ["115", "115°"] },
    { q: String.raw`Rombning bir burchagi $128^\circ$. Rombning eng kichik burchagi necha gradus?`, a: ["52", "52°"] },
    { q: String.raw`ABCD trapetsiyada $BC \parallel AD$, $\angle A = 57^\circ$. $\angle B$ necha gradus?`, a: ["123", "123°"] },
    { q: String.raw`To'rtburchakning uchta burchagi $85^\circ$, $95^\circ$ va $110^\circ$. To'rtinchi burchagi necha gradus?`, a: ["70", "70°"] },
    { q: String.raw`Qo'shni burchaklardan biri ikkinchisidan 3 marta katta. Kichik burchak necha gradus?`, a: ["45", "45°"], hint: String.raw`Kichigini $x$ desangiz, $x + 3x = 180^\circ$.` },
    { q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikki vertikal burchak yig'indisi $130^\circ$. Qolgan burchaklardan biri necha gradus?`, a: ["115", "115°"], hint: String.raw`Avval har bir vertikal burchakni toping.` },
    { q: String.raw`Uchburchak burchaklari $2 : 3 : 4$ nisbatda. Eng katta burchagi necha gradus?`, a: ["80", "80°"] },
    { q: String.raw`ABC uchburchakda $\angle A = 60^\circ$, C uchidagi tashqi burchak $125^\circ$. $\angle B$ necha gradus?`, a: ["65", "65°"], hint: String.raw`Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.` },
    { q: String.raw`Teng yonli uchburchak asosidagi tashqi burchak $110^\circ$. Uchburchak uchidagi burchak necha gradus?`, a: ["40", "40°"] },
    { q: String.raw`ABCD kvadratda AC diagonal o'tkazilgan. $\angle CAD$ necha gradus?`, a: ["45", "45°"], hint: String.raw`ACD uchburchak — teng yonli va to'g'ri burchakli.` },
    { q: String.raw`ABCD to'g'ri to'rtburchakda AC diagonal o'tkazilgan, $\angle BAC = 28^\circ$. $\angle ACB$ necha gradus?`, a: ["62", "62°"] },
    { q: String.raw`ABCD rombda $\angle A = 70^\circ$, BD — diagonal. $\angle ABD$ necha gradus?`, a: ["55", "55°"] },
    { q: String.raw`ABC uchburchakda $\angle A = 50^\circ$, $\angle B = 70^\circ$. CD — C burchakning bissektrisasi (D nuqta AB tomonda). $\angle ADC$ necha gradus?`, a: ["100", "100°"], hint: String.raw`Avval $\angle C$ ni, keyin $\angle ACD$ ni toping.` },
    { q: String.raw`(Takror) C nuqta AB kesmada yotadi, $AC = 4{,}7$ sm, $CB = 3{,}8$ sm. AB necha santimetr?`, a: ["8,5", "8.5", "8,5 sm"] },
    { q: String.raw`(Takror) OC — AOB burchakning bissektrisasi, $\angle AOC = 37^\circ$. $\angle AOB$ necha gradus?`, a: ["74", "74°"] },
    { q: String.raw`(Takror) $AB = 12$ sm, M — AB kesmaning o'rtasi, K — MB kesmaning o'rtasi. AK necha santimetr?`, a: ["9", "9 sm"] },
    { q: String.raw`(Takror) Bir to'g'ri chiziqda A, B, C, D nuqtalar belgilangan. Uchlari shu nuqtalarda bo'lgan nechta kesma bor?`, a: ["6", "6 ta"] },
    { q: String.raw`(Takror) $91^\circ$ li burchak qanday burchak: o'tkir, to'g'ri, o'tmas yoki yoyiq? (Bitta so'z bilan yozing.)`, a: ["o'tmas", "otmas", "o'tmas burchak"] },
    { q: String.raw`(Takror) $a \perp b$, ular O nuqtada kesishadi. O nuqtadan o'tgan c to'g'ri chiziq a bilan $35^\circ$ li burchak hosil qiladi. c va b orasidagi burchak (kichigi) necha gradus?`, a: ["55", "55°"] },
    { q: String.raw`Uzunligi 15 sm bo'lgan ip ikki bo'lakka qirqildi, bo'laklardan biri ikkinchisidan 3 sm uzun. Qisqa bo'lak necha santimetr?`, a: ["6", "6 sm"] },
    { q: String.raw`Qaychi ochilganda tig'lari orasidagi burchak $28^\circ$ bo'ldi. Qaychi dastalari orasidagi burchak necha gradus?`, a: ["28", "28°"], hint: String.raw`Tig'lar va dastalar ikki kesishgan to'g'ri chiziq hosil qiladi.` },
    { q: String.raw`Narvon tik devorga suyab qo'yilgan va gorizontal yer bilan $68^\circ$ li burchak hosil qiladi. Narvon devor bilan qanday burchak hosil qiladi?`, a: ["22", "22°"] },
    { q: String.raw`Uy tomining kesimi teng yonli uchburchak, uning cho'qqisidagi burchak $110^\circ$. Tom asosidagi burchaklarning har biri necha gradus?`, a: ["35", "35°"] },
    { q: String.raw`Dumaloq pitsa markazdan 8 ta teng bo'lakka kesildi. Har bir bo'lak uchidagi burchak necha gradus?`, a: ["45", "45°"] },
    { q: String.raw`Bog'dagi favvoradan uchta yo'lak chiqadi. Ikki juft yo'lak orasidagi burchaklar $140^\circ$ va $95^\circ$. Uchinchi juft yo'lak orasidagi burchak necha gradus?`, a: ["125", "125°"] },
    { q: String.raw`Yig'ma stulning ikki oyog'i X harfi kabi kesishgan va oyoqlar orasidagi pastki burchak $50^\circ$. Oyoqlarning uchlari poldan bir xil masofada turadi, ya'ni oyoqlar va pol teng yonli uchburchak hosil qiladi. Har bir oyoq pol bilan qanday burchak hosil qiladi?`, a: ["65", "65°"] },
    { q: String.raw`Soat roppa-rosa 4:00 ni ko'rsatmoqda. Soat va minut millari orasidagi burchak necha gradus?`, a: ["120", "120°"] },
    { q: String.raw`Gulzor trapetsiya shaklida. Uning bir yon tomoniga yopishgan burchaklardan biri $64^\circ$. Shu yon tomonga yopishgan ikkinchi burchak necha gradus?`, a: ["116", "116°"] },
    { q: String.raw`★ ABC uchburchakda $AB = BC$, $\angle B = 36^\circ$. AD — A burchakning bissektrisasi (D nuqta BC tomonda). $\angle ADC$ necha gradus?`, a: ["72", "72°"], hint: String.raw`Asosdagi burchaklarni toping, keyin ADC uchburchakni qarang.` },
    { q: String.raw`★ Nuqta atrofidagi beshta burchak $1 : 2 : 3 : 4 : 5$ nisbatda. Eng katta burchak necha gradus?`, a: ["120", "120°"] },
    { q: String.raw`★ Soat 2:20 ni ko'rsatmoqda. Soat va minut millari orasidagi (kichik) burchak necha gradus?`, a: ["50", "50°"], hint: String.raw`Soat mili har minutda $0{,}5^\circ$ ga, minut mili esa $6^\circ$ ga buriladi.` },
    { q: String.raw`★ ABCD kvadrat ichida ABE teng tomonli uchburchak yasalgan (E nuqta kvadrat ichida). $\angle EDC$ necha gradus?`, a: ["15", "15°"], hint: String.raw`$AE = AB = AD$ — ADE uchburchak teng yonli. $\angle DAE$ ni toping.` }
  ],
  test: [
    {
      q: String.raw`AOB — to'g'ri chiziq, OC — nur, $\angle AOC = 120^\circ$. $\angle COB$ ni toping.`,
      o: [String.raw`$60^\circ$`, String.raw`$120^\circ$`, String.raw`$240^\circ$`, String.raw`$30^\circ$`],
      c: 0,
      e: String.raw`To'g'ri chiziqdagi burchaklar yig'indisi $180^\circ$: $180^\circ - 120^\circ = 60^\circ$. $240^\circ$ — $360^\circ$ dan ayirish xatosi.`
    },
    {
      q: String.raw`Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri $47^\circ$. Unga vertikal burchak nechaga teng?`,
      o: [String.raw`$133^\circ$`, String.raw`$43^\circ$`, String.raw`$47^\circ$`, String.raw`$313^\circ$`],
      c: 2,
      e: String.raw`Vertikal burchaklar teng: $47^\circ$. $133^\circ$ — qo'shni burchak, vertikal emas.`
    },
    {
      q: String.raw`Uchburchakning ikki burchagi $50^\circ$ va $60^\circ$. Uchinchi burchagi nechaga teng?`,
      o: [String.raw`$110^\circ$`, String.raw`$70^\circ$`, String.raw`$250^\circ$`, String.raw`$80^\circ$`],
      c: 1,
      e: String.raw`$180^\circ - 50^\circ - 60^\circ = 70^\circ$. $110^\circ$ — bu berilgan ikki burchak yig'indisi.`
    },
    {
      q: String.raw`Nuqta atrofidagi to'rtta burchakdan uchtasi $100^\circ$, $120^\circ$ va $75^\circ$. To'rtinchisini toping.`,
      o: [String.raw`$115^\circ$`, String.raw`$85^\circ$`, String.raw`$75^\circ$`, String.raw`$65^\circ$`],
      c: 3,
      e: String.raw`$360^\circ - (100^\circ + 120^\circ + 75^\circ) = 360^\circ - 295^\circ = 65^\circ$.`
    },
    {
      q: String.raw`Teng yonli uchburchakning uchidagi burchagi $80^\circ$. Asosdagi burchagi nechaga teng?`,
      o: [String.raw`$100^\circ$`, String.raw`$50^\circ$`, String.raw`$80^\circ$`, String.raw`$40^\circ$`],
      c: 1,
      e: String.raw`$(180^\circ - 80^\circ) : 2 = 50^\circ$. $100^\circ$ — ikkiga bo'lish unutilgan.`
    },
    {
      q: String.raw`Parallelogrammning bir burchagi $75^\circ$. Qolgan uch burchagi (aylanish tartibida) qanday?`,
      o: [String.raw`$75^\circ$, $75^\circ$, $75^\circ$`, String.raw`$115^\circ$, $75^\circ$, $115^\circ$`, String.raw`$105^\circ$, $75^\circ$, $105^\circ$`, String.raw`$95^\circ$, $75^\circ$, $95^\circ$`],
      c: 2,
      e: String.raw`Qo'shni burchak $180^\circ - 75^\circ = 105^\circ$, qarama-qarshi burchaklar teng: aylanib chiqsak $75^\circ, 105^\circ, 75^\circ, 105^\circ$. Boshqa variantlarda qo'shni burchaklar yig'indisi $180^\circ$ bo'lmaydi (masalan, $75^\circ + 115^\circ = 190^\circ$).`
    },
    {
      q: String.raw`Qo'shni burchaklardan biri ikkinchisidan 4 marta katta. Kichik burchakni toping.`,
      o: [String.raw`$36^\circ$`, String.raw`$45^\circ$`, String.raw`$72^\circ$`, String.raw`$144^\circ$`],
      c: 0,
      e: String.raw`$x + 4x = 180^\circ$, $5x = 180^\circ$, $x = 36^\circ$. $45^\circ$ — $180^\circ : 4$ xatosi; $144^\circ$ — katta burchak.`
    },
    {
      q: String.raw`Uy tomining kesimi teng yonli uchburchak, asosdagi burchaklari $28^\circ$ dan. Tom cho'qqisidagi burchak nechaga teng?`,
      o: [String.raw`$152^\circ$`, String.raw`$62^\circ$`, String.raw`$124^\circ$`, String.raw`$134^\circ$`],
      c: 2,
      e: String.raw`$180^\circ - 28^\circ - 28^\circ = 124^\circ$. $152^\circ$ — bitta asos burchagini ayirib qolish xatosi.`
    },
    {
      q: String.raw`Soat roppa-rosa 5:00 ni ko'rsatmoqda. Millar orasidagi burchak nechaga teng?`,
      o: [String.raw`$100^\circ$`, String.raw`$150^\circ$`, String.raw`$125^\circ$`, String.raw`$210^\circ$`],
      c: 1,
      e: String.raw`Siferblatning bir bo'lagi $360^\circ : 12 = 30^\circ$; 5 bo'lak — $150^\circ$. $210^\circ$ — katta (tashqi) burchak.`
    },
    {
      q: String.raw`ABC uchburchakda $\angle A = 40^\circ$, $\angle B = 60^\circ$, CD — C burchakning bissektrisasi (D nuqta AB tomonda). $\angle BDC$ ni toping.`,
      o: [String.raw`$100^\circ$`, String.raw`$40^\circ$`, String.raw`$60^\circ$`, String.raw`$80^\circ$`],
      c: 3,
      e: String.raw`$\angle C = 180^\circ - 40^\circ - 60^\circ = 80^\circ$, $\angle BCD = 40^\circ$, $\angle BDC = 180^\circ - 60^\circ - 40^\circ = 80^\circ$. $100^\circ$ — bu $\angle ADC$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1) — \"Geometrik shakllardagi noma'lum burchaklarni topish\" mavzusi, 115–125-betlar.",
    "Geometriya darsligi (G7) — eng sodda geometrik shakllar, kesma va burchakni o'lchash, burchak turlari, qo'shni va vertikal burchaklar, perpendikulyar to'g'ri chiziqlar mavzulari, 8–60-betlar.",
    "Evklid. \"Negizlar\" (Elementlar), I kitob — 15-taklif (vertikal burchaklar tengligi) va 32-taklif (uchburchak burchaklari yig'indisi).",
    "A. V. Pogorelov. \"Geometriya 7–11\". Moskva, Prosveshchenie.",
    "Encyclopaedia Britannica: \"Thales of Miletus\" maqolasi."
  ]
};
