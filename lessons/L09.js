// 9-dars: Kasrni kasrga bo'lish
export default {
  n: 9,
  title: "Kasrni kasrga bo'lish",
  book: "M6-1, 36",
  goals: [
    "Bu darsdan keyin siz kasrni kasrga bo'lishni \"bir kasrda ikkinchisi nechta sig'adi?\" degan savol orqali tushuntira olasiz va uni chizma (tasma, doira, sonlar o'qi) yordamida ko'rsata olasiz.",
    "Bu darsdan keyin siz o'zaro teskari sonlarni taniysiz va istalgan kasr, natural son yoki aralash sonning teskarisini yoza olasiz.",
    "Bu darsdan keyin siz \"bo'linuvchini o'z holida qoldir, bo'lishni ko'paytirishga almashtir, bo'luvchining teskarisini yoz\" qoidasi bilan kasrlarni tez va xatosiz bo'la olasiz, natijani qisqartira olasiz.",
    "Bu darsdan keyin siz aralash sonlarni bo'lishni, bo'lishni ko'paytirish orqali tekshirishni va bo'linmaning kattaligini oldindan chamalashni bilasiz.",
    "Bu darsdan keyin siz \"nechta idish kerak?\", \"tezlik qancha?\", \"noma'lum ko'paytuvchini toping\" kabi hayotiy masalalarni kasrlarni bo'lish bilan yecha olasiz."
  ],
  theory: String.raw`
<h3>Bo'lish — "ichida nechta sig'adi?" degan savol</h3>
<p>Natural sonlarni bo'lishda biz ko'pincha shunday savol beramiz: "12 ning ichida 3 nechta sig'adi?" Javob — 4 ta, shuning uchun $12 : 3 = 4$. Bo'lishning bu ma'nosi <b>o'lchash</b> deyiladi: biz katta miqdorni kichik "o'lchov" bilan o'lchaymiz. Xuddi shu savolni kasrlar uchun ham berish mumkin!</p>
<p>Tasavvur qiling: stolda tortning yarmi turibdi. Uni har biri butun tortning choragiga teng bo'laklarga kesamiz. Nechta bo'lak chiqadi? Yarim tortda ikkita chorak bor, demak 2 ta bo'lak:</p>
$$\frac{1}{2} : \frac{1}{4} = 2.$$
<p>Diqqat qiling: biz kasrni kasrga bo'ldik, natija esa <b>natural son</b> chiqdi va u bo'linuvchidan ($\frac{1}{2}$ dan) ancha katta. Bu g'alati emas: "yarimning ichida nechta chorak bor?" degan savolga javob 2 bo'lishi tabiiy.</p>
<div class="box def"><b>Ta'rif.</b> $\frac{a}{b}$ kasrni $\frac{c}{d}$ kasrga <b>bo'lish</b> — shunday sonni topish demakki, uni $\frac{c}{d}$ ga ko'paytirganda $\frac{a}{b}$ hosil bo'lsin. Bu son <b>bo'linma</b> deyiladi. Boshqacha aytganda, bo'linma "$\frac{a}{b}$ ning ichida $\frac{c}{d}$ nechta (yoki uning qancha qismi) sig'adi?" degan savolga javob beradi.</div>
<p>Bu ta'rif natural sonlar uchun bilganimiz bilan bir xil: $12 : 3 = 4$, chunki $4 \cdot 3 = 12$. Kasrlarda ham shunday: $\frac{1}{2} : \frac{1}{4} = 2$, chunki $2 \cdot \frac{1}{4} = \frac{2}{4} = \frac{1}{2}$. Demak, har qanday bo'lishni <b>ko'paytirish bilan tekshirish</b> mumkin — bu juda foydali odat.</p>
<div class="box ex"><b>1-misol.</b> Layloda butun tortning $\frac{2}{3}$ qismi bor edi. U buni har biri butun tortning $\frac{1}{6}$ qismiga teng bo'laklarga bo'ldi. Nechta bo'lak hosil bo'ldi?
<ol class="steps">
<li>Savol: "$\frac{2}{3}$ ning ichida $\frac{1}{6}$ nechta sig'adi?", ya'ni $\frac{2}{3} : \frac{1}{6} = ?$</li>
<li>Ikkala kasrni bir xil "o'lchov"da — oltidan birlarda — ifodalaymiz: $\frac{2}{3} = \frac{4}{6}$.</li>
<li>$\frac{4}{6}$ — bu to'rtta $\frac{1}{6}$. Demak, $\frac{1}{6}$ to'rt marta sig'adi.</li>
<li>Tekshiruv: $4 \cdot \frac{1}{6} = \frac{4}{6} = \frac{2}{3}$ ✓.</li>
</ol>
<p><b>Javob:</b> $\frac{2}{3} : \frac{1}{6} = 4$, ya'ni 4 ta bo'lak.</p></div>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Uchdan ikki qism oltidan birlarga bo'lingan tasma: to'rtta bo'lak">
<rect x="30" y="40" width="540" height="60" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="30" y="40" width="90" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="120" y="40" width="90" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="210" y="40" width="90" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="300" y="40" width="90" height="60" fill="var(--blue2)" stroke="currentColor" stroke-width="2"/>
<rect x="390" y="40" width="90" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<rect x="480" y="40" width="90" height="60" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>
<text x="75" y="78" fill="currentColor" font-size="18" text-anchor="middle">1</text>
<text x="165" y="78" fill="currentColor" font-size="18" text-anchor="middle">2</text>
<text x="255" y="78" fill="currentColor" font-size="18" text-anchor="middle">3</text>
<text x="345" y="78" fill="currentColor" font-size="18" text-anchor="middle">4</text>
<path d="M30 120 L30 130 L390 130 L390 120" fill="none" stroke="var(--red)" stroke-width="3"/>
<text x="210" y="158" fill="var(--red)" font-size="18" text-anchor="middle">butunning 2/3 qismi = 4 ta oltidan bir</text>
<text x="75" y="28" fill="currentColor" font-size="16" text-anchor="middle">1/6</text>
<text x="300" y="190" fill="currentColor" font-size="16" text-anchor="middle">butun tort (6 ta teng bo'lak)</text>
</svg><figcaption>$\frac{2}{3}$ qismda $\frac{1}{6}$ lik bo'lak 4 marta sig'adi: $\frac{2}{3} : \frac{1}{6} = 4$.</figcaption></figure>

<h3>Chizma yordamida bo'lish: tasma va sonlar o'qi</h3>
<p>Kasrlarni bo'lishni ko'rgazmali qilishning eng qulay vositasi — <b>tasma (to'g'ri to'rtburchak) modeli</b> yoki <b>sonlar o'qi</b>. Usul doim bir xil: bo'linuvchini chizamiz, so'ng undan bo'luvchiga teng bo'laklarni ketma-ket "o'lchab" chiqamiz.</p>
<div class="box ex"><b>2-misol.</b> Do'konda $\frac{4}{5}$ kg yashil no'xat bor. Sotuvchi uni $\frac{1}{10}$ kg li qutilarga qadoqladi. Nechta quti chiqdi?
<ol class="steps">
<li>Savol: $\frac{4}{5}$ kg ning ichida $\frac{1}{10}$ kg nechta sig'adi? Ya'ni $\frac{4}{5} : \frac{1}{10}$.</li>
<li>Sonlar o'qida 0 dan 1 gacha kesmani 10 ta teng qismga bo'lamiz. $\frac{4}{5} = \frac{8}{10}$ nuqtasini belgilaymiz.</li>
<li>0 dan boshlab $\frac{1}{10}$ lik "sakrashlar" bilan $\frac{8}{10}$ gacha boramiz: 8 ta sakrash kerak bo'ladi.</li>
<li>Tekshiruv: $8 \cdot \frac{1}{10} = \frac{8}{10} = \frac{4}{5}$ ✓.</li>
</ol>
<p><b>Javob:</b> 8 ta quti.</p></div>
<figure class="fig"><svg viewBox="0 0 620 170" role="img" aria-label="Sonlar o'qida 0 dan 4/5 gacha o'ndan birlik sakrashlar: 8 ta">
<line x1="30" y1="110" x2="590" y2="110" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="100" x2="40" y2="120" stroke="currentColor" stroke-width="2"/>
<line x1="94" y1="104" x2="94" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="148" y1="104" x2="148" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="202" y1="104" x2="202" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="256" y1="104" x2="256" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="310" y1="104" x2="310" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="364" y1="104" x2="364" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="418" y1="104" x2="418" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="472" y1="98" x2="472" y2="122" stroke="var(--red)" stroke-width="3"/>
<line x1="526" y1="104" x2="526" y2="116" stroke="currentColor" stroke-width="2"/>
<line x1="580" y1="100" x2="580" y2="120" stroke="currentColor" stroke-width="2"/>
<path d="M40 104 Q67 70 94 104 M94 104 Q121 70 148 104 M148 104 Q175 70 202 104 M202 104 Q229 70 256 104 M256 104 Q283 70 310 104 M310 104 Q337 70 364 104 M364 104 Q391 70 418 104 M418 104 Q445 70 472 104" fill="none" stroke="var(--blue2)" stroke-width="3"/>
<text x="67" y="72" fill="currentColor" font-size="15" text-anchor="middle">1</text>
<text x="121" y="72" fill="currentColor" font-size="15" text-anchor="middle">2</text>
<text x="175" y="72" fill="currentColor" font-size="15" text-anchor="middle">3</text>
<text x="229" y="72" fill="currentColor" font-size="15" text-anchor="middle">4</text>
<text x="283" y="72" fill="currentColor" font-size="15" text-anchor="middle">5</text>
<text x="337" y="72" fill="currentColor" font-size="15" text-anchor="middle">6</text>
<text x="391" y="72" fill="currentColor" font-size="15" text-anchor="middle">7</text>
<text x="445" y="72" fill="currentColor" font-size="15" text-anchor="middle">8</text>
<text x="40" y="145" fill="currentColor" font-size="16" text-anchor="middle">0</text>
<text x="472" y="145" fill="var(--red)" font-size="16" text-anchor="middle">4/5 = 8/10</text>
<text x="580" y="145" fill="currentColor" font-size="16" text-anchor="middle">1</text>
<text x="300" y="30" fill="currentColor" font-size="16" text-anchor="middle">har bir sakrash — 1/10 kg</text>
</svg><figcaption>$\frac{4}{5}$ gacha $\frac{1}{10}$ lik sakrashlar soni 8 ga teng: $\frac{4}{5} : \frac{1}{10} = 8$.</figcaption></figure>
<p>Bo'linma har doim ham natural son chiqavermaydi. Ba'zan bo'luvchi bo'linuvchiga butun marta sig'maydi — u holda bo'linma kasr bo'ladi.</p>
<div class="box ex"><b>3-misol.</b> $\frac{3}{4}$ ni $\frac{1}{2}$ ga bo'ling.
<ol class="steps">
<li>Savol: $\frac{3}{4}$ ning ichida $\frac{1}{2}$ nechta sig'adi?</li>
<li>Bir xil o'lchovga keltiramiz: $\frac{1}{2} = \frac{2}{4}$. Demak, $\frac{3}{4}$ dan avval bitta to'liq $\frac{2}{4}$ ajratamiz.</li>
<li>Yana $\frac{1}{4}$ qoladi. Bu $\frac{2}{4}$ ning yarmi, ya'ni $\frac{1}{2}$ ning yarmi.</li>
<li>Jami: bitta butun va yana yarimta "yarim" — $1\frac{1}{2}$ ta.</li>
</ol>
<p><b>Javob:</b> $\frac{3}{4} : \frac{1}{2} = 1\frac{1}{2} = \frac{3}{2}$. Tekshiruv: $\frac{3}{2} \cdot \frac{1}{2} = \frac{3}{4}$ ✓.</p></div>
<div class="box ex"><b>4-misol.</b> $\frac{1}{6}$ ni $\frac{1}{3}$ ga bo'ling.
<ol class="steps">
<li>$\frac{1}{3} = \frac{2}{6}$. $\frac{1}{6}$ ning ichida $\frac{2}{6}$ bir marta ham to'liq sig'maydi.</li>
<li>$\frac{1}{6}$ — bu $\frac{2}{6}$ ning <b>yarmi</b>.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{6} : \frac{1}{3} = \frac{1}{2}$, ya'ni $\frac{1}{3}$ ning yarmi $\frac{1}{6}$ ga teng.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Bo'luvchi bo'linuvchidan kichik bo'lsa, bo'linma 1 dan katta; bo'luvchi bo'linuvchidan katta bo'lsa, bo'linma 1 dan kichik; ular teng bo'lsa, bo'linma 1 ga teng.</div>

<h3>Bir xil maxrajli kasrlarni bo'lish — suratlarni bo'lish kifoya</h3>
<p>Yuqoridagi misollarda biz har safar ikkala kasrni <b>bir xil maxrajga</b> keltirdik. Nega? Chunki maxrajlar bir xil bo'lsa, kasrlar bir xil "o'lchov birligi"da yozilgan bo'ladi va bo'lish oddiy natural sonlarni bo'lishga aylanadi. Masalan, $\frac{6}{7}$ — bu oltita "yettidan bir", $\frac{2}{7}$ — ikkita "yettidan bir". Oltita narsada ikkita narsa necha marta sig'adi? Uch marta!</p>
<div class="box rule"><b>Qoida.</b> Maxrajlari bir xil bo'lgan kasrlarni bo'lish uchun bo'linuvchining suratini bo'luvchining suratiga bo'lish kifoya: $$\frac{a}{n} : \frac{b}{n} = \frac{a}{b}.$$</div>
<div class="box ex"><b>5-misol.</b> Hisoblang: a) $\frac{6}{7} : \frac{2}{7}$; b) $\frac{5}{9} : \frac{2}{9}$; c) $\frac{3}{4} : \frac{3}{8}$.
<ol class="steps">
<li>a) Maxrajlar bir xil: $6 : 2 = 3$. Javob: 3.</li>
<li>b) $5 : 2 = \frac{5}{2} = 2\frac{1}{2}$.</li>
<li>c) Avval umumiy maxrajga keltiramiz: $\frac{3}{4} = \frac{6}{8}$. So'ng $\frac{6}{8} : \frac{3}{8} = 6 : 3 = 2$.</li>
</ol>
<p><b>Javob:</b> a) 3; b) $\frac{5}{2}$; c) 2.</p></div>
<p>Oxirgi misol hayotda shunday ko'rinadi: idishda $\frac{3}{4}$ l suv bor, Sobir uni $\frac{3}{8}$ l li stakanlarga quydi — 2 ta stakan to'ldi. Umumiy maxraj usuli har doim ishlaydi, lekin maxrajlar katta bo'lsa, hisob uzayadi. Shuning uchun matematiklar ancha qisqa yo'lni topishgan. Uni tushunish uchun avval bitta yangi tushuncha kerak.</p>

<h3>O'zaro teskari sonlar — ko'paytmasi 1 ga teng juftlik</h3>
<p>$\frac{3}{5}$ va $\frac{5}{3}$ kasrlarini ko'paytiraylik: $\frac{3}{5} \cdot \frac{5}{3} = \frac{15}{15} = 1$. Surat va maxraj o'rin almashgan kasrlarning ko'paytmasi doim 1 chiqadi, chunki surat va maxrajda bir xil ko'paytma hosil bo'ladi.</p>
<div class="box def"><b>Ta'rif.</b> Ko'paytmasi 1 ga teng bo'lgan ikki son <b>o'zaro teskari sonlar</b> deyiladi. $\frac{a}{b}$ kasrning teskarisi — $\frac{b}{a}$ kasr (bu yerda $a \ne 0$, $b \ne 0$): $$\frac{a}{b} \cdot \frac{b}{a} = 1.$$</div>
<table class="tbl">
<tr><th>Son</th><th>Uning teskarisi</th><th>Tekshiruv</th></tr>
<tr><td>$\frac{2}{7}$</td><td>$\frac{7}{2}$</td><td>$\frac{2}{7} \cdot \frac{7}{2} = 1$</td></tr>
<tr><td>$\frac{1}{8}$</td><td>$8$</td><td>$\frac{1}{8} \cdot 8 = 1$</td></tr>
<tr><td>$5 = \frac{5}{1}$</td><td>$\frac{1}{5}$</td><td>$5 \cdot \frac{1}{5} = 1$</td></tr>
<tr><td>$1\frac{3}{4} = \frac{7}{4}$</td><td>$\frac{4}{7}$</td><td>$\frac{7}{4} \cdot \frac{4}{7} = 1$</td></tr>
<tr><td>$1$</td><td>$1$</td><td>$1 \cdot 1 = 1$</td></tr>
</table>
<ul>
<li><b>Natural sonning</b> teskarisi — surati 1 ga teng kasr: $n$ ning teskarisi $\frac{1}{n}$.</li>
<li><b>Aralash sonning</b> teskarisini topish uchun avval uni noto'g'ri kasrga aylantiramiz, keyin "ag'daramiz". $1\frac{3}{4}$ ning teskarisi $1\frac{4}{3}$ <b>emas</b>, balki $\frac{4}{7}$!</li>
<li><b>To'g'ri kasrning</b> teskarisi noto'g'ri kasr (1 dan katta), <b>noto'g'ri kasrning</b> teskarisi esa 1 dan kichik yoki 1 ga teng.</li>
<li><b>0 ning teskarisi yo'q</b>: 0 ni qaysi songa ko'paytirmang, 1 chiqmaydi. Shu sababli 0 ga bo'lib bo'lmaydi.</li>
</ul>
<div class="box tip"><b>Eslab qoling.</b> Teskari sonni topish — kasrni "ag'darish": surat pastga, maxraj tepaga tushadi. 1 o'zining teskarisi; boshqa bunday musbat son yo'q.</div>

<h3>Asosiy qoida: bo'lishni teskari songa ko'paytirish bilan almashtiramiz</h3>
<p>Endi darslikdagi qiziq kuzatuvni takrorlaymiz. Chap ustunda bo'lishlar (ularni chizma yordamida topdik), o'ng ustunda esa bo'luvchining teskarisiga ko'paytirish:</p>
<table class="tbl">
<tr><th>Bo'lish</th><th>Teskarisiga ko'paytirish</th></tr>
<tr><td>$\frac{1}{2} : \frac{1}{8} = 4$</td><td>$\frac{1}{2} \cdot \frac{8}{1} = \frac{8}{2} = 4$</td></tr>
<tr><td>$\frac{5}{6} : \frac{1}{3} = 2\frac{1}{2}$</td><td>$\frac{5}{6} \cdot \frac{3}{1} = \frac{15}{6} = 2\frac{1}{2}$</td></tr>
<tr><td>$\frac{3}{8} : \frac{3}{4} = \frac{1}{2}$</td><td>$\frac{3}{8} \cdot \frac{4}{3} = \frac{12}{24} = \frac{1}{2}$</td></tr>
</table>
<p>Har bir qatorda natijalar bir xil! Bu tasodif emas, bu umumiy qonuniyat.</p>
<div class="box rule"><b>Qoida.</b> Kasrni kasrga bo'lish uchun bo'linuvchini bo'luvchiga <b>teskari</b> kasrga ko'paytirish kerak: $$\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{a \cdot d}{b \cdot c}.$$ Uch qadam: <b>1)</b> birinchi kasrni (bo'linuvchini) o'z holida qoldiring; <b>2)</b> bo'lish belgisini ko'paytirishga almashtiring; <b>3)</b> ikkinchi kasrning (bo'luvchining) teskarisini yozing.</div>
<p><b>Nega bu qoida to'g'ri?</b> Uni ikki xil yo'l bilan asoslash mumkin.</p>
<p><i>1-yo'l (ta'rif orqali).</i> Bo'linma — shunday son, uni bo'luvchiga ko'paytirganda bo'linuvchi hosil bo'ladi. $\frac{a}{b} \cdot \frac{d}{c}$ sonini $\frac{c}{d}$ ga ko'paytirib ko'ramiz: $$\frac{a}{b} \cdot \frac{d}{c} \cdot \frac{c}{d} = \frac{a}{b} \cdot 1 = \frac{a}{b}.$$ Bo'linuvchi hosil bo'ldi — demak, $\frac{a}{b} \cdot \frac{d}{c}$ haqiqatan ham bo'linma.</p>
<p><i>2-yo'l (umumiy maxraj orqali).</i> Ikkala kasrni $b \cdot d$ maxrajga keltiramiz: $\frac{a}{b} = \frac{a d}{b d}$, $\frac{c}{d} = \frac{b c}{b d}$. Maxrajlar bir xil, shuning uchun suratlarni bo'lamiz: $\frac{ad}{bd} : \frac{bc}{bd} = \frac{a d}{b c}$. Bu aynan qoidadagi natija!</p>
<div class="box ex"><b>6-misol.</b> Hisoblang: $\frac{5}{12} : \frac{2}{3}$.
<ol class="steps">
<li>Bo'linuvchi $\frac{5}{12}$ ni qoldiramiz, bo'luvchi $\frac{2}{3}$ ning teskarisi — $\frac{3}{2}$.</li>
<li>$\frac{5}{12} \cdot \frac{3}{2} = \frac{5 \cdot 3}{12 \cdot 2}$.</li>
<li>Ko'paytirishdan oldin qisqartiramiz: 3 va 12 ni 3 ga bo'lamiz: $\frac{5 \cdot 1}{4 \cdot 2} = \frac{5}{8}$.</li>
<li>Tekshiruv: $\frac{5}{8} \cdot \frac{2}{3} = \frac{10}{24} = \frac{5}{12}$ ✓.</li>
</ol>
<p><b>Javob:</b> $\frac{5}{8}$.</p></div>
<div class="box ex"><b>7-misol.</b> Hisoblang: $\frac{2}{3} : \frac{7}{12}$.
<ol class="steps">
<li>$\frac{2}{3} \cdot \frac{12}{7}$.</li>
<li>3 va 12 ni 3 ga qisqartiramiz: $\frac{2 \cdot 4}{1 \cdot 7} = \frac{8}{7}$.</li>
<li>Noto'g'ri kasrni aralash songa aylantirish mumkin: $\frac{8}{7} = 1\frac{1}{7}$.</li>
</ol>
<p><b>Javob:</b> $\frac{8}{7} = 1\frac{1}{7}$.</p></div>
<div class="box ex"><b>8-misol.</b> Hisoblang: $\frac{4}{15} : \frac{4}{5}$.
<ol class="steps">
<li>$\frac{4}{15} \cdot \frac{5}{4}$.</li>
<li>4 va 4 ni 4 ga, 5 va 15 ni 5 ga qisqartiramiz: $\frac{1 \cdot 1}{3 \cdot 1} = \frac{1}{3}$.</li>
</ol>
<p><b>Javob:</b> $\frac{1}{3}$.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Qisqartirishni ko'paytirishdan <b>oldin</b> bajaring — "xochsimon" qisqartirish: birinchi kasrning surati bilan ikkinchi kasrning maxrajini, ikkinchi kasrning surati bilan birinchi kasrning maxrajini. Lekin buni faqat qoida qo'llanib, bo'lish ko'paytirishga almashtirilgandan <b>keyin</b> qiling!</div>

<h3>Natija katta chiqadimi yoki kichik? — oldindan chamalash</h3>
<p>Natural sonlarda "bo'lish kichraytiradi" degan odat bor. Kasrlarda bu doim ham to'g'ri emas! $\frac{4}{5} : \frac{1}{10} = 8$ — natija bo'linuvchidan 10 marta katta. Sababi oddiy: 1 dan kichik songa bo'lish — 1 dan katta songa (uning teskarisiga) ko'paytirish demak.</p>
<table class="tbl">
<tr><th>Bo'luvchi</th><th>Bo'linma bo'linuvchiga nisbatan</th><th>Misol</th></tr>
<tr><td>1 dan kichik</td><td>katta</td><td>$\frac{2}{3} : \frac{1}{2} = \frac{4}{3}$, $\frac{4}{3} \gt \frac{2}{3}$</td></tr>
<tr><td>1 ga teng</td><td>teng</td><td>$\frac{2}{3} : 1 = \frac{2}{3}$</td></tr>
<tr><td>1 dan katta</td><td>kichik</td><td>$\frac{2}{3} : \frac{4}{3} = \frac{1}{2}$, $\frac{1}{2} \lt \frac{2}{3}$</td></tr>
</table>
<p>Bu jadval xatolarni ushlashga yordam beradi. Masalan, kimdir $\frac{3}{5} : \frac{1}{4}$ ni hisoblab $\frac{3}{20}$ chiqardi deylik. Bo'luvchi $\frac{1}{4} \lt 1$, demak natija $\frac{3}{5}$ dan katta bo'lishi kerak edi — $\frac{3}{20}$ esa kichik. Demak, xato bor (aslida $\frac{3}{5} \cdot 4 = \frac{12}{5}$).</p>

<h3>Aralash sonlarni bo'lish — avval noto'g'ri kasrga aylantiramiz</h3>
<p>Kasrlarni bo'lish qoidasi faqat oddiy kasrlar uchun yozilgan. Agar bo'linuvchi yoki bo'luvchi <b>aralash son</b> bo'lsa, avval uni noto'g'ri kasrga aylantiramiz: $m\frac{a}{b} = \frac{m \cdot b + a}{b}$. Natural son esa maxraji 1 bo'lgan kasr deb qaraladi: $5 = \frac{5}{1}$.</p>
<div class="box ex"><b>9-misol.</b> Hisoblang: $2\frac{1}{2} : 1\frac{1}{4}$.
<ol class="steps">
<li>Aralash sonlarni aylantiramiz: $2\frac{1}{2} = \frac{5}{2}$, $1\frac{1}{4} = \frac{5}{4}$.</li>
<li>$\frac{5}{2} : \frac{5}{4} = \frac{5}{2} \cdot \frac{4}{5}$.</li>
<li>Qisqartiramiz: $\frac{1 \cdot 2}{1 \cdot 1} = 2$.</li>
</ol>
<p><b>Javob:</b> 2. Ma'nosi: $2\frac{1}{2}$ ning ichida $1\frac{1}{4}$ roppa-rosa 2 marta sig'adi.</p></div>
<div class="box ex"><b>10-misol.</b> Hisoblang: $3\frac{1}{3} : \frac{5}{6}$ va $\frac{7}{8} : 1\frac{3}{4}$.
<ol class="steps">
<li>$3\frac{1}{3} = \frac{10}{3}$; $\frac{10}{3} \cdot \frac{6}{5} = \frac{2 \cdot 2}{1 \cdot 1} = 4$.</li>
<li>$1\frac{3}{4} = \frac{7}{4}$; $\frac{7}{8} \cdot \frac{4}{7} = \frac{1 \cdot 1}{2 \cdot 1} = \frac{1}{2}$.</li>
</ol>
<p><b>Javob:</b> 4 va $\frac{1}{2}$.</p></div>
<p>Oldingi darslarda o'rgangan holatlar ham shu qoidaning xususiy hollari ekanini ko'rish oson:</p>
<ul>
<li>kasrni natural songa bo'lish: $\frac{a}{b} : n = \frac{a}{b} \cdot \frac{1}{n} = \frac{a}{b \cdot n}$, masalan $\frac{3}{4} : 6 = \frac{3}{24} = \frac{1}{8}$;</li>
<li>natural sonni kasrga bo'lish: $n : \frac{a}{b} = n \cdot \frac{b}{a}$, masalan $5 : \frac{5}{6} = 5 \cdot \frac{6}{5} = 6$.</li>
</ul>
<p>Demak, bitta qoida — "teskarisiga ko'paytir" — barcha bo'lish turlarini qamrab oladi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Aralash sonning butun va kasr qismlarini alohida bo'lish. Masalan, $3\frac{1}{2} : 1\frac{1}{4}$ da "$3 : 1 = 3$ va $\frac{1}{2} : \frac{1}{4} = 2$, demak 5" deb yozish xato. To'g'risi: $\frac{7}{2} \cdot \frac{4}{5} = \frac{14}{5} = 2\frac{4}{5}$. Avval albatta noto'g'ri kasrga aylantiring!</div>

<h3>Bo'lish yordamida noma'lumni topish va ifodalarni hisoblash</h3>
<p>Bo'lish — ko'paytirishga teskari amal. Shuning uchun <b>noma'lum ko'paytuvchini</b> topish uchun ko'paytmani ma'lum ko'paytuvchiga bo'lamiz: agar $x \cdot \frac{c}{d} = \frac{a}{b}$ bo'lsa, $x = \frac{a}{b} : \frac{c}{d}$.</p>
<div class="box ex"><b>11-misol.</b> Tenglamani yeching: $x \cdot \frac{3}{4} = \frac{9}{10}$.
<ol class="steps">
<li>$x$ — noma'lum ko'paytuvchi: $x = \frac{9}{10} : \frac{3}{4}$.</li>
<li>$\frac{9}{10} \cdot \frac{4}{3} = \frac{3 \cdot 2}{5 \cdot 1} = \frac{6}{5}$.</li>
<li>Tekshiruv: $\frac{6}{5} \cdot \frac{3}{4} = \frac{18}{20} = \frac{9}{10}$ ✓.</li>
</ol>
<p><b>Javob:</b> $x = \frac{6}{5} = 1\frac{1}{5}$.</p></div>
<div class="box ex"><b>12-misol.</b> Hisoblang: $\left(\frac{1}{2} + \frac{1}{3}\right) : \frac{5}{12}$.
<ol class="steps">
<li>Avval qavs ichi: $\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.</li>
<li>$\frac{5}{6} : \frac{5}{12} = \frac{5}{6} \cdot \frac{12}{5} = 2$.</li>
</ol>
<p><b>Javob:</b> 2.</p></div>
<div class="box rule"><b>Qoida.</b> Qavssiz ifodada ko'paytirish va bo'lish <b>chapdan o'ngga</b>, ketma-ket bajariladi: $\frac{3}{5} : \frac{3}{10} \cdot \frac{1}{4} = 2 \cdot \frac{1}{4} = \frac{1}{2}$. Agar avval $\frac{3}{10} \cdot \frac{1}{4}$ ni hisoblasak, noto'g'ri javob (8) chiqadi.</div>

<h3>Hayotda: idishlar, vaqt va tezlik</h3>
<p>Kasrlarni bo'lish "nechta?" degan savol tug'ilgan har qanday vaziyatda kerak bo'ladi.</p>
<div class="box ex"><b>13-misol.</b> Musobaqada Ravshanga boshqotirmalar uchun $\frac{3}{4}$ soat berildi. Har bir boshqotirmaga $\frac{1}{12}$ soat ajratilgan. Ravshan nechta boshqotirma yechishi kerak?
<ol class="steps">
<li>$\frac{3}{4}$ soatda $\frac{1}{12}$ soat nechta sig'adi: $\frac{3}{4} : \frac{1}{12}$.</li>
<li>$\frac{3}{4} \cdot 12 = \frac{36}{4} = 9$.</li>
<li>Minutlarda tekshiramiz: $\frac{3}{4}$ soat = 45 min, $\frac{1}{12}$ soat = 5 min, $45 : 5 = 9$ ✓.</li>
</ol>
<p><b>Javob:</b> 9 ta boshqotirma.</p></div>
<div class="box ex"><b>14-misol.</b> Piyoda $\frac{3}{4}$ km yo'lni $\frac{1}{4}$ soatda bosib o'tdi. Uning tezligini toping.
<ol class="steps">
<li>Tezlik = masofa : vaqt $= \frac{3}{4} : \frac{1}{4}$.</li>
<li>Maxrajlar bir xil: $3 : 1 = 3$.</li>
</ol>
<p><b>Javob:</b> 3 km/soat.</p></div>
<div class="box fact"><b>Hayotda.</b> Oshpazlar retseptlarda doim kasrlarni bo'lishadi: "$\frac{3}{4}$ piyola un bor, bitta vafliga $\frac{1}{8}$ piyola kerak — nechta vafli chiqadi?" ($\frac{3}{4} : \frac{1}{8} = 6$). Duradgorlar taxtani teng bo'laklarga kesishda, dorixonachilar dori dozasini hisoblashda, haydovchilar esa yoqilg'i sarfini topishda xuddi shu amalni bajarishadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Teskarisini <b>bo'linuvchidan</b> olish yoki ikkala kasrni ham ag'darish. To'g'ri: faqat <b>bo'luvchi</b> (ikkinchi kasr) ag'dariladi. $\frac{2}{5} : \frac{4}{7}$: to'g'ri — $\frac{2}{5} \cdot \frac{7}{4} = \frac{7}{10}$; noto'g'ri — $\frac{5}{2} \cdot \frac{4}{7} = \frac{10}{7}$ (bu teskari javob!). Shubha bo'lsa, ko'paytirish bilan tekshiring: $\frac{7}{10} \cdot \frac{4}{7} = \frac{4}{10} = \frac{2}{5}$ ✓.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Bo'lishni ko'paytirishga almashtirmasdan turib <b>xochsimon</b> qisqartirish. $\frac{2}{9} : \frac{3}{4}$ da "2 bilan 4 ni qisqartirib" $\frac{1}{9} : \frac{3}{2} = \frac{2}{27}$ olish — xato. To'g'risi: avval $\frac{2}{9} \cdot \frac{4}{3} = \frac{8}{27}$. Xochsimon qisqartirish faqat <b>ko'paytirish</b> belgisi yozilgandan keyin bajariladi, chunki shundagina birinchi kasrning surati bilan ikkinchi kasrning (ag'darilgan) maxraji yonma-yon turadi.</div>

<h3>Qiziqarli usul: surat suratga, maxraj maxrajga</h3>
<p>Kasrlarni ko'paytirishda surat suratga, maxraj maxrajga ko'paytiriladi. Bo'lishda ham shunga o'xshash usul bor, lekin u faqat bo'linish qoldiqsiz bajarilganda qulay:</p>
$$\frac{a}{b} : \frac{c}{d} = \frac{a : c}{b : d}.$$
<p>Masalan, $\frac{8}{15} : \frac{4}{5} = \frac{8 : 4}{15 : 5} = \frac{2}{3}$. Qoida bo'yicha tekshiramiz: $\frac{8}{15} \cdot \frac{5}{4} = \frac{2}{3}$ ✓. Yoki $\frac{9}{20} : \frac{3}{10} = \frac{3}{2}$. Agar suratlar yoki maxrajlar qoldiqsiz bo'linmasa (masalan, $\frac{5}{12} : \frac{2}{3}$), bu usul noqulay — asosiy qoidadan foydalaning.</p>
<div class="box fact"><b>Tarixdan.</b> Kasrlarni bo'lishda bo'luvchini "ag'darib" ko'paytirish usulini qadimgi hind matematiklari bilgan. IX asrda yashagan Mahavira o'zining "Ganita-sara-sangraha" asarida kasrga bo'lish uchun uning surat va maxrajini almashtirib, so'ng ko'paytirish kerakligini aniq yozib qoldirgan. Bo'lishning "÷" belgisini esa 1659-yilda shveytsariyalik matematik Iogann Ran kiritgan; ikki nuqta ":" belgisini bo'lish uchun nemis olimi G. Leybnits ommalashtirgan. Bizning darsliklarda ikkala belgi ham uchraydi: $\frac{4}{5} \div \frac{1}{10}$ va $\frac{4}{5} : \frac{1}{10}$ — bir xil ma'noda.</div>
<div class="box fact"><b>Qiziqarli fakt.</b> "Teskarisiga ko'paytirish" g'oyasi kasrlardan ancha uzoqqa boradi. Keyinchalik siz algebra, matritsalar va hatto kompyuter grafikasida "teskari element" tushunchasini uchratasiz — u yerda ham bo'lish amali teskari elementga ko'paytirish orqali aniqlanadi.</div>

<h3>Xulosa</h3>
<ul>
<li>$\frac{a}{b} : \frac{c}{d}$ — "$\frac{a}{b}$ ning ichida $\frac{c}{d}$ nechta sig'adi?" degan savolga javob. Bo'linmani bo'luvchiga ko'paytirsak, bo'linuvchi chiqadi.</li>
<li>Ko'paytmasi 1 ga teng sonlar — o'zaro teskari: $\frac{a}{b}$ ning teskarisi $\frac{b}{a}$; $n$ ning teskarisi $\frac{1}{n}$; 0 ning teskarisi yo'q.</li>
<li>Asosiy qoida: $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}$ — bo'linuvchi o'z holida, ":" o'rniga "·", bo'luvchining teskarisi.</li>
<li>Bir xil maxrajda: $\frac{a}{n} : \frac{b}{n} = \frac{a}{b}$.</li>
<li>Aralash sonlar avval noto'g'ri kasrga aylantiriladi; qisqartirish ko'paytirishga o'tgandan keyin bajariladi.</li>
<li>1 dan kichik songa bo'lganda natija kattalashadi, 1 dan katta songa bo'lganda kichrayadi.</li>
<li>Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi. Javobni doim ko'paytirish bilan tekshiring.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Chizma yordamida toping: $\frac{1}{2} : \frac{1}{6}$. Yarim tortning ichida "oltidan bir" bo'lak nechta sig'adi?`,
      steps: String.raw`<ol class="steps"><li>Tortni 6 ta teng bo'lakka bo'lamiz. Yarim tort — bu 3 ta shunday bo'lak: $\frac{1}{2} = \frac{3}{6}$.</li><li>$\frac{3}{6}$ da $\frac{1}{6}$ uch marta sig'adi.</li><li>Qoida bilan: $\frac{1}{2} \cdot 6 = 3$. Tekshiruv: $3 \cdot \frac{1}{6} = \frac{1}{2}$ ✓.</li></ol>`,
      a: String.raw`3`
    },
    {
      q: String.raw`Bir xil maxrajga keltirib hisoblang: $\frac{2}{5} : \frac{1}{10}$.`,
      steps: String.raw`<ol class="steps"><li>$\frac{2}{5} = \frac{4}{10}$.</li><li>$\frac{4}{10} : \frac{1}{10} = 4 : 1 = 4$.</li></ol>`,
      a: String.raw`4`
    },
    {
      q: String.raw`Teskari sonlarni yozing: a) $\frac{4}{9}$; b) $6$; c) $1\frac{2}{3}$.`,
      steps: String.raw`<ol class="steps"><li>a) Kasrni ag'daramiz: $\frac{9}{4}$.</li><li>b) $6 = \frac{6}{1}$, teskarisi $\frac{1}{6}$.</li><li>c) Avval noto'g'ri kasr: $1\frac{2}{3} = \frac{5}{3}$; teskarisi $\frac{3}{5}$.</li></ol><p>Tekshiruv: $\frac{5}{3} \cdot \frac{3}{5} = 1$ ✓.</p>`,
      a: String.raw`a) 9/4; b) 1/6; c) 3/5`
    },
    {
      q: String.raw`Hisoblang: $\frac{5}{6} : \frac{1}{3}$.`,
      steps: String.raw`<ol class="steps"><li>Bo'luvchining teskarisi: $\frac{3}{1}$.</li><li>$\frac{5}{6} \cdot \frac{3}{1} = \frac{5 \cdot 1}{2 \cdot 1} = \frac{5}{2}$ (3 va 6 ni 3 ga qisqartirdik).</li><li>$\frac{5}{2} = 2\frac{1}{2}$.</li></ol>`,
      a: String.raw`5/2 = 2 1/2`
    },
    {
      q: String.raw`Hisoblang: $\frac{3}{8} : \frac{3}{4}$. Natija 1 dan katta bo'ladimi yoki kichik? Avval chamalang.`,
      steps: String.raw`<ol class="steps"><li>Chamalash: bo'luvchi $\frac{3}{4}$ bo'linuvchi $\frac{3}{8}$ dan katta — natija 1 dan kichik.</li><li>$\frac{3}{8} \cdot \frac{4}{3} = \frac{1 \cdot 1}{2 \cdot 1} = \frac{1}{2}$.</li></ol>`,
      a: String.raw`1/2`
    },
    {
      q: String.raw`Hisoblang: $\frac{5}{12} : \frac{2}{3}$.`,
      steps: String.raw`<ol class="steps"><li>$\frac{5}{12} \cdot \frac{3}{2}$.</li><li>3 va 12 ni 3 ga qisqartiramiz: $\frac{5 \cdot 1}{4 \cdot 2} = \frac{5}{8}$.</li><li>Tekshiruv: $\frac{5}{8} \cdot \frac{2}{3} = \frac{10}{24} = \frac{5}{12}$ ✓.</li></ol>`,
      a: String.raw`5/8`
    },
    {
      q: String.raw`$\frac{8}{15} : \frac{4}{5}$ ni ikki usulda hisoblang: asosiy qoida bilan va "surat suratga, maxraj maxrajga" usuli bilan.`,
      steps: String.raw`<ol class="steps"><li>Qoida: $\frac{8}{15} \cdot \frac{5}{4} = \frac{2 \cdot 1}{3 \cdot 1} = \frac{2}{3}$.</li><li>Ikkinchi usul: $8 : 4 = 2$, $15 : 5 = 3$, demak $\frac{2}{3}$.</li><li>Natijalar bir xil ✓.</li></ol>`,
      a: String.raw`2/3`
    },
    {
      q: String.raw`Hisoblang: $3\frac{1}{3} : 2\frac{2}{9}$.`,
      steps: String.raw`<ol class="steps"><li>Noto'g'ri kasrlarga aylantiramiz: $3\frac{1}{3} = \frac{10}{3}$, $2\frac{2}{9} = \frac{20}{9}$.</li><li>$\frac{10}{3} \cdot \frac{9}{20}$.</li><li>10 va 20 ni 10 ga, 9 va 3 ni 3 ga qisqartiramiz: $\frac{1 \cdot 3}{1 \cdot 2} = \frac{3}{2}$.</li><li>$\frac{3}{2} = 1\frac{1}{2}$.</li></ol>`,
      a: String.raw`3/2 = 1 1/2`
    },
    {
      q: String.raw`Tenglamani yeching: $x \cdot \frac{5}{6} = \frac{10}{21}$.`,
      steps: String.raw`<ol class="steps"><li>Noma'lum ko'paytuvchi: $x = \frac{10}{21} : \frac{5}{6}$.</li><li>$\frac{10}{21} \cdot \frac{6}{5} = \frac{2 \cdot 2}{7 \cdot 1} = \frac{4}{7}$ (10 va 5 ni 5 ga, 6 va 21 ni 3 ga qisqartirdik).</li><li>Tekshiruv: $\frac{4}{7} \cdot \frac{5}{6} = \frac{20}{42} = \frac{10}{21}$ ✓.</li></ol>`,
      a: String.raw`x = 4/7`
    },
    {
      q: String.raw`Hisoblang: $\left(\frac{3}{4} - \frac{1}{3}\right) : \frac{5}{6}$.`,
      steps: String.raw`<ol class="steps"><li>Qavs ichi: $\frac{3}{4} - \frac{1}{3} = \frac{9}{12} - \frac{4}{12} = \frac{5}{12}$.</li><li>$\frac{5}{12} : \frac{5}{6} = \frac{5}{12} \cdot \frac{6}{5} = \frac{1}{2}$.</li></ol>`,
      a: String.raw`1/2`
    },
    {
      q: String.raw`Bog'bon $\frac{5}{6}$ gektar yerni har biri $\frac{5}{24}$ gektardan iborat teng uchastkalarga bo'ldi. Nechta uchastka hosil bo'ldi?`,
      steps: String.raw`<ol class="steps"><li>$\frac{5}{6}$ ning ichida $\frac{5}{24}$ nechta sig'adi: $\frac{5}{6} : \frac{5}{24}$.</li><li>$\frac{5}{6} \cdot \frac{24}{5} = \frac{24}{6} = 4$.</li></ol>`,
      a: String.raw`4 ta uchastka`
    },
    {
      q: String.raw`Avtomobil $\frac{2}{3}$ soatda 50 km yo'l bosdi. Uning tezligini (km/soat) toping.`,
      steps: String.raw`<ol class="steps"><li>Tezlik = masofa : vaqt $= 50 : \frac{2}{3}$.</li><li>$50 \cdot \frac{3}{2} = \frac{150}{2} = 75$.</li><li>Mantiqiy tekshiruv: 1 soatdan kam vaqtda 50 km — demak, tezlik 50 dan katta bo'lishi kerak ✓.</li></ol>`,
      a: String.raw`75 km/soat`
    }
  ],
  homework: [
    { q: String.raw`Hisoblang: $\frac{1}{2} : \frac{1}{4}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing (masalan 3/4).`, a: ["2"], hint: String.raw`Yarimning ichida nechta chorak bor?` },
    { q: String.raw`Hisoblang: $\frac{1}{2} : \frac{1}{10}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["5"] },
    { q: String.raw`Hisoblang: $\frac{2}{5} : \frac{1}{10}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["4"] },
    { q: String.raw`Hisoblang: $\frac{6}{7} : \frac{2}{7}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["3"], hint: String.raw`Maxrajlar bir xil — suratlarni bo'ling.` },
    { q: String.raw`$\frac{5}{8}$ ga teskari sonni yozing (masalan 3/4 ko'rinishida).`, a: ["8/5"] },
    { q: String.raw`7 ga teskari sonni yozing (kasr ko'rinishida, masalan 1/2).`, a: ["1/7"] },
    { q: String.raw`$1\frac{3}{4}$ ga teskari sonni yozing (qisqarmas kasr ko'rinishida).`, a: ["4/7"], hint: String.raw`Avval aralash sonni noto'g'ri kasrga aylantiring.` },
    { q: String.raw`Hisoblang: $\frac{5}{6} : \frac{1}{3}$. Javobni qisqarmas kasr ko'rinishida yozing; aralash son chiqsa, uni noto'g'ri kasr (masalan 7/4) ko'rinishida yozing.`, a: ["5/2", "2.5"] },
    { q: String.raw`Hisoblang: $\frac{5}{12} : \frac{2}{3}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["5/8", "0.625"] },
    { q: String.raw`Hisoblang: $\frac{2}{3} : \frac{7}{12}$. Javobni qisqarmas kasr ko'rinishida yozing (aralash sonni noto'g'ri kasr ko'rinishida, masalan 7/4).`, a: ["8/7"] },
    { q: String.raw`Hisoblang: $\frac{4}{15} : \frac{4}{5}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/3"] },
    { q: String.raw`Hisoblang: $\frac{2}{3} : \frac{4}{9}$. Javobni qisqarmas kasr ko'rinishida yozing (aralash sonni noto'g'ri kasr ko'rinishida).`, a: ["3/2", "1.5"] },
    { q: String.raw`Hisoblang: $\frac{8}{21} : \frac{4}{7}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/3"] },
    { q: String.raw`Hisoblang: $\frac{3}{8} : \frac{9}{16}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/3"], hint: String.raw`Ko'paytirishga o'tgach, 3 va 9 ni, 16 va 8 ni qisqartiring.` },
    { q: String.raw`Hisoblang: $2\frac{1}{2} : 1\frac{1}{4}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["2"] },
    { q: String.raw`Hisoblang: $3\frac{1}{3} : \frac{5}{6}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["4"] },
    { q: String.raw`Hisoblang: $1\frac{3}{5} : 2\frac{2}{5}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["2/3"] },
    { q: String.raw`Hisoblang: $4\frac{1}{2} : \frac{3}{4}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["6"] },
    { q: String.raw`Hisoblang: $\frac{7}{8} : 1\frac{3}{4}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/2", "0.5"] },
    { q: String.raw`Hisoblang: $5 : \frac{5}{6}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["6"] },
    { q: String.raw`Hisoblang: $\frac{3}{4} : 6$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/8", "0.125"] },
    { q: String.raw`Tenglamani yeching: $x \cdot \frac{3}{4} = \frac{9}{10}$. $x$ ni qisqarmas kasr ko'rinishida yozing (aralash sonni noto'g'ri kasr ko'rinishida).`, a: ["6/5", "1.2"] },
    { q: String.raw`Tenglamani yeching: $\frac{2}{3} \cdot x = \frac{8}{15}$. $x$ ni qisqarmas kasr ko'rinishida yozing.`, a: ["4/5", "0.8"] },
    { q: String.raw`Hisoblang: $\left(\frac{1}{2} + \frac{1}{3}\right) : \frac{5}{12}$. Javobni natural son yoki qisqarmas kasr ko'rinishida yozing.`, a: ["2"] },
    { q: String.raw`Hisoblang (amallarni chapdan o'ngga bajaring): $\frac{3}{5} : \frac{3}{10} \cdot \frac{1}{4}$. Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["1/2", "0.5"], hint: String.raw`Avval bo'lishni, keyin ko'paytirishni bajaring.` },
    { q: String.raw`$\frac{4}{5} : \frac{1}{2}$ bo'linma $\frac{4}{5}$ dan katta bo'ladimi? (ha yoki yo'q)`, a: ["ha"], hint: String.raw`Bo'luvchi 1 dan kichikmi yoki kattami?` },
    { q: String.raw`Musobaqada Ravshanga boshqotirmalar uchun $\frac{3}{4}$ soat berildi. Har bir boshqotirmaga $\frac{1}{12}$ soat ajratilgan. Ravshan nechta boshqotirma yechishi kerak?`, a: ["9"] },
    { q: String.raw`Surayyoda $\frac{3}{4}$ piyola un bor. Bitta vafli uchun $\frac{1}{8}$ piyola un kerak. Surayyo nechta vafli tayyorlay oladi?`, a: ["6"] },
    { q: String.raw`Solihada $\frac{3}{5}$ kg bodroq bor edi. U bodroqni $\frac{3}{15}$ kg dan paketlarga qadoqladi. Necha paket bo'ldi?`, a: ["3"] },
    { q: String.raw`Idishda $\frac{9}{10}$ l sharbat bor. Uni $\frac{3}{20}$ l li stakanlarga quyishdi. Nechta stakan to'ldi?`, a: ["6"] },
    { q: String.raw`Uzunligi $\frac{7}{8}$ m bo'lgan tasma uzunligi $\frac{7}{24}$ m dan bo'lgan teng bo'laklarga kesildi. Nechta bo'lak chiqdi?`, a: ["3"] },
    { q: String.raw`Bidonda $2\frac{1}{4}$ l sut bor. Uni $\frac{3}{8}$ l li krujkalarga quyishdi. Nechta krujka to'ldi?`, a: ["6"] },
    { q: String.raw`Piyoda $\frac{3}{4}$ km yo'lni $\frac{1}{4}$ soatda bosib o'tdi. Uning tezligi necha km/soat? (Faqat sonni yozing.)`, a: ["3"] },
    { q: String.raw`Velosipedchi $5\frac{1}{2}$ km yo'lni $\frac{2}{3}$ soatda bosib o'tdi. Uning tezligini km/soatda toping. Javobni qisqarmas noto'g'ri kasr ko'rinishida yozing (masalan 17/4).`, a: ["33/4", "8.25"] },
    { q: String.raw`To'g'ri to'rtburchak shaklidagi gilamning yuzi $\frac{3}{5}$ m², eni $\frac{3}{4}$ m. Uning bo'yi necha metr? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["4/5", "0.8"], hint: String.raw`Bo'yi = yuzi : eni.` },
    { q: String.raw`Qaysi sonning $\frac{2}{3}$ qismi $\frac{3}{5}$ ga teng? Javobni qisqarmas kasr ko'rinishida yozing.`, a: ["9/10", "0.9"], hint: String.raw`Noma'lum son $\cdot \frac{2}{3} = \frac{3}{5}$.` },
    { q: String.raw`★ Hisoblang: $\left(\frac{1}{2} : \frac{1}{3}\right) : \left(\frac{1}{4} : \frac{1}{5}\right)$. Javobni qisqarmas kasr ko'rinishida yozing (aralash sonni noto'g'ri kasr ko'rinishida).`, a: ["6/5", "1.2"] },
    { q: String.raw`★ Hisoblang (chapdan o'ngga): $\frac{1}{2} : \frac{2}{3} : \frac{3}{4} : \frac{4}{5}$. Javobni qisqarmas kasr ko'rinishida yozing (aralash sonni noto'g'ri kasr ko'rinishida).`, a: ["5/4", "1.25"], hint: String.raw`Har bir bo'lishni teskarisiga ko'paytirish bilan almashtiring — ko'p ko'paytuvchilar qisqaradi.` },
    { q: String.raw`★ $\frac{3}{4} : \frac{n}{20}$ bo'linma natural son bo'ladigan nechta natural $n$ soni bor?`, a: ["4"], hint: String.raw`Bo'linmani $n$ orqali soddalashtiring.` },
    { q: String.raw`★ Toshbaqa $\frac{2}{5}$ m masofani $\frac{1}{6}$ minutda bosib o'tadi. Shu tezlikda u 6 m ni necha minutda bosib o'tadi? Javobni qisqarmas kasr ko'rinishida yozing (masalan 7/2).`, a: ["5/2", "2.5"], hint: String.raw`Avval 1 minutdagi masofani (tezlikni) toping.` }
  ],
  test: [
    {
      q: String.raw`$\frac{3}{7}$ ga teskari son qaysi?`,
      o: [String.raw`$\frac{1}{7}$`, String.raw`$\frac{7}{3}$`, String.raw`$\frac{3}{7}$`, String.raw`$\frac{4}{7}$`],
      c: 1,
      e: String.raw`Teskari son — surat va maxraj o'rin almashgan kasr: $\frac{3}{7} \cdot \frac{7}{3} = 1$.`
    },
    {
      q: String.raw`$\frac{1}{2} : \frac{1}{4}$ nechaga teng?`,
      o: [String.raw`$\frac{1}{8}$`, String.raw`$\frac{1}{2}$`, String.raw`$8$`, String.raw`$2$`],
      c: 3,
      e: String.raw`Yarimda ikkita chorak bor: $\frac{1}{2} \cdot 4 = 2$. $\frac{1}{8}$ — bu ko'paytma, bo'linma emas.`
    },
    {
      q: String.raw`Kasrni kasrga bo'lish qoidasi qaysi?`,
      o: [String.raw`$\frac{a}{b} : \frac{c}{d} = \frac{a d}{b c}$`, String.raw`$\frac{a}{b} : \frac{c}{d} = \frac{b c}{a d}$`, String.raw`$\frac{a}{b} : \frac{c}{d} = \frac{a c}{b d}$`, String.raw`$\frac{a}{b} : \frac{c}{d} = \frac{b d}{a c}$`],
      c: 0,
      e: String.raw`Bo'linuvchi o'z holida qoladi, bo'luvchi ag'dariladi: $\frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}$.`
    },
    {
      q: String.raw`$\frac{5}{12} : \frac{5}{6}$ ni hisoblang.`,
      o: [String.raw`$\frac{25}{72}$`, String.raw`$2$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{6}{5}$`],
      c: 2,
      e: String.raw`$\frac{5}{12} \cdot \frac{6}{5} = \frac{6}{12} = \frac{1}{2}$. $\frac{25}{72}$ — ko'paytirib yuborilgan, 2 — teskari javob.`
    },
    {
      q: String.raw`$2\frac{1}{4} : \frac{3}{4}$ nechaga teng?`,
      o: [String.raw`$2\frac{1}{3}$`, String.raw`$3$`, String.raw`$\frac{27}{16}$`, String.raw`$\frac{1}{3}$`],
      c: 1,
      e: String.raw`$2\frac{1}{4} = \frac{9}{4}$; $\frac{9}{4} \cdot \frac{4}{3} = 3$. $2\frac{1}{3}$ — butun qismni alohida qoldirish xatosi.`
    },
    {
      q: String.raw`Tenglamani yeching: $x \cdot \frac{2}{5} = \frac{4}{15}$.`,
      o: [String.raw`$x = \frac{8}{75}$`, String.raw`$x = \frac{3}{2}$`, String.raw`$x = \frac{2}{15}$`, String.raw`$x = \frac{2}{3}$`],
      c: 3,
      e: String.raw`$x = \frac{4}{15} : \frac{2}{5} = \frac{4}{15} \cdot \frac{5}{2} = \frac{2}{3}$. Tekshiruv: $\frac{2}{3} \cdot \frac{2}{5} = \frac{4}{15}$ ✓.`
    },
    {
      q: String.raw`Qaysi bo'linma 1 dan katta?`,
      o: [String.raw`$\frac{3}{5} : \frac{4}{5}$`, String.raw`$\frac{2}{3} : \frac{5}{6}$`, String.raw`$\frac{7}{8} : \frac{3}{4}$`, String.raw`$\frac{1}{2} : \frac{5}{8}$`],
      c: 2,
      e: String.raw`Bo'linuvchi bo'luvchidan katta bo'lsa, bo'linma 1 dan katta: $\frac{7}{8} \gt \frac{6}{8} = \frac{3}{4}$, $\frac{7}{8} : \frac{3}{4} = \frac{7}{6}$. Qolganlari: $\frac{3}{4}$, $\frac{4}{5}$, $\frac{4}{5}$.`
    },
    {
      q: String.raw`$\frac{3}{4}$ kg konfet $\frac{3}{40}$ kg li qutichalarga joylandi. Nechta quticha kerak bo'ldi?`,
      o: [String.raw`$10$`, String.raw`$\frac{9}{160}$`, String.raw`$4$`, String.raw`$30$`],
      c: 0,
      e: String.raw`$\frac{3}{4} : \frac{3}{40} = \frac{3}{4} \cdot \frac{40}{3} = 10$.`
    },
    {
      q: String.raw`Piyoda $\frac{5}{6}$ km yo'lni $\frac{1}{3}$ soatda bosib o'tdi. Uning tezligi qancha?`,
      o: [String.raw`$\frac{5}{18}$ km/soat`, String.raw`$1\frac{1}{2}$ km/soat`, String.raw`$3$ km/soat`, String.raw`$2\frac{1}{2}$ km/soat`],
      c: 3,
      e: String.raw`Tezlik = masofa : vaqt $= \frac{5}{6} : \frac{1}{3} = \frac{5}{6} \cdot 3 = \frac{5}{2} = 2\frac{1}{2}$ km/soat.`
    },
    {
      q: String.raw`$\left(\frac{2}{3} : \frac{4}{9}\right) : 1\frac{1}{2}$ ifodaning qiymatini toping.`,
      o: [String.raw`$\frac{9}{4}$`, String.raw`$1$`, String.raw`$\frac{4}{9}$`, String.raw`$\frac{3}{2}$`],
      c: 1,
      e: String.raw`$\frac{2}{3} : \frac{4}{9} = \frac{2}{3} \cdot \frac{9}{4} = \frac{3}{2}$; $1\frac{1}{2} = \frac{3}{2}$; $\frac{3}{2} : \frac{3}{2} = 1$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1): \"To'g'ri kasrni to'g'ri kasrga bo'lish\" mavzusi, 36–40-betlar.",
    "Matematika darsligi, 1-qism (M6-1): \"Natural sonni to'g'ri kasrga bo'lish\" va \"Kasrlarga doir matnli masalalar\" mavzulari.",
    "Mahavira. \"Ganita-sara-sangraha\" (IX asr) — kasrlarni bo'lish qoidasi.",
    "F. Cajori. \"A History of Mathematical Notations\". Open Court, 1928–1929 — bo'lish belgilarining tarixi.",
    "Encyclopaedia Britannica: \"Fraction\", \"Mahavira\" maqolalari."
  ]
};
