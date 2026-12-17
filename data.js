// Darsliklar va dars rejasi (osondan qiyinga)
export const BOOKS = [
  ["M6-1", "Matematika 6-sinf, 1-qism", "172 bet"],
  ["M6-2", "Matematika 6-sinf, 2-qism", "116 bet"],
  ["M7", "Matematika 7-sinf, 1-qism (2026)", "94 bet"],
  ["A7", "Algebra 7-sinf", "192 bet"],
  ["G7", "Geometriya 7-sinf", "192 bet"],
];

const RAW = [
  ["Sonlar asoslari", [
    ["Tub sonlar, tub ko'paytuvchilarga ajratish", "M7, 2"], ["EKUB — eng katta umumiy bo'luvchi", "M7, 9"], ["EKUK — eng kichik umumiy karrali", "M7, 15"], ["Kvadrat va kub ildiz", "M7, 21"], ["Sonlarni yaxlitlash: xonagacha va ahamiyatli raqamgacha", "M7, 66–72"], ["Chamalash", "M7, 78"]]],
  ["Oddiy kasrlar", [
    ["Kasrni natural songa bo'lish", "M6-1, 28"], ["Natural sonni kasrga bo'lish", "M6-1, 33"], ["Kasrni kasrga bo'lish", "M6-1, 36"], ["Kasrlarga doir matnli masalalar", "M6-1, 41"]]],
  ["Nisbat va foiz", [
    ["Nisbat va kasr", "M6-1, 55"], ["Nisbatga doir masalalar", "M6-1, 63"], ["Uch miqdor nisbati", "M6-1, 67"], ["O'zgaruvchan nisbatlar", "M6-1, 72"], ["Foiz va qismiga ko'ra sonning o'zini topish", "M6-1, 87"], ["O'sish va kamayish foizi", "M6-1, 91"], ["Foizga doir masalalar", "M6-1, 98"]]],
  ["Manfiy va haqiqiy sonlar", [
    ["Manfiy son va sonlar o'qi", "M7, 32"], ["Butun sonlarni qo'shish va ayirish", "M7, 37"], ["Butun sonlarni ko'paytirish va bo'lish", "M7, 44"], ["Ratsional, irratsional va haqiqiy sonlar", "M7, 51"], ["Haqiqiy sonlar ustida amallar", "M7, 54"]]],
  ["Tezlik va diagrammalar", [
    ["Tezlik, masofa, vaqt", "M6-2, 4–7"], ["Ikki xil tezlikdagi harakat", "M6-2, 12"], ["O'rtacha tezlik", "M6-2, 15"], ["Ikki jism harakati", "M6-2, 20"], ["Doiraviy diagramma tuzish", "M6-2, 54"], ["Doiraviy diagrammani o'qish va talqin qilish", "M6-2, 57"]]],
  ["Geometriya asoslari", [
    ["Eng sodda geometrik shakllar", "G7, 8"], ["Kesma: taqqoslash va o'lchash", "G7, 17"], ["Burchak: taqqoslash va o'lchash", "G7, 29"], ["Burchak turlari", "G7, 45"], ["Perpendikulyar to'g'ri chiziqlar", "G7, 53"], ["Shakllardagi noma'lum burchaklarni topish", "M6-1, 119"]]],
  ["Doira, hajm, fazoviy jismlar", [
    ["Doira va aylana elementlari", "M6-1, 129"], ["Aylana uzunligi; yarim va chorak doira perimetri", "M6-1, 134–140"], ["Doira yuzi; yarim va chorak doira yuzi", "M6-1, 145–150"], ["Murakkab shakllarning yuzi va perimetri", "M6-1, 153"], ["Kuboid va kubning qirrasini topish", "M6-2, 29–35"], ["Yog' yuzi va hajmga doir masalalar", "M6-2, 39–42"], ["Konus, silindr, prizma, piramida", "M6-2, 75"], ["Fazoviy jismlarni chizish va yoyilmalari", "M6-2, 78–82"]]],
  ["Algebraga kirish va chiziqli tenglama", [
    ["Sonli va algebraik ifodalar", "M6-1, 3; M7, 90; A7, 12–15"], ["Ifodalarni soddalashtirish", "M6-1, 10; M7, 100"], ["Ifoda qiymatini topish, formulalar", "M6-1, 13; A7, 17"], ["Qavslarni ochish, koeffitsiyent, amallar xossalari", "M7, 106; A7, 20–23"], ["Oddiy tenglamalarni yechish", "M6-1, 19; A7, 95"], ["Chiziqli tenglama, al-Xorazmiy usuli", "A7, 97–101"], ["Masalalarni tenglama yordamida yechish", "A7, 104"]]],
  ["Daraja va ko'phadlar", [
    ["Natural ko'rsatkichli daraja", "A7, 26"], ["Daraja xossalari", "A7, 30"], ["Birhad: standart shakli, ko'paytirish va bo'lish", "A7, 34–36"], ["Ko'phad va o'xshash hadlar", "A7, 38–41"], ["Ko'phadlarni qo'shish va ayirish", "A7, 44"], ["Ko'phadlarni ko'paytirish", "A7, 46"], ["Ko'phadlarni bo'lish", "A7, 50"], ["Ko'paytuvchilarga ajratish", "A7, 52; M7, 114"]]],
  ["Uchburchaklar va parallel chiziqlar", [
    ["Uchburchak turlari va elementlari", "G7, 72"], ["Uchburchaklar tengligining 1-alomati", "G7, 79"], ["Teng yonli uchburchak xossalari", "G7, 82"], ["Uchburchaklar tengligining 2- va 3-alomatlari", "G7, 85–87"], ["Parallel to'g'ri chiziqlar va ularning alomatlari", "G7, 100–105"], ["Parallel chiziqlar va kesuvchi hosil qilgan burchaklar", "G7, 109"], ["Uchburchak ichki burchaklari yig'indisi", "G7, 124"], ["To'g'ri burchakli uchburchak", "G7, 131"], ["Bissektrisa; tomonlar va burchaklar munosabati", "G7, 135–138"], ["Sirkul va chizg'ich bilan yasash", "G7, 152"]]],
  ["Qisqa ko'paytirish formulalari", [
    ["Yig'indi va ayirmaning kvadrati", "A7, 57"], ["Kvadratlar ayirmasi", "A7, 60"], ["Yig'indi va ayirmaning kubi", "A7, 63"], ["Kublar yig'indisi va ayirmasi", "A7, 66"], ["Ko'paytuvchilarga ajratish usullari va tatbiqi", "A7, 69–71"]]],
  ["Algebraik kasrlar", [
    ["Algebraik kasr, kasrni qisqartirish", "A7, 75"], ["Umumiy maxrajga keltirish", "A7, 80"], ["Algebraik kasrlarni qo'shish va ayirish", "A7, 83"], ["Algebraik kasrlarni ko'paytirish va bo'lish", "A7, 87"]]],
  ["Funksiya va tenglamalar sistemasi", [
    ["Dekart koordinatalar sistemasi", "A7, 112"], ["Funksiya tushunchasi", "A7, 115"], ["Chiziqli funksiya va uning grafigi", "A7, 120"], ["Chiziqli tenglamalar sistemasi", "A7, 131"], ["Sistemani yechish usullari", "A7, 135"], ["Sistema yordamida masalalar yechish", "A7, 143"]]],
  ["Kombinatorika", [
    ["Kombinatorikaning asosiy qoidalari", "A7, 146"], ["Kombinatorik masalalar turlari va yechish usullari", "A7, 150–156"]]],
];

// Daraja bosqichga qarab: 1–5 boshlang'ich, 6–10 o'rta, 11–14 yuqori
export const LEVELS = ["Boshlang'ich", "O'rta", "Yuqori"];
let n = 0;
export const STAGES = RAW.map(([name, ls], i) => ({
  i, name,
  ls: ls.map(([t, src]) => {
    n++;
    return { n, t, src, lvl: LEVELS[i < 5 ? 0 : i < 10 ? 1 : 2] };
  }),
}));
export const TOTAL = n;

// Mazmuni tayyor darslar (lessons/LNN.js fayli bor)
export const READY = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67]);

// Testdan o'tish chegarasi (foiz)
export const PASS = 90;
