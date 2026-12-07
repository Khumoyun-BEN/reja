const http = require("http");

const mongodb = require("mongodb");  // mongoose import qilamiz

let db;
const connectionString = "mongodb+srv://humoyun9926_db_user:Mr0OAvpkupmmfwI5@cluster0.o5fof8o.mongodb.net/reja?retryWrites=true&w=majority";

mongodb.connect(connectionString, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true }, (err, client) => {

       if (err) {
        console.log("MongoDBga ulanishda xatolik bor ", err);
        } 
        else {
            
            console.log("MongoDBga ulanish muvaffaqiyatli amalga oshdi");
            module.exports = client;  // dbni boshqa fayllarda ishlatish uchun export qilamiz
            
            const app = require("./app");  // app.js faylini import qilamiz
            const server = http.createServer(app);  //express qigan appni http serverga ulab beradi

            let PORT = 3000;

            server.listen(PORT, () => {
            console.log(`Sever muvaffaqiyatli ishlayapti, Port raqami: ${PORT}`, `http://localhost:${PORT}`);
            }); 
        }
         
    });;

 

