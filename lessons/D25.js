export default {
  n: 25,
  notes: String.raw`
<h4>1. O'rtacha tezlik</h4>
<p class="def"><b>Ta'rif.</b> O'rtacha tezlik — jami masofaning jami vaqtga nisbati. Bu butun yo'lni shu vaqtda bir tekis o'tish uchun kerakli tezlik.</p>
<div class="f">$$v_{\text{o'rt}} = \frac{S_{\text{jami}}}{t_{\text{jami}}} = \frac{S_1 + S_2 + \ldots}{t_1 + t_2 + \ldots}$$</div>
<div class="f">$$S_{\text{jami}} = v_{\text{o'rt}} \cdot t_{\text{jami}}, \qquad t_{\text{jami}} = S_{\text{jami}} : v_{\text{o'rt}}$$</div>
<h4>2. Birliklar</h4>
<ul>
<li>Minut → soat: 60 ga bo'lamiz ($20$ min $= \frac{1}{3}$ soat, $36$ min $= 0{,}6$ soat).</li>
<li>$1$ m/s $= 3{,}6$ km/soat: m/s → km/soat $\cdot 3{,}6$; km/soat → m/s $: 3{,}6$.</li>
</ul>
<h4>3. Jadval usuli</h4>
<p class="rule"><b>Qoida.</b> Har bir qism — bitta qator. Masofalar va vaqtlar qo'shiladi, tezliklar qo'shilmaydi. Yetishmagan kattalik $S = v \cdot t$ dan topiladi.</p>
<div class="ex"><b>Namuna.</b> 140 km — 2 soatda, keyin 180 km — 60 km/soat bilan.<br>2-qism vaqti: $180 : 60 = 3$ soat; jami: 320 km, 5 soat.<br>$v_{\text{o'rt}} = 320 : 5 = 64$ km/soat.<br><b>Javob:</b> 64 km/soat.</div>
<h4>4. Asosiy xato</h4>
<p class="rule"><b>Qoida.</b> O'rtacha tezlik $\ne \frac{v_1 + v_2}{2}$. Bu formula faqat har bir tezlik bilan bir xil vaqt yurilganda to'g'ri.</p>
<div class="ex"><b>Namuna.</b> 120 km ni 60 km/soat bilan borib, 40 km/soat bilan qaytdi.<br>$120 : 60 = 2$ soat, $120 : 40 = 3$ soat.<br>$v_{\text{o'rt}} = 240 : 5 = 48$ km/soat (50 emas!).<br><b>Javob:</b> 48 km/soat.</div>
<h4>5. Teskari masala</h4>
<div class="ex"><b>Namuna.</b> 240 km — 4 soatda, keyin 680 km; $v_{\text{o'rt}} = 80$ km/soat. 2-qism vaqti?<br>$t_{\text{jami}} = 920 : 80 = 11{,}5$ soat; $11{,}5 - 4 = 7{,}5$ soat.<br><b>Javob:</b> 7,5 soat.</div>
<p class="mem"><b>Eslab qol!</b> Jami masofa : jami vaqt. Borib-qaytishda masofani 2 marta oling. To'xtash vaqti jami vaqtga kiradi. Birliklar mos bo'lsin. Tezliklarni qo'shib 2 ga bo'lmang!</p>
`
};
