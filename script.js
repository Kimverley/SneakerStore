const products = [
      {
        id: 1,
        name: "Classic White Sneakers",
        price: 59,
        category: "Casual",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 2,
        name: "Running Pro Shoes",
        price: 89,
        category: "Sports",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 3,
        name: "Black Street Sneakers",
        price: 74,
        category: "Streetwear",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80"
      }
    ];


let cartCount = 0;
const productContainer = document.getElementById("product-container");
const cartInfo = document.getElementById("cart-info");


function updateCart() {
    cartInfo.textContent = "Cart Items: " + cartCount;
}


function addToCart() {
    cartCount += 1;
    updateCart();
}

function displayProducts() {
    for (let i = 0; i < products.length; i++) {
        const product = products[i];

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const title = document.createElement("h2");
        title.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "Price: $" + product.price;

        const category = document.createElement("p");
        category.textContent = "Category: " + product.category;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = addToCart;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(category);
        card.appendChild(button);

        productContainer.appendChild(card);
    }
}

displayProducts();