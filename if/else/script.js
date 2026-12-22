// შედარება, ლოგიკა და პირობები
const total = 70;
const isMember = true;
const hasCoupon = false;
const hour = 14;

// === ამოწმებს მნიშვნელობასაც და ტიპსაც 
// ==  მხოლოდ მნიშვნელობას 
console.log(5 === "5", 5 == "5");
console.log(total === 70, total !== 50, total > 50, total < 100, total >= 50, total <= 150);

// ლოგიკური ოპერატორები: &&, ||, !
console.log(hour >= 10 && hour < 22);
console.log(isMember || hasCoupon);
console.log(!(hour >= 10 && hour < 22)); 

// ფასდაკლება else if-ით
let discount = 0;
if (total >= 150) {
  discount = 15;
} else if (total >= 100) {
  discount = 10;
} else if (total >= 50) {
  discount = 5;
}

// მიტანა if / else-ით და ternary-ით
if (total >= 50) {
  console.log("მიტანა უფასოა");
} else {
  console.log("მიტანა ფასიანია");
}
const delivery = total >= 50 ? 0 : 5;
console.log(discount, delivery);

// Boolean ცვლადები და DOM შედეგი
const itemsCount = 2;
const isBlocked = false;
const isOpen = hour >= 10 && hour < 22;
const hasItems = itemsCount > 0;
const canOrder = isOpen && hasItems && !isBlocked;

if (canOrder) {
  console.log("შეკვეთა შესაძლებელია");
}

const badge = document.querySelector(".status");
if (isOpen) {
  badge.textContent = "ღიაა";
  badge.classList.add("open");
} else {
  badge.textContent = "დაკეტილია";
  badge.classList.add("closed");
}

let isMenuOpen = false;
const menuBtn = document.querySelector("#menuBtn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  menu.classList.toggle("open", isMenuOpen);
});

//  Guard Clause შეკვეთის ფორმაში
const nameInput = document.querySelector("#nameInput");
const qtyInput = document.querySelector("#qtyInput");
const orderBtn = document.querySelector("#orderBtn");
const message = document.querySelector(".message");

orderBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const qty = Number(qtyInput.value);

  // Guard clause აჩერებს ფუნქციას შეცდომაზეე და თავიდან ფვაცილებს ჩადგმულ if-ებს
  if (name === "") {
    message.textContent = "შეიყვანე სახელი";
    return;
  }
  if (qty < 1) {
    message.textContent = "მინიმუმ 1 პორცია";
    return;
  }
  if (qty > 10) {
    message.textContent = "მაქსიმუმ 10 პორცია";
    return;
  }
  if (!isOpen) {
    message.textContent = "რესტორანი დაკეტილია";
    return;
  }

  const orderTotal = qty * 12;
  let orderDiscount = 0;
  if (orderTotal >= 150) {
    orderDiscount = 15;
  } else if (orderTotal >= 100) {
    orderDiscount = 10;
  } else if (orderTotal >= 50) {
    orderDiscount = 5;
  }

  const orderDelivery = orderTotal >= 50 ? 0 : 5;
  const finalPrice = orderTotal - (orderTotal * orderDiscount) / 100 + orderDelivery;
  message.textContent = `${name}, ფასდაკლება: ${orderDiscount}%, მიტანა: ${orderDelivery} ₾, სულ: ${finalPrice} ₾`;
});

