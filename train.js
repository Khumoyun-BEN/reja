console.log('train.js ishlayapti');

/* TASK A :
Harf sifatida kiritilgan birinchi parametr, 
kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing */

// Yechim

function countLetters(harf, soz) {

let count = 0;
  for (let a = 0 ; a < soz.length; a ++) {
    if (soz[a] === harf) {
       count ++; 
    }
    }
    return count;
}

    const qidiriluvchiHarf = "l";
    const berilganSoz = "assalomu aleykum axli olam";

    const result = countLetters( qidiriluvchiHarf, berilganSoz);

    console.log(`Berilgan so'z(lar): ${berilganSoz}`);
    console.log(`Qidiriluvchi harf : ${qidiriluvchiHarf}`);
    console.log(`Natija: ${qidiriluvchiHarf} harfi, ${result} marta ishlatilgan`);
    
 // console.log(countLetters('l', 'assalomu aleykum axli olam'));


//   ========= callback - then().catch() / asyncronous + promise - await ishlatildi =======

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