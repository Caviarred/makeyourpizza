export default function Header({ cartCount, onOpenCart }) {
    return (
        <header>
            <nav className="navbar navbar-expand-lg site-navbar" data-bs-theme="light">
                <div className="container">
                    <a className="navbar-brand site-logo" href="#hero" aria-label="MakeYourPizza — головна сторінка">
                        MYP
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mypNavbar"
                        aria-controls="mypNavbar"
                        aria-expanded="false"
                        aria-label="Відкрити меню"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mypNavbar">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
                            <li className="nav-item"><a className="nav-link" href="#hero">Головна</a></li>
                            <li className="nav-item"><a className="nav-link" href="#catalog">Каталог піц</a></li>
                            <li className="nav-item"><a className="nav-link" href="#delivery">Доставка</a></li>
                            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                <button className="cart-count cart-open-button" type="button" onClick={onOpenCart} aria-label={`Відкрити кошик, товарів: ${cartCount}`}>
                                    <span aria-hidden="true">🛒</span> Кошик <span className="cart-count-number">{cartCount}</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
