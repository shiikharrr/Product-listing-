const container = document.getElementById("product-container");

async function fetchProducts() {
  try {
    const res = await fetch("https://api.freeapi.app/api/v1/public/randomproducts");
    const data = await res.json();

    const products = data.data.data;

    container.innerHTML = "";

    products.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <img class="product-image" src="${product.images[0]}" />
        <div class="product-title">${product.title}</div>
        <div class="product-price">$${product.price}</div>
        <button class="buy-btn">Buy Now</button>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    container.innerHTML = "<p>Failed to load products.</p>";
    console.error(error);
  }
}

fetchProducts();