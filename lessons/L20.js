// 20-dars: Butun sonlarni ko'paytirish va bo'lish
export default {
  n: 20,
  title: "Butun sonlarni ko'paytirish va bo'lish",
  book: "M7, 44",
  goals: [
    "Bu darsdan keyin siz har qanday ikki butun sonni ko'paytira olasiz va natijaning ishorasini ishoralar qoidasi bo'yicha bir qarashda aniqlaysiz.",
    "Bu darsdan keyin siz nega ikki manfiy sonning ko'paytmasi musbat bo'lishini uch xil usulda (qonuniyat, qarama-qarshi son, qarz misoli) tushuntira olasiz.",
    "Bu darsdan keyin siz bir nechta ko'paytuvchining ko'paytmasi va manfiy sonning darajasi ishorasini manfiy ko'paytuvchilar soniga qarab topasiz; $(-4)^2$ va $-4^2$ ni adashtirmaysiz.",
    "Bu darsdan keyin siz butun sonlarni bo'la olasiz, nolga bo'lish mumkin emasligini tushuntirasiz, algebraik kvadrat ildiz va manfiy sonning kub ildizini topasiz.",
    "Bu darsdan keyin siz amallar tartibiga rioya qilib, butun sonli murakkab ifodalarni hisoblaysiz va harorat, qarz, chuqurlik haqidagi hayotiy masalalarni yechasiz."
  ],
  theory: String.raw`
<h3>Ko'paytirish — bir xil qo'shiluvchilarni qo'shishning qisqa yozuvi</h3>
<p>Oldingi darsda biz butun sonlarni qo'shish va ayirishni o'rgandik: sonlar o'qida o'ngga yoki chapga yurdik, qarz va mablag'ni hisobladik. Endi navbat ko'paytirish va bo'lishga. Natural sonlar uchun ko'paytirishning ma'nosini yaxshi bilamiz: $3 \cdot 4$ — bu "4 ni 3 marta qo'shish", ya'ni $$3 \cdot 4 = 4 + 4 + 4 = 12.$$ Xuddi shu fikrni manfiy songa ham qo'llash mumkin. $3 \cdot (-4)$ — bu "$-4$ ni 3 marta qo'shish": $$3 \cdot (-4) = (-4) + (-4) + (-4) = -12.$$</p>
<p>Sonlar o'qida buni chiroyli ko'rish mumkin: 0 nuqtadan boshlab chapga uzunligi 4 ga teng bo'lgan uchta sakrash qilamiz va $-12$ ga tushamiz. Musbat songa ko'paytirishda esa xuddi shunday sakrashlar o'ngga qilinadi.</p>
<figure class="fig"><svg viewBox="0 0 640 170" role="img" aria-label="Sonlar o'qida 0 dan chapga 4 birlikdan uchta sakrash: 3 marta minus 4 minus 12 ga teng">
<line x1="20" y1="110" x2="620" y2="110" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="2">
<line x1="40" y1="102" x2="40" y2="118"/><line x1="80" y1="102" x2="80" y2="118"/><line x1="120" y1="102" x2="120" y2="118"/><line x1="160" y1="102" x2="160" y2="118"/><line x1="200" y1="102" x2="200" y2="118"/><line x1="240" y1="102" x2="240" y2="118"/><line x1="280" y1="102" x2="280" y2="118"/><line x1="320" y1="102" x2="320" y2="118"/><line x1="360" y1="102" x2="360" y2="118"/><line x1="400" y1="102" x2="400" y2="118"/><line x1="440" y1="102" x2="440" y2="118"/><line x1="480" y1="102" x2="480" y2="118"/><line x1="520" y1="102" x2="520" y2="118"/><line x1="560" y1="102" x2="560" y2="118"/>
</g>
<g fill="currentColor" font-size="15" text-anchor="middle">
<text x="40" y="140">−13</text><text x="80" y="140">−12</text><text x="120" y="140">−11</text><text x="160" y="140">−10</text><text x="200" y="140">−9</text><text x="240" y="140">−8</text><text x="280" y="140">−7</text><text x="320" y="140">−6</text><text x="360" y="140">−5</text><text x="400" y="140">−4</text><text x="440" y="140">−3</text><text x="480" y="140">−2</text><text x="520" y="140">−1</text><text x="560" y="140">0</text>
</g>
<g fill="none" stroke="var(--red)" stroke-width="3">
<path d="M560 100 Q500 30 400 100"/><path d="M400 100 Q340 30 240 100"/><path d="M240 100 Q180 30 80 100"/>
</g>
<g fill="var(--red)" font-size="16" text-anchor="middle" font-weight="700">
<text x="480" y="50">−4</text><text x="320" y="50">−4</text><text x="160" y="50">−4</text>
</g>
<circle cx="560" cy="110" r="6" fill="var(--blue2)"/><circle cx="80" cy="110" r="7" fill="var(--red)"/>
<text x="80" y="165" fill="currentColor" font-size="15" text-anchor="middle" font-weight="700">natija</text>
</svg><figcaption>$3 \cdot (-4)$: uzunligi 4 bo'lgan uchta sakrash chapga — natija $-12$.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $2 \cdot (-5)$ ni hisoblang.
<ol class="steps">
<li>Ko'paytirish — takroriy qo'shish: $2 \cdot (-5) = (-5) + (-5)$.</li>
<li>Ikki manfiy sonni qo'shamiz: modullar qo'shiladi, ishora minus qoladi: $-(5 + 5) = -10$.</li>
</ol>
<p><b>Javob:</b> $-10$.</p></div>
<p>Darslikda bu amal <b>algebraik tugmalar</b> (plyus va minus tugmachalar) bilan ham ko'rsatiladi: $2 \cdot (-5)$ — har birida beshta "$-1$" tugmasi bo'lgan ikkita guruh. Jami o'nta "$-1$" tugmasi, ya'ni $-10$.</p>

<h3>Musbat son bilan manfiy sonning ko'paytmasi — manfiy</h3>
<p>Endi $(-4) \cdot 3$ ni qanday tushunamiz? "$3$ ni $-4$ marta qo'shish" degan gap ma'nosiz. Bu yerda bizga ko'paytirishning eng muhim xossasi yordam beradi — <b>o'rin almashtirish (kommutativlik) qonuni</b>: ko'paytuvchilarning o'rnini almashtirish bilan ko'paytma o'zgarmaydi. Matematiklar butun sonlarni ko'paytirishni shunday aniqlashgan-ki, bu qonun manfiy sonlar uchun ham saqlanadi: $$(-4) \cdot 3 = 3 \cdot (-4) = -12.$$</p>
<p>Ikkinchi qarash: darslikdagidek, $(-1) \cdot 3$ ko'paytmani $-(1 \cdot 3)$, ya'ni "uchta birning <b>qarama-qarshisi</b>" deb o'qiymiz. Algebraik tugmalarda bu — uchta "$+1$" tugmasini ag'darib, uchta "$-1$" ga aylantirish. Demak $(-1) \cdot 3 = -3$. Xuddi shunday $(-3) \cdot 4 = -(3 \cdot 4) = -12$: to'rtning uchta guruhini olib, keyin hammasini ag'daramiz.</p>
<div class="box rule"><b>Qoida.</b> Musbat son bilan manfiy sonni (qaysi tartibda bo'lishidan qat'i nazar) ko'paytirish uchun ularning <b>modullarini</b> ko'paytirib, natija oldiga <b>minus</b> ishorasini qo'yish kerak: $$a \cdot (-b) = (-a) \cdot b = -(a \cdot b).$$</div>
<div class="box ex"><b>2-misol.</b> $(-6) \cdot 9$ va $12 \cdot (-5)$ ni hisoblang.
<ol class="steps">
<li>Ishoralar har xil (biri manfiy, biri musbat) — natija manfiy.</li>
<li>Modullarni ko'paytiramiz: $6 \cdot 9 = 54$, $12 \cdot 5 = 60$.</li>
<li>Minus qo'yamiz: $(-6) \cdot 9 = -54$, $12 \cdot (-5) = -60$.</li>
</ol>
<p><b>Javob:</b> $-54$; $-60$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Har qanday sonni $-1$ ga ko'paytirish uning qarama-qarshisini beradi: $(-1) \cdot a = -a$. Masalan, $(-1) \cdot 7 = -7$, $(-1) \cdot (-7) = 7$. Minus ishorasini "$-1$ ga ko'paytirish" deb o'qish ko'p masalalarni osonlashtiradi.</div>

<h3>Ikki manfiy sonning ko'paytmasi musbat — uch xil tushuntirish</h3>
<p>Eng qiziq savol: $(-2) \cdot (-3)$ nimaga teng? Ko'pchilik uchun "minus marta minus — plyus" qoidasi g'alati tuyuladi. Keling, uni yodlamasdan, <b>tushunib</b> olaylik.</p>
<p><b>1-usul: qonuniyatni davom ettiramiz.</b> $-2$ ni ketma-ket kamayib boruvchi sonlarga ko'paytiramiz:</p>
<table class="tbl">
<tr><th>Ko'paytma</th><th>Natija</th><th>O'zgarish</th></tr>
<tr><td>$3 \cdot (-2)$</td><td>$-6$</td><td>—</td></tr>
<tr><td>$2 \cdot (-2)$</td><td>$-4$</td><td>$+2$</td></tr>
<tr><td>$1 \cdot (-2)$</td><td>$-2$</td><td>$+2$</td></tr>
<tr><td>$0 \cdot (-2)$</td><td>$0$</td><td>$+2$</td></tr>
<tr><td>$(-1) \cdot (-2)$</td><td>$2$</td><td>$+2$</td></tr>
<tr><td>$(-2) \cdot (-2)$</td><td>$4$</td><td>$+2$</td></tr>
<tr><td>$(-3) \cdot (-2)$</td><td>$6$</td><td>$+2$</td></tr>
</table>
<p>Birinchi ko'paytuvchi bittaga kamayganda natija har safar 2 ga ortadi. Bu qonuniyat noldan o'tganda ham buzilmasligi uchun $(-1) \cdot (-2) = 2$, $(-3) \cdot (-2) = 6$ bo'lishi shart.</p>
<p><b>2-usul: qarama-qarshining qarama-qarshisi.</b> Darslikdagidek yozamiz: $(-2) \cdot (-3) = -[2 \cdot (-3)] = -(-6) = 6$. Ya'ni "$-3$ ning ikkita guruhini olib, keyin ularni ag'daramiz". Uchta "$-1$" dan iborat ikki guruh — oltita "$-1$"; ag'darsak — oltita "$+1$". Biz avvaldan bilamiz: $-(-a) = a$, qarama-qarshi sonning qarama-qarshisi sonning o'zi.</p>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Oltita minus bir tugmasi ag'darilib oltita plyus bir tugmasiga aylanadi">
<g font-size="18" font-weight="700" text-anchor="middle">
<rect x="20" y="30" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="43" y="60" fill="currentColor">−1</text>
<rect x="74" y="30" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="97" y="60" fill="currentColor">−1</text>
<rect x="128" y="30" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="151" y="60" fill="currentColor">−1</text>
<rect x="20" y="90" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="43" y="120" fill="currentColor">−1</text>
<rect x="74" y="90" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="97" y="120" fill="currentColor">−1</text>
<rect x="128" y="90" width="46" height="46" rx="8" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)"/><text x="151" y="120" fill="currentColor">−1</text>
<rect x="400" y="30" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="423" y="60" fill="currentColor">+1</text>
<rect x="454" y="30" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="477" y="60" fill="currentColor">+1</text>
<rect x="508" y="30" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="531" y="60" fill="currentColor">+1</text>
<rect x="400" y="90" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="423" y="120" fill="currentColor">+1</text>
<rect x="454" y="90" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="477" y="120" fill="currentColor">+1</text>
<rect x="508" y="90" width="46" height="46" rx="8" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/><text x="531" y="120" fill="currentColor">+1</text>
</g>
<path d="M200 83 L370 83" stroke="currentColor" stroke-width="3"/><polygon points="370,75 386,83 370,91" fill="currentColor"/>
<text x="290" y="70" fill="currentColor" font-size="17" text-anchor="middle">ag'daramiz</text>
<text x="97" y="170" fill="currentColor" font-size="17" text-anchor="middle">2 · (−3) = −6</text>
<text x="477" y="170" fill="currentColor" font-size="17" text-anchor="middle">−(−6) = 6</text>
</svg><figcaption>$(-2) \cdot (-3)$: "$-3$ ning ikki guruhi"ni ag'daramiz — oltita $+1$.</figcaption></figure>
<p><b>3-usul: qarz misoli.</b> Faraz qiling, sizning hisobingizdan har kuni 5 000 so'm avtomatik yechiladi (o'zgarish $-5\,000$). Uch kun <b>oldin</b> (vaqt $-3$) hisobingizda hozirgidan qancha ko'p pul bo'lgan? Har kuni pul kamayib kelgan bo'lsa, uch kun oldin $15\,000$ so'm <b>ko'proq</b> bo'lgan: $(-3) \cdot (-5\,000) = +15\,000$. Yoki boshqacha: sizdan uchta 5 000 so'mlik qarzni "olib tashlash" — sizni 15 000 so'mga boyitadi.</p>
<div class="box rule"><b>Qoida.</b> Ikki manfiy sonni ko'paytirish uchun ularning modullarini ko'paytirish kifoya — natija <b>musbat</b>: $$(-a) \cdot (-b) = a \cdot b.$$</div>
<div class="box ex"><b>3-misol.</b> $(-4) \cdot (-3)$ va $(-7) \cdot (-7)$ ni hisoblang.
<ol class="steps">
<li>Ikkala ko'paytuvchi ham manfiy — natija musbat.</li>
<li>Modullar ko'paytmasi: $4 \cdot 3 = 12$, $7 \cdot 7 = 49$.</li>
</ol>
<p><b>Javob:</b> $12$; $49$.</p></div>

<h3>Ishoralar qoidasi: bir xil ishora — plyus, har xil ishora — minus</h3>
<p>Endi barcha holatlarni bitta jadvalga yig'amiz. Darslikda u to'rtta qator ko'rinishida beriladi; biz uni $2 \times 2$ panjara qilib eslab qolamiz.</p>
<table class="tbl">
<tr><th>$\times$</th><th>musbat $(+)$</th><th>manfiy $(-)$</th></tr>
<tr><th>musbat $(+)$</th><td>$(+)$: $2 \cdot 3 = 6$</td><td>$(-)$: $2 \cdot (-3) = -6$</td></tr>
<tr><th>manfiy $(-)$</th><td>$(-)$: $(-2) \cdot 3 = -6$</td><td>$(+)$: $(-2) \cdot (-3) = 6$</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 520 230" role="img" aria-label="Ishoralar qoidasi: plyus marta plyus plyus, plyus marta minus minus, minus marta plyus minus, minus marta minus plyus">
<g font-size="28" font-weight="700" text-anchor="middle">
<rect x="20" y="20" width="230" height="90" rx="14" fill="var(--blue2)" fill-opacity="0.3" stroke="var(--blue2)"/>
<text x="135" y="77" fill="currentColor">(+) · (+) = (+)</text>
<rect x="270" y="20" width="230" height="90" rx="14" fill="var(--red)" fill-opacity="0.3" stroke="var(--red)"/>
<text x="385" y="77" fill="currentColor">(+) · (−) = (−)</text>
<rect x="20" y="120" width="230" height="90" rx="14" fill="var(--red)" fill-opacity="0.3" stroke="var(--red)"/>
<text x="135" y="177" fill="currentColor">(−) · (+) = (−)</text>
<rect x="270" y="120" width="230" height="90" rx="14" fill="var(--blue2)" fill-opacity="0.3" stroke="var(--blue2)"/>
<text x="385" y="177" fill="currentColor">(−) · (−) = (+)</text>
</g>
</svg><figcaption>Diagonal bo'yicha: ko'k kataklar — bir xil ishoralar (natija musbat), qizil kataklar — har xil ishoralar (natija manfiy).</figcaption></figure>
<div class="box rule"><b>Qoida (ishoralar qoidasi).</b> Ikki butun sonni ko'paytirish uchun: 1) ularning modullarini ko'paytiring; 2) ishoralar <b>bir xil</b> bo'lsa, natija oldiga "$+$" (yoki hech narsa), ishoralar <b>har xil</b> bo'lsa, "$-$" qo'ying.</div>
<div class="box def"><b>Ta'rif.</b> Ikki butun sonning <b>ko'paytmasi</b> — modullari ko'paytmasiga teng, ishorasi esa ishoralar qoidasi bilan aniqlanadigan son. Agar ko'paytuvchilardan biri 0 bo'lsa, ko'paytma 0 ga teng: $a \cdot 0 = 0 \cdot a = 0$. Nolning ishorasi yo'q — u na musbat, na manfiy.</div>
<p>Masalan, $(-66) \cdot 0 = 0$, $0 \cdot (-1\,000\,000) = 0$. Nolga ko'paytirishda boshqa ko'paytuvchi qanchalik katta yoki manfiy bo'lishining ahamiyati yo'q.</p>
<p>Butun sonlarni ko'paytirish natural sonlardagi barcha qonunlarga bo'ysunadi: o'rin almashtirish $a \cdot b = b \cdot a$, guruhlash $(a \cdot b) \cdot c = a \cdot (b \cdot c)$, qo'shishga nisbatan taqsimot $a \cdot (b + c) = a \cdot b + a \cdot c$. Darslikdagi misollar: $5 \cdot 2 = 2 \cdot 5$, $2 \cdot (-5) = (-5) \cdot 2$, $(-3) \cdot (-6) = (-6) \cdot (-3) = 18$.</p>
<div class="box ex"><b>4-misol.</b> Taqsimot qonunidan foydalanib qulay hisoblang: $(-25) \cdot 13 + (-25) \cdot (-9)$.
<ol class="steps">
<li>Umumiy ko'paytuvchi $-25$ ni qavsdan tashqariga chiqaramiz: $(-25) \cdot (13 + (-9))$.</li>
<li>Qavs ichi: $13 + (-9) = 4$.</li>
<li>$(-25) \cdot 4 = -100$.</li>
</ol>
<p><b>Javob:</b> $-100$.</p></div>

<h3>Bir nechta ko'paytuvchi: manfiylarni sanang</h3>
<p>Uch yoki undan ortiq ko'paytuvchini chapdan o'ngga juft-juft ko'paytiramiz. Darslikdagi misollar:</p>
<ul>
<li>$(-2) \cdot (-2) \cdot (-2) = [(-2) \cdot (-2)] \cdot (-2) = 4 \cdot (-2) = -8$;</li>
<li>$8 \cdot (-4) \cdot (-7) = (-32) \cdot (-7) = 224$;</li>
<li>$(-5) \cdot 6 \cdot (-4) = (-30) \cdot (-4) = 120$.</li>
</ul>
<p>Har bir manfiy ko'paytuvchi ko'paytmaning ishorasini <b>bir marta almashtiradi</b>. Ikkita manfiy ko'paytuvchi ishorani ikki marta almashtiradi — ya'ni joyiga qaytaradi. Shuning uchun ishorani oldindan, hisoblamasdan aytish mumkin.</p>
<div class="box rule"><b>Qoida.</b> Noldan farqli butun sonlar ko'paytmasida manfiy ko'paytuvchilar soni <b>juft</b> bo'lsa — ko'paytma <b>musbat</b>, <b>toq</b> bo'lsa — ko'paytma <b>manfiy</b>. Ko'paytuvchilardan birortasi 0 bo'lsa, ko'paytma 0.</div>
<div class="box ex"><b>5-misol.</b> $(-1) \cdot (-2) \cdot (-3) \cdot (-4) \cdot (-5)$ ni hisoblang.
<ol class="steps">
<li>Manfiy ko'paytuvchilar soni 5 — toq, demak natija manfiy.</li>
<li>Modullar ko'paytmasi: $1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 = 120$.</li>
</ol>
<p><b>Javob:</b> $-120$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Ko'p ko'paytuvchili misolda avval <b>ishorani</b> aniqlang (manfiylarni sanang), keyin faqat <b>modullar</b> bilan ishlang. Bu ishora bilan bog'liq xatolarning ko'pini oldini oladi.</div>

<h3>Manfiy sonning darajasi: juft daraja — musbat, toq daraja — manfiy</h3>
<p>Daraja — bir xil ko'paytuvchilar ko'paytmasi: $(-2)^3 = (-2) \cdot (-2) \cdot (-2)$, $(-6)^2 = (-6) \cdot (-6)$. Yuqoridagi qoidadan darhol kelib chiqadi: manfiy son juft darajaga ko'tarilsa, manfiy ko'paytuvchilar soni juft — natija musbat; toq darajada esa manfiy.</p>
<table class="tbl">
<tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>$(-2)^n$</td><td>$-2$</td><td>$4$</td><td>$-8$</td><td>$16$</td><td>$-32$</td><td>$64$</td></tr>
<tr><td>$(-1)^n$</td><td>$-1$</td><td>$1$</td><td>$-1$</td><td>$1$</td><td>$-1$</td><td>$1$</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="Minus ikkining darajalari ustunli diagrammada: ishorasi navbatma-navbat almashadi">
<line x1="30" y1="130" x2="540" y2="130" stroke="currentColor" stroke-width="2"/>
<g font-size="15" text-anchor="middle" font-weight="700">
<rect x="60" y="130" width="50" height="8" fill="var(--red)"/><text x="85" y="158" fill="currentColor">−2</text>
<rect x="140" y="114" width="50" height="16" fill="var(--blue2)"/><text x="165" y="106" fill="currentColor">4</text>
<rect x="220" y="130" width="50" height="32" fill="var(--red)"/><text x="245" y="180" fill="currentColor">−8</text>
<rect x="300" y="66" width="50" height="64" fill="var(--blue2)"/><text x="325" y="58" fill="currentColor">16</text>
<rect x="380" y="130" width="50" height="112" fill="var(--red)"/><text x="405" y="258" fill="currentColor">−32</text>
<rect x="460" y="18" width="50" height="112" fill="var(--blue2)" fill-opacity="0.6"/><text x="485" y="14" fill="currentColor">64</text>
</g>
<g font-size="14" fill="currentColor" text-anchor="middle">
<text x="85" y="122">n=1</text><text x="165" y="148">n=2</text><text x="245" y="122">n=3</text><text x="325" y="148">n=4</text><text x="405" y="122">n=5</text><text x="485" y="148">n=6</text>
</g>
</svg><figcaption>$(-2)^n$: juft $n$ da natija sonlar o'qidan yuqorida (musbat), toq $n$ da pastda (manfiy). Oxirgi ustun masshtabga sig'masligi uchun qisqartirilgan.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $(-4)^2$ va $-4^2$ — har xil ifodalar! $(-4)^2 = (-4) \cdot (-4) = 16$: qavs bo'lgani uchun $-4$ ning o'zi kvadratga ko'tariladi. $-4^2 = -(4 \cdot 4) = -16$: daraja faqat 4 ga tegishli, minus esa keyin qo'yiladi (darajani ayirishdan oldin hisoblaymiz). Xuddi shunday $-3^4 = -81$, lekin $(-3)^4 = 81$.</div>
<div class="box ex"><b>6-misol.</b> $(-3)^3 + (-3)^2$ va $-(-4)^3$ ni hisoblang.
<ol class="steps">
<li>$(-3)^3 = -27$ (toq daraja), $(-3)^2 = 9$ (juft daraja).</li>
<li>$-27 + 9 = -18$.</li>
<li>$(-4)^3 = -64$, uning qarama-qarshisi $-(-64) = 64$.</li>
</ol>
<p><b>Javob:</b> $-18$; $64$.</p></div>

<h3>Algebraik kvadrat ildiz va manfiy sonning kub ildizi</h3>
<p>Endi biz bilamiz: $4^2 = 16$ va $(-4)^2 = 16$. Demak kvadrati 16 ga teng bo'lgan <b>ikkita</b> son bor: 4 va $-4$.</p>
<div class="box def"><b>Ta'rif.</b> Kvadrati $a$ ga teng bo'lgan har bir son $a$ ning <b>algebraik kvadrat ildizi</b> deyiladi. Musbat $a$ ning ikkita algebraik kvadrat ildizi bor va ular qarama-qarshi sonlar: $\pm\sqrt{a}$ (o'qilishi: "plyus-minus kvadrat ildiz $a$"). Masalan, $\pm\sqrt{16} = \pm 4$, ya'ni $4$ va $-4$.</div>
<p>Lekin $\sqrt{\ }$ belgisining o'zi (4-darsdagi arifmetik kvadrat ildiz) faqat <b>manfiy bo'lmagan</b> ildizni bildiradi: $\sqrt{16} = 4$, hech qachon $\sqrt{16} = -4$ deb yozilmaydi. Manfiy ildiz kerak bo'lsa, minusni ildiz oldiga qo'yamiz: $-\sqrt{16} = -4$.</p>
<p>Manfiy sonning kvadrat ildizi bormi? $-16$ ning kvadrat ildizi bo'lishi uchun kvadrati $-16$ ga teng son kerak. Lekin har qanday sonning kvadrati manfiy emas: musbat × musbat = musbat, manfiy × manfiy = musbat, $0^2 = 0$. Demak <b>manfiy sonning kvadrat ildizi biz biladigan sonlar orasida mavjud emas</b>, $\sqrt{-16}$ ma'noga ega emas.</p>
<p>Kub ildizda esa vaziyat boshqacha: $(-2)^3 = -8$, shuning uchun $\sqrt[3]{-8} = -2$. Har bir sonning (musbat, manfiy yoki nol) <b>bitta</b> kub ildizi bor, manfiy sonning kub ildizi manfiy.</p>
<div class="box ex"><b>7-misol.</b> a) 36 ning algebraik kvadrat ildizlarini; b) $-1000$ ning kub ildizini toping.
<ol class="steps">
<li>a) $36 = 2 \cdot 2 \cdot 3 \cdot 3 = (2 \cdot 3)^2 = 6^2$. Demak $\pm\sqrt{36} = \pm 6$.</li>
<li>b) $1000 = 2 \cdot 2 \cdot 2 \cdot 5 \cdot 5 \cdot 5 = (2 \cdot 5)^3 = 10^3$, shuning uchun $-1000 = (-10)^3$.</li>
<li>$\sqrt[3]{-1000} = -10$. Tekshiruv: $(-10) \cdot (-10) \cdot (-10) = 100 \cdot (-10) = -1000$ ✓.</li>
</ol>
<p><b>Javob:</b> a) $6$ va $-6$; b) $-10$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> $\sqrt{a}$ — faqat $a \ge 0$ da va faqat manfiy bo'lmagan qiymat. $\pm\sqrt{a}$ — ikkita qarama-qarshi son. $\sqrt[3]{a}$ — har qanday $a$ uchun bitta son, ishorasi $a$ ning ishorasi bilan bir xil: $\sqrt[3]{-27} = -3$, $\sqrt[3]{-125} = -5$.</div>

<h3>Butun sonlarni bo'lish — ko'paytirishga teskari amal</h3>
<p>Bo'lish ko'paytirishning teskarisi: $a : b = c$ yozuvi $c \cdot b = a$ ekanini bildiradi. Avval o'rganganimizdek, $12 : 3$ ni $12 \cdot \frac{1}{3}$ deb ham yozish mumkin — ikkala holda javob 4.</p>
<div class="box def"><b>Ta'rif.</b> Ko'paytmasi 1 ga teng bo'lgan ikki son o'zaro <b>teskari sonlar</b> deyiladi. $\frac{1}{3}$ soni 3 ga teskari, 3 soni esa $\frac{1}{3}$ ga teskari: $3 \cdot \frac{1}{3} = 1$. Xuddi shunday $-3$ ga teskari son $-\frac{1}{3}$, chunki $(-3) \cdot \left(-\frac{1}{3}\right) = 1$. Songa bo'lish — unga teskari songa ko'paytirish.</div>
<p>Shuning uchun bo'lishning ishora qoidalari ko'paytirishnikidan "meros" qoladi. Har bir ko'paytirish faktiga bitta bo'lish fakti mos keladi:</p>
<table class="tbl">
<tr><th>Ko'paytirish</th><th>Bo'lish</th><th>Ishoralar</th></tr>
<tr><td>$4 \cdot 3 = 12$</td><td>$12 : 3 = 4$</td><td>$(+) : (+) = (+)$</td></tr>
<tr><td>$4 \cdot (-3) = -12$</td><td>$(-12) : (-3) = 4$</td><td>$(-) : (-) = (+)$</td></tr>
<tr><td>$(-4) \cdot 3 = -12$</td><td>$(-12) : 3 = -4$</td><td>$(-) : (+) = (-)$</td></tr>
<tr><td>$(-4) \cdot (-3) = 12$</td><td>$12 : (-3) = -4$</td><td>$(+) : (-) = (-)$</td></tr>
</table>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Uchburchak: minus 4, minus 3 va 12 sonlari — bitta ko'paytirish va ikkita bo'lish fakti">
<polygon points="280,20 80,190 480,190" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<circle cx="280" cy="52" r="30" fill="var(--blue2)" fill-opacity="0.35" stroke="var(--blue2)"/>
<text x="280" y="60" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">12</text>
<circle cx="140" cy="160" r="30" fill="var(--red)" fill-opacity="0.3" stroke="var(--red)"/>
<text x="140" y="168" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">−4</text>
<circle cx="420" cy="160" r="30" fill="var(--red)" fill-opacity="0.3" stroke="var(--red)"/>
<text x="420" y="168" fill="currentColor" font-size="22" font-weight="700" text-anchor="middle">−3</text>
<text x="280" y="140" fill="currentColor" font-size="17" text-anchor="middle">(−4) · (−3) = 12</text>
<text x="280" y="165" fill="currentColor" font-size="17" text-anchor="middle">12 : (−3) = −4</text>
<text x="280" y="190" fill="currentColor" font-size="17" text-anchor="middle">12 : (−4) = −3</text>
</svg><figcaption>"Faktlar oilasi": bitta ko'paytirish tengligidan ikkita bo'lish tengligi kelib chiqadi.</figcaption></figure>
<div class="box rule"><b>Qoida.</b> Butun sonlarni bo'lishda bo'linuvchi modulini bo'luvchi moduliga bo'lamiz; ishoralar <b>bir xil</b> bo'lsa, bo'linma <b>musbat</b>, <b>har xil</b> bo'lsa — <b>manfiy</b>.</div>
<div class="box ex"><b>8-misol.</b> Hisoblang: a) $20 : 5$; b) $(-42) : (-7)$; d) $24 : (-6)$; e) $(-36) : 3$.
<ol class="steps">
<li>a) Ikkalasi musbat: $20 : 5 = 4$.</li>
<li>b) Ikkalasi manfiy: $42 : 7 = 6$, natija musbat — $6$.</li>
<li>d) Ishoralar har xil: $24 : 6 = 4$, natija $-4$.</li>
<li>e) Ishoralar har xil: $36 : 3 = 12$, natija $-12$.</li>
</ol>
<p><b>Javob:</b> $4$; $6$; $-4$; $-12$.</p></div>
<h3>Nol bilan bo'lish: nolni bo'lish mumkin, nolga bo'lish mumkin emas</h3>
<p><b>Nolni</b> noldan farqli songa bo'lsak, natija nol: $0 : (-7) = 0$, chunki $0 \cdot (-7) = 0$. Darslikdagi "$\frac{0}{-7}$" ham shunga teng.</p>
<p><b>Nolga</b> bo'lish esa mumkin emas. Masalan, $4 : 0 = c$ bo'lsin desak, $c \cdot 0 = 4$ bo'lishi kerak edi. Lekin har qanday sonni 0 ga ko'paytirsak, 0 chiqadi, hech qachon 4 emas. Demak bunday $c$ yo'q. $0 : 0$ da esa aksincha — $c \cdot 0 = 0$ har qanday $c$ uchun to'g'ri, ya'ni javob bir qiymatli emas. Shuning uchun matematikada <b>nolga bo'lish aniqlanmagan</b>.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "$5 : 0 = 0$" yoki "$5 : 0 = 5$" deb yozish noto'g'ri. To'g'risi: "$5 : 0$ — ma'noga ega emas". Kalkulyator ham bunda "Error" (xato) ko'rsatadi.</div>

<h3>Amallar tartibi butun sonlar uchun ham o'zgarmaydi</h3>
<p>Natural sonlardagi amallar tartibi butun sonlar uchun ham aynan saqlanadi:</p>
<ol>
<li><b>Qavslar</b> — avval qavs ichidagi amallar; bir nechta qavs bo'lsa, ichkisidan boshlaymiz.</li>
<li><b>Daraja va ildizlar.</b></li>
<li><b>Ko'paytirish va bo'lish</b> — chapdan o'ngga.</li>
<li><b>Qo'shish va ayirish</b> — chapdan o'ngga.</li>
</ol>
<div class="box ex"><b>9-misol.</b> $23 - 56 : (-8) + (-5)$ ni hisoblang.
<ol class="steps">
<li>Avval bo'lish: $56 : (-8) = -7$.</li>
<li>$23 - (-7) + (-5) = 23 + 7 - 5$.</li>
<li>Chapdan o'ngga: $30 - 5 = 25$.</li>
</ol>
<p><b>Javob:</b> $25$.</p></div>
<div class="box ex"><b>10-misol.</b> $(-2)^3 \cdot 7 - [(-5) + (-1)]^2 : (-4)$ ni hisoblang.
<ol class="steps">
<li>Kvadrat qavs ichi: $(-5) + (-1) = -6$.</li>
<li>Darajalar: $(-2)^3 = -8$, $(-6)^2 = 36$.</li>
<li>Ko'paytirish va bo'lish: $(-8) \cdot 7 = -56$, $36 : (-4) = -9$.</li>
<li>$-56 - (-9) = -56 + 9 = -47$.</li>
</ol>
<p><b>Javob:</b> $-47$.</p></div>
<div class="box ex"><b>11-misol.</b> $(-11) - (-6)^3 : [(-4) + (-8)] + (-5)^2$ ni hisoblang.
<ol class="steps">
<li>Qavs ichi: $(-4) + (-8) = -12$.</li>
<li>Darajalar: $(-6)^3 = -216$, $(-5)^2 = 25$.</li>
<li>Bo'lish: $(-216) : (-12) = 18$.</li>
<li>$-11 - 18 + 25 = -29 + 25 = -4$.</li>
</ol>
<p><b>Javob:</b> $-4$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bir o'quvchi $33 + (-5)^2$ ni "$= 33 - 25 = 8$" deb hisobladi. Xato: $(-5)^2$ — juft daraja, demak $(-5)^2 = 25$ musbat. To'g'risi: $33 + 25 = 58$. Darajaning ishorasini daraja ko'rsatkichi hal qiladi, asos oldidagi minus emas.</div>

<h3>Hayotda: harorat, suv sathi, ballar va qarzlar</h3>
<p>Manfiy sonlarni ko'paytirish "qachon" savoli bor masalalarda tabiiy paydo bo'ladi. Agar biror miqdor har birlik vaqtda $k$ ga o'zgarsa (kamaysa — $k$ manfiy), $t$ birlik vaqtdan keyingi o'zgarish $k \cdot t$ ga teng. "O'tmish" uchun $t$ manfiy olinadi.</p>
<div class="box ex"><b>12-misol.</b> Idishdagi suv har minutda 3 litrdan kamaymoqda. Soat 9:00 da idishda 120 litr suv bor edi. Soat a) 9:30 da; b) 8:50 da idishda qancha suv bo'lgan?
<ol class="steps">
<li>Bir minutdagi o'zgarish: $-3$ l. Vaqtni 9:00 dan minutlarda o'lchaymiz.</li>
<li>a) 9:30 — $t = 30$: o'zgarish $(-3) \cdot 30 = -90$, hajm $120 + (-90) = 30$ l.</li>
<li>b) 8:50 — $t = -10$ (10 minut oldin): o'zgarish $(-3) \cdot (-10) = 30$, hajm $120 + 30 = 150$ l.</li>
</ol>
<p><b>Javob:</b> a) 30 l; b) 150 l.</p></div>
<div class="box ex"><b>13-misol.</b> Viktorina 5 ta "rost/yolg'on" savoldan iborat. To'g'ri javob — 3 ball, noto'g'ri javob — $-2$ ball, javobsiz savol — 0 ball. Eng yuqori va eng past ball qancha?
<ol class="steps">
<li>Eng yuqori: hamma javob to'g'ri — $5 \cdot 3 = 15$.</li>
<li>Eng past: hamma javob noto'g'ri — $5 \cdot (-2) = -10$.</li>
</ol>
<p><b>Javob:</b> 15 ball va $-10$ ball.</p></div>
<div class="box fact"><b>Hayotda.</b> Sinoptiklar "harorat har soatda 2 darajaga pasaymoqda" deganda o'zgarish $-2$ °C/soat. Agar hozir $-1$ °C bo'lsa, 3 soatdan keyin $-1 + (-2) \cdot 3 = -7$ °C, 3 soat oldin esa $-1 + (-2) \cdot (-3) = 5$ °C bo'lgan. Manfiy vaqt × manfiy tezlik = musbat o'zgarish — mana ishoralar qoidasining jonli ma'nosi.</div>

<h3>Tarixdan: "qarzning qarzga ko'paytmasi — mulk"</h3>
<div class="box fact"><b>Tarixdan.</b> Manfiy sonlar bilan amallar qoidalarini birinchilardan bo'lib hind matematigi <b>Braxmagupta</b> 628-yilda "Braxmasphutasiddhanta" asarida bayon qilgan. U musbat sonlarni "mulk", manfiy sonlarni "qarz" deb atagan va yozgan: mulkning qarzga ko'paytmasi — qarz, qarzning qarzga ko'paytmasi — mulk. Yevropada esa manfiy sonlar uzoq vaqt shubha bilan qabul qilingan; ularni ba'zilar "absurd sonlar" deb atagan. Faqat XVIII asrda Leonard Eyler o'zining "Algebra" kitobida "minus marta minus — plyus" qoidasini tushunarli asoslab bergan.</div>
<p>Qiziq tomoni shundaki, "nega minus marta minus — plyus?" degan savol ko'p asrlar davomida olimlarni ham qiynagan. Bugun biz bilamizki, bu qoida — tasodifiy kelishuv emas: u ko'paytirishning taqsimot qonuni manfiy sonlar uchun ham bajarilishi uchun <b>yagona mumkin bo'lgan</b> qoida. Masalan, $(-2) \cdot (3 + (-3)) = (-2) \cdot 0 = 0$. Taqsimot qonuni bo'yicha bu $(-2) \cdot 3 + (-2) \cdot (-3) = -6 + (-2) \cdot (-3)$. Yig'indi 0 bo'lishi uchun $(-2) \cdot (-3) = 6$ bo'lishi shart.</p>

<h3>Xulosa</h3>
<ul>
<li>Ko'paytirish va bo'lishda avval <b>modullar</b> bilan ishlaymiz, keyin <b>ishorani</b> qo'yamiz.</li>
<li>Ishoralar bir xil — natija musbat: $(+)(+) = (+)$, $(-)(-) = (+)$. Ishoralar har xil — natija manfiy: $(+)(-) = (-)$, $(-)(+) = (-)$. Bo'lishda ham aynan shunday.</li>
<li>$a \cdot 0 = 0$; $0 : a = 0$ ($a \ne 0$); nolga bo'lish mumkin emas.</li>
<li>Ko'p ko'paytuvchili ko'paytmada manfiylar soni juft — musbat, toq — manfiy. $(-a)^n$: juft $n$ — musbat, toq $n$ — manfiy.</li>
<li>$(-4)^2 = 16$, lekin $-4^2 = -16$.</li>
<li>Musbat sonning ikkita algebraik kvadrat ildizi bor: $\pm\sqrt{a}$; $\sqrt{a}$ ning o'zi manfiy emas; manfiy sonning kvadrat ildizi yo'q; $\sqrt[3]{-a} = -\sqrt[3]{a}$.</li>
<li>Amallar tartibi: qavslar → daraja va ildizlar → ko'paytirish va bo'lish → qo'shish va ayirish.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Sonlar o'qidagi sakrashlar yordamida $4 \cdot (-3)$ ni hisoblang.`,
      steps: String.raw`<ol class="steps"><li>$4 \cdot (-3) = (-3) + (-3) + (-3) + (-3)$ — 0 dan chapga uzunligi 3 bo'lgan to'rtta sakrash.</li><li>$0 \to -3 \to -6 \to -9 \to -12$.</li></ol><p>Ishoralar har xil — natija manfiy, modul $4 \cdot 3 = 12$.</p>`,
      a: String.raw`$-12$`
    },
    {
      q: String.raw`Qonuniyatni davom ettiring va $(-3) \cdot (-5)$ ni toping: $2 \cdot (-5) = -10$, $1 \cdot (-5) = -5$, $0 \cdot (-5) = 0$, $(-1) \cdot (-5) = ?$, ...`,
      steps: String.raw`<ol class="steps"><li>Birinchi ko'paytuvchi 1 ga kamayganda natija 5 ga ortadi.</li><li>$(-1) \cdot (-5) = 5$, $(-2) \cdot (-5) = 10$, $(-3) \cdot (-5) = 15$.</li></ol><p>Ishoralar qoidasi bilan tekshiramiz: ikkalasi manfiy — natija musbat, $3 \cdot 5 = 15$ ✓.</p>`,
      a: String.raw`$15$`
    },
    {
      q: String.raw`Hisoblang: $(-2) \cdot (-3) \cdot (-5) \cdot 2$.`,
      steps: String.raw`<ol class="steps"><li>Manfiy ko'paytuvchilar: $-2$, $-3$, $-5$ — uchta (toq), natija manfiy.</li><li>Modullar: $2 \cdot 3 \cdot 5 \cdot 2 = 60$.</li></ol><p>Tekshiruv chapdan o'ngga: $6 \cdot (-5) = -30$, $(-30) \cdot 2 = -60$ ✓.</p>`,
      a: String.raw`$-60$`
    },
    {
      q: String.raw`Hisoblang va taqqoslang: $(-3)^4$ va $-3^4$.`,
      steps: String.raw`<ol class="steps"><li>$(-3)^4 = (-3) \cdot (-3) \cdot (-3) \cdot (-3)$ — to'rtta manfiy ko'paytuvchi, natija musbat: $81$.</li><li>$-3^4 = -(3 \cdot 3 \cdot 3 \cdot 3) = -81$ — daraja faqat 3 ga tegishli.</li></ol><p>Demak $(-3)^4 > -3^4$.</p>`,
      a: String.raw`$81$ va $-81$`
    },
    {
      q: String.raw`Hisoblang: a) $(-72) : 8$; b) $(-72) : (-8)$; d) $0 : (-9)$.`,
      steps: String.raw`<ol class="steps"><li>a) Ishoralar har xil: $72 : 8 = 9$, natija $-9$.</li><li>b) Ishoralar bir xil: natija $9$.</li><li>d) Nolni noldan farqli songa bo'lsak — $0$.</li></ol><p>Tekshiruv: $(-9) \cdot 8 = -72$ ✓, $9 \cdot (-8) = -72$ ✓.</p>`,
      a: String.raw`$-9$; $9$; $0$`
    },
    {
      q: String.raw`a) 49 ning algebraik kvadrat ildizlarini; b) $\sqrt[3]{-125}$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>a) $7^2 = 49$ va $(-7)^2 = 49$, demak $\pm\sqrt{49} = \pm 7$.</li><li>b) $(-5)^3 = (-5) \cdot (-5) \cdot (-5) = 25 \cdot (-5) = -125$, demak $\sqrt[3]{-125} = -5$.</li></ol>`,
      a: String.raw`$\pm 7$; $-5$`
    },
    {
      q: String.raw`Hisoblang: $23 - 56 : (-8) + (-5)$.`,
      steps: String.raw`<ol class="steps"><li>Avval bo'lish: $56 : (-8) = -7$.</li><li>$23 - (-7) + (-5) = 23 + 7 - 5$.</li><li>$= 25$.</li></ol>`,
      a: String.raw`$25$`
    },
    {
      q: String.raw`Hisoblang: $(-2)^3 \cdot 7 - [(-5) + (-1)]^2 : (-4)$.`,
      steps: String.raw`<ol class="steps"><li>Qavs: $(-5) + (-1) = -6$.</li><li>Darajalar: $(-2)^3 = -8$, $(-6)^2 = 36$.</li><li>$(-8) \cdot 7 = -56$; $36 : (-4) = -9$.</li><li>$-56 - (-9) = -56 + 9 = -47$.</li></ol>`,
      a: String.raw`$-47$`
    },
    {
      q: String.raw`Noma'lumni toping: a) $x \cdot (-6) = 54$; b) $x : (-4) = -11$.`,
      steps: String.raw`<ol class="steps"><li>a) Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi: $x = 54 : (-6) = -9$. Tekshiruv: $(-9) \cdot (-6) = 54$ ✓.</li><li>b) Bo'linuvchi = bo'linma · bo'luvchi: $x = (-11) \cdot (-4) = 44$. Tekshiruv: $44 : (-4) = -11$ ✓.</li></ol>`,
      a: String.raw`a) $-9$; b) $44$`
    },
    {
      q: String.raw`Idishdagi suv har minutda 3 litrdan kamaymoqda. Soat 9:00 da idishda 120 litr suv bor edi. Soat a) 9:30 da; b) 8:50 da idishda qancha suv bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>O'zgarish tezligi $-3$ l/min, vaqt 9:00 dan hisoblanadi.</li><li>a) $t = 30$: $120 + (-3) \cdot 30 = 120 - 90 = 30$ l.</li><li>b) $t = -10$: $120 + (-3) \cdot (-10) = 120 + 30 = 150$ l.</li></ol><p>Mantiqan ham to'g'ri: suv kamayib borayotgan bo'lsa, oldin ko'proq bo'lgan.</p>`,
      a: String.raw`a) 30 l; b) 150 l`
    },
    {
      q: String.raw`Viktorinada 5 ta savol: to'g'ri javob — 3 ball, noto'g'ri — $-2$ ball, javobsiz — 0 ball. a) O'quvchi qanday holda 3 ball oladi? b) Qanday holda $-3$ ball oladi?`,
      steps: String.raw`<ol class="steps"><li>To'g'ri javoblar soni $t$, noto'g'rilar $n$ bo'lsin ($t + n \le 5$). Ball: $3t + (-2) \cdot n = 3t - 2n$.</li><li>a) $3t - 2n = 3$: $t = 1, n = 0$ mos keladi ($t = 3, n = 3$ bo'lsa savollar 6 ta bo'lib qoladi). Demak 1 ta to'g'ri, 4 ta javobsiz.</li><li>b) $3t - 2n = -3$: $t = 1, n = 3$ (1 ta javobsiz). Boshqa variant yo'q: $t = 0$ da $-2n = -3$ butun yechimga ega emas.</li></ol>`,
      a: String.raw`a) 1 to'g'ri, 4 javobsiz; b) 1 to'g'ri, 3 noto'g'ri, 1 javobsiz`
    }
  ],
  homework: [
    { q: String.raw`Hisoblang: $(-7) \cdot 8$.`, a: ["-56"] },
    { q: String.raw`Hisoblang: $(-9) \cdot (-6)$.`, a: ["54"] },
    { q: String.raw`Hisoblang: $(-15) \cdot 0$.`, a: ["0"] },
    { q: String.raw`Hisoblang: $(-84) : 7$.`, a: ["-12"] },
    { q: String.raw`Hisoblang: $(-96) : (-12)$.`, a: ["8"] },
    { q: String.raw`Hisoblang: $135 : (-9)$.`, a: ["-15"] },
    { q: String.raw`Hisoblang: $0 : (-13)$.`, a: ["0"] },
    { q: String.raw`Hisoblang: $(-3)^4$.`, a: ["81"] },
    { q: String.raw`Hisoblang: $(-2)^5$.`, a: ["-32"] },
    { q: String.raw`Hisoblang: $-5^2$.`, a: ["-25"], hint: String.raw`Daraja faqat 5 ga tegishli, minus keyin qo'yiladi.` },
    { q: String.raw`Hisoblang: $(-1)^{101}$.`, a: ["-1"] },
    { q: String.raw`Hisoblang: $(-2) \cdot (-5) \cdot (-7)$.`, a: ["-70"] },
    { q: String.raw`Hisoblang: $(-4) \cdot 25 \cdot (-3) \cdot (-1)$.`, a: ["-300"], hint: String.raw`Avval manfiy ko'paytuvchilarni sanang.` },
    { q: String.raw`Hisoblang: $\sqrt[3]{-64}$.`, a: ["-4"] },
    { q: String.raw`196 ning ikkita algebraik kvadrat ildizidan <b>manfiy</b>ini yozing.`, a: ["-14"] },
    { q: String.raw`$(-3) \cdot (-5) \cdot (-7) \cdot (-9) \cdot (-11)$ ko'paytma musbatmi yoki manfiy? Bitta so'z bilan yozing: "musbat" yoki "manfiy".`, a: ["manfiy"] },
    { q: String.raw`Taqqoslang: $(-2)^6 \ \square \ (-2)^7$. Kvadratcha o'rniga bitta belgi yozing: $>$, $<$ yoki $=$.`, a: [">"] },
    { q: String.raw`Taqqoslang: $-3^2 \ \square \ (-3)^2$. Kvadratcha o'rniga bitta belgi yozing: $>$, $<$ yoki $=$.`, a: ["<"] },
    { q: String.raw`Hisoblang: $18 - 42 : (-6) + (-9)$.`, a: ["16"] },
    { q: String.raw`Hisoblang: $(-3)^3 + 4 \cdot (-5)$.`, a: ["-47"] },
    { q: String.raw`Hisoblang: $[(-12) + 4] \cdot (-3)^2$.`, a: ["-72"] },
    { q: String.raw`Hisoblang: $144 : [(-7) + (-5)] \cdot (-2)$.`, a: ["24"], hint: String.raw`Ko'paytirish va bo'lish chapdan o'ngga bajariladi.` },
    { q: String.raw`Hisoblang: $(-5)^2 - 3 \cdot (-2)^3$.`, a: ["49"] },
    { q: String.raw`Hisoblang: $(-48) : (-2)^3 - (-1)^{10}$.`, a: ["5"] },
    { q: String.raw`Noma'lum sonni toping: $x \cdot (-7) = 63$.`, a: ["-9"] },
    { q: String.raw`Noma'lum sonni toping: $(-120) : x = 15$.`, a: ["-8"] },
    { q: String.raw`Havo harorati 0 °C edi. Keyin u har soatda 3 °C dan pasaydi. 6 soatdan keyin harorat necha gradus bo'ladi? Faqat sonni yozing.`, a: ["-18"] },
    { q: String.raw`Suv osti kemasi dengiz sathidan (0 m) har minutda 12 m dan pastga tushmoqda. 15 minutdan keyin u qaysi balandlikda bo'ladi? Dengiz sathidan pastni manfiy son bilan, faqat sonni yozing (metrda).`, a: ["-180"] },
    { q: String.raw`Basseyndagi suv har minutda 4 litrdan kamaymoqda. Soat 10:00 da unda 150 litr suv bor edi. Soat 10:25 da basseynda necha litr suv bo'ladi?`, a: ["50"] },
    { q: String.raw`Oldingi masaladagi basseynda soat 9:50 da necha litr suv bo'lgan?`, a: ["190"], hint: String.raw`9:50 — 10:00 dan 10 minut oldin, ya'ni $t = -10$.` },
    { q: String.raw`Havo shari har minutda 15 m dan pastlamoqda. Hozir u 600 m balandlikda. 12 minut oldin u necha metr balandlikda bo'lgan?`, a: ["780"], hint: String.raw`O'zgarish $(-15) \cdot (-12)$.` },
    { q: String.raw`Testda 10 ta savol: to'g'ri javob — $+4$ ball, noto'g'ri javob — $-2$ ball, javobsiz — 0 ball. O'quvchi 6 ta to'g'ri, 3 ta noto'g'ri javob berdi, 1 ta savolni javobsiz qoldirdi. U necha ball oldi?`, a: ["18"] },
    { q: String.raw`Oldingi masaladagi testda eng past mumkin bo'lgan ball qancha?`, a: ["-20"] },
    { q: String.raw`Aksiyaning narxi 5 kun ketma-ket har kuni 120 so'mga tushdi. Narxning 5 kunlik umumiy o'zgarishini butun son bilan yozing (so'mda, faqat son).`, a: ["-600"] },
    { q: String.raw`Besh kun davomida tushki harorat: $-4$ °C, $-7$ °C, $2$ °C, $-6$ °C, $-5$ °C. O'rtacha harorat necha gradus? Faqat sonni yozing.`, a: ["-4"] },
    { q: String.raw`Sho'ng'in ustasi 8 soniya davomida har soniyada 2 m dan pastga tushdi, keyin 5 soniya davomida har soniyada 3 m dan yuqoriga ko'tarildi. U suv sathidan boshlagan bo'lsa, oxirida qaysi chuqurlikda? Suv sathidan pastni manfiy son bilan yozing (metrda).`, a: ["-1"] },
    { q: String.raw`★ Hisoblang: $(-1) + (-1)^2 + (-1)^3 + \ldots + (-1)^{100}$.`, a: ["0"], hint: String.raw`Qo'shiluvchilarni juft-juft guruhlang.` },
    { q: String.raw`★ Ikki butun sonning ko'paytmasi $-12$ ga, yig'indisi esa $1$ ga teng. Shu sonlarning kichigini yozing.`, a: ["-3"] },
    { q: String.raw`★ $-10$ dan $10$ gacha bo'lgan barcha butun sonlarning ko'paytmasini toping.`, a: ["0"] },
    { q: String.raw`★ $a \cdot b > 0$, $b \cdot c < 0$ va $a = -3$. $c$ son musbatmi yoki manfiy? Bitta so'z bilan yozing: "musbat" yoki "manfiy".`, a: ["musbat"], hint: String.raw`Avval $b$ ning ishorasini toping.` }
  ],
  test: [
    {
      q: String.raw`$(-8) \cdot (-7)$ nimaga teng?`,
      o: [String.raw`$-56$`, String.raw`$56$`, String.raw`$-15$`, String.raw`$15$`],
      c: 1,
      e: String.raw`Ishoralar bir xil — natija musbat: $8 \cdot 7 = 56$.`
    },
    {
      q: String.raw`$(-63) : 9$ nimaga teng?`,
      o: [String.raw`$7$`, String.raw`$-54$`, String.raw`$-72$`, String.raw`$-7$`],
      c: 3,
      e: String.raw`Ishoralar har xil — natija manfiy: $63 : 9 = 7$, javob $-7$.`
    },
    {
      q: String.raw`Quyidagi ko'paytmalardan qaysi biri manfiy?`,
      o: [String.raw`$(-2) \cdot (-5) \cdot (-1)$`, String.raw`$(-3) \cdot (-4)$`, String.raw`$(-1) \cdot 0 \cdot (-6)$`, String.raw`$(-2) \cdot 3 \cdot (-4)$`],
      c: 0,
      e: String.raw`Uchta manfiy ko'paytuvchi (toq son) — natija manfiy: $-10$. Qolganlari: $12$, $0$, $24$.`
    },
    {
      q: String.raw`$(-2)^4$ nimaga teng?`,
      o: [String.raw`$-16$`, String.raw`$-8$`, String.raw`$16$`, String.raw`$8$`],
      c: 2,
      e: String.raw`Juft daraja — natija musbat: $(-2)(-2)(-2)(-2) = 16$.`
    },
    {
      q: String.raw`$-6^2 + (-6)^2$ ifodaning qiymatini toping.`,
      o: [String.raw`$72$`, String.raw`$0$`, String.raw`$-72$`, String.raw`$-24$`],
      c: 1,
      e: String.raw`$-6^2 = -36$, $(-6)^2 = 36$; yig'indi $0$.`
    },
    {
      q: String.raw`Qaysi tenglik to'g'ri?`,
      o: [String.raw`$\sqrt{25} = -5$`, String.raw`$\sqrt{-25} = -5$`, String.raw`$\sqrt[3]{-27} = 3$`, String.raw`$\sqrt[3]{-27} = -3$`],
      c: 3,
      e: String.raw`$(-3)^3 = -27$. $\sqrt{25} = 5$ (manfiy emas), $\sqrt{-25}$ esa ma'noga ega emas.`
    },
    {
      q: String.raw`$18 - 36 : (-4) \cdot 2$ ni hisoblang.`,
      o: [String.raw`$36$`, String.raw`$0$`, String.raw`$13{,}5$`, String.raw`$-36$`],
      c: 0,
      e: String.raw`Chapdan o'ngga: $36 : (-4) = -9$, $(-9) \cdot 2 = -18$; $18 - (-18) = 36$.`
    },
    {
      q: String.raw`$(-3)^3 - (-3)^2$ ni hisoblang.`,
      o: [String.raw`$-18$`, String.raw`$-36$`, String.raw`$36$`, String.raw`$0$`],
      c: 1,
      e: String.raw`$(-3)^3 = -27$, $(-3)^2 = 9$; $-27 - 9 = -36$.`
    },
    {
      q: String.raw`Soat 6:00 da harorat $-2$ °C edi. Keyingi 4 soat davomida u har soatda 3 °C dan pasaydi. Soat 10:00 da harorat qancha bo'ldi?`,
      o: [String.raw`$10$ °C`, String.raw`$-10$ °C`, String.raw`$-14$ °C`, String.raw`$-12$ °C`],
      c: 2,
      e: String.raw`O'zgarish: $(-3) \cdot 4 = -12$; $-2 + (-12) = -14$ °C.`
    },
    {
      q: String.raw`Testda 20 ta savol, hammasiga javob berildi. To'g'ri javob $+5$ ball, noto'g'ri javob $-3$ ball. O'quvchi 52 ball oldi. U nechta savolga to'g'ri javob bergan?`,
      o: [String.raw`$12$`, String.raw`$13$`, String.raw`$15$`, String.raw`$14$`],
      c: 3,
      e: String.raw`$t$ ta to'g'ri bo'lsa: $5t + (-3)(20 - t) = 8t - 60 = 52$, $t = 14$. Tekshiruv: $70 - 18 = 52$ ✓.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M7, 2026) — 2.3-mavzu \"Butun sonlarni ko'paytirish, bo'lish va ular ustida amallar\", 44–50-betlar.",
    "Matematika darsligi, 1-qism (M7) — 2.1–2.2-mavzular \"Manfiy son va sonlar o'qi\", \"Butun sonlarni qo'shish va ayirish\".",
    "Leonhard Euler. \"Vollständige Anleitung zur Algebra\" (Algebra elementlari), 1770.",
    "Brahmagupta. \"Brāhmasphuṭasiddhānta\", 628-yil — manfiy sonlar bilan amallar qoidalari.",
    "D. E. Smith. \"History of Mathematics\", Vol. II. Dover Publications — manfiy sonlar tarixi."
  ]
};
