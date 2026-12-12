// ახსნა (defer): <head>-ში defer ატრიბუტი უზრუნველყოფს, რომ JS ჩაიტვირთოს HTML-ის პარალელურად,
// მაგრამ გაეშვას მხოლოდ DOM-ის (HTML სტრუქტურის) სრულად აგების შემდეგ.
// defer-ის გარეშე კოდი გაეშვებოდა ელემენტების გაჩენამდე, სელექტორები დააბრუნებდა null-ს და გამოიწვევდა შეცდომას (Cannot read properties of null).

// --------- ეტაპი 1: ცვლადები, ტიპები და ელემენტების არჩევა ---------

console.log("Hello, JS!");

const title = "Menu";
// ახსნა (const): const-ით გამოცხადებული ცვლადის მნიშვნელობის გადაწერა (ხელახლა მინიჭება) შეუძლებელია, რადგან ის მუდმივაა.

let count = 3;
console.log(`${title}: ${count}`);
console.log(title.length, title.toUpperCase());
console.log(count === 3, !(count === 0), typeof count);

// ელემენტების ამოღება სამივე მეთოდით
const header = document.getElementById("header");
const firstCard = document.querySelector(".card");
const cards = document.querySelectorAll(".card");

console.log(header, firstCard, cards.length);

// არარსებული ელემენტის შემოწმება null-ზე
const missing = document.querySelector(".nothing");
if (missing) {
  missing.textContent = "OK";
}
// ახსნა (null): if (missing) შემოწმების გარეშე, null ელემენტზე თვისების მინიჭება გამოიწვევდა შეცდომას და გააჩერებდა მთელ კოდს.

// ------------ ეტაპი 2: Element Manipulation ----------------

// 1. textContent-ით სათაურის შეცვლა
const heading = document.querySelector("h1");
heading.textContent = "Our Menu";

// 2. innerHTML-ით HTML თეგის ჩასმა
const badge = document.querySelector(".badge");
badge.innerHTML = "<b>New</b> dishes";
// ახსნა (textContent vs innerHTML): textContent ტექსტს აღიქვამს მხოლოდ ჩვეულებრივ ტექსტად, ხოლო innerHTML მას HTML თეგებად გარდაქმნის.
// მომხმარებლის ტექსტის ჩასმა innerHTML-ში სახიფათოა, რადგან შეიძლება შეიცავდეს მავნე სკრიპტს (XSS შეტევა).

// 3. classList-ის მართვა (add, remove, toggle, contains)
const card = document.querySelector(".card");
card.classList.add("active");
card.classList.remove("active");
card.classList.toggle("featured");
console.log(card.classList.contains("featured"));

// 4. setAttribute-ით ატრიბუტების შეცვლა
const orderBtn = document.querySelector("#order");
orderBtn.setAttribute("disabled", "");

const link = document.querySelector("a");
link.setAttribute("href", "https://github.com");

// ----------------- ეტაპი 3: Events ----------------

// Menu ღილაკზე click event
const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("open");
});

// ძებნის ველზე input event
const search = document.querySelector("#search");
const output = document.querySelector("#output");

search.addEventListener("input", (event) => {
  output.textContent = event.target.value;
});

// ბარათზე click event
card.addEventListener("click", (event) => {
  card.classList.toggle("active");
  console.log(event.target);
});

/*
დავალებაში გამოყენებული სამი event-ის სახელი და დანიშნულება:
1. "click" (ღილაკზე #menu-btn) — რეაგირებს მენიუს ღილაკზე დაწკაპუნებაზე და მენიუს უცვლის "open" კლასს (აჩენს/მალავს).
2. "input" (ძებნის ველზე #search) — რეაგირებს ტექსტის შეყვანის ყოველ ცვლილებაზე რეალურ დროში და შეყვანილ ტექსტს გამოაქვს გვერდზე.
3. "click" (ბარათზე .card) — რეაგირებს ბარათზე დაწკაპუნებაზე, გამოყოფს მას "active" კლასით და კონსოლში ბეჭდავს დაკლიკებულ ელემენტს (event.target).
*/
