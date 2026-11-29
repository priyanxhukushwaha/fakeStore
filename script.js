const fetchBtn = document.querySelector("#fetch-products");
const productGrid = document.querySelector("#product-grid");
const categoryFilter = document.querySelector("#category-filter");

let products = [];

async function fetchProducts() {
    try {
        productGrid.innerHTML = "<p>Loading products...</p>";

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        products = data;

        filterProducts();

    } catch (error) {
        productGrid.innerHTML = "<p>Something went wrong!</p>";
        console.error("Unable to fetch products:", error);
    }
}

function displayProducts(productList) {

    productGrid.innerHTML = "";

    productList.forEach((product) => {

        const card = document.createElement("article");

        card.classList.add("product-card");

        card.innerHTML = `
            <img 
                class="product-image"
                src="${product.image}"
                alt="${product.title}"
            >

            <div class="product-info">

                <h3 class="product-title">
                    ${product.title}
                </h3>

                <p class="product-price">
                    $${product.price}
                </p>

                <p class="product-category">
                    Category: ${product.category}
                </p>

                <p class="product-rating">
                    Rating: ${product.rating.rate} / 5
                </p>

            </div>
        `;

        productGrid.appendChild(card);

    });
}

fetchBtn.addEventListener("click", fetchProducts);

function filterProducts() {
    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {
        displayProducts(products);
    } 
    else {
        const filteredProducts = products.filter((product) => 
            product.category === selectedCategory
        );

        displayProducts(filteredProducts);
    }
}

categoryFilter.addEventListener("change", filterProducts);