let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
function addToCart(product, price, qtyId) {
    let qty = document.getElementById(qtyId).value;

    cart.push({
        name: product,
        price: price,
        qty: qty
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// DISPLAY CART
function displayCart() {
    let list = document.getElementById("cart");
    let total = 0;
    list.innerHTML = "";

    cart.forEach((item) => {
        let li = document.createElement("li");
        let cost = item.price * item.qty;
        total += cost;

        li.innerText = item.name + " - ₹" + cost;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

// SEARCH FUNCTION
function searchProduct() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.querySelector("h2").innerText.toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// FILTER FUNCTION
function filterPrice(value) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let price = card.getAttribute("data-price");

        if (value === "low" && price > 30000) {
            card.style.display = "none";
        } 
        else if (value === "high" && price <= 30000) {
            card.style.display = "none";
        } 
        else {
            card.style.display = "block";
        }
    });
}

// LOAD CART
displayCart();