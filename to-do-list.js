document.addEventListener("DOMContentLoaded" , () => {
    const addbutton = document.getElementById("addbutton");
    const newinput = document.querySelector(".bare");

    addbutton.addEventListener("click", () => {
        const inputtext = newinput.value.trim();
        if (inputtext) {
            addtodoitem(inputtext);
            newinput.value = " ";
        }
    } );

    function addtodoitem(text) {
        const container = document.querySelector(".inplace");
        const newitem = document.createElement("div");
        newitem.classList.add("one");
        newitem.innerHTML =
        `
        <h2 class="text"> ${text} </h2>
        <div class="buttonposition">
        <button class="buttonstyle edit"> edit </button>
        <button class="buttonstyle delete"> delete </button>
        </div>
       ` ;
        container.insertBefore(newitem,container.lastElementChild);
        attachEvent(newitem);
    }

    function attachEvent(item) {
        const editbtn = item.querySelector(".edit");
        const deletebtn = item.querySelector(".delete");

        editbtn.addEventListener( "click",()=>{
            const newtext = prompt( "Edit task:", item.querySelector("h2").textContent);
            if (newtext){
                item.querySelector("h2").textContent= newtext;
            }
        });

        deletebtn.addEventListener( "click",()=>{
            item.remove();
        });
    }
    document
    .querySelectorAll(".one")
    .forEach((item) => attachEvent(item));
});