console.log("serverni boshlash");

const express = require("express");
const app = express();
const hhtp = require("http");

//1-bosqichda expressga kirib kelayotgan malumotlarga kodlar yoziladi

app.use(express.static("public"));
app.use(express.json());                 //kirib kelaiotgan json formatdagi datani object qilib beradi
app.use(express.urlencoded({ extended: true }));  

//2 sessionlarga bogliq narsalar yoziladi kodlar
//3- express uchun backendda forum yasaymiz, html yasab clientga yuboradi veiwsga bogliq kodlar

app.set("views", "views");   // veiws papkasini korsatyapmiz, yani bizning html fayllarimiz shu papkada joylashadi
app.set("view engine", "ejs");  // folderni hamda view engine ejs ekanini korsatyapmiz

//4 routerlarga moljallangan kodlar yoziladi

app.get("/hello", (req, res) => {
    res.end(`<h1 style="color: red; text-align: center; background: lightblue; padding: 30px;">
            Hello dunyo BEN tomonidan yaratildi</h1>`);
} );
 
app.get("/gift", (req, res) => {
    res.end(`<h1 style="color: red; text-align: 
        center; background: 
        lightblue; padding: 30px;">
            Siz sovg'alar sahifasidasiz </h1>`);
} );

app.get("/tgroup", (req, res) => {
    res.end(`
        <h1 style="color: blue; 
        text-align: center; 
        background: lightblue; 
        padding: 30px;">
            Telegramimga otish uchun bosing!
            <br>
            <a href="https://t.me/mirzo_aka">@mirzo_aka</a>
        </h1>
    `);
});

const server = hhtp.createServer(app);  //express qigan appni http serverga ulab beradi

let PORT = 3000;

server.listen(PORT, () => {
    console.log(`Sever muvaffaqiyatli ishlayapti, Port raqami: ${PORT}`);
});