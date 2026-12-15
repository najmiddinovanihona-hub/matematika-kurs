// 16-dars: O'sish va kamayish foizi
export default {
  n: 16,
  title: "O'sish va kamayish foizi",
  book: "M6-1, 91",
  goals: [
    "Bu darsdan keyin siz o'zgarish miqdorini (o'sish yoki kamayish miqdorini) to'g'ri topa olasiz va uni o'zgarish foizidan ajrata olasiz.",
    "Bu darsdan keyin siz o'sish foizi va kamayish foizini formula yordamida hisoblay olasiz.",
    "Bu darsdan keyin siz foiz o'zgarishida asos har doim dastlabki miqdor ekanini tushunib, \"teskari\" o'zgarishdagi tuzoqqa tushmaysiz.",
    "Bu darsdan keyin siz natijani o'ndan yoki yuzdan birlar xonasigacha yaxlitlab, grafik va jadval ma'lumotlaridan foiz o'zgarishini topa olasiz.",
    "Bu darsdan keyin siz ketma-ket o'zgarishlar va \"bir xil miqdorga o'zgarish\" kabi qiziqarli holatlarni tahlil qila olasiz."
  ],
  theory: String.raw`
<h3>Bir xil o'zgarish — turli ahamiyat: nega foiz kerak?</h3>
<p>Tasavvur qiling: do'konda shokoladning narxi 2000 so'mdan 3000 so'mga oshdi. Shu kuni velosipedning narxi ham 1 000 000 so'mdan 1 001 000 so'mga oshdi. Ikkalasining narxi ham <b>1000 so'mga</b> qimmatlashdi. Lekin bu ikki o'zgarish bir xil "og'ir"mi? Albatta, yo'q! Shokolad uchun 1000 so'm — juda katta qo'shimcha: endi uning narxi bir yarim baravar ko'p. Velosiped uchun esa 1000 so'm — deyarli sezilmaydigan farq.</p>
<p>Demak, o'zgarishni faqat "qancha qo'shildi" yoki "qancha kamaydi" degan son bilan baholash har doim ham yetarli emas. Bu sonni <b>dastlabki miqdor bilan solishtirish</b> kerak. Solishtirishning eng qulay usuli — biz oldingi darslarda o'rgangan <b>foiz</b>. Shokolad narxi $\frac{1000}{2000} \cdot 100\% = 50\%$ ga oshdi, velosiped narxi esa $\frac{1000}{1\,000\,000} \cdot 100\% = 0{,}1\%$ ga oshdi. Endi farq yaqqol ko'rinadi.</p>
<p>Gazeta va yangiliklarda "narxlar 12% ga oshdi", "aholi soni 2% ga o'sdi", "hosil 15% ga kamaydi" degan gaplarni tez-tez eshitasiz. Bularning hammasi — bugungi darsimiz mavzusi: <b>o'sish foizi</b> va <b>kamayish foizi</b>.</p>
<div class="box tip"><b>Eslab qoling.</b> O'zgarishni ikki xil ifodalash mumkin: <b>miqdorda</b> ("1000 so'mga oshdi", "5 kg ga kamaydi") va <b>foizda</b> ("50% ga oshdi", "10% ga kamaydi"). Birinchisi — o'zgarish miqdori, ikkinchisi — o'zgarish foizi. Ularni hech qachon aralashtirmang.</div>

<h3>O'zgarish miqdori — yangi va dastlabki miqdorlarning farqi</h3>
<p>Har qanday o'zgarishda ikki holat bor: o'zgarishdan <b>oldingi</b> holat va o'zgarishdan <b>keyingi</b> holat. Ularni quyidagicha nomlaymiz.</p>
<div class="box def"><b>Ta'rif.</b> O'zgarishdan oldingi miqdor <b>dastlabki miqdor</b> (yoki eski miqdor), o'zgarishdan keyingi miqdor esa <b>yangi miqdor</b> deyiladi.</div>
<div class="box def"><b>Ta'rif.</b> Agar yangi miqdor dastlabkisidan katta bo'lsa, ularning farqi <b>o'sish miqdori</b> deyiladi: $$\text{o'sish miqdori} = \text{yangi miqdor} - \text{dastlabki miqdor}.$$ Agar yangi miqdor dastlabkisidan kichik bo'lsa, farq <b>kamayish miqdori</b> deyiladi: $$\text{kamayish miqdori} = \text{dastlabki miqdor} - \text{yangi miqdor}.$$</div>
<p>Ikkala holatda ham kattadan kichikni ayiramiz, shuning uchun o'zgarish miqdori doim musbat son chiqadi. "O'sish" yoki "kamayish" so'zi esa o'zgarishning yo'nalishini bildiradi.</p>
<p>Masalan, o'tgan yili kutubxonada 450 ta kitob bor edi, bu yil 513 ta bo'ldi. O'sish miqdori: $513 - 450 = 63$ ta kitob. Yana bir misol: ertalab hasharda 900 kishi bor edi, tushdan keyin 580 kishi qoldi. Kamayish miqdori: $900 - 580 = 320$ kishi.</p>
<p>Ba'zan masalada yangi miqdor emas, balki o'zgarish miqdori beriladi: "klubga yana 40 kishi qo'shildi", "tushdan keyin 320 kishi kam qatnashdi". Bunday holda yangi miqdorni o'zimiz topamiz: $80 + 40 = 120$ yoki $900 - 320 = 580$. Lekin foizni hisoblash uchun bizga aynan o'zgarish miqdori kerak bo'ladi — u esa shartda tayyor berilgan.</p>

<h3>O'sish foizi — o'sish miqdori dastlabki miqdorning necha foizi</h3>
<p>Endi asosiy savolga o'tamiz: miqdor <b>necha foizga</b> oshdi? Buning uchun o'sish miqdori dastlabki miqdorning qanday qismi ekanini topib, uni foizga aylantiramiz. Oldingi darslardan bilamizki, $a$ son $b$ sonning $\frac{a}{b} \cdot 100\%$ ini tashkil etadi.</p>
<div class="box rule"><b>Qoida.</b> $$\text{O'sish foizi} = \frac{\text{o'sish miqdori}}{\text{dastlabki miqdor}} \cdot 100\%$$</div>
<p>Formulani so'z bilan aytsak: o'sish miqdorini dastlabki miqdorga bo'lamiz va natijani 100% ga ko'paytiramiz.</p>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Chizma-model: o'tgan yili 80 a'zo, bu yil 80 va yana 40 a'zo"><text x="10" y="52" fill="currentColor" font-size="16" font-weight="700">O'tgan yili</text><rect x="110" y="30" width="240" height="36" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><text x="230" y="54" fill="currentColor" font-size="16" text-anchor="middle">80 (100%)</text><text x="10" y="122" fill="currentColor" font-size="16" font-weight="700">Bu yil</text><rect x="110" y="100" width="240" height="36" fill="var(--soft)" stroke="var(--blue2)" stroke-width="2"/><text x="230" y="124" fill="currentColor" font-size="16" text-anchor="middle">80</text><rect x="350" y="100" width="120" height="36" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)" stroke-width="2"/><text x="410" y="124" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">+40</text><line x1="350" y1="146" x2="470" y2="146" stroke="var(--red)" stroke-width="2"/><line x1="350" y1="140" x2="350" y2="152" stroke="var(--red)" stroke-width="2"/><line x1="470" y1="140" x2="470" y2="152" stroke="var(--red)" stroke-width="2"/><text x="410" y="172" fill="currentColor" font-size="16" text-anchor="middle" font-weight="700">40 : 80 = 50%</text><line x1="350" y1="24" x2="350" y2="160" stroke="var(--line)" stroke-dasharray="4 4"/></svg><figcaption>O'sish miqdori (40) dastlabki miqdor (80) bilan solishtiriladi: 40 — bu 80 ning yarmi, ya'ni 50%.</figcaption></figure>
<div class="box ex"><b>1-misol.</b> "Delfin" suzish klubiga o'tgan yili 80 kishi a'zo bo'lgan edi. Bu yil klubga yana 40 kishi qo'shildi. Klub a'zolari soni necha foizga oshdi?
<ol class="steps">
<li>Dastlabki miqdor — o'tgan yilgi a'zolar soni: 80 kishi.</li>
<li>O'sish miqdori shartda berilgan: 40 kishi. (Yangi miqdor: $80 + 40 = 120$ kishi.)</li>
<li>O'sish foizi: $\frac{40}{80} \cdot 100\% = \frac{1}{2} \cdot 100\% = 50\%$.</li>
<li>Chizma-modelda ko'rinib turibdi: 80 ni ikkiga bo'lsak, 40 chiqadi — qo'shilgan qism dastlabkining yarmi, ya'ni 50%.</li>
</ol>
<p><b>Javob:</b> a'zolar soni 50% ga oshdi.</p></div>
<div class="box ex"><b>2-misol.</b> Soliha viktorinada 25 ball to'pladi. Qo'shimcha savolga to'g'ri javob berib, yana 12 ball oldi. Uning ballari necha foizga o'sdi?
<ol class="steps">
<li>Dastlabki miqdor: 25 ball. O'sish miqdori: 12 ball.</li>
<li>O'sish foizi: $\frac{12}{25} \cdot 100\%$.</li>
<li>Qulay hisoblash: $\frac{12}{25} = \frac{12 \cdot 4}{25 \cdot 4} = \frac{48}{100} = 48\%$.</li>
</ol>
<p><b>Javob:</b> ballari 48% ga o'sdi.</p></div>
<div class="box ex"><b>3-misol.</b> Rashid amakining seshanba kungi daromadi 80 000 so'm, chorshanba kungi daromadi 98 000 so'm bo'ldi. Kunlik daromad necha foizga oshdi?
<ol class="steps">
<li>O'sish miqdori: $98\,000 - 80\,000 = 18\,000$ so'm.</li>
<li>O'sish foizi: $\frac{18\,000}{80\,000} \cdot 100\% = \frac{18}{80} \cdot 100\% = 22{,}5\%$.</li>
</ol>
<p><b>Javob:</b> daromad 22,5% ga oshdi.</p></div>
<div class="box tip"><b>Eslab qoling.</b> O'sish foizi 100% dan katta bo'lishi ham mumkin. Masalan, 60 dan 150 ga o'sganda o'sish miqdori 90, o'sish foizi esa $\frac{90}{60} \cdot 100\% = 150\%$. Agar miqdor ikki barobar oshsa, o'sish foizi 100% bo'ladi.</div>

<h3>Kamayish foizi — kamayish miqdori dastlabki miqdorning necha foizi</h3>
<p>Kamayish foizi ham xuddi shunday topiladi, faqat endi o'sish miqdori o'rnida kamayish miqdori turadi.</p>
<div class="box rule"><b>Qoida.</b> $$\text{Kamayish foizi} = \frac{\text{kamayish miqdori}}{\text{dastlabki miqdor}} \cdot 100\%$$</div>
<p>Dastlabki miqdor 100 ga teng bo'lsa, hisob juda oson bo'ladi: kamayish miqdorining o'zi foizni bildiradi. Quyidagi 100 katakli panjarada har bir katak 1 kg ni, ya'ni 100 kg ning 1% ini bildiradi.</p>
<figure class="fig"><svg viewBox="0 0 520 250" role="img" aria-label="100 katakli panjara: 65 katak qoldi, 35 katak kamaydi"><rect x="20" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="15" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="37" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="59" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="81" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="103" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="152" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="174" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="196" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="218" y="125" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="20" y="147" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="42" y="147" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="64" y="147" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="86" y="147" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="108" y="147" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--line)"/><rect x="130" y="147" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="152" y="147" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="174" y="147" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="196" y="147" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="218" y="147" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="20" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="42" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="64" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="86" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="108" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="130" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="152" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="174" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="196" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="218" y="169" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="20" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="42" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="64" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="86" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="108" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="130" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="152" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="174" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="196" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="218" y="191" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="20" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="42" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="64" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="86" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="108" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="130" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="152" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="174" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="196" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="218" y="213" width="20" height="20" fill="var(--red)" fill-opacity="0.45" stroke="var(--line)"/><rect x="270" y="40" width="20" height="20" fill="var(--blue2)" fill-opacity="0.5"/><text x="300" y="56" fill="currentColor" font-size="16" >qoldi: 65 kg (65%)</text><rect x="270" y="80" width="20" height="20" fill="var(--red)" fill-opacity="0.45"/><text x="300" y="96" fill="currentColor" font-size="16" >kamaydi: 35 kg (35%)</text><text x="270" y="150" fill="currentColor" font-size="16" font-weight="700">butun panjara: 100 kg = 100%</text><text x="270" y="180" fill="currentColor" font-size="16" >1 katak = 1 kg = 1%</text></svg><figcaption>Dastlabki miqdor 100 bo'lsa, kamayish miqdori to'g'ridan-to'g'ri foizni beradi: 35 katak — 35%.</figcaption></figure>
<div class="box ex"><b>4-misol.</b> Ikki yil oldin Sanjar akaning vazni 100 kg edi, hozir esa 65 kg. Uning vazni necha foizga kamaydi?
<ol class="steps">
<li>Dastlabki miqdor: 100 kg. Yangi miqdor: 65 kg.</li>
<li>Kamayish miqdori: $100 - 65 = 35$ kg.</li>
<li>Kamayish foizi: $\frac{35}{100} \cdot 100\% = 35\%$.</li>
</ol>
<p><b>Javob:</b> vazni 35% ga kamaydi.</p></div>
<div class="box ex"><b>5-misol.</b> Kitobning narxi 16 000 so'm edi. Chegirmadan keyin u 13 500 so'mga tushdi. Kitobning narxi necha foizga kamaydi?
<ol class="steps">
<li>Kamayish miqdori: $16\,000 - 13\,500 = 2500$ so'm.</li>
<li>Kamayish foizi: $\frac{2500}{16\,000} \cdot 100\% = \frac{25}{160} \cdot 100\% = \frac{2500}{160}\% = 15{,}625\%$.</li>
<li>Agar javobni o'ndan birlar xonasigacha yaxlitlash so'ralsa: $15{,}625\% \approx 15{,}6\%$.</li>
</ol>
<p><b>Javob:</b> narx 15,625% ga (taxminan 15,6% ga) kamaydi.</p></div>
<div class="box tip"><b>Eslab qoling.</b> Kamayish foizi hech qachon 100% dan oshmaydi. 100% kamayish — miqdor butunlay yo'qoldi (masalan, 45 ta olmaning hammasi yeyildi). 100 dan ortiq kamaytirib bo'lmaydi: bor narsadan ko'pini olib qo'yib bo'lmaydi.</div>

<h3>Asos har doim — dastlabki miqdor</h3>
<p>Foiz o'zgarishidagi eng muhim savol: <b>nimaga nisbatan?</b> Formulada maxrajda har doim <b>dastlabki</b> miqdor turadi — o'zgarish boshlangan nuqta. Shuning uchun bir xil ikki son orasidagi o'sish va kamayish foizlari turlicha chiqadi.</p>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="100 dan 150 ga o'sish 50 foiz, 150 dan 100 ga kamayish taxminan 33,3 foiz"><text x="10" y="24" fill="currentColor" font-size="16" font-weight="700">100 → 150 (asos 100)</text><rect x="10" y="36" width="200" height="30" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--blue2)" stroke-width="2"/><text x="110" y="57" fill="currentColor" font-size="16" text-anchor="middle">100</text><rect x="210" y="36" width="100" height="30" fill="var(--red)" fill-opacity="0.35" stroke="var(--red)" stroke-width="2"/><text x="260" y="57" fill="currentColor" font-size="16" text-anchor="middle">+50</text><text x="330" y="57" fill="currentColor" font-size="16" font-weight="700">50 : 100 = 50%</text><text x="10" y="124" fill="currentColor" font-size="16" font-weight="700">150 → 100 (asos 150)</text><rect x="10" y="136" width="200" height="30" fill="var(--blue2)" fill-opacity="0.5" stroke="var(--blue2)" stroke-width="2"/><text x="110" y="157" fill="currentColor" font-size="16" text-anchor="middle">100</text><rect x="210" y="136" width="100" height="30" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/><text x="260" y="157" fill="currentColor" font-size="16" text-anchor="middle">−50</text><line x1="10" y1="178" x2="310" y2="178" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="172" x2="10" y2="184" stroke="currentColor" stroke-width="1.5"/><line x1="310" y1="172" x2="310" y2="184" stroke="currentColor" stroke-width="1.5"/><text x="160" y="202" fill="currentColor" font-size="16" text-anchor="middle">asos: 150</text><text x="330" y="157" fill="currentColor" font-size="16" font-weight="700">50 : 150 ≈ 33,3%</text></svg><figcaption>O'zgarish miqdori bir xil — 50, lekin asos turlicha. Shuning uchun foizlar ham turlicha.</figcaption></figure>
<div class="box ex"><b>6-misol.</b> Ruchka narxi 100 so'mdan 150 so'mga oshdi, keyinroq yana 150 so'mdan 100 so'mga tushdi. Har bir o'zgarish necha foiz?
<ol class="steps">
<li>Oshish: o'sish miqdori $150 - 100 = 50$, asos — 100. O'sish foizi: $\frac{50}{100} \cdot 100\% = 50\%$.</li>
<li>Tushish: kamayish miqdori $150 - 100 = 50$, lekin endi asos — 150! Kamayish foizi: $\frac{50}{150} \cdot 100\% = \frac{1}{3} \cdot 100\% \approx 33{,}3\%$.</li>
<li>O'zgarish miqdori bir xil (50 so'm), lekin asos turlicha bo'lgani uchun foizlar turlicha.</li>
</ol>
<p><b>Javob:</b> narx 50% ga oshdi, keyin taxminan 33,3% ga kamaydi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> O'zgarish miqdorini <b>yangi</b> miqdorga bo'lish. Masalan, 80 dan 120 ga o'sishda $\frac{40}{120} \approx 33{,}3\%$ deb yozish — xato! To'g'risi: $\frac{40}{80} = 50\%$. Yana bir xato — o'zgarish miqdorining o'zini foiz deb aytish: "40 ta qo'shildi, demak 40% ga oshdi" — bu faqat dastlabki miqdor 100 bo'lgandagina to'g'ri.</div>
<p>Masala shartida asosni aniqlashga yordam beradigan so'zlar bor: "fevraldagi sotuv <b>yanvarga nisbatan</b> necha foizga oshdi?" — asos yanvar; "bu yil <b>o'tgan yilga qaraganda</b>" — asos o'tgan yil; "mart oyida <b>yanvar oyiga nisbatan</b>" — asos yanvar, garchi orada fevral bo'lsa ham. "Nisbatan", "qaraganda" so'zlaridan oldin turgan payt yoki narsa — asos.</p>

<h3>Javobni yaxlitlash</h3>
<p>Hayotiy masalalarda bo'lish ko'pincha butun son bermaydi. Unda javob yaxlitlanadi: odatda o'ndan birlar (verguldan keyin bitta raqam) yoki yuzdan birlar (verguldan keyin ikkita raqam) xonasigacha. Yaxlitlash qoidasini eslaymiz: keyingi raqam 5, 6, 7, 8 yoki 9 bo'lsa, oxirgi qoldiriladigan raqam bittaga oshiriladi; 0, 1, 2, 3 yoki 4 bo'lsa — o'zgarmaydi.</p>
<div class="box ex"><b>7-misol.</b> Zavod yanvarda 1374 ta, fevralda 1825 ta shisha idish ishlab chiqardi. Fevralda ishlab chiqarish yanvarga nisbatan necha foizga oshdi? Javobni o'ndan birlar xonasigacha yaxlitlang.
<ol class="steps">
<li>O'sish miqdori: $1825 - 1374 = 451$ ta.</li>
<li>O'sish foizi: $\frac{451}{1374} \cdot 100\% \approx 32{,}82\%$.</li>
<li>O'ndan birlar xonasigacha: yuzdan birlar raqami 2 (< 5), shuning uchun $32{,}82 \approx 32{,}8$.</li>
</ol>
<p><b>Javob:</b> taxminan 32,8% ga oshdi.</p></div>
<div class="box ex"><b>8-misol.</b> Ertalab hasharda 900 kishi bor edi. Tushdan keyin ertalabkidan 320 kishi kam qatnashdi. a) Tushdan keyin necha kishi qatnashdi? b) Qatnashchilar soni necha foizga kamaydi (o'ndan birlargacha yaxlitlang)?
<ol class="steps">
<li>a) $900 - 320 = 580$ kishi.</li>
<li>b) Kamayish miqdori shartda berilgan: 320. Kamayish foizi: $\frac{320}{900} \cdot 100\% = \frac{3200}{90}\% \approx 35{,}56\%$.</li>
<li>Yuzdan birlar raqami 6 (≥ 5), demak $35{,}56 \approx 35{,}6$.</li>
</ol>
<p><b>Javob:</b> a) 580 kishi; b) taxminan 35,6% ga kamaydi.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> Oraliq natijani juda erta yaxlitlash. Avval foizni kamida bitta ortiqcha raqam bilan hisoblang (masalan, 35,56), keyin faqat oxirida kerakli xonagacha yaxlitlang.</div>

<h3>Ikkinchi usul: yangi miqdor dastlabkining necha foizi?</h3>
<p>Foiz o'zgarishini boshqacha yo'l bilan ham topish mumkin. Dastlabki miqdorni 100% deb olamiz va yangi miqdor uning necha foizi ekanini hisoblaymiz: $\frac{\text{yangi}}{\text{dastlabki}} \cdot 100\%$. So'ng natijani 100% bilan solishtiramiz.</p>
<div class="box rule"><b>Qoida.</b> Agar yangi miqdor dastlabkining $p\%$ ini tashkil etsa:<br>$p > 100$ bo'lsa — miqdor $(p - 100)\%$ ga <b>oshgan</b>;<br>$p < 100$ bo'lsa — miqdor $(100 - p)\%$ ga <b>kamaygan</b>;<br>$p = 100$ bo'lsa — miqdor o'zgarmagan.</div>
<table class="tbl">
<tr><th>Dastlabki</th><th>Yangi</th><th>Yangi : dastlabki</th><th>O'zgarish</th></tr>
<tr><td>80</td><td>120</td><td>$\frac{120}{80} = 150\%$</td><td>50% ga o'sish</td></tr>
<tr><td>100 kg</td><td>65 kg</td><td>$\frac{65}{100} = 65\%$</td><td>35% ga kamayish</td></tr>
<tr><td>25 ball</td><td>37 ball</td><td>$\frac{37}{25} = 148\%$</td><td>48% ga o'sish</td></tr>
<tr><td>40</td><td>30</td><td>$\frac{30}{40} = 75\%$</td><td>25% ga kamayish</td></tr>
<tr><td>60</td><td>150</td><td>$\frac{150}{60} = 250\%$</td><td>150% ga o'sish</td></tr>
</table>
<div class="box ex"><b>9-misol.</b> Sinfda o'tgan yili 24 o'quvchi bor edi, bu yil 30 o'quvchi. Ikkala usulda o'sish foizini toping.
<ol class="steps">
<li>1-usul: o'sish miqdori $30 - 24 = 6$; $\frac{6}{24} \cdot 100\% = 25\%$.</li>
<li>2-usul: $\frac{30}{24} \cdot 100\% = 125\%$; $125\% - 100\% = 25\%$.</li>
</ol>
<p><b>Javob:</b> 25% ga oshdi. Ikki usul bir xil javob berdi — bu yaxshi tekshiruv.</p></div>
<div class="box tip"><b>Eslab qoling.</b> "Narx 25% ga oshdi" va "yangi narx eskisining 125% i" — bir xil ma'noni bildiradi. "Narx 25% ga kamaydi" va "yangi narx eskisining 75% i" ham bir xil. Keyingi darsda bu bog'lanish orqali foiz o'zgarishidan keyingi yangi miqdorni topishni o'rganamiz.</div>

<h3>Grafik va jadvaldan foiz o'zgarishini topish</h3>
<p>Statistik ma'lumotlar ko'pincha chiziqli grafik yoki jadval ko'rinishida beriladi. Bunday masalalarda avval grafikdan kerakli ikki qiymatni aniq o'qib olamiz, keyin formulani qo'llaymiz. Quyidagi chiziqli grafikda futbol muxlislari klubi a'zolarining yillar bo'yicha soni ko'rsatilgan.</p>
<figure class="fig"><svg viewBox="0 0 540 300" role="img" aria-label="Chiziqli grafik: futbol muxlislari klubi a'zolari 2019-yildan 2023-yilgacha: 300, 360, 560, 600, 500"><line x1="60" y1="250" x2="500" y2="250" stroke="var(--line)" stroke-width="1"/><text x="52" y="255" fill="currentColor" font-size="13" text-anchor="end">0</text><line x1="60" y1="220" x2="500" y2="220" stroke="var(--line)" stroke-width="1"/><text x="52" y="225" fill="currentColor" font-size="13" text-anchor="end">100</text><line x1="60" y1="190" x2="500" y2="190" stroke="var(--line)" stroke-width="1"/><text x="52" y="195" fill="currentColor" font-size="13" text-anchor="end">200</text><line x1="60" y1="160" x2="500" y2="160" stroke="var(--line)" stroke-width="1"/><text x="52" y="165" fill="currentColor" font-size="13" text-anchor="end">300</text><line x1="60" y1="130" x2="500" y2="130" stroke="var(--line)" stroke-width="1"/><text x="52" y="135" fill="currentColor" font-size="13" text-anchor="end">400</text><line x1="60" y1="100" x2="500" y2="100" stroke="var(--line)" stroke-width="1"/><text x="52" y="105" fill="currentColor" font-size="13" text-anchor="end">500</text><line x1="60" y1="70" x2="500" y2="70" stroke="var(--line)" stroke-width="1"/><text x="52" y="75" fill="currentColor" font-size="13" text-anchor="end">600</text><line x1="60" y1="40" x2="500" y2="40" stroke="var(--line)" stroke-width="1"/><text x="52" y="45" fill="currentColor" font-size="13" text-anchor="end">700</text><line x1="60" y1="250" x2="500" y2="250" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="250" x2="60" y2="40" stroke="currentColor" stroke-width="1.5"/><polyline points="80,160 180,142 280,82 380,70 480,100" fill="none" stroke="var(--blue2)" stroke-width="3"/><circle cx="80" cy="160" r="5" fill="var(--red)"/><text x="80" y="148" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle">300</text><text x="80" y="272" fill="currentColor" font-size="14" text-anchor="middle">2019</text><circle cx="180" cy="142" r="5" fill="var(--red)"/><text x="180" y="130" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle">360</text><text x="180" y="272" fill="currentColor" font-size="14" text-anchor="middle">2020</text><circle cx="280" cy="82" r="5" fill="var(--red)"/><text x="280" y="70" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle">560</text><text x="280" y="272" fill="currentColor" font-size="14" text-anchor="middle">2021</text><circle cx="380" cy="70" r="5" fill="var(--red)"/><text x="380" y="58" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle">600</text><text x="380" y="272" fill="currentColor" font-size="14" text-anchor="middle">2022</text><circle cx="480" cy="100" r="5" fill="var(--red)"/><text x="480" y="88" fill="currentColor" font-size="14" font-weight="700" text-anchor="middle">500</text><text x="480" y="272" fill="currentColor" font-size="14" text-anchor="middle">2023</text><text x="280" y="290" fill="currentColor" font-size="14" text-anchor="middle">yillar</text></svg><figcaption>Futbol muxlislari klubi a'zolari soni (kishi). Eng tik ko'tarilish — 2020–2021-yillar orasida.</figcaption></figure>
<div class="box ex"><b>10-misol.</b> Grafik bo'yicha: a) qaysi ikki yil orasida a'zolar soni eng ko'p o'sdi va bu necha foiz (o'ndan birlargacha)? b) 2022-yildan 2023-yilgacha a'zolar soni necha foizga kamaydi (yuzdan birlargacha)?
<ol class="steps">
<li>Yillar orasidagi o'zgarishlar: $360 - 300 = 60$; $560 - 360 = 200$; $600 - 560 = 40$; $500 - 600$ — kamayish 100. Eng katta o'sish — 2020–2021-yillarda (200 kishi).</li>
<li>a) O'sish foizi: $\frac{200}{360} \cdot 100\% \approx 55{,}56\% \approx 55{,}6\%$.</li>
<li>b) Kamayish miqdori: $600 - 500 = 100$. Kamayish foizi: $\frac{100}{600} \cdot 100\% \approx 16{,}667\% \approx 16{,}67\%$.</li>
</ol>
<p><b>Javob:</b> a) 2020–2021-yillarda, taxminan 55,6% ga; b) taxminan 16,67% ga.</p></div>
<div class="box fact"><b>Hayotda.</b> Narxlar haqidagi xabarlar ham aynan shunday tuziladi. Masalan, 1 kg laymning narxi yanvarda 19 500 so'm, mayda 21 800 so'm bo'lsa, o'sish foizi $\frac{2300}{19\,500} \cdot 100\% \approx 11{,}79\%$. 1 kg pomidor esa 28 800 so'mdan 17 200 so'mga arzonlashsa, kamayish foizi $\frac{11\,600}{28\,800} \cdot 100\% \approx 40{,}28\%$. Iqtisodchilar <b>inflyatsiya</b> deganda aynan narxlarning o'tgan yilga nisbatan o'rtacha o'sish foizini tushunadilar.</div>
<table class="tbl">
<tr><th>Mahsulot</th><th>Yanvar</th><th>May</th><th>O'zgarish</th></tr>
<tr><td>Ismaloq (1 kg)</td><td>28 700 so'm</td><td>31 300 so'm</td><td>≈ 9,06% ga o'sish</td></tr>
<tr><td>Nok (1 kg)</td><td>9300 so'm</td><td>10 100 so'm</td><td>≈ 8,6% ga o'sish</td></tr>
<tr><td>Baliq (1 kg)</td><td>29 510 so'm</td><td>23 820 so'm</td><td>≈ 19,28% ga kamayish</td></tr>
<tr><td>Non (400 g)</td><td>8800 so'm</td><td>8600 so'm</td><td>≈ 2,27% ga kamayish</td></tr>
</table>

<h3>Bir xil miqdor — har xil foiz</h3>
<p>Asos turlicha bo'lsa, bir xil o'zgarish miqdori turli foizlarni beradi. Darslikdagi qiziq masalani ko'rib chiqamiz.</p>
<div class="box ex"><b>11-misol.</b> Sotuvchida 165 ta olma, 208 ta shaftoli, 84 ta olxo'ri va 43 ta nok bor. Xaridor har bir mevadan 30 donadan sotib oldi. "Har bir meva soni bir xil foizga kamaydi" degan fikr to'g'rimi?
<ol class="steps">
<li>Olma: $\frac{30}{165} \cdot 100\% \approx 18{,}18\%$.</li>
<li>Shaftoli: $\frac{30}{208} \cdot 100\% \approx 14{,}42\%$.</li>
<li>Olxo'ri: $\frac{30}{84} \cdot 100\% \approx 35{,}71\%$.</li>
<li>Nok: $\frac{30}{43} \cdot 100\% \approx 69{,}77\%$.</li>
</ol>
<p><b>Javob:</b> fikr noto'g'ri: kamayish miqdori bir xil (30 ta), lekin dastlabki miqdorlar turlicha, shuning uchun kamayish foizlari ham turlicha. Dastlabki miqdor qancha kichik bo'lsa, o'sha 30 ta uning shuncha katta qismi bo'ladi.</p></div>
<p>Qiziqarli o'yin: o'n yoqli o'yin toshini ikki marta tashlang. Birinchi tushgan son — dastlabki miqdor, ikkinchisi — yangi miqdor. Masalan, 8 va 6 tushsa: kamayish miqdori 2, kamayish foizi $\frac{2}{8} \cdot 100\% = 25\%$. 6 va 8 tushsa-chi? O'sish foizi $\frac{2}{6} \cdot 100\% \approx 33{,}3\%$. Yana o'sha asos qoidasi!</p>

<h3>Ketma-ket o'zgarishlar: +10% va −10% nolga teng emas</h3>
<p>Miqdor bir necha marta ketma-ket o'zgarsa, har bir o'zgarish foizi <b>o'zidan oldingi</b> qiymatga nisbatan hisoblanadi. Shuning uchun foizlarni oddiygina qo'shib yoki ayirib bo'lmaydi.</p>
<div class="box ex"><b>12-misol.</b> Kurtka narxi 200 000 so'm edi. Kuzda u 220 000 so'mga ko'tarildi, qishda esa 198 000 so'mga tushdi. a) Har bir o'zgarish necha foiz? b) Oxirgi narx dastlabkidan necha foizga farq qiladi?
<ol class="steps">
<li>Kuzda: o'sish $220\,000 - 200\,000 = 20\,000$; $\frac{20\,000}{200\,000} \cdot 100\% = 10\%$ ga oshdi.</li>
<li>Qishda: kamayish $220\,000 - 198\,000 = 22\,000$; asos endi 220 000: $\frac{22\,000}{220\,000} \cdot 100\% = 10\%$ ga kamaydi.</li>
<li>Umumiy: $200\,000 - 198\,000 = 2000$; $\frac{2000}{200\,000} \cdot 100\% = 1\%$ ga kamaydi.</li>
</ol>
<p><b>Javob:</b> a) 10% ga oshdi, keyin 10% ga kamaydi; b) oxirgi narx dastlabkidan 1% ga kam.</p></div>
<div class="box warn"><b>Ko'p uchraydigan xato.</b> "10% ga oshdi, keyin 10% ga kamaydi — demak, narx joyiga qaytdi" deb o'ylash. Ikkinchi 10% kattaroq songa (220 000 ga) nisbatan olinadi, shuning uchun u birinchisidan ko'p: 22 000 so'm. Natijada narx 1% ga pasayadi.</div>
<div class="box fact"><b>Tarixdan.</b> "Foiz" so'zining lotincha nomi — <i>per centum</i>, ya'ni "yuzdan" yoki "har yuzga". O'rta asrlarda italyan savdogarlari bu so'zni hisob daftarlarida qisqartirib yozganlar; asta-sekin shu qisqartmadan bugungi % belgisi kelib chiqqan deb hisoblanadi. Savdogarlar uchun foiz eng avvalo narxning o'zgarishi, foyda va zararni solishtirish vositasi bo'lgan — ya'ni aynan bugungi mavzumiz.</div>

<h3>Xulosa</h3>
<ul>
<li><b>O'zgarish miqdori</b> — yangi va dastlabki miqdorlar farqi (kattadan kichik ayiriladi); <b>o'zgarish foizi</b> — bu farq dastlabki miqdorning necha foizi ekani.</li>
<li>$\text{O'sish foizi} = \frac{\text{o'sish miqdori}}{\text{dastlabki miqdor}} \cdot 100\%$.</li>
<li>$\text{Kamayish foizi} = \frac{\text{kamayish miqdori}}{\text{dastlabki miqdor}} \cdot 100\%$.</li>
<li>Asos (maxraj) — har doim <b>dastlabki</b> miqdor. 100 dan 150 ga — 50% o'sish, 150 dan 100 ga — taxminan 33,3% kamayish.</li>
<li>Ikkinchi usul: $\frac{\text{yangi}}{\text{dastlabki}} \cdot 100\%$ ni 100% bilan solishtiring (125% → 25% o'sish, 75% → 25% kamayish).</li>
<li>O'sish foizi 100% dan oshishi mumkin, kamayish foizi esa 100% dan oshmaydi.</li>
<li>Yaxlitlashni faqat oxirida bajaring. Ketma-ket o'zgarishlarda foizlarni qo'shmang — har birini o'z asosiga nisbatan hisoblang.</li>
</ul>
`,
  classwork: [
    {
      q: String.raw`"Delfin" suzish klubiga o'tgan yili 80 kishi a'zo bo'lgan. Bu yil yana 40 kishi qo'shildi. A'zolar soni necha foizga oshdi?`,
      steps: String.raw`<ol class="steps"><li>Dastlabki miqdor: 80, o'sish miqdori: 40.</li><li>O'sish foizi: $\frac{40}{80} \cdot 100\% = 50\%$.</li></ol><p>Tekshiruv: 80 ning 50% i — 40 ✓.</p>`,
      a: String.raw`50% ga oshdi`
    },
    {
      q: String.raw`Ikki yil oldin Sanjar akaning vazni 100 kg edi, hozir 65 kg. Vazni necha foizga kamaydi?`,
      steps: String.raw`<ol class="steps"><li>Kamayish miqdori: $100 - 65 = 35$ kg.</li><li>Kamayish foizi: $\frac{35}{100} \cdot 100\% = 35\%$.</li></ol>`,
      a: String.raw`35% ga kamaydi`
    },
    {
      q: String.raw`Kitobning narxi 16 000 so'm edi, chegirmadan keyin 13 500 so'm bo'ldi. Narx necha foizga kamaydi?`,
      steps: String.raw`<ol class="steps"><li>Kamayish miqdori: $16\,000 - 13\,500 = 2500$ so'm.</li><li>Kamayish foizi: $\frac{2500}{16\,000} \cdot 100\% = 15{,}625\%$.</li><li>O'ndan birlargacha: $\approx 15{,}6\%$.</li></ol>`,
      a: String.raw`15,625% ga (≈ 15,6%) kamaydi`
    },
    {
      q: String.raw`Zavod yanvarda 1374 ta, fevralda 1825 ta shisha idish ishlab chiqardi. Fevralda ishlab chiqarish yanvarga nisbatan necha foizga oshdi? Javobni o'ndan birlar xonasigacha yaxlitlang.`,
      steps: String.raw`<ol class="steps"><li>O'sish miqdori: $1825 - 1374 = 451$.</li><li>$\frac{451}{1374} \cdot 100\% \approx 32{,}82\%$.</li><li>Yaxlitlaymiz: $\approx 32{,}8\%$.</li></ol>`,
      a: String.raw`≈ 32,8% ga oshdi`
    },
    {
      q: String.raw`Ertalab hasharda 900 kishi bor edi. Tushdan keyin ertalabkidan 320 kishi kam qatnashdi. a) Tushdan keyin necha kishi qatnashdi? b) Qatnashchilar soni necha foizga kamaydi (o'ndan birlargacha yaxlitlang)?`,
      steps: String.raw`<ol class="steps"><li>a) $900 - 320 = 580$ kishi.</li><li>b) $\frac{320}{900} \cdot 100\% \approx 35{,}56\% \approx 35{,}6\%$.</li></ol><p>Diqqat: maxrajda 580 emas, dastlabki 900 turadi.</p>`,
      a: String.raw`a) 580 kishi; b) ≈ 35,6% ga kamaydi`
    },
    {
      q: String.raw`Ruchka narxi 100 so'mdan 150 so'mga oshdi, keyin yana 100 so'mga tushdi. Har bir o'zgarish necha foiz?`,
      steps: String.raw`<ol class="steps"><li>Oshish: $\frac{50}{100} \cdot 100\% = 50\%$.</li><li>Tushish: asos endi 150: $\frac{50}{150} \cdot 100\% \approx 33{,}3\%$.</li></ol><p>O'zgarish miqdori bir xil, asos har xil — foizlar har xil.</p>`,
      a: String.raw`50% ga oshdi, ≈ 33,3% ga kamaydi`
    },
    {
      q: String.raw`Futbol muxlislari klubi a'zolari: 2020-yilda 360, 2021-yilda 560, 2022-yilda 600, 2023-yilda 500 kishi. a) 2020–2021-yillardagi o'sish foizini o'ndan birlargacha toping. b) 2022–2023-yillardagi kamayish foizini yuzdan birlargacha toping.`,
      steps: String.raw`<ol class="steps"><li>a) $560 - 360 = 200$; $\frac{200}{360} \cdot 100\% \approx 55{,}56\% \approx 55{,}6\%$.</li><li>b) $600 - 500 = 100$; $\frac{100}{600} \cdot 100\% \approx 16{,}667\% \approx 16{,}67\%$.</li></ol>`,
      a: String.raw`a) ≈ 55,6%; b) ≈ 16,67%`
    },
    {
      q: String.raw`Sotuvchida 165 ta olma, 84 ta olxo'ri va 43 ta nok bor. Xaridor har biridan 30 tadan oldi. Har bir meva soni necha foizga kamaydi (yuzdan birlargacha)? Kamayish foizlari bir xilmi?`,
      steps: String.raw`<ol class="steps"><li>Olma: $\frac{30}{165} \cdot 100\% \approx 18{,}18\%$.</li><li>Olxo'ri: $\frac{30}{84} \cdot 100\% \approx 35{,}71\%$.</li><li>Nok: $\frac{30}{43} \cdot 100\% \approx 69{,}77\%$.</li></ol><p>Foizlar har xil, chunki dastlabki miqdorlar har xil.</p>`,
      a: String.raw`≈ 18,18%; ≈ 35,71%; ≈ 69,77% — bir xil emas`
    },
    {
      q: String.raw`Sinfda o'tgan yili 24 o'quvchi bor edi, bu yil 30 ta. O'sish foizini ikki usulda toping.`,
      steps: String.raw`<ol class="steps"><li>1-usul: $30 - 24 = 6$; $\frac{6}{24} \cdot 100\% = 25\%$.</li><li>2-usul: $\frac{30}{24} \cdot 100\% = 125\%$; $125\% - 100\% = 25\%$.</li></ol>`,
      a: String.raw`25% ga oshdi`
    },
    {
      q: String.raw`Kurtka narxi 200 000 so'm edi. Kuzda 220 000 so'mga ko'tarildi, qishda 198 000 so'mga tushdi. Har bir o'zgarish necha foiz va oxirgi narx dastlabkidan necha foizga farq qiladi?`,
      steps: String.raw`<ol class="steps"><li>Kuz: $\frac{20\,000}{200\,000} \cdot 100\% = 10\%$ ga oshdi.</li><li>Qish: $\frac{22\,000}{220\,000} \cdot 100\% = 10\%$ ga kamaydi.</li><li>Umumiy: $\frac{2000}{200\,000} \cdot 100\% = 1\%$ ga kamaydi.</li></ol><p>+10% va −10% bir-birini yo'qotmaydi!</p>`,
      a: String.raw`+10%, −10%; umumiy 1% ga kamaydi`
    }
  ],
  homework: [
    { q: String.raw`Miqdor 40 dan 50 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["25"], hint: String.raw`O'sish miqdorini dastlabki miqdorga bo'ling.` },
    { q: String.raw`Miqdor 50 dan 40 ga kamaydi. Kamayish foizini toping (foiz belgisisiz son yozing).`, a: ["20"], hint: String.raw`Asos — dastlabki miqdor, ya'ni 50.` },
    { q: String.raw`Miqdor 200 dan 260 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["30"] },
    { q: String.raw`Miqdor 80 dan 68 ga kamaydi. Kamayish foizini toping (foiz belgisisiz son yozing).`, a: ["15"] },
    { q: String.raw`Miqdor 25 dan 35 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["40"] },
    { q: String.raw`Miqdor 300 dan 75 ga kamaydi. Kamayish foizini toping (foiz belgisisiz son yozing).`, a: ["75"] },
    { q: String.raw`Miqdor 60 dan 150 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["150"], hint: String.raw`O'sish foizi 100 dan katta bo'lishi mumkin.` },
    { q: String.raw`Miqdor 16 dan 14 ga kamaydi. Kamayish foizini toping (foiz belgisisiz son, o'nli kasr bo'lsa vergul bilan yozing).`, a: ["12.5"] },
    { q: String.raw`Kutubxonada 450 ta kitob bor edi, 513 ta bo'ldi. O'sish miqdorini toping (kitoblar soni).`, a: ["63"] },
    { q: String.raw`Kutubxonada 450 ta kitob bor edi, 513 ta bo'ldi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["14"] },
    { q: String.raw`Miqdor 1250 dan 1100 ga kamaydi. Kamayish foizini toping (foiz belgisisiz son yozing).`, a: ["12"] },
    { q: String.raw`Miqdor 64 dan 96 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["50"] },
    { q: String.raw`Miqdor 90 dan 120 ga oshdi. O'sish foizini o'ndan birlar xonasigacha yaxlitlang (foiz belgisisiz, masalan 12,3).`, a: ["33.3"] },
    { q: String.raw`Miqdor 150 dan 100 ga kamaydi. Kamayish foizini o'ndan birlar xonasigacha yaxlitlang (foiz belgisisiz, masalan 12,3).`, a: ["33.3"], hint: String.raw`Bu safar asos 150.` },
    { q: String.raw`Miqdor 7 dan 9 ga oshdi. O'sish foizini o'ndan birlar xonasigacha yaxlitlang (foiz belgisisiz, masalan 12,3).`, a: ["28.6"] },
    { q: String.raw`Miqdor 840 dan 1000 ga oshdi. O'sish foizini butun songacha yaxlitlang (foiz belgisisiz son yozing).`, a: ["19"] },
    { q: String.raw`Miqdor 2,5 dan 3 ga oshdi. O'sish foizini toping (foiz belgisisiz son yozing).`, a: ["20"] },
    { q: String.raw`Narx 100 so'mdan 120 so'mga oshdi, keyin 120 so'mdan yana 100 so'mga tushdi. Kamayish foizi ham 20% bo'ladimi? (ha yoki yo'q deb yozing)`, a: ["yo'q", "yoq"], hint: String.raw`Ikkinchi o'zgarishning asosi 120.` },
    { q: String.raw`Miqdor 80 dan 120 ga oshdi. Yangi miqdor dastlabki miqdorning necha foizini tashkil etadi (foiz belgisisiz son yozing)?`, a: ["150"] },
    { q: String.raw`Savatda 45 ta olma bor edi. Hammasi tarqatib berildi. Olmalar soni necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["100"] },
    { q: String.raw`Yangi miqdor dastlabki miqdorning 72% ini tashkil etadi. Miqdor necha foizga kamaygan (foiz belgisisiz son yozing)?`, a: ["28"] },
    { q: String.raw`Do'konda yanvarda 350 ta, fevralda 200 ta kitob sotildi. Sotuv necha foizga kamaydi? Javobni o'ndan birlar xonasigacha yaxlitlang (foiz belgisisiz).`, a: ["42.9"] },
    { q: String.raw`Rashid amakining seshanba kungi daromadi 80 000 so'm, chorshanba kungi daromadi 98 000 so'm. Daromad necha foizga oshdi (foiz belgisisiz son, vergul bilan)?`, a: ["22.5"] },
    { q: String.raw`Soliha viktorinada 25 ball to'pladi, keyin qo'shimcha savol uchun yana 12 ball oldi. Ballari necha foizga o'sdi (foiz belgisisiz son yozing)?`, a: ["48"] },
    { q: String.raw`Sinfda o'tgan yili 24 o'quvchi bor edi, bu yil 30 o'quvchi. O'quvchilar soni necha foizga oshdi (foiz belgisisiz son yozing)?`, a: ["25"] },
    { q: String.raw`Bog'da 1200 ta daraxt bor edi. Kuchli bo'ronda 84 ta daraxt qulab tushdi. Daraxtlar soni necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["7"] },
    { q: String.raw`Futbolchi o'tgan mavsumda 12 ta, bu mavsumda 18 ta gol urdi. Gollar soni necha foizga oshdi (foiz belgisisiz son yozing)?`, a: ["50"] },
    { q: String.raw`Telefonning narxi 2 400 000 so'm edi, aksiya paytida 1 980 000 so'm bo'ldi. Narx necha foizga kamaydi (foiz belgisisiz son, vergul bilan)?`, a: ["17.5"] },
    { q: String.raw`Avtobusda 45 yo'lovchi bor edi. Bekatda 9 kishi tushdi va 3 kishi chiqdi. Yo'lovchilar soni necha foizga kamaydi? Javobni o'ndan birlar xonasigacha yaxlitlang (foiz belgisisiz).`, a: ["13.3"], hint: String.raw`Avval yangi yo'lovchilar sonini toping.` },
    { q: String.raw`Bir yil oldin Jasurning bo'yi 150 sm edi, hozir 162 sm. Bo'yi necha foizga o'sdi (foiz belgisisiz son yozing)?`, a: ["8"] },
    { q: String.raw`Sut paketi avval 1,5 litr edi, endi xuddi shu narxdagi paket 1,2 litr. Paketdagi sut hajmi necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["20"] },
    { q: String.raw`Hovuzda 2400 litr suv bor edi. Issiq kunda bug'lanib, 2280 litr qoldi. Suv necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["5"] },
    { q: String.raw`Mahsulot narxi 50 000 so'm edi, 55 000 so'mga oshdi. Narx necha foizga oshdi (foiz belgisisiz son yozing)?`, a: ["10"] },
    { q: String.raw`Mahsulot narxi 55 000 so'm edi, keyin 49 500 so'mga tushdi. Narx necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["10"] },
    { q: String.raw`Mahsulot narxi avval 50 000 so'm edi, ikki o'zgarishdan keyin 49 500 so'm bo'ldi. Oxirgi narx dastlabkisidan necha foizga kam (foiz belgisisiz son yozing)?`, a: ["1"] },
    { q: String.raw`O'quvchilar yanvarda 120 ta, fevralda 150 ta, martda 90 ta kitob o'qishdi. Fevralda o'qilgan kitoblar soni yanvarga nisbatan necha foizga oshdi (foiz belgisisiz son yozing)?`, a: ["25"] },
    { q: String.raw`O'quvchilar yanvarda 120 ta, fevralda 150 ta, martda 90 ta kitob o'qishdi. Martda o'qilgan kitoblar soni fevralga nisbatan necha foizga kamaydi (foiz belgisisiz son yozing)?`, a: ["40"], hint: String.raw`"Fevralga nisbatan" — asos fevral.` },
    { q: String.raw`★ Savatdagi mevalarning 40% i olma, qolgani nok. Olmalarning yarmi sotildi. Endi savatdagi mevalarning necha foizi nok (foiz belgisisiz son yozing)?`, a: ["75"], hint: String.raw`Dastlab 100 ta meva bor deb faraz qiling.` },
    { q: String.raw`★ Kvadratning tomoni 10 sm dan 12 sm ga uzaytirildi. Kvadratning yuzi necha foizga oshdi (foiz belgisisiz son yozing)?`, a: ["44"], hint: String.raw`Ikkala yuzni hisoblab, solishtiring.` },
    { q: String.raw`★ Botirda 100 ta marka bor, Akmalda 80 ta. Botirda Akmaldagidan 25% ko'p marka bor. Akmalda Botirdagidan necha foiz kam marka bor (foiz belgisisiz son yozing)?`, a: ["20"], hint: String.raw`Endi asos — Botirning markalari.` },
    { q: String.raw`★ Narx 100 000 so'mdan 110 000 so'mga, keyin 110 000 so'mdan 121 000 so'mga oshdi. Har safar narx necha foizga oshgan va jami necha foizga oshgan? Faqat jami o'sish foizini yozing (foiz belgisisiz son).`, a: ["21"], hint: String.raw`Jami o'sishni dastlabki 100 000 ga nisbatan hisoblang.` }
  ],
  test: [
    {
      q: String.raw`Miqdor 20 dan 25 ga oshdi. O'sish foizi qancha?`,
      o: [String.raw`5%`, String.raw`20%`, String.raw`25%`, String.raw`125%`],
      c: 2,
      e: String.raw`O'sish miqdori 5; $\frac{5}{20} \cdot 100\% = 25\%$. 20% — 5 ni yangi miqdor 25 ga bo'lishdan kelib chiqadigan xato.`
    },
    {
      q: String.raw`Miqdor 50 dan 35 ga kamaydi. Kamayish foizi qancha?`,
      o: [String.raw`15%`, String.raw`30%`, String.raw`35%`, String.raw`70%`],
      c: 1,
      e: String.raw`Kamayish miqdori $50 - 35 = 15$; $\frac{15}{50} \cdot 100\% = 30\%$. 70% — yangi miqdor dastlabkining necha foizi ekani.`
    },
    {
      q: String.raw`Kamayish foizi formulasida kamayish miqdori nimaga bo'linadi?`,
      o: [String.raw`Dastlabki miqdorga`, String.raw`Yangi miqdorga`, String.raw`100 ga`, String.raw`Ikki miqdor yig'indisiga`],
      c: 0,
      e: String.raw`Asos har doim dastlabki miqdor: $\text{kamayish foizi} = \frac{\text{kamayish miqdori}}{\text{dastlabki miqdor}} \cdot 100\%$.`
    },
    {
      q: String.raw`Miqdor 60 dan 75 ga oshdi. O'sish foizi qancha?`,
      o: [String.raw`20%`, String.raw`15%`, String.raw`25%`, String.raw`125%`],
      c: 2,
      e: String.raw`$\frac{15}{60} \cdot 100\% = 25\%$. 20% — 15 ni 75 ga bo'lgandagi xato.`
    },
    {
      q: String.raw`Miqdor 250 dan 200 ga kamaydi. Kamayish foizi qancha?`,
      o: [String.raw`25%`, String.raw`20%`, String.raw`50%`, String.raw`80%`],
      c: 1,
      e: String.raw`$\frac{50}{250} \cdot 100\% = 20\%$. 25% — 50 ni 200 ga bo'lgandagi xato.`
    },
    {
      q: String.raw`Teatr chiptasi 12 000 so'm edi, 15 000 so'm bo'ldi. Chipta narxi necha foizga oshdi?`,
      o: [String.raw`20%`, String.raw`3%`, String.raw`30%`, String.raw`25%`],
      c: 3,
      e: String.raw`O'sish miqdori 3000 so'm; $\frac{3000}{12\,000} \cdot 100\% = 25\%$.`
    },
    {
      q: String.raw`Yangi miqdor dastlabki miqdorning 115% ini tashkil etadi. Bu nimani bildiradi?`,
      o: [String.raw`Miqdor 15% ga oshgan`, String.raw`Miqdor 115% ga oshgan`, String.raw`Miqdor 15% ga kamaygan`, String.raw`Miqdor o'zgarmagan`],
      c: 0,
      e: String.raw`$115\% - 100\% = 15\%$ — miqdor 15% ga oshgan.`
    },
    {
      q: String.raw`Bog'da 7 ta o'rik daraxti bor edi, yana ekilgach 11 ta bo'ldi. Daraxtlar soni taxminan necha foizga oshdi (o'ndan birlargacha)?`,
      o: [String.raw`36,4%`, String.raw`4%`, String.raw`157,1%`, String.raw`57,1%`],
      c: 3,
      e: String.raw`$\frac{4}{7} \cdot 100\% \approx 57{,}14\% \approx 57{,}1\%$. 36,4% — 4 ni 11 ga bo'lgandagi xato; 157,1% — yangi miqdorning dastlabkiga nisbati.`
    },
    {
      q: String.raw`Velosiped narxi 80 000 so'mdan 100 000 so'mga oshdi, keyin yana 80 000 so'mga tushdi. Qaysi gap to'g'ri?`,
      o: [String.raw`20% ga oshdi, 20% ga kamaydi`, String.raw`25% ga oshdi, 20% ga kamaydi`, String.raw`25% ga oshdi, 25% ga kamaydi`, String.raw`20% ga oshdi, 25% ga kamaydi`],
      c: 1,
      e: String.raw`Oshish: $\frac{20\,000}{80\,000} = 25\%$. Kamayish: asos 100 000: $\frac{20\,000}{100\,000} = 20\%$.`
    },
    {
      q: String.raw`Kvadratning tomoni 5 sm dan 6 sm ga uzaydi. Uning perimetri va yuzi necha foizga oshdi?`,
      o: [String.raw`20% va 20%`, String.raw`20% va 40%`, String.raw`20% va 44%`, String.raw`44% va 20%`],
      c: 2,
      e: String.raw`Perimetr: 20 dan 24 ga — $\frac{4}{20} = 20\%$. Yuz: 25 dan 36 ga — $\frac{11}{25} = 44\%$.`
    }
  ],
  sources: [
    "Matematika darsligi, 1-qism (M6-1, 2024) — \"O'sish foizi va kamayish foizini topish\" mavzusi (91–97-betlar).",
    "Matematika darsligi, 1-qism (M6-1) — \"Foiz\" va \"Qismiga ko'ra sonning o'zini topish\" mavzulari (87–90-betlar).",
    "Vilenkin N.Ya. va boshq. \"Matematika\" darsligi — \"Foizlar\" bo'limi.",
    "Cajori F. \"A History of Mathematical Notations\" (1928–1929) — foiz belgisining kelib chiqishi."
  ]
};
