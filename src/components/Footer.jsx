export default function Footer() {
    return (
        <footer className="site-footer py-4">
            <div className="container">
                <div className="row g-4">
                    <div className="col-12 col-md-4">
                        <p className="footer-brand mb-1">MakeYourPizza (MYP)</p>
                        <p className="footer-copy mb-0">&copy; 2026. Створи свою піцу.</p>
                    </div>
                    <div className="col-12 col-md-4">
                        <p className="footer-heading mb-2">Навігація</p>
                        <a className="footer-link" href="#catalog">Каталог піц</a>
                        <a className="footer-link" href="#constructor">Замовлення</a>
                    </div>
                    <div className="col-12 col-md-4">
                        <p className="footer-heading mb-2">Доставка</p>
                        <p className="mb-1">Чернігів, Україна</p>
                        <a className="footer-link" href="#delivery">Умови доставки</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
