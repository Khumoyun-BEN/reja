console.log("Browser JS ishga tushishini tekshirish");

function itemTemplate(item) {

    return `<li
                    class="list-group-item list-group-item-info d-flex align-items-center justify-content-between"
                >
                    <span class="item-text">${item.reja}</span>
                    <div>
                        <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1">
                            Ozgartirish
                        </button>
                        <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">Ochirish</button>
                    </div>
                </li>`;
}

let createField = document.getElementById("create-field"); 

document.getElementById("create-form").addEventListener("submit", function(e){
    e.preventDefault()

    axios
    .post("/create-item", {reja: createField.value })
    .then((response) => { 
        document.getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data))

        crazyAdd(response.data.reja);   // crazy.js: reja qo'shilganda katta animatsiya

        createField.value = "";
        createField.focus();
    })
    .catch((err) => {

        console.log("qaytadan urinib ko'ring ");
     }); 

});

 // delete uchun
 document.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-me")) {
    if (confirm("Aniq o'chirmoqchimisiz?")) {
      axios
        .post("/delete-item", { id: e.target.getAttribute("data-id") })
        .then((response) => {
          // e.target.parentElement.parentElement.remove();   // shu kod o'chirildi: <li> ni darrov ekrandan olib tashlardi
          let li = e.target.parentElement.parentElement;
          crazyDelete(li).then(() => li.remove());             // crazy.js: avval qora tuynukcha - animatsiyasi, keyin <li> o'chadi
        })
        .catch((err) => {
          console.log("qaytadan urinib ko'ring");
        });
    }
  }


// update uchun

if (e.target.classList.contains("edit-me")) {
  let userInput = prompt(
    "O'zgartirish kiriting",
    e.target.parentElement.parentElement.querySelector(".item-text").innerHTML
  );
  if (userInput) {
    axios
      .post("/edit-item", {
        id: e.target.getAttribute("data-id"),
        new_input: userInput,
      })
      .then((response) => {
        console.log(response.data);
        e.target.parentElement.parentElement.querySelector(
          ".item-text"
        ).innerHTML = userInput;
      })
      .catch((err) => {
        console.log("Iltimos qaytadan harakat qiling!");
      });
  }
 }
});

// delet all uchun

document.getElementById("clean-all").addEventListener("click", function () {
  axios.post("/delete-all", { delete_all: true })
  .then((respose) => {
    // alert(respose.data.state);       // serverdan kelgan xabarni oynada ko'rsatardi
    // document.location.reload();      //  sahifani darrov yangilardi
    crazyNuke().then(() => document.location.reload());   // avval adro portlashi, keyin sahifa yangilanadi
  });
});