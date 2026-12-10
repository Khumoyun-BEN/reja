console.log('train.js ishlayapti');

/*
TASK D : 
  
Shunday function tuzing, 
u 2ta string parametr ega bolsin, 
hamda agar har ikkala string bir hil harflardan iborat bolsa 
true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;


    kotni bir joyga qoyib oylansek 

    split / sort va join qilib massivga aylantirib ishlaymiz demak
        1- bolaklarga bolishimiz kerak harf boyicha (" ")
        2- qayta tartiblash kerak balki alifbodir yoki raqam
        3-keyin butun sozga aylantirish kerak
*/

 function checkContent(a, b) {

    const word1 = a.replaceAll(" ", "").toLowerCase().split("");   // 1 + spacelarni replace + kichik harfga ogirish
    const word2 = b.replaceAll(" ", "").toLowerCase().split("");

    word1.sort();   // 2
    word2.sort();

    let natija1 = word1.join("");
    let natija2 = word2.join("");   // 3

    if(natija1 !== natija2) {
        return false;
    } else {
        return true;
    }
 }
    a = " asal Ari javlon";
    b = " laas air JaVlo n";
    console.log(checkContent(a,b));

/* Task C

Shunday class tuzing nomi Shop, 
va uni constructoriga 3 hil mahsulot pass bolsin, 
hamda classning 3ta methodi bolsin, 
biri qoldiq, 
biri sotish 
va biri qabul. 
Har bir method ishga tushgan vaqt ham log qilinsin.


MASALAN: 
const shop = new Shop(4, 5, 2); 
shop.qoldiq() 
return hozir 20:40da 4ta non,
 5ta lagmon va 2ta cola mavjud! 

 shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq()
  return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

*/

/*
// Yechim
const moment = require("moment");   // kutubxona

class Shop {

    constructor(non, lagmon, cola) {
        this.non = non;
        this.lagmon = lagmon;
        this.cola = cola;
    }

    qoldiq() {
        const curTime = moment().format("HH:mm");

        console.log(`Hozirgi vaqt ${curTime}`);
        console.log(`Dokon omborida:`);
        console.log(`${this.non} ta non,`);
        console.log(`${this.lagmon} porsiya lagmon,`);
        console.log(`${this.cola} ta cola mavjud.`);
        
        return "Qoldiq tekshirildi";
    }

    sotish(maxsulot, soni) {
        const curTime = moment().format("HH:mm");
        console.log(`Hozirgi vaqt ${curTime}`);

        if (this[maxsulot] < soni) {               // checking, omborni
            console.log(`Yetarli ${maxsulot} yo'q`);
            return;
        }

        if (maxsulot === "non") {
            this.non = this.non - soni;
        } else if (maxsulot === "lagmon") {
            this.lagmon = this.lagmon - soni;
        } else if (maxsulot === "cola") {
            this.cola = this.cola - soni;
        } else {
            console.log("Afsuski bu bizning dokon maxsuloti emas");
            return;
        }

        console.log(`Hozir ${curTime} da, ${soni} ta ${maxsulot} sotildi`);
    }


    
    qabul(maxsulot, soni) {
        const curTime = moment().format("HH:mm");
        console.log(`Hozirgi vaqt ${curTime}`);

        if (maxsulot === "non") {
            this.non = this.non + soni;
        } else if (maxsulot === "lagmon") {
            this.lagmon = this.lagmon + soni;
        } else if (maxsulot === "cola") {
            this.cola = this.cola + soni;
        } else {
            console.log("Afsuski bu bizning dokon maxsuloti emas");
            return;
        }

        console.log(`Hozir ${curTime} da, ${soni} ta ${maxsulot} qabul qilindi`);
    }
}

const shop = new Shop(50, 40, 100);

shop.qoldiq();
console.log("===================");

shop.qabul("non", 10);
shop.sotish("lagmon", 5);
console.log("===================");

shop.sotish("cola", 40);
shop.qabul("non", 50);
console.log("===================");

shop.sotish("non", 111);     // yetarli non yuq deb pastda yana 110 ni chiqarishi kerak
console.log("===================");

shop.qoldiq();
console.log("===================");



*/










/*
TASK B: 

Shunday function tuzing, 
u 1ta string parametrga ega bolsin, 
hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.

MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
*/

// Yechim

