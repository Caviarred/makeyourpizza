import { useState } from 'react';
import Card from './Card.jsx';
import { products } from '../data/products.js';

export default function Catalog({ onBuy }) {
    const [query, setQuery] = useState('');

    const found = products.filter((item) =>
        `${item.title} ${item.text}`.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <section className="catalog-section py-5" id="catalog" aria-labelledby="catalog-title">
            <div className="container">
                <div className="row mb-4 align-items-end g-3">
                    <div className="col-12 col-md-6">
                        <h2 className="section-title mb-0" id="catalog-title">Наш каталог</h2>
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="visually-hidden" htmlFor="catalog-search">Пошук піци за назвою</label>
                        <input
                            id="catalog-search"
                            className="form-control catalog-search"
                            type="search"
                            placeholder="Знайти піцу за назвою..."
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                </div>

                <p className="catalog-found" aria-live="polite">
                    Знайдено піц: {found.length}
                </p>

                <div className="row g-4">
                    {found.length > 0 ? (
                        found.map((item) => (
                            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                                <Card {...item} onBuy={onBuy} />
                            </div>
                        ))
                    ) : (
                        <div className="col-12">
                            <p className="catalog-empty mb-0">За вашим запитом піц не знайдено.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
