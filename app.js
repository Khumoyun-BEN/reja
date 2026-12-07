console.log("serverni boshlash");

const express = require("express");
const app = express();

const fs = require("fs");

let user;
  fs.readFile("database/user.json", "utf-8", (err, data) => {
    if (err) {
        console.log("error: ", err);
    } else {
        user = JSON.parse(data);
    } 
  }); 

//MongoDBga ulanish uchun kodlar yozdim

const db = require("./server").db();  // server.js faylini import qilamiz

app.use(express.static("public"));
app.use(express.json());                 //kirib kelaiotgan json formatdagi datani object qilib beradi
app.use(express.urlencoded({ extended: true }));  

//2 sessionlarga bogliq narsalar yoziladi kodlar
//3- express uchun backendda forum yasaymiz, html yasab clientga yuboradi veiwsga bogliq kodlar

app.set("views", "views");   // veiws papkasini korsatyapmiz, yani bizning html fayllarimiz shu papkada joylashadi
app.set("view engine", "ejs");  // folderni hamda view engine ejs ekanini korsatyapmiz

//4 routerlarga moljallangan kodlar yoziladi

app.post("/create-item", (req, res) => {
    console.log(req.body);    // request qayerdan kelayotganini korsatadi (body hozirda)
    res.json({test: "Test success"}); 

});

app.get("/", (req, res) => {
    res.render("reja");
});

app.get("/author", (req, res) => {
    res.render("author", {user: user}); 
})

module.exports = app;  // appni boshqa fayllarda ishlatish uchun export qilamiz