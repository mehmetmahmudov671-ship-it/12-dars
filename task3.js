// 3-topshiriq: Coin hisobi
// O'yinchi nomi va coinlar uchun 2 ta o'zgaruvchi oching.
// Qiymati o'zgarmaydiganini const bilan, o'zgaradiganini let bilan e'lon qiling.
// Sonlarni 12_000 kabi pastki chiziq bilan yozing.
//
// O'yin shunday o'tdi:
//   o'yinchi "Shadow", boshida 12 000 coin bor edi
//   1-raundda 3 500 coin yutdi
//   2-raundda 4 250 coin yutdi
//   do'konda 1 800 coin sarfladi
// Har bir o'zgarishdan keyin coinlarni yangilab boring.
// Yakuniy sonni kalkulyatorda hisoblab, tayyor holda yozish mumkin emas.
//
// Tekshirish: node task3.js
// Kutilgan natija:
// Shadow 17950
//
// Keyin kichik tajriba: fayl oxirida o'yinchi nomiga boshqa qiymat berib, qayta ishga tushiring.
// Terminalda TypeError bilan boshlanadigan qator chiqadi. Shu qatorni shu yerga izoh qilib ko'chiring,
// o'yinchi nomiga yangi qiymat bergan qatorning boshiga esa // qo'ying. Fayl yana xatosiz ishlashi kerak.

const playerName = "Shadow";
let coins = 12_000;

coins += 3_500;
coins += 4_250;
coins -= 1_800;
// playerName = "woda";
// TypeError: Assignment to constant varaible
console.log(playerName, coins);
