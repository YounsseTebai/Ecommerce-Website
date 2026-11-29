// ========================================
// MOBILE MENU
// ========================================

(function() {

    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (!menuButton || !mobileMenu) return;

    const menuIcon = menuButton.querySelector("i");

    function openMenu() {
        mobileMenu.classList.remove("hidden");
        mobileMenu.classList.add("mobile-menu-open");

        menuIcon.classList.replace("fa-bars", "fa-xmark");

        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close menu");
    }

    function closeMenu() {
        mobileMenu.classList.remove("mobile-menu-open");
        mobileMenu.classList.add("hidden");

        menuIcon.classList.replace("fa-xmark", "fa-bars");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    }

    menuButton.addEventListener("click", function() {

        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function() {
        if (window.innerWidth >= 768) {
            closeMenu();
        }
    });

})();


// Update Shopping Cart Counter
function updateCartCount() {
    const cartCountElement = document.getElementById("cart-count");

    if (!cartCountElement) {
        return;
    }

    const cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

    const totalItems = cart.reduce((total, item) => {
        return total + Number(item.quantity || 0);
    }, 0);

    cartCountElement.textContent = totalItems;
}

// Update counter when page loads
updateCartCount();




// ========================================
// DYNAMIC PRODUCT DETAILS
// ========================================

(function() {

    const mainImage = document.getElementById("main-product-image");

    // Run only on product details page
    if (!mainImage || typeof productData === "undefined") return;

    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = productData.find(item => item.id === productId);

    // HTML elements
    const nameElement = document.getElementById("product-name");
    const priceElement = document.getElementById("product-price");
    const categoryElement = document.getElementById("product-category");
    const descriptionElement = document.getElementById("product-description");

    const thumbnailsContainer = document.getElementById("product-thumbnails");
    const sizeContainer = document.getElementById("size-options");
    const errorMessage = document.getElementById("product-error");

    const addToCartButton = document.getElementById("add-to-cart");

    // Check if product exists
    if (!product) {
        if (errorMessage) {
            errorMessage.classList.remove("hidden");
        }

        if (addToCartButton) {
            addToCartButton.disabled = true;
        }

        return;
    }

    // ========================================
    // PRODUCT INFORMATION
    // ========================================

    nameElement.textContent = product.name;
    priceElement.textContent = product.price;
    categoryElement.textContent = product.category;
    descriptionElement.textContent = product.description;

    // ========================================
    // MAIN PRODUCT IMAGE
    // ========================================

    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    // ========================================
    // PRODUCT IMAGE THUMBNAILS
    // ========================================

    thumbnailsContainer.innerHTML = "";

    product.images.forEach((image, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "product-thumbnail border border-[#252522]/10 overflow-hidden";
        button.dataset.image = image;

        button.innerHTML = `
            <img
                src="${image}"
                alt="${product.name} image ${index + 1}"
                class="w-20 h-24 object-cover"
            >
        `;

        if (index === 0) {
            button.classList.add("border-[#A58C67]", "border-2");
        }

        button.addEventListener("click", () => {

            mainImage.src = image;

            thumbnailsContainer.querySelectorAll(".product-thumbnail")
                .forEach(item => {
                    item.classList.remove(
                        "border-[#A58C67]",
                        "border-2"
                    );

                    item.classList.add("border-[#252522]/10");
                });

            button.classList.remove("border-[#252522]/10");

            button.classList.add(
                "border-[#A58C67]",
                "border-2"
            );

        });

        thumbnailsContainer.appendChild(button);

    });

    // ========================================
    // PRODUCT SIZE SELECTION
    // ========================================

    sizeContainer.innerHTML = "";

    product.sizes.forEach(size => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = size;
        button.dataset.size = size;

        button.className =
            "size-option border border-[#252522]/20 px-5 py-3 text-sm transition";

        button.addEventListener("click", () => {

            sizeContainer.querySelectorAll(".size-option")
                .forEach(option => {
                    option.classList.remove(
                        "bg-[#252522]",
                        "text-white"
                    );

                    option.classList.add(
                        "border",
                        "border-[#252522]/20"
                    );
                });

            button.classList.remove(
                "border",
                "border-[#252522]/20"
            );

            button.classList.add(
                "bg-[#252522]",
                "text-white"
            );

        });

        sizeContainer.appendChild(button);

    });

})();




