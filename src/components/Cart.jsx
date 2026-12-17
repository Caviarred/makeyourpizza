export default function Cart({ items, isOpen, onClose, onChangeQuantity, onRemove, onClear, onCheckout }) {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    if (!isOpen) return null;

    return (
        <div className="cart-layer">
            <button className="cart-backdrop" type="button" onClick={onClose} aria-label="Закрити кошик"></button>
            <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
                <div className="cart-drawer-header">
                    <div>
                        <h2 id="cart-title">Ваш кошик</h2>
                        <p>{count} {count === 1 ? 'позиція' : 'позиції'}</p>
                    </div>
                    <button className="cart-close" type="button" onClick={onClose} aria-label="Закрити">×</button>
                </div>

                {items.length === 0 ? (
                    <div className="cart-empty">
                        <span aria-hidden="true">🛒</span>
                        <h3>Кошик поки порожній</h3>
                        <p>Додайте піцу з каталогу, і вона з’явиться тут.</p>
                        <button className="btn btn-primary" type="button" onClick={onClose}>До каталогу</button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {items.map((item) => (
                                <article className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.alt || item.title} />
                                    <div className="cart-item-info">
                                        <h3>{item.title}</h3>
                                        <p>{item.price} грн / шт.</p>
                                        <div className="cart-quantity" aria-label={`Кількість: ${item.quantity}`}>
                                            <button type="button" onClick={() => onChangeQuantity(item.id, -1)} aria-label={`Зменшити кількість ${item.title}`}>−</button>
                                            <span>{item.quantity}</span>
                                            <button type="button" onClick={() => onChangeQuantity(item.id, 1)} aria-label={`Збільшити кількість ${item.title}`}>+</button>
                                        </div>
                                    </div>
                                    <div className="cart-item-end">
                                        <strong>{item.price * item.quantity} грн</strong>
                                        <button className="cart-remove" type="button" onClick={() => onRemove(item.id)} aria-label={`Видалити ${item.title}`}>×</button>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <div className="cart-total"><span>Разом:</span><strong>{total} грн</strong></div>
                            <button className="btn btn-primary w-100" type="button" onClick={onCheckout}>Оформити замовлення</button>
                            <button className="btn btn-outline-secondary w-100 cart-clear" type="button" onClick={onClear}>Очистити кошик</button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}
