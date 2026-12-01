const products = [
    {
        name: "Elegant Dress",
        price: 2500,
        category: "Women",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        name: "Casual Shirt",
        price: 1800,
        category: "Men",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500"
    },
    {
        name: "Fashion Shoes",
        price: 3200,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Stylish Handbag",
        price: 2800,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        name: "Women's Outfit",
        price: 3000,
        category: "Women",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    },
    {
        name: "Men's Jacket",
        price: 3500,
        category: "Men",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    }
];

let cartCount = 0;

function displayProducts(items) {
    const container = document.getElementById("product-list");

    container.innerHTML = "";

    items.forEach((product) => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Rs. ${product.price}</p>
                <button onclick="addToCart()">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            product => product.category === category
        );
        displayProducts(filtered);
    }
}

document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);
});

displayProducts(products);