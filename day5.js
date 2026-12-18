const CATEGORIES = [
    { name: "Sofas", desc: "L-shape, 3-seater, recliner, and fabric lounge sets." },
    { name: "Beds", desc: "King, queen, single, and hydraulic storage beds." },
    { name: "Dining", desc: "4-seater, 6-seater, and marble-top dining sets." },
    { name: "Wardrobes", desc: "Sliding, hinged, and modular bedroom almirahs." },
    { name: "Tables", desc: "Center tables, coffee tables, bedside, and study tables." },
    { name: "Chairs", desc: "Accent chairs, dining chairs, office & lounge chairs." },
    { name: "Office", desc: "Executive desks, workstations, and computer tables." },
    { name: "Storage", desc: "TV units, bookshelves, shoe racks, and dressing tables." }
];

const PRODUCTS = [
    {
        id: 1,
        name: "Royal Teak 3-Seater Sofa",
        category: "Sofas",
        price: 28500,
        img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        desc: "Kiln-dried teak frame with high-density foam cushions.",
        specs: [
            "Size: 78 × 32 × 34 inches",
            "Wood: Solid Teak",
            "Fabric: Washable Suede / Custom Color",
            "Warranty: 5 Years"
        ]
    },
    { id: 2, name: "L-Shape Corner Lounge Sofa", category: "Sofas", price: 41000, img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=700&q=80", desc: "Reversible chaise layout ideal for spacious living rooms." },
    { id: 3, name: "Sheesham Hydraulic King Bed", category: "Beds", price: 36000, img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80", desc: "Spacious under-bed storage with matte walnut polish." },
    { id: 4, name: "Queen Platform Solid Wood Bed", category: "Beds", price: 27500, img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=700&q=80", desc: "Minimalist slatted frame with cushioned headboard." },
    { id: 5, name: "6-Seater Marble Top Dining Set", category: "Dining", price: 32900, img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80", desc: "Solid wood base paired with six upholstered chairs." },
    { id: 6, name: "4-Seater Teak Dining Table", category: "Dining", price: 21500, img: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=700&q=80", desc: "Compact dining set crafted for modern apartments." },
    { id: 7, name: "3-Door Sliding Wardrobe", category: "Wardrobes", price: 24500, img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=700&q=80", desc: "Soft-close tracks, hanging rods, and lockable drawer." },
    { id: 8, name: "2-Door Hinged Wooden Almirah", category: "Wardrobes", price: 18900, img: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=700&q=80", desc: "Full-height shelving with mirror and antique handles." },
    { id: 9, name: "Solid Wood Center Coffee Table", category: "Tables", price: 8900, img: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=700&q=80", desc: "Lower shelf storage with scratch-resistant top coat." },
    { id: 10, name: "Bedside Nightstand (Set of 2)", category: "Tables", price: 7400, img: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=700&q=80", desc: "Two smooth-glide drawers for daily bedroom essentials." },
    { id: 11, name: "Velvet Accent Lounge Chair", category: "Chairs", price: 9500, img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80", desc: "Plush backrest with angled solid wooden legs." },
    { id: 12, name: "Ergonomic Mesh Office Chair", category: "Chairs", price: 7800, img: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=700&q=80", desc: "Adjustable height, lumbar support, and breathable mesh." },
    { id: 13, name: "Executive Study & Office Desk", category: "Office", price: 11800, img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=700&q=80", desc: "Cable management grommet with three side drawers." },
    { id: 14, name: "L-Shape Computer Workstation", category: "Office", price: 15900, img: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=700&q=80", desc: "Wide corner desk built for dual monitors and storage." },
    { id: 15, name: "Modern Wooden TV Unit", category: "Storage", price: 13200, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80", desc: "Cable pass-through drawers for up to 65-inch TVs." },
    { id: 16, name: "5-Shelf Open Bookshelf & Shoe Rack", category: "Storage", price: 8200, img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=700&q=80", desc: "Multi-purpose display rack in natural teak finish." }
];

const STORAGE_KEY = "mdf_cart_v1";
let cart = loadCart();
let activeCategory = "All";
let searchQuery = "";
let selectedProductId = null;

const categoryGrid = document.getElementById("categoryGrid");
const filterBar = document.getElementById("filterBar");
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

const productModal = document.getElementById("productModal");
const productModalBackdrop = document.getElementById("productModalBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalCloseAltBtn = document.getElementById("modalCloseAltBtn");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalSpecs = document.getElementById("modalSpecs");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const aiLauncher = document.getElementById("aiLauncher");
const aiPanel = document.getElementById("aiPanel");
const closeAiBtn = document.getElementById("closeAiBtn");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");
const aiQuickPrompts = document.getElementById("aiQuickPrompts");

// Hero Slider
const slidesTrack = document.getElementById("slidesTrack");
const slideCount = slidesTrack.children.length;
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const sliderDots = document.getElementById("sliderDots");
let currentSlide = 0;

function renderDots() {
    sliderDots.innerHTML = Array.from({ length: slideCount }, (_, i) => `
        <button type="button" class="dot ${i === currentSlide ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>
    `).join("");

    sliderDots.querySelectorAll(".dot").forEach((dot) => {
        dot.addEventListener("click", () => goToSlide(Number(dot.dataset.slide)));
    });
}

function goToSlide(index) {
    currentSlide = (index + slideCount) % slideCount;
    slidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    renderDots();
}

prevSlideBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextSlideBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
renderDots();
setInterval(() => goToSlide(currentSlide + 1), 4000);

// Storage & Helpers
function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatINR(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

// Catalog Rendering
function renderCategories() {
    categoryGrid.innerHTML = CATEGORIES.map((cat) => `
        <article class="category-card">
            <div>
                <span class="badge">Category</span>
                <h3>${cat.name}</h3>
                <p>${cat.desc}</p>
            </div>
            <button type="button" class="filter-btn" data-category="${cat.name}">View ${cat.name}</button>
        </article>
    `).join("");

    categoryGrid.querySelectorAll("button[data-category]").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.category;
            renderFilters();
            renderProducts();
            document.getElementById("Product").scrollIntoView({ behavior: "smooth" });
        });
    });
}

function renderFilters() {
    const categories = ["All", ...CATEGORIES.map((c) => c.name)];
    filterBar.innerHTML = categories.map((cat) => `
        <button type="button" class="filter-btn ${activeCategory === cat ? "active" : ""}" data-filter="${cat}">
            ${cat}
        </button>
    `).join("");

    filterBar.querySelectorAll("button[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.filter;
            renderFilters();
            renderProducts();
        });
    });
}

function renderProducts() {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
        const matchCat = activeCategory === "All" || item.category === activeCategory;
        const matchSearch = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        return matchCat && matchSearch;
    });

    if (list.length === 0) {
        productGrid.innerHTML = "<p>No matching furniture items found.</p>";
        return;
    }

    productGrid.innerHTML = list.map((item) => `
        <article class="product-card">
            <div class="product-img-wrap">
                <img src="${item.img}" alt="${item.name}" loading="lazy" data-view-id="${item.id}">
            </div>
            <div class="product-body">
                <span class="badge">${item.category}</span>
                <h3 data-view-id="${item.id}">${item.name}</h3>
                <p>${item.desc}</p>
                <div class="product-meta">
                    <span class="price">${formatINR(item.price)}</span>
                    <div class="product-actions">
                        <button type="button" class="btn-outline" data-view-id="${item.id}">Details</button>
                        <button type="button" class="btn-primary add-to-cart" data-id="${item.id}">Add</button>
                    </div>
                </div>
            </div>
        </article>
    `).join("");

    productGrid.querySelectorAll(".add-to-cart").forEach((btn) => {
        btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
    });

    productGrid.querySelectorAll("[data-view-id]").forEach((el) => {
        el.addEventListener("click", () => openProductModal(Number(el.dataset.viewId)));
    });
}

// Product Modal
function getProductSpecs(item) {
    return item.specs || [
        "Material: Seasoned Hardwood / Teak Finish",
        "Customization: Size and polish color available on order",
        "Warranty: 5 Years frame warranty",
        "Delivery: 7–14 days (made to order)"
    ];
}

function openProductModal(productId) {
    const item = PRODUCTS.find((p) => p.id === productId);
    if (!item) return;

    selectedProductId = item.id;
    modalImg.src = item.img;
    modalImg.alt = item.name;
    modalCategory.textContent = item.category;
    modalTitle.textContent = item.name;
    modalPrice.textContent = formatINR(item.price);
    modalDesc.textContent = item.desc;
    modalSpecs.innerHTML = getProductSpecs(item).map((s) => `<li>${s}</li>`).join("");

    productModalBackdrop.hidden = false;
    productModal.hidden = false;
}

function closeProductModal() {
    productModalBackdrop.hidden = true;
    productModal.hidden = true;
    selectedProductId = null;
}

modalAddToCartBtn.addEventListener("click", () => {
    if (selectedProductId !== null) {
        addToCart(selectedProductId);
        closeProductModal();
    }
});
closeModalBtn.addEventListener("click", closeProductModal);
modalCloseAltBtn.addEventListener("click", closeProductModal);
productModalBackdrop.addEventListener("click", closeProductModal);

// Cart Logic
function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }

    saveCart();
    renderCart();
}

function updateQty(productId, delta) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((entry) => entry.id !== productId);
    }

    saveCart();
    renderCart();
}

function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatINR(totalPrice);

    if (cart.length === 0) {
        cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItemsEl.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <div>${formatINR(item.price)} each</div>
            </div>
            <div class="qty-controls">
                <button type="button" data-action="dec" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button type="button" data-action="inc" data-id="${item.id}">+</button>
            </div>
        </div>
    `).join("");

    cartItemsEl.querySelectorAll("button[data-action]").forEach((btn) => {
        const id = Number(btn.dataset.id);
        const delta = btn.dataset.action === "inc" ? 1 : -1;
        btn.addEventListener("click", () => updateQty(id, delta));
    });
}

function openCart() {
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
}

function closeCart() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
}

function toggleCart() {
    if (cartDrawer.hidden) openCart();
    else closeCart();
}

openCartBtn.addEventListener("click", toggleCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (!productModal.hidden) closeProductModal();
        else if (!cartDrawer.hidden) closeCart();
    }
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Add at least one furniture item first.");
        return;
    }
    alert(`Order request placed for ${formatINR(cart.reduce((s, i) => s + i.price * i.qty, 0))}.`);
    cart = [];
    saveCart();
    renderCart();
    closeCart();
});

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("customerName").value.trim();
    formStatus.textContent = `Thank you, ${name}. Your inquiry has been noted.`;
    contactForm.reset();
});

// AI Agent
function appendAiMessage(text, sender, productId = null) {
    const div = document.createElement("div");
    div.className = `ai-msg ${sender}`;
    div.textContent = text;

    if (sender === "bot" && productId !== null) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ai-add-btn";
        btn.textContent = "Add Recommended Item to Cart";
        btn.addEventListener("click", () => {
            addToCart(productId);
            appendAiMessage("Cart mein add kar diya gaya hai.", "bot");
        });
        div.appendChild(document.createElement("br"));
        div.appendChild(btn);
    }

    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function runFurnitureAgent(prompt) {
    const text = prompt.toLowerCase();
    const budgetMatch = text.match(/(\d{4,6})/);
    const maxBudget = budgetMatch ? Number(budgetMatch[1]) : null;

    if (text.includes("custom") || text.includes("size") || text.includes("dimension")) {
        document.getElementById("Contact").scrollIntoView({ behavior: "smooth" });
        appendAiMessage("Custom size ke liye neeche Contact form mein room dimensions aur wood preference bhej dein.", "bot");
        return;
    }

    let matches = PRODUCTS.filter((item) => {
        if (text.includes("sofa") || text.includes("lounge")) return item.category === "Sofas";
        if (text.includes("bed") || text.includes("hydraulic")) return item.category === "Beds";
        if (text.includes("dining")) return item.category === "Dining";
        if (text.includes("wardrobe") || text.includes("almirah")) return item.category === "Wardrobes";
        if (text.includes("office") || text.includes("desk")) return item.category === "Office";
        if (text.includes("chair")) return item.category === "Chairs";
        if (text.includes("table")) return item.category === "Tables";
        return false;
    });

    if (matches.length === 0) matches = PRODUCTS;
    if (maxBudget) {
        const affordable = matches.filter((p) => p.price <= maxBudget);
        if (affordable.length > 0) matches = affordable;
    }

    const top = matches[0];
    activeCategory = top.category;
    renderFilters();
    renderProducts();

    appendAiMessage(
        `${top.name} (${formatINR(top.price)}) — ${top.desc} Category "${top.category}" filter kar di gayi hai.`,
        "bot",
        top.id
    );
}

aiLauncher.addEventListener("click", () => {
    const willOpen = aiPanel.hidden;
    aiPanel.hidden = !willOpen;
    aiLauncher.setAttribute("aria-expanded", String(willOpen));
    if (willOpen && aiMessages.children.length === 0) {
        appendAiMessage("Namaste! Budget, category, ya custom size bataiye—main best item suggest karunga.", "bot");
    }
});

closeAiBtn.addEventListener("click", () => {
    aiPanel.hidden = true;
    aiLauncher.setAttribute("aria-expanded", "false");
});

aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;
    appendAiMessage(q, "user");
    aiInput.value = "";
    runFurnitureAgent(q);
});

aiQuickPrompts.querySelectorAll("button[data-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const q = btn.dataset.prompt;
        aiPanel.hidden = false;
        aiLauncher.setAttribute("aria-expanded", "true");
        appendAiMessage(q, "user");
        runFurnitureAgent(q);
    });
});

renderCategories();
renderFilters();
renderProducts();
renderCart();
