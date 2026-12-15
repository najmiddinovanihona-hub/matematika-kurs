// 39-dars: Kuboid va kubning qirrasini topish
export default {
  n: 39,
  title: "Kuboid va kubning qirrasini topish",
  book: "M6-2, 29–35",
  goals: [
    "Bu darsdan keyin siz kuboid va kubni taniysiz, ularning yoqlari (6 ta), qirralari (12 ta) va uchlarini (8 ta) sanay olasiz hamda bo'yi, eni va balandligini ko'rsata olasiz.",
    "Bu darsdan keyin siz hajmni birlik kublar soni sifatida tushunasiz va kuboid hajmini $V = a \cdot b \cdot c$, kub hajmini $V = a \cdot a \cdot a = a^3$ formulasi bilan hisoblay olasiz.",
    "Bu darsdan keyin siz kuboidning hajmi va ikki qirrasi (yoki bir yog'ining yuzi) berilganda noma'lum qirrasini bo'lish orqali topa olasiz va javobni tekshira olasiz.",
    "Bu darsdan keyin siz kubning qirrasini yog'ining yuzidan (kvadrat ildiz) yoki hajmidan (kub ildiz) topa olasiz.",
    "Bu darsdan keyin siz litr va kub birliklarni bog'lab ($1 \text{ l} = 1 \text{ dm}^3 = 1000 \text{ sm}^3$) idish, hovuz, quti haqidagi hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Fazoviy jismlar — tekislikdan chiqib, uch o'lchovga o'tamiz</h3>
<p>Shu paytgacha biz asosan <b>tekis shakllar</b> bilan ishladik: kesma, burchak, uchburchak, to'rtburchak, doira. Ularni daftar varag'iga to'liq chizish mumkin — ularning faqat <b>uzunligi</b> va <b>eni</b> bor. Atrofimizdagi narsalar esa boshqacha: gugurt qutisi, g'isht, kitob, akvarium, xona, muz kubigi. Ularning uzunligi va enidan tashqari <b>balandligi</b> (qalinligi, chuqurligi) ham bor. Bunday narsalarning matematik modeli <b>fazoviy jismlar</b> deyiladi.</p>
<p>Bu darsda eng ko'p uchraydigan ikki fazoviy jism — <b>kuboid</b> va <b>kub</b> bilan tanishamiz, ularning hajmini eslaymiz va eng muhimi — hajm ma'lum bo'lganda <b>noma'lum qirrani topishni</b> o'rganamiz. Bu "teskari masala": hajm formulasini o'ngdan chapga o'qiymiz.</p>
<div class="box def"><b>Ta'rif.</b> Oltita to'g'ri to'rtburchak bilan chegaralangan jism <b>kuboid</b> deyiladi. Uning boshqa nomi — <b>to'g'ri burchakli parallelepiped</b>. G'isht, gugurt qutisi, shkaf, akvarium kuboid shaklida.</div>
<p>Kuboidni tashkil etuvchi qismlarning nomlarini yaxshi bilib olaylik:</p>
<ul>
<li><b>Yoq</b> — kuboidni chegaralovchi to'g'ri to'rtburchaklarning har biri. Kuboidning <b>6 ta yog'i</b> bor: old va orqa, ust va ost, chap va o'ng. Qarama-qarshi yoqlar o'zaro teng. Darslikda "bir yog'i yuzi", "bo'yalgan yog'i" kabi iboralar uchraydi — bu "yoq" so'zining egalik shakli.</li>
<li><b>Qirra</b> — ikki yoq tutashgan kesma. Kuboidning <b>12 ta qirrasi</b> bor.</li>
<li><b>Uch</b> — qirralar uchrashadigan nuqta. Kuboidning <b>8 ta uchi</b> bor; har bir uchda 3 ta qirra uchrashadi.</li>
<li><b>Asos</b> — kuboid turgan pastki yoq. Kuboidni qaysi yog'i bilan qo'ysak, o'sha yoq asos bo'ladi.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 540 300" role="img" aria-label="Kuboid: yoq, qirra, uch va o'lchamlar"><polygon points="70,262 310,262 310,102 70,102" fill="var(--soft)" stroke="none"/><line x1="158" y1="198" x2="398" y2="198" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="158" y1="198" x2="70" y2="262" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="158" y1="198" x2="158" y2="38" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="70" y1="262" x2="310" y2="262" stroke="currentColor" stroke-width="2.5"/><line x1="310" y1="262" x2="310" y2="102" stroke="currentColor" stroke-width="2.5"/><line x1="310" y1="102" x2="70" y2="102" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="102" x2="70" y2="262" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="102" x2="158" y2="38" stroke="currentColor" stroke-width="2.5"/><line x1="158" y1="38" x2="398" y2="38" stroke="currentColor" stroke-width="2.5"/><line x1="398" y1="38" x2="310" y2="102" stroke="currentColor" stroke-width="2.5"/><line x1="310" y1="262" x2="398" y2="198" stroke="currentColor" stroke-width="2.5"/><line x1="398" y1="198" x2="398" y2="38" stroke="currentColor" stroke-width="2.5"/><circle cx="70" cy="262" r="4" fill="var(--red)"/><circle cx="310" cy="262" r="4" fill="var(--red)"/><circle cx="310" cy="102" r="4" fill="var(--red)"/><circle cx="70" cy="102" r="4" fill="var(--red)"/><circle cx="158" cy="198" r="4" fill="var(--red)"/><circle cx="398" cy="198" r="4" fill="var(--red)"/><circle cx="398" cy="38" r="4" fill="var(--red)"/><circle cx="158" cy="38" r="4" fill="var(--red)"/><text x="190" y="286" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">bo'yi a</text><text x="388" y="242" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">eni b</text><text x="448" y="118" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">balandligi c</text><text x="115" y="244" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">yoq</text><line x1="40" y1="62" x2="114" y2="70" stroke="currentColor" stroke-width="1"/><text x="36" y="56" fill="currentColor" font-size="16" text-anchor="middle">qirra</text><line x1="428" y1="32" x2="398" y2="38" stroke="currentColor" stroke-width="1"/><text x="444" y="34" fill="currentColor" font-size="16" text-anchor="middle">uch</text><text x="278" y="190" fill="var(--red)" font-size="13" text-anchor="middle">ko'rinmas qirra</text></svg><figcaption>Kuboid: 6 yoq, 12 qirra, 8 uch (qizil nuqtalar). Ko'rinmas qirralar shtrix bilan chizilgan.</figcaption></figure>
<p>Chizmada ko'rinmaydigan (orqada qolgan) qirralar <b>shtrix chiziq</b> bilan chiziladi. Shunday chizilgan rasm jismni "shaffof" qilib ko'rsatadi va barcha qirralarni sanashga yordam beradi. Daftarda kuboid chizishni shunday o'rganing: avval old yoqni (to'g'ri to'rtburchak) chizing, so'ng uning to'rt uchidan bir xil yo'nalishda bir xil uzunlikdagi qiya kesmalar o'tkazing va ularning uchlarini tutashtiring; orqadagi ko'rinmas qirralarni shtrix qiling.</p>
<div class="box tip"><b>Eslab qoling.</b> Kuboid: <b>6 yoq, 12 qirra, 8 uch</b>. Tekshirish uchun Eyler formulasidan foydalanish mumkin: $\text{uchlar} + \text{yoqlar} - \text{qirralar} = 8 + 6 - 12 = 2$. Bu tenglik har qanday "teshiksiz" ko'pyoq uchun bajariladi.</div>

<h3>Uchta o'lcham: bo'yi, eni, balandligi — 12 qirra uch guruhga bo'linadi</h3>
<p>Kuboidning 12 ta qirrasi uch guruhga bo'linadi va har bir guruhda <b>4 ta teng qirra</b> bor:</p>
<ul>
<li>4 ta qirra — kuboidning <b>bo'yi</b> (uzunligi), odatda $a$ bilan belgilanadi;</li>
<li>4 ta qirra — kuboidning <b>eni</b>, $b$ bilan belgilanadi;</li>
<li>4 ta qirra — kuboidning <b>balandligi</b>, $c$ (yoki $h$) bilan belgilanadi.</li>
</ul>
<p>Shuning uchun kuboidni to'liq bilish uchun faqat uchta son — uning <b>o'lchamlari</b> kifoya. "Kuboidning o'lchamlari 8 m, 4 m va 3 m" deyilsa, bo'yi 8 m, eni 4 m, balandligi 3 m ekanini tushunamiz. Bitta uchdan chiqqan uchta qirra aynan shu uch o'lchamni ko'rsatadi.</p>
<div class="box def"><b>Ta'rif.</b> Barcha qirralari teng bo'lgan kuboid <b>kub</b> deyiladi. Kubning 6 ta yog'i — teng kvadratlar. Kubni bitta son — <b>qirrasining uzunligi</b> $a$ to'liq aniqlaydi. O'yin soqqasi, muz kubigi, Rubik kubigi — kub shaklida.</div>
<figure class="fig"><svg viewBox="0 0 560 290" role="img" aria-label="Kub va kuboid qirralarining uch guruhi"><polygon points="60,230 220,230 220,70 60,70" fill="var(--soft)" stroke="none"/><line x1="148" y1="166" x2="308" y2="166" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="148" y1="166" x2="60" y2="230" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="148" y1="166" x2="148" y2="6" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="60" y1="230" x2="220" y2="230" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="230" x2="220" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="70" x2="60" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="70" x2="60" y2="230" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="70" x2="148" y2="6" stroke="currentColor" stroke-width="2.5"/><line x1="148" y1="6" x2="308" y2="6" stroke="currentColor" stroke-width="2.5"/><line x1="308" y1="6" x2="220" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="220" y1="230" x2="308" y2="166" stroke="currentColor" stroke-width="2.5"/><line x1="308" y1="166" x2="308" y2="6" stroke="currentColor" stroke-width="2.5"/><text x="140" y="254" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">a</text><text x="44" y="150" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">a</text><text x="280" y="208" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">a</text><text x="140" y="30" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">Kub: barcha qirralar = a</text><line x1="379.5" y1="194" x2="529.5" y2="194" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><line x1="379.5" y1="194" x2="330" y2="230" stroke="var(--blue2)" stroke-width="2" stroke-dasharray="6 5"/><line x1="379.5" y1="194" x2="379.5" y2="104" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="330" y1="230" x2="480" y2="230" stroke="var(--red)" stroke-width="3"/><line x1="480" y1="230" x2="480" y2="140" stroke="currentColor" stroke-width="3"/><line x1="480" y1="140" x2="330" y2="140" stroke="var(--red)" stroke-width="3"/><line x1="330" y1="140" x2="330" y2="230" stroke="currentColor" stroke-width="3"/><line x1="330" y1="140" x2="379.5" y2="104" stroke="var(--blue2)" stroke-width="3"/><line x1="379.5" y1="104" x2="529.5" y2="104" stroke="var(--red)" stroke-width="3"/><line x1="529.5" y1="104" x2="480" y2="140" stroke="var(--blue2)" stroke-width="3"/><line x1="480" y1="230" x2="529.5" y2="194" stroke="var(--blue2)" stroke-width="3"/><line x1="529.5" y1="194" x2="529.5" y2="104" stroke="currentColor" stroke-width="3"/><text x="440" y="30" fill="currentColor" font-size="14" text-anchor="middle">4 bo'yi + 4 eni + 4 balandlik</text><text x="440" y="278" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">L = 4(a + b + c)</text></svg><figcaption>Chapda: kubning barcha qirralari teng. O'ngda: kuboid qirralari 3 guruh — 4 tadan teng qirra (qizil — bo'yi, ko'k — eni, qora — balandligi).</figcaption></figure>
<p>Qirralar uch guruhga bo'linishi bizga <b>barcha qirralar uzunliklari yig'indisini</b> topish formulasini beradi. Masalan, kuboid shaklidagi karkasni (sinchni) simdan yasash uchun qancha sim kerakligini shu formula aytadi:</p>
<div class="box rule"><b>Qoida.</b> Kuboid barcha qirralarining yig'indisi: $L = 4a + 4b + 4c = 4 \cdot (a + b + c)$. Kub uchun: $L = 12a$. Demak, kubning qirrasi $a = L : 12$.</div>
<div class="box ex"><b>1-misol.</b> Uzunligi 96 sm bo'lgan simning hammasi kub karkasini yasashga ishlatildi. Kubning qirrasi necha sm?
<ol class="steps">
<li>Kubning 12 ta teng qirrasi bor: $12 \cdot a = 96$.</li>
<li>$a = 96 : 12 = 8$ sm.</li>
<li>Tekshirish: $12 \cdot 8 = 96$ sm — to'g'ri.</li>
</ol>
<p><b>Javob:</b> 8 sm.</p></div>
<div class="box ex"><b>2-misol.</b> Kuboid barcha qirralarining yig'indisi 72 sm, bo'yi 8 sm, eni 6 sm. Balandligini toping.
<ol class="steps">
<li>$4 \cdot (a + b + c) = 72$, demak $a + b + c = 72 : 4 = 18$ sm.</li>
<li>$c = 18 - 8 - 6 = 4$ sm.</li>
<li>Tekshirish: $4 \cdot (8 + 6 + 4) = 4 \cdot 18 = 72$ sm.</li>
</ol>
<p><b>Javob:</b> 4 sm.</p></div>

<h3>Hajm — jism ichiga nechta birlik kub sig'adi</h3>
<p>Jismning <b>hajmi</b> — u fazoda qancha joy egallashini ko'rsatuvchi kattalik. Uzunlikni kesma (1 sm, 1 m) bilan, yuzni kvadrat (1 sm², 1 m²) bilan o'lchaganimiz kabi, hajmni <b>birlik kub</b> bilan o'lchaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Qirrasi 1 sm bo'lgan kubning hajmi <b>1 kub santimetr</b> ($1 \text{ sm}^3$) deyiladi. Xuddi shunday: $1 \text{ mm}^3$, $1 \text{ dm}^3$, $1 \text{ m}^3$. Jismning hajmi — uning ichiga joylashadigan birlik kublar soni.</div>
<p>Bo'yi 4 sm, eni 3 sm, balandligi 2 sm bo'lgan kuboidni birlik kublardan teramiz. Pastki qatlamga $4 \cdot 3 = 12$ ta kub sig'adi. Shunday qatlamlardan 2 tasi bor. Jami: $12 \cdot 2 = 24$ ta kub. Demak, hajm $24 \text{ sm}^3$.</p>
<figure class="fig"><svg viewBox="0 0 560 290" role="img" aria-label="24 ta birlik kubdan kuboid"><g ><polygon points="104,216.56 148,216.56 148,172.56 104,172.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,172.56 148,172.56 170,155.84 126,155.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,216.56 170,199.84 170,155.84 148,172.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="148,216.56 192,216.56 192,172.56 148,172.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,172.56 192,172.56 214,155.84 170,155.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,216.56 214,199.84 214,155.84 192,172.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="192,216.56 236,216.56 236,172.56 192,172.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,172.56 236,172.56 258,155.84 214,155.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,216.56 258,199.84 258,155.84 236,172.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="236,216.56 280,216.56 280,172.56 236,172.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,172.56 280,172.56 302,155.84 258,155.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="280,216.56 302,199.84 302,155.84 280,172.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="104,172.56 148,172.56 148,128.56 104,128.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,128.56 148,128.56 170,111.84 126,111.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,172.56 170,155.84 170,111.84 148,128.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="148,172.56 192,172.56 192,128.56 148,128.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,128.56 192,128.56 214,111.84 170,111.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,172.56 214,155.84 214,111.84 192,128.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="192,172.56 236,172.56 236,128.56 192,128.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,128.56 236,128.56 258,111.84 214,111.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,172.56 258,155.84 258,111.84 236,128.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="236,172.56 280,172.56 280,128.56 236,128.56" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,128.56 280,128.56 302,111.84 258,111.84" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="280,172.56 302,155.84 302,111.84 280,128.56" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="82,233.28 126,233.28 126,189.28 82,189.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="82,189.28 126,189.28 148,172.56 104,172.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="126,233.28 148,216.56 148,172.56 126,189.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="126,233.28 170,233.28 170,189.28 126,189.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="126,189.28 170,189.28 192,172.56 148,172.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="170,233.28 192,216.56 192,172.56 170,189.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="170,233.28 214,233.28 214,189.28 170,189.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="170,189.28 214,189.28 236,172.56 192,172.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="214,233.28 236,216.56 236,172.56 214,189.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="214,233.28 258,233.28 258,189.28 214,189.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="214,189.28 258,189.28 280,172.56 236,172.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="258,233.28 280,216.56 280,172.56 258,189.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="82,189.28 126,189.28 126,145.28 82,145.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="82,145.28 126,145.28 148,128.56 104,128.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="126,189.28 148,172.56 148,128.56 126,145.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="126,189.28 170,189.28 170,145.28 126,145.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="126,145.28 170,145.28 192,128.56 148,128.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="170,189.28 192,172.56 192,128.56 170,145.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="170,189.28 214,189.28 214,145.28 170,145.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="170,145.28 214,145.28 236,128.56 192,128.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="214,189.28 236,172.56 236,128.56 214,145.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="214,189.28 258,189.28 258,145.28 214,145.28" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="214,145.28 258,145.28 280,128.56 236,128.56" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="258,189.28 280,172.56 280,128.56 258,145.28" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="60,250 104,250 104,206 60,206" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="60,206 104,206 126,189.28 82,189.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,250 126,233.28 126,189.28 104,206" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="104,250 148,250 148,206 104,206" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,206 148,206 170,189.28 126,189.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,250 170,233.28 170,189.28 148,206" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="148,250 192,250 192,206 148,206" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,206 192,206 214,189.28 170,189.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,250 214,233.28 214,189.28 192,206" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="192,250 236,250 236,206 192,206" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,206 236,206 258,189.28 214,189.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,250 258,233.28 258,189.28 236,206" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="60,206 104,206 104,162 60,162" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="60,162 104,162 126,145.28 82,145.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,206 126,189.28 126,145.28 104,162" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="104,206 148,206 148,162 104,162" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="104,162 148,162 170,145.28 126,145.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,206 170,189.28 170,145.28 148,162" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="148,206 192,206 192,162 148,162" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="148,162 192,162 214,145.28 170,145.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,206 214,189.28 214,145.28 192,162" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><g ><polygon points="192,206 236,206 236,162 192,162" fill="var(--blue2)" stroke="currentColor" stroke-width="1.2"/><polygon points="192,162 236,162 258,145.28 214,145.28" fill="var(--soft)" stroke="currentColor" stroke-width="1.2"/><polygon points="236,206 258,189.28 258,145.28 236,162" fill="var(--line)" stroke="currentColor" stroke-width="1.2"/></g><text x="148" y="276" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">bo'yi 4</text><text x="309" y="230.92" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">eni 3</text><text x="30" y="206" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">2</text><text x="340" y="120" fill="currentColor" font-size="16">1-qatlam: 4 · 3 = 12</text><text x="340" y="150" fill="currentColor" font-size="16">2 qatlam: 12 · 2 = 24</text><text x="340" y="180" fill="var(--red)" font-size="17" font-weight="700">V = 4 · 3 · 2 = 24 sm³</text></svg><figcaption>Bo'yi 4, eni 3, balandligi 2 bo'lgan kuboid 24 ta birlik kubdan iborat: har qatlamda 12 ta, 2 ta qatlam.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Kuboidning hajmi uning uchta o'lchami ko'paytmasiga teng:
$$V = a \cdot b \cdot c \quad (\text{hajm} = \text{bo'yi} \cdot \text{eni} \cdot \text{balandligi}).$$
Pastki qatlamdagi kublar soni — asosning yuzi $S = a \cdot b$, qatlamlar soni — balandlik $c$. Shuning uchun $V = S \cdot c$ (hajm = asos yuzi · balandlik).<br>
Kubning hajmi: $V = a \cdot a \cdot a = a^3$ ("a kub" deb o'qiladi). Sonning uchinchi darajasi aynan shuning uchun "kub" deb ataladi!</div>
<div class="box ex"><b>3-misol.</b> O'lchamlari 32 sm, 18 sm va 20 sm bo'lgan akvariumning $\frac{2}{3}$ qismi suv bilan to'ldirildi. Akvariumdagi suvning hajmini toping.
<ol class="steps">
<li>Akvarium hajmi: $V = 32 \cdot 18 \cdot 20 = 11\,520 \text{ sm}^3$.</li>
<li>Suv hajmi: $\frac{2}{3} \cdot 11\,520 = 11\,520 : 3 \cdot 2 = 3840 \cdot 2 = 7680 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> $7680 \text{ sm}^3$ (bu 7,68 litr).</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Hajmni hisoblashda o'lchamlar har xil birlikda berilgan bo'lsa (masalan, 2 m va 50 sm), ularni ko'paytirishdan oldin <b>bir xil birlikka</b> keltiring. Aks holda javob 100 marta, 1000 marta xato chiqadi.</div>

<h3>Hajm birliklari va litr</h3>
<p>Suyuqliklar hajmi ko'pincha <b>litr</b>da o'lchanadi. Litr — qirrasi 1 dm (10 sm) bo'lgan kubning hajmi. Bunday kubga $10 \cdot 10 \cdot 10 = 1000$ ta $1 \text{ sm}^3$ li kubcha sig'adi.</p>
<table class="tbl">
<tr><th>Birliklar</th><th>Bog'lanish</th><th>Nega?</th></tr>
<tr><td>$1 \text{ sm}^3$ va $\text{mm}^3$</td><td>$1 \text{ sm}^3 = 1000 \text{ mm}^3$</td><td>$10 \cdot 10 \cdot 10$</td></tr>
<tr><td>$1 \text{ dm}^3$ va $\text{sm}^3$</td><td>$1 \text{ dm}^3 = 1000 \text{ sm}^3$</td><td>$10 \cdot 10 \cdot 10$</td></tr>
<tr><td>$1 \text{ m}^3$ va $\text{dm}^3$</td><td>$1 \text{ m}^3 = 1000 \text{ dm}^3$</td><td>$10 \cdot 10 \cdot 10$</td></tr>
<tr><td>litr</td><td>$1 \text{ l} = 1 \text{ dm}^3 = 1000 \text{ sm}^3$</td><td>ta'rif bo'yicha</td></tr>
<tr><td>millilitr</td><td>$1 \text{ ml} = 1 \text{ sm}^3$</td><td>$1 \text{ l} = 1000 \text{ ml}$</td></tr>
<tr><td>$1 \text{ m}^3$ va litr</td><td>$1 \text{ m}^3 = 1000 \text{ l}$</td><td>$1000 \text{ dm}^3$</td></tr>
</table>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "1 m = 100 sm, demak $1 \text{ m}^3 = 100 \text{ sm}^3$" — noto'g'ri! Kubning har bir o'lchami 100 marta ortadi, hajm esa $100 \cdot 100 \cdot 100 = 1\,000\,000$ marta. To'g'risi: $1 \text{ m}^3 = 1\,000\,000 \text{ sm}^3$.</div>
<div class="box fact"><b>Hayotda.</b> Shampun idishidagi "250 ml" yozuvi uning hajmi $250 \text{ sm}^3$ ekanini bildiradi. Bir chelak suv taxminan 10 litr, ya'ni $10 \text{ dm}^3$. Vannaga taxminan 200 litr suv sig'adi. Uyning suv hisoblagichi esa sarfni $\text{m}^3$ da ko'rsatadi: $1 \text{ m}^3$ — bu 1000 litr, ya'ni 100 chelak suv!</div>

<h3>Kuboidning uchinchi qirrasi: hajmni qolgan ikki qirra ko'paytmasiga bo'lamiz</h3>
<p>Endi asosiy savol. Kuboidning hajmi va ikki qirrasi ma'lum, uchinchisi noma'lum. Uni qanday topamiz? Formulaga qaraylik: $V = a \cdot b \cdot c$. Bu yerda $V$ — ko'paytma, $a \cdot b$ — bitta ko'paytuvchi, $c$ — ikkinchi ko'paytuvchi. Noma'lum ko'paytuvchini topish uchun ko'paytmani ma'lum ko'paytuvchiga bo'lamiz:</p>
<div class="box rule"><b>Qoida.</b> Kuboidning noma'lum qirrasi = hajm : (qolgan ikki qirra ko'paytmasi):
$$c = \frac{V}{a \cdot b}, \qquad a = \frac{V}{b \cdot c}, \qquad b = \frac{V}{a \cdot c}.$$
Masalan: balandligi $= \dfrac{\text{hajmi}}{\text{bo'yi} \cdot \text{eni}}$.</div>
<p>Birlik kublar bilan tushuntirsak: 24 ta kubdan bo'yi 4, eni 3 bo'lgan kuboid yasasak, har bir qatlamga $4 \cdot 3 = 12$ ta kub ketadi. 24 ta kubdan nechta qatlam chiqadi? $24 : 12 = 2$ ta. Demak, balandligi 2 birlik.</p>
<div class="box ex"><b>4-misol.</b> Kuboidning hajmi $432 \text{ sm}^3$, balandligi 6 sm, eni 8 sm. Kuboidning bo'yini toping.
<ol class="steps">
<li>Formula: $\text{bo'yi} = \dfrac{\text{hajmi}}{\text{eni} \cdot \text{balandligi}}$.</li>
<li>Ma'lum qirralar ko'paytmasi: $8 \cdot 6 = 48$.</li>
<li>$\text{bo'yi} = 432 : 48 = 9$ sm.</li>
<li>Tekshirish: $9 \cdot 8 \cdot 6 = 72 \cdot 6 = 432 \text{ sm}^3$ — to'g'ri.</li>
</ol>
<p><b>Javob:</b> 9 sm.</p></div>
<div class="box ex"><b>5-misol.</b> Kuboidning hajmi $490 \text{ m}^3$, bo'yi 7 m, balandligi 14 m. Enini toping.
<ol class="steps">
<li>$7 \cdot 14 = 98$.</li>
<li>$\text{eni} = 490 : 98 = 5$ m.</li>
<li>Tekshirish: $7 \cdot 5 \cdot 14 = 490 \text{ m}^3$.</li>
</ol>
<p><b>Javob:</b> 5 m.</p></div>
<div class="box ex"><b>6-misol.</b> Kuboidning hajmi $357 \text{ sm}^3$, bo'yi 8,5 sm, eni 6 sm. Balandligini toping.
<ol class="steps">
<li>$8{,}5 \cdot 6 = 51$.</li>
<li>$\text{balandligi} = 357 : 51 = 7$ sm.</li>
<li>Tekshirish: $8{,}5 \cdot 6 \cdot 7 = 51 \cdot 7 = 357 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> 7 sm.</p></div>
<div class="box ex"><b>7-misol.</b> Kuboid shaklidagi qutining bo'yi 12 sm, eni 8 sm, hajmi $912 \text{ sm}^3$. Qutining balandligini toping.
<ol class="steps">
<li>$12 \cdot 8 = 96$.</li>
<li>$912 : 96 = 9{,}5$ sm (bo'lish qoldiqsiz chiqmadi — o'nli kasrgacha davom ettiramiz: $96 \cdot 9 = 864$, qoldiq 48, $480 : 96 = 5$).</li>
<li>Tekshirish: $12 \cdot 8 \cdot 9{,}5 = 96 \cdot 9{,}5 = 912 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> 9,5 sm.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Hajmni ikki qirraning <b>yig'indisiga</b> bo'lish: $144 : (6 + 3) = 16$ — noto'g'ri! Hajm qirralar <b>ko'paytmasi</b>, shuning uchun bo'linuvchi ham ko'paytma bo'ladi: $144 : (6 \cdot 3) = 144 : 18 = 8$. Har doim tekshiring: $6 \cdot 3 \cdot 8 = 144$ — to'g'ri; $6 \cdot 3 \cdot 16 = 288$ — noto'g'ri.</div>

<h3>Yoqning yuzi berilsa: hajmni shu yuzga bo'lamiz</h3>
<p>Ba'zan ikki qirra o'rniga kuboidning <b>bir yog'ining yuzi</b> beriladi. Bu yanada qulay: ikki qirra ko'paytmasi allaqachon hisoblab qo'yilgan! Kuboidning pastki yog'i — asosi. Asos yuzi $S = a \cdot b$, shuning uchun:</p>
$$V = S \cdot h \quad \Longrightarrow \quad h = \frac{V}{S} \quad (\text{balandlik} = \text{hajm} : \text{asos yuzi}).$$
<figure class="fig"><svg viewBox="0 0 520 280" role="img" aria-label="Asos yuzi va balandlik"><polygon points="70,240 286,240 365.2,182.4 149.2,182.4" fill="var(--blue2)" fill-opacity="0.45" stroke="none"/><line x1="149.2" y1="182.4" x2="365.2" y2="182.4" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="149.2" y1="182.4" x2="70" y2="240" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="149.2" y1="182.4" x2="149.2" y2="2.4" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="70" y1="240" x2="286" y2="240" stroke="currentColor" stroke-width="2.5"/><line x1="286" y1="240" x2="286" y2="60" stroke="currentColor" stroke-width="2.5"/><line x1="286" y1="60" x2="70" y2="60" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="60" x2="70" y2="240" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="60" x2="149.2" y2="2.4" stroke="currentColor" stroke-width="2.5"/><line x1="149.2" y1="2.4" x2="365.2" y2="2.4" stroke="currentColor" stroke-width="2.5"/><line x1="365.2" y1="2.4" x2="286" y2="60" stroke="currentColor" stroke-width="2.5"/><line x1="286" y1="240" x2="365.2" y2="182.4" stroke="currentColor" stroke-width="2.5"/><line x1="365.2" y1="182.4" x2="365.2" y2="2.4" stroke="currentColor" stroke-width="2.5"/><text x="217.6" y="217.2" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">S = a · b</text><line x1="387.2" y1="182.4" x2="387.2" y2="2.4" stroke="var(--red)" stroke-width="2.5"/><text x="405.2" y="92.4" fill="var(--red)" font-size="20" text-anchor="middle" font-weight="700">h</text><text x="380" y="110" fill="currentColor" font-size="20" font-weight="700">V = S · h</text><text x="380" y="145" fill="var(--red)" font-size="20" font-weight="700">h = V : S</text></svg><figcaption>Asos yuzi S ni balandlik h ga ko'paytirsak — hajm. Teskarisi: h = V : S.</figcaption></figure>
<div class="box ex"><b>8-misol.</b> Kuboid asosining yuzi $70 \text{ sm}^2$, hajmi $840 \text{ sm}^3$. Balandligini toping.
<ol class="steps">
<li>$h = V : S = 840 : 70 = 12$ sm.</li>
<li>Tekshirish: $70 \cdot 12 = 840 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> 12 sm.</p></div>
<p>Qaysi yoq berilganining farqi yo'q: <b>hajmni istalgan yoqning yuziga bo'lsak, shu yoqqa perpendikulyar qirra chiqadi</b>. Kuboidni qaysi yog'i bilan qo'ysak, o'sha yoq asos bo'ladi, unga tik qirra esa balandlik.</p>
<div class="box ex"><b>9-misol.</b> Kuboidning hajmi $1190 \text{ sm}^3$, bo'yalgan (yon) yog'ining yuzi $85 \text{ sm}^2$. Shu yoqqa perpendikulyar qirra — kuboidning bo'yi. Uni toping.
<ol class="steps">
<li>$\text{bo'yi} = 1190 : 85 = 14$ sm.</li>
<li>Tekshirish: $85 \cdot 14 = 1190 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> 14 sm.</p></div>
<div class="box ex"><b>10-misol.</b> Kuboidning hajmi $448 \text{ m}^3$, old yog'ining yuzi $112 \text{ m}^2$. Noma'lum qirra (eni)ni toping.
<ol class="steps">
<li>$\text{eni} = 448 : 112 = 4$ m.</li>
<li>Tekshirish: $112 \cdot 4 = 448 \text{ m}^3$.</li>
</ol>
<p><b>Javob:</b> 4 m.</p></div>
<p><b>Bitta hajm — ko'p kuboid.</b> Qirrasi 1 sm bo'lgan 36 ta kubchadan turli kuboidlar yasash mumkin. Ularning hajmi bir xil — $36 \text{ sm}^3$, lekin asosi va balandligi har xil:</p>
<table class="tbl">
<tr><th>Kuboid</th><th>Bo'yi</th><th>Eni</th><th>Asos yuzi</th><th>Balandligi $= 36 : S$</th></tr>
<tr><td>A</td><td>4</td><td>3</td><td>12</td><td>3</td></tr>
<tr><td>B</td><td>6</td><td>3</td><td>18</td><td>2</td></tr>
<tr><td>C</td><td>9</td><td>4</td><td>36</td><td>1</td></tr>
<tr><td>D</td><td>3</td><td>3</td><td>9</td><td>4</td></tr>
<tr><td>E</td><td>2</td><td>2</td><td>4</td><td>9</td></tr>
</table>
<p>Ko'rinib turibdiki, asos yuzi qancha katta bo'lsa, balandlik shuncha kichik. Asos yuzi 2 marta ortsa, balandlik 2 marta kamayadi — ular <b>teskari proporsional</b>. Shuning uchun keng idishga quyilgan suv past, tor idishga quyilgan xuddi shuncha suv baland turadi.</p>

<h3>Kubning qirrasi yog'ining yuzidan: kvadrat ildiz</h3>
<p>Kubning har bir yog'i — kvadrat. Kvadratning yuzi $S = a \cdot a = a^2$. Yuz berilgan bo'lsa, qirrani topish uchun <b>o'zini o'ziga ko'paytirganda</b> shu yuz chiqadigan sonni izlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Kvadrati $S$ ga teng bo'lgan manfiy bo'lmagan son $S$ ning <b>kvadrat ildizi</b> deyiladi va $\sqrt{S}$ deb yoziladi. $\sqrt{196}$ — "kvadrat ildiz ostida 196" deb o'qiladi. $\sqrt{196} = 14$, chunki $14 \cdot 14 = 196$.</div>
<div class="box rule"><b>Qoida.</b> Kub yog'ining yuzi $S$ bo'lsa, qirrasi $a = \sqrt{S}$. (Kvadratning tomoni ham xuddi shunday: tomon $= \sqrt{\text{yuz}}$.)</div>
<figure class="fig"><svg viewBox="0 0 500 270" role="img" aria-label="Kvadrat yuzi va tomoni"><rect x="40" y="30" width="204" height="204" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><line x1="74" y1="30" x2="74" y2="234" stroke="var(--line)" stroke-width="1"/><line x1="40" y1="64" x2="244" y2="64" stroke="var(--line)" stroke-width="1"/><line x1="108" y1="30" x2="108" y2="234" stroke="var(--line)" stroke-width="1"/><line x1="40" y1="98" x2="244" y2="98" stroke="var(--line)" stroke-width="1"/><line x1="142" y1="30" x2="142" y2="234" stroke="var(--line)" stroke-width="1"/><line x1="40" y1="132" x2="244" y2="132" stroke="var(--line)" stroke-width="1"/><line x1="176" y1="30" x2="176" y2="234" stroke="var(--line)" stroke-width="1"/><line x1="40" y1="166" x2="244" y2="166" stroke="var(--line)" stroke-width="1"/><line x1="210" y1="30" x2="210" y2="234" stroke="var(--line)" stroke-width="1"/><line x1="40" y1="200" x2="244" y2="200" stroke="var(--line)" stroke-width="1"/><text x="142" y="258" fill="var(--blue2)" font-size="16" text-anchor="middle" font-weight="700">a = 6</text><text x="142" y="138" fill="currentColor" font-size="22" text-anchor="middle" font-weight="700">S = 36</text><text x="300" y="90" fill="currentColor" font-size="18">a · a = 36</text><text x="300" y="125" fill="var(--red)" font-size="20" font-weight="700">a = √36 = 6</text><text x="300" y="175" fill="currentColor" font-size="18">a · a · a = 125</text><text x="300" y="210" fill="var(--red)" font-size="20" font-weight="700">a = ∛125 = 5</text></svg><figcaption>Yuzi 36 bo'lgan kvadrat 6 × 6 katakdan iborat: tomoni √36 = 6. Hajm uchun esa kub ildiz olinadi.</figcaption></figure>
<div class="box ex"><b>11-misol.</b> Kubning bo'yalgan yog'i yuzi $36 \text{ sm}^2$. Kubning qirrasini toping.
<ol class="steps">
<li>Qirra · qirra $= 36$. Qaysi son o'ziga ko'paytirilganda 36 chiqadi? $6 \cdot 6 = 36$.</li>
<li>Demak, $a = \sqrt{36} = 6$ sm.</li>
</ol>
<p><b>Javob:</b> 6 sm.</p></div>
<div class="box ex"><b>12-misol.</b> Kubning bir yog'i yuzi $196 \text{ sm}^2$. Qirrasini toping.
<ol class="steps">
<li>Baholaymiz: $10^2 = 100$, $20^2 = 400$ — demak, qirra 10 bilan 20 orasida.</li>
<li>196 ning oxirgi raqami 6. Kvadrati 6 bilan tugaydigan sonlar 4 yoki 6 bilan tugaydi: 14 yoki 16.</li>
<li>$14^2 = 196$ — topdik! $a = \sqrt{196} = 14$ sm.</li>
<li>Tekshirish: $14 \cdot 14 = 196 \text{ sm}^2$.</li>
</ol>
<p><b>Javob:</b> 14 sm.</p></div>
<p>Kvadratlarni yod bilish ish tezligini oshiradi:</p>
<table class="tbl">
<tr><th>$a$</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>25</td><td>30</td></tr>
<tr><th>$a^2$</th><td>121</td><td>144</td><td>169</td><td>196</td><td>225</td><td>256</td><td>289</td><td>324</td><td>361</td><td>400</td><td>625</td><td>900</td></tr>
</table>

<h3>Kubning qirrasi hajmidan: kub ildiz</h3>
<p>Kubning hajmi $V = a \cdot a \cdot a = a^3$. Hajm berilsa, <b>o'zini o'ziga uch marta ko'paytirganda</b> hajm chiqadigan sonni izlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> Kubi $V$ ga teng bo'lgan son $V$ ning <b>kub ildizi</b> deyiladi va $\sqrt[3]{V}$ deb yoziladi. $\sqrt[3]{343}$ — "kub ildiz ostida 343" deb o'qiladi. $\sqrt[3]{343} = 7$, chunki $7 \cdot 7 \cdot 7 = 343$.</div>
<div class="box rule"><b>Qoida.</b> Kubning hajmi $V$ bo'lsa, qirrasi $a = \sqrt[3]{V}$.</div>
<div class="box ex"><b>13-misol.</b> Hajmi $125 \text{ sm}^3$ bo'lgan kubning qirrasini toping.
<ol class="steps">
<li>Qirra · qirra · qirra $= 125$. Sinab ko'ramiz: $4^3 = 64$ (kam), $5^3 = 5 \cdot 5 \cdot 5 = 125$ — mos!</li>
<li>$a = \sqrt[3]{125} = 5$ sm.</li>
</ol>
<p><b>Javob:</b> 5 sm.</p></div>
<div class="box ex"><b>14-misol.</b> Kub shaklidagi qutining hajmi $343 \text{ sm}^3$. Uning bitta qirrasi uzunligini toping.
<ol class="steps">
<li>$a = \sqrt[3]{343}$.</li>
<li>$7 \cdot 7 = 49$, $49 \cdot 7 = 343$. Demak, $a = 7$ sm.</li>
<li>Tekshirish: $7 \cdot 7 \cdot 7 = 343 \text{ sm}^3$.</li>
</ol>
<p><b>Javob:</b> 7 sm.</p></div>
<table class="tbl">
<tr><th>$a$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>$a^3$</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</table>
<p><b>Katta sonlardan kub ildiz chiqarish usuli.</b> Natija butun son bo'lishi ma'lum bo'lsa, ikki qadamda topamiz:</p>
<ol>
<li><b>Oxirgi raqam.</b> Jadvalga qarang: 1 dan 9 gacha sonlarning kublari <b>har xil</b> raqam bilan tugaydi (1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0). Demak, hajmning oxirgi raqami qirraning oxirgi raqamini aniq aytadi.</li>
<li><b>O'nliklar.</b> Hajmni $10^3 = 1000$, $20^3 = 8000$, $30^3 = 27\,000$ bilan solishtirib, qirra qaysi o'nlikda ekanini aniqlaymiz.</li>
</ol>
<div class="box ex"><b>15-misol.</b> Kubning hajmi $1728 \text{ m}^3$. Qirrasini toping.
<ol class="steps">
<li>$1000 \lt 1728 \lt 8000$, demak qirra 10 bilan 20 orasida.</li>
<li>Oxirgi raqam 8 — qirra 2 bilan tugaydi (chunki $2^3 = 8$). Demak, 12.</li>
<li>Tekshirish: $12 \cdot 12 = 144$, $144 \cdot 12 = 1728$. To'g'ri!</li>
</ol>
<p><b>Javob:</b> 12 m.</p></div>
<div class="box ex"><b>16-misol.</b> $\sqrt[3]{5832}$ ni toping.
<ol class="steps">
<li>$8000 = 20^3 \gt 5832 \gt 1000$, demak natija 10 bilan 20 orasida.</li>
<li>Oxirgi raqam 2 — natija 8 bilan tugaydi ($8^3 = 512$). Demak, 18.</li>
<li>Tekshirish: $18 \cdot 18 = 324$, $324 \cdot 18 = 5832$.</li>
</ol>
<p><b>Javob:</b> 18.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Kub ildizni 3 ga bo'lish bilan, kvadrat ildizni 2 ga bo'lish bilan adashtirish: $\sqrt[3]{27} \ne 27 : 3 = 9$. To'g'risi $\sqrt[3]{27} = 3$, chunki $3 \cdot 3 \cdot 3 = 27$. Xuddi shunday $\sqrt{36} \ne 18$, $\sqrt{36} = 6$. Shuningdek, kub yog'ining yuzini 6 ga yoki 4 ga bo'lmang — bitta yoq kvadrat, uning tomoni $\sqrt{S}$.</div>
<div class="box tip"><b>Eslab qoling.</b> Kalkulyatorda kvadrat ildiz tugmasi $\sqrt{\ }$ ko'rinishida bo'ladi. Kub ildizni ko'pchilik oddiy kalkulyatorlar hisoblamaydi, shuning uchun sinab ko'rish va oxirgi raqam usulini bilish juda foydali.</div>

<h3>Hayotiy masalalar: idish, hovuz, quti</h3>
<p>Ko'pgina amaliy masalalarda hajm litrda, o'lchamlar esa santimetr yoki metrda beriladi. Bunday masalani yechish tartibi:</p>
<ol>
<li>Barcha kattaliklarni <b>bir xil birlikka</b> keltiring (litr → $\text{dm}^3$ yoki $\text{sm}^3$).</li>
<li>Ma'lum qirralar ko'paytmasini (yoki asos yuzini) toping.</li>
<li>Hajmni shu ko'paytmaga bo'ling.</li>
<li>Javobni so'ralgan birlikda yozing va tekshiring.</li>
</ol>
<div class="box ex"><b>17-misol.</b> Akvarium tubining o'lchamlari 50 sm va 30 sm. Unga 60 litr suv quyildi. Suv sathining balandligi necha sm?
<ol class="steps">
<li>$60 \text{ l} = 60 \text{ dm}^3 = 60\,000 \text{ sm}^3$.</li>
<li>Asos (tub) yuzi: $50 \cdot 30 = 1500 \text{ sm}^2$.</li>
<li>Suv balandligi: $60\,000 : 1500 = 40$ sm.</li>
<li>Tekshirish: $50 \cdot 30 \cdot 40 = 60\,000 \text{ sm}^3 = 60$ l.</li>
</ol>
<p><b>Javob:</b> 40 sm.</p></div>
<div class="box ex"><b>18-misol.</b> Kub shaklidagi idishga roppa-rosa 27 litr suv sig'adi. Idishning qirrasi necha sm?
<ol class="steps">
<li>$27 \text{ l} = 27 \text{ dm}^3$.</li>
<li>$a = \sqrt[3]{27} = 3$ dm, chunki $3 \cdot 3 \cdot 3 = 27$.</li>
<li>$3 \text{ dm} = 30$ sm.</li>
</ol>
<p><b>Javob:</b> 30 sm.</p></div>
<div class="box ex"><b>19-misol.</b> Hovuzning bo'yi 25 m, eni 10 m. Unga $450 \text{ m}^3$ suv quyildi. Suv chuqurligi qancha?
<ol class="steps">
<li>Asos yuzi: $25 \cdot 10 = 250 \text{ m}^2$.</li>
<li>Chuqurlik: $450 : 250 = 1{,}8$ m.</li>
</ol>
<p><b>Javob:</b> 1,8 m.</p></div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi yunon afsonasiga ko'ra, Delos orolida aholi kub shaklidagi qurbongohni hajmi roppa-rosa <b>2 marta</b> katta bo'lgan kub bilan almashtirishi kerak bo'lgan. Ustalar qirrani 2 marta uzaytirishdi — lekin hajm $2^3 = 8$ marta ortib ketdi! Yangi qirra $\sqrt[3]{2} \approx 1{,}26$ marta uzun bo'lishi kerak edi. Bu "kubni ikkilantirish" (Delos masalasi) deb ataladi va faqat sirkul hamda chizg'ich bilan uni yechib bo'lmasligi 1837-yilda P. Vantsel tomonidan isbotlangan.</div>
<div class="box tip"><b>Eslab qoling.</b> Kubning qirrasi $k$ marta ortsa, yog'ining yuzi $k^2$ marta, hajmi esa $k^3$ marta ortadi. Masalan, qirra 2 marta ortsa — yuz 4 marta, hajm 8 marta; qirra 3 marta ortsa — yuz 9 marta, hajm 27 marta.</div>

<h3>Xulosa</h3>
<ul>
<li>Kuboid (to'g'ri burchakli parallelepiped) — 6 ta to'g'ri to'rtburchak bilan chegaralangan jism: <b>6 yoq, 12 qirra, 8 uch</b>. Kub — barcha qirralari teng kuboid.</li>
<li>Kuboidning o'lchamlari: bo'yi $a$, eni $b$, balandligi $c$. Barcha qirralar yig'indisi $4(a + b + c)$, kubda $12a$.</li>
<li>Hajm — birlik kublar soni: $V = a \cdot b \cdot c = S \cdot h$; kub uchun $V = a^3$.</li>
<li>Noma'lum qirra: $c = V : (a \cdot b)$ yoki $c = V : S$ (S — shu qirraga tik yoqning yuzi).</li>
<li>Kubning qirrasi: yog'ining yuzidan $a = \sqrt{S}$, hajmidan $a = \sqrt[3]{V}$.</li>
<li>$1 \text{ l} = 1 \text{ dm}^3 = 1000 \text{ sm}^3$; $1 \text{ m}^3 = 1000 \text{ l}$. Hisoblashdan oldin birliklarni bir xil qiling va javobni ko'paytirib tekshiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Gugurt qutisini (yoki istalgan kuboid shaklidagi qutini) qo'lingizga oling. Uning yoqlari, qirralari va uchlarini sanang. Daftaringizda kuboid chizing: ko'rinmas qirralarni shtrix bilan belgilang. Javobni "yoqlar; qirralar; uchlar" ko'rinishida yozing.`,
      steps: String.raw`<ol class="steps"><li>Yoqlar: old va orqa, ust va ost, chap va o'ng — 6 ta.</li><li>Qirralar: yuqori yoq atrofida 4 ta, pastki yoq atrofida 4 ta, tik qirralar 4 ta — 12 ta.</li><li>Uchlar: yuqorida 4 ta, pastda 4 ta — 8 ta.</li><li>Chizmani tekshirish: old yoq to'g'ri to'rtburchak, qiya qirralar parallel va teng, orqa pastki uchdan chiqqan 3 ta qirra shtrix.</li><li>Eyler bo'yicha tekshiramiz: $8 + 6 - 12 = 2$.</li></ol>`,
      a: String.raw`6; 12; 8`
    },
    {
      q: String.raw`Bo'yi 4 sm, eni 3 sm, balandligi 2 sm bo'lgan kuboidga qirrasi 1 sm bo'lgan nechta kubcha sig'adi? Kuboidning hajmi qancha?`,
      steps: String.raw`<ol class="steps"><li>Bitta qatlamda: $4 \cdot 3 = 12$ ta kubcha.</li><li>Qatlamlar soni — balandlik: 2 ta.</li><li>Jami: $12 \cdot 2 = 24$ ta kubcha.</li><li>Hajm: $V = 4 \cdot 3 \cdot 2 = 24 \text{ sm}^3$.</li></ol>`,
      a: String.raw`24 ta; $24 \text{ sm}^3$`
    },
    {
      q: String.raw`O'lchamlari 32 sm, 18 sm va 20 sm bo'lgan akvariumning $\frac{2}{3}$ qismiga suv quyildi. Suv hajmini toping.`,
      steps: String.raw`<ol class="steps"><li>Akvarium hajmi: $32 \cdot 18 \cdot 20 = 576 \cdot 20 = 11\,520 \text{ sm}^3$.</li><li>Suv: $11\,520 : 3 \cdot 2 = 3840 \cdot 2 = 7680 \text{ sm}^3$.</li></ol>`,
      a: String.raw`$7680 \text{ sm}^3$`
    },
    {
      q: String.raw`24 ta birlik kubdan hajmi bir xil bo'lgan uchta kuboid yasaldi. A: bo'yi 4, eni 3; B: bo'yi 6, eni 2; C: bo'yi 8, eni 1. Har birining balandligini toping.`,
      steps: String.raw`<ol class="steps"><li>Balandlik $= \dfrac{\text{hajm}}{\text{bo'yi} \cdot \text{eni}}$.</li><li>A: $24 : (4 \cdot 3) = 24 : 12 = 2$.</li><li>B: $24 : (6 \cdot 2) = 24 : 12 = 2$.</li><li>C: $24 : (8 \cdot 1) = 24 : 8 = 3$.</li><li>Tekshirish: $4 \cdot 3 \cdot 2 = 6 \cdot 2 \cdot 2 = 8 \cdot 1 \cdot 3 = 24$.</li></ol>`,
      a: String.raw`A — 2, B — 2, C — 3 birlik`
    },
    {
      q: String.raw`Kuboidning hajmi $432 \text{ sm}^3$, balandligi 6 sm, eni 8 sm. Bo'yini toping va tekshiring.`,
      steps: String.raw`<ol class="steps"><li>$\text{bo'yi} = 432 : (8 \cdot 6) = 432 : 48 = 9$ sm.</li><li>Tekshirish: $9 \cdot 8 \cdot 6 = 432$.</li></ol>`,
      a: String.raw`9 sm`
    },
    {
      q: String.raw`Kuboidning hajmi $357 \text{ sm}^3$, bo'yi 8,5 sm, eni 6 sm. Balandligini toping.`,
      steps: String.raw`<ol class="steps"><li>$8{,}5 \cdot 6 = 51$.</li><li>$357 : 51 = 7$ sm.</li><li>Tekshirish: $51 \cdot 7 = 357$.</li></ol>`,
      a: String.raw`7 sm`
    },
    {
      q: String.raw`Kuboid shaklidagi qutining bo'yi 12 sm, eni 8 sm, hajmi $912 \text{ sm}^3$. Balandligini toping.`,
      steps: String.raw`<ol class="steps"><li>$12 \cdot 8 = 96$.</li><li>$912 : 96 = 9{,}5$ sm.</li><li>Tekshirish: $96 \cdot 9{,}5 = 912$.</li></ol>`,
      a: String.raw`9,5 sm`
    },
    {
      q: String.raw`Kuboid asosining yuzi $70 \text{ sm}^2$, hajmi $840 \text{ sm}^3$. Balandligini toping. Keyin hajmi $780 \text{ sm}^3$, bir yog'ining yuzi $156 \text{ sm}^2$ bo'lgan kuboidning shu yoqqa tik qirrasini toping.`,
      steps: String.raw`<ol class="steps"><li>$h = 840 : 70 = 12$ sm.</li><li>Ikkinchi kuboid: $780 : 156 = 5$ sm.</li><li>Tekshirish: $70 \cdot 12 = 840$; $156 \cdot 5 = 780$.</li></ol>`,
      a: String.raw`12 sm va 5 sm`
    },
    {
      q: String.raw`Kubning bo'yalgan yog'i yuzi $196 \text{ sm}^2$. Kubning qirrasini va hajmini toping.`,
      steps: String.raw`<ol class="steps"><li>$a = \sqrt{196}$. $10^2 = 100$, $20^2 = 400$ — qirra 10 va 20 orasida; oxirgi raqam 6 → 14 yoki 16.</li><li>$14^2 = 196$, demak $a = 14$ sm.</li><li>Hajm: $14^3 = 196 \cdot 14 = 2744 \text{ sm}^3$.</li></ol>`,
      a: String.raw`14 sm; $2744 \text{ sm}^3$`
    },
    {
      q: String.raw`Kubning hajmi $1728 \text{ m}^3$. Qirrasini toping.`,
      steps: String.raw`<ol class="steps"><li>$10^3 = 1000 \lt 1728 \lt 8000 = 20^3$ — qirra 10 va 20 orasida.</li><li>Oxirgi raqam 8 → qirra 2 bilan tugaydi: 12.</li><li>Tekshirish: $12 \cdot 12 \cdot 12 = 144 \cdot 12 = 1728$.</li></ol>`,
      a: String.raw`12 m`
    },
    {
      q: String.raw`Uzunligi 84 sm bo'lgan sim to'liq ishlatilib, kub karkasi yasaldi. Kubning qirrasini va hajmini toping.`,
      steps: String.raw`<ol class="steps"><li>Kubning 12 ta teng qirrasi bor: $a = 84 : 12 = 7$ sm.</li><li>Hajm: $V = 7^3 = 343 \text{ sm}^3$.</li></ol>`,
      a: String.raw`7 sm; $343 \text{ sm}^3$`
    }
  ],
  homework: [
    { q: String.raw`Kuboidning nechta yog'i bor?`, a: ["6"], hint: String.raw`Old-orqa, ust-ost, chap-o'ng.` },
    { q: String.raw`Kuboidning nechta qirrasi bor?`, a: ["12"], hint: String.raw`Har bir o'lcham bo'yicha 4 tadan qirra.` },
    { q: String.raw`Kubning nechta uchi bor?`, a: ["8"], hint: String.raw`Yuqori yoqda 4 ta va pastki yoqda 4 ta uch.` },
    { q: String.raw`Kuboidning o'lchamlari 5 sm, 4 sm va 3 sm. Hajmini toping ($\text{sm}^3$ da).`, a: ["60"], hint: String.raw`$V = a \cdot b \cdot c$.` },
    { q: String.raw`Kub shaklidagi muz bo'lagining qirrasi 6 sm. Uning hajmini toping ($\text{sm}^3$ da).`, a: ["216"], hint: String.raw`$V = a \cdot a \cdot a$.` },
    { q: String.raw`Kuboidning hajmi $120 \text{ sm}^3$, bo'yi 6 sm, eni 5 sm. Balandligini toping (sm da).`, a: ["4"], hint: String.raw`Hajmni bo'yi va eni ko'paytmasiga bo'ling.` },
    { q: String.raw`Kuboidning hajmi $504 \text{ m}^3$, bo'yi 9 m, balandligi 8 m. Enini toping (m da).`, a: ["7"], hint: String.raw`$b = V : (a \cdot c)$.` },
    { q: String.raw`Kuboidning hajmi $144 \text{ sm}^3$, ikki qirrasi 6 sm va 3 sm. Uchinchi qirrasini toping (sm da).`, a: ["8"], hint: String.raw`Ikki qirraning yig'indisiga emas, ko'paytmasiga bo'ling.` },
    { q: String.raw`Kuboidning hajmi $144 \text{ sm}^3$, ikki qirrasi 8 sm va 9 sm. Uchinchi qirrasini toping (sm da).`, a: ["2"] },
    { q: String.raw`Kuboidning hajmi $144 \text{ sm}^3$, ikki qirrasi 3 sm va 3 sm. Uchinchi qirrasini toping (sm da).`, a: ["16"] },
    { q: String.raw`Kuboidning hajmi $270 \text{ sm}^3$, bo'yi 7,5 sm, eni 4 sm. Balandligini toping (sm da).`, a: ["9"], hint: String.raw`$7{,}5 \cdot 4$ ni avval hisoblang.` },
    { q: String.raw`Kuboidning hajmi $338 \text{ sm}^3$, bo'yi 13 sm, eni 4 sm. Balandligini toping (sm da, o'nli kasr bilan).`, a: ["6.5", "6,5"], hint: String.raw`Bo'lish qoldiqli chiqsa, o'nli kasrgacha davom ettiring.` },
    { q: String.raw`Kuboid shaklidagi sovg'a qutisi tubining yuzi $48 \text{ sm}^2$, hajmi $576 \text{ sm}^3$. Qutining balandligi necha sm?`, a: ["12"], hint: String.raw`$h = V : S$.` },
    { q: String.raw`Kuboidning hajmi $780 \text{ sm}^3$, bir yog'ining yuzi $156 \text{ sm}^2$. Shu yoqqa tik qirrani toping (sm da).`, a: ["5"] },
    { q: String.raw`Kuboidning hajmi $1620 \text{ m}^3$, bir yog'ining yuzi $180 \text{ m}^2$. Shu yoqqa tik qirrani toping (m da).`, a: ["9"] },
    { q: String.raw`Kuboidning hajmi $4800 \text{ m}^3$, bir yog'ining yuzi $320 \text{ m}^2$. Noma'lum qirrani toping (m da).`, a: ["15"] },
    { q: String.raw`Kuboidning hajmi $4800 \text{ m}^3$, bir yog'ining yuzi $120 \text{ m}^2$. Noma'lum qirrani toping (m da).`, a: ["40"] },
    { q: String.raw`Kuboid shaklidagi idish tubining yuzi $125 \text{ sm}^2$. Unga 750 ml suv quyildi. Suv sathining balandligi necha sm?`, a: ["6"], hint: String.raw`$1 \text{ ml} = 1 \text{ sm}^3$.` },
    { q: String.raw`Kubning bir yog'i yuzi $49 \text{ sm}^2$. Qirrasini toping (sm da).`, a: ["7"], hint: String.raw`Qaysi son o'ziga ko'paytirilsa 49 chiqadi?` },
    { q: String.raw`Kubning bir yog'i yuzi $225 \text{ m}^2$. Qirrasini toping (m da).`, a: ["15"] },
    { q: String.raw`Kubning bir yog'i yuzi $361 \text{ sm}^2$. Qirrasini toping (sm da).`, a: ["19"], hint: String.raw`Oxirgi raqam 1 — qirra 1 yoki 9 bilan tugaydi.` },
    { q: String.raw`$\sqrt{289}$ ni hisoblang.`, a: ["17"] },
    { q: String.raw`Kubning hajmi $216 \text{ sm}^3$. Qirrasini toping (sm da).`, a: ["6"], hint: String.raw`Qaysi son o'ziga uch marta ko'paytirilsa 216 chiqadi?` },
    { q: String.raw`Kubning hajmi $729 \text{ sm}^3$. Qirrasini toping (sm da).`, a: ["9"] },
    { q: String.raw`Kubning hajmi $2744 \text{ m}^3$. Qirrasini toping (m da).`, a: ["14"], hint: String.raw`$10^3 = 1000$, $20^3 = 8000$; oxirgi raqamga qarang.` },
    { q: String.raw`$\sqrt[3]{1331}$ ni hisoblang.`, a: ["11"] },
    { q: String.raw`$\sqrt[3]{4096}$ ni hisoblang.`, a: ["16"] },
    { q: String.raw`Kubning hajmi $5832 \text{ sm}^3$. Qirrasini toping (sm da).`, a: ["18"] },
    { q: String.raw`Kubning barcha qirralari uzunliklarining yig'indisi 96 sm. Qirrasini toping (sm da).`, a: ["8"], hint: String.raw`Kubning 12 ta teng qirrasi bor.` },
    { q: String.raw`Kuboid barcha qirralarining yig'indisi 72 sm, bo'yi 8 sm, eni 6 sm. Balandligini toping (sm da).`, a: ["4"], hint: String.raw`Avval $a + b + c$ ni toping: yig'indini 4 ga bo'ling.` },
    { q: String.raw`Akvarium tubining o'lchamlari 50 sm va 30 sm. Unga 60 litr suv quyildi. Suv sathining balandligi necha sm?`, a: ["40"], hint: String.raw`$1 \text{ l} = 1000 \text{ sm}^3$.` },
    { q: String.raw`Kub shaklidagi idishga roppa-rosa 8 litr suv sig'adi. Idishning qirrasi necha sm?`, a: ["20"], hint: String.raw`$8 \text{ l} = 8 \text{ dm}^3$; qirrani dm da topib, sm ga o'tkazing.` },
    { q: String.raw`Hovuzning bo'yi 25 m, eni 10 m. Unga $450 \text{ m}^3$ suv quyildi. Suvning chuqurligi necha metr? (O'nli kasr bilan yozing.)`, a: ["1.8", "1,8"] },
    { q: String.raw`Xona polining yuzi $20 \text{ m}^2$, xona hajmi $56 \text{ m}^3$. Xonaning balandligi necha metr? (O'nli kasr bilan yozing.)`, a: ["2.8", "2,8"] },
    { q: String.raw`Kuboid shaklidagi karton qutining bo'yi 24 sm, eni 15 sm, hajmi 7,2 litr. Qutining balandligi necha sm?`, a: ["20"], hint: String.raw`$7{,}2 \text{ l} = 7200 \text{ sm}^3$.` },
    { q: String.raw`Kub shaklidagi qutining ustki yog'i yuzi $900 \text{ sm}^2$. Qutining hajmini toping ($\text{sm}^3$ da).`, a: ["27000"], hint: String.raw`Avval qirrani toping.` },
    { q: String.raw`Uzunligi 1 m 20 sm bo'lgan simning hammasi kub karkasini yasashga ishlatildi. Kubning qirrasi necha sm?`, a: ["10"] },
    { q: String.raw`★ Ikki kubdan birining qirrasi ikkinchisinikidan 2 marta uzun. Katta kubning hajmi kichigining hajmidan necha marta katta?`, a: ["8"], hint: String.raw`Qirrasi 1 va 2 bo'lgan kublarni solishtiring.` },
    { q: String.raw`★ Kuboidning uchta har xil yog'ining yuzlari $12 \text{ sm}^2$, $15 \text{ sm}^2$ va $20 \text{ sm}^2$. Kuboidning hajmini toping ($\text{sm}^3$ da).`, a: ["60"], hint: String.raw`Yuzlar $ab$, $bc$, $ac$; ularning ko'paytmasi $(abc)^2$ ga teng.` },
    { q: String.raw`★ Kubning qirrasi 1 sm ga uzaytirilganda, uning hajmi $61 \text{ sm}^3$ ga ortdi. Dastlabki qirrasi necha sm edi?`, a: ["4"], hint: String.raw`Kublar jadvalidan ayirmasi 61 bo'lgan ikkita qo'shni kubni toping.` }
  ],
  test: [
    {
      q: String.raw`Kubning nechta qirrasi bor?`,
      o: [String.raw`6`, String.raw`8`, String.raw`12`, String.raw`4`],
      c: 2,
      e: String.raw`Kubning 12 ta qirrasi bor (har bir o'lcham bo'yicha 4 tadan). 6 — yoqlar soni, 8 — uchlar soni.`
    },
    {
      q: String.raw`Kuboidning o'lchamlari $a$, $b$, $c$. Uning hajmi qaysi formula bilan topiladi?`,
      o: [String.raw`$V = a \cdot b \cdot c$`, String.raw`$V = a + b + c$`, String.raw`$V = 4(a + b + c)$`, String.raw`$V = 2(ab + bc + ac)$`],
      c: 0,
      e: String.raw`Hajm — uchta o'lcham ko'paytmasi. $4(a + b + c)$ — qirralar yig'indisi, $2(ab + bc + ac)$ — sirt yuzi.`
    },
    {
      q: String.raw`Kubning bir yog'i yuzi $64 \text{ sm}^2$. Uning qirrasi qancha?`,
      o: [String.raw`16 sm`, String.raw`8 sm`, String.raw`32 sm`, String.raw`4 sm`],
      c: 1,
      e: String.raw`$a = \sqrt{64} = 8$ sm, chunki $8 \cdot 8 = 64$. 16 sm — 64 ni 4 ga bo'lish xatosi, 32 sm — 2 ga bo'lish xatosi.`
    },
    {
      q: String.raw`Kuboidning hajmi $360 \text{ sm}^3$, bo'yi 10 sm, eni 6 sm. Balandligi qancha?`,
      o: [String.raw`22,5 sm`, String.raw`36 sm`, String.raw`344 sm`, String.raw`6 sm`],
      c: 3,
      e: String.raw`$360 : (10 \cdot 6) = 360 : 60 = 6$ sm. 22,5 sm — yig'indiga bo'lish xatosi: $360 : 16$.`
    },
    {
      q: String.raw`Kubning hajmi $512 \text{ sm}^3$. Uning qirrasi qancha?`,
      o: [String.raw`16 sm`, String.raw`64 sm`, String.raw`8 sm`, String.raw`$170{,}7$ sm`],
      c: 2,
      e: String.raw`$\sqrt[3]{512} = 8$, chunki $8 \cdot 8 \cdot 8 = 512$. 512 ni 3 ga bo'lish ($\approx 170{,}7$) — kub ildiz emas.`
    },
    {
      q: String.raw`Kuboid asosining yuzi $54 \text{ sm}^2$, hajmi $486 \text{ sm}^3$. Balandligi qancha?`,
      o: [String.raw`9 sm`, String.raw`432 sm`, String.raw`8 sm`, String.raw`27 sm`],
      c: 0,
      e: String.raw`$h = V : S = 486 : 54 = 9$ sm. Tekshirish: $54 \cdot 9 = 486$.`
    },
    {
      q: String.raw`Akvarium tubining o'lchamlari 40 sm va 25 sm. Unga 30 litr suv quyildi. Suv sathi balandligi qancha?`,
      o: [String.raw`3 sm`, String.raw`30 sm`, String.raw`300 sm`, String.raw`12 sm`],
      c: 1,
      e: String.raw`$30 \text{ l} = 30\,000 \text{ sm}^3$; asos yuzi $40 \cdot 25 = 1000 \text{ sm}^2$; $30\,000 : 1000 = 30$ sm. 3 sm — litrni $\text{sm}^3$ ga noto'g'ri o'tkazish natijasi.`
    },
    {
      q: String.raw`Kubning barcha qirralari yig'indisi 60 sm. Kubning hajmi qancha?`,
      o: [String.raw`$1000 \text{ sm}^3$`, String.raw`$125 \text{ sm}^3$`, String.raw`$3375 \text{ sm}^3$`, String.raw`$216 \text{ sm}^3$`],
      c: 1,
      e: String.raw`Qirra $= 60 : 12 = 5$ sm, hajm $= 5^3 = 125 \text{ sm}^3$. $1000 \text{ sm}^3$ — $60 : 6 = 10$ deb olish xatosi; $3375 \text{ sm}^3$ — $60 : 4 = 15$ deb olish xatosi.`
    },
    {
      q: String.raw`Kuboid barcha qirralarining yig'indisi 100 sm, bo'yi 12 sm, eni 8 sm. Kuboidning hajmi qancha?`,
      o: [String.raw`$7680 \text{ sm}^3$`, String.raw`$384 \text{ sm}^3$`, String.raw`$1920 \text{ sm}^3$`, String.raw`$480 \text{ sm}^3$`],
      c: 3,
      e: String.raw`$a + b + c = 100 : 4 = 25$, balandlik $= 25 - 12 - 8 = 5$ sm. Hajm $= 12 \cdot 8 \cdot 5 = 480 \text{ sm}^3$. $7680 \text{ sm}^3$ — balandlikni $100 - 20 = 80$ deb olish xatosi.`
    },
    {
      q: String.raw`Kubning qirrasi 3 marta uzaytirildi. Uning hajmi necha marta ortadi?`,
      o: [String.raw`3 marta`, String.raw`9 marta`, String.raw`27 marta`, String.raw`6 marta`],
      c: 2,
      e: String.raw`Hajm $a^3$ ga bog'liq: $(3a)^3 = 27a^3$. 9 marta — yog'ining yuzi shuncha ortadi.`
    }
  ],
  sources: [
    String.raw`Matematika darsligi, 2-qism (M6-2) — "Kuboidning qirrasini topish" va "Kubning qirrasini topish" mavzulari, 29–38-betlar.`,
    String.raw`Matematika darsligi, 1-qism (M6-1) — kvadrat va to'g'ri to'rtburchak yuzi, natural sonlarning darajasi.`,
    String.raw`A. V. Pogorelov. "Geometriya 7–11". Moskva, Prosveshchenie — ko'pyoqlar va parallelepiped.`,
    String.raw`Encyclopaedia Britannica: "Doubling the cube" (Delos masalasi) va "Euler's formula" maqolalari.`
  ]
};
