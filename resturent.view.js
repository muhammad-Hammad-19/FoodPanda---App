const user = localStorage.getItem("User");
const heading = document.getElementById("heading");
heading.innerHTML = `<h1 id="h2">Welcome ${user}</h1>`;
const logout = () => {
  location.href = "index.html";
};
const contain = document.querySelector(".contain");
const restaurants_list = [
  {
    name: "McDonald's",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "KFC",
    image:
      "https://images.seeklogo.com/logo-png/17/1/kfc-logo-png_seeklogo-176326.png",
  },
  {
    name: "Domino's Pizza",
    image:
      "https://images.seeklogo.com/logo-png/25/1/dominos-pizza-logo-png_seeklogo-255785.png",
  },
  {
    name: "Subway",
    image:
      "https://images.deliveryhero.io/image/talabat/restaurants/1_(1)_636523310166341346.jpg?width=180",
  },
  {
    name: "Burger King",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2559DRJvek5PGW0zlMn39qOsKRPOLIh2G8g&s",
  },
  {
    name: "Pizza Hut",
    image:
      "https://propakistani.pk/foodnama/wp-content/uploads/2021/12/pizzza.jpg",
  },
];
restaurants_list.forEach((restaurant) => {
  const card = document.createElement("div");
  card.className = "restaurants_list";
  card.innerHTML = `
          <img src="${restaurant.image}" alt="${restaurant.name}" />
          <h3>${restaurant.name}</h3>
          <button onclick="viewRestaurant()">View Restaurant</button>
        `;
  contain.appendChild(card);
});
const viewRestaurant = () => {
  location.href = "resturents.menu.html";
};