// TASK B: string ichidagi raqamlar sonini qaytaruvchi funksiya
/*
function countDigits(str) {
  let count = 0;                             
  for (let a = 0; a < str.length; a++) {      
    if (str[a] >= "0" && str[a] <= "9") {     // chunki 11 bu 2 ta 1. 99 esa 2 ta 9. demak 1-9 oraliqda if
      count++;                                
    }
  }
  return count === 0 ? "Raqam yuq kiritilgan matnda" : count;  //  trener qoshildi                          
}

const berilganString = "dsds34342sds"; // Ismoil aka matnni shu yerga tering

const natija = countDigits(berilganString);

console.log(`Berilgan string: ${berilganString}`);
console.log(`Natija: ${natija} ta raqam bor`);

*/

/* TASK A :
Harf sifatida kiritilgan birinchi parametr, 
kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing */

// Yechim
/*
function countLetters(harf, soz) {

let count = 0;
  for (let a = 0 ; a <= soz.length; a ++) {
    if (soz[a] === harf) {
       count ++; 
    }
    }
    return count;
}
    
        
    const qidiriluvchiHarf = "j";
    const berilganSoz = "jasurjonj";

    const result = countLetters( qidiriluvchiHarf, berilganSoz);

    console.log(`Berilgan so'z(lar): ${berilganSoz}`);
    console.log(`Qidiriluvchi harf : ${qidiriluvchiHarf}`);
    console.log(`Natija: ${qidiriluvchiHarf} harfi, ${result} marta ishlatilgan`);
    
 // console.log(countLetters('l', 'assalomu aleykum axli olam'));


//   ========= callback - then().catch() / asyncronous + promise - await ishlatildi =======
*/

/*
console.log('Ustoz piru komilning maslahatlari:');

const list = [
  "ko'p o'qing va savol berishdan qo'rqmang", // 0-20
  "yangi narsalarni sinab ko'ring va tajriba yig'ing", // 20-30
  "o'z kasbingizda chuqur mutaxassis bo'ling", // 30-40
  "oilangiz va sog'lig'ingizga ko'proq vaqt ajrating", // 40-50
  "bilim va tajribangizni boshqalarga o'rgating", // 50-60
  "hayotdan zavqlaning va yaqinlaringiz bilan vaqt o'tkazing", // 60
];

*/
//.           CALLBACK Funksiyasi bilan ishlash
/* 

function maslahatBering(a, callback) {
  if (typeof a !== "number") callback("Xato: argument raqam bo'lishi kerak", null);
  else if (a <= 20) callback(null, list[0]);
  else if (a > 20 && a <= 30) callback(null, list[1]);
  else if (a > 30 && a <= 40) callback(null, list[2]);
  else if (a > 40 && a <= 50) callback(null, list[3]);
  else if (a > 50 && a <= 60) callback(null, list[4]);
  
  else if (a > 60) setTimeout(() => {
    callback(null, list[5]);
  }, 3000);


}



let yosh = 100;   // Ismoil brat yoshni bu yerga kiriting

maslahatBering(yosh, (err, data)=> {

    if (err) console.log("Xatolik yuzaga keldi", err);
    else {
        console.log(`Maslahatim ${yosh} yoshda ${data}, yana o'ziz bilasiz shepim `);
    }

});

*/


//.       Asyncronus funkssiyasi bilan ishlash Promis bilan ishlash setInterval bilan

/*
async function maslahatBering(a) {
  if (typeof a !== "number") throw new Error ("Xato: argument raqam bo'lishi kerak");
  else if (a <= 20) return list[0];
  else if (a > 20 && a <= 30) return list[1];
  else if (a > 30 && a <= 40) return list[2];
  else if (a > 40 && a <= 50) return list[3];
  else if (a > 50 && a <= 60) return list[4];
  
  else if (a > 60) 
    return new Promise((resolve, reject) => {
        setTimeout(() => {      // setInterval bilan ishlaganda agar kiritilgan sekundga qarab qayta qayta qiymat qaytargan bolar edi
            resolve(list[5]);

        }, 5000);
    } );
     
    
} 
*/
// console.log('1-jarayon');

//      then().catch() bilan ishlash
/*
let yosh = 21;        // Ismoil brat yoshni bu yerga kiriting

maslahatBering(yosh).then(data => {      // avval syncronous ishlaydi keyin asyncronous ishlaydi
    console.log(`Maslahat bersam sizga ${yosh} yoshizda, ${data}`);
}).catch((err) => {
    console.log('Xatolik yuzaga keldi', err);
} );
*/


//     async/await bilan ishlash
/*
async function run() {
    let javob = await maslahatBering(15);
    console.log(javob);
    javob = await maslahatBering(25);
    console.log(javob);
    javob = await maslahatBering(70);
    console.log(javob);
    javob = await maslahatBering(45);
    console.log(javob);
    

}
run();
*/
// console.log('2-jarayon');