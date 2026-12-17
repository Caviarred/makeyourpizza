export default function Hero() {
    return (
        <section className="hero-section" id="hero" aria-labelledby="hero-title">
            <div className="container py-5">
                <div className="row">
                    <div className="col-12 col-lg-10 col-xl-8">
                        <p className="hero-eyebrow mb-3">MakeYourPizza — твій смак, твої правила</p>
                        <h1 className="hero-title mb-4" id="hero-title">
                            Створи піцу, якої ще не існує
                        </h1>
                        <p className="hero-description mb-4">
                            Обирай розмір, тісто, сир, начинку та бортики. Створи власне поєднання
                            інгредієнтів або розділи велику піцу на дві чи чотири частини з різними начинками.
                        </p>
                        <a className="btn btn-primary btn-lg" href="#constructor">Створити піцу</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
