// Agregar efectos de scroll al navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Base de datos de productos
const products = [
    {
        id: 1,
        name: "Diario de Gratitud",
        price: 15990,
        category: "cuadernos",
        description: "Cuaderno especial para practicar la gratitud diaria. Con páginas diseñadas para reflexionar y agradecer.",
        image: "imagenes prototipo/Diario de gratitud.png",
        stock: 10,
        featured: true
    },
    {
        id: 2,
        name: "Mousepad Personalizado",
        price: 8990,
        category: "accesorios",
        description: "Mousepad ergonómico con diseños únicos para tu espacio de trabajo.",
        image: "imagenes prototipo/Mousepad.png",
        stock: 15,
        featured: false
    },
    {
        id: 3,
        name: "Cuadernos con Discos",
        price: 12990,
        category: "cuadernos",
        description: "Cuaderno con sistema de discos reutilizable. Ideal para organizar y reorganizar tus notas.",
        image: "imagenes prototipo/Cuadernos discos.png",
        stock: 8,
        featured: true
    },
    {
        id: 4,
        name: "Gift Card Digital",
        price: 10000,
        category: "accesorios",
        description: "Tarjeta de regalo digital para que regales lo que más les guste.",
        image: "imagenes prototipo/Gif Card.png",
        stock: 999,
        featured: false
    },
    {
        id: 5,
        name: "Cuaderno Control Veterinario",
        price: 9990,
        category: "cuadernos",
        description: "Cuaderno especializado para llevar el control de la salud de tu mascota.",
        image: "imagenes prototipo/Cuaderno de Control Veterinario.png",
        stock: 12,
        featured: false
    },
    {
        id: 6,
        name: "Flash Cards Puntos",
        price: 5990,
        category: "stickers",
        description: "Set de tarjetas de estudio con diseño de puntos coloridos.",
        image: "imagenes prototipo/FlashCard Puntos.png",
        stock: 20,
        featured: false
    },
    {
        id: 7,
        name: "Hexágonos Decorativos",
        price: 7990,
        category: "stickers",
        description: "Stickers hexagonales perfectos para decorar tu bullet journal o planner.",
        image: "imagenes prototipo/Hexagonos.png",
        stock: 25,
        featured: false
    },
    {
        id: 8,
        name: "Planner Semanal Kitty",
        price: 13990,
        category: "planners",
        description: "Planner semanal con adorables diseños de gatitos para organizar tu semana.",
        image: "imagenes prototipo/Planner Semanal Kitty.png",
        stock: 6,
        featured: true
    },
    {
        id: 9,
        name: "Planner Semanal Stitch",
        price: 13990,
        category: "planners",
        description: "Planner semanal temático de Stitch para los amantes de Disney.",
        image: "imagenes prototipo/Planer Semanal Stich.png",
        stock: 4,
        featured: true
    },
    {
        id: 10,
        name: "Flash Cards Líneas",
        price: 5990,
        category: "stickers",
        description: "Tarjetas de estudio con líneas para una mejor organización del contenido.",
        image: "imagenes prototipo/FlashCard lineas.png",
        stock: 18,
        featured: false
    },
    {
        id: 11,
        name: "Stickers Troquelados 3x3cm",
        price: 2990,
        category: "stickers",
        description: "Set de stickers troquelados pequeños, perfectos para decoraciones detalladas.",
        image: "imagenes prototipo/Stickers Troquelados 3x3cm.png",
        stock: 50,
        featured: false
    },
    {
        id: 12,
        name: "Stickers Troquelados 4x4cm",
        price: 3990,
        category: "stickers",
        description: "Stickers troquelados medianos con diseños variados y coloridos.",
        image: "imagenes prototipo/Stickers Troquelados 4x4cm.png",
        stock: 40,
        featured: false
    },
    {
        id: 13,
        name: "Stickers Troquelados 5x5cm",
        price: 4990,
        category: "stickers",
        description: "Stickers troquelados grandes, ideales para decorar planners y cuadernos.",
        image: "imagenes prototipo/Stickers Troquelados 5x5cm.png",
        stock: 35,
        featured: false
    },
    {
        id: 14,
        name: "Tarjetas de Agradecimiento",
        price: 6990,
        category: "accesorios",
        description: "Hermosas tarjetas para expresar gratitud con diseños únicos y elegantes.",
        image: "imagenes prototipo/Tarjetas de Agradecimiento.png",
        stock: 22,
        featured: false
    },
    {
        id: 15,
        name: "Cuaderno Control Pediatra",
        price: 9990,
        category: "cuadernos",
        description: "Cuaderno especializado para seguimiento pediátrico con secciones organizadas.",
        image: "imagenes prototipo/Cuaderno de Control Pediatra.png",
        stock: 10,
        featured: false
    },
    {
        id: 16,
        name: "Mini Planner Gris",
        price: 8990,
        category: "planners",
        description: "Mini planner en tonos grises, perfecto para llevar en tu bolso.",
        image: "imagenes prototipo/Mini Planner Gris.png",
        stock: 14,
        featured: false
    },
    {
        id: 17,
        name: "Mini Planner Rosa",
        price: 8990,
        category: "planners",
        description: "Mini planner en tonos rosados, ideal para planificar sobre la marcha.",
        image: "imagenes prototipo/Mini Planner Rosa.png",
        stock: 16,
        featured: false
    },
    {
        id: 18,
        name: "Pack Día del Niño - Azul",
        price: 19990,
        category: "accesorios",
        description: "Pack especial del Día del Niño con múltiples productos en tonos azules.",
        image: "imagenes prototipo/Pack del dia del niño.png",
        stock: 5,
        featured: true
    },
    {
        id: 19,
        name: "Pack Día del Niño - Rosa",
        price: 19990,
        category: "accesorios",
        description: "Pack especial del Día del Niño con productos en tonos rosados.",
        image: "imagenes prototipo/Pack del dia del niño 2.png",
        stock: 5,
        featured: true
    },
    {
        id: 20,
        name: "Pack Día del Niño - Verde",
        price: 19990,
        category: "accesorios",
        description: "Pack especial del Día del Niño con productos en tonos verdes.",
        image: "imagenes prototipo/Pack del dia del niño 3.png",
        stock: 5,
        featured: true
    },
    {
        id: 21,
        name: "Pack Día del Niño - Amarillo",
        price: 19990,
        category: "accesorios",
        description: "Pack especial del Día del Niño con productos en tonos amarillos.",
        image: "imagenes prototipo/Pack del dia del niño 4.png",
        stock: 5,
        featured: true
    },
    {
        id: 22,
        name: "Libro Boobies Goods",
        price: 16990,
        category: "cuadernos",
        description: "Libro especial con contenido único y diseño creativo.",
        image: "imagenes prototipo/Libro Boobies Goods.png",
        stock: 3,
        featured: false
    }
];

