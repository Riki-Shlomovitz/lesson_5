// אם העמוד נפתח מהשרת עצמו - נתיב יחסי. אחרת (למשל Live Server) - פונים לשרת ישירות.
const API_BASE = window.location.port === '3000' ? '' : 'http://localhost:3000';

const form = document.getElementById('productForm');
const formMessage = document.getElementById('formMessage');
const productsEl = document.getElementById('products');
const emptyEl = document.getElementById('empty');
const countEl = document.getElementById('count');

const setMessage = (text, type) => {
    formMessage.textContent = text;
    formMessage.className = 'message ' + (type || '');
};

const createCard = (product) => {
    const card = document.createElement('article');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = API_BASE + product.imagePath;
    img.alt = product.name;

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = product.description || '';

    const price = document.createElement('div');
    price.className = 'card-price';
    price.textContent = product.price + ' ₪';

    const btn = document.createElement('button');
    btn.className = 'btn btn-ghost';
    btn.textContent = 'ביטול מוצר';
    btn.addEventListener('click', () => deactivateProduct(product._id));

    body.append(title, desc, price, btn);
    card.append(img, body);
    return card;
};

const loadProducts = async () => {
    try {
        const res = await fetch(API_BASE + '/products');
        const json = await res.json();
        const products = json.data || [];

        productsEl.replaceChildren(...products.map(createCard));
        emptyEl.hidden = products.length > 0;
        countEl.textContent = products.length ? '(' + products.length + ')' : '';
    } catch (error) {
        productsEl.replaceChildren();
        emptyEl.hidden = false;
        emptyEl.textContent = 'לא ניתן להתחבר לשרת';
    }
};

const deactivateProduct = async (id) => {
    try {
        await fetch(API_BASE + '/products/' + id + '/deactivate', { method: 'PATCH' });
        loadProducts();
    } catch (error) {
        alert('הביטול נכשל');
    }
};

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setMessage('');

    const data = new FormData();
    data.append('name', document.getElementById('name').value);
    data.append('price', document.getElementById('price').value);
    data.append('description', document.getElementById('description').value);
    data.append('image', document.getElementById('image').files[0]);

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    try {
        const res = await fetch(API_BASE + '/products', { method: 'POST', body: data });
        const json = await res.json();

        if (!res.ok || !json.success) {
            setMessage(json.message || 'ההוספה נכשלה', 'error');
        } else {
            setMessage('המוצר נוסף בהצלחה', 'success');
            form.reset();
            loadProducts();
        }
    } catch (error) {
        setMessage('לא ניתן להתחבר לשרת', 'error');
    } finally {
        submitBtn.disabled = false;
    }
});

loadProducts();