// ========================================
// PRODUCT QUANTITY
// ========================================

const quantityDisplay = document.getElementById("product-quantity");
const decreaseButton = document.getElementById("decrease-quantity");
const increaseButton = document.getElementById("increase-quantity");

if (quantityDisplay && decreaseButton && increaseButton) {
    let quantity = 1;

    increaseButton.addEventListener("click", () => {
        quantity++;
        quantityDisplay.textContent = quantity;
    });

    decreaseButton.addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
            quantityDisplay.textContent = quantity;
        }
    });
}



// ========================================
// ADD PRODUCT TO CART
// ========================================

const addToCartButton = document.getElementById("add-to-cart");

if (addToCartButton) {
    addToCartButton.addEventListener("click", () => {
        const nameElement = document.getElementById("product-name");
        const priceElement = document.getElementById("product-price");
        const imageElement = document.getElementById("main-product-image");
        const quantityElement = document.getElementById("product-quantity");

        if (!nameElement || !priceElement || !imageElement || !quantityElement) {
            return;
        }

        const productName = nameElement.textContent.trim();
        const productPrice = Number(priceElement.textContent);
        const productImage = imageElement.src;
        const quantity = Number(quantityElement.textContent);

        const selectedSize = document.querySelector(".size-option.bg-\\[\\#252522\\]");

        if (!selectedSize) {

            window.showToast(
                "warning",
                "Select a size",
                "Please choose your size before adding this item."
            );

            const sizeContainer = document.getElementById("size-options");

            if (sizeContainer) {
                sizeContainer.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return;
        }

        const size = selectedSize.dataset.size;

        const cartItem = {
            id: `${productName}-${size}`,
            name: productName,
            price: productPrice,
            image: productImage,
            size: size,
            quantity: quantity
        };

        let cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

        const existingItem = cart.find(item => item.id === cartItem.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push(cartItem);
        }

        localStorage.setItem("rewear-cart", JSON.stringify(cart));

        updateCartCount();
        window.showToast(
            "success",
            "Added to your bag",
            `${productName} · Size ${size}`
        );
    });
}

// ========================================
// CART PAGE
// ========================================

const cartItemsContainer = document.getElementById("cart-items");
const emptyCartMessage = document.getElementById("empty-cart");

if (cartItemsContainer) {

    let cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

    function renderCart() {

        cartItemsContainer.innerHTML = "";

        let subtotal = 0;
        let totalItems = 0;

        if (cart.length === 0) {
            emptyCartMessage.classList.remove("hidden");
        } else {
            emptyCartMessage.classList.add("hidden");
        }

        cart.forEach((item, index) => {

            const itemTotal = item.price * item.quantity;

            subtotal += itemTotal;
            totalItems += item.quantity;

            const cartItem = document.createElement("article");

            cartItem.className =
                "flex flex-col sm:flex-row gap-5 border-b border-[#252522]/10 pb-6";

            cartItem.innerHTML = `
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="w-full sm:w-32 h-40 object-cover rounded-xl"
                >

                <div class="flex-1">

                    <div class="flex justify-between gap-4">

                        <div>
                            <h3 class="font-semibold text-lg">
                                ${item.name}
                            </h3>

                            <p class="text-sm text-[#85816F] mt-2">
                                Size: ${item.size}
                            </p>
                        </div>

                        <span class="font-semibold">
                            ${item.price} MAD
                        </span>

                    </div>

                    <div class="flex justify-between items-center mt-6">

                        <div class="flex items-center border border-[#252522]/15 rounded-lg">

    <button
        type="button"
        class="decrease-cart-quantity px-3 py-1"
        data-index="${index}">
        -
    </button>

    <span class="px-3 text-sm">
        ${item.quantity}
    </span>

    <button
        type="button"
        class="increase-cart-quantity px-3 py-1"
        data-index="${index}">
        +
    </button>

</div>

                        <button
                            type="button"
                            class="remove-cart-item text-sm text-red-600 hover:underline"
                            data-index="${index}"
                        >
                            Remove
                        </button>

                    </div>

                    <p class="text-sm font-medium mt-4">
                        Total: ${itemTotal} MAD
                    </p>

                </div>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        // Update summary
        document.getElementById("cart-subtotal").textContent =
            `${subtotal} MAD`;

        document.getElementById("cart-total").textContent =
            `${subtotal} MAD`;

        document.getElementById("cart-items-count").textContent =
            `${totalItems} ${totalItems === 1 ? "Item" : "Items"}`;
    }


    // ========================================
    // CART ACTIONS
    // ========================================

    cartItemsContainer.addEventListener("click", (event) => {

        const removeButton = event.target.closest(".remove-cart-item");
        const increaseButton = event.target.closest(".increase-cart-quantity");
        const decreaseButton = event.target.closest(".decrease-cart-quantity");

        // REMOVE PRODUCT
        if (removeButton) {

            const index = Number(removeButton.dataset.index);
            const removedProduct = cart[index];

            if (!removedProduct) return;

            cart.splice(index, 1);

            window.showToast(
                "success",
                "Item removed",
                `${removedProduct.name} has been removed from your bag.`
            );
        }

        // INCREASE QUANTITY
        if (increaseButton) {

            const index = Number(increaseButton.dataset.index);

            if (!cart[index]) return;

            cart[index].quantity++;

            window.showToast(
                "success",
                "Quantity updated",
                `${cart[index].name} quantity increased.`
            );
        }

        // DECREASE QUANTITY
        if (decreaseButton) {

            const index = Number(decreaseButton.dataset.index);

            if (!cart[index]) return;

            if (cart[index].quantity > 1) {

                cart[index].quantity--;

                window.showToast(
                    "success",
                    "Quantity updated",
                    `${cart[index].name} quantity decreased.`
                );

            } else {

                window.showToast(
                    "warning",
                    "Minimum quantity",
                    "Quantity cannot be less than 1."
                );

            }
        }

        localStorage.setItem(
            "rewear-cart",
            JSON.stringify(cart)
        );

        updateCartCount();

        renderCart();

    });

    renderCart();

    renderCart();
}



// ========================================
// CHECKOUT PAGE
// ========================================

const checkoutItems = document.getElementById("checkout-items");

if (checkoutItems) {
    const cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

    let subtotal = 0;

    checkoutItems.innerHTML = "";

    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        const product = document.createElement("div");

        product.className = "flex gap-4";

        product.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                class="w-20 h-24 object-cover rounded-lg"
            >

            <div class="flex-1">
                <h3 class="font-medium text-sm">${item.name}</h3>

                <p class="text-xs text-[#85816F] mt-2">
                    Size: ${item.size}
                </p>

                <p class="text-xs text-[#85816F] mt-1">
                    Quantity: ${item.quantity}
                </p>

                <p class="font-semibold text-sm mt-2">
                    ${itemTotal} MAD
                </p>
            </div>
        `;

        checkoutItems.appendChild(product);
    });

    document.getElementById("checkout-subtotal").textContent =
        `${subtotal} MAD`;

    document.getElementById("checkout-total").textContent =
        `${subtotal} MAD`;
}

// ========================================
// CHECKOUT FORM VALIDATION
// ========================================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const city = document.getElementById("customer-city").value.trim();
        const address = document.getElementById("customer-address").value.trim();

        const cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        if (!name || !phone || !city || !address) {
            alert("Please complete all fields.");
            return;
        }

        const moroccanPhoneRegex = /^(06|07|\+2126|\+2127)\d{8}$/;

        if (!moroccanPhoneRegex.test(phone.replace(/\s/g, ""))) {
            alert("Please enter a valid Moroccan phone number.");
            return;
        }

        // Generate order
        const order = {
            id: "RW-" + Date.now(),
            customer: {
                name,
                phone,
                city,
                address
            },
            products: cart,
            total: cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            ),
            paymentMethod: "Cash on Delivery",
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        // Save order
        const orders = JSON.parse(localStorage.getItem("rewear-orders")) || [];

        orders.push(order);

        localStorage.setItem("rewear-orders", JSON.stringify(orders));

        // Clear cart
        localStorage.removeItem("rewear-cart");

        // Redirect to confirmation page
        window.location.href = "order-success.html";
    });
}



