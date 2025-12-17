// ===== NAVIGATION TOGGLE =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Animate hamburger menu
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
    });
}


// ===== ORDER MODAL FUNCTIONALITY =====
let currentItem = null;
let currentQuantity = 1;

// Create modal HTML
const modalHTML = `
    <div class="order-modal" id="orderModal">
        <div class="modal-content">
            <button class="modal-close" onclick="closeOrderModal()">×</button>
            <div id="modalBody">
                <img id="modalImage" class="modal-image" src="" alt="">
                <h2 id="modalTitle" class="modal-title"></h2>
                <p id="modalDescription" class="modal-description"></p>
                <p id="modalPrice" class="modal-price"></p>
                
                <div class="quantity-selector">
                    <span class="quantity-label">Quantity:</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity()">−</button>
                        <span id="quantityValue" class="quantity-value">1</span>
                        <button class="quantity-btn" onclick="increaseQuantity()">+</button>
                    </div>
                </div>
                
                <div class="modal-total">
                    <span class="modal-total-label">Total:</span>
                    <span id="modalTotal" class="modal-total-price">$0.00</span>
                </div>
                
                <button class="order-btn" onclick="placeOrder()">Place Order</button>
            </div>
            
            <div class="order-success" id="orderSuccess">
                <div class="success-icon">✅</div>
                <h3 class="success-message">Order Placed Successfully!</h3>
                <p class="success-details" id="successDetails"></p>
                <button class="btn btn-primary" onclick="closeOrderModal()">Continue Shopping</button>
            </div>
        </div>
    </div>
`;

// Add modal to page when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add click handlers to all menu cards
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function (e) {
            // Don't trigger if clicking on a button inside the card
            if (e.target.tagName === 'BUTTON') return;

            const img = this.querySelector('.menu-card-image');
            const title = this.querySelector('.menu-card-title').textContent;
            const description = this.querySelector('.menu-card-description').textContent;
            const price = this.querySelector('.menu-card-price').textContent;

            openOrderModal({
                image: img.src,
                title: title,
                description: description,
                price: price
            });
        });
    });
});

function openOrderModal(item) {
    currentItem = item;
    currentQuantity = 1;

    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalPrice').textContent = item.price;
    document.getElementById('quantityValue').textContent = '1';

    updateTotal();

    document.getElementById('orderModal').classList.add('active');
    document.getElementById('modalBody').style.display = 'block';
    document.getElementById('orderSuccess').classList.remove('active');
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    currentItem = null;
    currentQuantity = 1;
}

function increaseQuantity() {
    if (currentQuantity < 99) {
        currentQuantity++;
        document.getElementById('quantityValue').textContent = currentQuantity;
        updateTotal();
    }
}

function decreaseQuantity() {
    if (currentQuantity > 1) {
        currentQuantity--;
        document.getElementById('quantityValue').textContent = currentQuantity;
        updateTotal();
    }
}

function updateTotal() {
    if (!currentItem) return;

    const priceText = currentItem.price.replace('$', '');
    const price = parseFloat(priceText);
    const total = price * currentQuantity;

    document.getElementById('modalTotal').textContent = '$' + total.toFixed(2);
}

function placeOrder() {
    if (!currentItem) return;

    const priceText = currentItem.price.replace('$', '');
    const price = parseFloat(priceText);
    const total = price * currentQuantity;

    // Show success message
    document.getElementById('modalBody').style.display = 'none';
    document.getElementById('orderSuccess').classList.add('active');
    document.getElementById('successDetails').innerHTML = `
        <strong>${currentQuantity}x ${currentItem.title}</strong><br>
        Total: $${total.toFixed(2)}<br><br>
        Your order has been received and will be prepared shortly!
    `;

    // Optional: You can add code here to send the order to a backend
    console.log('Order placed:', {
        item: currentItem.title,
        quantity: currentQuantity,
        total: total
    });
}

// Close modal when clicking outside
document.addEventListener('click', function (e) {
    const modal = document.getElementById('orderModal');
    if (modal && e.target === modal) {
        closeOrderModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeOrderModal();
    }
});

// ===== ANIMATED FOOD DRAWING FUNCTIONS =====

