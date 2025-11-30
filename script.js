const products = [
    { 
        id: 1, 
        title: 'Платье летнее', 
        price: 2500, 
        imageUrl: 'https://images.uzum.uz/cou8717j2e4ghqnqfsmg/original.jpg' 
    },
    { 
        id: 2, 
        title: 'Смартфон X10', 
        price: 18000, 
        imageUrl: 'https://m.media-amazon.com/images/I/71z3vjBK3bL._AC_SL1029_.jpg'
    },
    { 
        id: 3, 
        title: 'Кроссовки белые', 
        price: 4500, 
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2JIkj7sq47h8juPiaOnlTn5-FSVYRGk0lFQ&s' 
    },
    { 
        id: 4, 
        title: 'Детский конструктор', 
        price: 1200, 
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOosicnjABc81VO3FQtJlReGEKd9Kf2ACog&s' 
    },
];

const productList = document.getElementById('product-list');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartTotalSpan = document.getElementById('cart-total');

let cart = [];
function renderProducts() {
    productList.innerHTML = ''; 
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.imageUrl}" alt="${product.title}" class="product-image">
            </div>
            <p class="product-title">${product.title}</p>
            <p class="product-price">${product.price.toLocaleString()} ₽</p>
            <button class="add-to-cart-btn" data-id="${product.id}">В корзину</button>
        `;
        productList.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartDisplay();
}

function updateCartDisplay() {
    cartItemsList.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;

        li.innerHTML = `
            <span>${item.title} (${item.quantity} шт.)</span>
            <span>${itemTotal.toLocaleString()} ₽</span>
        `;
        cartItemsList.appendChild(li);
    });

    cartCountSpan.textContent = itemCount;
    cartTotalSpan.textContent = total.toLocaleString();
}

productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.id);
        addToCart(productId);
    }
});

cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

renderProducts();
updateCartDisplay();