// ========================================
// ACCOUNT PAGE - LOGIN & REGISTER TABS
// ========================================

const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const loginPanel = document.getElementById("login-panel");
const registerPanel = document.getElementById("register-panel");

const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");

function showLoginPanel() {
    if (!loginPanel || !registerPanel) return;

    loginPanel.classList.remove("hidden");
    registerPanel.classList.add("hidden");

    loginTab.classList.add("border-[#A58C67]", "font-semibold", "text-[#252522]");
    loginTab.classList.remove("border-transparent", "text-[#85816F]");

    registerTab.classList.remove("border-[#A58C67]", "font-semibold", "text-[#252522]");
    registerTab.classList.add("border-transparent", "text-[#85816F]");
}

function showRegisterPanel() {
    if (!loginPanel || !registerPanel) return;

    registerPanel.classList.remove("hidden");
    loginPanel.classList.add("hidden");

    registerTab.classList.add("border-[#A58C67]", "font-semibold", "text-[#252522]");
    registerTab.classList.remove("border-transparent", "text-[#85816F]");

    loginTab.classList.remove("border-[#A58C67]", "font-semibold", "text-[#252522]");
    loginTab.classList.add("border-transparent", "text-[#85816F]");
}

if (loginTab && registerTab && loginPanel && registerPanel) {
    loginTab.addEventListener("click", showLoginPanel);
    registerTab.addEventListener("click", showRegisterPanel);

    showRegister.addEventListener("click", showRegisterPanel);
    showLogin.addEventListener("click", showLoginPanel);
}




