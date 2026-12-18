
import React from "react";
import "./About.css";

function About() {
    return (
        <div className="about">

            {/* Page Heading */}
            <section className="about-header">
                <p>OUR STORY</p>
                <h1>About Sweet Crumbs</h1>
                <span>Made with passion, baked with love.</span>
            </section>

            {/* Our Story */}
            <section className="story">

                <div className="story-image">
                    <img
                        src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900"
                        alt="Freshly baked pastries"
                    />
                </div>

                <div className="story-content">
                    <p className="about-subtitle">A LITTLE ABOUT US</p>

                    <h2>Every Crumb Has a Story</h2>

                    <p>
                        Sweet Crumbs was created with a simple
                        passion for baking and bringing happiness
                        through delicious treats.
                    </p>

                    <p>
                        We believe that the best moments are often
                        the simplest ones — sharing a cake,
                        enjoying a warm pastry or spending time
                        with the people we love.
                    </p>

                </div>

            </section>

            {/* Our Philosophy */}
            <section className="philosophy">

                <p className="about-subtitle">WHAT MAKES US SPECIAL</p>

                <h2>Baking Is Our Love Language</h2>

                <p>
                    We believe in fresh ingredients, thoughtful
                    preparation and flavours that make every
                    moment memorable.
                </p>

            </section>

            {/* Closing Section */}
            <section className="about-end">
                <h2>Thank You for Being Here!</h2>
                <p>
                    Every visit, every order and every smile
                    makes our journey sweeter.
                </p>
            </section>

        </div>
    );
}

export default About;