// Estado global de la aplicación
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProducts = [...products];
let selectedProduct = null;
let currentQuantity = 1;

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    detectThemePreference();
});

function initializeApp() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
    loadCartFromStorage();
    initializeScrollEffects();
    initializeLiquidGlassEffects();
}

// Detectar preferencia de tema
function detectThemePreference() {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Aplicar efectos iniciales
    updateThemeSpecificEffects(mediaQuery.matches);
    
    // Escuchar cambios en la preferencia de tema
    mediaQuery.addEventListener('change', function(e) {
        updateThemeSpecificEffects(e.matches);
    });
}

function updateThemeSpecificEffects(isDark) {
    const navbar = document.querySelector('.navbar');
    const body = document.body;
    
    if (isDark) {
        body.classList.add('dark-theme');
        navbar?.classList.add('dark-navbar');
    } else {
        body.classList.remove('dark-theme');
        navbar?.classList.remove('dark-navbar');
    }
    
    // Forzar re-render de elementos que dependen del tema
    updateCartUI();
}

// Inicializar efectos de scroll
function initializeScrollEffects() {
    let ticking = false;
    
    function updateNavbarOnScroll() {
        const navbar = document.querySelector('.navbar');
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateNavbarOnScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Inicializar efectos liquid glass
function initializeLiquidGlassEffects() {
    const elementsWithGlass = document.querySelectorAll('.navbar, .search-container input, .cart-sidebar, .modal-content');
    
    elementsWithGlass.forEach(element => {
        // Agregar clase de efecto líquido
        element.addEventListener('mouseenter', function() {
            this.classList.add('liquid-glass-effect');
        });
        
        element.addEventListener('mouseleave', function() {
            setTimeout(() => {
                this.classList.remove('liquid-glass-effect');
            }, 200);
        });
    });
}

// Event listeners
function setupEventListeners() {
    // Filtros de productos con efecto visual
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Efecto visual de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Remover clase activa de todos los botones
            filterButtons.forEach(b => b.classList.remove('active'));
            // Agregar clase activa al botón clickeado
            this.classList.add('active');
            // Filtrar productos
            filterProducts(this.dataset.filter);
        });
    });

    // Búsqueda mejorada con debounce
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchProducts(this.value);
            }, 300);
        });

        // Mejorar UX del campo de búsqueda
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });

        searchInput.addEventListener('blur', function() {
            this.parentElement.style.transform = '';
        });
    }

    // Navegación móvil
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevenir scroll del body cuando el menú está abierto
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Cerrar menú móvil al hacer click en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Formulario de contacto
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
        
        // Agregar efectos visuales a los inputs
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'translateY(-2px)';
                this.parentElement.style.boxShadow = '0 6px 20px rgba(2, 94, 116, 0.15)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = '';
                this.parentElement.style.boxShadow = '';
            });
        });
    }
}

