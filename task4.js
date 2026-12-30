// 4-topshiriq: Pizza
// Birinchi uchta son har bir pizzadagi bo'laklar soni. Uchala pizzaning hamma bo'lagini 5 do'st teng bo'lib oladi.
// Bo'lak kesilmaydi, teng bo'linmagani ortib qoladi.
// Jami bo'laklar, har biriga nechtadan tegishi va nechta ortib qolishini hisoblang.
// Natijadagi sonlarni qo'lda yozmang, faqat pastdagi o'zgaruvchilardan hisoblang.
//
// Matn va sonni console.log ichida vergul bilan ajrating, vergul o'zi bitta bo'shliq qo'yadi.
// Matn ichida ' belgisi bor, shuning uchun matnni " " qo'shtirnoqqa oling.
// Tekshirish: node task4.js
// Kutilgan natija:
// Jami bo'laklar: 22
// Har biriga: 4
// Ortib qoldi: 2
//
// Avval ortib qolganini toping. Uni olib tashlasangiz, qolgani 5 ga qoldiqsiz bo'linadi.

const pizzaOne = 8;
const pizzaTwo = 8;
const pizzaThree = 6;
const friendsCount = 5;

const total = pizzaOne + pizzaTwo + pizzaThree;
const leftover = total % friendsCount;
const eachFriend = (total - leftover) / friendsCount;

console.log("jami bolaklar", total);
console.log("har biriga", leftover);
console.log("ortib qoladi", eachFriend);