// Draw animated burger
function drawBurger(ctx, width, height, time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const bounce = Math.sin(time * 0.002) * 5;

    // Bottom bun
    ctx.fillStyle = '#D4A574';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 60 + bounce, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lettuce
    ctx.fillStyle = '#7CB342';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const x = centerX + Math.cos(angle) * 75;
        const y = centerY + 40 + Math.sin(angle) * 15 + bounce;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Tomato
    ctx.fillStyle = '#E53935';
    ctx.fillRect(centerX - 70, centerY + 20 + bounce, 140, 15);

    // Cheese
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.moveTo(centerX - 75, centerY + 10 + bounce);
    ctx.lineTo(centerX + 75, centerY + 10 + bounce);
    ctx.lineTo(centerX + 70, centerY - 5 + bounce);
    ctx.lineTo(centerX - 70, centerY - 5 + bounce);
    ctx.closePath();
    ctx.fill();

    // Patty
    ctx.fillStyle = '#6D4C41';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 10 + bounce, 75, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Top bun
    ctx.fillStyle = '#D4A574';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 30 + bounce, 80, Math.PI, 0, false);
    ctx.fill();

    // Sesame seeds
    ctx.fillStyle = '#FFF8DC';
    for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI;
        const x = centerX + Math.cos(angle) * (60 + Math.random() * 20);
        const y = centerY - 30 + Math.sin(angle) * 20 + bounce;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Draw animated pasta
function drawPasta(ctx, width, height, time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const rotation = time * 0.0005;

    // Plate
    ctx.fillStyle = '#ECEFF1';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 80, 120, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#B0BEC5';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pasta noodles
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 40 + Math.sin(time * 0.003 + i) * 10;

        ctx.strokeStyle = '#FFD54F';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 0, radius, angle, angle + 0.5);
        ctx.stroke();
    }
    ctx.restore();

    // Sauce
    ctx.fillStyle = '#D32F2F';
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Basil leaf
    ctx.fillStyle = '#2E7D32';
    ctx.beginPath();
    ctx.ellipse(centerX + 30, centerY - 20, 15, 25, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
}

// Draw animated sushi
function drawSushi(ctx, width, height, time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const wobble = Math.sin(time * 0.003) * 3;

    // Plate
    ctx.fillStyle = '#263238';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 70, 130, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sushi pieces
    const pieces = [
        { x: -50, color: '#FF6B35' }, // Salmon
        { x: 0, color: '#E53935' },   // Tuna
        { x: 50, color: '#FFB74D' }   // Egg
    ];

    pieces.forEach((piece, i) => {
        const y = centerY + wobble + Math.sin(time * 0.002 + i) * 5;

        // Rice
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(centerX + piece.x - 20, y, 40, 25);

        // Fish
        ctx.fillStyle = piece.color;
        ctx.fillRect(centerX + piece.x - 22, y - 10, 44, 12);

        // Nori strip
        ctx.fillStyle = '#1B5E20';
        ctx.fillRect(centerX + piece.x - 20, y + 8, 40, 5);
    });

    // Wasabi
    ctx.fillStyle = '#7CB342';
    ctx.beginPath();
    ctx.arc(centerX - 80, centerY + 50, 15, 0, Math.PI * 2);
    ctx.fill();

    // Ginger
    ctx.fillStyle = '#FFB74D';
    ctx.fillRect(centerX + 60, centerY + 40, 30, 20);
}

// Draw animated steak
function drawSteak(ctx, width, height, time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const sizzle = Math.sin(time * 0.01) * 2;

    // Plate
    ctx.fillStyle = '#37474F';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 80, 130, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Steak
    ctx.fillStyle = '#6D4C41';
    ctx.beginPath();
    ctx.ellipse(centerX + sizzle, centerY, 70, 50, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Grill marks
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 4;
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX - 60 + i * 30, centerY - 30);
        ctx.lineTo(centerX - 50 + i * 30, centerY + 30);
        ctx.stroke();
    }

    // Steam particles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    for (let i = 0; i < 5; i++) {
        const steamY = centerY - 50 - (time * 0.1 + i * 20) % 100;
        const steamX = centerX + Math.sin(time * 0.005 + i) * 20;
        ctx.beginPath();
        ctx.arc(steamX, steamY, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Draw animated cake
function drawCake(ctx, width, height, time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const glow = Math.sin(time * 0.003) * 5 + 10;

    // Plate
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 90, 100, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bottom layer
    ctx.fillStyle = '#6D4C41';
    ctx.fillRect(centerX - 60, centerY + 30, 120, 60);

    // Middle layer
    ctx.fillStyle = '#8D6E63';
    ctx.fillRect(centerX - 50, centerY - 10, 100, 40);

    // Top layer
    ctx.fillStyle = '#A1887F';
    ctx.fillRect(centerX - 40, centerY - 40, 80, 30);

    // Frosting drips
    ctx.fillStyle = '#D32F2F';
    for (let i = 0; i < 8; i++) {
        const x = centerX - 40 + i * 20;
        ctx.beginPath();
        ctx.moveTo(x, centerY - 40);
        ctx.lineTo(x - 5, centerY - 30);
        ctx.lineTo(x + 5, centerY - 30);
        ctx.closePath();
        ctx.fill();
    }

    // Candle
    ctx.fillStyle = '#FFD54F';
    ctx.fillRect(centerX - 3, centerY - 60, 6, 20);

    // Flame
    ctx.fillStyle = `rgba(255, 107, 53, ${0.8 + Math.sin(time * 0.01) * 0.2})`;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 70 - glow);
    ctx.lineTo(centerX - 5, centerY - 60);
    ctx.lineTo(centerX + 5, centerY - 60);
    ctx.closePath();
    ctx.fill();
}