// Renderizar productos con mejores animaciones
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    // Fade out existente
    productsGrid.style.opacity = '0';
    productsGrid.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        productsGrid.innerHTML = '';

        productsToRender.forEach((product, index) => {
            const productCard = createProductCard(product);
            productCard.style.animationDelay = `${index * 0.1}s`;
            productsGrid.appendChild(productCard);
        });

        // Fade in nuevo contenido
        productsGrid.style.opacity = '1';
        productsGrid.style.transform = 'translateY(0)';
        
        // Agregar animación de aparición a las tarjetas
        const cards = productsGrid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.05}s`;
            card.classList.add('fade-in-up');
        });
    }, 200);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openProductModal(product);

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x250?text=Imagen+no+disponible'">
            ${product.featured ? '<div class="product-badge">Destacado</div>' : ''}
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${formatPrice(product.price)}</span>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})" title="Agregar al carrito">
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `;

    // Agregar efecto hover personalizado
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });

    return card;
}

// Filtrar productos con transición suave
function filterProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (category === 'all') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(product => product.category === category);
    }
    
    // Agregar loading state
    productsGrid?.classList.add('loading');
    
    setTimeout(() => {
        renderProducts(currentProducts);
        productsGrid?.classList.remove('loading');
    }, 300);
}

// Buscar productos
function searchProducts(query) {
    const searchResults = document.getElementById('searchResults');
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );

    if (filteredProducts.length === 0) {
        searchResults.innerHTML = `
            <div style="padding: 1.5rem; text-align: center; color: #666;">
                <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>No se encontraron productos que coincidan con "${query}"</p>
            </div>
        `;
        return;
    }

    searchResults.innerHTML = filteredProducts.map(product => `
        <div class="search-result-item" onclick="openProductModal(${product.id}); toggleSearch();">
            <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="flex: 1;">
                <h4 style="margin: 0; font-size: 1rem; color: var(--text-color); font-weight: 600;">${product.name}</h4>
                <p style="margin: 0.25rem 0 0; color: var(--primary-color); font-size: 0.9rem; font-weight: 700;">$${formatPrice(product.price)}</p>
                <p style="margin: 0.25rem 0 0; color: var(--text-light); font-size: 0.8rem;">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
            </div>
            <i class="fas fa-arrow-right" style="color: var(--primary-color); opacity: 0.7;"></i>
        </div>
    `).join('');
}

