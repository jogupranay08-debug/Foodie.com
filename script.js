

let qty = 0;
let amount = 0;

let output = document.getElementById("rondu");

let a = document.getElementById("dosa");
let b = document.getElementById("idli");
let c = document.getElementById("poori");
let d = document.getElementById("vada");
let e = document.getElementById("biryani");
let f = document.getElementById("roti");
let g = document.getElementById("panner");
let h = document.getElementById("mushroom");
let l = document.getElementById("pakodi");
let m = document.getElementById("bhel");
let n = document.getElementById("samosa");
let o = document.getElementById("mirchi");
let p = document.getElementById("watermelon");
let q = document.getElementById("lassi");
let r = document.getElementById("faluda");
let s = document.getElementById("chocolate");

let button = document.getElementById("btn");

a.addEventListener("click", function () {
    amount += 50;
    qty++;
});

b.addEventListener("click", function () {
    amount += 50;
    qty++;
});

c.addEventListener("click", function () {
    amount += 50;
    qty++;
});

d.addEventListener("click", function () {
    amount += 50;
    qty++;
});

e.addEventListener("click", function () {
    amount += 150;
    qty++;
});

f.addEventListener("click", function () {
    amount += 20;
    qty++;
});

g.addEventListener("click", function () {
    amount += 180;
    qty++;
});

h.addEventListener("click", function () {
    amount += 200;
    qty++;
});


l.addEventListener("click", function () {
    amount += 50;
    qty++;
});

m.addEventListener("click", function () {
    amount += 50;
    qty++;
});

n.addEventListener("click", function () {
    amount += 50;
    qty++;
});

o.addEventListener("click", function () {
    amount += 40;
    qty++;
});

p.addEventListener("click", function () {
    amount += 80;
    qty++;
});

q.addEventListener("click", function () {
    amount += 80;
    qty++;
});

r.addEventListener("click", function () {
    amount += 100;
    qty++;
});

s.addEventListener("click", function () {
    amount += 150;
    qty++;
});


button.addEventListener("click", function () {
    output.innerHTML = "Total = ₹" + amount + "<br>Quantity = " + qty;
});









