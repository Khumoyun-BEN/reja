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
const mongodb = require("mongodb");

app.use(express.static("public"));
app.use(express.json());                 //kirib kelaiotgan json formatdagi datani object qilib beradi
app.use(express.urlencoded({ extended: true }));  

//2 sessionlarga bogliq narsalar yoziladi kodlar
//3- express uchun backendda forum yasaymiz, html yasab clientga yuboradi veiwsga bogliq kodlar

app.set("views", "views");   // veiws papkasini korsatyapmiz, yani bizning html fayllarimiz shu papkada joylashadi
app.set("view engine", "ejs");  // folderni hamda view engine ejs ekanini korsatyapmiz

//4 routerlarga moljallangan kodlar yoziladi

app.post("/create-item", (req, res) => {
  console.log(" user entered /create-item ");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => { // plans collectionga yangi reja qo'shish
    
    console.log(data.ops);
    res.json(data.ops[0]);
  });
});
// delete button uchun
app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne({ _id: new mongodb.ObjectID(id) }, (err, data) => {
    res.json({ state: "success" });
  });
});

// update button uchun

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    function (err, data) {
      res.json({ state: "success" });
    }
  );
  
});


// delete all uchun

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "hamma rejalar ochirildi" });
    });
  }
});

app.get("/", function (req, res) {

    console.log("user entered / ");
    db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("s omething went wrong");
      } else {
        console.log(data);
        res.render("reja", {items : data});
      }
    });
});

app.get("/author", (req, res) => {
    res.render("author", {user: user}); 
})

module.exports = app;  // appni boshqa fayllarda ishlatish uchun export qilamiz