# Matematika 6–7-sinf kursi

6 va 7-sinf matematika darsliklari asosida tuzilgan kurs sayti: 84 dars, 14 bosqich, osondan qiyinga.

- **O'quvchi** ism va kod bilan kiradi, o'tgan darslarini belgilaydi — hammasi Firebase'da doimiy saqlanadi va istalgan qurilmadan ko'rinadi.
- **Admin** o'quvchi qo'shadi, har birining progressini, oxirgi kirishini va qaysi darsni qachon o'tganini ko'radi.

Sayt oddiy HTML/CSS/JavaScript, hech qanday yig'ish (build) kerak emas. GitHub Pages'da ishlaydi.

## Firebase

Sayt `matematika-kurs` Firebase loyihasiga ulangan (Authentication: Email/Password, Firestore: eur3, qoidalar joylangan).

**Admin akkaunt:** Firebase Console → Authentication → Users → **Add user** → Email: `admin@example.com`, Password: admin kodingiz. Saytga ism `admin` va shu kod bilan kirasiz.

### Yangi loyihaga ulash kerak bo'lsa

1. [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → nom bering (masalan `matematika-kurs`). Google Analytics shart emas.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save.**
3. **Authentication → Users → Add user**:
   - Email: `admin@example.com`
   - Password: o'zingiz uchun admin kodi (kamida 6 belgi)

   Saytga **ism: `admin`**, **kod: shu parol** bilan kirasiz.
4. **Build → Firestore Database → Create database** → joylashuvni tanlang (masalan `eur3`) → **Production mode**.
5. Firestore → **Rules** bo'limiga [`firestore.rules`](firestore.rules) faylidagi matnni to'liq qo'yib, **Publish** bosing.
6. **Project settings (⚙) → General → Your apps → Web (`</>`)** → ilova qo'shing → chiqqan `firebaseConfig` qiymatlarini [`config.js`](config.js) ga ko'chiring.
7. **Authentication → Settings → Authorized domains** ga `najmiddinovanihona-hub.github.io` ni qo'shing.

Shundan keyin saytga `admin` bilan kirib, **Yangi o'quvchi** formasidan o'quvchi qo'shasiz va unga ism + kodni berasiz.

## Xavfsizlik

- `config.js` dagi kalitlar ochiq bo'lishi normal — ma'lumotni `firestore.rules` himoya qiladi.
- O'quvchi faqat o'z progressini ko'radi va o'zgartiradi. Boshqa o'quvchilarni faqat admin ko'radi.
- Ism ichki email'ga aylanadi (`Ali Valiyev` → `ali.valiyev@example.com`), kod esa parol bo'ladi.
- O'quvchini o'chirsangiz, uning progressi o'chadi va u endi kira olmaydi. Uni Firebase Authentication → Users dan ham butunlay o'chirib qo'yishingiz mumkin. Kodni o'zgartirish ham shu yerdan (**Reset password** o'rniga foydalanuvchini o'chirib, qaytadan qo'shing).

## Fayllar

| Fayl | Nima |
|---|---|
| `index.html` | Sahifa: kirish, o'quvchi bo'limi, admin panel |
| `app.js` | Mantiq: kirish, saqlash, admin |
| `data.js` | Dars rejasi va darsliklar ro'yxati |
| `style.css` | Ko'rinish |
| `config.js` | Firebase sozlamalari |
| `firestore.rules` | Bazaning xavfsizlik qoidalari |
