let items = JSON.parse(localStorage.getItem("items"));
if (!items) {
  items = [];
}
const max = 5;
const min = 1;
let cart_items = document.getElementById("cart-items");
const cart_itemss = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");

function calculateTotal() {
  let total = 0;
  items.forEach((item) => {
    total += item.price * item.qry;
  });
  totalSpan.textContent = total;
}
let render_cards = () => {
  cart_items.innerHTML = "";
  items.forEach((data, index) => {
    const card = document.createElement("div");
    card.className = "restaurants_list";
    card.innerHTML = ` <img src="${data.image}" alt="${data.name}" />
  <h2>${data.name}</h2                
  <h2>Price ${data.price}</h2>
  <div class="mains"> <button onclick=sub(${index})>-</button>
             <span>${data.qry}</span>
               <button onclick=add(${index})>+</button>
    </div>
  <button id="btn-view" onclick=remove(${index},this) >Remove</button>`;
    cart_items.appendChild(card);
  });
  calculateTotal();
};
function remove(index, btn) {
  items.splice(index, 1);
  localStorage.setItem("items", JSON.stringify(items));
  alert("Item removed");
  btn.parentElement.remove();
  render_cards();
}

function add(index) {
  if (items[index].qry < max) {
    items[index].qry++;
    render_cards();
  } else {
    alert("Maximum quantity reached!");
  }
}
function sub(index) {
  if (items[index].qry > min) {
    items[index].qry--;
    render_cards();
  } else {
    alert("Minimum quantity is 1");
  }
}
let place_order = () => {
  localStorage.removeItem("items");
  location.href = "resturent.view.html";
  alert("Order placed successfully!");
};
render_cards();
