// 44-dars: Ifodalarni soddalashtirish
export default {
  n: 44,
  title: "Ifodalarni soddalashtirish",
  book: "M6-1, 10; M7, 100",
  goals: [
    "Bu darsdan keyin siz ifodaning hadlarini, ularning son ko'paytuvchisini va harfiy qismini ajrata olasiz.",
    "Bu darsdan keyin siz o'xshash hadlarni taniy olasiz va ularni qo'shib-ayirib ixchamlay olasiz: $3a + 5a = 8a$.",
    "Bu darsdan keyin siz harfli va sonli hadlar aralash kelgan ifodani guruhlab soddalashtira olasiz: $5x + 3 - 2x + 2 = 3x + 5$.",
    "Bu darsdan keyin siz ko'paytirish va bo'lishli ifodalarni soddalashtira olasiz: $3 \cdot 4a = 12a$, $12x : 4 = 3x$.",
    "Bu darsdan keyin siz hayotiy masala (perimetr, yosh, pul) uchun ifoda tuzib, uni soddalashtirib, qiymatini topa olasiz."
  ],
  theory: String.raw`
<h3>Soddalashtirish — ifodani qisqaroq, lekin teng ko'rinishga keltirish</h3>
<p>Oldingi darsda biz noma'lum yoki o'zgaruvchan sonni <b>harf</b> bilan belgilashni va harfli (algebraik) ifodalar yozishni o'rgandik. Endi navbatdagi qadam: uzun, "chalkash" ifodani qisqa va tushunarli ko'rinishga keltirish. Bu ish <b>ifodani soddalashtirish</b> deyiladi.</p>
<p>Bir misoldan boshlaylik. Jamilada 6 quti qisqich, Davronda esa 3 quti qisqich bor. Har bir qutida bir xil miqdorda — $y$ tadan qisqich bor (qutini ochib sanamadik, shuning uchun sonni harf bilan belgiladik).</p>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="6 ta ko'k va 3 ta qizil quti, har birida y ta qisqich"><rect x="10" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><rect x="58" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><rect x="106" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><rect x="154" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><rect x="202" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><rect x="250" y="50" width="40" height="40" rx="6" fill="var(--blue2)"/><text x="30" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="78" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="126" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="174" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="222" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="270" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="312" y="78" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle">+</text><rect x="334" y="50" width="40" height="40" rx="6" fill="var(--red)"/><rect x="382" y="50" width="40" height="40" rx="6" fill="var(--red)"/><rect x="430" y="50" width="40" height="40" rx="6" fill="var(--red)"/><text x="354" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="402" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="450" y="77" fill="#fff" font-size="20" font-weight="800" text-anchor="middle">y</text><text x="492" y="78" fill="currentColor" font-size="26" font-weight="800" text-anchor="middle">=</text><text x="530" y="79" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">9y</text><text x="150" y="125" fill="var(--blue2)" font-size="18" font-weight="800" text-anchor="middle">Jamila: 6y</text><text x="402" y="125" fill="var(--red)" font-size="18" font-weight="800" text-anchor="middle">Davron: 3y</text><text x="280" y="158" fill="currentColor" font-size="16" text-anchor="middle">Har bir quti — y ta qisqich</text></svg><figcaption>6 quti va 3 quti — jami 9 quti. Har birida $y$ tadan qisqich: $6y + 3y = 9y$.</figcaption></figure>
<p>Jamilada $6 \cdot y = 6y$ ta, Davronda $3 \cdot y = 3y$ ta qisqich bor. Jami: $6y + 3y$. Lekin buni boshqacha ham sanash mumkin: ikkalasida birgalikda $6 + 3 = 9$ quti bor, demak jami $9y$ ta qisqich. Shunday qilib,</p>
<p>$$6y + 3y = 9y.$$</p>
<p>Endi ular 4 quti qisqichni Ravshanga berdi deylik. Ularda $9y - 4y$ ta qisqich qoldi. 9 qutidan 4 qutini olsak, 5 quti qoladi: $9y - 4y = 5y$.</p>
<p>Ko'rdingizmi: $6y + 3y$ ifodasi $9y$ ga, $9y - 4y$ esa $5y$ ga "aylandi". Ifoda qisqardi, lekin ma'nosi o'zgarmadi — $y$ qanday son bo'lmasin (har bir qutida 10 ta, 25 ta yoki 100 ta qisqich bo'lsin), ikkala yozuv ham bir xil sonni beradi.</p>
<div class="box def"><b>Ta'rif.</b> Ifodani <b>soddalashtirish</b> — uni harflarning istalgan qiymatida qiymati o'zgarmaydigan, lekin qisqaroq va qulayroq ko'rinishga keltirish. Masalan, $6y + 3y$ ni soddalashtirsak, $9y$ hosil bo'ladi.</div>
<p>Nima uchun soddalashtiramiz? Birinchidan, qisqa ifodaning qiymatini hisoblash ancha oson. Ikkinchidan, keyingi darslarda tenglama yechamiz — u yerda birinchi ish har doim ifodani soddalashtirish bo'ladi. Uchinchidan, soddalashtirilgan ifoda masalaning mohiyatini aniq ko'rsatadi: "$9y$" deganda darhol "9 quti" ko'z oldimizga keladi.</p>

<h3>Had — ifodaning plyus va minus bilan ajratilgan bo'lagi</h3>
<p>Soddalashtirishni o'rganishdan oldin ifodaning "qismlari" bilan tanishamiz. $5x - 3y + 7$ ifodasini olaylik. U plyus va minus belgilari bilan uch bo'lakka ajraladi: $5x$, $-3y$ va $7$. Bu bo'laklar ifodaning <b>hadlari</b> deyiladi.</p>
<div class="box def"><b>Ta'rif.</b> Ifodaning qo'shish va ayirish belgilari bilan ajratilgan har bir bo'lagi <b>had</b> deyiladi. Hadning oldidagi ishora (plyus yoki minus) shu hadga tegishli.</div>
<p>Juda muhim: <b>minus belgisi o'zidan keyingi hadga "yopishib" yuradi.</b> $5x - 3y + 7$ ifodasining ikkinchi hadi $3y$ emas, balki $-3y$. Buni manfiy sonlar mavzusidan bilamiz: ayirish — manfiy sonni qo'shish bilan bir xil, ya'ni $5x - 3y + 7 = 5x + (-3y) + 7$.</p>
<p>Har bir harfli had ikki qismdan iborat: <b>son ko'paytuvchi</b> va <b>harfiy qism</b>. $5x$ hadida son ko'paytuvchi $5$, harfiy qism $x$. Son ko'paytuvchini <b>koeffitsiyent</b> ham deyiladi (bu so'z bilan keyingi darslarda yanada yaqinroq tanishamiz). Son ko'paytuvchi doimo harfdan <b>oldin</b> yoziladi: $x \cdot 5$ emas, $5x$ deb yozamiz. Son bilan harf orasidagi ko'paytirish belgisi esa odatda yozilmaydi: $5 \cdot x = 5x$.</p>
<table class="tbl"><tr><th>Had</th><th>Son ko'paytuvchi</th><th>Harfiy qism</th><th>Izoh</th></tr><tr><td>$5x$</td><td>$5$</td><td>$x$</td><td>$5x = 5 \cdot x$</td></tr><tr><td>$-3y$</td><td>$-3$</td><td>$y$</td><td>minus hadga tegishli</td></tr><tr><td>$x$</td><td>$1$</td><td>$x$</td><td>$x = 1 \cdot x$, 1 yozilmaydi</td></tr><tr><td>$-a$</td><td>$-1$</td><td>$a$</td><td>$-a = -1 \cdot a$</td></tr><tr><td>$4ab$</td><td>$4$</td><td>$ab$</td><td>$4ab = 4 \cdot a \cdot b$</td></tr><tr><td>$7$</td><td>$7$</td><td>yo'q</td><td>harfsiz had — oddiy son</td></tr></table>
<div class="box tip"><b>Eslab qoling.</b> Yolg'iz turgan $x$ — bu $1x$, ya'ni "bitta $x$". Yolg'iz $-x$ esa $-1x$. Son ko'paytuvchi 1 bo'lsa, uni yozmaymiz, lekin hisoblashda unutmaymiz!</div>

<h3>O'xshash hadlar — harfiy qismi bir xil bo'lgan hadlar</h3>
<p>Qisqichlar misolida biz $6y$ va $3y$ ni qo'sha oldik, chunki ikkalasi ham "$y$ lar" edi — bir xil qutilar. Lekin 6 quti qisqich va 3 quti qalamni "9 quti nimadir" deb bitta son bilan yozib bo'lmaydi. Matematikada ham xuddi shunday: faqat <b>bir xil turdagi</b> hadlarni birlashtirish mumkin.</p>
<div class="box def"><b>Ta'rif.</b> Harfiy qismi bir xil bo'lgan hadlar <b>o'xshash hadlar</b> deyiladi. Harfsiz hadlar (oddiy sonlar) ham o'zaro o'xshash hadlardir.</div>
<p>O'xshash hadlarni aniqlashda <b>faqat harfiy qismga qaraymiz</b>: son ko'paytuvchi qanday bo'lishi (katta, kichik, manfiy, kasr) muhim emas.</p>
<table class="tbl"><tr><th>Hadlar</th><th>O'xshashmi?</th><th>Nega</th></tr><tr><td>$3a$ va $-7a$</td><td>ha</td><td>ikkalasida ham harfiy qism $a$</td></tr><tr><td>$x$ va $12x$</td><td>ha</td><td>$x = 1x$, harfiy qism $x$</td></tr><tr><td>$5$ va $-8$</td><td>ha</td><td>ikkalasi ham harfsiz son</td></tr><tr><td>$2ab$ va $5ba$</td><td>ha</td><td>$ba = ab$ (ko'paytuvchilar o'rnini almashtirish mumkin)</td></tr><tr><td>$4x$ va $4y$</td><td>yo'q</td><td>harflar har xil; son bir xil bo'lsa ham o'xshash emas</td></tr><tr><td>$3a$ va $3$</td><td>yo'q</td><td>birida harf bor, birida yo'q</td></tr><tr><td>$x$ va $x^2$</td><td>yo'q</td><td>$x^2 = x \cdot x$ — boshqa harfiy qism</td></tr><tr><td>$ab$ va $a$</td><td>yo'q</td><td>harfiy qismlar har xil</td></tr></table>
<div class="box ex"><b>1-misol.</b> $4x - 2y + 7 - x + 9y - 3$ ifodasidagi o'xshash hadlarni guruhlarga ajrating.<ol class="steps"><li>Hadlarni ishorasi bilan yozib chiqamiz: $4x$, $-2y$, $7$, $-x$, $9y$, $-3$.</li><li>$x$ li hadlar: $4x$ va $-x$.</li><li>$y$ li hadlar: $-2y$ va $9y$.</li><li>Harfsiz hadlar (sonlar): $7$ va $-3$.</li></ol><p><b>Javob:</b> uch guruh: $\{4x;\ -x\}$, $\{-2y;\ 9y\}$, $\{7;\ -3\}$.</p></div>
<p>Qulay usul: daftarda har bir guruhni o'z belgisi bilan belgilang — $x$ li hadlarning tagiga bitta chiziq, $y$ li hadlarning tagiga ikkita chiziq, sonlarni esa doiraga oling. Shunda birorta had ham "yo'qolib" qolmaydi.</p>

<h3>O'xshash hadlarni qo'shish va ayirish: sonlar bilan ishlaymiz, harf o'zgarmaydi</h3>
<p>Nega $3a + 5a = 8a$? Chunki $3a$ — bu $a + a + a$, $5a$ esa $a + a + a + a + a$. Hammasini birga sanasak, sakkizta $a$ chiqadi:</p>
<p>$$3a + 5a = (a + a + a) + (a + a + a + a + a) = 8a.$$</p>
<p>Boshqacha qilib aytganda, $3a + 5a = (3 + 5) \cdot a = 8a$. Bu yerda biz son ko'paytuvchilarni qo'shdik, harfiy qism esa o'zgarmay qoldi. Ayirishda ham xuddi shunday: $9y - 4y = (9 - 4) \cdot y = 5y$.</p>
<div class="box rule"><b>Qoida.</b> O'xshash hadlarni qo'shish (ayirish) uchun ularning son ko'paytuvchilarini qo'shish (ayirish) va natijani o'sha harfiy qismga ko'paytirish kerak. Bu ish <b>o'xshash hadlarni ixchamlash</b> deyiladi.</div>
<p>Buni ko'rgazmali qilish uchun <b>algebraik plitkalardan</b> foydalanamiz: uzun to'rtburchak (tayoqcha) bitta $x$ ni, kichik kvadratcha esa $1$ ni bildiradi. Ifodani plitkalar bilan yotqizib, keyin bir xil plitkalarni bir joyga surib qo'ysak, soddalashtirilgan ifoda o'z-o'zidan ko'rinadi.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Algebraik plitkalar: 2x+3 va x+1 qo'shilib 3x+4 bo'ladi"><rect x="20" y="40" width="24" height="96" rx="4" fill="var(--blue2)"/><rect x="52" y="40" width="24" height="96" rx="4" fill="var(--blue2)"/><rect x="88" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="118" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="148" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><text x="96" y="172" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">2x + 3</text><text x="196" y="100" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">+</text><rect x="220" y="40" width="24" height="96" rx="4" fill="var(--red)"/><rect x="254" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><text x="249" y="172" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">x + 1</text><text x="306" y="100" fill="currentColor" font-size="28" font-weight="800" text-anchor="middle">=</text><rect x="330" y="40" width="24" height="96" rx="4" fill="var(--blue2)"/><rect x="362" y="40" width="24" height="96" rx="4" fill="var(--blue2)"/><rect x="394" y="40" width="24" height="96" rx="4" fill="var(--red)"/><rect x="430" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="460" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="490" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="520" y="112" width="24" height="24" rx="3" fill="var(--soft)" stroke="var(--red)" stroke-width="2"/><text x="437" y="172" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">3x + 4</text><text x="300" y="210" fill="currentColor" font-size="15" text-anchor="middle">tayoqcha = x,  kvadratcha = 1</text></svg><figcaption>Tayoqchalar tayoqchalar bilan, kvadratchalar kvadratchalar bilan birlashadi: $(2x + 3) + (x + 1) = 3x + 4$.</figcaption></figure>
<div class="box ex"><b>2-misol.</b> $7x + 4x - 2x$ ni soddalashtiring.<ol class="steps"><li>Uchala had ham o'xshash (harfiy qismi $x$).</li><li>Son ko'paytuvchilar bilan amal bajaramiz: $7 + 4 - 2 = 9$.</li><li>Harfiy qismni o'zgartirmay yozamiz: $9x$.</li></ol><p><b>Javob:</b> $9x$.</p></div>
<div class="box ex"><b>3-misol.</b> $5x - x + 3x$ ni soddalashtiring.<ol class="steps"><li>$-x$ hadining son ko'paytuvchisi $-1$ ekanini eslaymiz.</li><li>$5 - 1 + 3 = 7$.</li><li>Natija: $7x$.</li></ol><p><b>Javob:</b> $7x$. (Kitobdagi misol: $5q - q + 3q = 4q + 3q = 7q$ — harf boshqa, usul aynan shu.)</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $3a + 5a = 8a^2$ yoki $3a + 5a = 8aa$ deb yozish. Qo'shganda harf "ko'paymaydi"! Uchta olma va beshta olma — sakkizta olma, "sakkizta olma-olma" emas.</div>

<h3>Turli hadlar aralash bo'lsa: guruhlab, har bir guruhni alohida ixchamlaymiz</h3>
<p>Ko'pincha ifodada har xil turdagi hadlar aralash keladi: harfli hadlar ham, sonlar ham, ba'zan ikki xil harf ham. Bunday ifodani soddalashtirish uchun quyidagi tartibda ishlaymiz.</p>
<div class="box rule"><b>Qoida.</b> Ifodani soddalashtirish tartibi:<ol><li>Har bir hadni <b>o'z ishorasi bilan</b> aniqlang.</li><li>O'xshash hadlarni yonma-yon yozing — had joyini almashtirganda ishorasi u bilan birga ko'chadi.</li><li>Har bir guruhdagi hadlarni ixchamlang.</li><li>Javobni yozing: odatda avval harfli hadlar (alifbo tartibida), oxirida son.</li></ol></div>
<p>Hadlarning o'rnini almashtirish mumkinligi qo'shishning o'rin almashtirish qonunidan kelib chiqadi: $5x + 3 + (-2x) + 2 = 5x + (-2x) + 3 + 2$. Asosiysi — har bir had o'z ishorasi bilan ko'chsin.</p>
<div class="box ex"><b>4-misol.</b> $5x + 3 - 2x + 2$ ni soddalashtiring.<ol class="steps"><li>Hadlar: $5x$, $3$, $-2x$, $2$.</li><li>O'xshashlarini yonma-yon yozamiz: $5x - 2x + 3 + 2$.</li><li>$x$ lar: $5x - 2x = 3x$. Sonlar: $3 + 2 = 5$.</li></ol><p><b>Javob:</b> $3x + 5$.</p></div>
<div class="box ex"><b>5-misol.</b> $8b + 4 - 3b - 1$ ni soddalashtiring.<ol class="steps"><li>Guruhlaymiz: $8b - 3b + 4 - 1$ ($-3b$ va $-1$ minuslari bilan ko'chdi).</li><li>$8b - 3b = 5b$, $4 - 1 = 3$.</li></ol><p><b>Javob:</b> $5b + 3$.</p></div>
<div class="box ex"><b>6-misol.</b> $4a + 3b - a + 5b - 6$ ni soddalashtiring.<ol class="steps"><li>$a$ lar: $4a - a = 3a$.</li><li>$b$ lar: $3b + 5b = 8b$.</li><li>Son: $-6$ (unga o'xshash had yo'q — o'zgarmay qoladi).</li></ol><p><b>Javob:</b> $3a + 8b - 6$.</p></div>
<p>E'tibor bering: $3a + 8b - 6$ ni bundan ortiq soddalashtirib bo'lmaydi. Unda uch xil had qoldi va ular o'zaro o'xshash emas. "$3a + 8b - 6 = 5ab$" kabi yozuvlar — qo'pol xato.</p>
<div class="box ex"><b>7-misol.</b> $y + 14 - y + 8 + y$ ni soddalashtiring.<ol class="steps"><li>$y$ lar: $y - y + y$, son ko'paytuvchilari $1 - 1 + 1 = 1$, ya'ni $1y = y$.</li><li>Sonlar: $14 + 8 = 22$.</li></ol><p><b>Javob:</b> $y + 22$.</p></div>

<h3>Natija manfiy yoki nol bo'lishi mumkin</h3>
<p>Son ko'paytuvchilar bilan amal bajarganda manfiy sonlar ustidagi amallar qoidalari ishlaydi (ularni oldingi bosqichda o'rgangansiz). Shuning uchun natija manfiy son ko'paytuvchili had yoki hatto nol bo'lishi mumkin.</p>
<ul><li>$2x - 7x = (2 - 7)x = -5x$;</li><li>$-3a + 8a - a = (-3 + 8 - 1)a = 4a$;</li><li>$6y - 6y = 0 \cdot y = 0$;</li><li>$-x - x = (-1 - 1)x = -2x$.</li></ul>
<p>Plitkalarda manfiy hadni boshqa rangdagi plitka bilan tasvirlash mumkin. Bitta musbat $x$ va bitta manfiy $x$ birga <b>nol juftlik</b> hosil qiladi: $x + (-x) = 0$. Nol juftliklarni olib tashlaganda qolgan plitkalar javobni beradi.</p>
<div class="box ex"><b>8-misol.</b> $3x - 8 - 5x + 8$ ni soddalashtiring.<ol class="steps"><li>$x$ lar: $3x - 5x = -2x$.</li><li>Sonlar: $-8 + 8 = 0$ — ular bir-birini yo'qotdi.</li><li>$-2x + 0 = -2x$.</li></ol><p><b>Javob:</b> $-2x$.</p></div>
<div class="box ex"><b>9-misol.</b> $4x - 7 - 2x$ ni soddalashtiring.<ol class="steps"><li>$4x - 2x = 2x$.</li><li>$-7$ ga o'xshash had yo'q.</li></ol><p><b>Javob:</b> $2x - 7$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Javob manfiy had bilan boshlansa, uni o'sha holda qoldirish mumkin: $-5x + 3$. Xohlasangiz, $3 - 5x$ deb ham yozasiz — bu bir xil ifoda, faqat hadlar o'rni almashgan.</div>

<h3>Ko'paytirish va bo'lishda: sonlar sonlar bilan, harflar harflar bilan</h3>
<p>Qo'shish va ayirishdan tashqari, ifodada ko'paytirish va bo'lish ham uchraydi. Bu yerda boshqa qoida ishlaydi: ko'paytuvchilarning o'rnini almashtirish va ularni guruhlash mumkin, shuning uchun <b>sonlarni o'zaro, harflarni o'zaro</b> ko'paytiramiz.</p>
<ul><li>$3 \cdot 4a = 3 \cdot 4 \cdot a = 12a$;</li><li>$a \cdot 5 = 5a$ (son oldinga yoziladi);</li><li>$2x \cdot 7 = 14x$;</li><li>$2a \cdot 5b = 2 \cdot 5 \cdot a \cdot b = 10ab$;</li><li>$x \cdot x = x^2$ ("$x$ kvadrat"), $3x \cdot 2x = 6x^2$.</li></ul>
<p>Bo'lishda son ko'paytuvchini songa bo'lamiz, harfiy qism esa o'zgarmaydi: $12x : 4 = 3x$, chunki 12 ta $x$ ni 4 ta teng guruhga bo'lsak, har bir guruhga 3 tadan $x$ tushadi. Xuddi shunday, $18ab : 3 = 6ab$, $24y : 6 = 4y$.</p>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="Yuza modeli: 2a ga 5b to'g'ri to'rtburchak 10 ta ab katakchadan iborat"><rect x="60" y="50" width="400" height="160" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><line x1="140" y1="50" x2="140" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="220" y1="50" x2="220" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="50" x2="300" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="380" y1="50" x2="380" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="130" x2="460" y2="130" stroke="currentColor" stroke-width="1.5"/><text x="100" y="96" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="180" y="96" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="260" y="96" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="340" y="96" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="420" y="96" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="100" y="176" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="180" y="176" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="260" y="176" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="340" y="176" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="420" y="176" fill="currentColor" font-size="20" font-weight="800" text-anchor="middle">ab</text><text x="260" y="36" fill="var(--blue2)" font-size="20" font-weight="800" text-anchor="middle">5b</text><text x="34" y="136" fill="var(--red)" font-size="20" font-weight="800" text-anchor="middle">2a</text><text x="260" y="240" fill="currentColor" font-size="16" text-anchor="middle">yuza: 2a · 5b = 10ab</text></svg><figcaption>Tomonlari $2a$ va $5b$ bo'lgan to'g'ri to'rtburchak $2 \cdot 5 = 10$ ta $a \times b$ katakchaga bo'linadi: $2a \cdot 5b = 10ab$.</figcaption></figure>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> $3 \cdot 4a$ ni "$34a$" yoki "$7a$" deb yozish. $3 \cdot 4a$ — bu uch marta $4a$, ya'ni $4a + 4a + 4a = 12a$. Yana bir xato: $x + x = x^2$. Yo'q! $x + x = 2x$ (ikkita $x$), $x \cdot x = x^2$ esa ko'paytma.</div>
<p>Shuni ham yodda tuting: $x$ va $x^2$ — o'xshash hadlar <b>emas</b>. Plitkalarda $x^2$ katta kvadrat (tomoni $x$), $x$ esa ingichka tayoqcha bilan tasvirlanadi — ularni bitta plitkaga birlashtirib bo'lmaydi. Shuning uchun $x^2 + 3x$ ni bundan ortiq soddalashtirib bo'lmaydi.</p>

<h3>Tekshirish: soddalashtirishdan oldin va keyin qiymat bir xil</h3>
<p>Soddalashtirish to'g'ri bajarilganini tekshirishning oson yo'li bor. Ta'rifga ko'ra, soddalashtirilgan ifoda harfning <b>istalgan</b> qiymatida dastlabki ifoda bilan bir xil qiymat beradi. Demak, harf o'rniga biror sonni qo'yib, ikkala ifodani hisoblaymiz.</p>
<div class="box ex"><b>10-misol.</b> $5x + 3 - 2x + 2 = 3x + 5$ to'g'rimi? $x = 2$ da tekshiring.<ol class="steps"><li>Dastlabki ifoda: $5 \cdot 2 + 3 - 2 \cdot 2 + 2 = 10 + 3 - 4 + 2 = 11$.</li><li>Soddalashtirilgan: $3 \cdot 2 + 5 = 6 + 5 = 11$.</li><li>Qiymatlar teng — soddalashtirish to'g'ri.</li></ol><p><b>Javob:</b> to'g'ri, ikkalasi ham $11$ ga teng.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Tekshirish uchun $0$, $1$ yoki $2$ ni emas, $3$ kabi sonni tanlang. Ba'zi xatolar "qulay" sonlarda yashirinib qoladi: $x = 1$ da $x^2 = x$ ($1 = 1$), $x = 2$ da esa $x + x = x \cdot x$ ($4 = 4$). Bunday qiymatlarda "$x + x = x^2$" xatosi sezilmaydi, $x = 3$ da esa darhol ko'rinadi: $3 + 3 = 6$, lekin $3^2 = 9$.</div>
<p>Soddalashtirish qiymat hisoblashni ham osonlashtiradi. $7a - 4 + 2a - 3a + 10$ ning $a = 5$ dagi qiymatini topish kerak bo'lsa, avval soddalashtiramiz: $6a + 6$, keyin $6 \cdot 5 + 6 = 36$. Beshta had o'rniga ikkita had bilan ishladik.</p>

<h3>Hayotda: perimetr, yosh va pul masalalari</h3>
<p>Soddalashtirish ko'pincha masala shartidan ifoda tuzganimizda kerak bo'ladi. Avval har bir miqdorni harf orqali yozamiz, keyin ularni qo'shib, hosil bo'lgan ifodani soddalashtiramiz.</p>
<div class="box ex"><b>11-misol.</b> To'g'ri to'rtburchakning eni $x$ sm, bo'yi esa $2x + 3$ sm. Perimetrini ifoda ko'rinishida yozing va $x = 4$ da hisoblang.<ol class="steps"><li>Perimetr — to'rtta tomon yig'indisi: $x + (2x + 3) + x + (2x + 3)$.</li><li>$x$ lar: $x + 2x + x + 2x = 6x$; sonlar: $3 + 3 = 6$.</li><li>$P = 6x + 6$.</li><li>$x = 4$ da: $6 \cdot 4 + 6 = 30$ sm.</li></ol><p><b>Javob:</b> $P = 6x + 6$; $x = 4$ da $30$ sm.</p></div>
<div class="box ex"><b>12-misol.</b> Nodira $x$ yoshda. Opasi undan 3 yosh katta, onasi esa Nodiradan 3 marta katta. Uchalasining yoshlari yig'indisini ifoda ko'rinishida yozing. Nodira 11 yoshda bo'lsa, yig'indi qancha?<ol class="steps"><li>Nodira: $x$; opasi: $x + 3$; onasi: $3x$.</li><li>Yig'indi: $x + x + 3 + 3x = 5x + 3$.</li><li>$x = 11$ da: $5 \cdot 11 + 3 = 58$.</li></ol><p><b>Javob:</b> $5x + 3$; $58$ yosh.</p></div>
<div class="box fact"><b>Hayotda.</b> Do'kon kassasi ham "o'xshash hadlarni ixchamlaydi": siz 3 ta non, 2 ta sut va yana 2 ta non olsangiz, chekda "non — 5 ta, sut — 2 ta" deb yoziladi. Narxlar $x$ (non) va $y$ (sut) bo'lsa, to'lov $3x + 2y + 2x = 5x + 2y$ so'm.</div>
<div class="box fact"><b>Tarixdan.</b> Noma'lum va berilgan miqdorlarni harflar bilan belgilashni XVI asr oxirida fransuz matematigi <b>Fransua Viyet</b> (1540–1603) tizimli qo'llay boshlagan. Bugungi kundagi odatimiz — noma'lumlarni $x$, $y$, $z$ bilan, ma'lum sonlarni esa $a$, $b$, $c$ bilan belgilash — <b>Rene Dekart</b>ning 1637-yilda chop etilgan "Geometriya" asaridan keng tarqalgan. Undan oldin olimlar ifodalarni so'zlar bilan yozishgan va bitta misol bir necha qatorni egallagan.</div>

<h3>Ko'p uchraydigan xatolar va ulardan qochish</h3>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'xshash bo'lmagan hadlarni qo'shish: $3a + 2b = 5ab$ ✗, $5x + 3 = 8x$ ✗. Bu ifodalarni soddalashtirib bo'lmaydi — ular shundayligicha qoladi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Ishorani yo'qotish: $8b + 4 - 3b - 1$ da $-1$ ni "$+1$" deb olish va $5b + 5$ hosil qilish. Har bir had o'z ishorasi bilan ko'chadi: to'g'ri javob $5b + 3$.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Yolg'iz harfning son ko'paytuvchisini unutish: $7a - a = 7$ ✗. Aslida $7a - 1a = 6a$. Xuddi shunday, $x + x = 2x$, "$x$" emas.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Qo'shish va ko'paytirishni aralashtirish: $2x + 3x = 6x$ ✗ (to'g'ri: $5x$), $2x \cdot 3 = 5x$ ✗ (to'g'ri: $6x$).</div>
<p>Bu xatolarning hammasini oldingi bo'limdagi tekshirish usuli ushlaydi: harf o'rniga 3 kabi sonni qo'yib ko'ring — qiymatlar teng chiqmasa, qayerdadir xato bor.</p>

<h3>Xulosa</h3>
<ul>
<li>Ifodani <b>soddalashtirish</b> — uni harflarning istalgan qiymatida teng, lekin qisqaroq ko'rinishga keltirish.</li>
<li><b>Had</b> — ifodaning plyus va minus bilan ajratilgan bo'lagi; ishora hadga tegishli.</li>
<li>Harfli had = son ko'paytuvchi × harfiy qism; $x = 1x$, $-x = -1x$.</li>
<li><b>O'xshash hadlar</b> — harfiy qismi bir xil hadlar; sonlar ham o'zaro o'xshash. $x$ va $x^2$, $x$ va $y$ — o'xshash emas.</li>
<li>O'xshash hadlarni ixchamlash: son ko'paytuvchilarni qo'shamiz (ayiramiz), harfiy qism o'zgarmaydi: $3a + 5a = 8a$.</li>
<li>Aralash ifoda: guruhlaymiz (ishora bilan!), har guruhni ixchamlaymiz: $5x + 3 - 2x + 2 = 3x + 5$.</li>
<li>Ko'paytirishda sonlar sonlar bilan, harflar harflar bilan: $3 \cdot 4a = 12a$, $2a \cdot 5b = 10ab$; bo'lishda $12x : 4 = 3x$.</li>
<li>Tekshirish: harf o'rniga 3 kabi sonni qo'yib, ikkala ifodaning qiymatini solishtiring.</li>
</ul>
`,
  classwork: [
    { q: String.raw`Soddalashtiring: $y + y + y + y + y$.`,
      steps: String.raw`<ol class="steps"><li>Beshta bir xil $y$ qo'shilmoqda.</li><li>Har bir $y$ — bu $1y$: $1 + 1 + 1 + 1 + 1 = 5$.</li></ol><p>Natija: $5y$.</p>`,
      a: String.raw`$5y$` },
    { q: String.raw`Jamilada 6 quti, Davronda 3 quti qisqich bor, har bir qutida $y$ tadan qisqich. a) Ularda jami nechta qisqich bor? b) Ular 4 quti qisqichni Ravshanga berishdi. Nechta qisqich qoldi?`,
      steps: String.raw`<ol class="steps"><li>Jamilada $6y$, Davronda $3y$ ta qisqich.</li><li>a) $6y + 3y = (6 + 3)y = 9y$.</li><li>b) 4 quti — bu $4y$ ta qisqich: $9y - 4y = 5y$.</li></ol>`,
      a: String.raw`a) $9y$; b) $5y$` },
    { q: String.raw`Quyidagi hadlarni o'xshash hadlar guruhlariga ajrating: $3a$, $7b$, $-a$, $5$, $2b$, $-8$, $a^2$, $ab$.`,
      steps: String.raw`<ol class="steps"><li>Harfiy qismi $a$: $3a$ va $-a$.</li><li>Harfiy qismi $b$: $7b$ va $2b$.</li><li>Harfsiz sonlar: $5$ va $-8$.</li><li>$a^2$ va $ab$ — ularning har biri yolg'iz: $a^2$ ning harfiy qismi $a \cdot a$, $ab$ niki $a \cdot b$; ular $a$ ga ham, bir-biriga ham o'xshash emas.</li></ol>`,
      a: String.raw`$\{3a; -a\}$, $\{7b; 2b\}$, $\{5; -8\}$; $a^2$ va $ab$ — o'xshashi yo'q` },
    { q: String.raw`Soddalashtiring: $5x - x + 3x$.`,
      steps: String.raw`<ol class="steps"><li>Hammasi o'xshash hadlar ($x$ li).</li><li>$-x$ ning son ko'paytuvchisi $-1$: $5 - 1 + 3 = 7$.</li></ol><p>Natija: $7x$.</p>`,
      a: String.raw`$7x$` },
    { q: String.raw`Soddalashtiring: $5x + 3 - 2x + 2$. So'ng $x = 3$ da ikkala ifodaning qiymatini solishtiring.`,
      steps: String.raw`<ol class="steps"><li>Guruhlaymiz: $5x - 2x + 3 + 2$.</li><li>$5x - 2x = 3x$; $3 + 2 = 5$. Natija: $3x + 5$.</li><li>Tekshirish, $x = 3$: dastlabki $15 + 3 - 6 + 2 = 14$; soddalashtirilgan $9 + 5 = 14$. Teng!</li></ol>`,
      a: String.raw`$3x + 5$; $x = 3$ da ikkalasi ham $14$` },
    { q: String.raw`Soddalashtiring: $8b + 4 - 3b - 1$.`,
      steps: String.raw`<ol class="steps"><li>Guruhlaymiz (ishoralar bilan): $8b - 3b + 4 - 1$.</li><li>$8b - 3b = 5b$; $4 - 1 = 3$.</li></ol><p>Natija: $5b + 3$.</p>`,
      a: String.raw`$5b + 3$` },
    { q: String.raw`Soddalashtiring: $3a + 2b - a + 4b - 5$.`,
      steps: String.raw`<ol class="steps"><li>$a$ lar: $3a - a = 2a$.</li><li>$b$ lar: $2b + 4b = 6b$.</li><li>Son: $-5$ o'zgarmaydi.</li></ol><p>Natija: $2a + 6b - 5$.</p>`,
      a: String.raw`$2a + 6b - 5$` },
    { q: String.raw`Soddalashtiring: a) $4 \cdot 3a$; b) $2x \cdot 5y$; d) $20n : 4$.`,
      steps: String.raw`<ol class="steps"><li>a) Sonlarni ko'paytiramiz: $4 \cdot 3 = 12$, natija $12a$.</li><li>b) Sonlar: $2 \cdot 5 = 10$, harflar: $x \cdot y = xy$; natija $10xy$.</li><li>d) Son ko'paytuvchini bo'lamiz: $20 : 4 = 5$, natija $5n$.</li></ol>`,
      a: String.raw`a) $12a$; b) $10xy$; d) $5n$` },
    { q: String.raw`Soddalashtiring: $2x - 7x + 3$. Natijani $x = 1$ da tekshiring.`,
      steps: String.raw`<ol class="steps"><li>$2x - 7x = (2 - 7)x = -5x$.</li><li>Natija: $-5x + 3$.</li><li>Tekshirish, $x = 1$: dastlabki $2 - 7 + 3 = -2$; soddalashtirilgan $-5 + 3 = -2$. Teng.</li></ol>`,
      a: String.raw`$-5x + 3$` },
    { q: String.raw`Uchburchakning tomonlari $x$, $x + 2$ va $2x + 1$ sm. Perimetrini ifoda ko'rinishida yozing va $x = 5$ da hisoblang.`,
      steps: String.raw`<ol class="steps"><li>$P = x + x + 2 + 2x + 1$.</li><li>$x$ lar: $1 + 1 + 2 = 4$, ya'ni $4x$; sonlar: $2 + 1 = 3$.</li><li>$P = 4x + 3$.</li><li>$x = 5$ da: $4 \cdot 5 + 3 = 23$ sm. (Tekshirish: tomonlar 5, 7, 11; $5 + 7 + 11 = 23$.)</li></ol>`,
      a: String.raw`$P = 4x + 3$; $23$ sm` },
    { q: String.raw`Nodira $x$ yoshda, opasi undan 3 yosh katta, onasi Nodiradan 3 marta katta. Uchalasining yoshlari yig'indisini soddalashtirilgan ifoda ko'rinishida yozing. Nodira 11 yoshda bo'lsa, yig'indi qancha?`,
      steps: String.raw`<ol class="steps"><li>Nodira $x$, opasi $x + 3$, onasi $3x$.</li><li>Yig'indi: $x + x + 3 + 3x = 5x + 3$.</li><li>$x = 11$: $5 \cdot 11 + 3 = 55 + 3 = 58$.</li><li>Tekshirish: 11, 14 va 33 yosh; $11 + 14 + 33 = 58$.</li></ol>`,
      a: String.raw`$5x + 3$; $58$ yosh` }
  ],
  homework: [
    { q: String.raw`Soddalashtiring: $a + a + a + a$. (Javobni masalan $5x$ kabi yozing.)`, a: ["4a", "4*a"], hint: String.raw`Har bir $a$ — bu $1a$.` },
    { q: String.raw`Soddalashtiring: $y + y + y - y$. (Javobni masalan $5x$ kabi yozing.)`, a: ["2y", "2*y"], hint: String.raw`Son ko'paytuvchilar: $1 + 1 + 1 - 1$.` },
    { q: String.raw`Soddalashtiring: $8n + 11n$.`, a: ["19n", "19*n"] },
    { q: String.raw`Soddalashtiring: $16x - 7x$.`, a: ["9x", "9*x"] },
    { q: String.raw`Soddalashtiring: $4b - b + 13b$.`, a: ["16b", "16*b"], hint: String.raw`$-b$ ning son ko'paytuvchisi $-1$.` },
    { q: String.raw`Soddalashtiring: $5y + y$.`, a: ["6y", "6*y"] },
    { q: String.raw`Soddalashtiring: $6x - 6x$. (Javob — son.)`, a: ["0"] },
    { q: String.raw`Soddalashtiring: $3x - 7x$. (Javobni masalan $-5x$ kabi yozing.)`, a: ["-4x", "-4*x"], hint: String.raw`$3 - 7$ ni hisoblang.` },
    { q: String.raw`Soddalashtiring: $-2a + 9a - a$.`, a: ["6a", "6*a"] },
    { q: String.raw`Soddalashtiring: $a + 6 + 10a$. (Javobni harfli had birinchi, masalan $3x + 5$ kabi yozing.)`, a: ["11a+6", "11*a+6", "6+11a", "6+11*a"] },
    { q: String.raw`Soddalashtiring: $15x - 9 + 5x$. (Javobni masalan $3x - 5$ kabi yozing.)`, a: ["20x-9", "20*x-9", "-9+20x", "-9+20*x"] },
    { q: String.raw`Soddalashtiring: $12b - 4 - 10b + 3b$. (Javobni masalan $3x - 5$ kabi yozing.)`, a: ["5b-4", "5*b-4", "-4+5b", "-4+5*b"] },
    { q: String.raw`Soddalashtiring: $20y + 7 - 13y - 5$. (Javobni masalan $3x + 5$ kabi yozing.)`, a: ["7y+2", "7*y+2", "2+7y", "2+7*y"] },
    { q: String.raw`Soddalashtiring: $30 + n - 1 + 6n$. (Javobni masalan $3x + 5$ kabi yozing.)`, a: ["7n+29", "7*n+29", "29+7n", "29+7*n"] },
    { q: String.raw`Soddalashtiring: $y + 14 - y + 8 + y$. (Javobni masalan $x + 5$ kabi yozing.)`, a: ["y+22", "1y+22", "22+y", "22+1y"], hint: String.raw`$y$ larning son ko'paytuvchilari: $1 - 1 + 1$.` },
    { q: String.raw`Soddalashtiring: $4x - 7 - 2x$. (Javobni masalan $3x - 5$ kabi yozing.)`, a: ["2x-7", "2*x-7", "-7+2x", "-7+2*x"] },
    { q: String.raw`Soddalashtiring: $5y - 3y + 9 - 8$. (Javobni masalan $3x + 5$ kabi yozing.)`, a: ["2y+1", "2*y+1", "1+2y", "1+2*y"] },
    { q: String.raw`Soddalashtiring: $6y - y - 5 + 3y$. (Javobni masalan $3x - 5$ kabi yozing.)`, a: ["8y-5", "8*y-5", "-5+8y", "-5+8*y"] },
    { q: String.raw`Soddalashtiring: $3x - 8 - 5x + 8$. (Javobni masalan $-5x$ kabi yozing.)`, a: ["-2x", "-2*x"], hint: String.raw`Sonlar bir-birini yo'qotadi.` },
    { q: String.raw`Soddalashtiring: $4a + 3b - a + 5b$. (Javobni masalan $2a + 7b$ kabi yozing.)`, a: ["3a+8b", "3*a+8*b", "8b+3a", "8*b+3*a"] },
    { q: String.raw`Soddalashtiring: $7x + 2y - 3x - 5y$. (Javobni masalan $2x - 7y$ kabi yozing.)`, a: ["4x-3y", "4*x-3*y", "-3y+4x", "-3*y+4*x"] },
    { q: String.raw`Soddalashtiring: $2m + 5n + 3m - n$. (Javobni masalan $2m + 7n$ kabi yozing.)`, a: ["5m+4n", "5*m+4*n", "4n+5m", "4*n+5*m"] },
    { q: String.raw`Soddalashtiring: $3 \cdot 4a$.`, a: ["12a", "12*a"], hint: String.raw`Sonlarni o'zaro ko'paytiring.` },
    { q: String.raw`Soddalashtiring: $2x \cdot 7$.`, a: ["14x", "14*x"] },
    { q: String.raw`Soddalashtiring: $5a \cdot 2b$. (Javobni masalan $3ab$ kabi yozing.)`, a: ["10ab", "10*a*b", "10ba", "10*b*a"] },
    { q: String.raw`Soddalashtiring: $24y : 6$.`, a: ["4y", "4*y"] },
    { q: String.raw`Soddalashtiring: $18ab : 3$. (Javobni masalan $3ab$ kabi yozing.)`, a: ["6ab", "6*a*b", "6ba", "6*b*a"] },
    { q: String.raw`Soddalashtiring: $3x \cdot 2x$. (Darajani ^ bilan yozing, masalan $5x^2$ uchun 5x^2.)`, a: ["6x^2", "6*x^2"], hint: String.raw`$x \cdot x = x^2$.` },
    { q: String.raw`$8x - 3 + 2x - x$ ifodasi soddalashtirilgach, $x$ oldidagi son ko'paytuvchi nechaga teng bo'ladi?`, a: ["9"] },
    { q: String.raw`Tushirib qoldirilgan hadni toping: $12x = 10x + \square$. (Javobni masalan $5x$ kabi yozing.)`, a: ["2x", "2*x"] },
    { q: String.raw`Tushirib qoldirilgan hadni toping: $9y - \square = 4y$. (Javobni masalan $5x$ kabi yozing.)`, a: ["5y", "5*y"] },
    { q: String.raw`Ifodani soddalashtiring va $x = 5$ dagi qiymatini toping: $7x + 4 - 5x - 1$.`, a: ["13"], hint: String.raw`Avval $2x + 3$ ko'rinishiga keltiring.` },
    { q: String.raw`Ifodani soddalashtiring va $a = -2$ dagi qiymatini toping: $3a + 8 - a - 2$.`, a: ["2"] },
    { q: String.raw`Ifodani soddalashtiring va $a = 4$, $b = -1$ dagi qiymatini toping: $5a + 2b - 3a + b$.`, a: ["5"] },
    { q: String.raw`Har bir qutida $x$ ta qalam bor. Ali 5 quti, Vali 3 quti qalam oldi. Ularda jami nechta qalam bor? (Javobni masalan $5x$ kabi yozing.)`, a: ["8x", "8*x"] },
    { q: String.raw`To'g'ri to'rtburchakning eni $x$ sm, bo'yi $x + 4$ sm. Perimetrini soddalashtirilgan ifoda ko'rinishida yozing (masalan $3x + 5$).`, a: ["4x+8", "4*x+8", "8+4x", "8+4*x"], hint: String.raw`To'rtta tomonni qo'shing: $x + x + 4 + x + x + 4$.` },
    { q: String.raw`Uchburchakning tomonlari $a$, $a + 3$ va $2a - 1$ sm. Perimetrini soddalashtirilgan ifoda ko'rinishida yozing (masalan $3a + 5$).`, a: ["4a+2", "4*a+2", "2+4a", "2+4*a"] },
    { q: String.raw`Kvadratning tomoni $3y$ sm. Uning perimetrini ifoda ko'rinishida yozing (masalan $5y$).`, a: ["12y", "12*y"] },
    { q: String.raw`Avtobusda $x$ yo'lovchi bor edi. Birinchi bekatda yana $x$ kishi chiqdi, ikkinchi bekatda 5 kishi tushdi. Avtobusda nechta yo'lovchi bor? (Javobni masalan $3x - 5$ kabi yozing.)`, a: ["2x-5", "2*x-5", "-5+2x", "-5+2*x"] },
    { q: String.raw`Daftar narxi $x$ so'm, ruchka narxi $y$ so'm. Dilnoza avval 3 ta daftar va 2 ta ruchka, keyin yana 1 ta daftar va 3 ta ruchka sotib oldi. U jami qancha to'ladi? (Javobni masalan $2x + 7y$ kabi yozing.)`, a: ["4x+5y", "4*x+5*y", "5y+4x", "5*y+4*x"] },
    { q: String.raw`Akmal $x$ yoshda. Ukasi undan 4 yosh kichik, otasi esa Akmaldan 3 marta katta. Uchalasining yoshlari yig'indisini soddalashtirilgan ifoda ko'rinishida yozing (masalan $3x - 5$).`, a: ["5x-4", "5*x-4", "-4+5x", "-4+5*x"], hint: String.raw`Ukasi $x - 4$, otasi $3x$.` },
    { q: String.raw`Oldingi masalada Akmal 12 yoshda bo'lsa, uchalasining yoshlari yig'indisi necha yosh?`, a: ["56"] },
    { q: String.raw`Bog' to'g'ri to'rtburchak shaklida: eni $x$ m, bo'yi $2x + 5$ m. Bog' perimetri $x = 7$ bo'lganda necha metr?`, a: ["52"], hint: String.raw`Avval $P = 6x + 10$ ekanini toping.` },
    { q: String.raw`Bir quti shokolad $x$ so'm turadi. Do'kon dushanba kuni 4 quti, seshanba kuni 7 quti, chorshanba kuni 5 quti sotdi, lekin 2 quti qaytarib olindi. Uch kunlik tushum qancha? (Javobni masalan $5x$ kabi yozing.)`, a: ["14x", "14*x"] },
    { q: String.raw`★ Soddalashtiring: $x + 2x + 3x + \ldots + 10x$. (Javobni masalan $5x$ kabi yozing.)`, a: ["55x", "55*x"], hint: String.raw`$1 + 2 + \ldots + 10$ ni toping.` },
    { q: String.raw`★ Soddalashtiring: $a - 2a + 3a - 4a + \ldots + 99a - 100a$. (Javobni masalan $-5a$ kabi yozing.)`, a: ["-50a", "-50*a"], hint: String.raw`Hadlarni juft-juft guruhlang: $(a - 2a) + (3a - 4a) + \ldots$` },
    { q: String.raw`★ $7x + 5 - 4x + \square$ ifodasi soddalashtirilganda $3x - 2$ hosil bo'ldi. $\square$ o'rnida qaysi son turibdi?`, a: ["-7"] },
    { q: String.raw`★ $a + b = 7$ ekani ma'lum. $4a + 7b - a - 4b$ ifodaning qiymatini toping.`, a: ["21"], hint: String.raw`Soddalashtiring va natijani $a + b$ orqali yozing.` }
  ],
  test: [
    { q: String.raw`Qaysi juftlikdagi hadlar o'xshash?`, o: [String.raw`$3x$ va $3y$`, String.raw`$5a$ va $-2a$`, String.raw`$4b$ va $4$`, String.raw`$x$ va $x^2$`], c: 1, e: String.raw`O'xshash hadlarning harfiy qismi bir xil: $5a$ va $-2a$ da ikkalasi ham $a$. Son ko'paytuvchi bir xilligi (3 va 3) muhim emas.` },
    { q: String.raw`$7a + 2a$ ni soddalashtiring.`, o: [String.raw`$9a$`, String.raw`$9a^2$`, String.raw`$14a$`, String.raw`$72a$`], c: 0, e: String.raw`Son ko'paytuvchilarni qo'shamiz: $7 + 2 = 9$, harf o'zgarmaydi: $9a$. Qo'shganda harf darajaga ko'tarilmaydi.` },
    { q: String.raw`$6y - 6y$ nimaga teng?`, o: [String.raw`$y$`, String.raw`$12y$`, String.raw`$6$`, String.raw`$0$`], c: 3, e: String.raw`$(6 - 6)y = 0 \cdot y = 0$.` },
    { q: String.raw`$9x + 5 - 4x - 2$ ni soddalashtiring.`, o: [String.raw`$8x$`, String.raw`$13x + 7$`, String.raw`$5x + 3$`, String.raw`$5x + 7$`], c: 2, e: String.raw`$9x - 4x = 5x$, $5 - 2 = 3$. $5x + 7$ — $-2$ ning minusi yo'qotilgan; $8x$ — o'xshash bo'lmagan hadlar qo'shib yuborilgan.` },
    { q: String.raw`$6a - 2b + a + 5b$ ni soddalashtiring.`, o: [String.raw`$5a + 3b$`, String.raw`$7a + 3b$`, String.raw`$7a + 7b$`, String.raw`$10ab$`], c: 1, e: String.raw`$a$ lar: $6a + a = 7a$ (yolg'iz $a$ — bu $1a$); $b$ lar: $-2b + 5b = 3b$.` },
    { q: String.raw`$3 \cdot 5x$ ni soddalashtiring.`, o: [String.raw`$8x$`, String.raw`$35x$`, String.raw`$15 + x$`, String.raw`$15x$`], c: 3, e: String.raw`Sonlarni ko'paytiramiz: $3 \cdot 5 = 15$, natija $15x$. $8x$ — ko'paytirish o'rniga qo'shilgan.` },
    { q: String.raw`$2x - 9x + 4x$ ni soddalashtiring.`, o: [String.raw`$-3x$`, String.raw`$3x$`, String.raw`$-15x$`, String.raw`$-11x$`], c: 0, e: String.raw`$2 - 9 + 4 = -3$, natija $-3x$.` },
    { q: String.raw`To'g'ri to'rtburchakning eni $2x$, bo'yi $x + 3$. Perimetri qaysi ifodaga teng?`, o: [String.raw`$3x + 3$`, String.raw`$6x + 3$`, String.raw`$6x + 6$`, String.raw`$2x^2 + 6x$`], c: 2, e: String.raw`$P = 2x + x + 3 + 2x + x + 3 = 6x + 6$. $3x + 3$ — faqat ikki tomon qo'shilgan; $2x^2 + 6x$ — bu yuza, perimetr emas.` },
    { q: String.raw`Alida $x$ so'm bor. Valida Alidan 2 marta ko'p, Sobirda esa Validan 5000 so'm kam pul bor. Uchalasida jami qancha pul bor?`, o: [String.raw`$4x - 5000$`, String.raw`$5x - 5000$`, String.raw`$5x + 5000$`, String.raw`$3x - 5000$`], c: 1, e: String.raw`Ali $x$, Vali $2x$, Sobir $2x - 5000$. Jami: $x + 2x + 2x - 5000 = 5x - 5000$.` },
    { q: String.raw`$7a - 4 + 2a - 3a + 10$ ifodaning $a = -2$ dagi qiymatini toping.`, o: [String.raw`$18$`, String.raw`$-18$`, String.raw`$6$`, String.raw`$-6$`], c: 3, e: String.raw`Soddalashtiramiz: $6a + 6$. $a = -2$ da $6 \cdot (-2) + 6 = -12 + 6 = -6$.` }
  ],
  sources: [
    String.raw`Matematika darsligi, 1-qism (M6-1) — "Algebraik ifodalarni soddalashtirish" mavzusi, 10–12-betlar.`,
    String.raw`Matematika darsligi (M7) — 4-bob "Algebra asoslari va algebraik almashtirishlar", 4.2 "Chiziqli ifodalarni soddalashtirish", 100-bet.`,
    String.raw`Sh. A. Alimov va boshq. "Algebra" darsligi — o'xshash hadlar va ularni ixchamlash mavzusi.`,
    String.raw`R. Descartes. "La Géométrie" (Geometriya), 1637 — noma'lumlarni $x$, $y$, $z$ bilan belgilash.`,
    String.raw`F. Viète. "In artem analyticem isagoge" (Analitik san'atga kirish), 1591 — harfiy belgilashlarning ilk tizimli qo'llanishi.`
  ]
};