// Modal de producto
function openProductModal(productId) {
    const product = typeof productId === 'object' ? productId : products.find(p => p.id === productId);
    if (!product) return;

    selectedProduct = product;
    currentQuantity = 1;

    const modal = document.getElementById('productModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    const quantitySpan = document.getElementById('quantity');

    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalTitle.textContent = product.name;
    modalDescription.textContent = product.description;
    modalPrice.textContent = `$${formatPrice(product.price)}`;
    quantitySpan.textContent = currentQuantity;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus management para accesibilidad
    setTimeout(() => {
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn?.focus();
    }, 100);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    selectedProduct = null;
    currentQuantity = 1;
}

function changeQuantity(delta) {
    const newQuantity = currentQuantity + delta;
    if (newQuantity >= 1 && newQuantity <= (selectedProduct?.stock || 1)) {
        currentQuantity = newQuantity;
        const quantitySpan = document.getElementById('quantity');
        
        // Efecto visual de cambio
        quantitySpan.style.transform = 'scale(1.2)';
        quantitySpan.style.color = 'var(--secondary-color)';
        
        setTimeout(() => {
            quantitySpan.textContent = currentQuantity;
            quantitySpan.style.transform = '';
            quantitySpan.style.color = '';
        }, 150);
    }
}

function addToCartFromModal() {
    if (selectedProduct) {
        addToCart(selectedProduct.id, currentQuantity);
        closeProductModal();
    }
}

// Funciones del carrito
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity <= product.stock) {
            existingItem.quantity += quantity;
        } else {
            showNotification('No hay suficiente stock disponible', 'warning');
            return;
        }
    } else {
        if (quantity <= product.stock) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                stock: product.stock
            });
        } else {
            showNotification('No hay suficiente stock disponible', 'warning');
            return;
        }
    }

    updateCartUI();
    saveCartToStorage();
    showAddToCartFeedback(product.name);
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
    showNotification(`${item?.name || 'Producto'} eliminado del carrito`, 'success');
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else if (newQuantity <= item.stock) {
            item.quantity = newQuantity;
            updateCartUI();
            saveCartToStorage();
        } else {
            showNotification('No hay suficiente stock disponible', 'warning');
        }
    }
}

function updateCartUI() {
    updateCartCount();
    updateCartItems();
    updateCartTotal();
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        
        // Animación del contador
        if (totalItems > 0) {
            cartCount.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                cartCount.style.animation = 'pulse 2s infinite';
            }, 500);
        }
    }
}

function updateCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
                <small style="opacity: 0.7;">Explora nuestros productos y encuentra algo especial</small>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" style="animation: fadeInUp 0.3s ease;">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60x60?text=No+img'">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${formatPrice(item.price)}</div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" title="Reducir cantidad">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" title="Aumentar cantidad">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})" title="Eliminar producto">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = formatPrice(total);
        
        // Efectos visuales para el total
        if (total > 0) {
            cartTotal.style.color = 'var(--secondary-color)';
            cartTotal.style.textShadow = '0 0 10px rgba(70, 203, 236, 0.3)';
        }
    }
}

function showAddToCartFeedback(productName = 'Producto') {
    showNotification(`${productName} agregado al carrito`, 'success');
}