// ========================================
// CONTACT PAGE - FORM
// ========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Thank you! Your message has been received.");

        contactForm.reset();
    });
}



/* ========================================
   REWEAR PRODUCT SYSTEM
======================================== */

(function() {

    const grid = document.getElementById("products-grid");

    // Run only on product collection pages
    if (!grid || typeof productData === "undefined") return;

    const searchInput = document.getElementById("product-search");
    const sizeFilter = document.getElementById("size-filter");
    const maxPriceInput = document.getElementById("max-price");
    const productsCount = document.getElementById("products-count");
    const noProducts = document.getElementById("no-products");

    const filterButtons = document.querySelectorAll("[data-filter]");

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    let activeCategory = "all";

    if (currentPage === "men-page.html") {
        activeCategory = "men";
    } else if (currentPage === "women-page.html") {
        activeCategory = "women";
    } else if (currentPage === "shoes-page.html") {
        activeCategory = "shoes";
    }

    // Render product cards
    function renderProducts(items) {

        grid.innerHTML = items.map(product => `
            <article
                class="group"
                data-name="${product.name}"
                data-category="${product.category}"
                data-price="${product.price}"
                data-size="${product.sizes.join(",")}"
            >
                <a href="Product-view-page.html?id=${product.id}">

                    <div class="aspect-[4/5] overflow-hidden bg-[#EAE7DF]">
                        <img
                            src="${product.images[0]}"
                            alt="${product.name}"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            loading="lazy"
                        >
                    </div>

                    <h3 class="mt-4 text-sm font-medium">
                        ${product.name}
                    </h3>

                    <p class="mt-1 text-sm text-[#85816F]">
                        ${product.category}
                    </p>

                    <p class="mt-2 text-sm text-[#85816F]">
                        Sizes: ${product.sizes.join(", ")}
                    </p>

                    <p class="mt-2 font-semibold">
                        ${product.price} MAD
                    </p>

                </a>
            </article>
        `).join("");
    }

    // Filter products
    function filterProducts() {

        const searchValue = searchInput ?
            searchInput.value.toLowerCase().trim() :
            "";

        const selectedSize = sizeFilter ?
            sizeFilter.value :
            "all";

        const maxPrice = maxPriceInput ?
            maxPriceInput.value :
            "";

        const filteredProducts = productData.filter(product => {

            const matchesCategory =
                activeCategory === "all" ||
                product.category === activeCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(searchValue);

            const matchesSize =
                selectedSize === "all" ||
                product.sizes.includes(selectedSize);

            const matchesPrice =
                maxPrice === "" ||
                product.price <= Number(maxPrice);

            return (
                matchesCategory &&
                matchesSearch &&
                matchesSize &&
                matchesPrice
            );
        });

        // Update product cards
        renderProducts(filteredProducts);

        // Update counter
        if (productsCount) {
            const count = filteredProducts.length;

            productsCount.textContent =
                `${count} ${count === 1 ? "item" : "items"} available`;
        }

        // Show or hide empty message
        if (noProducts) {
            noProducts.classList.toggle(
                "hidden",
                filteredProducts.length > 0
            );
        }
    }

    // Search
    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // Size filter
    if (sizeFilter) {
        sizeFilter.addEventListener("change", filterProducts);
    }

    // Price filter
    if (maxPriceInput) {
        maxPriceInput.addEventListener("input", filterProducts);
    }

    // Category buttons
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Fixed category pages should not change category
            if (
                currentPage.endsWith("men-page.html") ||
                currentPage.endsWith("women-page.html") ||
                currentPage.endsWith("shoes-page.html")
            ) {
                return;
            }

            activeCategory = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("bg-[#252522]", "text-white");
                item.classList.add(
                    "border",
                    "border-[#252522]/15",
                    "text-[#252522]"
                );
            });

            button.classList.remove(
                "border",
                "border-[#252522]/15",
                "text-[#252522]"
            );

            button.classList.add("bg-[#252522]", "text-white");

            filterProducts();
        });
    });

    // Initial display
    filterProducts();

})();


