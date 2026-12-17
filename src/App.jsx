import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Catalog from './components/Catalog.jsx';
import Cart from './components/Cart.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    function addToCart(product) {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === product.id);
            if (existingItem) {
                return currentItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...currentItems, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    }

    function changeQuantity(productId, amount) {
        setCartItems((currentItems) => currentItems
            .map((item) => item.id === productId ? { ...item, quantity: item.quantity + amount } : item)
            .filter((item) => item.quantity > 0)
        );
    }

    function removeFromCart(productId) {
        setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
    }

    function finishOrder() {
        if (cartItems.length === 0) return;
        setCartItems([]);
        setIsCartOpen(false);
        setOrderSuccess(true);
    }

    function submitOrderForm(event) {
        event.preventDefault();
        event.currentTarget.reset();
        setCartItems([]);
        setIsCartOpen(false);
        setOrderSuccess(true);
    }

    return (
        <>
            <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

            <main>
                <Hero />
                <Catalog onBuy={addToCart} />

                <section className="delivery-section py-4" id="delivery" aria-labelledby="delivery-title">
                    <div className="container">
                        <h2 className="section-title mb-4" id="delivery-title">Умови доставки</h2>
                        <div className="table-responsive">
                            <table className="table table-bordered align-middle delivery-table mb-0">
                                <caption>Орієнтовні умови доставки MYP по Чернігову</caption>
                                <thead>
                                    <tr><th scope="col">Район</th><th scope="col">Час</th><th scope="col">Вартість</th></tr>
                                </thead>
                                <tbody>
                                    <tr><th scope="row">Масани</th><td>до 40 хвилин</td><td>Безкоштовно</td></tr>
                                    <tr><th scope="row">Центр Чернігова</th><td>до 1 години</td><td>100 грн</td></tr>
                                    <tr><th scope="row">Окраїни міста</th><td>до 1 години</td><td>150 грн</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section className="order-section py-5" id="constructor" aria-labelledby="order-title">
                    <div className="container">
                        <h2 className="section-title mb-4" id="order-title">Залишити замовлення</h2>
                        <form className="row g-3 order-form" onSubmit={submitOrderForm}>
                            <div className="col-12 col-md-6">
                                <label htmlFor="customer-name" className="form-label">Ваше ім’я</label>
                                <input type="text" className="form-control" id="customer-name" name="customer-name" placeholder="Наприклад, Дмитро" autoComplete="name" required />
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="customer-phone" className="form-label">Телефон</label>
                                <input type="tel" className="form-control" id="customer-phone" name="customer-phone" placeholder="+380..." autoComplete="tel" required />
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="delivery-method" className="form-label">Спосіб отримання</label>
                                <select className="form-select" id="delivery-method" name="delivery-method" required defaultValue="">
                                    <option value="" disabled>Оберіть спосіб отримання</option>
                                    <option value="delivery">Доставка</option>
                                    <option value="pickup">Самовивіз</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label htmlFor="order-comment" className="form-label">Коментар</label>
                                <textarea className="form-control" id="order-comment" name="order-comment" rows="4" placeholder="Побажання до замовлення"></textarea>
                            </div>
                            <div className="col-12">
                                <button className="btn btn-primary" type="submit">Оформити замовлення</button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />

            <Cart
                items={cartItems}
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onChangeQuantity={changeQuantity}
                onRemove={removeFromCart}
                onClear={() => setCartItems([])}
                onCheckout={finishOrder}
            />

            {orderSuccess && (
                <div className="order-success-layer" role="presentation">
                    <div className="order-success-card" role="dialog" aria-modal="true" aria-labelledby="success-title">
                        <button className="success-close" type="button" onClick={() => setOrderSuccess(false)} aria-label="Закрити повідомлення">×</button>
                        <div className="success-icon" aria-hidden="true">✓</div>
                        <h2 id="success-title">Замовлення оформлене!</h2>
                        <p>Дякуємо за замовлення! Ми вже почали його готувати.</p>
                        <button className="btn btn-primary" type="button" onClick={() => setOrderSuccess(false)}>Гаразд</button>
                    </div>
                </div>
            )}
        </>
    );
}
