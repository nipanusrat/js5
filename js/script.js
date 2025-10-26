let reviewcontainer = document.getElementById("reviewcontainer");
let reviewinput = document.getElementById("reviewinput");
let reviewbtu = document.getElementById("reviewbtu");


reviewbtu.addEventListener("click", () => {
    let inputvalue = reviewinput.value;
    let pragraph = document.createElement("p");
    pragraph.innerText = inputvalue;
    reviewcontainer.appendChild(pragraph)
    reviewinput.value = ''
});




let deletedcontent = document.getElementById("deletedcontent");
let deletedinput = document.getElementById("deletedinput");
let deletedbtu = document.getElementById("deletedbtu");

deletedinput.addEventListener("keyup", () =>{
    //let text = deletedinput.value;
    //console.log(text);

    if (deletedinput.value == "Delete") {
        deletedbtu.removeAttribute("disabled");
    }

    else{
        deletedbtu.setAttribute("disabled", true);
    }

deletedbtu.addEventListener("click", ()=> {
    deletedcontent.style.display = "none";
    deletedinput.value = ''
});
});

