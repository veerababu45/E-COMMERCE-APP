// script.js

const productContainer = document.getElementById("product");
const searchInput = document.getElementById("searchInput");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ==========================
   CART HELPERS
========================== */

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function findProductInCart(id) {
  return cart.some(item => String(item.id) === String(id));
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");

  if (!badge) return;

  const count = cart.reduce((total, item) => total + (item.qty || 1),0);

  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

/* ==========================
   PRODUCT RENDERING
========================== */

function renderProducts(productsToRender) {

  productContainer.innerHTML = "";

  productsToRender.forEach(product => {

      const cardContainer = document.createElement("div");
      cardContainer.classList.add("card-container");

        /* IMAGE */

      const imageContainer = document.createElement("div");
        imageContainer.classList.add("image-container");

        const image = document.createElement("img");
        image.classList.add("card-image");
        image.src = product.image_url;
        image.alt = product.product_name;

        imageContainer.appendChild(image);

        /* DETAILS */

        const cardDetails = document.createElement("div");
        cardDetails.classList.add("card-details");

        const cardDescription = document.createElement("div");
        cardDescription.classList.add("card-description");

        const name = document.createElement("p");
        name.classList.add("name");
        name.textContent = product.product_name;

        const oldPrice = document.createElement("p");
        oldPrice.classList.add("price");
        oldPrice.textContent =
            "₹" + product.old_price.toLocaleString("en-IN");

        const newPrice = document.createElement("span");
        newPrice.classList.add("new-price");
        newPrice.textContent =
            "₹" + product.new_price.toLocaleString("en-IN");

        const discount = document.createElement("span");
        discount.classList.add("discount");
        discount.textContent =
            product.discount + "% off";

        const ratingContainer = document.createElement("div");

        ratingContainer.classList.add("rating-container");

        const starRating = document.createElement("span");

        starRating.classList.add("star-rating");
        starRating.textContent = product.star_rating;

        const rating = document.createElement("span");

        rating.classList.add("rating");
        rating.textContent = "(" + product.rating + ")";

        ratingContainer.append(starRating,rating);

        /* BUTTON */

        const addToCartBtn = document.createElement("button");

        addToCartBtn.classList.add("add-to-cart-btn");

        if (findProductInCart(product.id)) {
            addToCartBtn.textContent = "Go To Cart";
            addToCartBtn.classList.add("in-cart");
        } else {
            addToCartBtn.textContent = "Add To Cart";
        }

        addToCartBtn.addEventListener("click",() => {
        const exists = findProductInCart(product.id);
                if (!exists) {
                  cart.push({...product,qty: 1});
                  saveCart();
                  updateCartBadge();

                  addToCartBtn.textContent ="Go To Cart";

                  addToCartBtn.classList.add("in-cart");

                } else {
                    window.location.href ="cart.html";
                }
            }
        );

        cardDescription.append(
            name,
            oldPrice,
            newPrice,
            discount,
            ratingContainer,
            addToCartBtn
        );

        cardDetails.appendChild(cardDescription);

        cardContainer.append(imageContainer,cardDetails);

        productContainer.appendChild(cardContainer);
    });
}

/* ==========================
   SEARCH
========================== */

searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => 
      product.product_name.toLowerCase().includes(searchText)
      );

    renderProducts(filteredProducts);
});

/* ==========================
   FILTER BY RATING
========================== */

document
.querySelectorAll("input[name='rating']")
.forEach(radio => {

    radio.addEventListener("change", () => {

        const rating = Number(radio.dataset.rating);

        const filteredProducts = products.filter(product => product.rating >= rating);

        renderProducts(filteredProducts);
    });
});

/* ==========================
   INITIAL LOAD
========================== */

renderProducts(products);

updateCartBadge();