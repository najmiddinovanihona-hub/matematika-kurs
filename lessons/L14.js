// 14-dars: O'zgaruvchan nisbatlar
export default {
  n: 14,
  title: "O'zgaruvchan nisbatlar",
  book: "M6-1, 72–81",
  goals: [
    "Bu darsdan keyin siz \"oldin\" va \"keyin\" nisbatlari berilgan masalada qaysi miqdor o'zgarmay qolganini aniqlay olasiz.",
    "Bu darsdan keyin siz o'zgarmas miqdorni ikkala nisbatda bir xil bo'laklar soniga keltirib (EKUK yordamida), \"1 bo'lak\" ni topa olasiz.",
    "Bu darsdan keyin siz uch turdagi masalalarni — bitta o'zgarmas miqdor, o'zgarmas yig'indi va o'zgarmas ayirma — chizma-model va nisbatlar jadvali bilan yecha olasiz.",
    "Bu darsdan keyin siz yosh, pul, uzatish va sotish haqidagi hayotiy masalalarni shu usullar bilan yechib, javobni tekshira olasiz."
  ],
  theory: String.raw`
<h3>Nisbat o'zgaradi, lekin nimadir doim o'zgarmay qoladi</h3>
<p>Oldingi darslarda nisbat nima ekanini, nisbatni qanday qisqartirish va kengaytirishni, uch miqdor nisbatini o'rgandik. Hozirgacha masalalarda vaziyat "qotib qolgan" edi: qutida qizil va ko'k qalamlar bor, ularning nisbati 3 : 5 — tamom. Hayotda esa narsalar doim o'zgaradi. Kimdir do'stiga stiker beradi, do'konda kulchalar sotiladi, savatga yangi olmalar solinadi, yillar o'tib odamlar ulg'ayadi. Shunda nisbat ham o'zgaradi: <b>oldin</b> bitta nisbat edi, <b>keyin</b> boshqasi bo'ldi.</p>
<p>Bunday masalalarni <b>o'zgaruvchan nisbatlar</b> haqidagi masalalar deymiz. Ularning hammasida bitta sir bor: nimadir o'zgarsa ham, <b>nimadir o'zgarmay qoladi</b>. Masalani yechishning kaliti — aynan shu o'zgarmas narsani topish.</p>
<div class="box def"><b>Ta'rif.</b> <b>O'zgaruvchan nisbat</b> masalasi — ikki (yoki undan ko'p) miqdorning nisbati biror hodisadan <b>oldin</b> va <b>keyin</b> berilgan masala. Hodisa: qo'shish, olib tashlash, bir-biriga berish, teng miqdorda sotish, vaqt o'tishi va hokazo.</div>
<p>Eslatib o'tamiz: nisbatning ikkala hadini bir xil songa ko'paytirsak, unga <b>teng nisbat</b> hosil bo'ladi: $2 : 3 = 4 : 6 = 6 : 9$. Bu xossa bugungi darsning asosiy quroli. Nisbatdagi har bir son — bu <b>bo'laklar soni</b>. "Sariq va yashil tugmalar nisbati 2 : 3" degani: sariq tugmalar 2 ta teng bo'lak, yashil tugmalar xuddi shunday 3 ta bo'lak. Bitta bo'lakda nechta tugma borligini hali bilmaymiz — buni topish masalaning maqsadi.</p>
<p>O'zgarmas narsa uch xil bo'lishi mumkin:</p>
<ol>
<li><b>Bitta miqdor o'zgarmaydi.</b> Masalan, faqat yashil tugmalar qo'shildi — sariqlar soni o'sha-o'sha.</li>
<li><b>Yig'indi o'zgarmaydi.</b> Biri ikkinchisiga berdi — jami soni o'zgarmadi.</li>
<li><b>Ayirma o'zgarmaydi.</b> Ikkalasiga bir xil son qo'shildi yoki ikkalasidan bir xil son olindi — farq o'zgarmadi.</li>
</ol>
<div class="box tip"><b>Eslab qoling.</b> Har bir o'zgaruvchan nisbat masalasini o'qiganda birinchi savol: "<b>Nima o'zgarmadi?</b>" Javob topilsa — masalaning yarmi yechildi.</div>

<h3>Asosiy g'oya: o'zgarmas narsani bir xil bo'laklar bilan ifodalash</h3>
<p>"Oldin" va "keyin" nisbatlaridagi bo'laklar odatda har xil o'lchamda bo'ladi. Masalan, oldin 2 : 3, keyin 4 : 9. Birinchi nisbatdagi "1 bo'lak" bilan ikkinchisidagi "1 bo'lak" bir xil emas! Ularni taqqoslab bo'lmaydi. Shuning uchun biz o'zgarmas miqdorni ikkala nisbatda <b>bir xil bo'laklar soni</b> bilan yozib olamiz. Buning uchun nisbatlardan birini (yoki ikkalasini) kengaytiramiz — kerakli son odatda ikki sonning <b>eng kichik umumiy karralisi</b> (EKUK) bo'ladi.</p>
<div class="box rule"><b>Qoida.</b> O'zgaruvchan nisbat masalasini yechish rejasi:
<ol>
<li>Nima o'zgarmaganini aniqlang: bitta miqdor, yig'indi yoki ayirma.</li>
<li>"Oldin" va "keyin" nisbatlarini jadvalga yozing (kerak bo'lsa, yig'indi yoki ayirma ustunini qo'shing).</li>
<li>O'zgarmas narsaga mos sonlarni EKUK yordamida tenglashtiring — nisbatlarni kengaytiring.</li>
<li>Endi bo'laklar bir xil o'lchamda. O'zgargan miqdor necha bo'lakka o'zgarganini toping va uni masaladagi son bilan solishtiring: "$n$ bo'lak = ...".</li>
<li>"1 bo'lak" ni toping, so'ng so'ralgan miqdorni hisoblang va tekshiring.</li>
</ol></div>
<p>Darslikda har bir masala ikki usulda yechiladi. <b>1-usul</b> — chizma-model: har bir miqdor to'g'ri to'rtburchak-chiziqcha shaklida chiziladi va bo'laklarga bo'linadi. <b>2-usul</b> — nisbatlar jadvali: sonlar bilan ishlaymiz, nisbatlarni ko'paytirib tenglashtiramiz. Ikkalasi ham bir xil fikrga asoslangan, faqat biri rasm, ikkinchisi son tilida. Quyida ikkalasini ham ko'rib chiqamiz.</p>

<h3>1-tur. Bitta miqdor o'zgarmaydi</h3>
<p>Agar masalada faqat bitta miqdorga nimadir qo'shilsa yoki undan olib tashlansa, ikkinchi miqdor o'zgarmaydi. Shu ikkinchi miqdorni ikkala nisbatda bir xil bo'laklar bilan yozamiz.</p>
<div class="box ex"><b>1-misol.</b> Maryamdagi sariq tugmalar sonining yashil tugmalar soniga nisbati 2 : 3 edi. U yana 27 ta yashil tugma sotib oldi. Shundan so'ng sariq va yashil tugmalar nisbati 4 : 9 bo'ldi. Dastlab unda nechta tugma bo'lgan?
<ol class="steps">
<li>Nima o'zgarmadi? Faqat yashil tugmalar sotib olindi — <b>sariq tugmalar soni o'zgarmadi</b>.</li>
<li>Sariqlar oldin 2 bo'lak, keyin 4 bo'lak. EKUK(2; 4) = 4. Birinchi nisbatni 2 ga ko'paytiramiz: $2 : 3 = 4 : 6$.</li>
<li>Endi: oldin $4 : 6$, keyin $4 : 9$. Sariqlar ikkalasida 4 bo'lak — bo'laklar bir xil o'lchamda.</li>
<li>Yashil tugmalar $9 - 6 = 3$ bo'lakka ko'paydi. Bu 27 ta tugma: $3$ bo'lak $= 27$, $1$ bo'lak $= 27 : 3 = 9$.</li>
<li>Dastlab jami $4 + 6 = 10$ bo'lak: $10 \cdot 9 = 90$ ta tugma.</li>
<li>Tekshiruv: dastlab sariq $36$, yashil $54$; $36 : 54 = 2 : 3$ ✓. Keyin yashil $54 + 27 = 81$; $36 : 81 = 4 : 9$ ✓.</li>
</ol>
<p><b>Javob:</b> 90 ta tugma.</p></div>
<figure class="fig"><svg viewBox="0 0 560 240" role="img" aria-label="Maryam tugmalari: oldin sariq 4 bo'lakcha, yashil 6 bo'lakcha; keyin sariq 4, yashil 9 bo'lakcha, qo'shilgan 3 bo'lakcha 27 ga teng">
<text x="10" y="22" fill="currentColor" font-size="16" font-weight="700">Oldin  2 : 3 = 4 : 6</text>
<text x="100" y="54" text-anchor="end" fill="currentColor" font-size="15">sariq</text>
<rect x="110" y="34" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="150" y="34" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="190" y="34" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="230" y="34" width="40" height="28" fill="var(--soft)" stroke="currentColor"/>
<text x="100" y="90" text-anchor="end" fill="currentColor" font-size="15">yashil</text>
<rect x="110" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="150" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="190" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="230" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="270" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="310" y="70" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/>
<text x="10" y="130" fill="currentColor" font-size="16" font-weight="700">Keyin  4 : 9</text>
<text x="100" y="162" text-anchor="end" fill="currentColor" font-size="15">sariq</text>
<rect x="110" y="142" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="150" y="142" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="190" y="142" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="230" y="142" width="40" height="28" fill="var(--soft)" stroke="currentColor"/>
<text x="100" y="198" text-anchor="end" fill="currentColor" font-size="15">yashil</text>
<rect x="110" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="150" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="190" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="230" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="270" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="310" y="178" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="350" y="178" width="40" height="28" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/><rect x="390" y="178" width="40" height="28" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/><rect x="430" y="178" width="40" height="28" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/>
<line x1="350" y1="216" x2="470" y2="216" stroke="var(--red)" stroke-width="2"/><line x1="350" y1="210" x2="350" y2="222" stroke="var(--red)" stroke-width="2"/><line x1="470" y1="210" x2="470" y2="222" stroke="var(--red)" stroke-width="2"/>
<text x="410" y="236" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">3 bo'lak = 27</text>
<text x="420" y="160" fill="currentColor" font-size="14">sariq o'zgarmadi</text>
</svg><figcaption>Sariq tugmalar o'zgarmagani uchun ularni ikkala holatda 4 ta bir xil bo'lakcha bilan chizamiz.</figcaption></figure>
<p>Miqdor kamaygan holatda ham xuddi shunday ishlaymiz.</p>
<div class="box ex"><b>2-misol.</b> Dastlab Farrux va Ravshandagi stikerlar nisbati 5 : 3 edi. Farrux 39 ta stikerini Madinaga berdi. Shundan so'ng Farrux va Ravshandagi stikerlar nisbati 7 : 12 bo'ldi. a) Farruxda dastlab nechta stiker bo'lgan? b) Hozir Farruxdagi stikerlar sonining ikkala boladagi jami stikerlar soniga nisbati qanday?
<ol class="steps">
<li>Farrux stikerlarni <b>Madinaga</b> berdi (Ravshanga emas!). Demak, <b>Ravshandagi stikerlar o'zgarmadi</b>.</li>
<li>Ravshan oldin 3 bo'lak, keyin 12 bo'lak. EKUK(3; 12) = 12. Birinchi nisbatni 4 ga ko'paytiramiz: $5 : 3 = 20 : 12$.</li>
<li>Oldin $20 : 12$, keyin $7 : 12$. Farruxning bo'laklari $20 - 7 = 13$ taga kamaydi.</li>
<li>$13$ bo'lak $= 39$, $1$ bo'lak $= 39 : 13 = 3$. Farrux dastlab $20 \cdot 3 = 60$ ta stikerga ega edi.</li>
<li>b) Hozir Farrux 7 bo'lak, ikkalasi birga $7 + 12 = 19$ bo'lak. Nisbat $7 : 19$.</li>
<li>Tekshiruv: Ravshan $12 \cdot 3 = 36$; oldin $60 : 36 = 5 : 3$ ✓; keyin $21 : 36 = 7 : 12$ ✓.</li>
</ol>
<p><b>Javob:</b> a) 60 ta; b) $7 : 19$.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "Farrux berdi" degan so'zni ko'rib, avtomatik ravishda "yig'indi o'zgarmaydi" deb o'ylash. Yig'indi faqat stikerlar <b>ikkinchi bolaga</b> berilganda o'zgarmaydi. Bu masalada stikerlar uchinchi odamga — Madinaga ketdi, shuning uchun jami kamaydi, o'zgarmagani esa Ravshanning stikerlari.</div>

<h3>2-tur. Yig'indi o'zgarmaydi — biri ikkinchisiga beradi</h3>
<p>Agar bir kishi ikkinchisiga (aynan masaladagi ikkinchisiga!) nimadir bersa, birinchisida kamayadi, ikkinchisida xuddi shuncha ko'payadi. Ikkalasining <b>jami</b> o'zgarmaydi. Bu holda jadvalga uchinchi ustun — "jami" ni qo'shamiz va aynan yig'indilarni tenglashtiramiz.</p>
<div class="box ex"><b>3-misol.</b> Ma'ruf va Nodirdagi sharlar nisbati 2 : 1 edi. Ma'rufda 48 ta shar bor. U nechta sharini Nodirga bersa, Ma'ruf va Nodirdagi sharlar nisbati 1 : 5 bo'ladi?
<ol class="steps">
<li>Ma'ruf sharlarni Nodirga beradi — <b>jami sharlar soni o'zgarmaydi</b>.</li>
<li>Jadval: oldin $2 : 1 : 3$ (Ma'ruf : Nodir : jami), keyin $1 : 5 : 6$.</li>
<li>Jami oldin 3, keyin 6. EKUK(3; 6) = 6. Oldingi nisbatni 2 ga ko'paytiramiz: $4 : 2 : 6$.</li>
<li>Ma'rufning bo'laklari 4 tadan 1 taga tushdi: u $4 - 1 = 3$ bo'lak berdi.</li>
<li>Ma'ruf dastlab 4 bo'lak $= 48$, $1$ bo'lak $= 12$. Bergani: $3 \cdot 12 = 36$ ta shar.</li>
<li>Tekshiruv: Nodir dastlab $2 \cdot 12 = 24$. Keyin Ma'ruf $12$, Nodir $24 + 36 = 60$; $12 : 60 = 1 : 5$ ✓.</li>
</ol>
<p><b>Javob:</b> 36 ta shar.</p></div>
<figure class="fig"><svg viewBox="0 0 560 210" role="img" aria-label="Ma'ruf va Nodir: jami 6 bo'lak o'zgarmaydi; oldin Ma'ruf 4 bo'lak, Nodir 2 bo'lak; keyin Ma'ruf 1 bo'lak, Nodir 5 bo'lak">
<text x="250" y="24" text-anchor="middle" fill="currentColor" font-size="15">Ma'ruf (48)</text><text x="460" y="24" text-anchor="middle" fill="currentColor" font-size="15">Nodir</text>
<text x="10" y="58" fill="currentColor" font-size="16" font-weight="700">Oldin</text>
<rect x="110" y="34" width="70" height="36" fill="var(--soft)" stroke="currentColor"/><rect x="180" y="34" width="70" height="36" fill="var(--soft)" stroke="currentColor"/><rect x="250" y="34" width="70" height="36" fill="var(--soft)" stroke="currentColor"/><rect x="320" y="34" width="70" height="36" fill="var(--soft)" stroke="currentColor"/><rect x="390" y="34" width="70" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="460" y="34" width="70" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/>
<text x="320" y="98" text-anchor="middle" fill="currentColor" font-size="15">jami 6 bo'lak = 72 (o'zgarmaydi)</text>
<text x="10" y="140" fill="currentColor" font-size="16" font-weight="700">Keyin</text>
<rect x="110" y="116" width="70" height="36" fill="var(--soft)" stroke="currentColor"/><rect x="180" y="116" width="70" height="36" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/><rect x="250" y="116" width="70" height="36" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/><rect x="320" y="116" width="70" height="36" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/><rect x="390" y="116" width="70" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="460" y="116" width="70" height="36" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/>
<line x1="180" y1="164" x2="390" y2="164" stroke="var(--red)" stroke-width="2"/><line x1="180" y1="158" x2="180" y2="170" stroke="var(--red)" stroke-width="2"/><line x1="390" y1="158" x2="390" y2="170" stroke="var(--red)" stroke-width="2"/>
<text x="285" y="190" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">Nodirga berildi: 3 bo'lak = 36</text>
<text x="145" y="190" text-anchor="middle" fill="currentColor" font-size="14">Ma'ruf</text>
</svg><figcaption>Jami o'zgarmaydi: 6 ta bir xil bo'lak. Ma'rufning 4 bo'lagidan 3 tasi Nodirga o'tdi.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> A xonadagi o'quvchilar sonining B xonadagi o'quvchilar soniga nisbati 5 : 7 edi. A xonadan 36 nafar o'quvchi B xonaga o'tdi. Shundan so'ng nisbat 1 : 3 bo'ldi. A xonada nechta o'quvchi qoldi?
<ol class="steps">
<li>O'quvchilar bir xonadan ikkinchisiga o'tdi — <b>jami o'zgarmadi</b>.</li>
<li>Jadval: oldin $5 : 7 : 12$, keyin $1 : 3 : 4$. EKUK(12; 4) = 12, keyingi nisbatni 3 ga ko'paytiramiz: $3 : 9 : 12$.</li>
<li>A xona $5 - 3 = 2$ bo'lak yo'qotdi: $2$ bo'lak $= 36$, $1$ bo'lak $= 18$.</li>
<li>A xonada qoldi: $3 \cdot 18 = 54$ nafar.</li>
<li>Tekshiruv: oldin $90$ va $126$ ($90 : 126 = 5 : 7$ ✓); keyin $54$ va $162$ ($54 : 162 = 1 : 3$ ✓).</li>
</ol>
<p><b>Javob:</b> 54 nafar o'quvchi.</p></div>

<h3>3-tur. Ayirma o'zgarmaydi — ikkalasiga teng miqdor qo'shiladi yoki olinadi</h3>
<p>Ikki sonning har biriga bir xil son qo'shsak (yoki har biridan bir xil son ayirsak), ularning <b>farqi</b> o'zgarmaydi: $(a + 5) - (b + 5) = a - b$. Shuning uchun bu turdagi masalalarda jadvalga "ayirma" ustunini qo'shamiz va ayirmalarni tenglashtiramiz.</p>
<div class="box ex"><b>5-misol.</b> Jahongirdagi ko'k va qizil qisqichlar nisbati 5 : 7 edi. U 15 ta ko'k va 15 ta qizil qisqich sotib oldi. Shundan so'ng nisbat 3 : 4 bo'ldi. Dastlab unda nechta qisqich bo'lgan?
<ol class="steps">
<li>Ikkalasiga 15 tadan qo'shildi — <b>ayirma o'zgarmadi</b>.</li>
<li>Ayirmalar: oldin $7 - 5 = 2$, keyin $4 - 3 = 1$. EKUK(2; 1) = 2, keyingi nisbatni 2 ga ko'paytiramiz: $3 : 4 = 6 : 8$.</li>
<li>Endi: oldin $5 : 7$, keyin $6 : 8$. Har bir rang 1 bo'lakka ko'paydi: $1$ bo'lak $= 15$.</li>
<li>Dastlab jami $5 + 7 = 12$ bo'lak: $12 \cdot 15 = 180$ ta qisqich.</li>
<li>Tekshiruv: $75 : 105 = 5 : 7$ ✓; $90 : 120 = 3 : 4$ ✓.</li>
</ol>
<p><b>Javob:</b> 180 ta qisqich.</p></div>
<figure class="fig"><svg viewBox="0 0 560 250" role="img" aria-label="Jahongir qisqichlari: oldin ko'k 5 bo'lak, qizil 7 bo'lak, farq 2 bo'lak; keyin har biriga 1 bo'lak qo'shildi, farq yana 2 bo'lak">
<text x="10" y="22" fill="currentColor" font-size="16" font-weight="700">Oldin  5 : 7</text>
<text x="100" y="54" text-anchor="end" fill="currentColor" font-size="15">ko'k</text>
<rect x="110" y="34" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="150" y="34" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="190" y="34" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="230" y="34" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="270" y="34" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/>
<text x="100" y="90" text-anchor="end" fill="currentColor" font-size="15">qizil</text>
<rect x="110" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="150" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="190" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="230" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="270" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="310" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><rect x="350" y="70" width="40" height="28" fill="var(--soft)" stroke="currentColor" stroke-width="3"/>
<text x="400" y="90" fill="currentColor" font-size="14">farq 2 bo'lak</text>
<text x="10" y="132" fill="currentColor" font-size="16" font-weight="700">Keyin  6 : 8 = 3 : 4</text>
<text x="100" y="164" text-anchor="end" fill="currentColor" font-size="15">ko'k</text>
<rect x="110" y="144" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="150" y="144" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="190" y="144" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="230" y="144" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="270" y="144" width="40" height="28" fill="var(--blue2)" fill-opacity="0.35" stroke="currentColor"/><rect x="310" y="144" width="40" height="28" fill="var(--red)" fill-opacity="0.4" stroke="currentColor"/>
<text x="100" y="200" text-anchor="end" fill="currentColor" font-size="15">qizil</text>
<rect x="110" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="150" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="190" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="230" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="270" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="310" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor"/><rect x="350" y="180" width="40" height="28" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><rect x="390" y="180" width="40" height="28" fill="var(--red)" fill-opacity="0.4" stroke="currentColor" stroke-width="3"/>
<text x="440" y="200" fill="currentColor" font-size="14">farq 2 bo'lak</text>
<text x="280" y="238" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">qo'shilgan 1 bo'lak = 15</text>
</svg><figcaption>Ikkalasiga 15 tadan qo'shildi — ikkala qatorga bittadan qizil bo'lak qo'shildi, farq esa o'sha-o'sha 2 bo'lak.</figcaption></figure>
<p>Ba'zan ayirmalarni tenglashtirish uchun <b>ikkala</b> nisbatni ham kengaytirishga to'g'ri keladi.</p>
<div class="box ex"><b>6-misol.</b> Qandolatchida jami 96 ta qulupnayli va shokoladli kulcha bor edi. Ularning nisbati 5 : 3 edi. Har bir turdan bir xil miqdorda sotilgach, nisbat 5 : 2 bo'ldi. Hammasi bo'lib nechta kulcha sotilgan?
<ol class="steps">
<li>Har turdan teng miqdorda sotildi — <b>ayirma o'zgarmadi</b>.</li>
<li>Ayirmalar: oldin $5 - 3 = 2$, keyin $5 - 2 = 3$. EKUK(2; 3) = 6.</li>
<li>Oldingi nisbatni 3 ga ko'paytiramiz: $15 : 9$ (ayirma 6). Keyingisini 2 ga: $10 : 4$ (ayirma 6).</li>
<li>Dastlab jami $15 + 9 = 24$ bo'lak $= 96$, $1$ bo'lak $= 4$.</li>
<li>Har turdan $15 - 10 = 5$ bo'lak sotildi, jami $5 + 5 = 10$ bo'lak: $10 \cdot 4 = 40$ ta.</li>
<li>Tekshiruv: dastlab $60$ va $36$; har biridan $20$ tadan sotildi: $40 : 16 = 5 : 2$ ✓.</li>
</ol>
<p><b>Javob:</b> 40 ta kulcha.</p></div>
<div class="box fact"><b>Hayotda.</b> Eng mashhur "o'zgarmas ayirma" — <b>yosh</b>. Ona qizidan 24 yosh katta bo'lsa, 10 yildan keyin ham, 50 yildan keyin ham 24 yosh katta bo'lib qoladi. Lekin yoshlar <b>nisbati</b> o'zgarib boradi: qiz 6 yoshda ona 30 yoshda ($5 : 1$), qiz 24 yoshda ona 48 yoshda ($2 : 1$). Vaqt o'tgan sari nisbat 1 : 1 ga yaqinlashib boradi, lekin hech qachon unga teng bo'lmaydi.</div>

<h3>Qaysi tur ekanini qanday bilamiz?</h3>
<p>Masalani o'qiyotganda quyidagi kalit so'zlarga e'tibor bering. Ular nima o'zgarmay qolganini aytib turadi.</p>
<table class="tbl">
<tr><th>Masalada nima bo'ldi?</th><th>Nima o'zgarmaydi?</th><th>Nimani tenglashtiramiz?</th></tr>
<tr><td>Faqat bittasiga qo'shildi yoki faqat bittasidan olindi (uchinchi odamga berildi, yo'qoldi, sotib olindi)</td><td>Ikkinchi miqdor</td><td>O'zgarmagan miqdorning bo'laklari</td></tr>
<tr><td>Biri ikkinchisiga berdi, bir xonadan boshqasiga o'tdi, bir idishdan ikkinchisiga quyildi</td><td>Yig'indi (jami)</td><td>"Jami" ustuni</td></tr>
<tr><td>Ikkalasiga teng qo'shildi, ikkalasidan teng sotildi/sarflandi, yillar o'tdi</td><td>Ayirma (farq)</td><td>"Ayirma" ustuni</td></tr>
</table>
<div class="box tip"><b>Eslab qoling.</b> Jadvalni har doim "Oldin" va "Keyin" qatorlari bilan chizing. Bir xil bo'lishi kerak bo'lgan ustunni rangli qalam bilan belgilang — shunda qaysi nisbatni nechaga ko'paytirish kerakligi darhol ko'rinadi.</div>
<div class="box ex"><b>7-misol.</b> Uch vaziyatni solishtiramiz. Dastlab Ali va Validagi yong'oqlar nisbati 3 : 1.
<ol class="steps">
<li>"Ali Valiga 10 ta yong'oq berdi" — yig'indi o'zgarmaydi.</li>
<li>"Ali 10 ta yong'oqni yeb qo'ydi" — Valining yong'oqlari o'zgarmaydi.</li>
<li>"Ikkalasiga buvisi 10 tadan yong'oq berdi" — ayirma o'zgarmaydi.</li>
</ol>
<p>Bir xil sonlar, lekin uch xil yechim yo'li! Shuning uchun masalani shoshilmasdan o'qish juda muhim.</p></div>

<h3>Ikkala miqdor turlicha o'zgarganda — "1 bo'lak" ni noma'lum deb olamiz</h3>
<p>Ba'zan na bitta miqdor, na yig'indi, na ayirma o'zgarmay qoladi. Masalan, birinchisiga 10 qo'shildi, ikkinchisidan 5 olindi. Bunda ham bo'laklar usuli ishlaydi, faqat "1 bo'lak" ni noma'lum son deb belgilab, tenglik tuzamiz.</p>
<div class="box ex"><b>8-misol.</b> Aka va ukadagi pullar nisbati 5 : 3 edi. Aka 2000 so'm sarfladi, uka esa onasidan 4000 so'm oldi. Shundan so'ng ularning pullari teng bo'lib qoldi. Har birida dastlab qancha pul bo'lgan?
<ol class="steps">
<li>1 bo'lakni $x$ so'm deylik. Aka $5x$, uka $3x$.</li>
<li>Keyin: aka $5x - 2000$, uka $3x + 4000$. Ular teng: $5x - 2000 = 3x + 4000$.</li>
<li>Ikki tomondan $3x$ ni ayiramiz va 2000 ni qo'shamiz: $2x = 6000$, $x = 3000$.</li>
<li>Aka $5 \cdot 3000 = 15\,000$ so'm, uka $3 \cdot 3000 = 9000$ so'm.</li>
<li>Tekshiruv: $15\,000 - 2000 = 13\,000$, $9000 + 4000 = 13\,000$ ✓.</li>
</ol>
<p><b>Javob:</b> aka 15 000 so'm, uka 9000 so'm.</p></div>
<p>Chizma-modelda bu shunday ko'rinadi: akaning 5 bo'lagidan 2000 olib tashlaymiz, ukaning 3 bo'lagiga 4000 qo'shamiz va ikki chiziqchani tenglashtiramiz. Ortiqcha 2 bo'lak $2000 + 4000 = 6000$ ga teng ekani ko'rinib turadi.</p>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Nisbatdagi sonlarni haqiqiy son deb o'ylash: "5 : 3 edi, 2 tasini berdi, 3 : 5 bo'ldi". Nisbat — bu bo'laklar soni, bitta bo'lakda 1 ta ham, 100 ta ham narsa bo'lishi mumkin. Masaladagi son (27, 39, 36) faqat <b>bir xil o'lchamli</b> bo'laklar bilan taqqoslanadi.</div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Nisbatlarni tenglashtirmasdan ayirish: Maryam masalasida "$9 - 3 = 6$ bo'lak = 27" deb yozish. Oldingi 3 bo'lak va keyingi 9 bo'lak har xil o'lchamda! Avval $2 : 3 = 4 : 6$ deb kengaytirish shart.</div>

<h3>Tekshirish — eng ishonchli yordamchi</h3>
<p>O'zgaruvchan nisbat masalasining javobini tekshirish juda oson va buni har doim qilish kerak. Topilgan sonlardan foydalanib, avval "oldin" nisbatini, keyin hodisani bajarib, "keyin" nisbatini hisoblaymiz. Ikkalasi ham shartdagiga teng chiqsa — javob to'g'ri.</p>
<ul>
<li>Sonlar <b>butun</b> chiqishi kerak (odamlar, tugmalar, sharlar yarimta bo'lmaydi). Agar "1 bo'lak = 4,5" chiqsa, ehtimol tenglashtirishda xato bor.</li>
<li>Berilgan narsa bor narsadan ko'p bo'lmasligi kerak: 30 ta shari bor bola 36 tasini bera olmaydi.</li>
<li>Javob savolga mos bo'lsin: "dastlab nechta?", "nechta qoldi?", "nechta berdi?" — bular har xil savollar.</li>
</ul>
<div class="box fact"><b>Tarixdan.</b> Nisbatlar haqidagi qat'iy nazariyani qadimgi yunon matematigi Evdoks yaratgan; u Evklidning "Negizlar" kitobining V kitobida bayon qilingan. Bugungi darsdagi chizma-model (bar model) usuli esa 1980-yillarda Singapur maktablarida keng tarqalgan va hozir dunyoning ko'p mamlakatlarida qo'llaniladi. U murakkab matnli masalalarni tenglamasiz, rasm yordamida yechishga imkon beradi. Keyinchalik algebrani o'rganganingizda "1 bo'lak" o'rniga $x$ yozasiz — 8-misolda buni allaqachon qildik.</div>

<h3>Xulosa</h3>
<ul>
<li>O'zgaruvchan nisbat masalasida birinchi savol: <b>nima o'zgarmadi?</b></li>
<li><b>Bitta miqdor</b> o'zgarmasa — shu miqdorning bo'laklarini ikkala nisbatda tenglashtiramiz.</li>
<li><b>Biri ikkinchisiga bersa</b> — yig'indi o'zgarmaydi, "jami" ustunini tenglashtiramiz.</li>
<li><b>Ikkalasiga teng qo'shilsa yoki olinsa</b> (yoshlar ham) — ayirma o'zgarmaydi, "ayirma" ustunini tenglashtiramiz.</li>
<li>Tenglashtirish uchun EKUK ishlatamiz; nisbatlarni shu songa yetkazib kengaytiramiz.</li>
<li>Bir xil o'lchamli bo'laklarda o'zgarishni topamiz: "$n$ bo'lak = son" → "1 bo'lak" → javob.</li>
<li>Ikkalasi turlicha o'zgarsa — 1 bo'lakni $x$ deb, tenglik tuzamiz.</li>
<li>Javobni har doim "oldin" va "keyin" nisbatlariga qo'yib tekshiramiz.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`Savatdagi yashil olmalar sonining qizil olmalar soniga nisbati 2 : 3 edi. Savatga 48 ta yangi qizil olma solindi. Shundan so'ng nisbat 4 : 9 bo'ldi. Savatda dastlab nechta olma bor edi?`,
      steps: String.raw`<ol class="steps"><li>Faqat qizil olma qo'shildi — yashil olmalar o'zgarmadi.</li><li>Yashil: oldin 2, keyin 4. $2 : 3 = 4 : 6$.</li><li>Qizil $9 - 6 = 3$ bo'lakka ko'paydi: $3$ bo'lak $= 48$, $1$ bo'lak $= 16$.</li><li>Dastlab $4 + 6 = 10$ bo'lak: $10 \cdot 16 = 160$.</li></ol><p>Tekshiruv: $64 : 96 = 2 : 3$ ✓, $64 : 144 = 4 : 9$ ✓.</p>`,
      a: String.raw`160 ta olma`
    },
    {
      q: String.raw`Sanobar opadagi qora tugmalar sonining oq tugmalar soniga nisbati 7 : 5 edi. U 39 ta qora tugmani yo'qotib qo'ydi. Shundan so'ng nisbat 3 : 4 bo'ldi. Dastlab nechta tugma bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Oq tugmalar o'zgarmadi: oldin 5, keyin 4 bo'lak. EKUK(5; 4) = 20.</li><li>$7 : 5 = 28 : 20$, $\;3 : 4 = 15 : 20$.</li><li>Qora tugmalar $28 - 15 = 13$ bo'lakka kamaydi: $13$ bo'lak $= 39$, $1$ bo'lak $= 3$.</li><li>Dastlab $28 + 20 = 48$ bo'lak: $48 \cdot 3 = 144$.</li></ol><p>Tekshiruv: $84 : 60 = 7 : 5$ ✓; $45 : 60 = 3 : 4$ ✓.</p>`,
      a: String.raw`144 ta tugma`
    },
    {
      q: String.raw`Sitora va Jamilaning jami 160 ta markasi bor edi, nisbati 3 : 5. Jamila bir nechta markasini Sitoraga bergach, nisbat 3 : 2 bo'ldi. Jamila Sitoraga nechta marka berdi?`,
      steps: String.raw`<ol class="steps"><li>Jamila Sitoraga berdi — yig'indi o'zgarmadi.</li><li>Jami: oldin 8, keyin 5. EKUK(8; 5) = 40: $3 : 5 : 8 = 15 : 25 : 40$, $\;3 : 2 : 5 = 24 : 16 : 40$.</li><li>$40$ bo'lak $= 160$, $1$ bo'lak $= 4$.</li><li>Jamila $25 - 16 = 9$ bo'lak berdi: $9 \cdot 4 = 36$.</li></ol><p>Tekshiruv: $60 + 36 = 96$, $100 - 36 = 64$; $96 : 64 = 3 : 2$ ✓.</p>`,
      a: String.raw`36 ta marka`
    },
    {
      q: String.raw`Lobardagi pechenyelar sonining Usmondagi pechenyelar soniga nisbati 1 : 2 edi. Usmon Lobarga 8 ta pechenye bergach, nisbat 3 : 2 bo'ldi. Lobarda dastlab nechta pechenye bor edi? Qaysi miqdor o'zgarmadi?`,
      steps: String.raw`<ol class="steps"><li>Usmon Lobarga berdi — jami o'zgarmadi.</li><li>Jami: oldin 3, keyin 5. EKUK = 15: $1 : 2 : 3 = 5 : 10 : 15$, $\;3 : 2 : 5 = 9 : 6 : 15$.</li><li>Lobar $9 - 5 = 4$ bo'lak oldi: $4$ bo'lak $= 8$, $1$ bo'lak $= 2$.</li><li>Lobar dastlab $5 \cdot 2 = 10$ ta.</li></ol><p>Tekshiruv: Lobar 10, Usmon 20; keyin 18 va 12; $18 : 12 = 3 : 2$ ✓.</p>`,
      a: String.raw`10 ta; yig'indi o'zgarmagan`
    },
    {
      q: String.raw`Dastlab Boburda 16 000 so'm, Javlonda 24 000 so'm bor edi. Har biri teng miqdorda pul sarfladi. Shundan so'ng qolgan pullar nisbati 3 : 5 bo'ldi. Har bir bola qanchadan pul sarflagan?`,
      steps: String.raw`<ol class="steps"><li>Teng sarflandi — ayirma o'zgarmadi: $24\,000 - 16\,000 = 8000$ so'm.</li><li>Keyingi nisbatda ayirma $5 - 3 = 2$ bo'lak. $2$ bo'lak $= 8000$, $1$ bo'lak $= 4000$.</li><li>Boburda qoldi $3 \cdot 4000 = 12\,000$ so'm.</li><li>Sarflagan: $16\,000 - 12\,000 = 4000$ so'm.</li></ol><p>Tekshiruv: Javlonda $20\,000$ qoldi; $12\,000 : 20\,000 = 3 : 5$ ✓.</p>`,
      a: String.raw`4000 so'mdan`
    },
    {
      q: String.raw`A zaldagi o'quvchilar sonining B zaldagi o'quvchilar soniga nisbati 5 : 8 edi. Har bir zaldan 18 nafardan o'quvchi chiqib ketgach, nisbat 3 : 5 bo'ldi. B zalda necha nafar o'quvchi qoldi?`,
      steps: String.raw`<ol class="steps"><li>Ikkalasidan teng chiqib ketdi — ayirma o'zgarmadi.</li><li>Ayirmalar: oldin 3, keyin 2. EKUK = 6: $5 : 8 = 10 : 16$, $\;3 : 5 = 9 : 15$.</li><li>Har zal 1 bo'lak kamaydi: $1$ bo'lak $= 18$.</li><li>B zalda qoldi: $15 \cdot 18 = 270$.</li></ol><p>Tekshiruv: oldin $180 : 288 = 5 : 8$ ✓; keyin $162 : 270 = 3 : 5$ ✓.</p>`,
      a: String.raw`270 nafar`
    },
    {
      q: String.raw`Gulnora opada jami 250 ta murabboli va pishloqli kulcha bor edi, nisbati 3 : 2. Ikki turdan bir xil miqdorda sotilgach, nisbat 3 : 1 bo'ldi. Gulnora opa nechta murabboli kulcha sotgan?`,
      steps: String.raw`<ol class="steps"><li>Teng sotildi — ayirma o'zgarmadi. Ayirmalar: oldin 1, keyin 2.</li><li>Oldingisini 2 ga ko'paytiramiz: $6 : 4$ (ayirma 2); keyingisi $3 : 1$ (ayirma 2).</li><li>Dastlab $6 + 4 = 10$ bo'lak $= 250$, $1$ bo'lak $= 25$.</li><li>Murabboli $6 - 3 = 3$ bo'lak sotildi: $3 \cdot 25 = 75$.</li></ol><p>Tekshiruv: $150 - 75 = 75$, $100 - 75 = 25$; $75 : 25 = 3 : 1$ ✓.</p>`,
      a: String.raw`75 ta`
    },
    {
      q: String.raw`Ravshan va Farruxdagi sharlar nisbati 1 : 2 edi. Ravshan 2 ta sharni Sardorga bergach, Ravshan va Farruxdagi sharlar nisbati 3 : 7 bo'ldi. Farruxda dastlab nechta shar bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Shar uchinchi bolaga (Sardorga) berildi — Farruxniki o'zgarmadi.</li><li>Farrux: oldin 2, keyin 7 bo'lak. EKUK = 14: $1 : 2 = 7 : 14$, $\;3 : 7 = 6 : 14$.</li><li>Ravshan $7 - 6 = 1$ bo'lak berdi: $1$ bo'lak $= 2$.</li><li>Farrux: $14 \cdot 2 = 28$.</li></ol><p>Tekshiruv: Ravshan 14, Farrux 28; keyin $12 : 28 = 3 : 7$ ✓.</p>`,
      a: String.raw`28 ta shar`
    },
    {
      q: String.raw`Mehri bir xil miqdordagi shokoladli va qaymoqli tortlarni pishirdi. U qo'shnisiga 10 ta shokoladli va 28 ta qaymoqli tort bergach, shokoladli tortlar sonining qaymoqli tortlar soniga nisbati 3 : 1 bo'ldi. U nechta shokoladli tort pishirgan?`,
      steps: String.raw`<ol class="steps"><li>Dastlab ikkalasi teng. Keyin shokoladli $28 - 10 = 18$ taga ko'p bo'lib qoldi (ayirma — 18).</li><li>Keyingi nisbat $3 : 1$, ayirma $2$ bo'lak: $2$ bo'lak $= 18$, $1$ bo'lak $= 9$.</li><li>Shokoladli qoldi $3 \cdot 9 = 27$, pishirgani $27 + 10 = 37$.</li></ol><p>Tekshiruv: qaymoqli $37 - 28 = 9$; $27 : 9 = 3 : 1$ ✓.</p>`,
      a: String.raw`37 ta`
    },
    {
      q: String.raw`Ikki qutidagi qalamlar nisbati 3 : 4 edi. Birinchi qutiga 5 ta, ikkinchisiga 2 ta qalam solingach, qalamlar soni tenglashdi. Dastlab ikkala qutida jami nechta qalam bo'lgan?`,
      steps: String.raw`<ol class="steps"><li>Hech narsa o'zgarmay qolmadi — 1 bo'lakni $x$ deymiz: $3x$ va $4x$.</li><li>Keyin: $3x + 5 = 4x + 2$.</li><li>$x = 3$. Qalamlar: $9$ va $12$.</li><li>Jami: $9 + 12 = 21$.</li></ol><p>Tekshiruv: $9 + 5 = 14$, $12 + 2 = 14$ ✓.</p>`,
      a: String.raw`21 ta qalam`
    }
  ],
  homework: [
    { q: String.raw`$4 : 5$ ga teng va birinchi hadi 12 bo'lgan nisbatning ikkinchi hadini toping.`, a: ["15"] },
    { q: String.raw`$3 : 7$ nisbatni ikkinchi hadi 21 bo'ladigan qilib kengaytiring. Birinchi hadi nechaga teng?`, a: ["9"] },
    { q: String.raw`$2 : 1$ nisbatni hadlari yig'indisi 6 bo'ladigan qilib kengaytiring. Birinchi hadi nechaga teng?`, a: ["4"], hint: String.raw`Hozirgi yig'indi 3; uni 6 ga yetkazish uchun nechaga ko'paytirish kerak?` },
    { q: String.raw`$5 : 3$ nisbatni hadlari ayirmasi 6 bo'ladigan qilib kengaytiring. Birinchi hadi nechaga teng?`, a: ["15"] },
    { q: String.raw`Ikki miqdor nisbati $3 : 4$, 1 bo'lak 7 ga teng. Ikkinchi miqdor nechaga teng?`, a: ["28"] },
    { q: String.raw`A va B miqdorlar nisbati 2 : 5 edi. A o'zgarmadi, B ga 18 qo'shildi va nisbat 1 : 4 bo'ldi. Dastlab B nechaga teng edi?`, a: ["30"] },
    { q: String.raw`Ko'k va sariq qalamlar nisbati 3 : 2 edi. Yana 10 ta ko'k qalam qo'shilgach, nisbat 2 : 1 bo'ldi. Dastlab jami nechta qalam bo'lgan?`, a: ["50"] },
    { q: String.raw`To'garakdagi qizlar sonining o'g'il bolalar soniga nisbati 5 : 4 edi. 6 nafar qiz to'garakni tark etgach, qizlar va o'g'il bolalar soni tenglashdi. To'garakda nechta o'g'il bola bor?`, a: ["24"] },
    { q: String.raw`Ikki xil bo'yoq nisbati 3 : 5 edi. Ikkinchi bo'yoqdan yana 24 banka keltirilgach, nisbat 3 : 7 bo'ldi. Dastlab jami necha banka bo'yoq bo'lgan?`, a: ["96"] },
    { q: String.raw`Kutubxona javonida badiiy va ilmiy kitoblar nisbati 4 : 3 edi. Javonga 15 ta ilmiy kitob qo'yilgach, nisbat 2 : 3 bo'ldi. Dastlab javonda nechta kitob bo'lgan?`, a: ["35"], hint: String.raw`Badiiy kitoblar o'zgarmadi: 4 va 2 ni tenglashtiring.` },
    { q: String.raw`Sulton va Doniyordagi markalar nisbati 7 : 4 edi. Sulton 30 ta markasini akasiga sovg'a qilgach, Sulton va Doniyordagi markalar nisbati 1 : 2 bo'ldi. Sultonda dastlab nechta marka bo'lgan?`, a: ["42"] },
    { q: String.raw`Oldingi masalada sovg'adan keyin Sultondagi markalar sonining ikkala bola jami markalari soniga nisbatini toping. Nisbatni qisqarmas ko'rinishda a:b deb yozing (masalan 3:4).`, a: ["1:3"] },
    { q: String.raw`Ali va Validagi yong'oqlar nisbati 3 : 1. Alida 60 ta yong'oq bor. Ali Valiga nechta yong'oq bersa, ularda yong'oqlar teng bo'ladi?`, a: ["20"] },
    { q: String.raw`Ikki do'stning jami 90 ta stikeri bor, nisbati 4 : 5. Birinchisi ikkinchisiga nechta stiker bersa, nisbat 1 : 2 bo'ladi?`, a: ["10"] },
    { q: String.raw`Ikki javondagi kitoblar nisbati 7 : 3 edi. Birinchi javondan ikkinchisiga 12 ta kitob olib qo'yilgach, javonlardagi kitoblar soni tenglashdi. Birinchi javonda dastlab nechta kitob bo'lgan?`, a: ["42"] },
    { q: String.raw`A va B guruhdagi o'quvchilar nisbati 3 : 2 edi. A guruhdan B guruhga 15 nafar o'quvchi o'tkazilgach, nisbat 2 : 3 bo'ldi. A guruhda necha nafar o'quvchi qoldi?`, a: ["30"] },
    { q: String.raw`Nilufar va Zarinadagi munchoqlar nisbati 2 : 5 edi. Zarina Nilufarga 18 ta munchoq bergach, nisbat 5 : 2 bo'ldi. Nilufarda dastlab nechta munchoq bo'lgan?`, a: ["12"] },
    { q: String.raw`Ikki idishda jami 40 litr suv bor, nisbati 5 : 3. Birinchi idishdan ikkinchisiga necha litr suv quyilsa, nisbat 3 : 5 bo'ladi?`, a: ["10"] },
    { q: String.raw`Onaning yoshi qizining yoshiga nisbati hozir 4 : 1. 6 yildan keyin bu nisbat 5 : 2 bo'ladi. Ona hozir necha yoshda?`, a: ["24"], hint: String.raw`Yoshlar ayirmasi o'zgarmaydi.` },
    { q: String.raw`Aka va ukaning yoshlari nisbati hozir 3 : 2. 4 yil oldin bu nisbat 5 : 3 edi. Uka hozir necha yoshda?`, a: ["16"] },
    { q: String.raw`Ikki qutidagi konfetlar nisbati 2 : 5 edi. Har bir qutiga 12 tadan konfet solingach, nisbat 1 : 2 bo'ldi. Dastlab ikkala qutida jami nechta konfet bo'lgan?`, a: ["84"] },
    { q: String.raw`Ikki savatdagi olmalar nisbati 7 : 4 edi. Har bir savatdan 10 tadan olma olingach, nisbat 5 : 2 bo'ldi. Birinchi savatda dastlab nechta olma bo'lgan?`, a: ["35"] },
    { q: String.raw`Azizda 30 000 so'm, Bekda 18 000 so'm bor edi. Ikkalasiga ham onasi bir xil miqdorda pul berdi. Shundan so'ng ulardagi pullar nisbati 4 : 3 bo'ldi. Ona har biriga necha so'm bergan? (Faqat sonni yozing.)`, a: ["18000"] },
    { q: String.raw`Malikada 50 000 so'm, Shahnozada 35 000 so'm bor edi. Ikkalasi ham bir xil miqdorda pul sarfladi va qolgan pullar nisbati 2 : 1 bo'ldi. Har biri necha so'm sarflagan? (Faqat sonni yozing.)`, a: ["20000"] },
    { q: String.raw`Do'konda jami 120 kg olma va nok bor edi, nisbati 7 : 5. Har biridan bir xil miqdorda sotilgach, nisbat 3 : 1 bo'ldi. Hammasi bo'lib necha kg meva sotilgan?`, a: ["80"] },
    { q: String.raw`Anvar Botirga 5 ta yong'oq berdi. Ikkala bola yong'oqlari haqida nima o'zgarmaydi: yig'indi yoki ayirma? (Bitta so'z bilan yozing.)`, a: ["yig'indi", "yigindi", "jami"] },
    { q: String.raw`Ikkala savatga 6 tadan olma solindi. Ikkala savatdagi olmalar haqida nima o'zgarmaydi: yig'indi yoki ayirma? (Bitta so'z bilan yozing.)`, a: ["ayirma", "farq"] },
    { q: String.raw`Ona va qizining yoshlari haqida 10 yildan keyin nima o'zgarmaydi: yoshlar yig'indisi yoki ayirmasi? (Bitta so'z bilan yozing: yig'indi yoki ayirma.)`, a: ["ayirma", "farq", "ayirmasi"] },
    { q: String.raw`Qutidagi qizil va ko'k tugmalar nisbati 5 : 6 edi. Qutidan 20 ta ko'k tugma olingach, nisbat 5 : 2 bo'ldi. Qutida dastlab nechta tugma bo'lgan?`, a: ["55"] },
    { q: String.raw`Ikki brigadadagi ishchilar nisbati 4 : 3 edi. Birinchi brigadadan 28 nafar ishchi boshqa zavodga ketdi. Shundan so'ng nisbat 2 : 5 bo'ldi. Birinchi brigadada dastlab necha nafar ishchi bo'lgan?`, a: ["40"] },
    { q: String.raw`Oldingi masalada ishchilar ketgandan keyin birinchi brigada ishchilari sonining ikkala brigada jami ishchilari soniga nisbatini toping. Nisbatni qisqarmas ko'rinishda a:b deb yozing (masalan 3:4).`, a: ["2:7"] },
    { q: String.raw`Sinfdagi qizlar sonining o'g'il bolalar soniga nisbati 3 : 4 edi. Sinfga 2 nafar yangi qiz keldi, 2 nafar o'g'il bola esa boshqa maktabga o'tdi. Shundan so'ng qizlar va o'g'il bolalar soni tenglashdi. Dastlab sinfda necha nafar o'quvchi bo'lgan?`, a: ["28"] },
    { q: String.raw`Ikki miqdor nisbati 2 : 3 edi. Birinchisiga 8 qo'shilib, ikkinchisidan 2 ayirilgach, ular tenglashdi. Ikkinchi miqdor dastlab nechaga teng edi?`, a: ["30"], hint: String.raw`1 bo'lakni x deb, tenglik tuzing.` },
    { q: String.raw`Kuzada 600 ml sharbat bor: undagi suv va siropning nisbati 5 : 1. Necha ml suv qo'shilsa, suv va sirop nisbati 8 : 1 bo'ladi?`, a: ["300"] },
    { q: String.raw`20 kg qotishmada mis va ruxning nisbati 3 : 2. Unga necha kg mis qo'shilsa, mis va rux nisbati 2 : 1 bo'ladi?`, a: ["4"] },
    { q: String.raw`Ikki bolaning sharlari nisbati 3 : 5 edi. Birinchisi ikkinchisiga 10 ta shar bergach, nisbat 1 : 3 bo'ldi. Shundan so'ng ikkinchi bola birinchisiga nechta shar bersa, ularning sharlari tenglashadi?`, a: ["20"], hint: String.raw`Avval jami sharlarni toping, u ikkala bosqichda ham o'zgarmaydi.` },
    { q: String.raw`(*) Ota va o'g'ilning yoshlari nisbati hozir 7 : 2. 10 yildan keyin bu nisbat 9 : 4 bo'ladi. Necha yildan keyin ota o'g'lidan roppa-rosa 2 marta katta bo'ladi?`, a: ["15"] },
    { q: String.raw`(*) Qutidagi qizil tugmalar sonining ko'k tugmalar soniga nisbati 1 : 2 edi. Sayyora opa ikkala rangdan 8 tadan tugma olib, ko'ylakka qadadi. Shundan so'ng qutidagi qizil tugmalar ko'k tugmalarning $\frac{3}{7}$ qismiga teng bo'ldi. Dastlab qutida nechta tugma bo'lgan?`, a: ["96"] },
    { q: String.raw`(*) Ikki sonning nisbati 4 : 7. Birinchi sonni 2 marta oshirib, ikkinchisidan 6 ni ayirsak, nisbat 8 : 5 bo'ladi. Birinchi sonni toping.`, a: ["12"] }
  ],
  test: [
    {
      q: String.raw`Ma'ruf Nodirga bir nechta shar berdi. Ikkala bola haqida nima o'zgarmaydi?`,
      o: [String.raw`Ma'rufdagi sharlar soni`, String.raw`Sharlar sonining ayirmasi`, String.raw`Sharlarning jami soni`, String.raw`Sharlar nisbati`],
      c: 2,
      e: String.raw`Sharlar bir boladan ikkinchisiga o'tdi — umumiy soni o'zgarmaydi. Ayirma va nisbat o'zgaradi.`
    },
    {
      q: String.raw`Ona va qizining yoshlari haqida yillar o'tishi bilan nima o'zgarmaydi?`,
      o: [String.raw`Yoshlar ayirmasi`, String.raw`Yoshlar yig'indisi`, String.raw`Yoshlar nisbati`, String.raw`Hech narsa`],
      c: 0,
      e: String.raw`Har yili ikkalasining yoshi 1 taga ortadi, shuning uchun farq o'zgarmaydi. Yig'indi 2 taga ortadi, nisbat esa o'zgaradi.`
    },
    {
      q: String.raw`$2 : 3$ nisbatni birinchi hadi 4 bo'ladigan qilib kengaytirsak, ikkinchi hadi nechaga teng bo'ladi?`,
      o: [String.raw`5`, String.raw`9`, String.raw`8`, String.raw`6`],
      c: 3,
      e: String.raw`$2$ ni $4$ ga yetkazish uchun 2 ga ko'paytiramiz: $3 \cdot 2 = 6$. 5 — "2 qo'shish" xatosi.`
    },
    {
      q: String.raw`A va B nisbati 3 : 4 edi. A ga 15 qo'shildi, B o'zgarmadi va nisbat 3 : 2 bo'ldi. Dastlab A nechaga teng edi?`,
      o: [String.raw`15`, String.raw`20`, String.raw`30`, String.raw`5`],
      c: 0,
      e: String.raw`B o'zgarmagan: $3 : 4$ va $3 : 2 = 6 : 4$. A $3$ bo'lakka ortdi: $3$ bo'lak $= 15$, $1$ bo'lak $= 5$, dastlab A $= 3 \cdot 5 = 15$.`
    },
    {
      q: String.raw`Ikki qutidagi tugmalar nisbati 4 : 1 edi. Birinchi qutidan ikkinchisiga 30 ta tugma o'tkazilgach, nisbat 3 : 2 bo'ldi. Birinchi qutida dastlab nechta tugma bo'lgan?`,
      o: [String.raw`90`, String.raw`120`, String.raw`150`, String.raw`30`],
      c: 1,
      e: String.raw`Yig'indi o'zgarmaydi: ikkala nisbatda jami 5 bo'lak. Birinchi quti $4 - 3 = 1$ bo'lak berdi: $1$ bo'lak $= 30$, dastlab $4 \cdot 30 = 120$.`
    },
    {
      q: String.raw`Ikki savatdagi olmalar nisbati 3 : 5 edi. Har biriga 8 tadan olma solingach, nisbat 2 : 3 bo'ldi. Dastlab jami nechta olma bo'lgan?`,
      o: [String.raw`40`, String.raw`80`, String.raw`64`, String.raw`48`],
      c: 2,
      e: String.raw`Ayirma o'zgarmaydi: oldin 2, keyin 1 bo'lak; $2 : 3 = 4 : 6$. Har biri 1 bo'lakka ortdi: $1$ bo'lak $= 8$. Dastlab $8 \cdot 8 = 64$.`
    },
    {
      q: String.raw`Aka va singlining yoshlari nisbati hozir 5 : 3. 6 yildan keyin bu nisbat 3 : 2 bo'ladi. Singil hozir necha yoshda?`,
      o: [String.raw`9`, String.raw`12`, String.raw`24`, String.raw`18`],
      c: 3,
      e: String.raw`Ayirma o'zgarmaydi: oldin 2, keyin 1; $3 : 2 = 6 : 4$. 1 bo'lak $= 6$ yil, singil $3 \cdot 6 = 18$ yosh. Tekshiruv: $30 : 18 = 5 : 3$, $36 : 24 = 3 : 2$.`
    },
    {
      q: String.raw`Do'konda jami 140 ta non va bulochka bor edi, nisbati 4 : 3. Ikkalasidan teng miqdorda sotilgach, nisbat 3 : 2 bo'ldi. Hammasi bo'lib nechta mahsulot sotilgan?`,
      o: [String.raw`20`, String.raw`40`, String.raw`60`, String.raw`100`],
      c: 1,
      e: String.raw`Ayirma o'zgarmaydi va ikkala nisbatda 1 bo'lak. $7$ bo'lak $= 140$, $1$ bo'lak $= 20$. Har turdan 1 bo'lak (20 ta) sotildi, jami 40 ta. 20 — faqat bitta turdan sotilgani.`
    },
    {
      q: String.raw`Ikki do'stdagi stikerlar nisbati 5 : 3 edi. Birinchisi 20 ta stikerini singlisiga bergach, nisbat 5 : 6 bo'ldi. Endi birinchi do'stdagi stikerlar sonining ikkalasidagi jami stikerlar soniga nisbati qanday?`,
      o: [String.raw`$5 : 6$`, String.raw`$5 : 8$`, String.raw`$5 : 11$`, String.raw`$6 : 11$`],
      c: 2,
      e: String.raw`Hozirgi nisbat $5 : 6$, jami $5 + 6 = 11$ bo'lak, demak $5 : 11$. (Sonlar: 1 bo'lak $= 4$, birinchisida 20, ikkinchisida 24.) $5 : 8$ — dastlabki nisbatdan olingan.`
    },
    {
      q: String.raw`Ikki miqdor nisbati 2 : 3 edi. Birinchisiga 10 qo'shilib, ikkinchisidan 5 ayirilgach, ular tenglashdi. Birinchi miqdor dastlab nechaga teng edi?`,
      o: [String.raw`30`, String.raw`15`, String.raw`45`, String.raw`20`],
      c: 0,
      e: String.raw`$2x + 10 = 3x - 5$, $x = 15$. Birinchi miqdor $2 \cdot 15 = 30$. Tekshiruv: $40$ va $45 - 5 = 40$. 15 — bu faqat 1 bo'lak.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"O'zgaruvchan nisbatlar\" mavzusi (72–81-betlar).",
    "Matematika darsligi, 1-qism (M6-1) — \"Nisbat va kasr\", \"Nisbatga doir masalalar\", \"Uch miqdor nisbati\" mavzulari (55–71-betlar).",
    "Evklid. \"Negizlar\", V kitob — Evdoksning nisbatlar nazariyasi.",
    "Ban Har Yeap. \"Bar Modelling: A Problem-solving Tool\". Marshall Cavendish Education."
  ]
};
