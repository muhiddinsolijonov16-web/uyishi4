// 1. Yoshni tekshirish
// · Foydalanuvchidan yoshini so'rang.
// · Agar yoshi 18 yoki undan katta bo'lsa, "Siz voyaga yetgansiz" chiqaring.
// · Aks holda "Siz hali voyaga yetmagansiz" chiqaring.

// 2. Juft yoki toq
// · Foydalanuvchidan son oling.
// · Agar son 2 ga qoldiqsiz bo'linsa, "Juft son" chiqaring.
// . Aks holda "Toq son" chiqaring.

// 3. Musbat yoki manfiy
// · Foydalanuvchidan son oling.

// · Agar son 0 dan katta bo'lsa, "Musbat son".

// · Aks holda "Manfiy yoki nol" chiqaring.

// 4. Parol tekshirish
// · Foydalanuvchidan parol so'rang.
// · Agar parol "admin123" ga teng bo'lsa, "Xush kelibsiz!".
// . Aks holda "Parol noto'g'ri" chiqaring.

// 5. Imtihon natijasi
// · O'quvchidan imtihon balini oling.
// · Agar ball 60 yoki undan yuqori bo'lsa, "Siz imtihondan o'tdingiz".
// · Aks holda "Siz imtihondan o'ta olmadingiz" chiqaring.

// 6. Do'kon chegirmasi
// · Mahsulot narxini kiriting.

// · Agar narx 500 000 so'mdan yuqori bo'lsa, 10% chegirma bering.
// · Aks holda chegirma berilmasin.

// · Yakuniy narxni ekranga chiqaring.

// 7. Login va parol
// · Foydalanuvchidan login va parol so'rang.
// · Login "admin" va parol "12345" bo'lsa, "Admin panelga xush kelibsiz".
// . Aks holda "Login yoki parol xato" chiqaring.

// 8. Bankomat
// · Foydalanuvchida 1 000 000 so'm pul bor deb hisoblang.
// · Foydalanuvchidan yechib olmoqchi bo'lgan summani so'rang.
// · Agar summa mavjud puldan kam yoki teng bo'lsa, pulni yeching.
// · Aks holda "Hisobingizda mablag' yetarli emas" chiqaring.

// 9. Yetkazib berish xizmati
// · Buyurtma summasini kiriting.
// · Agar buyurtma 200 000 so'm yoki undan yuqori bo'lsa, yetkazib berish bepul.
// · Aks holda yetkazib berish uchun 20 000 so'm qo'shing.
// · Umumiy to'lovni chiqaring.

// 10. Kino chiptasi
// · Foydalanuvchidan yoshini va chipta narxini so'rang.
// · Agar yoshi 12 dan kichik bo'lsa, chipta narxiga 50% chegirma bering.
// · Aks holda to'liq narxni hisoblang.
// · Yakuniy narxni chiqaring.

// Ishlash qoidalari
// · Ma'lumotlarni prompt() orqali oling.
// · Son qiymatlarini Number() yordamida songa aylantiring.
// · if / else dan foydalaning.
// · Natijani console.log() orqali chiqaring.
// . Hozircha else if, ternary operator va function ishlatmang.

// Tavsiya: 1-5-masalalarni mustaqil bajaring. 6-10-masalalarda esa real hayotiy hisob-kitoblardan
// foydalaning.

//============================================================================================
//1
// let age = +prompt("yosh kiriting");

// if(age >= 18){
//     console.log("voyaga yetgansiz");
// }else{
//    console.log("voyaga yetmagansiz");
    
// }
//============================================================================================
//2
// let son = +prompt("son kiriting");
// if(son == 0){
//     console.log("0 ga teng");
    
// }else if(son % 2 ==0){
//     console.log("juft son");
    
// }else{
//     console.log("toq son");
// }
//============================================================================================
//3
// let son = +prompt("son kiriting");

// if(son == 0){
//     console.log("0 ga teng");
// }else if(son < 0){
//     console.log("manfiy");
    
// }else{
//     console.log("musbat");
    
// }
//============================================================================================
//4
// let parol = prompt("parol kiriting");

// if(parol == "admin123"){
//     console.log("parol togri");
// }else{
//     console.log("xato");
    
// }
//============================================================================================
//5
// let ball = +prompt("baxo kiriting")

// if(ball > 100 && ball < 0){
//     console.log("xatolik");
    
// }else if(ball >= 60){
//     console.log("imtixondan ottingiz");   
// }else{
//     console.log("yiqlidingiz");
    
// }
//============================================================================================
//6
// let maxsulot = +prompt("narx kiritng")

// if(maxsulot > 500000){
//    let chegrma = maxsulot - (maxsulot / 100 * 10);
//     console.log("10% chegirma narxda",chegrma);
// }else{
//     console.log("sizga chegirma yoq");
    
// }
//============================================================================================
//7
// let login = prompt("login kiriting")
// let parol = prompt("parol kiriting")

// if(login == "admin" && parol == "12345"){
//     console.log("admin paneliga xush kelibsiz");
// }else{
//     console.log("parol yogi login xato");
    
// }
//============================================================================================
//8

// let yechish_mablagi = +prompt("mablag kiriting")

// if(yechish_mablagi <= 1000000){
//     console.log("mablag yechildi"); 
// }else{
//     console.log("hissobda mablag yetarli emas");
    
// }
//===========================================================================================
// //9
// let tolov = +prompt("buyurtma narxini kiriting");

// if(tolov >= 200000){
//     console.log("yetkazib berish siz uchun bepul buyurtma narxi:",tolov);
// }else{
//     let umumiy_tolov = tolov + 20000;

//     console.log("umumiy tolov:",umumiy_tolov);
    
// }

//===========================================================================================
// 10
// let age = +prompt("yoshingizni kiriting")
// let chipta_narxi = +prompt("chipta narxini kiriting")

// if(age < 12){
//     chegrma = chipta_narxi / 2;
//     console.log("siz uchun 50% chegirmali narx:",chegrma);
// }else{
//     console.log("narx:",chipta_narxi);
    
// }