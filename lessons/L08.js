// 8-dars: Natural sonni kasrga bo'lish
export default {
  n: 8,
  title: "Natural sonni kasrga bo'lish",
  book: "M6-1, 33",
  goals: [
    "Bu darsdan keyin siz bo'lishni \"bo'linuvchida bo'luvchi nechta marta sig'adi?\" degan savol sifatida tushunasiz va uni doira, tasma hamda sonlar o'qi rasmida ko'rsata olasiz.",
    "Bu darsdan keyin siz natural sonni birlik kasrga tez bo'la olasiz: $n : \frac{1}{b} = n \cdot b$.",
    "Bu darsdan keyin siz teskari son nima ekanini bilasiz va natural sonni istalgan kasrga \"bo'luvchini teskarisiga almashtirib ko'paytirish\" qoidasi bilan bo'la olasiz.",
    "Bu darsdan keyin siz natija butun chiqmaganda uni noto'g'ri kasr yoki aralash son ko'rinishida yoza olasiz, noto'g'ri kasrga va aralash songa ham bo'la olasiz.",
    "Bu darsdan keyin siz javobni ko'paytirish bilan tekshirasiz va \"nechta idish kerak?\", \"butun son qancha?\" kabi hayotiy masalalarni yecha olasiz."
  ],
  theory: String.raw`
<h3>Bo'lish — "nechta sig'adi?" degan savol</h3>
<p>Bo'lish amalini siz natural sonlar bilan ko'p marta bajargansiz. $12 : 4 = 3$ yozuvini ikki xil o'qish mumkin. Birinchisi — <b>teng ulashish</b>: 12 ta olmani 4 ta bolaga teng bo'lsak, har biriga 3 tadan tegadi. Ikkinchisi — <b>sig'dirish</b> (o'lchash): 12 ta olmani 4 tadan qilib qutilarga joylasak, 3 ta quti kerak bo'ladi. Ya'ni "12 da nechta 4 bor?" degan savolga javob — 3.</p>
<p>Natural sonni kasrga bo'lishda aynan ikkinchi ma'no juda qulay. Masalan, $2 : \frac{1}{2}$ yozuvini "2 ta butunda nechta yarim bor?" deb o'qiymiz. 2 ta nonni yarimtalarga kessak, 4 ta yarim bo'lak hosil bo'ladi. Demak, $2 : \frac{1}{2} = 4$.</p>
<div class="box def"><b>Ta'rif.</b> $a : b = c$ tenglikda $a$ — <b>bo'linuvchi</b>, $b$ — <b>bo'luvchi</b>, $c$ — <b>bo'linma</b>. Bo'linma $c$ — shunday sonki, uni bo'luvchiga ko'paytirsak, bo'linuvchi hosil bo'ladi: $c \cdot b = a$. Bo'luvchi kasr bo'lganda ham shu ta'rif o'z kuchida qoladi.</div>
<p>Quyidagi rasmda chap tomonda bitta butun doira to'rtta teng bo'lakka — <b>chorak</b>larga bo'lingan. Bir butunda 4 ta chorak bor, ya'ni $1 : \frac{1}{4} = 4$. O'ng tomonda esa ikkita doira yarimtalarga bo'lingan: 2 ta butunda 4 ta yarim bor, ya'ni $2 : \frac{1}{2} = 4$.</p>
<figure class="fig"><svg viewBox="0 0 540 240" role="img" aria-label="Bir butun doira to'rtta chorakka, ikkita doira yarimtalarga bo'lingan"><path d="M95 105 L95 30 A75 75 0 0 1 170 105 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g><text x="123.28" y="70.72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="117.2" y1="74.72" x2="129.36" y2="74.72" stroke="currentColor" stroke-width="2"/><text x="123.28" y="89.92" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4</text></g><path d="M95 105 L170 105 A75 75 0 0 1 95 180 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><g><text x="123.28" y="127.28" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="117.2" y1="131.28" x2="129.36" y2="131.28" stroke="currentColor" stroke-width="2"/><text x="123.28" y="146.48" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4</text></g><path d="M95 105 L95 180 A75 75 0 0 1 20 105 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g><text x="66.72" y="127.28" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="60.64" y1="131.28" x2="72.8" y2="131.28" stroke="currentColor" stroke-width="2"/><text x="66.72" y="146.48" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4</text></g><path d="M95 105 L20 105 A75 75 0 0 1 95 30 Z" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><g><text x="66.72" y="70.72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="60.64" y1="74.72" x2="72.8" y2="74.72" stroke="currentColor" stroke-width="2"/><text x="66.72" y="89.92" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4</text></g><path d="M300 105 L300 30 A75 75 0 0 1 300 180 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><path d="M300 105 L300 180 A75 75 0 0 1 300 30 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><g><text x="336" y="99" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="329.92" y1="103" x2="342.08" y2="103" stroke="currentColor" stroke-width="2"/><text x="336" y="118.2" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2</text></g><g><text x="264" y="99" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="257.92" y1="103" x2="270.08" y2="103" stroke="currentColor" stroke-width="2"/><text x="264" y="118.2" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2</text></g><path d="M460 105 L460 30 A75 75 0 0 1 460 180 Z" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><path d="M460 105 L460 180 A75 75 0 0 1 460 30 Z" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><g><text x="496" y="99" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="489.92" y1="103" x2="502.08" y2="103" stroke="currentColor" stroke-width="2"/><text x="496" y="118.2" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2</text></g><g><text x="424" y="99" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><line x1="417.92" y1="103" x2="430.08" y2="103" stroke="currentColor" stroke-width="2"/><text x="424" y="118.2" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2</text></g><text x="95" y="222" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">1 butunda 4 ta chorak</text><text x="380" y="222" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">2 butunda 4 ta yarim</text></svg><figcaption>$1 : \frac{1}{4} = 4$ va $2 : \frac{1}{2} = 4$ — "nechta bo'lak sig'adi?" savoliga rasm orqali javob.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $1 : \frac{1}{5}$ ni toping.
<ol class="steps">
<li>Savolni boshqacha o'qiymiz: "bir butunda nechta beshdan bir bor?"</li>
<li>Bir butunni 5 ta teng bo'lakka bo'lsak, har bir bo'lak $\frac{1}{5}$ bo'ladi, bo'laklar soni esa 5 ta.</li>
<li>Tekshiramiz: $5 \cdot \frac{1}{5} = \frac{5}{5} = 1$ ✓.</li>
</ol>
<p><b>Javob:</b> $1 : \frac{1}{5} = 5$.</p></div>
<div class="box ex"><b>2-misol.</b> Uyda 3 ta lavash bor. Har bir mehmonga lavashning yarmi beriladi. Necha mehmonga yetadi?
<ol class="steps">
<li>Savol: "3 da nechta $\frac{1}{2}$ bor?" — ya'ni $3 : \frac{1}{2}$.</li>
<li>Har bir lavashdan 2 ta yarim chiqadi, 3 ta lavashdan esa $3 \cdot 2 = 6$ ta yarim.</li>
<li>Tekshiruv: $6 \cdot \frac{1}{2} = 3$ ✓.</li>
</ol>
<p><b>Javob:</b> 6 ta mehmonga yetadi.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Bo'luvchi kasr bo'lsa, bo'lishni doim "<b>bo'linuvchida bo'luvchi nechta marta sig'adi?</b>" deb o'qing. Bu savol rasm chizishga, javobni taxmin qilishga va xatoni sezishga yordam beradi.</div>

<h3>Natural sonni birlik kasrga bo'lish: har bir butunni bo'laklarga maydalaymiz</h3>
<p>Surati 1 ga teng kasrlar — $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \frac{1}{10}, \dots$ — <b>birlik kasrlar</b> deyiladi. Natural sonni birlik kasrga bo'lish eng oson holat.</p>
<p>Masalan, $3 : \frac{1}{4}$ ni topaylik. Har bir butunda 4 ta chorak bor. 3 ta butunda esa ulardan 3 marta ko'p: $3 \cdot 4 = 12$ ta chorak. Rasmda uchta tasma ko'rsatilgan, har biri choraklarga bo'lingan va choraklar ketma-ket sanalgan.</p>
<figure class="fig"><svg viewBox="0 0 540 200" role="img" aria-label="Uchta butun tasma, har biri to'rtta chorakka bo'lingan, choraklar 1 dan 12 gacha raqamlangan"><text x="40" y="43" text-anchor="middle" fill="currentColor" font-size="16">1</text><rect x="70" y="14" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="125" y="43" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">1</text><rect x="180" y="14" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="235" y="43" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">2</text><rect x="290" y="14" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="345" y="43" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">3</text><rect x="400" y="14" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="455" y="43" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">4</text><text x="40" y="101" text-anchor="middle" fill="currentColor" font-size="16">2</text><rect x="70" y="72" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="125" y="101" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">5</text><rect x="180" y="72" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="235" y="101" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">6</text><rect x="290" y="72" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="345" y="101" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">7</text><rect x="400" y="72" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="455" y="101" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">8</text><text x="40" y="159" text-anchor="middle" fill="currentColor" font-size="16">3</text><rect x="70" y="130" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="125" y="159" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">9</text><rect x="180" y="130" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="235" y="159" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">10</text><rect x="290" y="130" width="110" height="44" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="345" y="159" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">11</text><rect x="400" y="130" width="110" height="44" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="455" y="159" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">12</text></svg><figcaption>3 ta butunda $3 \cdot 4 = 12$ ta chorak bor: $3 : \frac{1}{4} = 12$.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Natural son $n$ ni birlik kasr $\frac{1}{b}$ ga bo'lish uchun $n$ ni kasrning maxraji $b$ ga ko'paytirish kifoya:
$$n : \frac{1}{b} = n \cdot b.$$</div>
<div class="box ex"><b>3-misol.</b> $6 : \frac{1}{8}$ ni hisoblang.
<ol class="steps">
<li>Bir butunda 8 ta sakkizdan bir bor.</li>
<li>6 ta butunda: $6 \cdot 8 = 48$ ta sakkizdan bir.</li>
<li>Tekshiruv: $48 \cdot \frac{1}{8} = \frac{48}{8} = 6$ ✓.</li>
</ol>
<p><b>Javob:</b> 48.</p></div>
<div class="box ex"><b>4-misol.</b> $10 : \frac{1}{3}$ ni hisoblang va natijani sharhlang.
<ol class="steps">
<li>Qoida bo'yicha: $10 : \frac{1}{3} = 10 \cdot 3 = 30$.</li>
<li>Ma'nosi: 10 ta butunni uchdan birlarga bo'lsak, 30 ta bo'lak chiqadi.</li>
<li>Tekshiruv: $30 \cdot \frac{1}{3} = 10$ ✓.</li>
</ol>
<p><b>Javob:</b> 30.</p></div>
<div class="box fact"><b>Hayotda.</b> Soat — kasrga bo'lishning tayyor modeli. Bir soatda nechta chorak soat bor? $1 : \frac{1}{4} = 4$. 3 soatda nechta 10 daqiqa (ya'ni $\frac{1}{6}$ soat) bor? $3 : \frac{1}{6} = 18$. Shu sababli 3 soatlik safarda har 10 daqiqada bir bekat bo'lsa, 18 ta oraliq hosil bo'ladi.</div>

<h3>Surati 1 dan katta kasrga bo'lish: bo'laklarni guruhlab sanaymiz</h3>
<p>Endi bo'luvchi $\frac{2}{3}$ kabi kasr bo'lsin. $6 : \frac{2}{3}$ ni qanday tushunamiz? "6 ta butunda nechta uchdan ikki bor?"</p>
<ol>
<li>Avval har bir butunni uchdan birlarga bo'lamiz: 6 ta butunda $6 \cdot 3 = 18$ ta uchdan bir bor.</li>
<li>Bitta $\frac{2}{3}$ — bu ikkita uchdan bir. Demak, 18 ta bo'lakni ikkitadan guruhlaymiz: $18 : 2 = 9$ ta guruh.</li>
</ol>
<p>Sonlar o'qida bu juda yaxshi ko'rinadi: 0 dan boshlab $\frac{2}{3}$ uzunlikdagi sakrashlar bilan 6 gacha yetib borish uchun aynan 9 marta sakrash kerak.</p>
<figure class="fig"><svg viewBox="0 0 580 160" role="img" aria-label="0 dan 6 gacha sonlar o'qi, 2/3 uzunlikdagi 9 ta sakrash"><line x1="30" y1="110" x2="546" y2="110" stroke="currentColor" stroke-width="2"/><line x1="40" y1="100" x2="40" y2="120" stroke="currentColor" stroke-width="2"/><text x="40" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">0</text><line x1="67.33" y1="105" x2="67.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="94.67" y1="105" x2="94.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="122" y1="100" x2="122" y2="120" stroke="currentColor" stroke-width="2"/><text x="122" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">1</text><line x1="149.33" y1="105" x2="149.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="176.67" y1="105" x2="176.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="204" y1="100" x2="204" y2="120" stroke="currentColor" stroke-width="2"/><text x="204" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">2</text><line x1="231.33" y1="105" x2="231.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="258.67" y1="105" x2="258.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="286" y1="100" x2="286" y2="120" stroke="currentColor" stroke-width="2"/><text x="286" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">3</text><line x1="313.33" y1="105" x2="313.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="340.67" y1="105" x2="340.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="368" y1="100" x2="368" y2="120" stroke="currentColor" stroke-width="2"/><text x="368" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">4</text><line x1="395.33" y1="105" x2="395.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="422.67" y1="105" x2="422.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="450" y1="100" x2="450" y2="120" stroke="currentColor" stroke-width="2"/><text x="450" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">5</text><line x1="477.33" y1="105" x2="477.33" y2="115" stroke="currentColor" stroke-width="1"/><line x1="504.67" y1="105" x2="504.67" y2="115" stroke="currentColor" stroke-width="1"/><line x1="532" y1="100" x2="532" y2="120" stroke="currentColor" stroke-width="2"/><text x="532" y="142" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700">6</text><path d="M40 110 Q67.33 48 94.67 110" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="67.33" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">1</text><path d="M94.67 110 Q122 48 149.33 110" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="122" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">2</text><path d="M149.33 110 Q176.67 48 204 110" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="176.67" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">3</text><path d="M204 110 Q231.33 48 258.67 110" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="231.33" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">4</text><path d="M258.67 110 Q286 48 313.33 110" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="286" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">5</text><path d="M313.33 110 Q340.67 48 368 110" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="340.67" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">6</text><path d="M368 110 Q395.33 48 422.67 110" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="395.33" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">7</text><path d="M422.67 110 Q450 48 477.33 110" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="450" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">8</text><path d="M477.33 110 Q504.67 48 532 110" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="504.67" y="72" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700">9</text></svg><figcaption>0 dan 6 gacha $\frac{2}{3}$ lik 9 ta sakrash sig'adi: $6 : \frac{2}{3} = 9$.</figcaption></figure>
<div class="box rule"><b>Qoida (guruhlash usuli).</b> $n : \frac{a}{b}$ ni topish uchun avval $n$ ta butunda nechta $\frac{1}{b}$ borligini topamiz ($n \cdot b$ ta), so'ng ularni $a$ tadan guruhlaymiz:
$$n : \frac{a}{b} = (n \cdot b) : a.$$</div>
<div class="box ex"><b>5-misol.</b> $4 : \frac{2}{5}$ ni toping.
<ol class="steps">
<li>4 ta butunda beshdan birlar: $4 \cdot 5 = 20$ ta.</li>
<li>Bitta $\frac{2}{5}$ — ikkita beshdan bir. Guruhlar soni: $20 : 2 = 10$.</li>
<li>Tekshiruv: $10 \cdot \frac{2}{5} = \frac{20}{5} = 4$ ✓.</li>
</ol>
<p><b>Javob:</b> 10.</p></div>
<div class="box ex"><b>6-misol.</b> $3 : \frac{3}{4}$ ni toping.
<ol class="steps">
<li>3 ta butunda choraklar: $3 \cdot 4 = 12$ ta.</li>
<li>Bitta $\frac{3}{4}$ — uchta chorak. Guruhlar: $12 : 3 = 4$.</li>
<li>Tekshiruv: $4 \cdot \frac{3}{4} = \frac{12}{4} = 3$ ✓.</li>
</ol>
<p><b>Javob:</b> 4.</p></div>

<h3>Teskari son — kasrni "ag'darib" qo'yamiz</h3>
<p>Guruhlash usuli to'g'ri, lekin har safar uni so'z bilan tushuntirish uzoq. Matematiklar buni bitta qisqa qoidaga aylantirgan. Buning uchun yangi tushuncha kerak.</p>
<div class="box def"><b>Ta'rif.</b> Ko'paytmasi 1 ga teng bo'lgan ikki son <b>o'zaro teskari sonlar</b> deyiladi. $\frac{a}{b}$ kasrga teskari son — $\frac{b}{a}$ (surat va maxraj o'rin almashadi), chunki $\frac{a}{b} \cdot \frac{b}{a} = \frac{a \cdot b}{b \cdot a} = 1$.</div>
<figure class="fig"><svg viewBox="0 0 540 150" role="img" aria-label="Teskari sonlar juftlari: 3/4 va 4/3, 2/5 va 5/2, 7 va 1/7; har bir juftning ko'paytmasi 1"><rect x="15" y="12" width="160" height="120" rx="14" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><g><text x="57" y="48" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">3</text><line x1="48.64" y1="52" x2="65.36" y2="52" stroke="currentColor" stroke-width="2"/><text x="57" y="72.9" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">4</text></g><g><text x="133" y="48" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">4</text><line x1="124.64" y1="52" x2="141.36" y2="52" stroke="var(--red)" stroke-width="2"/><text x="133" y="72.9" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">3</text></g><path d="M73 30 Q95 10 117 30" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="95" y="118" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">ko'paytmasi 1</text><rect x="190" y="12" width="160" height="120" rx="14" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><g><text x="232" y="48" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">2</text><line x1="223.64" y1="52" x2="240.36" y2="52" stroke="currentColor" stroke-width="2"/><text x="232" y="72.9" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">5</text></g><g><text x="308" y="48" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">5</text><line x1="299.64" y1="52" x2="316.36" y2="52" stroke="var(--red)" stroke-width="2"/><text x="308" y="72.9" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">2</text></g><path d="M248 30 Q270 10 292 30" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="270" y="118" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">ko'paytmasi 1</text><rect x="365" y="12" width="160" height="120" rx="14" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><text x="407" y="62" text-anchor="middle" fill="currentColor" font-size="24" font-weight="700">7</text><g><text x="483" y="48" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">1</text><line x1="474.64" y1="52" x2="491.36" y2="52" stroke="var(--red)" stroke-width="2"/><text x="483" y="72.9" text-anchor="middle" fill="var(--red)" font-size="22" font-weight="700">7</text></g><path d="M423 30 Q445 10 467 30" fill="none" stroke="var(--blue2)" stroke-width="2.5"/><text x="445" y="118" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">ko'paytmasi 1</text></svg><figcaption>Teskari sonlar juftlari: $\frac{3}{4}$ va $\frac{4}{3}$, $\frac{2}{5}$ va $\frac{5}{2}$, $7$ va $\frac{1}{7}$.</figcaption></figure>
<ul>
<li>$\frac{5}{9}$ ga teskari son — $\frac{9}{5}$;</li>
<li>natural son $7 = \frac{7}{1}$, shuning uchun unga teskari son — $\frac{1}{7}$;</li>
<li>birlik kasr $\frac{1}{6}$ ga teskari son — $\frac{6}{1} = 6$;</li>
<li>1 ga teskari son — 1 ning o'zi; <b>0 ning teskarisi yo'q</b>, chunki 0 ni hech qanday songa ko'paytirib 1 hosil qilib bo'lmaydi.</li>
</ul>
<p>Endi darslikdagi kabi bo'lish va ko'paytirishni yonma-yon qo'yib solishtiramiz:</p>
<table class="tbl">
<tr><th>Bo'lish</th><th>Ko'paytirish</th><th>Natija</th></tr>
<tr><td>$2 : \frac{1}{5}$</td><td>$2 \cdot \frac{5}{1}$</td><td>10</td></tr>
<tr><td>$3 : \frac{3}{4}$</td><td>$3 \cdot \frac{4}{3}$</td><td>4</td></tr>
<tr><td>$4 : \frac{2}{3}$</td><td>$4 \cdot \frac{3}{2}$</td><td>6</td></tr>
<tr><td>$6 : \frac{2}{3}$</td><td>$6 \cdot \frac{3}{2}$</td><td>9</td></tr>
</table>
<p>Har bir satrda natijalar bir xil! Bo'lish o'rniga bo'luvchiga teskari songa ko'paytirsak, aynan o'sha javob chiqadi.</p>

<h3>Asosiy qoida: bo'lishni teskari songa ko'paytirish bilan almashtiramiz</h3>
<div class="box rule"><b>Qoida.</b> Natural sonni kasrga bo'lish uchun natural sonni shu kasrga <b>teskari</b> songa ko'paytirish kerak:
$$n : \frac{a}{b} = n \cdot \frac{b}{a} = \frac{n \cdot b}{a}.$$
Uch qadam: 1) bo'linuvchini <b>o'z holicha qoldiramiz</b>; 2) ":" belgisini "$\cdot$" ga <b>almashtiramiz</b>; 3) bo'luvchining <b>teskarisini yozamiz</b>.</div>
<p><b>Nega bu qoida to'g'ri?</b> Avval bitta butunda $\frac{a}{b}$ nechta marta sig'ishini topaylik. Bir butunda $b$ ta $\frac{1}{b}$ bor, ularni $a$ tadan guruhlasak, $\frac{b}{a}$ ta guruh chiqadi. Demak, $1 : \frac{a}{b} = \frac{b}{a}$. $n$ ta butunda esa $n$ marta ko'p: $n \cdot \frac{b}{a}$. Tekshirish ham oson: $\frac{n \cdot b}{a} \cdot \frac{a}{b} = n$ — bo'linmani bo'luvchiga ko'paytirdik va bo'linuvchi chiqdi.</p>
<div class="box ex"><b>7-misol.</b> $10 : \frac{2}{5}$ ni hisoblang.
<ol class="steps">
<li>10 ni o'z holicha qoldiramiz, ":" ni "$\cdot$" ga almashtiramiz, $\frac{2}{5}$ ning teskarisi — $\frac{5}{2}$.</li>
<li>$10 \cdot \frac{5}{2} = \frac{10 \cdot 5}{2} = \frac{50}{2} = 25$.</li>
<li>Tekshiruv: $25 \cdot \frac{2}{5} = \frac{50}{5} = 10$ ✓.</li>
</ol>
<p><b>Javob:</b> 25.</p></div>
<div class="box ex"><b>8-misol.</b> $12 : \frac{3}{4}$ ni hisoblang.
<ol class="steps">
<li>$12 : \frac{3}{4} = 12 \cdot \frac{4}{3}$.</li>
<li>Avval qisqartiramiz: 12 va 3 ni 3 ga bo'lamiz — $\frac{12 \cdot 4}{3} = 4 \cdot 4 = 16$.</li>
<li>Tekshiruv: $16 \cdot \frac{3}{4} = \frac{48}{4} = 12$ ✓.</li>
</ol>
<p><b>Javob:</b> 16.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ko'paytirishdan <b>oldin</b> qisqartirish hisobni ancha yengillashtiradi: $15 : \frac{5}{6} = \frac{15 \cdot 6}{5} = 3 \cdot 6 = 18$. Katta son hosil qilib, keyin bo'lishdan ko'ra, avval umumiy bo'luvchiga bo'lib olish qulayroq.</div>

<h3>Natija har doim ham butun son bo'lavermaydi</h3>
<p>Ba'zan bo'luvchi bo'linuvchida butun marta sig'maydi. Masalan, $4 : \frac{3}{5}$. Qoida bo'yicha: $4 \cdot \frac{5}{3} = \frac{20}{3}$. Bu noto'g'ri kasr; uni aralash son ko'rinishida yozsak, $\frac{20}{3} = 6\frac{2}{3}$.</p>
<p>Rasmda ma'nosini ko'ramiz: 4 ta butunda 20 ta beshdan bir bor. Ularni uchtadan guruhlasak, 6 ta to'liq guruh chiqadi va 2 ta bo'lak ortib qoladi. Bu ikki bo'lak bitta guruhning $\frac{2}{3}$ qismi. Shuning uchun javob — "6 ta butun guruh va yana guruhning uchdan ikki qismi".</p>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="To'rtta butun tasma beshdan birlarga bo'lingan, uchtadan guruhlangan: 6 ta to'liq guruh va 2 ta bo'lak ortib qoladi"><text x="30" y="36" text-anchor="middle" fill="currentColor" font-size="16">1</text><rect x="60" y="10" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="105" y="36" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">1-guruh</text><rect x="150" y="10" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="195" y="36" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">1-guruh</text><rect x="240" y="10" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="285" y="36" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">1-guruh</text><rect x="330" y="10" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="375" y="36" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">2-guruh</text><rect x="420" y="10" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="465" y="36" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">2-guruh</text><text x="30" y="88" text-anchor="middle" fill="currentColor" font-size="16">2</text><rect x="60" y="62" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="105" y="88" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">2-guruh</text><rect x="150" y="62" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="195" y="88" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">3-guruh</text><rect x="240" y="62" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="285" y="88" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">3-guruh</text><rect x="330" y="62" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="375" y="88" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">3-guruh</text><rect x="420" y="62" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="465" y="88" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">4-guruh</text><text x="30" y="140" text-anchor="middle" fill="currentColor" font-size="16">3</text><rect x="60" y="114" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="105" y="140" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">4-guruh</text><rect x="150" y="114" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="195" y="140" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">4-guruh</text><rect x="240" y="114" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="285" y="140" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">5-guruh</text><rect x="330" y="114" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="375" y="140" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">5-guruh</text><rect x="420" y="114" width="90" height="40" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="465" y="140" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">5-guruh</text><text x="30" y="192" text-anchor="middle" fill="currentColor" font-size="16">4</text><rect x="60" y="166" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="105" y="192" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">6-guruh</text><rect x="150" y="166" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="195" y="192" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">6-guruh</text><rect x="240" y="166" width="90" height="40" fill="var(--soft)" fill-opacity="1" stroke="currentColor" stroke-width="2"/><text x="285" y="192" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">6-guruh</text><rect x="330" y="166" width="90" height="40" fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><text x="375" y="192" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">qoldi</text><rect x="420" y="166" width="90" height="40" fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/><text x="465" y="192" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">qoldi</text></svg><figcaption>$4 : \frac{3}{5} = \frac{20}{3} = 6\frac{2}{3}$: 6 ta to'liq guruh va bitta guruhning $\frac{2}{3}$ qismi.</figcaption></figure>
<div class="box ex"><b>9-misol.</b> $5 : \frac{3}{8}$ ni hisoblang.
<ol class="steps">
<li>$5 : \frac{3}{8} = 5 \cdot \frac{8}{3} = \frac{40}{3}$.</li>
<li>Butun qismini ajratamiz: $40 = 3 \cdot 13 + 1$, demak $\frac{40}{3} = 13\frac{1}{3}$.</li>
<li>Tekshiruv: $\frac{40}{3} \cdot \frac{3}{8} = \frac{40}{8} = 5$ ✓.</li>
</ol>
<p><b>Javob:</b> $\frac{40}{3} = 13\frac{1}{3}$.</p></div>
<div class="box ex"><b>10-misol.</b> Idishda 10 litr suv bor. Hajmi $\frac{3}{4}$ litr bo'lgan stakanlardan nechtasini to'la to'ldirish mumkin?
<ol class="steps">
<li>"10 da nechta $\frac{3}{4}$ bor?" — $10 : \frac{3}{4} = 10 \cdot \frac{4}{3} = \frac{40}{3} = 13\frac{1}{3}$.</li>
<li>13 ta stakan to'la to'ladi, 14-stakanning esa faqat uchdan bir qismi to'ladi.</li>
<li>Savol "to'la to'ldirish" haqida, shuning uchun javob — 13. Ortib qolgan suv: $10 - 13 \cdot \frac{3}{4} = 10 - \frac{39}{4} = \frac{1}{4}$ litr.</li>
</ol>
<p><b>Javob:</b> 13 ta stakan (yana $\frac{1}{4}$ litr suv ortadi).</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Matnli masalada bo'linmaning kasr qismini "yo'qotib" qo'yish yoki aksincha, kerak bo'lmaganda yaxlitlash. "Nechta stakan to'la to'ladi?" degan savolga javob butun son bo'ladi (pastga yaxlitlanadi). "Hammasini tashish uchun nechta idish kerak?" degan savolda esa yuqoriga yaxlitlanadi: 14 ta stakan kerak bo'lardi. Masalani oxirigacha o'qing!</div>
<p>Yana bir muhim narsa: ortib qolgan qism bilan bo'linmaning kasr qismini adashtirmang. $13\frac{1}{3}$ dagi $\frac{1}{3}$ — bu <b>bitta stakanning</b> uchdan biri, ya'ni $\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}$ litr. Uni $\frac{1}{3}$ litr deb yozish xato.</p>

<h3>Noto'g'ri kasrga va aralash songa bo'lish</h3>
<p>Qoida faqat to'g'ri kasrlar uchun emas — u <b>istalgan</b> kasr uchun ishlaydi. Masalan, $6 : \frac{3}{2} = 6 \cdot \frac{2}{3} = 4$. Ma'nosi: 6 da bir yarim ($1\frac{1}{2}$) 4 marta sig'adi.</p>
<div class="box rule"><b>Qoida.</b> Bo'luvchi aralash son bo'lsa, uni avval <b>noto'g'ri kasrga aylantiramiz</b>, keyin teskarisiga ko'paytiramiz: $n : c\frac{a}{b} = n : \frac{c \cdot b + a}{b} = n \cdot \frac{b}{c \cdot b + a}$.</div>
<div class="box ex"><b>11-misol.</b> $10 : 2\frac{1}{2}$ ni hisoblang.
<ol class="steps">
<li>Aralash sonni noto'g'ri kasrga aylantiramiz: $2\frac{1}{2} = \frac{2 \cdot 2 + 1}{2} = \frac{5}{2}$.</li>
<li>$10 : \frac{5}{2} = 10 \cdot \frac{2}{5} = \frac{20}{5} = 4$.</li>
<li>Tekshiruv: $4 \cdot 2\frac{1}{2} = 8 + 2 = 10$ ✓.</li>
</ol>
<p><b>Javob:</b> 4.</p></div>
<div class="box ex"><b>12-misol.</b> $7 : 1\frac{3}{4}$ ni hisoblang.
<ol class="steps">
<li>$1\frac{3}{4} = \frac{7}{4}$.</li>
<li>$7 : \frac{7}{4} = 7 \cdot \frac{4}{7} = 4$.</li>
<li>Tekshiruv: $4 \cdot \frac{7}{4} = 7$ ✓.</li>
</ol>
<p><b>Javob:</b> 4.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Aralash songa "qismlab" bo'lish: $10 : 2\frac{1}{2} \ne 10 : 2 + 10 : \frac{1}{2} = 5 + 20 = 25$. Yig'indiga bo'lishni bunday ajratib bo'lmaydi! To'g'ri javob — 4. Aralash sonni doim avval noto'g'ri kasrga aylantiring.</div>
<p><b>Bo'linma bo'linuvchidan katta bo'ladimi yoki kichikmi?</b> Bu bo'luvchiga bog'liq. Quyidagi jadvalni diqqat bilan qarang:</p>
<table class="tbl">
<tr><th>Bo'luvchi</th><th>Misol</th><th>Natija</th></tr>
<tr><td>1 dan kichik ($\frac{1}{2}$)</td><td>$6 : \frac{1}{2}$</td><td>12 — bo'linuvchidan <b>katta</b></td></tr>
<tr><td>1 ga teng</td><td>$6 : 1$</td><td>6 — bo'linuvchiga <b>teng</b></td></tr>
<tr><td>1 dan katta ($\frac{3}{2}$)</td><td>$6 : \frac{3}{2}$</td><td>4 — bo'linuvchidan <b>kichik</b></td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> To'g'ri kasrga (1 dan kichik songa) bo'lganda natija <b>kattalashadi</b>. Bu tabiiy: kichik bo'lak katta narsada ko'p marta sig'adi. Shuning uchun "bo'lish doim kamaytiradi" degan fikr faqat 1 dan katta bo'luvchilar uchun to'g'ri. Javobingiz bu qoidaga mos kelmasa — hisobni qayta tekshiring.</div>

<h3>Tekshirish va "butun sonni uning qismiga ko'ra topish"</h3>
<p>Bo'linma to'g'ri topilganini doim ko'paytirish bilan tekshirish mumkin: <b>bo'linma $\cdot$ bo'luvchi = bo'linuvchi</b>. Masalan, $6 : \frac{2}{3} = 9$, chunki $9 \cdot \frac{2}{3} = \frac{18}{3} = 6$.</p>
<p>Bu bog'lanish bizga yangi turdagi masalalarni yechishga yordam beradi. "Qaysi sonning $\frac{3}{4}$ qismi 12 ga teng?" Noma'lum sonni $x$ desak, $x \cdot \frac{3}{4} = 12$. Noma'lum ko'paytuvchini topish uchun ko'paytmani ma'lum ko'paytuvchiga bo'lamiz: $x = 12 : \frac{3}{4} = 16$.</p>
<div class="box rule"><b>Qoida.</b> Agar sonning $\frac{a}{b}$ qismi $m$ ga teng bo'lsa, butun son $m : \frac{a}{b} = \frac{m \cdot b}{a}$ ga teng.</div>
<div class="box ex"><b>13-misol.</b> Bak $\frac{3}{8}$ qismigacha to'lganda unda 24 litr benzin bor. Bakning sig'imi qancha?
<ol class="steps">
<li>Butun bakning $\frac{3}{8}$ qismi 24 litr. Butunni topamiz: $24 : \frac{3}{8}$.</li>
<li>$24 \cdot \frac{8}{3} = 8 \cdot 8 = 64$.</li>
<li>Tekshiruv: 64 ning $\frac{3}{8}$ qismi $64 : 8 \cdot 3 = 24$ ✓.</li>
</ol>
<p><b>Javob:</b> 64 litr.</p></div>
<div class="box ex"><b>14-misol.</b> 12 ta pitsa bir nechta bolaga teng bo'lindi. Har bir bolaga pitsaning $\frac{2}{3}$ qismi tegdi. Pitsa nechta bolaga bo'lingan?
<ol class="steps">
<li>"12 da nechta $\frac{2}{3}$ bor?" — $12 : \frac{2}{3}$.</li>
<li>$12 \cdot \frac{3}{2} = 6 \cdot 3 = 18$.</li>
<li>Tekshiruv: $18 \cdot \frac{2}{3} = 12$ ✓.</li>
</ol>
<p><b>Javob:</b> 18 ta bolaga.</p></div>

<h3>Ko'p uchraydigan xatolar va tarixdan</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Teskarisini noto'g'ri songa olish: $6 : \frac{2}{3}$ ni $\frac{1}{6} \cdot \frac{2}{3}$ yoki $6 \cdot \frac{2}{3}$ deb hisoblash. Teskari songa faqat <b>bo'luvchi</b> (":" dan keyingi son) almashtiriladi, bo'linuvchi o'z holicha qoladi. To'g'risi: $6 \cdot \frac{3}{2} = 9$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Faqat maxrajga ko'paytirib, suratga bo'lishni unutish: $4 : \frac{2}{3} \ne 4 \cdot 3 = 12$. Bu birlik kasr ($\frac{1}{3}$) uchun to'g'ri bo'lardi. $\frac{2}{3}$ uchun yana 2 ga bo'lish kerak: $12 : 2 = 6$.</div>
<div class="box fact"><b>Tarixdan.</b> Qadimgi Misr kotiblari (miloddan avvalgi XVI asrga oid Rind papirusi) kasrlarni asosan birlik kasrlar yig'indisi ko'rinishida yozgan va bo'lishni "nechta marta sig'adi?" deb ketma-ket ikkilantirish yo'li bilan bajargan. Kasrga bo'lishning "bo'luvchini ag'darib ko'paytir" qoidasini IX asrda yashagan hind matematigi Mahavira o'zining "Ganita Sara Sangraha" kitobida aniq bayon qilgan. Bugun bu qoida butun dunyo maktablarida o'qitiladi.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> Oshpazlar va farmatsevtlar kasrga bo'lishdan har kuni foydalanadi. 3 kg guruch bor, bitta qozon palovga $\frac{3}{4}$ kg guruch ketsa, $3 : \frac{3}{4} = 4$ qozon palov damlash mumkin. Dori shishasida 50 ml sirop bor va bir martalik doza $2\frac{1}{2}$ ml bo'lsa, $50 : \frac{5}{2} = 20$ ta doza chiqadi.</div>

<h3>Xulosa</h3>
<ul>
<li>$n : \frac{a}{b}$ — "$n$ da $\frac{a}{b}$ nechta marta sig'adi?" degan savol.</li>
<li>Birlik kasrga bo'lish: $n : \frac{1}{b} = n \cdot b$.</li>
<li>Ko'paytmasi 1 ga teng sonlar o'zaro teskari: $\frac{a}{b}$ ga teskari son $\frac{b}{a}$; $n$ ga teskari son $\frac{1}{n}$; 0 ning teskarisi yo'q.</li>
<li>Asosiy qoida: $n : \frac{a}{b} = n \cdot \frac{b}{a} = \frac{n \cdot b}{a}$ — bo'linuvchi o'z holicha, ":" o'rniga "$\cdot$", bo'luvchi ag'dariladi.</li>
<li>Natija butun bo'lmasa, noto'g'ri kasr yoki aralash son bo'ladi: $4 : \frac{3}{5} = \frac{20}{3} = 6\frac{2}{3}$.</li>
<li>Aralash sonni avval noto'g'ri kasrga aylantiring: $10 : 2\frac{1}{2} = 10 : \frac{5}{2} = 4$.</li>
<li>To'g'ri kasrga bo'lsak, natija bo'linuvchidan katta; 1 dan katta songa bo'lsak — kichik.</li>
<li>Tekshiruv: bo'linma $\cdot$ bo'luvchi = bo'linuvchi. Sonning $\frac{a}{b}$ qismi $m$ bo'lsa, son $m : \frac{a}{b}$.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Doiraning kasrli bo'laklari yordamida hisoblang: $4 : \frac{1}{2}$.`,
      steps: String.raw`<ol class="steps"><li>Savol: "4 ta butunda nechta yarim bor?"</li><li>Har bir doirada 2 ta yarim bor, 4 ta doirada $4 \cdot 2 = 8$ ta.</li><li>Tekshiruv: $8 \cdot \frac{1}{2} = 4$ ✓.</li></ol>`,
      a: String.raw`8`
    },
    {
      q: String.raw`Hisoblang: $3 : \frac{1}{3}$.`,
      steps: String.raw`<ol class="steps"><li>Bir butunda 3 ta uchdan bir bor.</li><li>3 ta butunda: $3 \cdot 3 = 9$ ta.</li><li>Tekshiruv: $9 \cdot \frac{1}{3} = 3$ ✓.</li></ol>`,
      a: String.raw`9`
    },
    {
      q: String.raw`Guruhlash usuli bilan hisoblang: $4 : \frac{2}{5}$.`,
      steps: String.raw`<ol class="steps"><li>4 ta butunda beshdan birlar: $4 \cdot 5 = 20$ ta.</li><li>Ularni ikkitadan guruhlaymiz: $20 : 2 = 10$.</li><li>Tekshiruv: $10 \cdot \frac{2}{5} = \frac{20}{5} = 4$ ✓.</li></ol>`,
      a: String.raw`10`
    },
    {
      q: String.raw`Sonlar o'qida $\frac{2}{3}$ lik sakrashlar bilan 0 dan 8 gacha borish uchun necha marta sakrash kerak? Ya'ni $8 : \frac{2}{3}$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>8 ta butunda uchdan birlar: $8 \cdot 3 = 24$ ta.</li><li>Har bir sakrash — 2 ta uchdan bir: $24 : 2 = 12$.</li><li>Qoida bilan: $8 \cdot \frac{3}{2} = 12$ ✓.</li></ol>`,
      a: String.raw`12 marta`
    },
    {
      q: String.raw`Teskari son yordamida hisoblang: $12 : \frac{3}{4}$.`,
      steps: String.raw`<ol class="steps"><li>$\frac{3}{4}$ ga teskari son — $\frac{4}{3}$.</li><li>$12 : \frac{3}{4} = 12 \cdot \frac{4}{3} = 4 \cdot 4 = 16$ (12 va 3 ni 3 ga qisqartirdik).</li><li>Tekshiruv: $16 \cdot \frac{3}{4} = 12$ ✓.</li></ol>`,
      a: String.raw`16`
    },
    {
      q: String.raw`Hisoblang va natijani aralash son ko'rinishida ham yozing: $5 : \frac{3}{8}$.`,
      steps: String.raw`<ol class="steps"><li>$5 \cdot \frac{8}{3} = \frac{40}{3}$.</li><li>$40 = 3 \cdot 13 + 1$, demak $\frac{40}{3} = 13\frac{1}{3}$.</li><li>Tekshiruv: $\frac{40}{3} \cdot \frac{3}{8} = \frac{40}{8} = 5$ ✓.</li></ol>`,
      a: String.raw`$\frac{40}{3} = 13\frac{1}{3}$`
    },
    {
      q: String.raw`Hisoblang: $10 : 2\frac{1}{2}$.`,
      steps: String.raw`<ol class="steps"><li>Aralash sonni noto'g'ri kasrga aylantiramiz: $2\frac{1}{2} = \frac{5}{2}$.</li><li>$10 \cdot \frac{2}{5} = \frac{20}{5} = 4$.</li><li>Tekshiruv: $4 \cdot 2\frac{1}{2} = 10$ ✓.</li></ol><p>Diqqat: $10 : 2 + 10 : \frac{1}{2} = 25$ — bu xato yo'l!</p>`,
      a: String.raw`4`
    },
    {
      q: String.raw`12 ta pitsa bolalarga teng bo'lindi. Har bir bolaga pitsaning $\frac{2}{3}$ qismi tegdi. Nechta bola bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Savol: "12 da nechta $\frac{2}{3}$ bor?" — $12 : \frac{2}{3}$.</li><li>$12 \cdot \frac{3}{2} = 18$.</li><li>Tekshiruv: $18 \cdot \frac{2}{3} = 12$ ✓.</li></ol>`,
      a: String.raw`18 ta bola`
    },
    {
      q: String.raw`Idishda 10 litr suv bor. Hajmi $\frac{3}{4}$ litr bo'lgan stakanlardan nechtasini to'la to'ldirish mumkin?`,
      steps: String.raw`<ol class="steps"><li>$10 : \frac{3}{4} = 10 \cdot \frac{4}{3} = \frac{40}{3} = 13\frac{1}{3}$.</li><li>13 ta stakan to'la to'ladi, 14-si esa faqat uchdan bir qismigacha.</li><li>Ortib qolgan suv: $10 - 13 \cdot \frac{3}{4} = \frac{1}{4}$ litr.</li></ol>`,
      a: String.raw`13 ta stakan`
    },
    {
      q: String.raw`5 m uzunlikdagi arqon har biri $\frac{5}{8}$ m bo'lgan teng bo'laklarga bo'lindi. Arqon necha bo'lakka bo'lingan?`,
      steps: String.raw`<ol class="steps"><li>$5 : \frac{5}{8} = 5 \cdot \frac{8}{5} = 8$.</li><li>Tekshiruv: $8 \cdot \frac{5}{8} = 5$ ✓.</li></ol>`,
      a: String.raw`8 ta bo'lak`
    },
    {
      q: String.raw`Qaysi sonning $\frac{4}{7}$ qismi 20 ga teng?`,
      steps: String.raw`<ol class="steps"><li>Noma'lum son $x$: $x \cdot \frac{4}{7} = 20$, demak $x = 20 : \frac{4}{7}$.</li><li>$20 \cdot \frac{7}{4} = 5 \cdot 7 = 35$.</li><li>Tekshiruv: 35 ning $\frac{4}{7}$ qismi: $35 : 7 \cdot 4 = 20$ ✓.</li></ol>`,
      a: String.raw`35`
    }
  ],
  homework: [
    { q: String.raw`Hisoblang: $3 : \frac{1}{4}$. Javobni natural son bilan yozing.`, a: ["12"], hint: String.raw`3 ta butunda nechta chorak bor?` },
    { q: String.raw`Hisoblang: $5 : \frac{1}{6}$.`, a: ["30"] },
    { q: String.raw`Hisoblang: $8 : \frac{1}{3}$.`, a: ["24"] },
    { q: String.raw`Hisoblang: $1 : \frac{1}{9}$.`, a: ["9"], hint: String.raw`Bir butunda nechta to'qqizdan bir bor?` },
    { q: String.raw`Hisoblang: $6 : \frac{1}{8}$.`, a: ["48"] },
    { q: String.raw`Hisoblang: $10 : \frac{2}{5}$.`, a: ["25"], hint: String.raw`Bo'luvchining teskarisiga ko'paytiring.` },
    { q: String.raw`Hisoblang: $12 : \frac{3}{4}$.`, a: ["16"] },
    { q: String.raw`Hisoblang: $9 : \frac{3}{7}$.`, a: ["21"] },
    { q: String.raw`Hisoblang: $15 : \frac{5}{6}$.`, a: ["18"], hint: String.raw`Ko'paytirishdan oldin qisqartiring.` },
    { q: String.raw`Hisoblang: $4 : \frac{3}{5}$. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["20/3"] },
    { q: String.raw`Hisoblang: $5 : \frac{3}{8}$. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["40/3"] },
    { q: String.raw`Hisoblang: $8 : \frac{6}{7}$. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["28/3"], hint: String.raw`Natijani qisqartirishni unutmang.` },
    { q: String.raw`$\frac{5}{9}$ ga teskari sonni kasr ko'rinishida yozing (masalan 3/4).`, a: ["9/5", "1.8"] },
    { q: String.raw`7 ga teskari sonni kasr ko'rinishida yozing (masalan 3/4).`, a: ["1/7"] },
    { q: String.raw`Hisoblang: $1 : \frac{4}{11}$. Javobni noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["11/4", "2.75"] },
    { q: String.raw`Hisoblang: $6 : \frac{3}{2}$.`, a: ["4"] },
    { q: String.raw`Hisoblang: $10 : \frac{5}{4}$.`, a: ["8"] },
    { q: String.raw`Hisoblang: $10 : 2\frac{1}{2}$.`, a: ["4"], hint: String.raw`Avval aralash sonni noto'g'ri kasrga aylantiring.` },
    { q: String.raw`Hisoblang: $9 : 1\frac{1}{2}$.`, a: ["6"] },
    { q: String.raw`Hisoblang: $7 : 1\frac{3}{4}$.`, a: ["4"] },
    { q: String.raw`Hisoblang: $5 : 2\frac{1}{3}$. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 11/4).`, a: ["15/7"] },
    { q: String.raw`Tenglamani yeching: $x \cdot \frac{3}{5} = 6$. $x$ ni yozing.`, a: ["10", "x=10"], hint: String.raw`Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi.` },
    { q: String.raw`Qaysi sonning $\frac{2}{7}$ qismi 8 ga teng?`, a: ["28"] },
    { q: String.raw`$6 : \frac{2}{3}$ va $6 \cdot \frac{2}{3}$ ifodalar qiymatlarining ayirmasini toping (kattasidan kichigini ayiring).`, a: ["5"] },
    { q: String.raw`Hisoblang: $20 : \frac{4}{5} - 3 : \frac{1}{4}$.`, a: ["13"], hint: String.raw`Avval ikkala bo'lishni bajaring, keyin ayiring.` },
    { q: String.raw`Butun shokolad bir nechta bolaga teng bo'lib berildi. Har bir bola shokoladning $\frac{1}{7}$ qismini oldi. Shokolad nechta bolaga bo'lingan?`, a: ["7"] },
    { q: String.raw`12 ta pitsa bir nechta bolaga teng bo'lindi. Har bir bolaga pitsaning $\frac{2}{3}$ qismi tegdi. Pitsa nechta bolaga bo'lib berilgan?`, a: ["18"] },
    { q: String.raw`5 m uzunlikdagi arqon har birining uzunligi $\frac{5}{8}$ m bo'lgan teng bo'laklarga bo'lindi. Arqon necha bo'lakka bo'lingan?`, a: ["8"] },
    { q: String.raw`Idishda 10 litr suv bor. Hajmi $\frac{3}{4}$ litr bo'lgan stakanlardan nechtasini to'la to'ldirish mumkin? (Natural son bilan yozing.)`, a: ["13"], hint: String.raw`Bo'linmaning butun qismini oling.` },
    { q: String.raw`6 kg unni $\frac{3}{4}$ kg dan qilib paketlarga solishdi. Nechta paket hosil bo'ldi?`, a: ["8"] },
    { q: String.raw`O'quvchi 2 soat dars tayyorladi. Har bir mashqqa $\frac{1}{6}$ soat sarfladi. U nechta mashq bajardi?`, a: ["12"] },
    { q: String.raw`Avtomobil har daqiqada $\frac{3}{4}$ km yo'l bosadi. 9 km yo'lni u necha daqiqada bosib o'tadi?`, a: ["12"] },
    { q: String.raw`Bitta ko'ylak tikish uchun $2\frac{1}{2}$ m mato kerak. 15 m matodan nechta ko'ylak tikish mumkin?`, a: ["6"] },
    { q: String.raw`20 litr sharbat $\frac{2}{3}$ litrli shishalarga quyildi. Nechta shisha to'ldi?`, a: ["30"] },
    { q: String.raw`7 m lentadan har biriga $\frac{3}{5}$ m lenta ketadigan bantlar yasaladi. Nechta to'liq bant yasash mumkin? (Natural son bilan yozing.)`, a: ["11"] },
    { q: String.raw`Bak $\frac{3}{8}$ qismigacha to'lganda unda 24 litr benzin bor. Bakning sig'imi necha litr?`, a: ["64"] },
    { q: String.raw`★ $n : \frac{3}{4}$ natural son bo'ladigan eng kichik ikki xonali natural son $n$ ni toping.`, a: ["12"], hint: String.raw`$n : \frac{3}{4} = \frac{4n}{3}$ — bu qachon natural son bo'ladi?` },
    { q: String.raw`★ Hisoblang: $\left(1 : \frac{1}{2}\right) \cdot \left(1 : \frac{2}{3}\right) \cdot \left(1 : \frac{3}{4}\right) \cdot \ldots \cdot \left(1 : \frac{9}{10}\right)$.`, a: ["10"], hint: String.raw`Har bir qavs — teskari son. Ko'paytmada nimalar qisqaradi?` },
    { q: String.raw`★ Qaysi natural sonni $\frac{1}{3}$ ga bo'lganda natija shu sonning o'zidan 26 ga ko'p chiqadi?`, a: ["13"], hint: String.raw`$n : \frac{1}{3} = 3n$.` },
    { q: String.raw`★ 24 ni qandaydir $\frac{a}{b}$ kasrga bo'lganda 36 chiqdi. 24 ni $\frac{b}{a}$ ga bo'lsak, nima chiqadi?`, a: ["16"], hint: String.raw`Avval $\frac{a}{b}$ ni toping: $24 : \frac{a}{b} = 36$.` }
  ],
  test: [
    {
      q: String.raw`$3 : \frac{1}{5}$ nechaga teng?`,
      o: [String.raw`$\frac{3}{5}$`, String.raw`15`, String.raw`8`, String.raw`$\frac{5}{3}$`],
      c: 1,
      e: String.raw`Bir butunda 5 ta beshdan bir bor, 3 ta butunda $3 \cdot 5 = 15$ ta.`
    },
    {
      q: String.raw`$\frac{4}{9}$ ga teskari son qaysi?`,
      o: [String.raw`$\frac{9}{4}$`, String.raw`$\frac{1}{9}$`, String.raw`$\frac{4}{9}$`, String.raw`$\frac{5}{9}$`],
      c: 0,
      e: String.raw`Teskari sonda surat va maxraj o'rin almashadi: $\frac{4}{9} \cdot \frac{9}{4} = 1$.`
    },
    {
      q: String.raw`2 ta butunda nechta chorak ($\frac{1}{4}$) bor?`,
      o: [String.raw`$\frac{1}{2}$`, String.raw`6`, String.raw`$\frac{2}{4}$`, String.raw`8`],
      c: 3,
      e: String.raw`$2 : \frac{1}{4} = 2 \cdot 4 = 8$.`
    },
    {
      q: String.raw`$8 : \frac{2}{3}$ ni hisoblang.`,
      o: [String.raw`$\frac{16}{3}$`, String.raw`24`, String.raw`12`, String.raw`$\frac{4}{3}$`],
      c: 2,
      e: String.raw`$8 \cdot \frac{3}{2} = \frac{24}{2} = 12$. 24 — faqat maxrajga ko'paytirib, 2 ga bo'lishni unutgandagi xato; $\frac{16}{3}$ — ko'paytirish natijasi.`
    },
    {
      q: String.raw`$5 : \frac{2}{3}$ ni hisoblang.`,
      o: [String.raw`$\frac{10}{3}$`, String.raw`$\frac{15}{2}$`, String.raw`$\frac{2}{15}$`, String.raw`$\frac{7}{2}$`],
      c: 1,
      e: String.raw`$5 \cdot \frac{3}{2} = \frac{15}{2} = 7\frac{1}{2}$.`
    },
    {
      q: String.raw`$6 : 1\frac{1}{2}$ nechaga teng?`,
      o: [String.raw`9`, String.raw`$6\frac{1}{2}$`, String.raw`3`, String.raw`4`],
      c: 3,
      e: String.raw`$1\frac{1}{2} = \frac{3}{2}$, $6 \cdot \frac{2}{3} = 4$. 9 — bo'lish o'rniga ko'paytirgandagi xato.`
    },
    {
      q: String.raw`Qaysi ifodaning qiymati 10 dan katta?`,
      o: [String.raw`$10 : \frac{4}{5}$`, String.raw`$10 : \frac{5}{4}$`, String.raw`$10 \cdot \frac{4}{5}$`, String.raw`$10 : 1$`],
      c: 0,
      e: String.raw`To'g'ri kasrga bo'lsak, natija kattalashadi: $10 : \frac{4}{5} = \frac{25}{2} = 12\frac{1}{2}$. Qolganlari: 8, 8 va 10.`
    },
    {
      q: String.raw`9 litr asal $\frac{3}{4}$ litrli bankalarga quyildi. Nechta banka to'ldi?`,
      o: [String.raw`$\frac{27}{4}$`, String.raw`13`, String.raw`12`, String.raw`36`],
      c: 2,
      e: String.raw`$9 : \frac{3}{4} = 9 \cdot \frac{4}{3} = 12$.`
    },
    {
      q: String.raw`Sonning $\frac{5}{6}$ qismi 20 ga teng. Bu son nechaga teng?`,
      o: [String.raw`$16\frac{2}{3}$`, String.raw`$20\frac{5}{6}$`, String.raw`30`, String.raw`24`],
      c: 3,
      e: String.raw`Butun son $= 20 : \frac{5}{6} = 20 \cdot \frac{6}{5} = 24$. Tekshiruv: 24 ning $\frac{5}{6}$ qismi 20 ✓. $16\frac{2}{3}$ — 20 ning $\frac{5}{6}$ qismi, ya'ni teskari amal.`
    },
    {
      q: String.raw`7 m simdan har biri $\frac{2}{3}$ m bo'lgan bo'laklar kesildi. Nechta to'liq bo'lak chiqadi va qancha sim ortib qoladi?`,
      o: [String.raw`10 ta, $\frac{1}{2}$ m qoladi`, String.raw`10 ta, $\frac{1}{3}$ m qoladi`, String.raw`11 ta, hech narsa qolmaydi`, String.raw`4 ta, $\frac{2}{3}$ m qoladi`],
      c: 1,
      e: String.raw`$7 : \frac{2}{3} = \frac{21}{2} = 10\frac{1}{2}$: 10 ta to'liq bo'lak. Ortgan sim: $7 - 10 \cdot \frac{2}{3} = \frac{1}{3}$ m (bu bitta bo'lakning yarmi, lekin $\frac{1}{2}$ m emas!).`
    }
  ],
  sources: [
    "Matematika. Umumiy o'rta ta'lim maktablari uchun darslik, 1-qism — \"Natural sonni to'g'ri kasrga bo'lish\" mavzusi (33–35-betlar).",
    "N. Ya. Vilenkin va boshq. \"Matematika\" (ruscha maktab darsligi) — \"Kasrlarni bo'lish\", \"O'zaro teskari sonlar\" bo'limlari.",
    "Rind matematik papirusi (Rhind Mathematical Papyrus), Britaniya muzeyi to'plami — qadimgi Misr kasrlari.",
    "Mahavira. \"Ganita Sara Sangraha\" (IX asr) — kasrlarni bo'lish qoidasi.",
    "Encyclopaedia Britannica: \"Fraction\", \"Rhind papyrus\" maqolalari."
  ]
};
