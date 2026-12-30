// 6-topshiriq: Qo'l almashtirish
// Qiymatlarni almashtiring: leftHand da banan, rightHand da olma bo'lsin.
// Shart: "🍎" va "🍌" ni boshqa joyda qayta yozish mumkin emas,
// almashtirishni faqat o'zgaruvchilar orqali qiling.
// Berilgan 2 qatorga tegmang, kodni ularning tagidan yozing.
//
// Matn va qiymatni console.log ichida vergul bilan ajrating, vergul o'zi bitta bo'shliq qo'yadi.
// Matn ichida ' belgisi bor, shuning uchun matnni " " qo'shtirnoqqa oling.
// Tekshirish: node task6.js
// Kutilgan natija:
// Chap qo'l: 🍌
// O'ng qo'l: 🍎
//
// Ikki stakandagi sharbatni almashtirish uchun qo'shimcha nima kerak bo'ladi?

let leftHand = "🍎";
let rightHand = "🍌";

const temp = leftHand;
leftHand = rightHand;
rightHand = temp;

console.log("chap qol:", leftHand);
console.log("ong qol:", rightHand);

