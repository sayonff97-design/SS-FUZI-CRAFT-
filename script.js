
// SS Fuzzy Craft - Shopping Cart

let cart = JSON.parse(localStorage.getItem("ssfuzzyCart")) || [];

const cartCount = document.getElementById("cart-count");
const cartButton = document.querySelector(".cart-button");
const productButtons = document.querySelectorAll(".product-button");

// Update cart count
function updateCart() {
    cartCount.textContent = cart.length;

    localStorage.setItem(
        "ssfuzzyCart",
        JSON.stringify(cart)
    );
}

// Add products to cart
productButtons.forEach(function(button) {

    button.textContent = "Add to Cart";

    button.addEventListener("click", function() {

        const productCard = button.closest(".product-card");

        const productName = productCard.querySelector("h3").textContent;

        cart.push(productName);

        updateCart();

        button.textContent = "Added ♡";

        setTimeout(function() {
            button.textContent = "Add to Cart";
        }, 1200);

    });

});

// View cart
cartButton.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty! Add some lovely creations ♡");
        return;
    }

    const cartItems = cart.map(function(item, index) {
        return (index + 1) + ". " + item;
    });

    alert(
        "Your SS Fuzzy Craft Cart ♡\n\n" +
        cartItems.join("\n") +
        "\n\nTotal Items: " + cart.length
    );

});

// Initial cart count
updateCart();

// Welcome message in console
console.log("Welcome to SS Fuzzy Craft!");