// Sistema de notificaciones
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    
    const icons = {
        success: 'fas fa-check-circle',
        warning: 'fas fa-exclamation-triangle',
        error: 'fas fa-times-circle',
        info: 'fas fa-info-circle'
    };
    
    const colors = {
        success: 'var(--success)',
        warning: 'var(--warning)',
        error: 'var(--danger)',
        info: 'var(--primary-color)'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        font-weight: 600;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        animation: slideInRight 0.3s ease;
        max-width: 350px;
        border: 1px solid rgba(255,255,255,0.2);
    `;

    document.body.appendChild(notification);

    // Remover después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Funciones de toggle
function toggleSearch() {
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    
    searchOverlay.classList.toggle('active');
    
    if (searchOverlay.classList.contains('active')) {
        setTimeout(() => {
            searchInput.focus();
            searchInput.select();
        }, 100);
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
        searchInput.value = '';
        document.getElementById('searchResults').innerHTML = '';
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
        // Agregar efecto liquid glass al carrito
        cartSidebar.classList.add('liquid-glass-effect');
    } else {
        document.body.style.overflow = '';
        setTimeout(() => {
            cartSidebar.classList.remove('liquid-glass-effect');
        }, 300);
    }
}

function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    const searchOverlay = document.getElementById('searchOverlay');
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    searchOverlay.classList.remove('active');
    navMenu?.classList.remove('active');
    hamburger?.classList.remove('active');
    document.body.style.overflow = '';
    
    // Limpiar efectos
    setTimeout(() => {
        cartSidebar.classList.remove('liquid-glass-effect');
    }, 300);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const message = `🛍️ *NUEVA COMPRA - EROS LIBRERÍA*

${cart.map(item => 
    `• *${item.name}*\n  Cantidad: ${item.quantity}\n  Precio: $${formatPrice(item.price * item.quantity)}\n`
).join('\n')}

📊 *RESUMEN:*
Total productos: ${itemCount} unidades
💰 *TOTAL A PAGAR: $${formatPrice(total)}*

¡Gracias por elegir Eros Librería! 💕
¿Cómo te gustaría recibir tu pedido?`;

    const whatsappUrl = `https://wa.me/56984025253?text=${encodeURIComponent(message)}`;
    
    // Mostrar confirmación antes de redirigir
    showNotification('Redirigiendo a WhatsApp para finalizar tu compra...', 'info');
    
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
    }, 1000);
}