/* ========================================
   ORDER NOW
======================================== */

const orderNowButton = document.getElementById("order-now");

if (orderNowButton) {

    orderNowButton.addEventListener("click", () => {

        const nameElement = document.getElementById("product-name");
        const priceElement = document.getElementById("product-price");
        const imageElement = document.getElementById("main-product-image");
        const quantityElement = document.getElementById("product-quantity");

        const selectedSize = document.querySelector(
            ".size-option.bg-\\[\\#252522\\]"
        );

        if (!selectedSize) {

            window.showToast(
                "warning",
                "Select a size",
                "Please choose your size before continuing."
            );

            const sizeContainer = document.getElementById("size-options");

            if (sizeContainer) {
                sizeContainer.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return;
        }

        const productName = nameElement.textContent.trim();
        const productPrice = Number(priceElement.textContent);
        const productImage = imageElement.src;
        const quantity = Number(quantityElement.textContent);
        const size = selectedSize.dataset.size;

        if (!productName ||
            !Number.isFinite(productPrice) ||
            productPrice <= 0 ||
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            alert("Invalid product information.");
            return;
        }

        const cartItem = {
            id: `${productName}-${size}`,
            name: productName,
            price: productPrice,
            image: productImage,
            size: size,
            quantity: quantity
        };

        let cart = JSON.parse(localStorage.getItem("rewear-cart")) || [];

        const existingItem = cart.find(item => item.id === cartItem.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push(cartItem);
        }

        localStorage.setItem("rewear-cart", JSON.stringify(cart));

        window.location.href = "checkout-page.html";

    });

}


/* ========================================
   REWEAR TOAST SYSTEM
======================================== */

(function() {

    const container = document.getElementById("toast-container");

    if (!container) return;

    window.showToast = function(
        type,
        title,
        message,
        duration = 3500
    ) {

        const settings = {
            success: {
                icon: "fa-check"
            },
            error: {
                icon: "fa-exclamation"
            },
            warning: {
                icon: "fa-exclamation-triangle"
            }
        };

        const config = settings[type] || settings.success;

        const toast = document.createElement("div");

        toast.className = `toast toast-${type}`;

        const icon = document.createElement("div");
        icon.className = "toast-icon";

        const iconElement = document.createElement("i");
        iconElement.className = `fas ${config.icon}`;

        icon.appendChild(iconElement);

        const content = document.createElement("div");
        content.className = "toast-content";

        const titleElement = document.createElement("div");
        titleElement.className = "toast-title";
        titleElement.textContent = title;

        const messageElement = document.createElement("div");
        messageElement.className = "toast-message";
        messageElement.textContent = message;

        content.append(titleElement, messageElement);

        const closeButton = document.createElement("button");
        closeButton.className = "toast-close";
        closeButton.type = "button";
        closeButton.innerHTML = "&times;";
        closeButton.setAttribute("aria-label", "Close notification");

        toast.append(icon, content, closeButton);

        container.appendChild(toast);

        let removed = false;

        function removeToast() {

            if (removed) return;

            removed = true;

            toast.classList.add("toast-exit");

            toast.addEventListener("animationend", () => {
                toast.remove();
            }, { once: true });

        }

        closeButton.addEventListener("click", removeToast);

        if (duration > 0) {
            setTimeout(removeToast, duration);
        }

    };

})();




/* ========================================
   REWEAR INTRO CONTROLLER
======================================== */

(function() {

    const intro = document.getElementById("rewear-intro");

    if (!intro) return;

    const introKey = "rewear-intro-shown";

    // Skip if already shown in this session
    if (sessionStorage.getItem(introKey)) {
        intro.remove();
        return;
    }

    sessionStorage.setItem(introKey, "true");

    // Start cinematic exit
    setTimeout(function() {

        intro.classList.add("intro-exit");

        setTimeout(function() {
            intro.remove();
        }, 1000);

    }, 6000);

})();



/* ========================================
   REWEAR FEATURED PRODUCTS
======================================== */

(function() {

    const featuredGrid = document.getElementById("featured-products-grid");

    if (!featuredGrid || typeof productData === "undefined") return;

    const featuredProducts = productData
        .filter(product => product.featured)
        .slice(0, 4);

    if (featuredProducts.length === 0) {
        featuredGrid.textContent = "No featured products available.";
        return;
    }

    featuredProducts.forEach(product => {

        // Product Card
        const card = document.createElement("a");

        card.href = `Product-view-page.html?id=${product.id}`;
        card.className = "group block";

        // Image Container
        const imageWrapper = document.createElement("div");

        imageWrapper.className =
            "relative overflow-hidden bg-[#EAE7DF] aspect-[3/4]";

        // Product Image
        const image = document.createElement("img");

        image.src = product.images[0];
        image.alt = product.name;
        image.loading = "lazy";

        image.className =
            "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105";

        // Condition Badge
        const badge = document.createElement("span");

        badge.textContent = product.condition || "Pre-loved";

        badge.className =
            "absolute top-3 left-3 bg-white/95 text-[#252522] px-3 py-1.5 text-[9px] uppercase tracking-wider";

        imageWrapper.append(image, badge);

        // Product Information
        const information = document.createElement("div");
        information.className = "pt-4";

        // Category
        const category = document.createElement("p");

        const categoryNames = {
            men: "Men",
            women: "Women",
            shoes: "Shoes"
        };

        category.textContent =
            categoryNames[product.category] || product.category;

        category.className =
            "text-[10px] text-[#85816F] uppercase tracking-wider";

        // Product Name
        const name = document.createElement("h3");

        name.textContent = product.name;

        name.className =
            "mt-1 text-sm font-medium text-[#252522] transition-colors group-hover:text-[#A58C67]";

        // Price
        const price = document.createElement("p");

        price.textContent = `${product.price} MAD`;

        price.className =
            "mt-2 text-sm font-semibold text-[#252522]";

        information.append(category, name, price);

        card.append(imageWrapper, information);

        featuredGrid.appendChild(card);

    });

})();


// ========================================
// ACTIVE NAVIGATION
// ========================================

(function() {

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const pageLinks = {
        "index.html": "Home",
        "product-page.html": "Shop",
        "men-page.html": "Men",
        "women-page.html": "Women",
        "shoes-page.html": "Shoes",
        "contact-page.html": "Contact"
    };

    const activePage = pageLinks[currentPage];

    if (!activePage) return;

    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(link => {

        if (link.textContent.trim() === activePage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });

})();