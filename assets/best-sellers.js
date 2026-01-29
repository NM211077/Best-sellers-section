document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('.best-sellers');
    const navItems = section.querySelectorAll('.best-sellers__nav-item');
    const productCards = section.querySelectorAll('.best-sellers__product-card');
    const overlay = document.querySelector('.js-modal-overlay');
    const modalText = document.querySelector('.js-modal-text');

    // 1. Switch blocks
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');

            navItems.forEach(nav => nav.classList.remove('is-active'));
            productCards.forEach(card => card.classList.remove('is-visible'));

            item.classList.add('is-active');
            document.getElementById(targetId).classList.add('is-visible');
        });
    });

    // 2. Wishlist Modal
    section.addEventListener('click', (e) => {
        const wishlistBtn = e.target.closest('.js-wishlist');

        if (wishlistBtn) {
            e.preventDefault();

            const title = wishlistBtn.getAttribute('data-product-title'); // Використовуємо getAttribute для надійності
            modalText.textContent = `${title} has been added to your wishlist.`;

            overlay.classList.add('is-open'); // Додаємо клас відкриття
            document.body.classList.add('no-scroll');
        }
    });

    const closeModal = () => {
        overlay.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
    };
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.closest('.js-modal-close')) closeModal();
    });

    // 3. Ajax Add to Cart
    section.addEventListener('click', async (e) => {
        const btn = e.target.closest('.js-quick-add');
        if (btn) {
            const variantId = btn.dataset.variantId;
            try {
                const response = await fetch('/cart/add.js', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
                });
                if (response.ok) {
                    alert('Added to cart!');
                }
            } catch (err) {
                console.error('Error adding to cart', err);
            }
        }
    });
});