// Generic food drawing function
function drawGenericFood(ctx, width, height, time, emoji) {
    const centerX = width / 2;
    const centerY = height / 2;
    const bounce = Math.sin(time * 0.002) * 10;

    // Draw a colorful plate
    ctx.fillStyle = '#ECEFF1';
    ctx.beginPath();
    ctx.arc(centerX, centerY + bounce, 100, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FFB800';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Draw food representation
    const gradient = ctx.createRadialGradient(centerX, centerY + bounce, 20, centerX, centerY + bounce, 70);
    gradient.addColorStop(0, '#FFB800');
    gradient.addColorStop(1, '#FF6B35');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY + bounce, 60, 0, Math.PI * 2);
    ctx.fill();

    // Add sparkles
    for (let i = 0; i < 8; i++) {
        const angle = (time * 0.001 + i / 8) * Math.PI * 2;
        const sparkleX = centerX + Math.cos(angle) * 80;
        const sparkleY = centerY + bounce + Math.sin(angle) * 80;

        ctx.fillStyle = 'rgba(255, 184, 0, 0.8)';
        ctx.beginPath();
        ctx.arc(sparkleX, sparkleY, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ===== CANVAS ANIMATION SYSTEM =====
const foodDrawers = {
    'burger': drawBurger,
    'pasta': drawPasta,
    'sushi': drawSushi,
    'steak': drawSteak,
    'salmon': drawSteak,
    'cake': drawCake,
    'spring-rolls': drawGenericFood,
    'bruschetta': drawGenericFood,
    'wings': drawGenericFood,
    'curry': drawGenericFood,
    'tiramisu': drawCake,
    'icecream': drawGenericFood
};

function animateCanvas(canvas, foodType) {
    const ctx = canvas.getContext('2d');
    const drawer = foodDrawers[foodType] || drawGenericFood;

    let startTime = Date.now();

    function animate() {
        const currentTime = Date.now() - startTime;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#0D3B2E');
        gradient.addColorStop(1, '#0A2F23');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawer(ctx, canvas.width, canvas.height, currentTime);

        requestAnimationFrame(animate);
    }

    animate();
}

// Initialize all canvas elements
document.addEventListener('DOMContentLoaded', () => {
    // Animate all interactive food canvases
    const foodCanvases = document.querySelectorAll('.interactive-food');
    foodCanvases.forEach(canvas => {
        const foodType = canvas.getAttribute('data-food');
        animateCanvas(canvas, foodType);

        // Add hover effect
        canvas.addEventListener('mouseenter', () => {
            canvas.style.transform = 'scale(1.05)';
        });

        canvas.addEventListener('mouseleave', () => {
            canvas.style.transform = 'scale(1)';
        });
    });

    // Hero canvas animation
    const heroCanvas = document.getElementById('foodCanvas');
    if (heroCanvas) {
        animateCanvas(heroCanvas, 'burger');
    }

    // About page canvas
    const aboutCanvas = document.getElementById('aboutCanvas');
    if (aboutCanvas) {
        animateCanvas(aboutCanvas, 'pasta');
    }

    // ===== GALLERY GENERATION =====
    const galleryGrid = document.getElementById('galleryGrid');
    if (galleryGrid) {
        const galleryItems = [
            'burger', 'pasta', 'sushi', 'steak', 'salmon', 'cake',
            'spring-rolls', 'bruschetta', 'wings', 'curry', 'tiramisu', 'icecream'
        ];

        galleryItems.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';

            const canvas = document.createElement('canvas');
            canvas.width = 400;
            canvas.height = 400;
            canvas.style.width = '100%';
            canvas.style.height = '100%';

            const overlay = document.createElement('div');
            overlay.className = 'gallery-overlay';

            const overlayText = document.createElement('div');
            overlayText.className = 'gallery-overlay-text';
            overlayText.textContent = item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ');

            overlay.appendChild(overlayText);
            galleryItem.appendChild(canvas);
            galleryItem.appendChild(overlay);
            galleryGrid.appendChild(galleryItem);

            // Animate with slight delay for staggered effect
            setTimeout(() => {
                animateCanvas(canvas, item);
            }, index * 100);
        });
    }

    // ===== CONTACT FORM HANDLING =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formMessage = document.getElementById('formMessage');
            formMessage.style.display = 'block';
            formMessage.style.color = '#7CB342';
            formMessage.innerHTML = '✅ Thank you for your message! We\'ll get back to you within 24 hours.';

            // Reset form
            contactForm.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    // ===== SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all menu cards and gallery items
    document.querySelectorAll('.menu-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
