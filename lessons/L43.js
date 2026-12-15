// 43-dars: Sonli va algebraik ifodalar
export default {
  n: 43,
  title: "Sonli va algebraik ifodalar",
  book: "M6-1, 3; M7, 90; A7, 12–15",
  goals: [
    "Bu darsdan keyin siz sonli ifodani taniy olasiz va amallar tartibiga rioya qilib uning qiymatini topa olasiz.",
    "Bu darsdan keyin siz noma'lum yoki o'zgaruvchi sonni harf bilan belgilab, so'z bilan aytilgan holatni algebraik ifoda ko'rinishida yoza olasiz.",
    "Bu darsdan keyin siz harflar o'rniga berilgan sonlarni qo'yib, algebraik ifodaning son qiymatini hisoblay olasiz (manfiy sonlar va kasrlar bilan ham).",
    "Bu darsdan keyin siz ifoda qachon ma'noga ega emasligini (nolga bo'lish) aniqlay olasiz va oddiy formulalardan foydalana olasiz."
  ],
  theory: String.raw`
<h3>Ifoda — matematikaning «gapi»: sonlar, harflar va amallar birlashmasi</h3>
<p>Ona tilida so'zlardan gap tuziladi. Matematikada esa sonlar, harflar va amal belgilaridan <b>ifoda</b> tuziladi. Masalan, $7 + 5$, $3 \cdot (12 - 4)$ yoki $5x + 2$ — bularning hammasi ifodalar. Ifoda biror miqdorni qisqa va aniq yozib beradi: «yetti va besh yig'indisi» deyish o'rniga $7 + 5$ deb yozamiz.</p>
<p>Shu paytgacha biz asosan sonlar bilan ishladik: natural sonlar, kasrlar, o'nli kasrlar, manfiy sonlar. Bugun yangi bosqich — <b>algebra</b> boshlanadi. Algebrada sonlar bilan bir qatorda <b>harflar</b> ham ishlatiladi. Harf biz hali bilmaydigan yoki o'zgarib turadigan sonning o'rnini egallaydi. Bu kichik qadam aslida juda kuchli: harf yordamida bitta yozuv bilan cheksiz ko'p holatni birdaniga tasvirlash mumkin.</p>
<p>Dars rejasi:</p>
<ol>
<li><b>Sonli ifoda</b> nima va uning <b>qiymati</b> qanday topiladi.</li>
<li><b>Amallar tartibi</b>: qaysi amal birinchi bajariladi, qavslar nima qiladi.</li>
<li>Harf noma'lum sonni qanday ifodalaydi; <b>algebraik ifoda</b> va uni yozish qoidalari.</li>
<li>So'z bilan aytilgan holatni ifodaga aylantirish.</li>
<li><b>Algebraik ifodaning son qiymati</b>ni topish; ifoda ma'noga ega bo'lmagan holatlar.</li>
<li>Formulalar va algebra tarixidan qiziqarli faktlar.</li>
</ol>

<h3>Sonli ifoda — faqat sonlar va amal belgilaridan iborat yozuv</h3>
<div class="box def"><b>Ta'rif.</b> Sonlar va amal belgilaridan (qavslar ham ishlatilishi mumkin) tuzilgan matematik yozuv <b>sonli ifoda</b> deyiladi. Ifodadagi barcha amallarni bajarish natijasida hosil bo'lgan son shu <b>sonli ifodaning qiymati</b> deyiladi.</div>
<p>Misollar:</p>
<table class="tbl">
<tr><th>Sonli ifoda</th><th>Hisoblash</th><th>Qiymati</th></tr>
<tr><td>$2 \cdot 5$</td><td>ko'paytirish</td><td>$10$</td></tr>
<tr><td>$25 : 5$</td><td>bo'lish</td><td>$5$</td></tr>
<tr><td>$14 : 2 - 12$</td><td>$7 - 12$</td><td>$-5$</td></tr>
<tr><td>$(4{,}3 + 5{,}7) \cdot 6{,}7$</td><td>$10 \cdot 6{,}7$</td><td>$67$</td></tr>
<tr><td>$\dfrac{3}{4} - \dfrac{1}{2}$</td><td>$\dfrac{3}{4} - \dfrac{2}{4}$</td><td>$\dfrac{1}{4}$</td></tr>
</table>
<p>Bitta sonning o'zi ham sonli ifoda hisoblanadi: masalan, $17$ ifodasining qiymati $17$ ning o'zi. Sonli ifodaning qiymati butun son, kasr, o'nli kasr yoki manfiy son bo'lishi mumkin.</p>
<p>Ikkita sonli ifodani $=$ belgisi bilan bog'lasak, <b>sonli tenglik</b> hosil bo'ladi. Agar chap va o'ng qismlarning qiymatlari bir xil bo'lsa, tenglik <b>to'g'ri</b>, aks holda <b>noto'g'ri</b> tenglik deyiladi. Masalan, $3 \cdot 4 = 20 - 8$ — to'g'ri tenglik (ikkala tomonda $12$), $3 + 4 \cdot 2 = 14$ esa noto'g'ri tenglik (chap tomon $11$ ga teng).</p>
<div class="box tip"><b>Eslab qoling.</b> Qiymatlari teng bo'lmagan ifodalar orasiga $\ne$ («teng emas») belgisi qo'yiladi: $(32 - 22) : 2 \ne 32 - 22 : 2$, chunki chapda $10 : 2 = 5$, o'ngda $32 - 11 = 21$. Bir xil sonlar va bir xil amallar — lekin qavs tufayli qiymat butunlay boshqa!</div>

<h3>Amallar tartibi: uch bosqich va qavslar</h3>
<p>Ifodada bir nechta amal bo'lsa, ularni qanday tartibda bajarish butun dunyoda bir xil kelishilgan. Aks holda bitta ifodani har kim har xil hisoblardi. Amallar uch bosqichga ajratiladi:</p>
<table class="tbl">
<tr><th>Bosqich</th><th>Amallar</th><th>Misol</th></tr>
<tr><td>I bosqich</td><td>qo'shish va ayirish</td><td>$8 + 3$, $15 - 6$</td></tr>
<tr><td>II bosqich</td><td>ko'paytirish va bo'lish</td><td>$4 \cdot 7$, $36 : 9$</td></tr>
<tr><td>III bosqich</td><td>darajaga ko'tarish</td><td>$5^2$, $2^3$</td></tr>
</table>
<div class="box rule"><b>Qoida.</b>
<ol>
<li>Qavs bo'lmasa va faqat bitta bosqich amallari qatnashsa — amallar <b>chapdan o'ngga</b>, yozilish tartibida bajariladi.</li>
<li>Qavs bo'lmasa va turli bosqich amallari qatnashsa — avval III bosqich (daraja), keyin II bosqich (ko'paytirish, bo'lish), oxirida I bosqich (qo'shish, ayirish) bajariladi.</li>
<li>Qavs bo'lsa — avval qavs ichidagi amallar (1- va 2-qoidaga ko'ra), keyin qolganlari bajariladi.</li>
<li>Qavs ichida yana qavs bo'lsa — avval <b>eng ichkaridagi</b> qavs hisoblanadi.</li>
</ol></div>
<figure class="fig"><svg viewBox="0 0 520 230" role="img" aria-label="Amallar bosqichlari zinapoyasi"><rect x="20" y="170" width="150" height="50" rx="8" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><rect x="185" y="110" width="150" height="110" rx="8" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><rect x="350" y="50" width="150" height="170" rx="8" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><text x="95" y="200" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">I: + va −</text><text x="260" y="140" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">II: · va :</text><text x="425" y="80" fill="currentColor" font-size="20" font-weight="700" text-anchor="middle">III: daraja</text><text x="425" y="35" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">1-navbat</text><text x="260" y="95" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">2-navbat</text><text x="95" y="155" fill="var(--red)" font-size="18" font-weight="700" text-anchor="middle">3-navbat</text><text x="260" y="195" fill="var(--blue2)" font-size="17" text-anchor="middle">qavslar — hammasidan oldin</text></svg><figcaption>Bosqich qanchalik «baland» bo'lsa, shuncha oldin bajariladi. Qavs esa navbatni o'zgartiradi: qavs ichi doim birinchi.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> $25 \cdot 4 + 112$ ifodaning qiymatini toping.
<ol class="steps">
<li>Qavs yo'q, II va I bosqich amallari bor. Avval ko'paytirish: $25 \cdot 4 = 100$.</li>
<li>Keyin qo'shish: $100 + 112 = 212$.</li>
</ol>
<p><b>Javob:</b> $212$.</p></div>
<div class="box ex"><b>2-misol.</b> $4 \cdot (3^2 \cdot 5 + 5)$ ni hisoblang.
<ol class="steps">
<li>Avval qavs ichi. Unda daraja bor — III bosqich: $3^2 = 9$.</li>
<li>Qavs ichida ko'paytirish: $9 \cdot 5 = 45$; so'ng qo'shish: $45 + 5 = 50$.</li>
<li>Qavsdan keyingi ko'paytirish: $4 \cdot 50 = 200$.</li>
</ol>
<p><b>Javob:</b> $200$.</p></div>
<div class="box ex"><b>3-misol.</b> $((4^2 - 6) + 10) : 5$ ni hisoblang.
<ol class="steps">
<li>Eng ichkaridagi qavs: $4^2 - 6 = 16 - 6 = 10$.</li>
<li>Tashqi qavs: $10 + 10 = 20$.</li>
<li>Bo'lish: $20 : 5 = 4$.</li>
</ol>
<p><b>Javob:</b> $4$.</p></div>
<div class="box ex"><b>4-misol.</b> $0{,}5 \cdot 10 - 450$ va $\dfrac{3 \cdot 5^2 - 5 \cdot 4}{3^2 + 1}$ ni hisoblang.
<ol class="steps">
<li>$0{,}5 \cdot 10 = 5$, so'ng $5 - 450 = -445$. Natija manfiy son bo'lishi mumkin — bu xato emas.</li>
<li>Kasr chizig'i — bu bo'lish, lekin surat va maxraj xuddi qavs ichidagidek <b>alohida</b> hisoblanadi. Surat: $3 \cdot 25 - 20 = 75 - 20 = 55$.</li>
<li>Maxraj: $9 + 1 = 10$. Qiymat: $55 : 10 = 5{,}5$.</li>
</ol>
<p><b>Javob:</b> $-445$ va $5{,}5$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $18 + 6 \cdot 4$ ni chapdan o'ngga «ketma-ket» hisoblab $24 \cdot 4 = 96$ deyish. To'g'risi: avval ko'paytirish, $6 \cdot 4 = 24$, keyin $18 + 24 = 42$. Agar haqiqatan ham avval qo'shish kerak bo'lsa, qavs yoziladi: $(18 + 6) \cdot 4 = 96$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $60 : 6 \cdot 2$ da avval $6 \cdot 2$ ni hisoblash. Ko'paytirish va bo'lish — bir bosqich amallari, ular chapdan o'ngga bajariladi: $60 : 6 = 10$, $10 \cdot 2 = 20$ (5 emas!).</div>

<h3>Amallar xossalari hisobni osonlashtiradi</h3>
<p>Sonli ifodaning qiymatini topishda amallar xossalaridan foydalansak, hisob ancha qisqaradi. Bu xossalar keyinchalik algebraik ifodalarni soddalashtirishda ham asosiy vosita bo'ladi.</p>
<table class="tbl">
<tr><th>Xossa</th><th>Harflar bilan</th><th>Sonli misol</th></tr>
<tr><td>Qo'shishning o'rin almashtirish xossasi</td><td>$a + b = b + a$</td><td>$6 + 3 = 3 + 6$</td></tr>
<tr><td>Qo'shishning guruhlash xossasi</td><td>$(a + b) + c = a + (b + c)$</td><td>$49 + 17 + 51 = (49 + 51) + 17 = 117$</td></tr>
<tr><td>Ko'paytirishning o'rin almashtirish xossasi</td><td>$a \cdot b = b \cdot a$</td><td>$6 \cdot 5 = 5 \cdot 6$</td></tr>
<tr><td>Ko'paytirishning guruhlash xossasi</td><td>$(a \cdot b) \cdot c = a \cdot (b \cdot c)$</td><td>$4 \cdot (3 \cdot 2) = (4 \cdot 3) \cdot 2$</td></tr>
<tr><td>Taqsimot xossasi</td><td>$a \cdot (b + c) = a \cdot b + a \cdot c$</td><td>$37 \cdot 46 + 37 \cdot 54 = 37 \cdot 100$</td></tr>
</table>
<p>E'tibor bering: jadvalning o'rta ustunida biz allaqachon harflardan foydalandik! $a + b = b + a$ yozuvi «<i>har qanday</i> ikki sonni qo'shganda o'rnini almashtirish mumkin» degan uzun gapning qisqa shakli. Harflarning birinchi katta foydasi shu — qoidani umumiy holda yozish.</p>
<div class="box ex"><b>5-misol.</b> Qulay usulda hisoblang: $2{,}5 \cdot 7 \cdot 4$ va $37 \cdot 46 + 37 \cdot 54$.
<ol class="steps">
<li>O'rin almashtirib guruhlaymiz: $2{,}5 \cdot 7 \cdot 4 = (2{,}5 \cdot 4) \cdot 7 = 10 \cdot 7 = 70$.</li>
<li>Taqsimot xossasini teskari qo'llaymiz: $37 \cdot 46 + 37 \cdot 54 = 37 \cdot (46 + 54) = 37 \cdot 100 = 3700$.</li>
</ol>
<p><b>Javob:</b> $70$ va $3700$.</p></div>

<h3>Harf — hali noma'lum sonning «o'rinbosari»</h3>
<p>Tasavvur qiling: likopchada $4$ ta pechenye bor. Unga yana $1$ ta qo'shsak, $4 + 1 = 5$ ta bo'ladi. Endi yopiq idishni olaylik — uning ichida nechta pechenye borligini bilmaymiz. Bu noma'lum sonni $x$ harfi bilan belgilaylik. Idishga yana $1$ ta pechenye solsak, unda $x + 1$ ta pechenye bo'ladi. Biz $x$ ning qiymatini bilmaymiz, shuning uchun javobni shunchaki $x + 1$ ko'rinishida qoldiramiz — bu ham to'la-to'kis javob!</p>
<figure class="fig"><svg viewBox="0 0 520 220" role="img" aria-label="Ichida x ta pechenye bo'lgan idish va unga 1 ta pechenye qo'shish"><rect x="40" y="50" width="140" height="140" rx="18" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><rect x="30" y="35" width="160" height="22" rx="8" fill="var(--blue2)"/><text x="110" y="135" fill="currentColor" font-size="56" font-weight="800" text-anchor="middle" font-style="italic">x</text><text x="230" y="130" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">+</text><circle cx="290" cy="120" r="26" fill="var(--red)"/><circle cx="282" cy="112" r="4" fill="currentColor"/><circle cx="298" cy="126" r="4" fill="currentColor"/><text x="350" y="130" fill="currentColor" font-size="40" font-weight="800" text-anchor="middle">=</text><text x="440" y="132" fill="var(--blue2)" font-size="44" font-weight="800" text-anchor="middle" font-style="italic">x + 1</text><text x="110" y="214" fill="currentColor" font-size="17" text-anchor="middle">idishda x ta</text><text x="290" y="214" fill="currentColor" font-size="17" text-anchor="middle">yana 1 ta</text></svg><figcaption>Idishdagi pechenyelar soni noma'lum — uni $x$ deb belgiladik. Bitta qo'shilgach: $x + 1$ ta.</figcaption></figure>
<p>Yana bir nechta hayotiy holat:</p>
<table class="tbl">
<tr><th>Holat</th><th>Son ma'lum bo'lsa</th><th>Son harf bilan berilsa</th></tr>
<tr><td>Ravshanda 12 ta olma bor edi, bir qismini berdi</td><td>2 tasini berdi: $12 - 2 = 10$ ta qoldi</td><td>$y$ tasini berdi: $(12 - y)$ ta qoldi</td></tr>
<tr><td>Davron hozir 12 yoshda</td><td>3 yildan keyin: $12 + 3 = 15$ yosh</td><td>$x$ yildan keyin: $12 + x$ yosh</td></tr>
<tr><td>Davron hozir 12 yoshda</td><td>5 yil oldin: $12 - 5 = 7$ yosh</td><td>$z$ yil oldin: $12 - z$ yosh</td></tr>
<tr><td>Saidning ruchkasi Jasurnikidan 5 marta ko'p</td><td>Jasurda 6 ta: $5 \cdot 6 = 30$ ta</td><td>Jasurda $q$ ta: $5q$ ta</td></tr>
<tr><td>Har bir ko'ylakda 8 ta tugma</td><td>5 ta ko'ylakda: $5 \cdot 8 = 40$ ta</td><td>$k$ ta ko'ylakda: $8k$ ta</td></tr>
<tr><td>Pul 3 bolaga teng bo'lindi</td><td>12 000 so'm: $12\,000 : 3 = 4000$ so'm</td><td>$p$ so'm: $\dfrac{p}{3}$ so'm</td></tr>
</table>
<p>Jadvaldagi o'ng ustunni diqqat bilan ko'ring: hisoblash qanday bajarilsa, harf bilan ham xuddi shunday yoziladi, faqat oxirgi natijani son bilan aytib bo'lmaydi. Shuning uchun natija <b>ifoda</b> ko'rinishida qoladi.</p>
<figure class="fig"><svg viewBox="0 0 520 200" role="img" aria-label="Chizma-model: 12 ta olmadan y tasi berildi"><rect x="40" y="40" width="440" height="50" rx="6" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><text x="260" y="73" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">12</text><rect x="40" y="110" width="140" height="50" rx="6" fill="var(--red)" stroke="currentColor" stroke-width="2.5"/><text x="110" y="143" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle" font-style="italic">y</text><rect x="180" y="110" width="300" height="50" rx="6" fill="var(--blue2)" stroke="currentColor" stroke-width="2.5"/><text x="330" y="143" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">12 − y</text><text x="110" y="188" fill="currentColor" font-size="16" text-anchor="middle">bergan</text><text x="330" y="188" fill="currentColor" font-size="16" text-anchor="middle">qolgan</text></svg><figcaption>Chizma-model (bar model): butun $12$, berilgan qismi $y$, qolgani $12 - y$.</figcaption></figure>
<div class="box def"><b>Ta'rif.</b> Turli qiymatlar qabul qila oladigan son o'rnida ishlatiladigan harf <b>o'zgaruvchi</b> deyiladi. Algebrada odatda lotin alifbosining kichik harflari ishlatiladi: $a, b, c, x, y, z, n, k, p, q$ va boshqalar.</div>

<h3>Algebraik ifoda va uni yozish qoidalari</h3>
<div class="box def"><b>Ta'rif.</b> Sonlar va harflardan tuzilib, amal belgilari (va qavslar) bilan birlashtirilgan ifoda <b>algebraik ifoda</b> deyiladi. Masalan: $4a$, $x + 1$, $12 - y$, $(x + y) \cdot 4$, $\dfrac{p}{3}$, $2a^2 + b$.</div>
<p>Sonli ifoda — bu algebraik ifodaning «xususiy holi»: unda harf yo'q. Algebraik ifodada esa kamida bitta harf qatnashadi. Bitta harfning o'zi ham, masalan $x$, algebraik ifodadir.</p>
<p>Algebrada yozuvni ixcham qilish uchun bir nechta kelishuv bor:</p>
<div class="box rule"><b>Qoida.</b>
<ul>
<li>Son bilan harf yoki harf bilan harf orasidagi ko'paytirish belgisi odatda <b>yozilmaydi</b>: $5 \cdot q = 5q$, $a \cdot b = ab$, $2 \cdot (a + b) = 2(a + b)$.</li>
<li>Son ko'paytuvchi <b>oldin</b> yoziladi: $q \cdot 5$ ni ham $5q$ deb yozamiz (chunki $q \cdot 5 = 5 \cdot q$).</li>
<li>$1$ ga ko'paytirilsa, $1$ yozilmaydi: $1 \cdot q = q$.</li>
<li>Bo'lish ko'pincha kasr chizig'i bilan yoziladi: $p : 3 = \dfrac{p}{3}$.</li>
<li>Bir xil ko'paytuvchilar daraja bilan yoziladi: $a \cdot a = a^2$, $x \cdot x \cdot x = x^3$.</li>
<li>Ikki son orasidagi ko'paytirish belgisi esa <b>tushirib qoldirilmaydi</b>: $3 \cdot 5$ ni $35$ deb yozib bo'lmaydi!</li>
</ul></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $5q$ va $5 + q$ ni bir xil deb o'ylash. $5q$ — bu «5 ta $q$», ya'ni $q + q + q + q + q$. $q = 2$ bo'lsa, $5q = 10$, lekin $5 + q = 7$.</div>

<h3>So'zlardan ifodaga: «ortiq», «kam», «marta»</h3>
<p>Masalalarni yechishda eng muhim ko'nikma — so'z bilan aytilgan gapni ifodaga aylantirish. Quyidagi jadval asosiy iboralarni ko'rsatadi.</p>
<table class="tbl">
<tr><th>Gap</th><th>Algebraik ifoda</th></tr>
<tr><td>$a$ ga $10$ ni qo'shing; $a$ va $10$ ning yig'indisi</td><td>$a + 10$ yoki $10 + a$</td></tr>
<tr><td>$b$ dan $12$ ta ortiq</td><td>$b + 12$</td></tr>
<tr><td>$20$ dan $c$ ni ayiring</td><td>$20 - c$</td></tr>
<tr><td>$d$ dan $15$ ta kam</td><td>$d - 15$</td></tr>
<tr><td>$3$ ta $x$; $x$ ning $3$ marta orttirilgani</td><td>$3x$</td></tr>
<tr><td>$y$ ni $6$ ga bo'ling; $y$ ning $6$ marta kamaytirilgani</td><td>$\dfrac{y}{6}$</td></tr>
<tr><td>$12$ va $h$ ning ko'paytmasi</td><td>$12h$</td></tr>
<tr><td>$x$ ning yarmi</td><td>$\dfrac{x}{2}$</td></tr>
<tr><td>$n$ ning $4$ baravaridan $3$ ta ortiq</td><td>$4n + 3$</td></tr>
<tr><td>$a$ va $b$ yig'indisining $2$ baravari</td><td>$2(a + b)$</td></tr>
</table>
<p>Qo'shish va ko'paytirishda tartib muhim emas: $5 + q = q + 5$, $5q = q \cdot 5$. Ayirish va bo'lishda esa <b>tartib juda muhim</b>: $5 - q$ va $q - 5$ har xil ($q = 8$ da $-3$ va $3$), $\dfrac{q}{5}$ va $\dfrac{5}{q}$ ham har xil.</p>
<div class="box ex"><b>6-misol.</b> Pitsaning narxi $60\,000$ so'm. Tort pitsadan $x$ so'm qimmat. Har bir qutida $6$ shisha ichimlik bor, Anvar $y$ quti olgan. Ifodalarni yozing.
<ol class="steps">
<li>«Qimmat» — demak qo'shamiz: tortning narxi $60\,000 + x$ so'm.</li>
<li>Har qutida 6 tadan, $y$ quti: $6 \cdot y = 6y$ shisha.</li>
</ol>
<p><b>Javob:</b> $60\,000 + x$ so'm; $6y$ shisha.</p></div>
<div class="box ex"><b>7-misol.</b> Madina qalam uchun $p$ so'm to'lab, $2000$ so'm qaytim oldi. Sitoradagi $n$ ta ruchka Sitora va yana $3$ ta qizga teng taqsimlandi. Ifodalarni yozing.
<ol class="steps">
<li>To'langan puldan qaytimni ayiramiz: qalam narxi $p - 2000$ so'm.</li>
<li>Diqqat: qizlar soni $1 + 3 = 4$ ta (Sitoraning o'zi ham bor!). Har biriga $\dfrac{n}{4}$ ta ruchka.</li>
</ol>
<p><b>Javob:</b> $p - 2000$; $\dfrac{n}{4}$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> «$a$ dan $5$ ta kam» ni $5 - a$ deb yozish. Kim kam bo'lsa, undan ayirilmaydi — kamaytiriladigan son $a$: to'g'risi $a - 5$. «$20$ dan $c$ ni ayiring» esa $20 - c$, chunki bu yerda $20$ dan ayirilyapti.</div>

<h3>Ifoda — «son mashinasi»: kirgan songa qoida qo'llanadi</h3>
<p>Algebraik ifodani <b>son mashinasi</b> deb tasavvur qilish foydali. Mashinaga $x$ son kiradi, ichida ko'rsatilgan amallar bajariladi va natija chiqadi. Masalan, $3x + 5$ mashinasi kirgan sonni avval $3$ ga ko'paytiradi, keyin $5$ qo'shadi.</p>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Son mashinasi: x, uchga ko'paytirish, beshni qo'shish, natija 3x+5"><circle cx="50" cy="80" r="34" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><text x="50" y="90" fill="currentColor" font-size="30" font-weight="800" text-anchor="middle" font-style="italic">x</text><line x1="86" y1="80" x2="140" y2="80" stroke="currentColor" stroke-width="3"/><polygon points="140,72 154,80 140,88" fill="currentColor"/><rect x="156" y="45" width="110" height="70" rx="12" fill="var(--blue2)" stroke="currentColor" stroke-width="2.5"/><text x="211" y="90" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">· 3</text><line x1="268" y1="80" x2="306" y2="80" stroke="currentColor" stroke-width="3"/><polygon points="306,72 320,80 306,88" fill="currentColor"/><rect x="322" y="45" width="110" height="70" rx="12" fill="var(--red)" stroke="currentColor" stroke-width="2.5"/><text x="377" y="90" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">+ 5</text><line x1="434" y1="80" x2="462" y2="80" stroke="currentColor" stroke-width="3"/><polygon points="462,72 476,80 462,88" fill="currentColor"/><text x="520" y="90" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle" font-style="italic">3x + 5</text><text x="211" y="150" fill="currentColor" font-size="16" text-anchor="middle">x = 4 → 12</text><text x="377" y="150" fill="currentColor" font-size="16" text-anchor="middle">12 → 17</text></svg><figcaption>$x = 4$ kirsa: $4 \cdot 3 = 12$, $12 + 5 = 17$ chiqadi. Kirgan son o'zgarsa, chiqqan son ham o'zgaradi.</figcaption></figure>
<table class="tbl">
<tr><th>Kirgan son $x$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$4$</th><th>$-2$</th><th>$\dfrac{1}{3}$</th></tr>
<tr><th>Chiqqan son $3x + 5$</th><td>$5$</td><td>$8$</td><td>$11$</td><td>$17$</td><td>$-1$</td><td>$6$</td></tr>
</table>
<p>Jadvalga qarab qiziq qonuniyatni ko'rish mumkin: $x$ har safar $1$ ga oshganda $3x + 5$ ning qiymati $3$ ga oshadi. Bunday kuzatishlar keyingi darslarda tenglamalar va funksiyalarni o'rganishda juda kerak bo'ladi.</p>

<h3>Algebraik ifodaning son qiymati: harf o'rniga son qo'yamiz</h3>
<div class="box def"><b>Ta'rif.</b> Algebraik ifodadagi harflar o'rniga berilgan sonlar qo'yilib, ko'rsatilgan amallar bajarilsa, hosil bo'lgan son algebraik ifodaning <b>son qiymati</b> deyiladi (harflarning shu qiymatlarida).</div>
<div class="box rule"><b>Qoida.</b> Son qiymatni topish uchun: (1) ifodani qayta yozing, har bir harf o'rniga uning qiymatini qo'ying (zarur bo'lsa qavs ichida); (2) hosil bo'lgan sonli ifodani amallar tartibiga ko'ra hisoblang. Harf ifodada bir necha marta uchrasa, uning <b>hamma</b> o'rniga bir xil son qo'yiladi.</div>
<div class="box ex"><b>8-misol.</b> Velosipedchining tezligi $12$ km/soat. U $a$ soatda qancha yo'l bosadi? $a = 2$ va $a = 3{,}5$ da hisoblang.
<ol class="steps">
<li>Masofa = tezlik $\cdot$ vaqt, demak $12 \cdot a = 12a$ km.</li>
<li>$a = 2$: $12 \cdot 2 = 24$ km.</li>
<li>$a = 3{,}5$: $12 \cdot 3{,}5 = 42$ km.</li>
</ol>
<p><b>Javob:</b> $12a$ km; $24$ km va $42$ km.</p></div>
<div class="box ex"><b>9-misol.</b> $x = 5$ bo'lsa, $\dfrac{x + 1}{x - 2}$ ning qiymatini toping.
<ol class="steps">
<li>Har bir $x$ o'rniga $5$ qo'yamiz: $\dfrac{5 + 1}{5 - 2}$.</li>
<li>Surat: $5 + 1 = 6$; maxraj: $5 - 2 = 3$.</li>
<li>$\dfrac{6}{3} = 2$.</li>
</ol>
<p><b>Javob:</b> $2$.</p></div>
<div class="box ex"><b>10-misol.</b> $a = 5$, $b = 6$ bo'lsa, $\dfrac{a + b}{b - 3}$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $\dfrac{5 + 6}{6 - 3} = \dfrac{11}{3}$.</li>
<li>Butun qismini ajratamiz: $\dfrac{11}{3} = 3\dfrac{2}{3}$.</li>
</ol>
<p><b>Javob:</b> $\dfrac{11}{3} = 3\dfrac{2}{3}$.</p></div>
<div class="box ex"><b>11-misol.</b> $a = 6$, $b = -2$ bo'lsa, $2a - 4b$ ning qiymatini toping.
<ol class="steps">
<li>Manfiy son qavs ichida qo'yiladi: $2 \cdot 6 - 4 \cdot (-2)$.</li>
<li>$2 \cdot 6 = 12$, $4 \cdot (-2) = -8$.</li>
<li>$12 - (-8) = 12 + 8 = 20$.</li>
</ol>
<p><b>Javob:</b> $20$.</p></div>
<div class="box ex"><b>12-misol.</b> $x = -3$ bo'lsa, $x^2 + 2x$ ning qiymatini toping.
<ol class="steps">
<li>Qo'yamiz: $(-3)^2 + 2 \cdot (-3)$.</li>
<li>$(-3)^2 = (-3) \cdot (-3) = 9$; $2 \cdot (-3) = -6$.</li>
<li>$9 + (-6) = 3$.</li>
</ol>
<p><b>Javob:</b> $3$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Harf o'rniga son qo'yganda ko'paytirish belgisini unutish: $a = 4$ da $3a$ ni «$34$» deb o'qish. Aslida $3a = 3 \cdot 4 = 12$. Shuning uchun son qo'yganda nuqtani ($\cdot$) albatta qayta tiklang.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Manfiy sonni qavssiz qo'yish: $x = -3$ da $x^2$ ni $-3^2 = -9$ deb hisoblash. To'g'risi $(-3)^2 = 9$. Manfiy son har doim qavs ichida qo'yiladi.</div>

<h3>Ifoda ma'noga ega bo'lmagan holat: nolga bo'lib bo'lmaydi</h3>
<p>Ba'zan harfning qiymati shunday bo'ladiki, ifodani hisoblab bo'lmaydi. Sababi bitta: <b>nolga bo'lish mumkin emas</b>. Masalan, $\dfrac{x + 1}{x - 2}$ ifodada $x = 2$ bo'lsa, maxraj $2 - 2 = 0$ bo'ladi va $\dfrac{3}{0}$ hosil bo'ladi — bunday son yo'q.</p>
<div class="box rule"><b>Qoida.</b> Agar harflarning biror qiymatida ifodadagi biror bo'luvchi (maxraj) nolga aylansa, ifoda harflarning shu qiymatida <b>ma'noga ega emas</b>. Ifoda ma'noga ega bo'lgan qiymatlar harflarning <b>joiz qiymatlari</b> deyiladi.</div>
<figure class="fig"><svg viewBox="0 0 520 120" role="img" aria-label="Sonlar o'qida x = 2 nuqtasi chiqarib tashlangan"><line x1="20" y1="60" x2="500" y2="60" stroke="currentColor" stroke-width="3"/><polygon points="500,52 516,60 500,68" fill="currentColor"/><line x1="80" y1="52" x2="80" y2="68" stroke="currentColor" stroke-width="2"/><line x1="160" y1="52" x2="160" y2="68" stroke="currentColor" stroke-width="2"/><line x1="240" y1="52" x2="240" y2="68" stroke="currentColor" stroke-width="2"/><line x1="320" y1="52" x2="320" y2="68" stroke="currentColor" stroke-width="2"/><line x1="400" y1="52" x2="400" y2="68" stroke="currentColor" stroke-width="2"/><text x="80" y="95" fill="currentColor" font-size="18" text-anchor="middle">−1</text><text x="160" y="95" fill="currentColor" font-size="18" text-anchor="middle">0</text><text x="240" y="95" fill="currentColor" font-size="18" text-anchor="middle">1</text><text x="320" y="95" fill="var(--red)" font-size="18" font-weight="800" text-anchor="middle">2</text><text x="400" y="95" fill="currentColor" font-size="18" text-anchor="middle">3</text><circle cx="320" cy="60" r="10" fill="var(--soft)" stroke="var(--red)" stroke-width="3"/><text x="320" y="30" fill="var(--red)" font-size="17" font-weight="700" text-anchor="middle">maxraj = 0</text></svg><figcaption>$\dfrac{x + 1}{x - 2}$ uchun $x = 2$ dan boshqa barcha sonlar joiz; $x = 2$ «teshik» — bu qiymatda ifoda ma'nosiz.</figcaption></figure>
<div class="box ex"><b>13-misol.</b> Olmaning 1 kilogrammi $a$ so'm. $b$ so'mga necha kilogramm olma olish mumkin?
<ol class="steps">
<li>Pulni 1 kg narxiga bo'lamiz: $\dfrac{b}{a}$ kg.</li>
<li>Masalan, $a = 2000$, $b = 6000$: $\dfrac{6000}{2000} = 3$ kg; $a = 1000$, $b = 7000$: $7$ kg.</li>
<li>Ifodada $a$ maxrajda turibdi, shuning uchun $a \ne 0$ bo'lishi kerak (narxi $0$ so'm bo'lgan olma bo'lmaydi — va nolga bo'lib ham bo'lmaydi).</li>
</ol>
<p><b>Javob:</b> $\dfrac{b}{a}$ kg, bunda $a \ne 0$.</p></div>

<h3>Formulalar — hayotda eng ko'p ishlatiladigan algebraik ifodalar</h3>
<p>Siz algebraik ifodalarni ancha oldin ishlatib kelasiz — faqat ularni <b>formula</b> deb atagansiz. Formula — bu bir miqdorni boshqa miqdorlar orqali algebraik ifoda yordamida ifodalovchi tenglik.</p>
<table class="tbl">
<tr><th>Miqdor</th><th>Formula</th><th>Misol</th></tr>
<tr><td>To'g'ri to'rtburchak yuzi</td><td>$S = ab$</td><td>$a = 8$, $b = 5$: $S = 40$</td></tr>
<tr><td>To'g'ri to'rtburchak perimetri</td><td>$P = 2(a + b)$</td><td>$a = 8$, $b = 5$: $P = 26$</td></tr>
<tr><td>Kvadrat perimetri</td><td>$P = 4a$</td><td>$a = 7$: $P = 28$</td></tr>
<tr><td>Bosib o'tilgan yo'l</td><td>$s = vt$</td><td>$v = 60$, $t = 3$: $s = 180$</td></tr>
<tr><td>Xarid narxi</td><td>$C = n \cdot p$</td><td>$n = 4$ ta, $p = 2500$: $C = 10\,000$</td></tr>
</table>
<div class="box ex"><b>14-misol.</b> Do'konda daftar $x$ so'm, ruchka $y$ so'm turadi. $5$ ta daftar va $2$ ta ruchka uchun qancha to'lanadi? $x = 3000$, $y = 2500$ bo'lsa-chi?
<ol class="steps">
<li>5 ta daftar: $5x$ so'm; 2 ta ruchka: $2y$ so'm. Jami: $5x + 2y$ so'm.</li>
<li>Qiymatlarni qo'yamiz: $5 \cdot 3000 + 2 \cdot 2500 = 15\,000 + 5000 = 20\,000$ so'm.</li>
</ol>
<p><b>Javob:</b> $5x + 2y$ so'm; $20\,000$ so'm.</p></div>
<div class="box fact"><b>Hayotda.</b> Elektron jadvallarda (masalan, Excel) yacheykaga «=B2*C2» kabi formula yoziladi. Bu aynan algebraik ifoda: B2 va C2 — o'zgaruvchilar, ularning qiymatlari o'zgarsa, natija avtomatik qayta hisoblanadi. Dasturchilar ham har kuni o'zgaruvchilar bilan ishlaydi.</div>

<h3>Tarixdan: harflar matematikaga qanday kirib keldi</h3>
<div class="box fact"><b>Tarixdan.</b> Qadimda masalalar faqat so'z bilan yozilgan: «bir son va uning uchdan biri birgalikda 20 ga teng...». Iskandariyalik Diofant (taxminan III asr) «Arifmetika» asarida noma'lum son uchun maxsus qisqa belgi ishlatgan — bu harfiy belgilashning ilk qadamlaridan biri edi.</div>
<p>XVI asrda fransuz matematigi <b>Fransua Viyet</b> (1540–1603) muhim yangilik kiritdi: 1591-yilda chop etilgan «Analitik san'atga kirish» asarida u nafaqat noma'lum, balki <b>ma'lum (berilgan) sonlarni ham</b> harflar bilan belgiladi. Shundan so'ng masalani bitta umumiy shaklda yechib, javobni har qanday sonlar uchun yozish mumkin bo'ldi. Shuning uchun Viyetni ko'pincha «harfiy algebraning otasi» deb atashadi.</p>
<p>Bugungi kunda ishlatiladigan belgilashni fransuz faylasufi va matematigi <b>Rene Dekart</b> (1596–1650) o'zining «Geometriya» (1637) asarida ommalashtirdi: noma'lumlar alifbo oxiridagi $x, y, z$ harflari bilan, ma'lum sonlar esa alifbo boshidagi $a, b, c$ harflari bilan belgilanadi. Algebrada «$x$» noma'lumning ramziga aylangani shu yerdan.</p>
<p>Belgilarning ham tarixi bor: $+$ va $-$ belgilari bosma kitobda ilk bor 1489-yilda Yoxann Vidmanning arifmetika kitobida uchraydi, $=$ belgisini esa 1557-yilda ingliz olimi Robert Rekord taklif qilgan: u «ikki parallel chiziqdan ko'ra tengroq narsa yo'q» deb yozgan. «Algebra» so'zining o'zi esa bizning buyuk yurtdoshimiz asari nomidan kelib chiqqan — bu haqda tenglamalar mavzusida batafsil gaplashamiz.</p>

<h3>Xulosa</h3>
<ul>
<li><b>Sonli ifoda</b> — sonlar va amal belgilaridan tuzilgan yozuv; amallarni bajarib topilgan son — uning <b>qiymati</b>.</li>
<li><b>Amallar tartibi</b>: qavslar → daraja (III) → ko'paytirish va bo'lish (II) → qo'shish va ayirish (I); bir bosqich amallari chapdan o'ngga.</li>
<li><b>Harf</b> (o'zgaruvchi) noma'lum yoki o'zgaruvchan sonni bildiradi. Sonlar, harflar va amal belgilaridan tuzilgan ifoda — <b>algebraik ifoda</b>.</li>
<li>Yozuv qoidalari: $5 \cdot q = 5q$, $1 \cdot q = q$, $p : 3 = \dfrac{p}{3}$, $a \cdot a = a^2$; son ko'paytuvchi oldin yoziladi.</li>
<li>«Ortiq» — qo'shish, «kam» — ayirish, «marta ko'p» — ko'paytirish, «marta kam» — bo'lish. Ayirish va bo'lishda tartib muhim: $a - 5 \ne 5 - a$.</li>
<li><b>Son qiymat</b>: harf o'rniga sonni qo'yib (manfiy sonni qavsda), amallar tartibiga ko'ra hisoblaymiz.</li>
<li>Maxraj nolga aylanadigan qiymatda ifoda <b>ma'noga ega emas</b>.</li>
<li>Formulalar ($S = ab$, $P = 2(a + b)$, $s = vt$) — hayotdagi algebraik ifodalar.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Ifodaning qiymatini toping: $48 : 6 + 2 \cdot 7 - 5$.`,
      steps: String.raw`<ol class="steps"><li>Qavs va daraja yo'q. Avval II bosqich amallari chapdan o'ngga: $48 : 6 = 8$, $2 \cdot 7 = 14$.</li><li>Ifoda $8 + 14 - 5$ ko'rinishiga keldi.</li><li>I bosqich, chapdan o'ngga: $8 + 14 = 22$, $22 - 5 = 17$.</li></ol>`,
      a: String.raw`$17$` },
    { q: String.raw`Ifodaning qiymatini toping: $3 \cdot (2^4 - 6) : 5$.`,
      steps: String.raw`<ol class="steps"><li>Qavs ichi: avval daraja $2^4 = 16$, so'ng $16 - 6 = 10$.</li><li>Ifoda $3 \cdot 10 : 5$ bo'ldi — bir bosqich, chapdan o'ngga.</li><li>$3 \cdot 10 = 30$, $30 : 5 = 6$.</li></ol>`,
      a: String.raw`$6$` },
    { q: String.raw`Qaysilari sonli ifoda, qaysilari algebraik ifoda: $7 \cdot 8 - 3$; $\;5a + 1$; $\;12$; $\;(x + y) : 2$; $\;\dfrac{3}{4} + 0{,}5$?`,
      steps: String.raw`<ol class="steps"><li>Harf qatnashmagan yozuvlar — sonli ifoda: $7 \cdot 8 - 3$, $12$ (bitta son ham ifoda), $\dfrac{3}{4} + 0{,}5$.</li><li>Kamida bitta harf qatnashgan yozuvlar — algebraik ifoda: $5a + 1$, $(x + y) : 2$.</li></ol>`,
      a: String.raw`Sonli: $7 \cdot 8 - 3$, $12$, $\frac{3}{4} + 0{,}5$; algebraik: $5a + 1$, $(x + y) : 2$` },
    { q: String.raw`Algebraik ifoda yozing: a) $a$ ga $10$ ni qo'shing; b) $d$ dan $15$ ta kam; c) $3$ ta $x$; d) $y$ ni $6$ ga bo'ling; e) $20$ dan $c$ ni ayiring.`,
      steps: String.raw`<ol class="steps"><li>a) Qo'shish: $a + 10$.</li><li>b) «$d$ dan kam» — $d$ dan ayiramiz: $d - 15$.</li><li>c) $x + x + x = 3x$.</li><li>d) $\dfrac{y}{6}$.</li><li>e) $20$ dan ayirilyapti: $20 - c$.</li></ol>`,
      a: String.raw`$a + 10$; $d - 15$; $3x$; $\frac{y}{6}$; $20 - c$` },
    { q: String.raw`Ravshanda $12$ ta olma bor edi. U $y$ tasini Donoga berdi. Ravshanda nechta olma qoldi? $y = 5$ bo'lsa-chi?`,
      steps: String.raw`<ol class="steps"><li>Butun miqdordan berilgan qismni ayiramiz: $12 - y$ ta olma.</li><li>$y = 5$: $12 - 5 = 7$ ta.</li></ol>`,
      a: String.raw`$(12 - y)$ ta; $y = 5$ da $7$ ta` },
    { q: String.raw`Saidning ruchkalari Jasurnikidan $5$ marta ko'p. Jasurda $q$ ta ruchka bor. Saidda nechta ruchka bor? $q = 7$ bo'lsa-chi?`,
      steps: String.raw`<ol class="steps"><li>«5 marta ko'p» — $5$ ga ko'paytiramiz: $5 \cdot q = 5q$.</li><li>$q = 7$: $5 \cdot 7 = 35$ ta.</li></ol>`,
      a: String.raw`$5q$ ta; $q = 7$ da $35$ ta` },
    { q: String.raw`$a = 4$, $b = -2$ bo'lsa, $2a + 3b$ ning qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>Harflar o'rniga qo'yamiz (manfiy son qavsda): $2 \cdot 4 + 3 \cdot (-2)$.</li><li>$2 \cdot 4 = 8$, $3 \cdot (-2) = -6$.</li><li>$8 + (-6) = 2$.</li></ol>`,
      a: String.raw`$2$` },
    { q: String.raw`$x = 5$ bo'lsa, $\dfrac{x + 1}{x - 2}$ ning qiymatini toping. $x$ ning qaysi qiymatida bu ifoda ma'noga ega emas?`,
      steps: String.raw`<ol class="steps"><li>$\dfrac{5 + 1}{5 - 2} = \dfrac{6}{3} = 2$.</li><li>Maxraj $x - 2$ nolga teng bo'lsa, ifoda ma'nosiz: $x - 2 = 0$ bo'ladi, qachonki $x = 2$.</li></ol>`,
      a: String.raw`$2$; $x = 2$ da ma'noga ega emas` },
    { q: String.raw`$a = 5$, $b = 6$ bo'lsa, $\dfrac{a + b}{b - 3}$ ning qiymatini toping.`,
      steps: String.raw`<ol class="steps"><li>$\dfrac{5 + 6}{6 - 3} = \dfrac{11}{3}$.</li><li>Butun qismini ajratamiz: $11 = 3 \cdot 3 + 2$, demak $\dfrac{11}{3} = 3\dfrac{2}{3}$.</li></ol>`,
      a: String.raw`$\frac{11}{3} = 3\frac{2}{3}$` },
    { q: String.raw`Daftar $x$ so'm, ruchka $y$ so'm turadi. $5$ ta daftar va $2$ ta ruchkaning narxini ifoda bilan yozing va $x = 3000$, $y = 2500$ da hisoblang.`,
      steps: String.raw`<ol class="steps"><li>$5$ ta daftar — $5x$, $2$ ta ruchka — $2y$; jami $5x + 2y$ so'm.</li><li>$5 \cdot 3000 + 2 \cdot 2500 = 15\,000 + 5000 = 20\,000$ so'm.</li></ol>`,
      a: String.raw`$5x + 2y$; $20\,000$ so'm` },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi $a$, eni $b$. Perimetr formulasi $P = 2(a + b)$. $a = 7$ sm, $b = 4{,}5$ sm bo'lsa, $P$ ni toping.`,
      steps: String.raw`<ol class="steps"><li>Qo'yamiz: $P = 2 \cdot (7 + 4{,}5)$.</li><li>Qavs ichi: $7 + 4{,}5 = 11{,}5$.</li><li>$2 \cdot 11{,}5 = 23$ sm.</li></ol>`,
      a: String.raw`$23$ sm` }
  ],
  homework: [
    { q: String.raw`Ifodaning qiymatini toping: $18 + 6 \cdot 4$.`, a: ["42"], hint: String.raw`Avval ko'paytirish, keyin qo'shish.` },
    { q: String.raw`Ifodaning qiymatini toping: $(18 + 6) \cdot 4$.`, a: ["96"], hint: String.raw`Qavs ichidagi amal birinchi bajariladi.` },
    { q: String.raw`Ifodaning qiymatini toping: $60 : 5 - 3 \cdot 4$.`, a: ["0"] },
    { q: String.raw`Ifodaning qiymatini toping: $7 \cdot 8 - 56 : 7 + 3$.`, a: ["51"] },
    { q: String.raw`Ifodaning qiymatini toping: $60 : 6 \cdot 2$.`, a: ["20"], hint: String.raw`Ko'paytirish va bo'lish bir bosqich amallari — chapdan o'ngga bajariladi.` },
    { q: String.raw`Ifodaning qiymatini toping: $2^3 + 3^2 \cdot 2$.`, a: ["26"], hint: String.raw`Avval darajalar, keyin ko'paytirish, oxirida qo'shish.` },
    { q: String.raw`Ifodaning qiymatini toping: $120 : (15 - 3 \cdot 3)$.`, a: ["20"] },
    { q: String.raw`Ifodaning qiymatini toping: $4{,}5 \cdot 2 - 0{,}8$. Javobni o'nli kasr ko'rinishida yozing (masalan 3,7).`, a: ["8.2", "8,2"] },
    { q: String.raw`Ifodaning qiymatini toping: $-3 \cdot 5 + 4 \cdot (-2)$.`, a: ["-23"] },
    { q: String.raw`Ifodaning qiymatini toping: $((3^2 - 4) \cdot 6 + 10) : 5$.`, a: ["8"], hint: String.raw`Eng ichkaridagi qavsdan boshlang.` },
    { q: String.raw`Ifodaning qiymatini toping: $\dfrac{3}{4} + \dfrac{1}{2} \cdot \dfrac{2}{3}$. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 7/5).`, a: ["13/12"] },
    { q: String.raw`$32 - 22 : 2$ ifodaning qiymatidan $(32 - 22) : 2$ ifodaning qiymatini ayiring.`, a: ["16"] },
    { q: String.raw`Qulay usulda hisoblang: $37 \cdot 46 + 37 \cdot 54$.`, a: ["3700"], hint: String.raw`Taqsimot xossasi: umumiy ko'paytuvchini qavsdan tashqariga chiqaring.` },
    { q: String.raw`Qulay usulda hisoblang: $2{,}5 \cdot 7 \cdot 4$.`, a: ["70"] },
    { q: String.raw`Algebraik ifoda yozing: «$a$ sondan $7$ ta kam». Javobni harf bilan boshlab yozing (masalan x-3).`, a: ["a-7"] },
    { q: String.raw`Algebraik ifoda yozing: «$x$ ni $9$ ga ko'paytiring». Javobni son oldinda, ko'paytirish belgisisiz yozing (masalan 4y).`, a: ["9x", "9*x", "x*9"] },
    { q: String.raw`Algebraik ifoda yozing: «$30$ dan $y$ ni ayiring» (masalan 15-a ko'rinishida).`, a: ["30-y"] },
    { q: String.raw`Algebraik ifoda yozing: «$n$ dan $12$ ta ortiq» (masalan b+5 ko'rinishida).`, a: ["n+12", "12+n"] },
    { q: String.raw`Algebraik ifoda yozing: «$b$ ni $4$ ga bo'ling». Javobni kasr chizig'i / bilan yozing (masalan a/3).`, a: ["b/4", "b:4"] },
    { q: String.raw`$a = 4$ bo'lsa, $3a + 5$ ning qiymatini toping.`, a: ["17"] },
    { q: String.raw`$x = -3$ bo'lsa, $2x - 7$ ning qiymatini toping.`, a: ["-13"], hint: String.raw`Manfiy sonni qavs ichida qo'ying: $2 \cdot (-3) - 7$.` },
    { q: String.raw`$x = 5$ bo'lsa, $x^2 + x$ ning qiymatini toping.`, a: ["30"] },
    { q: String.raw`$a = 2{,}5$, $b = 0{,}5$ bo'lsa, $(a + b) \cdot 4$ ning qiymatini toping.`, a: ["12"] },
    { q: String.raw`$x = 8$ bo'lsa, $\dfrac{x + 1}{x - 2}$ ning qiymatini toping. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 5/2).`, a: ["3/2", "1.5", "1,5"] },
    { q: String.raw`$a = 6$, $b = -2$ bo'lsa, $2a - 4b$ ning qiymatini toping.`, a: ["20"] },
    { q: String.raw`$a = 8$, $b = 2$ bo'lsa, $\dfrac{(2a - 1) \cdot b}{a + b}$ ning qiymatini toping.`, a: ["3"] },
    { q: String.raw`$a = 2$, $b = 3$ bo'lsa, $\dfrac{1}{a} + \dfrac{1}{b}$ ning qiymatini toping. Javobni qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["5/6"] },
    { q: String.raw`$x$ ning qaysi qiymatida $\dfrac{5}{x - 4}$ ifoda ma'noga ega emas?`, a: ["4"], hint: String.raw`Maxraj qachon nolga teng bo'ladi?` },
    { q: String.raw`$x = 3$ da $5x$ ifodaning qiymatidan $x + 5$ ifodaning qiymatini ayiring.`, a: ["7"] },
    { q: String.raw`Velosipedchi soatiga $12$ km yuradi, demak $t$ soatda $12t$ km yo'l bosadi. $t = 3{,}5$ bo'lsa, u necha km yo'l bosadi?`, a: ["42"] },
    { q: String.raw`Har bir qutida $6$ shisha ichimlik bor. Anvar $y$ quti oldi. $y = 15$ bo'lsa, u necha shisha ichimlik olgan?`, a: ["90"] },
    { q: String.raw`Pitsaning narxi $60\,000$ so'm. Tort pitsadan $x$ so'm qimmat. $x = 15\,000$ bo'lsa, tort necha so'm turadi? (Javobni son bilan, bo'shliqsiz yozing, masalan 50000.)`, a: ["75000"] },
    { q: String.raw`Madina qalam uchun $p$ so'm to'lab, $2000$ so'm qaytim oldi. $p = 5000$ bo'lsa, qalam necha so'm turadi?`, a: ["3000"] },
    { q: String.raw`Sitorada $n$ ta ruchka bor edi. Ruchkalar Sitora va yana $3$ ta qizga teng taqsimlandi. $n = 28$ bo'lsa, har bir qiz nechtadan ruchka oldi?`, a: ["7"], hint: String.raw`Sitoraning o'zini ham sanashni unutmang.` },
    { q: String.raw`Poyabzal fabrikasida har soatda $500$ juft tufli ishlab chiqariladi, ya'ni $t$ soatda $500t$ juft. $24$ soatda necha juft tufli ishlab chiqariladi? (Bo'shliqsiz yozing.)`, a: ["12000"] },
    { q: String.raw`To'g'ri to'rtburchakning bo'yi $a = 8{,}5$ sm, eni $b = 4$ sm. $P = 2(a + b)$ formula bo'yicha perimetrni toping (sm).`, a: ["25"] },
    { q: String.raw`Daftar $x$ so'm, ruchka $y$ so'm. $4$ ta daftar va $3$ ta ruchka narxi $4x + 3y$ so'm. $x = 3500$, $y = 2000$ bo'lsa, xarid necha so'm? (Bo'shliqsiz yozing.)`, a: ["20000"] },
    { q: String.raw`Alida $n$ ta yong'oq bor edi. U $5$ tasini do'stiga berdi, keyin buvisi qolganlarini $2$ baravar ko'paytirib berdi: endi unda $2(n - 5)$ ta yong'oq bor. $n = 23$ bo'lsa, Alida nechta yong'oq bo'ldi?`, a: ["36"] },
    { q: String.raw`Ota o'g'lidan $26$ yosh katta. O'g'il $a$ yoshda bo'lsa, ota $a + 26$ yoshda. $a = 13$ bo'lganda ota va o'g'il yoshlarining yig'indisini toping.`, a: ["52"] },
    { q: String.raw`★ Bir son o'yladim: uni $3$ ga ko'paytirdim, natijadan $4$ ni ayirdim va hosil bo'lgan sonni $5$ ga bo'ldim — $7$ chiqdi. Qaysi sonni o'yladim?`, a: ["13"], hint: String.raw`Oxiridan boshlab teskari amallarni bajaring: $7 \cdot 5$, so'ng $+4$, so'ng $:3$.` },
    { q: String.raw`★ $x$ ning qanday qiymatida $3x - 5$ va $x + 7$ ifodalarning qiymatlari teng bo'ladi?`, a: ["6"], hint: String.raw`$x = 1, 2, 3, \ldots$ qiymatlar uchun jadval tuzib ko'ring.` },
    { q: String.raw`★ $1 + 2 + 3 + \ldots + n$ yig'indi $\dfrac{n(n + 1)}{2}$ formula bilan hisoblanadi. $n = 100$ da yig'indini toping.`, a: ["5050"] },
    { q: String.raw`★ Ketma-ket uchta natural sonning eng kichigi $n$. Ularning yig'indisi $n + (n + 1) + (n + 2) = 3n + 3$. Yig'indi $144$ bo'lsa, eng kichik son nechaga teng?`, a: ["47"] }
  ],
  test: [
    { q: String.raw`Quyidagilardan qaysi biri <b>sonli</b> ifoda?`, o: [String.raw`$3x + 1$`, String.raw`$25 : 5 - 2$`, String.raw`$a \cdot b$`, String.raw`$x$`], c: 1, e: String.raw`Sonli ifodada faqat sonlar va amal belgilari bo'ladi. Qolgan uchtasida harf bor — ular algebraik ifodalar.` },
    { q: String.raw`$20 - 12 : 4$ ifodaning qiymati nechaga teng?`, o: [String.raw`$2$`, String.raw`$5$`, String.raw`$32$`, String.raw`$17$`], c: 3, e: String.raw`Avval bo'lish: $12 : 4 = 3$, keyin $20 - 3 = 17$. $2$ — amallarni chapdan o'ngga ketma-ket bajarish xatosi.` },
    { q: String.raw`«$b$ dan $8$ ta kam» qanday yoziladi?`, o: [String.raw`$b - 8$`, String.raw`$8 - b$`, String.raw`$8b$`, String.raw`$b + 8$`], c: 0, e: String.raw`$b$ dan kam — $b$ dan ayiramiz: $b - 8$. $8 - b$ — «$8$ dan $b$ ni ayiring».` },
    { q: String.raw`$x = -4$ bo'lsa, $2x + 5$ ning qiymati nechaga teng?`, o: [String.raw`$13$`, String.raw`$-3$`, String.raw`$3$`, String.raw`$-13$`], c: 1, e: String.raw`$2 \cdot (-4) + 5 = -8 + 5 = -3$. $13$ — manfiy ishorani yo'qotish xatosi.` },
    { q: String.raw`$5 \cdot (6 - 2^2) + 3$ ning qiymati nechaga teng?`, o: [String.raw`$83$`, String.raw`$29$`, String.raw`$13$`, String.raw`$35$`], c: 2, e: String.raw`Qavs ichida avval daraja: $2^2 = 4$, $6 - 4 = 2$. Keyin $5 \cdot 2 + 3 = 13$. $83$ — $(6 - 2)^2$ deb hisoblash xatosi.` },
    { q: String.raw`$x$ ning qaysi qiymatida $\dfrac{7}{x + 3}$ ifoda ma'noga ega emas?`, o: [String.raw`$3$`, String.raw`$0$`, String.raw`$7$`, String.raw`$-3$`], c: 3, e: String.raw`$x = -3$ da maxraj $-3 + 3 = 0$ bo'ladi, nolga bo'lib bo'lmaydi. $x = 0$ da qiymat $\frac{7}{3}$ — ma'noga ega.` },
    { q: String.raw`$a = 3$, $b = -2$ bo'lsa, $a^2 - ab$ ning qiymati nechaga teng?`, o: [String.raw`$15$`, String.raw`$3$`, String.raw`$-3$`, String.raw`$9$`], c: 0, e: String.raw`$3^2 - 3 \cdot (-2) = 9 - (-6) = 9 + 6 = 15$. $3$ — $-(-6)$ ni $-6$ deb olish xatosi.` },
    { q: String.raw`Daftar $x$ so'm turadi. Aziz $6$ ta daftar va $1500$ so'mlik ruchka oldi. Xarid narxini qaysi ifoda ko'rsatadi?`, o: [String.raw`$6 + x + 1500$`, String.raw`$6(x + 1500)$`, String.raw`$6x + 1500$`, String.raw`$x + 6 \cdot 1500$`], c: 2, e: String.raw`$6$ ta daftar — $6x$ so'm, ruchka — $1500$ so'm. Jami $6x + 1500$. $6(x + 1500)$ bo'lsa, $6$ ta ruchka olingan bo'lardi.` },
    { q: String.raw`Poyezd $4$ soat davomida soatiga $v$ km tezlikda yurdi, so'ng yana $30$ km yo'l bosdi. Jami yo'l $4v + 30$ km. $v = 80$ bo'lsa, poyezd necha km yo'l bosgan?`, o: [String.raw`$440$ km`, String.raw`$350$ km`, String.raw`$114$ km`, String.raw`$2720$ km`], c: 1, e: String.raw`$4 \cdot 80 + 30 = 320 + 30 = 350$ km. $440$ — $4 \cdot (80 + 30)$ deb hisoblash xatosi.` },
    { q: String.raw`Qaysi juftlikdagi ifodalar $x$ ning <b>har qanday</b> qiymatida teng?`, o: [String.raw`$5x$ va $5 + x$`, String.raw`$5 - x$ va $x - 5$`, String.raw`$\frac{x}{5}$ va $\frac{5}{x}$`, String.raw`$5 + x$ va $x + 5$`], c: 3, e: String.raw`Qo'shishning o'rin almashtirish xossasi: $5 + x = x + 5$. Qolganlarida masalan $x = 1$ da qiymatlar har xil: $5 \ne 6$, $4 \ne -4$, $\frac{1}{5} \ne 5$.` }
  ],
  sources: [
    String.raw`Matematika darsligi, 1-qism (M6-1) — "Algebraik ifodalar" mavzusi, 3–9-betlar.`,
    String.raw`Matematika. Tadqiqot va kashfiyot (M7) — 4-bob "Algebra asoslari va algebraik almashtirishlar", 4.1 "Algebraga kirish", 90-bet.`,
    String.raw`Algebra darsligi (A7) — 1-bob, "Sonli ifodalar" (12–14-betlar) va "Algebraik ifodalar" (15–16-betlar).`,
    String.raw`F. Viète. "In artem analyticem isagoge" (Analitik san'atga kirish), 1591.`,
    String.raw`R. Descartes. "La Géométrie" (Geometriya), 1637.`,
    String.raw`Encyclopaedia Britannica: "Algebra", "François Viète" va "Robert Recorde" maqolalari.`
  ]
};
