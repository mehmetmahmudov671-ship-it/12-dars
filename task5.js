// 5-topshiriq: Katta sonlar
// Ikki hisobda shuncha pul bor:
//   1-hisob: 18 000 000 000 000 001
//   2-hisob: 2 000 000 000 000 002
// Avval ikkalasini oddiy Number qilib qo'shing va chiqaring.
// Oxirgi raqamlarga qarang: nima bo'ldi? Shuni bir gap bilan izohga yozing.
// Keyin shu ikki sonni qaytadan, BigInt ko'rinishida yangi 2 ta o'zgaruvchiga yozing va qo'shing.
// Number o'zgaruvchilardan foydalanmang.
//
// Matn va sonni console.log ichida vergul bilan ajrating, vergul o'zi bitta bo'shliq qo'yadi.
// Tekshirish: node task5.js
// Kutilgan natija:
// Number: 20000000000000000
// BigInt: 20000000000000003n
//
// BigInt'ni oddiy son bilan qo'shib bo'lmaydi, ikkala qiymat ham BigInt bo'lsin.

const num1 = 18_000_000_000_000_001;
const num2 = 2_000_000_000_000_002;

console.log("Number:", num1 + num2);
// Oddiy Naumber katta sonlarni hissplolmaydi va ohirgi raqamlarni yoqotb qoyadi

const big1 = 18_000_000_000_000_001n;
const big2 = 2_000_000_000_000_002n;

console.log("Bigint:", big1 + big2);
