// 1. 
document.getElementById("myElement").textContent = "Новый текст содержимого";

// 2. 
let elements = document.getElementsByClassName("myClass");
for (let el of elements) {
    el.style.backgroundColor = "lightblue";
    el.style.color = "darkred";
}

// 3.
let p = document.createElement("p");
p.textContent = "Это новый параграф!";
document.body.appendChild(p);

// 4.
function removeElementById(id) {
    let elem = document.getElementById(id);
    if (elem) {
        elem.remove();
    }
}
removeElementById("myElementToRemove");

// 5. 
let link = document.querySelector("a");
link.setAttribute("href", "https://example.com");
console.log(link.getAttribute("href"));

// 6. 
let newDiv = document.createElement("div");
newDiv.classList.add("myNewClass");
newDiv.textContent = "Я - новый элемент!";
document.body.appendChild(newDiv);

// 7. 
let target = document.querySelector(".targetElement");
target.classList.toggle("active");
console.log("Есть ли класс active?", 
target.classList.contains("active"));
