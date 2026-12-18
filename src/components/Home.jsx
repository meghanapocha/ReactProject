
import React from "react";
import "./Home.css";

function Home() {
    return (
        <div className="home">

            {/* Hero Section */}
            <section className="hero">

                <div className="hero-content">

                    <p className="subtitle">
                        THE ART OF FRESH BAKING
                    </p>

                    <h1>
                        Baked with love,
                        <br />
                        served with joy.
                    </h1>

                    <p className="hero-description">
                        Freshly baked delights made with simple
                        ingredients, beautiful flavours and
                        a whole lot of love.
                    </p>

                    <button className="hero-btn">
                        Discover More →
                    </button>

                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
                        alt="Beautiful chocolate cake"
                    />
                </div>

            </section>


            {/* Our Specialties Section */}
            <section className="specialties">

                <p className="intro-small">
                    MADE FRESH EVERY DAY
                </p>

                <h2>
                    A Little Something
                    <br />
                    for Every Craving.
                </h2>

                <p className="specialties-description">
                    From delicious cakes to freshly baked treats,
                    discover little moments of happiness in every bite.
                </p>

                <div className="specialties-items">

                    <div className="specialty">
                        <h3>Freshly Baked</h3>
                        <p>
                            Made fresh every day with quality ingredients.
                        </p>
                    </div>

                    <div className="specialty">
                        <h3>Made with Love</h3>
                        <p>
                            Every treat is prepared with care and passion.
                        </p>
                    </div>

                    <div className="specialty">
                        <h3>Sweet Moments</h3>
                        <p>
                            Perfect treats for every celebration and occasion.
                        </p>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;
