


// console.log(document);
// console.log(document.head);
// console.log(document.body);




// console.log(window);

// console.log(document.getElementById("title").textContent);

// let title = document.getElementById("title");

// title.textContent = "Privet";

// title.style.backgroundColor = "blue";


// let p = prompt("Xush kelibsiz endi keting textni o'zgartirsangiz bo'ladi")

// let title = document.getElementById("title");
// title.textContent = p;

// let suyunfi = prompt("shu so'zni orqa foni qanday bo'lishini kriting");
// title.style.backgroundColor = suyunfi;
// let fiyunchang = prompt("shi so'zni font sizini o'zgartirsangiz bo'ladi");
// title.style.fontSize = fiyunchang;


// let btn = document.createElement("button")
// btn.textContent = "NO CLICK "

// document.body.appendChild(btn)
// title.appendChild(btn)
// title.prepend(btn)
// title.className = "text"

let el = prompt("Qanday html elemnt yaratmoqchisiz?");
let ele = document.createElement(el);
let text = prompt("Ichiga qanaqa text yozmoqchisiz?");
ele.textContent = text;
let fon = prompt("Oraq foni qanday rangda bo'lsin?");
ele.style.backgroundColor = fon;
let col =prompt("Textni rangi qanday bo'lsin?");
ele.style.color = col;
document.body.appendChild(ele)