// Funciones de utilidad
function formatPrice(price) {
    return new Intl.NumberFormat('es-CL', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 100; // Compensar altura del navbar
        const elementPosition = section.offsetTop - offset;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Almacenamiento local
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('cartTimestamp', Date.now().toString());
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    const timestamp = localStorage.getItem('cartTimestamp');
    
    if (savedCart && timestamp) {
        const timeDiff = Date.now() - parseInt(timestamp);
        const dayInMs = 24 * 60 * 60 * 1000;
        
        // Limpiar carrito si tiene más de 7 días
        if (timeDiff < dayInMs * 7) {
            cart = JSON.parse(savedCart);
            updateCartUI();
            
            if (cart.length > 0) {
                showNotification(`Tienes ${cart.length} producto(s) guardado(s) en tu carrito`, 'info');
            }
        } else {
            // Limpiar carrito expirado
            localStorage.removeItem('cart');
            localStorage.removeItem('cartTimestamp');
        }
    }
}

// Formulario de contacto
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[placeholder*="nombre"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;

    if (!name || !email || !message) {
        showNotification('Por favor completa todos los campos', 'warning');
        return;
    }

    const whatsappMessage = `📧 *NUEVO CONTACTO - EROS LIBRERÍA*

👤 *Nombre:* ${name}
📧 *Email:* ${email}

💬 *Mensaje:*
${message}

---
Enviado desde la página web 🌐`;

    const whatsappUrl = `https://wa.me/56984025253?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Agregar loading state al formulario
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        e.target.reset();
        
        // Restaurar botón
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        showNotification('¡Mensaje enviado! Te contactaremos pronto.', 'success');
    }, 1000);
}

// Cerrar modales con escape y mejorar accesibilidad
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
        closeSidebar();
    }
    
    // Navegación con teclado
    if (e.key === 'Tab') {
        // Mejorar focus management
        const activeModal = document.querySelector('.modal.active');
        const activeSidebar = document.querySelector('.cart-sidebar.active');
        
        if (activeModal || activeSidebar) {
            // Trap focus dentro de modales/sidebars activos
            trapFocus(e, activeModal || activeSidebar);
        }
    }
});

function trapFocus(e, container) {
    const focusableElements = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
        if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        }
    } else {
        if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
}

// Agregar estilos adicionales para animaciones
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .search-result-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid rgba(255,255,255,0.1);
        cursor: pointer;
        transition: all 0.2s ease;
        border-radius: 8px;
        margin-bottom: 0.5rem;
    }

    .search-result-item:hover {
        background: rgba(2, 94, 116, 0.1);
        transform: translateX(5px);
    }

    @media (prefers-color-scheme: dark) {
        .search-result-item:hover {
            background: rgba(70, 203, 236, 0.1);
        }
    }

    .search-result-item:last-child {
        border-bottom: none;
    }

    /* Mejoras para el tema oscuro */
    @media (prefers-color-scheme: dark) {
        .search-result-item h4 {
            color: var(--text-color-dark) !important;
        }
        
        .search-result-item p {
            color: var(--text-light-dark) !important;
        }
        
        .search-result-item p:first-of-type {
            color: var(--secondary-color) !important;
        }
        
        .search-result-item i {
            color: var(--secondary-color) !important;
        }
    }
    
    /* Animaciones de carga */
    .products-grid {
        transition: all 0.3s ease;
    }
    
    .loading {
        opacity: 0.7;
        pointer-events: none;
        filter: blur(1px);
    }
    
    /* Mejoras en accesibilidad */
    button:focus,
    input:focus,
    textarea:focus,
    select:focus {
        outline: 2px solid var(--secondary-color);
        outline-offset: 2px;
    }
    
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

document.head.appendChild(additionalStyles);

console.log('🎨 Eros Librería - Versión Liquid Glass cargada correctamente!');
console.log('✨ Funciones habilitadas: Carrito, Búsqueda, Filtros, Checkout, Temas adaptativos');

// Inicializar tooltips y efectos adicionales
document.addEventListener('DOMContentLoaded', function() {
    // Agregar tooltips dinámicos
    const elementsWithTooltip = document.querySelectorAll('[title]');
    elementsWithTooltip.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.position = 'relative';
        });
    });
});

function handleContactForm(e) {
    e.preventDefault();
    
    // Obtener elementos del formulario
    const form = e.target;
    const submitBtn = form.querySelector('.btn-submit') || form.querySelector('button[type="submit"]');
    const nameField = form.querySelector('input[name="name"]') || form.querySelector('#name');
    const emailField = form.querySelector('input[name="email"]') || form.querySelector('#email');
    const messageField = form.querySelector('textarea[name="message"]') || form.querySelector('#message');
    
    // Limpiar validaciones anteriores
    clearFormValidation(form);
    
    // Obtener valores
    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();
    
    // Validar campos
    let isValid = true;
    
    if (!name) {
        showFieldError(nameField, 'Por favor ingresa tu nombre');
        isValid = false;
    } else if (name.length < 2) {
        showFieldError(nameField, 'El nombre debe tener al menos 2 caracteres');
        isValid = false;
    } else {
        showFieldSuccess(nameField);
    }
    
    if (!email) {
        showFieldError(emailField, 'Por favor ingresa tu email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(emailField, 'Por favor ingresa un email válido');
        isValid = false;
    } else {
        showFieldSuccess(emailField);
    }
    
    if (!message) {
        showFieldError(messageField, 'Por favor escribe tu mensaje');
        isValid = false;
    } else if (message.length < 10) {
        showFieldError(messageField, 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    } else {
        showFieldSuccess(messageField);
    }
    
    if (!isValid) {
        showNotification('Por favor corrige los errores en el formulario', 'error');
        return;
    }
    
    // Mostrar estado de carga
    setSubmitButtonLoading(submitBtn, true);
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `🌟 *NUEVO CONTACTO - EROS LIBRERÍA* 🌟

👤 *Nombre:* ${name}
📧 *Email:* ${email}

💬 *Mensaje:*
${message}

---
📅 *Fecha:* ${new Date().toLocaleDateString('es-CL')}
🕒 *Hora:* ${new Date().toLocaleTimeString('es-CL')}
🌐 *Enviado desde:* Página web

¡Gracias por contactarnos! Te responderemos pronto 💕`;

    const whatsappUrl = `https://wa.me/56982686098?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Simular envío (puedes reemplazar con llamada a API real)
    setTimeout(() => {
        // Abrir WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Limpiar formulario
        form.reset();
        clearFormValidation(form);
        
        // Restaurar botón
        setSubmitButtonLoading(submitBtn, false);
        
        // Mostrar éxito
        showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
        
        // Agregar efecto visual de éxito
        form.style.transform = 'scale(0.98)';
        setTimeout(() => {
            form.style.transform = '';
        }, 200);
        
    }, 1500);
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar error en campo
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    
    formGroup.classList.remove('success');
    formGroup.classList.add('error');
    
    // Remover feedback anterior
    const existingFeedback = formGroup.querySelector('.form-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Agregar nuevo feedback
    const feedback = document.createElement('div');
    feedback.className = 'form-feedback error';
    feedback.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    formGroup.appendChild(feedback);
    
    // Agregar animación de shake
    field.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        field.style.animation = '';
    }, 500);
}

