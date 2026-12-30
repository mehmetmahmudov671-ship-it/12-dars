// 1-topshiriq: Nomlarni tuzating
// Pastdagi 5 ta o'zgaruvchining nomi xato, shuning uchun fayl hozir ishlamaydi.
// Nomlarni to'g'rilang: qiymatlar o'zgarmasin, nomning ma'nosi saqlansin.
//   2ndPlace     -> camelCase
//   user-name    -> snake_case
//   total points -> camelCase
//   class        -> camelCase, ikki so'zdan iborat nom (ma'nosi: guruh nomi)
//   max level    -> snake_case
// Keyin 5 ta qiymatni bitta console.log bilan chiqaring.
//
// Tekshirish: node task1.js
// Kutilgan natija:
// Malika malika_07 980 FN10 50
//
// Xato sabablari: raqam bilan boshlanish, tire, bo'shliq va JavaScript o'zi band qilgan so'z.

let secondPlace = "Malika";
let user_name = "malika_07";
let totalPoints = 980;
let className = "FN10";
const max_level = 50;
console.log(secondPlace, user_name, totalPoints, className, max_level);