// ==========================================================
// STORAGE KEYS & INITIAL DATA
// ==========================================================

const BURGERS_STORAGE_KEY = "burger_menu_items_v1";
const BOTTLES_STORAGE_KEY = "bottle_menu_items_v1";
const CUSTOMERS_STORAGE_KEY = "fastfood_customers_v1";

const INITIAL_BURGERS = [
    { id: "BR001", name: "Classic Beef Burger", price: 1100, desc: "Juicy grilled beef patty with fresh lettuce, tomatoes, and house sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60" },
    { id: "BR002", name: "Crispy Chicken Burger", price: 1000, desc: "Juicy burger with fresh vegetables and tasty sauce.", img: "https://tse1.mm.bing.net/th/id/OIP.bZzh-uiQckyWxnoQuN7OjAHaE8?r=0&pid=Api&h=220&P=0" },
    { id: "BR003", name: "Double Cheese Burger", price: 1500, desc: "Double patties loaded with melted cheddar cheese, pickles, and onions.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60" },
    { id: "BR004", name: "BBQ Bacon Burger", price: 1650, desc: "Smoky barbecue sauce, crispy bacon strips, onion rings, and melted cheese.", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&auto=format&fit=crop&q=60" },
    { id: "BR005", name: "Spicy Zinger Burger", price: 1200, desc: "Extra crispy spicy chicken fillet topped with jalapenos and spicy mayo.", img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?w=500&auto=format&fit=crop&q=60" },
    { id: "BR006", name: "Veggie Delight Burger", price: 850, desc: "Healthy crispy vegetable patty with fresh avocado, greens, and herb sauce.", img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&auto=format&fit=crop&q=60" },
    { id: "BR007", name: "Mushroom Swiss Burger", price: 1400, desc: "Savory sauteed mushrooms with melted Swiss cheese over a tender patty.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop&q=60" },
    { id: "BR008", name: "Crispy Fish Burger", price: 1050, desc: "Golden fried fish fillet served with tangy tartar sauce and crisp lettuce.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60" },
    { id: "BR009", name: "Monster Tower Burger", price: 1950, desc: "Triple-stacked patties with egg, cheese, hash brown, and special sauce.", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&auto=format&fit=crop&q=60" },
    { id: "BR010", name: "Peri-Peri Grilled Chicken Burger", price: 1350, desc: "Flame-grilled chicken breast marinated in zesty peri-peri sauce with garlic mayo.", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&auto=format&fit=crop&q=60" },
    { id: "BR011", name: "Hawaiian Teriyaki Burger", price: 1450, desc: "Sweet and savory glazed patty topped with a grilled pineapple ring and Swiss cheese.", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&auto=format&fit=crop&q=60" },
    { id: "BR012", name: "Egg & Cheese Burger", price: 1250, desc: "Juicy patty topped with a sunny-side-up fried egg, crispy hash brown, and cheddar.", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500&auto=format&fit=crop&q=60" },
    { id: "BR013", name: "Tandoori Masala Burger", price: 1300, desc: "Spiced tandoori chicken patty with mint chutney, red onions, and creamy yogurt sauce.", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format&fit=crop&q=60" },
    { id: "BR014", name: "Crispy Paneer Burger", price: 1150, desc: "Golden-fried spiced cottage cheese patty with crunchy slaw and tangy tandoori mayo.", img: "https://images.unsplash.com/photo-1585238341267-1cfec2046a55?w=500&auto=format&fit=crop&q=60" },
    { id: "BR015", name: "Double Smash Burger", price: 1750, desc: "Two crispy-edged smashed patties with caramelized onions, American cheese, and secret sauce.", img: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?w=500&auto=format&fit=crop&q=60" },
    { id: "BR016", name: "Jalapeno Popper Burger", price: 1550, desc: "Loaded with spicy jalapenos, cream cheese, crispy bacon, and chipotle mayo.", img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&auto=format&fit=crop&q=60" },
    { id: "BR017", name: "Garlic Butter Steak Burger", price: 1600, desc: "Rich roasted garlic herb butter melted over a thick seared beef patty and provolone.", img: "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=500&auto=format&fit=crop&q=60" },
    { id: "BR018", name: "Buffalo Ranch Chicken Burger", price: 1350, desc: "Crispy chicken tossed in tangy buffalo hot sauce, cooled down with creamy ranch dressing.", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=60" }
];

const INITIAL_BOTTLES = [
    { id: "BO001", name: "Coca-Cola (500ml Bottle)", price: 250, desc: "Chilled 500ml Coca-Cola bottle to pair perfectly with your burger.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4Ix5BehfyekCD_PLxsLvKESRmH_sOH25oWP2T42n3Aw&s=10" },
    { id: "BO002", name: "Pepsi (500ml Bottle)", price: 250, desc: "Ice-cold 500ml Pepsi bottle with crisp, refreshing cola taste.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6ZwotJy03q92pETMrDA2Ch66XR-JoefmcxiitDW-xY40Ebj_3Xm2RgwM&s=10" },
    { id: "BO003", name: "Sprite (500ml Bottle)", price: 250, desc: "Chilled 500ml clear lemon-lime soda bottle.", img: "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/softlogicbicloud/b/cdn/o/products/600-600/100122--01--1592385270.jpeg" },
    { id: "BO004", name: "Fanta Orange (500ml Bottle)", price: 250, desc: "Chilled 500ml sparkling orange soda bottle.", img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&auto=format&fit=crop&q=60" },
    { id: "BO005", name: "7UP (500ml Bottle)", price: 250, desc: "Crisp and bubbly 500ml 7UP soft drink bottle served cold.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/7up_1.jpg/1280px-7up_1.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail" },
    { id: "BO006", name: "Mountain Dew (500ml Bottle)", price: 250, desc: "Chilled 500ml Mountain Dew bottle with bold citrus refreshment.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQkhXZE8D93TUwg8TWLj8KOSB6ZCYaFyYmiJZgYIb7Uw&s=10" }
];

const INITIAL_CUSTOMERS = [
    { id: "CUS001", name: "Kasun Perera", phone: "0771234567", address: "Colombo 05", ordersCount: 1 }
];

const DEFAULT_BURGER_PHOTO = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60";
const DEFAULT_BOTTLE_PHOTO = "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&auto=format&fit=crop&q=60";

function toSafeNumber(val, fallback = 0) {
    const cleaned = Number(String(val ?? "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(cleaned) ? cleaned : fallback;
}

function escapeAttr(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function loadArrayFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) {
            localStorage.setItem(key, JSON.stringify(fallback));
            return fallback.map(item => ({ ...item }));
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : fallback.map(item => ({ ...item }));
    } catch {
        return fallback.map(item => ({ ...item }));
    }
}

function saveCustomersArray() {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customersArray));
}

let burgers = loadArrayFromStorage(BURGERS_STORAGE_KEY, INITIAL_BURGERS);
let bottles = loadArrayFromStorage(BOTTLES_STORAGE_KEY, INITIAL_BOTTLES);
let customersArray = loadArrayFromStorage(CUSTOMERS_STORAGE_KEY, INITIAL_CUSTOMERS);
let orderCart = [];

// ProductMorph Card States
let expandedCardId = null;
const cardStateMap = {};

function getCardState(item) {
    if (!cardStateMap[item.id]) {
        cardStateMap[item.id] = {
            qty: 1,
            variantIndex: 0
        };
    }
    return cardStateMap[item.id];
}

function getItemVariants(item, type) {
    if (type === "bottle") {
        return [
            { label: "500ml Chilled", color: "#dc2626", extra: 0 },
            { label: "1L Family", color: "#22c55e", extra: 150 }
        ];
    }
    return [
        { label: "Regular", color: "#dc2626", extra: 0 },
        { label: "Extra Cheese", color: "#f59e0b", extra: 200 }
    ];
}

function getMenuSnapshotSignature() {
    return JSON.stringify({
        burgers: burgers.map(b => ({ id: b.id, name: b.name, price: toSafeNumber(b.price, 0) })),
        bottles: bottles.map(d => ({ id: d.id, name: d.name, price: toSafeNumber(d.price, 0) }))
    });
}

let lastMenuSignature = getMenuSnapshotSignature();

function refreshMenuFromStorage(force = false) {
    const latestBurgers = loadArrayFromStorage(BURGERS_STORAGE_KEY, INITIAL_BURGERS);
    const latestBottles = loadArrayFromStorage(BOTTLES_STORAGE_KEY, INITIAL_BOTTLES);
    const nextSig = JSON.stringify({
        burgers: latestBurgers.map(b => ({ id: b.id, name: b.name, price: toSafeNumber(b.price, 0) })),
        bottles: latestBottles.map(d => ({ id: d.id, name: d.name, price: toSafeNumber(d.price, 0) }))
    });

    if (force || nextSig !== lastMenuSignature) {
        burgers = latestBurgers;
        bottles = latestBottles;
        lastMenuSignature = nextSig;
        renderMainMenuCards();
        syncCartWithLatestMenu();
    }
}

window.addEventListener("storage", (e) => {
    if (e.key === BURGERS_STORAGE_KEY || e.key === BOTTLES_STORAGE_KEY) {
        refreshMenuFromStorage(true);
    } else if (e.key === CUSTOMERS_STORAGE_KEY) {
        customersArray = loadArrayFromStorage(CUSTOMERS_STORAGE_KEY, INITIAL_CUSTOMERS);
        handleCustomerIdInput();
    }
});

window.addEventListener("focus", () => {
    refreshMenuFromStorage(false);
    customersArray = loadArrayFromStorage(CUSTOMERS_STORAGE_KEY, INITIAL_CUSTOMERS);
});

setInterval(() => {
    refreshMenuFromStorage(false);
}, 1000);

window.receiveMenuFromManage = function (updatedBurgers, updatedBottles) {
    if (Array.isArray(updatedBurgers)) burgers = updatedBurgers;
    if (Array.isArray(updatedBottles)) bottles = updatedBottles;
    lastMenuSignature = getMenuSnapshotSignature();
    renderMainMenuCards();
    syncCartWithLatestMenu();
};

function updateFeaturedPrices() {
    ["BR001", "BR004"].forEach(id => {
        const found = burgers.find(b => b.id === id);
        const priceEl = document.getElementById(`featured-price-${id}`);
        if (found && priceEl) {
            priceEl.innerText = `Price: Rs. ${toSafeNumber(found.price, 0)}`;
        }
    });
}

function updateNavbarCounts() {
    const burgerLink = document.querySelector('a[href="#burger-section"]');
    const drinksLink = document.querySelector('a[href="#drinks-section"]');
    if (burgerLink) burgerLink.innerText = `Burgers (${burgers.length})`;
    if (drinksLink) drinksLink.innerText = `Bottled Drinks (${bottles.length})`;
}

function renderMainMenuCards() {
    const burgerList = document.getElementById("burger-list") || document.getElementById("burgerList");
    const drinksList = document.getElementById("drinks-list") || document.getElementById("bottleList");
    const burgerCountText = document.getElementById("burger-count-text");
    const bottleCountText = document.getElementById("bottle-count-text");

    if (burgerList) {
        burgerList.innerHTML = burgers.map(item => buildCardHTML(item, "burger")).join("");
    }
    if (drinksList) {
        drinksList.innerHTML = bottles.map(item => buildCardHTML(item, "bottle")).join("");
    }
    if (burgerCountText) {
        burgerCountText.innerText = `Choose from our ${burgers.length} delicious burgers`;
    }
    if (bottleCountText) {
        bottleCountText.innerText = `Choose from our ${bottles.length} ice-cold bottled drinks`;
    }

    updateFeaturedPrices();
    updateNavbarCounts();
    runSearchFilter();
}

function buildCardHTML(item, type) {
    const fallbackImg = type === "bottle" ? DEFAULT_BOTTLE_PHOTO : DEFAULT_BURGER_PHOTO;
    const state = getCardState(item);
    const variants = getItemVariants(item, type);
    const activeVariant = variants[state.variantIndex] || variants[0];
    const basePrice = toSafeNumber(item.price, 0);
    const unitPrice = basePrice + activeVariant.extra;
    const totalPrice = unitPrice * state.qty;
    const isExpanded = expandedCardId === item.id;
    const themeClass = type === "bottle" ? "bottle-theme" : "";
    const tagText = type === "bottle" ? `${escapeAttr(item.id)} • CHILLED DRINK` : `${escapeAttr(item.id)} • GRILLMASTER`;
    const safeId = escapeAttr(item.id);
    const safeName = escapeAttr(item.name);
    const safeDesc = escapeAttr(item.desc || (type === "bottle" ? "Chilled bottled drink." : "Freshly grilled burger."));
    const safeImg = escapeAttr(item.img || fallbackImg);
    const safeFallback = escapeAttr(fallbackImg);

    const variantButtonsHTML = variants.map((v, idx) => `
        <button type="button"
                class="variant-pill ${idx === state.variantIndex ? "active" : ""}"
                onclick="selectMorphVariant(event, '${safeId}', '${type}', ${idx})">
            <span class="dot" style="background:${v.color};"></span>
            ${escapeAttr(v.label)}
        </button>
    `).join("");

    return `
        <div class="food-item morph-card ${themeClass} ${isExpanded ? "expanded" : ""}"
             id="morph-card-${safeId}"
             data-id="${safeId}"
             data-name="${escapeAttr(String(item.name).toLowerCase())}"
             data-desc="${escapeAttr(String(item.desc || "").toLowerCase())}"
             onclick="toggleMorphCard(event, '${safeId}')">

            <!-- COLLAPSED MINI CARD (TAP TO OPEN) -->
            <div class="morph-collapsed-view">
                <span class="badge bg-dark text-light border border-danger-subtle">${safeId}</span>
                <img src="${safeImg}"
                     onerror="this.onerror=null;this.src='${safeFallback}';"
                     class="morph-thumb"
                     alt="${safeName}">
                <div>
                    <h6 class="fw-bold text-white mb-1">${safeName}</h6>
                    <div class="price small">Rs. ${basePrice}</div>
                </div>
                <div class="tap-hint">TAP TO OPEN</div>
            </div>

            <!-- EXPANDED PRODUCTMORPH VIEW -->
            <div class="morph-expanded-view" onclick="event.stopPropagation()">
                <button type="button" class="morph-close-btn" onclick="closeMorphCard(event, '${safeId}')" title="Close">
                    <i class="bi bi-x-lg"></i>
                </button>

                <div class="morph-info-side">
                    <div class="morph-tag">${tagText}</div>
                    <h3 class="morph-title">${safeName}</h3>
                    <p class="morph-desc">${safeDesc}</p>

                    <div class="morph-variants">
                        ${variantButtonsHTML}
                    </div>

                    <div class="morph-controls-row">
                        <div class="morph-qty-box">
                            <button type="button" class="morph-qty-btn"
                                    onclick="changeMorphQty(event, '${safeId}', '${type}', -1)">−</button>
                            <span class="fw-bold text-white px-1" id="morph-qty-${safeId}">${state.qty}</span>
                            <button type="button" class="morph-qty-btn"
                                    onclick="changeMorphQty(event, '${safeId}', '${type}', 1)">+</button>
                        </div>

                        <div class="morph-price-display" id="morph-price-${safeId}">
                            Rs. ${totalPrice}
                        </div>
                    </div>

                    <div class="morph-footer-meta">
                        PREMIUM QUALITY • FRESHLY MADE • FAST DELIVERY
                    </div>
                </div>

                <div class="morph-visual-side">
                    <img src="${safeImg}"
                         onerror="this.onerror=null;this.src='${safeFallback}';"
                         class="morph-hero-img"
                         id="morph-img-${safeId}"
                         alt="${safeName}">

                    <button type="button"
                            class="btn-morph-cart"
                            id="morph-add-btn-${safeId}"
                            onclick="addMorphedItemToCart(event, '${safeId}', '${type}')">
                        <i class="bi bi-cart3"></i> Add to Bill
                    </button>
                </div>
            </div>
        </div>
    `;
}

function toggleMorphCard(event, itemId) {
    if (event && event.target && event.target.closest(".morph-expanded-view")) return;
    if (expandedCardId === itemId) return;
    expandedCardId = itemId;
    renderMainMenuCards();

    setTimeout(() => {
        const el = document.getElementById(`morph-card-${itemId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
}

function closeMorphCard(event, itemId) {
    if (event) event.stopPropagation();
    if (expandedCardId === itemId) {
        expandedCardId = null;
        renderMainMenuCards();
    }
}

function selectMorphVariant(event, itemId, type, variantIdx) {
    if (event) event.stopPropagation();
    const item = [...burgers, ...bottles].find(i => i.id === itemId);
    if (!item) return;

    const state = getCardState(item);
    state.variantIndex = variantIdx;
    renderMainMenuCards();
}

function changeMorphQty(event, itemId, type, delta) {
    if (event) event.stopPropagation();
    const item = [...burgers, ...bottles].find(i => i.id === itemId);
    if (!item) return;

    const state = getCardState(item);
    state.qty = Math.max(1, state.qty + delta);

    const variants = getItemVariants(item, type);
    const activeVariant = variants[state.variantIndex] || variants[0];
    const totalPrice = (toSafeNumber(item.price, 0) + activeVariant.extra) * state.qty;

    const qtyEl = document.getElementById(`morph-qty-${itemId}`);
    const priceEl = document.getElementById(`morph-price-${itemId}`);
    if (qtyEl) qtyEl.innerText = String(state.qty);
    if (priceEl) priceEl.innerText = `Rs. ${totalPrice}`;
}

function addMorphedItemToCart(event, itemId, type) {
    if (event) event.stopPropagation();
    const item = [...burgers, ...bottles].find(i => i.id === itemId);
    if (!item) return;

    const state = getCardState(item);
    const variants = getItemVariants(item, type);
    const activeVariant = variants[state.variantIndex] || variants[0];

    const finalPrice = toSafeNumber(item.price, 0) + activeVariant.extra;
    const finalName = state.variantIndex > 0 ? `${item.name} (${activeVariant.label})` : item.name;
    const cartKey = `${item.id}_${state.variantIndex}`;

    const existing = orderCart.find(c => c.id === cartKey);
    if (existing) {
        existing.quantity += state.qty;
        existing.price = finalPrice;
    } else {
        orderCart.push({
            id: cartKey,
            baseId: item.id,
            variantIndex: state.variantIndex,
            name: finalName,
            price: finalPrice,
            quantity: state.qty
        });
    }

    renderCartBill();
    showAppToast(`${finalName} x${state.qty} added to bill!`);

    const btn = document.getElementById(`morph-add-btn-${itemId}`);
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Adding...`;
        setTimeout(() => {
            btn.classList.add("added-state");
            btn.innerHTML = `<i class="bi bi-check-lg"></i> Added to bill!`;
            setTimeout(() => {
                btn.classList.remove("added-state");
                btn.innerHTML = `<i class="bi bi-cart3"></i> Add to Bill`;
                btn.disabled = false;
            }, 1100);
        }, 350);
    }

    state.qty = 1;
    const qtyEl = document.getElementById(`morph-qty-${itemId}`);
    const priceEl = document.getElementById(`morph-price-${itemId}`);
    if (qtyEl) qtyEl.innerText = "1";
    if (priceEl) priceEl.innerText = `Rs. ${finalPrice}`;
}

function addToCartById(itemId) {
    const found = [...burgers, ...bottles].find(i => i.id === itemId);
    if (!found) return;
    addToCart(found.id, found.name, found.price);
}

function syncCartWithLatestMenu() {
    const allLatest = [...burgers, ...bottles];
    orderCart = orderCart
        .filter(c => {
            const lookupId = c.baseId || c.id;
            return allLatest.some(m => m.id === lookupId || m.name === c.name);
        })
        .map(c => {
            const lookupId = c.baseId || c.id;
            const latest = allLatest.find(m => m.id === lookupId || m.name === c.name);
            const isBottle = bottles.some(b => b.id === latest.id);
            const variants = getItemVariants(latest, isBottle ? "bottle" : "burger");
            const vIdx = Number.isInteger(c.variantIndex) ? c.variantIndex : 0;
            const activeVar = variants[vIdx] || variants[0];
            const updatedPrice = toSafeNumber(latest.price, 0) + activeVar.extra;
            const updatedName = vIdx > 0 ? `${latest.name} (${activeVar.label})` : latest.name;

            return {
                ...c,
                name: updatedName,
                price: updatedPrice,
                quantity: Math.max(1, toSafeNumber(c.quantity, 1))
            };
        });

    renderCartBill();
}

function addToCart(idOrName, nameOrPrice, maybePrice) {
    let id = idOrName;
    let name = nameOrPrice;
    let price = maybePrice;

    if (arguments.length === 2) {
        price = nameOrPrice;
        name = idOrName;
        const foundByName = [...burgers, ...bottles].find(item => item.name === name);
        if (foundByName) {
            id = foundByName.id;
            name = foundByName.name;
            price = foundByName.price;
        }
    } else {
        const foundById = [...burgers, ...bottles].find(item => item.id === id);
        if (foundById) {
            name = foundById.name;
            price = foundById.price;
        }
    }

    const numPrice = toSafeNumber(price, 0);
    const existing = orderCart.find(item => item.id === id || item.name === name);

    if (existing) {
        existing.quantity++;
        existing.price = numPrice;
    } else {
        orderCart.push({ id, baseId: id, variantIndex: 0, name, price: numPrice, quantity: 1 });
    }

    renderCartBill();
    showAppToast(`${name} (Rs. ${numPrice}) added to bill!`);
}

function changeQuantity(index, delta) {
    if (!orderCart[index]) return;
    orderCart[index].quantity = toSafeNumber(orderCart[index].quantity, 1) + toSafeNumber(delta, 0);
    if (orderCart[index].quantity <= 0) {
        orderCart.splice(index, 1);
    }
    renderCartBill();
}

function removeFromCart(index) {
    orderCart.splice(index, 1);
    renderCartBill();
}

function clearCart() {
    orderCart = [];
    renderCartBill();
    showAppToast("Bill cleared.");
}

function handleCustomerIdInput() {
    customersArray = loadArrayFromStorage(CUSTOMERS_STORAGE_KEY, INITIAL_CUSTOMERS);
    const idVal = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const statusEl = document.getElementById("customerStatusText");
    const foundCustomer = customersArray.find(c => String(c.id).toUpperCase() === idVal);

    if (foundCustomer) {
        if (document.getElementById("customerName")) document.getElementById("customerName").value = foundCustomer.name || "";
        if (document.getElementById("customerPhone")) document.getElementById("customerPhone").value = foundCustomer.phone || "";
        if (document.getElementById("customerAddress")) document.getElementById("customerAddress").value = foundCustomer.address || "";

        if (statusEl) {
            if (Number(foundCustomer.ordersCount || 0) > 0) {
                statusEl.innerText = `Returning Customer (${foundCustomer.ordersCount} previous orders) — 25% Discount Applied!`;
                statusEl.className = "text-success d-block mt-1 fw-semibold";
            } else {
                statusEl.innerText = "Registered Customer — 25% Discount applies if order > Rs. 3,000.";
                statusEl.className = "text-warning d-block mt-1";
            }
        }
    } else if (statusEl) {
        statusEl.innerText = idVal ? "New Customer — 25% Discount applies if order > Rs. 3,000." : "";
        statusEl.className = "text-info d-block mt-1";
    }

    renderCartBill();
}

function calculateBillDetails() {
    let totalQty = 0;
    let subtotal = 0;

    orderCart.forEach(item => {
        const unitPrice = toSafeNumber(item.price, 0);
        const qty = Math.max(1, toSafeNumber(item.quantity, 1));
        totalQty += qty;
        subtotal += unitPrice * qty;
    });

    const idVal = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const foundCustomer = customersArray.find(c => String(c.id).toUpperCase() === idVal);

    const isReturningCustomer = Boolean(foundCustomer && Number(foundCustomer.ordersCount || 0) > 0);
    const isOver3000 = subtotal > 3000;

    let discountAmount = 0;
    let discountReason = "";

    if (subtotal > 0 && (isReturningCustomer || isOver3000)) {
        discountAmount = Math.round(subtotal * 0.25);
        discountReason = isReturningCustomer && isOver3000
            ? "25% Returning + >Rs.3000"
            : isReturningCustomer
                ? "25% Returning Customer"
                : "25% Order > Rs.3000";
    }

    const deliveryFee = orderCart.length > 0 ? 200 : 0;
    const total = Math.max(0, subtotal - discountAmount + deliveryFee);

    return { totalQty, subtotal, discountAmount, discountReason, deliveryFee, total };
}

function renderCartBill() {
    const cartItemsEl = document.getElementById("cart-items");
    if (!cartItemsEl) return;

    const cartCountEl = document.getElementById("cart-count");
    const badgeEl = document.getElementById("bill-items-badge");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRowEl = document.getElementById("discount-row");
    const discountLabelEl = document.getElementById("discount-label");
    const discountEl = document.getElementById("cart-discount");
    const deliveryEl = document.getElementById("delivery-fee");
    const totalEl = document.getElementById("cart-total");

    if (orderCart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="text-center py-5 empty-bill-msg">
                <i class="bi bi-bag-plus display-5 d-block mb-2"></i>
                <p class="mb-0">No items added yet.</p>
                <small>Tap any card on the left to open and add items to your bill.</small>
            </div>
        `;
        if (cartCountEl) cartCountEl.innerText = "0";
        if (badgeEl) badgeEl.innerText = "0 Items";
        if (subtotalEl) subtotalEl.innerText = "Rs. 0";
        if (discountRowEl) discountRowEl.style.setProperty("display", "none", "important");
        if (deliveryEl) deliveryEl.innerText = "Rs. 0";
        if (totalEl) totalEl.innerText = "Rs. 0";
        return;
    }

    let html = '<ul class="list-group list-group-flush w-100">';
    orderCart.forEach((item, idx) => {
        const unitPrice = toSafeNumber(item.price, 0);
        const qty = Math.max(1, toSafeNumber(item.quantity, 1));
        const lineTotal = unitPrice * qty;
        const displayId = item.baseId || item.id;

        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center px-2 py-2">
                <div class="me-2">
                    <h6 class="mb-0 fw-bold small">${escapeAttr(displayId)} • ${escapeAttr(item.name)}</h6>
                    <small class="text-muted">Rs. ${unitPrice} x ${qty} = <strong>Rs. ${lineTotal}</strong></small>
                </div>
                <div class="d-flex align-items-center gap-1">
                    <button type="button" class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${idx}, -1)">-</button>
                    <span class="px-1 fw-bold small">${qty}</span>
                    <button type="button" class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${idx}, 1)">+</button>
                    <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 ms-1" onclick="removeFromCart(${idx})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </li>
        `;
    });
    html += "</ul>";

    const bill = calculateBillDetails();

    cartItemsEl.innerHTML = html;
    if (cartCountEl) cartCountEl.innerText = String(bill.totalQty);
    if (badgeEl) badgeEl.innerText = `${bill.totalQty} ${bill.totalQty === 1 ? "Item" : "Items"}`;
    if (subtotalEl) subtotalEl.innerText = `Rs. ${bill.subtotal}`;

    if (discountRowEl) {
        if (bill.discountAmount > 0) {
            discountRowEl.style.removeProperty("display");
            if (discountLabelEl) discountLabelEl.innerText = `Discount (${bill.discountReason}):`;
            if (discountEl) discountEl.innerText = `- Rs. ${bill.discountAmount}`;
        } else {
            discountRowEl.style.setProperty("display", "none", "important");
        }
    }

    if (deliveryEl) deliveryEl.innerText = `Rs. ${bill.deliveryFee}`;
    if (totalEl) totalEl.innerText = `Rs. ${bill.total}`;
}

function checkout() {
    if (orderCart.length === 0) {
        Swal.fire({
            title: "Empty Bill!",
            text: "Please add a burger or bottled drink first.",
            icon: "warning"
        });
        return;
    }

    const customerId = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const customerName = (document.getElementById("customerName")?.value || "").trim();
    const customerPhone = (document.getElementById("customerPhone")?.value || "").trim();
    const customerAddress = (document.getElementById("customerAddress")?.value || "").trim();

    if (!customerId || !customerName || !customerPhone || !customerAddress) {
        Swal.fire({
            title: "Missing Details!",
            text: "Please fill in Customer ID, Name, Phone Number, and Delivery Address.",
            icon: "warning"
        });
        return;
    }

    const bill = calculateBillDetails();

    Swal.fire({
        title: `Total Bill: Rs. ${bill.total}`,
        html: `
            <strong>Customer:</strong> ${escapeAttr(customerName)} (${escapeAttr(customerId)})<br>
            ${bill.discountAmount > 0 ? `<span class="text-success"><strong>25% Discount Saved: Rs. ${bill.discountAmount}</strong></span><br>` : ""}
            How would you like to pay? (Card or Cash)
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Card",
        cancelButtonText: "Cash"
    }).then((result) => {
        if (!result.isConfirmed && result.dismiss !== Swal.DismissReason.cancel) {
            return;
        }

        const paymentMethod = result.isConfirmed ? "Card" : "Cash";
        const existingIndex = customersArray.findIndex(c => String(c.id).toUpperCase() === customerId);

        if (existingIndex !== -1) {
            customersArray[existingIndex].name = customerName;
            customersArray[existingIndex].phone = customerPhone;
            customersArray[existingIndex].address = customerAddress;
            customersArray[existingIndex].ordersCount = Number(customersArray[existingIndex].ordersCount || 0) + 1;
        } else {
            customersArray.push({
                id: customerId,
                name: customerName,
                phone: customerPhone,
                address: customerAddress,
                ordersCount: 1
            });
        }
        saveCustomersArray();

        Swal.fire({
            title: "Payment Successful!",
            html: `
                <div class="text-start small">
                    <strong>Customer ID:</strong> ${escapeAttr(customerId)}<br>
                    <strong>Name:</strong> ${escapeAttr(customerName)}<br>
                    <strong>Phone:</strong> ${escapeAttr(customerPhone)}<br>
                    <strong>Address:</strong> ${escapeAttr(customerAddress)}<br>
                    <strong>Subtotal:</strong> Rs. ${bill.subtotal}<br>
                    ${bill.discountAmount > 0 ? `<strong>Discount (25%):</strong> - Rs. ${bill.discountAmount}<br>` : ""}
                    <strong>Delivery Fee:</strong> Rs. ${bill.deliveryFee}<br>
                    <strong>Payment Method:</strong> ${paymentMethod}<br>
                    <strong>Total Paid:</strong> Rs. ${bill.total}
                </div>
            `,
            icon: "success"
        });

        orderCart = [];
        renderCartBill();

        if (document.getElementById("customerId")) document.getElementById("customerId").value = "";
        if (document.getElementById("customerName")) document.getElementById("customerName").value = "";
        if (document.getElementById("customerPhone")) document.getElementById("customerPhone").value = "";
        if (document.getElementById("customerAddress")) document.getElementById("customerAddress").value = "";
        if (document.getElementById("customerStatusText")) document.getElementById("customerStatusText").innerText = "";
    });
}

function runSearchFilter() {
    const searchEl = document.getElementById("searchInput");
    if (!searchEl) return;

    const q = searchEl.value.trim().toLowerCase();
    document.querySelectorAll(".food-item").forEach(card => {
        const id = (card.getAttribute("data-id") || "").toLowerCase();
        const name = (card.getAttribute("data-name") || "").toLowerCase();
        const desc = (card.getAttribute("data-desc") || "").toLowerCase();

        card.style.display =
            (!q || id.includes(q) || name.includes(q) || desc.includes(q))
                ? ""
                : "none";
    });
}

const searchBox = document.getElementById("searchInput");
if (searchBox) {
    searchBox.addEventListener("keyup", runSearchFilter);
}

function showAppToast(message) {
    const msgEl = document.getElementById("toast-message");
    const toastEl = document.getElementById("orderToast");
    if (!msgEl || !toastEl) return;

    msgEl.innerText = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 });
    toast.show();
}

renderMainMenuCards();
renderCartBill();