// Función para mostrar éxito en campo
function showFieldSuccess(field) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
    
    // Remover feedback anterior
    const existingFeedback = formGroup.querySelector('.form-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Agregar feedback de éxito
    const feedback = document.createElement('div');
    feedback.className = 'form-feedback success';
    feedback.innerHTML = `<i class="fas fa-check-circle"></i> Perfecto`;
    formGroup.appendChild(feedback);
}

// Función para limpiar validaciones
function clearFormValidation(form) {
    const formGroups = form.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('success', 'error');
        const feedback = group.querySelector('.form-feedback');
        if (feedback) {
            feedback.remove();
        }
    });
}

// Función para manejar estado de carga del botón
function setSubmitButtonLoading(btn, loading) {
    if (!btn) return;
    
    if (loading) {
        btn.classList.add('loading');
        btn.disabled = true;
        
        const originalText = btn.innerHTML;
        btn.dataset.originalText = originalText;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Enviando...</span>';
    } else {
        btn.classList.remove('loading');
        btn.disabled = false;
        
        const originalText = btn.dataset.originalText;
        if (originalText) {
            btn.innerHTML = originalText;
        }
    }
}

// Función para validación en tiempo real
function setupRealTimeValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    
    const nameField = form.querySelector('#name');
    const emailField = form.querySelector('#email');
    const messageField = form.querySelector('#message');
    
    // Validación en tiempo real para nombre
    if (nameField) {
        nameField.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value) {
                if (value.length < 2) {
                    showFieldError(this, 'El nombre debe tener al menos 2 caracteres');
                } else {
                    showFieldSuccess(this);
                }
            }
        });
        
        nameField.addEventListener('input', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup && formGroup.classList.contains('error')) {
                const value = this.value.trim();
                if (value.length >= 2) {
                    showFieldSuccess(this);
                }
            }
        });
    }
    
    // Validación en tiempo real para email
    if (emailField) {
        emailField.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value) {
                if (!isValidEmail(value)) {
                    showFieldError(this, 'Por favor ingresa un email válido');
                } else {
                    showFieldSuccess(this);
                }
            }
        });
        
        emailField.addEventListener('input', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup && formGroup.classList.contains('error')) {
                const value = this.value.trim();
                if (isValidEmail(value)) {
                    showFieldSuccess(this);
                }
            }
        });
    }
    
    // Validación en tiempo real para mensaje
    if (messageField) {
        messageField.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value) {
                if (value.length < 10) {
                    showFieldError(this, 'El mensaje debe tener al menos 10 caracteres');
                } else {
                    showFieldSuccess(this);
                }
            }
        });
        
        messageField.addEventListener('input', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup && formGroup.classList.contains('error')) {
                const value = this.value.trim();
                if (value.length >= 10) {
                    showFieldSuccess(this);
                }
            }
            
            // Contador de caracteres
            updateCharacterCount(this);
        });
    }
}

