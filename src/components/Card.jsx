export default function Card({ title, text, price, image, alt, isNew, onBuy, id }) {
    return (
        <article className="card pizza-card h-100">
            <div className="pizza-card-image-wrap">
                <img
                    className="card-img-top pizza-card-image"
                    src={image}
                    alt={alt || title}
                    width="792"
                    height="378"
                    loading="lazy"
                />
            </div>
            <div className="card-body d-flex flex-column">
                <h3 className="card-title pizza-card-title">{title}</h3>
                <p className="card-text pizza-card-description">{text}</p>
                <p className="pizza-card-price mt-auto mb-3"><strong>{price} грн</strong></p>
                <button className="btn btn-primary" type="button" onClick={() => onBuy({ id, title, price, image, alt })}>
                    Додати в кошик
                </button>
            </div>
        </article>
    );
}
