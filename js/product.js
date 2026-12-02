const PRODUCTS = [
  { id: 1, name: "High-Waist Buckle Palazzo Pants", category: "Bottoms", price: 150, hue: 32, featured: true, description: "High-waist, wide-leg pants with a stylish buckle detail.", image: "images/palazzo-pants.jpeg" },
  { id: 2, name: "Plain Coloured Pants", category: "Bottoms", price: 120, hue: 210, featured: false, description: "Simple, versatile pants that are easy to style.", image: "images/plain-pants.jpeg" },
  { id: 3, name: "Green Linen Dress", category: "Dresses", price: 180, hue: 140, featured: true, description: "A fresh green linen dress for an effortless look.", image: "images/Green-linen-dress.jpeg" },
  { id: 4, name: "Polka Dot Skirt", category: "Bottoms", price: 100, hue: 0, featured: false, description: "A playful polka dot skirt with a timeless look.", image: "images/polka-dot-skirt.jpeg" },
  { id: 5, name: "Pink Ruffle Shimmer Dress", category: "Dresses", price: 220, hue: 330, featured: true, description: "A pink shimmer dress with pretty ruffle details.", image: "images/pink-ruffle-dress.jpeg" },
  { id: 6, name: "Baby Blue Ruffle Shimmer Dress", category: "Dresses", price: 220, hue: 200, featured: false, description: "A baby blue shimmer dress with elegant ruffles.", image: "images/baby-blue-dress.jpeg" },
  { id: 7, name: "Navy Pinstripe Flare Dress", category: "Dresses", price: 200, hue: 230, featured: true, description: "A smart navy pinstripe dress with a flattering flare.", image: "images/navy-flare-dress.jpeg" },
  { id: 8, name: "Orange Balloon Sleeve Button-Down Shirt", category: "Tops", price: 110, hue: 24, featured: false, description: "A bright button-down shirt with statement balloon sleeves.", image: "images/orange-balloon-shirt.jpeg" }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}