// Función para contador de caracteres
function updateCharacterCount(textarea) {
    const maxLength = 500; // Límite sugerido
    const currentLength = textarea.value.length;
    
    let counter = textarea.parentNode.querySelector('.char-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.className = 'char-counter';
        textarea.parentNode.appendChild(counter);
    }
    
    counter.innerHTML = `${currentLength}/${maxLength} caracteres`;
    
    if (currentLength > maxLength * 0.9) {
        counter.style.color = 'var(--color-warning)';
    } else {
        counter.style.color = 'var(--color-text-secondary)';
    }
    
    if (currentLength > maxLength) {
        counter.style.color = 'var(--color-error)';
    }
}

// Función para efectos visuales
function enhanceFormVisuals() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    
    // Agregar efectos de focus
    const inputs = form.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.style.transform = 'translateY(-2px)';
            this.parentNode.style.boxShadow = '0 8px 25px rgba(var(--color-primary-rgb), 0.15)';
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.style.transform = '';
            this.parentNode.style.boxShadow = '';
        });
    });
    
    // Agregar título al formulario si no existe
    if (!form.querySelector('h3')) {
        const title = document.createElement('h3');
        title.innerHTML = '<i class="fas fa-envelope"></i> Envíanos un mensaje';
        form.insertBefore(title, form.firstChild);
    }
}

// Inicializar mejoras del formulario
document.addEventListener('DOMContentLoaded', function() {
    setupRealTimeValidation();
    enhanceFormVisuals();
    
    // Agregar clases necesarias si no existen
    const form = document.querySelector('.contact-form');
    if (form) {
        const formGroups = form.querySelectorAll('input, textarea');
        formGroups.forEach(field => {
            if (!field.closest('.form-group')) {
                const wrapper = document.createElement('div');
                wrapper.className = 'form-group';
                field.parentNode.insertBefore(wrapper, field);
                wrapper.appendChild(field);
                
                // Mover label si existe
                const label = form.querySelector(`label[for="${field.id}"]`);
                if (label) {
                    wrapper.insertBefore(label, field);
                }
            }
            
            field.classList.add('form-control');
        });
        
        // Asegurarse de que el botón tenga la clase correcta
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn && !submitBtn.classList.contains('btn-submit')) {
            submitBtn.classList.add('btn-submit');
        }
    }
});

// Estilos adicionales para animaciones
const additionalContactStyles = document.createElement('style');
additionalContactStyles.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .char-counter {
        font-size: var(--font-size-xs);
        text-align: right;
        margin-top: var(--space-4);
        color: var(--color-text-secondary);
        transition: color var(--duration-fast) var(--ease-standard);
    }
    
    .form-feedback {
        display: flex;
        align-items: center;
        gap: var(--space-6);
        animation: fadeInUp 0.3s ease;
    }
    
    .contact-item-content h4 {
        margin-bottom: var(--space-8);
    }
    
    .contact-item-content p {
        margin: 0;
    }
`;

document.head.appendChild(additionalContactStyles);
