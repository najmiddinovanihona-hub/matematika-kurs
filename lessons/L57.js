// 57-dars: Ko'paytuvchilarga ajratish
export default {
  n: 57,
  title: "Ko'paytuvchilarga ajratish",
  book: "A7, 52; M7, 114",
  goals: [
    "Bu darsdan keyin siz ko'phadni ko'paytuvchilarga ajratish nima ekanini va u nega ko'paytirishga teskari amal ekanini tushuntira olasiz.",
    "Bu darsdan keyin siz umumiy ko'paytuvchini (son, harf, birhad yoki ko'phad) topib, uni qavsdan tashqariga chiqara olasiz.",
    "Bu darsdan keyin siz $a - b = -(b - a)$ tengligidan foydalanib, ko'paytuvchilarni bir xil ko'rinishga keltira olasiz.",
    "Bu darsdan keyin siz guruhlash usuli bilan to'rt va undan ortiq hadli ko'phadlarni ko'paytuvchilarga ajrata olasiz.",
    "Bu darsdan keyin siz ko'paytuvchilarga ajratishni hisoblashni osonlashtirish va $x(x - 5) = 0$ kabi tenglamalarni yechish uchun qo'llay olasiz."
  ],
  theory: String.raw`
<h3>Ko'paytuvchilarga ajratish — ko'paytirishning teskari yo'li</h3>
<p>Oldingi darslarda biz ko'phadlarni ko'paytirishni o'rgandik: birhadni ko'phadga, ko'phadni ko'phadga ko'paytirib, qavslarni ochib, natijani <b>yig'indi</b> ko'rinishida yozdik. Masalan:</p>
<p>$$x(8y - 0{,}7z + 1{,}9) = 8xy - 0{,}7xz + 1{,}9x.$$</p>
<p>Bugun biz shu yo'lni <b>teskari tomonga</b> bosib o'tamiz. Bizga yig'indi beriladi: $8xy - 0{,}7xz + 1{,}9x$, va biz uni yana <b>ko'paytma</b> ko'rinishiga qaytaramiz: $x(8y - 0{,}7z + 1{,}9)$. Bu ish <b>ko'phadni ko'paytuvchilarga ajratish</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> Ko'phadni <b>ko'paytuvchilarga ajratish</b> — uni ikki yoki undan ortiq ko'phadlarning (birhadlarning) <b>ko'paytmasi</b> shaklida yozish demakdir. Masalan, $ab + ac = a(b + c)$ tengligida chap tomondagi yig'indi ikki ko'paytuvchiga — $a$ ga va $(b + c)$ ga ajratildi.</div>
<p>Buni sonlar bilan ham bilasiz: $360 = 2^3 \cdot 3^2 \cdot 5$ — sonni tub ko'paytuvchilarga ajratish. Ko'phadlarda ham g'oya xuddi shunday: murakkab ifodani «g'ishtlarga» — oddiyroq ko'paytuvchilarga bo'lamiz.</p>
<table class="tbl">
<tr><th>Ko'paytirish (qavsni ochish)</th><th>Ko'paytuvchilarga ajratish (qavsga olish)</th></tr>
<tr><td>$a(b + c) \;\to\; ab + ac$</td><td>$ab + ac \;\to\; a(b + c)$</td></tr>
<tr><td>$3x(x - 2) \;\to\; 3x^2 - 6x$</td><td>$3x^2 - 6x \;\to\; 3x(x - 2)$</td></tr>
<tr><td>$(x + 3)(x + 4) \;\to\; x^2 + 7x + 12$</td><td>$x^2 + 7x + 12 \;\to\; (x + 3)(x + 4)$</td></tr>
</table>
<p>Ko'paytirish — «tayyor retsept bo'yicha ovqat pishirish»: qadamlar aniq, natija albatta chiqadi. Ko'paytuvchilarga ajratish esa — «ovqatni tatib ko'rib, qaysi masalliqlardan tayyorlanganini topish»: bu yerda ozgina zehn va kuzatuvchanlik kerak. Shuning uchun bugun bir nechta <b>usul</b>ni o'rganamiz:</p>
<ol>
<li>umumiy ko'paytuvchini (son, harf, birhad) qavsdan tashqariga chiqarish;</li>
<li>umumiy ko'paytuvchi — butun bir ko'phad (qavs) bo'lgan hol;</li>
<li>$a - b = -(b - a)$ yordamida ishorani almashtirish;</li>
<li>guruhlash usuli;</li>
<li>«yetishmayotgan» hadni hosil qilish — o'rta hadni ikkiga bo'lish.</li>
</ol>
<p>Nega bu kerak? Ko'paytuvchilarga ajratish hisoblashni osonlashtiradi ($14 \cdot 8 + 14 \cdot 2 = 14 \cdot 10 = 140$), ifodalarni soddalashtiradi, keyingi mavzu — algebraik kasrlarni qisqartirishning asosi bo'ladi va ko'plab tenglamalarni yechishga imkon beradi.</p>

<h3>Yuz modeli: to'g'ri to'rtburchak ikki bo'lakka bo'linadi</h3>
<p>Taqsimot xossasi $a(b + c) = ab + ac$ ni rasm bilan ko'rish juda foydali. Bo'yi $a$, eni $b + c$ bo'lgan to'g'ri to'rtburchakni olaylik. Uning yuzi $a(b + c)$. Endi uni vertikal chiziq bilan ikki bo'lakka ajratamiz: biri $a \times b$, ikkinchisi $a \times c$. Bo'laklar yuzlari $ab$ va $ac$, birgalikda esa butun yuzni beradi.</p>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Bo'yi a, eni b plus c bo'lgan to'g'ri to'rtburchak ab va ac bo'laklarga bo'lingan"><rect x="80" y="40" width="240" height="140" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="320" y="40" width="160" height="140" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><text x="200" y="118" fill="currentColor" font-size="28" text-anchor="middle">ab</text><text x="400" y="118" fill="currentColor" font-size="28" text-anchor="middle">ac</text><text x="60" y="118" fill="currentColor" font-size="22" text-anchor="middle">a</text><text x="200" y="210" fill="currentColor" font-size="22" text-anchor="middle">b</text><text x="400" y="210" fill="currentColor" font-size="22" text-anchor="middle">c</text><line x1="80" y1="228" x2="480" y2="228" stroke="var(--red)" stroke-width="2"/><text x="280" y="248" fill="var(--red)" font-size="18" text-anchor="middle">b + c</text></svg><figcaption>Butun yuz: $a(b + c)$. Bo'laklar yig'indisi: $ab + ac$. Demak, $ab + ac = a(b + c)$.</figcaption></figure>
<p>Ko'paytuvchilarga ajratishda biz teskari ish qilamiz: bizga ikki bo'lak — $ab$ va $ac$ beriladi, biz esa ularning <b>umumiy tomoni</b> $a$ ekanini sezib, ularni bitta katta to'g'ri to'rtburchakka yopishtiramiz. Umumiy tomon — bu <b>umumiy ko'paytuvchi</b>.</p>

<h3>Sonlardan boshlaymiz: EKUB va qulay hisoblash</h3>
<p>Umumiy ko'paytuvchini topishda sonlar uchun bizga tanish <b>EKUB</b> (eng katta umumiy bo'luvchi) kerak bo'ladi. Eslaylik: $24 = 2 \cdot 2 \cdot 2 \cdot 3$, $18 = 2 \cdot 3 \cdot 3$, umumiy tub ko'paytuvchilar $2$ va $3$, demak $\text{EKUB}(24;\ 18) = 2 \cdot 3 = 6$. Shuning uchun:</p>
<p>$$24x + 18y = 6 \cdot 4x + 6 \cdot 3y = 6(4x + 3y).$$</p>
<p>Taqsimot xossasini o'ngdan chapga o'qish og'zaki hisoblashda ham juda qo'l keladi. Ikki ko'paytmada bir xil ko'paytuvchi bo'lsa, uni «tashqariga» chiqaramiz, qavs ichida esa ko'pincha «yaxlit» son hosil bo'ladi.</p>
<div class="box ex"><b>1-misol.</b> Qulay usulda hisoblang: $11 \cdot 13 + 13 \cdot 19$.<ol class="steps"><li>Ikkala ko'paytmada umumiy ko'paytuvchi — $13$.</li><li>$11 \cdot 13 + 13 \cdot 19 = 13 \cdot (11 + 19)$.</li><li>$13 \cdot 30 = 390$.</li></ol><p><b>Javob:</b> $390$.</p></div>
<div class="box ex"><b>2-misol.</b> Hisoblang: $84^2 + 84 \cdot 16$.<ol class="steps"><li>$84^2 = 84 \cdot 84$, demak ikkala qo'shiluvchida $84$ bor.</li><li>$84 \cdot 84 + 84 \cdot 16 = 84 \cdot (84 + 16) = 84 \cdot 100$.</li><li>$84 \cdot 100 = 8\,400$.</li></ol><p><b>Javob:</b> $8\,400$.</p></div>
<div class="box ex"><b>3-misol.</b> Hisoblang: $56 \cdot 49 - 56 \cdot 39$.<ol class="steps"><li>Umumiy ko'paytuvchi $56$: $56 \cdot (49 - 39)$.</li><li>$56 \cdot 10 = 560$.</li></ol><p><b>Javob:</b> $560$.</p></div>
<p>O'nli kasrlar bilan ham xuddi shunday: $4{,}7 \cdot 3{,}6 + 4{,}7 \cdot 6{,}4 = 4{,}7 \cdot (3{,}6 + 6{,}4) = 4{,}7 \cdot 10 = 47$. Ko'paytirishni umuman bajarmasdan javob topildi!</p>

<h3>Umumiy ko'paytuvchini qavsdan tashqariga chiqarish — asosiy usul</h3>
<p>Endi harfli ifodalarga o'tamiz. Ko'phadning <b>har bir hadida</b> qatnashadigan ko'paytuvchi <b>umumiy ko'paytuvchi</b> deyiladi. Biz eng katta umumiy ko'paytuvchini qidiramiz — shunda qavs ichida boshqa umumiy narsa qolmaydi.</p>
<div class="box rule"><b>Qoida.</b> Umumiy ko'paytuvchini qavsdan tashqariga chiqarish uchun:
<ol>
<li>hadlar <b>koeffitsiyentlarining EKUB</b>ini toping — bu umumiy ko'paytuvchining sonli qismi;</li>
<li><b>har bir hadda</b> qatnashgan harflarni tanlang va har biridan <b>eng kichik daraja</b>ni oling;</li>
<li>topilgan son va harflarni ko'paytirib, umumiy ko'paytuvchini yozing;</li>
<li>ko'phadning har bir hadini umumiy ko'paytuvchiga bo'lib, bo'linmalarni qavs ichiga yozing.</li>
</ol></div>
<p>Nega <b>eng kichik</b> daraja? Chunki $a^3$ har bir $a^3$, $a^5$, $a^7$ ning ichida «yashiringan»: $a^5 = a^3 \cdot a^2$, $a^7 = a^3 \cdot a^4$. Lekin $a^5$ ni $a^3$ dan chiqarib bo'lmaydi — u yerda $a$ faqat uchta.</p>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="a ning darajalari ustunlar ko'rinishida: 7, 5 va 3 ta katak, eng kichik 3 ta katak umumiy"><g fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"><rect x="90" y="170" width="60" height="22"/><rect x="90" y="148" width="60" height="22"/><rect x="90" y="126" width="60" height="22"/><rect x="250" y="170" width="60" height="22"/><rect x="250" y="148" width="60" height="22"/><rect x="250" y="126" width="60" height="22"/><rect x="410" y="170" width="60" height="22"/><rect x="410" y="148" width="60" height="22"/><rect x="410" y="126" width="60" height="22"/></g><g fill="var(--soft)" stroke="currentColor" stroke-width="1.5"><rect x="90" y="104" width="60" height="22"/><rect x="90" y="82" width="60" height="22"/><rect x="90" y="60" width="60" height="22"/><rect x="90" y="38" width="60" height="22"/><rect x="250" y="104" width="60" height="22"/><rect x="250" y="82" width="60" height="22"/></g><line x1="60" y1="125" x2="500" y2="125" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/><text x="120" y="222" fill="currentColor" font-size="22" text-anchor="middle">8a⁷</text><text x="280" y="222" fill="currentColor" font-size="22" text-anchor="middle">−12a⁵</text><text x="440" y="222" fill="currentColor" font-size="22" text-anchor="middle">+30a³</text><text x="520" y="120" fill="var(--red)" font-size="18" text-anchor="middle">a³</text></svg><figcaption>Har bir katak — bitta $a$ ko'paytuvchi. Uchala ustunda ham bor bo'lgan qism (chiziqdan pastda) — $a^3$. Bu umumiy ko'paytuvchining harfli qismi.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Ko'paytuvchilarga ajrating: $8a^7 - 12a^5 + 30a^3$.<ol class="steps"><li>Koeffitsiyentlar: $8$, $12$, $30$. $\text{EKUB}(8;\ 12;\ 30) = 2$.</li><li>Harf $a$ uchala hadda bor, eng kichik daraja — $3$. Harfli qism: $a^3$.</li><li>Umumiy ko'paytuvchi: $2a^3$.</li><li>Bo'lamiz: $8a^7 : 2a^3 = 4a^4$; $\ 12a^5 : 2a^3 = 6a^2$; $\ 30a^3 : 2a^3 = 15$.</li><li>$8a^7 - 12a^5 + 30a^3 = 2a^3(4a^4 - 6a^2 + 15)$.</li></ol><p><b>Javob:</b> $2a^3(4a^4 - 6a^2 + 15)$.</p></div>
<div class="box ex"><b>5-misol.</b> Ko'paytuvchilarga ajrating: $14a^2b - 28ab^3 - 21a^3b^2$.<ol class="steps"><li>$\text{EKUB}(14;\ 28;\ 21) = 7$.</li><li>Harf $a$: darajalari $2$, $1$, $3$ — eng kichigi $1$. Harf $b$: darajalari $1$, $3$, $2$ — eng kichigi $1$.</li><li>Umumiy ko'paytuvchi: $7ab$.</li><li>Bo'linmalar: $14a^2b : 7ab = 2a$; $\ 28ab^3 : 7ab = 4b^2$; $\ 21a^3b^2 : 7ab = 3a^2b$.</li><li>$14a^2b - 28ab^3 - 21a^3b^2 = 7ab(2a - 4b^2 - 3a^2b)$.</li></ol><p><b>Javob:</b> $7ab(2a - 4b^2 - 3a^2b)$.</p></div>
<table class="tbl">
<tr><th>Had</th><th>Umumiy ko'paytuvchi</th><th>Bo'linma (qavs ichiga)</th></tr>
<tr><td>$12x^2y^4$</td><td>$6x^2y^3$</td><td>$2y$</td></tr>
<tr><td>$-6x^5y^3$</td><td>$6x^2y^3$</td><td>$-x^3$</td></tr>
<tr><td colspan="3">$12x^2y^4 - 6x^5y^3 = 6x^2y^3(2y - x^3)$</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Natijani har doim <b>tekshiring</b>: qavsni ochib, ya'ni umumiy ko'paytuvchini qavs ichidagi har bir hadga ko'paytirib, boshlang'ich ko'phad hosil bo'lishi kerak. Yana bir belgi: qavs ichida <b>nechta had</b> bo'lsa, boshlang'ich ko'phadda ham <b>shuncha had</b> bo'ladi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Had umumiy ko'paytuvchining o'ziga teng bo'lsa, uni bo'lganda <b>1</b> qoladi — uni tashlab yubormang! $2a^6 + a^5 - a = a(2a^5 + a^4 - 1)$, <b>$a(2a^5 + a^4)$ emas</b>. Tekshirsak: $a(2a^5 + a^4) = 2a^6 + a^5$ — oxirgi had yo'qolib qoldi.</div>
<p>Ba'zan birinchi had manfiy bo'lsa, umumiy ko'paytuvchini <b>minus ishorasi bilan</b> chiqarish qulay. Bunda qavs ichidagi barcha hadlarning ishorasi o'zgaradi:</p>
<p>$$-6x - 9 = -3(2x + 3), \qquad -4a^2 + 8a = -4a(a - 2).$$</p>
<p>Tekshiruv: $-4a \cdot a = -4a^2$, $\ -4a \cdot (-2) = 8a$. To'g'ri.</p>

<h3>Umumiy ko'paytuvchi butun bir qavs bo'lishi mumkin</h3>
<p>Umumiy ko'paytuvchi har doim ham bitta son yoki harf emas. Ba'zan hadlarning hammasida <b>bir xil qavs</b> takrorlanadi. Bunday qavsni bitta «blok», bitta yangi harf deb qarash mumkin.</p>
<div class="box ex"><b>6-misol.</b> Ko'paytuvchilarga ajrating: $x(a + b) + y(a + b)$.<ol class="steps"><li>Ikkala hadda $(a + b)$ bor. Uni bir lahzaga $P$ deb belgilaylik: $xP + yP$.</li><li>$xP + yP = P(x + y)$.</li><li>$P$ o'rniga qaytarib qo'yamiz: $(a + b)(x + y)$.</li></ol><p><b>Javob:</b> $(a + b)(x + y)$.</p></div>
<div class="box ex"><b>7-misol.</b> Ko'paytuvchilarga ajrating: $19(3a + 2b) - a(3a + 2b) + 3b(3a + 2b)$.<ol class="steps"><li>Uchala hadda umumiy ko'paytuvchi — $(3a + 2b)$.</li><li>Qavsdan tashqariga chiqaramiz, qolgan ko'paytuvchilar $19$, $-a$, $3b$ ikkinchi qavsga o'tadi.</li></ol><p><b>Javob:</b> $(3a + 2b)(19 - a + 3b)$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $a(b + 3) - (b + 3)$ da ikkinchi had oldida ko'paytuvchi «ko'rinmaydi». Aslida u yerda $-1$ turibdi: $-(b + 3) = -1 \cdot (b + 3)$. Shuning uchun $a(b + 3) - (b + 3) = (b + 3)(a - 1)$. Ko'p o'quvchilar xato qilib $(b + 3) \cdot a$ deb yozadi.</div>

<h3>Ishorani almashtirish: $a - b = -(b - a)$</h3>
<p>Ba'zan qavslar deyarli bir xil, faqat ichidagi hadlar <b>teskari tartibda</b>: $(a - b)$ va $(b - a)$. Ular teng emas, ular <b>qarama-qarshi</b> sonlar. Masalan, $25 - 17 = 8$, $17 - 25 = -8$, demak $25 - 17 = -(17 - 25)$.</p>
<div class="box rule"><b>Qoida.</b> $$a - b = -(b - a).$$ Qavs oldiga minus qo'yib, qavs ichidagi hadlarning o'rnini almashtirish mumkin.</div>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Sonlar o'qida 17 va 25: 25 dan 17 gacha masofa 8, yo'nalishlari qarama-qarshi"><line x1="40" y1="90" x2="520" y2="90" stroke="currentColor" stroke-width="2"/><line x1="140" y1="80" x2="140" y2="100" stroke="currentColor" stroke-width="2"/><line x1="420" y1="80" x2="420" y2="100" stroke="currentColor" stroke-width="2"/><text x="140" y="125" fill="currentColor" font-size="20" text-anchor="middle">17</text><text x="420" y="125" fill="currentColor" font-size="20" text-anchor="middle">25</text><path d="M140,70 Q280,10 420,70" fill="none" stroke="var(--blue2)" stroke-width="3"/><polygon points="420,70 404,62 410,76" fill="var(--blue2)"/><text x="280" y="30" fill="var(--blue2)" font-size="18" text-anchor="middle">25 − 17 = 8</text><path d="M420,110 Q280,170 140,110" fill="none" stroke="var(--red)" stroke-width="3"/><polygon points="140,110 156,118 150,104" fill="var(--red)"/><text x="280" y="162" fill="var(--red)" font-size="18" text-anchor="middle">17 − 25 = −8</text></svg><figcaption>Masofa bir xil, yo'nalish qarama-qarshi: $25 - 17 = -(17 - 25)$.</figcaption></figure>
<div class="box ex"><b>8-misol.</b> Ko'paytuvchilarga ajrating: $x(a - b) + y(b - a)$.<ol class="steps"><li>Qavslar har xil: $(a - b)$ va $(b - a)$. Ikkinchisini almashtiramiz: $y(b - a) = -y(a - b)$.</li><li>$x(a - b) - y(a - b)$.</li><li>Umumiy ko'paytuvchi $(a - b)$: $(a - b)(x - y)$.</li></ol><p><b>Javob:</b> $(a - b)(x - y)$.</p></div>
<div class="box ex"><b>9-misol.</b> Ko'paytuvchilarga ajrating: $3(x - y) - x + y$.<ol class="steps"><li>Oxirgi ikki hadni minus bilan qavsga olamiz: $-x + y = -(x - y)$.</li><li>$3(x - y) - (x - y) = (x - y)(3 - 1)$.</li><li>$(x - y) \cdot 2 = 2(x - y)$.</li></ol><p><b>Javob:</b> $2(x - y)$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Qavsni <b>juft</b> darajaga ko'targanda ishora o'zgarmaydi: $(b - a)^2 = (a - b)^2$. <b>Toq</b> darajada esa o'zgaradi: $(b - a)^3 = -(a - b)^3$.</div>

<h3>Guruhlash usuli — hadlarni juftlab, umumiy qavs hosil qilish</h3>
<p>Ba'zan ko'phadning <b>barcha</b> hadlari uchun umumiy ko'paytuvchi yo'q. Masalan, $5a - 3ab + 5c - 3bc$: birinchi ikki hadda $a$ bor, oxirgi ikkitasida $c$ bor, lekin to'rttalasida umumiy narsa yo'q. Bunda <b>guruhlash usuli</b> yordam beradi. Bu usul ko'phadda to'rt yoki undan ko'p had bo'lganda qulay.</p>
<div class="box rule"><b>Qoida (guruhlash usuli).</b>
<ol>
<li>Hadlarni guruhlarga (ko'pincha juftlarga) shunday ajrating, ki har bir guruhda umumiy ko'paytuvchi bo'lsin.</li>
<li>Har bir guruhdan umumiy ko'paytuvchini qavsdan tashqariga chiqaring.</li>
<li>Agar guruhlarda <b>bir xil qavs</b> hosil bo'lsa, uni yana qavsdan tashqariga chiqaring.</li>
</ol></div>
<div class="box ex"><b>10-misol.</b> Ko'paytuvchilarga ajrating: $5a - 3ab + 5c - 3bc$.<ol class="steps"><li>Guruhlaymiz: $(5a - 3ab) + (5c - 3bc)$.</li><li>Birinchi guruhdan $a$, ikkinchisidan $c$: $a(5 - 3b) + c(5 - 3b)$.</li><li>Umumiy qavs $(5 - 3b)$: $(5 - 3b)(a + c)$.</li></ol><p><b>Javob:</b> $(5 - 3b)(a + c)$.</p></div>
<div class="box ex"><b>11-misol.</b> Ko'paytuvchilarga ajrating: $ab - 4b - ac + 4c$.<ol class="steps"><li>Guruhlar: $(ab - 4b) + (-ac + 4c)$.</li><li>Birinchisidan $b$: $b(a - 4)$. Ikkinchisidan $-c$ chiqaramiz (shunda qavs bir xil bo'ladi): $-c(a - 4)$.</li><li>$b(a - 4) - c(a - 4) = (a - 4)(b - c)$.</li></ol><p><b>Javob:</b> $(a - 4)(b - c)$.</p></div>
<p>Guruhlashni <b>har xil</b> yo'l bilan ham bajarish mumkin — to'g'ri bajarilsa, javob bir xil chiqadi. Masalan, olti hadli ko'phadni olaylik:</p>
<div class="box ex"><b>12-misol.</b> Ko'paytuvchilarga ajrating: $ax - bx - 4x + 5a - 5b - 20$.<ol class="steps"><li><b>1-usul</b> (ikkitadan, $a$, $b$ va son bo'yicha): $(ax + 5a) - (bx + 5b) - (4x + 20) = a(x + 5) - b(x + 5) - 4(x + 5) = (x + 5)(a - b - 4)$.</li><li><b>2-usul</b> (uchtadan, $x$ bo'yicha va $5$ bo'yicha): $x(a - b - 4) + 5(a - b - 4) = (a - b - 4)(x + 5)$.</li></ol><p><b>Javob:</b> $(x + 5)(a - b - 4)$ — ikkala yo'lda ham bir xil.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Guruhdan minus bilan qavs olganda ichidagi <b>barcha</b> ishoralarni almashtiring: $-bx - 5b = -(bx + 5b)$, <b>$-(bx - 5b)$ emas</b>. Yana bir xato — ishni yarmida to'xtatish: $a(5 - 3b) + c(5 - 3b)$ hali ko'paytma emas, bu yig'indi! Oxirgi qadamni unutmang.</div>

<h3>«Yetishmayotgan» had: o'rta hadni ikkiga bo'lamiz</h3>
<p>$a^2 + 14a + 33$ ko'phadida atigi uchta had bor — juftlab guruhlab bo'lmaydi. Lekin o'rta had $14a$ ni ikki qo'shiluvchiga ajratsak, to'rtta had paydo bo'ladi. Qanday ajratish kerak? Shunday ikki son tanlaymizki, ularning <b>yig'indisi $14$</b>, <b>ko'paytmasi esa $33$</b> bo'lsin. Bular $3$ va $11$: $3 + 11 = 14$, $3 \cdot 11 = 33$.</p>
<div class="box ex"><b>13-misol.</b> Ko'paytuvchilarga ajrating: $a^2 + 14a + 33$.<ol class="steps"><li>$14a = 3a + 11a$: $a^2 + 3a + 11a + 33$.</li><li>Guruhlaymiz: $(a^2 + 3a) + (11a + 33) = a(a + 3) + 11(a + 3)$.</li><li>$(a + 3)(a + 11)$.</li></ol><p><b>Javob:</b> $(a + 3)(a + 11)$.</p></div>
<div class="box ex"><b>14-misol.</b> Ko'paytuvchilarga ajrating: $x^2 + x - 12$.<ol class="steps"><li>Ko'paytmasi $-12$, yig'indisi $1$ bo'lgan sonlar: $4$ va $-3$ ($4 \cdot (-3) = -12$, $4 + (-3) = 1$).</li><li>$x^2 + 4x - 3x - 12 = x(x + 4) - 3(x + 4)$.</li><li>$(x + 4)(x - 3)$.</li></ol><p><b>Javob:</b> $(x + 4)(x - 3)$.</p></div>
<p>Bu usulni ham yuz modeli bilan ko'rish mumkin. $x^2 + 7x + 12$ ni olaylik: bitta katta kvadrat ($x \times x$), yettita uzun tasma ($x \times 1$) va o'n ikkita kichik kvadrat ($1 \times 1$). Ularni bitta to'g'ri to'rtburchakka yig'sak, tomonlari $x + 3$ va $x + 4$ bo'ladi.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="x kvadrat, yettita x tasma va 12 birlik kvadratdan yig'ilgan, tomonlari x plus 4 va x plus 3 bo'lgan to'g'ri to'rtburchak"><rect x="120" y="40" width="160" height="160" fill="var(--blue2)" fill-opacity="0.4" stroke="currentColor" stroke-width="2"/><text x="200" y="128" fill="currentColor" font-size="26" text-anchor="middle">x²</text><g fill="var(--soft)" stroke="currentColor" stroke-width="1.5"><rect x="280" y="40" width="30" height="160"/><rect x="310" y="40" width="30" height="160"/><rect x="340" y="40" width="30" height="160"/><rect x="370" y="40" width="30" height="160"/><rect x="120" y="200" width="160" height="30"/><rect x="120" y="230" width="160" height="30"/><rect x="120" y="260" width="160" height="30"/></g><g fill="var(--red)" fill-opacity="0.45" stroke="currentColor" stroke-width="1.5"><rect x="280" y="200" width="30" height="30"/><rect x="310" y="200" width="30" height="30"/><rect x="340" y="200" width="30" height="30"/><rect x="370" y="200" width="30" height="30"/><rect x="280" y="230" width="30" height="30"/><rect x="310" y="230" width="30" height="30"/><rect x="340" y="230" width="30" height="30"/><rect x="370" y="230" width="30" height="30"/><rect x="280" y="260" width="30" height="30"/><rect x="310" y="260" width="30" height="30"/><rect x="340" y="260" width="30" height="30"/><rect x="370" y="260" width="30" height="30"/></g><text x="200" y="28" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="340" y="28" fill="currentColor" font-size="20" text-anchor="middle">4</text><text x="100" y="128" fill="currentColor" font-size="20" text-anchor="middle">x</text><text x="100" y="252" fill="currentColor" font-size="20" text-anchor="middle">3</text><text x="480" y="128" fill="var(--red)" font-size="20" text-anchor="middle">4 + 3 = 7</text><text x="480" y="252" fill="var(--red)" font-size="20" text-anchor="middle">4 · 3 = 12</text></svg><figcaption>$x^2 + 7x + 12 = (x + 3)(x + 4)$: yettita tasma $4 + 3$ ga bo'lindi, kichik kvadratlar $4 \times 3 = 12$ ta.</figcaption></figure>
<div class="box tip"><b>Eslab qoling.</b> $x^2 + px + q$ ko'rinishidagi uchhadni ajratish uchun <b>ko'paytmasi $q$ ga, yig'indisi $p$ ga</b> teng ikki sonni qidiring. Avval $q$ ning bo'luvchilarini sanab chiqing — juft tez topiladi. Bunday juft topilmasa, bu usul ishlamaydi.</div>

<h3>Ko'paytuvchilarga ajratish nimaga kerak: tenglamalar va bo'linish</h3>
<p><b>1. Tenglamalarni yechish.</b> Muhim xossa: <b>ko'paytma nolga teng bo'lishi uchun ko'paytuvchilardan kamida bittasi nolga teng bo'lishi kerak</b> (qolganlari ma'noga ega bo'lganda). Ya'ni $A \cdot B = 0$ bo'lsa, $A = 0$ yoki $B = 0$.</p>
<div class="box ex"><b>15-misol.</b> Tenglamani yeching: $x^2 - 5x = 0$.<ol class="steps"><li>Chap tomonni ajratamiz: $x(x - 5) = 0$.</li><li>Yo $x = 0$, yo $x - 5 = 0$, ya'ni $x = 5$.</li><li>Tekshiruv: $0^2 - 5 \cdot 0 = 0$; $\ 5^2 - 5 \cdot 5 = 25 - 25 = 0$.</li></ol><p><b>Javob:</b> $x = 0$ yoki $x = 5$ (ikki ildiz).</p></div>
<div class="box ex"><b>16-misol.</b> Tenglamani yeching: $x(x - 2) + 5(x - 2) = 0$.<ol class="steps"><li>Umumiy qavs: $(x - 2)(x + 5) = 0$.</li><li>$x - 2 = 0 \Rightarrow x = 2$; $\ x + 5 = 0 \Rightarrow x = -5$.</li></ol><p><b>Javob:</b> $x = -5$ yoki $x = 2$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $x^2 = 5x$ tenglamani ikkala tomonini $x$ ga bo'lib, $x = 5$ deb javob berish. Shunda $x = 0$ ildizi yo'qolib qoladi! To'g'ri yo'l: $x^2 - 5x = 0$, $x(x - 5) = 0$, $x = 0$ yoki $x = 5$.</div>
<p><b>2. Bo'linishni isbotlash.</b> $5^{10} - 5^9 = 5^9(5 - 1) = 5^9 \cdot 4$ — demak, bu son $4$ ga bo'linadi, hatto uni hisoblamasdan ham. Yana bir chiroyli misol: $n^2 + n = n(n + 1)$ — bu ikki <b>ketma-ket</b> sonning ko'paytmasi, ulardan biri albatta juft. Demak, har qanday natural $n$ uchun $n^2 + n$ juft son: $7^2 + 7 = 56$, $10^2 + 10 = 110$.</p>
<p><b>3. Ifoda qiymatini topish.</b> Agar $a = 7$ va $b + c = 13$ bo'lsa, $ab + ac$ ni $b$ va $c$ ni alohida bilmasdan ham topamiz: $ab + ac = a(b + c) = 7 \cdot 13 = 91$.</p>
<div class="box fact"><b>Tarixdan.</b> Taqsimot xossasini qadimgi yunon matematiklari ham bilgan, lekin harflar bilan emas, <b>chizmalar</b> bilan isbotlagan. Evklidning «Negizlar» asarining II kitobidagi birinchi jumla aslida $a(b + c + d) = ab + ac + ad$ ni aytadi: «agar ikki kesmadan biri bir nechta bo'lakka bo'linsa, ular hosil qilgan to'g'ri to'rtburchak butun kesma va har bir bo'lak hosil qilgan to'g'ri to'rtburchaklar yig'indisiga teng». Bugungi yuz modelimiz — o'sha 2300 yillik g'oya.</div>
<div class="box fact"><b>Hayotda.</b> Do'konda 48 ta va 52 ta bir xil narxdagi daftar olindi, har biri 2 350 so'm. Kassir ikki marta ko'paytirmaydi: $2\,350 \cdot (48 + 52) = 2\,350 \cdot 100 = 235\,000$ so'm. Kompyuter dasturlarida ham hisoblarni tezlashtirish uchun umumiy ko'paytuvchi qavsdan chiqariladi — ko'paytirishlar soni kamayadi.</div>

<h3>Qaysi usulni tanlash kerak: qisqa reja</h3>
<ol>
<li><b>Avval doim</b> umumiy ko'paytuvchini qidiring (son, harf, qavs). Uni chiqarib oling.</li>
<li>Qavslar «deyarli bir xil» bo'lsa, $a - b = -(b - a)$ ni qo'llang.</li>
<li>To'rt yoki ko'p had qoldimi — <b>guruhlab</b> ko'ring. Bir guruhlash ish bermasa, boshqasini sinang.</li>
<li>$x^2 + px + q$ uchhad — o'rta hadni ko'paytmasi $q$, yig'indisi $p$ bo'lgan sonlarga bo'ling.</li>
<li>Oxirida <b>qavsni ochib tekshiring</b>.</li>
</ol>
<p>Keyingi bosqichlarda bu ro'yxatga yana bitta kuchli usul qo'shiladi — <b>qisqa ko'paytirish formulalari</b> ($a^2 - b^2$ kabi). Lekin ular ham baribir shu bugungi g'oyaga — ko'paytmaga qaytishga asoslanadi.</p>

<h3>Xulosa</h3>
<ul>
<li>Ko'paytuvchilarga ajratish — ko'phadni ko'paytma ko'rinishida yozish; ko'paytirishga teskari amal: $ab + ac = a(b + c)$.</li>
<li>Umumiy ko'paytuvchi: koeffitsiyentlarning EKUBi va har bir hadda bor harflarning <b>eng kichik</b> darajasi.</li>
<li>Har bir hadni umumiy ko'paytuvchiga bo'lib, qavsga yozamiz; had ko'paytuvchiga teng bo'lsa, qavsda $1$ qoladi.</li>
<li>Umumiy ko'paytuvchi butun qavs ham bo'lishi mumkin: $x(a + b) + y(a + b) = (a + b)(x + y)$.</li>
<li>$a - b = -(b - a)$ — qavslarni bir xil ko'rinishga keltiradi.</li>
<li>Guruhlash: hadlarni guruhlab, har biridan umumiy ko'paytuvchini chiqarib, hosil bo'lgan bir xil qavsni yana chiqaramiz.</li>
<li>$x^2 + px + q$: ko'paytmasi $q$, yig'indisi $p$ bo'lgan sonlar bilan o'rta hadni ikkiga bo'lamiz.</li>
<li>$A \cdot B = 0$ bo'lsa, $A = 0$ yoki $B = 0$ — tenglamalarni yechishning kaliti.</li>
<li>Natijani har doim qavsni ochib tekshiring.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Umumiy ko'paytuvchini qavsdan tashqariga chiqaring: a) $3a + 3b$; b) $9a + 18$; c) $5 - 5c$.`,
      steps: String.raw`<ol class="steps"><li>a) Ikkala hadda $3$ bor: $3a + 3b = 3(a + b)$.</li><li>b) $18 = 9 \cdot 2$, demak $9a + 18 = 9(a + 2)$.</li><li>c) $5 = 5 \cdot 1$: $5 - 5c = 5(1 - c)$.</li></ol><p>Tekshiruv: qavsni ochsak, boshlang'ich ifodalar chiqadi.</p>`,
      a: String.raw`a) $3(a + b)$; b) $9(a + 2)$; c) $5(1 - c)$` },
    { q: String.raw`Qulay usulda hisoblang: $11 \cdot 13 + 13 \cdot 19$.`,
      steps: String.raw`<ol class="steps"><li>Umumiy ko'paytuvchi $13$: $13 \cdot (11 + 19)$.</li><li>$13 \cdot 30 = 390$.</li></ol>`,
      a: String.raw`$390$` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $abc + bcd$.`,
      steps: String.raw`<ol class="steps"><li>Ikkala hadda $b$ va $c$ bor: umumiy ko'paytuvchi $bc$.</li><li>$abc : bc = a$, $\ bcd : bc = d$.</li><li>$abc + bcd = bc(a + d)$.</li></ol>`,
      a: String.raw`$bc(a + d)$` },
    { q: String.raw`Umumiy ko'paytuvchini qavsdan tashqariga chiqaring: $15a^4b^9 - 20a^9b^4$.`,
      steps: String.raw`<ol class="steps"><li>$\text{EKUB}(15;\ 20) = 5$.</li><li>$a$: darajalar $4$ va $9$ — eng kichigi $4$. $b$: $9$ va $4$ — eng kichigi $4$.</li><li>Umumiy ko'paytuvchi $5a^4b^4$.</li><li>$15a^4b^9 : 5a^4b^4 = 3b^5$; $\ 20a^9b^4 : 5a^4b^4 = 4a^5$.</li><li>$15a^4b^9 - 20a^9b^4 = 5a^4b^4(3b^5 - 4a^5)$.</li></ol>`,
      a: String.raw`$5a^4b^4(3b^5 - 4a^5)$` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $42y^{13} - 49y^8 + 35y^{17}$.`,
      steps: String.raw`<ol class="steps"><li>$\text{EKUB}(42;\ 49;\ 35) = 7$.</li><li>$y$ ning eng kichik darajasi — $8$. Umumiy ko'paytuvchi $7y^8$.</li><li>Bo'linmalar: $6y^5$, $\ -7$, $\ 5y^9$.</li><li>$7y^8(6y^5 - 7 + 5y^9)$.</li></ol>`,
      a: String.raw`$7y^8(6y^5 - 7 + 5y^9)$` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $2a(x + y) - 3b(x + y)$.`,
      steps: String.raw`<ol class="steps"><li>Ikkala hadda umumiy qavs $(x + y)$.</li><li>Qolgan ko'paytuvchilar: $2a$ va $-3b$.</li><li>$(x + y)(2a - 3b)$.</li></ol>`,
      a: String.raw`$(x + y)(2a - 3b)$` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $x(a - b) + y(b - a)$.`,
      steps: String.raw`<ol class="steps"><li>$b - a = -(a - b)$, shuning uchun $y(b - a) = -y(a - b)$.</li><li>$x(a - b) - y(a - b)$.</li><li>$(a - b)(x - y)$.</li></ol>`,
      a: String.raw`$(a - b)(x - y)$` },
    { q: String.raw`Guruhlash usuli bilan ajrating: $a^2b + ab^2 + 8a + 8b$.`,
      steps: String.raw`<ol class="steps"><li>Guruhlaymiz: $(a^2b + ab^2) + (8a + 8b)$.</li><li>$ab(a + b) + 8(a + b)$.</li><li>Umumiy qavs: $(a + b)(ab + 8)$.</li></ol>`,
      a: String.raw`$(a + b)(ab + 8)$` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $35x^2 + 21x - 10x - 6$.`,
      steps: String.raw`<ol class="steps"><li>$(35x^2 + 21x) + (-10x - 6)$.</li><li>Birinchisidan $7x$: $7x(5x + 3)$. Ikkinchisidan $-2$: $-2(5x + 3)$.</li><li>$(5x + 3)(7x - 2)$.</li></ol><p>Tekshiruv: $(5x + 3)(7x - 2) = 35x^2 - 10x + 21x - 6$.</p>`,
      a: String.raw`$(5x + 3)(7x - 2)$` },
    { q: String.raw`O'rta hadni ikkiga bo'lib ajrating: $x^2 + 9x + 20$.`,
      steps: String.raw`<ol class="steps"><li>Ko'paytmasi $20$, yig'indisi $9$ bo'lgan sonlar: $4$ va $5$.</li><li>$x^2 + 4x + 5x + 20 = x(x + 4) + 5(x + 4)$.</li><li>$(x + 4)(x + 5)$.</li></ol>`,
      a: String.raw`$(x + 4)(x + 5)$` },
    { q: String.raw`Tenglamani yeching: $x^2 + 8x = 0$.`,
      steps: String.raw`<ol class="steps"><li>$x(x + 8) = 0$.</li><li>$x = 0$ yoki $x + 8 = 0$, ya'ni $x = -8$.</li><li>Tekshiruv: $(-8)^2 + 8 \cdot (-8) = 64 - 64 = 0$.</li></ol>`,
      a: String.raw`$x = 0$ yoki $x = -8$` }
  ],
  homework: [
    { q: String.raw`Qulay usulda hisoblang: $25 \cdot 18 + 25 \cdot 42$.`, a: ["1500"], hint: String.raw`Umumiy ko'paytuvchi $25$ ni chiqaring.` },
    { q: String.raw`Qulay usulda hisoblang: $56 \cdot 49 - 56 \cdot 39$.`, a: ["560"] },
    { q: String.raw`Qulay usulda hisoblang: $84^2 + 84 \cdot 16$.`, a: ["8400"], hint: String.raw`$84^2 = 84 \cdot 84$.` },
    { q: String.raw`Qulay usulda hisoblang: $71 \cdot 33 - 33 \cdot 51$.`, a: ["660"] },
    { q: String.raw`Qulay usulda hisoblang: $79^2 + 79 \cdot 21$.`, a: ["7900"] },
    { q: String.raw`Qulay usulda hisoblang: $4{,}7 \cdot 3{,}6 + 4{,}7 \cdot 6{,}4$.`, a: ["47"] },
    { q: String.raw`$12x + 18y - 30$ ko'phad hadlari koeffitsiyentlarining EKUBini toping.`, a: ["6"] },
    { q: String.raw`$a^{10} + a^8 + a^6$ dan qavsdan tashqariga $a^k$ chiqariladi ($k$ — iloji boricha katta). $k$ ni toping.`, a: ["6"], hint: String.raw`Eng kichik daraja ko'rsatkichini oling.` },
    { q: String.raw`$8a^7b^9 - 12a^5b^{13} + 20a^8b^5$ ning eng katta umumiy ko'paytuvchisi $k\,a^p b^q$. $k$, $p$, $q$ ni shu tartibda nuqtali vergul (;) bilan yozing (masalan 2;3;1).`, a: ["4;5;5"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $7x - 7y$. Javobni masalan 3(a+b) ko'rinishida yozing.`, a: ["7(x-y)", "7*(x-y)", "(x-y)7", "(x-y)*7"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $5x - ax$. Javobni masalan x(2+a) ko'rinishida yozing.`, a: ["x(5-a)", "x*(5-a)", "(5-a)x", "(5-a)*x", "-x(a-5)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $2ab + 4bc$. Javobni masalan 3a(b+2c) ko'rinishida yozing.`, a: ["2b(a+2c)", "2b*(a+2c)", "(a+2c)2b", "(a+2c)*2b"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $a^2b + ab^2 - 2ab$. Javobni masalan ab(a-3) ko'rinishida yozing (daraja belgisi ^ kerak bo'lmaydi).`, a: ["ab(a+b-2)", "ab*(a+b-2)", "ab(b+a-2)", "(a+b-2)ab"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $8a^7 - 12a^5 + 30a^3$. Javobni masalan 2a^2(3a^4-a^2+5) ko'rinishida, darajalarni ^ bilan yozing.`, a: ["2a^3(4a^4-6a^2+15)", "2a^3*(4a^4-6a^2+15)", "(4a^4-6a^2+15)2a^3", "2*a^3*(4*a^4-6*a^2+15)"] },
    { q: String.raw`$12x^2y^4 - 6x^5y^3 = 6x^2y^3(2y - \ldots)$. Nuqtalar o'rniga nima yoziladi? (daraja belgisi ^)`, a: ["x^3", "x*x*x"] },
    { q: String.raw`$2a^6 + a^5 - a = a(2a^5 + a^4 - \ldots)$. Nuqtalar o'rniga qaysi son yoziladi?`, a: ["1"], hint: String.raw`$a : a = ?$` },
    { q: String.raw`$-4a^2 + 8a = -4a(a - \ldots)$. Nuqtalar o'rniga qaysi son yoziladi?`, a: ["2"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $x(a + b) + y(a + b)$. Javobni masalan (a+b)(x-y) ko'rinishida yozing.`, a: ["(a+b)(x+y)", "(x+y)(a+b)", "(b+a)(x+y)", "(x+y)(b+a)", "(a+b)(y+x)", "(y+x)(a+b)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $a(b + 3) - (b + 3)$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(b+3)(a-1)", "(a-1)(b+3)", "(3+b)(a-1)", "(a-1)(3+b)"], hint: String.raw`$-(b + 3) = -1 \cdot (b + 3)$.` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $3b(x - 7) + 4c(x - 7)$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(x-7)(3b+4c)", "(3b+4c)(x-7)", "(x-7)(4c+3b)", "(4c+3b)(x-7)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $x(a - 9) - y(9 - a)$. Javobni ikki qavs ko'paytmasi ko'rinishida, birinchi qavs $(a-9)$ bo'lsin.`, a: ["(a-9)(x+y)", "(a-9)(y+x)", "(x+y)(a-9)", "(y+x)(a-9)"], hint: String.raw`$-y(9 - a) = y(a - 9)$.` },
    { q: String.raw`Ko'paytuvchilarga ajrating: $3(x - y) - x + y$. Javobni masalan 5(a-b) ko'rinishida yozing.`, a: ["2(x-y)", "2*(x-y)", "(x-y)2", "(x-y)*2"] },
    { q: String.raw`Guruhlash usuli bilan ajrating: $ab + ac + 11b + 11c$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(b+c)(a+11)", "(a+11)(b+c)", "(c+b)(a+11)", "(a+11)(c+b)", "(b+c)(11+a)", "(11+a)(b+c)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $x^2 + 3x - 4x - 12$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(x+3)(x-4)", "(x-4)(x+3)", "(3+x)(x-4)", "(x-4)(3+x)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $6x^2 - 2x + 9x - 3$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(3x-1)(2x+3)", "(2x+3)(3x-1)", "(3x-1)(3+2x)", "(3+2x)(3x-1)"] },
    { q: String.raw`Ko'paytuvchilarga ajrating: $ab - 4b - ac + 4c$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(a-4)(b-c)", "(b-c)(a-4)"] },
    { q: String.raw`O'rta hadni ikkiga bo'lib ajrating: $x^2 + 7x + 10$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(x+2)(x+5)", "(x+5)(x+2)", "(2+x)(5+x)", "(5+x)(2+x)", "(x+2)(5+x)", "(x+5)(2+x)"] },
    { q: String.raw`Tenglamani yeching: $x^2 - 6x = 0$. Ildizlarni o'sish tartibida nuqtali vergul (;) bilan yozing.`, a: ["0;6"] },
    { q: String.raw`Tenglamani yeching: $x^2 = 9x$. Ildizlarni o'sish tartibida nuqtali vergul (;) bilan yozing.`, a: ["0;9"], hint: String.raw`Ikkala tomonni $x$ ga bo'lmang — $x^2 - 9x = 0$ deb yozing.` },
    { q: String.raw`Ifoda qiymatini toping: $ab + ac$, bunda $a = 7$, $b + c = 13$.`, a: ["91"] },
    { q: String.raw`Ifoda qiymatini toping: $x^2y + xy^2$, bunda $xy = 6$, $x + y = 5$.`, a: ["30"], hint: String.raw`$x^2y + xy^2 = xy(x + y)$.` },
    { q: String.raw`$5^{10} - 5^9 = 5^9 \cdot k$. $k$ ni toping.`, a: ["4"] },
    { q: String.raw`$2^{20} + 2^{19} + 2^{18} = 2^{18} \cdot k$. $k$ ni toping.`, a: ["7"] },
    { q: String.raw`Ikki to'g'ri to'rtburchakning eni bir xil — $12$ sm, bo'ylari $37$ sm va $63$ sm. Ikkalasining yuzlari yig'indisi necha kvadrat santimetr?`, a: ["1200"] },
    { q: String.raw`Bir daftar $2\,350$ so'm. Ali $48$ ta, Vali $52$ ta daftar oldi. Ular jami necha so'm to'ladi?`, a: ["235000"] },
    { q: String.raw`Bir kitob $14\,800$ so'm. Kutubxona birinchi kuni $27$ ta, ikkinchi kuni $23$ ta shunday kitob sotib oldi. Jami necha so'm sarflandi?`, a: ["740000"] },
    { q: String.raw`Uch sinfdagi har bir o'quvchiga $6$ tadan daftar berildi. Sinflarda $28$, $31$ va $41$ o'quvchi bor. Jami nechta daftar berildi?`, a: ["600"] },
    { q: String.raw`Novvoyxona birinchi oyda kuniga $125$ tadan $36$ kun, keyin yana kuniga $125$ tadan $64$ kun non yopdi. Jami nechta non yopildi?`, a: ["12500"] },
    { q: String.raw`Olmaning 1 kilogrammi $12\,500$ so'm. Bir xaridor $3{,}8$ kg, ikkinchisi $6{,}2$ kg olma oldi. Ular jami necha so'm to'lashdi?`, a: ["125000"] },
    { q: String.raw`To'g'ri to'rtburchak shaklidagi maydon perimetri $P = 2a + 2b$. Agar $a + b = 45$ metr bo'lsa, perimetr necha metr?`, a: ["90"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $x^2 + 5x$, bir tomoni $x$. Ikkinchi tomonini ifoda ko'rinishida yozing (masalan x+2).`, a: ["x+5", "5+x"] },
    { q: String.raw`To'g'ri to'rtburchakning yuzi $a^2 + 7a + 12$, bir tomoni $a + 3$. Ikkinchi tomonini ifoda ko'rinishida yozing (masalan a+1).`, a: ["a+4", "4+a"] },
    { q: String.raw`Bir son kvadrati shu sonning $12$ baravariga teng. Son noldan farqli bo'lsa, u qaysi son?`, a: ["12"], hint: String.raw`$x^2 = 12x \Rightarrow x(x - 12) = 0$.` },
    { q: String.raw`★ O'rta hadni ikkiga bo'lib ajrating: $x^2 + x - 12$. Javobni ikki qavs ko'paytmasi ko'rinishida yozing.`, a: ["(x+4)(x-3)", "(x-3)(x+4)", "(4+x)(x-3)", "(x-3)(4+x)"], hint: String.raw`Ko'paytmasi $-12$, yig'indisi $1$ bo'lgan sonlarni toping.` },
    { q: String.raw`★ Tenglamani yeching: $x(x - 2) + 5(x - 2) = 0$. Ildizlarni o'sish tartibida nuqtali vergul (;) bilan yozing.`, a: ["-5;2"] },
    { q: String.raw`★ Ifoda qiymatini qulay usulda toping: $a^3 - 2a^2 + 3a - 6$, bunda $a = 102$.`, a: ["1040700"], hint: String.raw`Guruhlang: $a^2(a - 2) + 3(a - 2)$.` },
    { q: String.raw`★ Natural son $x$ uchun $x(x + 3) = 70$. $x$ ni toping.`, a: ["7"], hint: String.raw`$70$ ni farqi $3$ bo'lgan ikki natural sonning ko'paytmasi ko'rinishida yozing.` }
  ],
  test: [
    { q: String.raw`$6x + 6y$ ni ko'paytuvchilarga ajrating.`, o: [String.raw`$6(x + y)$`, String.raw`$6xy$`, String.raw`$12(x + y)$`, String.raw`$6(x + 6y)$`], c: 0, e: String.raw`Umumiy ko'paytuvchi $6$: $6x + 6y = 6(x + y)$. Tekshiruv: qavsni ochsak, $6x + 6y$.` },
    { q: String.raw`$47 \cdot 23 + 47 \cdot 77$ ni hisoblang.`, o: [String.raw`$470$`, String.raw`$3\,619$`, String.raw`$4\,700$`, String.raw`$47\,000$`], c: 2, e: String.raw`$47 \cdot (23 + 77) = 47 \cdot 100 = 4\,700$.` },
    { q: String.raw`$a^5 + a^3$ ko'phadning harfli umumiy ko'paytuvchisi (eng katta) qaysi?`, o: [String.raw`$a^5$`, String.raw`$a^8$`, String.raw`$a^2$`, String.raw`$a^3$`], c: 3, e: String.raw`Eng kichik daraja olinadi: $a^5 + a^3 = a^3(a^2 + 1)$.` },
    { q: String.raw`$12x^3y - 18x^2y^2$ ni to'liq (eng katta umumiy ko'paytuvchini chiqarib) ajrating.`, o: [String.raw`$3x^2y(4x - 6y)$`, String.raw`$6x^2y(2x - 3y)$`, String.raw`$6xy(2x^2 - 3xy)$`, String.raw`$6x^2y(2x - 18y)$`], c: 1, e: String.raw`$\text{EKUB}(12;\ 18) = 6$, $x$ ning eng kichik darajasi $2$, $y$ niki $1$. $6x^2y(2x - 3y)$. Boshqa ikki variant ham to'g'ri tenglik, lekin ularda qavs ichida yana umumiy ko'paytuvchi qolgan.` },
    { q: String.raw`$4x^2 - x$ ni ko'paytuvchilarga ajrating.`, o: [String.raw`$x(4x)$`, String.raw`$4x(x - 1)$`, String.raw`$x(4x - 1)$`, String.raw`$x^2(4 - x)$`], c: 2, e: String.raw`$x : x = 1$, uni tashlab bo'lmaydi: $4x^2 - x = x(4x - 1)$.` },
    { q: String.raw`$x(y - 3) + 2(3 - y)$ ni ko'paytuvchilarga ajrating.`, o: [String.raw`$(y - 3)(x + 2)$`, String.raw`$(3 - y)(x + 2)$`, String.raw`$(y - 3)(2 - x)$`, String.raw`$(y - 3)(x - 2)$`], c: 3, e: String.raw`$2(3 - y) = -2(y - 3)$, demak $x(y - 3) - 2(y - 3) = (y - 3)(x - 2)$.` },
    { q: String.raw`$ax + ay + 3x + 3y$ ni guruhlash usuli bilan ajrating.`, o: [String.raw`$(x + y)(a + 3)$`, String.raw`$(a + x)(y + 3)$`, String.raw`$(x + 3)(a + y)$`, String.raw`$(x + y)(a + 3y)$`], c: 0, e: String.raw`$a(x + y) + 3(x + y) = (x + y)(a + 3)$.` },
    { q: String.raw`$x^2 + 5x + 6$ ni ko'paytuvchilarga ajrating.`, o: [String.raw`$(x + 1)(x + 6)$`, String.raw`$(x + 2)(x + 3)$`, String.raw`$(x - 2)(x - 3)$`, String.raw`$(x + 5)(x + 1)$`], c: 1, e: String.raw`Ko'paytmasi $6$, yig'indisi $5$: $2$ va $3$. $x^2 + 2x + 3x + 6 = (x + 2)(x + 3)$.` },
    { q: String.raw`Ikki to'g'ri to'rtburchakning eni $8{,}5$ sm, bo'ylari $13{,}4$ sm va $6{,}6$ sm. Yuzlari yig'indisini toping.`, o: [String.raw`$85$ sm²`, String.raw`$1\,700$ sm²`, String.raw`$17$ sm²`, String.raw`$170$ sm²`], c: 3, e: String.raw`$8{,}5 \cdot 13{,}4 + 8{,}5 \cdot 6{,}6 = 8{,}5 \cdot 20 = 170$ sm².` },
    { q: String.raw`Bir sonning kvadrati shu sonning $7$ baravariga teng, son noldan farqli. Bu qaysi son?`, o: [String.raw`$49$`, String.raw`$7$`, String.raw`$14$`, String.raw`$0$`], c: 1, e: String.raw`$x^2 = 7x \Rightarrow x(x - 7) = 0 \Rightarrow x = 0$ yoki $x = 7$. Son noldan farqli, demak $7$.` }
  ],
  sources: [
    String.raw`Algebra darsligi (A7) — "Ko'phadni ko'paytuvchilarga ajratish" mavzusi: umumiy ko'paytuvchini qavsdan tashqariga chiqarish va guruhlash usuli, 52–55-betlar.`,
    String.raw`Matematika darsligi (M7), 114-bet — "Ko'paytuvchilarga ajratish" mavzusi.`,
    String.raw`Evklid. "Negizlar" (Elementlar), II kitob, 1-jumla — taqsimot xossasining geometrik isboti.`,
    String.raw`Sh. A. Alimov va boshq. "Algebra" darsligi — "Ko'phadni ko'paytuvchilarga ajratish" bo'limi.`
  ]
};
